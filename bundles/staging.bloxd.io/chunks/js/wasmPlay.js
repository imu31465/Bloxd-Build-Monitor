export const id = 83;
export const ids = [83];
export const modules = {
  43162: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      e: () => Bs
    });
    const fs = "The world isn't loaded, so no blocks can be seen.",
      Bs = "The world isn't loaded, so nothing in it can be seen."
  },
  6438: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => qs
    });
    var fs = xs(16),
      Bs = xs(19),
      Gs = xs(1530),
      Ys = xs(4348);
    const Xs = 3e4,
      rs = 1e3;

    function Es() {
      return "visible" === document.visibilityState && "inGame" === fs.c.get("gameState") && (0, Gs.u)()
    }

    function qs(ss, ds) {
      (0, Ys.q)() || function(ss, ds, xs) {
        let fs = 0;
        const Bs = setInterval((() => {
          ds() && (fs += rs, fs >= ss && (clearInterval(Bs), xs()))
        }), rs)
      }(Xs, Es, (() => {
        ds().then((() => {
          ss(`saved for the player after ${Xs/1e3} s of play`), (0, Ys.C)(), Bs.k.EE("chat", {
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
  36487: (ss, ds, xs) => {
    function fs(ss, ds) {
      return 0 === ss.length ? 0 : ss[Math.min(ss.length - 1, Math.floor(ds * ss.length))]
    }

    function Bs(ss) {
      return ss.toFixed(1)
    }
    xs.d(ds, {
      c: () => Bs,
      f: () => fs
    })
  },
  41192: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Es,
      g: () => qs,
      h: () => us,
      l: () => ps,
      n: () => Os
    });
    var fs = xs(6438),
      Bs = xs(36487),
      Gs = xs(4348);
    const Ys = 20,
      Xs = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];

    function rs(ss) {
      return [...ss].sort(((ss, ds) => ss - ds))
    }
    const Es = [];

    function qs(ss, ds, xs) {
      return `${ss},${ds},${xs}`
    }
    class Ns {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(ss, ds) {
        var xs;
        const fs = null !== (xs = this.pending.get(ss)) && void 0 !== xs ? xs : [];
        fs.push({
          editAt: ds,
          meshJobId: 0
        }), this.pending.set(ss, fs)
      }
      frame(ss) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, ss - this.lastFrameAt)), this.lastFrameAt = ss, this.frames++, ss - this.windowStart >= 1e3 && this.summarise(ss)
      }
      sent(ss, ds, xs, fs, Bs, Gs, Ys) {
        this.jobs.set(ds, {
          sentAt: Ys,
          receivedAt: 0,
          ahead: xs,
          inFlight: fs,
          capacity: Bs,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, xs), this.maxCapacity = Math.max(this.maxCapacity, Bs);
        for (const rs of null !== (Xs = this.pending.get(ss)) && void 0 !== Xs ? Xs : []) {
          var Xs;
          Gs.includes(rs.meshJobId) || (rs.meshJobId = ds)
        }
      }
      received(ss, ds, xs) {
        const fs = this.jobs.get(ss);
        void 0 !== fs && (this.roundTrips.push(xs - fs.sentAt), fs.receivedAt = xs, fs.jobMs = ds)
      }
      failed(ss) {
        this.jobs.delete(ss)
      }
      reassign(ss, ds, xs) {
        this.jobs.delete(ds);
        for (const Bs of null !== (fs = this.pending.get(ss)) && void 0 !== fs ? fs : []) {
          var fs;
          Bs.meshJobId === ds && (Bs.meshJobId = xs)
        }
      }
      applied(ss, ds, xs) {
        const fs = this.jobs.get(ds);
        this.jobs.delete(ds), void 0 !== fs && this.show(ss, fs, xs, (ss => ss.meshJobId === ds))
      }
      emptied(ss, ds) {
        const xs = {
          sentAt: ds,
          receivedAt: ds,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(ss, xs, ds, (() => !0))
      }
      show(ss, ds, xs, fs) {
        const Bs = this.pending.get(ss);
        if (!Bs) return;
        const Gs = Bs.filter((Bs => !fs(Bs) || (this.record(ss, Bs.editAt, ds, xs), !1)));
        Gs.length > 0 ? this.pending.set(ss, Gs) : this.pending.delete(ss)
      }
      iE(ss) {
        this.reported += ss, this === ws && this.reported >= Ys && null !== Ls && (Ls(), Ls = null)
      }
      record(ss, ds, xs, fs) {
        const Bs = {
          totalMs: fs - ds,
          slotMs: xs.sentAt - ds,
          workerMs: xs.receivedAt - xs.sentAt,
          applyMs: fs - xs.receivedAt,
          ahead: xs.ahead,
          inFlight: xs.inFlight,
          capacity: xs.capacity,
          jobMs: xs.jobMs
        };
        if (this.edits[this.nextEdit] = Bs, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Bs.totalMs), this.iE(1), Bs.totalMs < 100 || ++this.outliers > 5) return;
        const Ys = ss => Math.round(ss);
        (0, Gs.k)("remesh", `slow edit (${ss}) shown in ${Ys(Bs.totalMs)} ms: slot ${Ys(Bs.slotMs)}, worker ${Ys(Bs.workerMs)} (${Bs.ahead} ahead, ${Bs.inFlight}/${Bs.capacity} in flight; job ${Ys(Bs.jobMs)}), apply ${Ys(Bs.applyMs)}`)
      }
      summarise(ss) {
        const ds = (ss - this.windowStart) / 1e3;
        for (const [xs, fs] of this.pending) {
          const ds = fs.filter((ds => ss - ds.editAt <= 1e4));
          this.gaveUp += fs.length - ds.length, this.iE(fs.length - ds.length), ds.length > 0 ? this.pending.set(xs, ds) : this.pending.delete(xs)
        }
        for (const [xs, fs] of this.jobs) ss - fs.sentAt > (fs.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(xs);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const ss = rs(this.roundTrips),
            xs = rs(this.windowEdits),
            fs = Math.max(0, this.outliers - 5);
          (0, Gs.k)("remesh", `${Math.round(this.frames/ds)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Bs.f)(ss,.5))} max ${Math.round((0,Bs.f)(ss,1))} ms | ${xs.length} edits shown, p50 ${Math.round((0,Bs.f)(xs,.5))} max ${Math.round((0,Bs.f)(xs,1))} ms${fs>0?`, ${fs} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = ss, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const ss = Xs.map((ss => {
          const ds = rs(this.edits.map((ds => ds[ss])));
          return `${ss}: p50 ${Math.round((0,Bs.f)(ds,.5))} p90 ${Math.round((0,Bs.f)(ds,.9))} max ${Math.round((0,Bs.f)(ds,1))}`
        }));
        return [`${this.edits.length} edits`, ...ss].join("\n")
      }
      dump() {
        const ss = this.edits.map((ss => Xs.map((ds => Math.round(10 * ss[ds]) / 10)).join(",")));
        return [this.stats(), Xs.join(","), ...ss].join("\n")
      }
    }
    class Ks {
      constructor(ss, ds) {
        this.log = ss, this.lq = ds
      }
      edit(ss, ds, xs) {
        const [fs, Bs, Gs] = this.lq.mE.YGs(ss, ds, xs), Ys = this.lq.mE.Ww.Hw(fs, Bs, Gs);
        Ys && Ys.Sw && this.log.edit(qs(fs, Bs, Gs), performance.now())
      }
      sent(ss, ds, xs, fs, Bs) {
        this.log.sent(qs(ss.i, ss.j, ss.k), ds, xs, fs, Bs, Es, performance.now())
      }
      received(ss) {
        this.log.received(ss.meshJobId, ss.jobMs, performance.now())
      }
      failed(ss) {
        this.log.failed(ss)
      }
      applied(ss, ds) {
        this.log.applied(qs(ss.i, ss.j, ss.k), ds, performance.now())
      }
    }
    let ws = null,
      Ls = null,
      Vs = !1,
      Fs = null;

    function is() {
      return new Promise((ss => {
        null !== ws && ws.reported >= Ys ? ss() : Ls = ss
      }))
    }

    function Os() {
      const ss = new Ns;
      return ws = ss, (0, Gs.h)("remesh", (() => ss.dump())), (0, Gs.d)("remeshStats", (() => {
        console.log(ss.stats())
      })), Vs || (Vs = !0, (0, fs.d)((ss => {
        (0, Gs.k)("remesh", ss)
      }), is)), ss
    }

    function ps(ss) {
      const ds = Os();
      Fs = new Ks(ds, ss), ss.DH.meshProbe = Fs, ss.on("beforeRender", (() => {
        ds.frame(performance.now())
      }))
    }

    function us(ss, ds, xs) {
      var fs;
      null === (fs = Fs) || void 0 === fs || fs.edit(ss, ds, xs)
    }
  },
  36745: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    const fs = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Bs = {
        ...fs,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Gs = {
        player: fs,
        store: Bs,
        showcase: {
          ...Bs,
          target: [0, 1.9, 0]
        }
      }
  },
  36512: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    const fs = new Set(["chunkBorders"])
  },
  39952: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      g: () => fs
    });
    const fs = 3,
      Bs = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  36742: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs.d,
      f: () => Gs,
      h: () => Es
    });
    var fs = xs(1890),
      Bs = xs(36745);

    function Gs(ss) {
      var ds;
      return {
        ...Bs.d.store,
        yaw: Bs.d.store.yaw + (null !== (ds = fs.d[ss].previewYaw) && void 0 !== ds ? ds : 0)
      }
    }

    function Ys(ss, ds) {
      ss instanceof Promise ? ss.then(ds).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : ds(ss)
    }
    class Xs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Ys(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var ds;
        this.view = ss, null === (ds = this.opened) || void 0 === ds || ds.show(ss)
      }
      resize(ss, ds) {
        var xs;
        this.size = {
          width: ss,
          height: ds
        }, null === (xs = this.opened) || void 0 === xs || xs.resize(ss, ds)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class rs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Ys(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, ds;
        return null !== (ss = null === (ds = this.opened) || void 0 === ds ? void 0 : ds.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, ds) {
        var xs;
        null === (xs = this.opened) || void 0 === xs || xs.setCosmetic(ss, ds)
      }
      setNametag(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.setNametag(ss)
      }
      playEmote(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.playEmote(ss)
      }
      setOrbit(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var ds;
        await this.ready, await (null === (ds = this.opened) || void 0 === ds ? void 0 : ds.untilDrawn(ss))
      }
      resize() {
        for (var ss, ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        this.size = xs, null === (ss = this.opened) || void 0 === ss || ss.resize(...xs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Es = new class {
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
        return new Xs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new Xs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new Xs(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, ds) {
        return new rs(this.current().openCharacter(ss, ds))
      }
    }
  },
  42548: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      reportShaderPackCouldntRun: () => Ns,
      reportShaderPackFailedInGame: () => Ks,
      reportShaderPackSession: () => ws
    });
    var fs = xs(724),
      Bs = xs(849),
      Gs = xs(1820),
      Ys = xs(2156),
      Xs = xs(1831),
      rs = xs(39642),
      Es = xs(1034),
      qs = xs(4495);

    function Ns(ss) {
      (0, Ys.reportClientError)("matchmake_failed", ss, fs.i[fs.i.SHADER_PACK])
    }

    function Ks() {
      Ns("shaderPack:failedToCompile"), qs.shaderPackPage.loadActive().then((async ss => {
        if (null !== ss && void 0 !== ss && ss.presetCopy) {
          const {
            turnOffFailedPreset: ds
          } = await xs.e(157).then((() => xs(8421)));
          await ds(ss.presetCopy)
        }
      })).catch((ss => {
        console.error("Failed to turn off the shader pack preset", ss)
      }))
    }
    async function ws(ss, ds) {
      var xs;
      const fs = null === (xs = await qs.shaderPackPage.preload()) || void 0 === xs ? void 0 : xs.listing,
        Ys = (0, rs.c)();
      fs && null !== Ys && await Xs.b.reportShaderPackSession(ss, {
        packId: fs.packId,
        sourceHash: fs.sourceHash,
        game: (0, Gs.f)(ds, Bs.C, "other"),
        playSessionId: Ys,
        visitSessionId: (0, Es.getVisitSessionId)()
      })
    }
  },
  36572: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(1538);

    function Bs() {
      var ss, ds;
      return null !== (ss = null === (ds = screen.orientation) || void 0 === ds ? void 0 : ds.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Gs = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Bs() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Bs(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, fs.Zw)(new Error("Game view size held for 60 s"))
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
        let ds = !1;
        return () => {
          if (ds && this.isHeld()) return null;
          const xs = ss();
          return ds ||= null !== xs, xs
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  11033: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      e: () => Bs
    });
    let fs = Promise.resolve();

    function Bs(ss) {
      fs = ss
    }

    function Gs() {
      return fs
    }
  },
  39616: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      g: () => Gs
    });
    const fs = 2;

    function Bs(ss) {
      var ds;
      return !0 !== (null === ss || void 0 === ss ? void 0 : ss.saveData) && !/2g$/.test(null !== (ds = null === ss || void 0 === ss ? void 0 : ss.effectiveType) && void 0 !== ds ? ds : "")
    }

    function Gs() {
      return Bs(navigator.connection)
    }

    function Ys() {
      return ss = navigator.connection, ds = navigator.hardwareConcurrency, void 0 !== ss && Bs(ss) && "cellular" !== ss.type && void 0 !== ds && ds > 0 && ds <= fs;
      var ss, ds
    }
  },
  44585: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      e: () => Es,
      i: () => rs
    });
    var fs = xs(2116);
    const Bs = 33177600,
      Gs = 3e4;
    let Ys = !1;

    function Xs(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Xs = 1,
        type: rs = "image/png",
        quality: Es
      } = fs;
      return ss.UE() ? Ys ? Promise.reject(new Error("A screenshot is already being taken")) : (Ys = !0, new Promise(((fs, qs) => {
        let Ns, Ks = 2,
          ws = null;
        const Ls = () => {
          var ds;
          Ys = !1, null === (ds = ws) || void 0 === ds || ds(), clearTimeout(Ns);
          try {
            ss.restoreSize()
          } catch (xs) {
            console.error("A screenshot couldn't size the canvas back", xs)
          }
        };
        Ns = setTimeout((() => {
          Ls(), qs(new Error("No frame was drawn to capture"))
        }), Gs);
        try {
          const fs = function(ss, ds, xs) {
            const fs = Math.max(1, ss),
              Gs = Math.max(1, ds),
              Ys = Math.min(1, xs / Math.max(fs, Gs), Math.sqrt(Bs / (fs * Gs)));
            return {
              width: Math.max(1, Math.floor(fs * Ys)),
              height: Math.max(1, Math.floor(Gs * Ys))
            }
          }(ds, xs, ss.maxTextureSize);
          ss.resize(fs.width, fs.height, Xs * fs.width / Math.max(1, ds))
        } catch (Vs) {
          return Ls(), void qs(Vs)
        }
        ws = ss.onFrameDrawn((() => {
          if (Ks--, Ks > 0) return;
          const {
            canvas: ds
          } = ss, xs = {
            width: ds.width,
            height: ds.height
          };
          try {
            "toBlob" in ds ? ds.toBlob((ss => {
              ss ? fs({
                blob: ss,
                ...xs
              }) : qs(new Error("The canvas gave no image"))
            }), rs, Es) : ds.convertToBlob({
              type: rs,
              quality: Es
            }).then((ss => {
              fs({
                blob: ss,
                ...xs
              })
            }), qs)
          } catch (Vs) {
            qs(Vs)
          } finally {
            Ls()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function rs(ss) {
      return ss.UE() ? new Promise(((ds, xs) => {
        let fs;
        const Bs = ss.onFrameDrawn((() => {
          Bs(), clearTimeout(fs), createImageBitmap(ss.canvas).then(ds, xs)
        }));
        fs = setTimeout((() => {
          Bs(), xs(new Error("No frame was drawn to take"))
        }), Gs)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function Es(ss, ds, xs) {
      try {
        const Bs = await Xs(ss, ds, xs);
        (0, fs.d)(Bs.blob, `bloxd-screenshot-${Bs.width}x${Bs.height}-${Date.now()}.png`)
      } catch (Bs) {
        console.error("Error taking screenshot:", Bs)
      }
    }
  },
  40912: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    const fs = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  42505: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys
    });
    var fs = xs(447),
      Bs = xs(803),
      Gs = xs(31);

    function Ys() {
      Gs.i.setItem(fs.ec, Gs.i.getItem(fs.ec) + 1), (0, Bs.is99NightsCrazyGamesBundle)() && Gs.i.setItem(fs.ac, Gs.i.getItem(fs.ac) + 1)
    }
  },
  36538: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      c: () => Bs
    });
    let fs = null;

    function Bs() {
      fs = performance.now()
    }

    function Gs() {
      return fs
    }
  },
  44413: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => rs
    });
    var fs = xs(43162),
      Bs = xs(39952);

    function Gs(ss) {
      return {
        current: () => ss,
        watch: () => () => {}
      }
    }

    function Ys() {}
    const Xs = Object.freeze([0, 0, 0]),
      rs = {
        states: {
          health: Gs({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Gs({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Gs({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Gs({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Gs({}),
          creativeVisibility: Gs({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Gs(null),
          heldItemAim: Gs({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Gs(!1),
          gliderBoostFuel: Gs(0),
          flight: Gs({
            canFly: !1,
            flying: !1
          }),
          crafting: Gs({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Gs({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Gs({}),
          fullInventory: Gs(!1),
          crosshairTarget: Gs({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Gs(!0),
          freeCamera: Gs({
            allowed: !1,
            movesFly: !1
          }),
          replay: Gs(null),
          replayEdits: Gs(null),
          replayRecorder: Gs(Bs.d),
          replayVideoExporting: Gs(!1)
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
          selectHotbarSlot: Ys,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Ys,
          setInventoryOpen: Ys,
          changeIronChestPasskey: Ys,
          dragReplayCamera: Ys,
          applyTemporaryThirdPerson: Ys,
          holdEmoteWheel: Ys,
          recordFlyingMiddleText: Ys,
          focusCrafting: Ys,
          craftRecipe: () => ({
            cr: 0,
            Sr: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Ys,
          setShopOpen: Ys,
          buyShopItem: Ys,
          saveBedwarsQuickBuy: Ys,
          lobbyManage: Ys,
          sendChatMessage: () => !1,
          ignorePlayer: Ys,
          reportPlayer: Ys,
          reportWorldCodeChat: Ys,
          requestDiscordReportKey: Ys,
          reportLobbyOrGame: Ys,
          playEmote: Ys,
          updateMyCosmetic: Ys,
          writeOnBoard: Ys,
          writeBook: Ys,
          writeNameTag: Ys,
          setCustomLobbyBlock: Ys,
          openIronChest: Ys,
          sendCodeCollab: Ys,
          clickCodeBlock: Ys,
          bindCustomButtonKeys: Ys,
          pressCustomButton: Ys,
          moveReplayFreecam: Ys,
          holdReplayFreecamVertical: Ys,
          respawn: Ys,
          wakeUp: Ys,
          requestLeaderboard: Ys,
          completeTask: Ys,
          setServerCookie: Ys,
          achievementRequest: Ys,
          answerUiRequest: Ys,
          chooseRewardedAd: Ys,
          setCameraZoom: Ys,
          setFreeCameraMovesFly: Ys,
          setBlockHighlight: Ys,
          setCrosshairInteractPrompt: Ys,
          setLookSensitivity: Ys,
          replayAction: Ys,
          setReplayPlaying: Ys,
          seekReplay: Ys,
          setReplayCameraMode: Ys,
          syncReplayCameraMode: Ys,
          setReplayCameraKeyframe: Ys,
          moveReplayCameraKeyframe: Ys,
          deleteReplayCameraKeyframes: Ys,
          setReplayPlaybackMark: Ys,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Ys,
          exportReplayVideo: Ys,
          toggleRecording: Ys,
          saveClip: Ys,
          setRecorderPrefs: Ys,
          setReplayViewerOpen: Ys
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => fs.b,
          worldCodeAiGameState: () => fs.e
        },
        lookups: {
          localPos: () => Xs,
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
  44422: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      e: () => Gs,
      f: () => Bs
    });
    let fs = null;

    function Bs(ss) {
      fs = ss
    }

    function Gs(ss) {
      fs === ss && (fs = null)
    }

    function Ys() {
      var ss;
      null === (ss = fs) || void 0 === ss || ss()
    }
  },
  39795: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => qs,
      e: () => Ks,
      i: () => is,
      k: () => Es
    });
    var fs = xs(16),
      Bs = xs(3820),
      Gs = xs(3825),
      Ys = xs(3831),
      Xs = xs(3953),
      rs = xs(19);

    function Es(ss, ds) {
      return (!(0, Ys.d)() || 0 === ss && 0 === ds) && (0, Gs.s)(Bs.j.Joystick, 0, ss, ds, 0)
    }
    const qs = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Ns(ss) {
      return ss.classList.contains("TouchKeyHit") && ws() ? null : ss.firstElementChild
    }

    function Ks(ss) {
      return ss.classList.contains("TouchKeyHit") && !ss.classList.contains("CanvasZone") ? {
        whole: !ws(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Ls(Ns(ss))
      }
    }

    function ws() {
      return document.documentElement.classList.contains(Xs.k)
    }

    function Ls(ss) {
      return !(ss instanceof HTMLElement) || ss.offsetWidth <= 0 || ss.offsetHeight <= 0 ? null : {
        width: ss.offsetWidth,
        height: ss.offsetHeight
      }
    }

    function Vs(ss, ds) {
      const xs = ss => Math.min(65535, Math.round(4 * ss));
      return (xs(ss) | xs(ds) << 16) >>> 0
    }

    function Fs(ss) {
      return {
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2,
        radius: Math.min(ss.width, ss.height) / 2
      }
    }
    const is = new class {
      constructor(ss) {
        this.write = ss, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ds ? this.elements.set(ss, {
          element: ds,
          hidden: xs
        }) : this.elements.delete(ss), this.measureOne(ss)
      }
      measure() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ss.left, this.canvasTop = ss.top;
        for (const ds of this.elements.keys()) this.measureOne(ds)
      }
      hitZone(ss, ds) {
        let xs = null,
          fs = 1;
        for (const Bs of this.elements.keys()) {
          const Gs = this.shown(Bs);
          if (!Gs) continue;
          const {
            rect: Ys,
            element: Xs
          } = Gs, rs = Fs(Ys), Es = Math.max(0, Ys.width / 2 - rs.radius), qs = Math.max(0, Ys.height / 2 - rs.radius), Ks = Math.max(0, Math.abs(ss - rs.x) - Es), ws = Math.max(0, Math.abs(ds - rs.y) - qs), Vs = Xs.firstElementChild;
          let is = Math.hypot(Ks, ws) / rs.radius;
          const Os = Ls(Ns(Xs));
          Os && (is = Math.min(is, Math.max(2 * Math.abs(ss - rs.x) / Os.width, 2 * Math.abs(ds - rs.y) / Os.height))), is < fs && (xs = {
            code: Bs,
            element: Xs,
            key: Vs,
            ...rs
          }, fs = is)
        }
        return xs
      }
      measureOne(ss) {
        const ds = this.shown(ss);
        if (!ds) return void this.write(Bs.j.TouchZone, ss, 0, 0, 0);
        const {
          rect: xs,
          element: fs
        } = ds, Gs = Fs(xs);
        this.write(Bs.j.TouchZone, ss, Gs.x - this.canvasLeft, Gs.y - this.canvasTop, Vs(xs.width, xs.height));
        const Ys = Ls(Ns(fs));
        this.write(Bs.j.TouchZone, 256 | ss, 0, 0, Ys ? Vs(Ys.width, Ys.height) : 0)
      }
      shown(ss) {
        const ds = this.elements.get(ss),
          xs = fs.c.get("worldPanelHud");
        if (!ds || ds.hidden || "none" === xs) return null;
        const Bs = ds.element.getBoundingClientRect();
        return Bs.width <= 0 || Bs.height <= 0 ? null : {
          rect: Bs,
          element: ds.element
        }
      }
    }(Gs.s);
    (0, rs.m)(Xs.e, (() => {
      is.measure()
    }))
  },
  44480: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs,
      h: () => Es
    });
    var fs = xs(44485),
      Bs = xs(42380),
      Gs = xs(39636),
      Ys = xs(39097),
      Xs = xs(39231);
    const rs = fs.d.timeForPlayerToConnect - 1e4;
    async function Es(ss, ds, xs, fs) {
      let rs;
      try {
        rs = await ss.getTrafficCode()
      } catch (Ls) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Ls), new Xs.D(Ls)
      }
      const {
        gameNameWithVariation: Es,
        lobbyName: qs
      } = ds, Ns = () => {
        const ds = (0, Gs.e)(ss, Es, qs, rs, (ss => {
          var ds;
          return null !== (ds = null === xs || void 0 === xs ? void 0 : xs.isUsingCustomGameTexturePack(ss)) && void 0 !== ds && ds
        }));
        ds.joinOptions.wasmClient = !0;
        const Bs = (0, Ys.F)();
        return null !== Bs && (ds.joinOptions.renderBackend = Bs), ds.joinOptions.joinAdHold = fs, ds
      }, {
        roomName: Ks,
        joinOptions: ws
      } = Ns();
      return {
        endpoint: ds.endpoint,
        roomName: Ks,
        joinOptions: ws,
        session: {
          gameNameWithVariation: Es,
          lobbyName: qs,
          playerDbId: ss.whamm
        },
        optionsAfterRefusal: async ds => await (0, Bs.b)(ss, ds) ? Ns().joinOptions : null
      }
    }
  },
  6853: (ss, ds, xs) => {
    function fs(ss, ds) {
      return Ys(ss, ds)
    }

    function Bs(ss, ds) {
      return Ys(Gs(ss), Gs(ds))
    }

    function Gs(ss) {
      var ds, xs, fs, Bs, Gs;
      return {
        textureOverrides: null !== (ds = ss.textureOverrides) && void 0 !== ds ? ds : {},
        modelOverrides: null !== (xs = ss.modelOverrides) && void 0 !== xs ? xs : {},
        skyBoxes: null !== (fs = ss.skyBoxes) && void 0 !== fs ? fs : {},
        customCss: null !== (Bs = ss.customCss) && void 0 !== Bs ? Bs : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Gs = ss.animations) && void 0 !== Gs ? Gs : {}
      }
    }

    function Ys(ss, ds) {
      if (ss === ds) return !0;
      if ("object" !== typeof ss || "object" !== typeof ds || null === ss || null === ds || Array.isArray(ss) !== Array.isArray(ds)) return !1;
      const xs = ss,
        fs = ds,
        Bs = Object.keys(xs);
      return Bs.length === Object.keys(fs).length && Bs.every((ss => Object.prototype.hasOwnProperty.call(fs, ss) && Ys(xs[ss], fs[ss])))
    }
    xs.d(ds, {
      e: () => Bs,
      g: () => fs
    })
  },
  44525: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => es,
      f: () => us,
      h: () => Vs,
      i: () => Ls
    });
    var fs = xs(2221),
      Bs = xs(1446),
      Gs = xs(42378),
      Ys = xs(8247),
      Xs = xs(39244),
      rs = xs(39231);
    const Es = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      qs = 3,
      Ns = [500, 1500];

    function Ks(ss) {
      const ds = new URL(ss);
      return {
        secure: "https:" === ds.protocol || "wss:" === ds.protocol,
        host: ds.host,
        pathname: ds.pathname.replace(/\/+$/, ""),
        search: ds.searchParams.toString()
      }
    }

    function ws(ss, ds, xs) {
      const {
        secure: fs,
        host: Bs,
        pathname: Gs,
        search: Ys
      } = Ks(ss);
      return `${fs?"https":"http"}://${Bs}${Gs}/matchmake/${ds}/${encodeURIComponent(xs)}${Ys?`?${Ys}`:""}`
    }

    function Ls(ss, ds) {
      var xs;
      const fs = null !== (xs = ds.protocol) && void 0 !== xs ? xs : "ws";
      if ("ws" !== fs) throw new Error(`seat reservation asks for the ${fs} transport`);
      const {
        secure: Bs,
        host: Gs,
        pathname: Ys,
        search: Xs
      } = Ks(ss), rs = new URLSearchParams(Xs);
      rs.append("sessionId", ds.sessionId), ds.reconnectionToken && rs.append("reconnectionToken", ds.reconnectionToken);
      return `${Bs?"wss":"ws"}://${ds.room.publicAddress||`${Gs}${Ys}`}/${ds.room.processId}/${ds.room.roomId}?${rs.toString()}`
    }
    async function Vs(ss, ds, xs) {
      var Xs;
      let Es = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ks = null !== (Xs = Es.sleep) && void 0 !== Xs ? Xs : fs.e,
        Ls = new Bs.d(Es.signal),
        Vs = new Ys.e((() => {
          (0, Bs.g)(Ls.controller, new Ys.i("seat"))
        })),
        {
          signal: ps
        } = Ls;
      try {
        const fs = await (0, Gs.f)((() => async function(ss, ds, xs, fs) {
          var Gs;
          const {
            signal: Ys,
            sleep: Xs
          } = fs, Es = ws(ss, "joinOrCreate", ds), Ks = JSON.stringify(xs);
          let Ls = null;
          for (let ws = 0; ws < qs; ws++) {
            var Vs;
            if (ws > 0) await Xs(null !== (Vs = Ns[ws - 1]) && void 0 !== Vs ? Vs : 1500, Ys);
            let ss;
            (0, Bs.t)(Ys);
            try {
              ss = await is(Es, Ks, fs)
            } catch (ps) {
              (0, Bs.t)(Ys), Ls = Fs(ps);
              continue
            }
            const {
              response: ds,
              answer: xs,
              refusal: Gs,
              lost: qs
            } = ss;
            if (null === qs) {
              if (null !== Gs) throw Os(Gs, xs);
              if (ds.ok && null !== xs && Rs(xs)) return xs;
              Ls = new rs.z(`seat request answered HTTP ${ds.status}${null===xs?" without JSON":" without a seat"}`, !1, void 0, ds.status)
            } else Ls = Fs(qs.error)
          }
          throw null !== (Gs = Ls) && void 0 !== Gs ? Gs : new rs.z("seat request made no attempt", !1)
        }(ss, ds, xs, {
          ...Es,
          signal: ps,
          sleep: Ks
        })), ps, Ks);
        return Vs.answered(), fs
      } finally {
        Vs.stop(), Ls.unfollow()
      }
    }

    function Fs(ss) {
      return new rs.z(ss instanceof Error ? ss.message : String(ss), !0, ss)
    }
    async function is(ss, ds, xs) {
      var fs;
      const {
        signal: Gs
      } = xs, Ys = null !== (fs = xs.fetch) && void 0 !== fs ? fs : fetch, Xs = await Ys(ss, {
        method: "POST",
        headers: {
          ...Es,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: ds,
        credentials: "include",
        signal: Gs
      }), {
        answer: rs,
        lost: qs
      } = await async function(ss) {
        try {
          const ds = await ss.json();
          return {
            answer: "object" === typeof ds && null !== ds ? ds : null,
            lost: null
          }
        } catch (ds) {
          return {
            answer: null,
            lost: ds instanceof SyntaxError ? null : {
              error: ds
            }
          }
        }
      }(Xs), Ns = null !== rs && "string" === typeof rs.error ? rs.error : null;
      var Ks;
      null !== Ns && (null === (Ks = xs.onRefusal) || void 0 === Ks || Ks.call(xs));
      return (0, Bs.t)(Gs), {
        response: Xs,
        answer: rs,
        refusal: Ns,
        lost: qs
      }
    }

    function Os(ss, ds) {
      return new rs.o(ss, "number" === typeof(null === ds || void 0 === ds ? void 0 : ds.code) ? ds.code : 0, (0, Xs.j)(ss).text)
    }
    class ps extends Error {
      constructor(ss, ds) {
        super(ss), this.code = ds, this.name = "SeatHttpError"
      }
    }
    async function us(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: Bs,
        answer: Gs,
        refusal: Ys,
        lost: Xs
      } = await is(ws(ss, "reconnect", ds), JSON.stringify({
        reconnectionToken: xs
      }), fs);
      if (null !== Xs) throw Xs.error;
      if (!Bs.ok) {
        const ss = null !== Gs && "number" === typeof Gs.code && 0 !== Gs.code ? Gs.code : Bs.status;
        throw new ps(`the seat's reconnect was refused: ${null!==Ys&&void 0!==Ys?Ys:`HTTP ${Bs.status}`}`, ss)
      }
      if (null !== Ys) throw Os(Ys, Gs);
      if (null === Gs || !Rs(Gs)) throw new Error("the seat's reconnect answered " + (null === Gs ? "without JSON" : "without a seat"));
      return {
        ...Gs,
        reconnectionToken: xs
      }
    }
    const gs = 10;

    function es(ss) {
      if (ss.byteLength < 2 || ss[0] !== gs) return null;
      const ds = 2 + ss[1];
      return ds > ss.byteLength ? null : (new TextDecoder).decode(ss.subarray(2, ds))
    }

    function Rs(ss) {
      const ds = ss.room;
      return "string" === typeof ss.sessionId && "object" === typeof ds && null !== ds && "string" === typeof ds.roomId && "string" === typeof ds.processId && "string" === typeof ds.name
    }
  },
  6847: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      g: () => Xs
    });
    var fs = xs(2732),
      Bs = xs(6853);
    let Gs = null;

    function Ys(ss) {
      Gs = {
        pack: ss.metaData.id === fs.d ? null : ss
      }
    }

    function Xs(ss) {
      return !(null === Gs || !(0, Bs.g)(Gs.pack, ss)) && (Gs = null, !0)
    }
  },
  40944: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => bs,
      e: () => Ws,
      f: () => Hs,
      j: () => us,
      n: () => cs,
      p: () => rs,
      q: () => Ts,
      u: () => ys,
      x: () => ps
    });
    var fs = xs(40951),
      Bs = xs(50),
      Gs = xs(8);
    const Ys = /[(@\s]([^\s(@]+)$/,
      Xs = /:\d/;

    function rs(ss, ds) {
      for (let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; xs + ds.length <= ss.length; xs++) {
        let fs = 0;
        for (; fs < ds.length && ss[xs + fs] === ds[fs];) fs++;
        if (fs === ds.length) return xs
      }
      return -1
    }

    function Es(ss) {
      return "(" === ss || ")" === ss || "@" === ss || "," === ss || " " === ss || "\t" === ss
    }

    function qs(ss, ds) {
      let xs = ds;
      for (; xs > 0 && !Es(ss[xs - 1]);) xs--;
      let fs = ds;
      for (; fs < ss.length && !Es(ss[fs]);) fs++;
      let Bs = "";
      for (let Gs = xs; Gs < fs; Gs++) Bs += ss[Gs];
      return Bs
    }
    const Ns = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      Ks = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      ws = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      Ls = ".user.js";
    const Vs = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function Fs(ss, ds) {
      let xs = "";
      for (let fs = ds.index + ds[0].length; fs < ss.length; fs++) xs += ss[fs];
      return xs
    }

    function is(ss, ds) {
      if (function(ss, ds) {
          const xs = "blob:",
            fs = ds.index - 5;
          let Bs = 0;
          for (; fs >= 0 && Bs < 5 && ss[fs + Bs] === xs[Bs];) Bs++;
          return 5 === Bs
        }(ss, ds)) return "blob:" + Bs.c;
      const xs = (0, Gs.i)(Gs.Y, Vs, [Fs(ss, ds)]);
      return Bs.c + (null === xs ? "" : xs[1])
    }

    function Os(ss, ds) {
      if (0 === rs(ds[0], Bs.c)) return is(ss, ds);
      let xs = 0;
      for (; xs < Ns.length && Ns[xs].origin !== ds[0];) xs++;
      if (xs === Ns.length) return ds[0];
      const fs = (0, Gs.i)(Gs.Y, Ks, [Fs(ss, ds)]),
        Ys = null === fs ? "" : function(ss) {
          let ds = ss.length,
            xs = 0;
          for (; xs < Ls.length && ds > Ls.length && ss[ds - Ls.length + xs] === Ls[xs];) xs++;
          xs === Ls.length && (ds -= Ls.length);
          let fs = "",
            Bs = !1;
          for (let Gs = 0; Gs < ds; Gs++) {
            let ds = ss[Gs];
            "+" === ds ? ds = " " : "%" === ds && (ds = "2" === ss[Gs + 1] && "0" === ss[Gs + 2] ? " " : "_", Gs += 2), -1 !== rs(ws, ds) ? (fs += ds, Bs = !1) : Bs || (fs += "_", Bs = !0)
          }
          return fs
        }(fs[1]);
      return "" === Ys ? ds[0] : Ns[xs].tag + " " + Ys
    }

    function ps(ss, ds) {
      return (0, fs.E)(gs(ss, ds))
    }

    function us(ss, ds, xs) {
      const Gs = (0, Bs.g)(ss);
      let Ys = 0;
      for (; Ys < xs && -1 === rs(Gs, ds[Ys]);) Ys++;
      return (0, fs.i)(gs(Gs, Ys < xs ? ds[Ys] : null))
    }

    function gs(ss, ds) {
      var xs;
      const fs = /[^\n]+/g,
        Es = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Ns = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let Ks = null,
        ws = null,
        Ls = (0, Gs.i)(Gs.Y, fs, [ss]);
      for (; null !== Ls;) {
        const xs = (0, Gs.i)(Gs.Y, Es, [Ls[0]]),
          Vs = null === ds ? -1 : rs(Ls[0], ds);
        if (-1 !== Vs) {
          if (null !== xs) return Os(Ls[0], xs);
          const ss = qs(Ls[0], Vs),
            ds = (0, Gs.i)(Gs.Y, Ys, [Ls[0]]),
            fs = null !== (0, Gs.i)(Gs.Y, Xs, [ss]) ? ss : null === ds ? null : ds[1],
            Bs = null === fs ? null : (0, Gs.i)(Gs.Y, Ns, [fs]);
          if (null !== Bs && "" !== Bs[1]) return Bs[1]
        }
        null !== xs && (null === Ks ? Ks = xs[0] : null === ws && xs[0] !== Ks && (ws = 0 === rs(xs[0], Bs.c) ? is(Ls[0], xs) : xs[0])), Ls = (0, Gs.i)(Gs.Y, fs, [ss])
      }
      return null !== (xs = ws) && void 0 !== xs ? xs : null === Ks ? "none" : "own"
    }
    const es = /:(\d+):(\d+)\)?$/;

    function Rs(ss, ds) {
      const xs = (0, Gs.i)(Gs.Y, es, [ds]);
      return null === xs ? ss : ss + ":" + xs[1] + ":" + xs[2]
    }

    function Ss(ss) {
      const ds = /[^\n]+/g,
        xs = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let fs = null,
        Bs = "",
        Es = !1,
        qs = (0, Gs.i)(Gs.Y, ds, [ss]);
      for (; null !== qs;) {
        const Ns = (0, Gs.i)(Gs.Y, xs, [qs[0]]),
          Ks = null === Ns ? (0, Gs.i)(Gs.Y, Ys, [qs[0]]) : null,
          ws = null !== Ks && null !== (0, Gs.i)(Gs.Y, Xs, [Ks[1]]) && 0 !== rs(Ks[1], "wasm:") ? Ks[1] : null;
        if (null === fs) null !== Ns ? (fs = Ns[2], Bs = Ns[4]) : null !== ws && (fs = "");
        else if (null !== Ns) {
          if (Es = !0, "" !== Ns[1]) return {
            reader: "inline",
            frame: Rs("blob", qs[0])
          };
          if (Ns[2] !== fs) {
            const ss = "moz-extension" === Ns[3] || "safari-web-extension" === Ns[3];
            let ds = "";
            for (let xs = 0; xs < Ns[5].length && xs < 20; xs++) ds += Ns[5][xs];
            return {
              reader: ss ? Ns[3] : Ns[2],
              frame: Rs("" === ds ? "-" : ds, qs[0])
            }
          }
          if (Ns[4] !== Bs) return {
            reader: "inline",
            frame: Rs("inline", qs[0])
          }
        } else if (null !== ws) {
          const ss = -1 !== rs(qs[0], "userscript") || -1 !== rs(qs[0], ".user.js");
          return {
            reader: ss ? "userscript" : "inline",
            frame: Rs(ss ? "userscript" : "eval", qs[0])
          }
        }
        qs = (0, Gs.i)(Gs.Y, ds, [ss])
      }
      const Ns = Es ? "own" : "unknown";
      return {
        reader: Ns,
        frame: Ns
      }
    }

    function bs(ss) {
      return (0, fs.f)(Ss(ss).reader)
    }

    function Ws(ss, ds) {
      return (0, fs.c)(Zs(ds), Ss(ss).frame)
    }

    function cs(ss, ds) {
      if (null === ss) return null;
      let xs = "";
      for (let fs = rs(ss, "://") + 3; fs < ss.length && "/" !== ss[fs]; fs++) xs += ss[fs];
      return (0, fs.k)(xs, ds)
    }

    function Hs(ss) {
      return Ss(ss).reader
    }
    const vs = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function Us(ss) {
      let ds = "",
        xs = 0,
        fs = 0;
      for (let Bs = 0; Bs <= ss.length; Bs++)
        if (Bs === ss.length || "\n" === ss[Bs]) {
          let Ys = "";
          for (let ds = fs; ds < Bs; ds++) Ys += ss[ds];
          if (1 === xs && null !== (0, Gs.i)(Gs.Y, vs, [Ys])) {
            fs = Bs + 1;
            continue
          }
          1 === xs ? xs = 2 : 0 === xs && -1 !== rs(Ys, "://") && (xs = 1), ds += Ys + "\n", fs = Bs + 1
        } return ds
    }

    function Ts(ss) {
      return (0, fs.z)(Ss(Us(ss)).reader)
    }

    function ys(ss, ds) {
      return (0, fs.x)(Zs(ds), Ss(Us(ss)).frame)
    }

    function Zs(ss) {
      if ("string" !== typeof ss || 0 === ss.length) return "-";
      let ds = 2166136261;
      const xs = ss.length < 4096 ? ss.length : 4096;
      for (let Bs = 0; Bs <= xs; Bs++) ds ^= Bs === xs ? ss.length : (0, Gs.i)(Gs.ib, ss, [Bs]), ds = ds + (ds << 1) + (ds << 4) + (ds << 7) + (ds << 8) + (ds << 24) >>> 0;
      let fs = "";
      for (let Bs = 28; Bs >= 0; Bs -= 4) fs += "0123456789abcdef" [ds >>> Bs & 15];
      return fs
    }
  },
  38950: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    const fs = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  36491: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      e: () => fs
    });
    const fs = "bloxd-wasm-joined",
      Bs = "bloxd-wasm-first-view"
  },
  44468: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      followPageUiPack: () => ME,
      loadGameAheadOfCode: () => lX,
      packForGame: () => nE,
      playWasmGame: () => Yq,
      prefetchWasmPreviews: () => UX,
      setGamePackConfirm: () => hr,
      startWasmPlay: () => jq,
      startWasmPreviews: () => vX
    });
    var fs = xs(856),
      Bs = xs(1469),
      Gs = xs(724),
      Ys = xs(42404),
      Xs = xs(2367),
      rs = xs(19),
      Es = xs(6184),
      qs = xs(1607),
      Ns = xs(2078),
      Ks = xs(1621),
      ws = xs(36859),
      Ls = xs(1536),
      Vs = xs(11033),
      Fs = xs(849),
      is = xs(4622),
      Os = xs(2209),
      ps = xs(4656);
    let us = null,
      gs = null,
      es = null,
      Rs = !1,
      Ss = "previews",
      bs = null,
      Ws = !1,
      cs = 0;

    function Hs(ss) {
      Ss = ss
    }

    function vs(ss) {
      var ds;
      const xs = ss instanceof Error ? ss.name : null;
      return null !== (ds = Fs.e.find((ss => ss === xs))) && void 0 !== ds ? ds : "other"
    }

    function Us() {
      us ??= performance.now()
    }

    function Ts(ss) {
      gs ??= performance.now(), bs = ss, cs > 0 && ys()
    }

    function ys() {
      null !== gs && null !== bs && (0, Ls.K)("wasm_loaded", gs, `${bs}:${(0,is.o)()}`)
    }
    const Zs = {
      ready: () => {
        Os.c.markAdmissionAwaited()
      },
      adEnded: () => {
        Os.c.markJoinAdEnded()
      },
      admitted: () => {
        Os.c.markAdmitted()
      }
    };
    var Cs = xs(42548),
      As = xs(42505),
      zs = xs(39642),
      as = xs(1831),
      ls = xs(42378),
      os = xs(10988),
      ms = xs(8247),
      Is = xs(44477),
      Qs = xs(6592),
      ks = xs(39226),
      Ps = xs(44413),
      ns = xs(44353);
    const Ms = {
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

    function ts(ss) {
      const ds = {
        ...Ps.e[ss]
      };
      for (const xs of Object.keys(Ms[ss])) delete ds[xs];
      return ds
    }

    function hs() {
      var ss, ds;
      return null === (ss = null === (ds = (0, ks.g)()) || void 0 === ds ? void 0 : ds.localPlayerAlive()) || void 0 === ss || ss
    }

    function Ds() {
      var ss, ds;
      return null !== (ss = null === (ds = (0, ks.g)()) || void 0 === ds ? void 0 : ds.localDeaths()) && void 0 !== ss ? ss : null
    }
    const sj = {
        current: hs,
        watch: ss => {
          let ds = hs(),
            xs = Ds();
          return (0, Qs.u)((() => {
            const fs = hs(),
              Bs = Ds(),
              Gs = null !== Bs && null !== xs && Bs !== xs;
            xs = Bs, Gs ? (ds || ss(!0), ss(!1), fs && ss(!0), ds = fs) : fs !== ds && (ds = fs, ss(fs))
          }))
        }
      },
      jj = {
        states: {
          ...ts("states"),
          localPlayerAlive: sj
        },
        events: {
          ...ts("events"),
          localPlayerAliveSet: {
            watch: sj.watch
          }
        },
        commands: {
          ...ts("commands"),
          respawn: () => {
            var ss;
            null === (ss = (0, ks.g)()) || void 0 === ss || ss.respawn()
          },
          playEmote: ss => {
            var ds;
            null === (ds = (0, ks.g)()) || void 0 === ds || ds.send(ns.d.PlayEmote, (0, ns.H)({
              CY: ss
            }))
          },
          applyTemporaryThirdPerson: ss => {
            var ds;
            let {
              durationMs: xs
            } = ss;
            null === (ds = (0, ks.g)()) || void 0 === ds || ds.thirdPersonFor(xs)
          },
          bindCustomButtonKeys: ss => {
            var ds;
            null === (ds = (0, ks.g)()) || void 0 === ds || ds.bindCustomButtonKeys(ss)
          },
          pressCustomButton: ss => {
            var ds;
            let {
              id: xs,
              down: fs
            } = ss;
            null === (ds = (0, ks.g)()) || void 0 === ds || ds.pressCustomButton(xs, fs)
          },
          setLookSensitivity: () => {},
          wakeUp: ss => {
            const ds = (0, ns.U)({
                bX: ss
              }),
              xs = () => {
                const ss = (0, ks.g)();
                return !(null !== ss && void 0 !== ss && ss.isSessionLive) || ss.send(ns.d.StopSleeping, ds)
              };
            if (!xs()) {
              const ss = (0, Qs.u)((() => {
                xs() && ss()
              }))
            }
          },
          setCameraZoom: ss => {
            var ds;
            null === (ds = (0, ks.g)()) || void 0 === ds || ds.setCameraZoom(ss)
          }
        },
        queries: ts("queries"),
        lookups: {
          ...ts("lookups"),
          cameraZoom: () => {
            var ss, ds;
            return null !== (ss = null === (ds = (0, ks.g)()) || void 0 === ds ? void 0 : ds.cameraZoom()) && void 0 !== ss ? ss : 0
          }
        }
      };
    var dj = xs(39244),
      xj = xs(39231),
      fj = xs(39236),
      Jj = xs(44480),
      Bj = xs(1484),
      Gj = xs(131),
      Yj = xs(5932),
      Xj = xs(2864),
      rj = xs(1389);
    const Ej = {
      JE: () => (0, Bj.f)(),
      inbuiltOverwritten: () => Yj.e,
      reflectApplyHit: () => rj.b,
      definerHit: () => Gj.currentUrl.c,
      emitReplaced: () => (0, rs.d)(),
      confirmMesh: () => (0, Xj.b)(),
      confirmMeshHitStack: () => (0, Xj.c)()
    };
    var qj = xs(39250),
      Nj = xs(44491);
    var Kj = xs(16),
      wj = xs(2371),
      Lj = xs(2330),
      Vj = xs(2424),
      Fj = xs(1418),
      ij = xs(1477),
      Oj = xs(39070);

    function pj() {
      return ij.h.get().getCurrentLanguageCode()
    }

    function uj(ss) {
      const ds = () => {
        ss({
          translate: (ss, ds) => (0, Fj.y)(pj(), ss, ds),
          keyBindingText: ss => {
            const ds = (0, Lj.u)(ss, Kj.c.get("isTouchScreen"));
            return null !== ds ? (0, Fj.B)(pj(), ds.translationKey, ds.params) : (0, Lj.q)((0, Lj.t)(ss))
          },
          socialBadge: Vj.i,
          hiddenNames: wj.e.shown,
          loadsFontRest: (0, Oj.b)(pj())
        })
      };
      let xs = !1;
      const fs = () => {
        const ss = pj();
        (0, Fj.m)(ss).then((() => {
          xs || ss !== pj() || ds()
        }))
      };
      let Bs = (0, Vj.k)();
      ds(), fs();
      const Gs = [(0, ij.i)((() => {
        ds(), fs()
      })), (0, rs.m)("customBindingsChanged", ds), (0, rs.m)("appManagerUpdated|isTouchScreen", ds), (0, Vj.d)((() => {
        const ss = (0, Vj.k)();
        ss !== Bs && (Bs = ss, ds())
      })), wj.e.subscribe(ds)];
      return () => {
        xs = !0;
        for (const ss of Gs) ss()
      }
    }
    var gj = xs(1423),
      ej = xs(5843),
      Rj = xs(39299);
    const Sj = {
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
      wasmScreens: gj.wasmScreens
    };
    let bj = null;

    function Wj(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === bj ? function(ss) {
        var ds, xs;
        let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [Bs, Gs] = ss.split(":"), Ys = null !== (ds = null === (xs = Sj[Bs]) || void 0 === xs ? void 0 : xs[Gs]) && void 0 !== ds ? ds : ss;
        return Ys.replace(/\{\{(\w+)\}\}/g, ((ss, ds) => {
          var xs;
          return null !== (xs = fs[ds]) && void 0 !== xs ? xs : ss
        }))
      }(ss, ds) : bj(ss, ds)
    }

    function cj(ss, ds) {
      (0, ej.e)();
      const xs = document.createElement("div");
      xs.setAttribute("role", "alertdialog"), xs.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const fs = document.createElement("div");
      fs.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const Bs = document.createElement("h2");
      Bs.textContent = Wj(ss.title);
      const Gs = document.createElement("p");
      if (Gs.textContent = Wj(ss.help, ss.helpValues), Gs.style.whiteSpace = "pre-line", fs.append(Bs, Gs), ss.discordLink) {
        const ss = document.createElement("a");
        ss.href = Rj.d, ss.target = "_blank", ss.rel = "noreferrer", ss.style.color = "#8ab4ff", ss.textContent = Wj("wasmScreens:reportOnDiscord"), fs.append(ss)
      }
      const Ys = document.createElement("div");
      return Ys.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", fs.append(Ys), xs.append(fs), document.body.append(xs), new Promise((fs => {
        const Bs = ss => {
            null === ds || void 0 === ds || ds.removeEventListener("abort", Gs), xs.remove(), fs(ss)
          },
          Gs = () => {
            Bs(!1)
          };
        null === ds || void 0 === ds || ds.addEventListener("abort", Gs, {
          once: !0
        });
        const Xs = (ss, ds) => {
          const xs = document.createElement("button");
          xs.textContent = Wj(ss), xs.style.cssText = "padding:0.5rem 1.25rem;font:inherit", xs.addEventListener("click", (() => {
            Bs(ds)
          })), Ys.append(xs)
        };
        null !== ss.cancel && Xs(ss.cancel, !1), Xs(ss.confirm, !0)
      }))
    }
    var Hj = xs(10980),
      vj = xs(750),
      Uj = xs(755),
      Tj = xs(2400),
      yj = xs(447),
      Zj = xs(2822),
      Cj = xs(38903),
      Aj = xs(2827),
      zj = xs(42050),
      aj = xs(6460),
      lj = xs(44437),
      oj = xs(1052),
      mj = xs(1015),
      Ij = xs(1045),
      Qj = xs(4665),
      kj = xs(2396),
      Pj = xs(2868),
      nj = xs(5154);
    let Mj = null;
    var tj = xs(1429),
      hj = xs(1446),
      Dj = xs(2221),
      sd = xs(5747),
      jd = xs(5821),
      dd = xs(5334),
      xd = xs(57),
      fd = xs(980),
      Jd = xs(1071),
      Bd = xs(976),
      Gd = xs(36538),
      Yd = xs(970),
      Xd = xs(44494),
      rd = xs(6595),
      Ed = xs(5770);
    var qd = xs(5787),
      Nd = xs(31);

    function Kd(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var xs;
        const fs = ds(),
          Bs = ss ? fs.getContext("webgl") : fs.getContext("webgl2");
        return null !== Bs && (null === (xs = Bs.getExtension("WEBGL_lose_context")) || void 0 === xs || xs.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var wd = xs(38911),
      Ld = xs(1538),
      Vd = xs(39616);
    const Fd = "[bloxd-wasm-client]",
      Od = [6e4, 12e4];
    let pd, ud = null;

    function gd(ss, ds) {
      clearTimeout(pd), ud = ss;
      const xs = (ss, fs, Bs) => {
        pd = setTimeout((() => {
          const {
            due: Bs,
            filledBefore: Gs
          } = (0, wd.e)(), Ys = function(ss, ds, xs) {
            if (!(0, Vd.c)()) return "gate";
            const fs = ss.joined();
            return null === fs ? "no-game" : fs !== ud ? "other-game" : ss.halted() ? "halted" : ds > 0 ? null : xs > 0 ? "filled-before" : "none-listed"
          }(ds, Bs, Gs);
          if ((0, Ld.logClientMeasurement)("wasm_cache_fill", {
              due: Bs,
              filledBefore: Gs,
              atS: fs / 1e3
            }, {
              result: null !== Ys && void 0 !== Ys ? Ys : "filling"
            }), null === Ys) {
            console.info(`${Fd} wasm cache fill: downloading ${Bs} module(s) for the HTTP cache, ${fs/1e3} s after playable`);
            const ss = performance.now();
            return void(0, wd.f)().then((ds => {
              let {
                downloaded: xs,
                failed: fs
              } = ds;
              const Bs = (0, wd.e)().due,
                Gs = Math.round(performance.now() - ss),
                Ys = fs > 0 ? "failed" : Bs > 0 ? "left" : "filled";
              (0, Ld.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: xs,
                failed: fs,
                left: Bs,
                ms: Gs
              }, {
                result: Ys
              }), console.info(`${Fd} wasm cache fill ${Ys}: ${xs} downloaded, ${fs} failed, ${Bs} still due, ${Gs} ms`)
            }))
          }
          const Xs = "gate" === Ys ? void 0 : Od[ss + 1],
            rs = `${Fd} wasm cache fill skipped: ${Ys}, ${fs/1e3} s after playable, ${`${Bs} module(s) due, ${Gs} filled before`}${void 0===Xs?"":"; checking again later"}`;
          "none-listed" === Ys || "filled-before" === Ys ? console.info(rs) : "gate" !== Ys && console.warn(rs), void 0 !== Xs && xs(ss + 1, Xs, Xs - fs)
        }), Bs)
      };
      xs(0, Od[0], Od[0])
    }
    var ed = xs(1176);
    var Rd = xs(40912),
      Sd = xs(44503);
    class bd {
      constructor(ss, ds, xs) {
        this.showView = ss, this.holdForAd = ds, this.render = xs
      }
      pointerUnlockRequestsChanged() {
        (0, Xd.y)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, Xd.o)())
        }]
      }
      setGameViewShown(ss) {
        this.showView(ss)
      }
      setGameView(ss) {
        (0, Sd.i)(ss)
      }
      videoAdHold(ss, ds) {
        this.holdForAd(ss, ds)
      }
      gameRender() {
        return this.render()
      }
    }
    class Wd {
      leave(ss) {
        ! function(ss) {
          if (null !== (0, Ks.d)().websocketUrl) try {
            (0, Qs.G)().leaveGame(ss)
          } finally {
            (0, Ks.s)({
              websocketUrl: null
            })
          }
        }(ss)
      }
      isReplay() {
        return !1
      }
    }
    class cd {
      constructor(ss) {
        this.workMs = ss
      }
      watchFrameStarts(ss) {
        return (0, Qs.p)(ss)
      }
      watchFrames(ss) {
        return (0, Qs.m)(ss)
      }
      watchTicks(ss) {
        return (0, Qs.u)(ss)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Hd = xs(39303),
      vd = xs(1625),
      Ud = xs(44507);

    function Td(ss) {
      return ss >= 0 ? Math.min(1, ss) : 0
    }

    function yd(ss, ds) {
      const {
        fade: xs
      } = ss;
      return null === xs || ds - xs.at >= xs.ms ? ss.volume : xs.from + (ss.volume - xs.from) * Math.max(0, (ds - xs.at) / xs.ms)
    }

    function Zd(ss) {
      const ds = Object.entries(ss),
        xs = new Uint32Array(ds.length);
      let fs = 0;
      for (const [Ys, [, Xs]] of ds.entries()) xs[Ys] = Xs.length, fs += Xs.length;
      const Bs = new Float64Array(3 * fs);
      let Gs = 0;
      for (const [, Ys] of ds)
        for (const ss of Ys) Bs.set(ss, Gs), Gs += 3;
      return {
        blocks: ds.map((ss => {
          let [ds] = ss;
          return ds
        })).join("\0"),
        counts: xs,
        values: Bs
      }
    }
    class Cd {
      constructor(ss, ds) {
        this.core = ss, this.warn = ds, this.latest = 0
      }
      async feed() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ad;
        const ds = ++this.latest;
        let xs;
        try {
          xs = await ss()
        } catch (fs) {
          return void(this.core.isStopped || ds !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", fs))
        }
        ds === this.latest && (this.core.setBlockColours(xs) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Ad() {
      return Zd((await xs.e(259).then((() => xs(36915)))).averageColors)
    }
    var zd = xs(6603),
      ld = xs(6612),
      od = xs(39200),
      md = xs(5121),
      Id = xs(38865),
      Qd = xs(39167),
      kd = xs(735),
      Pd = xs(40206),
      nd = xs(726),
      Md = xs(456),
      td = xs(39117);
    const hd = [3e4, 12e4, 3e5];
    class Dd extends Error {}
    const sx = {
      mobTypes: kd.n,
      vehicleTypes: Pd.d,
      mobAiStates: kd.m,
      playerPoses: nd.p
    };
    var jx = xs(39103),
      dx = xs(39136),
      xx = xs(39193),
      fx = xs(4615),
      Jx = xs(44513),
      Bx = xs(44516),
      Gx = xs(2893),
      Yx = xs(42368),
      Xx = xs(6629),
      rx = xs(3820);
    const Ex = rx.u.KeysDisabled | rx.u.LookFrozen | rx.u.ClicksSuppressed,
      qx = Gx.j;
    var Nx = (0, Bx.d)("resumingConn");
    class Kx {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = ss, this.now = ds, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, Nx, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Yx.b({
          reconnect: ss => this.reconnect(ss),
          isLive: () => ss.isLive(),
          onReconnected: ds => {
            this.landed = ds, ss.onReconnected(ds), this.landIfResumed()
          },
          onGaveUp: (ds, xs) => {
            this.abortAttempt(), ss.onGaveUp(ds, xs)
          },
          freeze: ds => {
            ss.Rk(ds), (0, Xx.j)(Ex, ds ? Ex : 0, "reconnectFreeze")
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
        return (0, Jx.e)(this, Nx)[Nx]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(ss) {
        let {
          conn: ds,
          graceMs: xs,
          sessionBased: fs,
          replayOffer: Bs
        } = ss;
        this.session.onInitialInfo(xs, fs), this.isResuming() && (this.initialInfoConn = ds, this.initialInfoOffer = Bs, this.landIfResumed())
      }
      onResumeComplete(ss) {
        0 !== ss && (ss === (0, Jx.e)(this, Nx)[Nx] ? ((0, Jx.e)(this, Nx)[Nx] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ss))
      }
      onDropped(ss) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Jx.e)(this, Nx)[Nx] = 0, this.session.onConnectionLost(ss)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Jx.e)(this, Nx)[Nx] = 0, this.session.end()
      }
      reconnect(ss) {
        const ds = this.attempt;
        if (null !== ds && this.awaitingJoinRoom(ds)) return ds.result;
        this.abortAttempt();
        const xs = new AbortController,
          fs = this.drops,
          Bs = {
            attachedAt: null
          },
          Gs = this.shell.reconnect(ss, xs.signal, (() => {
            Bs.attachedAt = this.now()
          })).then((ss => {
            if (this.clearAttempt(Ys), this.drops !== fs) throw new Error("the resumed room dropped before its attempt settled");
            return ss
          }), (ss => {
            throw this.clearAttempt(Ys), ss
          })),
          Ys = {
            abort: xs,
            socket: Bs,
            result: Gs
          };
        return this.attempt = Ys, Gs
      }
      clearAttempt(ss) {
        this.attempt === ss && (this.attempt = null)
      }
      abortAttempt() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const ds = this.attempt;
        this.attempt = null, null === ds || void 0 === ds || ds.abort.abort(ss)
      }
      awaitingJoinRoom(ss) {
        const ds = ss.socket.attachedAt;
        return null !== ds && this.now() - ds < qx
      }
      releaseSeat(ss) {
        const ds = this.attempt,
          xs = null !== ds && this.awaitingJoinRoom(ds);
        this.abortAttempt(new xj.v), xs || this.shell.releaseSeat(ss)
      }
      landIfResumed() {
        const ss = this.landed;
        if (null !== ss && ss.conn === this.initialInfoConn) {
          const ds = this.initialInfoOffer && this.completedEarlyConn !== ss.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !ds) return void this.session.onResumed();
          (0, Jx.e)(this, Nx)[Nx] = ss.conn, this.session.onResuming()
        }
      }
    }
    var wx = xs(42374),
      Lx = xs(44525),
      Vx = xs(39144),
      Fx = xs(39141),
      ix = xs(2732),
      Ox = xs(2304),
      px = xs(5594),
      ux = xs(39171),
      gx = xs(6847);

    function ex(ss) {
      let {
        pack: ds,
        gameSource: xs
      } = ss;
      if (null !== xs && "" !== xs) return `game:${xs}`;
      if (null === ds) return "default";
      const {
        id: fs,
        version: Bs
      } = ds.metaData;
      if (fs !== ix.m.CUSTOM) return `${fs}@${Bs}`;
      const Gs = [];
      for (const Ys of [ds.textureOverrides, ds.modelOverrides, ds.animations])
        for (const [ss, ds] of Object.entries(null !== Ys && void 0 !== Ys ? Ys : {})) Gs.push(`${ss}:${ds.length}`);
      return `${fs}:${(0,Ox.w)(Gs.join())}`
    }
    var Rx = xs(5813),
      Sx = xs(5134),
      bx = xs(44532),
      Wx = xs(1018),
      cx = xs(5138),
      Hx = xs(117),
      vx = xs(4716),
      Ux = xs(4687),
      Tx = xs(4706),
      yx = xs(4692),
      Zx = xs(5902),
      Cx = xs(5600),
      Ax = xs(39223),
      zx = xs(39219);
    var ax = xs(5315),
      lx = xs(3825),
      ox = xs(1956),
      mx = xs(2017),
      Ix = xs(1530),
      Qx = xs(1079),
      kx = xs(788),
      Px = xs(935),
      nx = xs(42396),
      Mx = xs(3831),
      tx = xs(6624),
      hx = xs(4348),
      Dx = xs(44535);
    const sf = 1e3 / 72,
      jf = 1e3,
      df = {
        look: 1 / 0,
        press: 1 / 0
      };
    let xf = null,
      ff = !1;

    function Jf(ss, ds) {
      if (!ff) return;
      null !== xf && xf[ds ? "lookStamps" : "pressStamps"]++;
      const xs = ds ? "look" : "press";
      ss < df[xs] && (df[xs] = ss)
    }

    function Bf(ss, ds, xs, fs) {
      if ("mid_frames" !== ds) return ss;
      const {
        parts: Bs,
        overridden: Gs
      } = (0, yx.j)();
      if (!Bs.has("transfer")) return console.info(`[mid frames] parts ${[...Bs].join(",")||"none"}: no transfer`), ss;
      Gs && console.info(`[mid frames] parts ${[...Bs].join(",")}`);
      const Ys = xs ? fs ? function() {
        var ss;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const ds = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === ds || void 0 === ds || null === (ss = ds.getExtension("WEBGL_lose_context")) || void 0 === ss || ss.loseContext(), null !== ds
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== Ys ? (console.info(`[mid frames] none this session: ${Ys}`), ss) : ss.transferControlToOffscreen()
    }
    class Gf {
      constructor() {
        this.element = null
      }
      set(ss) {
        if (ss === (null !== this.element)) return;
        var ds;
        if (!ss) return null === (ds = this.element) || void 0 === ds || ds.remove(), void(this.element = null);
        const xs = document.createElement("div");
        xs.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(xs), xs.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = xs
      }
    }
    class Yf {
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
    class Xf {
      constructor(ss, ds, xs) {
        var fs, Bs;
        this.arm = ss, this.offscreen = ds, this.host = xs, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Gf, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, hx.p)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Yf(null === (fs = this.lagSamples) || void 0 === fs ? void 0 : fs.raf), this.lagMid = new Yf(null === (Bs = this.lagSamples) || void 0 === Bs ? void 0 : Bs.mid), this.parts = void 0, this.partsOverridden = void 0;
        const {
          parts: Gs,
          overridden: Ys
        } = (0, yx.j)();
        this.parts = Gs, this.partsOverridden = Ys, this.since = performance.now(), ff = !0, df.look = 1 / 0, df.press = 1 / 0, null !== this.lagSamples && (xf = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(ss, ds, xs, fs) {
          window.__bloxdMidFrameLag = () => ({
            arm: ss,
            offscreen: ds,
            raf: rf(xs.raf),
            mid: rf(xs.mid),
            counts: {
              ...fs
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, xf))
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer")
      }
      holds(ss, ds) {
        return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && ss && !(0, Dx.i)(jf, ds)
      }
      animationFrame(ss) {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.skip("late")), null !== this.lastRafMs && (this.intervals.push(ss - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = ss
      }
      afterAnimationFrame(ss, ds, xs) {
        const fs = performance.now();
        "drawn" === ds && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, fs, !0));
        const Bs = this.host.inGame();
        if (this.hold.set(this.holds(Bs, fs)), fs - this.since >= 6e4 && this.iE(fs), !this.drawsMids) return;
        const Gs = this.intervalMs(),
          Ys = this.skipWhy(Bs, Gs, ds, fs - xs, fs);
        null === Ys ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, ss + Gs / 2 - fs))) : this.skip(Ys)
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), ff = !1, this.iE(performance.now())
      }
      skipWhy(ss, ds, xs, fs, Bs) {
        return ss ? document.hidden ? "hidden" : (0, Dx.i)(jf, Bs) ? "projected" : ds >= sf && ds <= 20 ? "paced" === xs ? "gpu_paced" : Math.max(fs, this.midCostMs) > ds / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, Dx.i)(jf, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const ss = performance.now(),
          ds = this.host.runMid(ss);
        switch (this.midCostMs = performance.now() - ss, ds) {
          case zd.Sb.Drawn:
            this.midDrawn++, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case zd.Sb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case zd.Sb.NotDrawn:
            this.skip("not_drawn");
            break;
          case zd.Sb.Refused:
            this.skip("refused"), this.countRefusal(ss)
        }
      }
      intervalMs() {
        var ss;
        const ds = [...this.intervals].sort(((ss, ds) => ss - ds));
        return 0 === ds.length ? Number.NaN : null !== (ss = ds[ds.length >> 1]) && void 0 !== ss ? ss : Number.NaN
      }
      skip(ss) {
        var ds;
        this.skips.set(ss, (null !== (ds = this.skips.get(ss)) && void 0 !== ds ? ds : 0) + 1), null !== this.lagSamples && this.count(`skip_${ss}`)
      }
      countRefusal(ss) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const ds = this.host.midRefusal(ss);
        0 === ds && this.count("refused_unexplained");
        for (let xs = 0; xs < 32; xs++) ds & 1 << xs && this.count(`refused_bit_${xs}`)
      }
      count(ss) {
        var ds;
        null !== this.lagSamples && null !== xf && (xf[ss] = (null !== (ds = xf[ss]) && void 0 !== ds ? ds : 0) + 1)
      }
      drew(ss, ds, xs) {
        const fs = xs ? Math.min(df.look, df.press) : df.look;
        fs !== 1 / 0 && ss.add(ds - fs), df.look = 1 / 0, xs && (df.press = 1 / 0)
      }
      iE(ss) {
        var ds, xs;
        const fs = (ss - this.since) / 1e3;
        if (0 === this.rafDrawn || fs <= 0) return void(this.since = ss);
        const Bs = this.intervalMs(),
          Gs = {
            seconds: Math.round(fs),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / fs * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(Bs) ? Math.round(10 * Bs) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count
          };
        for (const [Ys, Xs] of this.skips) Gs[`skip_${Ys}`] = Xs;
        (0, Ld.logClientMeasurement)("mid_frames", Gs, {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }), this.since = ss, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Yf(null === (ds = this.lagSamples) || void 0 === ds ? void 0 : ds.raf), this.lagMid = new Yf(null === (xs = this.lagSamples) || void 0 === xs ? void 0 : xs.mid)
      }
    }

    function rf(ss) {
      const ds = [...ss].sort(((ss, ds) => ss - ds)),
        xs = ss => {
          var xs;
          return 0 === ds.length ? null : null !== (xs = ds[Math.min(ds.length - 1, Math.ceil(ss * ds.length) - 1)]) && void 0 !== xs ? xs : null
        };
      return {
        n: ds.length,
        p50: xs(.5),
        p90: xs(.9),
        p99: xs(.99)
      }
    }
    const Ef = new Set([zd.wb.KeyDown, zd.wb.MouseMove, zd.wb.MouseDown, zd.wb.Wheel, zd.wb.TouchStart, zd.wb.TouchMove]);

    function qf(ss) {
      return (ss.shiftKey ? zd.Tb.Shift : 0) | (ss.ctrlKey ? zd.Tb.Ctrl : 0) | (ss.altKey ? zd.Tb.Alt : 0) | (ss.metaKey ? zd.Tb.Meta : 0) | ("repeat" in ss && ss.repeat ? zd.Tb.Repeat : 0) | (ss.isTrusted ? 0 : zd.Tb.Untrusted | function(ss) {
        try {
          const {
            editable: ds,
            outsideView: xs
          } = (0, nx.d)(ss.target);
          return (ds ? zd.Tb.UntrustedEditable : 0) | (xs ? zd.Tb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(ss))
    }

    function Nf(ss) {
      return "touchOnly" !== (0, kx.d)() && "function" === typeof ss.requestPointerLock && !(0, Qx.f)(navigator.userAgent)
    }

    function Kf(ss) {
      return 0 === ss.button ? ss.altKey ? tx.i["Alt+Left Click"] : tx.i.Mouse1 : 1 === ss.button ? tx.i.Mouse2 : tx.i.Mouse3
    }
    const wf = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Lf = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Vf = 32768,
      Ff = 1;

    function Of(ss) {
      return Math.min(Math.max(Math.round(ss), 0), 65535)
    }

    function pf(ss, ds, xs) {
      const fs = [],
        Bs = (ss, ds, xs, Bs) => {
          const Gs = ss => {
            (0, mx.w)(ss) || xs(ss)
          };
          ss.addEventListener(ds, Gs, Bs), fs.push((() => {
            ss.removeEventListener(ds, Gs, Bs)
          }))
        },
        Gs = {
          capture: !0,
          passive: !0
        },
        Ys = (ss, xs, fs, Bs, Gs) => (!(0, Mx.d)() || !Ef.has(ss)) && (ds(ss, xs, fs, Bs, Gs), !0),
        Xs = () => document.pointerLockElement === ss,
        rs = (0, Px.f)(),
        Es = ss => {
          ss.ctrlKey && xs.ctrlCombosAreGames() && !(0, Xx.h)(ss.target) && ss.preventDefault()
        },
        qs = (ss, fs, Bs) => {
          xs.inspect(ss, fs, !1), ds(zd.wb.KeyUp, fs, 0, 0, (0, lx.q)(Bs, ss.timeStamp)), xs.keyReleased(fs)
        },
        Ns = new Map,
        Ks = (ss, ds, xs) => ss[xs] || ("AltRight" === ds || "ControlLeft" === ds) && ss.getModifierState("AltGraph"),
        ws = new Map,
        Ls = () => {
          Ns.clear(), ws.clear()
        },
        Vs = ss => {
          if (ss.isTrusted && document.hasFocus())
            for (const [ds, xs] of ws) ws.delete(ds), Ks(ss, ds, xs) || (Ns.delete(ds), qs(ss, tx.i[ds], qf(ss)))
        };
      ss.tabIndex = -1;
      let Fs = 0,
        is = 0;
      const Os = () => {
          const ds = ss.getBoundingClientRect();
          Fs = ds.left, is = ds.top
        },
        ps = !xs.canLock(),
        us = ps && (0, Qx.f)(navigator.userAgent);
      let gs = "mouse";
      const es = () => !Xs() && ("mouse" === gs || !xs.touchUiShown()),
        Rs = (ss, ds, xs) => {
          const fs = (Of(ss.clientX - Fs) | Of(ss.clientY - is) << 16) >>> 0;
          Ys(zd.wb.MouseMove, zd.Vb.Point, ds, xs, fs)
        };
      let Ss = !1,
        bs = 0;
      const Ws = () => {
        Ss && (Ss = !1, xs.viewShown() && (0, Xd.M)())
      };
      fs.push((() => {
        clearTimeout(bs)
      })), Bs(window, "keydown", (ss => {
        "Escape" === ss.key ? (0, Xd.F)(!0) : ss.repeat || (0, Xx.h)(ss.target) || (Ss = !0, clearTimeout(bs), bs = window.setTimeout(Ws, 0))
      }), Gs), Bs(window, "keydown", (ss => {
        Ws(), Es(ss), Vs(ss);
        const ds = tx.i[ss.code];
        if ("number" !== typeof ds || !xs.viewShown()) return;
        const fs = (0, Xx.h)(ss.target);
        fs || !xs.prevents(ds) && !wf.has(ss.code) || ss.preventDefault(), ss.repeat || xs.inspect(ss, ds, !0), Ys(zd.wb.KeyDown, ds, 0, 0, (0, lx.q)(qf(ss), ss.timeStamp)) && Ns.set(ss.code, ds), fs || xs.keyPressed(ds)
      }), {
        capture: !1,
        passive: !1
      }), Bs(window, "keyup", (ss => {
        "Escape" === ss.key && (0, Xd.F)(!1), Es(ss), Ns.delete(ss.code), ws.delete(ss.code), Vs(ss);
        const ds = tx.i[ss.code];
        "number" === typeof ds && qs(ss, ds, qf(ss))
      }), {
        capture: !0,
        passive: !1
      }), Bs(window, "mousemove", (ss => {
        "mouse" === gs && es() ? Rs(ss, ss.movementX, ss.movementY) : Xs() ? (Jf(ss.timeStamp, !0), Ys(zd.wb.MouseMove, zd.Vb.Stamped, ss.movementX, ss.movementY, (0, lx.q)(0, ss.timeStamp))) : Ys(zd.wb.MouseMove, 0, ss.movementX, ss.movementY, 0)
      }), Gs);
      let cs = 0,
        Hs = 0;
      const vs = [];
      let Us = !1,
        Ts = !1;
      Bs(ss, "mousedown", (ss => {
        if ((0, Mx.d)()) return;
        Vs(ss);
        const fs = 1 << ss.button;
        if (!Xs() && (0, Xd.L)() && (0, Xd.h)() && (Ts = !0, !Us)) return void(cs |= fs);
        cs &= ~fs;
        const Bs = ss.button <= 2 ? Kf(ss) : void 0;
        void 0 !== Bs && (vs[ss.button] = Bs, xs.inspect(ss, Bs, !0)), es() && Rs(ss, 0, 0), ds(zd.wb.MouseDown, ss.button, ss.clientX, ss.clientY, (0, lx.q)(qf(ss), ss.timeStamp)), Hs |= fs, void 0 !== Bs && xs.keyPressed(Bs)
      }), Gs), Bs(window, "mouseup", (ss => {
        var fs;
        Vs(ss);
        const Bs = 1 << ss.button,
          Gs = 0 !== (cs & ~Hs & Bs);
        if (cs &= ~Bs, Hs &= ~Bs, Gs) return;
        const Ys = ss.button <= 2 ? null !== (fs = vs[ss.button]) && void 0 !== fs ? fs : Kf(ss) : void 0;
        void 0 !== Ys && xs.inspect(ss, Ys, !1), ds(zd.wb.MouseUp, ss.button, ss.clientX, ss.clientY, (0, lx.q)(qf(ss), ss.timeStamp)), void 0 !== Ys && xs.keyReleased(Ys)
      }), Gs), Bs(ss, "contextmenu", (ss => {
        ss.preventDefault()
      }), {
        passive: !1
      });
      const ys = ss => {
        (Xs() || (0, Xd.m)() && (0, Ix.u)()) && (ss.ctrlKey || rs && !document.fullscreenElement) && ss.preventDefault()
      };
      Bs(ss, "wheel", (ss => {
        ys(ss), Vs(ss), Ys(zd.wb.Wheel, ss.deltaMode, ss.deltaX, ss.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const Zs = {
          capture: !0,
          passive: !1
        },
        Cs = ss => {
          ss ? window.addEventListener("wheel", ys, Zs) : window.removeEventListener("wheel", ys, Zs)
        };
      Cs((0, Xd.m)()), fs.push((0, Xd.t)(Cs)), fs.push((() => {
        Cs(!1)
      }));
      const As = new Map,
        zs = new Set,
        as = ss => {
          const ds = "stylus" === ss.touchType;
          for (const xs of As.values())
            if (!xs.touched && (ds || Math.abs(ss.clientX - xs.x) <= Ff && Math.abs(ss.clientY - xs.y) <= Ff)) return xs.touched = !0, !0;
          return !1
        },
        ls = ss => 32767 & ss,
        os = new Set,
        ms = ss => xs => {
          Jf(xs.timeStamp, ss === zd.wb.TouchMove);
          const fs = (0, lx.q)(qf(xs), xs.timeStamp);
          ss !== zd.wb.TouchStart && ss !== zd.wb.TouchMove || ((ss, xs) => {
            const fs = ss.touches;
            if (fs)
              for (const Bs of os) {
                let ss = !1;
                for (let ds = 0; ds < fs.length && !ss; ds++) ss = ls(fs[ds].identifier) === Bs;
                ss || (os.delete(Bs), ds(zd.wb.TouchCancel, Bs, 0, 0, xs))
              }
          })(xs, fs);
          const Bs = xs.changedTouches;
          for (let ds = 0; ds < Bs.length; ds++) {
            const xs = Bs[ds];
            if (ss === zd.wb.TouchStart && as(xs) && zs.add(xs.identifier), zs.has(xs.identifier)) {
              ss !== zd.wb.TouchEnd && ss !== zd.wb.TouchCancel || zs.delete(xs.identifier);
              continue
            }
            const Gs = ls(xs.identifier),
              Xs = Ys(ss, Gs, xs.clientX - Fs, xs.clientY - is, fs);
            ss === zd.wb.TouchStart ? Xs && os.add(Gs) : ss !== zd.wb.TouchMove && os.delete(Gs)
          }
        },
        Is = ms(zd.wb.TouchStart);
      Bs(ss, "touchstart", (ss => {
        ss.preventDefault(), (0, Mx.d)() || (xs.touchStarting(), Is(ss))
      }), {
        passive: !1
      }), Bs(ss, "touchmove", ms(zd.wb.TouchMove), Gs), Bs(ss, "touchend", ms(zd.wb.TouchEnd), Gs), Bs(ss, "touchcancel", ms(zd.wb.TouchCancel), Gs);
      const Qs = ss => Vf | 32767 & ss,
        ks = (ss, ds) => {
          Ys(ss, Qs(ds.pointerId), ds.clientX - Fs, ds.clientY - is, (0, lx.q)(qf(ds), ds.timeStamp))
        };
      Bs(window, "pointerdown", (ds => {
        gs = ds.pointerType, "mouse" === ds.pointerType && ds.target !== ss && xs.viewShown() && (0, Xd.N)()
      }), Gs), Bs(ss, "pointerdown", (ss => {
        "pen" === ss.pointerType && 0 === ss.button && (0, Xd.m)() && (0, Ix.u)() && (ss.preventDefault(), (0, Mx.d)() || (As.set(ss.pointerId, {
          x: ss.clientX,
          y: ss.clientY,
          touched: !1
        }), xs.touchStarting(), ks(zd.wb.TouchStart, ss)))
      }), {
        passive: !1
      }), Bs(window, "pointermove", (ss => {
        gs = (ss => us && "touch" === ss.pointerType && 0 === ss.buttons)(ss) ? "mouse" : ss.pointerType, As.has(ss.pointerId) && ks(zd.wb.TouchMove, ss), "mouse" !== gs && es() && Rs(ss, 0, 0)
      }), Gs);
      const Ps = ss => ds => {
        As.delete(ds.pointerId) && ks(ss, ds)
      };
      Bs(window, "pointerup", Ps(zd.wb.TouchEnd), Gs), Bs(window, "pointercancel", Ps(zd.wb.TouchCancel), Gs);
      let ns = 0,
        Ms = !1;
      const ts = () => {
          ns = 0, Ms && xs.coverHeld() || (Os(), xs.resized())
        },
        hs = () => {
          if (Ms && xs.coverHeld()) return;
          const ss = xs.sizeCanvas();
          null !== ss && (Ms = !0, ds(zd.wb.Resize, 0, ss.cssWidth, ss.cssHeight, (0, lx.i)(ss.renderScale))), Os(), xs.resized(), 0 === ns && (ns = requestAnimationFrame(ts))
        };
      Bs(window, "resize", hs, Gs), fs.push(xs.watchRenderScale(hs)), fs.push((() => {
        cancelAnimationFrame(ns)
      })), Bs(window, "focus", (ss => {
        ss.isTrusted && (ds(zd.wb.Focus, 0, 0, 0, 0), xs.viewShown() && (0, Xd.N)())
      }), {
        passive: !0
      });
      const Ds = () => {
          (0, Xd.F)(!1), cs = 0
        },
        sj = () => {
          os.clear(), As.clear(), zs.clear()
        };
      let jj = 0,
        dj = 0;
      Bs(window, "blur", (fs => {
        Ds(), (0, Xd.j)();
        for (const ss of Ns.keys()) {
          const ds = Lf.get(ss);
          void 0 !== ds && ws.set(ss, ds)
        }
        fs.isTrusted && ((ss => {
          for (const [xs, fs] of As) ds(zd.wb.TouchCancel, Qs(xs), fs.x, fs.y, (0, lx.q)(0, ss));
          As.clear()
        })(fs.timeStamp), ds(zd.wb.Blur, zd.s.KeepTouches, 0, 0, 0)), rs && fs.isTrusted && (clearTimeout(dj), dj = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const ss of Ns.values()) qs(fs, ss, 0);
            Ls()
          }
        }), 0)), clearTimeout(jj), jj = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Ix.u)() && xs.viewShown() && ss.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), fs.push((() => {
        clearTimeout(jj), clearTimeout(dj)
      })), Bs(window, "mousedown", (ds => {
        rs && ds.isTrusted && !document.hasFocus() && (0, Ix.u)() && xs.viewShown() && (window.focus(), ss.focus({
          preventScroll: !0
        }))
      }), Gs), Bs(document, "visibilitychange", (() => {
        document.hidden ? (ds(zd.wb.Blur, 0, 0, 0, 0), sj()) : document.hasFocus() && ds(zd.wb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), fs.push((0, Mx.k)((() => {
        Ds(), ds(zd.wb.Blur, zd.s.Release, 0, 0, 0), xs.keysReleased(), Ls(), Hs = 0, sj(), ds(zd.wb.Joystick, 0, 0, 0, 0), document.hasFocus() && ds(zd.wb.Focus, 0, 0, 0, 0)
      })));
      const xj = () => ps && !(0, Xd.m)() ? zd.rc.Lockless : zd.rc.Released,
        fj = () => {
          Xs() && (Us = !1, Ts = !1), ds(zd.wb.PointerLock, Xs() ? zd.rc.Locked : xj(), 0, 0, 0), (0, Xd.K)(Xs())
        };
      return Bs(document, "pointerlockchange", fj, {
        passive: !0
      }), Bs(document, "pointerlockerror", (() => {
        Us ||= Ts, Ts = !1, (0, Xd.r)()
      }), {
        passive: !0
      }), ps && fs.push((0, Xd.t)((() => {
        ds(zd.wb.PointerLock, xj(), 0, 0, 0)
      }))), hs(), ds(document.hasFocus() ? zd.wb.Focus : zd.wb.Blur, 0, 0, 0, 0), fj(), () => {
        for (const ss of fs.splice(0)) ss()
      }
    }
    var uf = xs(5031),
      gf = xs(36572),
      ef = xs(36556),
      Rf = xs(2335);
    const Sf = new Map(tx.b.map(((ss, ds) => [ss, ds]))),
      bf = ["jump", "primary-fire", "alt-fire"],
      Wf = ["primary-fire", "alt-fire"];

    function Hf(ss) {
      return `${Rf.b}${ss}`
    }
    const vf = ["forward", "backward", "left", "right", "sprint", "jump"];

    function Uf(ss) {
      const ds = [];
      for (const xs of ss) {
        const ss = "string" === typeof xs ? tx.i[xs] : void 0;
        "number" === typeof ss && ds.push(ss)
      }
      return ds
    }
    class Tf {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [ss, ds] of Object.entries(tx.e)) this.keys.set(ss, ds);
        this.updateKeySets()
      }
      prevents(ss) {
        return this.preventKeys.has(ss)
      }
      moves(ss) {
        return this.movementKeys.has(ss)
      }
      checks(ss, ds) {
        return (ds ? this.checkedDown : this.checkedUp).has(ss)
      }
      sync(ss, ds) {
        for (const [xs, fs] of this.keys) {
          const Bs = ss(Hf(xs)),
            Gs = Array.isArray(Bs) ? Uf(Bs) : tx.e[xs];
          (Gs.length !== fs.length || Gs.some(((ss, ds) => ss !== fs[ds]))) && this.bind(xs, Gs, ds)
        }
      }
      bind(ss, ds, xs) {
        const fs = Sf.get(ss);
        if (void 0 !== fs) {
          xs(zd.wb.Binding, 0, 0, 0, fs | zd.o.Clear << 8);
          for (const Gs of [...ds, ...null !== (Bs = tx.h[ss]) && void 0 !== Bs ? Bs : []]) {
            var Bs;
            xs(zd.wb.Binding, Gs, 0, 0, fs | zd.o.Add << 8)
          }
          this.keys.set(ss, ds), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const fs of tx.m)
          for (const ds of null !== (ss = this.keys.get(tx.b[fs])) && void 0 !== ss ? ss : []) {
            var ss;
            this.preventKeys.add(ds)
          }
        this.movementKeys.clear();
        for (const fs of vf)
          for (const ss of null !== (ds = this.keys.get(fs)) && void 0 !== ds ? ds : []) {
            var ds;
            this.movementKeys.add(ss)
          }
        for (const [fs, Bs] of [
            [this.checkedDown, bf],
            [this.checkedUp, Wf]
          ]) {
          fs.clear();
          for (const ss of Bs)
            for (const ds of null !== (xs = this.keys.get(ss)) && void 0 !== xs ? xs : []) {
              var xs;
              fs.add(ds)
            }
        }
      }
    }
    var yf = xs(6620),
      Zf = xs(39795);
    const Cf = "[bloxd-wasm-client]";

    function Af() {
      return "inGame" === Kj.c.get("gameState") && !(0, ox.w)()
    }
    let zf = null;

    function af(ss, ds) {
      zf && ds.writePendingInput() && zf.push(function(ss, ds) {
        let xs = "";
        for (const fs of ds) xs += fs.toString(16).padStart(2, "0");
        return xs ? `${ss} ${xs}` : String(ss)
      }(ss, ds.rings.input.written()))
    }
    const lf = [];

    function of(ss, ds, xs, fs) {
      ss === zd.W.InputAction && fs === zd.sb && lf.push(ds.getUint32(xs, !0))
    }
    var mf = xs(44539),
      If = xs(39158);
    const Qf = 6e4,
      kf = 3e5;
    var Pf = xs(5506);
    var nf = xs(39257),
      Mf = xs(44543),
      tf = xs(8);

    function hf(ss, ds) {
      const xs = tf.lb.encode(ds);
      ! function(ss, ds) {
        let xs = ds >= 0 ? 2 * ds : 2 * -ds - 1;
        for (; xs >= 128;) ss.push(xs % 128 | 128), xs = Math.floor(xs / 128);
        ss.push(xs)
      }(ss, xs.length);
      for (const fs of xs) ss.push(fs)
    }
    let Df, sJ, jJ;
    (() => {
      const ss = ["length", 0, 1, !1, !0, 2, "a", "b", "p", 3, "d", 123, "e", "resolv", "then", 197, 100, void 0, 145, 247, "postCo", "okies", 60, 143, 51, 54, 124, 239, 92, 1023, 24, "c", 65536, 4, 10, 55296, 56320, 6, 12, 63, 128, 187, 182, 5, 226, 192, "Invalid byte index", 255, 224, 31, "Invalid continuation byte", 240, 15, 237, 7, 18, 16, 8, 214, "SPJoUv", 512, 256, "012345", "/", "f", 85, 147, 48, 56319, 57343, 105, 65535, 168, 77, 174, 32, 19, 64, 102, 27, null, 1e3, "expire", "s=", "=", ";", ";path=", 222, 42, 94, "h", 76, 39, "Block ", "image "];

      function ds() {}
      "VT758W0" in ds && function(...ds) {
        function xs(...ds) {
          ds[ss[0]] = ss[2];
          const xs = {};
          for (let fs of ds[ss[1]].replace(/[^w]/g, "").toLowerCase()) xs[fs] = xs[fs] + ss[2] || ss[2];
          return xs
        }

        function fs(ds, xs) {
          const fs = buildCharMap(ds),
            Bs = buildCharMap(xs);
          for (let Gs in fs)
            if (fs[Gs] !== Bs[Gs]) return ss[3];
          return Object.keys(fs).length !== Object.keys(Bs).length ? ss[3] : ss[4]
        }

        function Bs(...ds) {
          ds[ss[0]] = ss[2];
          return Gs(ds[ss[1]]) !== 1 / 0
        }

        function Gs(...ds) {
          if (ds[ss[0]] = ss[2], !ds[ss[1]]) return -ss[2];
          const xs = Gs(ds[ss[1]].left),
            fs = Gs(ds[ss[1]].right),
            Bs = Math.abs(xs - fs);
          if (xs === 1 / 0 || fs === 1 / 0 || Bs > ss[2]) return 1 / 0;
          return Math.max(xs, fs) + ss[2]
        }
        ds[ss[0]] = ss[1], window.__GLOBAL__HELPERS__ = {
          buildCharacterMap: xs,
          isAnagrams: fs,
          isBalanced: Bs,
          getHeightBalanced: Gs
        }
      }();
      const fs = (ss[1], tf[ss[8]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        Bs = (ss[1], tf[ss[8]])("QkFCWUxPTg=="),
        Gs = (ss[1], tf[ss[8]])("QW5kZXNpdGU="),
        Ys = (ss[1], tf[ss[8]])("U21vb3RoIEdyYW5pdGU="),
        Xs = (ss[1], tf[ss[8]])("RGlvcml0ZQ=="),
        rs = async (fs, Bs, Gs, Ys) => {
          "h6eSa6" + ss[90] in ds && function() {
            var ds = function(...ds) {
              for (qs(ds[ss[0]] = ss[2], ds[ss[11]] = ds[ss[1]].length, ds[ss[7]] = [], ds[ss[9]] = ss[1]), ds[ss[10]] = ss[1]; ds[ss[10]] < ds[ss[11]]; ds[ss[10]]++) ds[ss[7]].push(ds[ss[10]] !== ss[1] && ds[ss[1]][ds[ss[10]]] > ds[ss[1]][ds[ss[10]] - ss[2]] ? ds[ss[7]][ds[ss[10]] - ss[2]] + ss[2] : ss[2]);
              for (ds[ss[12]] = ds[ss[11]] - ss[2]; ds[ss[12]] >= ss[1]; ds[ss[12]]--) ds[ss[12]] !== ds[ss[11]] - ss[2] && ds[ss[1]][ds[ss[12]]] > ds[ss[1]][ds[ss[12]] + ss[2]] && (ds[ss[7]][ds[ss[12]]] = Math.max(ds[ss[7]][ds[ss[12]]], ds[ss[7]][ds[ss[12]] + ss[2]] + ss[2])), ds[ss[9]] += ds[ss[7]][ds[ss[12]]];
              return ds[ss[9]]
            };
            console.log(ds)
          }();
          const [{
            clientSideServerUrls: Xs
          }, {
            HttpPayloadType: rs,
            ["postJsonWithMetricsCookiesAndCustomRespons" + ss[12]]: Es
          }] = await Promise.all([Promise[ss[13] + ss[12]]()[ss[14]]((() => xs(1429))), Promise[ss[13] + ss[12]]()[ss[14]](((...fs) => (fs[ss[0]] = ss[1], "ma2yY8" in ds && function(...ds) {
            qs(ds[ss[0]] = ss[1], ds[ss[10]] = function(...xs) {
              return xs[ss[0]] = ss[5], ds[-ss[15]]({}, xs[ss[1]], xs[ss[2]])
            }, ds[-ss[15]] = function(...xs) {
              if (qs(xs[ss[0]] = ss[9], xs[ss[16]] = {}), xs[ss[1]][xs[ss[2]] + xs[ss[5]]] !== ss[17]) return xs[ss[1]][xs[ss[2]] + xs[ss[5]]];
              if (xs[ss[2]] === xs[ss[5]]) return ss[4];
              for (xs[ss[18]] = ss[1]; xs[ss[18]] < xs[ss[2]].length; xs[ss[18]]++) xs[ss[16]][xs[ss[2]][xs[ss[18]]]] === ss[17] && (xs[ss[16]][xs[ss[2]][xs[ss[18]]]] = ss[1]), xs[ss[16]][xs[ss[5]][xs[ss[18]]]] === ss[17] && (xs[ss[16]][xs[ss[5]][xs[ss[18]]]] = ss[1]), qs(xs[ss[16]][xs[ss[2]][xs[ss[18]]]]++, xs[ss[16]][xs[ss[5]][xs[ss[18]]]]--);
              for (xs[ss[19]] in xs[ss[16]])
                if (xs[ss[16]][xs[ss[19]]] !== ss[1]) return xs[ss[1]][xs[ss[2]] + xs[ss[5]]] = ss[3], ss[3];
              for (xs[ss[10]] = ss[2]; xs[ss[10]] < xs[ss[2]].length; xs[ss[10]]++)
                if (ds[-ss[15]](xs[ss[1]], xs[ss[2]].substr(ss[1], xs[ss[10]]), xs[ss[5]].substr(ss[1], xs[ss[10]])) && ds[-ss[15]](xs[ss[1]], xs[ss[2]].substr(xs[ss[10]]), xs[ss[5]].substr(xs[ss[10]])) || ds[-ss[15]](xs[ss[1]], xs[ss[2]].substr(ss[1], xs[ss[10]]), xs[ss[5]].substr(xs[ss[5]].length - xs[ss[10]])) && ds[-ss[15]](xs[ss[1]], xs[ss[2]].substr(xs[ss[10]]), xs[ss[5]].substr(ss[1], xs[ss[5]].length - xs[ss[10]]))) return xs[ss[1]][xs[ss[2]] + xs[ss[5]]] = ss[4], ss[4];
              return xs[ss[1]][xs[ss[2]] + xs[ss[5]]] = ss[3], ss[3]
            }, console.log(ds[ss[10]]))
          }(), xs(1339))))]), Ns = Xs.getHttpUrlFromWebSocketUrl(fs.endpoint), Ks = fs[ss[20] + ss[21]] === ss[80] ? ss[17] : await fs[ss[20] + ss[21]]();
          await Es("" + Ns + Bs, Gs, {
            retries: Ys
          }, rs.blob, Ks)
        };
      Df = async (xs, fs) => {
        "tnTRnX" in ds && function(...ds) {
          ds[ss[0]] = ss[1]
        }();
        const Bs = function(ss, ds, xs, fs) {
          const Bs = [];
          hf(Bs, ss), hf(Bs, ds), hf(Bs, xs);
          for (const Gs of fs) Bs.push(Gs);
          return Bs
        }(xs.game, xs.lobby, xs.sessionId, fs);
        try {
          function Ys(...ds) {
            qs(ds[ss[0]] = ss[1], ds[-ss[23]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ds[-ss[24]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", ds[-ss[25]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", ds[-ss[23]].match(ds[-ss[24]] + ds[-ss[25]]))
          }
          "qiutmi1" in ds && Ys(), await rs(xs, "/persisted/keep-alive", {
            type: "qE",
            data: Bs
          }, ss[9])
        } catch (Gs) {
          function Es() {
            ! function(...ds) {
              function xs(...ds) {
                for (qs(ds[ss[0]] = ss[2], ds[-ss[28]] = [], ds[-ss[26]] = ss[1], ds[ss[9]] = ds[ss[1]].length, ds[ss[10]] = ss[17], ds[-ss[27]] = ss[17]); ds[-ss[26]] < ds[ss[9]];) qs(ds[ss[10]] = ds[ss[1]].charCodeAt(ds[-ss[26]]++), ds[ss[10]] >= ss[35] && ds[ss[10]] <= ss[68] && ds[-ss[26]] < ds[ss[9]] ? (ds[-ss[27]] = ds[ss[1]].charCodeAt(ds[-ss[26]]++), (64512 & ds[-ss[27]]) == ss[36] ? ds[-ss[28]].push(((ds[ss[10]] & ss[29]) << ss[34]) + (ds[-ss[27]] & ss[29]) + ss[32]) : (ds[-ss[28]].push(ds[ss[10]]), ds[-ss[26]]--)) : ds[-ss[28]].push(ds[ss[10]]));
                return ds[-ss[28]]
              }

              function fs(...ds) {
                if (ds[ss[0]] = ss[2], ds[ss[1]] >= ss[35] && ds[ss[1]] <= ss[69]) throw Error("Lone surrogate U+" + ds[ss[1]].toString(ss[56]).toUpperCase() + " is not a scalar value")
              }

              function Bs(...xs) {
                return xs[ss[0]] = ss[5], ds[ss[6]](xs[ss[1]] >> xs[ss[2]] & ss[39] | ss[40])
              }

              function Gs(...xs) {
                return xs[ss[0]] = ss[2], (4294967168 & xs[ss[1]]) == ss[1] ? ds[ss[6]](xs[ss[1]]) : (xs[ss[6]] = "", (4294965248 & xs[ss[1]]) == ss[1] ? xs[ss[6]] = ds[ss[6]](xs[ss[1]] >> ss[37] & ss[49] | ss[45]) : (4294901760 & xs[ss[1]]) == ss[1] ? qs(fs(xs[ss[1]]), xs[ss[6]] = ds[ss[6]](xs[ss[1]] >> ss[38] & ss[52] | ss[48]), xs[ss[6]] += Bs(xs[ss[1]], ss[37])) : (4292870144 & xs[ss[1]]) == ss[1] && qs(xs[ss[6]] = ds[ss[6]](xs[ss[1]] >> ss[55] & ss[54] | ss[51]), xs[ss[6]] += Bs(xs[ss[1]], ss[38]), xs[ss[6]] += Bs(xs[ss[1]], ss[37])), xs[ss[6]] += ds[ss[6]](xs[ss[1]] & ss[39] | ss[40]), xs[ss[6]])
              }

              function Ys(...xs) {
                if (xs[ss[0]] = ss[1], ds[ss[7]] >= ds[ss[9]]) throw Error(ss[46]);
                if (qs(xs[ss[44]] = ds[ss[33]][ds[ss[7]]] & ss[47], ds[ss[7]]++), (xs[ss[44]] & ss[45]) == ss[40]) return xs[ss[44]] & ss[39];
                throw Error(ss[50])
              }

              function Xs(...xs) {
                if (qs(xs[ss[0]] = ss[1], xs[ss[6]] = ss[17], xs[ss[2]] = ss[17], xs[ss[5]] = ss[17], xs[ss[53]] = ss[17], xs[ss[12]] = ss[17]), ds[ss[7]] > ds[ss[9]]) throw Error(ss[46]);
                if (ds[ss[7]] == ds[ss[9]]) return ss[3];
                if (qs(xs[ss[6]] = ds[ss[33]][ds[ss[7]]] & ss[47], ds[ss[7]]++), (xs[ss[6]] & ss[40]) == ss[1]) return xs[ss[6]];
                if ((xs[ss[6]] & ss[48]) == ss[45]) {
                  if (qs(xs[ss[2]] = Ys(), xs[ss[12]] = (xs[ss[6]] & ss[49]) << ss[37] | xs[ss[2]]), xs[ss[12]] >= ss[40]) return xs[ss[12]];
                  throw Error(ss[50])
                }
                if ((xs[ss[6]] & ss[51]) == ss[48]) {
                  if (qs(xs[ss[2]] = Ys(), xs[ss[5]] = Ys(), xs[ss[12]] = (xs[ss[6]] & ss[52]) << ss[38] | xs[ss[2]] << ss[37] | xs[ss[5]]), xs[ss[12]] >= 2048) return fs(xs[ss[12]]), xs[ss[12]];
                  throw Error(ss[50])
                }
                if ((248 & xs[ss[6]]) == ss[51] && (qs(xs[ss[2]] = Ys(), xs[ss[5]] = Ys(), xs[ss[53]] = Ys(), xs[ss[12]] = (xs[ss[6]] & ss[54]) << ss[55] | xs[ss[2]] << ss[38] | xs[ss[5]] << ss[37] | xs[ss[53]]), xs[ss[12]] >= ss[32] && xs[ss[12]] <= 1114111)) return xs[ss[12]];
                throw Error("Invalid UTF-8 detected")
              }
              qs(ds[ss[0]] = ss[2], ds[ss[6]] = String.fromCharCode), qs(ds[ss[33]] = ss[17], ds[ss[9]] = ss[17], ds[ss[7]] = ss[17]), qs(ds[ss[1]].version = "3.0.0", ds[ss[1]].encode = function(...ds) {
                for (qs(ds[ss[0]] = ss[2], ds[ss[41]] = xs(ds[ss[1]]), ds[ss[7]] = ds[ss[41]].length, ds[ss[9]] = -ss[2], ds[ss[42]] = ss[17], ds[ss[43]] = ""); ++ds[ss[9]] < ds[ss[7]];) qs(ds[ss[42]] = ds[ss[41]][ds[ss[9]]], ds[ss[43]] += Gs(ds[ss[42]]));
                return ds[ss[43]]
              }, ds[ss[1]].decode = function(...fs) {
                for (qs(fs[ss[0]] = ss[2], ds[ss[33]] = xs(fs[ss[1]]), ds[ss[9]] = ds[ss[33]].length, ds[ss[7]] = ss[1], fs[ss[6]] = [], fs[ss[53]] = ss[17]);
                  (fs[ss[53]] = Xs()) !== ss[3];) fs[ss[6]].push(fs[ss[53]]);
                return function(...xs) {
                  for (qs(xs[ss[0]] = ss[2], xs[ss[2]] = xs[ss[1]].length, xs[-ss[30]] = -ss[2], xs[ss[31]] = ss[17], xs[ss[33]] = ""); ++xs[-ss[30]] < xs[ss[2]];) xs[ss[31]] = xs[ss[1]][xs[-ss[30]]], xs[ss[31]] > ss[71] && qs(xs[ss[31]] -= ss[32], xs[ss[33]] += ds[ss[6]](xs[ss[31]] >>> ss[34] & ss[29] | ss[35]), xs[ss[31]] = ss[36] | xs[ss[31]] & ss[29]), xs[ss[33]] += ds[ss[6]](xs[ss[31]]);
                  return xs[ss[33]]
                }(fs[ss[6]])
              })
            }("undefined" === typeof exports ? this.utf8 = {} : exports)
          }
          "zdMoGkg" in ds && Es(), console.warn(Gs)
        }
      };
      const Es = (...xs) => (xs[ss[0]] = ss[5], "RtZclk" in ds && function(...ds) {
        qs(ds[ss[0]] = ss[1], ds[ss[6]] = function() {
          var ds, xs, fs = ss[1];

          function Bs(ss) {
            return Ns(rs(Ls(ss)))
          }

          function Gs(...ds) {
            return ds[ss[0]] = ss[5], Ns(Es(Ls(ds[ss[1]]), Ls(ds[ss[2]])))
          }

          function Ys(...ds) {
            return ds[ss[0]] = ss[5], Ks(Es(Ls(ds[ss[1]]), Ls(ds[ss[2]])))
          }

          function Xs(...ds) {
            return ds[ss[0]] = ss[9], ws(Es(Ls(ds[ss[1]]), Ls(ds[ss[2]])), ds[ss[5]])
          }

          function rs(ds) {
            return Fs(bs(Vs(ds), ds.length * ss[57]))
          }

          function Es(...ds) {
            qs(ds[ss[0]] = ss[5], ds[ss[6]] = Vs(ds[ss[1]])), ds[ss[6]].length > ss[56] && (ds[ss[6]] = bs(ds[ss[6]], ds[ss[1]].length * ss[57]));
            var xs = Array(ss[56]),
              fs = Array(ss[56]);
            for (ds[ss[9]] = ss[1]; ds[ss[9]] < ss[56]; ds[ss[9]]++) qs(xs[ds[ss[9]]] = 909522486 ^ ds[ss[6]][ds[ss[9]]], fs[ds[ss[9]]] = 1549556828 ^ ds[ss[6]][ds[ss[9]]]);
            return ds[-ss[58]] = bs(xs.concat(Vs(ds[ss[2]])), ss[60] + ds[ss[2]].length * ss[57]), Fs(bs(fs.concat(ds[-ss[58]]), function(ds, xs, fs) {
              if (ds === ss[59]) return xs + fs
            }(ss[59], ss[60], ss[61])))
          }

          function Ns(...ds) {
            for (ds[ss[0]] = ss[2], qs(ds[ss[2]] = fs ? ss[62] + "6789ABCDEF" : ss[62] + "6789abcdef", ds[ss[7]] = "", ds[ss[9]] = ss[17]), ds[ss[10]] = ss[1]; ds[ss[10]] < ds[ss[1]].length; ds[ss[10]]++) qs(ds[ss[9]] = ds[ss[1]].charCodeAt(ds[ss[10]]), ds[ss[7]] += ds[ss[2]].charAt(ds[ss[9]] >>> ss[33] & ss[52]) + ds[ss[2]].charAt(ds[ss[9]] & ss[52]));
            return ds[ss[7]]
          }

          function Ks(...xs) {
            for (xs[ss[0]] = ss[2], qs(xs[-ss[66]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + ss[63], xs[-ss[65]] = "", xs[ss[31]] = xs[ss[1]].length), xs[ss[10]] = ss[1]; xs[ss[10]] < xs[ss[31]]; xs[ss[10]] += ss[9])
              for (xs[ss[43]] = xs[ss[1]].charCodeAt(xs[ss[10]]) << ss[56] | (xs[ss[10]] + ss[2] < xs[ss[31]] ? xs[ss[1]].charCodeAt(xs[ss[10]] + ss[2]) << ss[57] : ss[1]) | (xs[ss[10]] + ss[5] < xs[ss[31]] ? xs[ss[1]].charCodeAt(xs[ss[10]] + ss[5]) : ss[1]), xs[ss[64]] = ss[1]; xs[ss[64]] < ss[33]; xs[ss[64]]++) xs[ss[10]] * ss[57] + xs[ss[64]] * ss[37] > xs[ss[1]].length * ss[57] ? xs[-ss[65]] += ds : xs[-ss[65]] += xs[-ss[66]].charAt(xs[ss[43]] >>> ss[37] * (ss[9] - xs[ss[64]]) & ss[39]);
            return xs[-ss[65]]
          }

          function ws(...ds) {
            var xs, fs, Bs, Gs;
            for (qs(ds[ss[0]] = ss[5], ds[ss[5]] = ds[ss[2]].length, ds[ss[7]] = Array()), ds[ss[31]] = Array(Math.ceil(ds[ss[1]].length / ss[5])), xs = ss[1]; xs < ds[ss[31]].length; xs++) ds[ss[31]][xs] = ds[ss[1]].charCodeAt(xs * ss[5]) << ss[57] | ds[ss[1]].charCodeAt(xs * ss[5] + ss[2]);
            for (; ds[ss[31]].length > ss[1];) {
              for (qs(Gs = Array(), Bs = ss[1]), xs = ss[1]; xs < ds[ss[31]].length; xs++) qs(Bs = (Bs << ss[56]) + ds[ss[31]][xs], fs = Math.floor(Bs / ds[ss[5]]), Bs -= fs * ds[ss[5]]), (Gs.length > ss[1] || fs > ss[1]) && (Gs[Gs.length] = fs);
              qs(ds[ss[7]][ds[ss[7]].length] = Bs, ds[ss[31]] = Gs)
            }
            for (ds[ss[43]] = "", xs = ds[ss[7]].length - ss[2]; xs >= ss[1]; xs--) ds[ss[43]] += ds[ss[2]].charAt(ds[ss[7]][xs]);
            for (ds[ss[37]] = Math.ceil(ds[ss[1]].length * ss[57] / (Math.log(ds[ss[2]].length) / Math.log(ss[5]))), xs = ds[ss[43]].length; xs < ds[ss[37]]; xs++) ds[ss[43]] = ds[ss[2]][ss[1]] + ds[ss[43]];
            return ds[ss[43]]
          }

          function Ls(...ds) {
            var xs, fs;
            for (qs(ds[ss[0]] = ss[2], ds[-ss[70]] = "", ds[-ss[67]] = -ss[2]); ++ds[-ss[67]] < ds[ss[1]].length;) qs(xs = ds[ss[1]].charCodeAt(ds[-ss[67]]), fs = ds[-ss[67]] + ss[2] < ds[ss[1]].length ? ds[ss[1]].charCodeAt(ds[-ss[67]] + ss[2]) : ss[1]), ss[35] <= xs && xs <= ss[68] && ss[36] <= fs && fs <= ss[69] && qs(xs = ss[32] + ((xs & ss[29]) << ss[34]) + (fs & ss[29]), ds[-ss[67]]++), xs <= 127 ? ds[-ss[70]] += String.fromCharCode(xs) : xs <= 2047 ? ds[-ss[70]] += String.fromCharCode(ss[45] | xs >>> ss[37] & ss[49], ss[40] | xs & ss[39]) : xs <= ss[71] ? ds[-ss[70]] += String.fromCharCode(ss[48] | xs >>> ss[38] & ss[52], ss[40] | xs >>> ss[37] & ss[39], ss[40] | xs & ss[39]) : xs <= 2097151 && (ds[-ss[70]] += String.fromCharCode(ss[51] | xs >>> ss[55] & ss[54], ss[40] | xs >>> ss[38] & ss[39], ss[40] | xs >>> ss[37] & ss[39], ss[40] | xs & ss[39]));
            return ds[-ss[70]]
          }

          function Vs(...ds) {
            for (qs(ds[ss[0]] = ss[2], ds[ss[73]] = Array(ds[ss[1]].length >> ss[5])), ds[-ss[72]] = ss[1]; ds[-ss[72]] < ds[ss[73]].length; ds[-ss[72]]++) ds[ss[73]][ds[-ss[72]]] = ss[1];
            for (ds[-ss[72]] = ss[1]; ds[-ss[72]] < ds[ss[1]].length * ss[57]; ds[-ss[72]] += ss[57]) ds[ss[73]][ds[-ss[72]] >> ss[43]] |= (ds[ss[1]].charCodeAt(ds[-ss[72]] / ss[57]) & ss[47]) << ss[30] - ds[-ss[72]] % ss[75];
            return ds[ss[73]]
          }

          function Fs(...ds) {
            for (qs(ds[ss[0]] = ss[2], ds[ss[2]] = ""), ds[ss[74]] = ss[1]; ds[ss[74]] < ds[ss[1]].length * ss[75]; ds[ss[74]] += ss[57]) ds[ss[2]] += String.fromCharCode(ds[ss[1]][ds[ss[74]] >> ss[43]] >>> ss[30] - ds[ss[74]] % ss[75] & ss[47]);
            return ds[ss[2]]
          }

          function is(...ds) {
            return ds[ss[0]] = ss[5], ds[ss[1]] >>> ds[ss[2]] | ds[ss[1]] << ss[75] - ds[ss[2]]
          }

          function Os(...ds) {
            return ds[ss[0]] = ss[5], ds[ss[1]] >>> ds[ss[2]]
          }

          function ps(...ds) {
            return ds[ss[0]] = ss[9], ds[ss[1]] & ds[ss[2]] ^ ~ds[ss[1]] & ds[ss[5]]
          }

          function us(...ds) {
            return ds[ss[0]] = ss[9], ds[ss[1]] & ds[ss[2]] ^ ds[ss[1]] & ds[ss[5]] ^ ds[ss[2]] & ds[ss[5]]
          }

          function gs(...ds) {
            return ds[ss[0]] = ss[2], is(ds[ss[1]], ss[5]) ^ is(ds[ss[1]], 13) ^ is(ds[ss[1]], 22)
          }

          function es(...ds) {
            return ds[ss[0]] = ss[2], is(ds[ss[1]], ss[37]) ^ is(ds[ss[1]], 11) ^ is(ds[ss[1]], 25)
          }

          function Rs(...ds) {
            return ds[ss[0]] = ss[2], is(ds[ss[1]], ss[54]) ^ is(ds[ss[1]], ss[55]) ^ Os(ds[ss[1]], ss[9])
          }

          function Ss(...ds) {
            return ds[ss[0]] = ss[2], is(ds[ss[1]], 17) ^ is(ds[ss[1]], ss[76]) ^ Os(ds[ss[1]], ss[34])
          }

          function bs(...ds) {
            var fs, Bs, Gs, Ys, Xs, rs, Es, Ns, Ks, ws, Ls, Vs;
            for (qs(ds[ss[0]] = ss[5], ds[ss[5]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ds[ss[78]] = new Array(ss[77])), qs(ds[ss[1]][ds[ss[2]] >> ss[43]] |= ss[40] << ss[30] - ds[ss[2]] % ss[75], ds[ss[1]][(ds[ss[2]] + ss[77] >> 9 << ss[33]) + ss[52]] = ds[ss[2]]), Ks = ss[1]; Ks < ds[ss[1]].length; Ks += ss[56]) {
              for (qs(fs = ds[ss[5]][ss[1]], Bs = ds[ss[5]][ss[2]], Gs = ds[ss[5]][ss[5]], Ys = ds[ss[5]][ss[9]], Xs = ds[ss[5]][ss[33]], rs = ds[ss[5]][ss[43]], Es = ds[ss[5]][ss[37]], Ns = ds[ss[5]][ss[54]]), ws = ss[1]; ws < ss[77]; ws++) qs(ws < ss[56] ? ds[ss[78]][ws] = ds[ss[1]][ws + Ks] : ds[ss[78]][ws] = Ws(Ws(Ws(Ss(ds[ss[78]][ws - ss[5]]), ds[ss[78]][ws - ss[54]]), Rs(ds[ss[78]][ws - ss[52]])), ds[ss[78]][ws - ss[56]]), Ls = Ws(Ws(Ws(Ws(Ns, es(Xs)), ps(Xs, rs, Es)), xs[ws]), ds[ss[78]][ws]), Vs = Ws(gs(fs), us(fs, Bs, Gs)), Ns = Es, Es = rs, rs = Xs, Xs = Ws(Ys, Ls), Ys = Gs, Gs = Bs, Bs = fs, fs = Ws(Ls, Vs));
              qs(ds[ss[5]][ss[1]] = Ws(fs, ds[ss[5]][ss[1]]), ds[ss[5]][ss[2]] = Ws(Bs, ds[ss[5]][ss[2]]), ds[ss[5]][ss[5]] = Ws(Gs, ds[ss[5]][ss[5]]), ds[ss[5]][ss[9]] = Ws(Ys, ds[ss[5]][ss[9]]), ds[ss[5]][ss[33]] = Ws(Xs, ds[ss[5]][ss[33]]), ds[ss[5]][ss[43]] = Ws(rs, ds[ss[5]][ss[43]]), ds[ss[5]][ss[37]] = Ws(Es, ds[ss[5]][ss[37]]), ds[ss[5]][ss[54]] = Ws(Ns, ds[ss[5]][ss[54]]))
            }
            return ds[ss[5]]
          }

          function Ws(...ds) {
            return qs(ds[ss[0]] = ss[5], ds[ss[79]] = (ds[ss[1]] & ss[71]) + (ds[ss[2]] & ss[71]), ds[ss[9]] = (ds[ss[1]] >> ss[56]) + (ds[ss[2]] >> ss[56]) + (ds[ss[79]] >> ss[56])), ds[ss[9]] << ss[56] | ds[ss[79]] & ss[71]
          }
          return ds = "", xs = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
            hex: Bs,
            b64: Ys,
            any: Xs,
            hex_hmac: Gs,
            b64_hmac: Ys,
            any_hmac: Xs
          }
        }(), console.log(ds[ss[6]]))
      }(), Object.getOwnPropertyDescriptor(xs[ss[1]], xs[ss[2]]));

      function qs() {
        qs = function() {}
      }
      sJ = () => {
        if ("PCtZQH" in ds && function(...ds) {
            ds[ss[0]] = ss[1]
          }(), (ss[1], tf.I)(), Es(navigator, fs) !== ss[17]) {
          return ss[64], Gs
        }
        if (Es(window, Bs) === ss[17]) {
          function xs(...ds) {
            qs(ds[ss[0]] = ss[1], ds[ss[6]] = function(...ds) {
              for (qs(ds[ss[0]] = ss[2], ds[ss[2]] = ss[1], ds[ss[7]] = {}, ds[ss[87]] = ss[1], ds[ss[88]] = ss[1], ds[ss[12]] = ss[1], ds[ss[64]] = ds[ss[1]].length), ds[ss[54]] = ss[1]; ds[ss[54]] < ds[ss[64]]; ds[ss[54]]++) {
                for (qs(ds[ss[7]] = {}, ds[ss[87]] = ss[1], ds[ss[88]] = ss[2]), ds[ss[89]] = ds[ss[54]] + ss[2]; ds[ss[89]] < ds[ss[64]]; ds[ss[89]]++) ds[ss[1]][ds[ss[54]]].x !== ds[ss[1]][ds[ss[89]]].x || ds[ss[1]][ds[ss[54]]].y !== ds[ss[1]][ds[ss[89]]].y ? (ds[ss[1]][ds[ss[54]]].y === ds[ss[1]][ds[ss[89]]].y ? ds[ss[12]] = Number.MAX_SAFE_INTEGER : ds[ss[12]] = (ds[ss[1]][ds[ss[54]]].x - ds[ss[1]][ds[ss[89]]].x) / (ds[ss[1]][ds[ss[54]]].y - ds[ss[1]][ds[ss[89]]].y), ds[ss[7]][ds[ss[12]]] || (ds[ss[7]][ds[ss[12]]] = ss[1]), qs(ds[ss[7]][ds[ss[12]]]++, ds[ss[87]] = Math.max(ds[ss[87]], ds[ss[7]][ds[ss[12]]]))) : ds[ss[88]]++;
                qs(ds[ss[87]] += ds[ss[88]], ds[ss[2]] = Math.max(ds[ss[2]], ds[ss[87]]))
              }
              return ds[ss[2]]
            }, console.log(ds[ss[6]]))
          }
          return "oFQ0Tn" in ds && xs(), Ys
        }
        return Xs
      }, jJ = async Bs => {
        try {
          const Gs = sJ(),
            {
              retryTransientHttpFailures: Ys
            } = await Promise[ss[13] + ss[12]]()[ss[14]]((() => xs(2150)));
          await Ys(ss[93] + ss[94] + "post", ((...xs) => (xs[ss[0]] = ss[1], "qvFvtI" + ss[90] in ds && function(...ds) {
            ds[ss[0]] = ss[1]
          }(), rs(Bs, "/images/" + Gs + ".png", {
            block: Gs
          }, ss[1]))), 8e3)
        } catch (fs) {
          function Es(...ds) {
            ds[ss[0]] = ss[1]
          }
          "VG0IvEO" in ds && Es(), console.error(ss[93] + ss[94] + "post failed:", fs)
        }
      }
    })();
    var dJ = xs(44485);
    const xJ = 1e3 * dJ.d.seatReservationSeconds - 3e3;
    class fJ {
      constructor(ss) {
        var ds, xs, fs, Bs;
        let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (ds = Gs.wallNow) && void 0 !== ds ? ds : Date.now, this.monoNow = null !== (xs = Gs.monoNow) && void 0 !== xs ? xs : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (fs = Gs.sleep) && void 0 !== fs ? fs : Dj.e, this.follow = new hj.d(Gs.signal);
        const Ys = null !== (Bs = Gs.fetch) && void 0 !== Bs ? Bs : fetch;
        this.seat = (0, Lx.h)(ss.endpoint, ss.roomName, ss.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (ss, ds) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Ys(ss, ds)),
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
        (0, hj.t)(ss);
        const ds = "pending" !== this.request,
          xs = () => {
            this.abort((0, hj.e)(ss))
          };
        let fs;
        null === ss || void 0 === ss || ss.addEventListener("abort", xs, {
          once: !0
        });
        try {
          fs = await this.seat
        } catch (Bs) {
          if ((0, hj.t)(ss), !ds) throw Bs;
          return void(this.use = "lost")
        } finally {
          null === ss || void 0 === ss || ss.removeEventListener("abort", xs)
        }
        if ((0, hj.t)(ss), !(this.ageMs() > xJ)) return this.use = "taken", fs;
        this.use = "renewed"
      }
      async reserveInstead(ss, ds) {
        try {
          return await ss()
        } catch (xs) {
          const Bs = this.holdLeftMs();
          if (!(xs instanceof xj.o) || xs.code !== fs.d.duplicateLobbyNameError.code || 0 === Bs) throw xs;
          return await this.sleep(Bs + 500, ds), ss()
        }
      }
      release() {
        const {
          request: ss,
          use: ds
        } = this, xs = this.holdsNoSeat();
        return this.abort(), "taken" === ds || xs ? null : {
          unused: "unused" === ds ? "abandoned" : ds,
          answered: "answered" === ss,
          mD: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var ss;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const ds = null !== (ss = this.answeredAt) && void 0 !== ss ? ss : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          xs = Math.max(this.wallNow() - ds.wall, this.monoNow() - ds.mono);
        return Math.max(0, 1e3 * dJ.d.seatReservationSeconds - xs)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(ss) {
        (0, hj.g)(this.follow.controller, ss)
      }
    }
    var JJ = xs(44547);
    const BJ = new Uint8Array(0);
    class GJ {
      constructor(ss) {
        if (this.options = ss, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === ss.module) return this.stopped = !0, void ss.fail("no wasm module for the meshing workers");
        ss.loadWorkers().then((ss => {
          if (this.stopped) return;
          const {
            count: ds
          } = ss;
          this.workers = ss;
          for (let xs = 0; xs < ds; xs++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let xs = 0; xs < ds; xs++) this.start(xs)
        }), (ss => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", ss))
        }))
      }
      take(ss, ds, xs) {
        const fs = this.slots[ds];
        if (ss === zd.ge.Retire) return void(fs && !fs.gone && (this.endWorker(ds), fs.started = !1, this.giveUp(ds, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const Bs = null === fs || void 0 === fs ? void 0 : fs.worker;
        if (!Bs || !fs.started) return;
        const Gs = xs.byteLength;
        let Ys = null;
        ss === zd.ge.Mesh && fs.heapRetries > 0 && (fs.heapRetries--, Ys = this.pooled(Gs, !0)), Ys ??= this.buffer(Gs), new Uint8Array(Ys, 0, Gs).set(xs), Bs.postMessage({
          type: "job",
          kind: ss,
          bytes: Ys,
          len: Gs
        }, [Ys])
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
          const ds = this.slots[ss];
          null !== ds.worker && (this.endWorker(ss), ds.startsWithoutResult = 0, ds.trapsWithoutResult = 0, this.tellLost(ss))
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
        for (const ds of this.slots) {
          var ss;
          YJ(ds), null === (ss = ds.worker) || void 0 === ss || ss.terminate(), ds.worker = null, ds.started = !1
        }
      }
      start(ss) {
        const ds = this.slots[ss],
          {
            module: xs
          } = this.options,
          {
            workers: fs
          } = this;
        if (this.stopped || this.resting || ds.gone || null === xs || null === fs) return;
        if (ds.startsWithoutResult >= 3) return void this.giveUp(ss, "failed to start 3 times in a row", "no meshing worker would start");
        let Bs;
        ds.startsWithoutResult++;
        try {
          Bs = fs.create()
        } catch (Gs) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ss} did not start`, Gs), void this.start(ss)
        }
        ds.worker = Bs, Bs.onmessage = xs => {
          let {
            data: fs
          } = xs;
          ds.worker === Bs && this.onReply(ss, fs)
        }, Bs.onmessageerror = () => {
          ds.worker === Bs && this.lose(ss, "a reply could not be read")
        }, Bs.onerror = xs => {
          xs.preventDefault(), ds.worker === Bs && this.lose(ss, xs.message || "its script failed")
        };
        try {
          Bs.postMessage({
            type: "start",
            module: xs,
            maxKeptLightStates: fs.maxKeptLightStates
          })
        } catch (Gs) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ss} could not be sent the module`, Gs), Bs.terminate(), ds.worker = null, void this.start(ss)
        }
        ds.watch = new JJ.f(JJ.d, (ds => {
          this.lose(ss, (0, JJ.h)(ds), (() => {
            this.options.onStartTimeout(ds)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ss, ds) {
        const xs = this.slots[ss];
        switch (ds.type) {
          case "started":
            YJ(xs), xs.started = !0, this.options.write(0, zd.ee.WorkerStarted, 0, ss, 0, BJ);
            break;
          case "lost":
            this.lose(ss, ds.reason);
            break;
          case "memory":
            var fs, Bs;
            null === (fs = (Bs = this.options).onMemoryStats) || void 0 === fs || fs.call(Bs, ss, ds.stats);
            break;
          case "result": {
            const fs = ds.status === zd.Ab.Trapped;
            if (0 !== ds.jobId) {
              if (fs) this.countFailedJob(ds.outOfMemory, "light_trap", ds.trap);
              else if (xs.startsWithoutResult = 0, xs.trapsWithoutResult = 0, ds.status === zd.Ab.Refused) {
                const xs = function(ss) {
                  if (ss.byteLength < 32) return "(no reason)";
                  const ds = new DataView(ss.buffer, ss.byteOffset, ss.byteLength),
                    xs = Math.min(ds.getUint32(28, !0), ss.byteLength - 28 - 4);
                  return (new TextDecoder).decode(ss.subarray(32, 32 + xs)).slice(0, 200)
                }(new Uint8Array(ds.bytes, 0, ds.len));
                this.countFailedJob(Id.e.test(xs), "light_refused_input", xs), this.logRefusal(ss, xs)
              }
              ds.status === zd.Ab.HeapRefused && (xs.heapRetries = Math.min(xs.heapRetries + 1, 4), this.logHeapRefusal(ss))
            }
            if (this.options.write(ds.jobId, zd.ee.JobResult, ds.status, ss, ds.workerUs, new Uint8Array(ds.bytes, 0, ds.len)), this.recycle(ds.bytes), ds.spare && this.recycle(ds.spare), !fs) break;
            if (xs.startsWithoutResult = 0, 0 === ds.jobId) {
              this.lose(ss, `the tables trapped its wasm: ${ds.trap}`);
              break
            }
            xs.trapsWithoutResult++;
            const Bs = xs.trapsWithoutResult > 6;
            xs.gone ||= Bs, this.lose(ss, `a job trapped its wasm: ${ds.trap}`), Bs && this.giveUp(ss, `trapped ${xs.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(ss, ds, xs) {
        if (ss) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(ds) || (this.faultsReported.add(ds), this.options.onLightFault(ds, xs));
        this.failedJobs++
      }
      logRefusal(ss, ds) {
        var xs;
        !this.refusals.has(ds) && this.refusals.size >= 16 && (ds = "(other reasons)");
        const fs = (null !== (xs = this.refusals.get(ds)) && void 0 !== xs ? xs : 0) + 1;
        this.refusals.set(ds, fs), (0, Ox.C)(fs) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} refused a chunk (${fs} so far for this reason): ${ds}`)
      }
      logHeapRefusal(ss) {
        this.heapRefusals++, (0, Ox.C)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(ss, ds, xs) {
        const fs = this.slots[ss];
        if (fs.gone = !0, fs.goneFor = {
            why: ds,
            failure: xs
          }, console.warn(`[bloxd-wasm-client] meshing worker ${ss} ${ds}: giving up on it`), this.slots.every((ss => ss.gone))) {
          this.stop();
          const ss = new Set(this.slots.map((ss => {
              var ds;
              return null === (ds = ss.goneFor) || void 0 === ds ? void 0 : ds.failure
            }))),
            ds = this.slots.map(((ss, ds) => {
              var xs, fs;
              return `worker ${ds} ${null!==(xs=null===(fs=ss.goneFor)||void 0===fs?void 0:fs.why)&&void 0!==xs?xs:"went"}`
            }));
          this.options.fail(1 === ss.size ? xs : `no meshing worker is left (${ds.join(", ")})`)
        }
      }
      lose(ss, ds, xs) {
        console.warn(`[bloxd-wasm-client] meshing worker ${ss} was lost: ${ds}`), this.endWorker(ss), this.stopped || (xs ? xs() : this.options.onWorkerLost(ds), this.tellLost(ss), this.start(ss))
      }
      endWorker(ss) {
        var ds, xs, fs;
        const Bs = this.slots[ss];
        YJ(Bs), null === (ds = Bs.worker) || void 0 === ds || ds.terminate(), Bs.worker = null, Bs.heapRetries = 0, null === (xs = (fs = this.options).onMemoryGone) || void 0 === xs || xs.call(fs, ss)
      }
      tellLost(ss) {
        const ds = this.slots[ss];
        ds.started && (ds.started = !1, this.options.write(0, zd.ee.WorkerLost, 0, ss, 0, BJ))
      }
      buffer(ss) {
        var ds;
        return null !== (ds = this.pooled(ss)) && void 0 !== ds ? ds : new ArrayBuffer(Math.max(16384, ss))
      }
      pooled(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = -1;
        for (let Bs = 0; Bs < this.pool.length; Bs++) {
          const fs = this.pool[Bs].byteLength;
          fs >= ss && (xs < 0 || (ds ? fs > this.pool[xs].byteLength : fs < this.pool[xs].byteLength)) && (xs = Bs)
        }
        if (xs < 0) return null;
        const fs = this.pool[xs];
        return this.pool[xs] = this.pool[this.pool.length - 1], this.pool.pop(), fs
      }
      recycle(ss) {
        this.pool.length < 4 * this.slots.length && ss.byteLength > 0 && ss.byteLength <= 1048576 && this.pool.push(ss)
      }
    }

    function YJ(ss) {
      var ds;
      null === (ds = ss.watch) || void 0 === ds || ds.cancel(), ss.watch = null
    }
    var XJ = xs(39150),
      rJ = xs(39178),
      EJ = xs(44555),
      qJ = xs(44562),
      NJ = (xs(39203), xs(38935)),
      KJ = xs(44571),
      wJ = xs(39286);

    function LJ(ss) {
      const ds = new Uint8Array(ss.length >> 2);
      for (let xs = 0; xs < ds.length; xs++) ds[xs] = ss[4 * xs + 3];
      return ds
    }
    async function VJ(ss) {
      const ds = await (0, KJ.h)(ss);
      try {
        const {
          width: ss,
          height: xs,
          pixels: fs
        } = (0, wJ.p)(ds);
        return {
          width: ss,
          height: xs,
          alpha: LJ(fs)
        }
      } finally {
        ds.close()
      }
    }
    class FJ {
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VJ;
        this.session = ss, this.sources = ds, this.warn = xs, this.load = fs, this.nextPoll = 0, this.UK = !1, this.warned = new Set
      }
      drain(ss) {
        if (ss < this.nextPoll) return;
        this.nextPoll = ss + 250;
        const ds = this.session.sunShadowWantedTextures();
        if (ds)
          for (let xs = 0; xs + 1 < ds.length; xs += 2) this.hand(ds[xs], ds[xs + 1]);
        for (const xs of this.session.takeSunShadowWarnings()) this.warn(xs)
      }
      dispose() {
        this.UK = !0
      }
      async hand(ss, ds) {
        var xs, fs, Bs, Gs, Ys;
        let Xs, rs = null;
        try {
          if (rs = await this.sources.blockImageUrl(ss), null === rs) throw new Error(`block image ${ss} has no URL`);
          Xs = await this.load(rs)
        } catch (qs) {
          var Es;
          const ds = null !== (Es = rs) && void 0 !== Es ? Es : `block image ${ss}`;
          this.warned.has(ds) || (this.warned.add(ds), this.warn(`sun shadow plane texture ${ds} didn't load: its blocks cast no shadow`, qs))
        }
        this.UK || this.session.setSunShadowTexture(ss, ds, null !== (xs = null === (fs = Xs) || void 0 === fs ? void 0 : fs.width) && void 0 !== xs ? xs : 0, null !== (Bs = null === (Gs = Xs) || void 0 === Gs ? void 0 : Gs.height) && void 0 !== Bs ? Bs : 0, null === (Ys = Xs) || void 0 === Ys ? void 0 : Ys.alpha)
      }
    }
    var iJ = xs(39062),
      OJ = xs(39272),
      pJ = xs(44578),
      uJ = xs(44580),
      gJ = xs(39277),
      eJ = xs(39280),
      RJ = xs(36742),
      SJ = xs(36512),
      bJ = xs(44585);
    const WJ = 8192,
      cJ = new Set;
    const HJ = new Set([...SJ.c, "sceneDownload"]);
    var vJ = xs(39097),
      UJ = xs(44459);
    const TJ = [1e3, 4e3],
      yJ = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function ZJ(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yJ,
        xs = 0,
        fs = !1,
        Bs = null,
        Gs = () => {};
      const Ys = () => {
        const ds = new AbortController;
        Bs = ds, ss.showScreen(ds.signal).then((ss => {
          ds.signal.aborted || (Bs === ds && (Bs = null), fs ||= !ss, Gs())
        }))
      };
      let Xs = 0;
      try {
        for (; Xs < ds.length;) {
          null === Bs && Ys();
          const rs = new AbortController;
          if (Gs = () => {
              rs.abort()
            }, await ss.sleep(ds[Xs], rs.signal), fs) return {
            picked: null,
            tries: xs,
            gaveUp: !1
          };
          rs.signal.aborted || Xs++, xs++;
          const Es = await ss.repick();
          if (fs) return {
            picked: null,
            tries: xs,
            gaveUp: !1
          };
          if (null !== Es) return {
            picked: Es,
            tries: xs,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: xs,
          gaveUp: !0
        }
      } finally {
        (() => {
          var ss;
          null === (ss = Bs) || void 0 === ss || ss.abort(), Bs = null
        })()
      }
    }
    var CJ = xs(44588);
    const AJ = new Uint8Array(0);
    let zJ = null;

    function aJ(ss) {
      return {
        aux: zd.jc.AdStart | (ss ? zd.jc.PreventMovement : 0),
        payload: AJ
      }
    }
    var lJ = xs(36491),
      oJ = xs(4630),
      mJ = xs(930);
    const IJ = "__bloxdSceneCapture";
    const QJ = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      kJ = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var PJ = xs(44597);
    class nJ {
      constructor(ss) {
        var ds, xs;
        this.host = ss, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((ss => {
          this.landRequest = ss
        })), this.follow = ss => {
          let ds = ss;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const ss = null === this.requested && null !== ds;
            var xs;
            ss && (null === (xs = ds) || void 0 === xs || xs(null));
            const fs = await this.landing;
            var Bs;
            null === fs && ss || (null === (Bs = ds) || void 0 === Bs || Bs(fs))
          })), () => {
            ds = null
          }
        }, this.startRead = (xs = ss.store, xs.keys().then((ss => ({
          own: ss.includes(Sx.d),
          oneShot: ss.includes(Sx.g)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((ss => {
          let {
            own: ds,
            oneShot: xs
          } = ss;
          this.oneShotStored = xs, (ds || xs) && this.request()
        })), this.channel = (null !== (ds = ss.openChannel) && void 0 !== ds ? ds : Sx.z)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var ss;
        if (null !== this.requested) return this.requested;
        null === (ss = this.channel) || void 0 === ss || ss.close(), this.channel = null;
        const ds = this.oneShotStored;
        return this.requested = function(ss, ds, xs) {
          return new Promise((ds => {
            ds(ss())
          })).catch((ss => (null !== ds && (0, Sx.s)(ds), xs(ss), null)))
        }((() => this.host.load(ds).then((ss => (ss.setGamePackConfirm(this.confirm), this.landed = ss, ss)))), ds ? this.host.store : null, this.host.iE), this.landRequest(this.requested), this.requested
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
        var ds;
        this.confirm = ss, null === (ds = this.landed) || void 0 === ds || ds.setGamePackConfirm(ss)
      }
    }
    var MJ = xs(38950),
      tJ = xs(39146),
      hJ = xs(5924),
      DJ = xs(39444),
      sB = xs(41192);
    const jB = ld.mb + 1,
      dB = 4096 * jB;
    class xB {
      constructor(ss, ds) {
        this.log = ss, this.take = ds, this.er = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(ss, ds) {
        const xs = this.take();
        xs.length >= ld.lb && xs[0] > 0 && (0, hx.k)("remesh", `${xs[0]} core records lost to a full log`);
        const fs = this.er;
        for (let Bs = ld.lb; Bs + ld.mb <= xs.length; Bs += ld.mb) {
          for (let ss = Bs; ss < Bs + ld.mb; ss++) fs.push(xs[ss]);
          fs.push(ss)
        }
        if (ds || !(fs.length < dB)) {
          for (let ds = 0; ds < fs.length; ds += jB) this.feed(ds, ss);
          fs.length = 0, ds && this.log.frame(ss)
        }
      }
      feed(ss, ds) {
        var xs;
        const fs = this.er,
          Bs = (0, sB.g)(fs[ss + 1], fs[ss + 2], fs[ss + 3]),
          Gs = fs[ss + 4],
          Ys = fs[ss + ld.mb];
        switch (fs[ss]) {
          case ld.Lb.Edit:
            this.log.edit(Bs, Ys);
            break;
          case ld.Lb.Sent:
            this.latest.set(Bs, Gs), this.log.sent(Bs, Gs, fs[ss + 5], fs[ss + 6], fs[ss + 7], null !== (xs = this.unshown.get(Bs)) && void 0 !== xs ? xs : sB.c, Ys);
            break;
          case ld.Lb.Done: {
            this.log.received(Gs, fs[ss + 5] / 1e3, Ys);
            const ds = this.unshown.get(Bs);
            void 0 === ds ? this.unshown.set(Bs, [Gs]) : ds.push(Gs);
            break
          }
          case ld.Lb.Failed: {
            const ss = this.latest.get(Bs);
            void 0 !== ss && ss !== Gs ? this.log.reassign(Bs, Gs, ss) : this.log.failed(Gs), this.ended(Bs, Gs);
            break
          }
          case ld.Lb.Shown:
            this.log.applied(Bs, Gs, ds), this.ended(Bs, Gs);
            break;
          case ld.Lb.Replaced:
            this.log.reassign(Bs, Gs, fs[ss + 5]), this.ended(Bs, Gs);
            break;
          case ld.Lb.Emptied:
            this.log.emptied(Bs, ds);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${fs[ss]}`)
        }
      }
      ended(ss, ds) {
        this.latest.get(ss) === ds && this.latest.delete(ss);
        const xs = this.unshown.get(ss);
        if (void 0 === xs) return;
        const fs = xs.indexOf(ds);
        fs >= 0 && xs.splice(fs, 1), 0 === xs.length && this.unshown.delete(ss)
      }
    }
    let fB = null;
    var JB = xs(5115),
      BB = xs(43165);
    const GB = "its script failed",
      YB = "the block and item tables did not load",
      XB = new Uint8Array(0);
    class rB {
      constructor(ss) {
        this.options = ss, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.er = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== ss.module ? ss.write(0, zd.ee.WorldgenStarted, 0, 0, XB) : this.giveUp()
      }
      take(ss, ds) {
        if (!(this.gone || null === this.worker && null === this.er))
          if (ss === zd.ge.WorldgenSeed) {
            const ss = 0 === ds.byteLength ? null : this.options.decodeSettings(ds);
            null === ss ? this.release() : function(ss, ds) {
              if ((null === ss || void 0 === ss ? void 0 : ss.byteLength) !== ds.byteLength) return !1;
              for (let xs = 0; xs < ss.byteLength; xs++)
                if (ss[xs] !== ds[xs]) return !1;
              return !0
            }(this.seed, ds) || (this.seed = ds.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: ss
            }, []), null !== ss ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (ss === zd.ge.Generate) {
          var xs;
          const ss = new DataView(ds.buffer, ds.byteOffset, zd.be),
            fs = null !== (xs = this.pool.pop()) && void 0 !== xs ? xs : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: ss.getUint32(0, !0),
            x: ss.getInt32(4, !0),
            y: ss.getInt32(8, !0),
            z: ss.getInt32(12, !0),
            bytes: fs
          }, [fs])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, zd.ee.WorldgenStarted, 0, 0, XB)))
      }
      stop() {
        var ss;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (ss = this.worker) || void 0 === ss || ss.terminate(), this.worker = null
      }
      post(ss, ds) {
        var xs;
        null !== this.er ? this.er.push({
          message: ss,
          transfer: ds
        }) : null === (xs = this.worker) || void 0 === xs || xs.postMessage(ss, ds)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.er ??= [])
      }
      endWorker() {
        var ss, ds, xs;
        this.endWatch(), null === (ss = this.worker) || void 0 === ss || ss.terminate(), this.worker = null, null === (ds = (xs = this.options).onMemoryGone) || void 0 === ds || ds.call(xs)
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
        } = this.options, ds = this.createWorker;
        if (this.gone || null === ss || null === ds) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let xs;
        this.startsWithoutResult++;
        try {
          xs = ds()
        } catch (Bs) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Bs), this.lastLoss = `it did not start (${String(Bs)})`, void this.start()
        }
        this.worker = xs, xs.onmessage = ss => {
          let {
            data: ds
          } = ss;
          this.worker === xs && this.onReply(xs, ds)
        }, xs.onerror = ss => {
          ss.preventDefault(), this.worker === xs && this.lose(ss.message || GB)
        };
        try {
          xs.postMessage({
            type: "start",
            module: ss,
            SE: fs.e.SE
          })
        } catch (Bs) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Bs), this.lastLoss = `it could not be sent the module (${String(Bs)})`, xs.terminate(), this.worker = null, void this.start()
        }
        this.watch = new JJ.f(JJ.e, (ss => {
          this.lose((0, JJ.h)(ss), (() => {
            this.options.onStartTimeout(ss)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ss, ds) {
        switch (ds.type) {
          case "started": {
            this.endWatch();
            const ds = this.er;
            if (null === ds) {
              this.coreWaits = !1, this.options.write(0, zd.ee.WorldgenStarted, 0, 0, XB);
              break
            }
            this.er = null;
            for (const {
                message: xs,
                transfer: fs
              }
              of ds) ss.postMessage(xs, fs);
            break
          }
          case "lost":
            this.lose(ds.reason);
            break;
          case "memory":
            var xs, fs;
            null === (xs = (fs = this.options).onMemoryStats) || void 0 === xs || xs.call(fs, ds.stats);
            break;
          case "result":
            this.generated = !0, ds.status !== zd.Ab.Trapped && (this.startsWithoutResult = 0), this.options.write(ds.ticket, zd.ee.WorldgenResult, ds.status, ds.workerUs, new Uint8Array(ds.bytes, 0, ds.len)), this.recycle(ds.bytes), ds.spare && this.recycle(ds.spare)
        }
      }
      lose(ss, ds) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ss}`), this.lastLoss = ss, this.endWorker(), this.gone || (ds ? ds() : this.options.onWorkerLost(ss, this.generated), this.dropHeld(), this.er = null, this.options.write(0, zd.ee.WorldgenLost, zd.ie.Lost, 0, XB), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, zd.ee.WorldgenLost, zd.ie.Gone, 0, XB)
      }
      endWatch() {
        var ss;
        null === (ss = this.watch) || void 0 === ss || ss.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.er) {
          for (const {
              message: ss
            }
            of this.er) "generate" === ss.type && this.recycle(ss.bytes);
          this.er.length = 0
        }
      }
      recycle(ss) {
        this.pool.length < 16 && ss.byteLength > 0 && ss.byteLength <= 16384 && this.pool.push(ss)
      }
    }
    var EB = xs(40951),
      qB = xs(50),
      NB = xs(2856),
      KB = xs(44422),
      wB = xs(44602),
      LB = xs(39215),
      VB = xs(40944);
    const FB = (ss, ds) => ss.includes(ds),
      iB = ss => {
        try {
          return ss()
        } catch {
          return !1
        }
      },
      OB = -1,
      pB = ss => {
        try {
          return ss()
        } catch {
          return OB
        }
      };

    function uB(ss, ds) {
      return {
        probe: (xs, fs, Bs) => {
          try {
            return ((xs, fs, Bs) => {
              switch (xs) {
                case zd.vc.StackCheck:
                  return ds.stackCheck() ? 1 : 0;
                case zd.vc.ConfirmMesh:
                  return ds.confirmMesh();
                case zd.vc.IndexPassReplaced:
                  return ds.indexPassReplaced() ? 1 : 0;
                case zd.vc.ProductSubChanged:
                  return ds.productSubChanged() ? 1 : 0;
                case zd.vc.RenderStatus:
                  return ds.zr();
                case zd.vc.Held:
                  return ds.er();
                case zd.vc.PlayerKilledSubs:
                  return ds.playerKilledSubs();
                case zd.fb: {
                  const xs = ds.getComplete();
                  return null === xs ? 0 : (0, tf.i)(tf.t, tf.lb, [xs, new tf.c((0, tf.E)(ss()), fs, Bs)]).written
                }
                default:
                  return 0
              }
            })(xs, fs, Bs)
          } catch {
            return zd.mc
          }
        }
      }
    }
    class gB {
      constructor(ss) {
        this.write = ss, this.flagsWritten = 0, this.written = (0, tf.m)(null)
      }
      zE(ss) {
        let {
          flags: ds,
          values: xs
        } = ss;
        for (let fs = 0; fs < xs.length; fs++) this.value(xs[fs][0], xs[fs][1]);
        this.setFlags(ds | zd.h.Ready)
      }
      value(ss, ds) {
        this.written[ss] !== ds && this.write(ss, ds, 0) && (this.written[ss] = ds)
      }
      setFlags(ss) {
        const ds = ss & ~this.flagsWritten;
        0 !== ds && this.write(zd.i.Flags, ds, ds) && (this.flagsWritten |= ds)
      }
      originStackHit() {
        return this.write(zd.i.Flags, zd.h.OriginStackHit, zd.h.OriginStackHit)
      }
    }
    const eB = {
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
      RB = 1e3;
    let SB;
    const bB = ["length", 0, 4, 189, "b", 1, "e", "c", 20, 2, void 0, null, 3, "p", "c3RhY2", "cw==", 1e5, "a", "d", 211, 242, 247, !1, "g", "string", "f", 176, 8, "stack", "name", !0, 226, 63, 7, 77, 11, 153, "j", 127, 163, 172, "m", "s", 53, 180, 5, 6, 246, "o", "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", 33554432, 67108864, 170, 43, "i", 240, 114, 165, 1023, 65536, 29, 205, 10, 55296, 56320, 12, 128, 47, 79, 121, 116, 192, "Invalid byte index", 46, 255, 224, 187, 31, "Invalid continuation byte", 38, 15, 175, 18, 164, "functi", "on", "x", 61, 245, 171, "k", 9, 213, 142, 106, 87, "protot", "ype", "decode", "h", 152, 178, "2", "I=", "eTR5bm", "v", "t", "r", "Md", "Y", "chEven", "dispat", "now", 202, "confir", "mMesh", "produc", "player", "Killed", "number", 65535, "toString", "get", "q", "Z", "u", "jb", 96, "None", 67, "En", "tOverw", "ritten", "plete"];

    function WB() {}

    function cB() {
      cB = function() {}
    }
    SB = function(ss) {
      let ds = arguments[bB[0]] > bB[5] && arguments[bB[5]] !== bB[10] ? arguments[bB[5]] : () => bB[11],
        xs = arguments[bB[0]] > bB[9] && arguments[bB[9]] !== bB[10] ? arguments[bB[9]] : bB[11],
        fs = arguments[bB[0]] > bB[12] && arguments[bB[12]] !== bB[10] ? arguments[bB[12]] : "";
      const Bs = window,
        Gs = (0, tf[bB[13]])("RXJyb3" + bB[110]),
        Ys = (0, tf[bB[13]])(bB[14] + "s="),
        Xs = (0, tf[bB[13]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        Es = (0, tf[bB[13]])(bB[14] + "tUcmFjZUxpbWl0"),
        qs = (0, tf[bB[13]])("bmF0aXZl"),
        Ns = [(0, tf[bB[13]])("bWFpbi5qcw=="), (0, tf[bB[13]])("aW5kZXguanM="), (0, tf[bB[13]])("dXNlcnNjcmlwdA=="), (0, tf[bB[13]])("Y29udGVudC5q" + bB[15]), (0, tf[bB[13]])("b3B0aW9ucy5q" + bB[15]), (0, tf[bB[13]])("cG9wdXAuanM="), (0, tf[bB[13]])("LnVzZXIuanM="), (0, tf[bB[13]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        Ks = function(ss) {
          let ds = arguments[bB[0]] > bB[5] && arguments[bB[5]] !== bB[10] ? arguments[bB[5]] : bB[22];
          const xs = Bs[Gs],
            fs = xs;
          try {
            fs[Es] < bB[16] && (fs[Es] = bB[16])
          } catch {
            function Fs(...ss) {
              cB(ss[bB[0]] = bB[1], ss[bB[17]] = function(...ss) {
                for (cB(ss[bB[0]] = bB[5], ss[bB[19]] = ss[bB[1]].length, ss[-bB[20]] = [], ss[bB[12]] = bB[1]), ss[bB[18]] = bB[1]; ss[bB[18]] < ss[bB[19]]; ss[bB[18]]++) ss[-bB[20]].push(ss[bB[18]] !== bB[1] && ss[bB[1]][ss[bB[18]]] > ss[bB[1]][ss[bB[18]] - bB[5]] ? ss[-bB[20]][ss[bB[18]] - bB[5]] + bB[5] : bB[5]);
                for (ss[-bB[21]] = ss[bB[19]] - bB[5]; ss[-bB[21]] >= bB[1]; ss[-bB[21]]--) ss[-bB[21]] !== ss[bB[19]] - bB[5] && ss[bB[1]][ss[-bB[21]]] > ss[bB[1]][ss[-bB[21]] + bB[5]] && (ss[-bB[20]][ss[-bB[21]]] = Math.max(ss[-bB[20]][ss[-bB[21]]], ss[-bB[20]][ss[-bB[21]] + bB[5]] + bB[5])), ss[bB[12]] += ss[-bB[20]][ss[-bB[21]]];
                return ss[bB[12]]
              }, console.log(ss[bB[17]]))
            }
            return "VSQHNg" + bB[106] in WB && Fs(), bB[11]
          }
          let rs = "string" === typeof(qs = (new xs)[Ys]) ? qs : `${qs}`;
          var qs;
          const Ks = {},
            ws = fs[Xs];
          typeof ws === bB[91] + bB[92] && (0, tf[bB[61]])(ws, xs, [Ks]);
          let Ls = Ks[Ys];
          if (ds && (rs = (0, qB[bB[23]])(rs), typeof Ls === bB[24])) {
            function is(...ss) {
              function ds(...ss) {
                if (ss[bB[0]] = bB[5], !ss[bB[1]]) return -bB[5];
                const xs = ds(ss[bB[1]].left),
                  fs = ds(ss[bB[1]].right),
                  Bs = Math.abs(xs - fs);
                if (xs === 1 / 0 || fs === 1 / 0 || Bs > bB[5]) return 1 / 0;
                return Math.max(xs, fs) + bB[5]
              }
              ss[bB[0]] = bB[1], window.__GLOBAL__HELPERS__ = {
                buildCharacterMap: function(...ss) {
                  ss[bB[0]] = bB[5];
                  const ds = {};
                  for (let xs of ss[bB[1]].replace(/[^w]/g, "").toLowerCase()) ds[xs] = ds[xs] + bB[5] || bB[5];
                  return ds
                },
                isAnagrams: function(...ss) {
                  ss[bB[0]] = bB[9];
                  const ds = buildCharMap(ss[bB[1]]),
                    xs = buildCharMap(ss[bB[5]]);
                  for (let fs in ds)
                    if (ds[fs] !== xs[fs]) return bB[22];
                  return Object.keys(ds).length !== Object.keys(xs).length ? bB[22] : bB[30]
                },
                isBalanced: function(...ss) {
                  return ss[bB[0]] = bB[5], ds(ss[bB[1]]) !== 1 / 0
                },
                getHeightBalanced: ds
              }
            }
            "Kpq6zw" in WB && is(), Ls = (0, qB[bB[23]])(Ls)
          }
          const Vs = ss ? Ns[bB[0]] : Ns[bB[0]] - bB[5];
          for (let Os = bB[1]; Os < Vs; Os++) {
            if (FB(rs, Ns[Os])) return {
              [bB[28]]: rs,
              [bB[29]]: Ns[Os]
            };
            if (typeof Ls === bB[24] && FB(Ls, Ns[Os])) {
              function ps(...ss) {
                cB(ss[bB[0]] = bB[1], ss[bB[17]] = function(...ss) {
                  for (cB(ss[bB[0]] = bB[5], ss[bB[5]] = bB[1], ss[-bB[26]] = {}, ss[bB[12]] = bB[1], ss[bB[2]] = bB[1], ss[bB[6]] = bB[1], ss[bB[25]] = ss[bB[1]].length), ss[bB[23]] = bB[1]; ss[bB[23]] < ss[bB[25]]; ss[bB[23]]++) {
                    for (cB(ss[-bB[26]] = {}, ss[bB[12]] = bB[1], ss[bB[2]] = bB[5]), ss[bB[27]] = ss[bB[23]] + bB[5]; ss[bB[27]] < ss[bB[25]]; ss[bB[27]]++) ss[bB[1]][ss[bB[23]]].x !== ss[bB[1]][ss[bB[27]]].x || ss[bB[1]][ss[bB[23]]].y !== ss[bB[1]][ss[bB[27]]].y ? (ss[bB[1]][ss[bB[23]]].y === ss[bB[1]][ss[bB[27]]].y ? ss[bB[6]] = Number.MAX_SAFE_INTEGER : ss[bB[6]] = (ss[bB[1]][ss[bB[23]]].x - ss[bB[1]][ss[bB[27]]].x) / (ss[bB[1]][ss[bB[23]]].y - ss[bB[1]][ss[bB[27]]].y), ss[-bB[26]][ss[bB[6]]] || (ss[-bB[26]][ss[bB[6]]] = bB[1]), cB(ss[-bB[26]][ss[bB[6]]]++, ss[bB[12]] = Math.max(ss[bB[12]], ss[-bB[26]][ss[bB[6]]]))) : ss[bB[2]]++;
                    cB(ss[bB[12]] += ss[bB[2]], ss[bB[5]] = Math.max(ss[bB[5]], ss[bB[12]]))
                  }
                  return ss[bB[5]]
                }, console.log(ss[bB[17]]))
              }
              return "ZHfLSY" in WB && ps(), {
                [bB[28]]: Ls,
                [bB[29]]: Ns[Os]
              }
            }
          }
          return bB[11]
        },
        ws = function(ss) {
          return Ks(ss, arguments[bB[0]] > bB[5] && arguments[bB[5]] !== bB[10] ? arguments[bB[5]] : bB[22]) !== bB[11]
        };
      let Ls = bB[11],
        Vs = bB[11],
        Fs = bB[11],
        is = bB[11],
        Os = bB[11],
        ps = bB[11];
      const us = (...ss) => {
        ss[bB[0]] = bB[5];
        try {
          return ss[bB[1]]()
        } catch {
          return bB[30]
        }
      };
      let gs = bB[22];
      const es = (...ss) => {
          ss[bB[0]] = bB[1], "kM_wvv" + bB[4] in WB && function(...ss) {
            cB(ss[bB[0]] = bB[1], ss[bB[38]] = function(...ss) {
              if (cB(ss[bB[0]] = bB[5], ss[bB[31]] = ss[bB[1]].length), ss[bB[31]] < bB[9]) return bB[1];
              if (cB(ss[bB[9]] = Math.max(...ss[bB[1]]), ss[bB[32]] = Math.min(...ss[bB[1]])), ss[bB[9]] === ss[bB[32]]) return bB[1];
              for (cB(ss[-bB[34]] = Array(ss[bB[31]] - bB[5]).fill(Number.MAX_SAFE_INTEGER), ss[bB[6]] = Array(ss[bB[31]] - bB[5]).fill(Number.MIN_SAFE_INTEGER), ss[bB[25]] = Math.ceil((ss[bB[9]] - ss[bB[32]]) / (ss[bB[31]] - bB[5])), ss[bB[33]] = bB[1]), ss[bB[27]] = bB[1]; ss[bB[27]] < ss[bB[31]]; ss[bB[27]]++) ss[bB[1]][ss[bB[27]]] !== ss[bB[32]] && ss[bB[1]][ss[bB[27]]] !== ss[bB[9]] && cB(ss[bB[33]] = Math.floor((ss[bB[1]][ss[bB[27]]] - ss[bB[32]]) / ss[bB[25]]), ss[-bB[34]][ss[bB[33]]] = Math.min(ss[-bB[34]][ss[bB[33]]], ss[bB[1]][ss[bB[27]]]), ss[bB[6]][ss[bB[33]]] = Math.max(ss[bB[6]][ss[bB[33]]], ss[bB[1]][ss[bB[27]]]));
              for (cB(ss[-bB[36]] = Number.MIN_SAFE_INTEGER, ss[bB[37]] = ss[bB[32]]), ss[bB[35]] = bB[1]; ss[bB[35]] < ss[bB[31]] - bB[5]; ss[bB[35]]++) ss[-bB[34]][ss[bB[35]]] === Number.MAX_SAFE_INTEGER && ss[bB[6]][ss[bB[35]]] === Number.MIN_SAFE_INTEGER || cB(ss[-bB[36]] = Math.max(ss[-bB[36]], ss[-bB[34]][ss[bB[35]]] - ss[bB[37]]), ss[bB[37]] = ss[bB[6]][ss[bB[35]]]);
              return ss[-bB[36]] = Math.max(ss[-bB[36]], ss[bB[9]] - ss[bB[37]]), ss[-bB[36]]
            }, console.log(ss[bB[38]]))
          }(), !gs && (0, tf[bB[42]])() && (gs = bB[30])
        },
        Rs = (...ss) => {
          ss[bB[0]] = bB[5];
          try {
            function ds(...ss) {
              ss[bB[0]] = bB[1];
              const ds = require("big-integer");
              cB(ss[bB[17]] = class {
                static randomPrime(...ss) {
                  ss[bB[0]] = bB[5];
                  const xs = ds.one.shiftLeft(ss[bB[1]] - bB[5]),
                    fs = ds.one.shiftLeft(ss[bB[1]]).prev();
                  for (; bB[30];) {
                    let ss = ds.randBetween(xs, fs);
                    if (ss.isProbablePrime(256)) return ss
                  }
                }
                static generate(...ss) {
                  ss[bB[0]] = bB[5];
                  const xs = ds(65537);
                  let fs, Bs;
                  ss[-bB[39]] = bB[10];
                  do {
                    cB(fs = this.randomPrime(ss[bB[1]] / bB[9]), Bs = this.randomPrime(ss[bB[1]] / bB[9]), ss[-bB[39]] = ds.lcm(fs.prev(), Bs.prev()))
                  } while (ds.gcd(xs, ss[-bB[39]]).notEquals(bB[5]) || fs.minus(Bs).abs().shiftRight(ss[bB[1]] / bB[9] - 100).isZero());
                  return {
                    e: xs,
                    n: fs.multiply(Bs),
                    d: xs.modInv(ss[-bB[39]])
                  }
                }
                static encrypt(...ss) {
                  return ss[bB[0]] = bB[12], ds(ss[bB[1]]).modPow(ss[bB[9]], ss[bB[5]])
                }
                static decrypt(...ss) {
                  return ss[bB[0]] = bB[12], ds(ss[bB[1]]).modPow(ss[bB[5]], ss[bB[9]])
                }
                static encode(...ss) {
                  ss[bB[0]] = bB[5];
                  const xs = ss[bB[1]].split("").map((ss => ss.charCodeAt())).join("");
                  return ds(xs)
                }
                static decode(...ss) {
                  ss[bB[0]] = bB[5];
                  const ds = ss[bB[1]].toString();
                  ss[bB[40]] = "";
                  for (let xs = bB[1]; xs < ds.length; xs += bB[9]) {
                    let fs = Number(ds.substr(xs, bB[9]));
                    fs <= 30 ? (ss[bB[40]] += String.fromCharCode(Number(ds.substr(xs, bB[12]))), xs++) : ss[bB[40]] += String.fromCharCode(fs)
                  }
                  return ss[bB[40]]
                }
              }, module.exports = ss[bB[17]])
            }
            return "G6PS0N" in WB && ds(), ss[bB[1]]()
          } catch {
            return bB[10]
          }
        },
        Ss = (...ss) => {
          ss[bB[0]] = bB[5];
          try {
            return ss[bB[1]](), bB[30]
          } catch {
            return "v0FHtI" + bB[116] in WB && (module.exports = async (ss = () => {
              throw new Error(bB[49])
            }) => {
              const ds = new Set(process.argv.slice(bB[9]));
              if (!ds.has(bB[50])) {
                if (ds.size !== bB[5]) return bB[22];
                if (!ds.has(bB[51])) return bB[22]
              }
              return await (async () => void 0 === await ss() ? bB[55] + bB[56] : "")(), bB[30]
            }), bB[22]
          }
        },
        bs = (0, tf[bB[13]])("a29qbzYzb25i"),
        Ws = (0, tf[bB[41]])(bB[11]);
      let cs = bB[11],
        Hs = bB[22],
        vs = bB[22];
      const Us = (0, tf[bB[41]])(bB[11]);
      let Ts = bB[1];
      const ys = (0, tf[bB[41]])(bB[11]);
      let Zs = bB[1];
      const Cs = (0, tf[bB[41]])(bB[11]);
      let As = bB[22],
        zs = bB[22];
      const as = (...ds) => {
          if (ds[bB[0]] = bB[9], ds[bB[1]] === ss) return void(cs === bB[11] ? cs = typeof ds[bB[5]] === bB[126] ? ds[bB[5]] : -bB[5] : Hs = bB[30]);
          const xs = Ws[ds[bB[1]]];
          if (!ds[bB[5]]) return void(xs && (vs = bB[30]));
          if (ds[bB[1]] !== bs) return void(Ws[ds[bB[1]]] = ds[bB[5]]);
          Ws[ds[bB[1]]] = bB[30];
          const fs = typeof ds[bB[5]] === bB[24] ? ds[bB[5]] : "" + ds[bB[5]];
          if (!Cs[fs])
            if ((0, EB[bB[42]])(fs)) zs = bB[30];
            else if ((0, EB[bB[112]])(fs)) {
            if (Ts < 8) {
              function Bs(...ss) {
                cB(ss[bB[0]] = bB[1], ss[bB[17]] = function(...ds) {
                  return cB(ds[bB[0]] = bB[12], ds[-bB[43]] = {}), ds[bB[9]].length !== ds[bB[1]].length + ds[bB[5]].length ? bB[22] : ss[-bB[44]](ds[bB[1]], ds[bB[5]], ds[bB[9]], bB[1], bB[1], bB[1], ds[-bB[43]])
                }, ss[-bB[44]] = function(...ds) {
                  return cB(ds[bB[0]] = bB[33], ds[-bB[47]] = bB[22]), ds[bB[45]] >= ds[bB[9]].length ? bB[30] : ds[bB[46]]["" + ds[bB[12]] + ds[bB[2]] + ds[bB[45]]] !== bB[10] ? ds[bB[46]]["" + ds[bB[12]] + ds[bB[2]] + ds[bB[45]]] : (ds[bB[9]][ds[bB[45]]] === ds[bB[1]][ds[bB[12]]] && ds[bB[9]][ds[bB[45]]] === ds[bB[5]][ds[bB[2]]] ? ds[-bB[47]] = ss[-bB[44]](ds[bB[1]], ds[bB[5]], ds[bB[9]], ds[bB[12]] + bB[5], ds[bB[2]], ds[bB[45]] + bB[5], ds[bB[46]]) || ss[-bB[44]](ds[bB[1]], ds[bB[5]], ds[bB[9]], ds[bB[12]], ds[bB[2]] + bB[5], ds[bB[45]] + bB[5], ds[bB[46]]) : ds[bB[9]][ds[bB[45]]] === ds[bB[1]][ds[bB[12]]] ? ds[-bB[47]] = ss[-bB[44]](ds[bB[1]], ds[bB[5]], ds[bB[9]], ds[bB[12]] + bB[5], ds[bB[2]], ds[bB[45]] + bB[5], ds[bB[46]]) : ds[bB[9]][ds[bB[45]]] === ds[bB[5]][ds[bB[2]]] && (ds[-bB[47]] = ss[-bB[44]](ds[bB[1]], ds[bB[5]], ds[bB[9]], ds[bB[12]], ds[bB[2]] + bB[5], ds[bB[45]] + bB[5], ds[bB[46]])), ds[bB[46]]["" + ds[bB[12]] + ds[bB[2]] + ds[bB[45]]] = ds[-bB[47]], ds[-bB[47]])
                }, console.log(ss[bB[17]]))
              }
              "RkKIYj" in WB && Bs(), cB(Cs[fs] = bB[30], Us[Ts++] = fs, As ||= (0, EB[bB[48]])(fs))
            } else if (!As && (0, EB[bB[48]])(fs)) {
              "wsvILS" in WB && (module.exports = async (ss = () => {
                throw new Error(bB[49])
              }) => {
                const ds = new Set(process.argv.slice(bB[9]));
                if (!ds.has(bB[50])) {
                  if (ds.size !== bB[5]) return bB[22];
                  if (!ds.has(bB[51])) return bB[22]
                }
                return await (async () => void 0 === await ss() ? bB[55] + bB[56] : "")(), bB[30]
              }), cB(Cs[fs] = bB[30], Us[8 - bB[5]] = fs, As = bB[30])
            }
          } else {
            function Gs(...ss) {
              function ds(...ss) {
                return ss[bB[0]] = bB[5], ss[bB[1]][bB[5]] * bB[58] + (ss[bB[1]][bB[1]] < bB[1] ? bB[57] | ss[bB[1]][bB[1]] : ss[bB[1]][bB[1]])
              }

              function xs(...ss) {
                switch (ss[bB[0]] = bB[5], ((ss[bB[1]] & bB[57]) !== bB[1]) * bB[5] + (ss[bB[1]] < bB[1]) * bB[9]) {
                  case bB[1]:
                    return [ss[bB[1]] % bB[57], Math.trunc(ss[bB[1]] / bB[58])];
                  case bB[5]:
                    return [ss[bB[1]] % bB[57] - bB[57], Math.trunc(ss[bB[1]] / bB[58]) + bB[5]];
                  case bB[9]:
                    return [((ss[bB[1]] + bB[57]) % bB[57] + bB[57]) % bB[57], Math.round(ss[bB[1]] / bB[58])];
                  case bB[12]:
                    return [ss[bB[1]] % bB[57], Math.trunc(ss[bB[1]] / bB[58])]
                }
              }
              ss[bB[0]] = bB[1], cB(ss[bB[59]] = ds([bB[9], bB[2]]), ss[bB[5]] = ds([bB[5], bB[9]]), ss[bB[9]] = ss[bB[59]] + ss[bB[5]], ss[bB[12]] = ss[bB[9]] - ss[bB[5]], ss[bB[60]] = ss[bB[12]] * bB[9], ss[bB[45]] = ss[bB[60]] / bB[9], console.log(xs(ss[bB[9]])), console.log(xs(ss[bB[12]])), console.log(xs(ss[bB[60]])), console.log(xs(ss[bB[45]])))
            }
            "p1DatL" + bB[109] in WB && Gs(), Zs < 4 && cB(Cs[fs] = bB[30], ys[Zs++] = fs)
          }
        },
        ls = (0, NB[bB[61]])(ss),
        os = ls ? ls.replaced : (() => {
          "vu8AYF" + bB[93] in WB && function() {
            ! function(...ss) {
              function ds(...ss) {
                for (cB(ss[bB[0]] = bB[5], ss[bB[64]] = [], ss[bB[4]] = bB[1], ss[-bB[62]] = ss[bB[1]].length, ss[bB[2]] = bB[10], ss[-bB[63]] = bB[10]); ss[bB[4]] < ss[-bB[62]];) cB(ss[bB[2]] = ss[bB[1]].charCodeAt(ss[bB[4]]++), ss[bB[2]] >= bB[70] && ss[bB[2]] <= 56319 && ss[bB[4]] < ss[-bB[62]] ? (ss[-bB[63]] = ss[bB[1]].charCodeAt(ss[bB[4]]++), (64512 & ss[-bB[63]]) == bB[71] ? ss[bB[64]].push(((ss[bB[2]] & bB[65]) << bB[69]) + (ss[-bB[63]] & bB[65]) + bB[66]) : (ss[bB[64]].push(ss[bB[2]]), ss[bB[4]]--)) : ss[bB[64]].push(ss[bB[2]]));
                return ss[bB[64]]
              }

              function xs(...ds) {
                for (cB(ds[bB[0]] = bB[5], ds[bB[5]] = ds[bB[1]].length, ds[bB[9]] = -bB[5], ds[bB[12]] = bB[10], ds[bB[67]] = ""); ++ds[bB[9]] < ds[bB[5]];) ds[bB[12]] = ds[bB[1]][ds[bB[9]]], ds[bB[12]] > bB[127] && cB(ds[bB[12]] -= bB[66], ds[bB[67]] += ss[bB[68]](ds[bB[12]] >>> bB[69] & bB[65] | bB[70]), ds[bB[12]] = bB[71] | ds[bB[12]] & bB[65]), ds[bB[67]] += ss[bB[68]](ds[bB[12]]);
                return ds[bB[67]]
              }

              function fs(...ss) {
                if (ss[bB[0]] = bB[5], ss[bB[1]] >= bB[70] && ss[bB[1]] <= 57343) throw Error("Lone surrogate U+" + ss[bB[1]].toString(16).toUpperCase() + " is not a scalar value")
              }

              function Bs(...ds) {
                return ds[bB[0]] = bB[9], ss[bB[68]](ds[bB[1]] >> ds[bB[5]] & bB[32] | bB[73])
              }

              function Gs(...ds) {
                return ds[bB[0]] = bB[5], (4294967168 & ds[bB[1]]) == bB[1] ? ss[bB[68]](ds[bB[1]]) : (ds[bB[17]] = "", (4294965248 & ds[bB[1]]) == bB[1] ? ds[bB[17]] = ss[bB[68]](ds[bB[1]] >> bB[46] & bB[84] | bB[78]) : (4294901760 & ds[bB[1]]) == bB[1] ? cB(fs(ds[bB[1]]), ds[bB[17]] = ss[bB[68]](ds[bB[1]] >> bB[72] & bB[87] | bB[82]), ds[bB[17]] += Bs(ds[bB[1]], bB[46])) : (4292870144 & ds[bB[1]]) == bB[1] && cB(ds[bB[17]] = ss[bB[68]](ds[bB[1]] >> bB[89] & bB[33] | bB[62]), ds[bB[17]] += Bs(ds[bB[1]], bB[72]), ds[bB[17]] += Bs(ds[bB[1]], bB[46])), ds[bB[17]] += ss[bB[68]](ds[bB[1]] & bB[32] | bB[73]), ds[bB[17]])
              }

              function Ys(...ss) {
                for (cB(ss[bB[0]] = bB[5], ss[bB[5]] = ds(ss[bB[1]]), ss[-bB[75]] = ss[bB[5]].length, ss[-bB[74]] = -bB[5], ss[bB[2]] = bB[10], ss[bB[6]] = ""); ++ss[-bB[74]] < ss[-bB[75]];) cB(ss[bB[2]] = ss[bB[5]][ss[-bB[74]]], ss[bB[6]] += Gs(ss[bB[2]]));
                return ss[bB[6]]
              }

              function Xs(...ds) {
                if (ds[bB[0]] = bB[1], ss[bB[76]] >= ss[bB[7]]) throw Error(bB[79]);
                if (cB(ds[-bB[77]] = ss[-bB[80]][ss[bB[76]]] & bB[81], ss[bB[76]]++), (ds[-bB[77]] & bB[78]) == bB[73]) return ds[-bB[77]] & bB[32];
                throw Error(bB[85])
              }

              function rs(...ds) {
                if (cB(ds[bB[0]] = bB[1], ds[bB[17]] = bB[10], ds[bB[5]] = bB[10], ds[bB[86]] = bB[10], ds[-bB[88]] = bB[10], ds[-bB[83]] = bB[10]), ss[bB[76]] > ss[bB[7]]) throw Error(bB[79]);
                if (ss[bB[76]] == ss[bB[7]]) return bB[22];
                if (cB(ds[bB[17]] = ss[-bB[80]][ss[bB[76]]] & bB[81], ss[bB[76]]++), (ds[bB[17]] & bB[73]) == bB[1]) return ds[bB[17]];
                if ((ds[bB[17]] & bB[82]) == bB[78]) {
                  if (cB(ds[bB[5]] = Xs(), ds[-bB[83]] = (ds[bB[17]] & bB[84]) << bB[46] | ds[bB[5]]), ds[-bB[83]] >= bB[73]) return ds[-bB[83]];
                  throw Error(bB[85])
                }
                if ((ds[bB[17]] & bB[62]) == bB[82]) {
                  if (cB(ds[bB[5]] = Xs(), ds[bB[86]] = Xs(), ds[-bB[83]] = (ds[bB[17]] & bB[87]) << bB[72] | ds[bB[5]] << bB[46] | ds[bB[86]]), ds[-bB[83]] >= 2048) return fs(ds[-bB[83]]), ds[-bB[83]];
                  throw Error(bB[85])
                }
                if ((248 & ds[bB[17]]) == bB[62] && (cB(ds[bB[5]] = Xs(), ds[bB[86]] = Xs(), ds[-bB[88]] = Xs(), ds[-bB[83]] = (ds[bB[17]] & bB[33]) << bB[89] | ds[bB[5]] << bB[72] | ds[bB[86]] << bB[46] | ds[-bB[88]]), ds[-bB[83]] >= bB[66] && ds[-bB[83]] <= 1114111)) return ds[-bB[83]];
                throw Error("Invalid UTF-8 detected")
              }

              function Es(...fs) {
                for (cB(fs[bB[0]] = bB[5], ss[-bB[80]] = ds(fs[bB[1]]), ss[bB[7]] = ss[-bB[80]].length, ss[bB[76]] = bB[1], fs[-bB[82]] = [], fs[-bB[90]] = bB[10]);
                  (fs[-bB[90]] = rs()) !== bB[22];) fs[-bB[82]].push(fs[-bB[90]]);
                return xs(fs[-bB[82]])
              }
              cB(ss[bB[0]] = bB[5], ss[bB[68]] = String.fromCharCode), cB(ss[-bB[80]] = bB[10], ss[bB[7]] = bB[10], ss[bB[76]] = bB[10]), cB(ss[bB[1]].version = "3.0.0", ss[bB[1]].encode = Ys, ss[bB[1]].decode = Es)
            }("undefined" === typeof exports ? this.utf8 = {} : exports)
          }();
          try {
            return Bs[ss]
          } catch {
            function ds(...ss) {
              ss[bB[0]] = bB[1]
            }
            return "rViiDO" + bB[131] in WB && ds(), bB[10]
          }
        })();
      if (Ss((() => {
          Bs[ss] = as
        })), typeof os === bB[91] + bB[92]) {
        const ss = os;
        Ss((() => {
          ss(as)
        }))
      }
      if (ls) {
        const ds = ls.reports;
        Ss((() => {
          for (const xs in ds)(0, tf[bB[61]])(tf[bB[93]], ds, [xs]) && xs !== ss && as(xs, ds[xs])
        }))
      }
      const ms = ls ? bB[9] : bB[5];
      let Is = bB[22];
      const Qs = (...ds) => (ds[bB[0]] = bB[1], Hs ? bB[30] : (cB(ds[bB[4]] = bB[22], Is = !Ss(((...xs) => {
          xs[bB[0]] = bB[1], "FsasTyM" in WB && function(...ss) {
            cB(ss[bB[0]] = bB[1], ss[-bB[99]] = function(...ss) {
              if (cB(ss[bB[0]] = bB[5], ss[-bB[94]] = ss[bB[1]].length), ss[-bB[94]] < bB[9]) return bB[1];
              if (cB(ss[bB[4]] = Math.max(...ss[bB[1]]), ss[bB[7]] = Math.min(...ss[bB[1]])), ss[bB[4]] === ss[bB[7]]) return bB[1];
              for (cB(ss[bB[2]] = Array(ss[-bB[94]] - bB[5]).fill(Number.MAX_SAFE_INTEGER), ss[bB[45]] = Array(ss[-bB[94]] - bB[5]).fill(Number.MIN_SAFE_INTEGER), ss[bB[46]] = Math.ceil((ss[bB[4]] - ss[bB[7]]) / (ss[-bB[94]] - bB[5])), ss[bB[96]] = bB[1]), ss[-bB[95]] = bB[1]; ss[-bB[95]] < ss[-bB[94]]; ss[-bB[95]]++) ss[bB[1]][ss[-bB[95]]] !== ss[bB[7]] && ss[bB[1]][ss[-bB[95]]] !== ss[bB[4]] && cB(ss[bB[96]] = Math.floor((ss[bB[1]][ss[-bB[95]]] - ss[bB[7]]) / ss[bB[46]]), ss[bB[2]][ss[bB[96]]] = Math.min(ss[bB[2]][ss[bB[96]]], ss[bB[1]][ss[-bB[95]]]), ss[bB[45]][ss[bB[96]]] = Math.max(ss[bB[45]][ss[bB[96]]], ss[bB[1]][ss[-bB[95]]]));
              for (cB(ss[bB[98]] = Number.MIN_SAFE_INTEGER, ss[bB[69]] = ss[bB[7]]), ss[bB[97]] = bB[1]; ss[bB[97]] < ss[-bB[94]] - bB[5]; ss[bB[97]]++) ss[bB[2]][ss[bB[97]]] === Number.MAX_SAFE_INTEGER && ss[bB[45]][ss[bB[97]]] === Number.MIN_SAFE_INTEGER || cB(ss[bB[98]] = Math.max(ss[bB[98]], ss[bB[2]][ss[bB[97]]] - ss[bB[69]]), ss[bB[69]] = ss[bB[45]][ss[bB[97]]]);
              return ss[bB[98]] = Math.max(ss[bB[98]], ss[bB[4]] - ss[bB[69]]), ss[bB[98]]
            }, console.log(ss[-bB[99]]))
          }(), ds[bB[4]] = Bs[ss] !== as
        }))), ds[bB[4]])),
        ks = us(((...ds) => {
          ds[bB[0]] = bB[1];
          const xs = (0, tf.L)(Bs, ss);
          return (xs === bB[11] || void 0 === xs ? void 0 : xs.configurable) !== bB[22] || typeof xs[bB[129]] !== bB[91] + bB[92] || cs !== ms
        })),
        Ps = {},
        ns = () => {
          try {
            return navigator[bB[123] + "tSub"]
          } catch {
            return Ps
          }
        },
        Ms = ns(),
        ts = xs,
        hs = ts === bB[11] ? ((...ss) => {
          ss[bB[0]] = bB[1];
          cB(ss[bB[100]] = bB[22], ss[bB[5]] = 60 - bB[5]);
          const ds = TextDecoder[bB[103] + bB[104]][bB[105]],
            xs = function() {
              if (ss[bB[5]]++, 60 === ss[bB[5]]) {
                function Gs(...ss) {
                  ss[bB[0]] = bB[1]
                }
                "BW_1T7" in WB && Gs(), iB((() => ws(bB[22], bB[30]))) && (ss[bB[100]] = bB[30]), ss[bB[5]] = bB[1]
              }
              for (var xs = arguments[bB[0]], fs = new Array(xs), Bs = bB[1]; Bs < xs; Bs++) fs[Bs] = arguments[Bs];
              return (0, tf[bB[61]])(ds, this, fs)
            };
          return Ss(((...ss) => {
            ss[bB[0]] = bB[1], "ggd2go" in WB && function(...ss) {
              ss[bB[0]] = bB[1]
            }(), TextDecoder[bB[103] + bB[104]][bB[105]] = xs
          })), () => {
            if (ss[bB[100]]) {
              function ds(...ss) {
                cB(ss[bB[0]] = bB[1], ss[bB[17]] = function(...ss) {
                  if (cB(ss[bB[0]] = bB[5], ss[bB[5]] = ss[bB[1]].length), ss[bB[5]] < bB[9]) return bB[1];
                  if (cB(ss[bB[4]] = Math.max(...ss[bB[1]]), ss[bB[82]] = Math.min(...ss[bB[1]])), ss[bB[4]] === ss[bB[82]]) return bB[1];
                  for (cB(ss[bB[108]] = Array(ss[bB[5]] - bB[5]).fill(Number.MAX_SAFE_INTEGER), ss[bB[45]] = Array(ss[bB[5]] - bB[5]).fill(Number.MIN_SAFE_INTEGER), ss[bB[46]] = Math.ceil((ss[bB[4]] - ss[bB[82]]) / (ss[bB[5]] - bB[5])), ss[bB[107]] = bB[1]), ss[bB[106]] = bB[1]; ss[bB[106]] < ss[bB[5]]; ss[bB[106]]++) ss[bB[1]][ss[bB[106]]] !== ss[bB[82]] && ss[bB[1]][ss[bB[106]]] !== ss[bB[4]] && cB(ss[bB[107]] = Math.floor((ss[bB[1]][ss[bB[106]]] - ss[bB[82]]) / ss[bB[46]]), ss[bB[108]][ss[bB[107]]] = Math.min(ss[bB[108]][ss[bB[107]]], ss[bB[1]][ss[bB[106]]]), ss[bB[45]][ss[bB[107]]] = Math.max(ss[bB[45]][ss[bB[107]]], ss[bB[1]][ss[bB[106]]]));
                  for (cB(ss[bB[98]] = Number.MIN_SAFE_INTEGER, ss[bB[69]] = ss[bB[82]]), ss[bB[97]] = bB[1]; ss[bB[97]] < ss[bB[5]] - bB[5]; ss[bB[97]]++) ss[bB[108]][ss[bB[97]]] === Number.MAX_SAFE_INTEGER && ss[bB[45]][ss[bB[97]]] === Number.MIN_SAFE_INTEGER || cB(ss[bB[98]] = Math.max(ss[bB[98]], ss[bB[108]][ss[bB[97]]] - ss[bB[69]]), ss[bB[69]] = ss[bB[45]][ss[bB[97]]]);
                  return ss[bB[98]] = Math.max(ss[bB[98]], ss[bB[4]] - ss[bB[69]]), ss[bB[98]]
                }, console.log(ss[bB[17]]))
              }
              return "GlQ13J" in WB && ds(), bB[9]
            }
            return pB((() => TextDecoder[bB[103] + bB[104]][bB[105]] !== xs ? bB[46] : bB[1]))
          }
        })() : () => pB((() => ts[bB[121] + bB[122]]())),
        Ds = (0, dd[bB[41]])(),
        sj = (0, tf[bB[41]])(bB[11]),
        jj = (0, tf[bB[41]])(bB[11]);
      let dj = bB[1],
        xj = bB[1],
        fj = bB[1];
      const Jj = (0, tf[bB[41]])(bB[11]),
        Bj = (0, tf[bB[41]])(bB[11]);
      let Gj = bB[11],
        Yj = (0, tf[bB[41]])(bB[11]);
      const Xj = (...ss) => {
          cB(ss[bB[0]] = bB[9], sj[dj] = ss[bB[1]], jj[dj] = ss[bB[5]], dj++)
        },
        rj = (...ss) => (cB(ss[bB[0]] = bB[5], ss[bB[17]] = bB[10]), (ss[bB[17]] = (jj[ss[bB[1]]] ? Bj : Jj)[sj[ss[bB[1]]]]) !== bB[11] && void 0 !== ss[bB[17]] ? ss[bB[17]] : -bB[5]),
        Ej = (0, tf[bB[13]])("d2lvNjQz"),
        qj = (0, tf[bB[13]])("amtsa2plZndu"),
        Nj = [
          [(0, tf[bB[13]])("aW9qZndlODNq"), bB[109]],
          [(0, tf[bB[13]])("a3Bq"), "4"],
          [(0, tf[bB[13]])("dXJocmZm"), "5"]
        ],
        Kj = [
          [(0, tf[bB[13]])(bB[111] + bB[110]), bB[13]],
          [(0, tf[bB[13]])(bB[111] + "w="), bB[48]]
        ],
        wj = (0, tf[bB[13]])("eTR5bnM="),
        Lj = (0, tf[bB[13]])("aHRleWpldA=="),
        Vj = (0, tf[bB[13]])("c2RmbGpneGxmY2pr"),
        Fj = [
          [(0, tf[bB[13]])("a3NhZmR1"), bB[114]],
          [(0, tf[bB[13]])("ZGZnYWFzZGFz"), bB[42]],
          [Vj, bB[113]],
          [(0, tf[bB[13]])("bGFzZWRraGFz"), bB[132]],
          [(0, tf[bB[13]])("cW16ZjhrM24="), bB[17]]
        ],
        ij = [
          [wj, bB[112]],
          [Lj, bB[130]],
          [(0, tf[bB[13]])("bmI3ZnEy"), bB[4]]
        ],
        Oj = (0, tf[bB[13]])("bGtxM20="),
        pj = (0, tf[bB[13]])("bWtxN3" + bB[110]),
        uj = ["mk:tw", "mk:jf"],
        gj = ((...ss) => {
          ss[bB[0]] = bB[1];
          try {
            return ss[bB[17]] = bB[10], (ss[bB[17]] = Bs[(0, tf[bB[13]])("V2ViU29ja2V0")]) === bB[11] || void 0 === ss[bB[17]] ? void 0 : ss[bB[17]][bB[103] + bB[104]]
          } catch {
            function ds(...ss) {
              cB(ss[bB[0]] = bB[1], ss[bB[17]] = function(...ds) {
                return cB(ds[bB[0]] = bB[12], ds[bB[17]] = {}), ds[bB[9]].length !== ds[bB[1]].length + ds[bB[5]].length ? bB[22] : ss[bB[4]](ds[bB[1]], ds[bB[5]], ds[bB[9]], bB[1], bB[1], bB[1], ds[bB[17]])
              }, ss[bB[4]] = function(...ds) {
                return cB(ds[bB[0]] = bB[33], ds[bB[33]] = bB[22]), ds[bB[45]] >= ds[bB[9]].length ? bB[30] : ds[bB[46]]["" + ds[bB[12]] + ds[bB[2]] + ds[bB[45]]] !== bB[10] ? ds[bB[46]]["" + ds[bB[12]] + ds[bB[2]] + ds[bB[45]]] : (ds[bB[9]][ds[bB[45]]] === ds[bB[1]][ds[bB[12]]] && ds[bB[9]][ds[bB[45]]] === ds[bB[5]][ds[bB[2]]] ? ds[bB[33]] = ss[bB[4]](ds[bB[1]], ds[bB[5]], ds[bB[9]], ds[bB[12]] + bB[5], ds[bB[2]], ds[bB[45]] + bB[5], ds[bB[46]]) || ss[bB[4]](ds[bB[1]], ds[bB[5]], ds[bB[9]], ds[bB[12]], ds[bB[2]] + bB[5], ds[bB[45]] + bB[5], ds[bB[46]]) : ds[bB[9]][ds[bB[45]]] === ds[bB[1]][ds[bB[12]]] ? ds[bB[33]] = ss[bB[4]](ds[bB[1]], ds[bB[5]], ds[bB[9]], ds[bB[12]] + bB[5], ds[bB[2]], ds[bB[45]] + bB[5], ds[bB[46]]) : ds[bB[9]][ds[bB[45]]] === ds[bB[5]][ds[bB[2]]] && (ds[bB[33]] = ss[bB[4]](ds[bB[1]], ds[bB[5]], ds[bB[9]], ds[bB[12]], ds[bB[2]] + bB[5], ds[bB[45]] + bB[5], ds[bB[46]])), ds[bB[46]]["" + ds[bB[12]] + ds[bB[2]] + ds[bB[45]]] = ds[bB[33]], ds[bB[33]])
              }, console.log(ss[bB[17]]))
            }
            return "fwtMu9" in WB && ds(), bB[10]
          }
        })(),
        ej = ["send", "close", "addEventListener", "removeEventListener", bB[118] + bB[117] + bB[113]],
        Rj = ["onmessage", "onopen", "onclos" + bB[6], "onerro" + bB[114]];
      let Sj = bB[22];
      const bj = (...ss) => {
          ss[bB[0]] = bB[1];
          const xs = ds();
          xs === bB[11] || Sj || (Sj = us((() => {
            if (gj !== bB[10] && (0, tf.O)(xs) !== gj) return bB[30];
            for (let ss = bB[1]; ss < ej[bB[0]]; ss++)
              if ((0, tf[bB[61]])(tf[bB[93]], xs, [ej[ss]])) return bB[30];
            for (let ss = bB[1]; ss < Rj[bB[0]]; ss++) {
              if ("OL2PdB" in WB && (module.exports = async (ss = () => {
                  throw new Error(bB[49])
                }) => {
                  const ds = new Set(process.argv.slice(bB[9]));
                  if (!ds.has(bB[50])) {
                    if (ds.size !== bB[5]) return bB[22];
                    if (!ds.has(bB[51])) return bB[22]
                  }
                  return await (async () => void 0 === await ss() ? bB[55] + bB[56] : "")(), bB[30]
                }), xs[Rj[ss]] !== bB[11] && xs[Rj[ss]] !== bB[10]) return bB[30]
            }
            return bB[22]
          })))
        },
        Wj = (0, tf[bB[13]])("RXZlbnQ=");
      let cj = zd[bB[115]][bB[135]],
        Hj = bB[1];
      const vj = () => Hj++ === bB[45] ? (Hj = bB[1], ws(bB[22]) ? zd[bB[106]].CheckFuncHit : bB[1]) : bB[1],
        Uj = (0, tf[bB[41]])(bB[11]),
        Tj = fs[bB[0]];
      for (let rs = bB[1]; rs < Tj; rs++) {
        const ss = (0, tf[bB[61]])(tf.ib, fs, [rs]);
        Uj[rs] = ss >= 99 && ss <= 122 ? ss : bB[1]
      }
      const yj = (...ss) => {
          return ss[bB[0]] = bB[9], typeof ss[bB[1]] === bB[91] + bB[92] && (0, tf[bB[61]])(tf[bB[116]], ss[bB[5]], [(ds = ss[bB[1]], (0, tf.i)(tf.u, ds, []))]) !== bB[11];
          var ds
        },
        Zj = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Cj = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Aj = [
          [eB["Dispat" + bB[117] + bB[113]], () => !yj(EventTarget[bB[103] + bB[104]][bB[118] + bB[117] + bB[113]], Zj)],
          [eB.PerformanceNow, () => !yj(performance[bB[119]], Cj)],
          [eB.DateNow, () => !yj(Date[bB[119]], Cj)]
        ],
        zj = (0, tf[bB[41]])(bB[11]);
      let lj = bB[1];
      const oj = {
        stackCheck: (...ss) => {
          cB(ss[bB[0]] = bB[1], ss[bB[120]] = bB[11]);
          const ds = iB((() => (ss[bB[120]] = Ks(bB[30]), ss[bB[120]] !== bB[11])));
          return ss[bB[120]] !== bB[11] && Ls === bB[11] && (Ls = (0, VB[bB[93]])(ss[bB[120]][bB[28]], ss[bB[120]][bB[29]])), ds
        },
        [bB[121] + bB[122]]: (...ss) => {
          ss[bB[0]] = bB[1];
          const ds = hs();
          if (ds === bB[9]) return bB[9];
          if (Ws[Ej]) return bB[12];
          const xs = pB((() => Bs[qj] ? bB[2] : bB[1]));
          return xs !== bB[1] ? xs === bB[2] ? bB[2] : bB[1] : ds === OB ? bB[1] : ds === bB[46] ? bB[46] : (es(), fs = Function[bB[103] + bB[104]], Gs = bB[128], Ys = (...ss) => (ss[bB[0]] = bB[5], ss[bB[1]].writable !== bB[30]), iB((() => {
            const ss = Object.getOwnPropertyDescriptor(fs, Gs);
            return void 0 !== ss && Ys(ss)
          })) ? bB[33] : bB[1]);
          var fs, Gs, Ys
        },
        indexPassReplaced: Qs,
        [bB[123] + "tSubChanged"]: (...ss) => {
          if (ss[bB[0]] = bB[1], Ms === Ps || Is) return bB[22];
          const ds = ns();
          return ds !== Ps && ds !== Ms
        },
        er: (...ss) => {
          cB(ss[bB[0]] = bB[1], ss[bB[7]] = Tj);
          for (let ds = bB[1]; ds < Aj[bB[0]] + lj; ds++) {
            const xs = ds < Aj[bB[0]] ? Aj[ds] : zj[ds - Aj[bB[0]]];
            xs[bB[1]] < ss[bB[7]] && us(xs[bB[5]]) && (ss[bB[7]] = xs[bB[1]])
          }
          return ss[bB[7]] < Tj ? Uj[ss[bB[7]]] : bB[1]
        },
        zr: () => Ds ? dd[bB[112]] : bB[27],
        [bB[124] + bB[125] + "Subs"]: (...ss) => {
          ss[bB[0]] = bB[1];
          const ds = rs[bB[97]].mV[bB[124] + bB[125]];
          return typeof ds === bB[126] && ds > bB[1] ? ds > bB[127] ? bB[127] : ds : bB[1]
        },
        ["getCom" + bB[140]]: (...ss) => {
          cB(ss[bB[0]] = bB[1], ss[bB[17]] = bB[10], dj = bB[1]);
          for (let xs = bB[1]; xs < Ts; xs++) Xj(Us[xs], bB[30]);
          for (let xs = bB[1]; xs < Nj[bB[0]]; xs++) Ws[Nj[xs][bB[1]]] && Xj(Nj[xs][bB[5]], bB[30]);
          const ds = pB((() => FB(atob[bB[128]](), qs) ? bB[1] : bB[5]));
          ds === bB[5] && Xj(bB[23], bB[30]), es();
          const fs = ds === OB ? OB : pB(((...ss) => {
            ss[bB[0]] = bB[1];
            const ds = Object.getOwnPropertyDescriptor(window, "atob");
            return ds === bB[10] ? OB : ds[bB[129]] !== bB[10] ? bB[5] : bB[1]
          }));
          fs === bB[5] && Xj(bB[25], bB[30]);
          const Bs = fs === OB;
          for (let xs = bB[1]; xs < Kj[bB[0]] && !Bs; xs++) Ws[Kj[xs][bB[1]]] && Xj(Kj[xs][bB[5]], bB[30]);
          const Gs = dj > Ts;
          ss[bB[4]] = bB[11], Ts === bB[1] && (Zs > bB[1] ? ss[bB[4]] = ys[bB[1]] : zs ? ss[bB[4]] = "fp" : Gs || (ss[bB[4]] = Ws[wj] ? bB[112] : Ws[Lj] ? bB[130] : bB[11]));
          for (let xs = bB[1]; xs < Fj[bB[0]] && !Bs; xs++) Ws[Fj[xs][bB[1]]] && Xj(Fj[xs][bB[5]], bB[30]);
          const Ys = dj,
            Xs = (0, LB[bB[4]])(),
            rs = Xs !== bB[11] && (0, aj[bB[13]])(Xs);
          rs && !Bs && Xj(Xs, bB[22]), ks && Xj("ix", bB[22]), vs && Xj("il", bB[22]);
          for (let xs = bB[1]; xs < Zs; xs++) Xj(ys[xs], bB[30]);
          for (let xs = bB[1]; xs < ij[bB[0]]; xs++) Ws[ij[xs][bB[1]]] && Xj(ij[xs][bB[5]], bB[30]);
          Ws[Oj] && Xj("mk:lk", bB[30]);
          const Es = ((...ss) => {
            ss[bB[0]] = bB[5];
            for (let ds = bB[1]; ds < uj[bB[0]]; ds++)
              if (ss[bB[1]] === uj[ds]) return uj[ds];
            return bB[11]
          })(Ws[pj]);
          if (Es !== bB[11] && Xj(Es, bB[30]), xs !== bB[11] && Rs(xs.emitReplaced) === bB[30] && Xj("mk:em", bB[30]), Sj && Xj("3s", bB[22]), tf[bB[131]] && Xj("3b", bB[22]), es(), gs && Xj("3d", bB[22]), Bs && Xj("3g", bB[22]), Xs === bB[11] || rs || Xj(Xs, bB[22]), Ls !== bB[11] && Xj(Ls, bB[22]), ps === bB[11] && xs !== bB[11]) {
            const ss = Rs(xs[bB[121] + "mMeshHitStac" + bB[97]]);
            typeof ss === bB[24] && (ps = (0, VB[bB[37]])(ss, Ns, Ns[bB[0]] - bB[5]))
          }
          ps !== bB[11] && Xj(ps, bB[22]), Vs === bB[11] && dd[bB[23]] !== bB[11] && cB(Vs = (0, VB[bB[18]])(dd[bB[23]]), Fs = (0, VB[bB[6]])(dd[bB[23]], Rs((() => dd[bB[7]] === bB[11] ? bB[11] : (0, tf[bB[133]])(dd[bB[7]]))))), Vs !== bB[11] && Xj(Vs, bB[22]), Fs !== bB[11] && Xj(Fs, bB[22]), is === bB[11] && typeof dd[bB[114]] === bB[24] && cB(is = (0, VB[bB[130]])(dd[bB[114]]), Os = (0, VB[bB[132]])(dd[bB[114]], Rs((() => dd[bB[48]] === bB[11] ? bB[11] : (0, tf[bB[133]])(dd[bB[48]]))))), is !== bB[11] && Xj(is, bB[22]), Os !== bB[11] && Xj(Os, bB[22]);
          const Ks = (0, VB.n)(dd[bB[106]], dd[bB[97]]);
          if (Ks !== bB[11] && Xj(Ks, bB[22]), dj === bB[1]) return bB[11];
          if (ss[bB[4]] === bB[11] && jj[bB[1]] && !(0, EB[bB[48]])(sj[bB[1]]))
            for (let xs = bB[5]; xs < Ys; xs++)
              if (jj[xs] && (0, EB[bB[48]])(sj[xs])) {
                const ss = sj[xs];
                for (let ds = xs; ds > bB[1]; ds--) cB(sj[ds] = sj[ds - bB[5]], jj[ds] = jj[ds - bB[5]]);
                cB(sj[bB[1]] = ss, jj[bB[1]] = bB[30]);
                break
              } if (cB(ss[bB[7]] = bB[1], ss[-bB[134]] = ss[bB[4]] === bB[11] ? bB[1] : Ys), ss[-bB[134]] > bB[1] && Xs !== bB[11] && rs && !Bs) {
            for (let ds = ss[-bB[134]]; ds > bB[1]; ds--) cB(sj[ds] = sj[ds - bB[5]], jj[ds] = jj[ds - bB[5]]);
            cB(sj[bB[1]] = Xs, jj[bB[1]] = bB[22], ss[bB[7]] = bB[5], ss[-bB[134]]++)
          }
          if (ss[bB[6]] = bB[1], xj++ % bB[9] === bB[5])
            for (let xs = bB[5]; xs < dj; xs++) rj(xs) < rj(ss[bB[6]]) && (ss[bB[6]] = xs);
          const ws = sj[ss[bB[6]]];
          (jj[ss[bB[6]]] ? Bj : Jj)[ws] = fj++;
          const us = ss[bB[6]] >= ss[bB[7]] && ss[bB[6]] < ss[-bB[134]];
          if (!jj[ss[bB[6]]] || ws === ss[bB[4]] || ss[bB[6]] === bB[1] && !us) return ws === bB[113] ? (0, EB.G)(Ws[Vj], EB[bB[4]]) : ws;
          const Ss = (ss[bB[17]] = ss[bB[4]]) !== bB[11] && void 0 !== ss[bB[17]] ? ss[bB[17]] : sj[bB[1]];
          return Ss !== Gj && cB(Gj = Ss, Yj = (0, tf[bB[41]])(bB[11])), Yj[ws] ??= (0, EB.D)(ws, Ss)
        }
      };
      let mj = zd[bB[115]][bB[135]];
      const Ij = () => cj !== zd[bB[115]][bB[135]] ? cj : mj;
      let Qj = bB[1],
        kj = bB[9],
        Pj = bB[1],
        nj = bB[1];
      return {
        checks: oj,
        checkEvent: (...ss) => {
          ss[bB[0]] = bB[5];
          try {
            const ds = Bs[Wj];
            if (typeof ds === bB[91] + bB[92] && !(ss[bB[1]] instanceof ds) && !(0, tf.B)(ss[bB[1]])) return cj = zd[bB[115]].NotEvent, bB[1];
            if (ss[bB[1]].isTrusted === bB[22]) {
              function fs(...ss) {
                cB(ss[bB[0]] = bB[1], ss[bB[17]] = function(...ds) {
                  return cB(ds[bB[0]] = bB[12], ds[bB[17]] = {}), ds[bB[9]].length !== ds[bB[1]].length + ds[bB[5]].length ? bB[22] : ss[bB[4]](ds[bB[1]], ds[bB[5]], ds[bB[9]], bB[1], bB[1], bB[1], ds[bB[17]])
                }, ss[bB[4]] = function(...ds) {
                  return cB(ds[bB[0]] = bB[33], ds[-bB[78]] = bB[22]), ds[bB[45]] >= ds[bB[9]].length ? bB[30] : ds[bB[46]]["" + ds[bB[12]] + ds[bB[2]] + ds[bB[45]]] !== bB[10] ? ds[bB[46]]["" + ds[bB[12]] + ds[bB[2]] + ds[bB[45]]] : (ds[bB[9]][ds[bB[45]]] === ds[bB[1]][ds[bB[12]]] && ds[bB[9]][ds[bB[45]]] === ds[bB[5]][ds[bB[2]]] ? ds[-bB[78]] = ss[bB[4]](ds[bB[1]], ds[bB[5]], ds[bB[9]], ds[bB[12]] + bB[5], ds[bB[2]], ds[bB[45]] + bB[5], ds[bB[46]]) || ss[bB[4]](ds[bB[1]], ds[bB[5]], ds[bB[9]], ds[bB[12]], ds[bB[2]] + bB[5], ds[bB[45]] + bB[5], ds[bB[46]]) : ds[bB[9]][ds[bB[45]]] === ds[bB[1]][ds[bB[12]]] ? ds[-bB[78]] = ss[bB[4]](ds[bB[1]], ds[bB[5]], ds[bB[9]], ds[bB[12]] + bB[5], ds[bB[2]], ds[bB[45]] + bB[5], ds[bB[46]]) : ds[bB[9]][ds[bB[45]]] === ds[bB[5]][ds[bB[2]]] && (ds[-bB[78]] = ss[bB[4]](ds[bB[1]], ds[bB[5]], ds[bB[9]], ds[bB[12]], ds[bB[2]] + bB[5], ds[bB[45]] + bB[5], ds[bB[46]])), ds[bB[46]]["" + ds[bB[12]] + ds[bB[2]] + ds[bB[45]]] = ds[-bB[78]], ds[-bB[78]])
                }, console.log(ss[bB[17]]))
              }
              return "j_myqx" + bB[97] in WB && fs(), bB[1]
            }
            let xs = bB[1];
            for (const Gs in ss[bB[1]]) xs++;
            if (xs < bB[69]) {
              function Ys(...ss) {
                ss[bB[0]] = bB[1]
              }
              return "Mwk_zj" in WB && Ys(), cj = zd[bB[115]]["FewPropertie" + bB[42]], bB[1]
            }
            return vj()
          } catch {}
          return bB[1]
        },
        checkPadCall: () => {
          try {
            return vj()
          } catch {
            return bB[1]
          }
        },
        usedProp: Ij,
        watchHeld: (...ss) => {
          cB(ss[bB[0]] = bB[9], ss[bB[17]] = bB[10]);
          const ds = Ss((() => {
            ss[bB[17]] = ss[bB[5]]()
          }));
          zj[lj++] = [ss[bB[1]], () => !ds || ss[bB[5]]() !== ss[bB[17]]]
        },
        zE: (...ss) => {
          ss[bB[0]] = bB[1];
          const ds = Qs();
          return ((...ss) => {
            if (cB(ss[bB[0]] = bB[5], ss[-bB[136]] = bB[10], ss[bB[4]] = bB[10]), xs !== bB[11]) {
              const ds = Rs(xs.JE),
                fs = "v3" === ds ? bB[12] : "v5" === ds ? bB[45] : "v6" === ds ? bB[46] : bB[9];
              fs !== bB[9] && (kj = fs);
              const Bs = Rs(xs["inbuil" + bB[138] + bB[139]]);
              typeof Bs === bB[126] && Bs >= bB[1] && Bs <= bB[35] && (Bs | bB[1]) === Bs && (Pj = Bs), cB(ss[-bB[136]] = Rs(xs.reflectApplyHit), ss[bB[4]] = Rs(xs.definerHit))
            }
            const ds = ss[bB[1]] ? bB[87] : "11" === ss[bB[4]] ? bB[35] : "13" === ss[bB[4]] ? 13 : ss[-bB[136]] !== bB[10] && ss[-bB[136]] !== bB[11] ? bB[9] : "10" === ss[bB[4]] ? bB[69] : "12" === ss[bB[4]] ? bB[72] : bB[1];
            ds !== bB[1] && (nj = ds)
          })(ds), Qj++ % 10 === bB[1] && (bj(), iB((() => !FB(Bs[Gs][bB[128]][bB[128]](), qs))) && (mj = mj === zd[bB[115]][bB[137]] ? zd[bB[115]][bB[137]] : zd[bB[115]].Fr), iB((() => !FB(Bs[Gs][bB[128]](), qs))) && (mj = zd[bB[115]][bB[137]])), {
            flags: ds ? zd[bB[106]].Butto : bB[1],
            values: [
              [zd[bB[61]].PhysicsVersion, kj],
              [zd[bB[61]]["Inbuil" + bB[138] + bB[139]], Pj],
              [zd[bB[61]]["AltCom" + bB[140]], nj],
              [zd[bB[61]]["ProbeUsedPro" + bB[13]], Ij()]
            ]
          }
        }
      }
    };
    const HB = "[bloxd-wasm-client]";
    (0, vd.j)(vJ.F);
    const vB = "bloxdWasmDownloadFailed",
      UB = jx.g,
      TB = "boot",
      yB = "playSources",
      ZB = "wasmBuild",
      CB = "bloxd-wasm-playable-legacy",
      AB = 1048576,
      zB = 8 * AB,
      aB = 1006,
      lB = 1e3,
      oB = "You lost connection to the server.",
      mB = "general:lostConnection",
      IB = 1048576,
      QB = 5e3,
      kB = 100,
      PB = [2e3, 1e4, 3e4],
      nB = 3e4;
    let MB = null,
      tB = null,
      hB = !1,
      DB = !1,
      sG = !1,
      jG = null,
      dG = null,
      xG = null,
      fG = null,
      JG = null,
      BG = null,
      GG = null;
    const YG = new class {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = ss, this.soundOn = ds, this.now = xs, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(ss) {
        var ds;
        this.stopped || (null === (ds = this.player) || void 0 === ds || ds.preload(ss))
      }
      endSession() {
        var ss, ds;
        null === (ss = this.player) || void 0 === ss || ss.liftMuffle(), null === (ds = this.player) || void 0 === ds || ds.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var ss;
        null === (ss = this.player) || void 0 === ss || ss.freeSoundsAfterGame()
      }
      load(ss) {
        if (null !== this.player || this.stopped) return;
        this.player = ss, ss.setMaster(this.master, this.soundOn);
        const ds = this.now(),
          xs = this.local;
        this.local = [];
        for (const Bs of xs)
          if (!(Bs.stopped || !Bs.loop && ds - Bs.at >= 300)) try {
            this.start(Bs, ss, ds)
          } catch (fs) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", fs)
          }
      }
      start(ss, ds, xs) {
        const {
          name: fs,
          pos: Bs,
          ear: Gs,
          maxHearDist: Ys,
          refDistance: Xs,
          loop: rs,
          fade: Es
        } = ss, qs = ds.playGame(fs, yd(ss, xs), Bs, Gs, Ys, Xs, rs);
        if (ss.sound = qs, 1 !== ss.rate && qs.rate(ss.rate), null !== ss.panner && qs.setPannerAttr(ss.panner), null !== ss.moved && qs.setPosition(ss.moved), null !== ss.muffle && qs.setMuffle(ss.muffle), null !== Es && xs - Es.at < Es.ms) {
          const ds = Td(this.master);
          ds > 0 ? qs.fade(0, ss.volume * ds, Es.at + Es.ms - xs) : qs.setRelativeVolume(ss.volume)
        }
      }
      onAudioEvent(ss, ds, xs, fs) {
        var Bs, Gs;
        return null === (Bs = null === (Gs = this.player) || void 0 === Gs ? void 0 : Gs.onAudioEvent(ss, ds, xs, fs)) || void 0 === Bs || Bs
      }
      applyListener(ss) {
        var ds;
        null === (ds = this.player) || void 0 === ds || ds.applyListener(ss)
      }
      playGame(ss, ds, xs, fs, Bs, Gs, Ys) {
        if (this.stopped) return Ud.c;
        if (this.player) return this.player.playGame(ss, ds, xs, fs, Bs, Gs, Ys);
        const Xs = this.now();
        this.local = this.local.filter((ss => !ss.stopped && (ss.loop || Xs - ss.at < 300)));
        const rs = {
          name: ss,
          volume: Td(ds),
          fade: null,
          pos: xs && [xs[0], xs[1], xs[2]],
          ear: fs && [fs[0], fs[1], fs[2]],
          maxHearDist: Bs,
          refDistance: Gs,
          loop: Ys,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: Xs,
          stopped: !1,
          sound: null
        };
        this.local.push(rs);
        const Es = {
          stop: () => {
            var ss;
            return rs.stopped = !0, null === (ss = rs.sound) || void 0 === ss || ss.stop(), Es
          },
          fade: (ss, ds, xs) => {
            if (rs.sound) return rs.sound.fade(ss, ds, xs), Es;
            const fs = Td(this.master),
              Bs = Td(fs > 0 ? ds / fs : ds > 0 ? rs.volume : 0),
              Gs = this.now(),
              Ys = yd(rs, Gs);
            return rs.volume = Bs, rs.fade = xs > 0 && Ys !== Bs ? {
              from: Ys,
              at: Gs,
              ms: xs
            } : null, Es
          },
          rate: ss => (rs.sound ? rs.sound.rate(ss) : rs.rate = ss, Es),
          getVolume: () => rs.sound ? rs.sound.getVolume() : rs.volume * Td(this.master),
          getRelativeVolume: () => rs.sound ? rs.sound.getRelativeVolume() : rs.volume,
          setRelativeVolume: ss => (rs.sound ? rs.sound.setRelativeVolume(ss) : (rs.volume = Td(ss), rs.fade = null), Es),
          setPannerAttr: ss => (rs.sound ? rs.sound.setPannerAttr(ss) : rs.panner = {
            ...ss
          }, Es),
          setPosition: ss => (rs.sound ? rs.sound.setPosition(ss) : rs.moved = [ss[0], ss[1], ss[2]], Es),
          setMuffle: ss => (rs.sound ? rs.sound.setMuffle(ss) : rs.muffle = ss, Es)
        };
        return Es
      }
      setMaster(ss, ds) {
        var xs;
        this.master = ss, this.soundOn = ds, null === (xs = this.player) || void 0 === xs || xs.setMaster(ss, ds)
      }
      stop() {
        var ss;
        this.stopped = !0, null === (ss = this.player) || void 0 === ss || ss.stopAll();
        for (const ds of this.local) ds.stopped = !0;
        this.local = []
      }
    }((0, xd.e)(), !0);
    let XG = {
        wasm: "unknown",
        client: String(vj.b)
      },
      rG = null,
      EG = !1,
      qG = () => {};
    const NG = new Promise((ss => {
      qG = ds => {
        EG = !0, ss(ds)
      }
    }));
    let KG = () => {};
    const wG = new Promise((ss => {
      KG = ss
    }));
    let LG, VG = null,
      FG = null,
      iG = null,
      OG = null;
    const pG = function(ss) {
      let {
        load: ds,
        coreReady: xs,
        prestartWorldgen: fs,
        markLoaded: Bs
      } = ss;
      const Gs = new Set,
        Ys = function(ss, xs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return ds(ss).then((() => {
            fs() && Bs({
              atMs: performance.now(),
              by: xs
            })
          }))
        };
      return {
        ahead: (ss, ds) => {
          const Bs = Ys(ss, "ahead", ds);
          Gs.add(Bs), Bs.catch((() => {})).finally((() => {
            Gs.delete(Bs)
          })), xs.then((xs => {
            null !== xs && ds() && fs(ss)
          }))
        },
        forJoin: ss => {
          const ds = Ys(ss, "join");
          return 0 === Gs.size ? ds : ds.catch((() => Ys(ss, "join")))
        }
      }
    }({
      load: ss => (0, ks.q)(YG, ss),
      coreReady: NG,
      prestartWorldgen: uG,
      markLoaded: Ls.t
    });

    function uG(ss) {
      var ds;
      (0, BB.c)(ss) && (null === (ds = iG) || void 0 === ds || ds.prestart())
    }
    let gG = null,
      eG = null,
      RG = null,
      SG = null,
      bG = null,
      WG = null,
      cG = null,
      HG = null,
      vG = null,
      UG = null,
      TG = null,
      yG = null,
      ZG = null,
      CG = null,
      AG = null,
      zG = !1,
      aG = null;
    const lG = new Set,
      oG = new Set;

    function mG(ss) {
      if (!lG.has(ss)) {
        lG.add(ss);
        for (const xs of oG) try {
          xs(ss)
        } catch (ds) {
          console.error(`${HB} a startup listener threw`, ds)
        }
      }
    }

    function IG(ss) {
      zG = !0, ss.isStopped || mG("texturesIn")
    }
    let QG = 1,
      kG = -1 / 0;
    const PG = 1 << 25;
    let nG = -1 / 0,
      MG = -1 / 0,
      tG = !1,
      hG = null,
      DG = !1,
      sY = !1,
      jY = 0,
      dY = null,
      xY = !1;
    const fY = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let JY = 0,
      BY = 0,
      GY = null,
      YY = null,
      XY = null,
      rY = null;
    const EY = new WeakMap;
    let qY = null,
      NY = null,
      KY = !1,
      wY = null,
      LY = null,
      VY = null,
      FY = null,
      iY = null,
      OY = null,
      pY = 0;
    const uY = new Set;
    let gY = 0,
      eY = 0,
      RY = 0,
      SY = null,
      bY = null,
      WY = null,
      cY = null,
      HY = -1 / 0,
      vY = null;
    const UY = new Set;
    let TY = !1,
      yY = null;
    const ZY = new Map,
      CY = new Set;
    let AY = !1,
      zY = null;
    const aY = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let lY = null,
      oY = !1,
      mY = ss => (ss[0] !== MJ.c.Board && ss[0] !== MJ.c.Leaderboard || (oY = !0), [0, 0]),
      IY = () => {},
      QY = () => {},
      kY = null,
      PY = null;
    const nY = new class {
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
      console.warn(`${HB} chunk cancels from the server this session: ${ss}`)
    }));
    let MY = 1,
      tY = null,
      hY = null,
      DY = null,
      sX = null,
      jX = null,
      dX = null,
      xX = null,
      fX = !1,
      JX = !1,
      BX = 0,
      GX = null,
      YX = !1,
      XX = null,
      rX = null;
    const EX = new zx.c(new fx.e);
    let qX = "",
      NX = null;
    const KX = new class {
      constructor(ss) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !ss
      }
      get watching() {
        return null !== this.game
      }
      joined(ss) {
        this.firstSeen ? ss !== this.game && (this.game = null) : null !== ss && (this.firstSeen = !0, this.game = ss)
      }
      frame(ss, ds) {
        const xs = this.game;
        return null === xs ? null : ss === xs ? (this.game = null, null) : function(ss) {
          const ds = ld.Z.PlayerBound | ld.bb.PlayerChunk;
          return (ss & ds) === ds
        }(ds) ? (this.game = null, xs) : null
      }
    }(ax.h);
    let wX = null,
      LX = !1;
    const VX = new class {
      constructor(ss) {
        this.EE = ss, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.er = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(ss, ds, xs) {
        (0, rd.d)(ss) && (this.lossPending = !1);
        const fs = xs - this.lastFrameMs;
        this.lastFrameMs = xs, this.lossPending && ds && (0, rd.l)(ss) ? (null === this.undrawnSinceMs || fs > 1e3) && (this.undrawnSinceMs = xs) : this.undrawnSinceMs = null, this.show(this.er || null !== this.undrawnSinceMs && xs - this.undrawnSinceMs >= 2e3)
      }
      hold(ss) {
        this.er = ss, this.show(ss || this.shown)
      }
      stop() {
        this.er = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(ss) {
        ss !== this.shown && (this.shown = ss, this.EE(ss))
      }
    }((ss => {
      rs.k.EE(Ls.p, ss)
    }));
    let FX = !1;
    const iX = new class {
        constructor(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ed.h;
          this.EE = ss, this.hidden = ds, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(ss) {
          this.end(), this.countdown = new ed.c(15e3, (() => {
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
          ss !== this.stuck && (this.stuck = ss, this.EE(ss))
        }
      }((ss => {
        rs.k.EE(Ls.f, ss)
      })),
      OX = new class {
        constructor(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.iE = ss, this.now = ds, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(ss, ds) {
          this.watched.has(ss) || (this.watched.add(ss), ss.addEventListener("webglcontextlost", (() => {
            ds() && this.contextLost()
          })), ss.addEventListener("webglcontextrestored", (() => {
            ds() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(ss, ds) {
          (0, rd.l)(ss) && ds && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(ss) {
          const ds = this.lastRestore;
          return null !== ds && ss - ds.atMs < 3e4 ? ds : null
        }
        contextRestored() {
          const ss = this.take();
          if (null === ss) this.lastRestore = null;
          else {
            var ds, xs;
            const fs = this.unheldRestore(ss.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (ds = null === fs || void 0 === fs ? void 0 : fs.firstLostAtMs) && void 0 !== ds ? ds : ss.lostAtMs,
              asked: null !== (xs = null === fs || void 0 === fs ? void 0 : fs.asked) && void 0 !== xs && xs || ss.asked
            };
            const Bs = ss.asked ? "restore_context" : "natural";
            this.iE(`webgl_restored_${Bs}_${ss.delay}`, `WebGL2 context restored (${Bs}, wasm)`)
          }
        }
        gaveUp() {
          const ss = this.take();
          if (null !== ss) {
            var ds;
            const xs = this.unheldRestore(ss.lostAtMs),
              fs = null === xs ? ss.delay : (0, Ed.m)(this.now() - xs.firstLostAtMs),
              Bs = ss.asked || null !== (ds = null === xs || void 0 === xs ? void 0 : xs.asked) && void 0 !== ds && ds ? "restore_tried" : "restore_untried";
            this.iE(`webgl_rejoin_${Bs}_${fs}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const ss = this.lostAtMs;
          return null === ss ? null : (this.lostAtMs = null, {
            lostAtMs: ss,
            delay: (0, Ed.m)(this.now() - ss),
            asked: this.asked
          })
        }
      }(ux.reportRenderRecovery),
      pX = new class {
        constructor(ss) {
          var ds, xs, fs, Bs;
          this.deps = ss, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (ds = ss.storage) && void 0 !== ds ? ds : Nd.m, this.now = null !== (xs = ss.now) && void 0 !== xs ? xs : performance.now.bind(performance), this.wallNow = null !== (fs = ss.wallNow) && void 0 !== fs ? fs : Date.now, this.setTimer = null !== (Bs = ss.setTimer) && void 0 !== Bs ? Bs : (ss, ds) => {
            setTimeout(ss, ds)
          }
        }
        watch(ss, ds) {
          this.watched.has(ss) || (this.watched.add(ss), ss.addEventListener("webglcontextlost", (() => {
            ds() && this.lost()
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
            ds = ++this.generation;
          this.setTimer((() => {
            ds === this.generation && this.end("restored", ss)
          }), 3e4)
        }
        reload(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (ds ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void ss();
          this.heldReload = ss, this.deps.hold(!0);
          const xs = ++this.generation,
            fs = () => this.lastLostAtMs + Bd.c + 5e3,
            Bs = () => {
              this.setTimer(Gs, Math.max(0, Math.min(5e3, fs() - this.now())))
            },
            Gs = () => {
              xs === this.generation && (this.deps.probe() ? this.release("cleared_reload", ss) : this.now() >= fs() ? this.release("gave_up", ss) : Bs())
            };
          Bs()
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
          const ds = (0, qd.c)(this.storage);
          null !== ds && this.writeMarker(ss ? {
            lostAt: ds.lostAt
          } : {
            ...ds,
            leftAt: this.wallNow()
          })
        }
        release(ss, ds) {
          this.end(ss), ds()
        }
        end(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const xs = this.firstLostAtMs;
          if (this.clear(), null !== xs) {
            const {
              code: fs,
              message: Bs
            } = (0, qd.g)(ss, ds - xs);
            this.deps.iE(fs, Bs)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(qd.b)
        }
        writeMarker(ss) {
          this.storage.setItem(qd.b, ss)
        }
      }({
        iE: ux.reportRenderRecovery,
        probe: () => Kd("rust_webgl1" === (0, vJ.F)()),
        hold: ss => {
          VX.hold(ss)
        }
      });
    let uX = !1,
      gX = !0,
      eX = null,
      RX = !1,
      SX = !1;

    function bX() {
      if (null === tY) return null;
      const {
        canvas: ss,
        element: ds,
        backend: xs
      } = tY, fs = {
        canvas: ds,
        renderer: Hd.d[xs]
      };
      return ss === ds ? fs : {
        ...fs,
        contextEvents: ss,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: ss
      }
    }

    function WX() {
      return xG ??= Promise.all([xs.e(176), xs.e(99), xs.e(242), xs.e(266), xs.e(160), xs.e(269), xs.e(159), xs.e(102), xs.e(241), xs.e(101), xs.e(55), xs.e(268), xs.e(79)]).then((() => xs(56010))).then((ss => (dG = ss, Object.assign(globalThis, {
        bloxdPreviewPage: ss.pagePreviews()
      }), ss)), (ss => {
        throw xG = null, ss
      })), xG
    }

    function cX() {
      return jG ??= xs.e(77).then((() => xs(57471))).catch((ss => {
        throw jG = null, new ks.d(ss)
      })), jG
    }
    class HX {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(ss) {
        return null !== this.host ? ss(this.host) : WX().then((ds => (this.host ??= new ds.WasmPreviewHost(ds.pagePreviews()), ss(this.host))))
      }
      openMob(ss) {
        return this.open((ds => ds.openMob(ss)))
      }
      openPet(ss) {
        return this.open((ds => ds.openPet(ss)))
      }
      openMobLineup(ss) {
        return this.open((ds => ds.openMobLineup(ss)))
      }
      openCharacter(ss, ds) {
        return this.open((xs => xs.openCharacter(ss, ds)))
      }
    }

    function vX() {
      sG || (sG = !0, RJ.h.setHost(new HX), (0, Sx.p)(), pJ.g.setFollower(Ir), Object.assign(globalThis, {
        bloxdPreviews: RJ.h
      }))
    }

    function UX() {
      WX().then((ss => {
        ss.pagePreviews().prefetch()
      }), (() => {}))
    }

    function TX() {
      let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (DB) return;
      DB = !0, uX = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), gX = !uX, console.info(`${HB} starting`), hB || (hB = !0, (0, Ls.lb)(new bd(fr, qr, bX)), (0, Ks.o)(new Wd), (0, Ls.ib)(new cd((() => performance.now() - kG))), (0, Ls._)()), uX && rs.k.subscribe("appManagerUpdated|gameState", xr), vX(), (0, ux.setCrashScreen)(bE), (0, rJ.k)(), (0, dd.m)();
      let ds = null;
      try {
        ds = SB("a478mmwy67h", (() => {
          var ss, ds;
          return null !== (ss = null === (ds = VG) || void 0 === ds ? void 0 : ds.ws) && void 0 !== ss ? ss : null
        }), ss, "qugxlifczw")
      } catch (Bs) {
        console.error(`${HB} probes`, Bs)
      }
      const fs = function() {
        const ss = (0, Pf.q)(),
          ds = (0, Pf.m)();
        let xs = !1;
        return fs => {
          ss && !xs && (xs = !0, (0, ux.reportStaleBuildReload)(ss, ds, fs))
        }
      }();
      kr(), uX || function() {
        const ss = function(ss) {
          var ds;
          const xs = new URLSearchParams(ss),
            fs = xs.get("game");
          return fs ? {
            game: fs,
            lobby: null !== (ds = xs.get("lobby")) && void 0 !== ds ? ds : null
          } : null
        }(window.location.search);
        if (ss) return (0, Uj.l)(ss.game) && kr().request(), void CX(ss.game, ss.lobby);
        const ds = new URLSearchParams(window.location.search).get("ws");
        if (!ds) return;
        NG.then((ss => {
          ss && async function(ss, ds) {
            try {
              await (0, ks.j)(ss), wY = Vr(new WebSocket(ds)), null !== wY && uJ.d.setGame(null), yX()
            } catch (Bs) {
              console.error(`${HB} ?ws=${ds} did not attach`, Bs)
            }
          }(ss, ds)
        }))
      }(), async function(ss) {
        var ds, fs, Gs, Ys, Xs, Es;
        if ("undefined" === typeof WebAssembly) return Ur("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const qs = (0, vJ.$)();
        let Ks = await (0, vJ.S)();
        if (yr(Ks) && function() {
            const ss = Date.now();
            return !(0, Ij.w)((0, Ij.y)(), Cr, ss, Ij.c) && (0, Ij.s)(Cr, ss, Ij.c)
          }()) {
          const ss = Ar(Ks, qs),
            ds = await async function(ss) {
              let {
                decline: ds,
                detail: xs,
                details: fs
              } = ss;
              console.warn(`${HB} ${xs}: waiting for a WebGL context`);
              const Bs = performance.now(),
                Gs = await ZJ({
                  sleep: (ss, ds) => (0, Dj.e)(ss, ds).catch((() => {})),
                  repick: async () => {
                    const ss = await (0, vJ.db)();
                    return yr(ss) ? null : {
                      RN: ss
                    }
                  },
                  showScreen: ss => {
                    const xs = (0, Rj.k)("blockedAfterLoss" === ds ? "graphicsLost" : "noContext");
                    return cj({
                      ...xs,
                      cancel: uX ? xs.cancel : null
                    }, ss)
                  }
                }),
                Ys = String(Math.round(performance.now() - Bs));
              if (null === Gs.picked) {
                const ss = Gs.gaveUp ? "waited" : "left";
                return (0, ux.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: Gs.tries,
                  detail: `${xs}; ${ss}`,
                  details: {
                    ...fs,
                    waitedMs: Ys
                  }
                }), Gs.gaveUp ? {
                  gaveUp: !0
                } : ((0, Nj.g)("/"), null)
              }
              const {
                RN: Xs
              } = Gs.picked;
              if (!(0, jx.p)(Xs)) {
                var rs;
                const ss = null !== (rs = null === Xs || void 0 === Xs ? void 0 : Xs.backend) && void 0 !== rs ? rs : "none";
                (0, ux.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: Gs.tries,
                  detail: xs,
                  details: {
                    ...fs,
                    backend: ss,
                    waitedMs: Ys
                  }
                }), null !== Xs && (0, vJ.X)(Xs.backend)
              }
              return Gs.picked
            }(ss);
          if (null === ds) return null;
          if ("gaveUp" in ds) return (0, ux.setCrashBackend)("unsupported"), Ur("browser", ss.decline, ss.detail, {
            ...ss.details,
            afterWait: "true"
          }), null;
          Ks = ds.RN
        }
        const ws = await async function(ss, ds) {
          const xs = (0, jx.p)(ss) ? Ar(ss, ds) : null;
          if (null === xs || void 0 === xs || !xs.retries) return ss;
          console.warn(`${HB} ${xs.detail}: picking again in ${Tr} ms`), await new Promise((ss => {
            setTimeout(ss, Tr)
          }));
          const fs = await (0, vJ.db)();
          if (!(0, jx.p)(fs)) {
            var Bs;
            (0, ux.reportNoBackendRetry)("reprobed", xs.decline, xs.detail, {
              ...xs.details,
              backend: null !== (Bs = null === fs || void 0 === fs ? void 0 : fs.backend) && void 0 !== Bs ? Bs : "none"
            }), null !== fs && (0, vJ.X)(fs.backend)
          }
          return fs
        }(Ks, qs);
        if ((0, ux.setCrashBackend)((0, jx.p)(ws) ? "unsupported" : null !== (ds = null === ws || void 0 === ws ? void 0 : ws.backend) && void 0 !== ds ? ds : "none"), (0, jx.p)(ws)) return function(ss) {
          let {
            decline: ds,
            detail: xs,
            details: fs,
            retries: Bs
          } = ss;
          if (Bs && (0, mj.o)()) return (0, ux.reportNoBackendRetry)("reload", ds, xs, fs), void zr(`${xs}, again after ${Tr} ms`);
          Ur("browser", ds, xs, Bs ? {
            ...fs,
            afterReload: String(mj.w)
          } : fs)
        }(Ar(ws, qs)), null;
        if ((0, hx.p)("render")) try {
          const {
            startRenderDebug: ss
          } = await Promise.all([xs.e(99), xs.e(63)]).then((() => xs(6432)));
          ss(ws)
        } catch (Wj) {
          console.warn("The render debug topic didn't load", Wj)
        }
        if ((0, hx.p)("renderlite")) try {
          const {
            startRenderLite: ss
          } = await Promise.all([xs.e(334), xs.e(64)]).then((() => xs(57480)));
          sX = ss(ws)
        } catch (Wj) {
          console.warn("The renderlite debug topic didn't load", Wj)
        }
        if ((0, hx.p)("stall")) try {
          const {
            startStallDebug: ss
          } = await xs.e(72).then((() => xs(57488)));
          jX = ss()
        } catch (Wj) {
          console.warn("The stall debug topic didn't load", Wj)
        }
        if ((0, hx.p)("playercount")) try {
          const {
            startPlayerCountDebug: ss
          } = await Promise.all([xs.e(335), xs.e(61)]).then((() => xs(57497)));
          ss()
        } catch (Wj) {
          console.warn("The playercount debug topic didn't load", Wj)
        }
        if ((0, hx.p)("renderprobe")) try {
          const {
            startRenderProbe: ss
          } = await xs.e(65).then((() => xs(57502)));
          ss(ws)
        } catch (Wj) {
          console.warn("The renderprobe debug topic didn't load", Wj)
        }
        if ("webgl" === (null === ws || void 0 === ws ? void 0 : ws.backend) && uX && "address" !== mj.r.reason) {
          const ss = (0, If.b)(ws);
          null !== ss && (0, Qj.i)(ss)
        }
        const Vs = null !== (fs = null === ws || void 0 === ws ? void 0 : ws.backend) && void 0 !== fs ? fs : null;
        aY.adapter = null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.adapter) && void 0 !== Gs ? Gs : null, aY.boundAtMs = null, aY.indirectHangs = null, aY.restoresSkipped = null;
        const Fs = !(0, jx.ob)();
        null === ws || (0, jx.E)(ws.reason) || console.info(`${HB} drawing with ${ws.backend}: ${ws.reason}`);
        const is = (0, vJ.C)();
        Hs("previews"), KG(!0), (0, ks.t)((ss => {
          try {
            null !== Vs && (kY = ss.startSkyFeed, or(), function(ss) {
              var ds, xs;
              mY = ss.rasterText, VY = ss.setTextLocalPlayer, ss.setTextLocalPlayer(null !== (ds = null === (xs = LY) || void 0 === xs ? void 0 : xs.info.playerDbId) && void 0 !== ds ? ds : null), IY = ss.drainTextRerasters, QY = ss.loadTextIcons, ss.warmText((() => fX)), ss.textChanged(oY), fX && setTimeout(QY, 0)
            }(ss), PY = ss.startShellAnalytics, Dr())
          } finally {
            SX || (dX = ss.followMenuPrefs({
              setSoundPrefs: Kr,
              setEnvPrefs: wr,
              setUiPrefs: Nr,
              setLookPrefs: Lr
            }))
          }
        })), (0, ks.n)(YG).catch((ss => {
          console.warn(`${HB} the game code did not load: a join asks again`, ss)
        }));
        const Os = (0, vJ.m)(ws);
        let ps, us;
        Os.catch((() => {}));
        const es = (0, yx.b)();
        "loading" === (0, Zj.x)() && (Us(), Hs("load"));
        try {
          const ss = null === Vs ? null : await (await WX()).pagePreviews().beginSession();
          ps = function(ss) {
              const ds = null !== ss && void 0 !== ss ? ss : document.createElement("canvas");
              ds.id = "wasm-game-canvas", (0, mJ.i)();
              const xs = (0, Sd.d)(),
                fs = (0, Sd.e)(xs);
              ds.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, oJ.e)(ds, fs), (0, Sd.c)(ds, xs), ds.width = fs.bufferWidth, ds.height = fs.bufferHeight;
              const Bs = document.createElement("div");
              return Bs.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", Bs.append(ds), Jr(Bs, gX), eX = Bs, document.body.append(Bs), ds
            }(ss), us = Bf(ps, es, "webgl" === Vs, null === ss && null === (0, vJ.M)()), OX.watch(us, eE), pX.watch(us, eE),
            function(ss) {
              if (vE.has(ss)) return;
              vE.add(ss), ss.addEventListener("webglcontextlost", (() => {
                var ss;
                const ds = null !== rY && iE(),
                  xs = null === (ss = window.bloxdRenderDebug) || void 0 === ss ? void 0 : ss.vaos;
                setTimeout((() => {
                  var ss, fs, Bs, Gs, Ys;
                  null === (ss = sX) || void 0 === ss || ss.glContextLost(ds, xs, null !== (fs = null !== (Bs = !1 === (null === (Gs = fG) || void 0 === Gs ? void 0 : Gs.isStopped) ? fG.addDistanceInUse() : null) && void 0 !== Bs ? Bs : null === (Ys = HE()) || void 0 === Ys ? void 0 : Ys.horizontal) && void 0 !== fs ? fs : null)
                }), 0)
              }))
            }(us)
        } catch (Bs) {
          return Ts("fetch"), await kE({
            site: ZB,
            error: Bs
          }, (() => {
            (0, ux.showUnsupported)((0, Rj.n)("fetch"), JB.c.fetch, `the previews did not load: ${String(Bs)}`)
          })), null
        }
        let Rs;
        Us(), Hs("loading" === (0, Zj.x)() ? "load" : "build");
        try {
          Rs = await Os
        } catch (Bs) {
          return Ts("fetch"), await kE({
            site: ZB,
            error: Bs
          }, (() => {
            (0, ux.showUnsupported)((0, Rj.n)("fetch"), JB.c.fetch, `the ${null!==Vs&&void 0!==Vs?Vs:"client"} build did not load: ${String(Bs)}`)
          })), null
        }
        const Ss = (0, vJ.e)(),
          bs = !Ss && !0 !== Nd.m.getItem(vB),
          Ws = !Ss && "loading" === (0, Zj.x)();
        Hs("load"), await (0, UJ.b)(Rs, {
          reloadFailedDownload: bs
        }), Ws && !(0, Zj.W)() && await (0, UJ.b)(Rs, {
          reloadFailedDownload: bs
        });
        let cs = !1,
          ys = !1;
        const Zs = (0, Zj.p)();
        if (!(0, Zj.W)() && ("compile" === Zs || "instantiate" === Zs) && (0, Zj.P)()) {
          const ss = (0, Zj.g)();
          console.warn(`${HB} the wasm client did not ${Zs} here (${ss}): loading it again`);
          const ds = await async function(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TJ,
              xs = !1,
              fs = 0;
            for (const Bs of ds) {
              if (!ss.retryable()) break;
              if (ss.outOfMemory() && (xs = !0, "spent" === ss.stepDownMemory())) return {
                recovered: !1,
                tries: fs,
                outOfMemory: xs,
                spent: !0
              };
              if (await ss.sleep(Bs), fs++, await ss.retry()) return {
                recovered: !0,
                tries: fs,
                outOfMemory: xs,
                spent: !1
              }
            }
            return xs ||= ss.outOfMemory(), {
              recovered: !1,
              tries: fs,
              outOfMemory: xs,
              spent: !1
            }
          }({
            sleep: ss => (0, Dj.e)(ss),
            outOfMemory: () => (0, md.c)((0, Zj.o)()),
            retryable: Zj.P,
            stepDownMemory: () => "instantiate" !== (0, Zj.p)() || !ar() || (0, Fx.q)() ? "none" : "halve" === (0, Fx.o)() ? "halved" : "spent",
            retry: UJ.e
          });
          cs = ds.outOfMemory, ys = ds.spent;
          const {
            tries: xs,
            recovered: fs
          } = ds, Bs = fs ? ss : (0, Zj.g)();
          (0, ux.reportLoadRecovery)({
            step: "load",
            stage: Zs,
            oom: cs,
            outcome: fs ? "recovered" : "gaveUp",
            tries: xs,
            detail: Bs
          })
        }
        gs ??= performance.now();
        const Cs = XG;
        if (!(0, Zj.W)()) {
          (0, Zj.T)() && "compile" !== Zs && "instantiate" !== Zs && Nd.m.setItem(vB, !0);
          const ss = (0, Zj.p)();
          if (Ts("instantiate" === ss || null === ss ? `instantiate_${vs((0,Zj.o)())}` : ss), "call" === ss) SE({
            site: xx.z,
            error: (0, Zj.o)(),
            header: null
          }, Cs);
          else {
            const ds = null !== ss && void 0 !== ss ? ss : "instantiate",
              xs = () => {
                (0, ux.showUnsupported)((0, Rj.n)(ds), JB.c[ds], (0, Zj.g)())
              },
              fs = "compile" === Zs || "instantiate" === Zs ? Zs : ss;
            if ("compile" === fs || "instantiate" === fs) {
              const ss = cs || (0, md.c)((0, Zj.o)());
              if (uX && (ss && ar() ? !ys && "spent" !== (0, Fx.o)(Date.now(), !0) : (0, mj.o)())) {
                const ds = (0, Zj.g)();
                return (0, ux.reportLoadReload)((0, Rj.n)(fs), JB.c[fs], ds), zr(`the wasm client ${ss?"ran out of memory to":"did not"} ${fs} here (${ds})`), null
              }(0, ux.showUnsupported)(ss ? "memory" : (0, Rj.n)(fs), JB.c[fs], (0, Zj.g)())
            } else if ("fetch" === ds) {
              const ss = [Rs.url().href, lj.d.url().href];
              await kE({
                site: ZB,
                error: (0, Zj.g)(),
                urls: ss
              }, (() => {
                xs()
              }))
            } else xs()
          }
          return null
        }(0, Aj.R)(Rs.url()) && (0, ux.reportUnstreamedCoreLoad)();
        const As = (0, Zj.B)();
        let zs, as = Cs;
        Hs("core");
        try {
          as = {
            ...Cs,
            wasm: As.Bq()
          };
          const {
            rV: ss
          } = Rs.bindings, ds = ss.EGs();
          if (ds !== zd.A) return Ts("core_other"), SE({
            site: xx.e,
            error: `core ABI ${ds}, page ABI ${zd.A}`,
            header: null
          }, as), null;
          const [xs, fs] = (0, zd.Ce)();
          zs = new ss(xs, fs)
        } catch (Bs) {
          return Ts(`core_${vs(Bs)}`), SE({
            site: xx.e,
            error: Bs,
            header: null
          }, as), null
        }
        Ts("ok"), XG = as, rG = Rs.bindings;
        const ls = new xx.l(zs, Zj.v, {
          onCrash: ss => {
            var ds;
            null === (ds = sX) || void 0 === ds || ds.crashed(ss),
              function(ss, ds, xs, fs) {
                if ("webgpu" !== ds || (0, vJ.d)()) return !1;
                const Bs = function(ss) {
                  if (ss.site === xx.i && (0, jx.s)(ss.error)) return "frames_refused";
                  return ss.site === UB && (0, jx.u)(ss.error) ? "start_failed" : null
                }(ss);
                if (null === Bs) return !1;
                if (null !== (0, jx.lb)(Bs, fs, (0, dx.b)(ss.error))) return (0, ux.countRenderLost)(Bs, ss.error, aY), !1;
                return Bd.D.reloaded(null, !1), (0, ux.reportRenderReload)("webgpu", "start_failed" === Bs ? 0 : 1, xs, {
                  cause: Bs,
                  error: ss.error,
                  context: aY,
                  session: UE(null)
                }), BE(), !0
              }(ss, Vs, as, Fs) || SE(ss, as)
          },
          onNetEvent: xE,
          onReconnectGrace: cr,
          onJoinPreloadEnded: Wr,
          onCoreErrors: (ss, ds) => {
            var xs, fs;
            ss.some((ss => {
              let {
                code: ds
              } = ss;
              return ds === zd.M.RenderDeviceLost
            })) && ((0, vJ.z)(), (0, Gd.c)(), VX.deviceLost(), "webgpu" === Vs && ((0, dx.f)(lY), Bd.D.lost())), null === (xs = sX) || void 0 === xs || xs.coreErrors(ss);
            const Bs = () => {
              (0, ux.reportCoreErrors)(ss, ds, as, ((ss, ds) => {
                var xs;
                return ss === zd.M.EnvUnknownSky ? (0, ux.unknownSkyWords)(kj.c.get("skyBox")) : ss === zd.M.RenderDeviceLost ? (0, ux.deviceLossWords)(ds, aY.boundAtMs) : null === (xs = lY) || void 0 === xs ? void 0 : xs.qGs(ss, ds)
              }))
            };
            ss.some((ss => {
              let {
                code: ds
              } = ss;
              return ds === zd.M.EnvUnknownSky
            })) ? queueMicrotask(Bs) : Bs(), null === (fs = aG) || void 0 === fs || fs.coreErrors(ss)
          },
          onRenderReload: (ss, ds, xs) => {
            ! function(ss, ds, xs, fs, Bs, Gs) {
              var Ys;
              if ((0, vJ.d)()) return;
              const Xs = ds === zd.hd.WEBGPU,
                rs = fs === zd.hd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                Es = fs === zd.hd.RESTORE_LOST,
                qs = Xs && (0, Bd.l)(aY.adapter, xs, "lost" === rs, Es),
                Ks = (0, dx.k)(lY);
              null === (Ys = sX) || void 0 === Ys || Ys.reload(Xs, xs, rs, null === Ks || void 0 === Ks ? void 0 : Ks.message);
              const ws = Xs ? (0, jx.lb)(rs, Bs, Ks) : null;
              if (null !== ws) {
                (0, ux.countRenderLost)(rs, Ks, aY);
                const ds = void 0 === Ks ? "" : ` (${Ks.message})`;
                return void ss.crash(ux.RENDER_RELOAD_SITE, new Error(`${(0,ux.renderReloadMessage)("webgpu",rs,xs)} and ${ws}${ds}`))
              }
              const Ls = Xs ? "webgpu" : "webgl1" === Gs ? "webgl1" : "webgl";
              "lost" === rs && (0, vJ.z)();
              if (!Xs) {
                if (OX.gaveUp(), !(0, mj.o)()) {
                  (0, ux.countRenderLost)(rs, Ks, aY);
                  const ds = void 0 === Ks ? "" : ` (${Ks.message})`;
                  return void ss.crash(ux.RENDER_RELOAD_SITE, new ux.GraphicsLostError(`${(0,ux.renderReloadMessage)(Ls,rs,xs)} and ${mj.c}${ds}`))
                }
                console.warn(`${HB} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, ux.reportRenderReload)(Ls, xs, XG, {
                from: "game",
                cause: rs,
                restoreLost: Es,
                adapterRemembered: qs,
                error: Ks,
                context: aY,
                session: UE(ss.sunShadowsHeld())
              }), (0, vJ.r)();
              const Vs = (0, Ns.f)();
              let Fs = !1;
              const is = () => {
                Fs || (Fs = !0, Xs && "lost" !== rs ? BE() : pX.reload(BE, Xs))
              };
              let Os = null;
              const ps = (0, Ns.o)((() => {
                null !== Os && clearTimeout(Os), Vs ? setTimeout(is, JE) : is()
              }));
              !Fs && Vs && (Os = setTimeout((() => {
                ps(), is()
              }), fE))
            }(ls, ss, ds, xs, Fs, Vs)
          },
          onEnvEvent: ss => {
            var ds;
            ss.kind === zd.W.SkyImages ? null === (ds = yG) || void 0 === ds || ds.onEvent(ss.payload) : ss.kind === zd.W.EnvLighting && (ZG = 1 === ss.payload[0])
          },
          onImages: ss => {
            var ds;
            null === (ds = CG) || void 0 === ds || ds.onEvent(ss)
          },
          onModelRequest: ss => {
            var ds;
            null === (ds = vG) || void 0 === ds || ds.request(ss)
          },
          onModelTaken: (ss, ds) => {
            var xs;
            null === (xs = vG) || void 0 === xs || xs.taken(ss, ds)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(ss, ds) {
                const xs = GG;
                if (null === xs || ss.isStopped) return;
                xs.restore((ss => {
                  (0, ux.reportTerrainTextureFailure)(ss, ds)
                })).then((ds => {
                  !1 !== ds || ss.isStopped ? !0 === ds && console.info(`${HB} terrain textures handed over again after the renderer lost them`) : console.warn(`${HB} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(ls, as)
            }))
          },
          onKeepAlive: ss => {
            const ds = null === rY ? void 0 : EY.get(rY);
            void 0 !== ds && Df(ds, ss)
          },
          onSends: () => {
            ! function(ss) {
              const ds = performance.now();
              if (ss.forEachNetOut(uE), FE(ss), (0, xx.P)(ss, {
                  worldgen: iG,
                  mesh: gG
                }), null !== hY) try {
                hY.sendsWent(ss, ds, performance.now())
              } catch (Bs) {
                dE(Bs)
              }
            }(ls)
          }
        }, "webgpu" === Vs);
        if (fG = ls, null === (Ys = Rd.e.wasmNetReady) || void 0 === Ys || Ys.call(Rd.e, (() => ls.isStopped ? 0 : ls.netKeptFrames)), null !== ss) {
          ls.setAntiCheatProbes(uB(Zj.v, ss.checks)), ss.watchHeld(eB.CoreFrame, (() => ls.frame)), ss.watchHeld(eB.GlueFrame, (() => zs.frame));
          const ds = function(ss, ds) {
            const xs = new gB(ds);
            let fs = !1;
            xs.zE(ss.zE());
            const Bs = (0, tf.ab)((() => {
              xs.zE(ss.zE())
            }), RB);
            let Gs = 6 * (0, tf.S)() | 0;
            const Ys = () => {
              ++Gs < 6 || (Gs = 0, ss.checks.stackCheck() && (fs = !0))
            };
            (0, wB.l)(Ys);
            const Xs = () => {
              const ds = ss.checkPadCall();
              0 !== ds && xs.setFlags(ds)
            };
            return (0, KB.f)(Xs), {
              onSend: Ys,
              beforeFrame: () => {
                fs && xs.originStackHit() && (fs = !1)
              },
              onEvent: ds => {
                const fs = ss.checkEvent(ds);
                xs.value(zd.i.ProbeUsedProp, ss.usedProp()), 0 !== fs && xs.setFlags(fs)
              },
              stop: () => {
                (0, tf.eb)(Bs), (0, wB.h)(Ys), (0, KB.e)(Xs)
              }
            }
          }(ss, ((ss, ds, xs) => {
            let fs = !1;
            return AE(ls, (() => {
              fs = ls.rings.input.writeRecord(zd.wb.AntiCheat, ss, ds, xs, 0)
            })), fs
          }));
          ls.isStopped ? ds.stop() : cG = ds
        }
        MB = (ss, ds, xs) => ls.rings.cmd.writeCmd(ss, ds, xs), tB = ss => ls.rings.cmd.growForCmd(ss), xY = !1, or(), (0, ks.u)(ls, {
          core: zs,
          memory: Zj.v,
          staleOr: (ss, ds, xs, fs) => kE({
            site: ss,
            error: ds
          }, xs, fs),
          reportReplayFault: (ss, ds) => {
            (0, ux.reportReplayFault)(ss, ds, XG)
          },
          reportCameraFault: ss => {
            (0, ux.reportCameraDirectorFault)(ss, XG)
          },
          audio: YG,
          options: kj.c,
          onNetEvent: xE,
          sessionInfo: ss => {
            var ds;
            return (null === (ds = LY) || void 0 === ds ? void 0 : ds.conn) === ss ? LY.info : null
          },
          onEventOverflow: jr,
          replayShaderPack: ss => {
            var ds;
            null === (ds = aG) || void 0 === ds || ds.replay(ss)
          },
          hasPackModel: ss => {
            var ds, xs;
            return null !== (null !== (ds = null === (xs = mr()) || void 0 === xs ? void 0 : xs.modelUrl(ss)) && void 0 !== ds ? ds : null)
          },
          connectionSuspended: () => {
            var ss, ds;
            return null !== (ss = null === (ds = iY) || void 0 === ds ? void 0 : ds.resume.isResuming()) && void 0 !== ss && ss
          },
          beforeWrite: () => (!DG && ls.rings.net.cursor > 0 && XE(ls, !1, "all"), !ls.isStopped),
          beforeOp: () => (!DG && ls.netWrittenSinceFrame > 0 && XE(ls, !1, "budget"), !ls.isStopped)
        }), (0, Qs.E)({
          lockPointer: () => {
            if (!Nf(ps)) return !1;
            try {
              Promise.resolve(ps.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, ej.e)()
          },
          leaveGame: () => {
            sr()
          },
          canvas: () => ps
        }), HG = (0, Qs.u)((() => {
          var ss;
          const ds = (0, ks.g)();
          null === (ss = (0, ks.r)()) || void 0 === ss || ss.followCursorAim(!0 === (null === ds || void 0 === ds ? void 0 : ds.isSessionLive) ? ds : null)
        })), GY && ls.setUiPrefs(GY);
        YY && ls.setEnvPrefs(YY);
        XY && ls.setLookPrefs(XY);
        const os = zJ ? aJ(zJ.preventMovement) : null;
        os && Er(os);
        const ms = (0, Fx.i)(),
          Is = (0, Fx.e)(ls, ms);
        bG = ms.basis, (0, Zx.i)((0, bx.b)(null === Is ? null : (0, Vx.u)(Is), (0, bx.h)())), SG = Is;
        const Ps = (0, zj.d)();
        let ns = 1 / 0,
          Ms = !0,
          ts = ms.shedFootprintBytes;
        const hs = new XJ.c(Ps, (() => zs.bV()), (ss => {
          ls.crash(xx.t, ss)
        }));
        eG = hs, RG = hs, (0, cx.i)(ZE), null !== Is && hs.setCeiling(Math.min((0, XJ.s)(Is), ns, (0, Fx.k)()));
        if (Ms) {
          hs.setShed((ss => {
            const ds = ls.shedMemory("joinReserve" !== ss && "gcPressure" !== ss);
            return null !== ds && (null === SG || ds < SG) && (SG = ds, (0, Zx.i)((0, bx.b)((0, Vx.u)(ds), (0, bx.h)()))), ds
          }), ((ss, ds, xs) => {
            1 === ds ? (0, ux.reportMemoryShed)(ss, xs, XG) : console.warn(`${HB} wasm memory: shed again (${ss}): shed ${ds}`, xs.wasmMemoryShed)
          }), (() => ls.addDistanceInUse()));
          const ss = (0, jx.Z)(As);
          hs.setFootprint(new tJ.e(ts, {
            storedChunks: () => zs.NGs(),
            gpuBytes: () => {
              var ds;
              return null !== (ds = null === ss || void 0 === ss ? void 0 : ss.KGs()) && void 0 !== ds ? ds : 0
            },
            jsHeapBytes: tJ.m,
            jsHeapFloorBytes: (0, tJ.j)((0, Ux.b)())
          })), (0, Tx.i)("wasm", hs, (() => {
            YG.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          eG === hs && (hs.refreshStats(), CE(hs))
        })), document.addEventListener("visibilitychange", KE), window.addEventListener("pagehide", wE), window.addEventListener("pagehide", GE), window.addEventListener("pagehide", YE), !1;
        const [Ds, sj] = (0, Rx.c)();
        xX = (0, bx.l)((ss => {
          const ds = (0, bx.n)(ss, (0, bx.h)());
          return ls.setChunkAddDistance(ds.horizontal, ds.vertical)
        }), {
          horizontal: Ds,
          vertical: sj
        }), ls.setAmbientOcclusion(!0 !== Nd.i.getItem("disableAmbientOcclusion")), ls.setPoseLod(!0 !== Nd.i.getItem(yj.bb)), ls.setDebugLog(zd.R.Look, !0), ls.setDebugLog(zd.R.CameraSet, !0), (0, DJ.startLookDebug)("wasm", {
          look: () => ls.takeDebugLog(zd.R.Look),
          cameraSets: () => ls.takeDebugLog(zd.R.CameraSet)
        }), (0, hx.p)("remesh") && (ls.setDebugLog(zd.R.Remesh, !0), jj = () => ls.takeDebugLog(zd.R.Remesh), fB = new xB((0, sB.n)(), jj));
        var jj;
        const dj = function(ss, ds, xs, fs) {
          const Bs = new Tf,
            Gs = ss => Nd.i.getItem(ss);
          Bs.sync(Gs, ds), (0, Xd.Q)();
          const Ys = (0, rs.m)("customBindingsChanged", (() => {
            Bs.sync(Gs, ds)
          }));
          (0, lx.n)(ds);
          const Xs = new Set,
            Es = (0, Qs.u)((() => {
              var ss;
              Xs.size > 0 && Af() && !0 === (null === (ss = (0, ks.g)()) || void 0 === ss ? void 0 : ss.localPlayerAlive()) && rs.k.EE("usedKeyboard")
            })),
            qs = gf.d.heldSizer((() => (0, Sd.k)(ss))),
            Ns = pf(ss, ds, {
              prevents: ss => Bs.prevents(ss) && !(0, ox.H)(),
              keyPressed: ss => {
                Bs.moves(ss) && (Xs.add(ss), Af() ? rs.k.EE("usedKeyboard") : ax.h && (0, Kj.i)(Kj.c.get("gameState")) && !(0, ox.w)() && rs.k.EE(Ls.M))
              },
              keyReleased: ss => {
                Xs.delete(ss)
              },
              keysReleased: () => {
                Xs.clear()
              },
              resized: () => {
                Zf.i.measure(ss.getBoundingClientRect()), (0, ef.n)()
              },
              sizeCanvas: qs,
              watchRenderScale: ds => {
                const xs = (0, Sd.m)(ss, ds),
                  fs = gf.d.onRelease(ds),
                  Bs = uf.c.onRelease(ds);
                return () => {
                  xs(), fs(), Bs()
                }
              },
              coverHeld: () => uf.c.isHeld(),
              touchStarting: () => {
                Zf.i.measure(ss.getBoundingClientRect())
              },
              viewShown: xs,
              touchUiShown: () => Kj.c.get("isTouchScreen"),
              ctrlCombosAreGames: Af,
              inspect: (ss, ds, xs) => {
                Bs.checks(ds, xs) && fs(ss)
              },
              canLock: () => Nf(ss)
            }),
            Ks = (0, Xx.d)(ds);
          return () => {
            Ys(), Es(), (0, lx.n)(null), Ks(), Ns()
          }
        }(ps, ((ss, ds, xs, fs, Bs) => {
          AE(ls, (() => {
            ls.rings.input.writeRecord(ss, ds, xs, fs, Bs)
          })), !sY && (0, mf.c)(ss, Bs) && (0, mf.b)((() => {
            fG !== ls || SX || ls.isStopped || !OE() || XE(ls, !1, "budget", !1)
          }))
        }), (() => gX), (ss => {
          var ds;
          null === (ds = cG) || void 0 === ds || ds.onEvent(ss)
        }));
        if (ls.isStopped) return dj(), null;
        FG = dj;
        const xj = () => !ls.isStopped && !RX;
        if (ls.isStopped) return null;
        (0, Zj.Z)((() => {
          "call" === (0, Zj.p)() && ls.crash(xx.z, (0, Zj.o)())
        }));
        const fj = (0, xx.S)(ls.rings.worker, (() => {
          XE(ls, !1, document.hidden ? "all" : "budget")
        }));
        iG = function(ss, ds, xs) {
          return zE().then((ss => {
            let {
              prefetchWorldgenWorker: ds
            } = ss;
            ds()
          }), (() => {})), new rB({
            module: (0, Zj.w)(),
            decodeSettings: ss => {
              const ds = (0, ks.r)();
              if (null === ds) throw new Error("no game code to decode the world-gen seed with");
              return ds.decodeMapSettings(ss)
            },
            loadWorker: aE,
            onMapWithoutWorldgen: () => {
              lE((ss => {
                let {
                  stopWorldgenWorkerPrefetch: ds
                } = ss;
                ds()
              }))
            },
            onLoadFailed: ss => {
              (0, ux.reportWorldgenLoadFailure)(ss, XG)
            },
            onWorkerLost: (ss, ds) => {
              !async function(ss, ds, xs) {
                const fs = ss === GB || ss.startsWith(YB);
                if (!fs || ds) return void xs.iE(fs);
                const Bs = () => {
                  xs.iE(!0)
                };
                let Gs;
                try {
                  Gs = await xs.scriptUrl()
                } catch {
                  return void Bs()
                }
                await xs.staleOr({
                  site: xx.F,
                  error: new Error(`a world-gen worker's load failed (${ss}): ${Gs}`),
                  urls: [Gs]
                }, Bs)
              }(ss, ds, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: ss
                  } = await zE();
                  return ss()
                },
                staleOr: (ss, ds) => kE(ss, ds, {
                  stillWanted: xs
                }),
                iE: ds => {
                  (0, ux.reportWorldgenWorkerLost)(ss, ds, XG, {
                    build: (0, Pf.m)(),
                    ageMs: (0, Wx.B)()
                  })
                }
              })
            },
            onStartTimeout: ss => {
              (0, ux.reportWorkerStartTimeout)(xx.F, ss, XG)
            },
            onGaveUp: ss => {
              (0, ux.reportWorldgenGaveUp)(ss, XG)
            },
            onMemoryStats: ss => {
              var ds;
              null === (ds = eG) || void 0 === ds || ds.noteWorldgen(ss)
            },
            onMemoryGone: () => {
              var ss;
              null === (ss = eG) || void 0 === ss || ss.worldgenGone()
            },
            write: (xs, fs, Bs, Gs, Ys) => {
              AE(ss, (() => {
                ss.rings.worker.writeWorkerRecord(xs, fs, Bs, 0, Gs, Ys) || ss.crash(xx.F, `a world-gen record of kind ${fs} did not fit the worker-in ring`)
              })), ds()
            }
          })
        }(ls, fj, xj), gG = function(ss, ds) {
          return new GJ({
            module: (0, Zj.w)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: ss
              }, ds] = await Promise.all([xs.e(54).then((() => xs(57548))), Promise.resolve().then((() => xs(117))).then((ss => {
                let {
                  isMobile: ds
                } = ss;
                return ds()
              }), (() => !1))]);
              return {
                create: ss,
                count: (0, jd.d)(ds),
                maxKeptLightStates: ds || (0, sd.j)() ? 1 : void 0
              }
            },
            write: (xs, fs, Bs, Gs, Ys, Xs) => {
              (0, ef.l)(), AE(ss, (() => {
                ss.rings.worker.writeWorkerRecord(xs, fs, Bs, Gs, Ys, Xs) || ss.crash(xx.w, `a meshing record of kind ${fs} did not fit the worker-in ring`)
              })), ds()
            },
            onWorkerLost: ss => {
              (0, ux.reportWorkerLost)(xx.w, ss, XG)
            },
            onLightFault: (ss, ds) => {
              (0, ux.reportLightFault)(ss, ds, XG)
            },
            onStartTimeout: ss => {
              (0, ux.reportWorkerStartTimeout)(xx.w, ss, XG)
            },
            onMemoryStats: (ss, ds) => {
              var xs;
              null === (xs = eG) || void 0 === xs || xs.noteMeshWorker(ss, ds)
            },
            onMemoryGone: ss => {
              var ds;
              null === (ds = eG) || void 0 === ds || ds.meshWorkerGone(ss)
            },
            fail: (ds, xs) => {
              const fs = () => {
                ss.crash(xx.w, void 0 === xs ? ds : new Error(ds, {
                  cause: xs
                }))
              };
              void 0 !== xs ? kE({
                site: xx.w,
                error: xs
              }, fs) : fs()
            }
          })
        }(ls, fj), xr();
        const Jj = (0, gJ.v)(tj.clientSideServerUrls.staticUrl, {
            onTableFailed: ss => {
              kE({
                site: ux.MODEL_FEED_SITE,
                error: ss
              }, (() => {}), {
                stillWanted: xj
              })
            },
            packUrl: ss => {
              var ds, xs;
              return null !== (ds = null === (xs = mr()) || void 0 === xs ? void 0 : xs.modelUrl(ss)) && void 0 !== ds ? ds : null
            }
          }),
          Bj = function(ss, ds, xs) {
            const fs = xs => {
              var fs, Bs;
              return null !== (fs = null === (Bs = ds()) || void 0 === Bs ? void 0 : Bs.drawnUrl(xs)) && void 0 !== fs ? fs : ss.url(xs)
            };
            return (0, pJ.k)((0, EJ.k)(fs), xs)
          }(Jj, (() => vG), mr),
          Gj = new EJ.e(Bj, (ss => {
            console.warn(`${HB} image ${ss.key.kind}:${ss.key.index}:${ss.key.word} failed`, ss.error)
          }));
        CG = Gj, AG = new FJ(ls, Bj, ((ss, ds) => {
          void 0 === ds ? console.warn(`${HB} ${ss}`) : Qr(ss, ds)
        }));
        const Yj = new OJ.g(Jj, function(ss, ds) {
          let fs = !1,
            Bs = null,
            Gs = null;
          const Ys = {
              onUnavailable: (xs, fs) => {
                Gs ??= kE({
                  site: ux.MODEL_POOL_SITE,
                  error: xs,
                  urls: fs
                }, (() => {
                  (0, ux.reportModelPoolFailure)(xs, ss)
                }), {
                  stillWanted: ds
                })
              },
              onWorkerLost: ds => {
                (0, ux.reportWorkerLost)(ux.MODEL_POOL_SITE, ds, ss)
              },
              onModuleRetry: (ds, xs) => {
                (0, ux.reportModelsModuleRetry)(ds, xs, ss)
              }
            },
            Xs = xs.e(56).then((() => xs(57551))).then((ss => {
              let {
                pageModelPool: ds
              } = ss;
              if (fs) return null;
              const xs = ds(Ys);
              return Bs = xs.unlisten, UG = xs.pool, xr(), xs.pool
            }), (ss => (fs || Ys.onUnavailable(ss, void 0), null)));
          return TG = () => {
            var ss;
            fs = !0, null === (ss = Bs) || void 0 === ss || ss(), UG = null
          }, (ss, ds) => Xs.then((xs => {
            var fs;
            return null !== (fs = null === xs || void 0 === xs ? void 0 : xs.build(ss, ds)) && void 0 !== fs ? fs : (0, eJ.o)(ss, "the model workers did not load")
          })).then((ss => null !== Gs && (0, eJ.h)(ss) ? Gs.then((() => ss)) : ss))
        }(as, xj), (ss => {
          ss.startup ? (RE(), kE({
            site: ux.MODEL_FEED_SITE,
            error: ss.error,
            urls: "" === ss.url ? void 0 : [ss.url]
          }, (() => {
            (0, ux.reportModelFailure)(ss, as)
          }))) : (0, ux.reportModelFailure)(ss, as)
        }), {
          onWritten: (ss, ds) => {
            Gj.glbWritten(ss, ds)
          },
          onTaken: (ss, ds) => {
            Gj.glbTaken(ss, ds)
          },
          onPackFileFailed: (ss, ds) => {
            console.warn(`${HB} the texture pack's model file ${ss} failed: the shipped one loads`, ds)
          }
        });
        vG = Yj;
        const Xj = new wJ.e(ls);
        GG = Xj, Xj.swap((ss => {
          const ds = () => {
            (0, ux.reportTerrainTextureFailure)(ss, as)
          };
          if (fX) return void ds();
          const xs = () => !fX,
            fs = null === ss.url ? void 0 : [ss.url];
          kE({
            site: xx.E,
            error: ss.error,
            urls: fs
          }, ds, {
            stillWanted: xs
          })
        })).then((ss => {
          null !== ss && (ss || ls.isStopped || console.warn(`${HB} the core refused the terrain textures: terrain draws untextured`), IG(ls))
        }));
        const rj = new Cd(ls, ((ss, ds) => {
          console.warn(`${HB} ${ss}`, ...void 0 === ds ? [] : [ds])
        }));
        rj.feed(), null !== Vs && function(ss, ds, fs, Bs, Gs, Ys) {
          let Xs = null,
            Es = null,
            qs = !1;
          const Ns = {
            textures: null,
            stop: () => {
              var ss, ds;
              qs = !0, null === (ss = Es) || void 0 === ss || ss(), null === (ds = Xs) || void 0 === ds || ds(), uJ.d.setSettled(null), null !== rG && ZX.clear(rG)
            }
          };
          BG = Ns, Es = kr().follow((Es => {
            null !== Es && Promise.all([xs.e(256), xs.e(59)]).then((() => xs(57508))).then((xs => {
              let {
                PackTextures: Ks
              } = xs;
              if (qs || ss.isStopped) return;
              const ws = new Ks({
                feed: Es,
                terrain: ds,
                backend: fs,
                stopped: () => ss.isStopped,
                landed: () => {
                  IG(ss)
                },
                packSwapped: () => {
                  (0, pJ.i)(Bs), Ys.feed((() => async function(ss) {
                    const ds = null === ss ? null : await ss.averageColours;
                    return null === ds ? Ad() : Zd(ds)
                  }(ws.assets))), (0, iJ.h)(ws.files()), Gs.refresh().then((ss => {
                    null !== ss && console.info(`${HB} texture pack models: ${ss.resent} of ${ss.delivered} files written again, ${ss.refetched} refetched`)
                  }))
                },
                settled: (ss, ds, xs) => {
                  var fs;
                  (uJ.d.setSettled({
                    state: ss,
                    files: ds
                  }), function(ss, ds, xs) {
                    const fs = null === ss.gameSource && (0, gx.g)(ss.pack);
                    if (null === ds) return;
                    const Bs = (0, px.j)(ds.error),
                      Gs = fs ? "settings" : ds.source;
                    rs.k.EE(px.d, {
                      failure: Bs,
                      source: Gs,
                      pack: ex(ss)
                    }), (0, ux.reportTexturePackKeptOut)(Gs, Bs, ds.error, xs)
                  }(ss, xs, XG), null === xs) && function(ss) {
                    const ds = rG;
                    null !== ds && ZX.apply(ds, ss).then((ds => {
                      ds && ss && console.info(`${HB} the texture pack's animations are in (${Object.keys(ss).length} files)`)
                    }))
                  }(null === (fs = ss.pack) || void 0 === fs ? void 0 : fs.animations)
                },
                settling: () => {
                  uJ.d.setSettled(null)
                },
                warn: Qr,
                maxTextureSize: () => Promise.resolve((0, jx.sb)(document.createElement("canvas")))
              });
              Ns.textures = ws, Xs = ws.start()
            }), (ss => {
              console.warn(`${HB} the texture pack's terrain didn't load: the built atlas stays`, ss)
            }))
          }))
        }(ls, Xj, Vs, Gj, Yj, rj);
        const Ej = () => {
            ls.setTextureLayers("")
          },
          wj = ss => {
            (Mj ??= xs.e(73).then((() => xs(57560))).then((ss => {
              let {
                TEXTURE_NAMES: ds
              } = ss;
              return ds
            }), (ss => {
              throw Mj = null, ss
            })), Mj).then((ss => {
              ls.setTextureLayers(ss) || ls.isStopped || (console.warn(`${HB} the core refused the texture names: textured Boxes draw textureNotFound`), Ej())
            }), (ds => {
              if (ls.isStopped) return;
              const [xs, ...fs] = ss;
              void 0 === xs ? kE({
                site: ux.TEXTURE_NAMES_SITE,
                error: ds
              }, (() => {
                console.warn(`${HB} the texture names didn't load, so textured Boxes draw textureNotFound`, ds), Ej()
              }), {
                stillWanted: xj
              }) : setTimeout((() => {
                wj(fs)
              }), xs)
            }))
          };
        if (wj(PB), null !== Vs && !await async function(ss, ds, xs, fs, Gs, Ys) {
            var Xs;
            const rs = (0, jx.Z)(xs);
            if (null === rs) return ss.crash(UB, new Error(`this ${fs} build has no openRenderer`)), !1;
            let Es;
            lY = rs;
            try {
              var qs, Ns, Ks, ws;
              const Bs = null !== (qs = null === (Ns = dG) || void 0 === Ns ? void 0 : Ns.pagePreviews()) && void 0 !== qs ? qs : null,
                Xs = null !== (Ks = null === (ws = dG) || void 0 === ws ? void 0 : ws.previewModule(xs)) && void 0 !== Ks ? Ks : null;
              if (null === Bs || null === Xs) {
                null === Bs || void 0 === Bs || Bs.endSession(!1), Es = (0, Sd.d)().sampleCount, await (0, jx.i)(ds, rs, Ys, lr, Es, await Gs), Jd.c.noteOpened();
                const ss = (0, jx.n)(xs);
                null === ss && console.warn(`${HB} this ${fs} build has no image registry: sky and model images won't show`), (0, KJ.f)(ss)
              } else {
                (0, vJ.d)() && await (0, Nj.j)();
                const xs = (0, vJ.J)();
                if (null !== xs) {
                  const ds = (0, dx.k)(rs),
                    fs = `${xs.why}${void 0===ds?"":` (${ds.message})`}`;
                  return ss.crash(ux.RENDER_RELOAD_SITE, xs.webgpu ? new Error(fs) : new ux.GraphicsLostError(fs)), !1
                }
                Es = await Bs.bindSession(Xs, ds, (async ss => (0, jx.y)(rs, UB, Ys, ss, lr, await Gs)))
              }
            } catch (Bs) {
              return ss.crash(UB, Bs), !1
            }(function(ss, ds) {
              const xs = ss,
                {
                  requestCapture: fs,
                  takeCapture: Bs
                } = xs;
              if ("function" !== typeof fs || "function" !== typeof Bs) return;
              const Gs = {
                request() {
                  fs.call(xs, ds)
                },
                take() {
                  var ss;
                  return null !== (ss = Bs.call(xs)) && void 0 !== ss ? ss : null
                }
              };
              window[IJ] = Gs
            })(ds, Es), MY = Es, AY = !0;
            const Ls = performance.now();
            return aY.boundAtMs = null !== (Xs = (0, vJ.M)()) && void 0 !== Xs ? Xs : Ls, aY.indirectHangs = (0, vJ.B)(), aY.restoresSkipped = (0, vJ.O)(), console.info(`${HB} ${fs} renderer bound at ${Math.round(Ls)} ms`), !ss.isStopped
          }(ls, zs, As, Vs, is, us)) return null;
        null !== Vs && null !== es && (DY = new Xf(es, us !== ps, {
          runMid: ss => SX || sY ? zd.Sb.Refused : ls.renderMid(ss),
          midRefusal: ss => SX || sY ? PG : ls.midRefusal(ss),
          inGame: () => gX && iE() && jE()
        }));
        if (null !== Vs) {
          var Lj, Vj, Fj;
          (0, aj.F)(Vs);
          const ss = function(ss, ds, xs) {
            return {
              canvas: ds,
              maxTextureSize: WJ,
              UE: xs,
              resize: (ss, ds, xs) => {
                (0, lx.s)(zd.wb.Resize, 0, ss / xs, ds / xs, (0, lx.i)(xs))
              },
              restoreSize: () => {
                const ds = (0, Sd.k)(ss);
                null !== ds && (0, lx.s)(zd.wb.Resize, 0, ds.cssWidth, ds.cssHeight, (0, lx.i)(ds.renderScale))
              },
              onFrameDrawn: ss => (cJ.add(ss), () => {
                cJ.delete(ss)
              })
            }
          }(ps, us, (() => !ls.isStopped && iE()));
          zY = ss, xs.e(238).then((() => xs(36508))).then((ds => {
            let {
              devTools: xs
            } = ds;
            ls.isStopped || xs.setHost(function(ss) {
              return {
                tools: HJ,
                async downloadScene(ds, xs) {
                  let {
                    width: fs,
                    height: Bs,
                    colouring: Gs
                  } = xs;
                  "screenshot" === ds && null === Gs ? await (0, bJ.e)(ss, fs, Bs) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (ds, xs, fs) => (0, bJ.b)(ss, ds, xs, fs),
                snapshotNextFrame: () => (0, bJ.i)(ss)
              }
            }(ss))
          }), (ss => {
            console.warn(`${HB} the developer tools didn't load: no captures this session`, ss)
          }));
          const ds = "webgpu" === Vs && null !== (Lj = null === ws || void 0 === ws || null === (Vj = ws.adapter) || void 0 === Vj ? void 0 : Vj.vendor) && void 0 !== Lj ? Lj : null;
          tY = {
            backend: Vs,
            canvas: us,
            element: ps,
            fallbackReason: null !== (Fj = null === ws || void 0 === ws ? void 0 : ws.reason) && void 0 !== Fj ? Fj : null,
            adapterVendor: ds
          }, Dr();
          try {
            (0, ef.v)(Vs, us, ds)
          } catch (Bs) {
            (0, ef.z)(), console.error(`${HB} the quality steps didn't start`, Bs)
          }
        }
        const {
          storagePullBreaks: ij,
          splitPassBreaks: Oj
        } = await is;
        Oj && console.warn(`${HB} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const pj = function(ss, ds, xs) {
          var fs;
          const Bs = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.reason) && void 0 !== fs ? fs : "none";
          return QJ.has(Bs) ? {
            messageKey: ds ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === Bs && "override" === (null === ss || void 0 === ss ? void 0 : ss.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: kJ.has(Bs) && !xs ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(ws, (0, Bd.h)(), (0, Yd.d)());
        if ((0, hx.p)("webgpuloss")) {
          var uj, gj;
          const ss = {
            backend: Vs,
            reason: null !== (uj = null === ws || void 0 === ws ? void 0 : ws.reason) && void 0 !== uj ? uj : null,
            source: null !== (gj = null === ws || void 0 === ws ? void 0 : ws.source) && void 0 !== gj ? gj : null,
            storagePullBreaks: ij,
            noWebGpu: pj.messageKey
          };
          (0, hJ.c)((ds => {
            ds.noteWasmPick(ss)
          }))
        }
        const Sj = "webgpu" === Vs;
        if (aG = (0, qj.f)(Sj ? ls : null, Sj && null !== (Xs = null === (Es = dG) || void 0 === Es ? void 0 : Es.pagePreviews().eK) && void 0 !== Xs ? Xs : null, pj, Qr), SX) return null;
        if (hs.reserveAtJoin((0, XJ.q)(null !== Is && void 0 !== Is ? Is : Vx.k)), ls.isStopped) return null;
        const bj = ss => {
          var ds, xs;
          if (MG = performance.now(), null === (ds = DY) || void 0 === ds || ds.animationFrame(ss), tG = !1, null !== hY) try {
            hY.animationFrame(ss)
          } catch (Bs) {
            dE(Bs)
          }
          if (function(ss, ds) {
              return ds && !SX && !sY && OE() && iE() && ss.framePaces(performance.now())
            }(ls, gX)) {
            var fs;
            if (EX.animationFrame(MG, "paced", gX), ls.writePendingInput(), (0, Qs.h)(ss, rE), sE(!1, ss), null !== hY) try {
              hY.framePaced()
            } catch (Bs) {
              dE(Bs)
            }
            return null === (fs = DY) || void 0 === fs || fs.afterAnimationFrame(ss, "paced", MG), void requestAnimationFrame(bj)
          }
          XE(ls, gX, "budget") && (EX.animationFrame(MG, ls.lastFrameKind, gX), (0, rd.l)(ls.lastFrameKind) && iE() && (0, Qs.h)(ss, rE), sE(gX && LX, ss), VX.frame(ls.lastFrameKind, gX && iE(), ss), OX.frame(ls.lastFrameKind, gX && iE()), (0, rd.d)(ls.lastFrameKind) && Bd.D.drew(), cE(ls), hs.afterFrame(), null === (xs = DY) || void 0 === xs || xs.afterAnimationFrame(ss, ls.lastFrameKind, MG), requestAnimationFrame(bj))
        };
        requestAnimationFrame(bj), ls.warmBeforeJoin((0, nf.e)(null), xx.s.Home);
        return function(ss) {
          if (ss.has("inputLog") && (0, yf.g)((ss => {
              let {
                action: ds,
                down: xs,
                press: fs
              } = ss;
              console.info(`${Cf} input ${ds} ${xs?"down":"up"} press ${fs} at ${performance.now().toFixed(1)}`)
            })), ss.has("inputDump")) {
            const ss = [];
            zf = ss, Object.assign(window, {
              bloxdInputDump: () => ss.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), WG = function(ss) {
          let ds = null;
          const xs = () => {
              null !== ds && (clearInterval(ds), ds = null)
            },
            fs = () => {
              document.hidden ? ds ??= setInterval((() => {
                IE(ss) || xs()
              }), kB) : xs()
            };
          return document.addEventListener("visibilitychange", fs), fs(), () => {
            xs(), document.removeEventListener("visibilitychange", fs)
          }
        }(ls), ls
      }(ds).then((ss => {
        var ds;
        (fs(XG), KG(null !== ss), null !== ss && (es = performance.now()), qG(ss), null === ss) ? null === (ds = dG) || void 0 === ds || ds.pagePreviews().endSession(null === (0, Zj.p)()): mG("booted")
      }), (ss => {
        fs(XG), KG(!1), qG(null), SE({
          site: TB,
          error: ss,
          header: null
        }, XG)
      }))
    }

    function yX() {
      const ss = rG;
      null !== ss && WX().then((ds => {
        let {
          pageBuiltInAnimationPack: xs
        } = ds;
        xs().provide(ss)
      }), (ss => {
        console.warn(`${HB} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ss)
      }))
    }
    const ZX = new class {
      constructor(ss) {
        this.deps = ss, this.latest = 0, this.er = null
      }
      apply(ss, ds) {
        return this.load(ss, ds, 0)
      }
      async load(ss, ds, xs) {
        var fs;
        const Bs = ++this.latest,
          Gs = this.deps.compiler;
        if (void 0 === ds || null === ds || "object" !== typeof ds || 0 === Object.keys(ds).length || null === Gs) return this.drop(ss), !1;
        if ((null === (fs = this.er) || void 0 === fs ? void 0 : fs.module) === ss && (0, Md.ye)(this.er.files, ds)) return !1;
        try {
          const [xs, fs] = await Promise.all([Gs(), this.deps.builtIns()]);
          if (Bs !== this.latest) return !1;
          const Ys = await xs(ds, sx, {
            builtIns: fs
          });
          if (Bs !== this.latest) return !1;
          const Xs = this.call(ss, Ys);
          if (void 0 === Xs) throw new Dd("the compiled animations didn't read against the built-in pack");
          return this.er = {
              module: ss,
              files: ds
            },
            function(ss) {
              for (let ds = 0; ds + 2 < ss.length; ds += 3) {
                ("error" === ss[ds] ? console.error : console.warn)(`Animation for the texture pack: ${ss[ds+1]}: ${ss[ds+2]}`)
              }
            }(Xs), !0
        } catch (Xs) {
          var Ys;
          if (Bs !== this.latest) return !1;
          this.drop(ss), 0 === xs && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Xs);
          const fs = (null !== (Ys = this.deps.retryAfterMs) && void 0 !== Ys ? Ys : hd)[xs];
          return void 0 === fs || Xs instanceof Dd || (0, td.k)(ss) || setTimeout((() => {
            Bs === this.latest && this.load(ss, ds, xs + 1)
          }), fs), !1
        }
      }
      call(ss, ds) {
        try {
          return ss.rGs(ds)
        } catch (xs) {
          throw (0, td.n)(ss, xs), xs
        }
      }
      clear(ss) {
        this.latest++, this.drop(ss)
      }
      drop(ss) {
        const ds = this.er;
        if (this.er = null, (null === ds || void 0 === ds ? void 0 : ds.module) === ss && !(0, td.k)(ss)) try {
          this.call(ss, null)
        } catch {}
      }
    }({
      compiler: Qd.d,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: ss
        } = await WX();
        return ss().whenSet()
      },
      warn: Qr
    });
    async function CX(ss, ds) {
      let fs = !1;
      await AX({
        matchmake: async () => {
          const {
            guestJoinTarget: Bs,
            guestJoinWithPack: Gs
          } = await xs.e(134).then((() => xs(57478)));
          return fs ? Bs(ss, ds, nr()) : (fs = !0, Gs(ss, ds, (ds => Mr(ss, ds)), nr))
        },
        onFailure: ss => {
          (0, ux.showJoinFailure)(ss, XG)
        },
        rejoin: Br,
        invalidateTrafficCode: Gr
      })
    }
    async function AX(ss) {
      let {
        matchmake: ds,
        onFailure: xs,
        rejoin: Bs,
        invalidateTrafficCode: Gs,
        pageReady: Ys,
        signal: Xs
      } = ss;
      const rs = () => !0 === (null === Xs || void 0 === Xs ? void 0 : Xs.aborted);
      let Es;
      const qs = uJ.d.rejoinHold();
      NY = null, (0, vx.i)();
      const Ns = (0, Wx._)("wasm", yE);
      let Ks = !1,
        ws = performance.now();
      try {
        if (!await wG) return {
          kind: "stopped"
        };
        if (rs()) return {
          kind: "Wj"
        };
        cX().catch((() => {}));
        let ss = await ds();
        var Vs, Fs;
        if (ws = performance.now(), !rs()) TE(null !== (Vs = null === (Fs = ss.target.session) || void 0 === Fs ? void 0 : Fs.gameNameWithVariation) && void 0 !== Vs ? Vs : null);
        const xs = () => performance.now() - ss.matchedAt <= ss.freshMs,
          fs = aX(ss.target).catch((() => {}));
        xs() && !rs() && (Es = new fJ(ss.target, {
          signal: Xs
        }));
        const Gs = performance.now();
        let qs = () => {};
        rs() || (qs = function(ss, ds) {
          ys(), ss || Ws || null !== bs && "ok" !== bs || (Ws = !0, (0, Ls.K)("wasm_boot_wait", performance.now(), `${Ss}:${ds()}:${(0,is.o)()}`)), cs++;
          let xs = !1;
          return () => {
            xs || (xs = !0, cs--)
          }
        }(EG, Cj.l), null === Xs || void 0 === Xs || Xs.addEventListener("abort", qs, {
          once: !0
        }));
        const Ns = await NG;
        if (qs(), null === Xs || void 0 === Xs || Xs.removeEventListener("abort", qs), null === Ns) return {
          kind: "stopped"
        };
        var Hs;
        if (function(ss) {
            var ds, xs;
            if (Os.c.markGameEngineConstructed(), Rs) return;
            Rs = !0;
            const fs = Math.max(ss, null !== (ds = us) && void 0 !== ds ? ds : ss);
            (0, ps.g)("ready", Math.max(0, (null !== (xs = gs) && void 0 !== xs ? xs : fs) - fs) / 1e3)
          }(Gs), rs() || (null !== gs && null !== es ? (0, Ls.K)("wasm_core_ready", es) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ss.target.session && uG(ss.target.session.gameNameWithVariation)), await fs, !xs() && !rs()) null === (Hs = Es) || void 0 === Hs || Hs.rematched(), ss = await ds(), ws = performance.now();
        if (rs()) return {
          kind: "Wj"
        };
        const vs = await async function(ss) {
          var ds, xs, fs;
          let {
            signal: Bs,
            rejoin: Gs = null,
            early: Ys,
            pageReady: Xs
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== Bs && void 0 !== Bs && Bs.aborted) throw new DOMException("the join was left", "AbortError");
          const rs = (Es = bY, qs = performance.now(), null !== Es && qs - Es < Qf);
          var Es, qs;
          bY = null;
          const Ns = new AbortController,
            Ks = null !== (ds = null === (xs = ss.session) || void 0 === xs ? void 0 : xs.gameNameWithVariation) && void 0 !== ds ? ds : null;
          TE(Ks), IX({
            controller: Ns,
            game: Ks
          }), WY = null, null === (fs = vY) || void 0 === fs || fs.abort(), vY = null, TY = !1, yY = null, ZY.clear();
          const ws = () => {
            (0, hj.g)(Ns, (0, hj.e)(Bs))
          };
          null === Bs || void 0 === Bs || Bs.addEventListener("abort", ws, {
            once: !0
          });
          try {
            var Vs, Fs, is, Os, ps, us;
            const ds = await NG;
            if (null === ds || ds.isStopped || SX) throw new Error("no core is running to join a game with");
            if (ds.warmBeforeJoin((0, nf.e)(null !== (Vs = null === (Fs = ss.session) || void 0 === Fs ? void 0 : Fs.gameNameWithVariation) && void 0 !== Vs ? Vs : null), xx.s.Play), ss.session && null !== aG) {
              const ds = await oX(aG.join(ss.session.gameNameWithVariation), Ns.signal);
              if ((0, hx.p)("webgpuloss")) {
                const xs = ss.session.gameNameWithVariation,
                  fs = aG.couldntRunInJoinedGame();
                (0, hJ.c)((ss => ss.noteWasmJoin(xs, ds, fs)))
              }
              if (null !== ds) throw new qj.d(ds)
            } else null !== aG && await oX(aG.joinWithoutGame(), Ns.signal);
            const [, , , {
              joinRoom: xs
            }] = await oX(Promise.all([(0, ks.j)(ds), aX(ss), null === Xs || void 0 === Xs ? void 0 : Xs(), cX()]), Ns.signal), fs = ss.session, Bs = fs ? {
              ...rr,
              attachSocket: ds => {
                const xs = Vr(ds, ss.endpoint);
                var Bs;
                null !== xs && (LY = {
                  conn: xs,
                  info: fs
                }, null === (Bs = VY) || void 0 === Bs || Bs(fs.playerDbId));
                return xs
              }
            } : rr, Es = await xs(Bs, ss, {
              signal: Ns.signal,
              early: Ys
            }).catch((ss => {
              throw function(ss) {
                if (!(ss instanceof xj.d)) return ss;
                if ("roomError" === ss.stage && null !== yY) return zX(new xj.d(ss.message, ss.stage, ss.code, yY), ss);
                const ds = "closed" === ss.stage && null !== cY ? ZY.get(cY.conn) : void 0;
                return void 0 === ds ? ss : zX(new xj.d(ss.message, ss.stage, ds.code, null, ss.socketOpened), ss)
              }(ss)
            }));
            if (qY !== Ns) throw Es.leave(), new DOMException("the join was left", "AbortError");
            tX(Es), null === (is = gG) || void 0 === is || is.newGame();
            const qs = function(ss, ds) {
              var xs, fs;
              const {
                session: Bs
              } = ss, Gs = void 0 === Bs ? ss.joinOptions.lobbyName : Bs.lobbyName;
              return {
                endpoint: ss.endpoint,
                game: null !== (xs = null === Bs || void 0 === Bs ? void 0 : Bs.gameNameWithVariation) && void 0 !== xs ? xs : ss.roomName,
                lobby: String(null !== Gs && void 0 !== Gs ? Gs : null),
                sessionId: ds,
                postCookies: null !== (fs = ss.postCookies) && void 0 !== fs ? fs : null
              }
            }(ss, Es.seat.sessionId);
            EY.set(Es, qs), jJ(qs);
            const Ks = performance.now(),
              ws = {
                conn: Es.conn,
                rejoin: Gs,
                game: null !== (Os = null === (ps = ss.session) || void 0 === ps ? void 0 : ps.gameNameWithVariation) && void 0 !== Os ? Os : "",
                joinedAt: Ks,
                rejoinedAt: rs ? Ks : null,
                overflow: null
              };
            FY = ws,
              function(ss, ds) {
                Rr();
                const xs = {
                  endpoint: ds,
                  roomId: ss.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new Kx({
                    reconnect: (ss, ds, fs) => async function(ss, ds, xs, fs) {
                      const {
                        roomId: Bs,
                        roomToken: Gs
                      } = br(ss, ds), Ys = fG;
                      if (null === Ys || Ys.isStopped || SX) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: Xs
                      } = await oX(cX(), xs), rs = {
                        ...rr,
                        attachSocket: ds => iY !== ss || 0 === ss.heldConn ? (ds.close(), null) : Vr(ds, ss.endpoint, !0)
                      };
                      return Xs(rs, ss.endpoint, Bs, Gs, {
                        signal: xs,
                        onAttached: fs
                      })
                    }(xs, ss, ds, fs),
                    releaseSeat: ss => {
                      !async function(ss, ds) {
                        const {
                          roomId: xs,
                          roomToken: fs
                        } = br(ss, ds);
                        try {
                          const {
                            leaveHeldSeat: ds
                          } = await cX();
                          await ds(ss.endpoint, xs, fs)
                        } catch (Bs) {
                          console.warn(`${HB} the held seat of a game left while it reconnected couldn't be released`, Bs)
                        }
                      }(xs, ss)
                    },
                    isLive: () => iY === xs && null !== FY && !SX,
                    Rk: ss => {
                      SY = ss, er()
                    },
                    onReconnected: ss => {
                      ! function(ss) {
                        const ds = rY;
                        if (null !== ds && ds !== ss) {
                          const xs = EY.get(ds);
                          void 0 !== xs && EY.set(ss, xs), NX === ds && (NX = ss),
                            function(ss, ds) {
                              ud === ss && (ud = ds)
                            }(ds, ss), ds.detach()
                        }
                        tX(ss)
                      }(ss)
                    },
                    onGaveUp: (ss, ds) => {
                      ! function(ss, ds, xs) {
                        var fs, Bs;
                        console.warn(`${HB} gave up reconnecting (${xs.reason}, ${xs.attempts} attempts)`, xs.lastError), (0, ux.reportReconnectGaveUp)(xs, XG);
                        const Gs = null !== (fs = null === (Bs = FY) || void 0 === Bs ? void 0 : Bs.rejoin) && void 0 !== fs ? fs : null;
                        Sr(ss, "gaveUp"), DX();
                        const Ys = {
                          code: ss.dropCode,
                          name: null,
                          reason: oB,
                          canReconnect: !ds,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        Xr(Ys, ds ? null : Gs, !1, {
                          reasonKey: mB,
                          canPlayAgain: ds
                        })
                      }(xs, ss, ds)
                    }
                  })
                };
                iY = xs, null !== OY && OY.conn === ss.conn && xs.resume.onInitialInfo(OY)
              }(Es, ss.endpoint), performance.mark(lJ.e), null === (us = jX) || void 0 === us || us.joined(), (0, Ls.K)("wasm_joined", Ks), ds.warmBeforeJoin(new Uint32Array, xx.s.Joined), setTimeout((() => {
                rY === Es && (0, Ls.x)()
              }), 0), yX(), console.info(`${HB} joined ${ss.roomName} as ${Es.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const gs = WY;
            WY = null, null !== gs && dr(ws, gs.mask, gs.frames);
            const es = ZY.get(Es.conn);
            return ZY.clear(), void 0 !== es && (tX(null), Yr(Es.conn, es.code, es.reason)), Es
          } finally {
            var gs;
            null === Bs || void 0 === Bs || Bs.removeEventListener("abort", ws), qY === Ns && MX(rY, null), (null === (gs = cY) || void 0 === gs ? void 0 : gs.join) === Ns && (cY = null)
          }
        }(ss.target, {
          signal: Xs,
          rejoin: Bs(ss.target),
          early: Es,
          pageReady: Ys
        });
        return Ks = !0, {
          kind: "joined",
          game: vs
        }
      } catch (Us) {
        if (Us instanceof DOMException && "AbortError" === Us.name || rs()) return {
          kind: "Wj"
        };
        if (SX) return {
          kind: "stopped"
        };
        if (TY && (TY = !1, await Gs().catch((ss => {
            console.warn(`${HB} the cached traffic code could not be dropped`, ss)
          }))), null === await NG) return {
          kind: "stopped"
        };
        if (Us instanceof qj.d) return xs(Us, performance.now() - ws), {
          kind: "failed",
          error: Us,
          reloading: !1
        };
        const ss = Us instanceof xj.d && Us.code === fs.d.wasmClientNotAllowed.code,
          ds = Us instanceof xj.d && Us.code === fs.d.outdatedVersion.code,
          Bs = () => null === rY,
          Ys = await kE({
            site: ux.JOIN_SITE,
            error: Us,
            outdated: ds
          }, (() => {
            ss && (0, mj.z)(), xs(Us, performance.now() - ws)
          }), {
            stillWanted: Bs
          });
        return {
          kind: "failed",
          error: Us,
          reloading: Ys
        }
      } finally {
        var vs;
        Ks || Ns.end(), uJ.d.releaseHold(qs);
        const ss = null === (vs = Es) || void 0 === vs ? void 0 : vs.release();
        ss && (0, ux.reportUnusedSeat)(ss, XG)
      }
    }

    function zX(ss, ds) {
      return ss.stack = ds.stack, ss
    }

    function aX(ss) {
      return ss.session ? pG.forJoin(ss.session.gameNameWithVariation) : Promise.resolve()
    }

    function lX(ss, ds) {
      pG.ahead(ss, ds)
    }

    function oX(ss, ds) {
      return (0, hj.t)(ds), new Promise(((xs, fs) => {
        const Bs = () => {
          fs((0, hj.e)(ds))
        };
        ds.addEventListener("abort", Bs, {
          once: !0
        }), ss.then((ss => {
          ds.removeEventListener("abort", Bs), xs(ss)
        }), (ss => {
          ds.removeEventListener("abort", Bs), fs(ss)
        }))
      }))
    }

    function mX() {
      IX(null)
    }

    function IX(ss) {
      var ds, xs, fs;
      (NE(null === ss ? "left" : "replaced"), function() {
        const ss = iY;
        null !== ss && Sr(ss, "left")
      }(), null === VG || VG.left) || (VG.left = !0, null === (fs = (0, ks.g)()) || void 0 === fs || fs.socketLeft(), (0, Ks.s)({
        websocketUrl: null
      }));
      qY && (0, hj.g)(qY, new DOMException("the join was left", "AbortError")), DX(null !== ss), null === (ds = aG) || void 0 === ds || ds.leave();
      const Bs = rY;
      null !== ss && uJ.d.setGame(ss.game), MX(null, null !== (xs = null === ss || void 0 === ss ? void 0 : ss.controller) && void 0 !== xs ? xs : null), null === Bs || void 0 === Bs || Bs.leave(), null === ss && (PX = !0, nX()), hX(0), (0, Pj.e)()
    }

    function QX() {
      return null !== fG && 0 !== (fG.headerWord(ld.O.LoadSteps) & ld.Z.PlayerBound) && OE() && !VX.isShown()
    }

    function kX() {
      return performance.now() - HY >= Gx.d
    }
    let PX = !1;

    function nX() {
      const ss = fG;
      !PX || sY || gX || (PX = !1, SX || null === ss || ss.isStopped || ss.releaseLeftGame())
    }

    function MX(ss, ds) {
      null !== ds && ds !== qY && (FX = document.hidden), null === ss ? iX.end() : null === rY && iX.join(QX), rY = ss, qY = ds, KX.joined(ss), null === rY && null === qY || (PX = !1), null === rY && null === qY && uJ.d.setGame(void 0)
    }

    function tX(ss) {
      MX(ss, qY)
    }

    function hX(ss) {
      const ds = fG;
      return null !== MB && !SX && null !== ds && !ds.isStopped && (!!MB(xj.j, 0, (0, xj.F)(ss)) && (xY = !0, 0 === ss || sY || XE(ds, !1, "all"), !0))
    }

    function DX() {
      var ss, ds;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Wx.d)();
      const xs = null !== (ss = null === (ds = FY) || void 0 === ds ? void 0 : ds.overflow) && void 0 !== ss ? ss : null;
      FY = null, null !== xs && (0, ux.reportEventOverflow)(xs, XG)
    }

    function sr() {
      null !== rY || null !== qY ? mX() : Fr()
    }

    function jr(ss, ds) {
      console.warn(`${HB} the event buffer refused records in ${ds} frames (categories ${ss})`), SX || (null !== FY ? dr(FY, ss, ds) : null !== qY && function(ss, ds, xs) {
        var fs;
        const Bs = function(ss, ds) {
          return null === ss ? "drop" : ss.activated ? "keep" : 0 !== (ds & ld.z.NetSession) ? "fail" : "drop"
        }((null === (fs = cY) || void 0 === fs ? void 0 : fs.join) === ss ? cY : null, ds);
        "keep" === Bs ? WY = {
          mask: ds,
          frames: xs
        } : "fail" === Bs && (0, hj.g)(ss, new Error("the join's net session was lost to an event overflow"))
      }(qY, ss, ds))
    }

    function dr(ss, ds, xs) {
      const fs = ss.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      fs.frames += xs, fs.acks++, fs.mask |= ds;
      const Bs = function(ss, ds, xs) {
        if (0 === (ss & ld.z.NetSession)) return "none";
        const fs = null !== ds.rejoinedAt && xs - ds.rejoinedAt < kf;
        return null === ds.rejoin || fs ? "fail" : "rejoin"
      }(ds, ss, performance.now());
      "none" !== Bs && queueMicrotask((() => {
        if (FY !== ss) return;
        const ds = "rejoin" === Bs && kX();
        fs.outcome = ds ? "rejoined" : "failed", Xr(function(ss, ds) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: ss,
            automaticallyReconnect: ds,
            requiresRefresh: !1
          }
        }(null !== ss.rejoin, ds), ss.rejoin, ds), mX(), ds && (bY = performance.now())
      }))
    }

    function xr() {
      uX && function(ss, ds) {
        let {
          mesh: xs,
          worldgen: fs,
          modelPool: Bs
        } = ss;
        "landingPage" === ds ? (null === xs || void 0 === xs || xs.stopWorkers(), null === fs || void 0 === fs || fs.stopWorker(), null === Bs || void 0 === Bs || Bs.stopWorkers()) : ((0, Kj.i)(ds) || "inGame" === ds) && (null === xs || void 0 === xs || xs.restartWorkers(), null === Bs || void 0 === Bs || Bs.startWorkers())
      }({
        mesh: gG,
        worldgen: iG,
        modelPool: UG
      }, Kj.c.get("gameState"))
    }

    function fr(ss) {
      gX = ss, eX && Jr(eX, ss), nX()
    }

    function Jr(ss, ds) {
      ss.style.visibility = ds ? "visible" : "hidden"
    }

    function Br(ss) {
      var ds;
      const xs = ss.roomName,
        fs = null !== (ds = ss.joinOptions.lobbyName) && void 0 !== ds ? ds : null;
      return () => {
        CX(xs, fs)
      }
    }

    function Gr() {
      return xs.e(134).then((() => xs(57478))).then((ss => {
        let {
          invalidateGuestTrafficCode: ds
        } = ss;
        return ds()
      })).catch((ss => {
        console.warn(`${HB} the cached traffic code could not be dropped`, ss)
      }))
    }

    function Yr(ss, ds, xs) {
      var Bs, Gs, Ys;
      let Xs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (SX) return;
      if ((null === (Bs = FY) || void 0 === Bs ? void 0 : Bs.conn) !== ss) return void(null !== qY && ZY.set(ss, {
        code: ds,
        reason: xs
      }));
      NE("lost");
      const rs = (null === (Gs = NX) || void 0 === Gs ? void 0 : Gs.conn) !== ss,
        {
          rejoin: Es,
          game: qs,
          joinedAt: Ns
        } = FY;
      DX(), Rr();
      const Ks = (0, dj.d)(ds, (0, Mf.e)(ss));
      if (console.info(`${HB} the game's connection closed with code ${ds} (${null!==(Ys=Ks.name)&&void 0!==Ys?Ys:"unrecognised"})`), ds === fs.d.gameOrPluginKick.code || Xs || (0, ux.reportDisconnect)(Ks, XG, {
          closeReason: xs,
          sinceJoinedMs: performance.now() - Ns,
          game: qs
        }), Ks.requiresRefresh) {
        const ss = "outdatedVersion" === Ks.name,
          xs = new Error(`the game's connection closed with code ${ds}`),
          fs = () => null === FY && null === qY;
        return void kE({
          site: ux.JOIN_SITE,
          error: xs,
          outdated: ss
        }, (() => {
          fs() && Xr(Ks, null, !1)
        }), {
          stillWanted: fs
        })
      }
      const ws = Ks.canReconnect ? Es : null,
        Ls = null !== ws && (Ks.automaticallyReconnect || rs && FX && "inactivity" === Ks.name) && kX();
      Xr(Ks, ws, Ls)
    }

    function Xr(ss, ds, xs) {
      var fs;
      let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (RX) return;
      uJ.d.unwantedLeave(xs && null !== ds && 0 === UY.size), null === (fs = vY) || void 0 === fs || fs.abort();
      const Gs = new AbortController;
      vY = Gs;
      const Ys = null === ds ? null : () => {
        Gs.signal.aborted || (Gs.abort(), ds())
      };
      if (xs && null !== Ys) {
        HY = performance.now();
        const ss = new ed.c(Gx.b, (() => {
          HY = performance.now(), Ys()
        }));
        Gs.signal.addEventListener("abort", (() => {
          ss.stop()
        }))
      }
      const Xs = {
        code: ss.code,
        name: ss.name,
        reason: ss.reason,
        reasonKey: Bs.reasonKey,
        reconnect: Ys,
        reconnecting: xs,
        requiresRefresh: ss.requiresRefresh,
        canPlayAgain: Bs.canPlayAgain
      };
      if (UY.size > 0)
        for (const Es of [...UY]) try {
          Es(Xs)
        } catch (rs) {
          console.error(`${HB} an unwanted-leave listener threw`, rs)
        } else cj((0, Rj.h)(ss, null !== Ys, xs), Gs.signal).then((ds => {
          ds && (null !== Ys ? Ys() : ss.requiresRefresh && (0, Nj.h)())
        }))
    }
    const rr = {
      attachSocket: ss => Vr(ss),
      onConnection: ss => (CY.add(ss), () => {
        CY.delete(ss)
      }),
      sendRaw: (ss, ds) => {
        const xs = VG;
        return null !== xs && xs.conn === ss && gE(xs, ds)
      },
      leaveRoom: hX,
      closeSocket: ss => {
        var ds;
        (null === (ds = VG) || void 0 === ds ? void 0 : ds.conn) === ss && Fr()
      },
      flushNet: ir
    };

    function Er(ss) {
      var ds;
      let {
        aux: xs,
        payload: fs
      } = ss;
      null === (ds = fG) || void 0 === ds || ds.queueOptions(xs, fs)
    }

    function qr(ss, ds) {
      Er(function(ss, ds) {
        return zJ = ss ? {
          preventMovement: ds
        } : null, ss ? aJ(ds) : {
          aux: zd.jc.AdEnd,
          payload: AJ
        }
      }(ss, ds))
    }

    function Nr(ss) {
      var ds;
      GY = ss, null === (ds = fG) || void 0 === ds || ds.setUiPrefs(ss)
    }

    function Kr(ss, ds) {
      YG.setMaster(ss, ds)
    }

    function wr(ss) {
      var ds;
      YY = ss, null === (ds = fG) || void 0 === ds || ds.setEnvPrefs(ss)
    }

    function Lr(ss) {
      var ds;
      XY = ss, null === (ds = fG) || void 0 === ds || ds.setLookPrefs(ss)
    }

    function Vr(ss) {
      var ds;
      let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(ss.url).origin,
        fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (ss.readyState === WebSocket.CLOSING || ss.readyState === WebSocket.CLOSED) return console.warn(`${HB} a closing or closed socket can't be attached`), null;
      const Bs = fG;
      if (!Bs || Bs.isStopped) return console.warn(`${HB} no core is running to attach a socket to`), ss.close(), null;
      if (null === (0, ks.g)()) return console.warn(`${HB} the game has not started to attach a socket to`), ss.close(), null;
      if (QG > zd.z) return console.warn(`${HB} this core has attached all the sockets it can; reload to play on`), ss.close(), null;
      if (xY && !sY && (XE(Bs, !1, "all"), Bs.isStopped || SX)) return ss.close(), null;
      Fr();
      const Gs = QG++;
      if (!vr(Bs, "open", Gs, fs ? zd.fc.Resume : 0)) return ss.close(), null;
      fs || kj.c.reset(), cY = null === qY ? null : {
        join: qY,
        conn: Gs,
        activated: !1
      }, ss.binaryType = "arraybuffer";
      const Ys = new wx.d((() => {
          ! function(ss, ds) {
            if (VG !== ds || ss.isStopped || null === ur(ds, aB)) return;
            ds.detach(), VG = null, pr(ss, ds, aB, "", !0), ds.ws.close()
          }(Bs, Xs)
        })),
        Xs = {
          ws: ss,
          conn: Gs,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: fs,
          token: null,
          detach: () => {
            Ys.dispose(), ss.removeEventListener("message", rs), ss.removeEventListener("open", Es), ss.removeEventListener("close", qs)
          }
        },
        rs = ss => {
          if (ss.data instanceof ArrayBuffer) {
            var ds;
            const xs = new Uint8Array(ss.data);
            Ys.heard(), Xs.token = null !== (ds = (0, Lx.e)(xs)) && void 0 !== ds ? ds : Xs.token,
              function(ss, ds, xs) {
                AE(ss, (() => {
                  ss.rings.net.writeFrame(ds, xs) || ss.crash(xx.x, `a socket frame of ${xs.byteLength} bytes did not fit the net-in ring`)
                }));
                const fs = ss.rings.net.cursor >= zB;
                !mE() && (fs || ss.netWrittenSinceFrame >= AB) && XE(ss, !1, document.hidden ? "all" : "budget");
                QE(ss)
              }(Bs, Gs, xs)
          }
        },
        Es = () => {
          fs || (0, Ls.K)("wasm_socket_open", performance.now());
          for (const ds of Xs.pending.splice(0)) ss.send(ds);
          Xs.pendingBytes = 0
        },
        qs = ss => {
          if (VG === Xs && Bs.rings.net.cursor > 0 && XE(Bs, !1, "all"), VG === Xs) {
            if (Xs.detach(), VG = null, pr(Bs, Xs, ss.code, ss.reason) || Or(Bs, Xs)) return;
            vr(Bs, "close", Gs), gr(Gs, Xs.left), Yr(Gs, ss.code, ss.reason)
          }
        };
      return ss.addEventListener("message", rs), ss.addEventListener("open", Es), ss.addEventListener("close", qs), VG = Xs, null === (ds = (0, ks.g)()) || void 0 === ds || ds.socketAttached(Gs), (0, Ks.s)({
        websocketUrl: xs
      }), Gs
    }

    function Fr() {
      const ss = VG;
      if (!ss) return;
      const ds = fG,
        xs = ss.resume;
      xs && (ir(), VG !== ss) || (VG = null, ss.detach(), ss.ws.close(), null !== ds && (Or(ds, ss) || xs && pr(ds, ss, lB)) || (null !== ds && vr(ds, "close", ss.conn), gr(ss.conn, ss.left)))
    }

    function ir() {
      const ss = fG;
      null !== ss && !ss.isStopped && !SX && !sY && ss.rings.net.cursor > 0 && XE(ss, !1, "all")
    }

    function Or(ss, ds) {
      var xs;
      if (!ds.resume) return !1;
      const fs = iY;
      return null !== fs && null !== ds.token && "" !== ds.token && (fs.pendingHold = {
        conn: ds.conn,
        token: `${fs.roomId}:${ds.token}`
      }), vr(ss, "close", ds.conn), null === (xs = (0, ks.g)()) || void 0 === xs || xs.socketDetached(ds.conn), !0
    }

    function pr(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Gs = ur(ds, xs);
      if (null === Gs) return !1;
      const {
        er: Ys,
        token: Xs,
        game: rs,
        joinedAt: Es
      } = Gs;
      if (!vr(ss, "close", ds.conn, zd.E.Held)) return !0;
      console.warn(`${HB} the game's connection ${Bs?"went silent":`dropped with code ${xs}`}, holding it`);
      const qs = {
        closeReason: fs,
        sinceJoinedMs: performance.now() - Es,
        game: rs
      };
      return (0, ux.reportDisconnect)((0, dj.d)(xs), XG, qs, Bs ? "silent" : void 0), Ys.heldConn = ds.conn, Ys.dropCode = xs, Ys.pendingHold = {
        conn: ds.conn,
        token: `${Ys.roomId}:${Xs}`
      }, sY || XE(ss, !1, "all"), !0
    }

    function ur(ss, ds) {
      const xs = iY,
        Bs = FY,
        Gs = ss.token;
      return null === xs || null === Bs || SX || ss.left || Bs.conn !== ss.conn || null === Gs || "" === Gs ? null : (0, fs.h)(ds) && xs.resume.canHoldSeat() ? {
        er: xs,
        token: Gs,
        game: Bs.game,
        joinedAt: Bs.joinedAt
      } : null
    }

    function gr(ss, ds) {
      var xs;
      null === (xs = (0, ks.g)()) || void 0 === xs || xs.closeGame(ss), (0, CJ.b)().close(ss), ds || (0, Ks.s)({
        websocketUrl: null
      })
    }

    function er() {
      const ss = SY;
      if (null === ss) return;
      const ds = (0, ks.g)();
      SX || null === ds || ds.Rk(ss) ? SY = null : performance.now() - fY.pause >= QB && (fY.pause = performance.now(), console.warn(`${HB} the cmd ring had no room for SetPaused(${ss}): written before the next frame`))
    }

    function Rr() {
      const ss = iY;
      iY = null, null === ss || void 0 === ss || ss.resume.dispose()
    }

    function Sr(ss, ds) {
      var xs, fs;
      const {
        heldConn: Bs
      } = ss, Gs = ss.resume.resumingConn;
      ss.heldConn = 0, ss.pendingHold = null, iY === ss && (iY = null), "left" === ds ? ss.resume.leave() : ss.resume.dispose(), 0 === RY || (null === (xs = VG) || void 0 === xs ? void 0 : xs.conn) !== RY || "left" === ds && (null === (fs = rY) || void 0 === fs ? void 0 : fs.conn) === RY || Hr(RY), "gaveUp" === ds && 0 !== Gs && Hr(Gs), 0 !== Bs && "refused" !== ds && (console.info(`${HB} the game held through its drop ${"left"===ds?"was left":"is given up"}`), null === fG || fG.isStopped || vr(fG, "close", Bs), gr(Bs, !1))
    }

    function br(ss, ds) {
      const xs = ds.indexOf(":");
      return {
        roomId: xs < 0 ? ss.roomId : ds.slice(0, xs),
        roomToken: ds.slice(xs + 1)
      }
    }

    function Wr(ss) {
      (0, Ld.logClientMeasurement)("join_preload", ss, {
        client: "wasm"
      })
    }

    function cr(ss) {
      var ds;
      OY = ss;
      const xs = ss.replayOffer && eY !== ss.conn;
      gY = xs ? ss.conn : 0, pY = xs || uY.has(ss.conn) ? 0 : ss.conn, Zs.admitted(), ss.conn === RY && (RY = 0);
      const fs = iY;
      null !== fs && (null === (ds = FY) || void 0 === ds ? void 0 : ds.conn) === ss.conn && fs.resume.onInitialInfo(ss)
    }

    function Hr(ss) {
      var ds;
      const xs = VG;
      (null === xs || void 0 === xs ? void 0 : xs.conn) === ss && (xs.left = !0, null === (ds = (0, ks.g)()) || void 0 === ds || ds.socketLeft(), (0, Ks.s)({
        websocketUrl: null
      }), hX(ss) ? setTimeout((() => {
        VG === xs && Fr()
      }), xj.h) : Fr())
    }

    function vr(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Bs = !1;
      return AE(ss, (() => {
        const {
          net: Gs
        } = ss.rings;
        Bs = "open" === ds ? Gs.writeOpen(xs, fs) : Gs.writeClose(xs, fs), Bs || ss.crash(xx.x, `a socket ${ds} did not fit the net-in ring`)
      })), Bs
    }

    function Ur(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Bs = "noContext" === ds ? "noContext" : "blockedAfterLoss" === ds ? "graphicsLost" : ss;
      (0, ux.showUnsupported)(Bs, "unsupported", xs, {
        ...fs,
        decline: ds
      })
    }
    const Tr = 1500;

    function yr(ss) {
      return (0, jx.p)(ss) && Zr(ss)
    }

    function Zr(ss) {
      return 1 === ss.missing.length && ss.missing[0] === jx.e
    }
    const Cr = "wasmNoContextWaited";

    function Ar(ss, ds) {
      const xs = Zr(ss),
        fs = xs ? (0, jx.pb)() : "",
        Bs = ds || (0, jx.jb)(fs) ? "blockedAfterLoss" : xs ? "noContext" : "unsupported",
        Gs = `No WebGPU or WebGL2, and WebGL1 lacks ${ss.missing.join(", ")}`;
      return {
        decline: Bs,
        detail: "" === fs ? Gs : `${Gs}; ${fs}`,
        details: {
          missing: ss.missing.join(",")
        },
        retries: "unsupported" !== Bs && uX
      }
    }

    function zr(ss) {
      console.warn(`${HB} ${ss}: reloading once more onto the wasm client`), (0, vJ.r)(), (0, ux.flushCrashReports)(Nj.e).then(Nj.h, Nj.h)
    }

    function ar() {
      return uX && "address" !== mj.r.reason
    }

    function lr(ss, ds, xs, fs) {
      return mY(ss, ds, xs, fs)
    }

    function or() {
      null === kY || null === fG || fG.isStopped || SX || null !== yG || null === MB || (yG = kY(MB, Qr, kr().follow))
    }

    function mr() {
      var ss, ds, xs;
      return null !== (ss = null === (ds = BG) || void 0 === ds || null === (xs = ds.textures) || void 0 === xs ? void 0 : xs.files()) && void 0 !== ss ? ss : null
    }

    function Ir(ss) {
      kr().follow((ds => {
        null !== ds && Promise.all([Promise.all([xs.e(256), xs.e(59)]).then((() => xs(57533))), (0, vJ.S)()]).then((ss => {
          let [{
            followPagePackFiles: xs
          }, fs] = ss;
          const Bs = null === fs || (0, jx.p)(fs) ? "webgl" : fs.backend;
          xs(ds, pJ.g, Bs, (ss => {
            pJ.g.setPageFiles(ss)
          }), Qr)
        }), (ds => {
          console.warn(`${HB} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, ds), ss()
        }))
      }))
    }

    function Qr(ss, ds) {
      console.warn(`${HB} ${ss}`, ds)
    }

    function kr() {
      return JG ??= new nJ({
        load: ss => Promise.all([xs.e(256), xs.e(74)]).then((() => xs(57539))).then((ds => {
          let {
            startPageTexturePackFeed: xs
          } = ds;
          return xs(Qr, ss)
        })),
        store: Nd.g,
        iE: ss => {
          NG.then((() => {
            (0, ux.reportTexturePackFeedLoadFailure)(ss, XG)
          }))
        }
      }), JG
    }
    const Pr = ss => kr().follow(ss);

    function nr() {
      return kr().loaded()
    }
    const Mr = function(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          Bs = 0;
        return async function(Gs, Ys) {
          let Xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const rs = ++Bs,
            Es = fs() + ds,
            qs = await
          function(ss, ds) {
            let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((fs => {
              const Bs = setTimeout((() => {
                fs(null), ss.then((ss => {
                  null !== ss && (ss.joinedWithout(), xs(ss))
                }))
              }), ds);
              ss.then((ss => {
                clearTimeout(Bs), fs(ss)
              }))
            }))
          }(ss(Gs), ds, (ss => {
            rs === Bs && Xs() && Ys(ss, fs() + ds).catch((ss => {
              xs("the texture pack step after the join failed", ss)
            }))
          }));
          return null === qs ? null : Ys(qs, Es)
        }
      }((ss => (0, Uj.l)(ss) ? kr().request() : kr().forJoin()), PJ.e, Qr),
      tr = function(ss, ds) {
        let xs = !1;
        return {
          setGamePackConfirm: ss => {
            xs = null !== ss, ds(ss)
          },
          packStep: (ds, fs, Bs) => ss(ds, fs, (() => xs && Bs()))
        }
      }(Mr, (ss => {
        kr().setGamePackConfirm(ss)
      }));

    function hr(ss) {
      tr.setGamePackConfirm(ss)
    }

    function Dr() {
      if (SX || null !== hY || null === PY || null === tY) return;
      const {
        backend: ss,
        canvas: ds,
        fallbackReason: xs,
        adapterVendor: fs
      } = tY, Bs = PY;
      PY = null;
      try {
        hY = Bs({
          backend: ss,
          canvas: ds,
          fallbackReason: xs,
          adapterVendor: fs,
          joinedGame: () => SX ? null : rY,
          canSend: () => !SX && null !== rY && rY.conn === pY,
          inGame: jE,
          shaderPackReach: () => {
            var ss, ds;
            return null !== (ss = null === (ds = aG) || void 0 === ds ? void 0 : ds.reachInJoinedGame()) && void 0 !== ss ? ss : null
          },
          Pw: () => ZG,
          msaa: () => MY > 1,
          writeCmd: (ss, ds, xs) => null !== MB && MB(ss, ds, xs),
          takeFailedMeshJobs: () => {
            var ss, ds;
            return null !== (ss = null === (ds = gG) || void 0 === ds ? void 0 : ds.takeFailedMeshJobs()) && void 0 !== ss ? ss : 0
          },
          readLoadCounts: ss => {
            var ds, xs;
            return null !== (ds = null === (xs = fG) || void 0 === xs ? void 0 : xs.readLoadCounts(ss)) && void 0 !== ds && ds
          },
          mainStalled: (ss, ds, xs, fs) => {
            (0, ux.reportMainStall)(ss, ds, xs, fs, XG)
          },
          Vk: ss => {
            var ds, xs, fs;
            return null !== (ds = null === (xs = lY) || void 0 === xs || null === (fs = xs.Vk) || void 0 === fs ? void 0 : fs.call(xs, ss)) && void 0 !== ds ? ds : -1
          }
        })
      } catch (Gs) {
        console.error(`${HB} the frame telemetry didn't start`, Gs)
      }
    }

    function sE(ss, ds) {
      try {
        var xs, fs, Bs;
        const Gs = AY && null !== (xs = null === (fs = fG) || void 0 === fs || null === (Bs = fs.lastHeader) || void 0 === Bs ? void 0 : Bs.renderPending) && void 0 !== xs ? xs : 0;
        (0, ef.h)(ds, ss, jE() && !(null !== zJ), Gs)
      } catch (Gs) {
        (0, ef.z)(), console.error(`${HB} the quality steps stopped`, Gs)
      }
    }

    function jE() {
      return null !== rY && NX === rY && !SX
    }

    function dE(ss) {
      const ds = hY;
      hY = null;
      try {
        null === ds || void 0 === ds || ds.stop()
      } catch {}
      console.error(`${HB} the frame telemetry threw: it stops`, ss)
    }

    function xE(ss) {
      var ds, xs, fs, Bs;
      if ((0, CJ.b)().fire(ss), "message" === ss.type) {
        if (jY++, ss.XX === zd.Uc.ERROR && null !== qY) {
          var Gs;
          const {
            text: ds,
            dropsCache: xs
          } = (0, dj.j)((new TextDecoder).decode(ss.payload));
          TY ||= xs, (null === (Gs = cY) || void 0 === Gs ? void 0 : Gs.conn) === ss.conn && (yY = ds)
        } else if (ss.XX === ld.dc.ResumeComplete) {
          var Ys;
          eY = ss.conn, ss.conn === gY && (gY = 0, pY = uY.has(ss.conn) ? 0 : ss.conn), null === (Ys = iY) || void 0 === Ys || Ys.resume.onResumeComplete(ss.conn)
        }
        return
      }
      ss.phase === zd.I.Left ? dY = ss.conn : ss.phase === zd.I.Activated && (null === (ds = cY) || void 0 === ds ? void 0 : ds.conn) === ss.conn ? cY.activated = !0 : ss.phase === zd.I.Resumed ? function(ss) {
        var ds, xs;
        RY = ss;
        const fs = iY;
        if (null === fs || 0 === fs.heldConn || (null === (ds = VG) || void 0 === ds ? void 0 : ds.conn) !== ss || !VG.resume || null === FY) return;
        console.info(`${HB} the game resumed on conn ${ss}, waiting for its InitialInfo`);
        const Bs = fs.heldConn;
        fs.heldConn = 0, VG.resume = !1, FY.conn = ss, (null === (xs = LY) || void 0 === xs ? void 0 : xs.conn) === Bs && (LY = {
          conn: ss,
          info: LY.info
        }), kj.c.apply({
          shopInfo: null,
          _shopVersion: Tj.c
        })
      }(ss.conn) : ss.phase === zd.I.Held ? function(ss) {
        var ds;
        const xs = iY,
          fs = null !== (ds = null === xs || void 0 === xs ? void 0 : xs.pendingHold) && void 0 !== ds ? ds : null;
        if (null !== xs && null !== fs && fs.conn === ss) return xs.pendingHold = null, xs.heldConn = ss, RY = 0, console.warn(`${HB} the core holds the game, reconnecting`), void xs.resume.onDropped(fs.token);
        if (ss === RY) {
          RY = 0;
          const ds = fG;
          null === ds || ds.isStopped || (console.info(`${HB} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), vr(ds, "close", ss))
        }
      }(ss.conn) : ss.phase === zd.I.Closed && (null === (xs = iY) || void 0 === xs || null === (fs = xs.pendingHold) || void 0 === fs ? void 0 : fs.conn) === ss.conn && (iY.heldConn === ss.conn ? function(ss) {
        const ds = ss.heldConn,
          xs = ss.dropCode;
        Sr(ss, "refused"), console.info(`${HB} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          gr(ds, !1), Yr(ds, xs, "", !0)
        }))
      }(iY) : iY.pendingHold = null), ss.phase !== zd.I.Held && ss.phase !== zd.I.Left && ss.phase !== zd.I.Closed || (uY.add(ss.conn), ss.conn === pY && (pY = 0));
      const Xs = Object.keys(zd.I).find((ds => zd.I[ds] === ss.phase)),
        rs = 0 === ss.code ? "" : ` (code ${ss.code})`;
      console.info(`${HB} conn ${ss.conn}: ${null!==Xs&&void 0!==Xs?Xs:ss.phase}${rs}, ${jY} raw messages so far`), (null === (Bs = rY) || void 0 === Bs ? void 0 : Bs.conn) !== ss.conn || ss.phase !== zd.I.Left && ss.phase !== zd.I.Closed || tX(null), wY !== ss.conn || ss.phase !== zd.I.Left && ss.phase !== zd.I.Closed || (wY = null, null === rY && null === qY && uJ.d.setGame(void 0));
      for (const qs of [...CY]) try {
        qs(ss.conn, ss.phase, ss.code)
      } catch (Es) {
        (0, od.m)(Es, `${HB} a connection listener threw`)
      }
    }
    const fE = 9e4,
      JE = 1e3;

    function BE() {
      (0, vJ.r)(), pX.forget(), null === rY && null === qY || (0, Cx.h)(), queueMicrotask((() => {
        try {
          RE()
        } catch (ss) {
          console.warn(`${HB} stopping before the reload threw`, ss)
        }(0, ux.flushCrashReports)(Nj.e).then(Nj.h, Nj.h)
      }))
    }

    function GE() {
      const ss = fG;
      null === ss || ss.isStopped || null === VG || sY || !ss.hasPendingCommands() || XE(ss, !1, "budget")
    }

    function YE(ss) {
      var ds;
      const xs = rY;
      ss.persisted || null === xs || (null === (ds = VG) || void 0 === ds ? void 0 : ds.conn) !== xs.conn || VG.left || xs.leave()
    }

    function XE(ss, ds, fs) {
      let Bs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Gs = sY;
      sY = !0;
      try {
        const Gs = ss.rings.net.cursor >= zB;
        Gs && "all" !== fs && !document.hidden && WE("backlog", `a shown tab's net-in is ${ss.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(ss, ds, fs, Bs) {
          var Gs, Ys, Xs, rs, Es;
          if (SX) return !1;
          if (AE(ss, EE), SX || ss.isStopped) return !1;
          pE() && mG("modelsIn");
          er(), kG = performance.now(), dY = null, xY = !1, (0, Qs.J)(), null === (Gs = cG) || void 0 === Gs || Gs.beforeFrame(), af(kG, ss), (0, Qs.B)(kG, qE), DG = !0;
          const qs = ds && OE();
          let Ns;
          try {
            Ns = ss.frame(kG, qs, fs)
          } finally {
            DG = !1
          }
          if (!Ns) return !1;
          nY.observe(null !== (Ys = null === (Xs = ss.lastHeader) || void 0 === Xs ? void 0 : Xs.chunksCancelled) && void 0 !== Ys ? Ys : 0);
          const Ks = ss.lastFrameKind,
            ws = (0, rd.d)(Ks);
          (function(ss) {
            null !== fB && fB.afterFrame(performance.now(), ss)
          })(ws), null === (rs = sX) || void 0 === rs || rs.frame(ss, kG, Ks), null === (Es = jX) || void 0 === Es || Es.frame(ss, kG), ds && (LX = ws);
          ws && ((0, fd.e)(kG), EX.frame(kG), iX.end());
          if (null !== hY) try {
            hY.frameRan(ss, kG, performance.now(), Ks)
          } catch (is) {
            dE(is)
          }
          "drawn" === Ks && iE() && function() {
            for (const ss of [...cJ]) ss()
          }();
          ss.forEachNetOut(uE);
          const Vs = VG;
          null !== dY && (null === Vs || void 0 === Vs ? void 0 : Vs.conn) === dY && gE(Vs, xj.l);
          FE(ss), KX.watching && function(ss) {
            const ds = KX.frame(NX, ss.headerWord(ld.O.LoadSteps));
            if (null === ds) return;
            setTimeout((() => {
              rY === ds && NX !== ds && (0, Ls.C)()
            }), 0)
          }(ss);
          (function(ss) {
            const ds = 0 !== (ss.headerWord(ld.O.LoadSteps) & ld.Z.JoinPreload);
            ds !== KY && (KY = ds, (0, ux.setCrashAdPreload)(ds), (0, Wx.R)())
          })(ss), ds && (! function(ss) {
            var ds, fs, Bs, Gs;
            if (null === rY || !OE()) return;
            const Ys = ss.headerWord(ld.O.LoadSteps);
            null === rX || NX === rY && !rX.frame(kG, 0 !== (Ys & ld.bb.TerrainDrawn)) || (rX = null);
            if (0 === (Ys & ld.Z.PlayerBound)) return;
            const Xs = ss.lastHeader,
              rs = !AY || 0 === (null === Xs || void 0 === Xs ? void 0 : Xs.renderPending);
            !JX && rs && (JX = !0, performance.mark(CB));
            if (NX === rY) return;
            const Es = null !== (ds = null === Xs || void 0 === Xs ? void 0 : Xs.firstView) && void 0 !== ds ? ds : zd.Z.NotYet;
            if (AY && Es === zd.Z.NotYet) return;
            if (fX && (!0 !== (null === (fs = (0, ks.g)()) || void 0 === fs ? void 0 : fs.isSessionLive) || !rs)) return;
            var qs;
            NX = rY, iX.shown(), AY && null !== FY && (0, nf.g)(FY.game, null !== (qs = ss.firstViewTerrainCodes()) && void 0 !== qs ? qs : []);
            const Ns = rY;
            if (setTimeout((() => {
                rY === Ns && (0, Ls.y)()
              }), 0), null === (Bs = aG) || void 0 === Bs || Bs.playable(), function() {
                clearTimeout(LG), LG = setTimeout((() => {
                  jE() && lE((ss => {
                    let {
                      prefetchWorldgenWorker: ds
                    } = ss;
                    ds()
                  }))
                }), nB)
              }(), gd(Ns, oE), fX) return;
            fX = !0, EX.shown(), performance.mark(lJ.b), null === (Gs = jX) || void 0 === Gs || Gs.view(), (0, hx.p)("render") && Promise.all([xs.e(99), xs.e(63)]).then((() => xs(6432))).then((ss => {
              let {
                renderDebugPlayable: ds
              } = ss;
              ds()
            }), (ss => {
              console.warn("The render debug topic didn't load", ss)
            }));
            const Ks = Math.round(performance.now()),
              ws = ss.readViewQueuedPrograms();
            null !== ws && (0, Ls.K)("wasm_view_links", Ks, (0, Fs.Jb)(ws));
            const Vs = null === XX || null === GX ? 0 : Math.max(0, GX - XX),
              is = null === XX ? 0 : Math.max(0, Ks - XX),
              Os = AY ? ss.readFirstViewWait(Vs, is) : null;
            null !== Os && (0, Ls.H)(Os);
            if (AY && Es !== zd.Z.Drawn) {
              const ds = Es === zd.Z.HeldBackstop ? "held_draws" : "long",
                {
                  cause: xs
                } = LE(ss);
              if (console.warn(`${HB} playable at ${Ks} ms on the first view's ${ds} backstop, ${xs}: it wasn't drawn whole in time`), (0, Ls.K)("wasm_view_backstop", Ks, `${ds}:${xs}`), "long" === ds) {
                var ps, us;
                const ds = null !== (ps = null === (us = FY) || void 0 === us ? void 0 : us.game) && void 0 !== ps ? ps : "";
                rX = new Ax.b((() => {
                  const {
                    cause: xs,
                    census: fs
                  } = LE(ss);
                  (0, ux.reportFirstViewNoTerrain)(ds, xs, fs, XG), (0, oj.w)("noTerrain")
                }))
              }
            } else console.info(`${HB} playable at ${Ks} ms${AY?"":" (no renderer)"}`);
            setTimeout(QY, 0), (0, nj.e)().catch((ss => {
              console.error(`${HB} item sprites didn't load, so item particles show the missing texture`, ss)
            })), qJ.c.warm()
          }(ss), ws && null !== rY && 0 !== (ss.headerWord(ld.O.LoadSteps) & ld.bb.MeshLanded) && (wX = rY), (0, NJ.h)(null !== rY && wX === rY && NX !== rY), (0, NJ.i)(null !== rY));
          (0, xx.P)(ss, {
            worldgen: iG,
            mesh: gG
          }),
          function(ss) {
            ss.forEachEvent(of);
            for (const ds of lf) try {
              (0, yf.b)(ds)
            } catch (is) {
              if ((0, od.h)(is)) {
                ss.crashOn(xx.o, is);
                break
              }
              console.error(`${Cf} an input action listener threw`, is)
            }
            lf.length = 0
          }(ss), Bs && (0, Xd.e)();
          return !ss.isStopped
        }(ss, ds, "all" === fs || Gs, Bs)
      } finally {
        sY = Gs, Gs || (nG = performance.now(), nX())
      }
    }

    function rE(ss) {
      console.error(`${HB} a frame-start listener threw`, ss)
    }

    function EE() {
      var ss, ds, xs, fs;
      null === (ss = vG) || void 0 === ss || ss.drain(MB, tB), null === (ds = CG) || void 0 === ds || ds.drain(MB), null === (xs = AG) || void 0 === xs || xs.drain(performance.now()), IY(MB), null === (fs = yG) || void 0 === fs || fs.drain()
    }

    function qE(ss) {
      console.error(`${HB} a before-frame listener threw`, ss)
    }

    function NE(ss) {
      var ds, xs;
      const fs = fG;
      if (null === fs) return;
      if (fs.isStopped || SX || (0, vJ.d)()) return void EX.shown();
      const Bs = EX.end(ss, performance.now());
      if (null === Bs) return;
      const {
        cause: Gs,
        census: Ys,
        loadSteps: Xs
      } = LE(fs), rs = {
        cause: Gs,
        bound: 0 !== (Xs & ld.Z.PlayerBound),
        preload: 0 !== (Xs & ld.Z.JoinPreload),
        startupLoaded: OE(),
        renderPending: null !== (ds = null === (xs = fs.lastHeader) || void 0 === xs ? void 0 : xs.renderPending) && void 0 !== ds ? ds : 0,
        wait: fs.readFirstViewWait(0, 0),
        canvasEmpty: null !== tY && (0, zx.e)(tY.element, tY.canvas)
      };
      rs.bound && null === rs.wait && console.warn(`${HB} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, ux.reportFirstViewUnshown)(qX, Bs, rs, Ys, XG), "hidden" !== ss && "pagehide" !== ss || (0, ux.flushCrashReports)(Nj.e)
    }

    function KE() {
      document.hidden ? (FX = !0, NE("hidden")) : EX.pageShown(performance.now())
    }

    function wE() {
      NE(document.hidden ? "hidden" : "pagehide")
    }

    function LE(ss) {
      const ds = (0, ks.g)(),
        xs = (0, ks.r)(),
        fs = null === ds || null === xs ? null : xs.readDrawCensus(ds.api),
        Bs = ss.headerWord(ld.O.LoadSteps);
      return {
        cause: (0, Ax.j)(Bs, fs),
        census: fs,
        loadSteps: Bs
      }
    }
    const VE = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function FE(ss) {
      var ds;
      if (fX) return;
      if (null === GX && OE() && (GX = performance.now()), null === rY || 0 === (ss.headerWord(ld.O.LoadSteps) & ld.Z.PlayerBound) ? XX = null : XX ??= performance.now(), null === qY && null === rY) return;
      null === GX || YX || (YX = !0, (0, Ls.K)("wasm_startup_loaded", GX));
      let xs = 0;
      null !== rY ? xs = -1 : !0 === (null === (ds = cY) || void 0 === ds ? void 0 : ds.activated) && (xs = ~ld.bb.TerrainDrawn);
      const fs = ss.headerWord(ld.O.LoadSteps) & xs & ~BX;
      if (0 === fs) return;
      BX |= fs;
      const Bs = performance.now();
      var Gs, Ys, Xs;
      0 !== (fs & ld.bb.PlayerChunk) && (EX.playerChunk(Bs, document.hidden), qX = null !== (Gs = null !== (Ys = null === (Xs = FY) || void 0 === Xs ? void 0 : Xs.game) && void 0 !== Ys ? Ys : NY) && void 0 !== Gs ? Gs : "", (0, ux.warmCrashCounts)());
      for (const [rs, Es] of Object.entries(VE)) 0 !== (fs & ld.bb[rs]) && (0, Ls.K)(Es, Bs)
    }

    function iE() {
      return AY && OE()
    }

    function OE() {
      return zG && pE()
    }

    function pE() {
      return null === vG || vG.startupDone
    }

    function uE(ss, ds) {
      const xs = VG;
      (null === xs || void 0 === xs ? void 0 : xs.conn) === ss ? gE(xs, ds) : BY++
    }

    function gE(ss, ds) {
      const {
        ws: xs
      } = ss;
      return xs.readyState === WebSocket.OPEN ? (xs.send(ds), !0) : xs.readyState === WebSocket.CONNECTING && ss.pendingBytes + ds.byteLength <= IB ? (ss.pending.push(ds.slice()), ss.pendingBytes += ds.byteLength, !0) : (BY++, !1)
    }

    function eE() {
      return null !== rY && iE()
    }

    function RE() {
      var ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is;
      SX = !0, VX.stop(), iX.end(), (0, DJ.endLookDebugTake)(), fB = null, Rr(), (0, Qs.G)().unlockPointer(), (0, Qs.E)(null), null === (ss = HG) || void 0 === ss || ss(), HG = null, null === (ds = (0, ks.r)()) || void 0 === ds || ds.followCursorAim(null), (0, Xd.B)(), (0, ks.e)(), YG.stop(), null === (xs = dX) || void 0 === xs || xs(), dX = null, null === (fs = xX) || void 0 === fs || fs(), xX = null, null === (Bs = hY) || void 0 === Bs || Bs.stop(), hY = null, null === (Gs = DY) || void 0 === Gs || Gs.stop(), DY = null, (0, lx.n)(null), null === (Ys = FG) || void 0 === Ys || Ys(), FG = null, null === (Xs = iG) || void 0 === Xs || Xs.stop(), iG = null, null === (rs = gG) || void 0 === rs || rs.stop(), gG = null, null !== (Es = BG) && void 0 !== Es && null !== (qs = Es.textures) && void 0 !== qs && qs.assets && (0, iJ.h)(null), null === (Ns = BG) || void 0 === Ns || Ns.stop(), BG = null, GG = null;
      const Os = eG;
      eG = null, Os && (Os.stop(), CE(Os)), null === (Ks = CG) || void 0 === Ks || Ks.dispose(), CG = null, null === (ws = AG) || void 0 === ws || ws.dispose(), AG = null, vG = null, null === (Ls = TG) || void 0 === Ls || Ls(), TG = null, null === (Vs = WG) || void 0 === Vs || Vs(), WG = null, null !== hG && (clearTimeout(hG), hG = null), null === (Fs = cG) || void 0 === Fs || Fs.stop(), cG = null, mX(), uJ.d.release(), Fr();
      const ps = yG;
      yG = null;
      try {
        null === ps || void 0 === ps || ps.dispose()
      } catch (us) {
        console.warn(`${HB} the sky's images didn't release`, us)
      }(0, KJ.f)(null), null === (is = dG) || void 0 === is || is.pagePreviews().endSession(null === (0, Zj.p)())
    }

    function SE(ss, ds) {
      var xs, fs;
      const Bs = null !== (xs = null === (fs = eG) || void 0 === fs ? void 0 : fs.details()) && void 0 !== xs ? xs : {},
        Gs = ss.site === UB || ss.site === TB || ss.site === ux.RENDER_RELOAD_SITE || ss.site === yB ? ss.error instanceof WebAssembly.RuntimeError || ss.error instanceof td.e : !(0, jx.s)(ss.error) && (0, xx.I)(ss);
      Gs && ss.error instanceof Error && (0, Zj.X)(ss.error);
      const Ys = Gs || ss.site === xx.z ? (0, ux.readTrap)(ss.error) : null,
        Xs = null !== Ys && (0, Id.i)(Ys.kind, Ys.refusedBytes) ? Ys.refusedBytes : 0,
        rs = (0, Fx.k)(),
        Es = null === RG ? (0, XJ.t)(function() {
          try {
            return (0, Zj.v)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Xs, rs) : RG.ceilingMayRefuse(Xs, rs),
        qs = Xs > 0 && !Es && ar() && !(0, vJ.d)() ? (0, Fx.o)() : void 0;
      var Ns;
      if (RE(), (0, vJ.d)()) return pX.releaseNow(), console.warn(`${HB} the session stopped at ${ss.site} as the page reloads`, ss.error), void((0, jx.s)(ss.error) || (null === (Ns = ss.header) || void 0 === Ns ? void 0 : Ns.lastError) === zd.M.CoreBusy || (0, ux.reportStoppedCore)(ss, ds, Ys, {
        memoryDetails: Bs,
        memoryStep: qs
      }));
      (0, ux.showCrash)(ss, ds, Ys, {
        memoryDetails: Bs,
        memoryStep: qs
      })
    }

    function bE(ss) {
      var ds, xs;
      let {
        text: fs,
        reload: Bs,
        stillBlocked: Gs
      } = ss;
      if (RX) return;
      RX = !0, (0, Wx.bb)(), null === (ds = vY) || void 0 === ds || ds.abort(), vY = null, uJ.d.release();
      const Ys = uX ? null !== (xs = fs.cancel) && void 0 !== xs ? xs : "general:back" : null;
      !async function(ss, ds, xs) {
        let fs = ss;
        for (; await cj(fs) && ds;) {
          if (null === xs || Kd(!1) || Kd(!0)) return void(0, Nj.h)();
          fs = xs
        }
        uX && (0, Nj.g)("/")
      }({
        ...fs,
        cancel: Ys
      }, Bs, null === Gs ? null : {
        ...Gs,
        cancel: Ys
      })
    }

    function WE(ss, ds) {
      const xs = performance.now();
      return !(xs - fY[ss] < QB) && (fY[ss] = xs, console.warn(`${HB} ${ds}`), !0)
    }

    function cE(ss) {
      const {
        input: ds,
        net: xs,
        worker: fs
      } = ss.rings, Bs = ss.optionsDropped, Gs = ds.dropped + Bs + xs.dropped + fs.dropped + BY;
      Gs !== JY && WE("dropped", `${Gs} records dropped so far (input ${ds.dropped}, options ${Bs}, net ${xs.dropped}, worker ${fs.dropped}, net-out ${BY})`) && (JY = Gs)
    }

    function HE() {
      var ss, ds;
      const xs = (0, bx.e)();
      if (null === xs) return null;
      const fs = (0, Zx.m)(xs);
      return {
        ...fs,
        horizontal: Math.min(fs.horizontal, null !== (ss = null === (ds = eG) || void 0 === ds ? void 0 : ds.shedDistanceInUse()) && void 0 !== ss ? ss : 1 / 0)
      }
    }
    const vE = new WeakSet;

    function UE(ss) {
      var ds, xs;
      return {
        samples: AY ? MY : null,
        sunShadows: ss,
        renderDistance: null !== (ds = null === (xs = HE()) || void 0 === xs ? void 0 : xs.horizontal) && void 0 !== ds ? ds : null
      }
    }

    function TE(ss) {
      NY = ss, (0, Wx.R)()
    }

    function yE() {
      var ss, ds, xs;
      const fs = HE();
      return {
        ...null === (ss = eG) || void 0 === ss ? void 0 : ss.pageKillSnapshot(),
        renderDistance: null !== (ds = null === fs || void 0 === fs ? void 0 : fs.horizontal) && void 0 !== ds ? ds : null,
        renderDistanceVertical: null !== (xs = null === fs || void 0 === fs ? void 0 : fs.vertical) && void 0 !== xs ? xs : null,
        chunkCap: SG,
        budgetBasis: bG,
        renderBackend: (0, vJ.F)(),
        adPreload: KY,
        ...(0, cx.d)(NY)
      }
    }

    function ZE() {
      var ss, ds, xs, fs;
      if (null === eG) return {};
      const Bs = null !== (ss = null === (ds = tY) || void 0 === ds ? void 0 : ds.canvas) && void 0 !== ss ? ss : null;
      return {
        ...eG.pageKillSnapshot(),
        renderBackend: (0, vJ.F)(),
        canvasW: null !== (xs = null === Bs || void 0 === Bs ? void 0 : Bs.width) && void 0 !== xs ? xs : null,
        canvasH: null !== (fs = null === Bs || void 0 === Bs ? void 0 : Bs.height) && void 0 !== fs ? fs : null,
        canvasMP: null === Bs ? null : Math.round(Bs.width * Bs.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === Bs ? null : MY
      }
    }

    function CE(ss) {
      var ds;
      console.info(`${HB} wasm memory at the session's end`, ss.details());
      const {
        wasmMainMiB: xs,
        wasmWorkersMiB: fs,
        peakStoredChunks: Bs
      } = ss.pageKillSnapshot(), Gs = navigator.deviceMemory;
      (0, Ld.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: xs,
        wasmWorkersMiB: fs,
        peakStoredChunks: Bs
      }, {
        client: "wasm",
        renderBackend: null !== (ds = (0, vJ.F)()) && void 0 !== ds ? ds : "none",
        os: (0, Hx.getOperatingSystem)(),
        deviceMemory: String(null !== Gs && void 0 !== Gs ? Gs : "unreported")
      })
    }

    function AE(ss, ds) {
      if (!ss.isStopped) try {
        ds()
      } catch (xs) {
        ss.crash(xx.A, xs)
      }
    }

    function zE() {
      return OG ??= xs.e(91).then((() => xs(57546))).catch((ss => {
        throw OG = null, ss
      })), OG
    }
    async function aE() {
      const {
        createWorldgenWorker: ss,
        worldgenWorkerReady: ds
      } = await zE();
      return await ds(), ss
    }

    function lE(ss) {
      var ds;
      null === (ds = OG) || void 0 === ds || ds.then(ss, (() => {}))
    }
    const oE = {
      joined: () => rY,
      halted: () => SX
    };

    function mE() {
      return performance.now() - Math.max(nG, MG) >= kB
    }

    function IE(ss) {
      const ds = document.hidden || tG ? "all" : "budget";
      tG = !0;
      const xs = XE(ss, !1, ds);
      var fs;
      xs && (cE(ss), null === (fs = eG) || void 0 === fs || fs.afterFrame());
      return xs
    }

    function QE(ss) {
      ss.isStopped || 0 === ss.rings.net.cursor || mE() && !IE(ss) || ss.rings.net.cursor > 0 && performance.now() - MG >= kB / 2 && function(ss) {
        hG ??= setTimeout((() => {
          hG = null, QE(ss)
        }), kB)
      }(ss)
    }

    function kE(ss, ds) {
      return async function(ss, ds, xs) {
        let {
          stop: fs,
          stillWanted: Bs,
          beforeReload: Gs
        } = xs;
        const Ys = await (0, Pf.n)(ss, {
          stillWanted: Bs,
          beforeReload: async () => {
            fs(), await Promise.all([(0, ux.flushCrashReports)(Nj.e), null === Gs || void 0 === Gs ? void 0 : Gs()])
          },
          reload: Nj.h
        });
        return Ys || ds(), Ys
      }(ss, ds, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: RE
      })
    }
    let PE = !1;

    function nE() {
      return PE = !0, async function(ss, ds, fs) {
        const {
          gamePackSource: Bs
        } = await xs.e(135).then((() => xs(44637)));
        await tr.packStep(ss, ((xs, Gs) => xs.packForGame(ss, Bs(ds), Gs, fs)), fs)
      }(...arguments)
    }

    function ME(ss) {
      ! function(ss, ds) {
        ss((ss => {
          null === ss || void 0 === ss || ss.subscribe((ss => {
            let {
              pack: xs,
              gameSource: fs
            } = ss;
            ds(null === fs || null === xs ? null : {
              pack: xs,
              source: "" === fs ? null : fs
            })
          }))
        }))
      }(Pr, ss)
    }
    let tE = !1,
      hE = null,
      DE = !1,
      sq = !1;

    function jq() {
      var ss;
      tE || (tE = !0, bj = (ss, ds) => (0, Fj.B)(ij.h.get().getCurrentLanguageCode(), ss, ds), TX("play", Ej), (0, Ks.o)(new Nq), Xs.gameBridge.attach(jj), Gq().catch((() => {})), (0, ks.t)((ss => {
        uj(ss.setTextHost)
      })), ss = fq, UY.add(ss), function(ss) {
        for (const ds of lG) ss(ds);
        oG.add(ss)
      }((ss => {
        xq(dq[ss])
      })))
    }
    const dq = {
      booted: Gs.i.INITIALISE_NOA,
      texturesIn: Gs.i.REGISTRATION,
      modelsIn: Gs.i.SETUP_LIFEFORMS
    };

    function xq(ss) {
      rs.k.EE("matchmakeAndPlayStepCompleted", {
        step: ss,
        totalSubSteps: 1
      })
    }

    function fq(ss) {
      if (!DE) return;
      const {
        gameNameWithVariation: ds,
        lobbyName: xs
      } = (0, Ks.d)();
      if (ss.code === fs.d.serverUpdating.code && !(0, Ks.j)()) return (new Nq).leaveLive(), void Bq(ds, xs);
      as.b.leftGame(ds, ss.code), rs.k.EE("unwantedLeftGame", {
        reason: Jq(ss),
        requiresRefresh: ss.requiresRefresh,
        canReconnect: null !== ss.reconnect,
        automaticallyReconnect: ss.reconnecting,
        canPlayAgain: ss.canPlayAgain,
        gameNameWithVariation: ds,
        lobbyName: xs
      }), (new Nq).leaveLive()
    }

    function Jq(ss) {
      return null !== ss.reasonKey ? {
        translationKey: ss.reasonKey
      } : "gameOrPluginKick" === ss.name ? (0, Hj.c)(ss.reason) : `You have disconnected from the server.\n${ss.reason}`
    }

    function Bq(ss, ds) {
      var fs;
      fs = (0, Es.w)(ss, ds), Promise.resolve().then((() => xs(1852))).then((ss => {
        let {
          navigatePreserveSearch: ds
        } = ss;
        ds(fs)
      })).catch((ss => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", ss), (0, Nj.g)(fs)
      }))
    }

    function Gq() {
      return hE ??= Promise.all([xs.e(92), xs.e(96), xs.e(93), xs.e(97), xs.e(94), xs.e(95), xs.e(116), xs.e(113), xs.e(334), xs.e(335), xs.e(226), xs.e(307), xs.e(255), xs.e(60)]).then((() => xs(44611))).then((ss => {
        try {
          ss.attachPlayGameSources()
        } catch (ds) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", ds),
            function(ss) {
              NG.then((ds => {
                null === ds || ds.isStopped || SX ? console.warn(`${HB} the play sources threw as they attached, after the client stopped`, ss) : SE({
                  site: yB,
                  error: ss,
                  header: null
                }, XG)
              }))
            }(ds), ds
        }
      }), (ss => {
        throw hE = null, new ks.d(ss)
      })), hE
    }
    async function Yq(ss, ds) {
      jq(), PE = !0, DE = !0;
      let xs = {
          place: ss.place,
          matchedAt: ss.matchedAt
        },
        Ys = ss.place.gameNameWithVariation;
      const Xs = (0, Ns.f)();
      let rs = null;
      const Es = await AX({
        matchmake: async () => {
          let ds = xs;
          if (xs = null, null === ds) {
            const xs = await ss.rematch();
            if (xs.isError()) throw rs = xs.asError().forward(), new Error(xs.asError().message);
            ds = {
              place: xs.getValue(),
              matchedAt: performance.now()
            }
          }
          Ys = ds.place.gameNameWithVariation, await (0, Vs.b)();
          return {
            target: await (0, Jj.h)(ss.userContext, ds.place, nr(), Xs),
            matchedAt: ds.matchedAt,
            freshMs: Jj.d
          }
        },
        pageReady: Gq,
        onFailure: (ss, ds) => {
          null === rs && function(ss, ds) {
            (0, ux.reportPageJoinFailure)(ss, XG, ds)
          }(ss, {
            sinceJoinStartMs: ds,
            game: Ys
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => ss.userContext.invalidateTrafficCode(),
        signal: ds
      });
      switch (Es.kind) {
        case "joined":
          if (Xs) {
            setTimeout((() => {
              Zs.ready()
            }), 0);
            const {
              game: ss
            } = Es;
            (0, Ns.o)((() => {
              ss.endJoinAd() && ((0, Ls.G)(), Zs.adEnded())
            }))
          }
          return sq || (sq = !0, (0, As.d)()), DE ? (xq(Gs.i.CONNECT_TO_GAME_SERVER), xq(Gs.i.SHADER_PACK), function() {
            var ss, ds;
            return null !== (ss = null === (ds = aG) || void 0 === ds ? void 0 : ds.runsInJoinedGame()) && void 0 !== ss && ss
          }() && (0, Cs.reportShaderPackSession)(ss.userContext, Ys).catch((ss => {
            console.error("Failed to report the shader pack session", ss)
          })), function() {
            const ss = function() {
              var ss, ds;
              return null !== (ss = null === (ds = aG) || void 0 === ds ? void 0 : ds.couldntRunInJoinedGame()) && void 0 !== ss ? ss : null
            }();
            null !== ss && (0, Cs.reportShaderPackCouldntRun)(ss)
          }(), Bs.c.value(void 0)) : qq("The server ended the game as it joined");
        case "failed":
          if (!Es.reloading) {
            if (null !== rs) return rs;
            if ((Es.error instanceof xj.o || Es.error instanceof xj.d) && Es.error.code === fs.d.serverUpdating.code) {
              if (ds.aborted) return qq("Left the game while it loaded");
              const {
                gameNameWithVariation: ss,
                lobbyName: xs
              } = (0, Ks.d)();
              return Bq(ss, xs), qq("The server is updating")
            }
            return Es.error instanceof qj.d ? Bs.c.errorWithCode(Es.error.messageKey, Gs.i.SHADER_PACK, {
              severity: "medium"
            }) : Bs.c.errorWithCode(function(ss) {
              if (ss instanceof xj.D || ss instanceof ms.i) return ss.message;
              if (Xq(ss)) return (0, dj.f)(ss.code, ss.serverText);
              return dj.b
            }(Es.error), Gs.i.CONNECT_TO_GAME_SERVER, {
              error: rq(Es.error) ? Es.error : void 0,
              severity: Eq(Es.error),
              gameServerUnreachable: (0, fj.b)(Es.error),
              joinFailure: (0, fj.d)(Es.error),
              rematch: (0, ls.b)(Es.error),
              gameRefused: (0, os.e)(Es.error)
            })
          }
          return qq("Reloading into the new build");
        case "stopped":
          return qq("The game client stopped, and shows why");
        case "Wj":
          return qq("Left the game while it loaded")
      }
    }

    function Xq(ss) {
      return ss instanceof xj.o || ss instanceof xj.d && "attach" !== ss.stage
    }

    function rq(ss) {
      return !(ss instanceof xj.D) && !Xq(ss) && void 0 === (0, fj.b)(ss)
    }

    function Eq(ss) {
      return Xq(ss) ? ss instanceof xj.d && (0, dj.d)(ss.code).requiresRefresh ? "medium" : "low" : rq(ss) || ss instanceof xj.D ? "medium" : "low"
    }

    function qq(ss) {
      return Bs.c.errorWithCode(ss, Gs.i.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Wj: !0
      })
    }
    class Nq {
      leave(ss) {
        if ((0, Is.d)()) {
          var ds, xs;
          if ((0, Ys.c)()) return;
          (0, ws.b)(!0 === (null === (ds = (0, Is.h)()) || void 0 === ds || null === (xs = ds.currentViewer) || void 0 === xs ? void 0 : xs.unsavedChanges), ss)
        } else this.leaveLive()
      }
      leaveLive() {
        var ss;
        PE && (null === (ss = nr()) || void 0 === ss || ss.endGamePack());
        if (!DE) return;
        DE = !1, (0, zs.e)();
        try {
          var ds;
          null === (ds = (0, ks.r)()) || void 0 === ds || ds.clearWasmCameraScreen()
        } catch (fs) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", fs)
        }
        const {
          gameNameWithVariation: xs
        } = (0, Ks.d)();
        try {
          sr()
        } finally {
          (0, Ks.s)({
            websocketUrl: null
          }), rs.k.EE("leaveGame", {
            gameNameWithVariation: xs
          }), (0, qs.W)()
        }
      }
      isReplay() {
        return (0, Is.d)()
      }
    }
  },
  44547: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      e: () => fs,
      f: () => Xs,
      h: () => Ys
    });
    const fs = 12e4,
      Bs = 3e4,
      Gs = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ss => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        })
      };

    function Ys(ss) {
      return `it sent no start within ${Math.round(ss)} ms`
    }
    class Xs {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Gs;
        this.timeoutMs = ss, this.onTimeout = ds, this.now = xs, this.visibility = fs, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = fs.listen((() => {
          this.onVisibility()
        })), fs.hidden() || this.next()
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
        const ds = Math.min(ss, 5e3);
        this.step = {
          at: this.now(),
          ms: ds
        }, this.arm(ds, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ss, ds) {
        this.timer = setTimeout((() => {
          this.timer = null, ds()
        }), ss)
      }
    }
  },
  43165: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs
    });
    var fs = xs(456),
      Bs = xs(755);
    const Gs = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      Ys = new Set(["creativeFlat", "skyGrid"]);

    function Xs(ss) {
      const ds = (0, fs.rc)(ss);
      return "greenville" === ds ? !(0, fs.mc)(ss) : "classic" !== ds ? Gs.has(ds) : !(0, Bs.l)(ss) && !Ys.has((0, fs.mc)(ss))
    }
  },
  40951: (ss, ds, xs) => {
    function fs(ss) {
      return "string" !== typeof ss || 2 !== ss.length && ":" !== ss[2] ? null : ss[0] + ss[1]
    }
    xs.d(ds, {
      D: () => rs,
      E: () => ps,
      G: () => is,
      b: () => Os,
      c: () => Hs,
      f: () => Ws,
      i: () => Us,
      k: () => ys,
      o: () => Xs,
      s: () => Ys,
      v: () => Gs,
      x: () => vs,
      z: () => cs
    });
    const Bs = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Gs(ss) {
      if (function(ss) {
          for (let ds = 0; ds < Bs.length; ds++)
            if (ss === Bs[ds]) return !0;
          return !1
        }(ss)) return !1;
      const ds = fs(ss);
      return "op" === ds || "ep" === ds || "wi" === ds || "pp" === ds || "fp:call" === ss || "fp:t" === ss
    }

    function Ys(ss) {
      return "fp" === fs(ss) && !Gs(ss)
    }

    function Xs(ss) {
      if ("string" !== typeof ss) return !1;
      return "o" === ss[0] && "p" === ss[1] && (2 === ss.length || ":" === ss[2]) || "fp:call" === ss || "2" === ss || "t" === ss || "a" === ss
    }

    function rs(ss, ds) {
      return `~${function(ss){return ss.length<2?ss:":"===ss[1]?ss[0]:ss[0]+ss[1]}(ds)}~${ss}`
    }
    const Es = 200;

    function qs(ss) {
      let ds = ss.length - 1;
      for (let xs = 0; xs < 2; xs++) {
        const xs = ds;
        for (; ds >= 0 && ss[ds] >= "0" && ss[ds] <= "9";) ds--;
        if (ds < 0 || ds === xs || ":" !== ss[ds]) return -1;
        ds--
      }
      return ds + 1
    }

    function Ns(ss) {
      return "unknown" === ss || qs(ss) >= 0
    }

    function Ks(ss, ds) {
      return ss[ds] >= "\ud800" && ss[ds] <= "\udbff" && ds + 1 < ss.length && ss[ds + 1] >= "\udc00" && ss[ds + 1] <= "\udfff" ? 2 : 1
    }

    function ws(ss, ds, xs) {
      return 2 === xs ? 4 : ss[ds] <= "\x7f" ? 1 : ss[ds] <= "\u07ff" ? 2 : 3
    }

    function Ls(ss, ds, xs) {
      let fs = 0;
      for (; fs < ds;) {
        const ds = Ks(ss, fs),
          Bs = ws(ss, fs, ds);
        if (Bs > xs) break;
        xs -= Bs, fs += ds
      }
      return fs
    }

    function Vs(ss, ds) {
      let xs = ds + 8;
      if (ds < ss.length && "-" === ss[ds]) xs = ds + 1;
      else
        for (let fs = ds; fs < xs; fs++)
          if (fs >= ss.length || !(ss[fs] >= "0" && ss[fs] <= "9" || ss[fs] >= "a" && ss[fs] <= "f")) return -1;
      return xs < ss.length && " " === ss[xs] ? xs + 1 : -1
    }

    function Fs(ss, ds) {
      const xs = Vs(ss, ds),
        fs = xs < 0 ? -1 : Vs(ss, xs);
      return fs < 0 ? null : {
        script: xs,
        where: fs
      }
    }

    function is(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof ss) return "t";
      const xs = Fs(ss, 0);
      if (null === xs || ss.length - xs.where > Es) return "t";
      let fs = "";
      for (let Es = xs.where; Es < ss.length; Es++) fs += ss[Es];
      if (!Ns(fs)) return "t";
      let Bs = 2;
      for (let Es = 0; Es < ss.length;) {
        const ds = Ks(ss, Es);
        Bs += ws(ss, Es, ds), Es += ds
      }
      if (Bs <= ds) return `t ${ss}`;
      const Gs = qs(ss),
        Ys = ds - 2 - (ss.length - Gs);
      if (Ys < xs.where) return "t";
      const Xs = Ls(ss, Gs, Ys);
      let rs = "t ";
      for (let Es = 0; Es < Xs; Es++) rs += ss[Es];
      for (let Es = Gs; Es < ss.length; Es++) rs += ss[Es];
      return rs
    }
    const Os = 62;

    function ps(ss) {
      let ds = "so:";
      const xs = Ls(ss, ss.length, Os - ds.length);
      for (let fs = 0; fs < xs; fs++) ds += ss[fs];
      return ds
    }
    const us = "BABYLON ",
      gs = "DECODE ",
      es = "BABYLON@ ",
      Rs = "BABYLON~ ",
      Ss = "BABYLON~@ ",
      bs = "BABYLON+ ";

    function Ws(ss) {
      return ps(us + ss)
    }

    function cs(ss) {
      return ps(Rs + ss)
    }

    function Hs(ss, ds) {
      return ps(es + ss + " " + ds)
    }

    function vs(ss, ds) {
      return ps(Ss + ss + " " + ds)
    }

    function Us(ss) {
      return ps(gs + ss)
    }
    const Ts = ["1", "2+", "10+", "100+", "1000+"];

    function ys(ss, ds) {
      return ps(bs + ss + " " + function(ss) {
        return Ts[ss >= 1e3 ? 4 : ss >= 100 ? 3 : ss >= 10 ? 2 : ss >= 2 ? 1 : 0]
      }(ds))
    }
  },
  44485: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    const fs = {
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
  42050: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(2822);
    const Bs = ["none", "idle", "now"];

    function Gs() {
      const ss = () => (0, fs.B)();
      return {
        memoryBytes: () => (0, fs.v)().buffer.byteLength,
        reserveUpFront: ds => ss().nE(ds),
        reserveAhead: ds => ss().PE(ds),
        setCeiling: ds => {
          ss().ME(ds)
        },
        lowWater: () => Bs[ss().kE()] ?? "none",
        stats: () => function(ss) {
          const ds = new Uint32Array((0, fs.v)().buffer, ss, 17),
            xs = ss => ds[ss] ?? 0,
            Bs = ss => ({
              upFront: xs(ss),
              ahead: xs(ss + 1),
              onDemandInFrame: xs(ss + 2),
              onDemand: xs(ss + 3)
            });
          return {
            memoryBytes: xs(0),
            initialBytes: xs(1),
            liveBytes: xs(2),
            peakLiveBytes: xs(3),
            headroomBytes: xs(4),
            unusedBytes: xs(5),
            ceilingBytes: xs(6),
            reservesRefused: xs(7),
            grows: Bs(8),
            grownBytes: Bs(12),
            allocationsRefused: xs(16)
          }
        }(ss().tE()),
        takeBallast: () => ss().hE(),
        takePressure: () => ss().DE()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);