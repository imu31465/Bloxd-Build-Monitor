export const id = 83;
export const ids = [83];
export const modules = {
  43010: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks,
      g: () => os
    });
    const ks = "The world isn't loaded, so no blocks can be seen.",
      os = "The world isn't loaded, so nothing in it can be seen."
  },
  6490: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ps
    });
    var ks = ts(12),
      os = ts(14),
      Es = ts(1528),
      Ps = ts(4391);
    const Os = 3e4,
      zs = 1e3;

    function hs() {
      return "visible" === document.visibilityState && "inGame" === ks.c.get("gameState") && (0, Es.w)()
    }

    function ps(ss, Cs) {
      (0, Ps.s)() || function(ss, Cs, ts) {
        let ks = 0;
        const os = setInterval((() => {
          Cs() && (ks += zs, ks >= ss && (clearInterval(os), ts()))
        }), zs)
      }(Os, hs, (() => {
        Cs().then((() => {
          ss(`saved for the player after ${Os/1e3} s of play`), (0, Ps.I)(), os.j.vx("chat", {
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
  36330: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return 0 === ss.length ? 0 : ss[Math.min(ss.length - 1, Math.floor(Cs * ss.length))]
    }

    function os(ss) {
      return ss.toFixed(1)
    }
    ts.d(Cs, {
      d: () => os,
      e: () => ks
    })
  },
  41027: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => hs,
      i: () => ps,
      m: () => As,
      q: () => Xs,
      s: () => ws
    });
    var ks = ts(6490),
      os = ts(36330),
      Es = ts(4391);
    const Ps = 20,
      Os = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];

    function zs(ss) {
      return [...ss].sort(((ss, Cs) => ss - Cs))
    }
    const hs = [];

    function ps(ss, Cs, ts) {
      return `${ss},${Cs},${ts}`
    }
    class xs {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(ss, Cs) {
        var ts;
        const ks = null !== (ts = this.pending.get(ss)) && void 0 !== ts ? ts : [];
        ks.push({
          editAt: Cs,
          meshJobId: 0
        }), this.pending.set(ss, ks)
      }
      frame(ss) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, ss - this.lastFrameAt)), this.lastFrameAt = ss, this.frames++, ss - this.windowStart >= 1e3 && this.summarise(ss)
      }
      sent(ss, Cs, ts, ks, os, Es, Ps) {
        this.jobs.set(Cs, {
          sentAt: Ps,
          receivedAt: 0,
          ahead: ts,
          inFlight: ks,
          capacity: os,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, ts), this.maxCapacity = Math.max(this.maxCapacity, os);
        for (const zs of null !== (Os = this.pending.get(ss)) && void 0 !== Os ? Os : []) {
          var Os;
          Es.includes(zs.meshJobId) || (zs.meshJobId = Cs)
        }
      }
      received(ss, Cs, ts) {
        const ks = this.jobs.get(ss);
        void 0 !== ks && (this.roundTrips.push(ts - ks.sentAt), ks.receivedAt = ts, ks.jobMs = Cs)
      }
      failed(ss) {
        this.jobs.delete(ss)
      }
      reassign(ss, Cs, ts) {
        this.jobs.delete(Cs);
        for (const os of null !== (ks = this.pending.get(ss)) && void 0 !== ks ? ks : []) {
          var ks;
          os.meshJobId === Cs && (os.meshJobId = ts)
        }
      }
      applied(ss, Cs, ts) {
        const ks = this.jobs.get(Cs);
        this.jobs.delete(Cs), void 0 !== ks && this.show(ss, ks, ts, (ss => ss.meshJobId === Cs))
      }
      emptied(ss, Cs) {
        const ts = {
          sentAt: Cs,
          receivedAt: Cs,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(ss, ts, Cs, (() => !0))
      }
      show(ss, Cs, ts, ks) {
        const os = this.pending.get(ss);
        if (!os) return;
        const Es = os.filter((os => !ks(os) || (this.record(ss, os.editAt, Cs, ts), !1)));
        Es.length > 0 ? this.pending.set(ss, Es) : this.pending.delete(ss)
      }
      Rx(ss) {
        this.reported += ss, this === qs && this.reported >= Ps && null !== fs && (fs(), fs = null)
      }
      record(ss, Cs, ts, ks) {
        const os = {
          totalMs: ks - Cs,
          slotMs: ts.sentAt - Cs,
          workerMs: ts.receivedAt - ts.sentAt,
          applyMs: ks - ts.receivedAt,
          ahead: ts.ahead,
          inFlight: ts.inFlight,
          capacity: ts.capacity,
          jobMs: ts.jobMs
        };
        if (this.edits[this.nextEdit] = os, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(os.totalMs), this.Rx(1), os.totalMs < 100 || ++this.outliers > 5) return;
        const Ps = ss => Math.round(ss);
        (0, Es.k)("remesh", `slow edit (${ss}) shown in ${Ps(os.totalMs)} ms: slot ${Ps(os.slotMs)}, worker ${Ps(os.workerMs)} (${os.ahead} ahead, ${os.inFlight}/${os.capacity} in flight; job ${Ps(os.jobMs)}), apply ${Ps(os.applyMs)}`)
      }
      summarise(ss) {
        const Cs = (ss - this.windowStart) / 1e3;
        for (const [ts, ks] of this.pending) {
          const Cs = ks.filter((Cs => ss - Cs.editAt <= 1e4));
          this.gaveUp += ks.length - Cs.length, this.Rx(ks.length - Cs.length), Cs.length > 0 ? this.pending.set(ts, Cs) : this.pending.delete(ts)
        }
        for (const [ts, ks] of this.jobs) ss - ks.sentAt > (ks.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(ts);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const ss = zs(this.roundTrips),
            ts = zs(this.windowEdits),
            ks = Math.max(0, this.outliers - 5);
          (0, Es.k)("remesh", `${Math.round(this.frames/Cs)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,os.e)(ss,.5))} max ${Math.round((0,os.e)(ss,1))} ms | ${ts.length} edits shown, p50 ${Math.round((0,os.e)(ts,.5))} max ${Math.round((0,os.e)(ts,1))} ms${ks>0?`, ${ks} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = ss, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const ss = Os.map((ss => {
          const Cs = zs(this.edits.map((Cs => Cs[ss])));
          return `${ss}: p50 ${Math.round((0,os.e)(Cs,.5))} p90 ${Math.round((0,os.e)(Cs,.9))} max ${Math.round((0,os.e)(Cs,1))}`
        }));
        return [`${this.edits.length} edits`, ...ss].join("\n")
      }
      dump() {
        const ss = this.edits.map((ss => Os.map((Cs => Math.round(10 * ss[Cs]) / 10)).join(",")));
        return [this.stats(), Os.join(","), ...ss].join("\n")
      }
    }
    class Ds {
      constructor(ss, Cs) {
        this.log = ss, this.mD = Cs
      }
      edit(ss, Cs, ts) {
        const [ks, os, Es] = this.mD.OD.iPs(ss, Cs, ts), Ps = this.mD.OD.IH.YH(ks, os, Es);
        Ps && Ps.QH && this.log.edit(ps(ks, os, Es), performance.now())
      }
      sent(ss, Cs, ts, ks, os) {
        this.log.sent(ps(ss.i, ss.j, ss.k), Cs, ts, ks, os, hs, performance.now())
      }
      received(ss) {
        this.log.received(ss.meshJobId, ss.jobMs, performance.now())
      }
      failed(ss) {
        this.log.failed(ss)
      }
      applied(ss, Cs) {
        this.log.applied(ps(ss.i, ss.j, ss.k), Cs, performance.now())
      }
    }
    let qs = null,
      fs = null,
      Hs = !1,
      Ts = null;

    function Ms() {
      return new Promise((ss => {
        null !== qs && qs.reported >= Ps ? ss() : fs = ss
      }))
    }

    function ws() {
      const ss = new xs;
      return qs = ss, (0, Es.g)("remesh", (() => ss.dump())), (0, Es.b)("remeshStats", (() => {
        console.log(ss.stats())
      })), Hs || (Hs = !0, (0, ks.c)((ss => {
        (0, Es.k)("remesh", ss)
      }), Ms)), ss
    }

    function Xs(ss) {
      const Cs = ws();
      Ts = new Ds(Cs, ss), ss.uB.meshProbe = Ts, ss.on("beforeRender", (() => {
        Cs.frame(performance.now())
      }))
    }

    function As(ss, Cs, ts) {
      var ks;
      null === (ks = Ts) || void 0 === ks || ks.edit(ss, Cs, ts)
    }
  },
  36610: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es
    });
    const ks = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      os = {
        ...ks,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Es = {
        player: ks,
        store: os,
        showcase: {
          ...os,
          target: [0, 1.9, 0]
        }
      }
  },
  36368: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks
    });
    const ks = new Set(["chunkBorders"])
  },
  39865: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      e: () => ks
    });
    const ks = 3,
      os = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  36605: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os.d,
      d: () => Es,
      e: () => hs
    });
    var ks = ts(1902),
      os = ts(36610);

    function Es(ss) {
      var Cs;
      return {
        ...os.d.store,
        yaw: os.d.store.yaw + (null !== (Cs = ks.d[ss].previewYaw) && void 0 !== Cs ? Cs : 0)
      }
    }

    function Ps(ss, Cs) {
      ss instanceof Promise ? ss.then(Cs).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Cs(ss)
    }
    class Os {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Ps(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Cs;
        this.view = ss, null === (Cs = this.opened) || void 0 === Cs || Cs.show(ss)
      }
      resize(ss, Cs) {
        var ts;
        this.size = {
          width: ss,
          height: Cs
        }, null === (ts = this.opened) || void 0 === ts || ts.resize(ss, Cs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class zs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Ps(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Cs) {
        var ts;
        null === (ts = this.opened) || void 0 === ts || ts.setCosmetic(ss, Cs)
      }
      setNametag(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.setNametag(ss)
      }
      playEmote(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.playEmote(ss)
      }
      setOrbit(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Cs;
        await this.ready, await (null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.untilDrawn(ss))
      }
      resize() {
        for (var ss, Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        this.size = ts, null === (ss = this.opened) || void 0 === ss || ss.resize(...ts)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const hs = new class {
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
        return new Os(this.current().openMob(ss))
      }
      openPet(ss) {
        return new Os(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new Os(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Cs) {
        return new zs(this.current().openCharacter(ss, Cs))
      }
    }
  },
  42410: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      reportShaderPackCouldntRun: () => xs,
      reportShaderPackFailedInGame: () => Ds,
      reportShaderPackSession: () => qs
    });
    var ks = ts(692),
      os = ts(818),
      Es = ts(1813),
      Ps = ts(2126),
      Os = ts(1824),
      zs = ts(39560),
      hs = ts(1016),
      ps = ts(4537);

    function xs(ss) {
      (0, Ps.reportClientError)("matchmake_failed", ss, ks.j[ks.j.SHADER_PACK])
    }

    function Ds() {
      xs("shaderPack:failedToCompile"), ps.shaderPackPage.loadActive().then((async ss => {
        if (null !== ss && void 0 !== ss && ss.presetCopy) {
          const {
            turnOffFailedPreset: Cs
          } = await ts.e(157).then((() => ts(8587)));
          await Cs(ss.presetCopy)
        }
      })).catch((ss => {
        console.error("Failed to turn off the shader pack preset", ss)
      }))
    }
    async function qs(ss, Cs) {
      var ts;
      const ks = null === (ts = await ps.shaderPackPage.preload()) || void 0 === ts ? void 0 : ts.listing,
        Ps = (0, zs.e)();
      ks && null !== Ps && await Os.e.reportShaderPackSession(ss, {
        packId: ks.packId,
        sourceHash: ks.sourceHash,
        game: (0, Es.c)(Cs, os.D, "other"),
        playSessionId: Ps,
        visitSessionId: (0, hs.getVisitSessionId)()
      })
    }
  },
  36431: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(1544);

    function os() {
      var ss, Cs;
      return null !== (ss = null === (Cs = screen.orientation) || void 0 === Cs ? void 0 : Cs.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Es = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && os() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = os(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, ks.mH)(new Error("Game view size held for 60 s"))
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
        let Cs = !1;
        return () => {
          if (Cs && this.isHeld()) return null;
          const ts = ss();
          return Cs ||= null !== ts, ts
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  11203: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      h: () => os
    });
    let ks = Promise.resolve();

    function os(ss) {
      ks = ss
    }

    function Es() {
      return ks
    }
  },
  39533: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      g: () => Es
    });
    const ks = 2;

    function os(ss) {
      var Cs;
      return !0 !== (null === ss || void 0 === ss ? void 0 : ss.saveData) && !/2g$/.test(null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.effectiveType) && void 0 !== Cs ? Cs : "")
    }

    function Es() {
      return os(navigator.connection)
    }

    function Ps() {
      return ss = navigator.connection, Cs = navigator.hardwareConcurrency, void 0 !== ss && os(ss) && "cellular" !== ss.type && void 0 !== Cs && Cs > 0 && Cs <= ks;
      var ss, Cs
    }
  },
  44378: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os,
      h: () => hs,
      k: () => zs
    });
    var ks = ts(2097);
    const os = 33177600,
      Es = 3e4;
    let Ps = !1;

    function Os(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Os = 1,
        type: zs = "image/png",
        quality: hs
      } = ks;
      return ss.Nx() ? Ps ? Promise.reject(new Error("A screenshot is already being taken")) : (Ps = !0, new Promise(((ks, ps) => {
        let xs, Ds = 2,
          qs = null;
        const fs = () => {
          var Cs;
          Ps = !1, null === (Cs = qs) || void 0 === Cs || Cs(), clearTimeout(xs);
          try {
            ss.restoreSize()
          } catch (ts) {
            console.error("A screenshot couldn't size the canvas back", ts)
          }
        };
        xs = setTimeout((() => {
          fs(), ps(new Error("No frame was drawn to capture"))
        }), Es);
        try {
          const ks = function(ss, Cs, ts) {
            const ks = Math.max(1, ss),
              Es = Math.max(1, Cs),
              Ps = Math.min(1, ts / Math.max(ks, Es), Math.sqrt(os / (ks * Es)));
            return {
              width: Math.max(1, Math.floor(ks * Ps)),
              height: Math.max(1, Math.floor(Es * Ps))
            }
          }(Cs, ts, ss.maxTextureSize);
          ss.resize(ks.width, ks.height, Os * ks.width / Math.max(1, Cs))
        } catch (Hs) {
          return fs(), void ps(Hs)
        }
        qs = ss.onFrameDrawn((() => {
          if (Ds--, Ds > 0) return;
          const {
            canvas: Cs
          } = ss, ts = {
            width: Cs.width,
            height: Cs.height
          };
          try {
            "toBlob" in Cs ? Cs.toBlob((ss => {
              ss ? ks({
                blob: ss,
                ...ts
              }) : ps(new Error("The canvas gave no image"))
            }), zs, hs) : Cs.convertToBlob({
              type: zs,
              quality: hs
            }).then((ss => {
              ks({
                blob: ss,
                ...ts
              })
            }), ps)
          } catch (Hs) {
            ps(Hs)
          } finally {
            fs()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function zs(ss) {
      return ss.Nx() ? new Promise(((Cs, ts) => {
        let ks;
        const os = ss.onFrameDrawn((() => {
          os(), clearTimeout(ks), createImageBitmap(ss.canvas).then(Cs, ts)
        }));
        ks = setTimeout((() => {
          os(), ts(new Error("No frame was drawn to take"))
        }), Es)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function hs(ss, Cs, ts) {
      try {
        const os = await Os(ss, Cs, ts);
        (0, ks.c)(os.blob, `bloxd-screenshot-${os.width}x${os.height}-${Date.now()}.png`)
      } catch (os) {
        console.error("Error taking screenshot:", os)
      }
    }
  },
  40771: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    const ks = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  42363: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps
    });
    var ks = ts(392),
      os = ts(763),
      Es = ts(21);

    function Ps() {
      Es.i.setItem(ks.Qb, Es.i.getItem(ks.Qb) + 1), (0, os.is99NightsCrazyGamesBundle)() && Es.i.setItem(ks.Ob, Es.i.getItem(ks.Ob) + 1)
    }
  },
  36394: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      e: () => os
    });
    let ks = null;

    function os() {
      ks = performance.now()
    }

    function Es() {
      return ks
    }
  },
  44208: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => zs
    });
    var ks = ts(43010),
      os = ts(39865);

    function Es(ss) {
      return {
        current: () => ss,
        watch: () => () => {}
      }
    }

    function Ps() {}
    const Os = Object.freeze([0, 0, 0]),
      zs = {
        states: {
          health: Es({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Es({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Es({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Es({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Es({}),
          creativeVisibility: Es({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Es(null),
          heldItemAim: Es({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Es(!1),
          gliderBoostFuel: Es(0),
          flight: Es({
            canFly: !1,
            flying: !1
          }),
          crafting: Es({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Es({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Es({}),
          fullInventory: Es(!1),
          crosshairTarget: Es({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Es(!0),
          freeCamera: Es({
            allowed: !1,
            movesFly: !1
          }),
          replay: Es(null),
          replayEdits: Es(null),
          replayRecorder: Es(os.b),
          replayVideoExporting: Es(!1)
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
          selectHotbarSlot: Ps,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Ps,
          setInventoryOpen: Ps,
          changeIronChestPasskey: Ps,
          dragReplayCamera: Ps,
          applyTemporaryThirdPerson: Ps,
          holdEmoteWheel: Ps,
          recordFlyingMiddleText: Ps,
          focusCrafting: Ps,
          craftRecipe: () => ({
            kO: 0,
            Kz: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Ps,
          setShopOpen: Ps,
          buyShopItem: Ps,
          saveBedwarsQuickBuy: Ps,
          lobbyManage: Ps,
          sendChatMessage: () => !1,
          ignorePlayer: Ps,
          reportPlayer: Ps,
          reportWorldCodeChat: Ps,
          requestDiscordReportKey: Ps,
          reportLobbyOrGame: Ps,
          playEmote: Ps,
          updateMyCosmetic: Ps,
          writeOnBoard: Ps,
          writeBook: Ps,
          writeNameTag: Ps,
          setCustomLobbyBlock: Ps,
          openIronChest: Ps,
          sendCodeCollab: Ps,
          clickCodeBlock: Ps,
          bindCustomButtonKeys: Ps,
          pressCustomButton: Ps,
          moveReplayFreecam: Ps,
          holdReplayFreecamVertical: Ps,
          respawn: Ps,
          wakeUp: Ps,
          requestLeaderboard: Ps,
          completeTask: Ps,
          setServerCookie: Ps,
          achievementRequest: Ps,
          answerUiRequest: Ps,
          chooseRewardedAd: Ps,
          setCameraZoom: Ps,
          setFreeCameraMovesFly: Ps,
          setBlockHighlight: Ps,
          setCrosshairInteractPrompt: Ps,
          setLookSensitivity: Ps,
          replayAction: Ps,
          setReplayPlaying: Ps,
          seekReplay: Ps,
          setReplayCameraMode: Ps,
          syncReplayCameraMode: Ps,
          setReplayCameraKeyframe: Ps,
          moveReplayCameraKeyframe: Ps,
          deleteReplayCameraKeyframes: Ps,
          setReplayPlaybackMark: Ps,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Ps,
          exportReplayVideo: Ps,
          toggleRecording: Ps,
          saveClip: Ps,
          setRecorderPrefs: Ps,
          setReplayViewerOpen: Ps
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => ks.c,
          worldCodeAiGameState: () => ks.g
        },
        lookups: {
          localPos: () => Os,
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
  44213: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      e: () => Es,
      h: () => os
    });
    let ks = null;

    function os(ss) {
      ks = ss
    }

    function Es(ss) {
      ks === ss && (ks = null)
    }

    function Ps() {
      var ss;
      null === (ss = ks) || void 0 === ss || ss()
    }
  },
  39678: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      h: () => Ds,
      l: () => Ms,
      m: () => hs
    });
    var ks = ts(12),
      os = ts(3811),
      Es = ts(3816),
      Ps = ts(3821),
      Os = ts(3959),
      zs = ts(14);

    function hs(ss, Cs) {
      return (!(0, Ps.c)() || 0 === ss && 0 === Cs) && (0, Es.A)(os.e.Joystick, 0, ss, Cs, 0)
    }
    const ps = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function xs(ss) {
      return ss.classList.contains("TouchKeyHit") && qs() ? null : ss.firstElementChild
    }

    function Ds(ss) {
      return ss.classList.contains("TouchKeyHit") && !ss.classList.contains("CanvasZone") ? {
        whole: !qs(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: fs(xs(ss))
      }
    }

    function qs() {
      return document.documentElement.classList.contains(Os.m)
    }

    function fs(ss) {
      return !(ss instanceof HTMLElement) || ss.offsetWidth <= 0 || ss.offsetHeight <= 0 ? null : {
        width: ss.offsetWidth,
        height: ss.offsetHeight
      }
    }

    function Hs(ss, Cs) {
      const ts = ss => Math.min(65535, Math.round(4 * ss));
      return (ts(ss) | ts(Cs) << 16) >>> 0
    }

    function Ts(ss) {
      return {
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2,
        radius: Math.min(ss.width, ss.height) / 2
      }
    }
    const Ms = new class {
      constructor(ss) {
        this.write = ss, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Cs ? this.elements.set(ss, {
          element: Cs,
          hidden: ts
        }) : this.elements.delete(ss), this.measureOne(ss)
      }
      measure() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ss.left, this.canvasTop = ss.top;
        for (const Cs of this.elements.keys()) this.measureOne(Cs)
      }
      hitZone(ss, Cs) {
        let ts = null,
          ks = 1;
        for (const os of this.elements.keys()) {
          const Es = this.shown(os);
          if (!Es) continue;
          const {
            rect: Ps,
            element: Os
          } = Es, zs = Ts(Ps), hs = Math.max(0, Ps.width / 2 - zs.radius), ps = Math.max(0, Ps.height / 2 - zs.radius), Ds = Math.max(0, Math.abs(ss - zs.x) - hs), qs = Math.max(0, Math.abs(Cs - zs.y) - ps), Hs = Os.firstElementChild;
          let Ms = Math.hypot(Ds, qs) / zs.radius;
          const ws = fs(xs(Os));
          ws && (Ms = Math.min(Ms, Math.max(2 * Math.abs(ss - zs.x) / ws.width, 2 * Math.abs(Cs - zs.y) / ws.height))), Ms < ks && (ts = {
            code: os,
            element: Os,
            key: Hs,
            ...zs
          }, ks = Ms)
        }
        return ts
      }
      measureOne(ss) {
        const Cs = this.shown(ss);
        if (!Cs) return void this.write(os.e.TouchZone, ss, 0, 0, 0);
        const {
          rect: ts,
          element: ks
        } = Cs, Es = Ts(ts);
        this.write(os.e.TouchZone, ss, Es.x - this.canvasLeft, Es.y - this.canvasTop, Hs(ts.width, ts.height));
        const Ps = fs(xs(ks));
        this.write(os.e.TouchZone, 256 | ss, 0, 0, Ps ? Hs(Ps.width, Ps.height) : 0)
      }
      shown(ss) {
        const Cs = this.elements.get(ss),
          ts = ks.c.get("worldPanelHud");
        if (!Cs || Cs.hidden || "none" === ts) return null;
        const os = Cs.element.getBoundingClientRect();
        return os.width <= 0 || os.height <= 0 ? null : {
          rect: os,
          element: Cs.element
        }
      }
    }(Es.A);
    (0, zs.l)(Os.g, (() => {
      Ms.measure()
    }))
  },
  44264: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => zs,
      f: () => hs
    });
    var ks = ts(44270),
      os = ts(42224),
      Es = ts(39553),
      Ps = ts(39042),
      Os = ts(39163);
    const zs = ks.c.timeForPlayerToConnect - 1e4;
    async function hs(ss, Cs, ts, ks) {
      let zs;
      try {
        zs = await ss.getTrafficCode()
      } catch (fs) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", fs), new Os.J(fs)
      }
      const {
        gameNameWithVariation: hs,
        lobbyName: ps
      } = Cs, xs = () => {
        const Cs = (0, Es.g)(ss, hs, ps, zs, (ss => {
          var Cs;
          return null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.isUsingCustomGameTexturePack(ss)) && void 0 !== Cs && Cs
        }));
        Cs.joinOptions.wasmClient = !0;
        const os = (0, Ps.C)();
        return null !== os && (Cs.joinOptions.renderBackend = os), Cs.joinOptions.joinAdHold = ks, Cs
      }, {
        roomName: Ds,
        joinOptions: qs
      } = xs();
      return {
        endpoint: Cs.endpoint,
        roomName: Ds,
        joinOptions: qs,
        session: {
          gameNameWithVariation: hs,
          lobbyName: ps,
          playerDbId: ss.whamm
        },
        optionsAfterRefusal: async Cs => await (0, os.e)(ss, Cs) ? xs().joinOptions : null
      }
    }
  },
  6932: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return Ps(ss, Cs)
    }

    function os(ss, Cs) {
      return Ps(Es(ss), Es(Cs))
    }

    function Es(ss) {
      var Cs, ts, ks, os, Es;
      return {
        textureOverrides: null !== (Cs = ss.textureOverrides) && void 0 !== Cs ? Cs : {},
        modelOverrides: null !== (ts = ss.modelOverrides) && void 0 !== ts ? ts : {},
        skyBoxes: null !== (ks = ss.skyBoxes) && void 0 !== ks ? ks : {},
        customCss: null !== (os = ss.customCss) && void 0 !== os ? os : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Es = ss.animations) && void 0 !== Es ? Es : {}
      }
    }

    function Ps(ss, Cs) {
      if (ss === Cs) return !0;
      if ("object" !== typeof ss || "object" !== typeof Cs || null === ss || null === Cs || Array.isArray(ss) !== Array.isArray(Cs)) return !1;
      const ts = ss,
        ks = Cs,
        os = Object.keys(ts);
      return os.length === Object.keys(ks).length && os.every((ss => Object.prototype.hasOwnProperty.call(ks, ss) && Ps(ts[ss], ks[ss])))
    }
    ts.d(Cs, {
      c: () => os,
      e: () => ks
    })
  },
  44309: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => us,
      c: () => As,
      g: () => Hs,
      k: () => fs
    });
    var ks = ts(2202),
      os = ts(1444),
      Es = ts(42215),
      Ps = ts(8403),
      Os = ts(39182),
      zs = ts(39163);
    const hs = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      ps = 3,
      xs = [500, 1500];

    function Ds(ss) {
      const Cs = new URL(ss);
      return {
        secure: "https:" === Cs.protocol || "wss:" === Cs.protocol,
        host: Cs.host,
        pathname: Cs.pathname.replace(/\/+$/, ""),
        search: Cs.searchParams.toString()
      }
    }

    function qs(ss, Cs, ts) {
      const {
        secure: ks,
        host: os,
        pathname: Es,
        search: Ps
      } = Ds(ss);
      return `${ks?"https":"http"}://${os}${Es}/matchmake/${Cs}/${encodeURIComponent(ts)}${Ps?`?${Ps}`:""}`
    }

    function fs(ss, Cs) {
      var ts;
      const ks = null !== (ts = Cs.protocol) && void 0 !== ts ? ts : "ws";
      if ("ws" !== ks) throw new Error(`seat reservation asks for the ${ks} transport`);
      const {
        secure: os,
        host: Es,
        pathname: Ps,
        search: Os
      } = Ds(ss), zs = new URLSearchParams(Os);
      zs.append("sessionId", Cs.sessionId), Cs.reconnectionToken && zs.append("reconnectionToken", Cs.reconnectionToken);
      return `${os?"wss":"ws"}://${Cs.room.publicAddress||`${Es}${Ps}`}/${Cs.room.processId}/${Cs.room.roomId}?${zs.toString()}`
    }
    async function Hs(ss, Cs, ts) {
      var Os;
      let hs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ds = null !== (Os = hs.sleep) && void 0 !== Os ? Os : ks.e,
        fs = new os.e(hs.signal),
        Hs = new Ps.c((() => {
          (0, os.k)(fs.controller, new Ps.d("seat"))
        })),
        {
          signal: Xs
        } = fs;
      try {
        const ks = await (0, Es.i)((() => async function(ss, Cs, ts, ks) {
          var Es;
          const {
            signal: Ps,
            sleep: Os
          } = ks, hs = qs(ss, "joinOrCreate", Cs), Ds = JSON.stringify(ts);
          let fs = null;
          for (let qs = 0; qs < ps; qs++) {
            var Hs;
            if (qs > 0) await Os(null !== (Hs = xs[qs - 1]) && void 0 !== Hs ? Hs : 1500, Ps);
            let ss;
            (0, os.x)(Ps);
            try {
              ss = await Ms(hs, Ds, ks)
            } catch (Xs) {
              (0, os.x)(Ps), fs = Ts(Xs);
              continue
            }
            const {
              response: Cs,
              answer: ts,
              refusal: Es,
              lost: ps
            } = ss;
            if (null === ps) {
              if (null !== Es) throw ws(Es, ts);
              if (Cs.ok && null !== ts && ns(ts)) return ts;
              fs = new zs.F(`seat request answered HTTP ${Cs.status}${null===ts?" without JSON":" without a seat"}`, !1, void 0, Cs.status)
            } else fs = Ts(ps.error)
          }
          throw null !== (Es = fs) && void 0 !== Es ? Es : new zs.F("seat request made no attempt", !1)
        }(ss, Cs, ts, {
          ...hs,
          signal: Xs,
          sleep: Ds
        })), Xs, Ds);
        return Hs.answered(), ks
      } finally {
        Hs.stop(), fs.unfollow()
      }
    }

    function Ts(ss) {
      return new zs.F(ss instanceof Error ? ss.message : String(ss), !0, ss)
    }
    async function Ms(ss, Cs, ts) {
      var ks;
      const {
        signal: Es
      } = ts, Ps = null !== (ks = ts.fetch) && void 0 !== ks ? ks : fetch, Os = await Ps(ss, {
        method: "POST",
        headers: {
          ...hs,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: Cs,
        credentials: "include",
        signal: Es
      }), {
        answer: zs,
        lost: ps
      } = await async function(ss) {
        try {
          const Cs = await ss.json();
          return {
            answer: "object" === typeof Cs && null !== Cs ? Cs : null,
            lost: null
          }
        } catch (Cs) {
          return {
            answer: null,
            lost: Cs instanceof SyntaxError ? null : {
              error: Cs
            }
          }
        }
      }(Os), xs = null !== zs && "string" === typeof zs.error ? zs.error : null;
      var Ds;
      null !== xs && (null === (Ds = ts.onRefusal) || void 0 === Ds || Ds.call(ts));
      return (0, os.x)(Es), {
        response: Os,
        answer: zs,
        refusal: xs,
        lost: ps
      }
    }

    function ws(ss, Cs) {
      return new zs.t(ss, "number" === typeof(null === Cs || void 0 === Cs ? void 0 : Cs.code) ? Cs.code : 0, (0, Os.e)(ss).text)
    }
    class Xs extends Error {
      constructor(ss, Cs) {
        super(ss), this.code = Cs, this.name = "SeatHttpError"
      }
    }
    async function As(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: os,
        answer: Es,
        refusal: Ps,
        lost: Os
      } = await Ms(qs(ss, "reconnect", Cs), JSON.stringify({
        reconnectionToken: ts
      }), ks);
      if (null !== Os) throw Os.error;
      if (!os.ok) {
        const ss = null !== Es && "number" === typeof Es.code && 0 !== Es.code ? Es.code : os.status;
        throw new Xs(`the seat's reconnect was refused: ${null!==Ps&&void 0!==Ps?Ps:`HTTP ${os.status}`}`, ss)
      }
      if (null !== Ps) throw ws(Ps, Es);
      if (null === Es || !ns(Es)) throw new Error("the seat's reconnect answered " + (null === Es ? "without JSON" : "without a seat"));
      return {
        ...Es,
        reconnectionToken: ts
      }
    }
    const Ss = 10;

    function us(ss) {
      if (ss.byteLength < 2 || ss[0] !== Ss) return null;
      const Cs = 2 + ss[1];
      return Cs > ss.byteLength ? null : (new TextDecoder).decode(ss.subarray(2, Cs))
    }

    function ns(ss) {
      const Cs = ss.room;
      return "string" === typeof ss.sessionId && "object" === typeof Cs && null !== Cs && "string" === typeof Cs.roomId && "string" === typeof Cs.processId && "string" === typeof Cs.name
    }
  },
  6929: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      g: () => Os
    });
    var ks = ts(2730),
      os = ts(6932);
    let Es = null;

    function Ps(ss) {
      Es = {
        pack: ss.metaData.id === ks.c ? null : ss
      }
    }

    function Os(ss) {
      return !(null === Es || !(0, os.e)(Es.pack, ss)) && (Es = null, !0)
    }
  },
  40799: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ls,
      f: () => Vs,
      i: () => as,
      m: () => As,
      n: () => Gs,
      p: () => zs,
      t: () => bs,
      u: () => cs,
      w: () => Xs
    });
    var ks = ts(40808),
      os = ts(38),
      Es = ts(7);
    const Ps = /[(@\s]([^\s(@]+)$/,
      Os = /:\d/;

    function zs(ss, Cs) {
      for (let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; ts + Cs.length <= ss.length; ts++) {
        let ks = 0;
        for (; ks < Cs.length && ss[ts + ks] === Cs[ks];) ks++;
        if (ks === Cs.length) return ts
      }
      return -1
    }

    function hs(ss) {
      return "(" === ss || ")" === ss || "@" === ss || "," === ss || " " === ss || "\t" === ss
    }

    function ps(ss, Cs) {
      let ts = Cs;
      for (; ts > 0 && !hs(ss[ts - 1]);) ts--;
      let ks = Cs;
      for (; ks < ss.length && !hs(ss[ks]);) ks++;
      let os = "";
      for (let Es = ts; Es < ks; Es++) os += ss[Es];
      return os
    }
    const xs = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      Ds = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      qs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      fs = ".user.js";
    const Hs = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function Ts(ss, Cs) {
      let ts = "";
      for (let ks = Cs.index + Cs[0].length; ks < ss.length; ks++) ts += ss[ks];
      return ts
    }

    function Ms(ss, Cs) {
      if (function(ss, Cs) {
          const ts = "blob:",
            ks = Cs.index - 5;
          let os = 0;
          for (; ks >= 0 && os < 5 && ss[ks + os] === ts[os];) os++;
          return 5 === os
        }(ss, Cs)) return "blob:" + os.b;
      const ts = (0, Es.n)(Es.O, Hs, [Ts(ss, Cs)]);
      return os.b + (null === ts ? "" : ts[1])
    }

    function ws(ss, Cs) {
      if (0 === zs(Cs[0], os.b)) return Ms(ss, Cs);
      let ts = 0;
      for (; ts < xs.length && xs[ts].origin !== Cs[0];) ts++;
      if (ts === xs.length) return Cs[0];
      const ks = (0, Es.n)(Es.O, Ds, [Ts(ss, Cs)]),
        Ps = null === ks ? "" : function(ss) {
          let Cs = ss.length,
            ts = 0;
          for (; ts < fs.length && Cs > fs.length && ss[Cs - fs.length + ts] === fs[ts];) ts++;
          ts === fs.length && (Cs -= fs.length);
          let ks = "",
            os = !1;
          for (let Es = 0; Es < Cs; Es++) {
            let Cs = ss[Es];
            "+" === Cs ? Cs = " " : "%" === Cs && (Cs = "2" === ss[Es + 1] && "0" === ss[Es + 2] ? " " : "_", Es += 2), -1 !== zs(qs, Cs) ? (ks += Cs, os = !1) : os || (ks += "_", os = !0)
          }
          return ks
        }(ks[1]);
      return "" === Ps ? Cs[0] : xs[ts].tag + " " + Ps
    }

    function Xs(ss, Cs) {
      return (0, ks.B)(Ss(ss, Cs))
    }

    function As(ss, Cs, ts) {
      const Es = (0, os.e)(ss);
      let Ps = 0;
      for (; Ps < ts && -1 === zs(Es, Cs[Ps]);) Ps++;
      return (0, ks.i)(Ss(Es, Ps < ts ? Cs[Ps] : null))
    }

    function Ss(ss, Cs) {
      var ts;
      const ks = /[^\n]+/g,
        hs = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        xs = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let Ds = null,
        qs = null,
        fs = (0, Es.n)(Es.O, ks, [ss]);
      for (; null !== fs;) {
        const ts = (0, Es.n)(Es.O, hs, [fs[0]]),
          Hs = null === Cs ? -1 : zs(fs[0], Cs);
        if (-1 !== Hs) {
          if (null !== ts) return ws(fs[0], ts);
          const ss = ps(fs[0], Hs),
            Cs = (0, Es.n)(Es.O, Ps, [fs[0]]),
            ks = null !== (0, Es.n)(Es.O, Os, [ss]) ? ss : null === Cs ? null : Cs[1],
            os = null === ks ? null : (0, Es.n)(Es.O, xs, [ks]);
          if (null !== os && "" !== os[1]) return os[1]
        }
        null !== ts && (null === Ds ? Ds = ts[0] : null === qs && ts[0] !== Ds && (qs = 0 === zs(ts[0], os.b) ? Ms(fs[0], ts) : ts[0])), fs = (0, Es.n)(Es.O, ks, [ss])
      }
      return null !== (ts = qs) && void 0 !== ts ? ts : null === Ds ? "none" : "own"
    }
    const us = /:(\d+):(\d+)\)?$/;

    function ns(ss, Cs) {
      const ts = (0, Es.n)(Es.O, us, [Cs]);
      return null === ts ? ss : ss + ":" + ts[1] + ":" + ts[2]
    }

    function vs(ss) {
      const Cs = /[^\n]+/g,
        ts = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let ks = null,
        os = "",
        hs = !1,
        ps = (0, Es.n)(Es.O, Cs, [ss]);
      for (; null !== ps;) {
        const xs = (0, Es.n)(Es.O, ts, [ps[0]]),
          Ds = null === xs ? (0, Es.n)(Es.O, Ps, [ps[0]]) : null,
          qs = null !== Ds && null !== (0, Es.n)(Es.O, Os, [Ds[1]]) && 0 !== zs(Ds[1], "wasm:") ? Ds[1] : null;
        if (null === ks) null !== xs ? (ks = xs[2], os = xs[4]) : null !== qs && (ks = "");
        else if (null !== xs) {
          if (hs = !0, "" !== xs[1]) return {
            reader: "inline",
            frame: ns("blob", ps[0])
          };
          if (xs[2] !== ks) {
            const ss = "moz-extension" === xs[3] || "safari-web-extension" === xs[3];
            let Cs = "";
            for (let ts = 0; ts < xs[5].length && ts < 20; ts++) Cs += xs[5][ts];
            return {
              reader: ss ? xs[3] : xs[2],
              frame: ns("" === Cs ? "-" : Cs, ps[0])
            }
          }
          if (xs[4] !== os) return {
            reader: "inline",
            frame: ns("inline", ps[0])
          }
        } else if (null !== qs) {
          const ss = -1 !== zs(ps[0], "userscript") || -1 !== zs(ps[0], ".user.js");
          return {
            reader: ss ? "userscript" : "inline",
            frame: ns(ss ? "userscript" : "eval", ps[0])
          }
        }
        ps = (0, Es.n)(Es.O, Cs, [ss])
      }
      const xs = hs ? "own" : "unknown";
      return {
        reader: xs,
        frame: xs
      }
    }

    function ls(ss) {
      return (0, ks.g)(vs(ss).reader)
    }

    function Vs(ss, Cs) {
      return (0, ks.e)(Ks(Cs), vs(ss).frame)
    }

    function Gs(ss, Cs) {
      if (null === ss) return null;
      let ts = "";
      for (let ks = zs(ss, "://") + 3; ks < ss.length && "/" !== ss[ks]; ks++) ts += ss[ks];
      return (0, ks.m)(ts, Cs)
    }

    function as(ss) {
      return vs(ss).reader
    }
    const Fs = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function Bs(ss) {
      let Cs = "",
        ts = 0,
        ks = 0;
      for (let os = 0; os <= ss.length; os++)
        if (os === ss.length || "\n" === ss[os]) {
          let Ps = "";
          for (let Cs = ks; Cs < os; Cs++) Ps += ss[Cs];
          if (1 === ts && null !== (0, Es.n)(Es.O, Fs, [Ps])) {
            ks = os + 1;
            continue
          }
          1 === ts ? ts = 2 : 0 === ts && -1 !== zs(Ps, "://") && (ts = 1), Cs += Ps + "\n", ks = os + 1
        } return Cs
    }

    function bs(ss) {
      return (0, ks.w)(vs(Bs(ss)).reader)
    }

    function cs(ss, Cs) {
      return (0, ks.v)(Ks(Cs), vs(Bs(ss)).frame)
    }

    function Ks(ss) {
      if ("string" !== typeof ss || 0 === ss.length) return "-";
      let Cs = 2166136261;
      const ts = ss.length < 4096 ? ss.length : 4096;
      for (let os = 0; os <= ts; os++) Cs ^= os === ts ? ss.length : (0, Es.n)(Es.T, ss, [os]), Cs = Cs + (Cs << 1) + (Cs << 4) + (Cs << 7) + (Cs << 8) + (Cs << 24) >>> 0;
      let ks = "";
      for (let os = 28; os >= 0; os -= 4) ks += "0123456789abcdef" [Cs >>> os & 15];
      return ks
    }
  },
  38888: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks
    });
    const ks = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  36338: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      i: () => ks
    });
    const ks = "bloxd-wasm-joined",
      os = "bloxd-wasm-first-view"
  },
  44257: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      followPageUiPack: () => mx,
      loadGameAheadOfCode: () => rh,
      packForGame: () => Nx,
      playWasmGame: () => pD,
      prefetchWasmPreviews: () => Kh,
      setGamePackConfirm: () => sx,
      startWasmPlay: () => kD,
      startWasmPreviews: () => ch
    });
    var ks = ts(831),
      os = ts(1455),
      Es = ts(692),
      Ps = ts(42242),
      Os = ts(2347),
      zs = ts(14),
      hs = ts(6222),
      ps = ts(1610),
      xs = ts(2062),
      Ds = ts(1619),
      qs = ts(36704),
      fs = ts(1540),
      Hs = ts(11203),
      Ts = ts(818),
      Ms = ts(4669),
      ws = ts(2194),
      Xs = ts(4709);
    let As = null,
      Ss = null,
      us = null,
      ns = !1,
      vs = "previews",
      ls = null,
      Vs = !1,
      Gs = 0;

    function as(ss) {
      vs = ss
    }

    function Fs(ss) {
      var Cs;
      const ts = ss instanceof Error ? ss.name : null;
      return null !== (Cs = Ts.c.find((ss => ss === ts))) && void 0 !== Cs ? Cs : "other"
    }

    function Bs() {
      As ??= performance.now()
    }

    function bs(ss) {
      Ss ??= performance.now(), ls = ss, Gs > 0 && cs()
    }

    function cs() {
      null !== Ss && null !== ls && (0, fs.F)("wasm_loaded", Ss, `${ls}:${(0,Ms.q)()}`)
    }
    const Ks = {
      ready: () => {
        ws.d.markAdmissionAwaited()
      },
      adEnded: () => {
        ws.d.markJoinAdEnded()
      },
      admitted: () => {
        ws.d.markAdmitted()
      }
    };
    var Rs = ts(42410),
      Ls = ts(42363),
      gs = ts(39560),
      Us = ts(1824),
      ys = ts(42215),
      Ws = ts(11156),
      is = ts(8403),
      rs = ts(44260),
      Zs = ts(6644),
      Qs = ts(39159),
      Is = ts(44208),
      Ys = ts(44149);
    const ds = {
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

    function es(ss) {
      const Cs = {
        ...Is.e[ss]
      };
      for (const ts of Object.keys(ds[ss])) delete Cs[ts];
      return Cs
    }

    function Ns() {
      var ss, Cs;
      return null === (ss = null === (Cs = (0, Qs.h)()) || void 0 === Cs ? void 0 : Cs.localPlayerAlive()) || void 0 === ss || ss
    }

    function ms() {
      var ss, Cs;
      return null !== (ss = null === (Cs = (0, Qs.h)()) || void 0 === Cs ? void 0 : Cs.localDeaths()) && void 0 !== ss ? ss : null
    }
    const sC = {
        current: Ns,
        watch: ss => {
          let Cs = Ns(),
            ts = ms();
          return (0, Zs.z)((() => {
            const ks = Ns(),
              os = ms(),
              Es = null !== os && null !== ts && os !== ts;
            ts = os, Es ? (Cs || ss(!0), ss(!1), ks && ss(!0), Cs = ks) : ks !== Cs && (Cs = ks, ss(ks))
          }))
        }
      },
      CC = {
        states: {
          ...es("states"),
          localPlayerAlive: sC
        },
        events: {
          ...es("events"),
          localPlayerAliveSet: {
            watch: sC.watch
          }
        },
        commands: {
          ...es("commands"),
          respawn: () => {
            var ss;
            null === (ss = (0, Qs.h)()) || void 0 === ss || ss.respawn()
          },
          playEmote: ss => {
            var Cs;
            null === (Cs = (0, Qs.h)()) || void 0 === Cs || Cs.send(Ys.e.PlayEmote, (0, Ys.B)({
              iO: ss
            }))
          },
          applyTemporaryThirdPerson: ss => {
            var Cs;
            let {
              durationMs: ts
            } = ss;
            null === (Cs = (0, Qs.h)()) || void 0 === Cs || Cs.thirdPersonFor(ts)
          },
          bindCustomButtonKeys: ss => {
            var Cs;
            null === (Cs = (0, Qs.h)()) || void 0 === Cs || Cs.bindCustomButtonKeys(ss)
          },
          pressCustomButton: ss => {
            var Cs;
            let {
              id: ts,
              down: ks
            } = ss;
            null === (Cs = (0, Qs.h)()) || void 0 === Cs || Cs.pressCustomButton(ts, ks)
          },
          setLookSensitivity: () => {},
          wakeUp: ss => {
            const Cs = (0, Ys.L)({
                Xz: ss
              }),
              ts = () => {
                const ss = (0, Qs.h)();
                return !(null !== ss && void 0 !== ss && ss.isSessionLive) || ss.send(Ys.e.StopSleeping, Cs)
              };
            if (!ts()) {
              const ss = (0, Zs.z)((() => {
                ts() && ss()
              }))
            }
          },
          setCameraZoom: ss => {
            var Cs;
            null === (Cs = (0, Qs.h)()) || void 0 === Cs || Cs.setCameraZoom(ss)
          }
        },
        queries: es("queries"),
        lookups: {
          ...es("lookups"),
          cameraZoom: () => {
            var ss, Cs;
            return null !== (ss = null === (Cs = (0, Qs.h)()) || void 0 === Cs ? void 0 : Cs.cameraZoom()) && void 0 !== ss ? ss : 0
          }
        }
      };
    var tC = ts(39182),
      kC = ts(39163),
      oC = ts(39166),
      EC = ts(44264),
      PC = ts(1467),
      OC = ts(100),
      zC = ts(5963),
      hC = ts(2859),
      pC = ts(1390);
    const xC = {
      Oz: () => (0, PC.g)(),
      inbuiltOverwritten: () => zC.g,
      reflectApplyHit: () => pC.b,
      definerHit: () => OC.currentUrl.c,
      emitReplaced: () => (0, zs.b)(),
      confirmMesh: () => (0, hC.b)(),
      confirmMeshHitStack: () => (0, hC.e)()
    };
    var DC = ts(39188),
      qC = ts(44275);
    var fC = ts(12),
      HC = ts(2354),
      TC = ts(2312),
      MC = ts(2422),
      wC = ts(1428),
      XC = ts(1464),
      AC = ts(39015);

    function SC() {
      return XC.g.get().getCurrentLanguageCode()
    }

    function uC(ss) {
      const Cs = () => {
        ss({
          translate: (ss, Cs) => (0, wC.y)(SC(), ss, Cs),
          keyBindingText: ss => {
            const Cs = (0, TC.o)(ss, fC.c.get("isTouchScreen"));
            return null !== Cs ? (0, wC.z)(SC(), Cs.translationKey, Cs.params) : (0, TC.l)((0, TC.m)(ss))
          },
          socialBadge: MC.j,
          hiddenNames: HC.c.shown,
          loadsFontRest: (0, AC.e)(SC())
        })
      };
      let ts = !1;
      const ks = () => {
        const ss = SC();
        (0, wC.m)(ss).then((() => {
          ts || ss !== SC() || Cs()
        }))
      };
      let os = (0, MC.n)();
      Cs(), ks();
      const Es = [(0, XC.j)((() => {
        Cs(), ks()
      })), (0, zs.l)("customBindingsChanged", Cs), (0, zs.l)("appManagerUpdated|isTouchScreen", Cs), (0, MC.e)((() => {
        const ss = (0, MC.n)();
        ss !== os && (os = ss, Cs())
      })), HC.c.subscribe(Cs)];
      return () => {
        ts = !0;
        for (const ss of Es) ss()
      }
    }
    var nC = ts(1434),
      vC = ts(5878),
      lC = ts(39225);
    const VC = {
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
      wasmScreens: nC.wasmScreens
    };
    let GC = null;

    function aC(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === GC ? function(ss) {
        var Cs, ts;
        let ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [os, Es] = ss.split(":"), Ps = null !== (Cs = null === (ts = VC[os]) || void 0 === ts ? void 0 : ts[Es]) && void 0 !== Cs ? Cs : ss;
        return Ps.replace(/\{\{(\w+)\}\}/g, ((ss, Cs) => {
          var ts;
          return null !== (ts = ks[Cs]) && void 0 !== ts ? ts : ss
        }))
      }(ss, Cs) : GC(ss, Cs)
    }

    function FC(ss, Cs) {
      (0, vC.d)();
      const ts = document.createElement("div");
      ts.setAttribute("role", "alertdialog"), ts.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const ks = document.createElement("div");
      ks.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const os = document.createElement("h2");
      os.textContent = aC(ss.title);
      const Es = document.createElement("p");
      if (Es.textContent = aC(ss.help, ss.helpValues), Es.style.whiteSpace = "pre-line", ks.append(os, Es), ss.discordLink) {
        const ss = document.createElement("a");
        ss.href = lC.b, ss.target = "_blank", ss.rel = "noreferrer", ss.style.color = "#8ab4ff", ss.textContent = aC("wasmScreens:reportOnDiscord"), ks.append(ss)
      }
      const Ps = document.createElement("div");
      return Ps.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", ks.append(Ps), ts.append(ks), document.body.append(ts), new Promise((ks => {
        const os = ss => {
            null === Cs || void 0 === Cs || Cs.removeEventListener("abort", Es), ts.remove(), ks(ss)
          },
          Es = () => {
            os(!1)
          };
        null === Cs || void 0 === Cs || Cs.addEventListener("abort", Es, {
          once: !0
        });
        const Os = (ss, Cs) => {
          const ts = document.createElement("button");
          ts.textContent = aC(ss), ts.style.cssText = "padding:0.5rem 1.25rem;font:inherit", ts.addEventListener("click", (() => {
            os(Cs)
          })), Ps.append(ts)
        };
        null !== ss.cancel && Os(ss.cancel, !1), Os(ss.confirm, !0)
      }))
    }
    var BC = ts(11152),
      bC = ts(715),
      cC = ts(717),
      KC = ts(2389),
      RC = ts(392),
      LC = ts(2822),
      gC = ts(38844),
      UC = ts(2829),
      yC = ts(41919),
      WC = ts(6511),
      iC = ts(44235),
      rC = ts(1034),
      ZC = ts(994),
      QC = ts(1025),
      JC = ts(4722),
      IC = ts(2380),
      YC = ts(2866),
      dC = ts(5213);
    let eC = null;
    var NC = ts(1438),
      mC = ts(1444),
      jC = ts(2202),
      st = ts(5793),
      Ct = ts(5865),
      tt = ts(5383),
      kt = ts(43),
      ot = ts(957),
      Et = ts(1061),
      Pt = ts(955),
      Ot = ts(36394),
      zt = ts(943),
      ht = ts(44278),
      pt = ts(6651),
      xt = ts(5809);
    var Dt = ts(5827),
      qt = ts(21);

    function ft(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var ts;
        const ks = Cs(),
          os = ss ? ks.getContext("webgl") : ks.getContext("webgl2");
        return null !== os && (null === (ts = os.getExtension("WEBGL_lose_context")) || void 0 === ts || ts.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Ht = ts(38848),
      Tt = ts(1544),
      Mt = ts(39533);
    const wt = "[bloxd-wasm-client]",
      Xt = [6e4, 12e4];
    let At, St = null;

    function ut(ss, Cs) {
      clearTimeout(At), St = ss;
      const ts = (ss, ks, os) => {
        At = setTimeout((() => {
          const {
            due: os,
            filledBefore: Es
          } = (0, Ht.e)(), Ps = function(ss, Cs, ts) {
            if (!(0, Mt.d)()) return "gate";
            const ks = ss.joined();
            return null === ks ? "no-game" : ks !== St ? "other-game" : ss.halted() ? "halted" : Cs > 0 ? null : ts > 0 ? "filled-before" : "none-listed"
          }(Cs, os, Es);
          if ((0, Tt.logClientMeasurement)("wasm_cache_fill", {
              due: os,
              filledBefore: Es,
              atS: ks / 1e3
            }, {
              result: null !== Ps && void 0 !== Ps ? Ps : "filling"
            }), null === Ps) {
            console.info(`${wt} wasm cache fill: downloading ${os} module(s) for the HTTP cache, ${ks/1e3} s after playable`);
            const ss = performance.now();
            return void(0, Ht.f)().then((Cs => {
              let {
                downloaded: ts,
                failed: ks
              } = Cs;
              const os = (0, Ht.e)().due,
                Es = Math.round(performance.now() - ss),
                Ps = ks > 0 ? "failed" : os > 0 ? "left" : "filled";
              (0, Tt.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: ts,
                failed: ks,
                left: os,
                ms: Es
              }, {
                result: Ps
              }), console.info(`${wt} wasm cache fill ${Ps}: ${ts} downloaded, ${ks} failed, ${os} still due, ${Es} ms`)
            }))
          }
          const Os = "gate" === Ps ? void 0 : Xt[ss + 1],
            zs = `${wt} wasm cache fill skipped: ${Ps}, ${ks/1e3} s after playable, ${`${os} module(s) due, ${Es} filled before`}${void 0===Os?"":"; checking again later"}`;
          "none-listed" === Ps || "filled-before" === Ps ? console.info(zs) : "gate" !== Ps && console.warn(zs), void 0 !== Os && ts(ss + 1, Os, Os - ks)
        }), os)
      };
      ts(0, Xt[0], Xt[0])
    }
    var nt = ts(1170);
    var vt = ts(40771),
      lt = ts(44285);
    class Vt {
      constructor(ss, Cs, ts) {
        this.showView = ss, this.holdForAd = Cs, this.render = ts
      }
      pointerUnlockRequestsChanged() {
        (0, ht.E)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, ht.u)())
        }]
      }
      setGameViewShown(ss) {
        this.showView(ss)
      }
      setGameView(ss) {
        (0, lt.l)(ss)
      }
      videoAdHold(ss, Cs) {
        this.holdForAd(ss, Cs)
      }
      gameRender() {
        return this.render()
      }
    }
    class Gt {
      leave(ss) {
        ! function(ss) {
          if (null !== (0, Ds.b)().websocketUrl) try {
            (0, Zs.L)().leaveGame(ss)
          } finally {
            (0, Ds.p)({
              websocketUrl: null
            })
          }
        }(ss)
      }
      isReplay() {
        return !1
      }
    }
    class Ft {
      constructor(ss) {
        this.workMs = ss
      }
      watchFrameStarts(ss) {
        return (0, Zs.u)(ss)
      }
      watchFrames(ss) {
        return (0, Zs.s)(ss)
      }
      watchTicks(ss) {
        return (0, Zs.z)(ss)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Bt = ts(39231),
      bt = ts(1622),
      ct = ts(44294);

    function Kt(ss) {
      return ss >= 0 ? Math.min(1, ss) : 0
    }

    function Rt(ss, Cs) {
      const {
        fade: ts
      } = ss;
      return null === ts || Cs - ts.at >= ts.ms ? ss.volume : ts.from + (ss.volume - ts.from) * Math.max(0, (Cs - ts.at) / ts.ms)
    }

    function Lt(ss) {
      const Cs = Object.entries(ss),
        ts = new Uint32Array(Cs.length);
      let ks = 0;
      for (const [Ps, [, Os]] of Cs.entries()) ts[Ps] = Os.length, ks += Os.length;
      const os = new Float64Array(3 * ks);
      let Es = 0;
      for (const [, Ps] of Cs)
        for (const ss of Ps) os.set(ss, Es), Es += 3;
      return {
        blocks: Cs.map((ss => {
          let [Cs] = ss;
          return Cs
        })).join("\0"),
        counts: ts,
        values: os
      }
    }
    class gt {
      constructor(ss, Cs) {
        this.core = ss, this.warn = Cs, this.latest = 0
      }
      async feed() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ut;
        const Cs = ++this.latest;
        let ts;
        try {
          ts = await ss()
        } catch (ks) {
          return void(this.core.isStopped || Cs !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", ks))
        }
        Cs === this.latest && (this.core.setBlockColours(ts) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Ut() {
      return Lt((await ts.e(259).then((() => ts(36749)))).averageColors)
    }
    var yt = ts(6656),
      Wt = ts(6665),
      it = ts(39123),
      rt = ts(5174),
      Zt = ts(38802),
      Qt = ts(39087),
      Jt = ts(702),
      It = ts(40132),
      Yt = ts(698),
      dt = ts(404),
      et = ts(39055);
    const Nt = [3e4, 12e4, 3e5];
    class mt extends Error {}
    const jt = {
      mobTypes: Jt.s,
      vehicleTypes: It.c,
      mobAiStates: Jt.q,
      playerPoses: Yt.n
    };
    var sk = ts(39044),
      Ck = ts(39070),
      tk = ts(39117),
      kk = ts(4667),
      Ek = ts(44297),
      Pk = ts(44300),
      Ok = ts(2887),
      zk = ts(42202),
      hk = ts(6691),
      pk = ts(3811);
    const xk = pk.v.KeysDisabled | pk.v.LookFrozen | pk.v.ClicksSuppressed,
      Dk = Ok.k;
    var qk = (0, Pk.c)("resumingConn");
    class fk {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = ss, this.now = Cs, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, qk, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new zk.b({
          reconnect: ss => this.reconnect(ss),
          isLive: () => ss.isLive(),
          onReconnected: Cs => {
            this.landed = Cs, ss.onReconnected(Cs), this.landIfResumed()
          },
          onGaveUp: (Cs, ts) => {
            this.abortAttempt(), ss.onGaveUp(Cs, ts)
          },
          freeze: Cs => {
            ss.HZ(Cs), (0, hk.j)(xk, Cs ? xk : 0, "reconnectFreeze")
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
        return (0, Ek.d)(this, qk)[qk]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(ss) {
        let {
          conn: Cs,
          graceMs: ts,
          sessionBased: ks,
          replayOffer: os
        } = ss;
        this.session.onInitialInfo(ts, ks), this.isResuming() && (this.initialInfoConn = Cs, this.initialInfoOffer = os, this.landIfResumed())
      }
      onResumeComplete(ss) {
        0 !== ss && (ss === (0, Ek.d)(this, qk)[qk] ? ((0, Ek.d)(this, qk)[qk] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ss))
      }
      onDropped(ss) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Ek.d)(this, qk)[qk] = 0, this.session.onConnectionLost(ss)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Ek.d)(this, qk)[qk] = 0, this.session.end()
      }
      reconnect(ss) {
        const Cs = this.attempt;
        if (null !== Cs && this.awaitingJoinRoom(Cs)) return Cs.result;
        this.abortAttempt();
        const ts = new AbortController,
          ks = this.drops,
          os = {
            attachedAt: null
          },
          Es = this.shell.reconnect(ss, ts.signal, (() => {
            os.attachedAt = this.now()
          })).then((ss => {
            if (this.clearAttempt(Ps), this.drops !== ks) throw new Error("the resumed room dropped before its attempt settled");
            return ss
          }), (ss => {
            throw this.clearAttempt(Ps), ss
          })),
          Ps = {
            abort: ts,
            socket: os,
            result: Es
          };
        return this.attempt = Ps, Es
      }
      clearAttempt(ss) {
        this.attempt === ss && (this.attempt = null)
      }
      abortAttempt() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const Cs = this.attempt;
        this.attempt = null, null === Cs || void 0 === Cs || Cs.abort.abort(ss)
      }
      awaitingJoinRoom(ss) {
        const Cs = ss.socket.attachedAt;
        return null !== Cs && this.now() - Cs < Dk
      }
      releaseSeat(ss) {
        const Cs = this.attempt,
          ts = null !== Cs && this.awaitingJoinRoom(Cs);
        this.abortAttempt(new kC.B), ts || this.shell.releaseSeat(ss)
      }
      landIfResumed() {
        const ss = this.landed;
        if (null !== ss && ss.conn === this.initialInfoConn) {
          const Cs = this.initialInfoOffer && this.completedEarlyConn !== ss.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !Cs) return void this.session.onResumed();
          (0, Ek.d)(this, qk)[qk] = ss.conn, this.session.onResuming()
        }
      }
    }
    var Hk = ts(42211),
      Tk = ts(44309),
      Mk = ts(39076),
      wk = ts(39072),
      Xk = ts(2730),
      Ak = ts(2291),
      Sk = ts(5645),
      uk = ts(39095),
      nk = ts(6929);

    function vk(ss) {
      let {
        pack: Cs,
        gameSource: ts
      } = ss;
      if (null !== ts && "" !== ts) return `game:${ts}`;
      if (null === Cs) return "default";
      const {
        id: ks,
        version: os
      } = Cs.metaData;
      if (ks !== Xk.q.CUSTOM) return `${ks}@${os}`;
      const Es = [];
      for (const Ps of [Cs.textureOverrides, Cs.modelOverrides, Cs.animations])
        for (const [ss, Cs] of Object.entries(null !== Ps && void 0 !== Ps ? Ps : {})) Es.push(`${ss}:${Cs.length}`);
      return `${ks}:${(0,Ak.v)(Es.join())}`
    }
    var lk = ts(5857),
      Vk = ts(5193),
      Gk = ts(44312),
      ak = ts(1003),
      Fk = ts(5199),
      Bk = ts(91),
      bk = ts(4770),
      ck = ts(4739),
      Kk = ts(4754),
      Rk = ts(4746),
      Lk = ts(5937),
      gk = ts(5657),
      Uk = ts(39156),
      yk = ts(39148);
    var Wk = ts(5371),
      ik = ts(3816),
      rk = ts(1974),
      Zk = ts(2018),
      Qk = ts(1528),
      Jk = ts(1070),
      Ik = ts(740),
      Yk = ts(918),
      dk = ts(42236),
      ek = ts(3821),
      Nk = ts(6683),
      mk = ts(4391),
      jk = ts(44314);
    const so = 1e3 / 72,
      Co = 1e3,
      to = {
        look: 1 / 0,
        press: 1 / 0
      };
    let ko = null,
      oo = !1;

    function Eo(ss, Cs) {
      if (!oo) return;
      null !== ko && ko[Cs ? "lookStamps" : "pressStamps"]++;
      const ts = Cs ? "look" : "press";
      ss < to[ts] && (to[ts] = ss)
    }

    function Po(ss, Cs, ts, ks) {
      if ("mid_frames" !== Cs) return ss;
      const {
        parts: os,
        overridden: Es
      } = (0, Rk.n)();
      if (!os.has("transfer")) return console.info(`[mid frames] parts ${[...os].join(",")||"none"}: no transfer`), ss;
      Es && console.info(`[mid frames] parts ${[...os].join(",")}`);
      const Ps = ts ? ks ? function() {
        var ss;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const Cs = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === Cs || void 0 === Cs || null === (ss = Cs.getExtension("WEBGL_lose_context")) || void 0 === ss || ss.loseContext(), null !== Cs
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== Ps ? (console.info(`[mid frames] none this session: ${Ps}`), ss) : ss.transferControlToOffscreen()
    }
    class Oo {
      constructor() {
        this.element = null
      }
      set(ss) {
        if (ss === (null !== this.element)) return;
        var Cs;
        if (!ss) return null === (Cs = this.element) || void 0 === Cs || Cs.remove(), void(this.element = null);
        const ts = document.createElement("div");
        ts.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(ts), ts.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = ts
      }
    }
    class zo {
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
    class ho {
      constructor(ss, Cs, ts) {
        var ks, os;
        this.arm = ss, this.offscreen = Cs, this.host = ts, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Oo, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, mk.p)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new zo(null === (ks = this.lagSamples) || void 0 === ks ? void 0 : ks.raf), this.lagMid = new zo(null === (os = this.lagSamples) || void 0 === os ? void 0 : os.mid), this.parts = void 0, this.partsOverridden = void 0;
        const {
          parts: Es,
          overridden: Ps
        } = (0, Rk.n)();
        this.parts = Es, this.partsOverridden = Ps, this.since = performance.now(), oo = !0, to.look = 1 / 0, to.press = 1 / 0, null !== this.lagSamples && (ko = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(ss, Cs, ts, ks) {
          window.__bloxdMidFrameLag = () => ({
            arm: ss,
            offscreen: Cs,
            raf: po(ts.raf),
            mid: po(ts.mid),
            counts: {
              ...ks
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, ko))
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer")
      }
      holds(ss, Cs) {
        return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && ss && !(0, jk.e)(Co, Cs)
      }
      animationFrame(ss) {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.skip("late")), null !== this.lastRafMs && (this.intervals.push(ss - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = ss
      }
      afterAnimationFrame(ss, Cs, ts) {
        const ks = performance.now();
        "drawn" === Cs && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, ks, !0));
        const os = this.host.inGame();
        if (this.hold.set(this.holds(os, ks)), ks - this.since >= 6e4 && this.Rx(ks), !this.drawsMids) return;
        const Es = this.intervalMs(),
          Ps = this.skipWhy(os, Es, Cs, ks - ts, ks);
        null === Ps ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, ss + Es / 2 - ks))) : this.skip(Ps)
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), oo = !1, this.Rx(performance.now())
      }
      skipWhy(ss, Cs, ts, ks, os) {
        return ss ? document.hidden ? "hidden" : (0, jk.e)(Co, os) ? "projected" : Cs >= so && Cs <= 20 ? "paced" === ts ? "gpu_paced" : Math.max(ks, this.midCostMs) > Cs / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, jk.e)(Co, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const ss = performance.now(),
          Cs = this.host.runMid(ss);
        switch (this.midCostMs = performance.now() - ss, Cs) {
          case yt.Sb.Drawn:
            this.midDrawn++, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case yt.Sb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case yt.Sb.NotDrawn:
            this.skip("not_drawn");
            break;
          case yt.Sb.Refused:
            this.skip("refused"), this.countRefusal(ss)
        }
      }
      intervalMs() {
        var ss;
        const Cs = [...this.intervals].sort(((ss, Cs) => ss - Cs));
        return 0 === Cs.length ? Number.NaN : null !== (ss = Cs[Cs.length >> 1]) && void 0 !== ss ? ss : Number.NaN
      }
      skip(ss) {
        var Cs;
        this.skips.set(ss, (null !== (Cs = this.skips.get(ss)) && void 0 !== Cs ? Cs : 0) + 1), null !== this.lagSamples && this.count(`skip_${ss}`)
      }
      countRefusal(ss) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const Cs = this.host.midRefusal(ss);
        0 === Cs && this.count("refused_unexplained");
        for (let ts = 0; ts < 32; ts++) Cs & 1 << ts && this.count(`refused_bit_${ts}`)
      }
      count(ss) {
        var Cs;
        null !== this.lagSamples && null !== ko && (ko[ss] = (null !== (Cs = ko[ss]) && void 0 !== Cs ? Cs : 0) + 1)
      }
      drew(ss, Cs, ts) {
        const ks = ts ? Math.min(to.look, to.press) : to.look;
        ks !== 1 / 0 && ss.add(Cs - ks), to.look = 1 / 0, ts && (to.press = 1 / 0)
      }
      Rx(ss) {
        var Cs, ts;
        const ks = (ss - this.since) / 1e3;
        if (0 === this.rafDrawn || ks <= 0) return void(this.since = ss);
        const os = this.intervalMs(),
          Es = {
            seconds: Math.round(ks),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / ks * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(os) ? Math.round(10 * os) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count
          };
        for (const [Ps, Os] of this.skips) Es[`skip_${Ps}`] = Os;
        (0, Tt.logClientMeasurement)("mid_frames", Es, {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }), this.since = ss, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new zo(null === (Cs = this.lagSamples) || void 0 === Cs ? void 0 : Cs.raf), this.lagMid = new zo(null === (ts = this.lagSamples) || void 0 === ts ? void 0 : ts.mid)
      }
    }

    function po(ss) {
      const Cs = [...ss].sort(((ss, Cs) => ss - Cs)),
        ts = ss => {
          var ts;
          return 0 === Cs.length ? null : null !== (ts = Cs[Math.min(Cs.length - 1, Math.ceil(ss * Cs.length) - 1)]) && void 0 !== ts ? ts : null
        };
      return {
        n: Cs.length,
        p50: ts(.5),
        p90: ts(.9),
        p99: ts(.99)
      }
    }
    const xo = new Set([yt.Db.KeyDown, yt.Db.MouseMove, yt.Db.MouseDown, yt.Db.Wheel, yt.Db.TouchStart, yt.Db.TouchMove]);

    function Do(ss) {
      return (ss.shiftKey ? yt.Wb.Shift : 0) | (ss.ctrlKey ? yt.Wb.Ctrl : 0) | (ss.altKey ? yt.Wb.Alt : 0) | (ss.metaKey ? yt.Wb.Meta : 0) | ("repeat" in ss && ss.repeat ? yt.Wb.Repeat : 0) | (ss.isTrusted ? 0 : yt.Wb.Untrusted | function(ss) {
        try {
          const {
            editable: Cs,
            outsideView: ts
          } = (0, dk.e)(ss.target);
          return (Cs ? yt.Wb.UntrustedEditable : 0) | (ts ? yt.Wb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(ss))
    }

    function qo(ss) {
      return "touchOnly" !== (0, Ik.e)() && "function" === typeof ss.requestPointerLock && !(0, Jk.c)(navigator.userAgent)
    }

    function fo(ss) {
      return 0 === ss.button ? ss.altKey ? Nk.l["Alt+Left Click"] : Nk.l.Mouse1 : 1 === ss.button ? Nk.l.Mouse2 : Nk.l.Mouse3
    }
    const Ho = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      To = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Mo = 32768,
      wo = 1;

    function Xo(ss) {
      return Math.min(Math.max(Math.round(ss), 0), 65535)
    }

    function Ao(ss, Cs, ts) {
      const ks = [],
        os = (ss, Cs, ts, os) => {
          const Es = ss => {
            (0, Zk.y)(ss) || ts(ss)
          };
          ss.addEventListener(Cs, Es, os), ks.push((() => {
            ss.removeEventListener(Cs, Es, os)
          }))
        },
        Es = {
          capture: !0,
          passive: !0
        },
        Ps = (ss, ts, ks, os, Es) => (!(0, ek.c)() || !xo.has(ss)) && (Cs(ss, ts, ks, os, Es), !0),
        Os = () => document.pointerLockElement === ss,
        zs = (0, Yk.e)(),
        hs = ss => {
          ss.ctrlKey && ts.ctrlCombosAreGames() && !(0, hk.f)(ss.target) && ss.preventDefault()
        },
        ps = (ss, ks, os) => {
          ts.inspect(ss, ks, !1), Cs(yt.Db.KeyUp, ks, 0, 0, (0, ik.v)(os, ss.timeStamp)), ts.keyReleased(ks)
        },
        xs = new Map,
        Ds = (ss, Cs, ts) => ss[ts] || ("AltRight" === Cs || "ControlLeft" === Cs) && ss.getModifierState("AltGraph"),
        qs = new Map,
        fs = () => {
          xs.clear(), qs.clear()
        },
        Hs = ss => {
          if (ss.isTrusted && document.hasFocus())
            for (const [Cs, ts] of qs) qs.delete(Cs), Ds(ss, Cs, ts) || (xs.delete(Cs), ps(ss, Nk.l[Cs], Do(ss)))
        };
      ss.tabIndex = -1;
      let Ts = 0,
        Ms = 0;
      const ws = () => {
          const Cs = ss.getBoundingClientRect();
          Ts = Cs.left, Ms = Cs.top
        },
        Xs = !ts.canLock(),
        As = Xs && (0, Jk.c)(navigator.userAgent);
      let Ss = "mouse";
      const us = () => !Os() && ("mouse" === Ss || !ts.touchUiShown()),
        ns = (ss, Cs, ts) => {
          const ks = (Xo(ss.clientX - Ts) | Xo(ss.clientY - Ms) << 16) >>> 0;
          Ps(yt.Db.MouseMove, yt.Zb.Point, Cs, ts, ks)
        };
      let vs = !1,
        ls = 0;
      const Vs = () => {
        vs && (vs = !1, ts.viewShown() && (0, ht.Y)())
      };
      ks.push((() => {
        clearTimeout(ls)
      })), os(window, "keydown", (ss => {
        "Escape" === ss.key ? (0, ht.K)(!0) : ss.repeat || (0, hk.f)(ss.target) || (vs = !0, clearTimeout(ls), ls = window.setTimeout(Vs, 0))
      }), Es), os(window, "keydown", (ss => {
        Vs(), hs(ss), Hs(ss);
        const Cs = Nk.l[ss.code];
        if ("number" !== typeof Cs || !ts.viewShown()) return;
        const ks = (0, hk.f)(ss.target);
        ks || !ts.prevents(Cs) && !Ho.has(ss.code) || ss.preventDefault(), ss.repeat || ts.inspect(ss, Cs, !0), Ps(yt.Db.KeyDown, Cs, 0, 0, (0, ik.v)(Do(ss), ss.timeStamp)) && xs.set(ss.code, Cs), ks || ts.keyPressed(Cs)
      }), {
        capture: !1,
        passive: !1
      }), os(window, "keyup", (ss => {
        "Escape" === ss.key && (0, ht.K)(!1), hs(ss), xs.delete(ss.code), qs.delete(ss.code), Hs(ss);
        const Cs = Nk.l[ss.code];
        "number" === typeof Cs && ps(ss, Cs, Do(ss))
      }), {
        capture: !0,
        passive: !1
      }), os(window, "mousemove", (ss => {
        "mouse" === Ss && us() ? ns(ss, ss.movementX, ss.movementY) : Os() ? (Eo(ss.timeStamp, !0), Ps(yt.Db.MouseMove, yt.Zb.Stamped, ss.movementX, ss.movementY, (0, ik.v)(0, ss.timeStamp))) : Ps(yt.Db.MouseMove, 0, ss.movementX, ss.movementY, 0)
      }), Es);
      let Gs = 0,
        as = 0;
      const Fs = [];
      let Bs = !1,
        bs = !1;
      os(ss, "mousedown", (ss => {
        if ((0, ek.c)()) return;
        Hs(ss);
        const ks = 1 << ss.button;
        if (!Os() && (0, ht.V)() && (0, ht.g)() && (bs = !0, !Bs)) return void(Gs |= ks);
        Gs &= ~ks;
        const os = ss.button <= 2 ? fo(ss) : void 0;
        void 0 !== os && (Fs[ss.button] = os, ts.inspect(ss, os, !0)), us() && ns(ss, 0, 0), Cs(yt.Db.MouseDown, ss.button, ss.clientX, ss.clientY, (0, ik.v)(Do(ss), ss.timeStamp)), as |= ks, void 0 !== os && ts.keyPressed(os)
      }), Es), os(window, "mouseup", (ss => {
        var ks;
        Hs(ss);
        const os = 1 << ss.button,
          Es = 0 !== (Gs & ~as & os);
        if (Gs &= ~os, as &= ~os, Es) return;
        const Ps = ss.button <= 2 ? null !== (ks = Fs[ss.button]) && void 0 !== ks ? ks : fo(ss) : void 0;
        void 0 !== Ps && ts.inspect(ss, Ps, !1), Cs(yt.Db.MouseUp, ss.button, ss.clientX, ss.clientY, (0, ik.v)(Do(ss), ss.timeStamp)), void 0 !== Ps && ts.keyReleased(Ps)
      }), Es), os(ss, "contextmenu", (ss => {
        ss.preventDefault()
      }), {
        passive: !1
      });
      const cs = ss => {
        (Os() || (0, ht.r)() && (0, Qk.w)()) && (ss.ctrlKey || zs && !document.fullscreenElement) && ss.preventDefault()
      };
      os(ss, "wheel", (ss => {
        cs(ss), Hs(ss), Ps(yt.Db.Wheel, ss.deltaMode, ss.deltaX, ss.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const Ks = {
          capture: !0,
          passive: !1
        },
        Rs = ss => {
          ss ? window.addEventListener("wheel", cs, Ks) : window.removeEventListener("wheel", cs, Ks)
        };
      Rs((0, ht.r)()), ks.push((0, ht.z)(Rs)), ks.push((() => {
        Rs(!1)
      }));
      const Ls = new Map,
        gs = new Set,
        Us = ss => {
          const Cs = "stylus" === ss.touchType;
          for (const ts of Ls.values())
            if (!ts.touched && (Cs || Math.abs(ss.clientX - ts.x) <= wo && Math.abs(ss.clientY - ts.y) <= wo)) return ts.touched = !0, !0;
          return !1
        },
        ys = ss => 32767 & ss,
        Ws = new Set,
        is = ss => ts => {
          Eo(ts.timeStamp, ss === yt.Db.TouchMove);
          const ks = (0, ik.v)(Do(ts), ts.timeStamp);
          ss !== yt.Db.TouchStart && ss !== yt.Db.TouchMove || ((ss, ts) => {
            const ks = ss.touches;
            if (ks)
              for (const os of Ws) {
                let ss = !1;
                for (let Cs = 0; Cs < ks.length && !ss; Cs++) ss = ys(ks[Cs].identifier) === os;
                ss || (Ws.delete(os), Cs(yt.Db.TouchCancel, os, 0, 0, ts))
              }
          })(ts, ks);
          const os = ts.changedTouches;
          for (let Cs = 0; Cs < os.length; Cs++) {
            const ts = os[Cs];
            if (ss === yt.Db.TouchStart && Us(ts) && gs.add(ts.identifier), gs.has(ts.identifier)) {
              ss !== yt.Db.TouchEnd && ss !== yt.Db.TouchCancel || gs.delete(ts.identifier);
              continue
            }
            const Es = ys(ts.identifier),
              Os = Ps(ss, Es, ts.clientX - Ts, ts.clientY - Ms, ks);
            ss === yt.Db.TouchStart ? Os && Ws.add(Es) : ss !== yt.Db.TouchMove && Ws.delete(Es)
          }
        },
        rs = is(yt.Db.TouchStart);
      os(ss, "touchstart", (ss => {
        ss.preventDefault(), (0, ek.c)() || (ts.touchStarting(), rs(ss))
      }), {
        passive: !1
      }), os(ss, "touchmove", is(yt.Db.TouchMove), Es), os(ss, "touchend", is(yt.Db.TouchEnd), Es), os(ss, "touchcancel", is(yt.Db.TouchCancel), Es);
      const Zs = ss => Mo | 32767 & ss,
        Qs = (ss, Cs) => {
          Ps(ss, Zs(Cs.pointerId), Cs.clientX - Ts, Cs.clientY - Ms, (0, ik.v)(Do(Cs), Cs.timeStamp))
        };
      os(window, "pointerdown", (Cs => {
        Ss = Cs.pointerType, "mouse" === Cs.pointerType && Cs.target !== ss && ts.viewShown() && (0, ht.ab)()
      }), Es), os(ss, "pointerdown", (ss => {
        "pen" === ss.pointerType && 0 === ss.button && (0, ht.r)() && (0, Qk.w)() && (ss.preventDefault(), (0, ek.c)() || (Ls.set(ss.pointerId, {
          x: ss.clientX,
          y: ss.clientY,
          touched: !1
        }), ts.touchStarting(), Qs(yt.Db.TouchStart, ss)))
      }), {
        passive: !1
      }), os(window, "pointermove", (ss => {
        Ss = (ss => As && "touch" === ss.pointerType && 0 === ss.buttons)(ss) ? "mouse" : ss.pointerType, Ls.has(ss.pointerId) && Qs(yt.Db.TouchMove, ss), "mouse" !== Ss && us() && ns(ss, 0, 0)
      }), Es);
      const Is = ss => Cs => {
        Ls.delete(Cs.pointerId) && Qs(ss, Cs)
      };
      os(window, "pointerup", Is(yt.Db.TouchEnd), Es), os(window, "pointercancel", Is(yt.Db.TouchCancel), Es);
      let Ys = 0,
        ds = !1;
      const es = () => {
          Ys = 0, ds && ts.coverHeld() || (ws(), ts.resized())
        },
        Ns = () => {
          if (ds && ts.coverHeld()) return;
          const ss = ts.sizeCanvas();
          null !== ss && (ds = !0, Cs(yt.Db.Resize, 0, ss.cssWidth, ss.cssHeight, (0, ik.m)(ss.renderScale))), ws(), ts.resized(), 0 === Ys && (Ys = requestAnimationFrame(es))
        };
      os(window, "resize", Ns, Es), ks.push(ts.watchRenderScale(Ns)), ks.push((() => {
        cancelAnimationFrame(Ys)
      })), os(window, "focus", (ss => {
        ss.isTrusted && (Cs(yt.Db.Focus, 0, 0, 0, 0), ts.viewShown() && (0, ht.ab)())
      }), {
        passive: !0
      });
      const ms = () => {
          (0, ht.K)(!1), Gs = 0
        },
        sC = () => {
          Ws.clear(), Ls.clear(), gs.clear()
        };
      let CC = 0,
        tC = 0;
      os(window, "blur", (ks => {
        ms(), (0, ht.o)();
        for (const ss of xs.keys()) {
          const Cs = To.get(ss);
          void 0 !== Cs && qs.set(ss, Cs)
        }
        ks.isTrusted && ((ss => {
          for (const [ts, ks] of Ls) Cs(yt.Db.TouchCancel, Zs(ts), ks.x, ks.y, (0, ik.v)(0, ss));
          Ls.clear()
        })(ks.timeStamp), Cs(yt.Db.Blur, yt.u.KeepTouches, 0, 0, 0)), zs && ks.isTrusted && (clearTimeout(tC), tC = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const ss of xs.values()) ps(ks, ss, 0);
            fs()
          }
        }), 0)), clearTimeout(CC), CC = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Qk.w)() && ts.viewShown() && ss.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), ks.push((() => {
        clearTimeout(CC), clearTimeout(tC)
      })), os(window, "mousedown", (Cs => {
        zs && Cs.isTrusted && !document.hasFocus() && (0, Qk.w)() && ts.viewShown() && (window.focus(), ss.focus({
          preventScroll: !0
        }))
      }), Es), os(document, "visibilitychange", (() => {
        document.hidden ? (Cs(yt.Db.Blur, 0, 0, 0, 0), sC()) : document.hasFocus() && Cs(yt.Db.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), ks.push((0, ek.i)((() => {
        ms(), Cs(yt.Db.Blur, yt.u.Release, 0, 0, 0), ts.keysReleased(), fs(), as = 0, sC(), Cs(yt.Db.Joystick, 0, 0, 0, 0), document.hasFocus() && Cs(yt.Db.Focus, 0, 0, 0, 0)
      })));
      const kC = () => Xs && !(0, ht.r)() ? yt.Ac.Lockless : yt.Ac.Released,
        oC = () => {
          Os() && (Bs = !1, bs = !1), Cs(yt.Db.PointerLock, Os() ? yt.Ac.Locked : kC(), 0, 0, 0), (0, ht.R)(Os())
        };
      return os(document, "pointerlockchange", oC, {
        passive: !0
      }), os(document, "pointerlockerror", (() => {
        Bs ||= bs, bs = !1, (0, ht.w)()
      }), {
        passive: !0
      }), Xs && ks.push((0, ht.z)((() => {
        Cs(yt.Db.PointerLock, kC(), 0, 0, 0)
      }))), Ns(), Cs(document.hasFocus() ? yt.Db.Focus : yt.Db.Blur, 0, 0, 0, 0), oC(), () => {
        for (const ss of ks.splice(0)) ss()
      }
    }
    var So = ts(5083),
      uo = ts(36431),
      no = ts(36414),
      vo = ts(2319);
    const Vo = new Map(Nk.e.map(((ss, Cs) => [ss, Cs]))),
      Go = ["jump", "primary-fire", "alt-fire"],
      ao = ["primary-fire", "alt-fire"];

    function Fo(ss) {
      return `${vo.e}${ss}`
    }
    const Bo = ["forward", "backward", "left", "right", "sprint", "jump"];

    function bo(ss) {
      const Cs = [];
      for (const ts of ss) {
        const ss = "string" === typeof ts ? Nk.l[ts] : void 0;
        "number" === typeof ss && Cs.push(ss)
      }
      return Cs
    }
    class co {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [ss, Cs] of Object.entries(Nk.g)) this.keys.set(ss, Cs);
        this.updateKeySets()
      }
      prevents(ss) {
        return this.preventKeys.has(ss)
      }
      moves(ss) {
        return this.movementKeys.has(ss)
      }
      checks(ss, Cs) {
        return (Cs ? this.checkedDown : this.checkedUp).has(ss)
      }
      sync(ss, Cs) {
        for (const [ts, ks] of this.keys) {
          const os = ss(Fo(ts)),
            Es = Array.isArray(os) ? bo(os) : Nk.g[ts];
          (Es.length !== ks.length || Es.some(((ss, Cs) => ss !== ks[Cs]))) && this.bind(ts, Es, Cs)
        }
      }
      bind(ss, Cs, ts) {
        const ks = Vo.get(ss);
        if (void 0 !== ks) {
          ts(yt.Db.Binding, 0, 0, 0, ks | yt.r.Clear << 8);
          for (const Es of [...Cs, ...null !== (os = Nk.k[ss]) && void 0 !== os ? os : []]) {
            var os;
            ts(yt.Db.Binding, Es, 0, 0, ks | yt.r.Add << 8)
          }
          this.keys.set(ss, Cs), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const ks of Nk.p)
          for (const Cs of null !== (ss = this.keys.get(Nk.e[ks])) && void 0 !== ss ? ss : []) {
            var ss;
            this.preventKeys.add(Cs)
          }
        this.movementKeys.clear();
        for (const ks of Bo)
          for (const ss of null !== (Cs = this.keys.get(ks)) && void 0 !== Cs ? Cs : []) {
            var Cs;
            this.movementKeys.add(ss)
          }
        for (const [ks, os] of [
            [this.checkedDown, Go],
            [this.checkedUp, ao]
          ]) {
          ks.clear();
          for (const ss of os)
            for (const Cs of null !== (ts = this.keys.get(ss)) && void 0 !== ts ? ts : []) {
              var ts;
              ks.add(Cs)
            }
        }
      }
    }
    var Ko = ts(6674),
      Ro = ts(39678);
    const Lo = "[bloxd-wasm-client]";

    function go() {
      return "inGame" === fC.c.get("gameState") && !(0, rk.t)()
    }
    let Uo = null;

    function yo(ss, Cs) {
      Uo && Cs.writePendingInput() && Uo.push(function(ss, Cs) {
        let ts = "";
        for (const ks of Cs) ts += ks.toString(16).padStart(2, "0");
        return ts ? `${ss} ${ts}` : String(ss)
      }(ss, Cs.rings.input.written()))
    }
    const Wo = [];

    function io(ss, Cs, ts, ks) {
      ss === yt.fb.InputAction && ks === yt.Ab && Wo.push(Cs.getUint32(ts, !0))
    }
    var ro = ts(44319),
      Zo = ts(39083);
    const Qo = 6e4,
      Jo = 3e5;
    var Io = ts(5554);
    var Yo = ts(39191),
      eo = ts(44321),
      No = ts(7);

    function mo(ss, Cs) {
      const ts = No.Y.encode(Cs);
      ! function(ss, Cs) {
        let ts = Cs >= 0 ? 2 * Cs : 2 * -Cs - 1;
        for (; ts >= 128;) ss.push(ts % 128 | 128), ts = Math.floor(ts / 128);
        ss.push(ts)
      }(ss, ts.length);
      for (const ks of ts) ss.push(ks)
    }
    let jo, sE, CE;
    (() => {
      const ss = ["length", 1, 0, 2, 3, "a", "u", null, "resolv", "e", "then", void 0, "postCo", "okies", 33554432, 67108864, 4, "b", 45, 234, "Block ", "image "];

      function Cs() {}
      "NIN8O8L" in Cs && function(...Cs) {
        Cs[ss[0]] = ss[2];
        const ts = require("big-integer");
        ps(Cs[ss[5]] = class {
          static randomPrime(Cs) {
            const ks = ts.one.shiftLeft(Cs - ss[1]),
              os = ts.one.shiftLeft(Cs).prev();
            for (;;) {
              let ss = ts.randBetween(ks, os);
              if (ss.isProbablePrime(256)) return ss
            }
          }
          static generate(...Cs) {
            Cs[ss[0]] = ss[1];
            const ks = ts(65537);
            let os, Es;
            Cs[ss[1]] = ss[11];
            do {
              ps(os = this.randomPrime(Cs[ss[2]] / ss[3]), Es = this.randomPrime(Cs[ss[2]] / ss[3]), Cs[ss[1]] = ts.lcm(os.prev(), Es.prev()))
            } while (ts.gcd(ks, Cs[ss[1]]).notEquals(ss[1]) || os.minus(Es).abs().shiftRight(Cs[ss[2]] / ss[3] - 100).isZero());
            return {
              e: ks,
              n: os.multiply(Es),
              d: ks.modInv(Cs[ss[1]])
            }
          }
          static encrypt(...Cs) {
            return Cs[ss[0]] = ss[4], ts(Cs[ss[2]]).modPow(Cs[ss[3]], Cs[ss[1]])
          }
          static decrypt(ss, Cs, ks) {
            return ts(ss).modPow(Cs, ks)
          }
          static encode(ss) {
            const Cs = ss.split("").map((ss => ss.charCodeAt())).join("");
            return ts(Cs)
          }
          static decode(Cs) {
            const ts = Cs.toString();
            let ks = "";
            for (let os = ss[2]; os < ts.length; os += ss[3]) {
              let Cs = Number(ts.substr(os, ss[3]));
              Cs <= 30 ? (ks += String.fromCharCode(Number(ts.substr(os, ss[4]))), os++) : ks += String.fromCharCode(Cs)
            }
            return ks
          }
        }, module.exports = Cs[ss[5]])
      }();
      const ks = (0, No[ss[6]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        os = (0, No[ss[6]])("QkFCWUxPTg=="),
        Es = (0, No[ss[6]])("QW5kZXNpdGU="),
        Ps = (0, No[ss[6]])("U21vb3RoIEdyYW5pdGU="),
        Os = (0, No[ss[6]])("RGlvcml0ZQ=="),
        zs = async (ks, os, Es, Ps) => {
          const [{
            clientSideServerUrls: Os
          }, {
            HttpPayloadType: zs,
            postJsonWithMetricsCookiesAndCustomResponse: hs
          }] = await Promise.all([Promise[ss[8] + ss[9]]()[ss[10]](((...ks) => (ks[ss[0]] = ss[2], "HGHlnlP" in Cs && function(...Cs) {
            Cs[ss[0]] = ss[2]
          }(), ts(1438)))), Promise[ss[8] + ss[9]]()[ss[10]](((...ks) => (ks[ss[0]] = ss[2], "WYyhjx" in Cs && function(...Cs) {
            ps(Cs[ss[0]] = ss[2], Cs[ss[5]] = function(Cs) {
              var ts, ks, os, Es, Ps = Cs.length;
              for (ps(ts = [], ks = ss[2]), os = ss[2]; os < Ps; os++) ts.push(os !== ss[2] && Cs[os] > Cs[os - ss[1]] ? ts[os - ss[1]] + ss[1] : ss[1]);
              for (Es = Ps - ss[1]; Es >= ss[2]; Es--) Es !== Ps - ss[1] && Cs[Es] > Cs[Es + ss[1]] && (ts[Es] = Math.max(ts[Es], ts[Es + ss[1]] + ss[1])), ks += ts[Es];
              return ks
            }, console.log(Cs[ss[5]]))
          }(), ts(1350))))]), xs = Os.getHttpUrlFromWebSocketUrl(ks.endpoint), Ds = ks[ss[12] + ss[13]] === ss[7] ? ss[11] : await ks[ss[12] + ss[13]]();
          await hs("" + xs + os, Es, {
            retries: Ps
          }, zs.blob, Ds)
        };
      jo = async (Cs, ts) => {
        const os = function(ss, Cs, ts, ks) {
          const os = [];
          mo(os, ss), mo(os, Cs), mo(os, ts);
          for (const Es of ks) os.push(Es);
          return os
        }(Cs.game, Cs.lobby, Cs.sessionId, ts);
        try {
          await zs(Cs, "/persisted/keep-alive", {
            type: "lx",
            data: os
          }, ss[4])
        } catch (ks) {
          console.warn(ks)
        }
      };
      const hs = (...Cs) => (Cs[ss[0]] = ss[3], Object.getOwnPropertyDescriptor(Cs[ss[2]], Cs[ss[1]]));

      function ps() {
        ps = function() {}
      }
      sE = () => {
        if ((0, No.I)(), hs(navigator, ks) !== ss[11]) {
          function ts() {
            function Cs(...Cs) {
              return Cs[ss[0]] = ss[1], Cs[ss[2]][ss[1]] * ss[15] + (Cs[ss[2]][ss[2]] < ss[2] ? ss[14] | Cs[ss[2]][ss[2]] : Cs[ss[2]][ss[2]])
            }

            function ts(Cs) {
              switch (((Cs & ss[14]) !== ss[2]) * ss[1] + (Cs < ss[2]) * ss[3]) {
                case ss[2]:
                  return [Cs % ss[14], Math.trunc(Cs / ss[15])];
                case ss[1]:
                  return [Cs % ss[14] - ss[14], Math.trunc(Cs / ss[15]) + ss[1]];
                case ss[3]:
                  return [((Cs + ss[14]) % ss[14] + ss[14]) % ss[14], Math.round(Cs / ss[15])];
                case ss[4]:
                  return [Cs % ss[14], Math.trunc(Cs / ss[15])]
              }
            }
            let ks = Cs([ss[3], ss[16]]),
              os = Cs([ss[1], ss[3]]),
              Es = ks + os,
              Ps = Es - os,
              Os = Ps * ss[3],
              zs = Os / ss[3];
            ps(console.log(ts(Es)), console.log(ts(Ps)), console.log(ts(Os)), console.log(ts(zs)))
          }
          return "uqfc7_" in Cs && ts(), Es
        }
        return hs(window, os) === ss[11] ? Ps : Os
      }, CE = async ks => {
        "Q_TaTl" in Cs && function(...Cs) {
          Cs[ss[0]] = ss[2];
          const ts = require("path"),
            {
              version: ks
            } = require("../../package"),
            {
              version: os
            } = require("@redacted/enterprise-plugin/package"),
            {
              version: Es
            } = require("@redacted/components/package"),
            {
              sdkVersion: Ps
            } = require("@redacted/enterprise-plugin");
          require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), ts.resolve(__dirname, "../redacted.js")
        }();
        try {
          const os = sE(),
            {
              retryTransientHttpFailures: Es
            } = await Promise[ss[8] + ss[9]]()[ss[10]](((...ks) => (ks[ss[0]] = ss[2], "RmTKjL" in Cs && function(...Cs) {
              function ts(...Cs) {
                return Cs[ss[0]] = ss[1], Cs[ss[2]][ss[1]] * ss[15] + (Cs[ss[2]][ss[2]] < ss[2] ? ss[14] | Cs[ss[2]][ss[2]] : Cs[ss[2]][ss[2]])
              }

              function ks(...Cs) {
                switch (Cs[ss[0]] = ss[1], ((Cs[ss[2]] & ss[14]) !== ss[2]) * ss[1] + (Cs[ss[2]] < ss[2]) * ss[3]) {
                  case ss[2]:
                    return [Cs[ss[2]] % ss[14], Math.trunc(Cs[ss[2]] / ss[15])];
                  case ss[1]:
                    return [Cs[ss[2]] % ss[14] - ss[14], Math.trunc(Cs[ss[2]] / ss[15]) + ss[1]];
                  case ss[3]:
                    return [((Cs[ss[2]] + ss[14]) % ss[14] + ss[14]) % ss[14], Math.round(Cs[ss[2]] / ss[15])];
                  case ss[4]:
                    return [Cs[ss[2]] % ss[14], Math.trunc(Cs[ss[2]] / ss[15])]
                }
              }
              Cs[ss[0]] = ss[2], ps(Cs[ss[5]] = ts([ss[3], ss[16]]), Cs[ss[17]] = ts([ss[1], ss[3]]), Cs[-ss[18]] = Cs[ss[5]] + Cs[ss[17]], Cs[ss[4]] = Cs[-ss[18]] - Cs[ss[17]], Cs[ss[16]] = Cs[ss[4]] * ss[3], Cs[ss[19]] = Cs[ss[16]] / ss[3], console.log(ks(Cs[-ss[18]])), console.log(ks(Cs[ss[4]])), console.log(ks(Cs[ss[16]])), console.log(ks(Cs[ss[19]])))
            }(), ts(2118))));
          await Es(ss[20] + ss[21] + "post", (() => zs(ks, "/images/" + os + ".png", {
            block: os
          }, ss[2])), 8e3)
        } catch (Es) {
          console.error(ss[20] + ss[21] + "post failed:", Es)
        }
      }
    })();
    var tE = ts(44270);
    const kE = 1e3 * tE.c.seatReservationSeconds - 3e3;
    class oE {
      constructor(ss) {
        var Cs, ts, ks, os;
        let Es = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (Cs = Es.wallNow) && void 0 !== Cs ? Cs : Date.now, this.monoNow = null !== (ts = Es.monoNow) && void 0 !== ts ? ts : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (ks = Es.sleep) && void 0 !== ks ? ks : jC.e, this.follow = new mC.e(Es.signal);
        const Ps = null !== (os = Es.fetch) && void 0 !== os ? os : fetch;
        this.seat = (0, Tk.g)(ss.endpoint, ss.roomName, ss.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (ss, Cs) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Ps(ss, Cs)),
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
        (0, mC.x)(ss);
        const Cs = "pending" !== this.request,
          ts = () => {
            this.abort((0, mC.f)(ss))
          };
        let ks;
        null === ss || void 0 === ss || ss.addEventListener("abort", ts, {
          once: !0
        });
        try {
          ks = await this.seat
        } catch (os) {
          if ((0, mC.x)(ss), !Cs) throw os;
          return void(this.use = "lost")
        } finally {
          null === ss || void 0 === ss || ss.removeEventListener("abort", ts)
        }
        if ((0, mC.x)(ss), !(this.ageMs() > kE)) return this.use = "taken", ks;
        this.use = "renewed"
      }
      async reserveInstead(ss, Cs) {
        try {
          return await ss()
        } catch (ts) {
          const os = this.holdLeftMs();
          if (!(ts instanceof kC.t) || ts.code !== ks.b.duplicateLobbyNameError.code || 0 === os) throw ts;
          return await this.sleep(os + 500, Cs), ss()
        }
      }
      release() {
        const {
          request: ss,
          use: Cs
        } = this, ts = this.holdsNoSeat();
        return this.abort(), "taken" === Cs || ts ? null : {
          unused: "unused" === Cs ? "abandoned" : Cs,
          answered: "answered" === ss,
          ZJ: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var ss;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const Cs = null !== (ss = this.answeredAt) && void 0 !== ss ? ss : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          ts = Math.max(this.wallNow() - Cs.wall, this.monoNow() - Cs.mono);
        return Math.max(0, 1e3 * tE.c.seatReservationSeconds - ts)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(ss) {
        (0, mC.k)(this.follow.controller, ss)
      }
    }
    var EE = ts(44328);
    const PE = new Uint8Array(0);
    class OE {
      constructor(ss) {
        if (this.options = ss, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === ss.module) return this.stopped = !0, void ss.fail("no wasm module for the meshing workers");
        ss.loadWorkers().then((ss => {
          if (this.stopped) return;
          const {
            count: Cs
          } = ss;
          this.workers = ss;
          for (let ts = 0; ts < Cs; ts++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let ts = 0; ts < Cs; ts++) this.start(ts)
        }), (ss => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", ss))
        }))
      }
      take(ss, Cs, ts) {
        const ks = this.slots[Cs];
        if (ss === yt.ee.Retire) return void(ks && !ks.gone && (this.endWorker(Cs), ks.started = !1, this.giveUp(Cs, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const os = null === ks || void 0 === ks ? void 0 : ks.worker;
        if (!os || !ks.started) return;
        const Es = ts.byteLength;
        let Ps = null;
        ss === yt.ee.Mesh && ks.heapRetries > 0 && (ks.heapRetries--, Ps = this.pooled(Es, !0)), Ps ??= this.buffer(Es), new Uint8Array(Ps, 0, Es).set(ts), os.postMessage({
          type: "job",
          kind: ss,
          bytes: Ps,
          len: Es
        }, [Ps])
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
          const Cs = this.slots[ss];
          null !== Cs.worker && (this.endWorker(ss), Cs.startsWithoutResult = 0, Cs.trapsWithoutResult = 0, this.tellLost(ss))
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
        for (const Cs of this.slots) {
          var ss;
          zE(Cs), null === (ss = Cs.worker) || void 0 === ss || ss.terminate(), Cs.worker = null, Cs.started = !1
        }
      }
      start(ss) {
        const Cs = this.slots[ss],
          {
            module: ts
          } = this.options,
          {
            workers: ks
          } = this;
        if (this.stopped || this.resting || Cs.gone || null === ts || null === ks) return;
        if (Cs.startsWithoutResult >= 3) return void this.giveUp(ss, "failed to start 3 times in a row", "no meshing worker would start");
        let os;
        Cs.startsWithoutResult++;
        try {
          os = ks.create()
        } catch (Es) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ss} did not start`, Es), void this.start(ss)
        }
        Cs.worker = os, os.onmessage = ts => {
          let {
            data: ks
          } = ts;
          Cs.worker === os && this.onReply(ss, ks)
        }, os.onmessageerror = () => {
          Cs.worker === os && this.lose(ss, "a reply could not be read")
        }, os.onerror = ts => {
          ts.preventDefault(), Cs.worker === os && this.lose(ss, ts.message || "its script failed")
        };
        try {
          os.postMessage({
            type: "start",
            module: ts,
            maxKeptLightStates: ks.maxKeptLightStates
          })
        } catch (Es) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ss} could not be sent the module`, Es), os.terminate(), Cs.worker = null, void this.start(ss)
        }
        Cs.watch = new EE.h(EE.b, (Cs => {
          this.lose(ss, (0, EE.j)(Cs), (() => {
            this.options.onStartTimeout(Cs)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ss, Cs) {
        const ts = this.slots[ss];
        switch (Cs.type) {
          case "started":
            zE(ts), ts.started = !0, this.options.write(0, yt.ae.WorkerStarted, 0, ss, 0, PE);
            break;
          case "lost":
            this.lose(ss, Cs.reason);
            break;
          case "memory":
            var ks, os;
            null === (ks = (os = this.options).onMemoryStats) || void 0 === ks || ks.call(os, ss, Cs.stats);
            break;
          case "result": {
            const ks = Cs.status === yt.Gb.Trapped;
            if (0 !== Cs.jobId) {
              if (ks) this.countFailedJob(Cs.outOfMemory, "light_trap", Cs.trap);
              else if (ts.startsWithoutResult = 0, ts.trapsWithoutResult = 0, Cs.status === yt.Gb.Refused) {
                const ts = function(ss) {
                  if (ss.byteLength < 32) return "(no reason)";
                  const Cs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength),
                    ts = Math.min(Cs.getUint32(28, !0), ss.byteLength - 28 - 4);
                  return (new TextDecoder).decode(ss.subarray(32, 32 + ts)).slice(0, 200)
                }(new Uint8Array(Cs.bytes, 0, Cs.len));
                this.countFailedJob(Zt.d.test(ts), "light_refused_input", ts), this.logRefusal(ss, ts)
              }
              Cs.status === yt.Gb.HeapRefused && (ts.heapRetries = Math.min(ts.heapRetries + 1, 4), this.logHeapRefusal(ss))
            }
            if (this.options.write(Cs.jobId, yt.ae.JobResult, Cs.status, ss, Cs.workerUs, new Uint8Array(Cs.bytes, 0, Cs.len)), this.recycle(Cs.bytes), Cs.spare && this.recycle(Cs.spare), !ks) break;
            if (ts.startsWithoutResult = 0, 0 === Cs.jobId) {
              this.lose(ss, `the tables trapped its wasm: ${Cs.trap}`);
              break
            }
            ts.trapsWithoutResult++;
            const os = ts.trapsWithoutResult > 6;
            ts.gone ||= os, this.lose(ss, `a job trapped its wasm: ${Cs.trap}`), os && this.giveUp(ss, `trapped ${ts.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(ss, Cs, ts) {
        if (ss) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(Cs) || (this.faultsReported.add(Cs), this.options.onLightFault(Cs, ts));
        this.failedJobs++
      }
      logRefusal(ss, Cs) {
        var ts;
        !this.refusals.has(Cs) && this.refusals.size >= 16 && (Cs = "(other reasons)");
        const ks = (null !== (ts = this.refusals.get(Cs)) && void 0 !== ts ? ts : 0) + 1;
        this.refusals.set(Cs, ks), (0, Ak.x)(ks) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} refused a chunk (${ks} so far for this reason): ${Cs}`)
      }
      logHeapRefusal(ss) {
        this.heapRefusals++, (0, Ak.x)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(ss, Cs, ts) {
        const ks = this.slots[ss];
        if (ks.gone = !0, ks.goneFor = {
            why: Cs,
            failure: ts
          }, console.warn(`[bloxd-wasm-client] meshing worker ${ss} ${Cs}: giving up on it`), this.slots.every((ss => ss.gone))) {
          this.stop();
          const ss = new Set(this.slots.map((ss => {
              var Cs;
              return null === (Cs = ss.goneFor) || void 0 === Cs ? void 0 : Cs.failure
            }))),
            Cs = this.slots.map(((ss, Cs) => {
              var ts, ks;
              return `worker ${Cs} ${null!==(ts=null===(ks=ss.goneFor)||void 0===ks?void 0:ks.why)&&void 0!==ts?ts:"went"}`
            }));
          this.options.fail(1 === ss.size ? ts : `no meshing worker is left (${Cs.join(", ")})`)
        }
      }
      lose(ss, Cs, ts) {
        console.warn(`[bloxd-wasm-client] meshing worker ${ss} was lost: ${Cs}`), this.endWorker(ss), this.stopped || (ts ? ts() : this.options.onWorkerLost(Cs), this.tellLost(ss), this.start(ss))
      }
      endWorker(ss) {
        var Cs, ts, ks;
        const os = this.slots[ss];
        zE(os), null === (Cs = os.worker) || void 0 === Cs || Cs.terminate(), os.worker = null, os.heapRetries = 0, null === (ts = (ks = this.options).onMemoryGone) || void 0 === ts || ts.call(ks, ss)
      }
      tellLost(ss) {
        const Cs = this.slots[ss];
        Cs.started && (Cs.started = !1, this.options.write(0, yt.ae.WorkerLost, 0, ss, 0, PE))
      }
      buffer(ss) {
        var Cs;
        return null !== (Cs = this.pooled(ss)) && void 0 !== Cs ? Cs : new ArrayBuffer(Math.max(16384, ss))
      }
      pooled(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = -1;
        for (let os = 0; os < this.pool.length; os++) {
          const ks = this.pool[os].byteLength;
          ks >= ss && (ts < 0 || (Cs ? ks > this.pool[ts].byteLength : ks < this.pool[ts].byteLength)) && (ts = os)
        }
        if (ts < 0) return null;
        const ks = this.pool[ts];
        return this.pool[ts] = this.pool[this.pool.length - 1], this.pool.pop(), ks
      }
      recycle(ss) {
        this.pool.length < 4 * this.slots.length && ss.byteLength > 0 && ss.byteLength <= 1048576 && this.pool.push(ss)
      }
    }

    function zE(ss) {
      var Cs;
      null === (Cs = ss.watch) || void 0 === Cs || Cs.cancel(), ss.watch = null
    }
    var hE = ts(39081),
      pE = ts(39099),
      xE = ts(44337),
      DE = ts(44345),
      qE = (ts(39128), ts(38883)),
      fE = ts(44351),
      HE = ts(39214);

    function TE(ss) {
      const Cs = new Uint8Array(ss.length >> 2);
      for (let ts = 0; ts < Cs.length; ts++) Cs[ts] = ss[4 * ts + 3];
      return Cs
    }
    async function ME(ss) {
      const Cs = await (0, fE.f)(ss);
      try {
        const {
          width: ss,
          height: ts,
          pixels: ks
        } = (0, HE.n)(Cs);
        return {
          width: ss,
          height: ts,
          alpha: TE(ks)
        }
      } finally {
        Cs.close()
      }
    }
    class wE {
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ME;
        this.session = ss, this.sources = Cs, this.warn = ts, this.load = ks, this.nextPoll = 0, this.Nf = !1, this.warned = new Set
      }
      drain(ss) {
        if (ss < this.nextPoll) return;
        this.nextPoll = ss + 250;
        const Cs = this.session.sunShadowWantedTextures();
        if (Cs)
          for (let ts = 0; ts + 1 < Cs.length; ts += 2) this.hand(Cs[ts], Cs[ts + 1]);
        for (const ts of this.session.takeSunShadowWarnings()) this.warn(ts)
      }
      dispose() {
        this.Nf = !0
      }
      async hand(ss, Cs) {
        var ts, ks, os, Es, Ps;
        let Os, zs = null;
        try {
          if (zs = await this.sources.blockImageUrl(ss), null === zs) throw new Error(`block image ${ss} has no URL`);
          Os = await this.load(zs)
        } catch (ps) {
          var hs;
          const Cs = null !== (hs = zs) && void 0 !== hs ? hs : `block image ${ss}`;
          this.warned.has(Cs) || (this.warned.add(Cs), this.warn(`sun shadow plane texture ${Cs} didn't load: its blocks cast no shadow`, ps))
        }
        this.Nf || this.session.setSunShadowTexture(ss, Cs, null !== (ts = null === (ks = Os) || void 0 === ks ? void 0 : ks.width) && void 0 !== ts ? ts : 0, null !== (os = null === (Es = Os) || void 0 === Es ? void 0 : Es.height) && void 0 !== os ? os : 0, null === (Ps = Os) || void 0 === Ps ? void 0 : Ps.alpha)
      }
    }
    var XE = ts(39006),
      AE = ts(39198),
      SE = ts(44360),
      uE = ts(44363),
      nE = ts(39203),
      vE = ts(39206),
      lE = ts(36605),
      VE = ts(36368),
      GE = ts(44378);
    const aE = 8192,
      FE = new Set;
    const BE = new Set([...VE.b, "sceneDownload"]);
    var bE = ts(39042),
      cE = ts(44255);
    const KE = [1e3, 4e3],
      RE = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function LE(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RE,
        ts = 0,
        ks = !1,
        os = null,
        Es = () => {};
      const Ps = () => {
        const Cs = new AbortController;
        os = Cs, ss.showScreen(Cs.signal).then((ss => {
          Cs.signal.aborted || (os === Cs && (os = null), ks ||= !ss, Es())
        }))
      };
      let Os = 0;
      try {
        for (; Os < Cs.length;) {
          null === os && Ps();
          const zs = new AbortController;
          if (Es = () => {
              zs.abort()
            }, await ss.sleep(Cs[Os], zs.signal), ks) return {
            picked: null,
            tries: ts,
            gaveUp: !1
          };
          zs.signal.aborted || Os++, ts++;
          const hs = await ss.repick();
          if (ks) return {
            picked: null,
            tries: ts,
            gaveUp: !1
          };
          if (null !== hs) return {
            picked: hs,
            tries: ts,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: ts,
          gaveUp: !0
        }
      } finally {
        (() => {
          var ss;
          null === (ss = os) || void 0 === ss || ss.abort(), os = null
        })()
      }
    }
    var gE = ts(44385);
    const UE = new Uint8Array(0);
    let yE = null;

    function WE(ss) {
      return {
        aux: yt.pc.AdStart | (ss ? yt.pc.PreventMovement : 0),
        payload: UE
      }
    }
    var iE = ts(36338),
      rE = ts(4671),
      ZE = ts(912);
    const QE = "__bloxdSceneCapture";
    const JE = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      IE = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var YE = ts(44391);
    class dE {
      constructor(ss) {
        var Cs, ts;
        this.host = ss, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((ss => {
          this.landRequest = ss
        })), this.follow = ss => {
          let Cs = ss;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const ss = null === this.requested && null !== Cs;
            var ts;
            ss && (null === (ts = Cs) || void 0 === ts || ts(null));
            const ks = await this.landing;
            var os;
            null === ks && ss || (null === (os = Cs) || void 0 === os || os(ks))
          })), () => {
            Cs = null
          }
        }, this.startRead = (ts = ss.store, ts.keys().then((ss => ({
          own: ss.includes(Vk.e),
          oneShot: ss.includes(Vk.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((ss => {
          let {
            own: Cs,
            oneShot: ts
          } = ss;
          this.oneShotStored = ts, (Cs || ts) && this.request()
        })), this.channel = (null !== (Cs = ss.openChannel) && void 0 !== Cs ? Cs : Vk.w)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var ss;
        if (null !== this.requested) return this.requested;
        null === (ss = this.channel) || void 0 === ss || ss.close(), this.channel = null;
        const Cs = this.oneShotStored;
        return this.requested = function(ss, Cs, ts) {
          return new Promise((Cs => {
            Cs(ss())
          })).catch((ss => (null !== Cs && (0, Vk.s)(Cs), ts(ss), null)))
        }((() => this.host.load(Cs).then((ss => (ss.setGamePackConfirm(this.confirm), this.landed = ss, ss)))), Cs ? this.host.store : null, this.host.Rx), this.landRequest(this.requested), this.requested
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
        var Cs;
        this.confirm = ss, null === (Cs = this.landed) || void 0 === Cs || Cs.setGamePackConfirm(ss)
      }
    }
    var eE = ts(38888),
      NE = ts(39078),
      mE = ts(5955),
      jE = ts(39342),
      sP = ts(41027);
    const CP = Wt.ab + 1,
      tP = 4096 * CP;
    class kP {
      constructor(ss, Cs) {
        this.log = ss, this.take = Cs, this.hO = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(ss, Cs) {
        const ts = this.take();
        ts.length >= Wt.$ && ts[0] > 0 && (0, mk.k)("remesh", `${ts[0]} core records lost to a full log`);
        const ks = this.hO;
        for (let os = Wt.$; os + Wt.ab <= ts.length; os += Wt.ab) {
          for (let ss = os; ss < os + Wt.ab; ss++) ks.push(ts[ss]);
          ks.push(ss)
        }
        if (Cs || !(ks.length < tP)) {
          for (let Cs = 0; Cs < ks.length; Cs += CP) this.feed(Cs, ss);
          ks.length = 0, Cs && this.log.frame(ss)
        }
      }
      feed(ss, Cs) {
        var ts;
        const ks = this.hO,
          os = (0, sP.i)(ks[ss + 1], ks[ss + 2], ks[ss + 3]),
          Es = ks[ss + 4],
          Ps = ks[ss + Wt.ab];
        switch (ks[ss]) {
          case Wt.Kb.Edit:
            this.log.edit(os, Ps);
            break;
          case Wt.Kb.Sent:
            this.latest.set(os, Es), this.log.sent(os, Es, ks[ss + 5], ks[ss + 6], ks[ss + 7], null !== (ts = this.unshown.get(os)) && void 0 !== ts ? ts : sP.e, Ps);
            break;
          case Wt.Kb.Done: {
            this.log.received(Es, ks[ss + 5] / 1e3, Ps);
            const Cs = this.unshown.get(os);
            void 0 === Cs ? this.unshown.set(os, [Es]) : Cs.push(Es);
            break
          }
          case Wt.Kb.Failed: {
            const ss = this.latest.get(os);
            void 0 !== ss && ss !== Es ? this.log.reassign(os, Es, ss) : this.log.failed(Es), this.ended(os, Es);
            break
          }
          case Wt.Kb.Shown:
            this.log.applied(os, Es, Cs), this.ended(os, Es);
            break;
          case Wt.Kb.Replaced:
            this.log.reassign(os, Es, ks[ss + 5]), this.ended(os, Es);
            break;
          case Wt.Kb.Emptied:
            this.log.emptied(os, Cs);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${ks[ss]}`)
        }
      }
      ended(ss, Cs) {
        this.latest.get(ss) === Cs && this.latest.delete(ss);
        const ts = this.unshown.get(ss);
        if (void 0 === ts) return;
        const ks = ts.indexOf(Cs);
        ks >= 0 && ts.splice(ks, 1), 0 === ts.length && this.unshown.delete(ss)
      }
    }
    let oP = null;
    var EP = ts(5165),
      PP = ts(43012);
    const OP = "its script failed",
      zP = "the block and item tables did not load",
      hP = new Uint8Array(0);
    class pP {
      constructor(ss) {
        this.options = ss, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.hO = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== ss.module ? ss.write(0, yt.ae.WorldgenStarted, 0, 0, hP) : this.giveUp()
      }
      take(ss, Cs) {
        if (!(this.gone || null === this.worker && null === this.hO))
          if (ss === yt.ee.WorldgenSeed) {
            const ss = 0 === Cs.byteLength ? null : this.options.decodeSettings(Cs);
            null === ss ? this.release() : function(ss, Cs) {
              if ((null === ss || void 0 === ss ? void 0 : ss.byteLength) !== Cs.byteLength) return !1;
              for (let ts = 0; ts < ss.byteLength; ts++)
                if (ss[ts] !== Cs[ts]) return !1;
              return !0
            }(this.seed, Cs) || (this.seed = Cs.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: ss
            }, []), null !== ss ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (ss === yt.ee.Generate) {
          var ts;
          const ss = new DataView(Cs.buffer, Cs.byteOffset, yt.Zd),
            ks = null !== (ts = this.pool.pop()) && void 0 !== ts ? ts : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: ss.getUint32(0, !0),
            x: ss.getInt32(4, !0),
            y: ss.getInt32(8, !0),
            z: ss.getInt32(12, !0),
            bytes: ks
          }, [ks])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, yt.ae.WorldgenStarted, 0, 0, hP)))
      }
      stop() {
        var ss;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (ss = this.worker) || void 0 === ss || ss.terminate(), this.worker = null
      }
      post(ss, Cs) {
        var ts;
        null !== this.hO ? this.hO.push({
          message: ss,
          transfer: Cs
        }) : null === (ts = this.worker) || void 0 === ts || ts.postMessage(ss, Cs)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.hO ??= [])
      }
      endWorker() {
        var ss, Cs, ts;
        this.endWatch(), null === (ss = this.worker) || void 0 === ss || ss.terminate(), this.worker = null, null === (Cs = (ts = this.options).onMemoryGone) || void 0 === Cs || Cs.call(ts)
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
        } = this.options, Cs = this.createWorker;
        if (this.gone || null === ss || null === Cs) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let ts;
        this.startsWithoutResult++;
        try {
          ts = Cs()
        } catch (os) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", os), this.lastLoss = `it did not start (${String(os)})`, void this.start()
        }
        this.worker = ts, ts.onmessage = ss => {
          let {
            data: Cs
          } = ss;
          this.worker === ts && this.onReply(ts, Cs)
        }, ts.onerror = ss => {
          ss.preventDefault(), this.worker === ts && this.lose(ss.message || OP)
        };
        try {
          ts.postMessage({
            type: "start",
            module: ss,
            Zx: ks.f.Zx
          })
        } catch (os) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", os), this.lastLoss = `it could not be sent the module (${String(os)})`, ts.terminate(), this.worker = null, void this.start()
        }
        this.watch = new EE.h(EE.d, (ss => {
          this.lose((0, EE.j)(ss), (() => {
            this.options.onStartTimeout(ss)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ss, Cs) {
        switch (Cs.type) {
          case "started": {
            this.endWatch();
            const Cs = this.hO;
            if (null === Cs) {
              this.coreWaits = !1, this.options.write(0, yt.ae.WorldgenStarted, 0, 0, hP);
              break
            }
            this.hO = null;
            for (const {
                message: ts,
                transfer: ks
              }
              of Cs) ss.postMessage(ts, ks);
            break
          }
          case "lost":
            this.lose(Cs.reason);
            break;
          case "memory":
            var ts, ks;
            null === (ts = (ks = this.options).onMemoryStats) || void 0 === ts || ts.call(ks, Cs.stats);
            break;
          case "result":
            this.generated = !0, Cs.status !== yt.Gb.Trapped && (this.startsWithoutResult = 0), this.options.write(Cs.ticket, yt.ae.WorldgenResult, Cs.status, Cs.workerUs, new Uint8Array(Cs.bytes, 0, Cs.len)), this.recycle(Cs.bytes), Cs.spare && this.recycle(Cs.spare)
        }
      }
      lose(ss, Cs) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ss}`), this.lastLoss = ss, this.endWorker(), this.gone || (Cs ? Cs() : this.options.onWorkerLost(ss, this.generated), this.dropHeld(), this.hO = null, this.options.write(0, yt.ae.WorldgenLost, yt.he.Lost, 0, hP), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, yt.ae.WorldgenLost, yt.he.Gone, 0, hP)
      }
      endWatch() {
        var ss;
        null === (ss = this.watch) || void 0 === ss || ss.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.hO) {
          for (const {
              message: ss
            }
            of this.hO) "generate" === ss.type && this.recycle(ss.bytes);
          this.hO.length = 0
        }
      }
      recycle(ss) {
        this.pool.length < 16 && ss.byteLength > 0 && ss.byteLength <= 16384 && this.pool.push(ss)
      }
    }
    var xP = ts(40808),
      DP = ts(38),
      qP = ts(2857),
      fP = ts(44213),
      HP = ts(44399),
      TP = ts(39140),
      MP = ts(40799);
    const wP = (ss, Cs) => ss.includes(Cs),
      XP = ss => {
        try {
          return ss()
        } catch {
          return !1
        }
      },
      AP = -1,
      SP = ss => {
        try {
          return ss()
        } catch {
          return AP
        }
      };

    function uP(ss, Cs) {
      return {
        probe: (ts, ks, os) => {
          try {
            return ((ts, ks, os) => {
              switch (ts) {
                case yt.Bc.StackCheck:
                  return Cs.stackCheck() ? 1 : 0;
                case yt.Bc.ConfirmMesh:
                  return Cs.confirmMesh();
                case yt.Bc.IndexPassReplaced:
                  return Cs.indexPassReplaced() ? 1 : 0;
                case yt.Bc.ProductSubChanged:
                  return Cs.productSubChanged() ? 1 : 0;
                case yt.Bc.RenderStatus:
                  return Cs.LP();
                case yt.Bc.Held:
                  return Cs.hO();
                case yt.Bc.PlayerKilledSubs:
                  return Cs.playerKilledSubs();
                case yt.pb: {
                  const ts = Cs.getComplete();
                  return null === ts ? 0 : (0, No.n)(No.z, No.Y, [ts, new No.c((0, No.G)(ss()), ks, os)]).written
                }
                default:
                  return 0
              }
            })(ts, ks, os)
          } catch {
            return yt.uc
          }
        }
      }
    }
    class nP {
      constructor(ss) {
        this.write = ss, this.flagsWritten = 0, this.written = (0, No.r)(null)
      }
      kD(ss) {
        let {
          flags: Cs,
          values: ts
        } = ss;
        for (let ks = 0; ks < ts.length; ks++) this.value(ts[ks][0], ts[ks][1]);
        this.setFlags(Cs | yt.h.Ready)
      }
      value(ss, Cs) {
        this.written[ss] !== Cs && this.write(ss, Cs, 0) && (this.written[ss] = Cs)
      }
      setFlags(ss) {
        const Cs = ss & ~this.flagsWritten;
        0 !== Cs && this.write(yt.l.Flags, Cs, Cs) && (this.flagsWritten |= Cs)
      }
      originStackHit() {
        return this.write(yt.l.Flags, yt.h.OriginStackHit, yt.h.OriginStackHit)
      }
    }
    const vP = {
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
      lP = 1e3;
    let VP;
    const GP = ["length", 1, 2, void 0, null, 3, 0, "u", "c3RhY2", "cw==", 4, 5, "a", 1e5, 60, !1, 121, !0, 146, "e", 8, 16, 241, "uGX4nh", 512, 30, "012345", 78, 15, 56, "d", "c", 6, 59, 96, 113, 136, "b", 1023, 63, 128, 12, 255, 118, 32, 24, 7, 18, 10, 19, 64, 210, 65535, 212, 192, "string", "stack", "name", 55296, 56319, 56320, 65536, 237, 57343, 31, 224, 240, 25, 221, "Invalid byte index", 47, "g", "Invalid continuation byte", 206, 211, "r", "abc", 80, 909522486, 1549556828, 107, 256, "6789AB", "CDEF", "6789ab", "cdef", "ABCDEFGHI", "JKLMNOPQR", "STUVWXYZa", "bcdefghij", "klmnopqrs", "tuvwxyz01", "23456789+", "/", "f", 134, 79, 127, 2047, 2097151, 37, 203, 13, 22, 11, 17, 28, 34, 39, 14, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 9, 172, 40, 81, "o", 64512, "Lone s", "urroga", "te U+", " is no", "t a sc", "alar v", "alue", 4294967168, 4294965248, 4294901760, 4292870144, 106, 102, 186, 2048, 248, 1114111, "Invalid UTF-8 detected", "3.0.0", "undefi", "ned", 167, 191, 234, "functi", "on", "n", "t", "ba7816bf8f01c", "fea414140de5d", "ae2223b00361a", "396177a9cb410", "ff61f20015ad", 95, 180, 157, 140, 97, 100, 117, 182, 87, 208, 213, 29, "__GLOB", "AL__HE", "LPERS_", "_", "protot", "ype", "decode", "p", "5", "I=", "eTR5bm", "v", "s=", "=", ";", 131, "J", "C", 1e3, "expire", ";path=", "Pd", "s", "O", "chEven", "dispat", "now", "w", "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", 120, "q", "Q", "V", "k", 82, "D", 85, "z", "None", 243, 200, "En", "h", "l", "tOverw", "ritten", "plete"];

    function aP(...ss) {
      if (ss[GP[0]] = GP[5], ss[GP[6]] === GP[23]) return ss[GP[1]] + ss[GP[2]]
    }

    function FP() {}

    function BP() {
      BP = function() {}
    }
    VP = function(ss) {
      let Cs = arguments[GP[0]] > GP[1] && arguments[GP[1]] !== GP[3] ? arguments[GP[1]] : () => GP[4],
        ts = arguments[GP[0]] > GP[2] && arguments[GP[2]] !== GP[3] ? arguments[GP[2]] : GP[4],
        ks = arguments[GP[0]] > GP[5] && arguments[GP[5]] !== GP[3] ? arguments[GP[5]] : "";
      const os = window,
        Es = (GP[6], No[GP[7]])("RXJyb3" + GP[244]),
        Ps = (GP[6], No[GP[7]])(GP[8] + GP[247]),
        Os = (GP[6], No[GP[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        hs = (GP[6], No[GP[7]])(GP[8] + "tUcmFjZUxpbWl0"),
        ps = (GP[6], No[GP[7]])("bmF0aXZl"),
        xs = [(GP[6], No[GP[7]])("bWFpbi5qcw=="), (GP[6], No[GP[7]])("aW5kZXguanM="), (GP[6], No[GP[7]])("dXNlcnNjcmlwdA=="), (GP[6], No[GP[7]])("Y29udGVudC5q" + GP[9]), (GP[6], No[GP[7]])("b3B0aW9ucy5q" + GP[9]), (GP[6], No[GP[7]])("cG9wdXAuanM="), (GP[6], No[GP[7]])("LnVzZXIuanM="), (GP[6], No[GP[7]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        Ds = function(ss) {
          let Cs = arguments[GP[0]] > GP[1] && arguments[GP[1]] !== GP[3] ? arguments[GP[1]] : GP[15];
          const ts = os[Es],
            ks = ts;
          try {
            if (ks[hs] < GP[13]) {
              function Ts(...ss) {
                ss[GP[0]] = GP[6]
              }
              "Bo8EJT" in FP && Ts(), ks[hs] = GP[13]
            }
          } catch {
            return GP[4]
          }
          let zs = "string" === typeof(ps = (new ts)[Ps]) ? ps : `${ps}`;
          var ps;
          const Ds = {},
            qs = ks[Os];
          typeof qs === GP[214] + GP[215] && (GP[6], No[GP[216]])(qs, ts, [Ds]);
          let fs = Ds[Ps];
          if (Cs) {
            function Ms(...ss) {
              BP(ss[GP[0]] = GP[6], ss[GP[18]] = function(...Cs) {
                return Cs[GP[0]] = GP[2], ss[GP[1]]({}, Cs[GP[6]], Cs[GP[1]])
              }, ss[GP[1]] = function(...Cs) {
                if (BP(Cs[GP[0]] = GP[5], Cs[GP[12]] = {}), Cs[GP[6]][Cs[GP[1]] + Cs[GP[2]]] !== GP[3]) return Cs[GP[6]][Cs[GP[1]] + Cs[GP[2]]];
                if (Cs[GP[1]] === Cs[GP[2]]) return GP[17];
                for (Cs[GP[10]] = GP[6]; Cs[GP[10]] < Cs[GP[1]].length; Cs[GP[10]]++) Cs[GP[12]][Cs[GP[1]][Cs[GP[10]]]] === GP[3] && (Cs[GP[12]][Cs[GP[1]][Cs[GP[10]]]] = GP[6]), Cs[GP[12]][Cs[GP[2]][Cs[GP[10]]]] === GP[3] && (Cs[GP[12]][Cs[GP[2]][Cs[GP[10]]]] = GP[6]), BP(Cs[GP[12]][Cs[GP[1]][Cs[GP[10]]]]++, Cs[GP[12]][Cs[GP[2]][Cs[GP[10]]]]--);
                for (Cs[GP[14]] in Cs[GP[12]])
                  if (Cs[GP[12]][Cs[GP[14]]] !== GP[6]) return Cs[GP[6]][Cs[GP[1]] + Cs[GP[2]]] = GP[15], GP[15];
                for (Cs[-GP[16]] = GP[1]; Cs[-GP[16]] < Cs[GP[1]].length; Cs[-GP[16]]++)
                  if (ss[GP[1]](Cs[GP[6]], Cs[GP[1]].substr(GP[6], Cs[-GP[16]]), Cs[GP[2]].substr(GP[6], Cs[-GP[16]])) && ss[GP[1]](Cs[GP[6]], Cs[GP[1]].substr(Cs[-GP[16]]), Cs[GP[2]].substr(Cs[-GP[16]])) || ss[GP[1]](Cs[GP[6]], Cs[GP[1]].substr(GP[6], Cs[-GP[16]]), Cs[GP[2]].substr(Cs[GP[2]].length - Cs[-GP[16]])) && ss[GP[1]](Cs[GP[6]], Cs[GP[1]].substr(Cs[-GP[16]]), Cs[GP[2]].substr(GP[6], Cs[GP[2]].length - Cs[-GP[16]]))) return Cs[GP[6]][Cs[GP[1]] + Cs[GP[2]]] = GP[17], GP[17];
                return Cs[GP[6]][Cs[GP[1]] + Cs[GP[2]]] = GP[15], GP[15]
              }, console.log(ss[GP[18]]))
            }
            "WVp13s" + GP[273] in FP && Ms(), zs = (GP[6], DP[GP[19]])(zs), typeof fs === GP[55] && (fs = (GP[6], DP[GP[19]])(fs))
          }
          const Hs = ss ? xs[GP[0]] : xs[GP[0]] - GP[1];
          for (let ws = GP[6]; ws < Hs; ws++) {
            function Xs(...ss) {
              BP(ss[GP[0]] = GP[6], ss[GP[53]] = function(...ss) {
                function Cs(ss, Cs) {
                  return Ps(os(Os(ss), Os(Cs)))
                }

                function ks(...ss) {
                  return ss[GP[0]] = GP[5],
                    function(...ss) {
                      var Cs, ts, ks, os;
                      for (BP(ss[GP[0]] = GP[2], ss[GP[12]] = ss[GP[1]].length, ss[GP[5]] = Array()), ss[GP[10]] = Array(Math.ceil(ss[GP[6]].length / GP[2])), Cs = GP[6]; Cs < ss[GP[10]].length; Cs++) ss[GP[10]][Cs] = ss[GP[6]].charCodeAt(Cs * GP[2]) << GP[20] | ss[GP[6]].charCodeAt(Cs * GP[2] + GP[1]);
                      for (; ss[GP[10]].length > GP[6];) {
                        for (BP(os = Array(), ks = GP[6]), Cs = GP[6]; Cs < ss[GP[10]].length; Cs++) BP(ks = (ks << GP[21]) + ss[GP[10]][Cs], ts = Math.floor(ks / ss[GP[12]]), ks -= ts * ss[GP[12]]), (os.length > GP[6] || ts > GP[6]) && (os[os.length] = ts);
                        BP(ss[GP[5]][ss[GP[5]].length] = ks, ss[GP[10]] = os)
                      }
                      for (ss[-GP[35]] = "", Cs = ss[GP[5]].length - GP[1]; Cs >= GP[6]; Cs--) ss[-GP[35]] += ss[GP[1]].charAt(ss[GP[5]][Cs]);
                      for (ss[-GP[36]] = Math.ceil(ss[GP[6]].length * GP[20] / (Math.log(ss[GP[1]].length) / Math.log(GP[2]))), Cs = ss[-GP[35]].length; Cs < ss[-GP[36]]; Cs++) ss[-GP[35]] = ss[GP[1]][GP[6]] + ss[-GP[35]];
                      return ss[-GP[35]]
                    }(os(Os(ss[GP[6]]), Os(ss[GP[1]])), ss[GP[2]])
                }

                function os(...ss) {
                  BP(ss[GP[0]] = GP[2], ss[GP[2]] = zs(ss[GP[6]])), ss[GP[2]].length > GP[21] && (ss[GP[2]] = ws(ss[GP[2]], ss[GP[6]].length * GP[20]));
                  var Cs = Array(GP[21]),
                    ts = Array(GP[21]);
                  for (ss[GP[22]] = GP[6]; ss[GP[22]] < GP[21]; ss[GP[22]]++) BP(Cs[ss[GP[22]]] = ss[GP[2]][ss[GP[22]]] ^ GP[78], ts[ss[GP[22]]] = ss[GP[2]][ss[GP[22]]] ^ GP[79]);
                  return ss[GP[10]] = ws(Cs.concat(zs(ss[GP[1]])), GP[24] + ss[GP[1]].length * GP[20]), hs(ws(ts.concat(ss[GP[10]]), aP(GP[23], GP[24], GP[81])))
                }

                function Es(...Cs) {
                  Cs[GP[0]] = GP[1];
                  try {
                    ss[-GP[25]]
                  } catch (ts) {
                    ss[-GP[25]] = GP[6]
                  }
                  for (BP(Cs[-GP[27]] = ss[-GP[25]] ? GP[26] + GP[82] + GP[83] : GP[26] + GP[84] + GP[85], Cs[GP[2]] = "", Cs[GP[5]] = GP[3]), Cs[GP[10]] = GP[6]; Cs[GP[10]] < Cs[GP[6]].length; Cs[GP[10]]++) BP(Cs[GP[5]] = Cs[GP[6]].charCodeAt(Cs[GP[10]]), Cs[GP[2]] += Cs[-GP[27]].charAt(Cs[GP[5]] >>> GP[10] & GP[28]) + Cs[-GP[27]].charAt(Cs[GP[5]] & GP[28]));
                  return Cs[GP[2]]
                }

                function Ps(...Cs) {
                  Cs[GP[0]] = GP[1];
                  try {
                    ss[-GP[29]]
                  } catch (ts) {
                    ss[-GP[29]] = ""
                  }
                  for (BP(Cs[GP[12]] = GP[86] + GP[87] + GP[88] + GP[89] + GP[90] + GP[91] + GP[92] + GP[93], Cs[-GP[33]] = "", Cs[GP[31]] = Cs[GP[6]].length), Cs[GP[30]] = GP[6]; Cs[GP[30]] < Cs[GP[31]]; Cs[GP[30]] += GP[5])
                    for (Cs[-GP[34]] = Cs[GP[6]].charCodeAt(Cs[GP[30]]) << GP[21] | (Cs[GP[30]] + GP[1] < Cs[GP[31]] ? Cs[GP[6]].charCodeAt(Cs[GP[30]] + GP[1]) << GP[20] : GP[6]) | (Cs[GP[30]] + GP[2] < Cs[GP[31]] ? Cs[GP[6]].charCodeAt(Cs[GP[30]] + GP[2]) : GP[6]), Cs[GP[32]] = GP[6]; Cs[GP[32]] < GP[10]; Cs[GP[32]]++) Cs[GP[30]] * GP[20] + Cs[GP[32]] * GP[32] > Cs[GP[6]].length * GP[20] ? Cs[-GP[33]] += ss[-GP[29]] : Cs[-GP[33]] += Cs[GP[12]].charAt(Cs[-GP[34]] >>> GP[32] * (GP[5] - Cs[GP[32]]) & GP[39]);
                  return Cs[-GP[33]]
                }

                function Os(...ss) {
                  var Cs, ts;
                  for (BP(ss[GP[0]] = GP[1], ss[GP[1]] = "", ss[GP[37]] = -GP[1]); ++ss[GP[37]] < ss[GP[6]].length;) BP(Cs = ss[GP[6]].charCodeAt(ss[GP[37]]), ts = ss[GP[37]] + GP[1] < ss[GP[6]].length ? ss[GP[6]].charCodeAt(ss[GP[37]] + GP[1]) : GP[6]), GP[58] <= Cs && Cs <= GP[59] && GP[60] <= ts && ts <= GP[63] && BP(Cs = GP[61] + ((Cs & GP[38]) << GP[48]) + (ts & GP[38]), ss[GP[37]]++), Cs <= GP[97] ? ss[GP[1]] += String.fromCharCode(Cs) : Cs <= GP[98] ? ss[GP[1]] += String.fromCharCode(GP[54] | Cs >>> GP[32] & GP[64], GP[40] | Cs & GP[39]) : Cs <= GP[52] ? ss[GP[1]] += String.fromCharCode(GP[65] | Cs >>> GP[41] & GP[28], GP[40] | Cs >>> GP[32] & GP[39], GP[40] | Cs & GP[39]) : Cs <= GP[99] && (ss[GP[1]] += String.fromCharCode(GP[66] | Cs >>> GP[47] & GP[46], GP[40] | Cs >>> GP[41] & GP[39], GP[40] | Cs >>> GP[32] & GP[39], GP[40] | Cs & GP[39]));
                  return ss[GP[1]]
                }

                function zs(...ss) {
                  for (BP(ss[GP[0]] = GP[1], ss[GP[12]] = Array(ss[GP[6]].length >> GP[2])), ss[GP[2]] = GP[6]; ss[GP[2]] < ss[GP[12]].length; ss[GP[2]]++) ss[GP[12]][ss[GP[2]]] = GP[6];
                  for (ss[GP[2]] = GP[6]; ss[GP[2]] < ss[GP[6]].length * GP[20]; ss[GP[2]] += GP[20]) ss[GP[12]][ss[GP[2]] >> GP[11]] |= (ss[GP[6]].charCodeAt(ss[GP[2]] / GP[20]) & GP[42]) << GP[45] - ss[GP[2]] % GP[44];
                  return ss[GP[12]]
                }

                function hs(...ss) {
                  for (BP(ss[GP[0]] = GP[1], ss[GP[1]] = ""), ss[GP[37]] = GP[6]; ss[GP[37]] < ss[GP[6]].length * GP[44]; ss[GP[37]] += GP[20]) ss[GP[1]] += String.fromCharCode(ss[GP[6]][ss[GP[37]] >> GP[11]] >>> GP[45] - ss[GP[37]] % GP[44] & GP[42]);
                  return ss[GP[1]]
                }

                function ps(...ss) {
                  return ss[GP[0]] = GP[2], ss[GP[6]] >>> ss[GP[1]] | ss[GP[6]] << GP[44] - ss[GP[1]]
                }

                function xs(...ss) {
                  return ss[GP[0]] = GP[2], ss[GP[6]] >>> ss[GP[1]]
                }

                function Ds(...ss) {
                  return ss[GP[0]] = GP[5], ss[GP[6]] & ss[GP[1]] ^ ~ss[GP[6]] & ss[GP[2]]
                }

                function qs(ss, Cs, ts) {
                  return ss & Cs ^ ss & ts ^ Cs & ts
                }

                function fs(...ss) {
                  return ss[GP[0]] = GP[1], ps(ss[GP[6]], GP[2]) ^ ps(ss[GP[6]], GP[102]) ^ ps(ss[GP[6]], GP[103])
                }

                function Hs(...ss) {
                  return ss[GP[0]] = GP[1], ps(ss[GP[6]], GP[32]) ^ ps(ss[GP[6]], GP[104]) ^ ps(ss[GP[6]], GP[67])
                }

                function Ts(...ss) {
                  return ss[GP[0]] = GP[1], ps(ss[GP[6]], GP[46]) ^ ps(ss[GP[6]], GP[47]) ^ xs(ss[GP[6]], GP[5])
                }

                function Ms(...ss) {
                  return ss[GP[0]] = GP[1], ps(ss[GP[6]], GP[105]) ^ ps(ss[GP[6]], GP[49]) ^ xs(ss[GP[6]], GP[48])
                }

                function ws(...Cs) {
                  var ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, ws, As;
                  for (BP(Cs[GP[0]] = GP[2], Cs[GP[12]] = new Array(GP[176], -GP[177], GP[178], -GP[179], GP[180], -GP[181], GP[182], GP[183]), Cs[GP[37]] = new Array(GP[50])), BP(Cs[GP[6]][Cs[GP[1]] >> GP[11]] |= GP[40] << GP[45] - Cs[GP[1]] % GP[44], Cs[GP[6]][(Cs[GP[1]] + GP[50] >> GP[184] << GP[10]) + GP[28]] = Cs[GP[1]]), ps = GP[6]; ps < Cs[GP[6]].length; ps += GP[21]) {
                    for (BP(ts = Cs[GP[12]][GP[6]], ks = Cs[GP[12]][GP[1]], os = Cs[GP[12]][GP[2]], Es = Cs[GP[12]][GP[5]], Ps = Cs[GP[12]][GP[10]], Os = Cs[GP[12]][GP[11]], zs = Cs[GP[12]][GP[32]], hs = Cs[GP[12]][GP[46]]), xs = GP[6]; xs < GP[50]; xs++) BP(xs < GP[21] ? Cs[GP[37]][xs] = Cs[GP[6]][xs + ps] : Cs[GP[37]][xs] = Xs(Xs(Xs(Ms(Cs[GP[37]][xs - GP[2]]), Cs[GP[37]][xs - GP[46]]), Ts(Cs[GP[37]][xs - GP[28]])), Cs[GP[37]][xs - GP[21]]), ws = Xs(Xs(Xs(Xs(hs, Hs(Ps)), Ds(Ps, Os, zs)), ss[GP[51]][xs]), Cs[GP[37]][xs]), As = Xs(fs(ts), qs(ts, ks, os)), hs = zs, zs = Os, Os = Ps, Ps = Xs(Es, ws), Es = os, os = ks, ks = ts, ts = Xs(ws, As));
                    BP(Cs[GP[12]][GP[6]] = Xs(ts, Cs[GP[12]][GP[6]]), Cs[GP[12]][GP[1]] = Xs(ks, Cs[GP[12]][GP[1]]), Cs[GP[12]][GP[2]] = Xs(os, Cs[GP[12]][GP[2]]), Cs[GP[12]][GP[5]] = Xs(Es, Cs[GP[12]][GP[5]]), Cs[GP[12]][GP[10]] = Xs(Ps, Cs[GP[12]][GP[10]]), Cs[GP[12]][GP[11]] = Xs(Os, Cs[GP[12]][GP[11]]), Cs[GP[12]][GP[32]] = Xs(zs, Cs[GP[12]][GP[32]]), Cs[GP[12]][GP[46]] = Xs(hs, Cs[GP[12]][GP[46]]))
                  }
                  return Cs[GP[12]]
                }

                function Xs(ss, Cs) {
                  var ts = (ss & GP[52]) + (Cs & GP[52]);
                  return (ss >> GP[21]) + (Cs >> GP[21]) + (ts >> GP[21]) << GP[21] | ts & GP[52]
                }
                return BP(ss[GP[0]] = GP[6], ss[-GP[25]] = GP[6], ss[-GP[29]] = ""), ss[GP[51]] = new Array(GP[112], GP[113], -GP[114], -GP[115], GP[116], GP[117], -GP[118], -GP[119], -GP[120], GP[121], GP[122], GP[123], GP[124], -GP[125], -GP[126], -GP[127], -GP[128], -GP[129], GP[130], GP[131], GP[132], GP[133], GP[134], GP[135], -GP[136], -GP[137], -GP[138], -GP[139], -GP[140], -GP[141], GP[142], GP[143], GP[144], GP[145], GP[146], GP[147], GP[148], GP[149], -GP[150], -GP[151], -GP[152], -GP[153], -GP[154], -GP[155], -GP[156], -GP[157], -GP[158], GP[159], GP[160], GP[161], GP[162], GP[163], GP[164], GP[165], GP[166], GP[167], GP[168], GP[169], -GP[170], -GP[171], -GP[172], -GP[173], -GP[174], -GP[175]), {
                  hex: function(...ss) {
                    return ss[GP[0]] = GP[1], Es(function(...ss) {
                      return ss[GP[0]] = GP[1], hs(ws(zs(ss[GP[6]]), ss[GP[6]].length * GP[20]))
                    }(Os(ss[GP[6]])))
                  },
                  b64: Cs,
                  any: ks,
                  hex_hmac: function(...ss) {
                    return ss[GP[0]] = GP[2], Es(os(Os(ss[GP[6]]), Os(ss[GP[1]])))
                  },
                  b64_hmac: Cs,
                  any_hmac: ks
                }
              }(), console.log(ss[GP[53]]))
            }
            if ("l5PamB" in FP && Xs(), wP(zs, xs[ws])) {
              function As() {
                var ss = function(...ss) {
                  BP(ss[GP[0]] = GP[1], this.capacity = ss[GP[6]], this.length = GP[6], this.map = {}, this.head = GP[4], this.tail = GP[4])
                };
                BP(ss.prototype.get = function(...ss) {
                  var Cs;
                  return BP(ss[GP[0]] = GP[1], Cs = this.map[ss[GP[6]]]), Cs ? (this.remove(Cs), this.insert(Cs.key, Cs.val), Cs.val) : -GP[1]
                }, ss.prototype.put = function(ss, Cs) {
                  this.map[ss] ? (this.remove(this.map[ss]), this.insert(ss, Cs)) : this.length === this.capacity ? (this.remove(this.head), this.insert(ss, Cs)) : (this.insert(ss, Cs), this.length++)
                }, ss.prototype.remove = function(...ss) {
                  BP(ss[GP[0]] = GP[1], ss[GP[54]] = ss[GP[6]].prev, ss[GP[2]] = ss[GP[6]].next), ss[GP[2]] && (ss[GP[2]].prev = ss[GP[54]]), ss[GP[54]] && (ss[GP[54]].next = ss[GP[2]]), this.head === ss[GP[6]] && (this.head = ss[GP[2]]), this.tail === ss[GP[6]] && (this.tail = ss[GP[54]]), delete this.map[ss[GP[6]].key]
                }, ss.prototype.insert = function(ss, Cs) {
                  var ts = new List(ss, Cs);
                  BP(this.tail ? (this.tail.next = ts, ts.prev = this.tail, this.tail = ts) : (this.tail = ts, this.head = ts), this.map[ss] = ts)
                }, console.log(ss))
              }
              return "zifna_P" in FP && As(), {
                [GP[56]]: zs,
                [GP[57]]: xs[ws]
              }
            }
            if (typeof fs === GP[55] && wP(fs, xs[ws])) {
              function Ss(...ss) {
                ss[GP[0]] = GP[6]
              }
              return "vuf3Qq" in FP && Ss(), {
                [GP[56]]: fs,
                [GP[57]]: xs[ws]
              }
            }
          }
          return GP[4]
        },
        qs = function(ss) {
          "Yk5Xk6y" in FP && function() {
            ! function(...ss) {
              function Cs(...ss) {
                for (BP(ss[GP[0]] = GP[1], ss[GP[1]] = [], ss[GP[2]] = GP[6], ss[GP[5]] = ss[GP[6]].length, ss[GP[40]] = GP[3], ss[GP[19]] = GP[3]); ss[GP[2]] < ss[GP[5]];) BP(ss[GP[40]] = ss[GP[6]].charCodeAt(ss[GP[2]]++), ss[GP[40]] >= GP[58] && ss[GP[40]] <= GP[59] && ss[GP[2]] < ss[GP[5]] ? (ss[GP[19]] = ss[GP[6]].charCodeAt(ss[GP[2]]++), (ss[GP[19]] & GP[189]) == GP[60] ? ss[GP[1]].push(((ss[GP[40]] & GP[38]) << GP[48]) + (ss[GP[19]] & GP[38]) + GP[61]) : (ss[GP[1]].push(ss[GP[40]]), ss[GP[2]]--)) : ss[GP[1]].push(ss[GP[40]]));
                return ss[GP[1]]
              }

              function ts(...Cs) {
                for (BP(Cs[GP[0]] = GP[1], Cs[GP[12]] = Cs[GP[6]].length, Cs[GP[37]] = -GP[1], Cs[GP[5]] = GP[3], Cs[GP[62]] = ""); ++Cs[GP[37]] < Cs[GP[12]];) Cs[GP[5]] = Cs[GP[6]][Cs[GP[37]]], Cs[GP[5]] > GP[52] && BP(Cs[GP[5]] -= GP[61], Cs[GP[62]] += ss[GP[1]](Cs[GP[5]] >>> GP[48] & GP[38] | GP[58]), Cs[GP[5]] = GP[60] | Cs[GP[5]] & GP[38]), Cs[GP[62]] += ss[GP[1]](Cs[GP[5]]);
                return Cs[GP[62]]
              }

              function ks(ss) {
                if (ss >= GP[58] && ss <= GP[63]) throw Error(GP[190] + GP[191] + GP[192] + ss.toString(GP[21]).toUpperCase() + (GP[193] + GP[194] + GP[195] + GP[196]))
              }

              function os(...Cs) {
                return Cs[GP[0]] = GP[2], ss[GP[1]](Cs[GP[6]] >> Cs[GP[1]] & GP[39] | GP[40])
              }

              function Es(...Cs) {
                return Cs[GP[0]] = GP[1], (Cs[GP[6]] & GP[197]) == GP[6] ? ss[GP[1]](Cs[GP[6]]) : (Cs[GP[12]] = "", (Cs[GP[6]] & GP[198]) == GP[6] ? Cs[GP[12]] = ss[GP[1]](Cs[GP[6]] >> GP[32] & GP[64] | GP[54]) : (Cs[GP[6]] & GP[199]) == GP[6] ? BP(ks(Cs[GP[6]]), Cs[GP[12]] = ss[GP[1]](Cs[GP[6]] >> GP[41] & GP[28] | GP[65]), Cs[GP[12]] += os(Cs[GP[6]], GP[32])) : (Cs[GP[6]] & GP[200]) == GP[6] && BP(Cs[GP[12]] = ss[GP[1]](Cs[GP[6]] >> GP[47] & GP[46] | GP[66]), Cs[GP[12]] += os(Cs[GP[6]], GP[41]), Cs[GP[12]] += os(Cs[GP[6]], GP[32])), Cs[GP[12]] += ss[GP[1]](Cs[GP[6]] & GP[39] | GP[40]), Cs[GP[12]])
              }

              function Ps(ss) {
                var ts, ks, os, Ps, Os = Cs(ss);
                for (BP(ts = Os.length, ks = -GP[1], os = void 0, Ps = ""); ++ks < ts;) BP(os = Os[ks], Ps += Es(os));
                return Ps
              }

              function Os(...Cs) {
                if (Cs[GP[0]] = GP[6], ss[GP[2]] >= ss[-GP[68]]) throw Error(GP[69]);
                if (BP(Cs[GP[31]] = ss[GP[10]][ss[GP[2]]] & GP[42], ss[GP[2]]++), (Cs[GP[31]] & GP[54]) == GP[40]) return Cs[GP[31]] & GP[39];
                throw Error(GP[72])
              }

              function zs(...Cs) {
                if (BP(Cs[GP[0]] = GP[6], Cs[GP[31]] = GP[3], Cs[-GP[70]] = GP[3], Cs[GP[67]] = GP[3], Cs[-GP[73]] = GP[3], Cs[GP[71]] = GP[3]), ss[GP[2]] > ss[-GP[68]]) throw Error(GP[69]);
                if (ss[GP[2]] == ss[-GP[68]]) return GP[15];
                if (BP(Cs[GP[31]] = ss[GP[10]][ss[GP[2]]] & GP[42], ss[GP[2]]++), (Cs[GP[31]] & GP[40]) == GP[6]) return Cs[GP[31]];
                if ((Cs[GP[31]] & GP[65]) == GP[54]) {
                  if (BP(Cs[-GP[70]] = Os(), Cs[GP[71]] = (Cs[GP[31]] & GP[64]) << GP[32] | Cs[-GP[70]]), Cs[GP[71]] >= GP[40]) return Cs[GP[71]];
                  throw Error(GP[72])
                }
                if ((Cs[GP[31]] & GP[66]) == GP[65]) {
                  if (BP(Cs[-GP[70]] = Os(), Cs[GP[67]] = Os(), Cs[GP[71]] = (Cs[GP[31]] & GP[28]) << GP[41] | Cs[-GP[70]] << GP[32] | Cs[GP[67]]), Cs[GP[71]] >= GP[204]) return ks(Cs[GP[71]]), Cs[GP[71]];
                  throw Error(GP[72])
                }
                if ((Cs[GP[31]] & GP[205]) == GP[66] && (BP(Cs[-GP[70]] = Os(), Cs[GP[67]] = Os(), Cs[-GP[73]] = Os(), Cs[GP[71]] = (Cs[GP[31]] & GP[46]) << GP[47] | Cs[-GP[70]] << GP[41] | Cs[GP[67]] << GP[32] | Cs[-GP[73]]), Cs[GP[71]] >= GP[61] && Cs[GP[71]] <= GP[206])) return Cs[GP[71]];
                throw Error(GP[207])
              }

              function hs(...ks) {
                for (BP(ks[GP[0]] = GP[1], ss[GP[10]] = Cs(ks[GP[6]]), ss[-GP[68]] = ss[GP[10]].length, ss[GP[2]] = GP[6], ks[GP[1]] = [], ks[GP[74]] = GP[3]);
                  (ks[GP[74]] = zs()) !== GP[15];) ks[GP[1]].push(ks[GP[74]]);
                return ts(ks[GP[1]])
              }
              BP(ss[GP[0]] = GP[1], ss[GP[1]] = String.fromCharCode), BP(ss[GP[10]] = GP[3], ss[-GP[68]] = GP[3], ss[GP[2]] = GP[3]), BP(ss[GP[6]].version = GP[208], ss[GP[6]].encode = Ps, ss[GP[6]].decode = hs)
            }(typeof exports === GP[209] + GP[210] ? this.utf8 = {} : exports)
          }();
          let Cs = arguments[GP[0]] > GP[1] && arguments[GP[1]] !== GP[3] ? arguments[GP[1]] : GP[15];
          return Ds(ss, Cs) !== GP[4]
        };
      let fs = GP[4],
        Hs = GP[4],
        Ts = GP[4],
        Ms = GP[4],
        ws = GP[4],
        Xs = GP[4];
      const As = (...ss) => {
        ss[GP[0]] = GP[1];
        try {
          return ss[GP[6]]()
        } catch {
          return GP[17]
        }
      };
      let Ss = GP[15];
      const us = () => {
          !Ss && (GP[6], No[GP[246]])() && (Ss = GP[17])
        },
        ns = (...ss) => {
          ss[GP[0]] = GP[1];
          try {
            return ss[GP[6]]()
          } catch {
            return GP[3]
          }
        },
        vs = (...ss) => {
          ss[GP[0]] = GP[1];
          try {
            return ss[GP[6]](), GP[17]
          } catch {
            return GP[15]
          }
        },
        ls = (GP[6], No[GP[7]])("a29qbzYzb25i"),
        Vs = (GP[6], No[GP[75]])(GP[4]);
      let Gs = GP[4],
        as = GP[15],
        Fs = GP[15];
      const Bs = (GP[6], No[GP[75]])(GP[4]);
      let bs = GP[6];
      const cs = (GP[6], No[GP[75]])(GP[4]);
      let Ks = GP[6];
      const Rs = (GP[6], No[GP[75]])(GP[4]);
      let Ls = GP[15],
        gs = GP[15];
      const Us = (...Cs) => {
          if (Cs[GP[0]] = GP[2], Cs[GP[6]] === ss) return void(Gs === GP[4] ? Gs = typeof Cs[GP[1]] === GP[268] ? Cs[GP[1]] : -GP[1] : as = GP[17]);
          const ts = Vs[Cs[GP[6]]];
          if (!Cs[GP[1]]) return void(ts && (Fs = GP[17]));
          if (Cs[GP[6]] !== ls) {
            function os(...ss) {
              BP(ss[GP[0]] = GP[6], ss[-GP[187]] = function() {
                var ss, Cs, ts = GP[6];

                function ks(...Cs) {
                  return Cs[GP[0]] = GP[2],
                    function(...Cs) {
                      Cs[GP[0]] = GP[1];
                      for (BP(Cs[GP[95]] = GP[86] + GP[87] + GP[88] + GP[89] + GP[90] + GP[91] + GP[92] + GP[93], Cs[GP[2]] = "", Cs[GP[5]] = Cs[GP[6]].length), Cs[GP[30]] = GP[6]; Cs[GP[30]] < Cs[GP[5]]; Cs[GP[30]] += GP[5])
                        for (Cs[GP[11]] = Cs[GP[6]].charCodeAt(Cs[GP[30]]) << GP[21] | (Cs[GP[30]] + GP[1] < Cs[GP[5]] ? Cs[GP[6]].charCodeAt(Cs[GP[30]] + GP[1]) << GP[20] : GP[6]) | (Cs[GP[30]] + GP[2] < Cs[GP[5]] ? Cs[GP[6]].charCodeAt(Cs[GP[30]] + GP[2]) : GP[6]), Cs[GP[94]] = GP[6]; Cs[GP[94]] < GP[10]; Cs[GP[94]]++) Cs[GP[30]] * GP[20] + Cs[GP[94]] * GP[32] > Cs[GP[6]].length * GP[20] ? Cs[GP[2]] += ss : Cs[GP[2]] += Cs[GP[95]].charAt(Cs[GP[11]] >>> GP[32] * (GP[5] - Cs[GP[94]]) & GP[39]);
                      return Cs[GP[2]]
                    }(Es(Os(Cs[GP[6]]), Os(Cs[GP[1]])))
                }

                function os(...ss) {
                  return ss[GP[0]] = GP[5],
                    function(...ss) {
                      var Cs, ts, ks, os;
                      for (BP(ss[GP[0]] = GP[2], ss[GP[12]] = ss[GP[1]].length, ss[GP[5]] = Array()), ss[-GP[32]] = Array(Math.ceil(ss[GP[6]].length / GP[2])), Cs = GP[6]; Cs < ss[-GP[32]].length; Cs++) ss[-GP[32]][Cs] = ss[GP[6]].charCodeAt(Cs * GP[2]) << GP[20] | ss[GP[6]].charCodeAt(Cs * GP[2] + GP[1]);
                      for (; ss[-GP[32]].length > GP[6];) {
                        for (BP(os = Array(), ks = GP[6]), Cs = GP[6]; Cs < ss[-GP[32]].length; Cs++) BP(ks = (ks << GP[21]) + ss[-GP[32]][Cs], ts = Math.floor(ks / ss[GP[12]]), ks -= ts * ss[GP[12]]), (os.length > GP[6] || ts > GP[6]) && (os[os.length] = ts);
                        BP(ss[GP[5]][ss[GP[5]].length] = ks, ss[-GP[32]] = os)
                      }
                      for (ss[GP[96]] = "", Cs = ss[GP[5]].length - GP[1]; Cs >= GP[6]; Cs--) ss[GP[96]] += ss[GP[1]].charAt(ss[GP[5]][Cs]);
                      for (ss[GP[19]] = Math.ceil(ss[GP[6]].length * GP[20] / (Math.log(ss[GP[1]].length) / Math.log(GP[2]))), Cs = ss[GP[96]].length; Cs < ss[GP[19]]; Cs++) ss[GP[96]] = ss[GP[1]][GP[6]] + ss[GP[96]];
                      return ss[GP[96]]
                    }(Es(Os(ss[GP[6]]), Os(ss[GP[1]])), ss[GP[2]])
                }

                function Es(...ss) {
                  BP(ss[GP[0]] = GP[2], ss[-GP[77]] = zs(ss[GP[6]])), ss[-GP[77]].length > GP[21] && (ss[-GP[77]] = ws(ss[-GP[77]], ss[GP[6]].length * GP[20]));
                  var Cs = Array(GP[21]),
                    ts = Array(GP[21]);
                  for (ss[-GP[39]] = GP[6]; ss[-GP[39]] < GP[21]; ss[-GP[39]]++) BP(Cs[ss[-GP[39]]] = ss[-GP[77]][ss[-GP[39]]] ^ GP[78], ts[ss[-GP[39]]] = ss[-GP[77]][ss[-GP[39]]] ^ GP[79]);
                  return ss[GP[80]] = ws(Cs.concat(zs(ss[GP[1]])), GP[24] + ss[GP[1]].length * GP[20]), hs(ws(ts.concat(ss[GP[80]]), aP(GP[23], GP[24], GP[81])))
                }

                function Ps(ss) {
                  var Cs, ks, os, Es;
                  for (BP(Cs = ts ? GP[26] + GP[82] + GP[83] : GP[26] + GP[84] + GP[85], ks = "", os = void 0), Es = GP[6]; Es < ss.length; Es++) BP(os = ss.charCodeAt(Es), ks += Cs.charAt(os >>> GP[10] & GP[28]) + Cs.charAt(os & GP[28]));
                  return ks
                }

                function Os(...ss) {
                  var Cs, ts;
                  for (BP(ss[GP[0]] = GP[1], ss[GP[12]] = "", ss[GP[37]] = -GP[1]); ++ss[GP[37]] < ss[GP[6]].length;) BP(Cs = ss[GP[6]].charCodeAt(ss[GP[37]]), ts = ss[GP[37]] + GP[1] < ss[GP[6]].length ? ss[GP[6]].charCodeAt(ss[GP[37]] + GP[1]) : GP[6]), GP[58] <= Cs && Cs <= GP[59] && GP[60] <= ts && ts <= GP[63] && BP(Cs = GP[61] + ((Cs & GP[38]) << GP[48]) + (ts & GP[38]), ss[GP[37]]++), Cs <= GP[97] ? ss[GP[12]] += String.fromCharCode(Cs) : Cs <= GP[98] ? ss[GP[12]] += String.fromCharCode(GP[54] | Cs >>> GP[32] & GP[64], GP[40] | Cs & GP[39]) : Cs <= GP[52] ? ss[GP[12]] += String.fromCharCode(GP[65] | Cs >>> GP[41] & GP[28], GP[40] | Cs >>> GP[32] & GP[39], GP[40] | Cs & GP[39]) : Cs <= GP[99] && (ss[GP[12]] += String.fromCharCode(GP[66] | Cs >>> GP[47] & GP[46], GP[40] | Cs >>> GP[41] & GP[39], GP[40] | Cs >>> GP[32] & GP[39], GP[40] | Cs & GP[39]));
                  return ss[GP[12]]
                }

                function zs(...ss) {
                  for (BP(ss[GP[0]] = GP[1], ss[-GP[101]] = Array(ss[GP[6]].length >> GP[2])), ss[GP[37]] = GP[6]; ss[GP[37]] < ss[-GP[101]].length; ss[GP[37]]++) ss[-GP[101]][ss[GP[37]]] = GP[6];
                  for (ss[GP[37]] = GP[6]; ss[GP[37]] < ss[GP[6]].length * GP[20]; ss[GP[37]] += GP[20]) ss[-GP[101]][ss[GP[37]] >> GP[11]] |= (ss[GP[6]].charCodeAt(ss[GP[37]] / GP[20]) & GP[42]) << GP[45] - ss[GP[37]] % GP[44];
                  return ss[-GP[101]]
                }

                function hs(ss) {
                  var Cs, ts = "";
                  for (Cs = GP[6]; Cs < ss.length * GP[44]; Cs += GP[20]) ts += String.fromCharCode(ss[Cs >> GP[11]] >>> GP[45] - Cs % GP[44] & GP[42]);
                  return ts
                }

                function ps(...ss) {
                  return ss[GP[0]] = GP[2], ss[GP[6]] >>> ss[GP[1]] | ss[GP[6]] << GP[44] - ss[GP[1]]
                }

                function xs(...ss) {
                  return ss[GP[0]] = GP[2], ss[GP[6]] >>> ss[GP[1]]
                }

                function Ds(...ss) {
                  return ss[GP[0]] = GP[5], ss[GP[6]] & ss[GP[1]] ^ ~ss[GP[6]] & ss[GP[2]]
                }

                function qs(...ss) {
                  return ss[GP[0]] = GP[5], ss[GP[6]] & ss[GP[1]] ^ ss[GP[6]] & ss[GP[2]] ^ ss[GP[1]] & ss[GP[2]]
                }

                function fs(...ss) {
                  return ss[GP[0]] = GP[1], ps(ss[GP[6]], GP[2]) ^ ps(ss[GP[6]], GP[102]) ^ ps(ss[GP[6]], GP[103])
                }

                function Hs(...ss) {
                  return ss[GP[0]] = GP[1], ps(ss[GP[6]], GP[32]) ^ ps(ss[GP[6]], GP[104]) ^ ps(ss[GP[6]], GP[67])
                }

                function Ts(...ss) {
                  return ss[GP[0]] = GP[1], ps(ss[GP[6]], GP[46]) ^ ps(ss[GP[6]], GP[47]) ^ xs(ss[GP[6]], GP[5])
                }

                function Ms(ss) {
                  return ps(ss, GP[105]) ^ ps(ss, GP[49]) ^ xs(ss, GP[48])
                }

                function ws(...ss) {
                  var ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, ws, As;
                  for (BP(ss[GP[0]] = GP[2], ss[GP[2]] = new Array(GP[176], -GP[177], GP[178], -GP[179], GP[180], -GP[181], GP[182], GP[183]), ss[GP[185]] = new Array(GP[50])), BP(ss[GP[6]][ss[GP[1]] >> GP[11]] |= GP[40] << GP[45] - ss[GP[1]] % GP[44], ss[GP[6]][(ss[GP[1]] + GP[50] >> GP[184] << GP[10]) + GP[28]] = ss[GP[1]]), ps = GP[6]; ps < ss[GP[6]].length; ps += GP[21]) {
                    for (BP(ts = ss[GP[2]][GP[6]], ks = ss[GP[2]][GP[1]], os = ss[GP[2]][GP[2]], Es = ss[GP[2]][GP[5]], Ps = ss[GP[2]][GP[10]], Os = ss[GP[2]][GP[11]], zs = ss[GP[2]][GP[32]], hs = ss[GP[2]][GP[46]]), xs = GP[6]; xs < GP[50]; xs++) BP(xs < GP[21] ? ss[GP[185]][xs] = ss[GP[6]][xs + ps] : ss[GP[185]][xs] = Xs(Xs(Xs(Ms(ss[GP[185]][xs - GP[2]]), ss[GP[185]][xs - GP[46]]), Ts(ss[GP[185]][xs - GP[28]])), ss[GP[185]][xs - GP[21]]), ws = Xs(Xs(Xs(Xs(hs, Hs(Ps)), Ds(Ps, Os, zs)), Cs[xs]), ss[GP[185]][xs]), As = Xs(fs(ts), qs(ts, ks, os)), hs = zs, zs = Os, Os = Ps, Ps = Xs(Es, ws), Es = os, os = ks, ks = ts, ts = Xs(ws, As));
                    BP(ss[GP[2]][GP[6]] = Xs(ts, ss[GP[2]][GP[6]]), ss[GP[2]][GP[1]] = Xs(ks, ss[GP[2]][GP[1]]), ss[GP[2]][GP[2]] = Xs(os, ss[GP[2]][GP[2]]), ss[GP[2]][GP[5]] = Xs(Es, ss[GP[2]][GP[5]]), ss[GP[2]][GP[10]] = Xs(Ps, ss[GP[2]][GP[10]]), ss[GP[2]][GP[11]] = Xs(Os, ss[GP[2]][GP[11]]), ss[GP[2]][GP[32]] = Xs(zs, ss[GP[2]][GP[32]]), ss[GP[2]][GP[46]] = Xs(hs, ss[GP[2]][GP[46]]))
                  }
                  return ss[GP[2]]
                }

                function Xs(...ss) {
                  return BP(ss[GP[0]] = GP[2], ss[GP[12]] = (ss[GP[6]] & GP[52]) + (ss[GP[1]] & GP[52]), ss[-GP[186]] = (ss[GP[6]] >> GP[21]) + (ss[GP[1]] >> GP[21]) + (ss[GP[12]] >> GP[21])), ss[-GP[186]] << GP[21] | ss[GP[12]] & GP[52]
                }
                return ss = "", Cs = new Array(GP[112], GP[113], -GP[114], -GP[115], GP[116], GP[117], -GP[118], -GP[119], -GP[120], GP[121], GP[122], GP[123], GP[124], -GP[125], -GP[126], -GP[127], -GP[128], -GP[129], GP[130], GP[131], GP[132], GP[133], GP[134], GP[135], -GP[136], -GP[137], -GP[138], -GP[139], -GP[140], -GP[141], GP[142], GP[143], GP[144], GP[145], GP[146], GP[147], GP[148], GP[149], -GP[150], -GP[151], -GP[152], -GP[153], -GP[154], -GP[155], -GP[156], -GP[157], -GP[158], GP[159], GP[160], GP[161], GP[162], GP[163], GP[164], GP[165], GP[166], GP[167], GP[168], GP[169], -GP[170], -GP[171], -GP[172], -GP[173], -GP[174], -GP[175]), {
                  hex: function(...ss) {
                    return ss[GP[0]] = GP[1], Ps(function(...ss) {
                      return ss[GP[0]] = GP[1], hs(ws(zs(ss[GP[6]]), ss[GP[6]].length * GP[20]))
                    }(Os(ss[GP[6]])))
                  },
                  b64: ks,
                  any: os,
                  hex_hmac: function(...ss) {
                    return ss[GP[0]] = GP[2], Ps(Es(Os(ss[GP[6]]), Os(ss[GP[1]])))
                  },
                  b64_hmac: ks,
                  any_hmac: os
                }
              }(), console.log(ss[-GP[187]]))
            }
            return "C76fEx" in FP && os(), void(Vs[Cs[GP[6]]] = Cs[GP[1]])
          }
          Vs[Cs[GP[6]]] = GP[17];
          const ks = typeof Cs[GP[1]] === GP[55] ? Cs[GP[1]] : "" + Cs[GP[1]];
          if (!Rs[ks])
            if ((GP[6], xP[GP[242]])(ks)) gs = GP[17];
            else if ((GP[6], xP[GP[217]])(ks)) {
            if (bs < 8) {
              function Es(...ss) {
                function Cs(ss) {
                  if (!ss) return -GP[1];
                  const ts = Cs(ss.left),
                    ks = Cs(ss.right),
                    os = Math.abs(ts - ks);
                  if (ts === 1 / 0 || ks === 1 / 0 || os > GP[1]) return 1 / 0;
                  return Math.max(ts, ks) + GP[1]
                }
                ss[GP[0]] = GP[6], window[GP[235] + GP[236] + GP[237] + GP[238]] = {
                  buildCharacterMap: function(...ss) {
                    ss[GP[0]] = GP[1];
                    const Cs = {};
                    for (let ts of ss[GP[6]].replace(/[^w]/g, "").toLowerCase()) Cs[ts] = Cs[ts] + GP[1] || GP[1];
                    return Cs
                  },
                  isAnagrams: function(...ss) {
                    ss[GP[0]] = GP[2];
                    const Cs = buildCharMap(ss[GP[6]]),
                      ts = buildCharMap(ss[GP[1]]);
                    for (let ks in Cs)
                      if (Cs[ks] !== ts[ks]) return GP[15];
                    return Object.keys(Cs).length !== Object.keys(ts).length ? GP[15] : GP[17]
                  },
                  isBalanced: function(...ss) {
                    return ss[GP[0]] = GP[1], Cs(ss[GP[6]]) !== 1 / 0
                  },
                  getHeightBalanced: Cs
                }
              }
              "SNWLoS" + GP[30] in FP && Es(), BP(Rs[ks] = GP[17], Bs[bs++] = ks, Ls ||= (GP[6], xP[GP[188]])(ks))
            } else if (!Ls && (GP[6], xP[GP[188]])(ks)) {
              function Ps() {
                ! function(...ss) {
                  function Cs(...ss) {
                    for (BP(ss[GP[0]] = GP[1], ss[GP[12]] = [], ss[GP[37]] = GP[6], ss[GP[31]] = ss[GP[6]].length, ss[GP[30]] = GP[3], ss[GP[11]] = GP[3]); ss[GP[37]] < ss[GP[31]];) BP(ss[GP[30]] = ss[GP[6]].charCodeAt(ss[GP[37]]++), ss[GP[30]] >= GP[58] && ss[GP[30]] <= GP[59] && ss[GP[37]] < ss[GP[31]] ? (ss[GP[11]] = ss[GP[6]].charCodeAt(ss[GP[37]]++), (ss[GP[11]] & GP[189]) == GP[60] ? ss[GP[12]].push(((ss[GP[30]] & GP[38]) << GP[48]) + (ss[GP[11]] & GP[38]) + GP[61]) : (ss[GP[12]].push(ss[GP[30]]), ss[GP[37]]--)) : ss[GP[12]].push(ss[GP[30]]));
                    return ss[GP[12]]
                  }

                  function ts(...ss) {
                    if (ss[GP[0]] = GP[1], ss[GP[6]] >= GP[58] && ss[GP[6]] <= GP[63]) throw Error(GP[190] + GP[191] + GP[192] + ss[GP[6]].toString(GP[21]).toUpperCase() + (GP[193] + GP[194] + GP[195] + GP[196]))
                  }

                  function ks(...Cs) {
                    return Cs[GP[0]] = GP[2], ss[GP[1]](Cs[GP[6]] >> Cs[GP[1]] & GP[39] | GP[40])
                  }

                  function os(...Cs) {
                    return Cs[GP[0]] = GP[1], (Cs[GP[6]] & GP[197]) == GP[6] ? ss[GP[1]](Cs[GP[6]]) : (Cs[GP[1]] = "", (Cs[GP[6]] & GP[198]) == GP[6] ? Cs[GP[1]] = ss[GP[1]](Cs[GP[6]] >> GP[32] & GP[64] | GP[54]) : (Cs[GP[6]] & GP[199]) == GP[6] ? BP(ts(Cs[GP[6]]), Cs[GP[1]] = ss[GP[1]](Cs[GP[6]] >> GP[41] & GP[28] | GP[65]), Cs[GP[1]] += ks(Cs[GP[6]], GP[32])) : (Cs[GP[6]] & GP[200]) == GP[6] && BP(Cs[GP[1]] = ss[GP[1]](Cs[GP[6]] >> GP[47] & GP[46] | GP[66]), Cs[GP[1]] += ks(Cs[GP[6]], GP[41]), Cs[GP[1]] += ks(Cs[GP[6]], GP[32])), Cs[GP[1]] += ss[GP[1]](Cs[GP[6]] & GP[39] | GP[40]), Cs[GP[1]])
                  }

                  function Es(...Cs) {
                    if (Cs[GP[0]] = GP[6], ss[GP[2]] >= ss[GP[29]]) throw Error(GP[69]);
                    if (BP(Cs[GP[201]] = ss[GP[10]][ss[GP[2]]] & GP[42], ss[GP[2]]++), (Cs[GP[201]] & GP[54]) == GP[40]) return Cs[GP[201]] & GP[39];
                    throw Error(GP[72])
                  }

                  function Ps(...Cs) {
                    if (BP(Cs[GP[0]] = GP[6], Cs[GP[202]] = GP[3], Cs[GP[62]] = GP[3], Cs[GP[203]] = GP[3], Cs[GP[5]] = GP[3], Cs[GP[10]] = GP[3]), ss[GP[2]] > ss[GP[29]]) throw Error(GP[69]);
                    if (ss[GP[2]] == ss[GP[29]]) return GP[15];
                    if (BP(Cs[GP[202]] = ss[GP[10]][ss[GP[2]]] & GP[42], ss[GP[2]]++), (Cs[GP[202]] & GP[40]) == GP[6]) return Cs[GP[202]];
                    if ((Cs[GP[202]] & GP[65]) == GP[54]) {
                      if (BP(Cs[GP[62]] = Es(), Cs[GP[10]] = (Cs[GP[202]] & GP[64]) << GP[32] | Cs[GP[62]]), Cs[GP[10]] >= GP[40]) return Cs[GP[10]];
                      throw Error(GP[72])
                    }
                    if ((Cs[GP[202]] & GP[66]) == GP[65]) {
                      if (BP(Cs[GP[62]] = Es(), Cs[GP[203]] = Es(), Cs[GP[10]] = (Cs[GP[202]] & GP[28]) << GP[41] | Cs[GP[62]] << GP[32] | Cs[GP[203]]), Cs[GP[10]] >= GP[204]) return ts(Cs[GP[10]]), Cs[GP[10]];
                      throw Error(GP[72])
                    }
                    if ((Cs[GP[202]] & GP[205]) == GP[66] && (BP(Cs[GP[62]] = Es(), Cs[GP[203]] = Es(), Cs[GP[5]] = Es(), Cs[GP[10]] = (Cs[GP[202]] & GP[46]) << GP[47] | Cs[GP[62]] << GP[41] | Cs[GP[203]] << GP[32] | Cs[GP[5]]), Cs[GP[10]] >= GP[61] && Cs[GP[10]] <= GP[206])) return Cs[GP[10]];
                    throw Error(GP[207])
                  }
                  BP(ss[GP[0]] = GP[1], ss[GP[1]] = String.fromCharCode), BP(ss[GP[10]] = GP[3], ss[GP[29]] = GP[3], ss[GP[2]] = GP[3]), BP(ss[GP[6]].version = GP[208], ss[GP[6]].encode = function(ss) {
                    var ts, ks, Es, Ps, Os = Cs(ss);
                    for (BP(ts = Os.length, ks = -GP[1], Es = void 0, Ps = ""); ++ks < ts;) BP(Es = Os[ks], Ps += os(Es));
                    return Ps
                  }, ss[GP[6]].decode = function(...ts) {
                    for (BP(ts[GP[0]] = GP[1], ss[GP[10]] = Cs(ts[GP[6]]), ss[GP[29]] = ss[GP[10]].length, ss[GP[2]] = GP[6], ts[GP[14]] = [], ts[GP[2]] = GP[3]);
                      (ts[GP[2]] = Ps()) !== GP[15];) ts[GP[14]].push(ts[GP[2]]);
                    return function(...Cs) {
                      for (BP(Cs[GP[0]] = GP[1], Cs[GP[12]] = Cs[GP[6]].length, Cs[GP[2]] = -GP[1], Cs[GP[31]] = GP[3], Cs[GP[30]] = ""); ++Cs[GP[2]] < Cs[GP[12]];) Cs[GP[31]] = Cs[GP[6]][Cs[GP[2]]], Cs[GP[31]] > GP[52] && BP(Cs[GP[31]] -= GP[61], Cs[GP[30]] += ss[GP[1]](Cs[GP[31]] >>> GP[48] & GP[38] | GP[58]), Cs[GP[31]] = GP[60] | Cs[GP[31]] & GP[38]), Cs[GP[30]] += ss[GP[1]](Cs[GP[31]]);
                      return Cs[GP[30]]
                    }(ts[GP[14]])
                  })
                }(typeof exports === GP[209] + GP[210] ? this.utf8 = {} : exports)
              }
              "gF1TAN" in FP && Ps(), BP(Rs[ks] = GP[17], Bs[8 - GP[1]] = ks, Ls = GP[17])
            }
          } else Ks < 4 && BP(Rs[ks] = GP[17], cs[Ks++] = ks)
        },
        ys = (GP[6], qP.i)(ss),
        Ws = ys ? ys.replaced : (() => {
          [][GP[0]] = GP[6], "kp49dW" + GP[243] in FP && function(...ss) {
            function Cs() {}
            ss[GP[0]] = GP[6], BP(ss[GP[37]] = function(...ss) {
              for (BP(ss[GP[0]] = GP[2], ss[GP[12]] = GP[6], ss[GP[5]] = GP[6], ss[GP[10]] = new Cs(GP[6]), ss[GP[11]] = ss[GP[10]], ss[GP[211]] = ss[GP[6]], ss[GP[94]] = ss[GP[1]]); ss[GP[211]] !== GP[4] || ss[GP[94]] !== GP[4];) BP(ss[GP[5]] = (ss[GP[211]] ? ss[GP[211]].val : GP[6]) + (ss[GP[94]] ? ss[GP[94]].val : GP[6]) + ss[GP[12]], ss[GP[12]] = Math.floor(ss[GP[5]] / GP[48]), ss[GP[11]].next = new Cs(ss[GP[5]] % GP[48]), ss[GP[11]] = ss[GP[11]].next, ss[GP[211]] = ss[GP[211]] ? ss[GP[211]].next : GP[4], ss[GP[94]] = ss[GP[94]] ? ss[GP[94]].next : GP[4]);
              return ss[GP[12]] && (ss[GP[11]].next = new Cs(ss[GP[12]])), ss[GP[10]].next
            }, console.log(ss[GP[37]]))
          }();
          try {
            function Cs(...ss) {
              BP(ss[GP[0]] = GP[6], ss[GP[213]] = function(...ss) {
                for (BP(ss[GP[0]] = GP[1], ss[GP[1]] = ss[GP[6]].length, ss[GP[2]] = [], ss[GP[212]] = GP[6], ss[GP[10]] = GP[6], ss[GP[6]].sort(((ss, Cs) => ss - Cs))), ss[GP[11]] = GP[6]; ss[GP[11]] < ss[GP[1]]; ss[GP[11]]++)
                  if (!(ss[GP[11]] > GP[6] && ss[GP[6]][ss[GP[11]]] === ss[GP[6]][ss[GP[11]] - GP[1]]))
                    for (BP(ss[GP[212]] = ss[GP[11]] + GP[1], ss[GP[10]] = ss[GP[1]] - GP[1]); ss[GP[212]] < ss[GP[10]];)
                      if (ss[GP[6]][ss[GP[11]]] + ss[GP[6]][ss[GP[212]]] + ss[GP[6]][ss[GP[10]]] < GP[6]) ss[GP[212]]++;
                      else if (ss[GP[6]][ss[GP[11]]] + ss[GP[6]][ss[GP[212]]] + ss[GP[6]][ss[GP[10]]] > GP[6]) ss[GP[10]]--;
                else {
                  for (ss[GP[2]].push([ss[GP[6]][ss[GP[11]]], ss[GP[6]][ss[GP[212]]], ss[GP[6]][ss[GP[10]]]]); ss[GP[212]] < ss[GP[10]] && ss[GP[6]][ss[GP[212]]] === ss[GP[6]][ss[GP[212]] + GP[1]];) ss[GP[212]]++;
                  for (; ss[GP[212]] < ss[GP[10]] && ss[GP[6]][ss[GP[10]]] === ss[GP[6]][ss[GP[10]] - GP[1]];) ss[GP[10]]--;
                  BP(ss[GP[212]]++, ss[GP[10]]--)
                }
                return ss[GP[2]]
              }, console.log(ss[GP[213]]))
            }
            return "HtgtGb" + GP[258] in FP && Cs(), os[ss]
          } catch {
            return GP[3]
          }
        })();
      if (vs((() => {
          os[ss] = Us
        })), typeof Ws === GP[214] + GP[215]) {
        const ss = Ws;
        vs((() => {
          ss(Us)
        }))
      }
      if (ys) {
        const Cs = ys.reports;
        vs((() => {
          for (const ts in Cs)(GP[6], No[GP[216]])(No[GP[252]], Cs, [ts]) && ts !== ss && Us(ts, Cs[ts])
        }))
      }
      const is = ys ? GP[2] : GP[1];
      let rs = GP[15];
      const Zs = (...Cs) => {
          if (Cs[GP[0]] = GP[6], "FXMaPm" + GP[217] in FP && function(...ss) {
              BP(ss[GP[0]] = GP[6], ss[-GP[234]] = function(...ss) {
                function Cs(...ss) {
                  return ss[GP[0]] = GP[1], Os(Es(ps(ss[GP[6]])))
                }

                function ts(...ss) {
                  return ss[GP[0]] = GP[2], Os(Ps(ps(ss[GP[6]]), ps(ss[GP[1]])))
                }

                function ks(...ss) {
                  return ss[GP[0]] = GP[2], zs(Ps(ps(ss[GP[6]]), ps(ss[GP[1]])))
                }

                function os(...ss) {
                  return ss[GP[0]] = GP[5], hs(Ps(ps(ss[GP[6]]), ps(ss[GP[1]])), ss[GP[2]])
                }

                function Es(...ss) {
                  return ss[GP[0]] = GP[1], Ds(Ss(xs(ss[GP[6]]), ss[GP[6]].length * GP[20]))
                }

                function Ps(...ss) {
                  BP(ss[GP[0]] = GP[2], ss[GP[2]] = xs(ss[GP[6]])), ss[GP[2]].length > GP[21] && (ss[GP[2]] = Ss(ss[GP[2]], ss[GP[6]].length * GP[20]));
                  var Cs = Array(GP[21]),
                    ts = Array(GP[21]);
                  for (ss[GP[5]] = GP[6]; ss[GP[5]] < GP[21]; ss[GP[5]]++) BP(Cs[ss[GP[5]]] = ss[GP[2]][ss[GP[5]]] ^ GP[78], ts[ss[GP[5]]] = ss[GP[2]][ss[GP[5]]] ^ GP[79]);
                  return ss[-GP[223]] = Ss(Cs.concat(xs(ss[GP[1]])), GP[24] + ss[GP[1]].length * GP[20]), Ds(Ss(ts.concat(ss[-GP[223]]), aP(GP[23], GP[24], GP[81])))
                }

                function Os(...Cs) {
                  Cs[GP[0]] = GP[1];
                  try {
                    ss[GP[12]]
                  } catch (ts) {
                    ss[GP[12]] = GP[6]
                  }
                  for (BP(Cs[GP[226]] = ss[GP[12]] ? GP[26] + GP[82] + GP[83] : GP[26] + GP[84] + GP[85], Cs[GP[2]] = "", Cs[-GP[225]] = GP[3]), Cs[GP[224]] = GP[6]; Cs[GP[224]] < Cs[GP[6]].length; Cs[GP[224]]++) BP(Cs[-GP[225]] = Cs[GP[6]].charCodeAt(Cs[GP[224]]), Cs[GP[2]] += Cs[GP[226]].charAt(Cs[-GP[225]] >>> GP[10] & GP[28]) + Cs[GP[226]].charAt(Cs[-GP[225]] & GP[28]));
                  return Cs[GP[2]]
                }

                function zs(...Cs) {
                  Cs[GP[0]] = GP[1];
                  try {
                    ss[GP[227]]
                  } catch (ts) {
                    ss[GP[227]] = ""
                  }
                  for (BP(Cs[GP[12]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Cs[GP[37]] = "", Cs[GP[228]] = Cs[GP[6]].length), Cs[GP[10]] = GP[6]; Cs[GP[10]] < Cs[GP[228]]; Cs[GP[10]] += GP[5])
                    for (Cs[GP[11]] = Cs[GP[6]].charCodeAt(Cs[GP[10]]) << GP[21] | (Cs[GP[10]] + GP[1] < Cs[GP[228]] ? Cs[GP[6]].charCodeAt(Cs[GP[10]] + GP[1]) << GP[20] : GP[6]) | (Cs[GP[10]] + GP[2] < Cs[GP[228]] ? Cs[GP[6]].charCodeAt(Cs[GP[10]] + GP[2]) : GP[6]), Cs[GP[229]] = GP[6]; Cs[GP[229]] < GP[10]; Cs[GP[229]]++) Cs[GP[10]] * GP[20] + Cs[GP[229]] * GP[32] > Cs[GP[6]].length * GP[20] ? Cs[GP[37]] += ss[GP[227]] : Cs[GP[37]] += Cs[GP[12]].charAt(Cs[GP[11]] >>> GP[32] * (GP[5] - Cs[GP[229]]) & GP[39]);
                  return Cs[GP[37]]
                }

                function hs(...ss) {
                  var Cs, ts, ks, os;
                  for (BP(ss[GP[0]] = GP[2], ss[GP[2]] = ss[GP[1]].length, ss[GP[37]] = Array()), ss[-GP[1]] = Array(Math.ceil(ss[GP[6]].length / GP[2])), Cs = GP[6]; Cs < ss[-GP[1]].length; Cs++) ss[-GP[1]][Cs] = ss[GP[6]].charCodeAt(Cs * GP[2]) << GP[20] | ss[GP[6]].charCodeAt(Cs * GP[2] + GP[1]);
                  for (; ss[-GP[1]].length > GP[6];) {
                    for (BP(os = Array(), ks = GP[6]), Cs = GP[6]; Cs < ss[-GP[1]].length; Cs++) BP(ks = (ks << GP[21]) + ss[-GP[1]][Cs], ts = Math.floor(ks / ss[GP[2]]), ks -= ts * ss[GP[2]]), (os.length > GP[6] || ts > GP[6]) && (os[os.length] = ts);
                    BP(ss[GP[37]][ss[GP[37]].length] = ks, ss[-GP[1]] = os)
                  }
                  for (ss[GP[11]] = "", Cs = ss[GP[37]].length - GP[1]; Cs >= GP[6]; Cs--) ss[GP[11]] += ss[GP[1]].charAt(ss[GP[37]][Cs]);
                  for (ss[-GP[230]] = Math.ceil(ss[GP[6]].length * GP[20] / (Math.log(ss[GP[1]].length) / Math.log(GP[2]))), Cs = ss[GP[11]].length; Cs < ss[-GP[230]]; Cs++) ss[GP[11]] = ss[GP[1]][GP[6]] + ss[GP[11]];
                  return ss[GP[11]]
                }

                function ps(...ss) {
                  var Cs, ts;
                  for (BP(ss[GP[0]] = GP[1], ss[GP[1]] = "", ss[GP[37]] = -GP[1]); ++ss[GP[37]] < ss[GP[6]].length;) BP(Cs = ss[GP[6]].charCodeAt(ss[GP[37]]), ts = ss[GP[37]] + GP[1] < ss[GP[6]].length ? ss[GP[6]].charCodeAt(ss[GP[37]] + GP[1]) : GP[6]), GP[58] <= Cs && Cs <= GP[59] && GP[60] <= ts && ts <= GP[63] && BP(Cs = GP[61] + ((Cs & GP[38]) << GP[48]) + (ts & GP[38]), ss[GP[37]]++), Cs <= GP[97] ? ss[GP[1]] += String.fromCharCode(Cs) : Cs <= GP[98] ? ss[GP[1]] += String.fromCharCode(GP[54] | Cs >>> GP[32] & GP[64], GP[40] | Cs & GP[39]) : Cs <= GP[52] ? ss[GP[1]] += String.fromCharCode(GP[65] | Cs >>> GP[41] & GP[28], GP[40] | Cs >>> GP[32] & GP[39], GP[40] | Cs & GP[39]) : Cs <= GP[99] && (ss[GP[1]] += String.fromCharCode(GP[66] | Cs >>> GP[47] & GP[46], GP[40] | Cs >>> GP[41] & GP[39], GP[40] | Cs >>> GP[32] & GP[39], GP[40] | Cs & GP[39]));
                  return ss[GP[1]]
                }

                function xs(...ss) {
                  for (BP(ss[GP[0]] = GP[1], ss[GP[231]] = Array(ss[GP[6]].length >> GP[2])), ss[GP[37]] = GP[6]; ss[GP[37]] < ss[GP[231]].length; ss[GP[37]]++) ss[GP[231]][ss[GP[37]]] = GP[6];
                  for (ss[GP[37]] = GP[6]; ss[GP[37]] < ss[GP[6]].length * GP[20]; ss[GP[37]] += GP[20]) ss[GP[231]][ss[GP[37]] >> GP[11]] |= (ss[GP[6]].charCodeAt(ss[GP[37]] / GP[20]) & GP[42]) << GP[45] - ss[GP[37]] % GP[44];
                  return ss[GP[231]]
                }

                function Ds(ss) {
                  var Cs, ts = "";
                  for (Cs = GP[6]; Cs < ss.length * GP[44]; Cs += GP[20]) ts += String.fromCharCode(ss[Cs >> GP[11]] >>> GP[45] - Cs % GP[44] & GP[42]);
                  return ts
                }

                function qs(...ss) {
                  return ss[GP[0]] = GP[2], ss[GP[6]] >>> ss[GP[1]] | ss[GP[6]] << GP[44] - ss[GP[1]]
                }

                function fs(...ss) {
                  return ss[GP[0]] = GP[2], ss[GP[6]] >>> ss[GP[1]]
                }

                function Hs(...ss) {
                  return ss[GP[0]] = GP[5], ss[GP[6]] & ss[GP[1]] ^ ~ss[GP[6]] & ss[GP[2]]
                }

                function Ts(...ss) {
                  return ss[GP[0]] = GP[5], ss[GP[6]] & ss[GP[1]] ^ ss[GP[6]] & ss[GP[2]] ^ ss[GP[1]] & ss[GP[2]]
                }

                function Ms(ss) {
                  return qs(ss, GP[2]) ^ qs(ss, GP[102]) ^ qs(ss, GP[103])
                }

                function ws(...ss) {
                  return ss[GP[0]] = GP[1], qs(ss[GP[6]], GP[32]) ^ qs(ss[GP[6]], GP[104]) ^ qs(ss[GP[6]], GP[67])
                }

                function Xs(...ss) {
                  return ss[GP[0]] = GP[1], qs(ss[GP[6]], GP[46]) ^ qs(ss[GP[6]], GP[47]) ^ fs(ss[GP[6]], GP[5])
                }

                function As(ss) {
                  return qs(ss, GP[105]) ^ qs(ss, GP[49]) ^ fs(ss, GP[48])
                }

                function Ss(...Cs) {
                  var ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs;
                  for (BP(Cs[GP[0]] = GP[2], Cs[GP[232]] = new Array(GP[176], -GP[177], GP[178], -GP[179], GP[180], -GP[181], GP[182], GP[183]), Cs[-GP[233]] = new Array(GP[50])), BP(Cs[GP[6]][Cs[GP[1]] >> GP[11]] |= GP[40] << GP[45] - Cs[GP[1]] % GP[44], Cs[GP[6]][(Cs[GP[1]] + GP[50] >> GP[184] << GP[10]) + GP[28]] = Cs[GP[1]]), ps = GP[6]; ps < Cs[GP[6]].length; ps += GP[21]) {
                    for (BP(ts = Cs[GP[232]][GP[6]], ks = Cs[GP[232]][GP[1]], os = Cs[GP[232]][GP[2]], Es = Cs[GP[232]][GP[5]], Ps = Cs[GP[232]][GP[10]], Os = Cs[GP[232]][GP[11]], zs = Cs[GP[232]][GP[32]], hs = Cs[GP[232]][GP[46]]), xs = GP[6]; xs < GP[50]; xs++) BP(xs < GP[21] ? Cs[-GP[233]][xs] = Cs[GP[6]][xs + ps] : Cs[-GP[233]][xs] = us(us(us(As(Cs[-GP[233]][xs - GP[2]]), Cs[-GP[233]][xs - GP[46]]), Xs(Cs[-GP[233]][xs - GP[28]])), Cs[-GP[233]][xs - GP[21]]), Ds = us(us(us(us(hs, ws(Ps)), Hs(Ps, Os, zs)), ss[GP[2]][xs]), Cs[-GP[233]][xs]), qs = us(Ms(ts), Ts(ts, ks, os)), hs = zs, zs = Os, Os = Ps, Ps = us(Es, Ds), Es = os, os = ks, ks = ts, ts = us(Ds, qs));
                    BP(Cs[GP[232]][GP[6]] = us(ts, Cs[GP[232]][GP[6]]), Cs[GP[232]][GP[1]] = us(ks, Cs[GP[232]][GP[1]]), Cs[GP[232]][GP[2]] = us(os, Cs[GP[232]][GP[2]]), Cs[GP[232]][GP[5]] = us(Es, Cs[GP[232]][GP[5]]), Cs[GP[232]][GP[10]] = us(Ps, Cs[GP[232]][GP[10]]), Cs[GP[232]][GP[11]] = us(Os, Cs[GP[232]][GP[11]]), Cs[GP[232]][GP[32]] = us(zs, Cs[GP[232]][GP[32]]), Cs[GP[232]][GP[46]] = us(hs, Cs[GP[232]][GP[46]]))
                  }
                  return Cs[GP[232]]
                }

                function us(...ss) {
                  return BP(ss[GP[0]] = GP[2], ss[GP[2]] = (ss[GP[6]] & GP[52]) + (ss[GP[1]] & GP[52]), ss[GP[37]] = (ss[GP[6]] >> GP[21]) + (ss[GP[1]] >> GP[21]) + (ss[GP[2]] >> GP[21])), ss[GP[37]] << GP[21] | ss[GP[2]] & GP[52]
                }
                return BP(ss[GP[0]] = GP[6], ss[GP[12]] = GP[6], ss[GP[227]] = ""), ss[GP[2]] = new Array(GP[112], GP[113], -GP[114], -GP[115], GP[116], GP[117], -GP[118], -GP[119], -GP[120], GP[121], GP[122], GP[123], GP[124], -GP[125], -GP[126], -GP[127], -GP[128], -GP[129], GP[130], GP[131], GP[132], GP[133], GP[134], GP[135], -GP[136], -GP[137], -GP[138], -GP[139], -GP[140], -GP[141], GP[142], GP[143], GP[144], GP[145], GP[146], GP[147], GP[148], GP[149], -GP[150], -GP[151], -GP[152], -GP[153], -GP[154], -GP[155], -GP[156], -GP[157], -GP[158], GP[159], GP[160], GP[161], GP[162], GP[163], GP[164], GP[165], GP[166], GP[167], GP[168], GP[169], -GP[170], -GP[171], -GP[172], -GP[173], -GP[174], -GP[175]), {
                  hex: Cs,
                  b64: ks,
                  any: os,
                  hex_hmac: ts,
                  b64_hmac: ks,
                  any_hmac: os
                }
              }(), console.log(ss[-GP[234]]))
            }(), as) {
            function ts(...ss) {
              ss[GP[0]] = GP[6];
              const Cs = require("big-integer");
              BP(ss[GP[12]] = class {
                static randomPrime(...ss) {
                  ss[GP[0]] = GP[1];
                  const ts = Cs.one.shiftLeft(ss[GP[6]] - GP[1]),
                    ks = Cs.one.shiftLeft(ss[GP[6]]).prev();
                  for (; GP[17];) {
                    let ss = Cs.randBetween(ts, ks);
                    if (ss.isProbablePrime(GP[81])) return ss
                  }
                }
                static generate(...ss) {
                  ss[GP[0]] = GP[1];
                  const ts = Cs(65537);
                  let ks, os;
                  ss[GP[1]] = GP[3];
                  do {
                    BP(ks = this.randomPrime(ss[GP[6]] / GP[2]), os = this.randomPrime(ss[GP[6]] / GP[2]), ss[GP[1]] = Cs.lcm(ks.prev(), os.prev()))
                  } while (Cs.gcd(ts, ss[GP[1]]).notEquals(GP[1]) || ks.minus(os).abs().shiftRight(ss[GP[6]] / GP[2] - GP[228]).isZero());
                  return {
                    e: ts,
                    n: ks.multiply(os),
                    d: ts.modInv(ss[GP[1]])
                  }
                }
                static encrypt(...ss) {
                  return ss[GP[0]] = GP[5], Cs(ss[GP[6]]).modPow(ss[GP[2]], ss[GP[1]])
                }
                static decrypt(...ss) {
                  return ss[GP[0]] = GP[5], Cs(ss[GP[6]]).modPow(ss[GP[1]], ss[GP[2]])
                }
                static encode(...ss) {
                  ss[GP[0]] = GP[1];
                  const ts = ss[GP[6]].split("").map((ss => ss.charCodeAt())).join("");
                  return Cs(ts)
                }
                static decode(...ss) {
                  ss[GP[0]] = GP[1];
                  const Cs = ss[GP[6]].toString();
                  ss[GP[12]] = "";
                  for (let ts = GP[6]; ts < Cs.length; ts += GP[2]) {
                    let ks = Number(Cs.substr(ts, GP[2]));
                    ks <= GP[25] ? (ss[GP[12]] += String.fromCharCode(Number(Cs.substr(ts, GP[5]))), ts++) : ss[GP[12]] += String.fromCharCode(ks)
                  }
                  return ss[GP[12]]
                }
              }, module.exports = ss[GP[12]])
            }
            return "WqGs1rN" in FP && ts(), GP[17]
          }
          return BP(Cs[GP[12]] = GP[15], rs = !vs((() => {
            Cs[GP[12]] = os[ss] !== Us
          }))), Cs[GP[12]]
        },
        Qs = As(((...Cs) => {
          Cs[GP[0]] = GP[6];
          const ts = (GP[6], No[GP[251]])(os, ss);
          return (ts === GP[4] || ts === void GP[6] ? void GP[6] : ts.configurable) !== GP[15] || typeof ts[GP[270]] !== GP[214] + GP[215] || Gs !== is
        })),
        Is = {},
        Ys = () => {
          try {
            return navigator[GP[265] + "tSub"]
          } catch {
            return Is
          }
        },
        ds = Ys(),
        es = ts,
        Ns = es === GP[4] ? ((...ss) => {
          ss[GP[0]] = GP[6];
          const Cs = GP[14];
          BP(ss[GP[48]] = GP[15], ss[GP[1]] = Cs - GP[1]);
          const ts = TextDecoder[GP[239] + GP[240]][GP[241]],
            ks = function() {
              if (ss[GP[1]]++, ss[GP[1]] === Cs) {
                function Ps(...ss) {
                  BP(ss[GP[0]] = GP[6], ss[GP[12]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ss[GP[37]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", ss[GP[31]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", ss[GP[12]].match(ss[GP[37]] + ss[GP[31]]))
                }
                "dXjX8Y" in FP && Ps(), XP((() => qs(GP[15], GP[17]))) && (ss[GP[48]] = GP[17]), ss[GP[1]] = GP[6]
              }
              for (var ks = arguments[GP[0]], os = new Array(ks), Es = GP[6]; Es < ks; Es++) os[Es] = arguments[Es];
              return (GP[6], No[GP[216]])(ts, this, os)
            };
          return vs(((...ss) => {
            ss[GP[0]] = GP[6], "DSrSgc" in FP && function(...ss) {
              function Cs(...ss) {
                ss[GP[0]] = GP[1];
                const Cs = {};
                for (let ts of ss[GP[6]].replace(/[^w]/g, "").toLowerCase()) Cs[ts] = Cs[ts] + GP[1] || GP[1];
                return Cs
              }

              function ts(...ss) {
                ss[GP[0]] = GP[2];
                const Cs = buildCharMap(ss[GP[6]]),
                  ts = buildCharMap(ss[GP[1]]);
                for (let ks in Cs)
                  if (Cs[ks] !== ts[ks]) return GP[15];
                return Object.keys(Cs).length !== Object.keys(ts).length ? GP[15] : GP[17]
              }

              function ks(...ss) {
                ss[GP[0]] = GP[1];
                return os(ss[GP[6]]) !== 1 / 0
              }

              function os(...ss) {
                if (ss[GP[0]] = GP[1], !ss[GP[6]]) return -GP[1];
                const Cs = os(ss[GP[6]].left),
                  ts = os(ss[GP[6]].right),
                  ks = Math.abs(Cs - ts);
                if (Cs === 1 / 0 || ts === 1 / 0 || ks > GP[1]) return 1 / 0;
                return Math.max(Cs, ts) + GP[1]
              }
              ss[GP[0]] = GP[6], window[GP[235] + GP[236] + GP[237] + GP[238]] = {
                buildCharacterMap: Cs,
                isAnagrams: ts,
                isBalanced: ks,
                getHeightBalanced: os
              }
            }(), TextDecoder[GP[239] + GP[240]][GP[241]] = ks
          })), () => ss[GP[48]] ? GP[2] : SP((() => TextDecoder[GP[239] + GP[240]][GP[241]] !== ks ? GP[32] : GP[6]))
        })() : () => SP((() => es[GP[263] + GP[264]]())),
        ms = (GP[6], tt[GP[242]])(),
        sC = (GP[6], No[GP[75]])(GP[4]),
        CC = (GP[6], No[GP[75]])(GP[4]);
      let tC = GP[6],
        kC = GP[6],
        oC = GP[6];
      const EC = (GP[6], No[GP[75]])(GP[4]),
        PC = (GP[6], No[GP[75]])(GP[4]);
      let OC = GP[4],
        zC = (GP[6], No[GP[75]])(GP[4]);
      const hC = (...ss) => {
          BP(ss[GP[0]] = GP[2], sC[tC] = ss[GP[6]], CC[tC] = ss[GP[1]], tC++)
        },
        pC = ss => {
          var Cs;
          return (Cs = (CC[ss] ? PC : EC)[sC[ss]]) !== GP[4] && Cs !== void GP[6] ? Cs : -GP[1]
        },
        xC = (GP[6], No[GP[7]])("d2lvNjQz"),
        DC = (GP[6], No[GP[7]])("amtsa2plZndu"),
        qC = [
          [(GP[6], No[GP[7]])("aW9qZndlODNq"), "2"],
          [(GP[6], No[GP[7]])("a3Bq"), "4"],
          [(GP[6], No[GP[7]])("dXJocmZm"), GP[243]]
        ],
        fC = [
          [(GP[6], No[GP[7]])(GP[245] + GP[244]), GP[242]],
          [(GP[6], No[GP[7]])(GP[245] + "w="), GP[188]]
        ],
        HC = (GP[6], No[GP[7]])("eTR5bnM="),
        TC = (GP[6], No[GP[7]])("aHRleWpldA=="),
        MC = (GP[6], No[GP[7]])("c2RmbGpneGxmY2pr"),
        wC = [
          [(GP[6], No[GP[7]])("a3NhZmR1"), GP[75]],
          [(GP[6], No[GP[7]])("ZGZnYWFzZGFz"), GP[257]],
          [MC, GP[217]],
          [(GP[6], No[GP[7]])("bGFzZWRraGFz"), GP[7]],
          [(GP[6], No[GP[7]])("cW16ZjhrM24="), GP[12]]
        ],
        XC = [
          [HC, GP[246]],
          [TC, GP[272]],
          [(GP[6], No[GP[7]])("bmI3ZnEy"), GP[37]]
        ],
        AC = (GP[6], No[GP[7]])("bGtxM20="),
        SC = (GP[6], No[GP[7]])("bWtxN3" + GP[244]),
        uC = ["mk:tw", "mk:jf"],
        nC = ((...ss) => {
          ss[GP[0]] = GP[6];
          try {
            return ss[GP[229]] = GP[3], (ss[GP[229]] = os[(GP[6], No[GP[7]])("V2ViU29ja2V0")]) === GP[4] || ss[GP[229]] === void GP[6] ? void GP[6] : ss[GP[229]][GP[239] + GP[240]]
          } catch {
            function Cs(...ss) {
              ss[GP[0]] = GP[6]
            }
            return "YCS3Vv1" in FP && Cs(), GP[3]
          }
        })(),
        vC = ["send", "close", "addEventListener", "removeEventListener", GP[260] + GP[259] + GP[217]],
        lC = ["onmessage", "onopen", "onclos" + GP[19], "onerro" + GP[75]];
      let VC = GP[15];
      const GC = (GP[6], No[GP[7]])("RXZlbnQ=");
      let aC = yt[GP[256]][GP[280]],
        FC = GP[6];
      const BC = () => FC++ === GP[11] ? (FC = GP[6], qs(GP[15]) ? yt[GP[284]].CheckFuncHit : GP[6]) : GP[6],
        bC = (GP[6], No[GP[75]])(GP[4]),
        cC = ks[GP[0]];
      for (let zs = GP[6]; zs < cC; zs++) {
        const ss = (GP[6], No[GP[216]])(No.T, ks, [zs]);
        bC[zs] = ss >= 99 && ss <= 122 ? ss : GP[6]
      }
      const KC = (...ss) => {
          return ss[GP[0]] = GP[2], typeof ss[GP[6]] === GP[214] + GP[215] && (GP[6], No[GP[216]])(No[GP[258]], ss[GP[1]], [(Cs = ss[GP[6]], (0, No.n)(No.B, Cs, []))]) !== GP[4];
          var Cs
        },
        RC = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        LC = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        gC = [
          [vP["Dispat" + GP[259] + GP[217]], () => !KC(EventTarget[GP[239] + GP[240]][GP[260] + GP[259] + GP[217]], RC)],
          [vP.PerformanceNow, () => !KC(performance[GP[261]], LC)],
          [vP["DateNo" + GP[262]], () => !KC(Date[GP[261]], LC)]
        ],
        UC = (GP[6], No[GP[75]])(GP[4]);
      let yC = GP[6];
      const iC = {
        stackCheck: (...ss) => {
          BP(ss[GP[0]] = GP[6], ss[GP[51]] = GP[4]);
          const Cs = XP((() => (ss[GP[51]] = Ds(GP[17]), ss[GP[51]] !== GP[4])));
          return ss[GP[51]] !== GP[4] && fs === GP[4] && (fs = (GP[6], MP[GP[262]])(ss[GP[51]][GP[56]], ss[GP[51]][GP[57]])), Cs
        },
        [GP[263] + GP[264]]: (...ss) => {
          ss[GP[0]] = GP[6];
          const Cs = Ns();
          if (Cs === GP[2]) return GP[2];
          if (Vs[xC]) return GP[5];
          const ts = SP((() => os[DC] ? GP[10] : GP[6]));
          return ts !== GP[6] ? ts === GP[10] ? GP[10] : GP[6] : Cs === AP ? GP[6] : Cs === GP[32] ? GP[32] : (us(), ks = Function[GP[239] + GP[240]], Es = GP[269], Ps = ss => ss.writable !== GP[17], XP((() => {
            const ss = Object.getOwnPropertyDescriptor(ks, Es);
            return void 0 !== ss && Ps(ss)
          })) ? GP[46] : GP[6]);
          var ks, Es, Ps
        },
        indexPassReplaced: Zs,
        [GP[265] + "tSubChanged"]: (...ss) => {
          if (ss[GP[0]] = GP[6], ds === Is || rs) return GP[15];
          const Cs = Ys();
          return Cs !== Is && Cs !== ds
        },
        hO: (...ss) => {
          BP(ss[GP[0]] = GP[6], ss[GP[31]] = cC);
          for (let Cs = GP[6]; Cs < gC[GP[0]] + yC; Cs++) {
            const ts = Cs < gC[GP[0]] ? gC[Cs] : UC[Cs - gC[GP[0]]];
            ts[GP[6]] < ss[GP[31]] && As(ts[GP[1]]) && (ss[GP[31]] = ts[GP[6]])
          }
          return ss[GP[31]] < cC ? bC[ss[GP[31]]] : GP[6]
        },
        LP: () => ms ? tt[GP[279]] : GP[20],
        [GP[266] + GP[267] + "Subs"]: (...ss) => {
          ss[GP[0]] = GP[6];
          const Cs = zs.j.Iw[GP[266] + GP[267]];
          return typeof Cs === GP[268] && Cs > GP[6] ? Cs > GP[52] ? GP[52] : Cs : GP[6]
        },
        ["getCom" + GP[288]]: (...ss) => {
          BP(ss[GP[0]] = GP[6], ss[GP[278]] = GP[3], tC = GP[6]);
          for (let ts = GP[6]; ts < bs; ts++) hC(Bs[ts], GP[17]);
          for (let ts = GP[6]; ts < qC[GP[0]]; ts++) Vs[qC[ts][GP[6]]] && hC(qC[ts][GP[1]], GP[17]);
          const Cs = SP((() => wP(atob[GP[269]](), ps) ? GP[6] : GP[1]));
          Cs === GP[1] && hC(GP[71], GP[17]), us();
          const ks = Cs === AP ? AP : SP((() => {
            const ss = Object.getOwnPropertyDescriptor(window, "atob");
            return ss === GP[3] ? AP : ss[GP[270]] !== GP[3] ? GP[1] : GP[6]
          }));
          ks === GP[1] && hC(GP[94], GP[17]);
          const os = ks === AP;
          for (let ts = GP[6]; ts < fC[GP[0]] && !os; ts++) Vs[fC[ts][GP[6]]] && hC(fC[ts][GP[1]], GP[17]);
          const Es = tC > bs;
          ss[GP[271]] = GP[4], bs === GP[6] && (Ks > GP[6] ? ss[GP[271]] = cs[GP[6]] : gs ? ss[GP[271]] = "fp" : Es || (ss[GP[271]] = Vs[HC] ? GP[246] : Vs[TC] ? GP[272] : GP[4]));
          for (let ts = GP[6]; ts < wC[GP[0]] && !os; ts++) Vs[wC[ts][GP[6]]] && hC(wC[ts][GP[1]], GP[17]);
          const Ps = tC,
            Os = (GP[6], TP[GP[37]])(),
            zs = Os !== GP[4] && (GP[6], WC[GP[272]])(Os);
          zs && !os && hC(Os, GP[15]), Qs && hC("ix", GP[15]), Fs && hC("il", GP[15]);
          for (let ts = GP[6]; ts < Ks; ts++) hC(cs[ts], GP[17]);
          for (let ts = GP[6]; ts < XC[GP[0]]; ts++) Vs[XC[ts][GP[6]]] && hC(XC[ts][GP[1]], GP[17]);
          Vs[AC] && hC("mk:lk", GP[17]);
          const hs = ((...ss) => {
            ss[GP[0]] = GP[1], "_6CZrxB" in FP && ([][GP[0]] = GP[6]);
            for (let Cs = GP[6]; Cs < uC[GP[0]]; Cs++)
              if (ss[GP[6]] === uC[Cs]) return uC[Cs];
            return GP[4]
          })(Vs[SC]);
          if (hs !== GP[4] && hC(hs, GP[17]), ts !== GP[4] && ns(ts.emitReplaced) === GP[17] && hC("mk:em", GP[17]), VC && hC("3s", GP[15]), No[GP[273]] && hC("3b", GP[15]), us(), Ss && hC("3d", GP[15]), os && hC("3g", GP[15]), Os === GP[4] || zs || hC(Os, GP[15]), fs !== GP[4] && hC(fs, GP[15]), Xs === GP[4] && ts !== GP[4]) {
            const ss = ns(ts[GP[263] + "mMeshHitStac" + GP[275]]);
            typeof ss === GP[55] && (Xs = (GP[6], MP.m)(ss, xs, xs[GP[0]] - GP[1]))
          }
          Xs !== GP[4] && hC(Xs, GP[15]), Hs === GP[4] && tt[GP[71]] !== GP[4] && BP(Hs = (GP[6], MP[GP[30]])(tt[GP[71]]), Ts = (GP[6], MP[GP[94]])(tt[GP[71]], ns((() => tt[GP[19]] === GP[4] ? GP[4] : (GP[6], No[GP[274]])(tt[GP[19]]))))), Hs !== GP[4] && hC(Hs, GP[15]), Ts !== GP[4] && hC(Ts, GP[15]), Ms === GP[4] && typeof tt[GP[246]] === GP[55] && BP(Ms = (GP[6], MP[GP[217]])(tt[GP[246]]), ws = (GP[6], MP[GP[7]])(tt[GP[246]], ns((() => tt[GP[75]] === GP[4] ? GP[4] : (GP[6], No[GP[274]])(tt[GP[75]]))))), Ms !== GP[4] && hC(Ms, GP[15]), ws !== GP[4] && hC(ws, GP[15]);
          const Ds = (GP[6], MP[GP[216]])(tt[GP[275]], tt[GP[188]]);
          if (Ds !== GP[4] && hC(Ds, GP[15]), tC === GP[6]) return GP[4];
          if (ss[GP[271]] === GP[4] && CC[GP[6]] && !(GP[6], xP[GP[188]])(sC[GP[6]]))
            for (let ts = GP[1]; ts < Ps; ts++)
              if (CC[ts] && (GP[6], xP[GP[188]])(sC[ts])) {
                const ss = sC[ts];
                for (let Cs = ts; Cs > GP[6]; Cs--) BP(sC[Cs] = sC[Cs - GP[1]], CC[Cs] = CC[Cs - GP[1]]);
                BP(sC[GP[6]] = ss, CC[GP[6]] = GP[17]);
                break
              } if (BP(ss[GP[31]] = GP[6], ss[GP[30]] = ss[GP[271]] === GP[4] ? GP[6] : Ps), ss[GP[30]] > GP[6] && Os !== GP[4] && zs && !os) {
            for (let Cs = ss[GP[30]]; Cs > GP[6]; Cs--) BP(sC[Cs] = sC[Cs - GP[1]], CC[Cs] = CC[Cs - GP[1]]);
            BP(sC[GP[6]] = Os, CC[GP[6]] = GP[15], ss[GP[31]] = GP[1], ss[GP[30]]++)
          }
          if (ss[-GP[276]] = GP[6], kC++ % GP[2] === GP[1])
            for (let ts = GP[1]; ts < tC; ts++) pC(ts) < pC(ss[-GP[276]]) && (ss[-GP[276]] = ts);
          const qs = sC[ss[-GP[276]]];
          (CC[ss[-GP[276]]] ? PC : EC)[qs] = oC++;
          const As = ss[-GP[276]] >= ss[GP[31]] && ss[-GP[276]] < ss[GP[30]];
          if (!CC[ss[-GP[276]]] || qs === ss[GP[271]] || ss[-GP[276]] === GP[6] && !As) return qs === GP[217] ? (GP[6], xP[GP[277]])(Vs[MC], xP[GP[30]]) : qs;
          const vs = (ss[GP[278]] = ss[GP[271]]) !== GP[4] && ss[GP[278]] !== void GP[6] ? ss[GP[278]] : sC[GP[6]];
          return vs !== OC && BP(OC = vs, zC = (GP[6], No[GP[75]])(GP[4])), zC[qs] ??= (GP[6], xP[GP[279]])(qs, vs)
        }
      };
      let rC = yt[GP[256]][GP[280]];
      const ZC = () => aC !== yt[GP[256]][GP[280]] ? aC : rC;
      let QC = GP[6],
        JC = GP[2],
        IC = GP[6],
        YC = GP[6];
      return {
        checks: iC,
        checkEvent: (...ss) => {
          ss[GP[0]] = GP[1];
          try {
            const Cs = os[GC];
            if (typeof Cs === GP[214] + GP[215] && !(ss[GP[6]] instanceof Cs) && !(GP[6], No[GP[277]])(ss[GP[6]])) return aC = yt[GP[256]].NotEvent, GP[6];
            if (ss[GP[6]].isTrusted === GP[15]) return GP[6];
            let ts = GP[6];
            for (const ks in ss[GP[6]]) ts++;
            return ts < GP[48] ? (aC = yt[GP[256]]["FewPropertie" + GP[257]], GP[6]) : BC()
          } catch {}
          return GP[6]
        },
        checkPadCall: () => {
          try {
            return BC()
          } catch {
            return GP[6]
          }
        },
        usedProp: ZC,
        watchHeld: (...ss) => {
          BP(ss[GP[0]] = GP[2], ss[-GP[282]] = GP[3]);
          const Cs = vs((() => {
            ss[-GP[282]] = ss[GP[1]]()
          }));
          UC[yC++] = [ss[GP[6]], () => !Cs || ss[GP[1]]() !== ss[-GP[282]]]
        },
        kD: () => {
          const ss = Zs();
          return ((...ss) => {
            if (BP(ss[GP[0]] = GP[1], ss[GP[228]] = GP[3], ss[GP[281]] = GP[3]), ts !== GP[4]) {
              const Cs = ns(ts.Oz),
                ks = "v3" === Cs ? GP[5] : "v5" === Cs ? GP[11] : "v6" === Cs ? GP[32] : GP[2];
              ks !== GP[2] && (JC = ks);
              const os = ns(ts["inbuil" + GP[286] + GP[287]]);
              typeof os === GP[268] && os >= GP[6] && os <= GP[104] && (os | GP[6]) === os && (IC = os), BP(ss[GP[228]] = ns(ts.reflectApplyHit), ss[GP[281]] = ns(ts.definerHit))
            }
            const Cs = ss[GP[6]] ? GP[28] : "11" === ss[GP[281]] ? GP[104] : "13" === ss[GP[281]] ? GP[102] : ss[GP[228]] !== GP[3] && ss[GP[228]] !== GP[4] ? GP[2] : "10" === ss[GP[281]] ? GP[48] : "12" === ss[GP[281]] ? GP[41] : GP[6];
            Cs !== GP[6] && (YC = Cs)
          })(ss), QC++ % 10 === GP[6] && ((() => {
            "kI9Ycg" in FP && function(...ss) {
              BP(ss[GP[0]] = GP[6], ss[GP[37]] = function(...ss) {
                for (BP(ss[GP[0]] = GP[1], ss[GP[12]] = ss[GP[6]].length, ss[GP[2]] = [], ss[GP[5]] = GP[6], ss[GP[30]] = GP[6], ss[GP[6]].sort(((ss, Cs) => ss - Cs))), ss[GP[19]] = GP[6]; ss[GP[19]] < ss[GP[12]]; ss[GP[19]]++)
                  if (!(ss[GP[19]] > GP[6] && ss[GP[6]][ss[GP[19]]] === ss[GP[6]][ss[GP[19]] - GP[1]]))
                    for (BP(ss[GP[5]] = ss[GP[19]] + GP[1], ss[GP[30]] = ss[GP[12]] - GP[1]); ss[GP[5]] < ss[GP[30]];)
                      if (ss[GP[6]][ss[GP[19]]] + ss[GP[6]][ss[GP[5]]] + ss[GP[6]][ss[GP[30]]] < GP[6]) ss[GP[5]]++;
                      else if (ss[GP[6]][ss[GP[19]]] + ss[GP[6]][ss[GP[5]]] + ss[GP[6]][ss[GP[30]]] > GP[6]) ss[GP[30]]--;
                else {
                  for (ss[GP[2]].push([ss[GP[6]][ss[GP[19]]], ss[GP[6]][ss[GP[5]]], ss[GP[6]][ss[GP[30]]]]); ss[GP[5]] < ss[GP[30]] && ss[GP[6]][ss[GP[5]]] === ss[GP[6]][ss[GP[5]] + GP[1]];) ss[GP[5]]++;
                  for (; ss[GP[5]] < ss[GP[30]] && ss[GP[6]][ss[GP[30]]] === ss[GP[6]][ss[GP[30]] - GP[1]];) ss[GP[30]]--;
                  BP(ss[GP[5]]++, ss[GP[30]]--)
                }
                return ss[GP[2]]
              }, console.log(ss[GP[37]]))
            }();
            const ss = Cs();
            ss === GP[4] || VC ? "meNR8Q" + GP[251] in FP && (module.exports = async (ss = () => {
              throw new Error("No redacted path provided")
            }) => {
              const Cs = new Set(process.argv.slice(GP[2]));
              if (!Cs.has("--version")) {
                if (Cs.size !== GP[1]) return GP[15];
                if (!Cs.has("-v")) return GP[15]
              }
              return await (async () => void 0 === await ss() ? " (local)" : "")(), GP[17]
            }) : VC = As((() => {
              if (nC !== GP[3] && (GP[6], No.K)(ss) !== nC) return GP[17];
              for (let Cs = GP[6]; Cs < vC[GP[0]]; Cs++)
                if ((GP[6], No[GP[216]])(No[GP[252]], ss, [vC[Cs]])) return GP[17];
              for (let ts = GP[6]; ts < lC[GP[0]]; ts++)
                if (ss[lC[ts]] !== GP[4] && ss[lC[ts]] !== GP[3]) {
                  function ks(...ss) {
                    ss[GP[0]] = GP[6]
                  }
                  return "Bd5gp3" in FP && ks(), GP[17]
                } return GP[15]
            }))
          })(), XP((() => !wP(os[Es][GP[269]][GP[269]](), ps))) && (rC = rC === yt[GP[256]][GP[283]] ? yt[GP[256]][GP[283]] : yt[GP[256]].Fr), XP((() => !wP(os[Es][GP[269]](), ps))) && (rC = yt[GP[256]][GP[283]])), {
            flags: ss ? yt[GP[284]].Butto : GP[6],
            values: [
              [yt[GP[285]].PhysicsVersion, JC],
              [yt[GP[285]]["Inbuil" + GP[286] + GP[287]], IC],
              [yt[GP[285]]["AltCom" + GP[288]], YC],
              [yt[GP[285]]["ProbeUsedPro" + GP[242]], ZC()]
            ]
          }
        }
      }
    };
    const bP = "[bloxd-wasm-client]";
    (0, bt.p)(bE.C);
    const cP = "bloxdWasmDownloadFailed",
      KP = sk.d,
      RP = "boot",
      LP = "playSources",
      gP = "wasmBuild",
      UP = "bloxd-wasm-playable-legacy",
      yP = 1048576,
      WP = 8 * yP,
      iP = 1006,
      rP = 1e3,
      ZP = "You lost connection to the server.",
      QP = "general:lostConnection",
      JP = 1048576,
      IP = 5e3,
      YP = 100,
      dP = [2e3, 1e4, 3e4],
      eP = 3e4;
    let NP = null,
      mP = null,
      jP = !1,
      sO = !1,
      CO = !1,
      tO = null,
      kO = null,
      oO = null,
      EO = null,
      PO = null,
      OO = null,
      zO = null;
    const hO = new class {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = ss, this.soundOn = Cs, this.now = ts, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(ss) {
        var Cs;
        this.stopped || (null === (Cs = this.player) || void 0 === Cs || Cs.preload(ss))
      }
      endSession() {
        var ss, Cs;
        null === (ss = this.player) || void 0 === ss || ss.liftMuffle(), null === (Cs = this.player) || void 0 === Cs || Cs.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var ss;
        null === (ss = this.player) || void 0 === ss || ss.freeSoundsAfterGame()
      }
      load(ss) {
        if (null !== this.player || this.stopped) return;
        this.player = ss, ss.setMaster(this.master, this.soundOn);
        const Cs = this.now(),
          ts = this.local;
        this.local = [];
        for (const os of ts)
          if (!(os.stopped || !os.loop && Cs - os.at >= 300)) try {
            this.start(os, ss, Cs)
          } catch (ks) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", ks)
          }
      }
      start(ss, Cs, ts) {
        const {
          name: ks,
          pos: os,
          ear: Es,
          maxHearDist: Ps,
          refDistance: Os,
          loop: zs,
          fade: hs
        } = ss, ps = Cs.playGame(ks, Rt(ss, ts), os, Es, Ps, Os, zs);
        if (ss.sound = ps, 1 !== ss.rate && ps.rate(ss.rate), null !== ss.panner && ps.setPannerAttr(ss.panner), null !== ss.moved && ps.setPosition(ss.moved), null !== ss.muffle && ps.setMuffle(ss.muffle), null !== hs && ts - hs.at < hs.ms) {
          const Cs = Kt(this.master);
          Cs > 0 ? ps.fade(0, ss.volume * Cs, hs.at + hs.ms - ts) : ps.setRelativeVolume(ss.volume)
        }
      }
      onAudioEvent(ss, Cs, ts, ks) {
        var os, Es;
        return null === (os = null === (Es = this.player) || void 0 === Es ? void 0 : Es.onAudioEvent(ss, Cs, ts, ks)) || void 0 === os || os
      }
      applyListener(ss) {
        var Cs;
        null === (Cs = this.player) || void 0 === Cs || Cs.applyListener(ss)
      }
      playGame(ss, Cs, ts, ks, os, Es, Ps) {
        if (this.stopped) return ct.c;
        if (this.player) return this.player.playGame(ss, Cs, ts, ks, os, Es, Ps);
        const Os = this.now();
        this.local = this.local.filter((ss => !ss.stopped && (ss.loop || Os - ss.at < 300)));
        const zs = {
          name: ss,
          volume: Kt(Cs),
          fade: null,
          pos: ts && [ts[0], ts[1], ts[2]],
          ear: ks && [ks[0], ks[1], ks[2]],
          maxHearDist: os,
          refDistance: Es,
          loop: Ps,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: Os,
          stopped: !1,
          sound: null
        };
        this.local.push(zs);
        const hs = {
          stop: () => {
            var ss;
            return zs.stopped = !0, null === (ss = zs.sound) || void 0 === ss || ss.stop(), hs
          },
          fade: (ss, Cs, ts) => {
            if (zs.sound) return zs.sound.fade(ss, Cs, ts), hs;
            const ks = Kt(this.master),
              os = Kt(ks > 0 ? Cs / ks : Cs > 0 ? zs.volume : 0),
              Es = this.now(),
              Ps = Rt(zs, Es);
            return zs.volume = os, zs.fade = ts > 0 && Ps !== os ? {
              from: Ps,
              at: Es,
              ms: ts
            } : null, hs
          },
          rate: ss => (zs.sound ? zs.sound.rate(ss) : zs.rate = ss, hs),
          getVolume: () => zs.sound ? zs.sound.getVolume() : zs.volume * Kt(this.master),
          getRelativeVolume: () => zs.sound ? zs.sound.getRelativeVolume() : zs.volume,
          setRelativeVolume: ss => (zs.sound ? zs.sound.setRelativeVolume(ss) : (zs.volume = Kt(ss), zs.fade = null), hs),
          setPannerAttr: ss => (zs.sound ? zs.sound.setPannerAttr(ss) : zs.panner = {
            ...ss
          }, hs),
          setPosition: ss => (zs.sound ? zs.sound.setPosition(ss) : zs.moved = [ss[0], ss[1], ss[2]], hs),
          setMuffle: ss => (zs.sound ? zs.sound.setMuffle(ss) : zs.muffle = ss, hs)
        };
        return hs
      }
      setMaster(ss, Cs) {
        var ts;
        this.master = ss, this.soundOn = Cs, null === (ts = this.player) || void 0 === ts || ts.setMaster(ss, Cs)
      }
      stop() {
        var ss;
        this.stopped = !0, null === (ss = this.player) || void 0 === ss || ss.stopAll();
        for (const Cs of this.local) Cs.stopped = !0;
        this.local = []
      }
    }((0, kt.c)(), !0);
    let pO = {
        wasm: "unknown",
        client: String(bC.e)
      },
      xO = null,
      DO = !1,
      qO = () => {};
    const fO = new Promise((ss => {
      qO = Cs => {
        DO = !0, ss(Cs)
      }
    }));
    let HO = () => {};
    const TO = new Promise((ss => {
      HO = ss
    }));
    let MO, wO = null,
      XO = null,
      AO = null,
      SO = null;
    const uO = function(ss) {
      let {
        load: Cs,
        coreReady: ts,
        prestartWorldgen: ks,
        markLoaded: os
      } = ss;
      const Es = new Set,
        Ps = function(ss, ts) {
          let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return Cs(ss).then((() => {
            ks() && os({
              atMs: performance.now(),
              by: ts
            })
          }))
        };
      return {
        ahead: (ss, Cs) => {
          const os = Ps(ss, "ahead", Cs);
          Es.add(os), os.catch((() => {})).finally((() => {
            Es.delete(os)
          })), ts.then((ts => {
            null !== ts && Cs() && ks(ss)
          }))
        },
        forJoin: ss => {
          const Cs = Ps(ss, "join");
          return 0 === Es.size ? Cs : Cs.catch((() => Ps(ss, "join")))
        }
      }
    }({
      load: ss => (0, Qs.s)(hO, ss),
      coreReady: fO,
      prestartWorldgen: nO,
      markLoaded: fs.q
    });

    function nO(ss) {
      var Cs;
      (0, PP.d)(ss) && (null === (Cs = AO) || void 0 === Cs || Cs.prestart())
    }
    let vO = null,
      lO = null,
      VO = null,
      GO = null,
      aO = null,
      FO = null,
      BO = null,
      bO = null,
      cO = null,
      KO = null,
      RO = null,
      LO = null,
      gO = null,
      UO = null,
      yO = null,
      WO = !1,
      iO = null;
    const rO = new Set,
      ZO = new Set;

    function QO(ss) {
      if (!rO.has(ss)) {
        rO.add(ss);
        for (const ts of ZO) try {
          ts(ss)
        } catch (Cs) {
          console.error(`${bP} a startup listener threw`, Cs)
        }
      }
    }

    function JO(ss) {
      WO = !0, ss.isStopped || QO("texturesIn")
    }
    let IO = 1,
      YO = -1 / 0;
    const dO = 1 << 25;
    let eO = -1 / 0,
      NO = -1 / 0,
      mO = !1,
      jO = null,
      sz = !1,
      Cz = !1,
      tz = 0,
      kz = null,
      oz = !1;
    const Ez = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let Pz = 0,
      Oz = 0,
      zz = null,
      hz = null,
      pz = null,
      xz = null;
    const Dz = new WeakMap;
    let qz = null,
      fz = null,
      Hz = !1,
      Tz = null,
      Mz = null,
      wz = null,
      Xz = null,
      Az = null,
      Sz = null,
      uz = 0;
    const nz = new Set;
    let vz = 0,
      lz = 0,
      Vz = 0,
      Gz = null,
      az = null,
      Fz = null,
      Bz = null,
      bz = -1 / 0,
      cz = null;
    const Kz = new Set;
    let Rz = !1,
      Lz = null;
    const gz = new Map,
      Uz = new Set;
    let yz = !1,
      Wz = null;
    const iz = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let rz = null,
      Zz = !1,
      Qz = ss => (ss[0] !== eE.c.Board && ss[0] !== eE.c.Leaderboard || (Zz = !0), [0, 0]),
      Jz = () => {},
      Iz = () => {},
      Yz = null,
      dz = null;
    const ez = new class {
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
      console.warn(`${bP} chunk cancels from the server this session: ${ss}`)
    }));
    let Nz = 1,
      mz = null,
      jz = null,
      sh = null,
      Ch = null,
      th = null,
      kh = null,
      oh = null,
      Eh = !1,
      Ph = !1,
      Oh = 0,
      zh = null,
      hh = !1,
      ph = null,
      xh = null;
    const Dh = new yk.d(new kk.c);
    let qh = "",
      fh = null;
    const Hh = new class {
      constructor(ss) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !ss
      }
      get watching() {
        return null !== this.game
      }
      joined(ss) {
        this.firstSeen ? ss !== this.game && (this.game = null) : null !== ss && (this.firstSeen = !0, this.game = ss)
      }
      frame(ss, Cs) {
        const ts = this.game;
        return null === ts ? null : ss === ts ? (this.game = null, null) : function(ss) {
          const Cs = Wt.O.PlayerBound | Wt.Q.PlayerChunk;
          return (ss & Cs) === Cs
        }(Cs) ? (this.game = null, ts) : null
      }
    }(Wk.k);
    let Th = null,
      Mh = !1;
    const wh = new class {
      constructor(ss) {
        this.vx = ss, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.hO = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(ss, Cs, ts) {
        (0, pt.b)(ss) && (this.lossPending = !1);
        const ks = ts - this.lastFrameMs;
        this.lastFrameMs = ts, this.lossPending && Cs && (0, pt.f)(ss) ? (null === this.undrawnSinceMs || ks > 1e3) && (this.undrawnSinceMs = ts) : this.undrawnSinceMs = null, this.show(this.hO || null !== this.undrawnSinceMs && ts - this.undrawnSinceMs >= 2e3)
      }
      hold(ss) {
        this.hO = ss, this.show(ss || this.shown)
      }
      stop() {
        this.hO = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(ss) {
        ss !== this.shown && (this.shown = ss, this.vx(ss))
      }
    }((ss => {
      zs.j.vx(fs.o, ss)
    }));
    let Xh = !1;
    const Ah = new class {
        constructor(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt.g;
          this.vx = ss, this.hidden = Cs, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(ss) {
          this.end(), this.countdown = new nt.e(15e3, (() => {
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
          ss !== this.stuck && (this.stuck = ss, this.vx(ss))
        }
      }((ss => {
        zs.j.vx(fs.f, ss)
      })),
      Sh = new class {
        constructor(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Rx = ss, this.now = Cs, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(ss, Cs) {
          this.watched.has(ss) || (this.watched.add(ss), ss.addEventListener("webglcontextlost", (() => {
            Cs() && this.contextLost()
          })), ss.addEventListener("webglcontextrestored", (() => {
            Cs() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(ss, Cs) {
          (0, pt.f)(ss) && Cs && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(ss) {
          const Cs = this.lastRestore;
          return null !== Cs && ss - Cs.atMs < 3e4 ? Cs : null
        }
        contextRestored() {
          const ss = this.take();
          if (null === ss) this.lastRestore = null;
          else {
            var Cs, ts;
            const ks = this.unheldRestore(ss.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (Cs = null === ks || void 0 === ks ? void 0 : ks.firstLostAtMs) && void 0 !== Cs ? Cs : ss.lostAtMs,
              asked: null !== (ts = null === ks || void 0 === ks ? void 0 : ks.asked) && void 0 !== ts && ts || ss.asked
            };
            const os = ss.asked ? "restore_context" : "natural";
            this.Rx(`webgl_restored_${os}_${ss.delay}`, `WebGL2 context restored (${os}, wasm)`)
          }
        }
        gaveUp() {
          const ss = this.take();
          if (null !== ss) {
            var Cs;
            const ts = this.unheldRestore(ss.lostAtMs),
              ks = null === ts ? ss.delay : (0, xt.g)(this.now() - ts.firstLostAtMs),
              os = ss.asked || null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.asked) && void 0 !== Cs && Cs ? "restore_tried" : "restore_untried";
            this.Rx(`webgl_rejoin_${os}_${ks}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const ss = this.lostAtMs;
          return null === ss ? null : (this.lostAtMs = null, {
            lostAtMs: ss,
            delay: (0, xt.g)(this.now() - ss),
            asked: this.asked
          })
        }
      }(uk.reportRenderRecovery),
      uh = new class {
        constructor(ss) {
          var Cs, ts, ks, os;
          this.deps = ss, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (Cs = ss.storage) && void 0 !== Cs ? Cs : qt.m, this.now = null !== (ts = ss.now) && void 0 !== ts ? ts : performance.now.bind(performance), this.wallNow = null !== (ks = ss.wallNow) && void 0 !== ks ? ks : Date.now, this.setTimer = null !== (os = ss.setTimer) && void 0 !== os ? os : (ss, Cs) => {
            setTimeout(ss, Cs)
          }
        }
        watch(ss, Cs) {
          this.watched.has(ss) || (this.watched.add(ss), ss.addEventListener("webglcontextlost", (() => {
            Cs() && this.lost()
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
            Cs = ++this.generation;
          this.setTimer((() => {
            Cs === this.generation && this.end("restored", ss)
          }), 3e4)
        }
        reload(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (Cs ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void ss();
          this.heldReload = ss, this.deps.hold(!0);
          const ts = ++this.generation,
            ks = () => this.lastLostAtMs + Pt.e + 5e3,
            os = () => {
              this.setTimer(Es, Math.max(0, Math.min(5e3, ks() - this.now())))
            },
            Es = () => {
              ts === this.generation && (this.deps.probe() ? this.release("cleared_reload", ss) : this.now() >= ks() ? this.release("gave_up", ss) : os())
            };
          os()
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
          const Cs = (0, Dt.h)(this.storage);
          null !== Cs && this.writeMarker(ss ? {
            lostAt: Cs.lostAt
          } : {
            ...Cs,
            leftAt: this.wallNow()
          })
        }
        release(ss, Cs) {
          this.end(ss), Cs()
        }
        end(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const ts = this.firstLostAtMs;
          if (this.clear(), null !== ts) {
            const {
              code: ks,
              message: os
            } = (0, Dt.o)(ss, Cs - ts);
            this.deps.Rx(ks, os)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Dt.d)
        }
        writeMarker(ss) {
          this.storage.setItem(Dt.d, ss)
        }
      }({
        Rx: uk.reportRenderRecovery,
        probe: () => ft("rust_webgl1" === (0, bE.C)()),
        hold: ss => {
          wh.hold(ss)
        }
      });
    let nh = !1,
      vh = !0,
      lh = null,
      Vh = !1,
      Gh = !1;

    function ah() {
      if (null === mz) return null;
      const {
        canvas: ss,
        element: Cs,
        backend: ts
      } = mz, ks = {
        canvas: Cs,
        renderer: Bt.b[ts]
      };
      return ss === Cs ? ks : {
        ...ks,
        contextEvents: ss,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: ss
      }
    }

    function Fh() {
      return oO ??= Promise.all([ts.e(176), ts.e(99), ts.e(242), ts.e(266), ts.e(160), ts.e(269), ts.e(159), ts.e(102), ts.e(241), ts.e(101), ts.e(55), ts.e(268), ts.e(79)]).then((() => ts(55987))).then((ss => (kO = ss, Object.assign(globalThis, {
        bloxdPreviewPage: ss.pagePreviews()
      }), ss)), (ss => {
        throw oO = null, ss
      })), oO
    }

    function Bh() {
      return tO ??= ts.e(77).then((() => ts(57439))).catch((ss => {
        throw tO = null, new Qs.d(ss)
      })), tO
    }
    class bh {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(ss) {
        return null !== this.host ? ss(this.host) : Fh().then((Cs => (this.host ??= new Cs.WasmPreviewHost(Cs.pagePreviews()), ss(this.host))))
      }
      openMob(ss) {
        return this.open((Cs => Cs.openMob(ss)))
      }
      openPet(ss) {
        return this.open((Cs => Cs.openPet(ss)))
      }
      openMobLineup(ss) {
        return this.open((Cs => Cs.openMobLineup(ss)))
      }
      openCharacter(ss, Cs) {
        return this.open((ts => ts.openCharacter(ss, Cs)))
      }
    }

    function ch() {
      CO || (CO = !0, lE.e.setHost(new bh), (0, Vk.o)(), SE.f.setFollower(Ip), Object.assign(globalThis, {
        bloxdPreviews: lE.e
      }))
    }

    function Kh() {
      Fh().then((ss => {
        ss.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Rh() {
      let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (sO) return;
      sO = !0, nh = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), vh = !nh, console.info(`${bP} starting`), jP || (jP = !0, (0, fs.cb)(new Vt(Ep, qp, ah)), (0, Ds.n)(new Gt), (0, fs.$)(new Ft((() => performance.now() - YO))), (0, fs.U)()), nh && zs.j.subscribe("appManagerUpdated|gameState", op), ch(), (0, uk.setCrashScreen)(Fx), (0, pE.i)(), (0, tt.p)();
      let Cs = null;
      try {
        Cs = VP("rvjw1n1mdl8", (() => {
          var ss, Cs;
          return null !== (ss = null === (Cs = wO) || void 0 === Cs ? void 0 : Cs.ws) && void 0 !== ss ? ss : null
        }), ss, "kmgjexdfys")
      } catch (os) {
        console.error(`${bP} probes`, os)
      }
      const ks = function() {
        const ss = (0, Io.p)(),
          Cs = (0, Io.j)();
        let ts = !1;
        return ks => {
          ss && !ts && (ts = !0, (0, uk.reportStaleBuildReload)(ss, Cs, ks))
        }
      }();
      dp(), nh || function() {
        const ss = function(ss) {
          var Cs;
          const ts = new URLSearchParams(ss),
            ks = ts.get("game");
          return ks ? {
            game: ks,
            lobby: null !== (Cs = ts.get("lobby")) && void 0 !== Cs ? Cs : null
          } : null
        }(window.location.search);
        if (ss) return (0, cC.j)(ss.game) && dp().request(), void Uh(ss.game, ss.lobby);
        const Cs = new URLSearchParams(window.location.search).get("ws");
        if (!Cs) return;
        fO.then((ss => {
          ss && async function(ss, Cs) {
            try {
              await (0, Qs.k)(ss), Tz = wp(new WebSocket(Cs)), null !== Tz && uE.e.setGame(null), Lh()
            } catch (os) {
              console.error(`${bP} ?ws=${Cs} did not attach`, os)
            }
          }(ss, Cs)
        }))
      }(), async function(ss) {
        var Cs, ks, Es, Ps, Os, hs;
        if ("undefined" === typeof WebAssembly) return Rp("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const ps = (0, bE.X)();
        let Ds = await (0, bE.R)();
        if (gp(Ds) && function() {
            const ss = Date.now();
            return !(0, QC.k)((0, QC.n)(), yp, ss, QC.b) && (0, QC.j)(yp, ss, QC.b)
          }()) {
          const ss = Wp(Ds, ps),
            Cs = await async function(ss) {
              let {
                decline: Cs,
                detail: ts,
                details: ks
              } = ss;
              console.warn(`${bP} ${ts}: waiting for a WebGL context`);
              const os = performance.now(),
                Es = await LE({
                  sleep: (ss, Cs) => (0, jC.e)(ss, Cs).catch((() => {})),
                  repick: async () => {
                    const ss = await (0, bE.$)();
                    return gp(ss) ? null : {
                      Uq: ss
                    }
                  },
                  showScreen: ss => {
                    const ts = (0, lC.k)("blockedAfterLoss" === Cs ? "graphicsLost" : "noContext");
                    return FC({
                      ...ts,
                      cancel: nh ? ts.cancel : null
                    }, ss)
                  }
                }),
                Ps = String(Math.round(performance.now() - os));
              if (null === Es.picked) {
                const ss = Es.gaveUp ? "waited" : "left";
                return (0, uk.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: Es.tries,
                  detail: `${ts}; ${ss}`,
                  details: {
                    ...ks,
                    waitedMs: Ps
                  }
                }), Es.gaveUp ? {
                  gaveUp: !0
                } : ((0, qC.d)("/"), null)
              }
              const {
                Uq: Os
              } = Es.picked;
              if (!(0, sk.l)(Os)) {
                var zs;
                const ss = null !== (zs = null === Os || void 0 === Os ? void 0 : Os.backend) && void 0 !== zs ? zs : "none";
                (0, uk.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: Es.tries,
                  detail: ts,
                  details: {
                    ...ks,
                    backend: ss,
                    waitedMs: Ps
                  }
                }), null !== Os && (0, bE.T)(Os.backend)
              }
              return Es.picked
            }(ss);
          if (null === Cs) return null;
          if ("gaveUp" in Cs) return (0, uk.setCrashBackend)("unsupported"), Rp("browser", ss.decline, ss.detail, {
            ...ss.details,
            afterWait: "true"
          }), null;
          Ds = Cs.Uq
        }
        const qs = await async function(ss, Cs) {
          const ts = (0, sk.l)(ss) ? Wp(ss, Cs) : null;
          if (null === ts || void 0 === ts || !ts.retries) return ss;
          console.warn(`${bP} ${ts.detail}: picking again in ${Lp} ms`), await new Promise((ss => {
            setTimeout(ss, Lp)
          }));
          const ks = await (0, bE.$)();
          if (!(0, sk.l)(ks)) {
            var os;
            (0, uk.reportNoBackendRetry)("reprobed", ts.decline, ts.detail, {
              ...ts.details,
              backend: null !== (os = null === ks || void 0 === ks ? void 0 : ks.backend) && void 0 !== os ? os : "none"
            }), null !== ks && (0, bE.T)(ks.backend)
          }
          return ks
        }(Ds, ps);
        if ((0, uk.setCrashBackend)((0, sk.l)(qs) ? "unsupported" : null !== (Cs = null === qs || void 0 === qs ? void 0 : qs.backend) && void 0 !== Cs ? Cs : "none"), (0, sk.l)(qs)) return function(ss) {
          let {
            decline: Cs,
            detail: ts,
            details: ks,
            retries: os
          } = ss;
          if (os && (0, ZC.n)()) return (0, uk.reportNoBackendRetry)("reload", Cs, ts, ks), void ip(`${ts}, again after ${Lp} ms`);
          Rp("browser", Cs, ts, os ? {
            ...ks,
            afterReload: String(ZC.y)
          } : ks)
        }(Wp(qs, ps)), null;
        if ((0, mk.p)("render")) try {
          const {
            startRenderDebug: ss
          } = await Promise.all([ts.e(99), ts.e(63)]).then((() => ts(6482)));
          ss(qs)
        } catch (aC) {
          console.warn("The render debug topic didn't load", aC)
        }
        if ((0, mk.p)("renderlite")) try {
          const {
            startRenderLite: ss
          } = await Promise.all([ts.e(333), ts.e(64)]).then((() => ts(57445)));
          Ch = ss(qs)
        } catch (aC) {
          console.warn("The renderlite debug topic didn't load", aC)
        }
        if ((0, mk.p)("stall")) try {
          const {
            startStallDebug: ss
          } = await ts.e(72).then((() => ts(57454)));
          th = ss()
        } catch (aC) {
          console.warn("The stall debug topic didn't load", aC)
        }
        if ((0, mk.p)("playercount")) try {
          const {
            startPlayerCountDebug: ss
          } = await Promise.all([ts.e(334), ts.e(61)]).then((() => ts(57463)));
          ss()
        } catch (aC) {
          console.warn("The playercount debug topic didn't load", aC)
        }
        if ((0, mk.p)("renderprobe")) try {
          const {
            startRenderProbe: ss
          } = await ts.e(65).then((() => ts(57469)));
          ss(qs)
        } catch (aC) {
          console.warn("The renderprobe debug topic didn't load", aC)
        }
        if ("webgl" === (null === qs || void 0 === qs ? void 0 : qs.backend) && nh && "address" !== ZC.t.reason) {
          const ss = (0, Zo.b)(qs);
          null !== ss && (0, JC.g)(ss)
        }
        const Hs = null !== (ks = null === qs || void 0 === qs ? void 0 : qs.backend) && void 0 !== ks ? ks : null;
        iz.adapter = null !== (Es = null === qs || void 0 === qs ? void 0 : qs.adapter) && void 0 !== Es ? Es : null, iz.boundAtMs = null, iz.indirectHangs = null, iz.restoresSkipped = null;
        const Ts = !(0, sk.cb)();
        null === qs || (0, sk.y)(qs.reason) || console.info(`${bP} drawing with ${qs.backend}: ${qs.reason}`);
        const Ms = (0, bE.y)();
        as("previews"), HO(!0), (0, Qs.y)((ss => {
          try {
            null !== Hs && (Yz = ss.startSkyFeed, Qp(), function(ss) {
              var Cs, ts;
              Qz = ss.rasterText, wz = ss.setTextLocalPlayer, ss.setTextLocalPlayer(null !== (Cs = null === (ts = Mz) || void 0 === ts ? void 0 : ts.info.playerDbId) && void 0 !== Cs ? Cs : null), Jz = ss.drainTextRerasters, Iz = ss.loadTextIcons, ss.warmText((() => Eh)), ss.textChanged(Zz), Eh && setTimeout(Iz, 0)
            }(ss), dz = ss.startShellAnalytics, Cx())
          } finally {
            Gh || (kh = ss.followMenuPrefs({
              setSoundPrefs: Hp,
              setEnvPrefs: Tp,
              setUiPrefs: fp,
              setLookPrefs: Mp
            }))
          }
        })), (0, Qs.o)(hO).catch((ss => {
          console.warn(`${bP} the game code did not load: a join asks again`, ss)
        }));
        const ws = (0, bE.m)(qs);
        let Xs, As;
        ws.catch((() => {}));
        const us = (0, Rk.e)();
        "loading" === (0, LC.x)() && (Bs(), as("load"));
        try {
          const ss = null === Hs ? null : await (await Fh()).pagePreviews().beginSession();
          Xs = function(ss) {
              const Cs = null !== ss && void 0 !== ss ? ss : document.createElement("canvas");
              Cs.id = "wasm-game-canvas", (0, ZE.j)();
              const ts = (0, lt.f)(),
                ks = (0, lt.h)(ts);
              Cs.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, rE.d)(Cs, ks), (0, lt.d)(Cs, ts), Cs.width = ks.bufferWidth, Cs.height = ks.bufferHeight;
              const os = document.createElement("div");
              return os.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", os.append(Cs), Pp(os, vh), lh = os, document.body.append(os), Cs
            }(ss), As = Po(Xs, us, "webgl" === Hs, null === ss && null === (0, bE.K)()), Sh.watch(As, Vx), uh.watch(As, Vx),
            function(ss) {
              if (Kx.has(ss)) return;
              Kx.add(ss), ss.addEventListener("webglcontextlost", (() => {
                var ss;
                const Cs = null !== xz && Sx(),
                  ts = null === (ss = window.bloxdRenderDebug) || void 0 === ss ? void 0 : ss.vaos;
                setTimeout((() => {
                  var ss, ks, os, Es, Ps;
                  null === (ss = Ch) || void 0 === ss || ss.glContextLost(Cs, ts, null !== (ks = null !== (os = !1 === (null === (Es = EO) || void 0 === Es ? void 0 : Es.isStopped) ? EO.addDistanceInUse() : null) && void 0 !== os ? os : null === (Ps = cx()) || void 0 === Ps ? void 0 : Ps.horizontal) && void 0 !== ks ? ks : null)
                }), 0)
              }))
            }(As)
        } catch (os) {
          return bs("fetch"), await dx({
            site: gP,
            error: os
          }, (() => {
            (0, uk.showUnsupported)((0, lC.s)("fetch"), EP.d.fetch, `the previews did not load: ${String(os)}`)
          })), null
        }
        let ns;
        Bs(), as("loading" === (0, LC.x)() ? "load" : "build");
        try {
          ns = await ws
        } catch (os) {
          return bs("fetch"), await dx({
            site: gP,
            error: os
          }, (() => {
            (0, uk.showUnsupported)((0, lC.s)("fetch"), EP.d.fetch, `the ${null!==Hs&&void 0!==Hs?Hs:"client"} build did not load: ${String(os)}`)
          })), null
        }
        const vs = (0, bE.f)(),
          ls = !vs && !0 !== qt.m.getItem(cP),
          Vs = !vs && "loading" === (0, LC.x)();
        as("load"), await (0, cE.b)(ns, {
          reloadFailedDownload: ls
        }), Vs && !(0, LC.P)() && await (0, cE.b)(ns, {
          reloadFailedDownload: ls
        });
        let Gs = !1,
          cs = !1;
        const Ks = (0, LC.s)();
        if (!(0, LC.P)() && ("compile" === Ks || "instantiate" === Ks) && (0, LC.M)()) {
          const ss = (0, LC.h)();
          console.warn(`${bP} the wasm client did not ${Ks} here (${ss}): loading it again`);
          const Cs = await async function(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KE,
              ts = !1,
              ks = 0;
            for (const os of Cs) {
              if (!ss.retryable()) break;
              if (ss.outOfMemory() && (ts = !0, "spent" === ss.stepDownMemory())) return {
                recovered: !1,
                tries: ks,
                outOfMemory: ts,
                spent: !0
              };
              if (await ss.sleep(os), ks++, await ss.retry()) return {
                recovered: !0,
                tries: ks,
                outOfMemory: ts,
                spent: !1
              }
            }
            return ts ||= ss.outOfMemory(), {
              recovered: !1,
              tries: ks,
              outOfMemory: ts,
              spent: !1
            }
          }({
            sleep: ss => (0, jC.e)(ss),
            outOfMemory: () => (0, rt.e)((0, LC.o)()),
            retryable: LC.M,
            stepDownMemory: () => "instantiate" !== (0, LC.s)() || !rp() || (0, wk.r)() ? "none" : "halve" === (0, wk.q)() ? "halved" : "spent",
            retry: cE.e
          });
          Gs = Cs.outOfMemory, cs = Cs.spent;
          const {
            tries: ts,
            recovered: ks
          } = Cs, os = ks ? ss : (0, LC.h)();
          (0, uk.reportLoadRecovery)({
            step: "load",
            stage: Ks,
            oom: Gs,
            outcome: ks ? "recovered" : "gaveUp",
            tries: ts,
            detail: os
          })
        }
        Ss ??= performance.now();
        const Rs = pO;
        if (!(0, LC.P)()) {
          (0, LC.N)() && "compile" !== Ks && "instantiate" !== Ks && qt.m.setItem(cP, !0);
          const ss = (0, LC.s)();
          if (bs("instantiate" === ss || null === ss ? `instantiate_${Fs((0,LC.o)())}` : ss), "call" === ss) ax({
            site: tk.r,
            error: (0, LC.o)(),
            header: null
          }, Rs);
          else {
            const Cs = null !== ss && void 0 !== ss ? ss : "instantiate",
              ts = () => {
                (0, uk.showUnsupported)((0, lC.s)(Cs), EP.d[Cs], (0, LC.h)())
              },
              ks = "compile" === Ks || "instantiate" === Ks ? Ks : ss;
            if ("compile" === ks || "instantiate" === ks) {
              const ss = Gs || (0, rt.e)((0, LC.o)());
              if (nh && (ss && rp() ? !cs && "spent" !== (0, wk.q)(Date.now(), !0) : (0, ZC.n)())) {
                const Cs = (0, LC.h)();
                return (0, uk.reportLoadReload)((0, lC.s)(ks), EP.d[ks], Cs), ip(`the wasm client ${ss?"ran out of memory to":"did not"} ${ks} here (${Cs})`), null
              }(0, uk.showUnsupported)(ss ? "memory" : (0, lC.s)(ks), EP.d[ks], (0, LC.h)())
            } else if ("fetch" === Cs) {
              const ss = [ns.url().href, iC.e.url().href];
              await dx({
                site: gP,
                error: (0, LC.h)(),
                urls: ss
              }, (() => {
                ts()
              }))
            } else ts()
          }
          return null
        }(0, UC.T)(ns.url()) && (0, uk.reportUnstreamedCoreLoad)();
        const Ls = (0, LC.z)();
        let gs, Us = Rs;
        as("core");
        try {
          Us = {
            ...Rs,
            wasm: Ls.TD()
          };
          const {
            XM: ss
          } = ns.bindings, Cs = ss.QPs();
          if (Cs !== yt.E) return bs("core_other"), ax({
            site: tk.b,
            error: `core ABI ${Cs}, page ABI ${yt.E}`,
            header: null
          }, Us), null;
          const [ts, ks] = (0, yt.ze)();
          gs = new ss(ts, ks)
        } catch (os) {
          return bs(`core_${Fs(os)}`), ax({
            site: tk.b,
            error: os,
            header: null
          }, Us), null
        }
        bs("ok"), pO = Us, xO = ns.bindings;
        const ys = new tk.d(gs, LC.u, {
          onCrash: ss => {
            var Cs;
            null === (Cs = Ch) || void 0 === Cs || Cs.crashed(ss),
              function(ss, Cs, ts, ks) {
                if ("webgpu" !== Cs || (0, bE.b)()) return !1;
                const os = function(ss) {
                  if (ss.site === tk.c && (0, sk.m)(ss.error)) return "frames_refused";
                  return ss.site === KP && (0, sk.n)(ss.error) ? "start_failed" : null
                }(ss);
                if (null === os) return !1;
                if (null !== (0, sk._)(os, ks, (0, Ck.b)(ss.error))) return (0, uk.countRenderLost)(os, ss.error, iz), !1;
                return Pt.L.reloaded(null, !1), (0, uk.reportRenderReload)("webgpu", "start_failed" === os ? 0 : 1, ts, {
                  cause: os,
                  error: ss.error,
                  context: iz,
                  session: Rx(null)
                }), zx(), !0
              }(ss, Hs, Us, Ts) || ax(ss, Us)
          },
          onNetEvent: Ex,
          onReconnectGrace: bp,
          onJoinPreloadEnded: Bp,
          onCoreErrors: (ss, Cs) => {
            var ts, ks;
            ss.some((ss => {
              let {
                code: Cs
              } = ss;
              return Cs === yt.O.RenderDeviceLost
            })) && ((0, bE.s)(), (0, Ot.e)(), wh.deviceLost(), "webgpu" === Hs && ((0, Ck.e)(rz), Pt.L.lost())), null === (ts = Ch) || void 0 === ts || ts.coreErrors(ss);
            const os = () => {
              (0, uk.reportCoreErrors)(ss, Cs, Us, ((ss, Cs) => {
                var ts;
                return ss === yt.O.EnvUnknownSky ? (0, uk.unknownSkyWords)(IC.e.get("skyBox")) : ss === yt.O.RenderDeviceLost ? (0, uk.deviceLossWords)(Cs, iz.boundAtMs) : null === (ts = rz) || void 0 === ts ? void 0 : ts.JPs(ss, Cs)
              }))
            };
            ss.some((ss => {
              let {
                code: Cs
              } = ss;
              return Cs === yt.O.EnvUnknownSky
            })) ? queueMicrotask(os) : os(), null === (ks = iO) || void 0 === ks || ks.coreErrors(ss)
          },
          onRenderReload: (ss, Cs, ts) => {
            ! function(ss, Cs, ts, ks, os, Es) {
              var Ps;
              if ((0, bE.b)()) return;
              const Os = Cs === yt.ld.WEBGPU,
                zs = ks === yt.ld.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                hs = ks === yt.ld.RESTORE_LOST,
                ps = Os && (0, Pt.s)(iz.adapter, ts, "lost" === zs, hs),
                Ds = (0, Ck.k)(rz);
              null === (Ps = Ch) || void 0 === Ps || Ps.reload(Os, ts, zs, null === Ds || void 0 === Ds ? void 0 : Ds.message);
              const qs = Os ? (0, sk._)(zs, os, Ds) : null;
              if (null !== qs) {
                (0, uk.countRenderLost)(zs, Ds, iz);
                const Cs = void 0 === Ds ? "" : ` (${Ds.message})`;
                return void ss.crash(uk.RENDER_RELOAD_SITE, new Error(`${(0,uk.renderReloadMessage)("webgpu",zs,ts)} and ${qs}${Cs}`))
              }
              const fs = Os ? "webgpu" : "webgl1" === Es ? "webgl1" : "webgl";
              "lost" === zs && (0, bE.s)();
              if (!Os) {
                if (Sh.gaveUp(), !(0, ZC.n)()) {
                  (0, uk.countRenderLost)(zs, Ds, iz);
                  const Cs = void 0 === Ds ? "" : ` (${Ds.message})`;
                  return void ss.crash(uk.RENDER_RELOAD_SITE, new uk.GraphicsLostError(`${(0,uk.renderReloadMessage)(fs,zs,ts)} and ${ZC.c}${Cs}`))
                }
                console.warn(`${bP} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, uk.reportRenderReload)(fs, ts, pO, {
                from: "game",
                cause: zs,
                restoreLost: hs,
                adapterRemembered: ps,
                error: Ds,
                context: iz,
                session: Rx(ss.sunShadowsHeld())
              }), (0, bE.p)();
              const Hs = (0, xs.e)();
              let Ts = !1;
              const Ms = () => {
                Ts || (Ts = !0, Os && "lost" !== zs ? zx() : uh.reload(zx, Os))
              };
              let ws = null;
              const Xs = (0, xs.o)((() => {
                null !== ws && clearTimeout(ws), Hs ? setTimeout(Ms, Ox) : Ms()
              }));
              !Ts && Hs && (ws = setTimeout((() => {
                Xs(), Ms()
              }), Px))
            }(ys, ss, Cs, ts, Ts, Hs)
          },
          onEnvEvent: ss => {
            var Cs;
            ss.kind === yt.fb.SkyImages ? null === (Cs = LO) || void 0 === Cs || Cs.onEvent(ss.payload) : ss.kind === yt.fb.EnvLighting && (gO = 1 === ss.payload[0])
          },
          onImages: ss => {
            var Cs;
            null === (Cs = UO) || void 0 === Cs || Cs.onEvent(ss)
          },
          onModelRequest: ss => {
            var Cs;
            null === (Cs = cO) || void 0 === Cs || Cs.request(ss)
          },
          onModelTaken: (ss, Cs) => {
            var ts;
            null === (ts = cO) || void 0 === ts || ts.taken(ss, Cs)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(ss, Cs) {
                const ts = zO;
                if (null === ts || ss.isStopped) return;
                ts.restore((ss => {
                  (0, uk.reportTerrainTextureFailure)(ss, Cs)
                })).then((Cs => {
                  !1 !== Cs || ss.isStopped ? !0 === Cs && console.info(`${bP} terrain textures handed over again after the renderer lost them`) : console.warn(`${bP} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(ys, Us)
            }))
          },
          onKeepAlive: ss => {
            const Cs = null === xz ? void 0 : Dz.get(xz);
            void 0 !== Cs && jo(Cs, ss)
          },
          onSends: () => {
            ! function(ss) {
              const Cs = performance.now();
              if (ss.forEachNetOut(vx), Ax(ss), (0, tk.D)(ss, {
                  worldgen: AO,
                  mesh: vO
                }), null !== jz) try {
                jz.sendsWent(ss, Cs, performance.now())
              } catch (os) {
                ox(os)
              }
            }(ys)
          }
        }, "webgpu" === Hs);
        if (EO = ys, null === (Ps = vt.d.wasmNetReady) || void 0 === Ps || Ps.call(vt.d, (() => ys.isStopped ? 0 : ys.netKeptFrames)), null !== ss) {
          ys.setAntiCheatProbes(uP(LC.u, ss.checks)), ss.watchHeld(vP.CoreFrame, (() => ys.frame)), ss.watchHeld(vP.GlueFrame, (() => gs.frame));
          const Cs = function(ss, Cs) {
            const ts = new nP(Cs);
            let ks = !1;
            ts.kD(ss.kD());
            const os = (0, No.R)((() => {
              ts.kD(ss.kD())
            }), lP);
            let Es = 6 * (0, No.L)() | 0;
            const Ps = () => {
              ++Es < 6 || (Es = 0, ss.checks.stackCheck() && (ks = !0))
            };
            (0, HP.i)(Ps);
            const Os = () => {
              const Cs = ss.checkPadCall();
              0 !== Cs && ts.setFlags(Cs)
            };
            return (0, fP.h)(Os), {
              onSend: Ps,
              beforeFrame: () => {
                ks && ts.originStackHit() && (ks = !1)
              },
              onEvent: Cs => {
                const ks = ss.checkEvent(Cs);
                ts.value(yt.l.ProbeUsedProp, ss.usedProp()), 0 !== ks && ts.setFlags(ks)
              },
              stop: () => {
                (0, No.S)(os), (0, HP.h)(Ps), (0, fP.e)(Os)
              }
            }
          }(ss, ((ss, Cs, ts) => {
            let ks = !1;
            return Wx(ys, (() => {
              ks = ys.rings.input.writeRecord(yt.Db.AntiCheat, ss, Cs, ts, 0)
            })), ks
          }));
          ys.isStopped ? Cs.stop() : BO = Cs
        }
        NP = (ss, Cs, ts) => ys.rings.cmd.writeCmd(ss, Cs, ts), mP = ss => ys.rings.cmd.growForCmd(ss), oz = !1, Qp(), (0, Qs.z)(ys, {
          core: gs,
          memory: LC.u,
          staleOr: (ss, Cs, ts, ks) => dx({
            site: ss,
            error: Cs
          }, ts, ks),
          reportReplayFault: (ss, Cs) => {
            (0, uk.reportReplayFault)(ss, Cs, pO)
          },
          reportCameraFault: ss => {
            (0, uk.reportCameraDirectorFault)(ss, pO)
          },
          audio: hO,
          options: IC.e,
          onNetEvent: Ex,
          sessionInfo: ss => {
            var Cs;
            return (null === (Cs = Mz) || void 0 === Cs ? void 0 : Cs.conn) === ss ? Mz.info : null
          },
          onEventOverflow: tp,
          replayShaderPack: ss => {
            var Cs;
            null === (Cs = iO) || void 0 === Cs || Cs.replay(ss)
          },
          hasPackModel: ss => {
            var Cs, ts;
            return null !== (null !== (Cs = null === (ts = Jp()) || void 0 === ts ? void 0 : ts.modelUrl(ss)) && void 0 !== Cs ? Cs : null)
          },
          connectionSuspended: () => {
            var ss, Cs;
            return null !== (ss = null === (Cs = Az) || void 0 === Cs ? void 0 : Cs.resume.isResuming()) && void 0 !== ss && ss
          },
          beforeWrite: () => (!sz && ys.rings.net.cursor > 0 && xx(ys, !1, "all"), !ys.isStopped),
          beforeOp: () => (!sz && ys.netWrittenSinceFrame > 0 && xx(ys, !1, "budget"), !ys.isStopped)
        }), (0, Zs.K)({
          lockPointer: () => {
            if (!qo(Xs)) return !1;
            try {
              Promise.resolve(Xs.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, vC.d)()
          },
          leaveGame: () => {
            Cp()
          },
          canvas: () => Xs
        }), bO = (0, Zs.z)((() => {
          var ss;
          const Cs = (0, Qs.h)();
          null === (ss = (0, Qs.v)()) || void 0 === ss || ss.followCursorAim(!0 === (null === Cs || void 0 === Cs ? void 0 : Cs.isSessionLive) ? Cs : null)
        })), zz && ys.setUiPrefs(zz);
        hz && ys.setEnvPrefs(hz);
        pz && ys.setLookPrefs(pz);
        const Ws = yE ? WE(yE.preventMovement) : null;
        Ws && Dp(Ws);
        const is = (0, wk.k)(),
          rs = (0, wk.f)(ys, is);
        aO = is.basis, (0, Lk.h)((0, Gk.d)(null === rs ? null : (0, Mk.s)(rs), (0, Gk.h)())), GO = rs;
        const Is = (0, yC.c)();
        let Ys = 1 / 0,
          ds = !0,
          es = is.shedFootprintBytes;
        const Ns = new hE.b(Is, (() => gs.rM()), (ss => {
          ys.crash(tk.l, ss)
        }));
        lO = Ns, VO = Ns, (0, Fk.j)(Ux), null !== rs && Ns.setCeiling(Math.min((0, hE.l)(rs), Ys, (0, wk.o)()));
        if (ds) {
          Ns.setShed((ss => {
            const Cs = ys.shedMemory("joinReserve" !== ss && "gcPressure" !== ss);
            return null !== Cs && (null === GO || Cs < GO) && (GO = Cs, (0, Lk.h)((0, Gk.d)((0, Mk.s)(Cs), (0, Gk.h)()))), Cs
          }), ((ss, Cs, ts) => {
            1 === Cs ? (0, uk.reportMemoryShed)(ss, ts, pO) : console.warn(`${bP} wasm memory: shed again (${ss}): shed ${Cs}`, ts.wasmMemoryShed)
          }), (() => ys.addDistanceInUse()));
          const ss = (0, sk.P)(Ls);
          Ns.setFootprint(new NE.e(es, {
            storedChunks: () => gs.YPs(),
            gpuBytes: () => {
              var Cs;
              return null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.dPs()) && void 0 !== Cs ? Cs : 0
            },
            jsHeapBytes: NE.m,
            jsHeapFloorBytes: (0, NE.j)((0, ck.b)())
          })), (0, Kk.f)("wasm", Ns, (() => {
            hO.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          lO === Ns && (Ns.refreshStats(), yx(Ns))
        })), document.addEventListener("visibilitychange", Tx), window.addEventListener("pagehide", Mx), window.addEventListener("pagehide", hx), window.addEventListener("pagehide", px), !1;
        const [ms, sC] = (0, lk.h)();
        oh = (0, Gk.k)((ss => {
          const Cs = (0, Gk.o)(ss, (0, Gk.h)());
          return ys.setChunkAddDistance(Cs.horizontal, Cs.vertical)
        }), {
          horizontal: ms,
          vertical: sC
        }), ys.setAmbientOcclusion(!0 !== qt.i.getItem("disableAmbientOcclusion")), ys.setPoseLod(!0 !== qt.i.getItem(RC.R)), ys.setDebugLog(yt.W.Look, !0), ys.setDebugLog(yt.W.CameraSet, !0), (0, jE.startLookDebug)("wasm", {
          look: () => ys.takeDebugLog(yt.W.Look),
          cameraSets: () => ys.takeDebugLog(yt.W.CameraSet)
        }), (0, mk.p)("remesh") && (ys.setDebugLog(yt.W.Remesh, !0), CC = () => ys.takeDebugLog(yt.W.Remesh), oP = new kP((0, sP.s)(), CC));
        var CC;
        const tC = function(ss, Cs, ts, ks) {
          const os = new co,
            Es = ss => qt.i.getItem(ss);
          os.sync(Es, Cs), (0, ht.bb)();
          const Ps = (0, zs.l)("customBindingsChanged", (() => {
            os.sync(Es, Cs)
          }));
          (0, ik.t)(Cs);
          const Os = new Set,
            hs = (0, Zs.z)((() => {
              var ss;
              Os.size > 0 && go() && !0 === (null === (ss = (0, Qs.h)()) || void 0 === ss ? void 0 : ss.localPlayerAlive()) && zs.j.vx("usedKeyboard")
            })),
            ps = uo.c.heldSizer((() => (0, lt.n)(ss))),
            xs = Ao(ss, Cs, {
              prevents: ss => os.prevents(ss) && !(0, rk.E)(),
              keyPressed: ss => {
                os.moves(ss) && (Os.add(ss), go() ? zs.j.vx("usedKeyboard") : Wk.k && (0, fC.e)(fC.c.get("gameState")) && !(0, rk.t)() && zs.j.vx(fs.G))
              },
              keyReleased: ss => {
                Os.delete(ss)
              },
              keysReleased: () => {
                Os.clear()
              },
              resized: () => {
                Ro.l.measure(ss.getBoundingClientRect()), (0, no.k)()
              },
              sizeCanvas: ps,
              watchRenderScale: Cs => {
                const ts = (0, lt.q)(ss, Cs),
                  ks = uo.c.onRelease(Cs),
                  os = So.b.onRelease(Cs);
                return () => {
                  ts(), ks(), os()
                }
              },
              coverHeld: () => So.b.isHeld(),
              touchStarting: () => {
                Ro.l.measure(ss.getBoundingClientRect())
              },
              viewShown: ts,
              touchUiShown: () => fC.c.get("isTouchScreen"),
              ctrlCombosAreGames: go,
              inspect: (ss, Cs, ts) => {
                os.checks(Cs, ts) && ks(ss)
              },
              canLock: () => qo(ss)
            }),
            Ds = (0, hk.b)(Cs);
          return () => {
            Ps(), hs(), (0, ik.t)(null), Ds(), xs()
          }
        }(Xs, ((ss, Cs, ts, ks, os) => {
          Wx(ys, (() => {
            ys.rings.input.writeRecord(ss, Cs, ts, ks, os)
          })), !Cz && (0, ro.g)(ss, os) && (0, ro.c)((() => {
            EO !== ys || Gh || ys.isStopped || !ux() || xx(ys, !1, "budget", !1)
          }))
        }), (() => vh), (ss => {
          var Cs;
          null === (Cs = BO) || void 0 === Cs || Cs.onEvent(ss)
        }));
        if (ys.isStopped) return tC(), null;
        XO = tC;
        const kC = () => !ys.isStopped && !Vh;
        if (ys.isStopped) return null;
        (0, LC.T)((() => {
          "call" === (0, LC.s)() && ys.crash(tk.r, (0, LC.o)())
        }));
        const oC = (0, tk.G)(ys.rings.worker, (() => {
          xx(ys, !1, document.hidden ? "all" : "budget")
        }));
        AO = function(ss, Cs, ts) {
          return ix().then((ss => {
            let {
              prefetchWorldgenWorker: Cs
            } = ss;
            Cs()
          }), (() => {})), new pP({
            module: (0, LC.v)(),
            decodeSettings: ss => {
              const Cs = (0, Qs.v)();
              if (null === Cs) throw new Error("no game code to decode the world-gen seed with");
              return Cs.decodeMapSettings(ss)
            },
            loadWorker: rx,
            onMapWithoutWorldgen: () => {
              Zx((ss => {
                let {
                  stopWorldgenWorkerPrefetch: Cs
                } = ss;
                Cs()
              }))
            },
            onLoadFailed: ss => {
              (0, uk.reportWorldgenLoadFailure)(ss, pO)
            },
            onWorkerLost: (ss, Cs) => {
              !async function(ss, Cs, ts) {
                const ks = ss === OP || ss.startsWith(zP);
                if (!ks || Cs) return void ts.Rx(ks);
                const os = () => {
                  ts.Rx(!0)
                };
                let Es;
                try {
                  Es = await ts.scriptUrl()
                } catch {
                  return void os()
                }
                await ts.staleOr({
                  site: tk.y,
                  error: new Error(`a world-gen worker's load failed (${ss}): ${Es}`),
                  urls: [Es]
                }, os)
              }(ss, Cs, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: ss
                  } = await ix();
                  return ss()
                },
                staleOr: (ss, Cs) => dx(ss, Cs, {
                  stillWanted: ts
                }),
                Rx: Cs => {
                  (0, uk.reportWorldgenWorkerLost)(ss, Cs, pO, {
                    build: (0, Io.j)(),
                    ageMs: (0, ak.x)()
                  })
                }
              })
            },
            onStartTimeout: ss => {
              (0, uk.reportWorkerStartTimeout)(tk.y, ss, pO)
            },
            onGaveUp: ss => {
              (0, uk.reportWorldgenGaveUp)(ss, pO)
            },
            onMemoryStats: ss => {
              var Cs;
              null === (Cs = lO) || void 0 === Cs || Cs.noteWorldgen(ss)
            },
            onMemoryGone: () => {
              var ss;
              null === (ss = lO) || void 0 === ss || ss.worldgenGone()
            },
            write: (ts, ks, os, Es, Ps) => {
              Wx(ss, (() => {
                ss.rings.worker.writeWorkerRecord(ts, ks, os, 0, Es, Ps) || ss.crash(tk.y, `a world-gen record of kind ${ks} did not fit the worker-in ring`)
              })), Cs()
            }
          })
        }(ys, oC, kC), vO = function(ss, Cs) {
          return new OE({
            module: (0, LC.v)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: ss
              }, Cs] = await Promise.all([ts.e(54).then((() => ts(57506))), Promise.resolve().then((() => ts(91))).then((ss => {
                let {
                  isMobile: Cs
                } = ss;
                return Cs()
              }), (() => !1))]);
              return {
                create: ss,
                count: (0, Ct.h)(Cs),
                maxKeptLightStates: Cs || (0, st.o)() ? 1 : void 0
              }
            },
            write: (ts, ks, os, Es, Ps, Os) => {
              (0, no.j)(), Wx(ss, (() => {
                ss.rings.worker.writeWorkerRecord(ts, ks, os, Es, Ps, Os) || ss.crash(tk.n, `a meshing record of kind ${ks} did not fit the worker-in ring`)
              })), Cs()
            },
            onWorkerLost: ss => {
              (0, uk.reportWorkerLost)(tk.n, ss, pO)
            },
            onLightFault: (ss, Cs) => {
              (0, uk.reportLightFault)(ss, Cs, pO)
            },
            onStartTimeout: ss => {
              (0, uk.reportWorkerStartTimeout)(tk.n, ss, pO)
            },
            onMemoryStats: (ss, Cs) => {
              var ts;
              null === (ts = lO) || void 0 === ts || ts.noteMeshWorker(ss, Cs)
            },
            onMemoryGone: ss => {
              var Cs;
              null === (Cs = lO) || void 0 === Cs || Cs.meshWorkerGone(ss)
            },
            fail: (Cs, ts) => {
              const ks = () => {
                ss.crash(tk.n, void 0 === ts ? Cs : new Error(Cs, {
                  cause: ts
                }))
              };
              void 0 !== ts ? dx({
                site: tk.n,
                error: ts
              }, ks) : ks()
            }
          })
        }(ys, oC), op();
        const EC = (0, nE.n)(NC.clientSideServerUrls.staticUrl, {
            onTableFailed: ss => {
              dx({
                site: uk.MODEL_FEED_SITE,
                error: ss
              }, (() => {}), {
                stillWanted: kC
              })
            },
            packUrl: ss => {
              var Cs, ts;
              return null !== (Cs = null === (ts = Jp()) || void 0 === ts ? void 0 : ts.modelUrl(ss)) && void 0 !== Cs ? Cs : null
            }
          }),
          PC = function(ss, Cs, ts) {
            const ks = ts => {
              var ks, os;
              return null !== (ks = null === (os = Cs()) || void 0 === os ? void 0 : os.drawnUrl(ts)) && void 0 !== ks ? ks : ss.url(ts)
            };
            return (0, SE.l)((0, xE.n)(ks), ts)
          }(EC, (() => cO), Jp),
          OC = new xE.d(PC, (ss => {
            console.warn(`${bP} image ${ss.key.kind}:${ss.key.index}:${ss.key.word} failed`, ss.error)
          }));
        UO = OC, yO = new wE(ys, PC, ((ss, Cs) => {
          void 0 === Cs ? console.warn(`${bP} ${ss}`) : Yp(ss, Cs)
        }));
        const zC = new AE.k(EC, function(ss, Cs) {
          let ks = !1,
            os = null,
            Es = null;
          const Ps = {
              onUnavailable: (ts, ks) => {
                Es ??= dx({
                  site: uk.MODEL_POOL_SITE,
                  error: ts,
                  urls: ks
                }, (() => {
                  (0, uk.reportModelPoolFailure)(ts, ss)
                }), {
                  stillWanted: Cs
                })
              },
              onWorkerLost: Cs => {
                (0, uk.reportWorkerLost)(uk.MODEL_POOL_SITE, Cs, ss)
              },
              onModuleRetry: (Cs, ts) => {
                (0, uk.reportModelsModuleRetry)(Cs, ts, ss)
              }
            },
            Os = ts.e(56).then((() => ts(57513))).then((ss => {
              let {
                pageModelPool: Cs
              } = ss;
              if (ks) return null;
              const ts = Cs(Ps);
              return os = ts.unlisten, KO = ts.pool, op(), ts.pool
            }), (ss => (ks || Ps.onUnavailable(ss, void 0), null)));
          return RO = () => {
            var ss;
            ks = !0, null === (ss = os) || void 0 === ss || ss(), KO = null
          }, (ss, Cs) => Os.then((ts => {
            var ks;
            return null !== (ks = null === ts || void 0 === ts ? void 0 : ts.build(ss, Cs)) && void 0 !== ks ? ks : (0, vE.n)(ss, "the model workers did not load")
          })).then((ss => null !== Es && (0, vE.e)(ss) ? Es.then((() => ss)) : ss))
        }(Us, kC), (ss => {
          ss.startup ? (Gx(), dx({
            site: uk.MODEL_FEED_SITE,
            error: ss.error,
            urls: "" === ss.url ? void 0 : [ss.url]
          }, (() => {
            (0, uk.reportModelFailure)(ss, Us)
          }))) : (0, uk.reportModelFailure)(ss, Us)
        }), {
          onWritten: (ss, Cs) => {
            OC.glbWritten(ss, Cs)
          },
          onTaken: (ss, Cs) => {
            OC.glbTaken(ss, Cs)
          },
          onPackFileFailed: (ss, Cs) => {
            console.warn(`${bP} the texture pack's model file ${ss} failed: the shipped one loads`, Cs)
          }
        });
        cO = zC;
        const hC = new HE.h(ys);
        zO = hC, hC.swap((ss => {
          const Cs = () => {
            (0, uk.reportTerrainTextureFailure)(ss, Us)
          };
          if (Eh) return void Cs();
          const ts = () => !Eh,
            ks = null === ss.url ? void 0 : [ss.url];
          dx({
            site: tk.w,
            error: ss.error,
            urls: ks
          }, Cs, {
            stillWanted: ts
          })
        })).then((ss => {
          null !== ss && (ss || ys.isStopped || console.warn(`${bP} the core refused the terrain textures: terrain draws untextured`), JO(ys))
        }));
        const pC = new gt(ys, ((ss, Cs) => {
          console.warn(`${bP} ${ss}`, ...void 0 === Cs ? [] : [Cs])
        }));
        pC.feed(), null !== Hs && function(ss, Cs, ks, os, Es, Ps) {
          let Os = null,
            hs = null,
            ps = !1;
          const xs = {
            textures: null,
            stop: () => {
              var ss, Cs;
              ps = !0, null === (ss = hs) || void 0 === ss || ss(), null === (Cs = Os) || void 0 === Cs || Cs(), uE.e.setSettled(null), null !== xO && gh.clear(xO)
            }
          };
          OO = xs, hs = dp().follow((hs => {
            null !== hs && Promise.all([ts.e(256), ts.e(59)]).then((() => ts(57474))).then((ts => {
              let {
                PackTextures: Ds
              } = ts;
              if (ps || ss.isStopped) return;
              const qs = new Ds({
                feed: hs,
                terrain: Cs,
                backend: ks,
                stopped: () => ss.isStopped,
                landed: () => {
                  JO(ss)
                },
                packSwapped: () => {
                  (0, SE.i)(os), Ps.feed((() => async function(ss) {
                    const Cs = null === ss ? null : await ss.averageColours;
                    return null === Cs ? Ut() : Lt(Cs)
                  }(qs.assets))), (0, XE.n)(qs.files()), Es.refresh().then((ss => {
                    null !== ss && console.info(`${bP} texture pack models: ${ss.resent} of ${ss.delivered} files written again, ${ss.refetched} refetched`)
                  }))
                },
                settled: (ss, Cs, ts) => {
                  var ks;
                  (uE.e.setSettled({
                    state: ss,
                    files: Cs
                  }), function(ss, Cs, ts) {
                    const ks = null === ss.gameSource && (0, nk.g)(ss.pack);
                    if (null === Cs) return;
                    const os = (0, Sk.k)(Cs.error),
                      Es = ks ? "settings" : Cs.source;
                    zs.j.vx(Sk.e, {
                      failure: os,
                      source: Es,
                      pack: vk(ss)
                    }), (0, uk.reportTexturePackKeptOut)(Es, os, Cs.error, ts)
                  }(ss, ts, pO), null === ts) && function(ss) {
                    const Cs = xO;
                    null !== Cs && gh.apply(Cs, ss).then((Cs => {
                      Cs && ss && console.info(`${bP} the texture pack's animations are in (${Object.keys(ss).length} files)`)
                    }))
                  }(null === (ks = ss.pack) || void 0 === ks ? void 0 : ks.animations)
                },
                settling: () => {
                  uE.e.setSettled(null)
                },
                warn: Yp,
                maxTextureSize: () => Promise.resolve((0, sk.jb)(document.createElement("canvas")))
              });
              xs.textures = qs, Os = qs.start()
            }), (ss => {
              console.warn(`${bP} the texture pack's terrain didn't load: the built atlas stays`, ss)
            }))
          }))
        }(ys, hC, Hs, OC, zC, pC);
        const xC = () => {
            ys.setTextureLayers("")
          },
          HC = ss => {
            (eC ??= ts.e(73).then((() => ts(57515))).then((ss => {
              let {
                TEXTURE_NAMES: Cs
              } = ss;
              return Cs
            }), (ss => {
              throw eC = null, ss
            })), eC).then((ss => {
              ys.setTextureLayers(ss) || ys.isStopped || (console.warn(`${bP} the core refused the texture names: textured Boxes draw textureNotFound`), xC())
            }), (Cs => {
              if (ys.isStopped) return;
              const [ts, ...ks] = ss;
              void 0 === ts ? dx({
                site: uk.TEXTURE_NAMES_SITE,
                error: Cs
              }, (() => {
                console.warn(`${bP} the texture names didn't load, so textured Boxes draw textureNotFound`, Cs), xC()
              }), {
                stillWanted: kC
              }) : setTimeout((() => {
                HC(ks)
              }), ts)
            }))
          };
        if (HC(dP), null !== Hs && !await async function(ss, Cs, ts, ks, Es, Ps) {
            var Os;
            const zs = (0, sk.P)(ts);
            if (null === zs) return ss.crash(KP, new Error(`this ${ks} build has no openRenderer`)), !1;
            let hs;
            rz = zs;
            try {
              var ps, xs, Ds, qs;
              const os = null !== (ps = null === (xs = kO) || void 0 === xs ? void 0 : xs.pagePreviews()) && void 0 !== ps ? ps : null,
                Os = null !== (Ds = null === (qs = kO) || void 0 === qs ? void 0 : qs.previewModule(ts)) && void 0 !== Ds ? Ds : null;
              if (null === os || null === Os) {
                null === os || void 0 === os || os.endSession(!1), hs = (0, lt.f)().sampleCount, await (0, sk.e)(Cs, zs, Ps, Zp, hs, await Es), Et.c.noteOpened();
                const ss = (0, sk.j)(ts);
                null === ss && console.warn(`${bP} this ${ks} build has no image registry: sky and model images won't show`), (0, fE.d)(ss)
              } else {
                (0, bE.b)() && await (0, qC.k)();
                const ts = (0, bE.G)();
                if (null !== ts) {
                  const Cs = (0, Ck.k)(zs),
                    ks = `${ts.why}${void 0===Cs?"":` (${Cs.message})`}`;
                  return ss.crash(uk.RENDER_RELOAD_SITE, ts.webgpu ? new Error(ks) : new uk.GraphicsLostError(ks)), !1
                }
                hs = await os.bindSession(Os, Cs, (async ss => (0, sk.r)(zs, KP, Ps, ss, Zp, await Es)))
              }
            } catch (os) {
              return ss.crash(KP, os), !1
            }(function(ss, Cs) {
              const ts = ss,
                {
                  requestCapture: ks,
                  takeCapture: os
                } = ts;
              if ("function" !== typeof ks || "function" !== typeof os) return;
              const Es = {
                request() {
                  ks.call(ts, Cs)
                },
                take() {
                  var ss;
                  return null !== (ss = os.call(ts)) && void 0 !== ss ? ss : null
                }
              };
              window[QE] = Es
            })(Cs, hs), Nz = hs, yz = !0;
            const fs = performance.now();
            return iz.boundAtMs = null !== (Os = (0, bE.K)()) && void 0 !== Os ? Os : fs, iz.indirectHangs = (0, bE.u)(), iz.restoresSkipped = (0, bE.O)(), console.info(`${bP} ${ks} renderer bound at ${Math.round(fs)} ms`), !ss.isStopped
          }(ys, gs, Ls, Hs, Ms, As)) return null;
        null !== Hs && null !== us && (sh = new ho(us, As !== Xs, {
          runMid: ss => Gh || Cz ? yt.Sb.Refused : ys.renderMid(ss),
          midRefusal: ss => Gh || Cz ? dO : ys.midRefusal(ss),
          inGame: () => vh && Sx() && kx()
        }));
        if (null !== Hs) {
          var TC, MC, wC;
          (0, WC.P)(Hs);
          const ss = function(ss, Cs, ts) {
            return {
              canvas: Cs,
              maxTextureSize: aE,
              Nx: ts,
              resize: (ss, Cs, ts) => {
                (0, ik.A)(yt.Db.Resize, 0, ss / ts, Cs / ts, (0, ik.m)(ts))
              },
              restoreSize: () => {
                const Cs = (0, lt.n)(ss);
                null !== Cs && (0, ik.A)(yt.Db.Resize, 0, Cs.cssWidth, Cs.cssHeight, (0, ik.m)(Cs.renderScale))
              },
              onFrameDrawn: ss => (FE.add(ss), () => {
                FE.delete(ss)
              })
            }
          }(Xs, As, (() => !ys.isStopped && Sx()));
          Wz = ss, ts.e(238).then((() => ts(36361))).then((Cs => {
            let {
              devTools: ts
            } = Cs;
            ys.isStopped || ts.setHost(function(ss) {
              return {
                tools: BE,
                async downloadScene(Cs, ts) {
                  let {
                    width: ks,
                    height: os,
                    colouring: Es
                  } = ts;
                  "screenshot" === Cs && null === Es ? await (0, GE.h)(ss, ks, os) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (Cs, ts, ks) => (0, GE.e)(ss, Cs, ts, ks),
                snapshotNextFrame: () => (0, GE.k)(ss)
              }
            }(ss))
          }), (ss => {
            console.warn(`${bP} the developer tools didn't load: no captures this session`, ss)
          }));
          const Cs = "webgpu" === Hs && null !== (TC = null === qs || void 0 === qs || null === (MC = qs.adapter) || void 0 === MC ? void 0 : MC.vendor) && void 0 !== TC ? TC : null;
          mz = {
            backend: Hs,
            canvas: As,
            element: Xs,
            fallbackReason: null !== (wC = null === qs || void 0 === qs ? void 0 : qs.reason) && void 0 !== wC ? wC : null,
            adapterVendor: Cs
          }, Cx();
          try {
            (0, no.u)(Hs, As, Cs)
          } catch (os) {
            (0, no.x)(), console.error(`${bP} the quality steps didn't start`, os)
          }
        }
        const {
          storagePullBreaks: XC,
          splitPassBreaks: AC
        } = await Ms;
        AC && console.warn(`${bP} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const SC = function(ss, Cs, ts) {
          var ks;
          const os = null !== (ks = null === ss || void 0 === ss ? void 0 : ss.reason) && void 0 !== ks ? ks : "none";
          return JE.has(os) ? {
            messageKey: Cs ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === os && "override" === (null === ss || void 0 === ss ? void 0 : ss.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: IE.has(os) && !ts ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(qs, (0, Pt.n)(), (0, zt.e)());
        if ((0, mk.p)("webgpuloss")) {
          var uC, nC;
          const ss = {
            backend: Hs,
            reason: null !== (uC = null === qs || void 0 === qs ? void 0 : qs.reason) && void 0 !== uC ? uC : null,
            source: null !== (nC = null === qs || void 0 === qs ? void 0 : qs.source) && void 0 !== nC ? nC : null,
            storagePullBreaks: XC,
            noWebGpu: SC.messageKey
          };
          (0, mE.c)((Cs => {
            Cs.noteWasmPick(ss)
          }))
        }
        const VC = "webgpu" === Hs;
        if (iO = (0, DC.g)(VC ? ys : null, VC && null !== (Os = null === (hs = kO) || void 0 === hs ? void 0 : hs.pagePreviews().Wf) && void 0 !== Os ? Os : null, SC, Yp), Gh) return null;
        if (Ns.reserveAtJoin((0, hE.j)(null !== rs && void 0 !== rs ? rs : Mk.l)), ys.isStopped) return null;
        const GC = ss => {
          var Cs, ts;
          if (NO = performance.now(), null === (Cs = sh) || void 0 === Cs || Cs.animationFrame(ss), mO = !1, null !== jz) try {
            jz.animationFrame(ss)
          } catch (os) {
            ox(os)
          }
          if (function(ss, Cs) {
              return Cs && !Gh && !Cz && ux() && Sx() && ss.framePaces(performance.now())
            }(ys, vh)) {
            var ks;
            if (Dh.animationFrame(NO, "paced", vh), ys.writePendingInput(), (0, Zs.i)(ss, Dx), tx(!1, ss), null !== jz) try {
              jz.framePaced()
            } catch (os) {
              ox(os)
            }
            return null === (ks = sh) || void 0 === ks || ks.afterAnimationFrame(ss, "paced", NO), void requestAnimationFrame(GC)
          }
          xx(ys, vh, "budget") && (Dh.animationFrame(NO, ys.lastFrameKind, vh), (0, pt.f)(ys.lastFrameKind) && Sx() && (0, Zs.i)(ss, Dx), tx(vh && Mh, ss), wh.frame(ys.lastFrameKind, vh && Sx(), ss), Sh.frame(ys.lastFrameKind, vh && Sx()), (0, pt.b)(ys.lastFrameKind) && Pt.L.drew(), bx(ys), Ns.afterFrame(), null === (ts = sh) || void 0 === ts || ts.afterAnimationFrame(ss, ys.lastFrameKind, NO), requestAnimationFrame(GC))
        };
        requestAnimationFrame(GC), ys.warmBeforeJoin((0, Yo.d)(null), tk.i.Home);
        return function(ss) {
          if (ss.has("inputLog") && (0, Ko.h)((ss => {
              let {
                action: Cs,
                down: ts,
                press: ks
              } = ss;
              console.info(`${Lo} input ${Cs} ${ts?"down":"up"} press ${ks} at ${performance.now().toFixed(1)}`)
            })), ss.has("inputDump")) {
            const ss = [];
            Uo = ss, Object.assign(window, {
              bloxdInputDump: () => ss.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), FO = function(ss) {
          let Cs = null;
          const ts = () => {
              null !== Cs && (clearInterval(Cs), Cs = null)
            },
            ks = () => {
              document.hidden ? Cs ??= setInterval((() => {
                Ix(ss) || ts()
              }), YP) : ts()
            };
          return document.addEventListener("visibilitychange", ks), ks(), () => {
            ts(), document.removeEventListener("visibilitychange", ks)
          }
        }(ys), ys
      }(Cs).then((ss => {
        var Cs;
        (ks(pO), HO(null !== ss), null !== ss && (us = performance.now()), qO(ss), null === ss) ? null === (Cs = kO) || void 0 === Cs || Cs.pagePreviews().endSession(null === (0, LC.s)()): QO("booted")
      }), (ss => {
        ks(pO), HO(!1), qO(null), ax({
          site: RP,
          error: ss,
          header: null
        }, pO)
      }))
    }

    function Lh() {
      const ss = xO;
      null !== ss && Fh().then((Cs => {
        let {
          pageBuiltInAnimationPack: ts
        } = Cs;
        ts().provide(ss)
      }), (ss => {
        console.warn(`${bP} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ss)
      }))
    }
    const gh = new class {
      constructor(ss) {
        this.deps = ss, this.latest = 0, this.hO = null
      }
      apply(ss, Cs) {
        return this.load(ss, Cs, 0)
      }
      async load(ss, Cs, ts) {
        var ks;
        const os = ++this.latest,
          Es = this.deps.compiler;
        if (void 0 === Cs || null === Cs || "object" !== typeof Cs || 0 === Object.keys(Cs).length || null === Es) return this.drop(ss), !1;
        if ((null === (ks = this.hO) || void 0 === ks ? void 0 : ks.module) === ss && (0, dt.Ie)(this.hO.files, Cs)) return !1;
        try {
          const [ts, ks] = await Promise.all([Es(), this.deps.builtIns()]);
          if (os !== this.latest) return !1;
          const Ps = await ts(Cs, jt, {
            builtIns: ks
          });
          if (os !== this.latest) return !1;
          const Os = this.call(ss, Ps);
          if (void 0 === Os) throw new mt("the compiled animations didn't read against the built-in pack");
          return this.hO = {
              module: ss,
              files: Cs
            },
            function(ss) {
              for (let Cs = 0; Cs + 2 < ss.length; Cs += 3) {
                ("error" === ss[Cs] ? console.error : console.warn)(`Animation for the texture pack: ${ss[Cs+1]}: ${ss[Cs+2]}`)
              }
            }(Os), !0
        } catch (Os) {
          var Ps;
          if (os !== this.latest) return !1;
          this.drop(ss), 0 === ts && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Os);
          const ks = (null !== (Ps = this.deps.retryAfterMs) && void 0 !== Ps ? Ps : Nt)[ts];
          return void 0 === ks || Os instanceof mt || (0, et.e)(ss) || setTimeout((() => {
            os === this.latest && this.load(ss, Cs, ts + 1)
          }), ks), !1
        }
      }
      call(ss, Cs) {
        try {
          return ss.ZPs(Cs)
        } catch (ts) {
          throw (0, et.f)(ss, ts), ts
        }
      }
      clear(ss) {
        this.latest++, this.drop(ss)
      }
      drop(ss) {
        const Cs = this.hO;
        if (this.hO = null, (null === Cs || void 0 === Cs ? void 0 : Cs.module) === ss && !(0, et.e)(ss)) try {
          this.call(ss, null)
        } catch {}
      }
    }({
      compiler: Qt.e,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: ss
        } = await Fh();
        return ss().whenSet()
      },
      warn: Yp
    });
    async function Uh(ss, Cs) {
      let ks = !1;
      await yh({
        matchmake: async () => {
          const {
            guestJoinTarget: os,
            guestJoinWithPack: Es
          } = await ts.e(134).then((() => ts(57441)));
          return ks ? os(ss, Cs, Np()) : (ks = !0, Es(ss, Cs, (Cs => mp(ss, Cs)), Np))
        },
        onFailure: ss => {
          (0, uk.showJoinFailure)(ss, pO)
        },
        rejoin: Op,
        invalidateTrafficCode: zp
      })
    }
    async function yh(ss) {
      let {
        matchmake: Cs,
        onFailure: ts,
        rejoin: os,
        invalidateTrafficCode: Es,
        pageReady: Ps,
        signal: Os
      } = ss;
      const zs = () => !0 === (null === Os || void 0 === Os ? void 0 : Os.aborted);
      let hs;
      const ps = uE.e.rejoinHold();
      fz = null, (0, bk.d)();
      const xs = (0, ak.$)("wasm", gx);
      let Ds = !1,
        qs = performance.now();
      try {
        if (!await TO) return {
          kind: "stopped"
        };
        if (zs()) return {
          kind: "kC"
        };
        Bh().catch((() => {}));
        let ss = await Cs();
        var Hs, Ts;
        if (qs = performance.now(), !zs()) Lx(null !== (Hs = null === (Ts = ss.target.session) || void 0 === Ts ? void 0 : Ts.gameNameWithVariation) && void 0 !== Hs ? Hs : null);
        const ts = () => performance.now() - ss.matchedAt <= ss.freshMs,
          ks = ih(ss.target).catch((() => {}));
        ts() && !zs() && (hs = new oE(ss.target, {
          signal: Os
        }));
        const Es = performance.now();
        let ps = () => {};
        zs() || (ps = function(ss, Cs) {
          cs(), ss || Vs || null !== ls && "ok" !== ls || (Vs = !0, (0, fs.F)("wasm_boot_wait", performance.now(), `${vs}:${Cs()}:${(0,Ms.q)()}`)), Gs++;
          let ts = !1;
          return () => {
            ts || (ts = !0, Gs--)
          }
        }(DO, gC.i), null === Os || void 0 === Os || Os.addEventListener("abort", ps, {
          once: !0
        }));
        const xs = await fO;
        if (ps(), null === Os || void 0 === Os || Os.removeEventListener("abort", ps), null === xs) return {
          kind: "stopped"
        };
        var as;
        if (function(ss) {
            var Cs, ts;
            if (ws.d.markGameEngineConstructed(), ns) return;
            ns = !0;
            const ks = Math.max(ss, null !== (Cs = As) && void 0 !== Cs ? Cs : ss);
            (0, Xs.i)("ready", Math.max(0, (null !== (ts = Ss) && void 0 !== ts ? ts : ks) - ks) / 1e3)
          }(Es), zs() || (null !== Ss && null !== us ? (0, fs.F)("wasm_core_ready", us) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ss.target.session && nO(ss.target.session.gameNameWithVariation)), await ks, !ts() && !zs()) null === (as = hs) || void 0 === as || as.rematched(), ss = await Cs(), qs = performance.now();
        if (zs()) return {
          kind: "kC"
        };
        const Fs = await async function(ss) {
          var Cs, ts, ks;
          let {
            signal: os,
            rejoin: Es = null,
            early: Ps,
            pageReady: Os
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== os && void 0 !== os && os.aborted) throw new DOMException("the join was left", "AbortError");
          const zs = (hs = az, ps = performance.now(), null !== hs && ps - hs < Qo);
          var hs, ps;
          az = null;
          const xs = new AbortController,
            Ds = null !== (Cs = null === (ts = ss.session) || void 0 === ts ? void 0 : ts.gameNameWithVariation) && void 0 !== Cs ? Cs : null;
          Lx(Ds), Jh({
            controller: xs,
            game: Ds
          }), Fz = null, null === (ks = cz) || void 0 === ks || ks.abort(), cz = null, Rz = !1, Lz = null, gz.clear();
          const qs = () => {
            (0, mC.k)(xs, (0, mC.f)(os))
          };
          null === os || void 0 === os || os.addEventListener("abort", qs, {
            once: !0
          });
          try {
            var Hs, Ts, Ms, ws, Xs, As;
            const Cs = await fO;
            if (null === Cs || Cs.isStopped || Gh) throw new Error("no core is running to join a game with");
            if (Cs.warmBeforeJoin((0, Yo.d)(null !== (Hs = null === (Ts = ss.session) || void 0 === Ts ? void 0 : Ts.gameNameWithVariation) && void 0 !== Hs ? Hs : null), tk.i.Play), ss.session && null !== iO) {
              const Cs = await Zh(iO.join(ss.session.gameNameWithVariation), xs.signal);
              if ((0, mk.p)("webgpuloss")) {
                const ts = ss.session.gameNameWithVariation,
                  ks = iO.couldntRunInJoinedGame();
                (0, mE.c)((ss => ss.noteWasmJoin(ts, Cs, ks)))
              }
              if (null !== Cs) throw new DC.c(Cs)
            } else null !== iO && await Zh(iO.joinWithoutGame(), xs.signal);
            const [, , , {
              joinRoom: ts
            }] = await Zh(Promise.all([(0, Qs.k)(Cs), ih(ss), null === Os || void 0 === Os ? void 0 : Os(), Bh()]), xs.signal), ks = ss.session, os = ks ? {
              ...xp,
              attachSocket: Cs => {
                const ts = wp(Cs, ss.endpoint);
                var os;
                null !== ts && (Mz = {
                  conn: ts,
                  info: ks
                }, null === (os = wz) || void 0 === os || os(ks.playerDbId));
                return ts
              }
            } : xp, hs = await ts(os, ss, {
              signal: xs.signal,
              early: Ps
            }).catch((ss => {
              throw function(ss) {
                if (!(ss instanceof kC.e)) return ss;
                if ("roomError" === ss.stage && null !== Lz) return Wh(new kC.e(ss.message, ss.stage, ss.code, Lz), ss);
                const Cs = "closed" === ss.stage && null !== Bz ? gz.get(Bz.conn) : void 0;
                return void 0 === Cs ? ss : Wh(new kC.e(ss.message, ss.stage, Cs.code, null, ss.socketOpened), ss)
              }(ss)
            }));
            if (qz !== xs) throw hs.leave(), new DOMException("the join was left", "AbortError");
            mh(hs), null === (Ms = vO) || void 0 === Ms || Ms.newGame();
            const ps = function(ss, Cs) {
              var ts, ks;
              const {
                session: os
              } = ss, Es = void 0 === os ? ss.joinOptions.lobbyName : os.lobbyName;
              return {
                endpoint: ss.endpoint,
                game: null !== (ts = null === os || void 0 === os ? void 0 : os.gameNameWithVariation) && void 0 !== ts ? ts : ss.roomName,
                lobby: String(null !== Es && void 0 !== Es ? Es : null),
                sessionId: Cs,
                postCookies: null !== (ks = ss.postCookies) && void 0 !== ks ? ks : null
              }
            }(ss, hs.seat.sessionId);
            Dz.set(hs, ps), CE(ps);
            const Ds = performance.now(),
              qs = {
                conn: hs.conn,
                rejoin: Es,
                game: null !== (ws = null === (Xs = ss.session) || void 0 === Xs ? void 0 : Xs.gameNameWithVariation) && void 0 !== ws ? ws : "",
                joinedAt: Ds,
                rejoinedAt: zs ? Ds : null,
                overflow: null
              };
            Xz = qs,
              function(ss, Cs) {
                Gp();
                const ts = {
                  endpoint: Cs,
                  roomId: ss.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new fk({
                    reconnect: (ss, Cs, ks) => async function(ss, Cs, ts, ks) {
                      const {
                        roomId: os,
                        roomToken: Es
                      } = Fp(ss, Cs), Ps = EO;
                      if (null === Ps || Ps.isStopped || Gh) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: Os
                      } = await Zh(Bh(), ts), zs = {
                        ...xp,
                        attachSocket: Cs => Az !== ss || 0 === ss.heldConn ? (Cs.close(), null) : wp(Cs, ss.endpoint, !0)
                      };
                      return Os(zs, ss.endpoint, os, Es, {
                        signal: ts,
                        onAttached: ks
                      })
                    }(ts, ss, Cs, ks),
                    releaseSeat: ss => {
                      !async function(ss, Cs) {
                        const {
                          roomId: ts,
                          roomToken: ks
                        } = Fp(ss, Cs);
                        try {
                          const {
                            leaveHeldSeat: Cs
                          } = await Bh();
                          await Cs(ss.endpoint, ts, ks)
                        } catch (os) {
                          console.warn(`${bP} the held seat of a game left while it reconnected couldn't be released`, os)
                        }
                      }(ts, ss)
                    },
                    isLive: () => Az === ts && null !== Xz && !Gh,
                    HZ: ss => {
                      Gz = ss, Vp()
                    },
                    onReconnected: ss => {
                      ! function(ss) {
                        const Cs = xz;
                        if (null !== Cs && Cs !== ss) {
                          const ts = Dz.get(Cs);
                          void 0 !== ts && Dz.set(ss, ts), fh === Cs && (fh = ss),
                            function(ss, Cs) {
                              St === ss && (St = Cs)
                            }(Cs, ss), Cs.detach()
                        }
                        mh(ss)
                      }(ss)
                    },
                    onGaveUp: (ss, Cs) => {
                      ! function(ss, Cs, ts) {
                        var ks, os;
                        console.warn(`${bP} gave up reconnecting (${ts.reason}, ${ts.attempts} attempts)`, ts.lastError), (0, uk.reportReconnectGaveUp)(ts, pO);
                        const Es = null !== (ks = null === (os = Xz) || void 0 === os ? void 0 : os.rejoin) && void 0 !== ks ? ks : null;
                        ap(ss, "gaveUp"), sp();
                        const Ps = {
                          code: ss.dropCode,
                          name: null,
                          reason: ZP,
                          canReconnect: !Cs,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        pp(Ps, Cs ? null : Es, !1, {
                          reasonKey: QP,
                          canPlayAgain: Cs
                        })
                      }(ts, ss, Cs)
                    }
                  })
                };
                Az = ts, null !== Sz && Sz.conn === ss.conn && ts.resume.onInitialInfo(Sz)
              }(hs, ss.endpoint), performance.mark(iE.i), null === (As = th) || void 0 === As || As.joined(), (0, fs.F)("wasm_joined", Ds), Cs.warmBeforeJoin(new Uint32Array, tk.i.Joined), setTimeout((() => {
                xz === hs && (0, fs.u)()
              }), 0), Lh(), console.info(`${bP} joined ${ss.roomName} as ${hs.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const Ss = Fz;
            Fz = null, null !== Ss && kp(qs, Ss.mask, Ss.frames);
            const us = gz.get(hs.conn);
            return gz.clear(), void 0 !== us && (mh(null), hp(hs.conn, us.code, us.reason)), hs
          } finally {
            var Ss;
            null === os || void 0 === os || os.removeEventListener("abort", qs), qz === xs && Nh(xz, null), (null === (Ss = Bz) || void 0 === Ss ? void 0 : Ss.join) === xs && (Bz = null)
          }
        }(ss.target, {
          signal: Os,
          rejoin: os(ss.target),
          early: hs,
          pageReady: Ps
        });
        return Ds = !0, {
          kind: "joined",
          game: Fs
        }
      } catch (Bs) {
        if (Bs instanceof DOMException && "AbortError" === Bs.name || zs()) return {
          kind: "kC"
        };
        if (Gh) return {
          kind: "stopped"
        };
        if (Rz && (Rz = !1, await Es().catch((ss => {
            console.warn(`${bP} the cached traffic code could not be dropped`, ss)
          }))), null === await fO) return {
          kind: "stopped"
        };
        if (Bs instanceof DC.c) return ts(Bs, performance.now() - qs), {
          kind: "failed",
          error: Bs,
          reloading: !1
        };
        const ss = Bs instanceof kC.e && Bs.code === ks.b.wasmClientNotAllowed.code,
          Cs = Bs instanceof kC.e && Bs.code === ks.b.outdatedVersion.code,
          os = () => null === xz,
          Ps = await dx({
            site: uk.JOIN_SITE,
            error: Bs,
            outdated: Cs
          }, (() => {
            ss && (0, ZC.C)(), ts(Bs, performance.now() - qs)
          }), {
            stillWanted: os
          });
        return {
          kind: "failed",
          error: Bs,
          reloading: Ps
        }
      } finally {
        var Fs;
        Ds || xs.end(), uE.e.releaseHold(ps);
        const ss = null === (Fs = hs) || void 0 === Fs ? void 0 : Fs.release();
        ss && (0, uk.reportUnusedSeat)(ss, pO)
      }
    }

    function Wh(ss, Cs) {
      return ss.stack = Cs.stack, ss
    }

    function ih(ss) {
      return ss.session ? uO.forJoin(ss.session.gameNameWithVariation) : Promise.resolve()
    }

    function rh(ss, Cs) {
      uO.ahead(ss, Cs)
    }

    function Zh(ss, Cs) {
      return (0, mC.x)(Cs), new Promise(((ts, ks) => {
        const os = () => {
          ks((0, mC.f)(Cs))
        };
        Cs.addEventListener("abort", os, {
          once: !0
        }), ss.then((ss => {
          Cs.removeEventListener("abort", os), ts(ss)
        }), (ss => {
          Cs.removeEventListener("abort", os), ks(ss)
        }))
      }))
    }

    function Qh() {
      Jh(null)
    }

    function Jh(ss) {
      var Cs, ts, ks;
      (Hx(null === ss ? "left" : "replaced"), function() {
        const ss = Az;
        null !== ss && ap(ss, "left")
      }(), null === wO || wO.left) || (wO.left = !0, null === (ks = (0, Qs.h)()) || void 0 === ks || ks.socketLeft(), (0, Ds.p)({
        websocketUrl: null
      }));
      qz && (0, mC.k)(qz, new DOMException("the join was left", "AbortError")), sp(null !== ss), null === (Cs = iO) || void 0 === Cs || Cs.leave();
      const os = xz;
      null !== ss && uE.e.setGame(ss.game), Nh(null, null !== (ts = null === ss || void 0 === ss ? void 0 : ss.controller) && void 0 !== ts ? ts : null), null === os || void 0 === os || os.leave(), null === ss && (dh = !0, eh()), jh(0), (0, YC.f)()
    }

    function Ih() {
      return null !== EO && 0 !== (EO.headerWord(Wt.F.LoadSteps) & Wt.O.PlayerBound) && ux() && !wh.isShown()
    }

    function Yh() {
      return performance.now() - bz >= Ok.h
    }
    let dh = !1;

    function eh() {
      const ss = EO;
      !dh || Cz || vh || (dh = !1, Gh || null === ss || ss.isStopped || ss.releaseLeftGame())
    }

    function Nh(ss, Cs) {
      null !== Cs && Cs !== qz && (Xh = document.hidden), null === ss ? Ah.end() : null === xz && Ah.join(Ih), xz = ss, qz = Cs, Hh.joined(ss), null === xz && null === qz || (dh = !1), null === xz && null === qz && uE.e.setGame(void 0)
    }

    function mh(ss) {
      Nh(ss, qz)
    }

    function jh(ss) {
      const Cs = EO;
      return null !== NP && !Gh && null !== Cs && !Cs.isStopped && (!!NP(kC.m, 0, (0, kC.N)(ss)) && (oz = !0, 0 === ss || Cz || xx(Cs, !1, "all"), !0))
    }

    function sp() {
      var ss, Cs;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, ak.f)();
      const ts = null !== (ss = null === (Cs = Xz) || void 0 === Cs ? void 0 : Cs.overflow) && void 0 !== ss ? ss : null;
      Xz = null, null !== ts && (0, uk.reportEventOverflow)(ts, pO)
    }

    function Cp() {
      null !== xz || null !== qz ? Qh() : Xp()
    }

    function tp(ss, Cs) {
      console.warn(`${bP} the event buffer refused records in ${Cs} frames (categories ${ss})`), Gh || (null !== Xz ? kp(Xz, ss, Cs) : null !== qz && function(ss, Cs, ts) {
        var ks;
        const os = function(ss, Cs) {
          return null === ss ? "drop" : ss.activated ? "keep" : 0 !== (Cs & Wt.v.NetSession) ? "fail" : "drop"
        }((null === (ks = Bz) || void 0 === ks ? void 0 : ks.join) === ss ? Bz : null, Cs);
        "keep" === os ? Fz = {
          mask: Cs,
          frames: ts
        } : "fail" === os && (0, mC.k)(ss, new Error("the join's net session was lost to an event overflow"))
      }(qz, ss, Cs))
    }

    function kp(ss, Cs, ts) {
      const ks = ss.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      ks.frames += ts, ks.acks++, ks.mask |= Cs;
      const os = function(ss, Cs, ts) {
        if (0 === (ss & Wt.v.NetSession)) return "none";
        const ks = null !== Cs.rejoinedAt && ts - Cs.rejoinedAt < Jo;
        return null === Cs.rejoin || ks ? "fail" : "rejoin"
      }(Cs, ss, performance.now());
      "none" !== os && queueMicrotask((() => {
        if (Xz !== ss) return;
        const Cs = "rejoin" === os && Yh();
        ks.outcome = Cs ? "rejoined" : "failed", pp(function(ss, Cs) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: ss,
            automaticallyReconnect: Cs,
            requiresRefresh: !1
          }
        }(null !== ss.rejoin, Cs), ss.rejoin, Cs), Qh(), Cs && (az = performance.now())
      }))
    }

    function op() {
      nh && function(ss, Cs) {
        let {
          mesh: ts,
          worldgen: ks,
          modelPool: os
        } = ss;
        "landingPage" === Cs ? (null === ts || void 0 === ts || ts.stopWorkers(), null === ks || void 0 === ks || ks.stopWorker(), null === os || void 0 === os || os.stopWorkers()) : ((0, fC.e)(Cs) || "inGame" === Cs) && (null === ts || void 0 === ts || ts.restartWorkers(), null === os || void 0 === os || os.startWorkers())
      }({
        mesh: vO,
        worldgen: AO,
        modelPool: KO
      }, fC.c.get("gameState"))
    }

    function Ep(ss) {
      vh = ss, lh && Pp(lh, ss), eh()
    }

    function Pp(ss, Cs) {
      ss.style.visibility = Cs ? "visible" : "hidden"
    }

    function Op(ss) {
      var Cs;
      const ts = ss.roomName,
        ks = null !== (Cs = ss.joinOptions.lobbyName) && void 0 !== Cs ? Cs : null;
      return () => {
        Uh(ts, ks)
      }
    }

    function zp() {
      return ts.e(134).then((() => ts(57441))).then((ss => {
        let {
          invalidateGuestTrafficCode: Cs
        } = ss;
        return Cs()
      })).catch((ss => {
        console.warn(`${bP} the cached traffic code could not be dropped`, ss)
      }))
    }

    function hp(ss, Cs, ts) {
      var os, Es, Ps;
      let Os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (Gh) return;
      if ((null === (os = Xz) || void 0 === os ? void 0 : os.conn) !== ss) return void(null !== qz && gz.set(ss, {
        code: Cs,
        reason: ts
      }));
      Hx("lost");
      const zs = (null === (Es = fh) || void 0 === Es ? void 0 : Es.conn) !== ss,
        {
          rejoin: hs,
          game: ps,
          joinedAt: xs
        } = Xz;
      sp(), Gp();
      const Ds = (0, tC.c)(Cs, (0, eo.e)(ss));
      if (console.info(`${bP} the game's connection closed with code ${Cs} (${null!==(Ps=Ds.name)&&void 0!==Ps?Ps:"unrecognised"})`), Cs === ks.b.gameOrPluginKick.code || Os || (0, uk.reportDisconnect)(Ds, pO, {
          closeReason: ts,
          sinceJoinedMs: performance.now() - xs,
          game: ps
        }), Ds.requiresRefresh) {
        const ss = "outdatedVersion" === Ds.name,
          ts = new Error(`the game's connection closed with code ${Cs}`),
          ks = () => null === Xz && null === qz;
        return void dx({
          site: uk.JOIN_SITE,
          error: ts,
          outdated: ss
        }, (() => {
          ks() && pp(Ds, null, !1)
        }), {
          stillWanted: ks
        })
      }
      const qs = Ds.canReconnect ? hs : null,
        fs = null !== qs && (Ds.automaticallyReconnect || zs && Xh && "inactivity" === Ds.name) && Yh();
      pp(Ds, qs, fs)
    }

    function pp(ss, Cs, ts) {
      var ks;
      let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Vh) return;
      uE.e.unwantedLeave(ts && null !== Cs && 0 === Kz.size), null === (ks = cz) || void 0 === ks || ks.abort();
      const Es = new AbortController;
      cz = Es;
      const Ps = null === Cs ? null : () => {
        Es.signal.aborted || (Es.abort(), Cs())
      };
      if (ts && null !== Ps) {
        bz = performance.now();
        const ss = new nt.e(Ok.e, (() => {
          bz = performance.now(), Ps()
        }));
        Es.signal.addEventListener("abort", (() => {
          ss.stop()
        }))
      }
      const Os = {
        code: ss.code,
        name: ss.name,
        reason: ss.reason,
        reasonKey: os.reasonKey,
        reconnect: Ps,
        reconnecting: ts,
        requiresRefresh: ss.requiresRefresh,
        canPlayAgain: os.canPlayAgain
      };
      if (Kz.size > 0)
        for (const hs of [...Kz]) try {
          hs(Os)
        } catch (zs) {
          console.error(`${bP} an unwanted-leave listener threw`, zs)
        } else FC((0, lC.i)(ss, null !== Ps, ts), Es.signal).then((Cs => {
          Cs && (null !== Ps ? Ps() : ss.requiresRefresh && (0, qC.g)())
        }))
    }
    const xp = {
      attachSocket: ss => wp(ss),
      onConnection: ss => (Uz.add(ss), () => {
        Uz.delete(ss)
      }),
      sendRaw: (ss, Cs) => {
        const ts = wO;
        return null !== ts && ts.conn === ss && lx(ts, Cs)
      },
      leaveRoom: jh,
      closeSocket: ss => {
        var Cs;
        (null === (Cs = wO) || void 0 === Cs ? void 0 : Cs.conn) === ss && Xp()
      },
      flushNet: Ap
    };

    function Dp(ss) {
      var Cs;
      let {
        aux: ts,
        payload: ks
      } = ss;
      null === (Cs = EO) || void 0 === Cs || Cs.queueOptions(ts, ks)
    }

    function qp(ss, Cs) {
      Dp(function(ss, Cs) {
        return yE = ss ? {
          preventMovement: Cs
        } : null, ss ? WE(Cs) : {
          aux: yt.pc.AdEnd,
          payload: UE
        }
      }(ss, Cs))
    }

    function fp(ss) {
      var Cs;
      zz = ss, null === (Cs = EO) || void 0 === Cs || Cs.setUiPrefs(ss)
    }

    function Hp(ss, Cs) {
      hO.setMaster(ss, Cs)
    }

    function Tp(ss) {
      var Cs;
      hz = ss, null === (Cs = EO) || void 0 === Cs || Cs.setEnvPrefs(ss)
    }

    function Mp(ss) {
      var Cs;
      pz = ss, null === (Cs = EO) || void 0 === Cs || Cs.setLookPrefs(ss)
    }

    function wp(ss) {
      var Cs;
      let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(ss.url).origin,
        ks = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (ss.readyState === WebSocket.CLOSING || ss.readyState === WebSocket.CLOSED) return console.warn(`${bP} a closing or closed socket can't be attached`), null;
      const os = EO;
      if (!os || os.isStopped) return console.warn(`${bP} no core is running to attach a socket to`), ss.close(), null;
      if (null === (0, Qs.h)()) return console.warn(`${bP} the game has not started to attach a socket to`), ss.close(), null;
      if (IO > yt.D) return console.warn(`${bP} this core has attached all the sockets it can; reload to play on`), ss.close(), null;
      if (oz && !Cz && (xx(os, !1, "all"), os.isStopped || Gh)) return ss.close(), null;
      Xp();
      const Es = IO++;
      if (!Kp(os, "open", Es, ks ? yt.lc.Resume : 0)) return ss.close(), null;
      ks || IC.e.reset(), Bz = null === qz ? null : {
        join: qz,
        conn: Es,
        activated: !1
      }, ss.binaryType = "arraybuffer";
      const Ps = new Hk.e((() => {
          ! function(ss, Cs) {
            if (wO !== Cs || ss.isStopped || null === vp(Cs, iP)) return;
            Cs.detach(), wO = null, np(ss, Cs, iP, "", !0), Cs.ws.close()
          }(os, Os)
        })),
        Os = {
          ws: ss,
          conn: Es,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: ks,
          token: null,
          detach: () => {
            Ps.dispose(), ss.removeEventListener("message", zs), ss.removeEventListener("open", hs), ss.removeEventListener("close", ps)
          }
        },
        zs = ss => {
          if (ss.data instanceof ArrayBuffer) {
            var Cs;
            const ts = new Uint8Array(ss.data);
            Ps.heard(), Os.token = null !== (Cs = (0, Tk.b)(ts)) && void 0 !== Cs ? Cs : Os.token,
              function(ss, Cs, ts) {
                Wx(ss, (() => {
                  ss.rings.net.writeFrame(Cs, ts) || ss.crash(tk.p, `a socket frame of ${ts.byteLength} bytes did not fit the net-in ring`)
                }));
                const ks = ss.rings.net.cursor >= WP;
                !Jx() && (ks || ss.netWrittenSinceFrame >= yP) && xx(ss, !1, document.hidden ? "all" : "budget");
                Yx(ss)
              }(os, Es, ts)
          }
        },
        hs = () => {
          ks || (0, fs.F)("wasm_socket_open", performance.now());
          for (const Cs of Os.pending.splice(0)) ss.send(Cs);
          Os.pendingBytes = 0
        },
        ps = ss => {
          if (wO === Os && os.rings.net.cursor > 0 && xx(os, !1, "all"), wO === Os) {
            if (Os.detach(), wO = null, np(os, Os, ss.code, ss.reason) || Sp(os, Os)) return;
            Kp(os, "close", Es), lp(Es, Os.left), hp(Es, ss.code, ss.reason)
          }
        };
      return ss.addEventListener("message", zs), ss.addEventListener("open", hs), ss.addEventListener("close", ps), wO = Os, null === (Cs = (0, Qs.h)()) || void 0 === Cs || Cs.socketAttached(Es), (0, Ds.p)({
        websocketUrl: ts
      }), Es
    }

    function Xp() {
      const ss = wO;
      if (!ss) return;
      const Cs = EO,
        ts = ss.resume;
      ts && (Ap(), wO !== ss) || (wO = null, ss.detach(), ss.ws.close(), null !== Cs && (Sp(Cs, ss) || ts && np(Cs, ss, rP)) || (null !== Cs && Kp(Cs, "close", ss.conn), lp(ss.conn, ss.left)))
    }

    function Ap() {
      const ss = EO;
      null !== ss && !ss.isStopped && !Gh && !Cz && ss.rings.net.cursor > 0 && xx(ss, !1, "all")
    }

    function Sp(ss, Cs) {
      var ts;
      if (!Cs.resume) return !1;
      const ks = Az;
      return null !== ks && null !== Cs.token && "" !== Cs.token && (ks.pendingHold = {
        conn: Cs.conn,
        token: `${ks.roomId}:${Cs.token}`
      }), Kp(ss, "close", Cs.conn), null === (ts = (0, Qs.h)()) || void 0 === ts || ts.socketDetached(Cs.conn), !0
    }

    function np(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Es = vp(Cs, ts);
      if (null === Es) return !1;
      const {
        hO: Ps,
        token: Os,
        game: zs,
        joinedAt: hs
      } = Es;
      if (!Kp(ss, "close", Cs.conn, yt.H.Held)) return !0;
      console.warn(`${bP} the game's connection ${os?"went silent":`dropped with code ${ts}`}, holding it`);
      const ps = {
        closeReason: ks,
        sinceJoinedMs: performance.now() - hs,
        game: zs
      };
      return (0, uk.reportDisconnect)((0, tC.c)(ts), pO, ps, os ? "silent" : void 0), Ps.heldConn = Cs.conn, Ps.dropCode = ts, Ps.pendingHold = {
        conn: Cs.conn,
        token: `${Ps.roomId}:${Os}`
      }, Cz || xx(ss, !1, "all"), !0
    }

    function vp(ss, Cs) {
      const ts = Az,
        os = Xz,
        Es = ss.token;
      return null === ts || null === os || Gh || ss.left || os.conn !== ss.conn || null === Es || "" === Es ? null : (0, ks.j)(Cs) && ts.resume.canHoldSeat() ? {
        hO: ts,
        token: Es,
        game: os.game,
        joinedAt: os.joinedAt
      } : null
    }

    function lp(ss, Cs) {
      var ts;
      null === (ts = (0, Qs.h)()) || void 0 === ts || ts.closeGame(ss), (0, gE.d)().close(ss), Cs || (0, Ds.p)({
        websocketUrl: null
      })
    }

    function Vp() {
      const ss = Gz;
      if (null === ss) return;
      const Cs = (0, Qs.h)();
      Gh || null === Cs || Cs.HZ(ss) ? Gz = null : performance.now() - Ez.pause >= IP && (Ez.pause = performance.now(), console.warn(`${bP} the cmd ring had no room for SetPaused(${ss}): written before the next frame`))
    }

    function Gp() {
      const ss = Az;
      Az = null, null === ss || void 0 === ss || ss.resume.dispose()
    }

    function ap(ss, Cs) {
      var ts, ks;
      const {
        heldConn: os
      } = ss, Es = ss.resume.resumingConn;
      ss.heldConn = 0, ss.pendingHold = null, Az === ss && (Az = null), "left" === Cs ? ss.resume.leave() : ss.resume.dispose(), 0 === Vz || (null === (ts = wO) || void 0 === ts ? void 0 : ts.conn) !== Vz || "left" === Cs && (null === (ks = xz) || void 0 === ks ? void 0 : ks.conn) === Vz || cp(Vz), "gaveUp" === Cs && 0 !== Es && cp(Es), 0 !== os && "refused" !== Cs && (console.info(`${bP} the game held through its drop ${"left"===Cs?"was left":"is given up"}`), null === EO || EO.isStopped || Kp(EO, "close", os), lp(os, !1))
    }

    function Fp(ss, Cs) {
      const ts = Cs.indexOf(":");
      return {
        roomId: ts < 0 ? ss.roomId : Cs.slice(0, ts),
        roomToken: Cs.slice(ts + 1)
      }
    }

    function Bp(ss) {
      (0, Tt.logClientMeasurement)("join_preload", ss, {
        client: "wasm"
      })
    }

    function bp(ss) {
      var Cs;
      Sz = ss;
      const ts = ss.replayOffer && lz !== ss.conn;
      vz = ts ? ss.conn : 0, uz = ts || nz.has(ss.conn) ? 0 : ss.conn, Ks.admitted(), ss.conn === Vz && (Vz = 0);
      const ks = Az;
      null !== ks && (null === (Cs = Xz) || void 0 === Cs ? void 0 : Cs.conn) === ss.conn && ks.resume.onInitialInfo(ss)
    }

    function cp(ss) {
      var Cs;
      const ts = wO;
      (null === ts || void 0 === ts ? void 0 : ts.conn) === ss && (ts.left = !0, null === (Cs = (0, Qs.h)()) || void 0 === Cs || Cs.socketLeft(), (0, Ds.p)({
        websocketUrl: null
      }), jh(ss) ? setTimeout((() => {
        wO === ts && Xp()
      }), kC.i) : Xp())
    }

    function Kp(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        os = !1;
      return Wx(ss, (() => {
        const {
          net: Es
        } = ss.rings;
        os = "open" === Cs ? Es.writeOpen(ts, ks) : Es.writeClose(ts, ks), os || ss.crash(tk.p, `a socket ${Cs} did not fit the net-in ring`)
      })), os
    }

    function Rp(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const os = "noContext" === Cs ? "noContext" : "blockedAfterLoss" === Cs ? "graphicsLost" : ss;
      (0, uk.showUnsupported)(os, "unsupported", ts, {
        ...ks,
        decline: Cs
      })
    }
    const Lp = 1500;

    function gp(ss) {
      return (0, sk.l)(ss) && Up(ss)
    }

    function Up(ss) {
      return 1 === ss.missing.length && ss.missing[0] === sk.b
    }
    const yp = "wasmNoContextWaited";

    function Wp(ss, Cs) {
      const ts = Up(ss),
        ks = ts ? (0, sk.gb)() : "",
        os = Cs || (0, sk.Y)(ks) ? "blockedAfterLoss" : ts ? "noContext" : "unsupported",
        Es = `No WebGPU or WebGL2, and WebGL1 lacks ${ss.missing.join(", ")}`;
      return {
        decline: os,
        detail: "" === ks ? Es : `${Es}; ${ks}`,
        details: {
          missing: ss.missing.join(",")
        },
        retries: "unsupported" !== os && nh
      }
    }

    function ip(ss) {
      console.warn(`${bP} ${ss}: reloading once more onto the wasm client`), (0, bE.p)(), (0, uk.flushCrashReports)(qC.b).then(qC.g, qC.g)
    }

    function rp() {
      return nh && "address" !== ZC.t.reason
    }

    function Zp(ss, Cs, ts, ks) {
      return Qz(ss, Cs, ts, ks)
    }

    function Qp() {
      null === Yz || null === EO || EO.isStopped || Gh || null !== LO || null === NP || (LO = Yz(NP, Yp, dp().follow))
    }

    function Jp() {
      var ss, Cs, ts;
      return null !== (ss = null === (Cs = OO) || void 0 === Cs || null === (ts = Cs.textures) || void 0 === ts ? void 0 : ts.files()) && void 0 !== ss ? ss : null
    }

    function Ip(ss) {
      dp().follow((Cs => {
        null !== Cs && Promise.all([Promise.all([ts.e(256), ts.e(59)]).then((() => ts(57490))), (0, bE.R)()]).then((ss => {
          let [{
            followPagePackFiles: ts
          }, ks] = ss;
          const os = null === ks || (0, sk.l)(ks) ? "webgl" : ks.backend;
          ts(Cs, SE.f, os, (ss => {
            SE.f.setPageFiles(ss)
          }), Yp)
        }), (Cs => {
          console.warn(`${bP} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Cs), ss()
        }))
      }))
    }

    function Yp(ss, Cs) {
      console.warn(`${bP} ${ss}`, Cs)
    }

    function dp() {
      return PO ??= new dE({
        load: ss => Promise.all([ts.e(256), ts.e(74)]).then((() => ts(57492))).then((Cs => {
          let {
            startPageTexturePackFeed: ts
          } = Cs;
          return ts(Yp, ss)
        })),
        store: qt.f,
        Rx: ss => {
          fO.then((() => {
            (0, uk.reportTexturePackFeedLoadFailure)(ss, pO)
          }))
        }
      }), PO
    }
    const ep = ss => dp().follow(ss);

    function Np() {
      return dp().loaded()
    }
    const mp = function(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          os = 0;
        return async function(Es, Ps) {
          let Os = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const zs = ++os,
            hs = ks() + Cs,
            ps = await
          function(ss, Cs) {
            let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((ks => {
              const os = setTimeout((() => {
                ks(null), ss.then((ss => {
                  null !== ss && (ss.joinedWithout(), ts(ss))
                }))
              }), Cs);
              ss.then((ss => {
                clearTimeout(os), ks(ss)
              }))
            }))
          }(ss(Es), Cs, (ss => {
            zs === os && Os() && Ps(ss, ks() + Cs).catch((ss => {
              ts("the texture pack step after the join failed", ss)
            }))
          }));
          return null === ps ? null : Ps(ps, hs)
        }
      }((ss => (0, cC.j)(ss) ? dp().request() : dp().forJoin()), YE.b, Yp),
      jp = function(ss, Cs) {
        let ts = !1;
        return {
          setGamePackConfirm: ss => {
            ts = null !== ss, Cs(ss)
          },
          packStep: (Cs, ks, os) => ss(Cs, ks, (() => ts && os()))
        }
      }(mp, (ss => {
        dp().setGamePackConfirm(ss)
      }));

    function sx(ss) {
      jp.setGamePackConfirm(ss)
    }

    function Cx() {
      if (Gh || null !== jz || null === dz || null === mz) return;
      const {
        backend: ss,
        canvas: Cs,
        fallbackReason: ts,
        adapterVendor: ks
      } = mz, os = dz;
      dz = null;
      try {
        jz = os({
          backend: ss,
          canvas: Cs,
          fallbackReason: ts,
          adapterVendor: ks,
          joinedGame: () => Gh ? null : xz,
          canSend: () => !Gh && null !== xz && xz.conn === uz,
          inGame: kx,
          shaderPackReach: () => {
            var ss, Cs;
            return null !== (ss = null === (Cs = iO) || void 0 === Cs ? void 0 : Cs.reachInJoinedGame()) && void 0 !== ss ? ss : null
          },
          hT: () => gO,
          msaa: () => Nz > 1,
          writeCmd: (ss, Cs, ts) => null !== NP && NP(ss, Cs, ts),
          takeFailedMeshJobs: () => {
            var ss, Cs;
            return null !== (ss = null === (Cs = vO) || void 0 === Cs ? void 0 : Cs.takeFailedMeshJobs()) && void 0 !== ss ? ss : 0
          },
          readLoadCounts: ss => {
            var Cs, ts;
            return null !== (Cs = null === (ts = EO) || void 0 === ts ? void 0 : ts.readLoadCounts(ss)) && void 0 !== Cs && Cs
          },
          mainStalled: (ss, Cs, ts, ks) => {
            (0, uk.reportMainStall)(ss, Cs, ts, ks, pO)
          },
          dW: ss => {
            var Cs, ts, ks;
            return null !== (Cs = null === (ts = rz) || void 0 === ts || null === (ks = ts.dW) || void 0 === ks ? void 0 : ks.call(ts, ss)) && void 0 !== Cs ? Cs : -1
          }
        })
      } catch (Es) {
        console.error(`${bP} the frame telemetry didn't start`, Es)
      }
    }

    function tx(ss, Cs) {
      try {
        var ts, ks, os;
        const Es = yz && null !== (ts = null === (ks = EO) || void 0 === ks || null === (os = ks.lastHeader) || void 0 === os ? void 0 : os.renderPending) && void 0 !== ts ? ts : 0;
        (0, no.g)(Cs, ss, kx() && !(null !== yE), Es)
      } catch (Es) {
        (0, no.x)(), console.error(`${bP} the quality steps stopped`, Es)
      }
    }

    function kx() {
      return null !== xz && fh === xz && !Gh
    }

    function ox(ss) {
      const Cs = jz;
      jz = null;
      try {
        null === Cs || void 0 === Cs || Cs.stop()
      } catch {}
      console.error(`${bP} the frame telemetry threw: it stops`, ss)
    }

    function Ex(ss) {
      var Cs, ts, ks, os;
      if ((0, gE.d)().fire(ss), "message" === ss.type) {
        if (tz++, ss.zx === yt._c.ERROR && null !== qz) {
          var Es;
          const {
            text: Cs,
            dropsCache: ts
          } = (0, tC.e)((new TextDecoder).decode(ss.payload));
          Rz ||= ts, (null === (Es = Bz) || void 0 === Es ? void 0 : Es.conn) === ss.conn && (Lz = Cs)
        } else if (ss.zx === Wt.lc.ResumeComplete) {
          var Ps;
          lz = ss.conn, ss.conn === vz && (vz = 0, uz = nz.has(ss.conn) ? 0 : ss.conn), null === (Ps = Az) || void 0 === Ps || Ps.resume.onResumeComplete(ss.conn)
        }
        return
      }
      ss.phase === yt.J.Left ? kz = ss.conn : ss.phase === yt.J.Activated && (null === (Cs = Bz) || void 0 === Cs ? void 0 : Cs.conn) === ss.conn ? Bz.activated = !0 : ss.phase === yt.J.Resumed ? function(ss) {
        var Cs, ts;
        Vz = ss;
        const ks = Az;
        if (null === ks || 0 === ks.heldConn || (null === (Cs = wO) || void 0 === Cs ? void 0 : Cs.conn) !== ss || !wO.resume || null === Xz) return;
        console.info(`${bP} the game resumed on conn ${ss}, waiting for its InitialInfo`);
        const os = ks.heldConn;
        ks.heldConn = 0, wO.resume = !1, Xz.conn = ss, (null === (ts = Mz) || void 0 === ts ? void 0 : ts.conn) === os && (Mz = {
          conn: ss,
          info: Mz.info
        }), IC.e.apply({
          shopInfo: null,
          _shopVersion: KC.c
        })
      }(ss.conn) : ss.phase === yt.J.Held ? function(ss) {
        var Cs;
        const ts = Az,
          ks = null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.pendingHold) && void 0 !== Cs ? Cs : null;
        if (null !== ts && null !== ks && ks.conn === ss) return ts.pendingHold = null, ts.heldConn = ss, Vz = 0, console.warn(`${bP} the core holds the game, reconnecting`), void ts.resume.onDropped(ks.token);
        if (ss === Vz) {
          Vz = 0;
          const Cs = EO;
          null === Cs || Cs.isStopped || (console.info(`${bP} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Kp(Cs, "close", ss))
        }
      }(ss.conn) : ss.phase === yt.J.Closed && (null === (ts = Az) || void 0 === ts || null === (ks = ts.pendingHold) || void 0 === ks ? void 0 : ks.conn) === ss.conn && (Az.heldConn === ss.conn ? function(ss) {
        const Cs = ss.heldConn,
          ts = ss.dropCode;
        ap(ss, "refused"), console.info(`${bP} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          lp(Cs, !1), hp(Cs, ts, "", !0)
        }))
      }(Az) : Az.pendingHold = null), ss.phase !== yt.J.Held && ss.phase !== yt.J.Left && ss.phase !== yt.J.Closed || (nz.add(ss.conn), ss.conn === uz && (uz = 0));
      const Os = Object.keys(yt.J).find((Cs => yt.J[Cs] === ss.phase)),
        zs = 0 === ss.code ? "" : ` (code ${ss.code})`;
      console.info(`${bP} conn ${ss.conn}: ${null!==Os&&void 0!==Os?Os:ss.phase}${zs}, ${tz} raw messages so far`), (null === (os = xz) || void 0 === os ? void 0 : os.conn) !== ss.conn || ss.phase !== yt.J.Left && ss.phase !== yt.J.Closed || mh(null), Tz !== ss.conn || ss.phase !== yt.J.Left && ss.phase !== yt.J.Closed || (Tz = null, null === xz && null === qz && uE.e.setGame(void 0));
      for (const ps of [...Uz]) try {
        ps(ss.conn, ss.phase, ss.code)
      } catch (hs) {
        (0, it.n)(hs, `${bP} a connection listener threw`)
      }
    }
    const Px = 9e4,
      Ox = 1e3;

    function zx() {
      (0, bE.p)(), uh.forget(), null === xz && null === qz || (0, gk.c)(), queueMicrotask((() => {
        try {
          Gx()
        } catch (ss) {
          console.warn(`${bP} stopping before the reload threw`, ss)
        }(0, uk.flushCrashReports)(qC.b).then(qC.g, qC.g)
      }))
    }

    function hx() {
      const ss = EO;
      null === ss || ss.isStopped || null === wO || Cz || !ss.hasPendingCommands() || xx(ss, !1, "budget")
    }

    function px(ss) {
      var Cs;
      const ts = xz;
      ss.persisted || null === ts || (null === (Cs = wO) || void 0 === Cs ? void 0 : Cs.conn) !== ts.conn || wO.left || ts.leave()
    }

    function xx(ss, Cs, ks) {
      let os = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Es = Cz;
      Cz = !0;
      try {
        const Es = ss.rings.net.cursor >= WP;
        Es && "all" !== ks && !document.hidden && Bx("backlog", `a shown tab's net-in is ${ss.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(ss, Cs, ks, os) {
          var Es, Ps, Os, zs, hs;
          if (Gh) return !1;
          if (Wx(ss, qx), Gh || ss.isStopped) return !1;
          nx() && QO("modelsIn");
          Vp(), YO = performance.now(), kz = null, oz = !1, (0, Zs.N)(), null === (Es = BO) || void 0 === Es || Es.beforeFrame(), yo(YO, ss), (0, Zs.J)(YO, fx), sz = !0;
          const ps = Cs && ux();
          let xs;
          try {
            xs = ss.frame(YO, ps, ks)
          } finally {
            sz = !1
          }
          if (!xs) return !1;
          ez.observe(null !== (Ps = null === (Os = ss.lastHeader) || void 0 === Os ? void 0 : Os.chunksCancelled) && void 0 !== Ps ? Ps : 0);
          const Ds = ss.lastFrameKind,
            qs = (0, pt.b)(Ds);
          (function(ss) {
            null !== oP && oP.afterFrame(performance.now(), ss)
          })(qs), null === (zs = Ch) || void 0 === zs || zs.frame(ss, YO, Ds), null === (hs = th) || void 0 === hs || hs.frame(ss, YO), Cs && (Mh = qs);
          qs && ((0, ot.c)(YO), Dh.frame(YO), Ah.end());
          if (null !== jz) try {
            jz.frameRan(ss, YO, performance.now(), Ds)
          } catch (Ms) {
            ox(Ms)
          }
          "drawn" === Ds && Sx() && function() {
            for (const ss of [...FE]) ss()
          }();
          ss.forEachNetOut(vx);
          const Hs = wO;
          null !== kz && (null === Hs || void 0 === Hs ? void 0 : Hs.conn) === kz && lx(Hs, kC.q);
          Ax(ss), Hh.watching && function(ss) {
            const Cs = Hh.frame(fh, ss.headerWord(Wt.F.LoadSteps));
            if (null === Cs) return;
            setTimeout((() => {
              xz === Cs && fh !== Cs && (0, fs.A)()
            }), 0)
          }(ss);
          (function(ss) {
            const Cs = 0 !== (ss.headerWord(Wt.F.LoadSteps) & Wt.O.JoinPreload);
            Cs !== Hz && (Hz = Cs, (0, uk.setCrashAdPreload)(Cs), (0, ak.Q)())
          })(ss), Cs && (! function(ss) {
            var Cs, ks, os, Es;
            if (null === xz || !ux()) return;
            const Ps = ss.headerWord(Wt.F.LoadSteps);
            null === xh || fh === xz && !xh.frame(YO, 0 !== (Ps & Wt.Q.TerrainDrawn)) || (xh = null);
            if (0 === (Ps & Wt.O.PlayerBound)) return;
            const Os = ss.lastHeader,
              zs = !yz || 0 === (null === Os || void 0 === Os ? void 0 : Os.renderPending);
            !Ph && zs && (Ph = !0, performance.mark(UP));
            if (fh === xz) return;
            const hs = null !== (Cs = null === Os || void 0 === Os ? void 0 : Os.firstView) && void 0 !== Cs ? Cs : yt.ib.NotYet;
            if (yz && hs === yt.ib.NotYet) return;
            if (Eh && (!0 !== (null === (ks = (0, Qs.h)()) || void 0 === ks ? void 0 : ks.isSessionLive) || !zs)) return;
            var ps;
            fh = xz, Ah.shown(), yz && null !== Xz && (0, Yo.e)(Xz.game, null !== (ps = ss.firstViewTerrainCodes()) && void 0 !== ps ? ps : []);
            const xs = xz;
            if (setTimeout((() => {
                xz === xs && (0, fs.x)()
              }), 0), null === (os = iO) || void 0 === os || os.playable(), function() {
                clearTimeout(MO), MO = setTimeout((() => {
                  kx() && Zx((ss => {
                    let {
                      prefetchWorldgenWorker: Cs
                    } = ss;
                    Cs()
                  }))
                }), eP)
              }(), ut(xs, Qx), Eh) return;
            Eh = !0, Dh.shown(), performance.mark(iE.e), null === (Es = th) || void 0 === Es || Es.view(), (0, mk.p)("render") && Promise.all([ts.e(99), ts.e(63)]).then((() => ts(6482))).then((ss => {
              let {
                renderDebugPlayable: Cs
              } = ss;
              Cs()
            }), (ss => {
              console.warn("The render debug topic didn't load", ss)
            }));
            const Ds = Math.round(performance.now()),
              qs = ss.readViewQueuedPrograms();
            null !== qs && (0, fs.F)("wasm_view_links", Ds, (0, Ts.Eb)(qs));
            const Hs = null === ph || null === zh ? 0 : Math.max(0, zh - ph),
              Ms = null === ph ? 0 : Math.max(0, Ds - ph),
              ws = yz ? ss.readFirstViewWait(Hs, Ms) : null;
            null !== ws && (0, fs.D)(ws);
            if (yz && hs !== yt.ib.Drawn) {
              const Cs = hs === yt.ib.HeldBackstop ? "held_draws" : "long",
                {
                  cause: ts
                } = wx(ss);
              if (console.warn(`${bP} playable at ${Ds} ms on the first view's ${Cs} backstop, ${ts}: it wasn't drawn whole in time`), (0, fs.F)("wasm_view_backstop", Ds, `${Cs}:${ts}`), "long" === Cs) {
                var Xs, As;
                const Cs = null !== (Xs = null === (As = Xz) || void 0 === As ? void 0 : As.game) && void 0 !== Xs ? Xs : "";
                xh = new Uk.c((() => {
                  const {
                    cause: ts,
                    census: ks
                  } = wx(ss);
                  (0, uk.reportFirstViewNoTerrain)(Cs, ts, ks, pO), (0, rC.y)("noTerrain")
                }))
              }
            } else console.info(`${bP} playable at ${Ds} ms${yz?"":" (no renderer)"}`);
            setTimeout(Iz, 0), (0, dC.e)().catch((ss => {
              console.error(`${bP} item sprites didn't load, so item particles show the missing texture`, ss)
            })), DE.e.warm()
          }(ss), qs && null !== xz && 0 !== (ss.headerWord(Wt.F.LoadSteps) & Wt.Q.MeshLanded) && (Th = xz), (0, qE.h)(null !== xz && Th === xz && fh !== xz), (0, qE.l)(null !== xz));
          (0, tk.D)(ss, {
            worldgen: AO,
            mesh: vO
          }),
          function(ss) {
            ss.forEachEvent(io);
            for (const Cs of Wo) try {
              (0, Ko.c)(Cs)
            } catch (Ms) {
              if ((0, it.g)(Ms)) {
                ss.crashOn(tk.e, Ms);
                break
              }
              console.error(`${Lo} an input action listener threw`, Ms)
            }
            Wo.length = 0
          }(ss), os && (0, ht.e)();
          return !ss.isStopped
        }(ss, Cs, "all" === ks || Es, os)
      } finally {
        Cz = Es, Es || (eO = performance.now(), eh())
      }
    }

    function Dx(ss) {
      console.error(`${bP} a frame-start listener threw`, ss)
    }

    function qx() {
      var ss, Cs, ts, ks;
      null === (ss = cO) || void 0 === ss || ss.drain(NP, mP), null === (Cs = UO) || void 0 === Cs || Cs.drain(NP), null === (ts = yO) || void 0 === ts || ts.drain(performance.now()), Jz(NP), null === (ks = LO) || void 0 === ks || ks.drain()
    }

    function fx(ss) {
      console.error(`${bP} a before-frame listener threw`, ss)
    }

    function Hx(ss) {
      var Cs, ts;
      const ks = EO;
      if (null === ks) return;
      if (ks.isStopped || Gh || (0, bE.b)()) return void Dh.shown();
      const os = Dh.end(ss, performance.now());
      if (null === os) return;
      const {
        cause: Es,
        census: Ps,
        loadSteps: Os
      } = wx(ks), zs = {
        cause: Es,
        bound: 0 !== (Os & Wt.O.PlayerBound),
        preload: 0 !== (Os & Wt.O.JoinPreload),
        startupLoaded: ux(),
        renderPending: null !== (Cs = null === (ts = ks.lastHeader) || void 0 === ts ? void 0 : ts.renderPending) && void 0 !== Cs ? Cs : 0,
        wait: ks.readFirstViewWait(0, 0),
        canvasEmpty: null !== mz && (0, yk.g)(mz.element, mz.canvas)
      };
      zs.bound && null === zs.wait && console.warn(`${bP} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, uk.reportFirstViewUnshown)(qh, os, zs, Ps, pO), "hidden" !== ss && "pagehide" !== ss || (0, uk.flushCrashReports)(qC.b)
    }

    function Tx() {
      document.hidden ? (Xh = !0, Hx("hidden")) : Dh.pageShown(performance.now())
    }

    function Mx() {
      Hx(document.hidden ? "hidden" : "pagehide")
    }

    function wx(ss) {
      const Cs = (0, Qs.h)(),
        ts = (0, Qs.v)(),
        ks = null === Cs || null === ts ? null : ts.readDrawCensus(Cs.api),
        os = ss.headerWord(Wt.F.LoadSteps);
      return {
        cause: (0, Uk.o)(os, ks),
        census: ks,
        loadSteps: os
      }
    }
    const Xx = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function Ax(ss) {
      var Cs;
      if (Eh) return;
      if (null === zh && ux() && (zh = performance.now()), null === xz || 0 === (ss.headerWord(Wt.F.LoadSteps) & Wt.O.PlayerBound) ? ph = null : ph ??= performance.now(), null === qz && null === xz) return;
      null === zh || hh || (hh = !0, (0, fs.F)("wasm_startup_loaded", zh));
      let ts = 0;
      null !== xz ? ts = -1 : !0 === (null === (Cs = Bz) || void 0 === Cs ? void 0 : Cs.activated) && (ts = ~Wt.Q.TerrainDrawn);
      const ks = ss.headerWord(Wt.F.LoadSteps) & ts & ~Oh;
      if (0 === ks) return;
      Oh |= ks;
      const os = performance.now();
      var Es, Ps, Os;
      0 !== (ks & Wt.Q.PlayerChunk) && (Dh.playerChunk(os, document.hidden), qh = null !== (Es = null !== (Ps = null === (Os = Xz) || void 0 === Os ? void 0 : Os.game) && void 0 !== Ps ? Ps : fz) && void 0 !== Es ? Es : "", (0, uk.warmCrashCounts)());
      for (const [zs, hs] of Object.entries(Xx)) 0 !== (ks & Wt.Q[zs]) && (0, fs.F)(hs, os)
    }

    function Sx() {
      return yz && ux()
    }

    function ux() {
      return WO && nx()
    }

    function nx() {
      return null === cO || cO.startupDone
    }

    function vx(ss, Cs) {
      const ts = wO;
      (null === ts || void 0 === ts ? void 0 : ts.conn) === ss ? lx(ts, Cs) : Oz++
    }

    function lx(ss, Cs) {
      const {
        ws: ts
      } = ss;
      return ts.readyState === WebSocket.OPEN ? (ts.send(Cs), !0) : ts.readyState === WebSocket.CONNECTING && ss.pendingBytes + Cs.byteLength <= JP ? (ss.pending.push(Cs.slice()), ss.pendingBytes += Cs.byteLength, !0) : (Oz++, !1)
    }

    function Vx() {
      return null !== xz && Sx()
    }

    function Gx() {
      var ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms;
      Gh = !0, wh.stop(), Ah.end(), (0, jE.endLookDebugTake)(), oP = null, Gp(), (0, Zs.L)().unlockPointer(), (0, Zs.K)(null), null === (ss = bO) || void 0 === ss || ss(), bO = null, null === (Cs = (0, Qs.v)()) || void 0 === Cs || Cs.followCursorAim(null), (0, ht.H)(), (0, Qs.g)(), hO.stop(), null === (ts = kh) || void 0 === ts || ts(), kh = null, null === (ks = oh) || void 0 === ks || ks(), oh = null, null === (os = jz) || void 0 === os || os.stop(), jz = null, null === (Es = sh) || void 0 === Es || Es.stop(), sh = null, (0, ik.t)(null), null === (Ps = XO) || void 0 === Ps || Ps(), XO = null, null === (Os = AO) || void 0 === Os || Os.stop(), AO = null, null === (zs = vO) || void 0 === zs || zs.stop(), vO = null, null !== (hs = OO) && void 0 !== hs && null !== (ps = hs.textures) && void 0 !== ps && ps.assets && (0, XE.n)(null), null === (xs = OO) || void 0 === xs || xs.stop(), OO = null, zO = null;
      const ws = lO;
      lO = null, ws && (ws.stop(), yx(ws)), null === (Ds = UO) || void 0 === Ds || Ds.dispose(), UO = null, null === (qs = yO) || void 0 === qs || qs.dispose(), yO = null, cO = null, null === (fs = RO) || void 0 === fs || fs(), RO = null, null === (Hs = FO) || void 0 === Hs || Hs(), FO = null, null !== jO && (clearTimeout(jO), jO = null), null === (Ts = BO) || void 0 === Ts || Ts.stop(), BO = null, Qh(), uE.e.release(), Xp();
      const Xs = LO;
      LO = null;
      try {
        null === Xs || void 0 === Xs || Xs.dispose()
      } catch (As) {
        console.warn(`${bP} the sky's images didn't release`, As)
      }(0, fE.d)(null), null === (Ms = kO) || void 0 === Ms || Ms.pagePreviews().endSession(null === (0, LC.s)())
    }

    function ax(ss, Cs) {
      var ts, ks;
      const os = null !== (ts = null === (ks = lO) || void 0 === ks ? void 0 : ks.details()) && void 0 !== ts ? ts : {},
        Es = ss.site === KP || ss.site === RP || ss.site === uk.RENDER_RELOAD_SITE || ss.site === LP ? ss.error instanceof WebAssembly.RuntimeError || ss.error instanceof et.b : !(0, sk.m)(ss.error) && (0, tk.B)(ss);
      Es && ss.error instanceof Error && (0, LC.R)(ss.error);
      const Ps = Es || ss.site === tk.r ? (0, uk.readTrap)(ss.error) : null,
        Os = null !== Ps && (0, Zt.h)(Ps.kind, Ps.refusedBytes) ? Ps.refusedBytes : 0,
        zs = (0, wk.o)(),
        hs = null === VO ? (0, hE.o)(function() {
          try {
            return (0, LC.u)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Os, zs) : VO.ceilingMayRefuse(Os, zs),
        ps = Os > 0 && !hs && rp() && !(0, bE.b)() ? (0, wk.q)() : void 0;
      var xs;
      if (Gx(), (0, bE.b)()) return uh.releaseNow(), console.warn(`${bP} the session stopped at ${ss.site} as the page reloads`, ss.error), void((0, sk.m)(ss.error) || (null === (xs = ss.header) || void 0 === xs ? void 0 : xs.lastError) === yt.O.CoreBusy || (0, uk.reportStoppedCore)(ss, Cs, Ps, {
        memoryDetails: os,
        memoryStep: ps
      }));
      (0, uk.showCrash)(ss, Cs, Ps, {
        memoryDetails: os,
        memoryStep: ps
      })
    }

    function Fx(ss) {
      var Cs, ts;
      let {
        text: ks,
        reload: os,
        stillBlocked: Es
      } = ss;
      if (Vh) return;
      Vh = !0, (0, ak.cb)(), null === (Cs = cz) || void 0 === Cs || Cs.abort(), cz = null, uE.e.release();
      const Ps = nh ? null !== (ts = ks.cancel) && void 0 !== ts ? ts : "general:back" : null;
      !async function(ss, Cs, ts) {
        let ks = ss;
        for (; await FC(ks) && Cs;) {
          if (null === ts || ft(!1) || ft(!0)) return void(0, qC.g)();
          ks = ts
        }
        nh && (0, qC.d)("/")
      }({
        ...ks,
        cancel: Ps
      }, os, null === Es ? null : {
        ...Es,
        cancel: Ps
      })
    }

    function Bx(ss, Cs) {
      const ts = performance.now();
      return !(ts - Ez[ss] < IP) && (Ez[ss] = ts, console.warn(`${bP} ${Cs}`), !0)
    }

    function bx(ss) {
      const {
        input: Cs,
        net: ts,
        worker: ks
      } = ss.rings, os = ss.optionsDropped, Es = Cs.dropped + os + ts.dropped + ks.dropped + Oz;
      Es !== Pz && Bx("dropped", `${Es} records dropped so far (input ${Cs.dropped}, options ${os}, net ${ts.dropped}, worker ${ks.dropped}, net-out ${Oz})`) && (Pz = Es)
    }

    function cx() {
      var ss, Cs;
      const ts = (0, Gk.e)();
      if (null === ts) return null;
      const ks = (0, Lk.o)(ts);
      return {
        ...ks,
        horizontal: Math.min(ks.horizontal, null !== (ss = null === (Cs = lO) || void 0 === Cs ? void 0 : Cs.shedDistanceInUse()) && void 0 !== ss ? ss : 1 / 0)
      }
    }
    const Kx = new WeakSet;

    function Rx(ss) {
      var Cs, ts;
      return {
        samples: yz ? Nz : null,
        sunShadows: ss,
        renderDistance: null !== (Cs = null === (ts = cx()) || void 0 === ts ? void 0 : ts.horizontal) && void 0 !== Cs ? Cs : null
      }
    }

    function Lx(ss) {
      fz = ss, (0, ak.Q)()
    }

    function gx() {
      var ss, Cs, ts;
      const ks = cx();
      return {
        ...null === (ss = lO) || void 0 === ss ? void 0 : ss.pageKillSnapshot(),
        renderDistance: null !== (Cs = null === ks || void 0 === ks ? void 0 : ks.horizontal) && void 0 !== Cs ? Cs : null,
        renderDistanceVertical: null !== (ts = null === ks || void 0 === ks ? void 0 : ks.vertical) && void 0 !== ts ? ts : null,
        chunkCap: GO,
        budgetBasis: aO,
        renderBackend: (0, bE.C)(),
        adPreload: Hz,
        ...(0, Fk.b)(fz)
      }
    }

    function Ux() {
      var ss, Cs, ts, ks;
      if (null === lO) return {};
      const os = null !== (ss = null === (Cs = mz) || void 0 === Cs ? void 0 : Cs.canvas) && void 0 !== ss ? ss : null;
      return {
        ...lO.pageKillSnapshot(),
        renderBackend: (0, bE.C)(),
        canvasW: null !== (ts = null === os || void 0 === os ? void 0 : os.width) && void 0 !== ts ? ts : null,
        canvasH: null !== (ks = null === os || void 0 === os ? void 0 : os.height) && void 0 !== ks ? ks : null,
        canvasMP: null === os ? null : Math.round(os.width * os.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === os ? null : Nz
      }
    }

    function yx(ss) {
      var Cs;
      console.info(`${bP} wasm memory at the session's end`, ss.details());
      const {
        wasmMainMiB: ts,
        wasmWorkersMiB: ks,
        peakStoredChunks: os
      } = ss.pageKillSnapshot(), Es = navigator.deviceMemory;
      (0, Tt.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: ts,
        wasmWorkersMiB: ks,
        peakStoredChunks: os
      }, {
        client: "wasm",
        renderBackend: null !== (Cs = (0, bE.C)()) && void 0 !== Cs ? Cs : "none",
        os: (0, Bk.getOperatingSystem)(),
        deviceMemory: String(null !== Es && void 0 !== Es ? Es : "unreported")
      })
    }

    function Wx(ss, Cs) {
      if (!ss.isStopped) try {
        Cs()
      } catch (ts) {
        ss.crash(tk.t, ts)
      }
    }

    function ix() {
      return SO ??= ts.e(91).then((() => ts(57497))).catch((ss => {
        throw SO = null, ss
      })), SO
    }
    async function rx() {
      const {
        createWorldgenWorker: ss,
        worldgenWorkerReady: Cs
      } = await ix();
      return await Cs(), ss
    }

    function Zx(ss) {
      var Cs;
      null === (Cs = SO) || void 0 === Cs || Cs.then(ss, (() => {}))
    }
    const Qx = {
      joined: () => xz,
      halted: () => Gh
    };

    function Jx() {
      return performance.now() - Math.max(eO, NO) >= YP
    }

    function Ix(ss) {
      const Cs = document.hidden || mO ? "all" : "budget";
      mO = !0;
      const ts = xx(ss, !1, Cs);
      var ks;
      ts && (bx(ss), null === (ks = lO) || void 0 === ks || ks.afterFrame());
      return ts
    }

    function Yx(ss) {
      ss.isStopped || 0 === ss.rings.net.cursor || Jx() && !Ix(ss) || ss.rings.net.cursor > 0 && performance.now() - NO >= YP / 2 && function(ss) {
        jO ??= setTimeout((() => {
          jO = null, Yx(ss)
        }), YP)
      }(ss)
    }

    function dx(ss, Cs) {
      return async function(ss, Cs, ts) {
        let {
          stop: ks,
          stillWanted: os,
          beforeReload: Es
        } = ts;
        const Ps = await (0, Io.m)(ss, {
          stillWanted: os,
          beforeReload: async () => {
            ks(), await Promise.all([(0, uk.flushCrashReports)(qC.b), null === Es || void 0 === Es ? void 0 : Es()])
          },
          reload: qC.g
        });
        return Ps || Cs(), Ps
      }(ss, Cs, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Gx
      })
    }
    let ex = !1;

    function Nx() {
      return ex = !0, async function(ss, Cs, ks) {
        const {
          gamePackSource: os
        } = await ts.e(135).then((() => ts(44445)));
        await jp.packStep(ss, ((ts, Es) => ts.packForGame(ss, os(Cs), Es, ks)), ks)
      }(...arguments)
    }

    function mx(ss) {
      ! function(ss, Cs) {
        ss((ss => {
          null === ss || void 0 === ss || ss.subscribe((ss => {
            let {
              pack: ts,
              gameSource: ks
            } = ss;
            Cs(null === ks || null === ts ? null : {
              pack: ts,
              source: "" === ks ? null : ks
            })
          }))
        }))
      }(ep, ss)
    }
    let jx = !1,
      sD = null,
      CD = !1,
      tD = !1;

    function kD() {
      var ss;
      jx || (jx = !0, GC = (ss, Cs) => (0, wC.z)(XC.g.get().getCurrentLanguageCode(), ss, Cs), Rh("play", xC), (0, Ds.n)(new HD), Os.gameBridge.attach(CC), hD().catch((() => {})), (0, Qs.y)((ss => {
        uC(ss.setTextHost)
      })), ss = PD, Kz.add(ss), function(ss) {
        for (const Cs of rO) ss(Cs);
        ZO.add(ss)
      }((ss => {
        ED(oD[ss])
      })))
    }
    const oD = {
      booted: Es.j.INITIALISE_NOA,
      texturesIn: Es.j.REGISTRATION,
      modelsIn: Es.j.SETUP_LIFEFORMS
    };

    function ED(ss) {
      zs.j.vx("matchmakeAndPlayStepCompleted", {
        step: ss,
        totalSubSteps: 1
      })
    }

    function PD(ss) {
      if (!CD) return;
      const {
        gameNameWithVariation: Cs,
        lobbyName: ts
      } = (0, Ds.b)();
      if (ss.code === ks.b.serverUpdating.code && !(0, Ds.j)()) return (new HD).leaveLive(), void zD(Cs, ts);
      Us.e.leftGame(Cs, ss.code), zs.j.vx("unwantedLeftGame", {
        reason: OD(ss),
        requiresRefresh: ss.requiresRefresh,
        canReconnect: null !== ss.reconnect,
        automaticallyReconnect: ss.reconnecting,
        canPlayAgain: ss.canPlayAgain,
        gameNameWithVariation: Cs,
        lobbyName: ts
      }), (new HD).leaveLive()
    }

    function OD(ss) {
      return null !== ss.reasonKey ? {
        translationKey: ss.reasonKey
      } : "gameOrPluginKick" === ss.name ? (0, BC.e)(ss.reason) : `You have disconnected from the server.\n${ss.reason}`
    }

    function zD(ss, Cs) {
      var ks;
      ks = (0, hs.w)(ss, Cs), Promise.resolve().then((() => ts(1839))).then((ss => {
        let {
          navigatePreserveSearch: Cs
        } = ss;
        Cs(ks)
      })).catch((ss => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", ss), (0, qC.d)(ks)
      }))
    }

    function hD() {
      return sD ??= Promise.all([ts.e(92), ts.e(96), ts.e(93), ts.e(97), ts.e(94), ts.e(95), ts.e(116), ts.e(113), ts.e(333), ts.e(334), ts.e(226), ts.e(306), ts.e(255), ts.e(60)]).then((() => ts(44401))).then((ss => {
        try {
          ss.attachPlayGameSources()
        } catch (Cs) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", Cs),
            function(ss) {
              fO.then((Cs => {
                null === Cs || Cs.isStopped || Gh ? console.warn(`${bP} the play sources threw as they attached, after the client stopped`, ss) : ax({
                  site: LP,
                  error: ss,
                  header: null
                }, pO)
              }))
            }(Cs), Cs
        }
      }), (ss => {
        throw sD = null, new Qs.d(ss)
      })), sD
    }
    async function pD(ss, Cs) {
      kD(), ex = !0, CD = !0;
      let ts = {
          place: ss.place,
          matchedAt: ss.matchedAt
        },
        Ps = ss.place.gameNameWithVariation;
      const Os = (0, xs.e)();
      let zs = null;
      const hs = await yh({
        matchmake: async () => {
          let Cs = ts;
          if (ts = null, null === Cs) {
            const ts = await ss.rematch();
            if (ts.isError()) throw zs = ts.asError().forward(), new Error(ts.asError().message);
            Cs = {
              place: ts.getValue(),
              matchedAt: performance.now()
            }
          }
          Ps = Cs.place.gameNameWithVariation, await (0, Hs.e)();
          return {
            target: await (0, EC.f)(ss.userContext, Cs.place, Np(), Os),
            matchedAt: Cs.matchedAt,
            freshMs: EC.d
          }
        },
        pageReady: hD,
        onFailure: (ss, Cs) => {
          null === zs && function(ss, Cs) {
            (0, uk.reportPageJoinFailure)(ss, pO, Cs)
          }(ss, {
            sinceJoinStartMs: Cs,
            game: Ps
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => ss.userContext.invalidateTrafficCode(),
        signal: Cs
      });
      switch (hs.kind) {
        case "joined":
          if (Os) {
            setTimeout((() => {
              Ks.ready()
            }), 0);
            const {
              game: ss
            } = hs;
            (0, xs.o)((() => {
              ss.endJoinAd() && ((0, fs.B)(), Ks.adEnded())
            }))
          }
          return tD || (tD = !0, (0, Ls.c)()), CD ? (ED(Es.j.CONNECT_TO_GAME_SERVER), ED(Es.j.SHADER_PACK), function() {
            var ss, Cs;
            return null !== (ss = null === (Cs = iO) || void 0 === Cs ? void 0 : Cs.runsInJoinedGame()) && void 0 !== ss && ss
          }() && (0, Rs.reportShaderPackSession)(ss.userContext, Ps).catch((ss => {
            console.error("Failed to report the shader pack session", ss)
          })), function() {
            const ss = function() {
              var ss, Cs;
              return null !== (ss = null === (Cs = iO) || void 0 === Cs ? void 0 : Cs.couldntRunInJoinedGame()) && void 0 !== ss ? ss : null
            }();
            null !== ss && (0, Rs.reportShaderPackCouldntRun)(ss)
          }(), os.e.value(void 0)) : fD("The server ended the game as it joined");
        case "failed":
          if (!hs.reloading) {
            if (null !== zs) return zs;
            if ((hs.error instanceof kC.t || hs.error instanceof kC.e) && hs.error.code === ks.b.serverUpdating.code) {
              if (Cs.aborted) return fD("Left the game while it loaded");
              const {
                gameNameWithVariation: ss,
                lobbyName: ts
              } = (0, Ds.b)();
              return zD(ss, ts), fD("The server is updating")
            }
            return hs.error instanceof DC.c ? os.e.errorWithCode(hs.error.messageKey, Es.j.SHADER_PACK, {
              severity: "medium"
            }) : os.e.errorWithCode(function(ss) {
              if (ss instanceof kC.J || ss instanceof is.d) return ss.message;
              if (xD(ss)) return (0, tC.d)(ss.code, ss.serverText);
              return tC.b
            }(hs.error), Es.j.CONNECT_TO_GAME_SERVER, {
              error: DD(hs.error) ? hs.error : void 0,
              severity: qD(hs.error),
              gameServerUnreachable: (0, oC.c)(hs.error),
              joinFailure: (0, oC.i)(hs.error),
              rematch: (0, ys.e)(hs.error),
              gameRefused: (0, Ws.c)(hs.error)
            })
          }
          return fD("Reloading into the new build");
        case "stopped":
          return fD("The game client stopped, and shows why");
        case "kC":
          return fD("Left the game while it loaded")
      }
    }

    function xD(ss) {
      return ss instanceof kC.t || ss instanceof kC.e && "attach" !== ss.stage
    }

    function DD(ss) {
      return !(ss instanceof kC.J) && !xD(ss) && void 0 === (0, oC.c)(ss)
    }

    function qD(ss) {
      return xD(ss) ? ss instanceof kC.e && (0, tC.c)(ss.code).requiresRefresh ? "medium" : "low" : DD(ss) || ss instanceof kC.J ? "medium" : "low"
    }

    function fD(ss) {
      return os.e.errorWithCode(ss, Es.j.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        kC: !0
      })
    }
    class HD {
      leave(ss) {
        if ((0, rs.b)()) {
          var Cs, ts;
          if ((0, Ps.c)()) return;
          (0, qs.c)(!0 === (null === (Cs = (0, rs.j)()) || void 0 === Cs || null === (ts = Cs.currentViewer) || void 0 === ts ? void 0 : ts.unsavedChanges), ss)
        } else this.leaveLive()
      }
      leaveLive() {
        var ss;
        ex && (null === (ss = Np()) || void 0 === ss || ss.endGamePack());
        if (!CD) return;
        CD = !1, (0, gs.g)();
        try {
          var Cs;
          null === (Cs = (0, Qs.v)()) || void 0 === Cs || Cs.clearWasmCameraScreen()
        } catch (ks) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", ks)
        }
        const {
          gameNameWithVariation: ts
        } = (0, Ds.b)();
        try {
          Cp()
        } finally {
          (0, Ds.p)({
            websocketUrl: null
          }), zs.j.vx("leaveGame", {
            gameNameWithVariation: ts
          }), (0, ps.K)()
        }
      }
      isReplay() {
        return (0, rs.b)()
      }
    }
  },
  44328: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      d: () => ks,
      h: () => Os,
      j: () => Ps
    });
    const ks = 12e4,
      os = 3e4,
      Es = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ss => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        })
      };

    function Ps(ss) {
      return `it sent no start within ${Math.round(ss)} ms`
    }
    class Os {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Es;
        this.timeoutMs = ss, this.onTimeout = Cs, this.now = ts, this.visibility = ks, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = ks.listen((() => {
          this.onVisibility()
        })), ks.hidden() || this.next()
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
        const Cs = Math.min(ss, 5e3);
        this.step = {
          at: this.now(),
          ms: Cs
        }, this.arm(Cs, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ss, Cs) {
        this.timer = setTimeout((() => {
          this.timer = null, Cs()
        }), ss)
      }
    }
  },
  43012: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os
    });
    var ks = ts(404),
      os = ts(717);
    const Es = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      Ps = new Set(["creativeFlat", "skyGrid"]);

    function Os(ss) {
      const Cs = (0, ks.mc)(ss);
      return "greenville" === Cs ? !(0, ks.ic)(ss) : "classic" !== Cs ? Es.has(Cs) : !(0, os.j)(ss) && !Ps.has((0, ks.ic)(ss))
    }
  },
  40808: (ss, Cs, ts) => {
    function ks(ss) {
      return "string" !== typeof ss || 2 !== ss.length && ":" !== ss[2] ? null : ss[0] + ss[1]
    }
    ts.d(Cs, {
      B: () => Xs,
      D: () => Ms,
      d: () => ws,
      e: () => as,
      g: () => Vs,
      i: () => Bs,
      m: () => cs,
      o: () => Os,
      p: () => Ps,
      t: () => Es,
      v: () => Fs,
      w: () => Gs,
      z: () => zs
    });
    const os = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Es(ss) {
      if (function(ss) {
          for (let Cs = 0; Cs < os.length; Cs++)
            if (ss === os[Cs]) return !0;
          return !1
        }(ss)) return !1;
      const Cs = ks(ss);
      return "op" === Cs || "ep" === Cs || "wi" === Cs || "pp" === Cs || "fp:call" === ss || "fp:t" === ss
    }

    function Ps(ss) {
      return "fp" === ks(ss) && !Es(ss)
    }

    function Os(ss) {
      if ("string" !== typeof ss) return !1;
      return "o" === ss[0] && "p" === ss[1] && (2 === ss.length || ":" === ss[2]) || "fp:call" === ss || "2" === ss || "t" === ss || "a" === ss
    }

    function zs(ss, Cs) {
      return `~${function(ss){return ss.length<2?ss:":"===ss[1]?ss[0]:ss[0]+ss[1]}(Cs)}~${ss}`
    }
    const hs = 200;

    function ps(ss) {
      let Cs = ss.length - 1;
      for (let ts = 0; ts < 2; ts++) {
        const ts = Cs;
        for (; Cs >= 0 && ss[Cs] >= "0" && ss[Cs] <= "9";) Cs--;
        if (Cs < 0 || Cs === ts || ":" !== ss[Cs]) return -1;
        Cs--
      }
      return Cs + 1
    }

    function xs(ss) {
      return "unknown" === ss || ps(ss) >= 0
    }

    function Ds(ss, Cs) {
      return ss[Cs] >= "\ud800" && ss[Cs] <= "\udbff" && Cs + 1 < ss.length && ss[Cs + 1] >= "\udc00" && ss[Cs + 1] <= "\udfff" ? 2 : 1
    }

    function qs(ss, Cs, ts) {
      return 2 === ts ? 4 : ss[Cs] <= "\x7f" ? 1 : ss[Cs] <= "\u07ff" ? 2 : 3
    }

    function fs(ss, Cs, ts) {
      let ks = 0;
      for (; ks < Cs;) {
        const Cs = Ds(ss, ks),
          os = qs(ss, ks, Cs);
        if (os > ts) break;
        ts -= os, ks += Cs
      }
      return ks
    }

    function Hs(ss, Cs) {
      let ts = Cs + 8;
      if (Cs < ss.length && "-" === ss[Cs]) ts = Cs + 1;
      else
        for (let ks = Cs; ks < ts; ks++)
          if (ks >= ss.length || !(ss[ks] >= "0" && ss[ks] <= "9" || ss[ks] >= "a" && ss[ks] <= "f")) return -1;
      return ts < ss.length && " " === ss[ts] ? ts + 1 : -1
    }

    function Ts(ss, Cs) {
      const ts = Hs(ss, Cs),
        ks = ts < 0 ? -1 : Hs(ss, ts);
      return ks < 0 ? null : {
        script: ts,
        where: ks
      }
    }

    function Ms(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof ss) return "t";
      const ts = Ts(ss, 0);
      if (null === ts || ss.length - ts.where > hs) return "t";
      let ks = "";
      for (let hs = ts.where; hs < ss.length; hs++) ks += ss[hs];
      if (!xs(ks)) return "t";
      let os = 2;
      for (let hs = 0; hs < ss.length;) {
        const Cs = Ds(ss, hs);
        os += qs(ss, hs, Cs), hs += Cs
      }
      if (os <= Cs) return `t ${ss}`;
      const Es = ps(ss),
        Ps = Cs - 2 - (ss.length - Es);
      if (Ps < ts.where) return "t";
      const Os = fs(ss, Es, Ps);
      let zs = "t ";
      for (let hs = 0; hs < Os; hs++) zs += ss[hs];
      for (let hs = Es; hs < ss.length; hs++) zs += ss[hs];
      return zs
    }
    const ws = 62;

    function Xs(ss) {
      let Cs = "so:";
      const ts = fs(ss, ss.length, ws - Cs.length);
      for (let ks = 0; ks < ts; ks++) Cs += ss[ks];
      return Cs
    }
    const As = "BABYLON ",
      Ss = "DECODE ",
      us = "BABYLON@ ",
      ns = "BABYLON~ ",
      vs = "BABYLON~@ ",
      ls = "BABYLON+ ";

    function Vs(ss) {
      return Xs(As + ss)
    }

    function Gs(ss) {
      return Xs(ns + ss)
    }

    function as(ss, Cs) {
      return Xs(us + ss + " " + Cs)
    }

    function Fs(ss, Cs) {
      return Xs(vs + ss + " " + Cs)
    }

    function Bs(ss) {
      return Xs(Ss + ss)
    }
    const bs = ["1", "2+", "10+", "100+", "1000+"];

    function cs(ss, Cs) {
      return Xs(ls + ss + " " + function(ss) {
        return bs[ss >= 1e3 ? 4 : ss >= 100 ? 3 : ss >= 10 ? 2 : ss >= 2 ? 1 : 0]
      }(Cs))
    }
  },
  44270: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks
    });
    const ks = {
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
  41919: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(2822);
    const os = ["none", "idle", "now"];

    function Es() {
      const ss = () => (0, ks.z)();
      return {
        memoryBytes: () => (0, ks.u)().buffer.byteLength,
        reserveUpFront: Cs => ss().sx(Cs),
        reserveAhead: Cs => ss().ip(Cs),
        setCeiling: Cs => {
          ss().tx(Cs)
        },
        lowWater: () => os[ss().oh()] ?? "none",
        stats: () => function(ss) {
          const Cs = new Uint32Array((0, ks.u)().buffer, ss, 17),
            ts = ss => Cs[ss] ?? 0,
            os = ss => ({
              upFront: ts(ss),
              ahead: ts(ss + 1),
              onDemandInFrame: ts(ss + 2),
              onDemand: ts(ss + 3)
            });
          return {
            memoryBytes: ts(0),
            initialBytes: ts(1),
            liveBytes: ts(2),
            peakLiveBytes: ts(3),
            headroomBytes: ts(4),
            unusedBytes: ts(5),
            ceilingBytes: ts(6),
            reservesRefused: ts(7),
            grows: os(8),
            grownBytes: os(12),
            allocationsRefused: ts(16)
          }
        }(ss().zD()),
        takeBallast: () => ss().hD(),
        takePressure: () => ss().pD()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);