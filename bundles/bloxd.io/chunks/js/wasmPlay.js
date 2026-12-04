export const id = 83;
export const ids = [83];
export const modules = {
  42941: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      e: () => as
    });
    const Ps = "The world isn't loaded, so no blocks can be seen.",
      as = "The world isn't loaded, so nothing in it can be seen."
  },
  6351: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => zs
    });
    var Ps = qs(25),
      as = qs(28),
      Ys = qs(1567),
      bs = qs(4321);
    const gs = 3e4,
      vs = 1e3;

    function Fs() {
      return "visible" === document.visibilityState && "inGame" === Ps.d.get("gameState") && (0, Ys.B)()
    }

    function zs(ss, Ms) {
      (0, bs.v)() || function(ss, Ms, qs) {
        let Ps = 0;
        const as = setInterval((() => {
          Ms() && (Ps += vs, Ps >= ss && (clearInterval(as), qs()))
        }), vs)
      }(gs, Fs, (() => {
        Ms().then((() => {
          ss(`saved for the player after ${gs/1e3} s of play`), (0, bs.H)(), as.l.ez("chat", {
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
  36259: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return 0 === ss.length ? 0 : ss[Math.min(ss.length - 1, Math.floor(Ms * ss.length))]
    }

    function as(ss) {
      return ss.toFixed(1)
    }
    qs.d(Ms, {
      d: () => as,
      f: () => Ps
    })
  },
  40986: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Fs,
      f: () => zs,
      i: () => Zs,
      m: () => Gs,
      o: () => ts
    });
    var Ps = qs(6351),
      as = qs(36259),
      Ys = qs(4321);
    const bs = 20,
      gs = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];

    function vs(ss) {
      return [...ss].sort(((ss, Ms) => ss - Ms))
    }
    const Fs = [];

    function zs(ss, Ms, qs) {
      return `${ss},${Ms},${qs}`
    }
    class Xs {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(ss, Ms) {
        var qs;
        const Ps = null !== (qs = this.pending.get(ss)) && void 0 !== qs ? qs : [];
        Ps.push({
          editAt: Ms,
          meshJobId: 0
        }), this.pending.set(ss, Ps)
      }
      frame(ss) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, ss - this.lastFrameAt)), this.lastFrameAt = ss, this.frames++, ss - this.windowStart >= 1e3 && this.summarise(ss)
      }
      sent(ss, Ms, qs, Ps, as, Ys, bs) {
        this.jobs.set(Ms, {
          sentAt: bs,
          receivedAt: 0,
          ahead: qs,
          inFlight: Ps,
          capacity: as,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, qs), this.maxCapacity = Math.max(this.maxCapacity, as);
        for (const vs of null !== (gs = this.pending.get(ss)) && void 0 !== gs ? gs : []) {
          var gs;
          Ys.includes(vs.meshJobId) || (vs.meshJobId = Ms)
        }
      }
      received(ss, Ms, qs) {
        const Ps = this.jobs.get(ss);
        void 0 !== Ps && (this.roundTrips.push(qs - Ps.sentAt), Ps.receivedAt = qs, Ps.jobMs = Ms)
      }
      failed(ss) {
        this.jobs.delete(ss)
      }
      reassign(ss, Ms, qs) {
        this.jobs.delete(Ms);
        for (const as of null !== (Ps = this.pending.get(ss)) && void 0 !== Ps ? Ps : []) {
          var Ps;
          as.meshJobId === Ms && (as.meshJobId = qs)
        }
      }
      applied(ss, Ms, qs) {
        const Ps = this.jobs.get(Ms);
        this.jobs.delete(Ms), void 0 !== Ps && this.show(ss, Ps, qs, (ss => ss.meshJobId === Ms))
      }
      emptied(ss, Ms) {
        const qs = {
          sentAt: Ms,
          receivedAt: Ms,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(ss, qs, Ms, (() => !0))
      }
      show(ss, Ms, qs, Ps) {
        const as = this.pending.get(ss);
        if (!as) return;
        const Ys = as.filter((as => !Ps(as) || (this.record(ss, as.editAt, Ms, qs), !1)));
        Ys.length > 0 ? this.pending.set(ss, Ys) : this.pending.delete(ss)
      }
      mz(ss) {
        this.reported += ss, this === os && this.reported >= bs && null !== Bs && (Bs(), Bs = null)
      }
      record(ss, Ms, qs, Ps) {
        const as = {
          totalMs: Ps - Ms,
          slotMs: qs.sentAt - Ms,
          workerMs: qs.receivedAt - qs.sentAt,
          applyMs: Ps - qs.receivedAt,
          ahead: qs.ahead,
          inFlight: qs.inFlight,
          capacity: qs.capacity,
          jobMs: qs.jobMs
        };
        if (this.edits[this.nextEdit] = as, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(as.totalMs), this.mz(1), as.totalMs < 100 || ++this.outliers > 5) return;
        const bs = ss => Math.round(ss);
        (0, Ys.k)("remesh", `slow edit (${ss}) shown in ${bs(as.totalMs)} ms: slot ${bs(as.slotMs)}, worker ${bs(as.workerMs)} (${as.ahead} ahead, ${as.inFlight}/${as.capacity} in flight; job ${bs(as.jobMs)}), apply ${bs(as.applyMs)}`)
      }
      summarise(ss) {
        const Ms = (ss - this.windowStart) / 1e3;
        for (const [qs, Ps] of this.pending) {
          const Ms = Ps.filter((Ms => ss - Ms.editAt <= 1e4));
          this.gaveUp += Ps.length - Ms.length, this.mz(Ps.length - Ms.length), Ms.length > 0 ? this.pending.set(qs, Ms) : this.pending.delete(qs)
        }
        for (const [qs, Ps] of this.jobs) ss - Ps.sentAt > (Ps.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(qs);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const ss = vs(this.roundTrips),
            qs = vs(this.windowEdits),
            Ps = Math.max(0, this.outliers - 5);
          (0, Ys.k)("remesh", `${Math.round(this.frames/Ms)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,as.f)(ss,.5))} max ${Math.round((0,as.f)(ss,1))} ms | ${qs.length} edits shown, p50 ${Math.round((0,as.f)(qs,.5))} max ${Math.round((0,as.f)(qs,1))} ms${Ps>0?`, ${Ps} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = ss, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const ss = gs.map((ss => {
          const Ms = vs(this.edits.map((Ms => Ms[ss])));
          return `${ss}: p50 ${Math.round((0,as.f)(Ms,.5))} p90 ${Math.round((0,as.f)(Ms,.9))} max ${Math.round((0,as.f)(Ms,1))}`
        }));
        return [`${this.edits.length} edits`, ...ss].join("\n")
      }
      dump() {
        const ss = this.edits.map((ss => gs.map((Ms => Math.round(10 * ss[Ms]) / 10)).join(",")));
        return [this.stats(), gs.join(","), ...ss].join("\n")
      }
    }
    class ds {
      constructor(ss, Ms) {
        this.log = ss, this.Wd = Ms
      }
      edit(ss, Ms, qs) {
        const [Ps, as, Ys] = this.Wd.ZX.Sbs(ss, Ms, qs), bs = this.Wd.ZX.HO.KO(Ps, as, Ys);
        bs && bs.SO && this.log.edit(zs(Ps, as, Ys), performance.now())
      }
      sent(ss, Ms, qs, Ps, as) {
        this.log.sent(zs(ss.i, ss.j, ss.k), Ms, qs, Ps, as, Fs, performance.now())
      }
      received(ss) {
        this.log.received(ss.meshJobId, ss.jobMs, performance.now())
      }
      failed(ss) {
        this.log.failed(ss)
      }
      applied(ss, Ms) {
        this.log.applied(zs(ss.i, ss.j, ss.k), Ms, performance.now())
      }
    }
    let os = null,
      Bs = null,
      Os = !1,
      is = null;

    function Ds() {
      return new Promise((ss => {
        null !== os && os.reported >= bs ? ss() : Bs = ss
      }))
    }

    function ts() {
      const ss = new Xs;
      return os = ss, (0, Ys.h)("remesh", (() => ss.dump())), (0, Ys.b)("remeshStats", (() => {
        console.log(ss.stats())
      })), Os || (Os = !0, (0, Ps.e)((ss => {
        (0, Ys.k)("remesh", ss)
      }), Ds)), ss
    }

    function Gs(ss) {
      const Ms = ts();
      is = new ds(Ms, ss), ss.uE.meshProbe = is, ss.on("beforeRender", (() => {
        Ms.frame(performance.now())
      }))
    }

    function Zs(ss, Ms, qs) {
      var Ps;
      null === (Ps = is) || void 0 === Ps || Ps.edit(ss, Ms, qs)
    }
  },
  36511: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    const Ps = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      as = {
        ...Ps,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Ys = {
        player: Ps,
        store: as,
        showcase: {
          ...as,
          target: [0, 1.9, 0]
        }
      }
  },
  36294: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    const Ps = new Set(["chunkBorders"])
  },
  39747: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      e: () => Ps
    });
    const Ps = 3,
      as = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  36505: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as.b,
      e: () => Ys,
      g: () => Fs
    });
    var Ps = qs(1900),
      as = qs(36511);

    function Ys(ss) {
      var Ms;
      return {
        ...as.b.store,
        yaw: as.b.store.yaw + (null !== (Ms = Ps.b[ss].previewYaw) && void 0 !== Ms ? Ms : 0)
      }
    }

    function bs(ss, Ms) {
      ss instanceof Promise ? ss.then(Ms).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Ms(ss)
    }
    class gs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, bs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Ms;
        this.view = ss, null === (Ms = this.opened) || void 0 === Ms || Ms.show(ss)
      }
      resize(ss, Ms) {
        var qs;
        this.size = {
          width: ss,
          height: Ms
        }, null === (qs = this.opened) || void 0 === qs || qs.resize(ss, Ms)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class vs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), bs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.opened) || void 0 === Ms ? void 0 : Ms.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Ms) {
        var qs;
        null === (qs = this.opened) || void 0 === qs || qs.setCosmetic(ss, Ms)
      }
      setNametag(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.setNametag(ss)
      }
      playEmote(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.playEmote(ss)
      }
      setOrbit(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Ms;
        await this.ready, await (null === (Ms = this.opened) || void 0 === Ms ? void 0 : Ms.untilDrawn(ss))
      }
      resize() {
        for (var ss, Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        this.size = qs, null === (ss = this.opened) || void 0 === ss || ss.resize(...qs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Fs = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ss) {
        this.host = ss
      }
      setDefaultHost(ss) {
        this.makeDefault = ss
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ss) {
        return new gs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new gs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new gs(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Ms) {
        return new vs(this.current().openCharacter(ss, Ms))
      }
    }
  },
  42345: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      reportShaderPackCouldntRun: () => Xs,
      reportShaderPackFailedInGame: () => ds,
      reportShaderPackSession: () => os
    });
    var Ps = qs(753),
      as = qs(891),
      Ys = qs(1821),
      bs = qs(2168),
      gs = qs(1831),
      vs = qs(39448),
      Fs = qs(1072),
      zs = qs(4441);

    function Xs(ss) {
      (0, bs.reportClientError)("matchmake_failed", ss, Ps.h[Ps.h.SHADER_PACK])
    }

    function ds() {
      Xs("shaderPack:failedToCompile"), zs.shaderPackPage.loadActive().then((async ss => {
        if (null !== ss && void 0 !== ss && ss.presetCopy) {
          const {
            turnOffFailedPreset: Ms
          } = await qs.e(157).then((() => qs(8360)));
          await Ms(ss.presetCopy)
        }
      })).catch((ss => {
        console.error("Failed to turn off the shader pack preset", ss)
      }))
    }
    async function os(ss, Ms) {
      var qs;
      const Ps = null === (qs = await zs.shaderPackPage.preload()) || void 0 === qs ? void 0 : qs.listing,
        bs = (0, vs.b)();
      Ps && null !== bs && await gs.e.reportShaderPackSession(ss, {
        packId: Ps.packId,
        sourceHash: Ps.sourceHash,
        game: (0, Ys.g)(Ms, as.p, "other"),
        playSessionId: bs,
        visitSessionId: (0, Fs.getVisitSessionId)()
      })
    }
  },
  36346: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(1578);

    function as() {
      var ss, Ms;
      return null !== (ss = null === (Ms = screen.orientation) || void 0 === Ms ? void 0 : Ms.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Ys = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && as() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = as(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Ps.xO)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const ss of this.resizers) ss()
          }
        }), 1e3)
      }
      heldSizer(ss) {
        let Ms = !1;
        return () => {
          if (Ms && this.isHeld()) return null;
          const qs = ss();
          return Ms ||= null !== qs, qs
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  10959: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      g: () => as
    });
    let Ps = Promise.resolve();

    function as(ss) {
      Ps = ss
    }

    function Ys() {
      return Ps
    }
  },
  39415: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      f: () => Ys
    });
    const Ps = 2;

    function as(ss) {
      var Ms;
      return !0 !== (null === ss || void 0 === ss ? void 0 : ss.saveData) && !/2g$/.test(null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.effectiveType) && void 0 !== Ms ? Ms : "")
    }

    function Ys() {
      return as(navigator.connection)
    }

    function bs() {
      return ss = navigator.connection, Ms = navigator.hardwareConcurrency, void 0 !== ss && as(ss) && "cellular" !== ss.type && void 0 !== Ms && Ms > 0 && Ms <= Ps;
      var ss, Ms
    }
  },
  44322: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      f: () => Fs,
      h: () => vs
    });
    var Ps = qs(2126);
    const as = 33177600,
      Ys = 3e4;
    let bs = !1;

    function gs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: gs = 1,
        type: vs = "image/png",
        quality: Fs
      } = Ps;
      return ss.XX() ? bs ? Promise.reject(new Error("A screenshot is already being taken")) : (bs = !0, new Promise(((Ps, zs) => {
        let Xs, ds = 2,
          os = null;
        const Bs = () => {
          var Ms;
          bs = !1, null === (Ms = os) || void 0 === Ms || Ms(), clearTimeout(Xs);
          try {
            ss.restoreSize()
          } catch (qs) {
            console.error("A screenshot couldn't size the canvas back", qs)
          }
        };
        Xs = setTimeout((() => {
          Bs(), zs(new Error("No frame was drawn to capture"))
        }), Ys);
        try {
          const Ps = function(ss, Ms, qs) {
            const Ps = Math.max(1, ss),
              Ys = Math.max(1, Ms),
              bs = Math.min(1, qs / Math.max(Ps, Ys), Math.sqrt(as / (Ps * Ys)));
            return {
              width: Math.max(1, Math.floor(Ps * bs)),
              height: Math.max(1, Math.floor(Ys * bs))
            }
          }(Ms, qs, ss.maxTextureSize);
          ss.resize(Ps.width, Ps.height, gs * Ps.width / Math.max(1, Ms))
        } catch (Os) {
          return Bs(), void zs(Os)
        }
        os = ss.onFrameDrawn((() => {
          if (ds--, ds > 0) return;
          const {
            canvas: Ms
          } = ss, qs = {
            width: Ms.width,
            height: Ms.height
          };
          try {
            "toBlob" in Ms ? Ms.toBlob((ss => {
              ss ? Ps({
                blob: ss,
                ...qs
              }) : zs(new Error("The canvas gave no image"))
            }), vs, Fs) : Ms.convertToBlob({
              type: vs,
              quality: Fs
            }).then((ss => {
              Ps({
                blob: ss,
                ...qs
              })
            }), zs)
          } catch (Os) {
            zs(Os)
          } finally {
            Bs()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function vs(ss) {
      return ss.XX() ? new Promise(((Ms, qs) => {
        let Ps;
        const as = ss.onFrameDrawn((() => {
          as(), clearTimeout(Ps), createImageBitmap(ss.canvas).then(Ms, qs)
        }));
        Ps = setTimeout((() => {
          as(), qs(new Error("No frame was drawn to take"))
        }), Ys)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function Fs(ss, Ms, qs) {
      try {
        const as = await gs(ss, Ms, qs);
        (0, Ps.d)(as.blob, `bloxd-screenshot-${as.width}x${as.height}-${Date.now()}.png`)
      } catch (as) {
        console.error("Error taking screenshot:", as)
      }
    }
  },
  40741: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    const Ps = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  42292: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs
    });
    var Ps = qs(436),
      as = qs(830),
      Ys = qs(36);

    function bs() {
      Ys.h.setItem(Ps.Sb, Ys.h.getItem(Ps.Sb) + 1), (0, as.is99NightsCrazyGamesBundle)() && Ys.h.setItem(Ps.Ob, Ys.h.getItem(Ps.Ob) + 1)
    }
  },
  36320: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      f: () => as
    });
    let Ps = null;

    function as() {
      Ps = performance.now()
    }

    function Ys() {
      return Ps
    }
  },
  44185: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => vs
    });
    var Ps = qs(42941),
      as = qs(39747);

    function Ys(ss) {
      return {
        current: () => ss,
        watch: () => () => {}
      }
    }

    function bs() {}
    const gs = Object.freeze([0, 0, 0]),
      vs = {
        states: {
          health: Ys({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Ys({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Ys({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Ys({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Ys({}),
          creativeVisibility: Ys({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Ys(null),
          heldItemAim: Ys({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Ys(!1),
          gliderBoostFuel: Ys(0),
          flight: Ys({
            canFly: !1,
            flying: !1
          }),
          crafting: Ys({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Ys({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Ys({}),
          fullInventory: Ys(!1),
          crosshairTarget: Ys({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Ys(!0),
          freeCamera: Ys({
            allowed: !1,
            movesFly: !1
          }),
          replay: Ys(null),
          replayEdits: Ys(null),
          replayRecorder: Ys(as.c),
          replayVideoExporting: Ys(!1)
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
          selectHotbarSlot: bs,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: bs,
          setInventoryOpen: bs,
          changeIronChestPasskey: bs,
          dragReplayCamera: bs,
          applyTemporaryThirdPerson: bs,
          holdEmoteWheel: bs,
          recordFlyingMiddleText: bs,
          focusCrafting: bs,
          craftRecipe: () => ({
            kb: 0,
            zv: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: bs,
          setShopOpen: bs,
          buyShopItem: bs,
          saveBedwarsQuickBuy: bs,
          lobbyManage: bs,
          sendChatMessage: () => !1,
          ignorePlayer: bs,
          reportPlayer: bs,
          reportWorldCodeChat: bs,
          requestDiscordReportKey: bs,
          reportLobbyOrGame: bs,
          playEmote: bs,
          updateMyCosmetic: bs,
          writeOnBoard: bs,
          writeBook: bs,
          writeNameTag: bs,
          setCustomLobbyBlock: bs,
          openIronChest: bs,
          sendCodeCollab: bs,
          clickCodeBlock: bs,
          bindCustomButtonKeys: bs,
          pressCustomButton: bs,
          moveReplayFreecam: bs,
          holdReplayFreecamVertical: bs,
          respawn: bs,
          wakeUp: bs,
          requestLeaderboard: bs,
          completeTask: bs,
          setServerCookie: bs,
          achievementRequest: bs,
          answerUiRequest: bs,
          chooseRewardedAd: bs,
          setCameraZoom: bs,
          setFreeCameraMovesFly: bs,
          setBlockHighlight: bs,
          setCrosshairInteractPrompt: bs,
          setLookSensitivity: bs,
          replayAction: bs,
          setReplayPlaying: bs,
          seekReplay: bs,
          setReplayCameraMode: bs,
          syncReplayCameraMode: bs,
          setReplayCameraKeyframe: bs,
          moveReplayCameraKeyframe: bs,
          deleteReplayCameraKeyframes: bs,
          setReplayPlaybackMark: bs,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: bs,
          exportReplayVideo: bs,
          toggleRecording: bs,
          saveClip: bs,
          setRecorderPrefs: bs,
          setReplayViewerOpen: bs
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Ps.c,
          worldCodeAiGameState: () => Ps.e
        },
        lookups: {
          localPos: () => gs,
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
  44187: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      f: () => Ys,
      j: () => as
    });
    let Ps = null;

    function as(ss) {
      Ps = ss
    }

    function Ys(ss) {
      Ps === ss && (Ps = null)
    }

    function bs() {
      var ss;
      null === (ss = Ps) || void 0 === ss || ss()
    }
  },
  39567: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs,
      d: () => ds,
      h: () => Ds,
      l: () => Fs
    });
    var Ps = qs(25),
      as = qs(3785),
      Ys = qs(3793),
      bs = qs(3802),
      gs = qs(3933),
      vs = qs(28);

    function Fs(ss, Ms) {
      return (!(0, bs.b)() || 0 === ss && 0 === Ms) && (0, Ys.z)(as.f.Joystick, 0, ss, Ms, 0)
    }
    const zs = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Xs(ss) {
      return ss.classList.contains("TouchKeyHit") && os() ? null : ss.firstElementChild
    }

    function ds(ss) {
      return ss.classList.contains("TouchKeyHit") && !ss.classList.contains("CanvasZone") ? {
        whole: !os(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Bs(Xs(ss))
      }
    }

    function os() {
      return document.documentElement.classList.contains(gs.i)
    }

    function Bs(ss) {
      return !(ss instanceof HTMLElement) || ss.offsetWidth <= 0 || ss.offsetHeight <= 0 ? null : {
        width: ss.offsetWidth,
        height: ss.offsetHeight
      }
    }

    function Os(ss, Ms) {
      const qs = ss => Math.min(65535, Math.round(4 * ss));
      return (qs(ss) | qs(Ms) << 16) >>> 0
    }

    function is(ss) {
      return {
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2,
        radius: Math.min(ss.width, ss.height) / 2
      }
    }
    const Ds = new class {
      constructor(ss) {
        this.write = ss, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Ms ? this.elements.set(ss, {
          element: Ms,
          hidden: qs
        }) : this.elements.delete(ss), this.measureOne(ss)
      }
      measure() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ss.left, this.canvasTop = ss.top;
        for (const Ms of this.elements.keys()) this.measureOne(Ms)
      }
      hitZone(ss, Ms) {
        let qs = null,
          Ps = 1;
        for (const as of this.elements.keys()) {
          const Ys = this.shown(as);
          if (!Ys) continue;
          const {
            rect: bs,
            element: gs
          } = Ys, vs = is(bs), Fs = Math.max(0, bs.width / 2 - vs.radius), zs = Math.max(0, bs.height / 2 - vs.radius), ds = Math.max(0, Math.abs(ss - vs.x) - Fs), os = Math.max(0, Math.abs(Ms - vs.y) - zs), Os = gs.firstElementChild;
          let Ds = Math.hypot(ds, os) / vs.radius;
          const ts = Bs(Xs(gs));
          ts && (Ds = Math.min(Ds, Math.max(2 * Math.abs(ss - vs.x) / ts.width, 2 * Math.abs(Ms - vs.y) / ts.height))), Ds < Ps && (qs = {
            code: as,
            element: gs,
            key: Os,
            ...vs
          }, Ps = Ds)
        }
        return qs
      }
      measureOne(ss) {
        const Ms = this.shown(ss);
        if (!Ms) return void this.write(as.f.TouchZone, ss, 0, 0, 0);
        const {
          rect: qs,
          element: Ps
        } = Ms, Ys = is(qs);
        this.write(as.f.TouchZone, ss, Ys.x - this.canvasLeft, Ys.y - this.canvasTop, Os(qs.width, qs.height));
        const bs = Bs(Xs(Ps));
        this.write(as.f.TouchZone, 256 | ss, 0, 0, bs ? Os(bs.width, bs.height) : 0)
      }
      shown(ss) {
        const Ms = this.elements.get(ss),
          qs = Ps.d.get("worldPanelHud");
        if (!Ms || Ms.hidden || "none" === qs) return null;
        const as = Ms.element.getBoundingClientRect();
        return as.width <= 0 || as.height <= 0 ? null : {
          rect: as,
          element: Ms.element
        }
      }
    }(Ys.z);
    (0, vs.o)(gs.c, (() => {
      Ds.measure()
    }))
  },
  44226: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs,
      c: () => Fs
    });
    var Ps = qs(44228),
      as = qs(42158),
      Ys = qs(39439),
      bs = qs(38888),
      gs = qs(39003);
    const vs = Ps.b.timeForPlayerToConnect - 1e4;
    async function Fs(ss, Ms, qs, Ps) {
      let vs;
      try {
        vs = await ss.getTrafficCode()
      } catch (Bs) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Bs), new gs.x(Bs)
      }
      const {
        gameNameWithVariation: Fs,
        lobbyName: zs
      } = Ms, Xs = () => {
        const Ms = (0, Ys.e)(ss, Fs, zs, vs, (ss => {
          var Ms;
          return null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.isUsingCustomGameTexturePack(ss)) && void 0 !== Ms && Ms
        }));
        Ms.joinOptions.wasmClient = !0;
        const as = (0, bs.D)();
        return null !== as && (Ms.joinOptions.renderBackend = as), Ms.joinOptions.joinAdHold = Ps, Ms
      }, {
        roomName: ds,
        joinOptions: os
      } = Xs();
      return {
        endpoint: Ms.endpoint,
        roomName: ds,
        joinOptions: os,
        session: {
          gameNameWithVariation: Fs,
          lobbyName: zs,
          playerDbId: ss.whamm
        },
        optionsAfterRefusal: async Ms => await (0, as.c)(ss, Ms) ? Xs().joinOptions : null
      }
    }
  },
  6770: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return bs(ss, Ms)
    }

    function as(ss, Ms) {
      return bs(Ys(ss), Ys(Ms))
    }

    function Ys(ss) {
      var Ms, qs, Ps, as, Ys;
      return {
        textureOverrides: null !== (Ms = ss.textureOverrides) && void 0 !== Ms ? Ms : {},
        modelOverrides: null !== (qs = ss.modelOverrides) && void 0 !== qs ? qs : {},
        skyBoxes: null !== (Ps = ss.skyBoxes) && void 0 !== Ps ? Ps : {},
        customCss: null !== (as = ss.customCss) && void 0 !== as ? as : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Ys = ss.animations) && void 0 !== Ys ? Ys : {}
      }
    }

    function bs(ss, Ms) {
      if (ss === Ms) return !0;
      if ("object" !== typeof ss || "object" !== typeof Ms || null === ss || null === Ms || Array.isArray(ss) !== Array.isArray(Ms)) return !1;
      const qs = ss,
        Ps = Ms,
        as = Object.keys(qs);
      return as.length === Object.keys(Ps).length && as.every((ss => Object.prototype.hasOwnProperty.call(Ps, ss) && bs(qs[ss], Ps[ss])))
    }
    qs.d(Ms, {
      e: () => as,
      g: () => Ps
    })
  },
  44265: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Qs,
      e: () => Zs,
      g: () => Os,
      k: () => Bs
    });
    var Ps = qs(2243),
      as = qs(1492),
      Ys = qs(42156),
      bs = qs(8188),
      gs = qs(39019),
      vs = qs(39003);
    const Fs = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      zs = 3,
      Xs = [500, 1500];

    function ds(ss) {
      const Ms = new URL(ss);
      return {
        secure: "https:" === Ms.protocol || "wss:" === Ms.protocol,
        host: Ms.host,
        pathname: Ms.pathname.replace(/\/+$/, ""),
        search: Ms.searchParams.toString()
      }
    }

    function os(ss, Ms, qs) {
      const {
        secure: Ps,
        host: as,
        pathname: Ys,
        search: bs
      } = ds(ss);
      return `${Ps?"https":"http"}://${as}${Ys}/matchmake/${Ms}/${encodeURIComponent(qs)}${bs?`?${bs}`:""}`
    }

    function Bs(ss, Ms) {
      var qs;
      const Ps = null !== (qs = Ms.protocol) && void 0 !== qs ? qs : "ws";
      if ("ws" !== Ps) throw new Error(`seat reservation asks for the ${Ps} transport`);
      const {
        secure: as,
        host: Ys,
        pathname: bs,
        search: gs
      } = ds(ss), vs = new URLSearchParams(gs);
      vs.append("sessionId", Ms.sessionId), Ms.reconnectionToken && vs.append("reconnectionToken", Ms.reconnectionToken);
      return `${as?"wss":"ws"}://${Ms.room.publicAddress||`${Ys}${bs}`}/${Ms.room.processId}/${Ms.room.roomId}?${vs.toString()}`
    }
    async function Os(ss, Ms, qs) {
      var gs;
      let Fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ds = null !== (gs = Fs.sleep) && void 0 !== gs ? gs : Ps.e,
        Bs = new as.d(Fs.signal),
        Os = new bs.c((() => {
          (0, as.i)(Bs.controller, new bs.d("seat"))
        })),
        {
          signal: Gs
        } = Bs;
      try {
        const Ps = await (0, Ys.f)((() => async function(ss, Ms, qs, Ps) {
          var Ys;
          const {
            signal: bs,
            sleep: gs
          } = Ps, Fs = os(ss, "joinOrCreate", Ms), ds = JSON.stringify(qs);
          let Bs = null;
          for (let os = 0; os < zs; os++) {
            var Os;
            if (os > 0) await gs(null !== (Os = Xs[os - 1]) && void 0 !== Os ? Os : 1500, bs);
            let ss;
            (0, as.r)(bs);
            try {
              ss = await Ds(Fs, ds, Ps)
            } catch (Gs) {
              (0, as.r)(bs), Bs = is(Gs);
              continue
            }
            const {
              response: Ms,
              answer: qs,
              refusal: Ys,
              lost: zs
            } = ss;
            if (null === zs) {
              if (null !== Ys) throw ts(Ys, qs);
              if (Ms.ok && null !== qs && Ws(qs)) return qs;
              Bs = new vs.t(`seat request answered HTTP ${Ms.status}${null===qs?" without JSON":" without a seat"}`, !1, void 0, Ms.status)
            } else Bs = is(zs.error)
          }
          throw null !== (Ys = Bs) && void 0 !== Ys ? Ys : new vs.t("seat request made no attempt", !1)
        }(ss, Ms, qs, {
          ...Fs,
          signal: Gs,
          sleep: ds
        })), Gs, ds);
        return Os.answered(), Ps
      } finally {
        Os.stop(), Bs.unfollow()
      }
    }

    function is(ss) {
      return new vs.t(ss instanceof Error ? ss.message : String(ss), !0, ss)
    }
    async function Ds(ss, Ms, qs) {
      var Ps;
      const {
        signal: Ys
      } = qs, bs = null !== (Ps = qs.fetch) && void 0 !== Ps ? Ps : fetch, gs = await bs(ss, {
        method: "POST",
        headers: {
          ...Fs,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: Ms,
        credentials: "include",
        signal: Ys
      }), {
        answer: vs,
        lost: zs
      } = await async function(ss) {
        try {
          const Ms = await ss.json();
          return {
            answer: "object" === typeof Ms && null !== Ms ? Ms : null,
            lost: null
          }
        } catch (Ms) {
          return {
            answer: null,
            lost: Ms instanceof SyntaxError ? null : {
              error: Ms
            }
          }
        }
      }(gs), Xs = null !== vs && "string" === typeof vs.error ? vs.error : null;
      var ds;
      null !== Xs && (null === (ds = qs.onRefusal) || void 0 === ds || ds.call(qs));
      return (0, as.r)(Ys), {
        response: gs,
        answer: vs,
        refusal: Xs,
        lost: zs
      }
    }

    function ts(ss, Ms) {
      return new vs.m(ss, "number" === typeof(null === Ms || void 0 === Ms ? void 0 : Ms.code) ? Ms.code : 0, (0, gs.k)(ss).text)
    }
    class Gs extends Error {
      constructor(ss, Ms) {
        super(ss), this.code = Ms, this.name = "SeatHttpError"
      }
    }
    async function Zs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: as,
        answer: Ys,
        refusal: bs,
        lost: gs
      } = await Ds(os(ss, "reconnect", Ms), JSON.stringify({
        reconnectionToken: qs
      }), Ps);
      if (null !== gs) throw gs.error;
      if (!as.ok) {
        const ss = null !== Ys && "number" === typeof Ys.code && 0 !== Ys.code ? Ys.code : as.status;
        throw new Gs(`the seat's reconnect was refused: ${null!==bs&&void 0!==bs?bs:`HTTP ${as.status}`}`, ss)
      }
      if (null !== bs) throw ts(bs, Ys);
      if (null === Ys || !Ws(Ys)) throw new Error("the seat's reconnect answered " + (null === Ys ? "without JSON" : "without a seat"));
      return {
        ...Ys,
        reconnectionToken: qs
      }
    }
    const Us = 10;

    function Qs(ss) {
      if (ss.byteLength < 2 || ss[0] !== Us) return null;
      const Ms = 2 + ss[1];
      return Ms > ss.byteLength ? null : (new TextDecoder).decode(ss.subarray(2, Ms))
    }

    function Ws(ss) {
      const Ms = ss.room;
      return "string" === typeof ss.sessionId && "object" === typeof Ms && null !== Ms && "string" === typeof Ms.roomId && "string" === typeof Ms.processId && "string" === typeof Ms.name
    }
  },
  6762: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs,
      d: () => gs
    });
    var Ps = qs(2713),
      as = qs(6770);
    let Ys = null;

    function bs(ss) {
      Ys = {
        pack: ss.metaData.id === Ps.b ? null : ss
      }
    }

    function gs(ss) {
      return !(null === Ys || !(0, as.g)(Ys.pack, ss)) && (Ys = null, !0)
    }
  },
  40764: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => Gs,
      b: () => cs,
      e: () => Ss,
      g: () => Hs,
      k: () => Zs,
      o: () => ps,
      q: () => vs,
      u: () => Is,
      y: () => ks
    });
    var Ps = qs(40772),
      as = qs(47),
      Ys = qs(9);
    const bs = /[(@\s]([^\s(@]+)$/,
      gs = /:\d/;

    function vs(ss, Ms) {
      for (let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; qs + Ms.length <= ss.length; qs++) {
        let Ps = 0;
        for (; Ps < Ms.length && ss[qs + Ps] === Ms[Ps];) Ps++;
        if (Ps === Ms.length) return qs
      }
      return -1
    }

    function Fs(ss) {
      return "(" === ss || ")" === ss || "@" === ss || "," === ss || " " === ss || "\t" === ss
    }

    function zs(ss, Ms) {
      let qs = Ms;
      for (; qs > 0 && !Fs(ss[qs - 1]);) qs--;
      let Ps = Ms;
      for (; Ps < ss.length && !Fs(ss[Ps]);) Ps++;
      let as = "";
      for (let Ys = qs; Ys < Ps; Ys++) as += ss[Ys];
      return as
    }
    const Xs = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      ds = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      os = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      Bs = ".user.js";
    const Os = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function is(ss, Ms) {
      let qs = "";
      for (let Ps = Ms.index + Ms[0].length; Ps < ss.length; Ps++) qs += ss[Ps];
      return qs
    }

    function Ds(ss, Ms) {
      if (function(ss, Ms) {
          const qs = "blob:",
            Ps = Ms.index - 5;
          let as = 0;
          for (; Ps >= 0 && as < 5 && ss[Ps + as] === qs[as];) as++;
          return 5 === as
        }(ss, Ms)) return "blob:" + as.d;
      const qs = (0, Ys.n)(Ys.X, Os, [is(ss, Ms)]);
      return as.d + (null === qs ? "" : qs[1])
    }

    function ts(ss, Ms) {
      if (0 === vs(Ms[0], as.d)) return Ds(ss, Ms);
      let qs = 0;
      for (; qs < Xs.length && Xs[qs].origin !== Ms[0];) qs++;
      if (qs === Xs.length) return Ms[0];
      const Ps = (0, Ys.n)(Ys.X, ds, [is(ss, Ms)]),
        bs = null === Ps ? "" : function(ss) {
          let Ms = ss.length,
            qs = 0;
          for (; qs < Bs.length && Ms > Bs.length && ss[Ms - Bs.length + qs] === Bs[qs];) qs++;
          qs === Bs.length && (Ms -= Bs.length);
          let Ps = "",
            as = !1;
          for (let Ys = 0; Ys < Ms; Ys++) {
            let Ms = ss[Ys];
            "+" === Ms ? Ms = " " : "%" === Ms && (Ms = "2" === ss[Ys + 1] && "0" === ss[Ys + 2] ? " " : "_", Ys += 2), -1 !== vs(os, Ms) ? (Ps += Ms, as = !1) : as || (Ps += "_", as = !0)
          }
          return Ps
        }(Ps[1]);
      return "" === bs ? Ms[0] : Xs[qs].tag + " " + bs
    }

    function Gs(ss, Ms) {
      return (0, Ps.E)(Us(ss, Ms))
    }

    function Zs(ss, Ms, qs) {
      const Ys = (0, as.h)(ss);
      let bs = 0;
      for (; bs < qs && -1 === vs(Ys, Ms[bs]);) bs++;
      return (0, Ps.i)(Us(Ys, bs < qs ? Ms[bs] : null))
    }

    function Us(ss, Ms) {
      var qs;
      const Ps = /[^\n]+/g,
        Fs = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Xs = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let ds = null,
        os = null,
        Bs = (0, Ys.n)(Ys.X, Ps, [ss]);
      for (; null !== Bs;) {
        const qs = (0, Ys.n)(Ys.X, Fs, [Bs[0]]),
          Os = null === Ms ? -1 : vs(Bs[0], Ms);
        if (-1 !== Os) {
          if (null !== qs) return ts(Bs[0], qs);
          const ss = zs(Bs[0], Os),
            Ms = (0, Ys.n)(Ys.X, bs, [Bs[0]]),
            Ps = null !== (0, Ys.n)(Ys.X, gs, [ss]) ? ss : null === Ms ? null : Ms[1],
            as = null === Ps ? null : (0, Ys.n)(Ys.X, Xs, [Ps]);
          if (null !== as && "" !== as[1]) return as[1]
        }
        null !== qs && (null === ds ? ds = qs[0] : null === os && qs[0] !== ds && (os = 0 === vs(qs[0], as.d) ? Ds(Bs[0], qs) : qs[0])), Bs = (0, Ys.n)(Ys.X, Ps, [ss])
      }
      return null !== (qs = os) && void 0 !== qs ? qs : null === ds ? "none" : "own"
    }
    const Qs = /:(\d+):(\d+)\)?$/;

    function Ws(ss, Ms) {
      const qs = (0, Ys.n)(Ys.X, Qs, [Ms]);
      return null === qs ? ss : ss + ":" + qs[1] + ":" + qs[2]
    }

    function Es(ss) {
      const Ms = /[^\n]+/g,
        qs = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let Ps = null,
        as = "",
        Fs = !1,
        zs = (0, Ys.n)(Ys.X, Ms, [ss]);
      for (; null !== zs;) {
        const Xs = (0, Ys.n)(Ys.X, qs, [zs[0]]),
          ds = null === Xs ? (0, Ys.n)(Ys.X, bs, [zs[0]]) : null,
          os = null !== ds && null !== (0, Ys.n)(Ys.X, gs, [ds[1]]) && 0 !== vs(ds[1], "wasm:") ? ds[1] : null;
        if (null === Ps) null !== Xs ? (Ps = Xs[2], as = Xs[4]) : null !== os && (Ps = "");
        else if (null !== Xs) {
          if (Fs = !0, "" !== Xs[1]) return {
            reader: "inline",
            frame: Ws("blob", zs[0])
          };
          if (Xs[2] !== Ps) {
            const ss = "moz-extension" === Xs[3] || "safari-web-extension" === Xs[3];
            let Ms = "";
            for (let qs = 0; qs < Xs[5].length && qs < 20; qs++) Ms += Xs[5][qs];
            return {
              reader: ss ? Xs[3] : Xs[2],
              frame: Ws("" === Ms ? "-" : Ms, zs[0])
            }
          }
          if (Xs[4] !== as) return {
            reader: "inline",
            frame: Ws("inline", zs[0])
          }
        } else if (null !== os) {
          const ss = -1 !== vs(zs[0], "userscript") || -1 !== vs(zs[0], ".user.js");
          return {
            reader: ss ? "userscript" : "inline",
            frame: Ws(ss ? "userscript" : "eval", zs[0])
          }
        }
        zs = (0, Ys.n)(Ys.X, Ms, [ss])
      }
      const Xs = Fs ? "own" : "unknown";
      return {
        reader: Xs,
        frame: Xs
      }
    }

    function cs(ss) {
      return (0, Ps.f)(Es(ss).reader)
    }

    function Ss(ss, Ms) {
      return (0, Ps.d)(xs(Ms), Es(ss).frame)
    }

    function ps(ss, Ms) {
      if (null === ss) return null;
      let qs = "";
      for (let Ps = vs(ss, "://") + 3; Ps < ss.length && "/" !== ss[Ps]; Ps++) qs += ss[Ps];
      return (0, Ps.l)(qs, Ms)
    }

    function Hs(ss) {
      return Es(ss).reader
    }
    const Ks = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function ns(ss) {
      let Ms = "",
        qs = 0,
        Ps = 0;
      for (let as = 0; as <= ss.length; as++)
        if (as === ss.length || "\n" === ss[as]) {
          let bs = "";
          for (let Ms = Ps; Ms < as; Ms++) bs += ss[Ms];
          if (1 === qs && null !== (0, Ys.n)(Ys.X, Ks, [bs])) {
            Ps = as + 1;
            continue
          }
          1 === qs ? qs = 2 : 0 === qs && -1 !== vs(bs, "://") && (qs = 1), Ms += bs + "\n", Ps = as + 1
        } return Ms
    }

    function Is(ss) {
      return (0, Ps.x)(Es(ns(ss)).reader)
    }

    function ks(ss, Ms) {
      return (0, Ps.w)(xs(Ms), Es(ns(ss)).frame)
    }

    function xs(ss) {
      if ("string" !== typeof ss || 0 === ss.length) return "-";
      let Ms = 2166136261;
      const qs = ss.length < 4096 ? ss.length : 4096;
      for (let as = 0; as <= qs; as++) Ms ^= as === qs ? ss.length : (0, Ys.n)(Ys.ib, ss, [as]), Ms = Ms + (Ms << 1) + (Ms << 4) + (Ms << 7) + (Ms << 8) + (Ms << 24) >>> 0;
      let Ps = "";
      for (let as = 28; as >= 0; as -= 4) Ps += "0123456789abcdef" [Ms >>> as & 15];
      return Ps
    }
  },
  38738: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    const Ps = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  36265: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      e: () => Ps
    });
    const Ps = "bloxd-wasm-joined",
      as = "bloxd-wasm-first-view"
  },
  44217: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      followPageUiPack: () => hX,
      loadGameAheadOfCode: () => TF,
      packForGame: () => eX,
      playWasmGame: () => Yd,
      prefetchWasmPreviews: () => pF,
      setGamePackConfirm: () => uz,
      startWasmPlay: () => rX,
      startWasmPreviews: () => SF
    });
    var Ps = qs(902),
      as = qs(1504),
      Ys = qs(753),
      bs = qs(42175),
      gs = qs(2375),
      vs = qs(28),
      Fs = qs(6097),
      zs = qs(1644),
      Xs = qs(2087),
      ds = qs(1654),
      os = qs(36589),
      Bs = qs(1576),
      Os = qs(10959),
      is = qs(891),
      Ds = qs(4587),
      ts = qs(2227),
      Gs = qs(4617);
    let Zs = null,
      Us = null,
      Qs = null,
      Ws = !1,
      Es = "previews",
      cs = null,
      Ss = !1,
      ps = 0;

    function Hs(ss) {
      Es = ss
    }

    function Ks(ss) {
      var Ms;
      const qs = ss instanceof Error ? ss.name : null;
      return null !== (Ms = is.b.find((ss => ss === qs))) && void 0 !== Ms ? Ms : "other"
    }

    function ns() {
      Zs ??= performance.now()
    }

    function Is(ss) {
      Us ??= performance.now(), cs = ss, ps > 0 && ks()
    }

    function ks() {
      null !== Us && null !== cs && (0, Bs.E)("wasm_loaded", Us, `${cs}:${(0,Ds.m)()}`)
    }
    const xs = {
      ready: () => {
        ts.c.markAdmissionAwaited()
      },
      adEnded: () => {
        ts.c.markJoinAdEnded()
      },
      admitted: () => {
        ts.c.markAdmitted()
      }
    };
    var Ls = qs(42345),
      Ts = qs(42292),
      ls = qs(39448),
      As = qs(1831),
      fs = qs(42156),
      Rs = qs(10910),
      ys = qs(8188),
      Cs = qs(44221),
      es = qs(6501),
      hs = qs(38999),
      Ns = qs(44185),
      us = qs(44132);
    const Vs = {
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

    function ws(ss) {
      const Ms = {
        ...Ns.c[ss]
      };
      for (const qs of Object.keys(Vs[ss])) delete Ms[qs];
      return Ms
    }

    function rs() {
      var ss, Ms;
      return null === (ss = null === (Ms = (0, hs.k)()) || void 0 === Ms ? void 0 : Ms.localPlayerAlive()) || void 0 === ss || ss
    }

    function ms() {
      var ss, Ms;
      return null !== (ss = null === (Ms = (0, hs.k)()) || void 0 === Ms ? void 0 : Ms.localDeaths()) && void 0 !== ss ? ss : null
    }
    const sM = {
        current: rs,
        watch: ss => {
          let Ms = rs(),
            qs = ms();
          return (0, es.D)((() => {
            const Ps = rs(),
              as = ms(),
              Ys = null !== as && null !== qs && as !== qs;
            qs = as, Ys ? (Ms || ss(!0), ss(!1), Ps && ss(!0), Ms = Ps) : Ps !== Ms && (Ms = Ps, ss(Ps))
          }))
        }
      },
      MM = {
        states: {
          ...ws("states"),
          localPlayerAlive: sM
        },
        events: {
          ...ws("events"),
          localPlayerAliveSet: {
            watch: sM.watch
          }
        },
        commands: {
          ...ws("commands"),
          respawn: () => {
            var ss;
            null === (ss = (0, hs.k)()) || void 0 === ss || ss.respawn()
          },
          playEmote: ss => {
            var Ms;
            null === (Ms = (0, hs.k)()) || void 0 === Ms || Ms.send(us.b.PlayEmote, (0, us.H)({
              ig: ss
            }))
          },
          applyTemporaryThirdPerson: ss => {
            var Ms;
            let {
              durationMs: qs
            } = ss;
            null === (Ms = (0, hs.k)()) || void 0 === Ms || Ms.thirdPersonFor(qs)
          },
          bindCustomButtonKeys: ss => {
            var Ms;
            null === (Ms = (0, hs.k)()) || void 0 === Ms || Ms.bindCustomButtonKeys(ss)
          },
          pressCustomButton: ss => {
            var Ms;
            let {
              id: qs,
              down: Ps
            } = ss;
            null === (Ms = (0, hs.k)()) || void 0 === Ms || Ms.pressCustomButton(qs, Ps)
          },
          setLookSensitivity: () => {},
          wakeUp: ss => {
            const Ms = (0, us.S)({
                Vg: ss
              }),
              qs = () => {
                const ss = (0, hs.k)();
                return !(null !== ss && void 0 !== ss && ss.isSessionLive) || ss.send(us.b.StopSleeping, Ms)
              };
            if (!qs()) {
              const ss = (0, es.D)((() => {
                qs() && ss()
              }))
            }
          },
          setCameraZoom: ss => {
            var Ms;
            null === (Ms = (0, hs.k)()) || void 0 === Ms || Ms.setCameraZoom(ss)
          }
        },
        queries: ws("queries"),
        lookups: {
          ...ws("lookups"),
          cameraZoom: () => {
            var ss, Ms;
            return null !== (ss = null === (Ms = (0, hs.k)()) || void 0 === Ms ? void 0 : Ms.cameraZoom()) && void 0 !== ss ? ss : 0
          }
        }
      };
    var qM = qs(39019),
      PM = qs(39003),
      aM = qs(39008),
      YM = qs(44226),
      bM = qs(1514),
      gM = qs(103),
      vM = qs(5872),
      FM = qs(2834),
      zM = qs(1426);
    const XM = {
      Lg: () => (0, bM.c)(),
      inbuiltOverwritten: () => vM.f,
      reflectApplyHit: () => zM.b,
      definerHit: () => gM.currentUrl.c,
      emitReplaced: () => (0, vs.d)(),
      confirmMesh: () => (0, FM.d)(),
      confirmMeshHitStack: () => (0, FM.h)()
    };
    var dM = qs(39026),
      oM = qs(44236);
    var BM = qs(25),
      OM = qs(2380),
      JM = qs(2348),
      iM = qs(2439),
      DM = qs(1467),
      tM = qs(1511),
      GM = qs(38852);

    function ZM() {
      return tM.f.get().getCurrentLanguageCode()
    }

    function UM(ss) {
      const Ms = () => {
        ss({
          translate: (ss, Ms) => (0, DM.x)(ZM(), ss, Ms),
          keyBindingText: ss => {
            const Ms = (0, JM.x)(ss, BM.d.get("isTouchScreen"));
            return null !== Ms ? (0, DM.B)(ZM(), Ms.translationKey, Ms.params) : (0, JM.q)((0, JM.u)(ss))
          },
          socialBadge: iM.j,
          hiddenNames: OM.c.shown,
          loadsFontRest: (0, GM.b)(ZM())
        })
      };
      let qs = !1;
      const Ps = () => {
        const ss = ZM();
        (0, DM.n)(ss).then((() => {
          qs || ss !== ZM() || Ms()
        }))
      };
      let as = (0, iM.n)();
      Ms(), Ps();
      const Ys = [(0, tM.h)((() => {
        Ms(), Ps()
      })), (0, vs.o)("customBindingsChanged", Ms), (0, vs.o)("appManagerUpdated|isTouchScreen", Ms), (0, iM.d)((() => {
        const ss = (0, iM.n)();
        ss !== as && (as = ss, Ms())
      })), OM.c.subscribe(Ms)];
      return () => {
        qs = !0;
        for (const ss of Ys) ss()
      }
    }
    var QM = qs(1473),
      WM = qs(5793),
      EM = qs(39062);
    const cM = {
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
      wasmScreens: QM.wasmScreens
    };
    let SM = null;

    function pM(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === SM ? function(ss) {
        var Ms, qs;
        let Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [as, Ys] = ss.split(":"), bs = null !== (Ms = null === (qs = cM[as]) || void 0 === qs ? void 0 : qs[Ys]) && void 0 !== Ms ? Ms : ss;
        return bs.replace(/\{\{(\w+)\}\}/g, ((ss, Ms) => {
          var qs;
          return null !== (qs = Ps[Ms]) && void 0 !== qs ? qs : ss
        }))
      }(ss, Ms) : SM(ss, Ms)
    }

    function HM(ss, Ms) {
      (0, WM.d)();
      const qs = document.createElement("div");
      qs.setAttribute("role", "alertdialog"), qs.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const Ps = document.createElement("div");
      Ps.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const as = document.createElement("h2");
      as.textContent = pM(ss.title);
      const Ys = document.createElement("p");
      if (Ys.textContent = pM(ss.help, ss.helpValues), Ys.style.whiteSpace = "pre-line", Ps.append(as, Ys), ss.discordLink) {
        const ss = document.createElement("a");
        ss.href = EM.e, ss.target = "_blank", ss.rel = "noreferrer", ss.style.color = "#8ab4ff", ss.textContent = pM("wasmScreens:reportOnDiscord"), Ps.append(ss)
      }
      const bs = document.createElement("div");
      return bs.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", Ps.append(bs), qs.append(Ps), document.body.append(qs), new Promise((Ps => {
        const as = ss => {
            null === Ms || void 0 === Ms || Ms.removeEventListener("abort", Ys), qs.remove(), Ps(ss)
          },
          Ys = () => {
            as(!1)
          };
        null === Ms || void 0 === Ms || Ms.addEventListener("abort", Ys, {
          once: !0
        });
        const gs = (ss, Ms) => {
          const qs = document.createElement("button");
          qs.textContent = pM(ss), qs.style.cssText = "padding:0.5rem 1.25rem;font:inherit", qs.addEventListener("click", (() => {
            as(Ms)
          })), bs.append(qs)
        };
        null !== ss.cancel && gs(ss.cancel, !1), gs(ss.confirm, !0)
      }))
    }
    var KM = qs(10905),
      nM = qs(774),
      IM = qs(782),
      kM = qs(2409),
      xM = qs(436),
      LM = qs(2794),
      TM = qs(38691),
      lM = qs(2797),
      AM = qs(41830),
      fM = qs(6364),
      RM = qs(44197),
      yM = qs(1087),
      CM = qs(1048),
      eM = qs(1083),
      hM = qs(4634),
      NM = qs(2402),
      uM = qs(2840),
      VM = qs(5115);
    let wM = null;
    var rM = qs(1480),
      jM = qs(1492),
      mM = qs(2243),
      sq = qs(5712),
      Mq = qs(5776),
      qq = qs(5281),
      Pq = qs(53),
      aq = qs(1014),
      Yq = qs(1105),
      bq = qs(1011),
      gq = qs(36320),
      vq = qs(1003),
      Fq = qs(44238),
      zq = qs(6504),
      Xq = qs(5737);
    var dq = qs(5748),
      oq = qs(36);

    function Bq(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var qs;
        const Ps = Ms(),
          as = ss ? Ps.getContext("webgl") : Ps.getContext("webgl2");
        return null !== as && (null === (qs = as.getExtension("WEBGL_lose_context")) || void 0 === qs || qs.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Oq = qs(38696),
      Jq = qs(1578),
      iq = qs(39415);
    const Dq = "[bloxd-wasm-client]",
      tq = [6e4, 12e4];
    let Gq, Zq = null;

    function Uq(ss, Ms) {
      clearTimeout(Gq), Zq = ss;
      const qs = (ss, Ps, as) => {
        Gq = setTimeout((() => {
          const {
            due: as,
            filledBefore: Ys
          } = (0, Oq.c)(), bs = function(ss, Ms, qs) {
            if (!(0, iq.b)()) return "gate";
            const Ps = ss.joined();
            return null === Ps ? "no-game" : Ps !== Zq ? "other-game" : ss.halted() ? "halted" : Ms > 0 ? null : qs > 0 ? "filled-before" : "none-listed"
          }(Ms, as, Ys);
          if ((0, Jq.logClientMeasurement)("wasm_cache_fill", {
              due: as,
              filledBefore: Ys,
              atS: Ps / 1e3
            }, {
              result: null !== bs && void 0 !== bs ? bs : "filling"
            }), null === bs) {
            console.info(`${Dq} wasm cache fill: downloading ${as} module(s) for the HTTP cache, ${Ps/1e3} s after playable`);
            const ss = performance.now();
            return void(0, Oq.e)().then((Ms => {
              let {
                downloaded: qs,
                failed: Ps
              } = Ms;
              const as = (0, Oq.c)().due,
                Ys = Math.round(performance.now() - ss),
                bs = Ps > 0 ? "failed" : as > 0 ? "left" : "filled";
              (0, Jq.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: qs,
                failed: Ps,
                left: as,
                ms: Ys
              }, {
                result: bs
              }), console.info(`${Dq} wasm cache fill ${bs}: ${qs} downloaded, ${Ps} failed, ${as} still due, ${Ys} ms`)
            }))
          }
          const gs = "gate" === bs ? void 0 : tq[ss + 1],
            vs = `${Dq} wasm cache fill skipped: ${bs}, ${Ps/1e3} s after playable, ${`${as} module(s) due, ${Ys} filled before`}${void 0===gs?"":"; checking again later"}`;
          "none-listed" === bs || "filled-before" === bs ? console.info(vs) : "gate" !== bs && console.warn(vs), void 0 !== gs && qs(ss + 1, gs, gs - Ps)
        }), as)
      };
      qs(0, tq[0], tq[0])
    }
    var Qq = qs(1191);
    var Wq = qs(40741),
      Eq = qs(44240);
    class cq {
      constructor(ss, Ms, qs) {
        this.showView = ss, this.holdForAd = Ms, this.render = qs
      }
      pointerUnlockRequestsChanged() {
        (0, Fq.F)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, Fq.r)())
        }]
      }
      setGameViewShown(ss) {
        this.showView(ss)
      }
      setGameView(ss) {
        (0, Eq.l)(ss)
      }
      videoAdHold(ss, Ms) {
        this.holdForAd(ss, Ms)
      }
      gameRender() {
        return this.render()
      }
    }
    class Sq {
      leave(ss) {
        ! function(ss) {
          if (null !== (0, ds.e)().websocketUrl) try {
            (0, es.Q)().leaveGame(ss)
          } finally {
            (0, ds.s)({
              websocketUrl: null
            })
          }
        }(ss)
      }
      isReplay() {
        return !1
      }
    }
    class pq {
      constructor(ss) {
        this.workMs = ss
      }
      watchFrameStarts(ss) {
        return (0, es.v)(ss)
      }
      watchFrames(ss) {
        return (0, es.s)(ss)
      }
      watchTicks(ss) {
        return (0, es.D)(ss)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Hq = qs(39064),
      Kq = qs(1660),
      nq = qs(44247);

    function Iq(ss) {
      return ss >= 0 ? Math.min(1, ss) : 0
    }

    function kq(ss, Ms) {
      const {
        fade: qs
      } = ss;
      return null === qs || Ms - qs.at >= qs.ms ? ss.volume : qs.from + (ss.volume - qs.from) * Math.max(0, (Ms - qs.at) / qs.ms)
    }

    function xq(ss) {
      const Ms = Object.entries(ss),
        qs = new Uint32Array(Ms.length);
      let Ps = 0;
      for (const [bs, [, gs]] of Ms.entries()) qs[bs] = gs.length, Ps += gs.length;
      const as = new Float64Array(3 * Ps);
      let Ys = 0;
      for (const [, bs] of Ms)
        for (const ss of bs) as.set(ss, Ys), Ys += 3;
      return {
        blocks: Ms.map((ss => {
          let [Ms] = ss;
          return Ms
        })).join("\0"),
        counts: qs,
        values: as
      }
    }
    class Lq {
      constructor(ss, Ms) {
        this.core = ss, this.warn = Ms, this.latest = 0
      }
      async feed() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tq;
        const Ms = ++this.latest;
        let qs;
        try {
          qs = await ss()
        } catch (Ps) {
          return void(this.core.isStopped || Ms !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", Ps))
        }
        Ms === this.latest && (this.core.setBlockColours(qs) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Tq() {
      return xq((await qs.e(259).then((() => qs(36648)))).averageColors)
    }
    var lq = qs(6510),
      Aq = qs(6512),
      fq = qs(38966),
      Rq = qs(5082),
      yq = qs(38657),
      Cq = qs(38934),
      eq = qs(763),
      hq = qs(40024),
      Nq = qs(758),
      uq = qs(450),
      Vq = qs(38896);
    const wq = [3e4, 12e4, 3e5];
    class rq extends Error {}
    const jq = {
      mobTypes: eq.p,
      vehicleTypes: hq.c,
      mobAiStates: eq.n,
      playerPoses: Nq.t
    };
    var mq = qs(38892),
      sP = qs(38913),
      MP = qs(38959),
      qP = qs(4584),
      PP = qs(44251),
      aP = qs(44257),
      YP = qs(2861),
      bP = qs(42146),
      gP = qs(6537),
      vP = qs(3785);
    const FP = vP.t.KeysDisabled | vP.t.LookFrozen | vP.t.ClicksSuppressed,
      zP = YP.m;
    var XP = (0, aP.c)("resumingConn");
    class dP {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = ss, this.now = Ms, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, XP, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new bP.b({
          reconnect: ss => this.reconnect(ss),
          isLive: () => ss.isLive(),
          onReconnected: Ms => {
            this.landed = Ms, ss.onReconnected(Ms), this.landIfResumed()
          },
          onGaveUp: (Ms, qs) => {
            this.abortAttempt(), ss.onGaveUp(Ms, qs)
          },
          freeze: Ms => {
            ss.eT(Ms), (0, gP.e)(FP, Ms ? FP : 0, "reconnectFreeze")
          },
          releaseSeat: ss => {
            this.releaseSeat(ss)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, PP.b)(this, XP)[XP]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(ss) {
        let {
          conn: Ms,
          graceMs: qs,
          sessionBased: Ps,
          replayOffer: as
        } = ss;
        this.session.onInitialInfo(qs, Ps), this.isResuming() && (this.initialInfoConn = Ms, this.initialInfoOffer = as, this.landIfResumed())
      }
      onResumeComplete(ss) {
        0 !== ss && (ss === (0, PP.b)(this, XP)[XP] ? ((0, PP.b)(this, XP)[XP] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ss))
      }
      onDropped(ss) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, PP.b)(this, XP)[XP] = 0, this.session.onConnectionLost(ss)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, PP.b)(this, XP)[XP] = 0, this.session.end()
      }
      reconnect(ss) {
        const Ms = this.attempt;
        if (null !== Ms && this.awaitingJoinRoom(Ms)) return Ms.result;
        this.abortAttempt();
        const qs = new AbortController,
          Ps = this.drops,
          as = {
            attachedAt: null
          },
          Ys = this.shell.reconnect(ss, qs.signal, (() => {
            as.attachedAt = this.now()
          })).then((ss => {
            if (this.clearAttempt(bs), this.drops !== Ps) throw new Error("the resumed room dropped before its attempt settled");
            return ss
          }), (ss => {
            throw this.clearAttempt(bs), ss
          })),
          bs = {
            abort: qs,
            socket: as,
            result: Ys
          };
        return this.attempt = bs, Ys
      }
      clearAttempt(ss) {
        this.attempt === ss && (this.attempt = null)
      }
      abortAttempt() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const Ms = this.attempt;
        this.attempt = null, null === Ms || void 0 === Ms || Ms.abort.abort(ss)
      }
      awaitingJoinRoom(ss) {
        const Ms = ss.socket.attachedAt;
        return null !== Ms && this.now() - Ms < zP
      }
      releaseSeat(ss) {
        const Ms = this.attempt,
          qs = null !== Ms && this.awaitingJoinRoom(Ms);
        this.abortAttempt(new PM.r), qs || this.shell.releaseSeat(ss)
      }
      landIfResumed() {
        const ss = this.landed;
        if (null !== ss && ss.conn === this.initialInfoConn) {
          const Ms = this.initialInfoOffer && this.completedEarlyConn !== ss.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !Ms) return void this.session.onResumed();
          (0, PP.b)(this, XP)[XP] = ss.conn, this.session.onResuming()
        }
      }
    }
    var oP = qs(42149),
      BP = qs(44265),
      OP = qs(38920),
      JP = qs(38915),
      iP = qs(2713),
      DP = qs(2326),
      tP = qs(5565),
      GP = qs(38943),
      ZP = qs(6762);

    function UP(ss) {
      let {
        pack: Ms,
        gameSource: qs
      } = ss;
      if (null !== qs && "" !== qs) return `game:${qs}`;
      if (null === Ms) return "default";
      const {
        id: Ps,
        version: as
      } = Ms.metaData;
      if (Ps !== iP.l.CUSTOM) return `${Ps}@${as}`;
      const Ys = [];
      for (const bs of [Ms.textureOverrides, Ms.modelOverrides, Ms.animations])
        for (const [ss, Ms] of Object.entries(null !== bs && void 0 !== bs ? bs : {})) Ys.push(`${ss}:${Ms.length}`);
      return `${Ps}:${(0,DP.q)(Ys.join())}`
    }
    var QP = qs(5764),
      WP = qs(5093),
      EP = qs(44271),
      cP = qs(1057),
      SP = qs(5095),
      pP = qs(90),
      HP = qs(4677),
      KP = qs(4648),
      nP = qs(4667),
      IP = qs(4657),
      kP = qs(5849),
      xP = qs(5578),
      LP = qs(38995),
      TP = qs(38992);
    var lP = qs(5261),
      AP = qs(3793),
      fP = qs(1985),
      RP = qs(2036),
      yP = qs(1567),
      CP = qs(1107),
      eP = qs(800),
      hP = qs(987),
      NP = qs(42170),
      uP = qs(3802),
      VP = qs(6529),
      wP = qs(4321),
      rP = qs(44276);
    const jP = 1e3 / 72,
      mP = 1e3,
      sa = {
        look: 1 / 0,
        press: 1 / 0
      };
    let Ma = null,
      qa = !1;

    function Pa(ss, Ms) {
      if (!qa) return;
      null !== Ma && Ma[Ms ? "lookStamps" : "pressStamps"]++;
      const qs = Ms ? "look" : "press";
      ss < sa[qs] && (sa[qs] = ss)
    }

    function aa(ss, Ms, qs, Ps) {
      if ("mid_frames" !== Ms) return ss;
      const {
        parts: as,
        overridden: Ys
      } = (0, IP.j)();
      if (!as.has("transfer")) return console.info(`[mid frames] parts ${[...as].join(",")||"none"}: no transfer`), ss;
      Ys && console.info(`[mid frames] parts ${[...as].join(",")}`);
      const bs = qs ? Ps ? function() {
        var ss;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const Ms = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === Ms || void 0 === Ms || null === (ss = Ms.getExtension("WEBGL_lose_context")) || void 0 === ss || ss.loseContext(), null !== Ms
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== bs ? (console.info(`[mid frames] none this session: ${bs}`), ss) : ss.transferControlToOffscreen()
    }
    class Ya {
      constructor() {
        this.element = null
      }
      set(ss) {
        if (ss === (null !== this.element)) return;
        var Ms;
        if (!ss) return null === (Ms = this.element) || void 0 === Ms || Ms.remove(), void(this.element = null);
        const qs = document.createElement("div");
        qs.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(qs), qs.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = qs
      }
    }
    class ba {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = ss, this.sumMs = 0, this.count = 0
      }
      add(ss) {
        this.sumMs += ss, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * ss) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class ga {
      constructor(ss, Ms, qs) {
        var Ps, as;
        this.arm = ss, this.offscreen = Ms, this.host = qs, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Ya, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, wP.r)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new ba(null === (Ps = this.lagSamples) || void 0 === Ps ? void 0 : Ps.raf), this.lagMid = new ba(null === (as = this.lagSamples) || void 0 === as ? void 0 : as.mid), this.parts = void 0, this.partsOverridden = void 0;
        const {
          parts: Ys,
          overridden: bs
        } = (0, IP.j)();
        this.parts = Ys, this.partsOverridden = bs, this.since = performance.now(), qa = !0, sa.look = 1 / 0, sa.press = 1 / 0, null !== this.lagSamples && (Ma = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(ss, Ms, qs, Ps) {
          window.__bloxdMidFrameLag = () => ({
            arm: ss,
            offscreen: Ms,
            raf: va(qs.raf),
            mid: va(qs.mid),
            counts: {
              ...Ps
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, Ma))
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer")
      }
      holds(ss, Ms) {
        return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && ss && !(0, rP.g)(mP, Ms)
      }
      animationFrame(ss) {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.skip("late")), null !== this.lastRafMs && (this.intervals.push(ss - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = ss
      }
      afterAnimationFrame(ss, Ms, qs) {
        const Ps = performance.now();
        "drawn" === Ms && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, Ps, !0));
        const as = this.host.inGame();
        if (this.hold.set(this.holds(as, Ps)), Ps - this.since >= 6e4 && this.mz(Ps), !this.drawsMids) return;
        const Ys = this.intervalMs(),
          bs = this.skipWhy(as, Ys, Ms, Ps - qs, Ps);
        null === bs ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, ss + Ys / 2 - Ps))) : this.skip(bs)
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), qa = !1, this.mz(performance.now())
      }
      skipWhy(ss, Ms, qs, Ps, as) {
        return ss ? document.hidden ? "hidden" : (0, rP.g)(mP, as) ? "projected" : Ms >= jP && Ms <= 20 ? "paced" === qs ? "gpu_paced" : Math.max(Ps, this.midCostMs) > Ms / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, rP.g)(mP, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const ss = performance.now(),
          Ms = this.host.runMid(ss);
        switch (this.midCostMs = performance.now() - ss, Ms) {
          case lq.Wb.Drawn:
            this.midDrawn++, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case lq.Wb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case lq.Wb.NotDrawn:
            this.skip("not_drawn");
            break;
          case lq.Wb.Refused:
            this.skip("refused"), this.countRefusal(ss)
        }
      }
      intervalMs() {
        var ss;
        const Ms = [...this.intervals].sort(((ss, Ms) => ss - Ms));
        return 0 === Ms.length ? Number.NaN : null !== (ss = Ms[Ms.length >> 1]) && void 0 !== ss ? ss : Number.NaN
      }
      skip(ss) {
        var Ms;
        this.skips.set(ss, (null !== (Ms = this.skips.get(ss)) && void 0 !== Ms ? Ms : 0) + 1), null !== this.lagSamples && this.count(`skip_${ss}`)
      }
      countRefusal(ss) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const Ms = this.host.midRefusal(ss);
        0 === Ms && this.count("refused_unexplained");
        for (let qs = 0; qs < 32; qs++) Ms & 1 << qs && this.count(`refused_bit_${qs}`)
      }
      count(ss) {
        var Ms;
        null !== this.lagSamples && null !== Ma && (Ma[ss] = (null !== (Ms = Ma[ss]) && void 0 !== Ms ? Ms : 0) + 1)
      }
      drew(ss, Ms, qs) {
        const Ps = qs ? Math.min(sa.look, sa.press) : sa.look;
        Ps !== 1 / 0 && ss.add(Ms - Ps), sa.look = 1 / 0, qs && (sa.press = 1 / 0)
      }
      mz(ss) {
        var Ms, qs;
        const Ps = (ss - this.since) / 1e3;
        if (0 === this.rafDrawn || Ps <= 0) return void(this.since = ss);
        const as = this.intervalMs(),
          Ys = {
            seconds: Math.round(Ps),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / Ps * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(as) ? Math.round(10 * as) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count
          };
        for (const [bs, gs] of this.skips) Ys[`skip_${bs}`] = gs;
        (0, Jq.logClientMeasurement)("mid_frames", Ys, {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }), this.since = ss, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new ba(null === (Ms = this.lagSamples) || void 0 === Ms ? void 0 : Ms.raf), this.lagMid = new ba(null === (qs = this.lagSamples) || void 0 === qs ? void 0 : qs.mid)
      }
    }

    function va(ss) {
      const Ms = [...ss].sort(((ss, Ms) => ss - Ms)),
        qs = ss => {
          var qs;
          return 0 === Ms.length ? null : null !== (qs = Ms[Math.min(Ms.length - 1, Math.ceil(ss * Ms.length) - 1)]) && void 0 !== qs ? qs : null
        };
      return {
        n: Ms.length,
        p50: qs(.5),
        p90: qs(.9),
        p99: qs(.99)
      }
    }
    const Fa = new Set([lq.Eb.KeyDown, lq.Eb.MouseMove, lq.Eb.MouseDown, lq.Eb.Wheel, lq.Eb.TouchStart, lq.Eb.TouchMove]);

    function za(ss) {
      return (ss.shiftKey ? lq.Zb.Shift : 0) | (ss.ctrlKey ? lq.Zb.Ctrl : 0) | (ss.altKey ? lq.Zb.Alt : 0) | (ss.metaKey ? lq.Zb.Meta : 0) | ("repeat" in ss && ss.repeat ? lq.Zb.Repeat : 0) | (ss.isTrusted ? 0 : lq.Zb.Untrusted | function(ss) {
        try {
          const {
            editable: Ms,
            outsideView: qs
          } = (0, NP.h)(ss.target);
          return (Ms ? lq.Zb.UntrustedEditable : 0) | (qs ? lq.Zb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(ss))
    }

    function Xa(ss) {
      return "touchOnly" !== (0, eP.c)() && "function" === typeof ss.requestPointerLock && !(0, CP.e)(navigator.userAgent)
    }

    function da(ss) {
      return 0 === ss.button ? ss.altKey ? VP.k["Alt+Left Click"] : VP.k.Mouse1 : 1 === ss.button ? VP.k.Mouse2 : VP.k.Mouse3
    }
    const oa = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Ba = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Oa = 32768,
      Ja = 1;

    function ia(ss) {
      return Math.min(Math.max(Math.round(ss), 0), 65535)
    }

    function Da(ss, Ms, qs) {
      const Ps = [],
        as = (ss, Ms, qs, as) => {
          const Ys = ss => {
            (0, RP.u)(ss) || qs(ss)
          };
          ss.addEventListener(Ms, Ys, as), Ps.push((() => {
            ss.removeEventListener(Ms, Ys, as)
          }))
        },
        Ys = {
          capture: !0,
          passive: !0
        },
        bs = (ss, qs, Ps, as, Ys) => (!(0, uP.b)() || !Fa.has(ss)) && (Ms(ss, qs, Ps, as, Ys), !0),
        gs = () => document.pointerLockElement === ss,
        vs = (0, hP.h)(),
        Fs = ss => {
          ss.ctrlKey && qs.ctrlCombosAreGames() && !(0, gP.d)(ss.target) && ss.preventDefault()
        },
        zs = (ss, Ps, as) => {
          qs.inspect(ss, Ps, !1), Ms(lq.Eb.KeyUp, Ps, 0, 0, (0, AP.t)(as, ss.timeStamp)), qs.keyReleased(Ps)
        },
        Xs = new Map,
        ds = (ss, Ms, qs) => ss[qs] || ("AltRight" === Ms || "ControlLeft" === Ms) && ss.getModifierState("AltGraph"),
        os = new Map,
        Bs = () => {
          Xs.clear(), os.clear()
        },
        Os = ss => {
          if (ss.isTrusted && document.hasFocus())
            for (const [Ms, qs] of os) os.delete(Ms), ds(ss, Ms, qs) || (Xs.delete(Ms), zs(ss, VP.k[Ms], za(ss)))
        };
      ss.tabIndex = -1;
      let is = 0,
        Ds = 0;
      const ts = () => {
          const Ms = ss.getBoundingClientRect();
          is = Ms.left, Ds = Ms.top
        },
        Gs = !qs.canLock(),
        Zs = Gs && (0, CP.e)(navigator.userAgent);
      let Us = "mouse";
      const Qs = () => !gs() && ("mouse" === Us || !qs.touchUiShown()),
        Ws = (ss, Ms, qs) => {
          const Ps = (ia(ss.clientX - is) | ia(ss.clientY - Ds) << 16) >>> 0;
          bs(lq.Eb.MouseMove, lq.bc.Point, Ms, qs, Ps)
        };
      let Es = !1,
        cs = 0;
      const Ss = () => {
        Es && (Es = !1, qs.viewShown() && (0, Fq.X)())
      };
      Ps.push((() => {
        clearTimeout(cs)
      })), as(window, "keydown", (ss => {
        "Escape" === ss.key ? (0, Fq.L)(!0) : ss.repeat || (0, gP.d)(ss.target) || (Es = !0, clearTimeout(cs), cs = window.setTimeout(Ss, 0))
      }), Ys), as(window, "keydown", (ss => {
        Ss(), Fs(ss), Os(ss);
        const Ms = VP.k[ss.code];
        if ("number" !== typeof Ms || !qs.viewShown()) return;
        const Ps = (0, gP.d)(ss.target);
        Ps || !qs.prevents(Ms) && !oa.has(ss.code) || ss.preventDefault(), ss.repeat || qs.inspect(ss, Ms, !0), bs(lq.Eb.KeyDown, Ms, 0, 0, (0, AP.t)(za(ss), ss.timeStamp)) && Xs.set(ss.code, Ms), Ps || qs.keyPressed(Ms)
      }), {
        capture: !1,
        passive: !1
      }), as(window, "keyup", (ss => {
        "Escape" === ss.key && (0, Fq.L)(!1), Fs(ss), Xs.delete(ss.code), os.delete(ss.code), Os(ss);
        const Ms = VP.k[ss.code];
        "number" === typeof Ms && zs(ss, Ms, za(ss))
      }), {
        capture: !0,
        passive: !1
      }), as(window, "mousemove", (ss => {
        "mouse" === Us && Qs() ? Ws(ss, ss.movementX, ss.movementY) : gs() ? (Pa(ss.timeStamp, !0), bs(lq.Eb.MouseMove, lq.bc.Stamped, ss.movementX, ss.movementY, (0, AP.t)(0, ss.timeStamp))) : bs(lq.Eb.MouseMove, 0, ss.movementX, ss.movementY, 0)
      }), Ys);
      let ps = 0,
        Hs = 0;
      const Ks = [];
      let ns = !1,
        Is = !1;
      as(ss, "mousedown", (ss => {
        if ((0, uP.b)()) return;
        Os(ss);
        const Ps = 1 << ss.button;
        if (!gs() && (0, Fq.V)() && (0, Fq.g)() && (Is = !0, !ns)) return void(ps |= Ps);
        ps &= ~Ps;
        const as = ss.button <= 2 ? da(ss) : void 0;
        void 0 !== as && (Ks[ss.button] = as, qs.inspect(ss, as, !0)), Qs() && Ws(ss, 0, 0), Ms(lq.Eb.MouseDown, ss.button, ss.clientX, ss.clientY, (0, AP.t)(za(ss), ss.timeStamp)), Hs |= Ps, void 0 !== as && qs.keyPressed(as)
      }), Ys), as(window, "mouseup", (ss => {
        var Ps;
        Os(ss);
        const as = 1 << ss.button,
          Ys = 0 !== (ps & ~Hs & as);
        if (ps &= ~as, Hs &= ~as, Ys) return;
        const bs = ss.button <= 2 ? null !== (Ps = Ks[ss.button]) && void 0 !== Ps ? Ps : da(ss) : void 0;
        void 0 !== bs && qs.inspect(ss, bs, !1), Ms(lq.Eb.MouseUp, ss.button, ss.clientX, ss.clientY, (0, AP.t)(za(ss), ss.timeStamp)), void 0 !== bs && qs.keyReleased(bs)
      }), Ys), as(ss, "contextmenu", (ss => {
        ss.preventDefault()
      }), {
        passive: !1
      });
      const ks = ss => {
        (gs() || (0, Fq.o)() && (0, yP.B)()) && (ss.ctrlKey || vs && !document.fullscreenElement) && ss.preventDefault()
      };
      as(ss, "wheel", (ss => {
        ks(ss), Os(ss), bs(lq.Eb.Wheel, ss.deltaMode, ss.deltaX, ss.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const xs = {
          capture: !0,
          passive: !1
        },
        Ls = ss => {
          ss ? window.addEventListener("wheel", ks, xs) : window.removeEventListener("wheel", ks, xs)
        };
      Ls((0, Fq.o)()), Ps.push((0, Fq.z)(Ls)), Ps.push((() => {
        Ls(!1)
      }));
      const Ts = new Map,
        ls = new Set,
        As = ss => {
          const Ms = "stylus" === ss.touchType;
          for (const qs of Ts.values())
            if (!qs.touched && (Ms || Math.abs(ss.clientX - qs.x) <= Ja && Math.abs(ss.clientY - qs.y) <= Ja)) return qs.touched = !0, !0;
          return !1
        },
        fs = ss => 32767 & ss,
        Rs = new Set,
        ys = ss => qs => {
          Pa(qs.timeStamp, ss === lq.Eb.TouchMove);
          const Ps = (0, AP.t)(za(qs), qs.timeStamp);
          ss !== lq.Eb.TouchStart && ss !== lq.Eb.TouchMove || ((ss, qs) => {
            const Ps = ss.touches;
            if (Ps)
              for (const as of Rs) {
                let ss = !1;
                for (let Ms = 0; Ms < Ps.length && !ss; Ms++) ss = fs(Ps[Ms].identifier) === as;
                ss || (Rs.delete(as), Ms(lq.Eb.TouchCancel, as, 0, 0, qs))
              }
          })(qs, Ps);
          const as = qs.changedTouches;
          for (let Ms = 0; Ms < as.length; Ms++) {
            const qs = as[Ms];
            if (ss === lq.Eb.TouchStart && As(qs) && ls.add(qs.identifier), ls.has(qs.identifier)) {
              ss !== lq.Eb.TouchEnd && ss !== lq.Eb.TouchCancel || ls.delete(qs.identifier);
              continue
            }
            const Ys = fs(qs.identifier),
              gs = bs(ss, Ys, qs.clientX - is, qs.clientY - Ds, Ps);
            ss === lq.Eb.TouchStart ? gs && Rs.add(Ys) : ss !== lq.Eb.TouchMove && Rs.delete(Ys)
          }
        },
        Cs = ys(lq.Eb.TouchStart);
      as(ss, "touchstart", (ss => {
        ss.preventDefault(), (0, uP.b)() || (qs.touchStarting(), Cs(ss))
      }), {
        passive: !1
      }), as(ss, "touchmove", ys(lq.Eb.TouchMove), Ys), as(ss, "touchend", ys(lq.Eb.TouchEnd), Ys), as(ss, "touchcancel", ys(lq.Eb.TouchCancel), Ys);
      const es = ss => Oa | 32767 & ss,
        hs = (ss, Ms) => {
          bs(ss, es(Ms.pointerId), Ms.clientX - is, Ms.clientY - Ds, (0, AP.t)(za(Ms), Ms.timeStamp))
        };
      as(window, "pointerdown", (Ms => {
        Us = Ms.pointerType, "mouse" === Ms.pointerType && Ms.target !== ss && qs.viewShown() && (0, Fq.Z)()
      }), Ys), as(ss, "pointerdown", (ss => {
        "pen" === ss.pointerType && 0 === ss.button && (0, Fq.o)() && (0, yP.B)() && (ss.preventDefault(), (0, uP.b)() || (Ts.set(ss.pointerId, {
          x: ss.clientX,
          y: ss.clientY,
          touched: !1
        }), qs.touchStarting(), hs(lq.Eb.TouchStart, ss)))
      }), {
        passive: !1
      }), as(window, "pointermove", (ss => {
        Us = (ss => Zs && "touch" === ss.pointerType && 0 === ss.buttons)(ss) ? "mouse" : ss.pointerType, Ts.has(ss.pointerId) && hs(lq.Eb.TouchMove, ss), "mouse" !== Us && Qs() && Ws(ss, 0, 0)
      }), Ys);
      const Ns = ss => Ms => {
        Ts.delete(Ms.pointerId) && hs(ss, Ms)
      };
      as(window, "pointerup", Ns(lq.Eb.TouchEnd), Ys), as(window, "pointercancel", Ns(lq.Eb.TouchCancel), Ys);
      let us = 0,
        Vs = !1;
      const ws = () => {
          us = 0, Vs && qs.coverHeld() || (ts(), qs.resized())
        },
        rs = () => {
          if (Vs && qs.coverHeld()) return;
          const ss = qs.sizeCanvas();
          null !== ss && (Vs = !0, Ms(lq.Eb.Resize, 0, ss.cssWidth, ss.cssHeight, (0, AP.m)(ss.renderScale))), ts(), qs.resized(), 0 === us && (us = requestAnimationFrame(ws))
        };
      as(window, "resize", rs, Ys), Ps.push(qs.watchRenderScale(rs)), Ps.push((() => {
        cancelAnimationFrame(us)
      })), as(window, "focus", (ss => {
        ss.isTrusted && (Ms(lq.Eb.Focus, 0, 0, 0, 0), qs.viewShown() && (0, Fq.Z)())
      }), {
        passive: !0
      });
      const ms = () => {
          (0, Fq.L)(!1), ps = 0
        },
        sM = () => {
          Rs.clear(), Ts.clear(), ls.clear()
        };
      let MM = 0,
        qM = 0;
      as(window, "blur", (Ps => {
        ms(), (0, Fq.l)();
        for (const ss of Xs.keys()) {
          const Ms = Ba.get(ss);
          void 0 !== Ms && os.set(ss, Ms)
        }
        Ps.isTrusted && ((ss => {
          for (const [qs, Ps] of Ts) Ms(lq.Eb.TouchCancel, es(qs), Ps.x, Ps.y, (0, AP.t)(0, ss));
          Ts.clear()
        })(Ps.timeStamp), Ms(lq.Eb.Blur, lq.q.KeepTouches, 0, 0, 0)), vs && Ps.isTrusted && (clearTimeout(qM), qM = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const ss of Xs.values()) zs(Ps, ss, 0);
            Bs()
          }
        }), 0)), clearTimeout(MM), MM = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, yP.B)() && qs.viewShown() && ss.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Ps.push((() => {
        clearTimeout(MM), clearTimeout(qM)
      })), as(window, "mousedown", (Ms => {
        vs && Ms.isTrusted && !document.hasFocus() && (0, yP.B)() && qs.viewShown() && (window.focus(), ss.focus({
          preventScroll: !0
        }))
      }), Ys), as(document, "visibilitychange", (() => {
        document.hidden ? (Ms(lq.Eb.Blur, 0, 0, 0, 0), sM()) : document.hasFocus() && Ms(lq.Eb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Ps.push((0, uP.f)((() => {
        ms(), Ms(lq.Eb.Blur, lq.q.Release, 0, 0, 0), qs.keysReleased(), Bs(), Hs = 0, sM(), Ms(lq.Eb.Joystick, 0, 0, 0, 0), document.hasFocus() && Ms(lq.Eb.Focus, 0, 0, 0, 0)
      })));
      const PM = () => Gs && !(0, Fq.o)() ? lq.Dc.Lockless : lq.Dc.Released,
        aM = () => {
          gs() && (ns = !1, Is = !1), Ms(lq.Eb.PointerLock, gs() ? lq.Dc.Locked : PM(), 0, 0, 0), (0, Fq.R)(gs())
        };
      return as(document, "pointerlockchange", aM, {
        passive: !0
      }), as(document, "pointerlockerror", (() => {
        ns ||= Is, Is = !1, (0, Fq.v)()
      }), {
        passive: !0
      }), Gs && Ps.push((0, Fq.z)((() => {
        Ms(lq.Eb.PointerLock, PM(), 0, 0, 0)
      }))), rs(), Ms(document.hasFocus() ? lq.Eb.Focus : lq.Eb.Blur, 0, 0, 0, 0), aM(), () => {
        for (const ss of Ps.splice(0)) ss()
      }
    }
    var ta = qs(4972),
      Ga = qs(36346),
      Za = qs(36339),
      Ua = qs(2355);
    const Qa = new Map(VP.c.map(((ss, Ms) => [ss, Ms]))),
      Wa = ["jump", "primary-fire", "alt-fire"],
      Ea = ["primary-fire", "alt-fire"];

    function ca(ss) {
      return `${Ua.b}${ss}`
    }
    const Sa = ["forward", "backward", "left", "right", "sprint", "jump"];

    function pa(ss) {
      const Ms = [];
      for (const qs of ss) {
        const ss = "string" === typeof qs ? VP.k[qs] : void 0;
        "number" === typeof ss && Ms.push(ss)
      }
      return Ms
    }
    class Ha {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [ss, Ms] of Object.entries(VP.f)) this.keys.set(ss, Ms);
        this.updateKeySets()
      }
      prevents(ss) {
        return this.preventKeys.has(ss)
      }
      moves(ss) {
        return this.movementKeys.has(ss)
      }
      checks(ss, Ms) {
        return (Ms ? this.checkedDown : this.checkedUp).has(ss)
      }
      sync(ss, Ms) {
        for (const [qs, Ps] of this.keys) {
          const as = ss(ca(qs)),
            Ys = Array.isArray(as) ? pa(as) : VP.f[qs];
          (Ys.length !== Ps.length || Ys.some(((ss, Ms) => ss !== Ps[Ms]))) && this.bind(qs, Ys, Ms)
        }
      }
      bind(ss, Ms, qs) {
        const Ps = Qa.get(ss);
        if (void 0 !== Ps) {
          qs(lq.Eb.Binding, 0, 0, 0, Ps | lq.m.Clear << 8);
          for (const Ys of [...Ms, ...null !== (as = VP.j[ss]) && void 0 !== as ? as : []]) {
            var as;
            qs(lq.Eb.Binding, Ys, 0, 0, Ps | lq.m.Add << 8)
          }
          this.keys.set(ss, Ms), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const Ps of VP.l)
          for (const Ms of null !== (ss = this.keys.get(VP.c[Ps])) && void 0 !== ss ? ss : []) {
            var ss;
            this.preventKeys.add(Ms)
          }
        this.movementKeys.clear();
        for (const Ps of Sa)
          for (const ss of null !== (Ms = this.keys.get(Ps)) && void 0 !== Ms ? Ms : []) {
            var Ms;
            this.movementKeys.add(ss)
          }
        for (const [Ps, as] of [
            [this.checkedDown, Wa],
            [this.checkedUp, Ea]
          ]) {
          Ps.clear();
          for (const ss of as)
            for (const Ms of null !== (qs = this.keys.get(ss)) && void 0 !== qs ? qs : []) {
              var qs;
              Ps.add(Ms)
            }
        }
      }
    }
    var Ka = qs(6520),
      na = qs(39567);
    const Ia = "[bloxd-wasm-client]";

    function ka() {
      return "inGame" === BM.d.get("gameState") && !(0, fP.s)()
    }
    let xa = null;

    function La(ss, Ms) {
      xa && Ms.writePendingInput() && xa.push(function(ss, Ms) {
        let qs = "";
        for (const Ps of Ms) qs += Ps.toString(16).padStart(2, "0");
        return qs ? `${ss} ${qs}` : String(ss)
      }(ss, Ms.rings.input.written()))
    }
    const Ta = [];

    function la(ss, Ms, qs, Ps) {
      ss === lq.ib.InputAction && Ps === lq.zb && Ta.push(Ms.getUint32(qs, !0))
    }
    var Aa = qs(44278),
      fa = qs(38928);
    const Ra = 6e4,
      ya = 3e5;
    var Ca = qs(5487);
    var ea = qs(39032),
      ha = qs(44284),
      Na = qs(9);

    function ua(ss, Ms) {
      const qs = Na.qb.encode(Ms);
      ! function(ss, Ms) {
        let qs = Ms >= 0 ? 2 * Ms : 2 * -Ms - 1;
        for (; qs >= 128;) ss.push(qs % 128 | 128), qs = Math.floor(qs / 128);
        ss.push(qs)
      }(ss, qs.length);
      for (const Ps of qs) ss.push(Ps)
    }
    let Va, wa, ra;
    (() => {
      const ss = [0, "s", "length", 182, 2, "c", 1, 245, 7, "f", 4, 10, 135, 172, 70, 166, "resolv", "e", "then", 196, 128, 8, !1, "a", "postCo", "okies", void 0, !0, "d", 3, 75, 98, 216, 52, 227, 90, 1023, 195, 181, 65536, 237, 55296, 56320, 206, 6, 12, 63, 106, 192, 210, "Invalid byte index", 113, 86, 255, 224, "b", 31, "Invalid continuation byte", 240, 104, 15, 18, null, "N", 96, 176, 5, 43, 21, 207, "=", 112, 169, 129, 201, 38, "Block ", "image "];

      function Ms() {}
      const Ps = (ss[0], Na[ss[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=" + ss[70]),
        as = (ss[0], Na[ss[1]])("QkFCWUxPTg=="),
        Ys = (ss[0], Na[ss[1]])("QW5kZXNpdGU="),
        bs = (ss[0], Na[ss[1]])("U21vb3RoIEdyYW5pdGU="),
        gs = (ss[0], Na[ss[1]])("RGlvcml0ZQ=="),
        vs = async (Ps, as, Ys, bs) => {
          "kf_nnj" in Ms && function(...Ms) {
            zs(Ms[ss[2]] = ss[0], Ms[-ss[15]] = function(...Ms) {
              if (zs(Ms[ss[2]] = ss[6], Ms[-ss[3]] = Ms[ss[0]].length), Ms[-ss[3]] < ss[4]) return ss[0];
              if (zs(Ms[ss[4]] = Math.max(...Ms[ss[0]]), Ms[ss[5]] = Math.min(...Ms[ss[0]])), Ms[ss[4]] === Ms[ss[5]]) return ss[0];
              for (zs(Ms[ss[10]] = Array(Ms[-ss[3]] - ss[6]).fill(Number.MAX_SAFE_INTEGER), Ms[ss[11]] = Array(Ms[-ss[3]] - ss[6]).fill(Number.MIN_SAFE_INTEGER), Ms[ss[9]] = Math.ceil((Ms[ss[4]] - Ms[ss[5]]) / (Ms[-ss[3]] - ss[6])), Ms[ss[8]] = ss[0]), Ms[ss[7]] = ss[0]; Ms[ss[7]] < Ms[-ss[3]]; Ms[ss[7]]++) Ms[ss[0]][Ms[ss[7]]] !== Ms[ss[5]] && Ms[ss[0]][Ms[ss[7]]] !== Ms[ss[4]] && zs(Ms[ss[8]] = Math.floor((Ms[ss[0]][Ms[ss[7]]] - Ms[ss[5]]) / Ms[ss[9]]), Ms[ss[10]][Ms[ss[8]]] = Math.min(Ms[ss[10]][Ms[ss[8]]], Ms[ss[0]][Ms[ss[7]]]), Ms[ss[11]][Ms[ss[8]]] = Math.max(Ms[ss[11]][Ms[ss[8]]], Ms[ss[0]][Ms[ss[7]]]));
              for (zs(Ms[ss[13]] = Number.MIN_SAFE_INTEGER, Ms[-ss[14]] = Ms[ss[5]]), Ms[ss[12]] = ss[0]; Ms[ss[12]] < Ms[-ss[3]] - ss[6]; Ms[ss[12]]++) Ms[ss[10]][Ms[ss[12]]] === Number.MAX_SAFE_INTEGER && Ms[ss[11]][Ms[ss[12]]] === Number.MIN_SAFE_INTEGER || zs(Ms[ss[13]] = Math.max(Ms[ss[13]], Ms[ss[10]][Ms[ss[12]]] - Ms[-ss[14]]), Ms[-ss[14]] = Ms[ss[11]][Ms[ss[12]]]);
              return Ms[ss[13]] = Math.max(Ms[ss[13]], Ms[ss[4]] - Ms[-ss[14]]), Ms[ss[13]]
            }, console.log(Ms[-ss[15]]))
          }();
          const [{
            clientSideServerUrls: gs
          }, {
            HttpPayloadType: vs,
            postJsonWithMetricsCookiesAndCustomResponse: Fs
          }] = await Promise.all([Promise[ss[16] + ss[17]]()[ss[18]]((() => qs(1480))), Promise[ss[16] + ss[17]]()[ss[18]](((...Ps) => (Ps[ss[2]] = ss[0], "D_UAGE" in Ms && function(...Ms) {
            zs(Ms[ss[2]] = ss[0], Ms[ss[23]] = function(qs) {
              var Ps = [];
              return (qs === ss[6] || qs >= ss[10]) && Ms[-ss[19]](Ps, [], qs, ss[0]), Ps
            }, Ms[-ss[19]] = function(...qs) {
              for (qs[ss[2]] = ss[10], qs[ss[10]] = qs[ss[29]]; qs[ss[10]] < qs[ss[4]]; qs[ss[10]]++) {
                if (qs[ss[6]].length !== qs[ss[10]]) return;
                for (qs[-ss[20]] = ss[0]; qs[-ss[20]] < qs[ss[4]]; qs[-ss[20]]++) Ms[ss[4]](qs[ss[6]], [qs[ss[10]], qs[-ss[20]]]) && (zs(qs[ss[6]].push([qs[ss[10]], qs[-ss[20]]]), Ms[-ss[19]](qs[ss[0]], qs[ss[6]], qs[ss[4]], qs[ss[10]] + ss[6])), qs[ss[6]].length === qs[ss[4]] && qs[ss[0]].push(Ms[-ss[21]](qs[ss[6]])), qs[ss[6]].pop())
              }
            }, Ms[-ss[21]] = function(Ms) {
              var qs, Ps, as = [];
              for (qs = Ms.length, Ps = ss[0]; Ps < qs; Ps++) {
                var Ys;
                for (as[Ps] = "", Ys = ss[0]; Ys < qs; Ys++) as[Ps] += Ms[Ps][ss[6]] === Ys ? "Q" : "."
              }
              return as
            }, Ms[ss[4]] = function(Ms, qs) {
              var Ps, as = Ms.length;
              for (Ps = ss[0]; Ps < as; Ps++) {
                if (Ms[Ps][ss[0]] === qs[ss[0]] || Ms[Ps][ss[6]] === qs[ss[6]]) return ss[22];
                if (Math.abs((Ms[Ps][ss[0]] - qs[ss[0]]) / (Ms[Ps][ss[6]] - qs[ss[6]])) === ss[6]) return ss[22]
              }
              return ss[27]
            }, console.log(Ms[ss[23]]))
          }(), qs(1377))))]), Xs = gs.getHttpUrlFromWebSocketUrl(Ps.endpoint), ds = Ps[ss[24] + ss[25]] === ss[62] ? ss[26] : await Ps[ss[24] + ss[25]]();
          await Fs("" + Xs + as, Ys, {
            ["retrie" + ss[1]]: bs
          }, vs.blob, ds)
        };
      Va = async (qs, Ps) => {
        "xeBJeiU" in Ms && function(...Ms) {
          zs(Ms[ss[2]] = ss[0], Ms[ss[28]] = function(...qs) {
            return qs[ss[2]] = ss[4], Ms[ss[17]]({}, qs[ss[0]], qs[ss[6]])
          }, Ms[ss[17]] = function(qs, Ps, as) {
            var Ys, bs, gs, vs = {};
            if (qs[Ps + as] !== ss[26]) return qs[Ps + as];
            if (Ps === as) return ss[27];
            for (Ys = ss[0]; Ys < Ps.length; Ys++) vs[Ps[Ys]] === ss[26] && (vs[Ps[Ys]] = ss[0]), vs[as[Ys]] === ss[26] && (vs[as[Ys]] = ss[0]), zs(vs[Ps[Ys]]++, vs[as[Ys]]--);
            for (bs in vs)
              if (vs[bs] !== ss[0]) return qs[Ps + as] = ss[22], ss[22];
            for (gs = ss[6]; gs < Ps.length; gs++)
              if (Ms[ss[17]](qs, Ps.substr(ss[0], gs), as.substr(ss[0], gs)) && Ms[ss[17]](qs, Ps.substr(gs), as.substr(gs)) || Ms[ss[17]](qs, Ps.substr(ss[0], gs), as.substr(as.length - gs)) && Ms[ss[17]](qs, Ps.substr(gs), as.substr(ss[0], as.length - gs))) return qs[Ps + as] = ss[27], ss[27];
            return qs[Ps + as] = ss[22], ss[22]
          }, console.log(Ms[ss[28]]))
        }();
        const as = function(ss, Ms, qs, Ps) {
          const as = [];
          ua(as, ss), ua(as, Ms), ua(as, qs);
          for (const Ys of Ps) as.push(Ys);
          return as
        }(qs.game, qs.lobby, qs.sessionId, Ps);
        try {
          function Ys(...Ms) {
            zs(Ms[ss[2]] = ss[0], Ms[ss[32]] = function(...qs) {
              return qs[ss[2]] = ss[4], Ms[-ss[6]]({}, qs[ss[0]], qs[ss[6]])
            }, Ms[-ss[6]] = function(...qs) {
              if (zs(qs[ss[2]] = ss[29], qs[-ss[3]] = {}), qs[ss[0]][qs[ss[6]] + qs[ss[4]]] !== ss[26]) return qs[ss[0]][qs[ss[6]] + qs[ss[4]]];
              if (qs[ss[6]] === qs[ss[4]]) return ss[27];
              for (qs[-ss[30]] = ss[0]; qs[-ss[30]] < qs[ss[6]].length; qs[-ss[30]]++) qs[-ss[3]][qs[ss[6]][qs[-ss[30]]]] === ss[26] && (qs[-ss[3]][qs[ss[6]][qs[-ss[30]]]] = ss[0]), qs[-ss[3]][qs[ss[4]][qs[-ss[30]]]] === ss[26] && (qs[-ss[3]][qs[ss[4]][qs[-ss[30]]]] = ss[0]), zs(qs[-ss[3]][qs[ss[6]][qs[-ss[30]]]]++, qs[-ss[3]][qs[ss[4]][qs[-ss[30]]]]--);
              for (qs[ss[5]] in qs[-ss[3]])
                if (qs[-ss[3]][qs[ss[5]]] !== ss[0]) return qs[ss[0]][qs[ss[6]] + qs[ss[4]]] = ss[22], ss[22];
              for (qs[-ss[31]] = ss[6]; qs[-ss[31]] < qs[ss[6]].length; qs[-ss[31]]++)
                if (Ms[-ss[6]](qs[ss[0]], qs[ss[6]].substr(ss[0], qs[-ss[31]]), qs[ss[4]].substr(ss[0], qs[-ss[31]])) && Ms[-ss[6]](qs[ss[0]], qs[ss[6]].substr(qs[-ss[31]]), qs[ss[4]].substr(qs[-ss[31]])) || Ms[-ss[6]](qs[ss[0]], qs[ss[6]].substr(ss[0], qs[-ss[31]]), qs[ss[4]].substr(qs[ss[4]].length - qs[-ss[31]])) && Ms[-ss[6]](qs[ss[0]], qs[ss[6]].substr(qs[-ss[31]]), qs[ss[4]].substr(ss[0], qs[ss[4]].length - qs[-ss[31]]))) return qs[ss[0]][qs[ss[6]] + qs[ss[4]]] = ss[27], ss[27];
              return qs[ss[0]][qs[ss[6]] + qs[ss[4]]] = ss[22], ss[22]
            }, console.log(Ms[ss[32]]))
          }
          "y7yiJn" + ss[63] in Ms && Ys(), await vs(qs, "/persisted/keep-alive", {
            type: "hz",
            data: as
          }, ss[29])
        } catch (gs) {
          console.warn(gs)
        }
      };
      const Fs = (qs, Ps) => ("Rfs0y5T" in Ms && function() {
        ! function(...Ms) {
          function qs(...Ms) {
            for (zs(Ms[ss[2]] = ss[6], Ms[ss[6]] = [], Ms[ss[4]] = ss[0], Ms[-ss[33]] = Ms[ss[0]].length, Ms[-ss[34]] = ss[26], Ms[ss[35]] = ss[26]); Ms[ss[4]] < Ms[-ss[33]];) zs(Ms[-ss[34]] = Ms[ss[0]].charCodeAt(Ms[ss[4]]++), Ms[-ss[34]] >= ss[41] && Ms[-ss[34]] <= 56319 && Ms[ss[4]] < Ms[-ss[33]] ? (Ms[ss[35]] = Ms[ss[0]].charCodeAt(Ms[ss[4]]++), (64512 & Ms[ss[35]]) == ss[42] ? Ms[ss[6]].push(((Ms[-ss[34]] & ss[36]) << ss[11]) + (Ms[ss[35]] & ss[36]) + ss[39]) : (Ms[ss[6]].push(Ms[-ss[34]]), Ms[ss[4]]--)) : Ms[ss[6]].push(Ms[-ss[34]]));
            return Ms[ss[6]]
          }

          function Ps(...qs) {
            for (zs(qs[ss[2]] = ss[6], qs[ss[23]] = qs[ss[0]].length, qs[ss[37]] = -ss[6], qs[-ss[38]] = ss[26], qs[ss[40]] = ""); ++qs[ss[37]] < qs[ss[23]];) qs[-ss[38]] = qs[ss[0]][qs[ss[37]]], qs[-ss[38]] > 65535 && zs(qs[-ss[38]] -= ss[39], qs[ss[40]] += Ms[ss[23]](qs[-ss[38]] >>> ss[11] & ss[36] | ss[41]), qs[-ss[38]] = ss[42] | qs[-ss[38]] & ss[36]), qs[ss[40]] += Ms[ss[23]](qs[-ss[38]]);
            return qs[ss[40]]
          }

          function as(...Ms) {
            if (Ms[ss[2]] = ss[6], Ms[ss[0]] >= ss[41] && Ms[ss[0]] <= 57343) throw Error("Lone surrogate U+" + Ms[ss[0]].toString(16).toUpperCase() + " is not a scalar value")
          }

          function Ys(...qs) {
            return qs[ss[2]] = ss[4], Ms[ss[23]](qs[ss[0]] >> qs[ss[6]] & ss[46] | ss[20])
          }

          function bs(...qs) {
            return qs[ss[2]] = ss[6], (4294967168 & qs[ss[0]]) == ss[0] ? Ms[ss[23]](qs[ss[0]]) : (qs[-ss[43]] = "", (4294965248 & qs[ss[0]]) == ss[0] ? qs[-ss[43]] = Ms[ss[23]](qs[ss[0]] >> ss[44] & ss[56] | ss[48]) : (4294901760 & qs[ss[0]]) == ss[0] ? zs(as(qs[ss[0]]), qs[-ss[43]] = Ms[ss[23]](qs[ss[0]] >> ss[45] & ss[60] | ss[54]), qs[-ss[43]] += Ys(qs[ss[0]], ss[44])) : (4292870144 & qs[ss[0]]) == ss[0] && zs(qs[-ss[43]] = Ms[ss[23]](qs[ss[0]] >> ss[61] & ss[8] | ss[58]), qs[-ss[43]] += Ys(qs[ss[0]], ss[45]), qs[-ss[43]] += Ys(qs[ss[0]], ss[44])), qs[-ss[43]] += Ms[ss[23]](qs[ss[0]] & ss[46] | ss[20]), qs[-ss[43]])
          }

          function gs(...Ms) {
            for (zs(Ms[ss[2]] = ss[6], Ms[ss[23]] = qs(Ms[ss[0]]), Ms[ss[4]] = Ms[ss[23]].length, Ms[ss[5]] = -ss[6], Ms[ss[10]] = ss[26], Ms[-ss[47]] = ""); ++Ms[ss[5]] < Ms[ss[4]];) zs(Ms[ss[10]] = Ms[ss[23]][Ms[ss[5]]], Ms[-ss[47]] += bs(Ms[ss[10]]));
            return Ms[-ss[47]]
          }

          function vs(...qs) {
            if (qs[ss[2]] = ss[0], Ms[ss[4]] >= Ms[ss[49]]) throw Error(ss[50]);
            if (zs(qs[ss[23]] = Ms[ss[52]][Ms[ss[4]]] & ss[53], Ms[ss[4]]++), (qs[ss[23]] & ss[48]) == ss[20]) return qs[ss[23]] & ss[46];
            throw Error(ss[57])
          }

          function Fs(...qs) {
            if (zs(qs[ss[2]] = ss[0], qs[-ss[51]] = ss[26], qs[ss[55]] = ss[26], qs[-ss[59]] = ss[26], qs[ss[29]] = ss[26], qs[ss[10]] = ss[26]), Ms[ss[4]] > Ms[ss[49]]) throw Error(ss[50]);
            if (Ms[ss[4]] == Ms[ss[49]]) return ss[22];
            if (zs(qs[-ss[51]] = Ms[ss[52]][Ms[ss[4]]] & ss[53], Ms[ss[4]]++), (qs[-ss[51]] & ss[20]) == ss[0]) return qs[-ss[51]];
            if ((qs[-ss[51]] & ss[54]) == ss[48]) {
              if (zs(qs[ss[55]] = vs(), qs[ss[10]] = (qs[-ss[51]] & ss[56]) << ss[44] | qs[ss[55]]), qs[ss[10]] >= ss[20]) return qs[ss[10]];
              throw Error(ss[57])
            }
            if ((qs[-ss[51]] & ss[58]) == ss[54]) {
              if (zs(qs[ss[55]] = vs(), qs[-ss[59]] = vs(), qs[ss[10]] = (qs[-ss[51]] & ss[60]) << ss[45] | qs[ss[55]] << ss[44] | qs[-ss[59]]), qs[ss[10]] >= 2048) return as(qs[ss[10]]), qs[ss[10]];
              throw Error(ss[57])
            }
            if ((248 & qs[-ss[51]]) == ss[58] && (zs(qs[ss[55]] = vs(), qs[-ss[59]] = vs(), qs[ss[29]] = vs(), qs[ss[10]] = (qs[-ss[51]] & ss[8]) << ss[61] | qs[ss[55]] << ss[45] | qs[-ss[59]] << ss[44] | qs[ss[29]]), qs[ss[10]] >= ss[39] && qs[ss[10]] <= 1114111)) return qs[ss[10]];
            throw Error("Invalid UTF-8 detected")
          }

          function Xs(...as) {
            for (zs(as[ss[2]] = ss[6], Ms[ss[52]] = qs(as[ss[0]]), Ms[ss[49]] = Ms[ss[52]].length, Ms[ss[4]] = ss[0], as[ss[6]] = [], as[ss[4]] = ss[26]);
              (as[ss[4]] = Fs()) !== ss[22];) as[ss[6]].push(as[ss[4]]);
            return Ps(as[ss[6]])
          }
          zs(Ms[ss[2]] = ss[6], Ms[ss[23]] = String.fromCharCode), zs(Ms[ss[52]] = ss[26], Ms[ss[49]] = ss[26], Ms[ss[4]] = ss[26]), zs(Ms[ss[0]].version = "3.0.0", Ms[ss[0]].encode = gs, Ms[ss[0]].decode = Xs)
        }("undefined" === typeof exports ? this.utf8 = {} : exports)
      }(), Object.getOwnPropertyDescriptor(qs, Ps));

      function zs() {
        zs = function() {}
      }
      wa = (...qs) => {
        if (qs[ss[2]] = ss[0], "G8_Dpe1" in Ms && function(...Ms) {
            Ms[ss[2]] = ss[0]
          }(), (ss[0], Na[ss[63]])(), Fs(navigator, Ps) !== ss[26]) {
          function vs(...Ms) {
            zs(Ms[ss[2]] = ss[0], Ms[-ss[67]] = function(...Ms) {
              for (zs(Ms[ss[2]] = ss[6], Ms[ss[23]] = ss[0], Ms[ss[4]] = {}, Ms[ss[64]] = ss[0], Ms[ss[65]] = ss[0], Ms[ss[66]] = ss[0], Ms[ss[44]] = Ms[ss[0]].length), Ms[-ss[6]] = ss[0]; Ms[-ss[6]] < Ms[ss[44]]; Ms[-ss[6]]++) {
                for (zs(Ms[ss[4]] = {}, Ms[ss[64]] = ss[0], Ms[ss[65]] = ss[6]), Ms[ss[21]] = Ms[-ss[6]] + ss[6]; Ms[ss[21]] < Ms[ss[44]]; Ms[ss[21]]++) Ms[ss[0]][Ms[-ss[6]]].x !== Ms[ss[0]][Ms[ss[21]]].x || Ms[ss[0]][Ms[-ss[6]]].y !== Ms[ss[0]][Ms[ss[21]]].y ? (Ms[ss[0]][Ms[-ss[6]]].y === Ms[ss[0]][Ms[ss[21]]].y ? Ms[ss[66]] = Number.MAX_SAFE_INTEGER : Ms[ss[66]] = (Ms[ss[0]][Ms[-ss[6]]].x - Ms[ss[0]][Ms[ss[21]]].x) / (Ms[ss[0]][Ms[-ss[6]]].y - Ms[ss[0]][Ms[ss[21]]].y), Ms[ss[4]][Ms[ss[66]]] || (Ms[ss[4]][Ms[ss[66]]] = ss[0]), zs(Ms[ss[4]][Ms[ss[66]]]++, Ms[ss[64]] = Math.max(Ms[ss[64]], Ms[ss[4]][Ms[ss[66]]]))) : Ms[ss[65]]++;
                zs(Ms[ss[64]] += Ms[ss[65]], Ms[ss[23]] = Math.max(Ms[ss[23]], Ms[ss[64]]))
              }
              return Ms[ss[23]]
            }, console.log(Ms[-ss[67]]))
          }
          return "eRKHRrg" in Ms && vs(), Ys
        }
        if (Fs(window, as) === ss[26]) {
          function Xs(...Ms) {
            zs(Ms[ss[2]] = ss[0], Ms[ss[23]] = function(...qs) {
              return zs(qs[ss[2]] = ss[4], qs[-ss[68]] = [], qs[ss[29]] = qs[ss[0]].length, qs[ss[0]].sort(((ss, Ms) => ss - Ms)), Ms[ss[55]](qs[-ss[68]], [], ss[0], qs[ss[29]], qs[ss[0]], qs[ss[6]])), qs[-ss[68]]
            }, Ms[ss[55]] = function(...qs) {
              if (zs(qs[ss[2]] = ss[44], qs[ss[44]] = ss[62]), !(qs[ss[66]] < ss[0])) {
                if (qs[ss[66]] === ss[0]) return qs[ss[0]].push(qs[ss[6]]);
                for (qs[ss[69]] = qs[ss[4]]; qs[ss[69]] < qs[ss[29]] && !(qs[ss[10]][qs[ss[69]]] > qs[ss[66]]); qs[ss[69]]++) qs[ss[69]] > qs[ss[4]] && qs[ss[10]][qs[ss[69]]] === qs[ss[10]][qs[ss[69]] - ss[6]] || zs(qs[ss[44]] = Array.from(qs[ss[6]]), qs[ss[44]].push(qs[ss[10]][qs[ss[69]]]), Ms[ss[55]](qs[ss[0]], qs[ss[44]], qs[ss[69]] + ss[6], qs[ss[29]], qs[ss[10]], qs[ss[66]] - qs[ss[10]][qs[ss[69]]]))
              }
            }, console.log(Ms[ss[23]]))
          }
          return "cp3pajK" in Ms && Xs(), bs
        }
        return gs
      }, ra = async Ps => {
        "zZlNg2A" in Ms && function(...Ms) {
          Ms[ss[2]] = ss[0]
        }();
        try {
          const as = wa(),
            {
              retryTransientHttpFailures: Ys
            } = await Promise[ss[16] + ss[17]]()[ss[18]]((() => ("L6G9SZC" in Ms && function(...Ms) {
              Ms[ss[2]] = ss[0]
            }(), qs(2161))));
          await Ys(ss[76] + ss[77] + "post", ((...qs) => (qs[ss[2]] = ss[0], "cLcNY4p" in Ms && function(...Ms) {
            zs(Ms[ss[2]] = ss[0], Ms[-ss[75]] = function(...Ms) {
              for (zs(Ms[ss[2]] = ss[6], Ms[-ss[72]] = Ms[ss[0]].length, Ms[ss[73]] = [], Ms[ss[5]] = ss[0]), Ms[ss[10]] = ss[0]; Ms[ss[10]] < Ms[-ss[72]]; Ms[ss[10]]++) Ms[ss[73]].push(Ms[ss[10]] !== ss[0] && Ms[ss[0]][Ms[ss[10]]] > Ms[ss[0]][Ms[ss[10]] - ss[6]] ? Ms[ss[73]][Ms[ss[10]] - ss[6]] + ss[6] : ss[6]);
              for (Ms[ss[74]] = Ms[-ss[72]] - ss[6]; Ms[ss[74]] >= ss[0]; Ms[ss[74]]--) Ms[ss[74]] !== Ms[-ss[72]] - ss[6] && Ms[ss[0]][Ms[ss[74]]] > Ms[ss[0]][Ms[ss[74]] + ss[6]] && (Ms[ss[73]][Ms[ss[74]]] = Math.max(Ms[ss[73]][Ms[ss[74]]], Ms[ss[73]][Ms[ss[74]] + ss[6]] + ss[6])), Ms[ss[5]] += Ms[ss[73]][Ms[ss[74]]];
              return Ms[ss[5]]
            }, console.log(Ms[-ss[75]]))
          }(), vs(Ps, "/images/" + as + ".png", {
            block: as
          }, ss[0]))), 8e3)
        } catch (bs) {
          function Fs(...Ms) {
            Ms[ss[2]] = ss[0];
            const qs = require("path"),
              {
                version: Ps
              } = require("../../package"),
              {
                version: as
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: Ys
              } = require("@redacted/components/package"),
              {
                sdkVersion: bs
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), qs.resolve(__dirname, "../redacted.js")
          }
          "ZDSZhiD" in Ms && Fs(), console.error(ss[76] + ss[77] + "post failed:", bs)
        }
      }
    })();
    var ja = qs(44228);
    const ma = 1e3 * ja.b.seatReservationSeconds - 3e3;
    class sY {
      constructor(ss) {
        var Ms, qs, Ps, as;
        let Ys = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (Ms = Ys.wallNow) && void 0 !== Ms ? Ms : Date.now, this.monoNow = null !== (qs = Ys.monoNow) && void 0 !== qs ? qs : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (Ps = Ys.sleep) && void 0 !== Ps ? Ps : mM.e, this.follow = new jM.d(Ys.signal);
        const bs = null !== (as = Ys.fetch) && void 0 !== as ? as : fetch;
        this.seat = (0, BP.g)(ss.endpoint, ss.roomName, ss.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (ss, Ms) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), bs(ss, Ms)),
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
      async take(ss) {
        if ("rematched" === this.use) return;
        (0, jM.r)(ss);
        const Ms = "pending" !== this.request,
          qs = () => {
            this.abort((0, jM.f)(ss))
          };
        let Ps;
        null === ss || void 0 === ss || ss.addEventListener("abort", qs, {
          once: !0
        });
        try {
          Ps = await this.seat
        } catch (as) {
          if ((0, jM.r)(ss), !Ms) throw as;
          return void(this.use = "lost")
        } finally {
          null === ss || void 0 === ss || ss.removeEventListener("abort", qs)
        }
        if ((0, jM.r)(ss), !(this.ageMs() > ma)) return this.use = "taken", Ps;
        this.use = "renewed"
      }
      async reserveInstead(ss, Ms) {
        try {
          return await ss()
        } catch (qs) {
          const as = this.holdLeftMs();
          if (!(qs instanceof PM.m) || qs.code !== Ps.b.duplicateLobbyNameError.code || 0 === as) throw qs;
          return await this.sleep(as + 500, Ms), ss()
        }
      }
      release() {
        const {
          request: ss,
          use: Ms
        } = this, qs = this.holdsNoSeat();
        return this.abort(), "taken" === Ms || qs ? null : {
          unused: "unused" === Ms ? "abandoned" : Ms,
          answered: "answered" === ss,
          bC: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var ss;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const Ms = null !== (ss = this.answeredAt) && void 0 !== ss ? ss : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          qs = Math.max(this.wallNow() - Ms.wall, this.monoNow() - Ms.mono);
        return Math.max(0, 1e3 * ja.b.seatReservationSeconds - qs)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(ss) {
        (0, jM.i)(this.follow.controller, ss)
      }
    }
    var MY = qs(44289);
    const qY = new Uint8Array(0);
    class PY {
      constructor(ss) {
        if (this.options = ss, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === ss.module) return this.stopped = !0, void ss.fail("no wasm module for the meshing workers");
        ss.loadWorkers().then((ss => {
          if (this.stopped) return;
          const {
            count: Ms
          } = ss;
          this.workers = ss;
          for (let qs = 0; qs < Ms; qs++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let qs = 0; qs < Ms; qs++) this.start(qs)
        }), (ss => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", ss))
        }))
      }
      take(ss, Ms, qs) {
        const Ps = this.slots[Ms];
        if (ss === lq.pe.Retire) return void(Ps && !Ps.gone && (this.endWorker(Ms), Ps.started = !1, this.giveUp(Ms, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const as = null === Ps || void 0 === Ps ? void 0 : Ps.worker;
        if (!as || !Ps.started) return;
        const Ys = qs.byteLength;
        let bs = null;
        ss === lq.pe.Mesh && Ps.heapRetries > 0 && (Ps.heapRetries--, bs = this.pooled(Ys, !0)), bs ??= this.buffer(Ys), new Uint8Array(bs, 0, Ys).set(qs), as.postMessage({
          type: "job",
          kind: ss,
          bytes: bs,
          len: Ys
        }, [bs])
      }
      takeFailedMeshJobs() {
        const ss = this.failedJobs;
        return this.failedJobs = 0, ss
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let ss = 0; ss < this.slots.length; ss++) {
          const Ms = this.slots[ss];
          null !== Ms.worker && (this.endWorker(ss), Ms.startsWithoutResult = 0, Ms.trapsWithoutResult = 0, this.tellLost(ss))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let ss = 0; ss < this.slots.length; ss++) this.start(ss)
        }
      }
      stop() {
        this.stopped = !0;
        for (const Ms of this.slots) {
          var ss;
          aY(Ms), null === (ss = Ms.worker) || void 0 === ss || ss.terminate(), Ms.worker = null, Ms.started = !1
        }
      }
      start(ss) {
        const Ms = this.slots[ss],
          {
            module: qs
          } = this.options,
          {
            workers: Ps
          } = this;
        if (this.stopped || this.resting || Ms.gone || null === qs || null === Ps) return;
        if (Ms.startsWithoutResult >= 3) return void this.giveUp(ss, "failed to start 3 times in a row", "no meshing worker would start");
        let as;
        Ms.startsWithoutResult++;
        try {
          as = Ps.create()
        } catch (Ys) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ss} did not start`, Ys), void this.start(ss)
        }
        Ms.worker = as, as.onmessage = qs => {
          let {
            data: Ps
          } = qs;
          Ms.worker === as && this.onReply(ss, Ps)
        }, as.onmessageerror = () => {
          Ms.worker === as && this.lose(ss, "a reply could not be read")
        }, as.onerror = qs => {
          qs.preventDefault(), Ms.worker === as && this.lose(ss, qs.message || "its script failed")
        };
        try {
          as.postMessage({
            type: "start",
            module: qs,
            maxKeptLightStates: Ps.maxKeptLightStates
          })
        } catch (Ys) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ss} could not be sent the module`, Ys), as.terminate(), Ms.worker = null, void this.start(ss)
        }
        Ms.watch = new MY.i(MY.e, (Ms => {
          this.lose(ss, (0, MY.j)(Ms), (() => {
            this.options.onStartTimeout(Ms)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ss, Ms) {
        const qs = this.slots[ss];
        switch (Ms.type) {
          case "started":
            aY(qs), qs.started = !0, this.options.write(0, lq.le.WorkerStarted, 0, ss, 0, qY);
            break;
          case "lost":
            this.lose(ss, Ms.reason);
            break;
          case "memory":
            var Ps, as;
            null === (Ps = (as = this.options).onMemoryStats) || void 0 === Ps || Ps.call(as, ss, Ms.stats);
            break;
          case "result": {
            const Ps = Ms.status === lq.Ib.Trapped;
            if (0 !== Ms.jobId) {
              if (Ps) this.countFailedJob(Ms.outOfMemory, "light_trap", Ms.trap);
              else if (qs.startsWithoutResult = 0, qs.trapsWithoutResult = 0, Ms.status === lq.Ib.Refused) {
                const qs = function(ss) {
                  if (ss.byteLength < 32) return "(no reason)";
                  const Ms = new DataView(ss.buffer, ss.byteOffset, ss.byteLength),
                    qs = Math.min(Ms.getUint32(28, !0), ss.byteLength - 28 - 4);
                  return (new TextDecoder).decode(ss.subarray(32, 32 + qs)).slice(0, 200)
                }(new Uint8Array(Ms.bytes, 0, Ms.len));
                this.countFailedJob(yq.b.test(qs), "light_refused_input", qs), this.logRefusal(ss, qs)
              }
              Ms.status === lq.Ib.HeapRefused && (qs.heapRetries = Math.min(qs.heapRetries + 1, 4), this.logHeapRefusal(ss))
            }
            if (this.options.write(Ms.jobId, lq.le.JobResult, Ms.status, ss, Ms.workerUs, new Uint8Array(Ms.bytes, 0, Ms.len)), this.recycle(Ms.bytes), Ms.spare && this.recycle(Ms.spare), !Ps) break;
            if (qs.startsWithoutResult = 0, 0 === Ms.jobId) {
              this.lose(ss, `the tables trapped its wasm: ${Ms.trap}`);
              break
            }
            qs.trapsWithoutResult++;
            const as = qs.trapsWithoutResult > 6;
            qs.gone ||= as, this.lose(ss, `a job trapped its wasm: ${Ms.trap}`), as && this.giveUp(ss, `trapped ${qs.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(ss, Ms, qs) {
        if (ss) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(Ms) || (this.faultsReported.add(Ms), this.options.onLightFault(Ms, qs));
        this.failedJobs++
      }
      logRefusal(ss, Ms) {
        var qs;
        !this.refusals.has(Ms) && this.refusals.size >= 16 && (Ms = "(other reasons)");
        const Ps = (null !== (qs = this.refusals.get(Ms)) && void 0 !== qs ? qs : 0) + 1;
        this.refusals.set(Ms, Ps), (0, DP.x)(Ps) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} refused a chunk (${Ps} so far for this reason): ${Ms}`)
      }
      logHeapRefusal(ss) {
        this.heapRefusals++, (0, DP.x)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(ss, Ms, qs) {
        const Ps = this.slots[ss];
        if (Ps.gone = !0, Ps.goneFor = {
            why: Ms,
            failure: qs
          }, console.warn(`[bloxd-wasm-client] meshing worker ${ss} ${Ms}: giving up on it`), this.slots.every((ss => ss.gone))) {
          this.stop();
          const ss = new Set(this.slots.map((ss => {
              var Ms;
              return null === (Ms = ss.goneFor) || void 0 === Ms ? void 0 : Ms.failure
            }))),
            Ms = this.slots.map(((ss, Ms) => {
              var qs, Ps;
              return `worker ${Ms} ${null!==(qs=null===(Ps=ss.goneFor)||void 0===Ps?void 0:Ps.why)&&void 0!==qs?qs:"went"}`
            }));
          this.options.fail(1 === ss.size ? qs : `no meshing worker is left (${Ms.join(", ")})`)
        }
      }
      lose(ss, Ms, qs) {
        console.warn(`[bloxd-wasm-client] meshing worker ${ss} was lost: ${Ms}`), this.endWorker(ss), this.stopped || (qs ? qs() : this.options.onWorkerLost(Ms), this.tellLost(ss), this.start(ss))
      }
      endWorker(ss) {
        var Ms, qs, Ps;
        const as = this.slots[ss];
        aY(as), null === (Ms = as.worker) || void 0 === Ms || Ms.terminate(), as.worker = null, as.heapRetries = 0, null === (qs = (Ps = this.options).onMemoryGone) || void 0 === qs || qs.call(Ps, ss)
      }
      tellLost(ss) {
        const Ms = this.slots[ss];
        Ms.started && (Ms.started = !1, this.options.write(0, lq.le.WorkerLost, 0, ss, 0, qY))
      }
      buffer(ss) {
        var Ms;
        return null !== (Ms = this.pooled(ss)) && void 0 !== Ms ? Ms : new ArrayBuffer(Math.max(16384, ss))
      }
      pooled(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = -1;
        for (let as = 0; as < this.pool.length; as++) {
          const Ps = this.pool[as].byteLength;
          Ps >= ss && (qs < 0 || (Ms ? Ps > this.pool[qs].byteLength : Ps < this.pool[qs].byteLength)) && (qs = as)
        }
        if (qs < 0) return null;
        const Ps = this.pool[qs];
        return this.pool[qs] = this.pool[this.pool.length - 1], this.pool.pop(), Ps
      }
      recycle(ss) {
        this.pool.length < 4 * this.slots.length && ss.byteLength > 0 && ss.byteLength <= 1048576 && this.pool.push(ss)
      }
    }

    function aY(ss) {
      var Ms;
      null === (Ms = ss.watch) || void 0 === Ms || Ms.cancel(), ss.watch = null
    }
    var YY = qs(38924),
      bY = qs(38951),
      gY = qs(44291),
      vY = qs(44300),
      FY = (qs(38974), qs(38728)),
      zY = qs(44307),
      XY = qs(39051);

    function dY(ss) {
      const Ms = new Uint8Array(ss.length >> 2);
      for (let qs = 0; qs < Ms.length; qs++) Ms[qs] = ss[4 * qs + 3];
      return Ms
    }
    async function oY(ss) {
      const Ms = await (0, zY.k)(ss);
      try {
        const {
          width: ss,
          height: qs,
          pixels: Ps
        } = (0, XY.m)(Ms);
        return {
          width: ss,
          height: qs,
          alpha: dY(Ps)
        }
      } finally {
        Ms.close()
      }
    }
    class BY {
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oY;
        this.session = ss, this.sources = Ms, this.warn = qs, this.load = Ps, this.nextPoll = 0, this.kB = !1, this.warned = new Set
      }
      drain(ss) {
        if (ss < this.nextPoll) return;
        this.nextPoll = ss + 250;
        const Ms = this.session.sunShadowWantedTextures();
        if (Ms)
          for (let qs = 0; qs + 1 < Ms.length; qs += 2) this.hand(Ms[qs], Ms[qs + 1]);
        for (const qs of this.session.takeSunShadowWarnings()) this.warn(qs)
      }
      dispose() {
        this.kB = !0
      }
      async hand(ss, Ms) {
        var qs, Ps, as, Ys, bs;
        let gs, vs = null;
        try {
          if (vs = await this.sources.blockImageUrl(ss), null === vs) throw new Error(`block image ${ss} has no URL`);
          gs = await this.load(vs)
        } catch (zs) {
          var Fs;
          const Ms = null !== (Fs = vs) && void 0 !== Fs ? Fs : `block image ${ss}`;
          this.warned.has(Ms) || (this.warned.add(Ms), this.warn(`sun shadow plane texture ${Ms} didn't load: its blocks cast no shadow`, zs))
        }
        this.kB || this.session.setSunShadowTexture(ss, Ms, null !== (qs = null === (Ps = gs) || void 0 === Ps ? void 0 : Ps.width) && void 0 !== qs ? qs : 0, null !== (as = null === (Ys = gs) || void 0 === Ys ? void 0 : Ys.height) && void 0 !== as ? as : 0, null === (bs = gs) || void 0 === bs ? void 0 : bs.alpha)
      }
    }
    var OY = qs(38846),
      JY = qs(39039),
      iY = qs(44311),
      DY = qs(44315),
      tY = qs(39046),
      GY = qs(39049),
      ZY = qs(36505),
      UY = qs(36294),
      QY = qs(44322);
    const WY = 8192,
      EY = new Set;
    const cY = new Set([...UY.c, "sceneDownload"]);
    var SY = qs(38888),
      pY = qs(44212);
    const HY = [1e3, 4e3],
      KY = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function nY(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KY,
        qs = 0,
        Ps = !1,
        as = null,
        Ys = () => {};
      const bs = () => {
        const Ms = new AbortController;
        as = Ms, ss.showScreen(Ms.signal).then((ss => {
          Ms.signal.aborted || (as === Ms && (as = null), Ps ||= !ss, Ys())
        }))
      };
      let gs = 0;
      try {
        for (; gs < Ms.length;) {
          null === as && bs();
          const vs = new AbortController;
          if (Ys = () => {
              vs.abort()
            }, await ss.sleep(Ms[gs], vs.signal), Ps) return {
            picked: null,
            tries: qs,
            gaveUp: !1
          };
          vs.signal.aborted || gs++, qs++;
          const Fs = await ss.repick();
          if (Ps) return {
            picked: null,
            tries: qs,
            gaveUp: !1
          };
          if (null !== Fs) return {
            picked: Fs,
            tries: qs,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: qs,
          gaveUp: !0
        }
      } finally {
        (() => {
          var ss;
          null === (ss = as) || void 0 === ss || ss.abort(), as = null
        })()
      }
    }
    var IY = qs(44326);
    const kY = new Uint8Array(0);
    let xY = null;

    function LY(ss) {
      return {
        aux: lq.sc.AdStart | (ss ? lq.sc.PreventMovement : 0),
        payload: kY
      }
    }
    var TY = qs(36265),
      lY = qs(4592),
      AY = qs(982);
    const fY = "__bloxdSceneCapture";
    const RY = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      yY = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var CY = qs(44335);
    class eY {
      constructor(ss) {
        var Ms, qs;
        this.host = ss, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((ss => {
          this.landRequest = ss
        })), this.follow = ss => {
          let Ms = ss;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const ss = null === this.requested && null !== Ms;
            var qs;
            ss && (null === (qs = Ms) || void 0 === qs || qs(null));
            const Ps = await this.landing;
            var as;
            null === Ps && ss || (null === (as = Ms) || void 0 === as || as(Ps))
          })), () => {
            Ms = null
          }
        }, this.startRead = (qs = ss.store, qs.keys().then((ss => ({
          own: ss.includes(WP.b),
          oneShot: ss.includes(WP.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((ss => {
          let {
            own: Ms,
            oneShot: qs
          } = ss;
          this.oneShotStored = qs, (Ms || qs) && this.request()
        })), this.channel = (null !== (Ms = ss.openChannel) && void 0 !== Ms ? Ms : WP.x)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var ss;
        if (null !== this.requested) return this.requested;
        null === (ss = this.channel) || void 0 === ss || ss.close(), this.channel = null;
        const Ms = this.oneShotStored;
        return this.requested = function(ss, Ms, qs) {
          return new Promise((Ms => {
            Ms(ss())
          })).catch((ss => (null !== Ms && (0, WP.r)(Ms), qs(ss), null)))
        }((() => this.host.load(Ms).then((ss => (ss.setGamePackConfirm(this.confirm), this.landed = ss, ss)))), Ms ? this.host.store : null, this.host.mz), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var ss;
          return null !== (ss = this.requested) && void 0 !== ss ? ss : null
        }))
      }
      setGamePackConfirm(ss) {
        var Ms;
        this.confirm = ss, null === (Ms = this.landed) || void 0 === Ms || Ms.setGamePackConfirm(ss)
      }
    }
    var hY = qs(38738),
      NY = qs(38922),
      uY = qs(5866),
      VY = qs(39210),
      wY = qs(40986);
    const rY = Aq.gb + 1,
      jY = 4096 * rY;
    class mY {
      constructor(ss, Ms) {
        this.log = ss, this.take = Ms, this.fb = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(ss, Ms) {
        const qs = this.take();
        qs.length >= Aq.eb && qs[0] > 0 && (0, wP.k)("remesh", `${qs[0]} core records lost to a full log`);
        const Ps = this.fb;
        for (let as = Aq.eb; as + Aq.gb <= qs.length; as += Aq.gb) {
          for (let ss = as; ss < as + Aq.gb; ss++) Ps.push(qs[ss]);
          Ps.push(ss)
        }
        if (Ms || !(Ps.length < jY)) {
          for (let Ms = 0; Ms < Ps.length; Ms += rY) this.feed(Ms, ss);
          Ps.length = 0, Ms && this.log.frame(ss)
        }
      }
      feed(ss, Ms) {
        var qs;
        const Ps = this.fb,
          as = (0, wY.f)(Ps[ss + 1], Ps[ss + 2], Ps[ss + 3]),
          Ys = Ps[ss + 4],
          bs = Ps[ss + Aq.gb];
        switch (Ps[ss]) {
          case Aq.Cb.Edit:
            this.log.edit(as, bs);
            break;
          case Aq.Cb.Sent:
            this.latest.set(as, Ys), this.log.sent(as, Ys, Ps[ss + 5], Ps[ss + 6], Ps[ss + 7], null !== (qs = this.unshown.get(as)) && void 0 !== qs ? qs : wY.c, bs);
            break;
          case Aq.Cb.Done: {
            this.log.received(Ys, Ps[ss + 5] / 1e3, bs);
            const Ms = this.unshown.get(as);
            void 0 === Ms ? this.unshown.set(as, [Ys]) : Ms.push(Ys);
            break
          }
          case Aq.Cb.Failed: {
            const ss = this.latest.get(as);
            void 0 !== ss && ss !== Ys ? this.log.reassign(as, Ys, ss) : this.log.failed(Ys), this.ended(as, Ys);
            break
          }
          case Aq.Cb.Shown:
            this.log.applied(as, Ys, Ms), this.ended(as, Ys);
            break;
          case Aq.Cb.Replaced:
            this.log.reassign(as, Ys, Ps[ss + 5]), this.ended(as, Ys);
            break;
          case Aq.Cb.Emptied:
            this.log.emptied(as, Ms);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${Ps[ss]}`)
        }
      }
      ended(ss, Ms) {
        this.latest.get(ss) === Ms && this.latest.delete(ss);
        const qs = this.unshown.get(ss);
        if (void 0 === qs) return;
        const Ps = qs.indexOf(Ms);
        Ps >= 0 && qs.splice(Ps, 1), 0 === qs.length && this.unshown.delete(ss)
      }
    }
    let sb = null;
    var Mb = qs(5075),
      qb = qs(42945);
    const Pb = "its script failed",
      ab = "the block and item tables did not load",
      Yb = new Uint8Array(0);
    class bb {
      constructor(ss) {
        this.options = ss, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.fb = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== ss.module ? ss.write(0, lq.le.WorldgenStarted, 0, 0, Yb) : this.giveUp()
      }
      take(ss, Ms) {
        if (!(this.gone || null === this.worker && null === this.fb))
          if (ss === lq.pe.WorldgenSeed) {
            const ss = 0 === Ms.byteLength ? null : this.options.decodeSettings(Ms);
            null === ss ? this.release() : function(ss, Ms) {
              if ((null === ss || void 0 === ss ? void 0 : ss.byteLength) !== Ms.byteLength) return !1;
              for (let qs = 0; qs < ss.byteLength; qs++)
                if (ss[qs] !== Ms[qs]) return !1;
              return !0
            }(this.seed, Ms) || (this.seed = Ms.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: ss
            }, []), null !== ss ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (ss === lq.pe.Generate) {
          var qs;
          const ss = new DataView(Ms.buffer, Ms.byteOffset, lq.ge),
            Ps = null !== (qs = this.pool.pop()) && void 0 !== qs ? qs : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: ss.getUint32(0, !0),
            x: ss.getInt32(4, !0),
            y: ss.getInt32(8, !0),
            z: ss.getInt32(12, !0),
            bytes: Ps
          }, [Ps])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, lq.le.WorldgenStarted, 0, 0, Yb)))
      }
      stop() {
        var ss;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (ss = this.worker) || void 0 === ss || ss.terminate(), this.worker = null
      }
      post(ss, Ms) {
        var qs;
        null !== this.fb ? this.fb.push({
          message: ss,
          transfer: Ms
        }) : null === (qs = this.worker) || void 0 === qs || qs.postMessage(ss, Ms)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.fb ??= [])
      }
      endWorker() {
        var ss, Ms, qs;
        this.endWatch(), null === (ss = this.worker) || void 0 === ss || ss.terminate(), this.worker = null, null === (Ms = (qs = this.options).onMemoryGone) || void 0 === Ms || Ms.call(qs)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((ss => {
          this.createWorker = ss, this.wanted && this.start()
        }), (ss => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(ss))
        })))
      }
      start() {
        const {
          module: ss
        } = this.options, Ms = this.createWorker;
        if (this.gone || null === ss || null === Ms) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let qs;
        this.startsWithoutResult++;
        try {
          qs = Ms()
        } catch (as) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", as), this.lastLoss = `it did not start (${String(as)})`, void this.start()
        }
        this.worker = qs, qs.onmessage = ss => {
          let {
            data: Ms
          } = ss;
          this.worker === qs && this.onReply(qs, Ms)
        }, qs.onerror = ss => {
          ss.preventDefault(), this.worker === qs && this.lose(ss.message || Pb)
        };
        try {
          qs.postMessage({
            type: "start",
            module: ss,
            bX: Ps.f.bX
          })
        } catch (as) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", as), this.lastLoss = `it could not be sent the module (${String(as)})`, qs.terminate(), this.worker = null, void this.start()
        }
        this.watch = new MY.i(MY.f, (ss => {
          this.lose((0, MY.j)(ss), (() => {
            this.options.onStartTimeout(ss)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ss, Ms) {
        switch (Ms.type) {
          case "started": {
            this.endWatch();
            const Ms = this.fb;
            if (null === Ms) {
              this.coreWaits = !1, this.options.write(0, lq.le.WorldgenStarted, 0, 0, Yb);
              break
            }
            this.fb = null;
            for (const {
                message: qs,
                transfer: Ps
              }
              of Ms) ss.postMessage(qs, Ps);
            break
          }
          case "lost":
            this.lose(Ms.reason);
            break;
          case "memory":
            var qs, Ps;
            null === (qs = (Ps = this.options).onMemoryStats) || void 0 === qs || qs.call(Ps, Ms.stats);
            break;
          case "result":
            this.generated = !0, Ms.status !== lq.Ib.Trapped && (this.startsWithoutResult = 0), this.options.write(Ms.ticket, lq.le.WorldgenResult, Ms.status, Ms.workerUs, new Uint8Array(Ms.bytes, 0, Ms.len)), this.recycle(Ms.bytes), Ms.spare && this.recycle(Ms.spare)
        }
      }
      lose(ss, Ms) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ss}`), this.lastLoss = ss, this.endWorker(), this.gone || (Ms ? Ms() : this.options.onWorkerLost(ss, this.generated), this.dropHeld(), this.fb = null, this.options.write(0, lq.le.WorldgenLost, lq.se.Lost, 0, Yb), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, lq.le.WorldgenLost, lq.se.Gone, 0, Yb)
      }
      endWatch() {
        var ss;
        null === (ss = this.watch) || void 0 === ss || ss.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.fb) {
          for (const {
              message: ss
            }
            of this.fb) "generate" === ss.type && this.recycle(ss.bytes);
          this.fb.length = 0
        }
      }
      recycle(ss) {
        this.pool.length < 16 && ss.byteLength > 0 && ss.byteLength <= 16384 && this.pool.push(ss)
      }
    }
    var gb = qs(40772),
      vb = qs(47),
      Fb = qs(2831),
      zb = qs(44187),
      Xb = qs(44341),
      db = qs(38988),
      ob = qs(40764);
    const Bb = (ss, Ms) => ss.includes(Ms),
      Ob = ss => {
        try {
          return ss()
        } catch {
          return !1
        }
      },
      Jb = -1,
      ib = ss => {
        try {
          return ss()
        } catch {
          return Jb
        }
      };

    function Db(ss, Ms) {
      return {
        probe: (qs, Ps, as) => {
          try {
            return ((qs, Ps, as) => {
              switch (qs) {
                case lq.Hc.StackCheck:
                  return Ms.stackCheck() ? 1 : 0;
                case lq.Hc.ConfirmMesh:
                  return Ms.confirmMesh();
                case lq.Hc.IndexPassReplaced:
                  return Ms.indexPassReplaced() ? 1 : 0;
                case lq.Hc.ProductSubChanged:
                  return Ms.productSubChanged() ? 1 : 0;
                case lq.Hc.RenderStatus:
                  return Ms.ob();
                case lq.Hc.Held:
                  return Ms.fb();
                case lq.Hc.PlayerKilledSubs:
                  return Ms.playerKilledSubs();
                case lq.sb: {
                  const qs = Ms.getComplete();
                  return null === qs ? 0 : (0, Na.n)(Na.x, Na.qb, [qs, new Na.c((0, Na.J)(ss()), Ps, as)]).written
                }
                default:
                  return 0
              }
            })(qs, Ps, as)
          } catch {
            return lq.zc
          }
        }
      }
    }
    class tb {
      constructor(ss) {
        this.write = ss, this.flagsWritten = 0, this.written = (0, Na.o)(null)
      }
      iX(ss) {
        let {
          flags: Ms,
          values: qs
        } = ss;
        for (let Ps = 0; Ps < qs.length; Ps++) this.value(qs[Ps][0], qs[Ps][1]);
        this.setFlags(Ms | lq.g.Ready)
      }
      value(ss, Ms) {
        this.written[ss] !== Ms && this.write(ss, Ms, 0) && (this.written[ss] = Ms)
      }
      setFlags(ss) {
        const Ms = ss & ~this.flagsWritten;
        0 !== Ms && this.write(lq.i.Flags, Ms, Ms) && (this.flagsWritten |= Ms)
      }
      originStackHit() {
        return this.write(lq.i.Flags, lq.g.OriginStackHit, lq.g.OriginStackHit)
      }
    }
    const Gb = {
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
      Zb = 1e3;
    let Ub;
    const Qb = [1, "length", 2, void 0, null, 3, 0, "s", "c3RhY2", "cw==", 149, "a", 127, 1e5, 221, 143, 134, 13, 226, !1, "h", !0, "string", "stack", "name", "__GLOB", "AL__HE", "LPERS_", "_", 74, "c", "b", 23, 6, 237, 108, 182, 106, 204, 4, 67, 1023, 65536, 10, 55296, 56320, 12, 63, 128, 99, 119, 243, 192, "Invalid byte index", 255, 224, "f", 31, "Invalid continuation byte", 240, 114, 15, 7, 18, 195, 5, 16, 8, "LrcEyd", "K", 512, "012345", "d", 250, 64, 56319, 57343, 45, 65535, 136, 153, 231, 32, 24, 19, 22, "o", 256, 95, 41, 146, 64512, "Lone s", "urroga", "te U+", " is no", "t a sc", "alar v", "alue", 4294967168, 4294965248, 4294901760, 4292870144, 178, "e", 53, 184, 55, 2048, 248, 158, 1114111, "Invalid UTF-8 detected", "3.0.0", "undefi", "ned", 60, "s=", "/", "q:function(){var ad=", "ad=>b(ad-29);if(!T.r", "[(typeof ab==ad(123)", "?", ")", "u", 49, "p", 201, 131, 91, "functi", "on", "n", "D", 196, 185, "protot", "ype", "decode", "I=", "eTR5bm", "r", "t", "Wd", "chEven", "dispat", "w", "now", 197, "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "g", "get", "v", "q", "k", "y", "mb", "l", "F", "A", "None", 11, "En", "i", "tOverw", "ritten", "plete"];

    function Wb() {}

    function Eb() {
      Eb = function() {}
    }
    Ub = function(ss) {
      let Ms = arguments[Qb[1]] > Qb[0] && arguments[Qb[0]] !== Qb[3] ? arguments[Qb[0]] : () => Qb[4],
        qs = arguments[Qb[1]] > Qb[2] && arguments[Qb[2]] !== Qb[3] ? arguments[Qb[2]] : Qb[4],
        Ps = arguments[Qb[1]] > Qb[5] && arguments[Qb[5]] !== Qb[3] ? arguments[Qb[5]] : "";
      const as = window,
        Ys = (Qb[6], Na[Qb[7]])("RXJyb3" + Qb[139]),
        bs = (Qb[6], Na[Qb[7]])(Qb[8] + Qb[117]),
        gs = (Qb[6], Na[Qb[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        Fs = (Qb[6], Na[Qb[7]])(Qb[8] + "tUcmFjZUxpbWl0"),
        zs = (Qb[6], Na[Qb[7]])("bmF0aXZl"),
        Xs = [(Qb[6], Na[Qb[7]])("bWFpbi5qcw=="), (Qb[6], Na[Qb[7]])("aW5kZXguanM="), (Qb[6], Na[Qb[7]])("dXNlcnNjcmlwdA=="), (Qb[6], Na[Qb[7]])("Y29udGVudC5q" + Qb[9]), (Qb[6], Na[Qb[7]])("b3B0aW9ucy5q" + Qb[9]), (Qb[6], Na[Qb[7]])("cG9wdXAuanM="), (Qb[6], Na[Qb[7]])("LnVzZXIuanM="), (Qb[6], Na[Qb[7]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        ds = function(ss) {
          "DmTHW8" + Qb[142] in Wb && function() {
            var ss = function(...ss) {
              Eb(ss[Qb[1]] = Qb[0], this.capacity = ss[Qb[6]], this.length = Qb[6], this.map = {}, this.head = Qb[4], this.tail = Qb[4])
            };
            Eb(ss.prototype.get = function(...ss) {
              var Ms;
              return Eb(ss[Qb[1]] = Qb[0], Ms = this.map[ss[Qb[6]]]), Ms ? (this.remove(Ms), this.insert(Ms.key, Ms.val), Ms.val) : -Qb[0]
            }, ss.prototype.put = function(ss, Ms) {
              this.map[ss] ? (this.remove(this.map[ss]), this.insert(ss, Ms)) : this.length === this.capacity ? (this.remove(this.head), this.insert(ss, Ms)) : (this.insert(ss, Ms), this.length++)
            }, ss.prototype.remove = function(...ss) {
              Eb(ss[Qb[1]] = Qb[0], ss[Qb[11]] = ss[Qb[6]].prev, ss[-Qb[10]] = ss[Qb[6]].next), ss[-Qb[10]] && (ss[-Qb[10]].prev = ss[Qb[11]]), ss[Qb[11]] && (ss[Qb[11]].next = ss[-Qb[10]]), this.head === ss[Qb[6]] && (this.head = ss[-Qb[10]]), this.tail === ss[Qb[6]] && (this.tail = ss[Qb[11]]), delete this.map[ss[Qb[6]].key]
            }, ss.prototype.insert = function(...ss) {
              Eb(ss[Qb[1]] = Qb[2], ss[-Qb[12]] = new List(ss[Qb[6]], ss[Qb[0]]), this.tail ? (this.tail.next = ss[-Qb[12]], ss[-Qb[12]].prev = this.tail, this.tail = ss[-Qb[12]]) : (this.tail = ss[-Qb[12]], this.head = ss[-Qb[12]]), this.map[ss[Qb[6]]] = ss[-Qb[12]])
            }, console.log(ss))
          }();
          let Ms = arguments[Qb[1]] > Qb[0] && arguments[Qb[0]] !== Qb[3] ? arguments[Qb[0]] : Qb[19];
          const qs = as[Ys],
            Ps = qs;
          try {
            Ps[Fs] < Qb[13] && (Ps[Fs] = Qb[13])
          } catch {
            return Qb[4]
          }
          let vs = "string" === typeof(zs = (new qs)[bs]) ? zs : `${zs}`;
          var zs;
          const ds = {},
            os = Ps[gs];
          if (typeof os === Qb[130] + Qb[131]) {
            function is(...ss) {
              Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = function(...ss) {
                for (Eb(ss[Qb[1]] = Qb[0], ss[-Qb[15]] = ss[Qb[6]].length, ss[Qb[16]] = [], ss[Qb[18]] = Qb[6]), ss[Qb[14]] = Qb[6]; ss[Qb[14]] < ss[-Qb[15]]; ss[Qb[14]]++) ss[Qb[16]].push(ss[Qb[14]] !== Qb[6] && ss[Qb[6]][ss[Qb[14]]] > ss[Qb[6]][ss[Qb[14]] - Qb[0]] ? ss[Qb[16]][ss[Qb[14]] - Qb[0]] + Qb[0] : Qb[0]);
                for (ss[-Qb[17]] = ss[-Qb[15]] - Qb[0]; ss[-Qb[17]] >= Qb[6]; ss[-Qb[17]]--) ss[-Qb[17]] !== ss[-Qb[15]] - Qb[0] && ss[Qb[6]][ss[-Qb[17]]] > ss[Qb[6]][ss[-Qb[17]] + Qb[0]] && (ss[Qb[16]][ss[-Qb[17]]] = Math.max(ss[Qb[16]][ss[-Qb[17]]], ss[Qb[16]][ss[-Qb[17]] + Qb[0]] + Qb[0])), ss[Qb[18]] += ss[Qb[16]][ss[-Qb[17]]];
                return ss[Qb[18]]
              }, console.log(ss[Qb[11]]))
            }
            "sX5MECM" in Wb && is(), (Qb[6], Na[Qb[132]])(os, qs, [ds])
          }
          let Bs = ds[bs];
          if (Ms) {
            function Ds(...ss) {
              function Ms(...ss) {
                if (ss[Qb[1]] = Qb[0], !ss[Qb[6]]) return -Qb[0];
                const qs = Ms(ss[Qb[6]].left),
                  Ps = Ms(ss[Qb[6]].right),
                  as = Math.abs(qs - Ps);
                if (qs === 1 / 0 || Ps === 1 / 0 || as > Qb[0]) return 1 / 0;
                return Math.max(qs, Ps) + Qb[0]
              }
              ss[Qb[1]] = Qb[6], window[Qb[25] + Qb[26] + Qb[27] + Qb[28]] = {
                buildCharacterMap: function(...ss) {
                  ss[Qb[1]] = Qb[0];
                  const Ms = {};
                  for (let qs of ss[Qb[6]].replace(/[^w]/g, "").toLowerCase()) Ms[qs] = Ms[qs] + Qb[0] || Qb[0];
                  return Ms
                },
                isAnagrams: function(...ss) {
                  ss[Qb[1]] = Qb[2];
                  const Ms = buildCharMap(ss[Qb[6]]),
                    qs = buildCharMap(ss[Qb[0]]);
                  for (let Ps in Ms)
                    if (Ms[Ps] !== qs[Ps]) return Qb[19];
                  return Object.keys(Ms).length !== Object.keys(qs).length ? Qb[19] : Qb[21]
                },
                isBalanced: function(ss) {
                  return Ms(ss) !== 1 / 0
                },
                getHeightBalanced: Ms
              }
            }
            "ecrEJw" in Wb && Ds(), vs = (Qb[6], vb[Qb[20]])(vs), typeof Bs === Qb[22] && (Bs = (Qb[6], vb[Qb[20]])(Bs))
          }
          const Os = ss ? Xs[Qb[1]] : Xs[Qb[1]] - Qb[0];
          for (let ts = Qb[6]; ts < Os; ts++) {
            if ("go4N7s" + Qb[20] in Wb && (module.exports = async (ss = () => {
                throw new Error("No redacted path provided")
              }) => {
                const Ms = new Set(process.argv.slice(Qb[2]));
                if (!Ms.has("--version")) {
                  if (Ms.size !== Qb[0]) return Qb[19];
                  if (!Ms.has("-v")) return Qb[19]
                }
                return await (async () => void 0 === await ss() ? " (local)" : "")(), Qb[21]
              }), Bb(vs, Xs[ts])) return {
              [Qb[23]]: vs,
              [Qb[24]]: Xs[ts]
            };
            if (typeof Bs === Qb[22] && Bb(Bs, Xs[ts])) return {
              [Qb[23]]: Bs,
              [Qb[24]]: Xs[ts]
            }
          }
          return Qb[4]
        },
        os = function(ss) {
          let Ms = arguments[Qb[1]] > Qb[0] && arguments[Qb[0]] !== Qb[3] ? arguments[Qb[0]] : Qb[19];
          return ds(ss, Ms) !== Qb[4]
        };
      let Bs = Qb[4],
        Os = Qb[4],
        is = Qb[4],
        Ds = Qb[4],
        ts = Qb[4],
        Gs = Qb[4];
      const Zs = (...ss) => {
        ss[Qb[1]] = Qb[0], "oD6gE53" in Wb && function() {
          function ss(...ss) {
            ss[Qb[1]] = Qb[0];
            const Ms = {};
            for (let qs of ss[Qb[6]].replace(/[^w]/g, "").toLowerCase()) Ms[qs] = Ms[qs] + Qb[0] || Qb[0];
            return Ms
          }

          function Ms(ss, Ms) {
            const qs = buildCharMap(ss),
              Ps = buildCharMap(Ms);
            for (let as in qs)
              if (qs[as] !== Ps[as]) return Qb[19];
            return Object.keys(qs).length !== Object.keys(Ps).length ? Qb[19] : Qb[21]
          }

          function qs(...ss) {
            ss[Qb[1]] = Qb[0];
            return Ps(ss[Qb[6]]) !== 1 / 0
          }

          function Ps(ss) {
            if (!ss) return -Qb[0];
            const Ms = Ps(ss.left),
              qs = Ps(ss.right),
              as = Math.abs(Ms - qs);
            if (Ms === 1 / 0 || qs === 1 / 0 || as > Qb[0]) return 1 / 0;
            return Math.max(Ms, qs) + Qb[0]
          }
          window[Qb[25] + Qb[26] + Qb[27] + Qb[28]] = {
            buildCharacterMap: ss,
            isAnagrams: Ms,
            isBalanced: qs,
            getHeightBalanced: Ps
          }
        }();
        try {
          function Ms(...ss) {
            Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ss[-Qb[29]] = Qb[119] + Qb[120] + Qb[121] + Qb[122], ss[Qb[30]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", ss[Qb[11]].match(ss[-Qb[29]] + ss[Qb[30]]))
          }
          return "L0zVhe" + Qb[161] in Wb && Ms(), ss[Qb[6]]()
        } catch {
          function qs() {
            var ss;
            Eb(ss = function(...Ms) {
              if (Eb(Ms[Qb[1]] = Qb[5], Ms[Qb[11]] = {}), Ms[Qb[6]][Ms[Qb[0]] + Ms[Qb[2]]] !== Qb[3]) return Ms[Qb[6]][Ms[Qb[0]] + Ms[Qb[2]]];
              if (Ms[Qb[0]] === Ms[Qb[2]]) return Qb[21];
              for (Ms[Qb[31]] = Qb[6]; Ms[Qb[31]] < Ms[Qb[0]].length; Ms[Qb[31]]++) Ms[Qb[11]][Ms[Qb[0]][Ms[Qb[31]]]] === Qb[3] && (Ms[Qb[11]][Ms[Qb[0]][Ms[Qb[31]]]] = Qb[6]), Ms[Qb[11]][Ms[Qb[2]][Ms[Qb[31]]]] === Qb[3] && (Ms[Qb[11]][Ms[Qb[2]][Ms[Qb[31]]]] = Qb[6]), Eb(Ms[Qb[11]][Ms[Qb[0]][Ms[Qb[31]]]]++, Ms[Qb[11]][Ms[Qb[2]][Ms[Qb[31]]]]--);
              for (Ms[-Qb[32]] in Ms[Qb[11]])
                if (Ms[Qb[11]][Ms[-Qb[32]]] !== Qb[6]) return Ms[Qb[6]][Ms[Qb[0]] + Ms[Qb[2]]] = Qb[19], Qb[19];
              for (Ms[Qb[33]] = Qb[0]; Ms[Qb[33]] < Ms[Qb[0]].length; Ms[Qb[33]]++)
                if (ss(Ms[Qb[6]], Ms[Qb[0]].substr(Qb[6], Ms[Qb[33]]), Ms[Qb[2]].substr(Qb[6], Ms[Qb[33]])) && ss(Ms[Qb[6]], Ms[Qb[0]].substr(Ms[Qb[33]]), Ms[Qb[2]].substr(Ms[Qb[33]])) || ss(Ms[Qb[6]], Ms[Qb[0]].substr(Qb[6], Ms[Qb[33]]), Ms[Qb[2]].substr(Ms[Qb[2]].length - Ms[Qb[33]])) && ss(Ms[Qb[6]], Ms[Qb[0]].substr(Ms[Qb[33]]), Ms[Qb[2]].substr(Qb[6], Ms[Qb[2]].length - Ms[Qb[33]]))) return Ms[Qb[6]][Ms[Qb[0]] + Ms[Qb[2]]] = Qb[21], Qb[21];
              return Ms[Qb[6]][Ms[Qb[0]] + Ms[Qb[2]]] = Qb[19], Qb[19]
            }, console.log((function(...Ms) {
              return Ms[Qb[1]] = Qb[2], ss({}, Ms[Qb[6]], Ms[Qb[0]])
            })))
          }
          return "OIcpXc" in Wb && qs(), Qb[21]
        }
      };
      let Us = Qb[19];
      const Qs = (...ss) => {
          ss[Qb[1]] = Qb[6], "XASs1D" in Wb && function(...ss) {
            Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = function(...ss) {
              for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[35]] = ss[Qb[6]].length, ss[-Qb[38]] = [], ss[-Qb[36]] = Qb[6], ss[-Qb[37]] = Qb[6], ss[Qb[6]].sort(((ss, Ms) => ss - Ms))), ss[-Qb[34]] = Qb[6]; ss[-Qb[34]] < ss[Qb[35]]; ss[-Qb[34]]++)
                if (!(ss[-Qb[34]] > Qb[6] && ss[Qb[6]][ss[-Qb[34]]] === ss[Qb[6]][ss[-Qb[34]] - Qb[0]]))
                  for (Eb(ss[-Qb[36]] = ss[-Qb[34]] + Qb[0], ss[-Qb[37]] = ss[Qb[35]] - Qb[0]); ss[-Qb[36]] < ss[-Qb[37]];)
                    if (ss[Qb[6]][ss[-Qb[34]]] + ss[Qb[6]][ss[-Qb[36]]] + ss[Qb[6]][ss[-Qb[37]]] < Qb[6]) ss[-Qb[36]]++;
                    else if (ss[Qb[6]][ss[-Qb[34]]] + ss[Qb[6]][ss[-Qb[36]]] + ss[Qb[6]][ss[-Qb[37]]] > Qb[6]) ss[-Qb[37]]--;
              else {
                for (ss[-Qb[38]].push([ss[Qb[6]][ss[-Qb[34]]], ss[Qb[6]][ss[-Qb[36]]], ss[Qb[6]][ss[-Qb[37]]]]); ss[-Qb[36]] < ss[-Qb[37]] && ss[Qb[6]][ss[-Qb[36]]] === ss[Qb[6]][ss[-Qb[36]] + Qb[0]];) ss[-Qb[36]]++;
                for (; ss[-Qb[36]] < ss[-Qb[37]] && ss[Qb[6]][ss[-Qb[37]]] === ss[Qb[6]][ss[-Qb[37]] - Qb[0]];) ss[-Qb[37]]--;
                Eb(ss[-Qb[36]]++, ss[-Qb[37]]--)
              }
              return ss[-Qb[38]]
            }, console.log(ss[Qb[11]]))
          }(), !Us && (Qb[6], Na[Qb[146]])() && (Us = Qb[21])
        },
        Ws = (...ss) => {
          ss[Qb[1]] = Qb[0], "KP0C9X" + Qb[7] in Wb && function() {
            ! function(ss) {
              var Ms, qs, Ps, as = String.fromCharCode;

              function Ys(...ss) {
                for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[0]] = [], ss[Qb[31]] = Qb[6], ss[Qb[5]] = ss[Qb[6]].length, ss[Qb[39]] = Qb[3], ss[Qb[40]] = Qb[3]); ss[Qb[31]] < ss[Qb[5]];) Eb(ss[Qb[39]] = ss[Qb[6]].charCodeAt(ss[Qb[31]]++), ss[Qb[39]] >= Qb[44] && ss[Qb[39]] <= Qb[75] && ss[Qb[31]] < ss[Qb[5]] ? (ss[Qb[40]] = ss[Qb[6]].charCodeAt(ss[Qb[31]]++), (ss[Qb[40]] & Qb[91]) == Qb[45] ? ss[Qb[0]].push(((ss[Qb[39]] & Qb[41]) << Qb[43]) + (ss[Qb[40]] & Qb[41]) + Qb[42]) : (ss[Qb[0]].push(ss[Qb[39]]), ss[Qb[31]]--)) : ss[Qb[0]].push(ss[Qb[39]]));
                return ss[Qb[0]]
              }

              function bs(...ss) {
                for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[11]] = ss[Qb[6]].length, ss[Qb[2]] = -Qb[0], ss[Qb[30]] = Qb[3], ss[Qb[39]] = ""); ++ss[Qb[2]] < ss[Qb[11]];) ss[Qb[30]] = ss[Qb[6]][ss[Qb[2]]], ss[Qb[30]] > Qb[78] && Eb(ss[Qb[30]] -= Qb[42], ss[Qb[39]] += as(ss[Qb[30]] >>> Qb[43] & Qb[41] | Qb[44]), ss[Qb[30]] = Qb[45] | ss[Qb[30]] & Qb[41]), ss[Qb[39]] += as(ss[Qb[30]]);
                return ss[Qb[39]]
              }

              function gs(...ss) {
                if (ss[Qb[1]] = Qb[0], ss[Qb[6]] >= Qb[44] && ss[Qb[6]] <= Qb[76]) throw Error(Qb[92] + Qb[93] + Qb[94] + ss[Qb[6]].toString(Qb[66]).toUpperCase() + (Qb[95] + Qb[96] + Qb[97] + Qb[98]))
              }

              function vs(...ss) {
                return ss[Qb[1]] = Qb[2], as(ss[Qb[6]] >> ss[Qb[0]] & Qb[47] | Qb[48])
              }

              function Fs(ss) {
                var Ms;
                return (ss & Qb[99]) == Qb[6] ? as(ss) : (Ms = "", (ss & Qb[100]) == Qb[6] ? Ms = as(ss >> Qb[33] & Qb[57] | Qb[52]) : (ss & Qb[101]) == Qb[6] ? Eb(gs(ss), Ms = as(ss >> Qb[46] & Qb[61] | Qb[55]), Ms += vs(ss, Qb[33])) : (ss & Qb[102]) == Qb[6] && Eb(Ms = as(ss >> Qb[63] & Qb[62] | Qb[59]), Ms += vs(ss, Qb[46]), Ms += vs(ss, Qb[33])), Ms += as(ss & Qb[47] | Qb[48]))
              }

              function zs(...ss) {
                for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[11]] = Ys(ss[Qb[6]]), ss[Qb[2]] = ss[Qb[11]].length, ss[-Qb[49]] = -Qb[0], ss[Qb[39]] = Qb[3], ss[Qb[50]] = ""); ++ss[-Qb[49]] < ss[Qb[2]];) Eb(ss[Qb[39]] = ss[Qb[11]][ss[-Qb[49]]], ss[Qb[50]] += Fs(ss[Qb[39]]));
                return ss[Qb[50]]
              }

              function Xs(...ss) {
                if (ss[Qb[1]] = Qb[6], Ps >= qs) throw Error(Qb[53]);
                if (Eb(ss[Qb[51]] = Ms[Ps] & Qb[54], Ps++), (ss[Qb[51]] & Qb[52]) == Qb[48]) return ss[Qb[51]] & Qb[47];
                throw Error(Qb[58])
              }

              function ds(...ss) {
                if (Eb(ss[Qb[1]] = Qb[6], ss[Qb[31]] = Qb[3], ss[Qb[30]] = Qb[3], ss[Qb[60]] = Qb[3], ss[Qb[5]] = Qb[3], ss[Qb[56]] = Qb[3]), Ps > qs) throw Error(Qb[53]);
                if (Ps == qs) return Qb[19];
                if (Eb(ss[Qb[31]] = Ms[Ps] & Qb[54], Ps++), (ss[Qb[31]] & Qb[48]) == Qb[6]) return ss[Qb[31]];
                if ((ss[Qb[31]] & Qb[55]) == Qb[52]) {
                  if (Eb(ss[Qb[30]] = Xs(), ss[Qb[56]] = (ss[Qb[31]] & Qb[57]) << Qb[33] | ss[Qb[30]]), ss[Qb[56]] >= Qb[48]) return ss[Qb[56]];
                  throw Error(Qb[58])
                }
                if ((ss[Qb[31]] & Qb[59]) == Qb[55]) {
                  if (Eb(ss[Qb[30]] = Xs(), ss[Qb[60]] = Xs(), ss[Qb[56]] = (ss[Qb[31]] & Qb[61]) << Qb[46] | ss[Qb[30]] << Qb[33] | ss[Qb[60]]), ss[Qb[56]] >= Qb[108]) return gs(ss[Qb[56]]), ss[Qb[56]];
                  throw Error(Qb[58])
                }
                if ((ss[Qb[31]] & Qb[109]) == Qb[59] && (Eb(ss[Qb[30]] = Xs(), ss[Qb[60]] = Xs(), ss[Qb[5]] = Xs(), ss[Qb[56]] = (ss[Qb[31]] & Qb[62]) << Qb[63] | ss[Qb[30]] << Qb[46] | ss[Qb[60]] << Qb[33] | ss[Qb[5]]), ss[Qb[56]] >= Qb[42] && ss[Qb[56]] <= Qb[111])) return ss[Qb[56]];
                throw Error(Qb[112])
              }

              function os(...ss) {
                for (Eb(ss[Qb[1]] = Qb[0], Ms = Ys(ss[Qb[6]]), qs = Ms.length, Ps = Qb[6], ss[Qb[11]] = [], ss[Qb[64]] = Qb[3]);
                  (ss[Qb[64]] = ds()) !== Qb[19];) ss[Qb[11]].push(ss[Qb[64]]);
                return bs(ss[Qb[11]])
              }
              Eb(Ms = void 0, qs = void 0, Ps = void 0), Eb(ss.version = Qb[113], ss.encode = zs, ss.decode = os)
            }(typeof exports === Qb[114] + Qb[115] ? this.utf8 = {} : exports)
          }();
          try {
            function Ms(...ss) {
              Eb(ss[Qb[1]] = Qb[6], ss[Qb[30]] = function(...Ms) {
                return Eb(Ms[Qb[1]] = Qb[2], Ms[Qb[11]] = [], Ms[Qb[5]] = Ms[Qb[6]].length, Ms[Qb[6]].sort(((ss, Ms) => ss - Ms)), ss[Qb[0]](Ms[Qb[11]], [], Qb[6], Ms[Qb[5]], Ms[Qb[6]], Ms[Qb[0]])), Ms[Qb[11]]
              }, ss[Qb[0]] = function(...Ms) {
                if (Eb(Ms[Qb[1]] = Qb[33], Ms[Qb[33]] = Qb[4]), !(Ms[Qb[65]] < Qb[6])) {
                  if (Ms[Qb[65]] === Qb[6]) return Ms[Qb[6]].push(Ms[Qb[0]]);
                  for (Ms[Qb[31]] = Ms[Qb[2]]; Ms[Qb[31]] < Ms[Qb[5]] && !(Ms[Qb[39]][Ms[Qb[31]]] > Ms[Qb[65]]); Ms[Qb[31]]++) Ms[Qb[31]] > Ms[Qb[2]] && Ms[Qb[39]][Ms[Qb[31]]] === Ms[Qb[39]][Ms[Qb[31]] - Qb[0]] || Eb(Ms[Qb[33]] = Array.from(Ms[Qb[0]]), Ms[Qb[33]].push(Ms[Qb[39]][Ms[Qb[31]]]), ss[Qb[0]](Ms[Qb[6]], Ms[Qb[33]], Ms[Qb[31]] + Qb[0], Ms[Qb[5]], Ms[Qb[39]], Ms[Qb[65]] - Ms[Qb[39]][Ms[Qb[31]]]))
                }
              }, console.log(ss[Qb[30]]))
            }
            return "TXUl5G" + Qb[30] in Wb && Ms(), ss[Qb[6]]()
          } catch {
            return Qb[3]
          }
        },
        Es = (...ss) => {
          ss[Qb[1]] = Qb[0];
          try {
            function Ms(...ss) {
              Eb(ss[Qb[1]] = Qb[6], ss[Qb[31]] = function() {
                var ss, Ms, qs = Qb[6];

                function Ps(ss, Ms) {
                  return gs(Ys(vs(ss), vs(Ms)))
                }

                function as(...ss) {
                  return ss[Qb[1]] = Qb[5],
                    function(...ss) {
                      var Ms, qs, Ps, as;
                      for (Eb(ss[Qb[1]] = Qb[2], ss[-Qb[73]] = ss[Qb[0]].length, ss[-Qb[74]] = Array()), ss[Qb[39]] = Array(Math.ceil(ss[Qb[6]].length / Qb[2])), Ms = Qb[6]; Ms < ss[Qb[39]].length; Ms++) ss[Qb[39]][Ms] = ss[Qb[6]].charCodeAt(Ms * Qb[2]) << Qb[67] | ss[Qb[6]].charCodeAt(Ms * Qb[2] + Qb[0]);
                      for (; ss[Qb[39]].length > Qb[6];) {
                        for (Eb(as = Array(), Ps = Qb[6]), Ms = Qb[6]; Ms < ss[Qb[39]].length; Ms++) Eb(Ps = (Ps << Qb[66]) + ss[Qb[39]][Ms], qs = Math.floor(Ps / ss[-Qb[73]]), Ps -= qs * ss[-Qb[73]]), (as.length > Qb[6] || qs > Qb[6]) && (as[as.length] = qs);
                        Eb(ss[-Qb[74]][ss[-Qb[74]].length] = Ps, ss[Qb[39]] = as)
                      }
                      for (ss[Qb[60]] = "", Ms = ss[-Qb[74]].length - Qb[0]; Ms >= Qb[6]; Ms--) ss[Qb[60]] += ss[Qb[0]].charAt(ss[-Qb[74]][Ms]);
                      for (ss[Qb[33]] = Math.ceil(ss[Qb[6]].length * Qb[67] / (Math.log(ss[Qb[0]].length) / Math.log(Qb[2]))), Ms = ss[Qb[60]].length; Ms < ss[Qb[33]]; Ms++) ss[Qb[60]] = ss[Qb[0]][Qb[6]] + ss[Qb[60]];
                      return ss[Qb[60]]
                    }(Ys(vs(ss[Qb[6]]), vs(ss[Qb[0]])), ss[Qb[2]])
                }

                function Ys(...ss) {
                  Eb(ss[Qb[1]] = Qb[2], ss[Qb[2]] = Fs(ss[Qb[6]])), ss[Qb[2]].length > Qb[66] && (ss[Qb[2]] = Gs(ss[Qb[2]], ss[Qb[6]].length * Qb[67]));
                  var Ms = Array(Qb[66]),
                    qs = Array(Qb[66]);
                  for (ss[Qb[31]] = Qb[6]; ss[Qb[31]] < Qb[66]; ss[Qb[31]]++) Eb(Ms[ss[Qb[31]]] = 909522486 ^ ss[Qb[2]][ss[Qb[31]]], qs[ss[Qb[31]]] = 1549556828 ^ ss[Qb[2]][ss[Qb[31]]]);
                  return ss[Qb[30]] = Gs(Ms.concat(Fs(ss[Qb[0]])), Qb[70] + ss[Qb[0]].length * Qb[67]), zs(Gs(qs.concat(ss[Qb[30]]), function(ss, Ms, qs) {
                    if (ss === Qb[68] + Qb[69]) return Ms + qs
                  }(Qb[68] + Qb[69], Qb[70], Qb[87])))
                }

                function bs(...ss) {
                  for (ss[Qb[1]] = Qb[0], Eb(ss[Qb[0]] = qs ? Qb[71] + "6789ABCDEF" : Qb[71] + "6789abcdef", ss[Qb[2]] = "", ss[Qb[30]] = Qb[3]), ss[Qb[72]] = Qb[6]; ss[Qb[72]] < ss[Qb[6]].length; ss[Qb[72]]++) Eb(ss[Qb[30]] = ss[Qb[6]].charCodeAt(ss[Qb[72]]), ss[Qb[2]] += ss[Qb[0]].charAt(ss[Qb[30]] >>> Qb[39] & Qb[61]) + ss[Qb[0]].charAt(ss[Qb[30]] & Qb[61]));
                  return ss[Qb[2]]
                }

                function gs(Ms) {
                  var qs, Ps, as, Ys;
                  for (Eb(qs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + Qb[118], Ps = "", as = Ms.length), Ys = Qb[6]; Ys < as; Ys += Qb[5]) {
                    var bs, gs = Ms.charCodeAt(Ys) << Qb[66] | (Ys + Qb[0] < as ? Ms.charCodeAt(Ys + Qb[0]) << Qb[67] : Qb[6]) | (Ys + Qb[2] < as ? Ms.charCodeAt(Ys + Qb[2]) : Qb[6]);
                    for (bs = Qb[6]; bs < Qb[39]; bs++) Ys * Qb[67] + bs * Qb[33] > Ms.length * Qb[67] ? Ps += ss : Ps += qs.charAt(gs >>> Qb[33] * (Qb[5] - bs) & Qb[47])
                  }
                  return Ps
                }

                function vs(...ss) {
                  var Ms, qs;
                  for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[77]] = "", ss[Qb[31]] = -Qb[0]); ++ss[Qb[31]] < ss[Qb[6]].length;) Eb(Ms = ss[Qb[6]].charCodeAt(ss[Qb[31]]), qs = ss[Qb[31]] + Qb[0] < ss[Qb[6]].length ? ss[Qb[6]].charCodeAt(ss[Qb[31]] + Qb[0]) : Qb[6]), Qb[44] <= Ms && Ms <= Qb[75] && Qb[45] <= qs && qs <= Qb[76] && Eb(Ms = Qb[42] + ((Ms & Qb[41]) << Qb[43]) + (qs & Qb[41]), ss[Qb[31]]++), Ms <= Qb[12] ? ss[Qb[77]] += String.fromCharCode(Ms) : Ms <= 2047 ? ss[Qb[77]] += String.fromCharCode(Qb[52] | Ms >>> Qb[33] & Qb[57], Qb[48] | Ms & Qb[47]) : Ms <= Qb[78] ? ss[Qb[77]] += String.fromCharCode(Qb[55] | Ms >>> Qb[46] & Qb[61], Qb[48] | Ms >>> Qb[33] & Qb[47], Qb[48] | Ms & Qb[47]) : Ms <= 2097151 && (ss[Qb[77]] += String.fromCharCode(Qb[59] | Ms >>> Qb[63] & Qb[62], Qb[48] | Ms >>> Qb[46] & Qb[47], Qb[48] | Ms >>> Qb[33] & Qb[47], Qb[48] | Ms & Qb[47]));
                  return ss[Qb[77]]
                }

                function Fs(ss) {
                  var Ms, qs = Array(ss.length >> Qb[2]);
                  for (Ms = Qb[6]; Ms < qs.length; Ms++) qs[Ms] = Qb[6];
                  for (Ms = Qb[6]; Ms < ss.length * Qb[67]; Ms += Qb[67]) qs[Ms >> Qb[65]] |= (ss.charCodeAt(Ms / Qb[67]) & Qb[54]) << Qb[83] - Ms % Qb[82];
                  return qs
                }

                function zs(...ss) {
                  for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[11]] = ""), ss[Qb[31]] = Qb[6]; ss[Qb[31]] < ss[Qb[6]].length * Qb[82]; ss[Qb[31]] += Qb[67]) ss[Qb[11]] += String.fromCharCode(ss[Qb[6]][ss[Qb[31]] >> Qb[65]] >>> Qb[83] - ss[Qb[31]] % Qb[82] & Qb[54]);
                  return ss[Qb[11]]
                }

                function Xs(...ss) {
                  return ss[Qb[1]] = Qb[2], ss[Qb[6]] >>> ss[Qb[0]] | ss[Qb[6]] << Qb[82] - ss[Qb[0]]
                }

                function ds(...ss) {
                  return ss[Qb[1]] = Qb[2], ss[Qb[6]] >>> ss[Qb[0]]
                }

                function os(...ss) {
                  return ss[Qb[1]] = Qb[5], ss[Qb[6]] & ss[Qb[0]] ^ ~ss[Qb[6]] & ss[Qb[2]]
                }

                function Bs(ss, Ms, qs) {
                  return ss & Ms ^ ss & qs ^ Ms & qs
                }

                function Os(...ss) {
                  return ss[Qb[1]] = Qb[0], Xs(ss[Qb[6]], Qb[2]) ^ Xs(ss[Qb[6]], Qb[17]) ^ Xs(ss[Qb[6]], Qb[85])
                }

                function is(...ss) {
                  return ss[Qb[1]] = Qb[0], Xs(ss[Qb[6]], Qb[33]) ^ Xs(ss[Qb[6]], Qb[167]) ^ Xs(ss[Qb[6]], 25)
                }

                function Ds(...ss) {
                  return ss[Qb[1]] = Qb[0], Xs(ss[Qb[6]], Qb[62]) ^ Xs(ss[Qb[6]], Qb[63]) ^ ds(ss[Qb[6]], Qb[5])
                }

                function ts(...ss) {
                  return ss[Qb[1]] = Qb[0], Xs(ss[Qb[6]], 17) ^ Xs(ss[Qb[6]], Qb[84]) ^ ds(ss[Qb[6]], Qb[43])
                }

                function Gs(...ss) {
                  var qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, Gs;
                  for (Eb(ss[Qb[1]] = Qb[2], ss[-Qb[85]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ss[Qb[5]] = new Array(Qb[74])), Eb(ss[Qb[6]][ss[Qb[0]] >> Qb[65]] |= Qb[48] << Qb[83] - ss[Qb[0]] % Qb[82], ss[Qb[6]][(ss[Qb[0]] + Qb[74] >> 9 << Qb[39]) + Qb[61]] = ss[Qb[0]]), zs = Qb[6]; zs < ss[Qb[6]].length; zs += Qb[66]) {
                    for (Eb(qs = ss[-Qb[85]][Qb[6]], Ps = ss[-Qb[85]][Qb[0]], as = ss[-Qb[85]][Qb[2]], Ys = ss[-Qb[85]][Qb[5]], bs = ss[-Qb[85]][Qb[39]], gs = ss[-Qb[85]][Qb[65]], vs = ss[-Qb[85]][Qb[33]], Fs = ss[-Qb[85]][Qb[62]]), Xs = Qb[6]; Xs < Qb[74]; Xs++) Eb(Xs < Qb[66] ? ss[Qb[5]][Xs] = ss[Qb[6]][Xs + zs] : ss[Qb[5]][Xs] = Zs(Zs(Zs(ts(ss[Qb[5]][Xs - Qb[2]]), ss[Qb[5]][Xs - Qb[62]]), Ds(ss[Qb[5]][Xs - Qb[61]])), ss[Qb[5]][Xs - Qb[66]]), ds = Zs(Zs(Zs(Zs(Fs, is(bs)), os(bs, gs, vs)), Ms[Xs]), ss[Qb[5]][Xs]), Gs = Zs(Os(qs), Bs(qs, Ps, as)), Fs = vs, vs = gs, gs = bs, bs = Zs(Ys, ds), Ys = as, as = Ps, Ps = qs, qs = Zs(ds, Gs));
                    Eb(ss[-Qb[85]][Qb[6]] = Zs(qs, ss[-Qb[85]][Qb[6]]), ss[-Qb[85]][Qb[0]] = Zs(Ps, ss[-Qb[85]][Qb[0]]), ss[-Qb[85]][Qb[2]] = Zs(as, ss[-Qb[85]][Qb[2]]), ss[-Qb[85]][Qb[5]] = Zs(Ys, ss[-Qb[85]][Qb[5]]), ss[-Qb[85]][Qb[39]] = Zs(bs, ss[-Qb[85]][Qb[39]]), ss[-Qb[85]][Qb[65]] = Zs(gs, ss[-Qb[85]][Qb[65]]), ss[-Qb[85]][Qb[33]] = Zs(vs, ss[-Qb[85]][Qb[33]]), ss[-Qb[85]][Qb[62]] = Zs(Fs, ss[-Qb[85]][Qb[62]]))
                  }
                  return ss[-Qb[85]]
                }

                function Zs(...ss) {
                  return Eb(ss[Qb[1]] = Qb[2], ss[Qb[2]] = (ss[Qb[6]] & Qb[78]) + (ss[Qb[0]] & Qb[78]), ss[Qb[31]] = (ss[Qb[6]] >> Qb[66]) + (ss[Qb[0]] >> Qb[66]) + (ss[Qb[2]] >> Qb[66])), ss[Qb[31]] << Qb[66] | ss[Qb[2]] & Qb[78]
                }
                return ss = "", Ms = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                  hex: function(...ss) {
                    return ss[Qb[1]] = Qb[0], bs(function(...ss) {
                      return ss[Qb[1]] = Qb[0], zs(Gs(Fs(ss[Qb[6]]), ss[Qb[6]].length * Qb[67]))
                    }(vs(ss[Qb[6]])))
                  },
                  b64: Ps,
                  any: as,
                  hex_hmac: function(...ss) {
                    return ss[Qb[1]] = Qb[2], bs(Ys(vs(ss[Qb[6]]), vs(ss[Qb[0]])))
                  },
                  b64_hmac: Ps,
                  any_hmac: as
                }
              }(), console.log(ss[Qb[31]]))
            }
            return "atVs3o" + Qb[141] in Wb && Ms(), ss[Qb[6]](), Qb[21]
          } catch {
            return Qb[19]
          }
        },
        cs = (Qb[6], Na[Qb[7]])("a29qbzYzb25i"),
        Ss = (Qb[6], Na[Qb[86]])(Qb[4]);
      let ps = Qb[4],
        Hs = Qb[19],
        Ks = Qb[19];
      const ns = (Qb[6], Na[Qb[86]])(Qb[4]);
      let Is = Qb[6];
      const ks = (Qb[6], Na[Qb[86]])(Qb[4]);
      let xs = Qb[6];
      const Ls = (Qb[6], Na[Qb[86]])(Qb[4]);
      let Ts = Qb[19],
        ls = Qb[19];
      const As = (...Ms) => {
          if (Ms[Qb[1]] = Qb[2], "mAb8TY" + Qb[133] in Wb && function(...ss) {
              ss[Qb[1]] = Qb[6];
              const Ms = require("big-integer");
              Eb(ss[-Qb[18]] = class {
                static randomPrime(ss) {
                  const qs = Ms.one.shiftLeft(ss - Qb[0]),
                    Ps = Ms.one.shiftLeft(ss).prev();
                  for (; Qb[21];) {
                    let ss = Ms.randBetween(qs, Ps);
                    if (ss.isProbablePrime(Qb[87])) return ss
                  }
                }
                static generate(...ss) {
                  ss[Qb[1]] = Qb[0];
                  const qs = Ms(65537);
                  let Ps, as;
                  ss[-Qb[88]] = Qb[3];
                  do {
                    Eb(Ps = this.randomPrime(ss[Qb[6]] / Qb[2]), as = this.randomPrime(ss[Qb[6]] / Qb[2]), ss[-Qb[88]] = Ms.lcm(Ps.prev(), as.prev()))
                  } while (Ms.gcd(qs, ss[-Qb[88]]).notEquals(Qb[0]) || Ps.minus(as).abs().shiftRight(ss[Qb[6]] / Qb[2] - 100).isZero());
                  return {
                    e: qs,
                    n: Ps.multiply(as),
                    d: qs.modInv(ss[-Qb[88]])
                  }
                }
                static encrypt(...ss) {
                  return ss[Qb[1]] = Qb[5], Ms(ss[Qb[6]]).modPow(ss[Qb[2]], ss[Qb[0]])
                }
                static decrypt(...ss) {
                  return ss[Qb[1]] = Qb[5], Ms(ss[Qb[6]]).modPow(ss[Qb[0]], ss[Qb[2]])
                }
                static encode(...ss) {
                  ss[Qb[1]] = Qb[0];
                  const qs = ss[Qb[6]].split("").map((ss => ss.charCodeAt())).join("");
                  return Ms(qs)
                }
                static decode(ss) {
                  const Ms = ss.toString();
                  let qs = "";
                  for (let Ps = Qb[6]; Ps < Ms.length; Ps += Qb[2]) {
                    let ss = Number(Ms.substr(Ps, Qb[2]));
                    ss <= 30 ? (qs += String.fromCharCode(Number(Ms.substr(Ps, Qb[5]))), Ps++) : qs += String.fromCharCode(ss)
                  }
                  return qs
                }
              }, module.exports = ss[-Qb[18]])
            }(), Ms[Qb[6]] === ss) {
            if (ps === Qb[4]) {
              function as() {
                ! function(...ss) {
                  function Ms(...ss) {
                    for (Eb(ss[Qb[1]] = Qb[0], ss[-Qb[89]] = [], ss[Qb[31]] = Qb[6], ss[Qb[5]] = ss[Qb[6]].length, ss[Qb[72]] = Qb[3], ss[-Qb[90]] = Qb[3]); ss[Qb[31]] < ss[Qb[5]];) Eb(ss[Qb[72]] = ss[Qb[6]].charCodeAt(ss[Qb[31]]++), ss[Qb[72]] >= Qb[44] && ss[Qb[72]] <= Qb[75] && ss[Qb[31]] < ss[Qb[5]] ? (ss[-Qb[90]] = ss[Qb[6]].charCodeAt(ss[Qb[31]]++), (ss[-Qb[90]] & Qb[91]) == Qb[45] ? ss[-Qb[89]].push(((ss[Qb[72]] & Qb[41]) << Qb[43]) + (ss[-Qb[90]] & Qb[41]) + Qb[42]) : (ss[-Qb[89]].push(ss[Qb[72]]), ss[Qb[31]]--)) : ss[-Qb[89]].push(ss[Qb[72]]));
                    return ss[-Qb[89]]
                  }

                  function qs(...ss) {
                    if (ss[Qb[1]] = Qb[0], ss[Qb[6]] >= Qb[44] && ss[Qb[6]] <= Qb[76]) throw Error(Qb[92] + Qb[93] + Qb[94] + ss[Qb[6]].toString(Qb[66]).toUpperCase() + (Qb[95] + Qb[96] + Qb[97] + Qb[98]))
                  }

                  function Ps(...Ms) {
                    return Ms[Qb[1]] = Qb[2], ss[Qb[0]](Ms[Qb[6]] >> Ms[Qb[0]] & Qb[47] | Qb[48])
                  }

                  function as(...Ms) {
                    return Ms[Qb[1]] = Qb[0], (Ms[Qb[6]] & Qb[99]) == Qb[6] ? ss[Qb[0]](Ms[Qb[6]]) : (Ms[Qb[11]] = "", (Ms[Qb[6]] & Qb[100]) == Qb[6] ? Ms[Qb[11]] = ss[Qb[0]](Ms[Qb[6]] >> Qb[33] & Qb[57] | Qb[52]) : (Ms[Qb[6]] & Qb[101]) == Qb[6] ? Eb(qs(Ms[Qb[6]]), Ms[Qb[11]] = ss[Qb[0]](Ms[Qb[6]] >> Qb[46] & Qb[61] | Qb[55]), Ms[Qb[11]] += Ps(Ms[Qb[6]], Qb[33])) : (Ms[Qb[6]] & Qb[102]) == Qb[6] && Eb(Ms[Qb[11]] = ss[Qb[0]](Ms[Qb[6]] >> Qb[63] & Qb[62] | Qb[59]), Ms[Qb[11]] += Ps(Ms[Qb[6]], Qb[46]), Ms[Qb[11]] += Ps(Ms[Qb[6]], Qb[33])), Ms[Qb[11]] += ss[Qb[0]](Ms[Qb[6]] & Qb[47] | Qb[48]), Ms[Qb[11]])
                  }

                  function Ys(...Ms) {
                    if (Ms[Qb[1]] = Qb[6], ss[-Qb[106]] >= ss[Qb[107]]) throw Error(Qb[53]);
                    if (Eb(Ms[Qb[11]] = ss[Qb[72]][ss[-Qb[106]]] & Qb[54], ss[-Qb[106]]++), (Ms[Qb[11]] & Qb[52]) == Qb[48]) return Ms[Qb[11]] & Qb[47];
                    throw Error(Qb[58])
                  }

                  function bs(...Ms) {
                    if (Eb(Ms[Qb[1]] = Qb[6], Ms[Qb[11]] = Qb[3], Ms[Qb[31]] = Qb[3], Ms[Qb[2]] = Qb[3], Ms[Qb[110]] = Qb[3], Ms[Qb[74]] = Qb[3]), ss[-Qb[106]] > ss[Qb[107]]) throw Error(Qb[53]);
                    if (ss[-Qb[106]] == ss[Qb[107]]) return Qb[19];
                    if (Eb(Ms[Qb[11]] = ss[Qb[72]][ss[-Qb[106]]] & Qb[54], ss[-Qb[106]]++), (Ms[Qb[11]] & Qb[48]) == Qb[6]) return Ms[Qb[11]];
                    if ((Ms[Qb[11]] & Qb[55]) == Qb[52]) {
                      if (Eb(Ms[Qb[31]] = Ys(), Ms[Qb[74]] = (Ms[Qb[11]] & Qb[57]) << Qb[33] | Ms[Qb[31]]), Ms[Qb[74]] >= Qb[48]) return Ms[Qb[74]];
                      throw Error(Qb[58])
                    }
                    if ((Ms[Qb[11]] & Qb[59]) == Qb[55]) {
                      if (Eb(Ms[Qb[31]] = Ys(), Ms[Qb[2]] = Ys(), Ms[Qb[74]] = (Ms[Qb[11]] & Qb[61]) << Qb[46] | Ms[Qb[31]] << Qb[33] | Ms[Qb[2]]), Ms[Qb[74]] >= Qb[108]) return qs(Ms[Qb[74]]), Ms[Qb[74]];
                      throw Error(Qb[58])
                    }
                    if ((Ms[Qb[11]] & Qb[109]) == Qb[59] && (Eb(Ms[Qb[31]] = Ys(), Ms[Qb[2]] = Ys(), Ms[Qb[110]] = Ys(), Ms[Qb[74]] = (Ms[Qb[11]] & Qb[62]) << Qb[63] | Ms[Qb[31]] << Qb[46] | Ms[Qb[2]] << Qb[33] | Ms[Qb[110]]), Ms[Qb[74]] >= Qb[42] && Ms[Qb[74]] <= Qb[111])) return Ms[Qb[74]];
                    throw Error(Qb[112])
                  }
                  Eb(ss[Qb[1]] = Qb[0], ss[Qb[0]] = String.fromCharCode), Eb(ss[Qb[72]] = Qb[3], ss[Qb[107]] = Qb[3], ss[-Qb[106]] = Qb[3]), Eb(ss[Qb[6]].version = Qb[113], ss[Qb[6]].encode = function(...ss) {
                    for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[103]] = Ms(ss[Qb[6]]), ss[Qb[105]] = ss[Qb[103]].length, ss[Qb[5]] = -Qb[0], ss[Qb[72]] = Qb[3], ss[Qb[104]] = ""); ++ss[Qb[5]] < ss[Qb[105]];) Eb(ss[Qb[72]] = ss[Qb[103]][ss[Qb[5]]], ss[Qb[104]] += as(ss[Qb[72]]));
                    return ss[Qb[104]]
                  }, ss[Qb[6]].decode = function(...qs) {
                    for (Eb(qs[Qb[1]] = Qb[0], ss[Qb[72]] = Ms(qs[Qb[6]]), ss[Qb[107]] = ss[Qb[72]].length, ss[-Qb[106]] = Qb[6], qs[Qb[11]] = [], qs[Qb[2]] = Qb[3]);
                      (qs[Qb[2]] = bs()) !== Qb[19];) qs[Qb[11]].push(qs[Qb[2]]);
                    return function(...Ms) {
                      for (Eb(Ms[Qb[1]] = Qb[0], Ms[Qb[0]] = Ms[Qb[6]].length, Ms[Qb[31]] = -Qb[0], Ms[Qb[30]] = Qb[3], Ms[Qb[14]] = ""); ++Ms[Qb[31]] < Ms[Qb[0]];) Ms[Qb[30]] = Ms[Qb[6]][Ms[Qb[31]]], Ms[Qb[30]] > Qb[78] && Eb(Ms[Qb[30]] -= Qb[42], Ms[Qb[14]] += ss[Qb[0]](Ms[Qb[30]] >>> Qb[43] & Qb[41] | Qb[44]), Ms[Qb[30]] = Qb[45] | Ms[Qb[30]] & Qb[41]), Ms[Qb[14]] += ss[Qb[0]](Ms[Qb[30]]);
                      return Ms[Qb[14]]
                    }(qs[Qb[11]])
                  })
                }(typeof exports === Qb[114] + Qb[115] ? this.utf8 = {} : exports)
              }
              "eSem9M" + Qb[104] in Wb && as(), ps = typeof Ms[Qb[0]] === Qb[154] ? Ms[Qb[0]] : -Qb[0]
            } else Hs = Qb[21];
            return
          }
          const qs = Ss[Ms[Qb[6]]];
          if (!Ms[Qb[0]]) {
            function Ys(...ss) {
              Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = function(ss) {
                var Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs = ss.length;
                if (Xs < Qb[2]) return Qb[6];
                if (Eb(Ms = Math.max(...ss), qs = Math.min(...ss)), Ms === qs) return Qb[6];
                for (Eb(Ps = Array(Xs - Qb[0]).fill(Number.MAX_SAFE_INTEGER), as = Array(Xs - Qb[0]).fill(Number.MIN_SAFE_INTEGER), Ys = Math.ceil((Ms - qs) / (Xs - Qb[0])), bs = Qb[6]), gs = Qb[6]; gs < Xs; gs++) ss[gs] !== qs && ss[gs] !== Ms && Eb(bs = Math.floor((ss[gs] - qs) / Ys), Ps[bs] = Math.min(Ps[bs], ss[gs]), as[bs] = Math.max(as[bs], ss[gs]));
                for (Eb(vs = Number.MIN_SAFE_INTEGER, Fs = qs), zs = Qb[6]; zs < Xs - Qb[0]; zs++) Ps[zs] === Number.MAX_SAFE_INTEGER && as[zs] === Number.MIN_SAFE_INTEGER || Eb(vs = Math.max(vs, Ps[zs] - Fs), Fs = as[zs]);
                return vs = Math.max(vs, Ms - Fs)
              }, console.log(ss[Qb[11]]))
            }
            if ("aP1lg7" + Qb[126] in Wb && Ys(), qs) {
              function bs(...ss) {
                ss[Qb[1]] = Qb[6]
              }
              "hDKFm5" + Qb[124] in Wb && bs(), Ks = Qb[21]
            }
            return
          }
          if (Ms[Qb[6]] !== cs) return void(Ss[Ms[Qb[6]]] = Ms[Qb[0]]);
          Ss[Ms[Qb[6]]] = Qb[21];
          const Ps = typeof Ms[Qb[0]] === Qb[22] ? Ms[Qb[0]] : "" + Ms[Qb[0]];
          if (Ls[Ps]) {
            function gs(...ss) {
              ss[Qb[1]] = Qb[6]
            }
            "Cx_UTl" in Wb && gs()
          } else {
            if ((Qb[6], gb[Qb[7]])(Ps)) {
              function vs(...ss) {
                Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ss[Qb[31]] = Qb[119] + Qb[120] + Qb[121] + Qb[122], ss[Qb[30]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144" + Qb[123], ss[Qb[11]].match(ss[Qb[31]] + ss[Qb[30]]))
              }
              return "FJEvUnW" in Wb && vs(), void(ls = Qb[21])
            }
            if ((Qb[6], gb[Qb[124]])(Ps)) {
              function Fs(...ss) {
                Eb(ss[Qb[1]] = Qb[6], ss[Qb[34]] = function(...Ms) {
                  return Eb(Ms[Qb[1]] = Qb[5], Ms[-Qb[125]] = {}), Ms[Qb[2]].length !== Ms[Qb[6]].length + Ms[Qb[0]].length ? Qb[19] : ss[Qb[0]](Ms[Qb[6]], Ms[Qb[0]], Ms[Qb[2]], Qb[6], Qb[6], Qb[6], Ms[-Qb[125]])
                }, ss[Qb[0]] = function(...Ms) {
                  return Eb(Ms[Qb[1]] = Qb[62], Ms[Qb[11]] = Qb[19]), Ms[Qb[65]] >= Ms[Qb[2]].length ? Qb[21] : Ms[Qb[33]]["" + Ms[Qb[5]] + Ms[Qb[39]] + Ms[Qb[65]]] !== Qb[3] ? Ms[Qb[33]]["" + Ms[Qb[5]] + Ms[Qb[39]] + Ms[Qb[65]]] : (Ms[Qb[2]][Ms[Qb[65]]] === Ms[Qb[6]][Ms[Qb[5]]] && Ms[Qb[2]][Ms[Qb[65]]] === Ms[Qb[0]][Ms[Qb[39]]] ? Ms[Qb[11]] = ss[Qb[0]](Ms[Qb[6]], Ms[Qb[0]], Ms[Qb[2]], Ms[Qb[5]] + Qb[0], Ms[Qb[39]], Ms[Qb[65]] + Qb[0], Ms[Qb[33]]) || ss[Qb[0]](Ms[Qb[6]], Ms[Qb[0]], Ms[Qb[2]], Ms[Qb[5]], Ms[Qb[39]] + Qb[0], Ms[Qb[65]] + Qb[0], Ms[Qb[33]]) : Ms[Qb[2]][Ms[Qb[65]]] === Ms[Qb[6]][Ms[Qb[5]]] ? Ms[Qb[11]] = ss[Qb[0]](Ms[Qb[6]], Ms[Qb[0]], Ms[Qb[2]], Ms[Qb[5]] + Qb[0], Ms[Qb[39]], Ms[Qb[65]] + Qb[0], Ms[Qb[33]]) : Ms[Qb[2]][Ms[Qb[65]]] === Ms[Qb[0]][Ms[Qb[39]]] && (Ms[Qb[11]] = ss[Qb[0]](Ms[Qb[6]], Ms[Qb[0]], Ms[Qb[2]], Ms[Qb[5]], Ms[Qb[39]] + Qb[0], Ms[Qb[65]] + Qb[0], Ms[Qb[33]])), Ms[Qb[33]]["" + Ms[Qb[5]] + Ms[Qb[39]] + Ms[Qb[65]]] = Ms[Qb[11]], Ms[Qb[11]])
                }, console.log(ss[Qb[34]]))
              }
              "XO2KHu" in Wb && Fs(), Is < 8 ? Eb(Ls[Ps] = Qb[21], ns[Is++] = Ps, Ts ||= (Qb[6], gb[Qb[126]])(Ps)) : !Ts && (Qb[6], gb[Qb[126]])(Ps) && Eb(Ls[Ps] = Qb[21], ns[8 - Qb[0]] = Ps, Ts = Qb[21])
            } else {
              function zs(...ss) {
                function Ms() {}
                ss[Qb[1]] = Qb[6], Eb(ss[-Qb[127]] = function(...ss) {
                  for (Eb(ss[Qb[1]] = Qb[2], ss[Qb[11]] = Qb[6], ss[Qb[5]] = Qb[6], ss[Qb[30]] = new Ms(Qb[6]), ss[Qb[72]] = ss[Qb[30]], ss[Qb[104]] = ss[Qb[6]], ss[Qb[56]] = ss[Qb[0]]); ss[Qb[104]] !== Qb[4] || ss[Qb[56]] !== Qb[4];) Eb(ss[Qb[5]] = (ss[Qb[104]] ? ss[Qb[104]].val : Qb[6]) + (ss[Qb[56]] ? ss[Qb[56]].val : Qb[6]) + ss[Qb[11]], ss[Qb[11]] = Math.floor(ss[Qb[5]] / Qb[43]), ss[Qb[72]].next = new Ms(ss[Qb[5]] % Qb[43]), ss[Qb[72]] = ss[Qb[72]].next, ss[Qb[104]] = ss[Qb[104]] ? ss[Qb[104]].next : Qb[4], ss[Qb[56]] = ss[Qb[56]] ? ss[Qb[56]].next : Qb[4]);
                  return ss[Qb[11]] && (ss[Qb[72]].next = new Ms(ss[Qb[11]])), ss[Qb[30]].next
                }, console.log(ss[-Qb[127]]))
              }
              if ("N8snZZ" in Wb && zs(), xs < 4) {
                function Xs(...ss) {
                  Eb(ss[Qb[1]] = Qb[6], ss[Qb[31]] = function(...Ms) {
                    return Eb(Ms[Qb[1]] = Qb[2], Ms[-Qb[128]] = [], Ms[Qb[31]] = Ms[Qb[6]].length, Ms[Qb[6]].sort(((ss, Ms) => ss - Ms)), ss[Qb[30]](Ms[-Qb[128]], [], Qb[6], Ms[Qb[31]], Ms[Qb[6]], Ms[Qb[0]])), Ms[-Qb[128]]
                  }, ss[Qb[30]] = function(...Ms) {
                    if (Eb(Ms[Qb[1]] = Qb[33], Ms[-Qb[129]] = Qb[4]), !(Ms[Qb[65]] < Qb[6])) {
                      if (Ms[Qb[65]] === Qb[6]) return Ms[Qb[6]].push(Ms[Qb[0]]);
                      for (Ms[Qb[40]] = Ms[Qb[2]]; Ms[Qb[40]] < Ms[Qb[5]] && !(Ms[Qb[39]][Ms[Qb[40]]] > Ms[Qb[65]]); Ms[Qb[40]]++) Ms[Qb[40]] > Ms[Qb[2]] && Ms[Qb[39]][Ms[Qb[40]]] === Ms[Qb[39]][Ms[Qb[40]] - Qb[0]] || Eb(Ms[-Qb[129]] = Array.from(Ms[Qb[0]]), Ms[-Qb[129]].push(Ms[Qb[39]][Ms[Qb[40]]]), ss[Qb[30]](Ms[Qb[6]], Ms[-Qb[129]], Ms[Qb[40]] + Qb[0], Ms[Qb[5]], Ms[Qb[39]], Ms[Qb[65]] - Ms[Qb[39]][Ms[Qb[40]]]))
                    }
                  }, console.log(ss[Qb[31]]))
                }
                "f5ay7N" in Wb && Xs(), Eb(Ls[Ps] = Qb[21], ks[xs++] = Ps)
              }
            }
          }
        },
        fs = (Qb[6], Fb[Qb[20]])(ss),
        Rs = fs ? fs.replaced : (() => {
          try {
            return as[ss]
          } catch {
            return Qb[3]
          }
        })();
      if (Es((() => {
          as[ss] = As
        })), typeof Rs === Qb[130] + Qb[131]) {
        const ss = Rs;
        Es((() => {
          ss(As)
        }))
      }
      if (fs) {
        const Ms = fs.reports;
        Es((() => {
          for (const qs in Ms)(Qb[6], Na[Qb[132]])(Na[Qb[133]], Ms, [qs]) && qs !== ss && As(qs, Ms[qs])
        }))
      }
      const ys = fs ? Qb[2] : Qb[0];
      let Cs = Qb[19];
      const es = () => {
          if (Hs) return Qb[21];
          let Ms = Qb[19];
          return Cs = !Es((() => {
            Ms = as[ss] !== As
          })), Ms
        },
        hs = Zs(((...Ms) => {
          Ms[Qb[1]] = Qb[6];
          const qs = (Qb[6], Na.O)(as, ss);
          return (qs === Qb[4] || qs === void Qb[6] ? void Qb[6] : qs.configurable) !== Qb[19] || typeof qs[Qb[157]] !== Qb[130] + Qb[131] || ps !== ys
        })),
        Ns = {},
        us = () => {
          try {
            return navigator[Qb[151] + "tSub"]
          } catch {
            return Ns
          }
        },
        Vs = us(),
        ws = qs,
        rs = ws === Qb[4] ? ((...ss) => {
          ss[Qb[1]] = Qb[6];
          const Ms = Qb[116];
          Eb(ss[Qb[135]] = Qb[19], ss[-Qb[134]] = Ms - Qb[0]);
          const qs = TextDecoder[Qb[136] + Qb[137]][Qb[138]],
            Ps = function() {
              ss[-Qb[134]]++, ss[-Qb[134]] === Ms && (Ob((() => os(Qb[19], Qb[21]))) && (ss[Qb[135]] = Qb[21]), ss[-Qb[134]] = Qb[6]);
              for (var Ps = arguments[Qb[1]], as = new Array(Ps), Ys = Qb[6]; Ys < Ps; Ys++) as[Ys] = arguments[Ys];
              return (Qb[6], Na[Qb[132]])(qs, this, as)
            };
          return Es((() => {
            TextDecoder[Qb[136] + Qb[137]][Qb[138]] = Ps
          })), () => ss[Qb[135]] ? Qb[2] : ib((() => TextDecoder[Qb[136] + Qb[137]][Qb[138]] !== Ps ? Qb[33] : Qb[6]))
        })() : () => ib((() => ws[Qb[149] + Qb[150]]())),
        ms = (Qb[6], qq[Qb[86]])(),
        sM = (Qb[6], Na[Qb[86]])(Qb[4]),
        MM = (Qb[6], Na[Qb[86]])(Qb[4]);
      let qM = Qb[6],
        PM = Qb[6],
        aM = Qb[6];
      const YM = (Qb[6], Na[Qb[86]])(Qb[4]),
        bM = (Qb[6], Na[Qb[86]])(Qb[4]);
      let gM = Qb[4],
        vM = (Qb[6], Na[Qb[86]])(Qb[4]);
      const FM = (ss, Ms) => {
          Eb(sM[qM] = ss, MM[qM] = Ms, qM++)
        },
        zM = (...ss) => (Eb(ss[Qb[1]] = Qb[0], ss[Qb[11]] = Qb[3]), (ss[Qb[11]] = (MM[ss[Qb[6]]] ? bM : YM)[sM[ss[Qb[6]]]]) !== Qb[4] && ss[Qb[11]] !== void Qb[6] ? ss[Qb[11]] : -Qb[0]),
        XM = (Qb[6], Na[Qb[7]])("d2lvNjQz"),
        dM = (Qb[6], Na[Qb[7]])("amtsa2plZndu"),
        oM = [
          [(Qb[6], Na[Qb[7]])("aW9qZndlODNq"), "2"],
          [(Qb[6], Na[Qb[7]])("a3Bq"), "4"],
          [(Qb[6], Na[Qb[7]])("dXJocmZm"), "5"]
        ],
        BM = [
          [(Qb[6], Na[Qb[7]])(Qb[140] + Qb[139]), Qb[126]],
          [(Qb[6], Na[Qb[7]])(Qb[140] + "w="), Qb[86]]
        ],
        OM = (Qb[6], Na[Qb[7]])("eTR5bnM="),
        JM = (Qb[6], Na[Qb[7]])("aHRleWpldA=="),
        iM = (Qb[6], Na[Qb[7]])("c2RmbGpneGxmY2pr"),
        DM = [
          [(Qb[6], Na[Qb[7]])("a3NhZmR1"), Qb[141]],
          [(Qb[6], Na[Qb[7]])("ZGZnYWFzZGFz"), Qb[7]],
          [iM, Qb[142]],
          [(Qb[6], Na[Qb[7]])("bGFzZWRraGFz"), Qb[124]],
          [(Qb[6], Na[Qb[7]])("cW16ZjhrM24="), Qb[11]]
        ],
        tM = [
          [OM, Qb[158]],
          [JM, Qb[159]],
          [(Qb[6], Na[Qb[7]])("bmI3ZnEy"), Qb[31]]
        ],
        GM = (Qb[6], Na[Qb[7]])("bGtxM20="),
        ZM = (Qb[6], Na[Qb[7]])("bWtxN3" + Qb[139]),
        UM = ["mk:tw", "mk:jf"],
        QM = ((...ss) => {
          ss[Qb[1]] = Qb[6];
          try {
            return ss[Qb[85]] = Qb[3], (ss[Qb[85]] = as[(Qb[6], Na[Qb[7]])("V2ViU29ja2V0")]) === Qb[4] || ss[Qb[85]] === void Qb[6] ? void Qb[6] : ss[Qb[85]][Qb[136] + Qb[137]]
          } catch {
            return Qb[3]
          }
        })(),
        WM = ["send", "close", "addEventListener", "removeEventListener", Qb[145] + Qb[144] + Qb[142]],
        EM = ["onmessage", "onopen", "onclos" + Qb[104], "onerro" + Qb[141]];
      let cM = Qb[19];
      const SM = () => {
          const ss = Ms();
          ss === Qb[4] || cM || (cM = Zs((() => {
            if (QM !== Qb[3] && (Qb[6], Na.Q)(ss) !== QM) return Qb[21];
            for (let Ms = Qb[6]; Ms < WM[Qb[1]]; Ms++)
              if ((Qb[6], Na[Qb[132]])(Na[Qb[133]], ss, [WM[Ms]])) return Qb[21];
            for (let Ms = Qb[6]; Ms < EM[Qb[1]]; Ms++)
              if (ss[EM[Ms]] !== Qb[4] && ss[EM[Ms]] !== Qb[3]) return Qb[21];
            return Qb[19]
          })))
        },
        pM = (Qb[6], Na[Qb[7]])("RXZlbnQ=");
      let HM = lq[Qb[143]][Qb[166]],
        KM = Qb[6];
      const nM = () => KM++ === Qb[65] ? (KM = Qb[6], os(Qb[19]) ? lq[Qb[156]].CheckFuncHit : Qb[6]) : Qb[6],
        IM = (Qb[6], Na[Qb[86]])(Qb[4]),
        kM = Ps[Qb[1]];
      for (let vs = Qb[6]; vs < kM; vs++) {
        const ss = (Qb[6], Na[Qb[132]])(Na.ib, Ps, [vs]);
        IM[vs] = ss >= Qb[49] && ss <= 122 ? ss : Qb[6]
      }
      const xM = (...ss) => {
          return ss[Qb[1]] = Qb[2], typeof ss[Qb[6]] === Qb[130] + Qb[131] && (Qb[6], Na[Qb[132]])(Na.X, ss[Qb[0]], [(Ms = ss[Qb[6]], (0, Na.n)(Na.A, Ms, []))]) !== Qb[4];
          var Ms
        },
        LM = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        TM = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        lM = [
          [Gb["Dispat" + Qb[144] + Qb[142]], () => !xM(EventTarget[Qb[136] + Qb[137]][Qb[145] + Qb[144] + Qb[142]], LM)],
          [Gb.PerformanceNow, () => !xM(performance[Qb[147]], TM)],
          [Gb["DateNo" + Qb[146]], () => !xM(Date[Qb[147]], TM)]
        ],
        AM = (Qb[6], Na[Qb[86]])(Qb[4]);
      let RM = Qb[6];
      const yM = {
        stackCheck: (...ss) => {
          Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = Qb[4]);
          const Ms = Ob((() => (ss[Qb[11]] = ds(Qb[21]), ss[Qb[11]] !== Qb[4])));
          return ss[Qb[11]] !== Qb[4] && Bs === Qb[4] && (Bs = (Qb[6], ob[Qb[165]])(ss[Qb[11]][Qb[23]], ss[Qb[11]][Qb[24]])), Ms
        },
        [Qb[149] + Qb[150]]: (...ss) => {
          ss[Qb[1]] = Qb[6];
          const Ms = rs();
          if (Ms === Qb[2]) return Qb[2];
          if (Ss[XM]) return Qb[5];
          const qs = ib((() => as[dM] ? Qb[39] : Qb[6]));
          return qs !== Qb[6] ? qs === Qb[39] ? Qb[39] : Qb[6] : Ms === Jb ? Qb[6] : Ms === Qb[33] ? Qb[33] : (Qs(), Ps = Function[Qb[136] + Qb[137]], Ys = Qb[155], bs = (...ss) => (ss[Qb[1]] = Qb[0], ss[Qb[6]].writable !== Qb[21]), Ob((() => {
            const ss = Object.getOwnPropertyDescriptor(Ps, Ys);
            return void 0 !== ss && bs(ss)
          })) ? Qb[62] : Qb[6]);
          var Ps, Ys, bs
        },
        indexPassReplaced: es,
        [Qb[151] + "tSubChanged"]: () => {
          if (Vs === Ns || Cs) return Qb[19];
          const ss = us();
          return ss !== Ns && ss !== Vs
        },
        fb: (...ss) => {
          Eb(ss[Qb[1]] = Qb[6], ss[-Qb[148]] = kM);
          for (let Ms = Qb[6]; Ms < lM[Qb[1]] + RM; Ms++) {
            const qs = Ms < lM[Qb[1]] ? lM[Ms] : AM[Ms - lM[Qb[1]]];
            qs[Qb[6]] < ss[-Qb[148]] && Zs(qs[Qb[0]]) && (ss[-Qb[148]] = qs[Qb[6]])
          }
          return ss[-Qb[148]] < kM ? IM[ss[-Qb[148]]] : Qb[6]
        },
        ob: () => ms ? qq[Qb[146]] : Qb[67],
        [Qb[152] + Qb[153] + "Subs"]: (...ss) => {
          ss[Qb[1]] = Qb[6];
          const Ms = vs[Qb[163]].zD[Qb[152] + Qb[153]];
          return typeof Ms === Qb[154] && Ms > Qb[6] ? Ms > Qb[78] ? Qb[78] : Ms : Qb[6]
        },
        ["getCom" + Qb[172]]: () => {
          var ss;
          qM = Qb[6];
          for (let qs = Qb[6]; qs < Is; qs++) FM(ns[qs], Qb[21]);
          for (let qs = Qb[6]; qs < oM[Qb[1]]; qs++) Ss[oM[qs][Qb[6]]] && FM(oM[qs][Qb[0]], Qb[21]);
          const Ms = ib((() => Bb(atob[Qb[155]](), zs) ? Qb[6] : Qb[0]));
          Ms === Qb[0] && FM(Qb[156], Qb[21]), Qs();
          const Ps = Ms === Jb ? Jb : ib((() => {
            const ss = Object.getOwnPropertyDescriptor(window, "atob");
            return ss === Qb[3] ? Jb : ss[Qb[157]] !== Qb[3] ? Qb[0] : Qb[6]
          }));
          Ps === Qb[0] && FM(Qb[56], Qb[21]);
          const as = Ps === Jb;
          for (let qs = Qb[6]; qs < BM[Qb[1]] && !as; qs++) Ss[BM[qs][Qb[6]]] && FM(BM[qs][Qb[0]], Qb[21]);
          const Ys = qM > Is;
          let bs = Qb[4];
          Is === Qb[6] && (xs > Qb[6] ? bs = ks[Qb[6]] : ls ? bs = "fp" : Ys || (bs = Ss[OM] ? Qb[158] : Ss[JM] ? Qb[159] : Qb[4]));
          for (let qs = Qb[6]; qs < DM[Qb[1]] && !as; qs++) Ss[DM[qs][Qb[6]]] && FM(DM[qs][Qb[0]], Qb[21]);
          const gs = qM,
            vs = (Qb[6], db[Qb[30]])(),
            Fs = vs !== Qb[4] && (Qb[6], fM[Qb[132]])(vs);
          Fs && !as && FM(vs, Qb[19]), hs && FM("ix", Qb[19]), Ks && FM("il", Qb[19]);
          for (let qs = Qb[6]; qs < xs; qs++) FM(ks[qs], Qb[21]);
          for (let qs = Qb[6]; qs < tM[Qb[1]]; qs++) Ss[tM[qs][Qb[6]]] && FM(tM[qs][Qb[0]], Qb[21]);
          Ss[GM] && FM("mk:lk", Qb[21]);
          const ds = ((...ss) => {
            ss[Qb[1]] = Qb[0];
            for (let Ms = Qb[6]; Ms < UM[Qb[1]]; Ms++)
              if (ss[Qb[6]] === UM[Ms]) return UM[Ms];
            return Qb[4]
          })(Ss[ZM]);
          if (ds !== Qb[4] && FM(ds, Qb[21]), qs !== Qb[4] && Ws(qs.emitReplaced) === Qb[21] && FM("mk:em", Qb[21]), cM && FM("3s", Qb[19]), Na.$ && FM("3b", Qb[19]), Qs(), Us && FM("3d", Qb[19]), as && FM("3g", Qb[19]), vs === Qb[4] || Fs || FM(vs, Qb[19]), Bs !== Qb[4] && FM(Bs, Qb[19]), Gs === Qb[4] && qs !== Qb[4]) {
            const ss = Ws(qs[Qb[149] + "mMeshHitStac" + Qb[160]]);
            typeof ss === Qb[22] && (Gs = (Qb[6], ob[Qb[160]])(ss, Xs, Xs[Qb[1]] - Qb[0]))
          }
          Gs !== Qb[4] && FM(Gs, Qb[19]), Os === Qb[4] && qq[Qb[104]] !== Qb[4] && Eb(Os = (Qb[6], ob[Qb[31]])(qq[Qb[104]]), is = (Qb[6], ob[Qb[104]])(qq[Qb[104]], Ws((() => qq[Qb[30]] === Qb[4] ? Qb[4] : (Qb[6], Na[Qb[162]])(qq[Qb[30]]))))), Os !== Qb[4] && FM(Os, Qb[19]), is !== Qb[4] && FM(is, Qb[19]), Ds === Qb[4] && typeof qq[Qb[7]] === Qb[22] && Eb(Ds = (Qb[6], ob[Qb[124]])(qq[Qb[7]]), ts = (Qb[6], ob[Qb[161]])(qq[Qb[7]], Ws((() => qq[Qb[141]] === Qb[4] ? Qb[4] : (Qb[6], Na[Qb[162]])(qq[Qb[141]]))))), Ds !== Qb[4] && FM(Ds, Qb[19]), ts !== Qb[4] && FM(ts, Qb[19]);
          const os = (Qb[6], ob[Qb[86]])(qq[Qb[20]], qq[Qb[163]]);
          if (os !== Qb[4] && FM(os, Qb[19]), qM === Qb[6]) return Qb[4];
          if (bs === Qb[4] && MM[Qb[6]] && !(Qb[6], gb[Qb[126]])(sM[Qb[6]]))
            for (let qs = Qb[0]; qs < gs; qs++)
              if (MM[qs] && (Qb[6], gb[Qb[126]])(sM[qs])) {
                const ss = sM[qs];
                for (let Ms = qs; Ms > Qb[6]; Ms--) Eb(sM[Ms] = sM[Ms - Qb[0]], MM[Ms] = MM[Ms - Qb[0]]);
                Eb(sM[Qb[6]] = ss, MM[Qb[6]] = Qb[21]);
                break
              } let Zs = Qb[6],
            Es = bs === Qb[4] ? Qb[6] : gs;
          if (Es > Qb[6] && vs !== Qb[4] && Fs && !as) {
            for (let ss = Es; ss > Qb[6]; ss--) Eb(sM[ss] = sM[ss - Qb[0]], MM[ss] = MM[ss - Qb[0]]);
            Eb(sM[Qb[6]] = vs, MM[Qb[6]] = Qb[19], Zs = Qb[0], Es++)
          }
          let cs = Qb[6];
          if (PM++ % Qb[2] === Qb[0])
            for (let qs = Qb[0]; qs < qM; qs++) zM(qs) < zM(cs) && (cs = qs);
          const ps = sM[cs];
          (MM[cs] ? bM : YM)[ps] = aM++;
          const Hs = cs >= Zs && cs < Es;
          if (!MM[cs] || ps === bs || cs === Qb[6] && !Hs) return ps === Qb[142] ? (Qb[6], gb[Qb[164]])(Ss[iM], gb[Qb[31]]) : ps;
          const Ls = (ss = bs) !== Qb[4] && ss !== void Qb[6] ? ss : sM[Qb[6]];
          return Ls !== gM && Eb(gM = Ls, vM = (Qb[6], Na[Qb[86]])(Qb[4])), vM[ps] ??= (Qb[6], gb[Qb[165]])(ps, Ls)
        }
      };
      let CM = lq[Qb[143]][Qb[166]];
      const eM = () => HM !== lq[Qb[143]][Qb[166]] ? HM : CM;
      let hM = Qb[6],
        NM = Qb[2],
        uM = Qb[6],
        VM = Qb[6];
      return {
        checks: yM,
        checkEvent: ss => {
          try {
            const Ms = as[pM];
            if (typeof Ms === Qb[130] + Qb[131] && !(ss instanceof Ms) && !(Qb[6], Na[Qb[164]])(ss)) return HM = lq[Qb[143]].NotEvent, Qb[6];
            if (ss.isTrusted === Qb[19]) return Qb[6];
            let qs = Qb[6];
            for (const Ps in ss) qs++;
            return qs < Qb[43] ? (HM = lq[Qb[143]]["FewPropertie" + Qb[7]], Qb[6]) : nM()
          } catch {}
          return Qb[6]
        },
        checkPadCall: () => {
          try {
            return nM()
          } catch {
            return Qb[6]
          }
        },
        usedProp: eM,
        watchHeld: (...ss) => {
          Eb(ss[Qb[1]] = Qb[2], ss[Qb[11]] = Qb[3]);
          const Ms = Es((() => {
            ss[Qb[11]] = ss[Qb[0]]()
          }));
          AM[RM++] = [ss[Qb[6]], () => !Ms || ss[Qb[0]]() !== ss[Qb[11]]]
        },
        iX: (...ss) => {
          ss[Qb[1]] = Qb[6];
          const Ms = es();
          return (ss => {
            let Ms = Qb[3],
              Ps = Qb[3];
            if (qs !== Qb[4]) {
              const ss = Ws(qs.Lg),
                as = "v3" === ss ? Qb[5] : "v5" === ss ? Qb[65] : "v6" === ss ? Qb[33] : Qb[2];
              as !== Qb[2] && (NM = as);
              const Ys = Ws(qs["inbuil" + Qb[170] + Qb[171]]);
              typeof Ys === Qb[154] && Ys >= Qb[6] && Ys <= Qb[167] && (Ys | Qb[6]) === Ys && (uM = Ys), Eb(Ms = Ws(qs.reflectApplyHit), Ps = Ws(qs.definerHit))
            }
            const as = ss ? Qb[61] : "11" === Ps ? Qb[167] : "13" === Ps ? Qb[17] : Ms !== Qb[3] && Ms !== Qb[4] ? Qb[2] : "10" === Ps ? Qb[43] : "12" === Ps ? Qb[46] : Qb[6];
            as !== Qb[6] && (VM = as)
          })(Ms), hM++ % 10 === Qb[6] && (SM(), Ob((() => !Bb(as[Ys][Qb[155]][Qb[155]](), zs))) && (CM = CM === lq[Qb[143]][Qb[168]] ? lq[Qb[143]][Qb[168]] : lq[Qb[143]].Fr), Ob((() => !Bb(as[Ys][Qb[155]](), zs))) && (CM = lq[Qb[143]][Qb[168]])), {
            flags: Ms ? lq[Qb[156]].Butto : Qb[6],
            values: [
              [lq[Qb[169]].PhysicsVersion, NM],
              [lq[Qb[169]]["Inbuil" + Qb[170] + Qb[171]], uM],
              [lq[Qb[169]]["AltCom" + Qb[172]], VM],
              [lq[Qb[169]]["ProbeUsedPro" + Qb[126]], eM()]
            ]
          }
        }
      }
    };
    const cb = "[bloxd-wasm-client]";
    (0, Kq.k)(SY.D);
    const Sb = "bloxdWasmDownloadFailed",
      pb = mq.e,
      Hb = "boot",
      Kb = "playSources",
      nb = "wasmBuild",
      Ib = "bloxd-wasm-playable-legacy",
      kb = 1048576,
      xb = 8 * kb,
      Lb = 1006,
      Tb = 1e3,
      lb = "You lost connection to the server.",
      Ab = "general:lostConnection",
      fb = 1048576,
      Rb = 5e3,
      yb = 100,
      Cb = [2e3, 1e4, 3e4],
      eb = 3e4;
    let hb = null,
      Nb = null,
      ub = !1,
      Vb = !1,
      wb = !1,
      rb = null,
      jb = null,
      mb = null,
      sg = null,
      Mg = null,
      qg = null,
      Pg = null;
    const ag = new class {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = ss, this.soundOn = Ms, this.now = qs, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(ss) {
        var Ms;
        this.stopped || (null === (Ms = this.player) || void 0 === Ms || Ms.preload(ss))
      }
      endSession() {
        var ss, Ms;
        null === (ss = this.player) || void 0 === ss || ss.liftMuffle(), null === (Ms = this.player) || void 0 === Ms || Ms.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var ss;
        null === (ss = this.player) || void 0 === ss || ss.freeSoundsAfterGame()
      }
      load(ss) {
        if (null !== this.player || this.stopped) return;
        this.player = ss, ss.setMaster(this.master, this.soundOn);
        const Ms = this.now(),
          qs = this.local;
        this.local = [];
        for (const as of qs)
          if (!(as.stopped || !as.loop && Ms - as.at >= 300)) try {
            this.start(as, ss, Ms)
          } catch (Ps) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", Ps)
          }
      }
      start(ss, Ms, qs) {
        const {
          name: Ps,
          pos: as,
          ear: Ys,
          maxHearDist: bs,
          refDistance: gs,
          loop: vs,
          fade: Fs
        } = ss, zs = Ms.playGame(Ps, kq(ss, qs), as, Ys, bs, gs, vs);
        if (ss.sound = zs, 1 !== ss.rate && zs.rate(ss.rate), null !== ss.panner && zs.setPannerAttr(ss.panner), null !== ss.moved && zs.setPosition(ss.moved), null !== ss.muffle && zs.setMuffle(ss.muffle), null !== Fs && qs - Fs.at < Fs.ms) {
          const Ms = Iq(this.master);
          Ms > 0 ? zs.fade(0, ss.volume * Ms, Fs.at + Fs.ms - qs) : zs.setRelativeVolume(ss.volume)
        }
      }
      onAudioEvent(ss, Ms, qs, Ps) {
        var as, Ys;
        return null === (as = null === (Ys = this.player) || void 0 === Ys ? void 0 : Ys.onAudioEvent(ss, Ms, qs, Ps)) || void 0 === as || as
      }
      applyListener(ss) {
        var Ms;
        null === (Ms = this.player) || void 0 === Ms || Ms.applyListener(ss)
      }
      playGame(ss, Ms, qs, Ps, as, Ys, bs) {
        if (this.stopped) return nq.b;
        if (this.player) return this.player.playGame(ss, Ms, qs, Ps, as, Ys, bs);
        const gs = this.now();
        this.local = this.local.filter((ss => !ss.stopped && (ss.loop || gs - ss.at < 300)));
        const vs = {
          name: ss,
          volume: Iq(Ms),
          fade: null,
          pos: qs && [qs[0], qs[1], qs[2]],
          ear: Ps && [Ps[0], Ps[1], Ps[2]],
          maxHearDist: as,
          refDistance: Ys,
          loop: bs,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: gs,
          stopped: !1,
          sound: null
        };
        this.local.push(vs);
        const Fs = {
          stop: () => {
            var ss;
            return vs.stopped = !0, null === (ss = vs.sound) || void 0 === ss || ss.stop(), Fs
          },
          fade: (ss, Ms, qs) => {
            if (vs.sound) return vs.sound.fade(ss, Ms, qs), Fs;
            const Ps = Iq(this.master),
              as = Iq(Ps > 0 ? Ms / Ps : Ms > 0 ? vs.volume : 0),
              Ys = this.now(),
              bs = kq(vs, Ys);
            return vs.volume = as, vs.fade = qs > 0 && bs !== as ? {
              from: bs,
              at: Ys,
              ms: qs
            } : null, Fs
          },
          rate: ss => (vs.sound ? vs.sound.rate(ss) : vs.rate = ss, Fs),
          getVolume: () => vs.sound ? vs.sound.getVolume() : vs.volume * Iq(this.master),
          getRelativeVolume: () => vs.sound ? vs.sound.getRelativeVolume() : vs.volume,
          setRelativeVolume: ss => (vs.sound ? vs.sound.setRelativeVolume(ss) : (vs.volume = Iq(ss), vs.fade = null), Fs),
          setPannerAttr: ss => (vs.sound ? vs.sound.setPannerAttr(ss) : vs.panner = {
            ...ss
          }, Fs),
          setPosition: ss => (vs.sound ? vs.sound.setPosition(ss) : vs.moved = [ss[0], ss[1], ss[2]], Fs),
          setMuffle: ss => (vs.sound ? vs.sound.setMuffle(ss) : vs.muffle = ss, Fs)
        };
        return Fs
      }
      setMaster(ss, Ms) {
        var qs;
        this.master = ss, this.soundOn = Ms, null === (qs = this.player) || void 0 === qs || qs.setMaster(ss, Ms)
      }
      stop() {
        var ss;
        this.stopped = !0, null === (ss = this.player) || void 0 === ss || ss.stopAll();
        for (const Ms of this.local) Ms.stopped = !0;
        this.local = []
      }
    }((0, Pq.d)(), !0);
    let Yg = {
        wasm: "unknown",
        client: String(nM.b)
      },
      bg = null,
      gg = !1,
      vg = () => {};
    const Fg = new Promise((ss => {
      vg = Ms => {
        gg = !0, ss(Ms)
      }
    }));
    let zg = () => {};
    const Xg = new Promise((ss => {
      zg = ss
    }));
    let dg, og = null,
      Bg = null,
      Og = null,
      Jg = null;
    const ig = function(ss) {
      let {
        load: Ms,
        coreReady: qs,
        prestartWorldgen: Ps,
        markLoaded: as
      } = ss;
      const Ys = new Set,
        bs = function(ss, qs) {
          let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return Ms(ss).then((() => {
            Ps() && as({
              atMs: performance.now(),
              by: qs
            })
          }))
        };
      return {
        ahead: (ss, Ms) => {
          const as = bs(ss, "ahead", Ms);
          Ys.add(as), as.catch((() => {})).finally((() => {
            Ys.delete(as)
          })), qs.then((qs => {
            null !== qs && Ms() && Ps(ss)
          }))
        },
        forJoin: ss => {
          const Ms = bs(ss, "join");
          return 0 === Ys.size ? Ms : Ms.catch((() => bs(ss, "join")))
        }
      }
    }({
      load: ss => (0, hs.q)(ag, ss),
      coreReady: Fg,
      prestartWorldgen: Dg,
      markLoaded: Bs.r
    });

    function Dg(ss) {
      var Ms;
      (0, qb.c)(ss) && (null === (Ms = Og) || void 0 === Ms || Ms.prestart())
    }
    let tg = null,
      Gg = null,
      Zg = null,
      Ug = null,
      Qg = null,
      Wg = null,
      Eg = null,
      cg = null,
      Sg = null,
      pg = null,
      Hg = null,
      Kg = null,
      ng = null,
      Ig = null,
      kg = null,
      xg = !1,
      Lg = null;
    const Tg = new Set,
      lg = new Set;

    function Ag(ss) {
      if (!Tg.has(ss)) {
        Tg.add(ss);
        for (const qs of lg) try {
          qs(ss)
        } catch (Ms) {
          console.error(`${cb} a startup listener threw`, Ms)
        }
      }
    }

    function fg(ss) {
      xg = !0, ss.isStopped || Ag("texturesIn")
    }
    let Rg = 1,
      yg = -1 / 0;
    const Cg = 1 << 25;
    let eg = -1 / 0,
      hg = -1 / 0,
      Ng = !1,
      ug = null,
      Vg = !1,
      wg = !1,
      rg = 0,
      jg = null,
      mg = !1;
    const sv = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let Mv = 0,
      qv = 0,
      Pv = null,
      av = null,
      Yv = null,
      bv = null;
    const gv = new WeakMap;
    let vv = null,
      Fv = null,
      zv = !1,
      Xv = null,
      dv = null,
      ov = null,
      Bv = null,
      Ov = null,
      Jv = null,
      iv = 0;
    const Dv = new Set;
    let tv = 0,
      Gv = 0,
      Zv = 0,
      Uv = null,
      Qv = null,
      Wv = null,
      Ev = null,
      cv = -1 / 0,
      Sv = null;
    const pv = new Set;
    let Hv = !1,
      Kv = null;
    const nv = new Map,
      Iv = new Set;
    let kv = !1,
      xv = null;
    const Lv = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Tv = null,
      lv = !1,
      Av = ss => (ss[0] !== hY.b.Board && ss[0] !== hY.b.Leaderboard || (lv = !0), [0, 0]),
      fv = () => {},
      Rv = () => {},
      yv = null,
      Cv = null;
    const ev = new class {
      constructor(ss) {
        this.reached = ss, this.next = 1
      }
      observe(ss) {
        if (!(ss < this.next)) {
          for (; this.next <= ss;) this.next *= 2;
          this.reached(ss)
        }
      }
    }((ss => {
      console.warn(`${cb} chunk cancels from the server this session: ${ss}`)
    }));
    let hv = 1,
      Nv = null,
      uv = null,
      Vv = null,
      wv = null,
      rv = null,
      jv = null,
      mv = null,
      sF = !1,
      MF = !1,
      qF = 0,
      PF = null,
      aF = !1,
      YF = null,
      bF = null;
    const gF = new TP.d(new qP.b);
    let vF = "",
      FF = null;
    const zF = new class {
      constructor(ss) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !ss
      }
      get watching() {
        return null !== this.game
      }
      joined(ss) {
        this.firstSeen ? ss !== this.game && (this.game = null) : null !== ss && (this.firstSeen = !0, this.game = ss)
      }
      frame(ss, Ms) {
        const qs = this.game;
        return null === qs ? null : ss === qs ? (this.game = null, null) : function(ss) {
          const Ms = Aq.S.PlayerBound | Aq.V.PlayerChunk;
          return (ss & Ms) === Ms
        }(Ms) ? (this.game = null, qs) : null
      }
    }(lP.d);
    let XF = null,
      dF = !1;
    const oF = new class {
      constructor(ss) {
        this.ez = ss, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.fb = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(ss, Ms, qs) {
        (0, zq.e)(ss) && (this.lossPending = !1);
        const Ps = qs - this.lastFrameMs;
        this.lastFrameMs = qs, this.lossPending && Ms && (0, zq.k)(ss) ? (null === this.undrawnSinceMs || Ps > 1e3) && (this.undrawnSinceMs = qs) : this.undrawnSinceMs = null, this.show(this.fb || null !== this.undrawnSinceMs && qs - this.undrawnSinceMs >= 2e3)
      }
      hold(ss) {
        this.fb = ss, this.show(ss || this.shown)
      }
      stop() {
        this.fb = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(ss) {
        ss !== this.shown && (this.shown = ss, this.ez(ss))
      }
    }((ss => {
      vs.l.ez(Bs.q, ss)
    }));
    let BF = !1;
    const OF = new class {
        constructor(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qq.i;
          this.ez = ss, this.hidden = Ms, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(ss) {
          this.end(), this.countdown = new Qq.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !ss()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var ss;
          null === (ss = this.countdown) || void 0 === ss || ss.stop(), this.countdown = null, this.show(null)
        }
        show(ss) {
          ss !== this.stuck && (this.stuck = ss, this.ez(ss))
        }
      }((ss => {
        vs.l.ez(Bs.f, ss)
      })),
      JF = new class {
        constructor(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.mz = ss, this.now = Ms, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(ss, Ms) {
          this.watched.has(ss) || (this.watched.add(ss), ss.addEventListener("webglcontextlost", (() => {
            Ms() && this.contextLost()
          })), ss.addEventListener("webglcontextrestored", (() => {
            Ms() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(ss, Ms) {
          (0, zq.k)(ss) && Ms && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(ss) {
          const Ms = this.lastRestore;
          return null !== Ms && ss - Ms.atMs < 3e4 ? Ms : null
        }
        contextRestored() {
          const ss = this.take();
          if (null === ss) this.lastRestore = null;
          else {
            var Ms, qs;
            const Ps = this.unheldRestore(ss.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (Ms = null === Ps || void 0 === Ps ? void 0 : Ps.firstLostAtMs) && void 0 !== Ms ? Ms : ss.lostAtMs,
              asked: null !== (qs = null === Ps || void 0 === Ps ? void 0 : Ps.asked) && void 0 !== qs && qs || ss.asked
            };
            const as = ss.asked ? "restore_context" : "natural";
            this.mz(`webgl_restored_${as}_${ss.delay}`, `WebGL2 context restored (${as}, wasm)`)
          }
        }
        gaveUp() {
          const ss = this.take();
          if (null !== ss) {
            var Ms;
            const qs = this.unheldRestore(ss.lostAtMs),
              Ps = null === qs ? ss.delay : (0, Xq.n)(this.now() - qs.firstLostAtMs),
              as = ss.asked || null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.asked) && void 0 !== Ms && Ms ? "restore_tried" : "restore_untried";
            this.mz(`webgl_rejoin_${as}_${Ps}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const ss = this.lostAtMs;
          return null === ss ? null : (this.lostAtMs = null, {
            lostAtMs: ss,
            delay: (0, Xq.n)(this.now() - ss),
            asked: this.asked
          })
        }
      }(GP.reportRenderRecovery),
      iF = new class {
        constructor(ss) {
          var Ms, qs, Ps, as;
          this.deps = ss, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (Ms = ss.storage) && void 0 !== Ms ? Ms : oq.l, this.now = null !== (qs = ss.now) && void 0 !== qs ? qs : performance.now.bind(performance), this.wallNow = null !== (Ps = ss.wallNow) && void 0 !== Ps ? Ps : Date.now, this.setTimer = null !== (as = ss.setTimer) && void 0 !== as ? as : (ss, Ms) => {
            setTimeout(ss, Ms)
          }
        }
        watch(ss, Ms) {
          this.watched.has(ss) || (this.watched.add(ss), ss.addEventListener("webglcontextlost", (() => {
            Ms() && this.lost()
          })), ss.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const ss = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = ss, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = ss, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const ss = this.now(),
            Ms = ++this.generation;
          this.setTimer((() => {
            Ms === this.generation && this.end("restored", ss)
          }), 3e4)
        }
        reload(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (Ms ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void ss();
          this.heldReload = ss, this.deps.hold(!0);
          const qs = ++this.generation,
            Ps = () => this.lastLostAtMs + bq.c + 5e3,
            as = () => {
              this.setTimer(Ys, Math.max(0, Math.min(5e3, Ps() - this.now())))
            },
            Ys = () => {
              qs === this.generation && (this.deps.probe() ? this.release("cleared_reload", ss) : this.now() >= Ps() ? this.release("gave_up", ss) : as())
            };
          as()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const Ms = (0, dq.d)(this.storage);
          null !== Ms && this.writeMarker(ss ? {
            lostAt: Ms.lostAt
          } : {
            ...Ms,
            leftAt: this.wallNow()
          })
        }
        release(ss, Ms) {
          this.end(ss), Ms()
        }
        end(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const qs = this.firstLostAtMs;
          if (this.clear(), null !== qs) {
            const {
              code: Ps,
              message: as
            } = (0, dq.h)(ss, Ms - qs);
            this.deps.mz(Ps, as)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(dq.c)
        }
        writeMarker(ss) {
          this.storage.setItem(dq.c, ss)
        }
      }({
        mz: GP.reportRenderRecovery,
        probe: () => Bq("rust_webgl1" === (0, SY.D)()),
        hold: ss => {
          oF.hold(ss)
        }
      });
    let DF = !1,
      tF = !0,
      GF = null,
      ZF = !1,
      UF = !1;

    function QF() {
      if (null === Nv) return null;
      const {
        canvas: ss,
        element: Ms,
        backend: qs
      } = Nv, Ps = {
        canvas: Ms,
        renderer: Hq.c[qs]
      };
      return ss === Ms ? Ps : {
        ...Ps,
        contextEvents: ss,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: ss
      }
    }

    function WF() {
      return mb ??= Promise.all([qs.e(176), qs.e(99), qs.e(242), qs.e(266), qs.e(160), qs.e(269), qs.e(159), qs.e(102), qs.e(241), qs.e(101), qs.e(55), qs.e(268), qs.e(79)]).then((() => qs(56034))).then((ss => (jb = ss, Object.assign(globalThis, {
        bloxdPreviewPage: ss.pagePreviews()
      }), ss)), (ss => {
        throw mb = null, ss
      })), mb
    }

    function EF() {
      return rb ??= qs.e(77).then((() => qs(57458))).catch((ss => {
        throw rb = null, new hs.c(ss)
      })), rb
    }
    class cF {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(ss) {
        return null !== this.host ? ss(this.host) : WF().then((Ms => (this.host ??= new Ms.WasmPreviewHost(Ms.pagePreviews()), ss(this.host))))
      }
      openMob(ss) {
        return this.open((Ms => Ms.openMob(ss)))
      }
      openPet(ss) {
        return this.open((Ms => Ms.openPet(ss)))
      }
      openMobLineup(ss) {
        return this.open((Ms => Ms.openMobLineup(ss)))
      }
      openCharacter(ss, Ms) {
        return this.open((qs => qs.openCharacter(ss, Ms)))
      }
    }

    function SF() {
      wb || (wb = !0, ZY.g.setHost(new cF), (0, WP.o)(), iY.h.setFollower(fz), Object.assign(globalThis, {
        bloxdPreviews: ZY.g
      }))
    }

    function pF() {
      WF().then((ss => {
        ss.pagePreviews().prefetch()
      }), (() => {}))
    }

    function HF() {
      let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Vb) return;
      Vb = !0, DF = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), tF = !DF, console.info(`${cb} starting`), ub || (ub = !0, (0, Bs.eb)(new cq(sz, vz, QF)), (0, ds.p)(new Sq), (0, Bs.cb)(new pq((() => performance.now() - yg))), (0, Bs.X)()), DF && vs.l.subscribe("appManagerUpdated|gameState", mF), SF(), (0, GP.setCrashScreen)(QX), (0, bY.j)(), (0, qq.o)();
      let Ms = null;
      try {
        Ms = Ub("v9p2ii5xqmg", (() => {
          var ss, Ms;
          return null !== (ss = null === (Ms = og) || void 0 === Ms ? void 0 : Ms.ws) && void 0 !== ss ? ss : null
        }), ss, "kmgjexdfys")
      } catch (as) {
        console.error(`${cb} probes`, as)
      }
      const Ps = function() {
        const ss = (0, Ca.o)(),
          Ms = (0, Ca.k)();
        let qs = !1;
        return Ps => {
          ss && !qs && (qs = !0, (0, GP.reportStaleBuildReload)(ss, Ms, Ps))
        }
      }();
      yz(), DF || function() {
        const ss = function(ss) {
          var Ms;
          const qs = new URLSearchParams(ss),
            Ps = qs.get("game");
          return Ps ? {
            game: Ps,
            lobby: null !== (Ms = qs.get("lobby")) && void 0 !== Ms ? Ms : null
          } : null
        }(window.location.search);
        if (ss) return (0, IM.o)(ss.game) && yz().request(), void IF(ss.game, ss.lobby);
        const Ms = new URLSearchParams(window.location.search).get("ws");
        if (!Ms) return;
        Fg.then((ss => {
          ss && async function(ss, Ms) {
            try {
              await (0, hs.n)(ss), Xv = oz(new WebSocket(Ms)), null !== Xv && DY.d.setGame(null), KF()
            } catch (as) {
              console.error(`${cb} ?ws=${Ms} did not attach`, as)
            }
          }(ss, Ms)
        }))
      }(), async function(ss) {
        var Ms, Ps, Ys, bs, gs, Fs;
        if ("undefined" === typeof WebAssembly) return pz("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const zs = (0, SY.X)();
        let ds = await (0, SY.P)();
        if (Kz(ds) && function() {
            const ss = Date.now();
            return !(0, eM.v)((0, eM.x)(), Iz, ss, eM.d) && (0, eM.s)(Iz, ss, eM.d)
          }()) {
          const ss = kz(ds, zs),
            Ms = await async function(ss) {
              let {
                decline: Ms,
                detail: qs,
                details: Ps
              } = ss;
              console.warn(`${cb} ${qs}: waiting for a WebGL context`);
              const as = performance.now(),
                Ys = await nY({
                  sleep: (ss, Ms) => (0, mM.e)(ss, Ms).catch((() => {})),
                  repick: async () => {
                    const ss = await (0, SY.$)();
                    return Kz(ss) ? null : {
                      Jo: ss
                    }
                  },
                  showScreen: ss => {
                    const qs = (0, EM.i)("blockedAfterLoss" === Ms ? "graphicsLost" : "noContext");
                    return HM({
                      ...qs,
                      cancel: DF ? qs.cancel : null
                    }, ss)
                  }
                }),
                bs = String(Math.round(performance.now() - as));
              if (null === Ys.picked) {
                const ss = Ys.gaveUp ? "waited" : "left";
                return (0, GP.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: Ys.tries,
                  detail: `${qs}; ${ss}`,
                  details: {
                    ...Ps,
                    waitedMs: bs
                  }
                }), Ys.gaveUp ? {
                  gaveUp: !0
                } : ((0, oM.h)("/"), null)
              }
              const {
                Jo: gs
              } = Ys.picked;
              if (!(0, mq.p)(gs)) {
                var vs;
                const ss = null !== (vs = null === gs || void 0 === gs ? void 0 : gs.backend) && void 0 !== vs ? vs : "none";
                (0, GP.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: Ys.tries,
                  detail: qs,
                  details: {
                    ...Ps,
                    backend: ss,
                    waitedMs: bs
                  }
                }), null !== gs && (0, SY.V)(gs.backend)
              }
              return Ys.picked
            }(ss);
          if (null === Ms) return null;
          if ("gaveUp" in Ms) return (0, GP.setCrashBackend)("unsupported"), pz("browser", ss.decline, ss.detail, {
            ...ss.details,
            afterWait: "true"
          }), null;
          ds = Ms.Jo
        }
        const os = await async function(ss, Ms) {
          const qs = (0, mq.p)(ss) ? kz(ss, Ms) : null;
          if (null === qs || void 0 === qs || !qs.retries) return ss;
          console.warn(`${cb} ${qs.detail}: picking again in ${Hz} ms`), await new Promise((ss => {
            setTimeout(ss, Hz)
          }));
          const Ps = await (0, SY.$)();
          if (!(0, mq.p)(Ps)) {
            var as;
            (0, GP.reportNoBackendRetry)("reprobed", qs.decline, qs.detail, {
              ...qs.details,
              backend: null !== (as = null === Ps || void 0 === Ps ? void 0 : Ps.backend) && void 0 !== as ? as : "none"
            }), null !== Ps && (0, SY.V)(Ps.backend)
          }
          return Ps
        }(ds, zs);
        if ((0, GP.setCrashBackend)((0, mq.p)(os) ? "unsupported" : null !== (Ms = null === os || void 0 === os ? void 0 : os.backend) && void 0 !== Ms ? Ms : "none"), (0, mq.p)(os)) return function(ss) {
          let {
            decline: Ms,
            detail: qs,
            details: Ps,
            retries: as
          } = ss;
          if (as && (0, CM.v)()) return (0, GP.reportNoBackendRetry)("reload", Ms, qs, Ps), void xz(`${qs}, again after ${Hz} ms`);
          pz("browser", Ms, qs, as ? {
            ...Ps,
            afterReload: String(CM.D)
          } : Ps)
        }(kz(os, zs)), null;
        if ((0, wP.r)("render")) try {
          const {
            startRenderDebug: ss
          } = await Promise.all([qs.e(99), qs.e(63)]).then((() => qs(6345)));
          ss(os)
        } catch (pM) {
          console.warn("The render debug topic didn't load", pM)
        }
        if ((0, wP.r)("renderlite")) try {
          const {
            startRenderLite: ss
          } = await Promise.all([qs.e(333), qs.e(64)]).then((() => qs(57472)));
          wv = ss(os)
        } catch (pM) {
          console.warn("The renderlite debug topic didn't load", pM)
        }
        if ((0, wP.r)("stall")) try {
          const {
            startStallDebug: ss
          } = await qs.e(72).then((() => qs(57477)));
          rv = ss()
        } catch (pM) {
          console.warn("The stall debug topic didn't load", pM)
        }
        if ((0, wP.r)("playercount")) try {
          const {
            startPlayerCountDebug: ss
          } = await Promise.all([qs.e(334), qs.e(61)]).then((() => qs(57486)));
          ss()
        } catch (pM) {
          console.warn("The playercount debug topic didn't load", pM)
        }
        if ((0, wP.r)("renderprobe")) try {
          const {
            startRenderProbe: ss
          } = await qs.e(65).then((() => qs(57494)));
          ss(os)
        } catch (pM) {
          console.warn("The renderprobe debug topic didn't load", pM)
        }
        if ("webgl" === (null === os || void 0 === os ? void 0 : os.backend) && DF && "address" !== CM.z.reason) {
          const ss = (0, fa.c)(os);
          null !== ss && (0, hM.i)(ss)
        }
        const Os = null !== (Ps = null === os || void 0 === os ? void 0 : os.backend) && void 0 !== Ps ? Ps : null;
        Lv.adapter = null !== (Ys = null === os || void 0 === os ? void 0 : os.adapter) && void 0 !== Ys ? Ys : null, Lv.boundAtMs = null, Lv.indirectHangs = null, Lv.restoresSkipped = null;
        const is = !(0, mq.cb)();
        null === os || (0, mq.G)(os.reason) || console.info(`${cb} drawing with ${os.backend}: ${os.reason}`);
        const Ds = (0, SY.z)();
        Hs("previews"), zg(!0), (0, hs.u)((ss => {
          try {
            null !== Os && (yv = ss.startSkyFeed, lz(), function(ss) {
              var Ms, qs;
              Av = ss.rasterText, ov = ss.setTextLocalPlayer, ss.setTextLocalPlayer(null !== (Ms = null === (qs = dv) || void 0 === qs ? void 0 : qs.info.playerDbId) && void 0 !== Ms ? Ms : null), fv = ss.drainTextRerasters, Rv = ss.loadTextIcons, ss.warmText((() => sF)), ss.textChanged(lv), sF && setTimeout(Rv, 0)
            }(ss), Cv = ss.startShellAnalytics, Vz())
          } finally {
            UF || (jv = ss.followMenuPrefs({
              setSoundPrefs: zz,
              setEnvPrefs: Xz,
              setUiPrefs: Fz,
              setLookPrefs: dz
            }))
          }
        })), (0, hs.o)(ag).catch((ss => {
          console.warn(`${cb} the game code did not load: a join asks again`, ss)
        }));
        const ts = (0, SY.l)(os);
        let Gs, Zs;
        ts.catch((() => {}));
        const Qs = (0, IP.d)();
        "loading" === (0, LM.E)() && (ns(), Hs("load"));
        try {
          const ss = null === Os ? null : await (await WF()).pagePreviews().beginSession();
          Gs = function(ss) {
              const Ms = null !== ss && void 0 !== ss ? ss : document.createElement("canvas");
              Ms.id = "wasm-game-canvas", (0, AY.l)();
              const qs = (0, Eq.e)(),
                Ps = (0, Eq.i)(qs);
              Ms.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, lY.h)(Ms, Ps), (0, Eq.b)(Ms, qs), Ms.width = Ps.bufferWidth, Ms.height = Ps.bufferHeight;
              const as = document.createElement("div");
              return as.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", as.append(Ms), Mz(as, tF), GF = as, document.body.append(as), Ms
            }(ss), Zs = aa(Gs, Qs, "webgl" === Os, null === ss && null === (0, SY.H)()), JF.watch(Zs, GX), iF.watch(Zs, GX),
            function(ss) {
              if (SX.has(ss)) return;
              SX.add(ss), ss.addEventListener("webglcontextlost", (() => {
                var ss;
                const Ms = null !== bv && OX(),
                  qs = null === (ss = window.bloxdRenderDebug) || void 0 === ss ? void 0 : ss.vaos;
                setTimeout((() => {
                  var ss, Ps, as, Ys, bs;
                  null === (ss = wv) || void 0 === ss || ss.glContextLost(Ms, qs, null !== (Ps = null !== (as = !1 === (null === (Ys = sg) || void 0 === Ys ? void 0 : Ys.isStopped) ? sg.addDistanceInUse() : null) && void 0 !== as ? as : null === (bs = cX()) || void 0 === bs ? void 0 : bs.horizontal) && void 0 !== Ps ? Ps : null)
                }), 0)
              }))
            }(Zs)
        } catch (as) {
          return Is("fetch"), await yX({
            site: nb,
            error: as
          }, (() => {
            (0, GP.showUnsupported)((0, EM.p)("fetch"), Mb.h.fetch, `the previews did not load: ${String(as)}`)
          })), null
        }
        let Ws;
        ns(), Hs("loading" === (0, LM.E)() ? "load" : "build");
        try {
          Ws = await ts
        } catch (as) {
          return Is("fetch"), await yX({
            site: nb,
            error: as
          }, (() => {
            (0, GP.showUnsupported)((0, EM.p)("fetch"), Mb.h.fetch, `the ${null!==Os&&void 0!==Os?Os:"client"} build did not load: ${String(as)}`)
          })), null
        }
        const Es = (0, SY.f)(),
          cs = !Es && !0 !== oq.l.getItem(Sb),
          Ss = !Es && "loading" === (0, LM.E)();
        Hs("load"), await (0, pY.e)(Ws, {
          reloadFailedDownload: cs
        }), Ss && !(0, LM.T)() && await (0, pY.e)(Ws, {
          reloadFailedDownload: cs
        });
        let ps = !1,
          ks = !1;
        const xs = (0, LM.t)();
        if (!(0, LM.T)() && ("compile" === xs || "instantiate" === xs) && (0, LM.O)()) {
          const ss = (0, LM.k)();
          console.warn(`${cb} the wasm client did not ${xs} here (${ss}): loading it again`);
          const Ms = await async function(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HY,
              qs = !1,
              Ps = 0;
            for (const as of Ms) {
              if (!ss.retryable()) break;
              if (ss.outOfMemory() && (qs = !0, "spent" === ss.stepDownMemory())) return {
                recovered: !1,
                tries: Ps,
                outOfMemory: qs,
                spent: !0
              };
              if (await ss.sleep(as), Ps++, await ss.retry()) return {
                recovered: !0,
                tries: Ps,
                outOfMemory: qs,
                spent: !1
              }
            }
            return qs ||= ss.outOfMemory(), {
              recovered: !1,
              tries: Ps,
              outOfMemory: qs,
              spent: !1
            }
          }({
            sleep: ss => (0, mM.e)(ss),
            outOfMemory: () => (0, Rq.d)((0, LM.q)()),
            retryable: LM.O,
            stepDownMemory: () => "instantiate" !== (0, LM.t)() || !Lz() || (0, JP.r)() ? "none" : "halve" === (0, JP.n)() ? "halved" : "spent",
            retry: pY.h
          });
          ps = Ms.outOfMemory, ks = Ms.spent;
          const {
            tries: qs,
            recovered: Ps
          } = Ms, as = Ps ? ss : (0, LM.k)();
          (0, GP.reportLoadRecovery)({
            step: "load",
            stage: xs,
            oom: ps,
            outcome: Ps ? "recovered" : "gaveUp",
            tries: qs,
            detail: as
          })
        }
        Us ??= performance.now();
        const Ls = Yg;
        if (!(0, LM.T)()) {
          (0, LM.S)() && "compile" !== xs && "instantiate" !== xs && oq.l.setItem(Sb, !0);
          const ss = (0, LM.t)();
          if (Is("instantiate" === ss || null === ss ? `instantiate_${Ks((0,LM.q)())}` : ss), "call" === ss) UX({
            site: MP.s,
            error: (0, LM.q)(),
            header: null
          }, Ls);
          else {
            const Ms = null !== ss && void 0 !== ss ? ss : "instantiate",
              qs = () => {
                (0, GP.showUnsupported)((0, EM.p)(Ms), Mb.h[Ms], (0, LM.k)())
              },
              Ps = "compile" === xs || "instantiate" === xs ? xs : ss;
            if ("compile" === Ps || "instantiate" === Ps) {
              const ss = ps || (0, Rq.d)((0, LM.q)());
              if (DF && (ss && Lz() ? !ks && "spent" !== (0, JP.n)(Date.now(), !0) : (0, CM.v)())) {
                const Ms = (0, LM.k)();
                return (0, GP.reportLoadReload)((0, EM.p)(Ps), Mb.h[Ps], Ms), xz(`the wasm client ${ss?"ran out of memory to":"did not"} ${Ps} here (${Ms})`), null
              }(0, GP.showUnsupported)(ss ? "memory" : (0, EM.p)(Ps), Mb.h[Ps], (0, LM.k)())
            } else if ("fetch" === Ms) {
              const ss = [Ws.url().href, RM.h.url().href];
              await yX({
                site: nb,
                error: (0, LM.k)(),
                urls: ss
              }, (() => {
                qs()
              }))
            } else qs()
          }
          return null
        }(0, lM.L)(Ws.url()) && (0, GP.reportUnstreamedCoreLoad)();
        const Ts = (0, LM.F)();
        let ls, As = Ls;
        Hs("core");
        try {
          As = {
            ...Ls,
            wasm: Ts.RX()
          };
          const {
            Mi: ss
          } = Ws.bindings, Ms = ss.Kbs();
          if (Ms !== lq.A) return Is("core_other"), UX({
            site: MP.b,
            error: `core ABI ${Ms}, page ABI ${lq.A}`,
            header: null
          }, As), null;
          const [qs, Ps] = (0, lq.Me)();
          ls = new ss(qs, Ps)
        } catch (as) {
          return Is(`core_${Ks(as)}`), UX({
            site: MP.b,
            error: as,
            header: null
          }, As), null
        }
        Is("ok"), Yg = As, bg = Ws.bindings;
        const fs = new MP.f(ls, LM.A, {
          onCrash: ss => {
            var Ms;
            null === (Ms = wv) || void 0 === Ms || Ms.crashed(ss),
              function(ss, Ms, qs, Ps) {
                if ("webgpu" !== Ms || (0, SY.e)()) return !1;
                const as = function(ss) {
                  if (ss.site === MP.d && (0, mq.s)(ss.error)) return "frames_refused";
                  return ss.site === pb && (0, mq.u)(ss.error) ? "start_failed" : null
                }(ss);
                if (null === as) return !1;
                if (null !== (0, mq.ab)(as, Ps, (0, sP.e)(ss.error))) return (0, GP.countRenderLost)(as, ss.error, Lv), !1;
                return bq.z.reloaded(null, !1), (0, GP.reportRenderReload)("webgpu", "start_failed" === as ? 0 : 1, qs, {
                  cause: as,
                  error: ss.error,
                  context: Lv,
                  session: pX(null)
                }), qX(), !0
              }(ss, Os, As, is) || UX(ss, As)
          },
          onNetEvent: mz,
          onReconnectGrace: Ez,
          onJoinPreloadEnded: Wz,
          onCoreErrors: (ss, Ms) => {
            var qs, Ps;
            ss.some((ss => {
              let {
                code: Ms
              } = ss;
              return Ms === lq.M.RenderDeviceLost
            })) && ((0, SY.x)(), (0, gq.f)(), oF.deviceLost(), "webgpu" === Os && ((0, sP.i)(Tv), bq.z.lost())), null === (qs = wv) || void 0 === qs || qs.coreErrors(ss);
            const as = () => {
              (0, GP.reportCoreErrors)(ss, Ms, As, ((ss, Ms) => {
                var qs;
                return ss === lq.M.EnvUnknownSky ? (0, GP.unknownSkyWords)(NM.d.get("skyBox")) : ss === lq.M.RenderDeviceLost ? (0, GP.deviceLossWords)(Ms, Lv.boundAtMs) : null === (qs = Tv) || void 0 === qs ? void 0 : qs.nbs(ss, Ms)
              }))
            };
            ss.some((ss => {
              let {
                code: Ms
              } = ss;
              return Ms === lq.M.EnvUnknownSky
            })) ? queueMicrotask(as) : as(), null === (Ps = Lg) || void 0 === Ps || Ps.coreErrors(ss)
          },
          onRenderReload: (ss, Ms, qs) => {
            ! function(ss, Ms, qs, Ps, as, Ys) {
              var bs;
              if ((0, SY.e)()) return;
              const gs = Ms === lq.od.WEBGPU,
                vs = Ps === lq.od.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                Fs = Ps === lq.od.RESTORE_LOST,
                zs = gs && (0, bq.m)(Lv.adapter, qs, "lost" === vs, Fs),
                ds = (0, sP.l)(Tv);
              null === (bs = wv) || void 0 === bs || bs.reload(gs, qs, vs, null === ds || void 0 === ds ? void 0 : ds.message);
              const os = gs ? (0, mq.ab)(vs, as, ds) : null;
              if (null !== os) {
                (0, GP.countRenderLost)(vs, ds, Lv);
                const Ms = void 0 === ds ? "" : ` (${ds.message})`;
                return void ss.crash(GP.RENDER_RELOAD_SITE, new Error(`${(0,GP.renderReloadMessage)("webgpu",vs,qs)} and ${os}${Ms}`))
              }
              const Bs = gs ? "webgpu" : "webgl1" === Ys ? "webgl1" : "webgl";
              "lost" === vs && (0, SY.x)();
              if (!gs) {
                if (JF.gaveUp(), !(0, CM.v)()) {
                  (0, GP.countRenderLost)(vs, ds, Lv);
                  const Ms = void 0 === ds ? "" : ` (${ds.message})`;
                  return void ss.crash(GP.RENDER_RELOAD_SITE, new GP.GraphicsLostError(`${(0,GP.renderReloadMessage)(Bs,vs,qs)} and ${CM.i}${Ms}`))
                }
                console.warn(`${cb} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, GP.reportRenderReload)(Bs, qs, Yg, {
                from: "game",
                cause: vs,
                restoreLost: Fs,
                adapterRemembered: zs,
                error: ds,
                context: Lv,
                session: pX(ss.sunShadowsHeld())
              }), (0, SY.s)();
              const Os = (0, Xs.i)();
              let is = !1;
              const Ds = () => {
                is || (is = !0, gs && "lost" !== vs ? qX() : iF.reload(qX, gs))
              };
              let ts = null;
              const Gs = (0, Xs.v)((() => {
                null !== ts && clearTimeout(ts), Os ? setTimeout(Ds, MX) : Ds()
              }));
              !is && Os && (ts = setTimeout((() => {
                Gs(), Ds()
              }), sX))
            }(fs, ss, Ms, qs, is, Os)
          },
          onEnvEvent: ss => {
            var Ms;
            ss.kind === lq.ib.SkyImages ? null === (Ms = Kg) || void 0 === Ms || Ms.onEvent(ss.payload) : ss.kind === lq.ib.EnvLighting && (ng = 1 === ss.payload[0])
          },
          onImages: ss => {
            var Ms;
            null === (Ms = Ig) || void 0 === Ms || Ms.onEvent(ss)
          },
          onModelRequest: ss => {
            var Ms;
            null === (Ms = Sg) || void 0 === Ms || Ms.request(ss)
          },
          onModelTaken: (ss, Ms) => {
            var qs;
            null === (qs = Sg) || void 0 === qs || qs.taken(ss, Ms)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(ss, Ms) {
                const qs = Pg;
                if (null === qs || ss.isStopped) return;
                qs.restore((ss => {
                  (0, GP.reportTerrainTextureFailure)(ss, Ms)
                })).then((Ms => {
                  !1 !== Ms || ss.isStopped ? !0 === Ms && console.info(`${cb} terrain textures handed over again after the renderer lost them`) : console.warn(`${cb} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(fs, As)
            }))
          },
          onKeepAlive: ss => {
            const Ms = null === bv ? void 0 : gv.get(bv);
            void 0 !== Ms && Va(Ms, ss)
          },
          onSends: () => {
            ! function(ss) {
              const Ms = performance.now();
              if (ss.forEachNetOut(DX), BX(ss), (0, MP.H)(ss, {
                  worldgen: Og,
                  mesh: tg
                }), null !== uv) try {
                uv.sendsWent(ss, Ms, performance.now())
              } catch (as) {
                jz(as)
              }
            }(fs)
          }
        }, "webgpu" === Os);
        if (sg = fs, null === (bs = Wq.e.wasmNetReady) || void 0 === bs || bs.call(Wq.e, (() => fs.isStopped ? 0 : fs.netKeptFrames)), null !== ss) {
          fs.setAntiCheatProbes(Db(LM.A, ss.checks)), ss.watchHeld(Gb.CoreFrame, (() => fs.frame)), ss.watchHeld(Gb.GlueFrame, (() => ls.frame));
          const Ms = function(ss, Ms) {
            const qs = new tb(Ms);
            let Ps = !1;
            qs.iX(ss.iX());
            const as = (0, Na.bb)((() => {
              qs.iX(ss.iX())
            }), Zb);
            let Ys = 6 * (0, Na.S)() | 0;
            const bs = () => {
              ++Ys < 6 || (Ys = 0, ss.checks.stackCheck() && (Ps = !0))
            };
            (0, Xb.l)(bs);
            const gs = () => {
              const Ms = ss.checkPadCall();
              0 !== Ms && qs.setFlags(Ms)
            };
            return (0, zb.j)(gs), {
              onSend: bs,
              beforeFrame: () => {
                Ps && qs.originStackHit() && (Ps = !1)
              },
              onEvent: Ms => {
                const Ps = ss.checkEvent(Ms);
                qs.value(lq.i.ProbeUsedProp, ss.usedProp()), 0 !== Ps && qs.setFlags(Ps)
              },
              stop: () => {
                (0, Na.fb)(as), (0, Xb.h)(bs), (0, zb.f)(gs)
              }
            }
          }(ss, ((ss, Ms, qs) => {
            let Ps = !1;
            return kX(fs, (() => {
              Ps = fs.rings.input.writeRecord(lq.Eb.AntiCheat, ss, Ms, qs, 0)
            })), Ps
          }));
          fs.isStopped ? Ms.stop() : Eg = Ms
        }
        hb = (ss, Ms, qs) => fs.rings.cmd.writeCmd(ss, Ms, qs), Nb = ss => fs.rings.cmd.growForCmd(ss), mg = !1, lz(), (0, hs.w)(fs, {
          core: ls,
          memory: LM.A,
          staleOr: (ss, Ms, qs, Ps) => yX({
            site: ss,
            error: Ms
          }, qs, Ps),
          reportReplayFault: (ss, Ms) => {
            (0, GP.reportReplayFault)(ss, Ms, Yg)
          },
          reportCameraFault: ss => {
            (0, GP.reportCameraDirectorFault)(ss, Yg)
          },
          audio: ag,
          options: NM.d,
          onNetEvent: mz,
          sessionInfo: ss => {
            var Ms;
            return (null === (Ms = dv) || void 0 === Ms ? void 0 : Ms.conn) === ss ? dv.info : null
          },
          onEventOverflow: rF,
          replayShaderPack: ss => {
            var Ms;
            null === (Ms = Lg) || void 0 === Ms || Ms.replay(ss)
          },
          hasPackModel: ss => {
            var Ms, qs;
            return null !== (null !== (Ms = null === (qs = Az()) || void 0 === qs ? void 0 : qs.modelUrl(ss)) && void 0 !== Ms ? Ms : null)
          },
          connectionSuspended: () => {
            var ss, Ms;
            return null !== (ss = null === (Ms = Ov) || void 0 === Ms ? void 0 : Ms.resume.isResuming()) && void 0 !== ss && ss
          },
          beforeWrite: () => (!Vg && fs.rings.net.cursor > 0 && YX(fs, !1, "all"), !fs.isStopped),
          beforeOp: () => (!Vg && fs.netWrittenSinceFrame > 0 && YX(fs, !1, "budget"), !fs.isStopped)
        }), (0, es.N)({
          lockPointer: () => {
            if (!Xa(Gs)) return !1;
            try {
              Promise.resolve(Gs.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, WM.d)()
          },
          leaveGame: () => {
            wF()
          },
          canvas: () => Gs
        }), cg = (0, es.D)((() => {
          var ss;
          const Ms = (0, hs.k)();
          null === (ss = (0, hs.r)()) || void 0 === ss || ss.followCursorAim(!0 === (null === Ms || void 0 === Ms ? void 0 : Ms.isSessionLive) ? Ms : null)
        })), Pv && fs.setUiPrefs(Pv);
        av && fs.setEnvPrefs(av);
        Yv && fs.setLookPrefs(Yv);
        const Rs = xY ? LY(xY.preventMovement) : null;
        Rs && gz(Rs);
        const ys = (0, JP.f)(),
          Cs = (0, JP.d)(fs, ys);
        Qg = ys.basis, (0, kP.k)((0, EP.d)(null === Cs ? null : (0, OP.n)(Cs), (0, EP.j)())), Ug = Cs;
        const Ns = (0, AM.c)();
        let us = 1 / 0,
          Vs = !0,
          ws = ys.shedFootprintBytes;
        const rs = new YY.e(Ns, (() => ls.ii()), (ss => {
          fs.crash(MP.m, ss)
        }));
        Gg = rs, Zg = rs, (0, SP.i)(nX), null !== Cs && rs.setCeiling(Math.min((0, YY.n)(Cs), us, (0, JP.j)()));
        if (Vs) {
          rs.setShed((ss => {
            const Ms = fs.shedMemory("joinReserve" !== ss && "gcPressure" !== ss);
            return null !== Ms && (null === Ug || Ms < Ug) && (Ug = Ms, (0, kP.k)((0, EP.d)((0, OP.n)(Ms), (0, EP.j)()))), Ms
          }), ((ss, Ms, qs) => {
            1 === Ms ? (0, GP.reportMemoryShed)(ss, qs, Yg) : console.warn(`${cb} wasm memory: shed again (${ss}): shed ${Ms}`, qs.wasmMemoryShed)
          }), (() => fs.addDistanceInUse()));
          const ss = (0, mq.R)(Ts);
          rs.setFootprint(new NY.c(ws, {
            storedChunks: () => ls.Ibs(),
            gpuBytes: () => {
              var Ms;
              return null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.kbs()) && void 0 !== Ms ? Ms : 0
            },
            jsHeapBytes: NY.j,
            jsHeapFloorBytes: (0, NY.g)((0, KP.b)())
          })), (0, nP.i)("wasm", rs, (() => {
            ag.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          Gg === rs && (rs.refreshStats(), IX(rs))
        })), document.addEventListener("visibilitychange", zX), window.addEventListener("pagehide", XX), window.addEventListener("pagehide", PX), window.addEventListener("pagehide", aX), !1;
        const [ms, sM] = (0, QP.d)();
        mv = (0, EP.m)((ss => {
          const Ms = (0, EP.p)(ss, (0, EP.j)());
          return fs.setChunkAddDistance(Ms.horizontal, Ms.vertical)
        }), {
          horizontal: ms,
          vertical: sM
        }), fs.setAmbientOcclusion(!0 !== oq.h.getItem("disableAmbientOcclusion")), fs.setPoseLod(!0 !== oq.h.getItem(xM._)), fs.setDebugLog(lq.U.Look, !0), fs.setDebugLog(lq.U.CameraSet, !0), (0, VY.startLookDebug)("wasm", {
          look: () => fs.takeDebugLog(lq.U.Look),
          cameraSets: () => fs.takeDebugLog(lq.U.CameraSet)
        }), (0, wP.r)("remesh") && (fs.setDebugLog(lq.U.Remesh, !0), MM = () => fs.takeDebugLog(lq.U.Remesh), sb = new mY((0, wY.o)(), MM));
        var MM;
        const qM = function(ss, Ms, qs, Ps) {
          const as = new Ha,
            Ys = ss => oq.h.getItem(ss);
          as.sync(Ys, Ms), (0, Fq.$)();
          const bs = (0, vs.o)("customBindingsChanged", (() => {
            as.sync(Ys, Ms)
          }));
          (0, AP.r)(Ms);
          const gs = new Set,
            Fs = (0, es.D)((() => {
              var ss;
              gs.size > 0 && ka() && !0 === (null === (ss = (0, hs.k)()) || void 0 === ss ? void 0 : ss.localPlayerAlive()) && vs.l.ez("usedKeyboard")
            })),
            zs = Ga.d.heldSizer((() => (0, Eq.o)(ss))),
            Xs = Da(ss, Ms, {
              prevents: ss => as.prevents(ss) && !(0, fP.D)(),
              keyPressed: ss => {
                as.moves(ss) && (gs.add(ss), ka() ? vs.l.ez("usedKeyboard") : lP.d && (0, BM.k)(BM.d.get("gameState")) && !(0, fP.s)() && vs.l.ez(Bs.H))
              },
              keyReleased: ss => {
                gs.delete(ss)
              },
              keysReleased: () => {
                gs.clear()
              },
              resized: () => {
                na.h.measure(ss.getBoundingClientRect()), (0, Za.g)()
              },
              sizeCanvas: zs,
              watchRenderScale: Ms => {
                const qs = (0, Eq.r)(ss, Ms),
                  Ps = Ga.d.onRelease(Ms),
                  as = ta.c.onRelease(Ms);
                return () => {
                  qs(), Ps(), as()
                }
              },
              coverHeld: () => ta.c.isHeld(),
              touchStarting: () => {
                na.h.measure(ss.getBoundingClientRect())
              },
              viewShown: qs,
              touchUiShown: () => BM.d.get("isTouchScreen"),
              ctrlCombosAreGames: ka,
              inspect: (ss, Ms, qs) => {
                as.checks(Ms, qs) && Ps(ss)
              },
              canLock: () => Xa(ss)
            }),
            ds = (0, gP.b)(Ms);
          return () => {
            bs(), Fs(), (0, AP.r)(null), ds(), Xs()
          }
        }(Gs, ((ss, Ms, qs, Ps, as) => {
          kX(fs, (() => {
            fs.rings.input.writeRecord(ss, Ms, qs, Ps, as)
          })), !wg && (0, Aa.e)(ss, as) && (0, Aa.d)((() => {
            sg !== fs || UF || fs.isStopped || !JX() || YX(fs, !1, "budget", !1)
          }))
        }), (() => tF), (ss => {
          var Ms;
          null === (Ms = Eg) || void 0 === Ms || Ms.onEvent(ss)
        }));
        if (fs.isStopped) return qM(), null;
        Bg = qM;
        const PM = () => !fs.isStopped && !ZF;
        if (fs.isStopped) return null;
        (0, LM.Z)((() => {
          "call" === (0, LM.t)() && fs.crash(MP.s, (0, LM.q)())
        }));
        const aM = (0, MP.K)(fs.rings.worker, (() => {
          YX(fs, !1, document.hidden ? "all" : "budget")
        }));
        Og = function(ss, Ms, qs) {
          return xX().then((ss => {
            let {
              prefetchWorldgenWorker: Ms
            } = ss;
            Ms()
          }), (() => {})), new bb({
            module: (0, LM.D)(),
            decodeSettings: ss => {
              const Ms = (0, hs.r)();
              if (null === Ms) throw new Error("no game code to decode the world-gen seed with");
              return Ms.decodeMapSettings(ss)
            },
            loadWorker: LX,
            onMapWithoutWorldgen: () => {
              TX((ss => {
                let {
                  stopWorldgenWorkerPrefetch: Ms
                } = ss;
                Ms()
              }))
            },
            onLoadFailed: ss => {
              (0, GP.reportWorldgenLoadFailure)(ss, Yg)
            },
            onWorkerLost: (ss, Ms) => {
              !async function(ss, Ms, qs) {
                const Ps = ss === Pb || ss.startsWith(ab);
                if (!Ps || Ms) return void qs.mz(Ps);
                const as = () => {
                  qs.mz(!0)
                };
                let Ys;
                try {
                  Ys = await qs.scriptUrl()
                } catch {
                  return void as()
                }
                await qs.staleOr({
                  site: MP.C,
                  error: new Error(`a world-gen worker's load failed (${ss}): ${Ys}`),
                  urls: [Ys]
                }, as)
              }(ss, Ms, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: ss
                  } = await xX();
                  return ss()
                },
                staleOr: (ss, Ms) => yX(ss, Ms, {
                  stillWanted: qs
                }),
                mz: Ms => {
                  (0, GP.reportWorldgenWorkerLost)(ss, Ms, Yg, {
                    build: (0, Ca.k)(),
                    ageMs: (0, cP.z)()
                  })
                }
              })
            },
            onStartTimeout: ss => {
              (0, GP.reportWorkerStartTimeout)(MP.C, ss, Yg)
            },
            onGaveUp: ss => {
              (0, GP.reportWorldgenGaveUp)(ss, Yg)
            },
            onMemoryStats: ss => {
              var Ms;
              null === (Ms = Gg) || void 0 === Ms || Ms.noteWorldgen(ss)
            },
            onMemoryGone: () => {
              var ss;
              null === (ss = Gg) || void 0 === ss || ss.worldgenGone()
            },
            write: (qs, Ps, as, Ys, bs) => {
              kX(ss, (() => {
                ss.rings.worker.writeWorkerRecord(qs, Ps, as, 0, Ys, bs) || ss.crash(MP.C, `a world-gen record of kind ${Ps} did not fit the worker-in ring`)
              })), Ms()
            }
          })
        }(fs, aM, PM), tg = function(ss, Ms) {
          return new PY({
            module: (0, LM.D)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: ss
              }, Ms] = await Promise.all([qs.e(54).then((() => qs(57536))), Promise.resolve().then((() => qs(90))).then((ss => {
                let {
                  isMobile: Ms
                } = ss;
                return Ms()
              }), (() => !1))]);
              return {
                create: ss,
                count: (0, Mq.f)(Ms),
                maxKeptLightStates: Ms || (0, sq.i)() ? 1 : void 0
              }
            },
            write: (qs, Ps, as, Ys, bs, gs) => {
              (0, Za.f)(), kX(ss, (() => {
                ss.rings.worker.writeWorkerRecord(qs, Ps, as, Ys, bs, gs) || ss.crash(MP.n, `a meshing record of kind ${Ps} did not fit the worker-in ring`)
              })), Ms()
            },
            onWorkerLost: ss => {
              (0, GP.reportWorkerLost)(MP.n, ss, Yg)
            },
            onLightFault: (ss, Ms) => {
              (0, GP.reportLightFault)(ss, Ms, Yg)
            },
            onStartTimeout: ss => {
              (0, GP.reportWorkerStartTimeout)(MP.n, ss, Yg)
            },
            onMemoryStats: (ss, Ms) => {
              var qs;
              null === (qs = Gg) || void 0 === qs || qs.noteMeshWorker(ss, Ms)
            },
            onMemoryGone: ss => {
              var Ms;
              null === (Ms = Gg) || void 0 === Ms || Ms.meshWorkerGone(ss)
            },
            fail: (Ms, qs) => {
              const Ps = () => {
                ss.crash(MP.n, void 0 === qs ? Ms : new Error(Ms, {
                  cause: qs
                }))
              };
              void 0 !== qs ? yX({
                site: MP.n,
                error: qs
              }, Ps) : Ps()
            }
          })
        }(fs, aM), mF();
        const YM = (0, tY.p)(rM.clientSideServerUrls.staticUrl, {
            onTableFailed: ss => {
              yX({
                site: GP.MODEL_FEED_SITE,
                error: ss
              }, (() => {}), {
                stillWanted: PM
              })
            },
            packUrl: ss => {
              var Ms, qs;
              return null !== (Ms = null === (qs = Az()) || void 0 === qs ? void 0 : qs.modelUrl(ss)) && void 0 !== Ms ? Ms : null
            }
          }),
          bM = function(ss, Ms, qs) {
            const Ps = qs => {
              var Ps, as;
              return null !== (Ps = null === (as = Ms()) || void 0 === as ? void 0 : as.drawnUrl(qs)) && void 0 !== Ps ? Ps : ss.url(qs)
            };
            return (0, iY.j)((0, gY.n)(Ps), qs)
          }(YM, (() => Sg), Az),
          gM = new gY.g(bM, (ss => {
            console.warn(`${cb} image ${ss.key.kind}:${ss.key.index}:${ss.key.word} failed`, ss.error)
          }));
        Ig = gM, kg = new BY(fs, bM, ((ss, Ms) => {
          void 0 === Ms ? console.warn(`${cb} ${ss}`) : Rz(ss, Ms)
        }));
        const vM = new JY.i(YM, function(ss, Ms) {
          let Ps = !1,
            as = null,
            Ys = null;
          const bs = {
              onUnavailable: (qs, Ps) => {
                Ys ??= yX({
                  site: GP.MODEL_POOL_SITE,
                  error: qs,
                  urls: Ps
                }, (() => {
                  (0, GP.reportModelPoolFailure)(qs, ss)
                }), {
                  stillWanted: Ms
                })
              },
              onWorkerLost: Ms => {
                (0, GP.reportWorkerLost)(GP.MODEL_POOL_SITE, Ms, ss)
              },
              onModuleRetry: (Ms, qs) => {
                (0, GP.reportModelsModuleRetry)(Ms, qs, ss)
              }
            },
            gs = qs.e(56).then((() => qs(57544))).then((ss => {
              let {
                pageModelPool: Ms
              } = ss;
              if (Ps) return null;
              const qs = Ms(bs);
              return as = qs.unlisten, pg = qs.pool, mF(), qs.pool
            }), (ss => (Ps || bs.onUnavailable(ss, void 0), null)));
          return Hg = () => {
            var ss;
            Ps = !0, null === (ss = as) || void 0 === ss || ss(), pg = null
          }, (ss, Ms) => gs.then((qs => {
            var Ps;
            return null !== (Ps = null === qs || void 0 === qs ? void 0 : qs.build(ss, Ms)) && void 0 !== Ps ? Ps : (0, GY.o)(ss, "the model workers did not load")
          })).then((ss => null !== Ys && (0, GY.h)(ss) ? Ys.then((() => ss)) : ss))
        }(As, PM), (ss => {
          ss.startup ? (ZX(), yX({
            site: GP.MODEL_FEED_SITE,
            error: ss.error,
            urls: "" === ss.url ? void 0 : [ss.url]
          }, (() => {
            (0, GP.reportModelFailure)(ss, As)
          }))) : (0, GP.reportModelFailure)(ss, As)
        }), {
          onWritten: (ss, Ms) => {
            gM.glbWritten(ss, Ms)
          },
          onTaken: (ss, Ms) => {
            gM.glbTaken(ss, Ms)
          },
          onPackFileFailed: (ss, Ms) => {
            console.warn(`${cb} the texture pack's model file ${ss} failed: the shipped one loads`, Ms)
          }
        });
        Sg = vM;
        const FM = new XY.c(fs);
        Pg = FM, FM.swap((ss => {
          const Ms = () => {
            (0, GP.reportTerrainTextureFailure)(ss, As)
          };
          if (sF) return void Ms();
          const qs = () => !sF,
            Ps = null === ss.url ? void 0 : [ss.url];
          yX({
            site: MP.B,
            error: ss.error,
            urls: Ps
          }, Ms, {
            stillWanted: qs
          })
        })).then((ss => {
          null !== ss && (ss || fs.isStopped || console.warn(`${cb} the core refused the terrain textures: terrain draws untextured`), fg(fs))
        }));
        const zM = new Lq(fs, ((ss, Ms) => {
          console.warn(`${cb} ${ss}`, ...void 0 === Ms ? [] : [Ms])
        }));
        zM.feed(), null !== Os && function(ss, Ms, Ps, as, Ys, bs) {
          let gs = null,
            Fs = null,
            zs = !1;
          const Xs = {
            textures: null,
            stop: () => {
              var ss, Ms;
              zs = !0, null === (ss = Fs) || void 0 === ss || ss(), null === (Ms = gs) || void 0 === Ms || Ms(), DY.d.setSettled(null), null !== bg && nF.clear(bg)
            }
          };
          qg = Xs, Fs = yz().follow((Fs => {
            null !== Fs && Promise.all([qs.e(256), qs.e(59)]).then((() => qs(57502))).then((qs => {
              let {
                PackTextures: ds
              } = qs;
              if (zs || ss.isStopped) return;
              const os = new ds({
                feed: Fs,
                terrain: Ms,
                backend: Ps,
                stopped: () => ss.isStopped,
                landed: () => {
                  fg(ss)
                },
                packSwapped: () => {
                  (0, iY.i)(as), bs.feed((() => async function(ss) {
                    const Ms = null === ss ? null : await ss.averageColours;
                    return null === Ms ? Tq() : xq(Ms)
                  }(os.assets))), (0, OY.i)(os.files()), Ys.refresh().then((ss => {
                    null !== ss && console.info(`${cb} texture pack models: ${ss.resent} of ${ss.delivered} files written again, ${ss.refetched} refetched`)
                  }))
                },
                settled: (ss, Ms, qs) => {
                  var Ps;
                  (DY.d.setSettled({
                    state: ss,
                    files: Ms
                  }), function(ss, Ms, qs) {
                    const Ps = null === ss.gameSource && (0, ZP.d)(ss.pack);
                    if (null === Ms) return;
                    const as = (0, tP.i)(Ms.error),
                      Ys = Ps ? "settings" : Ms.source;
                    vs.l.ez(tP.b, {
                      failure: as,
                      source: Ys,
                      pack: UP(ss)
                    }), (0, GP.reportTexturePackKeptOut)(Ys, as, Ms.error, qs)
                  }(ss, qs, Yg), null === qs) && function(ss) {
                    const Ms = bg;
                    null !== Ms && nF.apply(Ms, ss).then((Ms => {
                      Ms && ss && console.info(`${cb} the texture pack's animations are in (${Object.keys(ss).length} files)`)
                    }))
                  }(null === (Ps = ss.pack) || void 0 === Ps ? void 0 : Ps.animations)
                },
                settling: () => {
                  DY.d.setSettled(null)
                },
                warn: Rz,
                maxTextureSize: () => Promise.resolve((0, mq.ib)(document.createElement("canvas")))
              });
              Xs.textures = os, gs = os.start()
            }), (ss => {
              console.warn(`${cb} the texture pack's terrain didn't load: the built atlas stays`, ss)
            }))
          }))
        }(fs, FM, Os, gM, vM, zM);
        const XM = () => {
            fs.setTextureLayers("")
          },
          OM = ss => {
            (wM ??= qs.e(73).then((() => qs(57548))).then((ss => {
              let {
                TEXTURE_NAMES: Ms
              } = ss;
              return Ms
            }), (ss => {
              throw wM = null, ss
            })), wM).then((ss => {
              fs.setTextureLayers(ss) || fs.isStopped || (console.warn(`${cb} the core refused the texture names: textured Boxes draw textureNotFound`), XM())
            }), (Ms => {
              if (fs.isStopped) return;
              const [qs, ...Ps] = ss;
              void 0 === qs ? yX({
                site: GP.TEXTURE_NAMES_SITE,
                error: Ms
              }, (() => {
                console.warn(`${cb} the texture names didn't load, so textured Boxes draw textureNotFound`, Ms), XM()
              }), {
                stillWanted: PM
              }) : setTimeout((() => {
                OM(Ps)
              }), qs)
            }))
          };
        if (OM(Cb), null !== Os && !await async function(ss, Ms, qs, Ps, Ys, bs) {
            var gs;
            const vs = (0, mq.R)(qs);
            if (null === vs) return ss.crash(pb, new Error(`this ${Ps} build has no openRenderer`)), !1;
            let Fs;
            Tv = vs;
            try {
              var zs, Xs, ds, os;
              const as = null !== (zs = null === (Xs = jb) || void 0 === Xs ? void 0 : Xs.pagePreviews()) && void 0 !== zs ? zs : null,
                gs = null !== (ds = null === (os = jb) || void 0 === os ? void 0 : os.previewModule(qs)) && void 0 !== ds ? ds : null;
              if (null === as || null === gs) {
                null === as || void 0 === as || as.endSession(!1), Fs = (0, Eq.e)().sampleCount, await (0, mq.h)(Ms, vs, bs, Tz, Fs, await Ys), Yq.d.noteOpened();
                const ss = (0, mq.m)(qs);
                null === ss && console.warn(`${cb} this ${Ps} build has no image registry: sky and model images won't show`), (0, zY.g)(ss)
              } else {
                (0, SY.e)() && await (0, oM.l)();
                const qs = (0, SY.F)();
                if (null !== qs) {
                  const Ms = (0, sP.l)(vs),
                    Ps = `${qs.why}${void 0===Ms?"":` (${Ms.message})`}`;
                  return ss.crash(GP.RENDER_RELOAD_SITE, qs.webgpu ? new Error(Ps) : new GP.GraphicsLostError(Ps)), !1
                }
                Fs = await as.bindSession(gs, Ms, (async ss => (0, mq.y)(vs, pb, bs, ss, Tz, await Ys)))
              }
            } catch (as) {
              return ss.crash(pb, as), !1
            }(function(ss, Ms) {
              const qs = ss,
                {
                  requestCapture: Ps,
                  takeCapture: as
                } = qs;
              if ("function" !== typeof Ps || "function" !== typeof as) return;
              const Ys = {
                request() {
                  Ps.call(qs, Ms)
                },
                take() {
                  var ss;
                  return null !== (ss = as.call(qs)) && void 0 !== ss ? ss : null
                }
              };
              window[fY] = Ys
            })(Ms, Fs), hv = Fs, kv = !0;
            const Bs = performance.now();
            return Lv.boundAtMs = null !== (gs = (0, SY.H)()) && void 0 !== gs ? gs : Bs, Lv.indirectHangs = (0, SY.y)(), Lv.restoresSkipped = (0, SY.L)(), console.info(`${cb} ${Ps} renderer bound at ${Math.round(Bs)} ms`), !ss.isStopped
          }(fs, ls, Ts, Os, Ds, Zs)) return null;
        null !== Os && null !== Qs && (Vv = new ga(Qs, Zs !== Gs, {
          runMid: ss => UF || wg ? lq.Wb.Refused : fs.renderMid(ss),
          midRefusal: ss => UF || wg ? Cg : fs.midRefusal(ss),
          inGame: () => tF && OX() && rz()
        }));
        if (null !== Os) {
          var JM, iM, DM;
          (0, fM.C)(Os);
          const ss = function(ss, Ms, qs) {
            return {
              canvas: Ms,
              maxTextureSize: WY,
              XX: qs,
              resize: (ss, Ms, qs) => {
                (0, AP.z)(lq.Eb.Resize, 0, ss / qs, Ms / qs, (0, AP.m)(qs))
              },
              restoreSize: () => {
                const Ms = (0, Eq.o)(ss);
                null !== Ms && (0, AP.z)(lq.Eb.Resize, 0, Ms.cssWidth, Ms.cssHeight, (0, AP.m)(Ms.renderScale))
              },
              onFrameDrawn: ss => (EY.add(ss), () => {
                EY.delete(ss)
              })
            }
          }(Gs, Zs, (() => !fs.isStopped && OX()));
          xv = ss, qs.e(238).then((() => qs(36286))).then((Ms => {
            let {
              devTools: qs
            } = Ms;
            fs.isStopped || qs.setHost(function(ss) {
              return {
                tools: cY,
                async downloadScene(Ms, qs) {
                  let {
                    width: Ps,
                    height: as,
                    colouring: Ys
                  } = qs;
                  "screenshot" === Ms && null === Ys ? await (0, QY.f)(ss, Ps, as) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (Ms, qs, Ps) => (0, QY.d)(ss, Ms, qs, Ps),
                snapshotNextFrame: () => (0, QY.h)(ss)
              }
            }(ss))
          }), (ss => {
            console.warn(`${cb} the developer tools didn't load: no captures this session`, ss)
          }));
          const Ms = "webgpu" === Os && null !== (JM = null === os || void 0 === os || null === (iM = os.adapter) || void 0 === iM ? void 0 : iM.vendor) && void 0 !== JM ? JM : null;
          Nv = {
            backend: Os,
            canvas: Zs,
            element: Gs,
            fallbackReason: null !== (DM = null === os || void 0 === os ? void 0 : os.reason) && void 0 !== DM ? DM : null,
            adapterVendor: Ms
          }, Vz();
          try {
            (0, Za.n)(Os, Zs, Ms)
          } catch (as) {
            (0, Za.q)(), console.error(`${cb} the quality steps didn't start`, as)
          }
        }
        const {
          storagePullBreaks: tM,
          splitPassBreaks: GM
        } = await Ds;
        GM && console.warn(`${cb} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const ZM = function(ss, Ms, qs) {
          var Ps;
          const as = null !== (Ps = null === ss || void 0 === ss ? void 0 : ss.reason) && void 0 !== Ps ? Ps : "none";
          return RY.has(as) ? {
            messageKey: Ms ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === as && "override" === (null === ss || void 0 === ss ? void 0 : ss.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: yY.has(as) && !qs ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(os, (0, bq.h)(), (0, vq.g)());
        if ((0, wP.r)("webgpuloss")) {
          var UM, QM;
          const ss = {
            backend: Os,
            reason: null !== (UM = null === os || void 0 === os ? void 0 : os.reason) && void 0 !== UM ? UM : null,
            source: null !== (QM = null === os || void 0 === os ? void 0 : os.source) && void 0 !== QM ? QM : null,
            storagePullBreaks: tM,
            noWebGpu: ZM.messageKey
          };
          (0, uY.c)((Ms => {
            Ms.noteWasmPick(ss)
          }))
        }
        const cM = "webgpu" === Os;
        if (Lg = (0, dM.f)(cM ? fs : null, cM && null !== (gs = null === (Fs = jb) || void 0 === Fs ? void 0 : Fs.pagePreviews().WB) && void 0 !== gs ? gs : null, ZM, Rz), UF) return null;
        if (rs.reserveAtJoin((0, YY.m)(null !== Cs && void 0 !== Cs ? Cs : OP.i)), fs.isStopped) return null;
        const SM = ss => {
          var Ms, qs;
          if (hg = performance.now(), null === (Ms = Vv) || void 0 === Ms || Ms.animationFrame(ss), Ng = !1, null !== uv) try {
            uv.animationFrame(ss)
          } catch (as) {
            jz(as)
          }
          if (function(ss, Ms) {
              return Ms && !UF && !wg && JX() && OX() && ss.framePaces(performance.now())
            }(fs, tF)) {
            var Ps;
            if (gF.animationFrame(hg, "paced", tF), fs.writePendingInput(), (0, es.e)(ss, bX), wz(!1, ss), null !== uv) try {
              uv.framePaced()
            } catch (as) {
              jz(as)
            }
            return null === (Ps = Vv) || void 0 === Ps || Ps.afterAnimationFrame(ss, "paced", hg), void requestAnimationFrame(SM)
          }
          YX(fs, tF, "budget") && (gF.animationFrame(hg, fs.lastFrameKind, tF), (0, zq.k)(fs.lastFrameKind) && OX() && (0, es.e)(ss, bX), wz(tF && dF, ss), oF.frame(fs.lastFrameKind, tF && OX(), ss), JF.frame(fs.lastFrameKind, tF && OX()), (0, zq.e)(fs.lastFrameKind) && bq.z.drew(), EX(fs), rs.afterFrame(), null === (qs = Vv) || void 0 === qs || qs.afterAnimationFrame(ss, fs.lastFrameKind, hg), requestAnimationFrame(SM))
        };
        requestAnimationFrame(SM), fs.warmBeforeJoin((0, ea.d)(null), MP.k.Home);
        return function(ss) {
          if (ss.has("inputLog") && (0, Ka.j)((ss => {
              let {
                action: Ms,
                down: qs,
                press: Ps
              } = ss;
              console.info(`${Ia} input ${Ms} ${qs?"down":"up"} press ${Ps} at ${performance.now().toFixed(1)}`)
            })), ss.has("inputDump")) {
            const ss = [];
            xa = ss, Object.assign(window, {
              bloxdInputDump: () => ss.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), Wg = function(ss) {
          let Ms = null;
          const qs = () => {
              null !== Ms && (clearInterval(Ms), Ms = null)
            },
            Ps = () => {
              document.hidden ? Ms ??= setInterval((() => {
                fX(ss) || qs()
              }), yb) : qs()
            };
          return document.addEventListener("visibilitychange", Ps), Ps(), () => {
            qs(), document.removeEventListener("visibilitychange", Ps)
          }
        }(fs), fs
      }(Ms).then((ss => {
        var Ms;
        (Ps(Yg), zg(null !== ss), null !== ss && (Qs = performance.now()), vg(ss), null === ss) ? null === (Ms = jb) || void 0 === Ms || Ms.pagePreviews().endSession(null === (0, LM.t)()): Ag("booted")
      }), (ss => {
        Ps(Yg), zg(!1), vg(null), UX({
          site: Hb,
          error: ss,
          header: null
        }, Yg)
      }))
    }

    function KF() {
      const ss = bg;
      null !== ss && WF().then((Ms => {
        let {
          pageBuiltInAnimationPack: qs
        } = Ms;
        qs().provide(ss)
      }), (ss => {
        console.warn(`${cb} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ss)
      }))
    }
    const nF = new class {
      constructor(ss) {
        this.deps = ss, this.latest = 0, this.fb = null
      }
      apply(ss, Ms) {
        return this.load(ss, Ms, 0)
      }
      async load(ss, Ms, qs) {
        var Ps;
        const as = ++this.latest,
          Ys = this.deps.compiler;
        if (void 0 === Ms || null === Ms || "object" !== typeof Ms || 0 === Object.keys(Ms).length || null === Ys) return this.drop(ss), !1;
        if ((null === (Ps = this.fb) || void 0 === Ps ? void 0 : Ps.module) === ss && (0, uq.Be)(this.fb.files, Ms)) return !1;
        try {
          const [qs, Ps] = await Promise.all([Ys(), this.deps.builtIns()]);
          if (as !== this.latest) return !1;
          const bs = await qs(Ms, jq, {
            builtIns: Ps
          });
          if (as !== this.latest) return !1;
          const gs = this.call(ss, bs);
          if (void 0 === gs) throw new rq("the compiled animations didn't read against the built-in pack");
          return this.fb = {
              module: ss,
              files: Ms
            },
            function(ss) {
              for (let Ms = 0; Ms + 2 < ss.length; Ms += 3) {
                ("error" === ss[Ms] ? console.error : console.warn)(`Animation for the texture pack: ${ss[Ms+1]}: ${ss[Ms+2]}`)
              }
            }(gs), !0
        } catch (gs) {
          var bs;
          if (as !== this.latest) return !1;
          this.drop(ss), 0 === qs && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", gs);
          const Ps = (null !== (bs = this.deps.retryAfterMs) && void 0 !== bs ? bs : wq)[qs];
          return void 0 === Ps || gs instanceof rq || (0, Vq.i)(ss) || setTimeout((() => {
            as === this.latest && this.load(ss, Ms, qs + 1)
          }), Ps), !1
        }
      }
      call(ss, Ms) {
        try {
          return ss.Hbs(Ms)
        } catch (qs) {
          throw (0, Vq.m)(ss, qs), qs
        }
      }
      clear(ss) {
        this.latest++, this.drop(ss)
      }
      drop(ss) {
        const Ms = this.fb;
        if (this.fb = null, (null === Ms || void 0 === Ms ? void 0 : Ms.module) === ss && !(0, Vq.i)(ss)) try {
          this.call(ss, null)
        } catch {}
      }
    }({
      compiler: Cq.e,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: ss
        } = await WF();
        return ss().whenSet()
      },
      warn: Rz
    });
    async function IF(ss, Ms) {
      let Ps = !1;
      await kF({
        matchmake: async () => {
          const {
            guestJoinTarget: as,
            guestJoinWithPack: Ys
          } = await qs.e(134).then((() => qs(57464)));
          return Ps ? as(ss, Ms, ez()) : (Ps = !0, Ys(ss, Ms, (Ms => hz(ss, Ms)), ez))
        },
        onFailure: ss => {
          (0, GP.showJoinFailure)(ss, Yg)
        },
        rejoin: qz,
        invalidateTrafficCode: Pz
      })
    }
    async function kF(ss) {
      let {
        matchmake: Ms,
        onFailure: qs,
        rejoin: as,
        invalidateTrafficCode: Ys,
        pageReady: bs,
        signal: gs
      } = ss;
      const vs = () => !0 === (null === gs || void 0 === gs ? void 0 : gs.aborted);
      let Fs;
      const zs = DY.d.rejoinHold();
      Fv = null, (0, HP.d)();
      const Xs = (0, cP.V)("wasm", KX);
      let ds = !1,
        os = performance.now();
      try {
        if (!await Xg) return {
          kind: "stopped"
        };
        if (vs()) return {
          kind: "PM"
        };
        EF().catch((() => {}));
        let ss = await Ms();
        var Os, is;
        if (os = performance.now(), !vs()) HX(null !== (Os = null === (is = ss.target.session) || void 0 === is ? void 0 : is.gameNameWithVariation) && void 0 !== Os ? Os : null);
        const qs = () => performance.now() - ss.matchedAt <= ss.freshMs,
          Ps = LF(ss.target).catch((() => {}));
        qs() && !vs() && (Fs = new sY(ss.target, {
          signal: gs
        }));
        const Ys = performance.now();
        let zs = () => {};
        vs() || (zs = function(ss, Ms) {
          ks(), ss || Ss || null !== cs && "ok" !== cs || (Ss = !0, (0, Bs.E)("wasm_boot_wait", performance.now(), `${Es}:${Ms()}:${(0,Ds.m)()}`)), ps++;
          let qs = !1;
          return () => {
            qs || (qs = !0, ps--)
          }
        }(gg, TM.g), null === gs || void 0 === gs || gs.addEventListener("abort", zs, {
          once: !0
        }));
        const Xs = await Fg;
        if (zs(), null === gs || void 0 === gs || gs.removeEventListener("abort", zs), null === Xs) return {
          kind: "stopped"
        };
        var Hs;
        if (function(ss) {
            var Ms, qs;
            if (ts.c.markGameEngineConstructed(), Ws) return;
            Ws = !0;
            const Ps = Math.max(ss, null !== (Ms = Zs) && void 0 !== Ms ? Ms : ss);
            (0, Gs.h)("ready", Math.max(0, (null !== (qs = Us) && void 0 !== qs ? qs : Ps) - Ps) / 1e3)
          }(Ys), vs() || (null !== Us && null !== Qs ? (0, Bs.E)("wasm_core_ready", Qs) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ss.target.session && Dg(ss.target.session.gameNameWithVariation)), await Ps, !qs() && !vs()) null === (Hs = Fs) || void 0 === Hs || Hs.rematched(), ss = await Ms(), os = performance.now();
        if (vs()) return {
          kind: "PM"
        };
        const Ks = await async function(ss) {
          var Ms, qs, Ps;
          let {
            signal: as,
            rejoin: Ys = null,
            early: bs,
            pageReady: gs
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== as && void 0 !== as && as.aborted) throw new DOMException("the join was left", "AbortError");
          const vs = (Fs = Qv, zs = performance.now(), null !== Fs && zs - Fs < Ra);
          var Fs, zs;
          Qv = null;
          const Xs = new AbortController,
            ds = null !== (Ms = null === (qs = ss.session) || void 0 === qs ? void 0 : qs.gameNameWithVariation) && void 0 !== Ms ? Ms : null;
          HX(ds), fF({
            controller: Xs,
            game: ds
          }), Wv = null, null === (Ps = Sv) || void 0 === Ps || Ps.abort(), Sv = null, Hv = !1, Kv = null, nv.clear();
          const os = () => {
            (0, jM.i)(Xs, (0, jM.f)(as))
          };
          null === as || void 0 === as || as.addEventListener("abort", os, {
            once: !0
          });
          try {
            var Os, is, Ds, ts, Gs, Zs;
            const Ms = await Fg;
            if (null === Ms || Ms.isStopped || UF) throw new Error("no core is running to join a game with");
            if (Ms.warmBeforeJoin((0, ea.d)(null !== (Os = null === (is = ss.session) || void 0 === is ? void 0 : is.gameNameWithVariation) && void 0 !== Os ? Os : null), MP.k.Play), ss.session && null !== Lg) {
              const Ms = await lF(Lg.join(ss.session.gameNameWithVariation), Xs.signal);
              if ((0, wP.r)("webgpuloss")) {
                const qs = ss.session.gameNameWithVariation,
                  Ps = Lg.couldntRunInJoinedGame();
                (0, uY.c)((ss => ss.noteWasmJoin(qs, Ms, Ps)))
              }
              if (null !== Ms) throw new dM.e(Ms)
            } else null !== Lg && await lF(Lg.joinWithoutGame(), Xs.signal);
            const [, , , {
              joinRoom: qs
            }] = await lF(Promise.all([(0, hs.n)(Ms), LF(ss), null === gs || void 0 === gs ? void 0 : gs(), EF()]), Xs.signal), Ps = ss.session, as = Ps ? {
              ...bz,
              attachSocket: Ms => {
                const qs = oz(Ms, ss.endpoint);
                var as;
                null !== qs && (dv = {
                  conn: qs,
                  info: Ps
                }, null === (as = ov) || void 0 === as || as(Ps.playerDbId));
                return qs
              }
            } : bz, Fs = await qs(as, ss, {
              signal: Xs.signal,
              early: bs
            }).catch((ss => {
              throw function(ss) {
                if (!(ss instanceof PM.b)) return ss;
                if ("roomError" === ss.stage && null !== Kv) return xF(new PM.b(ss.message, ss.stage, ss.code, Kv), ss);
                const Ms = "closed" === ss.stage && null !== Ev ? nv.get(Ev.conn) : void 0;
                return void 0 === Ms ? ss : xF(new PM.b(ss.message, ss.stage, Ms.code, null, ss.socketOpened), ss)
              }(ss)
            }));
            if (vv !== Xs) throw Fs.leave(), new DOMException("the join was left", "AbortError");
            NF(Fs), null === (Ds = tg) || void 0 === Ds || Ds.newGame();
            const zs = function(ss, Ms) {
              var qs, Ps;
              const {
                session: as
              } = ss, Ys = void 0 === as ? ss.joinOptions.lobbyName : as.lobbyName;
              return {
                endpoint: ss.endpoint,
                game: null !== (qs = null === as || void 0 === as ? void 0 : as.gameNameWithVariation) && void 0 !== qs ? qs : ss.roomName,
                lobby: String(null !== Ys && void 0 !== Ys ? Ys : null),
                sessionId: Ms,
                postCookies: null !== (Ps = ss.postCookies) && void 0 !== Ps ? Ps : null
              }
            }(ss, Fs.seat.sessionId);
            gv.set(Fs, zs), ra(zs);
            const ds = performance.now(),
              os = {
                conn: Fs.conn,
                rejoin: Ys,
                game: null !== (ts = null === (Gs = ss.session) || void 0 === Gs ? void 0 : Gs.gameNameWithVariation) && void 0 !== ts ? ts : "",
                joinedAt: ds,
                rejoinedAt: vs ? ds : null,
                overflow: null
              };
            Bv = os,
              function(ss, Ms) {
                Zz();
                const qs = {
                  endpoint: Ms,
                  roomId: ss.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new dP({
                    reconnect: (ss, Ms, Ps) => async function(ss, Ms, qs, Ps) {
                      const {
                        roomId: as,
                        roomToken: Ys
                      } = Qz(ss, Ms), bs = sg;
                      if (null === bs || bs.isStopped || UF) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: gs
                      } = await lF(EF(), qs), vs = {
                        ...bz,
                        attachSocket: Ms => Ov !== ss || 0 === ss.heldConn ? (Ms.close(), null) : oz(Ms, ss.endpoint, !0)
                      };
                      return gs(vs, ss.endpoint, as, Ys, {
                        signal: qs,
                        onAttached: Ps
                      })
                    }(qs, ss, Ms, Ps),
                    releaseSeat: ss => {
                      !async function(ss, Ms) {
                        const {
                          roomId: qs,
                          roomToken: Ps
                        } = Qz(ss, Ms);
                        try {
                          const {
                            leaveHeldSeat: Ms
                          } = await EF();
                          await Ms(ss.endpoint, qs, Ps)
                        } catch (as) {
                          console.warn(`${cb} the held seat of a game left while it reconnected couldn't be released`, as)
                        }
                      }(qs, ss)
                    },
                    isLive: () => Ov === qs && null !== Bv && !UF,
                    eT: ss => {
                      Uv = ss, Gz()
                    },
                    onReconnected: ss => {
                      ! function(ss) {
                        const Ms = bv;
                        if (null !== Ms && Ms !== ss) {
                          const qs = gv.get(Ms);
                          void 0 !== qs && gv.set(ss, qs), FF === Ms && (FF = ss),
                            function(ss, Ms) {
                              Zq === ss && (Zq = Ms)
                            }(Ms, ss), Ms.detach()
                        }
                        NF(ss)
                      }(ss)
                    },
                    onGaveUp: (ss, Ms) => {
                      ! function(ss, Ms, qs) {
                        var Ps, as;
                        console.warn(`${cb} gave up reconnecting (${qs.reason}, ${qs.attempts} attempts)`, qs.lastError), (0, GP.reportReconnectGaveUp)(qs, Yg);
                        const Ys = null !== (Ps = null === (as = Bv) || void 0 === as ? void 0 : as.rejoin) && void 0 !== Ps ? Ps : null;
                        Uz(ss, "gaveUp"), VF();
                        const bs = {
                          code: ss.dropCode,
                          name: null,
                          reason: lb,
                          canReconnect: !Ms,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        Yz(bs, Ms ? null : Ys, !1, {
                          reasonKey: Ab,
                          canPlayAgain: Ms
                        })
                      }(qs, ss, Ms)
                    }
                  })
                };
                Ov = qs, null !== Jv && Jv.conn === ss.conn && qs.resume.onInitialInfo(Jv)
              }(Fs, ss.endpoint), performance.mark(TY.e), null === (Zs = rv) || void 0 === Zs || Zs.joined(), (0, Bs.E)("wasm_joined", ds), Ms.warmBeforeJoin(new Uint32Array, MP.k.Joined), setTimeout((() => {
                bv === Fs && (0, Bs.s)()
              }), 0), KF(), console.info(`${cb} joined ${ss.roomName} as ${Fs.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const Us = Wv;
            Wv = null, null !== Us && jF(os, Us.mask, Us.frames);
            const Qs = nv.get(Fs.conn);
            return nv.clear(), void 0 !== Qs && (NF(null), az(Fs.conn, Qs.code, Qs.reason)), Fs
          } finally {
            var Us;
            null === as || void 0 === as || as.removeEventListener("abort", os), vv === Xs && hF(bv, null), (null === (Us = Ev) || void 0 === Us ? void 0 : Us.join) === Xs && (Ev = null)
          }
        }(ss.target, {
          signal: gs,
          rejoin: as(ss.target),
          early: Fs,
          pageReady: bs
        });
        return ds = !0, {
          kind: "joined",
          game: Ks
        }
      } catch (ns) {
        if (ns instanceof DOMException && "AbortError" === ns.name || vs()) return {
          kind: "PM"
        };
        if (UF) return {
          kind: "stopped"
        };
        if (Hv && (Hv = !1, await Ys().catch((ss => {
            console.warn(`${cb} the cached traffic code could not be dropped`, ss)
          }))), null === await Fg) return {
          kind: "stopped"
        };
        if (ns instanceof dM.e) return qs(ns, performance.now() - os), {
          kind: "failed",
          error: ns,
          reloading: !1
        };
        const ss = ns instanceof PM.b && ns.code === Ps.b.wasmClientNotAllowed.code,
          Ms = ns instanceof PM.b && ns.code === Ps.b.outdatedVersion.code,
          as = () => null === bv,
          bs = await yX({
            site: GP.JOIN_SITE,
            error: ns,
            outdated: Ms
          }, (() => {
            ss && (0, CM.F)(), qs(ns, performance.now() - os)
          }), {
            stillWanted: as
          });
        return {
          kind: "failed",
          error: ns,
          reloading: bs
        }
      } finally {
        var Ks;
        ds || Xs.end(), DY.d.releaseHold(zs);
        const ss = null === (Ks = Fs) || void 0 === Ks ? void 0 : Ks.release();
        ss && (0, GP.reportUnusedSeat)(ss, Yg)
      }
    }

    function xF(ss, Ms) {
      return ss.stack = Ms.stack, ss
    }

    function LF(ss) {
      return ss.session ? ig.forJoin(ss.session.gameNameWithVariation) : Promise.resolve()
    }

    function TF(ss, Ms) {
      ig.ahead(ss, Ms)
    }

    function lF(ss, Ms) {
      return (0, jM.r)(Ms), new Promise(((qs, Ps) => {
        const as = () => {
          Ps((0, jM.f)(Ms))
        };
        Ms.addEventListener("abort", as, {
          once: !0
        }), ss.then((ss => {
          Ms.removeEventListener("abort", as), qs(ss)
        }), (ss => {
          Ms.removeEventListener("abort", as), Ps(ss)
        }))
      }))
    }

    function AF() {
      fF(null)
    }

    function fF(ss) {
      var Ms, qs, Ps;
      (FX(null === ss ? "left" : "replaced"), function() {
        const ss = Ov;
        null !== ss && Uz(ss, "left")
      }(), null === og || og.left) || (og.left = !0, null === (Ps = (0, hs.k)()) || void 0 === Ps || Ps.socketLeft(), (0, ds.s)({
        websocketUrl: null
      }));
      vv && (0, jM.i)(vv, new DOMException("the join was left", "AbortError")), VF(null !== ss), null === (Ms = Lg) || void 0 === Ms || Ms.leave();
      const as = bv;
      null !== ss && DY.d.setGame(ss.game), hF(null, null !== (qs = null === ss || void 0 === ss ? void 0 : ss.controller) && void 0 !== qs ? qs : null), null === as || void 0 === as || as.leave(), null === ss && (CF = !0, eF()), uF(0), (0, uM.g)()
    }

    function RF() {
      return null !== sg && 0 !== (sg.headerWord(Aq.E.LoadSteps) & Aq.S.PlayerBound) && JX() && !oF.isShown()
    }

    function yF() {
      return performance.now() - cv >= YP.g
    }
    let CF = !1;

    function eF() {
      const ss = sg;
      !CF || wg || tF || (CF = !1, UF || null === ss || ss.isStopped || ss.releaseLeftGame())
    }

    function hF(ss, Ms) {
      null !== Ms && Ms !== vv && (BF = document.hidden), null === ss ? OF.end() : null === bv && OF.join(RF), bv = ss, vv = Ms, zF.joined(ss), null === bv && null === vv || (CF = !1), null === bv && null === vv && DY.d.setGame(void 0)
    }

    function NF(ss) {
      hF(ss, vv)
    }

    function uF(ss) {
      const Ms = sg;
      return null !== hb && !UF && null !== Ms && !Ms.isStopped && (!!hb(PM.g, 0, (0, PM.A)(ss)) && (mg = !0, 0 === ss || wg || YX(Ms, !1, "all"), !0))
    }

    function VF() {
      var ss, Ms;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, cP.h)();
      const qs = null !== (ss = null === (Ms = Bv) || void 0 === Ms ? void 0 : Ms.overflow) && void 0 !== ss ? ss : null;
      Bv = null, null !== qs && (0, GP.reportEventOverflow)(qs, Yg)
    }

    function wF() {
      null !== bv || null !== vv ? AF() : Bz()
    }

    function rF(ss, Ms) {
      console.warn(`${cb} the event buffer refused records in ${Ms} frames (categories ${ss})`), UF || (null !== Bv ? jF(Bv, ss, Ms) : null !== vv && function(ss, Ms, qs) {
        var Ps;
        const as = function(ss, Ms) {
          return null === ss ? "drop" : ss.activated ? "keep" : 0 !== (Ms & Aq.s.NetSession) ? "fail" : "drop"
        }((null === (Ps = Ev) || void 0 === Ps ? void 0 : Ps.join) === ss ? Ev : null, Ms);
        "keep" === as ? Wv = {
          mask: Ms,
          frames: qs
        } : "fail" === as && (0, jM.i)(ss, new Error("the join's net session was lost to an event overflow"))
      }(vv, ss, Ms))
    }

    function jF(ss, Ms, qs) {
      const Ps = ss.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      Ps.frames += qs, Ps.acks++, Ps.mask |= Ms;
      const as = function(ss, Ms, qs) {
        if (0 === (ss & Aq.s.NetSession)) return "none";
        const Ps = null !== Ms.rejoinedAt && qs - Ms.rejoinedAt < ya;
        return null === Ms.rejoin || Ps ? "fail" : "rejoin"
      }(Ms, ss, performance.now());
      "none" !== as && queueMicrotask((() => {
        if (Bv !== ss) return;
        const Ms = "rejoin" === as && yF();
        Ps.outcome = Ms ? "rejoined" : "failed", Yz(function(ss, Ms) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: ss,
            automaticallyReconnect: Ms,
            requiresRefresh: !1
          }
        }(null !== ss.rejoin, Ms), ss.rejoin, Ms), AF(), Ms && (Qv = performance.now())
      }))
    }

    function mF() {
      DF && function(ss, Ms) {
        let {
          mesh: qs,
          worldgen: Ps,
          modelPool: as
        } = ss;
        "landingPage" === Ms ? (null === qs || void 0 === qs || qs.stopWorkers(), null === Ps || void 0 === Ps || Ps.stopWorker(), null === as || void 0 === as || as.stopWorkers()) : ((0, BM.k)(Ms) || "inGame" === Ms) && (null === qs || void 0 === qs || qs.restartWorkers(), null === as || void 0 === as || as.startWorkers())
      }({
        mesh: tg,
        worldgen: Og,
        modelPool: pg
      }, BM.d.get("gameState"))
    }

    function sz(ss) {
      tF = ss, GF && Mz(GF, ss), eF()
    }

    function Mz(ss, Ms) {
      ss.style.visibility = Ms ? "visible" : "hidden"
    }

    function qz(ss) {
      var Ms;
      const qs = ss.roomName,
        Ps = null !== (Ms = ss.joinOptions.lobbyName) && void 0 !== Ms ? Ms : null;
      return () => {
        IF(qs, Ps)
      }
    }

    function Pz() {
      return qs.e(134).then((() => qs(57464))).then((ss => {
        let {
          invalidateGuestTrafficCode: Ms
        } = ss;
        return Ms()
      })).catch((ss => {
        console.warn(`${cb} the cached traffic code could not be dropped`, ss)
      }))
    }

    function az(ss, Ms, qs) {
      var as, Ys, bs;
      let gs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (UF) return;
      if ((null === (as = Bv) || void 0 === as ? void 0 : as.conn) !== ss) return void(null !== vv && nv.set(ss, {
        code: Ms,
        reason: qs
      }));
      FX("lost");
      const vs = (null === (Ys = FF) || void 0 === Ys ? void 0 : Ys.conn) !== ss,
        {
          rejoin: Fs,
          game: zs,
          joinedAt: Xs
        } = Bv;
      VF(), Zz();
      const ds = (0, qM.d)(Ms, (0, ha.g)(ss));
      if (console.info(`${cb} the game's connection closed with code ${Ms} (${null!==(bs=ds.name)&&void 0!==bs?bs:"unrecognised"})`), Ms === Ps.b.gameOrPluginKick.code || gs || (0, GP.reportDisconnect)(ds, Yg, {
          closeReason: qs,
          sinceJoinedMs: performance.now() - Xs,
          game: zs
        }), ds.requiresRefresh) {
        const ss = "outdatedVersion" === ds.name,
          qs = new Error(`the game's connection closed with code ${Ms}`),
          Ps = () => null === Bv && null === vv;
        return void yX({
          site: GP.JOIN_SITE,
          error: qs,
          outdated: ss
        }, (() => {
          Ps() && Yz(ds, null, !1)
        }), {
          stillWanted: Ps
        })
      }
      const os = ds.canReconnect ? Fs : null,
        Bs = null !== os && (ds.automaticallyReconnect || vs && BF && "inactivity" === ds.name) && yF();
      Yz(ds, os, Bs)
    }

    function Yz(ss, Ms, qs) {
      var Ps;
      let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (ZF) return;
      DY.d.unwantedLeave(qs && null !== Ms && 0 === pv.size), null === (Ps = Sv) || void 0 === Ps || Ps.abort();
      const Ys = new AbortController;
      Sv = Ys;
      const bs = null === Ms ? null : () => {
        Ys.signal.aborted || (Ys.abort(), Ms())
      };
      if (qs && null !== bs) {
        cv = performance.now();
        const ss = new Qq.b(YP.c, (() => {
          cv = performance.now(), bs()
        }));
        Ys.signal.addEventListener("abort", (() => {
          ss.stop()
        }))
      }
      const gs = {
        code: ss.code,
        name: ss.name,
        reason: ss.reason,
        reasonKey: as.reasonKey,
        reconnect: bs,
        reconnecting: qs,
        requiresRefresh: ss.requiresRefresh,
        canPlayAgain: as.canPlayAgain
      };
      if (pv.size > 0)
        for (const Fs of [...pv]) try {
          Fs(gs)
        } catch (vs) {
          console.error(`${cb} an unwanted-leave listener threw`, vs)
        } else HM((0, EM.h)(ss, null !== bs, qs), Ys.signal).then((Ms => {
          Ms && (null !== bs ? bs() : ss.requiresRefresh && (0, oM.j)())
        }))
    }
    const bz = {
      attachSocket: ss => oz(ss),
      onConnection: ss => (Iv.add(ss), () => {
        Iv.delete(ss)
      }),
      sendRaw: (ss, Ms) => {
        const qs = og;
        return null !== qs && qs.conn === ss && tX(qs, Ms)
      },
      leaveRoom: uF,
      closeSocket: ss => {
        var Ms;
        (null === (Ms = og) || void 0 === Ms ? void 0 : Ms.conn) === ss && Bz()
      },
      flushNet: Oz
    };

    function gz(ss) {
      var Ms;
      let {
        aux: qs,
        payload: Ps
      } = ss;
      null === (Ms = sg) || void 0 === Ms || Ms.queueOptions(qs, Ps)
    }

    function vz(ss, Ms) {
      gz(function(ss, Ms) {
        return xY = ss ? {
          preventMovement: Ms
        } : null, ss ? LY(Ms) : {
          aux: lq.sc.AdEnd,
          payload: kY
        }
      }(ss, Ms))
    }

    function Fz(ss) {
      var Ms;
      Pv = ss, null === (Ms = sg) || void 0 === Ms || Ms.setUiPrefs(ss)
    }

    function zz(ss, Ms) {
      ag.setMaster(ss, Ms)
    }

    function Xz(ss) {
      var Ms;
      av = ss, null === (Ms = sg) || void 0 === Ms || Ms.setEnvPrefs(ss)
    }

    function dz(ss) {
      var Ms;
      Yv = ss, null === (Ms = sg) || void 0 === Ms || Ms.setLookPrefs(ss)
    }

    function oz(ss) {
      var Ms;
      let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(ss.url).origin,
        Ps = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (ss.readyState === WebSocket.CLOSING || ss.readyState === WebSocket.CLOSED) return console.warn(`${cb} a closing or closed socket can't be attached`), null;
      const as = sg;
      if (!as || as.isStopped) return console.warn(`${cb} no core is running to attach a socket to`), ss.close(), null;
      if (null === (0, hs.k)()) return console.warn(`${cb} the game has not started to attach a socket to`), ss.close(), null;
      if (Rg > lq.z) return console.warn(`${cb} this core has attached all the sockets it can; reload to play on`), ss.close(), null;
      if (mg && !wg && (YX(as, !1, "all"), as.isStopped || UF)) return ss.close(), null;
      Bz();
      const Ys = Rg++;
      if (!Sz(as, "open", Ys, Ps ? lq.pc.Resume : 0)) return ss.close(), null;
      Ps || NM.d.reset(), Ev = null === vv ? null : {
        join: vv,
        conn: Ys,
        activated: !1
      }, ss.binaryType = "arraybuffer";
      const bs = new oP.b((() => {
          ! function(ss, Ms) {
            if (og !== Ms || ss.isStopped || null === Dz(Ms, Lb)) return;
            Ms.detach(), og = null, iz(ss, Ms, Lb, "", !0), Ms.ws.close()
          }(as, gs)
        })),
        gs = {
          ws: ss,
          conn: Ys,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: Ps,
          token: null,
          detach: () => {
            bs.dispose(), ss.removeEventListener("message", vs), ss.removeEventListener("open", Fs), ss.removeEventListener("close", zs)
          }
        },
        vs = ss => {
          if (ss.data instanceof ArrayBuffer) {
            var Ms;
            const qs = new Uint8Array(ss.data);
            bs.heard(), gs.token = null !== (Ms = (0, BP.b)(qs)) && void 0 !== Ms ? Ms : gs.token,
              function(ss, Ms, qs) {
                kX(ss, (() => {
                  ss.rings.net.writeFrame(Ms, qs) || ss.crash(MP.o, `a socket frame of ${qs.byteLength} bytes did not fit the net-in ring`)
                }));
                const Ps = ss.rings.net.cursor >= xb;
                !AX() && (Ps || ss.netWrittenSinceFrame >= kb) && YX(ss, !1, document.hidden ? "all" : "budget");
                RX(ss)
              }(as, Ys, qs)
          }
        },
        Fs = () => {
          Ps || (0, Bs.E)("wasm_socket_open", performance.now());
          for (const Ms of gs.pending.splice(0)) ss.send(Ms);
          gs.pendingBytes = 0
        },
        zs = ss => {
          if (og === gs && as.rings.net.cursor > 0 && YX(as, !1, "all"), og === gs) {
            if (gs.detach(), og = null, iz(as, gs, ss.code, ss.reason) || Jz(as, gs)) return;
            Sz(as, "close", Ys), tz(Ys, gs.left), az(Ys, ss.code, ss.reason)
          }
        };
      return ss.addEventListener("message", vs), ss.addEventListener("open", Fs), ss.addEventListener("close", zs), og = gs, null === (Ms = (0, hs.k)()) || void 0 === Ms || Ms.socketAttached(Ys), (0, ds.s)({
        websocketUrl: qs
      }), Ys
    }

    function Bz() {
      const ss = og;
      if (!ss) return;
      const Ms = sg,
        qs = ss.resume;
      qs && (Oz(), og !== ss) || (og = null, ss.detach(), ss.ws.close(), null !== Ms && (Jz(Ms, ss) || qs && iz(Ms, ss, Tb)) || (null !== Ms && Sz(Ms, "close", ss.conn), tz(ss.conn, ss.left)))
    }

    function Oz() {
      const ss = sg;
      null !== ss && !ss.isStopped && !UF && !wg && ss.rings.net.cursor > 0 && YX(ss, !1, "all")
    }

    function Jz(ss, Ms) {
      var qs;
      if (!Ms.resume) return !1;
      const Ps = Ov;
      return null !== Ps && null !== Ms.token && "" !== Ms.token && (Ps.pendingHold = {
        conn: Ms.conn,
        token: `${Ps.roomId}:${Ms.token}`
      }), Sz(ss, "close", Ms.conn), null === (qs = (0, hs.k)()) || void 0 === qs || qs.socketDetached(Ms.conn), !0
    }

    function iz(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Ys = Dz(Ms, qs);
      if (null === Ys) return !1;
      const {
        fb: bs,
        token: gs,
        game: vs,
        joinedAt: Fs
      } = Ys;
      if (!Sz(ss, "close", Ms.conn, lq.E.Held)) return !0;
      console.warn(`${cb} the game's connection ${as?"went silent":`dropped with code ${qs}`}, holding it`);
      const zs = {
        closeReason: Ps,
        sinceJoinedMs: performance.now() - Fs,
        game: vs
      };
      return (0, GP.reportDisconnect)((0, qM.d)(qs), Yg, zs, as ? "silent" : void 0), bs.heldConn = Ms.conn, bs.dropCode = qs, bs.pendingHold = {
        conn: Ms.conn,
        token: `${bs.roomId}:${gs}`
      }, wg || YX(ss, !1, "all"), !0
    }

    function Dz(ss, Ms) {
      const qs = Ov,
        as = Bv,
        Ys = ss.token;
      return null === qs || null === as || UF || ss.left || as.conn !== ss.conn || null === Ys || "" === Ys ? null : (0, Ps.i)(Ms) && qs.resume.canHoldSeat() ? {
        fb: qs,
        token: Ys,
        game: as.game,
        joinedAt: as.joinedAt
      } : null
    }

    function tz(ss, Ms) {
      var qs;
      null === (qs = (0, hs.k)()) || void 0 === qs || qs.closeGame(ss), (0, IY.e)().close(ss), Ms || (0, ds.s)({
        websocketUrl: null
      })
    }

    function Gz() {
      const ss = Uv;
      if (null === ss) return;
      const Ms = (0, hs.k)();
      UF || null === Ms || Ms.eT(ss) ? Uv = null : performance.now() - sv.pause >= Rb && (sv.pause = performance.now(), console.warn(`${cb} the cmd ring had no room for SetPaused(${ss}): written before the next frame`))
    }

    function Zz() {
      const ss = Ov;
      Ov = null, null === ss || void 0 === ss || ss.resume.dispose()
    }

    function Uz(ss, Ms) {
      var qs, Ps;
      const {
        heldConn: as
      } = ss, Ys = ss.resume.resumingConn;
      ss.heldConn = 0, ss.pendingHold = null, Ov === ss && (Ov = null), "left" === Ms ? ss.resume.leave() : ss.resume.dispose(), 0 === Zv || (null === (qs = og) || void 0 === qs ? void 0 : qs.conn) !== Zv || "left" === Ms && (null === (Ps = bv) || void 0 === Ps ? void 0 : Ps.conn) === Zv || cz(Zv), "gaveUp" === Ms && 0 !== Ys && cz(Ys), 0 !== as && "refused" !== Ms && (console.info(`${cb} the game held through its drop ${"left"===Ms?"was left":"is given up"}`), null === sg || sg.isStopped || Sz(sg, "close", as), tz(as, !1))
    }

    function Qz(ss, Ms) {
      const qs = Ms.indexOf(":");
      return {
        roomId: qs < 0 ? ss.roomId : Ms.slice(0, qs),
        roomToken: Ms.slice(qs + 1)
      }
    }

    function Wz(ss) {
      (0, Jq.logClientMeasurement)("join_preload", ss, {
        client: "wasm"
      })
    }

    function Ez(ss) {
      var Ms;
      Jv = ss;
      const qs = ss.replayOffer && Gv !== ss.conn;
      tv = qs ? ss.conn : 0, iv = qs || Dv.has(ss.conn) ? 0 : ss.conn, xs.admitted(), ss.conn === Zv && (Zv = 0);
      const Ps = Ov;
      null !== Ps && (null === (Ms = Bv) || void 0 === Ms ? void 0 : Ms.conn) === ss.conn && Ps.resume.onInitialInfo(ss)
    }

    function cz(ss) {
      var Ms;
      const qs = og;
      (null === qs || void 0 === qs ? void 0 : qs.conn) === ss && (qs.left = !0, null === (Ms = (0, hs.k)()) || void 0 === Ms || Ms.socketLeft(), (0, ds.s)({
        websocketUrl: null
      }), uF(ss) ? setTimeout((() => {
        og === qs && Bz()
      }), PM.d) : Bz())
    }

    function Sz(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        as = !1;
      return kX(ss, (() => {
        const {
          net: Ys
        } = ss.rings;
        as = "open" === Ms ? Ys.writeOpen(qs, Ps) : Ys.writeClose(qs, Ps), as || ss.crash(MP.o, `a socket ${Ms} did not fit the net-in ring`)
      })), as
    }

    function pz(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const as = "noContext" === Ms ? "noContext" : "blockedAfterLoss" === Ms ? "graphicsLost" : ss;
      (0, GP.showUnsupported)(as, "unsupported", qs, {
        ...Ps,
        decline: Ms
      })
    }
    const Hz = 1500;

    function Kz(ss) {
      return (0, mq.p)(ss) && nz(ss)
    }

    function nz(ss) {
      return 1 === ss.missing.length && ss.missing[0] === mq.d
    }
    const Iz = "wasmNoContextWaited";

    function kz(ss, Ms) {
      const qs = nz(ss),
        Ps = qs ? (0, mq.gb)() : "",
        as = Ms || (0, mq._)(Ps) ? "blockedAfterLoss" : qs ? "noContext" : "unsupported",
        Ys = `No WebGPU or WebGL2, and WebGL1 lacks ${ss.missing.join(", ")}`;
      return {
        decline: as,
        detail: "" === Ps ? Ys : `${Ys}; ${Ps}`,
        details: {
          missing: ss.missing.join(",")
        },
        retries: "unsupported" !== as && DF
      }
    }

    function xz(ss) {
      console.warn(`${cb} ${ss}: reloading once more onto the wasm client`), (0, SY.s)(), (0, GP.flushCrashReports)(oM.d).then(oM.j, oM.j)
    }

    function Lz() {
      return DF && "address" !== CM.z.reason
    }

    function Tz(ss, Ms, qs, Ps) {
      return Av(ss, Ms, qs, Ps)
    }

    function lz() {
      null === yv || null === sg || sg.isStopped || UF || null !== Kg || null === hb || (Kg = yv(hb, Rz, yz().follow))
    }

    function Az() {
      var ss, Ms, qs;
      return null !== (ss = null === (Ms = qg) || void 0 === Ms || null === (qs = Ms.textures) || void 0 === qs ? void 0 : qs.files()) && void 0 !== ss ? ss : null
    }

    function fz(ss) {
      yz().follow((Ms => {
        null !== Ms && Promise.all([Promise.all([qs.e(256), qs.e(59)]).then((() => qs(57519))), (0, SY.P)()]).then((ss => {
          let [{
            followPagePackFiles: qs
          }, Ps] = ss;
          const as = null === Ps || (0, mq.p)(Ps) ? "webgl" : Ps.backend;
          qs(Ms, iY.h, as, (ss => {
            iY.h.setPageFiles(ss)
          }), Rz)
        }), (Ms => {
          console.warn(`${cb} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Ms), ss()
        }))
      }))
    }

    function Rz(ss, Ms) {
      console.warn(`${cb} ${ss}`, Ms)
    }

    function yz() {
      return Mg ??= new eY({
        load: ss => Promise.all([qs.e(256), qs.e(74)]).then((() => qs(57524))).then((Ms => {
          let {
            startPageTexturePackFeed: qs
          } = Ms;
          return qs(Rz, ss)
        })),
        store: oq.f,
        mz: ss => {
          Fg.then((() => {
            (0, GP.reportTexturePackFeedLoadFailure)(ss, Yg)
          }))
        }
      }), Mg
    }
    const Cz = ss => yz().follow(ss);

    function ez() {
      return yz().loaded()
    }
    const hz = function(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          as = 0;
        return async function(Ys, bs) {
          let gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const vs = ++as,
            Fs = Ps() + Ms,
            zs = await
          function(ss, Ms) {
            let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((Ps => {
              const as = setTimeout((() => {
                Ps(null), ss.then((ss => {
                  null !== ss && (ss.joinedWithout(), qs(ss))
                }))
              }), Ms);
              ss.then((ss => {
                clearTimeout(as), Ps(ss)
              }))
            }))
          }(ss(Ys), Ms, (ss => {
            vs === as && gs() && bs(ss, Ps() + Ms).catch((ss => {
              qs("the texture pack step after the join failed", ss)
            }))
          }));
          return null === zs ? null : bs(zs, Fs)
        }
      }((ss => (0, IM.o)(ss) ? yz().request() : yz().forJoin()), CY.e, Rz),
      Nz = function(ss, Ms) {
        let qs = !1;
        return {
          setGamePackConfirm: ss => {
            qs = null !== ss, Ms(ss)
          },
          packStep: (Ms, Ps, as) => ss(Ms, Ps, (() => qs && as()))
        }
      }(hz, (ss => {
        yz().setGamePackConfirm(ss)
      }));

    function uz(ss) {
      Nz.setGamePackConfirm(ss)
    }

    function Vz() {
      if (UF || null !== uv || null === Cv || null === Nv) return;
      const {
        backend: ss,
        canvas: Ms,
        fallbackReason: qs,
        adapterVendor: Ps
      } = Nv, as = Cv;
      Cv = null;
      try {
        uv = as({
          backend: ss,
          canvas: Ms,
          fallbackReason: qs,
          adapterVendor: Ps,
          joinedGame: () => UF ? null : bv,
          canSend: () => !UF && null !== bv && bv.conn === iv,
          inGame: rz,
          shaderPackReach: () => {
            var ss, Ms;
            return null !== (ss = null === (Ms = Lg) || void 0 === Ms ? void 0 : Ms.reachInJoinedGame()) && void 0 !== ss ? ss : null
          },
          uO: () => ng,
          msaa: () => hv > 1,
          writeCmd: (ss, Ms, qs) => null !== hb && hb(ss, Ms, qs),
          takeFailedMeshJobs: () => {
            var ss, Ms;
            return null !== (ss = null === (Ms = tg) || void 0 === Ms ? void 0 : Ms.takeFailedMeshJobs()) && void 0 !== ss ? ss : 0
          },
          readLoadCounts: ss => {
            var Ms, qs;
            return null !== (Ms = null === (qs = sg) || void 0 === qs ? void 0 : qs.readLoadCounts(ss)) && void 0 !== Ms && Ms
          },
          mainStalled: (ss, Ms, qs, Ps) => {
            (0, GP.reportMainStall)(ss, Ms, qs, Ps, Yg)
          },
          pT: ss => {
            var Ms, qs, Ps;
            return null !== (Ms = null === (qs = Tv) || void 0 === qs || null === (Ps = qs.pT) || void 0 === Ps ? void 0 : Ps.call(qs, ss)) && void 0 !== Ms ? Ms : -1
          }
        })
      } catch (Ys) {
        console.error(`${cb} the frame telemetry didn't start`, Ys)
      }
    }

    function wz(ss, Ms) {
      try {
        var qs, Ps, as;
        const Ys = kv && null !== (qs = null === (Ps = sg) || void 0 === Ps || null === (as = Ps.lastHeader) || void 0 === as ? void 0 : as.renderPending) && void 0 !== qs ? qs : 0;
        (0, Za.e)(Ms, ss, rz() && !(null !== xY), Ys)
      } catch (Ys) {
        (0, Za.q)(), console.error(`${cb} the quality steps stopped`, Ys)
      }
    }

    function rz() {
      return null !== bv && FF === bv && !UF
    }

    function jz(ss) {
      const Ms = uv;
      uv = null;
      try {
        null === Ms || void 0 === Ms || Ms.stop()
      } catch {}
      console.error(`${cb} the frame telemetry threw: it stops`, ss)
    }

    function mz(ss) {
      var Ms, qs, Ps, as;
      if ((0, IY.e)().fire(ss), "message" === ss.type) {
        if (rg++, ss.pz === lq.$c.ERROR && null !== vv) {
          var Ys;
          const {
            text: Ms,
            dropsCache: qs
          } = (0, qM.k)((new TextDecoder).decode(ss.payload));
          Hv ||= qs, (null === (Ys = Ev) || void 0 === Ys ? void 0 : Ys.conn) === ss.conn && (Kv = Ms)
        } else if (ss.pz === Aq.$b.ResumeComplete) {
          var bs;
          Gv = ss.conn, ss.conn === tv && (tv = 0, iv = Dv.has(ss.conn) ? 0 : ss.conn), null === (bs = Ov) || void 0 === bs || bs.resume.onResumeComplete(ss.conn)
        }
        return
      }
      ss.phase === lq.G.Left ? jg = ss.conn : ss.phase === lq.G.Activated && (null === (Ms = Ev) || void 0 === Ms ? void 0 : Ms.conn) === ss.conn ? Ev.activated = !0 : ss.phase === lq.G.Resumed ? function(ss) {
        var Ms, qs;
        Zv = ss;
        const Ps = Ov;
        if (null === Ps || 0 === Ps.heldConn || (null === (Ms = og) || void 0 === Ms ? void 0 : Ms.conn) !== ss || !og.resume || null === Bv) return;
        console.info(`${cb} the game resumed on conn ${ss}, waiting for its InitialInfo`);
        const as = Ps.heldConn;
        Ps.heldConn = 0, og.resume = !1, Bv.conn = ss, (null === (qs = dv) || void 0 === qs ? void 0 : qs.conn) === as && (dv = {
          conn: ss,
          info: dv.info
        }), NM.d.apply({
          shopInfo: null,
          _shopVersion: kM.b
        })
      }(ss.conn) : ss.phase === lq.G.Held ? function(ss) {
        var Ms;
        const qs = Ov,
          Ps = null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.pendingHold) && void 0 !== Ms ? Ms : null;
        if (null !== qs && null !== Ps && Ps.conn === ss) return qs.pendingHold = null, qs.heldConn = ss, Zv = 0, console.warn(`${cb} the core holds the game, reconnecting`), void qs.resume.onDropped(Ps.token);
        if (ss === Zv) {
          Zv = 0;
          const Ms = sg;
          null === Ms || Ms.isStopped || (console.info(`${cb} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Sz(Ms, "close", ss))
        }
      }(ss.conn) : ss.phase === lq.G.Closed && (null === (qs = Ov) || void 0 === qs || null === (Ps = qs.pendingHold) || void 0 === Ps ? void 0 : Ps.conn) === ss.conn && (Ov.heldConn === ss.conn ? function(ss) {
        const Ms = ss.heldConn,
          qs = ss.dropCode;
        Uz(ss, "refused"), console.info(`${cb} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          tz(Ms, !1), az(Ms, qs, "", !0)
        }))
      }(Ov) : Ov.pendingHold = null), ss.phase !== lq.G.Held && ss.phase !== lq.G.Left && ss.phase !== lq.G.Closed || (Dv.add(ss.conn), ss.conn === iv && (iv = 0));
      const gs = Object.keys(lq.G).find((Ms => lq.G[Ms] === ss.phase)),
        vs = 0 === ss.code ? "" : ` (code ${ss.code})`;
      console.info(`${cb} conn ${ss.conn}: ${null!==gs&&void 0!==gs?gs:ss.phase}${vs}, ${rg} raw messages so far`), (null === (as = bv) || void 0 === as ? void 0 : as.conn) !== ss.conn || ss.phase !== lq.G.Left && ss.phase !== lq.G.Closed || NF(null), Xv !== ss.conn || ss.phase !== lq.G.Left && ss.phase !== lq.G.Closed || (Xv = null, null === bv && null === vv && DY.d.setGame(void 0));
      for (const zs of [...Iv]) try {
        zs(ss.conn, ss.phase, ss.code)
      } catch (Fs) {
        (0, fq.i)(Fs, `${cb} a connection listener threw`)
      }
    }
    const sX = 9e4,
      MX = 1e3;

    function qX() {
      (0, SY.s)(), iF.forget(), null === bv && null === vv || (0, xP.i)(), queueMicrotask((() => {
        try {
          ZX()
        } catch (ss) {
          console.warn(`${cb} stopping before the reload threw`, ss)
        }(0, GP.flushCrashReports)(oM.d).then(oM.j, oM.j)
      }))
    }

    function PX() {
      const ss = sg;
      null === ss || ss.isStopped || null === og || wg || !ss.hasPendingCommands() || YX(ss, !1, "budget")
    }

    function aX(ss) {
      var Ms;
      const qs = bv;
      ss.persisted || null === qs || (null === (Ms = og) || void 0 === Ms ? void 0 : Ms.conn) !== qs.conn || og.left || qs.leave()
    }

    function YX(ss, Ms, Ps) {
      let as = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Ys = wg;
      wg = !0;
      try {
        const Ys = ss.rings.net.cursor >= xb;
        Ys && "all" !== Ps && !document.hidden && WX("backlog", `a shown tab's net-in is ${ss.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(ss, Ms, Ps, as) {
          var Ys, bs, gs, vs, Fs;
          if (UF) return !1;
          if (kX(ss, gX), UF || ss.isStopped) return !1;
          iX() && Ag("modelsIn");
          Gz(), yg = performance.now(), jg = null, mg = !1, (0, es.T)(), null === (Ys = Eg) || void 0 === Ys || Ys.beforeFrame(), La(yg, ss), (0, es.K)(yg, vX), Vg = !0;
          const zs = Ms && JX();
          let Xs;
          try {
            Xs = ss.frame(yg, zs, Ps)
          } finally {
            Vg = !1
          }
          if (!Xs) return !1;
          ev.observe(null !== (bs = null === (gs = ss.lastHeader) || void 0 === gs ? void 0 : gs.chunksCancelled) && void 0 !== bs ? bs : 0);
          const ds = ss.lastFrameKind,
            os = (0, zq.e)(ds);
          (function(ss) {
            null !== sb && sb.afterFrame(performance.now(), ss)
          })(os), null === (vs = wv) || void 0 === vs || vs.frame(ss, yg, ds), null === (Fs = rv) || void 0 === Fs || Fs.frame(ss, yg), Ms && (dF = os);
          os && ((0, aq.e)(yg), gF.frame(yg), OF.end());
          if (null !== uv) try {
            uv.frameRan(ss, yg, performance.now(), ds)
          } catch (Ds) {
            jz(Ds)
          }
          "drawn" === ds && OX() && function() {
            for (const ss of [...EY]) ss()
          }();
          ss.forEachNetOut(DX);
          const Os = og;
          null !== jg && (null === Os || void 0 === Os ? void 0 : Os.conn) === jg && tX(Os, PM.j);
          BX(ss), zF.watching && function(ss) {
            const Ms = zF.frame(FF, ss.headerWord(Aq.E.LoadSteps));
            if (null === Ms) return;
            setTimeout((() => {
              bv === Ms && FF !== Ms && (0, Bs.y)()
            }), 0)
          }(ss);
          (function(ss) {
            const Ms = 0 !== (ss.headerWord(Aq.E.LoadSteps) & Aq.S.JoinPreload);
            Ms !== zv && (zv = Ms, (0, GP.setCrashAdPreload)(Ms), (0, cP.L)())
          })(ss), Ms && (! function(ss) {
            var Ms, Ps, as, Ys;
            if (null === bv || !JX()) return;
            const bs = ss.headerWord(Aq.E.LoadSteps);
            null === bF || FF === bv && !bF.frame(yg, 0 !== (bs & Aq.V.TerrainDrawn)) || (bF = null);
            if (0 === (bs & Aq.S.PlayerBound)) return;
            const gs = ss.lastHeader,
              vs = !kv || 0 === (null === gs || void 0 === gs ? void 0 : gs.renderPending);
            !MF && vs && (MF = !0, performance.mark(Ib));
            if (FF === bv) return;
            const Fs = null !== (Ms = null === gs || void 0 === gs ? void 0 : gs.firstView) && void 0 !== Ms ? Ms : lq.mb.NotYet;
            if (kv && Fs === lq.mb.NotYet) return;
            if (sF && (!0 !== (null === (Ps = (0, hs.k)()) || void 0 === Ps ? void 0 : Ps.isSessionLive) || !vs)) return;
            var zs;
            FF = bv, OF.shown(), kv && null !== Bv && (0, ea.h)(Bv.game, null !== (zs = ss.firstViewTerrainCodes()) && void 0 !== zs ? zs : []);
            const Xs = bv;
            if (setTimeout((() => {
                bv === Xs && (0, Bs.u)()
              }), 0), null === (as = Lg) || void 0 === as || as.playable(), function() {
                clearTimeout(dg), dg = setTimeout((() => {
                  rz() && TX((ss => {
                    let {
                      prefetchWorldgenWorker: Ms
                    } = ss;
                    Ms()
                  }))
                }), eb)
              }(), Uq(Xs, lX), sF) return;
            sF = !0, gF.shown(), performance.mark(TY.c), null === (Ys = rv) || void 0 === Ys || Ys.view(), (0, wP.r)("render") && Promise.all([qs.e(99), qs.e(63)]).then((() => qs(6345))).then((ss => {
              let {
                renderDebugPlayable: Ms
              } = ss;
              Ms()
            }), (ss => {
              console.warn("The render debug topic didn't load", ss)
            }));
            const ds = Math.round(performance.now()),
              os = ss.readViewQueuedPrograms();
            null !== os && (0, Bs.E)("wasm_view_links", ds, (0, is.sb)(os));
            const Os = null === YF || null === PF ? 0 : Math.max(0, PF - YF),
              Ds = null === YF ? 0 : Math.max(0, ds - YF),
              ts = kv ? ss.readFirstViewWait(Os, Ds) : null;
            null !== ts && (0, Bs.B)(ts);
            if (kv && Fs !== lq.mb.Drawn) {
              const Ms = Fs === lq.mb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: qs
                } = dX(ss);
              if (console.warn(`${cb} playable at ${ds} ms on the first view's ${Ms} backstop, ${qs}: it wasn't drawn whole in time`), (0, Bs.E)("wasm_view_backstop", ds, `${Ms}:${qs}`), "long" === Ms) {
                var Gs, Zs;
                const Ms = null !== (Gs = null === (Zs = Bv) || void 0 === Zs ? void 0 : Zs.game) && void 0 !== Gs ? Gs : "";
                bF = new LP.e((() => {
                  const {
                    cause: qs,
                    census: Ps
                  } = dX(ss);
                  (0, GP.reportFirstViewNoTerrain)(Ms, qs, Ps, Yg), (0, yM.u)("noTerrain")
                }))
              }
            } else console.info(`${cb} playable at ${ds} ms${kv?"":" (no renderer)"}`);
            setTimeout(Rv, 0), (0, VM.g)().catch((ss => {
              console.error(`${cb} item sprites didn't load, so item particles show the missing texture`, ss)
            })), vY.e.warm()
          }(ss), os && null !== bv && 0 !== (ss.headerWord(Aq.E.LoadSteps) & Aq.V.MeshLanded) && (XF = bv), (0, FY.k)(null !== bv && XF === bv && FF !== bv), (0, FY.o)(null !== bv));
          (0, MP.H)(ss, {
            worldgen: Og,
            mesh: tg
          }),
          function(ss) {
            ss.forEachEvent(la);
            for (const Ms of Ta) try {
              (0, Ka.b)(Ms)
            } catch (Ds) {
              if ((0, fq.g)(Ds)) {
                ss.crashOn(MP.h, Ds);
                break
              }
              console.error(`${Ia} an input action listener threw`, Ds)
            }
            Ta.length = 0
          }(ss), as && (0, Fq.c)();
          return !ss.isStopped
        }(ss, Ms, "all" === Ps || Ys, as)
      } finally {
        wg = Ys, Ys || (eg = performance.now(), eF())
      }
    }

    function bX(ss) {
      console.error(`${cb} a frame-start listener threw`, ss)
    }

    function gX() {
      var ss, Ms, qs, Ps;
      null === (ss = Sg) || void 0 === ss || ss.drain(hb, Nb), null === (Ms = Ig) || void 0 === Ms || Ms.drain(hb), null === (qs = kg) || void 0 === qs || qs.drain(performance.now()), fv(hb), null === (Ps = Kg) || void 0 === Ps || Ps.drain()
    }

    function vX(ss) {
      console.error(`${cb} a before-frame listener threw`, ss)
    }

    function FX(ss) {
      var Ms, qs;
      const Ps = sg;
      if (null === Ps) return;
      if (Ps.isStopped || UF || (0, SY.e)()) return void gF.shown();
      const as = gF.end(ss, performance.now());
      if (null === as) return;
      const {
        cause: Ys,
        census: bs,
        loadSteps: gs
      } = dX(Ps), vs = {
        cause: Ys,
        bound: 0 !== (gs & Aq.S.PlayerBound),
        preload: 0 !== (gs & Aq.S.JoinPreload),
        startupLoaded: JX(),
        renderPending: null !== (Ms = null === (qs = Ps.lastHeader) || void 0 === qs ? void 0 : qs.renderPending) && void 0 !== Ms ? Ms : 0,
        wait: Ps.readFirstViewWait(0, 0),
        canvasEmpty: null !== Nv && (0, TP.f)(Nv.element, Nv.canvas)
      };
      vs.bound && null === vs.wait && console.warn(`${cb} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, GP.reportFirstViewUnshown)(vF, as, vs, bs, Yg), "hidden" !== ss && "pagehide" !== ss || (0, GP.flushCrashReports)(oM.d)
    }

    function zX() {
      document.hidden ? (BF = !0, FX("hidden")) : gF.pageShown(performance.now())
    }

    function XX() {
      FX(document.hidden ? "hidden" : "pagehide")
    }

    function dX(ss) {
      const Ms = (0, hs.k)(),
        qs = (0, hs.r)(),
        Ps = null === Ms || null === qs ? null : qs.readDrawCensus(Ms.api),
        as = ss.headerWord(Aq.E.LoadSteps);
      return {
        cause: (0, LP.m)(as, Ps),
        census: Ps,
        loadSteps: as
      }
    }
    const oX = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function BX(ss) {
      var Ms;
      if (sF) return;
      if (null === PF && JX() && (PF = performance.now()), null === bv || 0 === (ss.headerWord(Aq.E.LoadSteps) & Aq.S.PlayerBound) ? YF = null : YF ??= performance.now(), null === vv && null === bv) return;
      null === PF || aF || (aF = !0, (0, Bs.E)("wasm_startup_loaded", PF));
      let qs = 0;
      null !== bv ? qs = -1 : !0 === (null === (Ms = Ev) || void 0 === Ms ? void 0 : Ms.activated) && (qs = ~Aq.V.TerrainDrawn);
      const Ps = ss.headerWord(Aq.E.LoadSteps) & qs & ~qF;
      if (0 === Ps) return;
      qF |= Ps;
      const as = performance.now();
      var Ys, bs, gs;
      0 !== (Ps & Aq.V.PlayerChunk) && (gF.playerChunk(as, document.hidden), vF = null !== (Ys = null !== (bs = null === (gs = Bv) || void 0 === gs ? void 0 : gs.game) && void 0 !== bs ? bs : Fv) && void 0 !== Ys ? Ys : "", (0, GP.warmCrashCounts)());
      for (const [vs, Fs] of Object.entries(oX)) 0 !== (Ps & Aq.V[vs]) && (0, Bs.E)(Fs, as)
    }

    function OX() {
      return kv && JX()
    }

    function JX() {
      return xg && iX()
    }

    function iX() {
      return null === Sg || Sg.startupDone
    }

    function DX(ss, Ms) {
      const qs = og;
      (null === qs || void 0 === qs ? void 0 : qs.conn) === ss ? tX(qs, Ms) : qv++
    }

    function tX(ss, Ms) {
      const {
        ws: qs
      } = ss;
      return qs.readyState === WebSocket.OPEN ? (qs.send(Ms), !0) : qs.readyState === WebSocket.CONNECTING && ss.pendingBytes + Ms.byteLength <= fb ? (ss.pending.push(Ms.slice()), ss.pendingBytes += Ms.byteLength, !0) : (qv++, !1)
    }

    function GX() {
      return null !== bv && OX()
    }

    function ZX() {
      var ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds;
      UF = !0, oF.stop(), OF.end(), (0, VY.endLookDebugTake)(), sb = null, Zz(), (0, es.Q)().unlockPointer(), (0, es.N)(null), null === (ss = cg) || void 0 === ss || ss(), cg = null, null === (Ms = (0, hs.r)()) || void 0 === Ms || Ms.followCursorAim(null), (0, Fq.I)(), (0, hs.g)(), ag.stop(), null === (qs = jv) || void 0 === qs || qs(), jv = null, null === (Ps = mv) || void 0 === Ps || Ps(), mv = null, null === (as = uv) || void 0 === as || as.stop(), uv = null, null === (Ys = Vv) || void 0 === Ys || Ys.stop(), Vv = null, (0, AP.r)(null), null === (bs = Bg) || void 0 === bs || bs(), Bg = null, null === (gs = Og) || void 0 === gs || gs.stop(), Og = null, null === (vs = tg) || void 0 === vs || vs.stop(), tg = null, null !== (Fs = qg) && void 0 !== Fs && null !== (zs = Fs.textures) && void 0 !== zs && zs.assets && (0, OY.i)(null), null === (Xs = qg) || void 0 === Xs || Xs.stop(), qg = null, Pg = null;
      const ts = Gg;
      Gg = null, ts && (ts.stop(), IX(ts)), null === (ds = Ig) || void 0 === ds || ds.dispose(), Ig = null, null === (os = kg) || void 0 === os || os.dispose(), kg = null, Sg = null, null === (Bs = Hg) || void 0 === Bs || Bs(), Hg = null, null === (Os = Wg) || void 0 === Os || Os(), Wg = null, null !== ug && (clearTimeout(ug), ug = null), null === (is = Eg) || void 0 === is || is.stop(), Eg = null, AF(), DY.d.release(), Bz();
      const Gs = Kg;
      Kg = null;
      try {
        null === Gs || void 0 === Gs || Gs.dispose()
      } catch (Zs) {
        console.warn(`${cb} the sky's images didn't release`, Zs)
      }(0, zY.g)(null), null === (Ds = jb) || void 0 === Ds || Ds.pagePreviews().endSession(null === (0, LM.t)())
    }

    function UX(ss, Ms) {
      var qs, Ps;
      const as = null !== (qs = null === (Ps = Gg) || void 0 === Ps ? void 0 : Ps.details()) && void 0 !== qs ? qs : {},
        Ys = ss.site === pb || ss.site === Hb || ss.site === GP.RENDER_RELOAD_SITE || ss.site === Kb ? ss.error instanceof WebAssembly.RuntimeError || ss.error instanceof Vq.e : !(0, mq.s)(ss.error) && (0, MP.E)(ss);
      Ys && ss.error instanceof Error && (0, LM.W)(ss.error);
      const bs = Ys || ss.site === MP.s ? (0, GP.readTrap)(ss.error) : null,
        gs = null !== bs && (0, yq.e)(bs.kind, bs.refusedBytes) ? bs.refusedBytes : 0,
        vs = (0, JP.j)(),
        Fs = null === Zg ? (0, YY.q)(function() {
          try {
            return (0, LM.A)().buffer.byteLength
          } catch {
            return 0
          }
        }(), gs, vs) : Zg.ceilingMayRefuse(gs, vs),
        zs = gs > 0 && !Fs && Lz() && !(0, SY.e)() ? (0, JP.n)() : void 0;
      var Xs;
      if (ZX(), (0, SY.e)()) return iF.releaseNow(), console.warn(`${cb} the session stopped at ${ss.site} as the page reloads`, ss.error), void((0, mq.s)(ss.error) || (null === (Xs = ss.header) || void 0 === Xs ? void 0 : Xs.lastError) === lq.M.CoreBusy || (0, GP.reportStoppedCore)(ss, Ms, bs, {
        memoryDetails: as,
        memoryStep: zs
      }));
      (0, GP.showCrash)(ss, Ms, bs, {
        memoryDetails: as,
        memoryStep: zs
      })
    }

    function QX(ss) {
      var Ms, qs;
      let {
        text: Ps,
        reload: as,
        stillBlocked: Ys
      } = ss;
      if (ZF) return;
      ZF = !0, (0, cP.Z)(), null === (Ms = Sv) || void 0 === Ms || Ms.abort(), Sv = null, DY.d.release();
      const bs = DF ? null !== (qs = Ps.cancel) && void 0 !== qs ? qs : "general:back" : null;
      !async function(ss, Ms, qs) {
        let Ps = ss;
        for (; await HM(Ps) && Ms;) {
          if (null === qs || Bq(!1) || Bq(!0)) return void(0, oM.j)();
          Ps = qs
        }
        DF && (0, oM.h)("/")
      }({
        ...Ps,
        cancel: bs
      }, as, null === Ys ? null : {
        ...Ys,
        cancel: bs
      })
    }

    function WX(ss, Ms) {
      const qs = performance.now();
      return !(qs - sv[ss] < Rb) && (sv[ss] = qs, console.warn(`${cb} ${Ms}`), !0)
    }

    function EX(ss) {
      const {
        input: Ms,
        net: qs,
        worker: Ps
      } = ss.rings, as = ss.optionsDropped, Ys = Ms.dropped + as + qs.dropped + Ps.dropped + qv;
      Ys !== Mv && WX("dropped", `${Ys} records dropped so far (input ${Ms.dropped}, options ${as}, net ${qs.dropped}, worker ${Ps.dropped}, net-out ${qv})`) && (Mv = Ys)
    }

    function cX() {
      var ss, Ms;
      const qs = (0, EP.g)();
      if (null === qs) return null;
      const Ps = (0, kP.q)(qs);
      return {
        ...Ps,
        horizontal: Math.min(Ps.horizontal, null !== (ss = null === (Ms = Gg) || void 0 === Ms ? void 0 : Ms.shedDistanceInUse()) && void 0 !== ss ? ss : 1 / 0)
      }
    }
    const SX = new WeakSet;

    function pX(ss) {
      var Ms, qs;
      return {
        samples: kv ? hv : null,
        sunShadows: ss,
        renderDistance: null !== (Ms = null === (qs = cX()) || void 0 === qs ? void 0 : qs.horizontal) && void 0 !== Ms ? Ms : null
      }
    }

    function HX(ss) {
      Fv = ss, (0, cP.L)()
    }

    function KX() {
      var ss, Ms, qs;
      const Ps = cX();
      return {
        ...null === (ss = Gg) || void 0 === ss ? void 0 : ss.pageKillSnapshot(),
        renderDistance: null !== (Ms = null === Ps || void 0 === Ps ? void 0 : Ps.horizontal) && void 0 !== Ms ? Ms : null,
        renderDistanceVertical: null !== (qs = null === Ps || void 0 === Ps ? void 0 : Ps.vertical) && void 0 !== qs ? qs : null,
        chunkCap: Ug,
        budgetBasis: Qg,
        renderBackend: (0, SY.D)(),
        adPreload: zv,
        ...(0, SP.b)(Fv)
      }
    }

    function nX() {
      var ss, Ms, qs, Ps;
      if (null === Gg) return {};
      const as = null !== (ss = null === (Ms = Nv) || void 0 === Ms ? void 0 : Ms.canvas) && void 0 !== ss ? ss : null;
      return {
        ...Gg.pageKillSnapshot(),
        renderBackend: (0, SY.D)(),
        canvasW: null !== (qs = null === as || void 0 === as ? void 0 : as.width) && void 0 !== qs ? qs : null,
        canvasH: null !== (Ps = null === as || void 0 === as ? void 0 : as.height) && void 0 !== Ps ? Ps : null,
        canvasMP: null === as ? null : Math.round(as.width * as.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === as ? null : hv
      }
    }

    function IX(ss) {
      var Ms;
      console.info(`${cb} wasm memory at the session's end`, ss.details());
      const {
        wasmMainMiB: qs,
        wasmWorkersMiB: Ps,
        peakStoredChunks: as
      } = ss.pageKillSnapshot(), Ys = navigator.deviceMemory;
      (0, Jq.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: qs,
        wasmWorkersMiB: Ps,
        peakStoredChunks: as
      }, {
        client: "wasm",
        renderBackend: null !== (Ms = (0, SY.D)()) && void 0 !== Ms ? Ms : "none",
        os: (0, pP.getOperatingSystem)(),
        deviceMemory: String(null !== Ys && void 0 !== Ys ? Ys : "unreported")
      })
    }

    function kX(ss, Ms) {
      if (!ss.isStopped) try {
        Ms()
      } catch (qs) {
        ss.crash(MP.w, qs)
      }
    }

    function xX() {
      return Jg ??= qs.e(91).then((() => qs(57529))).catch((ss => {
        throw Jg = null, ss
      })), Jg
    }
    async function LX() {
      const {
        createWorldgenWorker: ss,
        worldgenWorkerReady: Ms
      } = await xX();
      return await Ms(), ss
    }

    function TX(ss) {
      var Ms;
      null === (Ms = Jg) || void 0 === Ms || Ms.then(ss, (() => {}))
    }
    const lX = {
      joined: () => bv,
      halted: () => UF
    };

    function AX() {
      return performance.now() - Math.max(eg, hg) >= yb
    }

    function fX(ss) {
      const Ms = document.hidden || Ng ? "all" : "budget";
      Ng = !0;
      const qs = YX(ss, !1, Ms);
      var Ps;
      qs && (EX(ss), null === (Ps = Gg) || void 0 === Ps || Ps.afterFrame());
      return qs
    }

    function RX(ss) {
      ss.isStopped || 0 === ss.rings.net.cursor || AX() && !fX(ss) || ss.rings.net.cursor > 0 && performance.now() - hg >= yb / 2 && function(ss) {
        ug ??= setTimeout((() => {
          ug = null, RX(ss)
        }), yb)
      }(ss)
    }

    function yX(ss, Ms) {
      return async function(ss, Ms, qs) {
        let {
          stop: Ps,
          stillWanted: as,
          beforeReload: Ys
        } = qs;
        const bs = await (0, Ca.n)(ss, {
          stillWanted: as,
          beforeReload: async () => {
            Ps(), await Promise.all([(0, GP.flushCrashReports)(oM.d), null === Ys || void 0 === Ys ? void 0 : Ys()])
          },
          reload: oM.j
        });
        return bs || Ms(), bs
      }(ss, Ms, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: ZX
      })
    }
    let CX = !1;

    function eX() {
      return CX = !0, async function(ss, Ms, Ps) {
        const {
          gamePackSource: as
        } = await qs.e(135).then((() => qs(44394)));
        await Nz.packStep(ss, ((qs, Ys) => qs.packForGame(ss, as(Ms), Ys, Ps)), Ps)
      }(...arguments)
    }

    function hX(ss) {
      ! function(ss, Ms) {
        ss((ss => {
          null === ss || void 0 === ss || ss.subscribe((ss => {
            let {
              pack: qs,
              gameSource: Ps
            } = ss;
            Ms(null === Ps || null === qs ? null : {
              pack: qs,
              source: "" === Ps ? null : Ps
            })
          }))
        }))
      }(Cz, ss)
    }
    let NX = !1,
      uX = null,
      VX = !1,
      wX = !1;

    function rX() {
      var ss;
      NX || (NX = !0, SM = (ss, Ms) => (0, DM.B)(tM.f.get().getCurrentLanguageCode(), ss, Ms), HF("play", XM), (0, ds.p)(new zd), gs.gameBridge.attach(MM), Pd().catch((() => {})), (0, hs.u)((ss => {
        UM(ss.setTextHost)
      })), ss = sd, pv.add(ss), function(ss) {
        for (const Ms of Tg) ss(Ms);
        lg.add(ss)
      }((ss => {
        mX(jX[ss])
      })))
    }
    const jX = {
      booted: Ys.h.INITIALISE_NOA,
      texturesIn: Ys.h.REGISTRATION,
      modelsIn: Ys.h.SETUP_LIFEFORMS
    };

    function mX(ss) {
      vs.l.ez("matchmakeAndPlayStepCompleted", {
        step: ss,
        totalSubSteps: 1
      })
    }

    function sd(ss) {
      if (!VX) return;
      const {
        gameNameWithVariation: Ms,
        lobbyName: qs
      } = (0, ds.e)();
      if (ss.code === Ps.b.serverUpdating.code && !(0, ds.k)()) return (new zd).leaveLive(), void qd(Ms, qs);
      As.e.leftGame(Ms, ss.code), vs.l.ez("unwantedLeftGame", {
        reason: Md(ss),
        requiresRefresh: ss.requiresRefresh,
        canReconnect: null !== ss.reconnect,
        automaticallyReconnect: ss.reconnecting,
        canPlayAgain: ss.canPlayAgain,
        gameNameWithVariation: Ms,
        lobbyName: qs
      }), (new zd).leaveLive()
    }

    function Md(ss) {
      return null !== ss.reasonKey ? {
        translationKey: ss.reasonKey
      } : "gameOrPluginKick" === ss.name ? (0, KM.d)(ss.reason) : `You have disconnected from the server.\n${ss.reason}`
    }

    function qd(ss, Ms) {
      var Ps;
      Ps = (0, Fs.D)(ss, Ms), Promise.resolve().then((() => qs(1855))).then((ss => {
        let {
          navigatePreserveSearch: Ms
        } = ss;
        Ms(Ps)
      })).catch((ss => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", ss), (0, oM.h)(Ps)
      }))
    }

    function Pd() {
      return uX ??= Promise.all([qs.e(92), qs.e(96), qs.e(93), qs.e(97), qs.e(94), qs.e(95), qs.e(116), qs.e(113), qs.e(333), qs.e(334), qs.e(226), qs.e(306), qs.e(255), qs.e(60)]).then((() => qs(44345))).then((ss => {
        try {
          ss.attachPlayGameSources()
        } catch (Ms) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", Ms),
            function(ss) {
              Fg.then((Ms => {
                null === Ms || Ms.isStopped || UF ? console.warn(`${cb} the play sources threw as they attached, after the client stopped`, ss) : UX({
                  site: Kb,
                  error: ss,
                  header: null
                }, Yg)
              }))
            }(Ms), Ms
        }
      }), (ss => {
        throw uX = null, new hs.c(ss)
      })), uX
    }
    async function Yd(ss, Ms) {
      rX(), CX = !0, VX = !0;
      let qs = {
          place: ss.place,
          matchedAt: ss.matchedAt
        },
        bs = ss.place.gameNameWithVariation;
      const gs = (0, Xs.i)();
      let vs = null;
      const Fs = await kF({
        matchmake: async () => {
          let Ms = qs;
          if (qs = null, null === Ms) {
            const qs = await ss.rematch();
            if (qs.isError()) throw vs = qs.asError().forward(), new Error(qs.asError().message);
            Ms = {
              place: qs.getValue(),
              matchedAt: performance.now()
            }
          }
          bs = Ms.place.gameNameWithVariation, await (0, Os.d)();
          return {
            target: await (0, YM.c)(ss.userContext, Ms.place, ez(), gs),
            matchedAt: Ms.matchedAt,
            freshMs: YM.b
          }
        },
        pageReady: Pd,
        onFailure: (ss, Ms) => {
          null === vs && function(ss, Ms) {
            (0, GP.reportPageJoinFailure)(ss, Yg, Ms)
          }(ss, {
            sinceJoinStartMs: Ms,
            game: bs
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => ss.userContext.invalidateTrafficCode(),
        signal: Ms
      });
      switch (Fs.kind) {
        case "joined":
          if (gs) {
            setTimeout((() => {
              xs.ready()
            }), 0);
            const {
              game: ss
            } = Fs;
            (0, Xs.v)((() => {
              ss.endJoinAd() && ((0, Bs.z)(), xs.adEnded())
            }))
          }
          return wX || (wX = !0, (0, Ts.b)()), VX ? (mX(Ys.h.CONNECT_TO_GAME_SERVER), mX(Ys.h.SHADER_PACK), function() {
            var ss, Ms;
            return null !== (ss = null === (Ms = Lg) || void 0 === Ms ? void 0 : Ms.runsInJoinedGame()) && void 0 !== ss && ss
          }() && (0, Ls.reportShaderPackSession)(ss.userContext, bs).catch((ss => {
            console.error("Failed to report the shader pack session", ss)
          })), function() {
            const ss = function() {
              var ss, Ms;
              return null !== (ss = null === (Ms = Lg) || void 0 === Ms ? void 0 : Ms.couldntRunInJoinedGame()) && void 0 !== ss ? ss : null
            }();
            null !== ss && (0, Ls.reportShaderPackCouldntRun)(ss)
          }(), as.b.value(void 0)) : Fd("The server ended the game as it joined");
        case "failed":
          if (!Fs.reloading) {
            if (null !== vs) return vs;
            if ((Fs.error instanceof PM.m || Fs.error instanceof PM.b) && Fs.error.code === Ps.b.serverUpdating.code) {
              if (Ms.aborted) return Fd("Left the game while it loaded");
              const {
                gameNameWithVariation: ss,
                lobbyName: qs
              } = (0, ds.e)();
              return qd(ss, qs), Fd("The server is updating")
            }
            return Fs.error instanceof dM.e ? as.b.errorWithCode(Fs.error.messageKey, Ys.h.SHADER_PACK, {
              severity: "medium"
            }) : as.b.errorWithCode(function(ss) {
              if (ss instanceof PM.x || ss instanceof ys.d) return ss.message;
              if (bd(ss)) return (0, qM.g)(ss.code, ss.serverText);
              return qM.b
            }(Fs.error), Ys.h.CONNECT_TO_GAME_SERVER, {
              error: gd(Fs.error) ? Fs.error : void 0,
              severity: vd(Fs.error),
              gameServerUnreachable: (0, aM.c)(Fs.error),
              joinFailure: (0, aM.j)(Fs.error),
              rematch: (0, fs.d)(Fs.error),
              gameRefused: (0, Rs.b)(Fs.error)
            })
          }
          return Fd("Reloading into the new build");
        case "stopped":
          return Fd("The game client stopped, and shows why");
        case "PM":
          return Fd("Left the game while it loaded")
      }
    }

    function bd(ss) {
      return ss instanceof PM.m || ss instanceof PM.b && "attach" !== ss.stage
    }

    function gd(ss) {
      return !(ss instanceof PM.x) && !bd(ss) && void 0 === (0, aM.c)(ss)
    }

    function vd(ss) {
      return bd(ss) ? ss instanceof PM.b && (0, qM.d)(ss.code).requiresRefresh ? "medium" : "low" : gd(ss) || ss instanceof PM.x ? "medium" : "low"
    }

    function Fd(ss) {
      return as.b.errorWithCode(ss, Ys.h.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        PM: !0
      })
    }
    class zd {
      leave(ss) {
        if ((0, Cs.c)()) {
          var Ms, qs;
          if ((0, bs.d)()) return;
          (0, os.e)(!0 === (null === (Ms = (0, Cs.m)()) || void 0 === Ms || null === (qs = Ms.currentViewer) || void 0 === qs ? void 0 : qs.unsavedChanges), ss)
        } else this.leaveLive()
      }
      leaveLive() {
        var ss;
        CX && (null === (ss = ez()) || void 0 === ss || ss.endGamePack());
        if (!VX) return;
        VX = !1, (0, ls.e)();
        try {
          var Ms;
          null === (Ms = (0, hs.r)()) || void 0 === Ms || Ms.clearWasmCameraScreen()
        } catch (Ps) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", Ps)
        }
        const {
          gameNameWithVariation: qs
        } = (0, ds.e)();
        try {
          wF()
        } finally {
          (0, ds.s)({
            websocketUrl: null
          }), vs.l.ez("leaveGame", {
            gameNameWithVariation: qs
          }), (0, zs.Q)()
        }
      }
      isReplay() {
        return (0, Cs.c)()
      }
    }
  },
  44289: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      f: () => Ps,
      i: () => gs,
      j: () => bs
    });
    const Ps = 12e4,
      as = 3e4,
      Ys = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ss => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        })
      };

    function bs(ss) {
      return `it sent no start within ${Math.round(ss)} ms`
    }
    class gs {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ys;
        this.timeoutMs = ss, this.onTimeout = Ms, this.now = qs, this.visibility = Ps, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Ps.listen((() => {
          this.onVisibility()
        })), Ps.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ss = this.step;
        return null === ss ? 0 : Math.min(this.now() - ss.at, ss.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ss = this.timeoutMs - this.counted;
        if (ss <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Ms = Math.min(ss, 5e3);
        this.step = {
          at: this.now(),
          ms: Ms
        }, this.arm(Ms, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ss, Ms) {
        this.timer = setTimeout((() => {
          this.timer = null, Ms()
        }), ss)
      }
    }
  },
  42945: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs
    });
    var Ps = qs(450),
      as = qs(782);
    const Ys = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      bs = new Set(["creativeFlat", "skyGrid"]);

    function gs(ss) {
      const Ms = (0, Ps.mc)(ss);
      return "greenville" === Ms ? !(0, Ps.hc)(ss) : "classic" !== Ms ? Ys.has(Ms) : !(0, as.o)(ss) && !bs.has((0, Ps.hc)(ss))
    }
  },
  40772: (ss, Ms, qs) => {
    function Ps(ss) {
      return "string" !== typeof ss || 2 !== ss.length && ":" !== ss[2] ? null : ss[0] + ss[1]
    }
    qs.d(Ms, {
      A: () => vs,
      E: () => Gs,
      F: () => Ds,
      b: () => ts,
      d: () => Hs,
      f: () => Ss,
      i: () => ns,
      l: () => ks,
      p: () => gs,
      s: () => bs,
      u: () => Ys,
      w: () => Ks,
      x: () => ps
    });
    const as = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Ys(ss) {
      if (function(ss) {
          for (let Ms = 0; Ms < as.length; Ms++)
            if (ss === as[Ms]) return !0;
          return !1
        }(ss)) return !1;
      const Ms = Ps(ss);
      return "op" === Ms || "ep" === Ms || "wi" === Ms || "pp" === Ms || "fp:call" === ss || "fp:t" === ss
    }

    function bs(ss) {
      return "fp" === Ps(ss) && !Ys(ss)
    }

    function gs(ss) {
      if ("string" !== typeof ss) return !1;
      return "o" === ss[0] && "p" === ss[1] && (2 === ss.length || ":" === ss[2]) || "fp:call" === ss || "2" === ss || "t" === ss || "a" === ss
    }

    function vs(ss, Ms) {
      return `~${function(ss){return ss.length<2?ss:":"===ss[1]?ss[0]:ss[0]+ss[1]}(Ms)}~${ss}`
    }
    const Fs = 200;

    function zs(ss) {
      let Ms = ss.length - 1;
      for (let qs = 0; qs < 2; qs++) {
        const qs = Ms;
        for (; Ms >= 0 && ss[Ms] >= "0" && ss[Ms] <= "9";) Ms--;
        if (Ms < 0 || Ms === qs || ":" !== ss[Ms]) return -1;
        Ms--
      }
      return Ms + 1
    }

    function Xs(ss) {
      return "unknown" === ss || zs(ss) >= 0
    }

    function ds(ss, Ms) {
      return ss[Ms] >= "\ud800" && ss[Ms] <= "\udbff" && Ms + 1 < ss.length && ss[Ms + 1] >= "\udc00" && ss[Ms + 1] <= "\udfff" ? 2 : 1
    }

    function os(ss, Ms, qs) {
      return 2 === qs ? 4 : ss[Ms] <= "\x7f" ? 1 : ss[Ms] <= "\u07ff" ? 2 : 3
    }

    function Bs(ss, Ms, qs) {
      let Ps = 0;
      for (; Ps < Ms;) {
        const Ms = ds(ss, Ps),
          as = os(ss, Ps, Ms);
        if (as > qs) break;
        qs -= as, Ps += Ms
      }
      return Ps
    }

    function Os(ss, Ms) {
      let qs = Ms + 8;
      if (Ms < ss.length && "-" === ss[Ms]) qs = Ms + 1;
      else
        for (let Ps = Ms; Ps < qs; Ps++)
          if (Ps >= ss.length || !(ss[Ps] >= "0" && ss[Ps] <= "9" || ss[Ps] >= "a" && ss[Ps] <= "f")) return -1;
      return qs < ss.length && " " === ss[qs] ? qs + 1 : -1
    }

    function is(ss, Ms) {
      const qs = Os(ss, Ms),
        Ps = qs < 0 ? -1 : Os(ss, qs);
      return Ps < 0 ? null : {
        script: qs,
        where: Ps
      }
    }

    function Ds(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof ss) return "t";
      const qs = is(ss, 0);
      if (null === qs || ss.length - qs.where > Fs) return "t";
      let Ps = "";
      for (let Fs = qs.where; Fs < ss.length; Fs++) Ps += ss[Fs];
      if (!Xs(Ps)) return "t";
      let as = 2;
      for (let Fs = 0; Fs < ss.length;) {
        const Ms = ds(ss, Fs);
        as += os(ss, Fs, Ms), Fs += Ms
      }
      if (as <= Ms) return `t ${ss}`;
      const Ys = zs(ss),
        bs = Ms - 2 - (ss.length - Ys);
      if (bs < qs.where) return "t";
      const gs = Bs(ss, Ys, bs);
      let vs = "t ";
      for (let Fs = 0; Fs < gs; Fs++) vs += ss[Fs];
      for (let Fs = Ys; Fs < ss.length; Fs++) vs += ss[Fs];
      return vs
    }
    const ts = 62;

    function Gs(ss) {
      let Ms = "so:";
      const qs = Bs(ss, ss.length, ts - Ms.length);
      for (let Ps = 0; Ps < qs; Ps++) Ms += ss[Ps];
      return Ms
    }
    const Zs = "BABYLON ",
      Us = "DECODE ",
      Qs = "BABYLON@ ",
      Ws = "BABYLON~ ",
      Es = "BABYLON~@ ",
      cs = "BABYLON+ ";

    function Ss(ss) {
      return Gs(Zs + ss)
    }

    function ps(ss) {
      return Gs(Ws + ss)
    }

    function Hs(ss, Ms) {
      return Gs(Qs + ss + " " + Ms)
    }

    function Ks(ss, Ms) {
      return Gs(Es + ss + " " + Ms)
    }

    function ns(ss) {
      return Gs(Us + ss)
    }
    const Is = ["1", "2+", "10+", "100+", "1000+"];

    function ks(ss, Ms) {
      return Gs(cs + ss + " " + function(ss) {
        return Is[ss >= 1e3 ? 4 : ss >= 100 ? 3 : ss >= 10 ? 2 : ss >= 2 ? 1 : 0]
      }(Ms))
    }
  },
  44228: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    const Ps = {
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
  41830: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys
    });
    var Ps = qs(2794);
    const as = ["none", "idle", "now"];

    function Ys() {
      const ss = () => (0, Ps.F)();
      return {
        memoryBytes: () => (0, Ps.A)().buffer.byteLength,
        reserveUpFront: Ms => ss().HX(Ms),
        reserveAhead: Ms => ss().pX(Ms),
        setCeiling: Ms => {
          ss().KX(Ms)
        },
        lowWater: () => as[ss().SX()] ?? "none",
        stats: () => function(ss) {
          const Ms = new Uint32Array((0, Ps.A)().buffer, ss, 17),
            qs = ss => Ms[ss] ?? 0,
            as = ss => ({
              upFront: qs(ss),
              ahead: qs(ss + 1),
              onDemandInFrame: qs(ss + 2),
              onDemand: qs(ss + 3)
            });
          return {
            memoryBytes: qs(0),
            initialBytes: qs(1),
            liveBytes: qs(2),
            peakLiveBytes: qs(3),
            headroomBytes: qs(4),
            unusedBytes: qs(5),
            ceilingBytes: qs(6),
            reservesRefused: qs(7),
            grows: as(8),
            grownBytes: as(12),
            allocationsRefused: qs(16)
          }
        }(ss().IX()),
        takeBallast: () => ss().kX(),
        takePressure: () => ss().xX()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);