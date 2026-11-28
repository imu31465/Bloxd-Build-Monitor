export const id = 58;
export const ids = [58];
export const modules = {
  55038: (tt, jt, bt) => {
    bt.d(jt, {
      startRenderLite: () => vt
    });
    var dt = bt(2395),
      qt = bt(670),
      Kt = bt(108),
      Wt = bt(5593),
      Dt = bt(42864),
      Qt = bt(5589),
      Ct = bt(42551),
      Jt = bt(42435),
      Vt = bt(42612),
      pt = bt(3942),
      It = bt(5264),
      Tt = bt(35307);
    const nt = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class ot {
      constructor(tt) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = tt
      }
      line(tt, jt) {
        const bt = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === tt || tt === this.noted || jt - this.atMs < bt ? null : (this.noted = tt, this.lines++, this.atMs = jt, `${this.label}: ${tt}`)
      }
    }
    class rt {
      constructor() {
        this.failuresLogged = 0, this.heldLogged = !1, this.links = new ot("gl links"), this.programUse = new ot("gl programs")
      }
      failures(tt) {
        const jt = tt ? tt.split(" ") : [],
          bt = jt.slice(this.failuresLogged).map((tt => {
            var jt;
            const [bt, dt] = tt.split(":"), qt = null !== (jt = nt.get(bt.slice(-1))) && void 0 !== jt ? jt : "";
            return `gl link failed: program row ${parseInt(bt)}${qt}, read ${dt} ms after issue`
          }));
        return this.failuresLogged = jt.length, bt
      }
      heldAtBackstop(tt) {
        return this.heldLogged || void 0 === tt ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${tt}`)
      }
      summaryLines(tt, jt, bt, dt) {
        const qt = this.links.line(tt, bt);
        return [qt && `${qt}; tab ${(0,Tt.g)(dt)}`, this.programUse.line(jt, bt)].filter((tt => null !== tt))
      }
    }
    var it = bt(5483);
    class Rt {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(tt, jt, bt) {
        if ("none" !== jt && (this.frames++, "paced" === jt && this.paced++, "drawn" === jt)) {
          if (this.drawn++, this.renderUs += bt, this.renderUsMax = Math.max(this.renderUsMax, bt), null !== this.lastDrawnMs) {
            const jt = tt - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, jt), jt >= 50 && this.longGaps++
          }
          this.lastDrawnMs = tt
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const tt = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, tt
      }
    }

    function zt(tt) {
      return (tt / 1048576).toFixed(1)
    }
    class lt {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(tt) {
        return this.logged >= 20 || this.seen.has(tt) ? (this.unlogged++, null) : (this.seen.add(tt), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${tt}` : tt)
      }
      takeUnlogged() {
        const tt = this.unlogged;
        return this.unlogged = 0, tt
      }
    }

    function Bt(tt) {
      (0, pt.k)("renderlite", tt)
    }
    class Yt {
      constructor(tt) {
        this.frames = new Rt, this.events = new lt, this.programLines = new rt, this.compileSummary = new ot("webgpu compiles"), this.hidden = new Tt.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.visibilityChanged = () => {
          const tt = performance.now();
          this.hidden.changed(tt), this.restartWindow(tt)
        }, this.BJ = () => {
          var tt, jt;
          const bt = this.session,
            qt = (0, Jt.k)(),
            Kt = performance.now();
          var Qt;
          if (this.logLinks(Kt), this.logGrid(), null === bt || bt.isStopped || !0 !== (null === qt || void 0 === qt ? void 0 : qt.isCoreRunning)) return null === (Qt = window.bloxdRenderDebug) || void 0 === Qt || delete Qt.meshMaterials, void this.restartWindow(Kt);
          if (document.hidden) return;
          if (Kt - this.windowStart < 2500) return;
          if (! function(tt) {
              return tt < 12 || (tt - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const Vt = bt.headerWord(Wt.I.GpuTimed),
            pt = bt.headerWord(Wt.I.GpuFrameUs),
            It = this.sampled === bt ? {
              timed: Vt - this.gpuTimed >>> 0,
              us: pt - this.gpuUs >>> 0
            } : null;
          this.sampled = bt, this.gpuTimed = Vt, this.gpuUs = pt;
          const Tt = null !== (tt = null === (jt = (0, Ct.I)((0, dt.H)())) || void 0 === jt ? void 0 : jt.Zqt()) && void 0 !== tt ? tt : 0;
          Bt(function(tt, jt) {
            const bt = jt.windowMs / 1e3,
              dt = [`${Math.round(bt)}s: ${tt.drawn} drawn (${(tt.drawn/bt).toFixed(1)}/s), ${tt.paced} paced, ${tt.frames-tt.drawn-tt.paced} skipped`, `gap max ${Math.round(tt.gapMaxMs)} ms, ${tt.longGaps} over 50 ms`, `render cpu ${tt.drawn?(tt.renderUs/tt.drawn/1e3).toFixed(2):"-"} ms mean, ${(tt.renderUsMax/1e3).toFixed(1)} max`];
            null !== jt.gpu && dt.push(`gpu ${jt.gpu.timed?(jt.gpu.us/jt.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${jt.gpu.timed} timed`);
            const qt = jt.census;
            dt.push(null === qt ? "draws none yet" : `draws ${(0,Dt.b)(qt)} (terrain ${qt.terrainOpaque}+${qt.terrainTransparent}, pack ${qt.terrainPack}, meshes ${qt.regular+qt.thin+qt.line+qt.text} (${qt.text} text, ${qt.thin} thin, ${qt.line} line), sky ${qt.earthSky+qt.skyMeshes}, particles ${qt.particles})`), null !== qt && qt.ringCopiesMax > 0 && dt.push(`frame rings ${qt.ringCopiesMax} copies max, ${qt.ringBusyWrites} busy writes so far`);
            const Kt = null === jt.gpuBytesBefore ? "" : ` (${jt.gpuBytes>=jt.gpuBytesBefore?"+":"-"}${zt(Math.abs(jt.gpuBytes-jt.gpuBytesBefore))})`;
            return dt.push(`gpu mem ${zt(jt.gpuBytes)} MiB${Kt}`), dt.push(`pending ${jt.pending}`, "terrain " + (jt.terrainDrawn ? "drawn" : "not drawn yet")), jt.eventsUnlogged > 0 && dt.push(`${jt.eventsUnlogged} events unlogged`), dt.join("; ")
          }(this.frames.take(), {
            windowMs: Kt - this.windowStart,
            gpu: It,
            census: (0, Dt.c)(qt.api),
            gpuBytes: Tt,
            gpuBytesBefore: this.gpuBytes,
            pending: bt.headerWord(Wt.I.RenderPending),
            terrainDrawn: 0 !== (bt.headerWord(Wt.I.LoadSteps) & Wt.U.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const nt = window.bloxdRenderDebug;
          void 0 !== (null === nt || void 0 === nt ? void 0 : nt.meshMaterials) && (Bt(`mesh materials ${nt.meshMaterials}`), delete nt.meshMaterials), this.gpuBytes = Tt, this.windowStart = Kt
        }, Bt(`${(0,it.b)(tt)}; client ${qt.u.client} (${qt.u.reason})`), setInterval(this.BJ, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(tt, jt, bt) {
        var dt;
        this.session !== tt && (null === (dt = window.bloxdRenderDebug) || void 0 === dt || delete dt.meshMaterials);
        this.session = tt, this.frames.frame(jt, bt, "drawn" === bt ? tt.headerWord(Wt.I.RenderUs) : 0)
      }
      coreErrors(tt) {
        for (const {
            code: dt,
            detail: qt
          }
          of tt) {
          var jt, bt;
          if (dt >= Wt.l.RenderDeviceLost && dt <= Wt.l.RenderSerialLinks) this.event(`render error ${(0,Qt.je)(dt)}${null!==(jt=null===(bt=(0,Vt.e)(dt,qt))||void 0===bt?void 0:bt.words)&&void 0!==jt?jt:""} (detail ${qt})`)
        }
      }
      reload(tt, jt, bt, dt) {
        this.event(`render reload: ${tt?"webgpu":"gl"} ${bt}, losses ${jt}${void 0===dt?"":`: ${dt}`}`)
      }
      glContextLost(tt, jt, bt) {
        const dt = null === jt || void 0 === jt ? void 0 : jt.split(" "),
          qt = 3 === (null === dt || void 0 === dt ? void 0 : dt.length) ? `vertex arrays ${dt[0]}, keyed draws peak ${dt[1]} (sweep floor ${dt[2]})` : "vertex arrays unnoted";
        this.event(`gl context lost ${tt?"in game":"at home"}: ${qt}, render distance ${null!==bt&&void 0!==bt?bt:"none"}`)
      }
      crashed(tt) {
        let {
          site: jt,
          error: bt,
          header: dt
        } = tt;
        const qt = null !== dt && 0 !== dt.lastError ? `, last error ${(0,Qt.je)(dt.lastError)} (detail ${dt.lastErrorDetail})` : "",
          Kt = bt instanceof Error ? `${bt.name}: ${bt.message}` : null === bt || void 0 === bt ? "" : String(bt);
        this.event(`core stopped at ${jt}${qt}${Kt&&`: ${Kt}`}`)
      }
      event(tt) {
        const jt = this.events.admit(tt);
        null !== jt && Bt(jt)
      }
      restartWindow(tt) {
        this.frames.restart(), this.windowStart = tt;
        const jt = this.session;
        null === jt || jt.isStopped ? this.sampled = null : (this.sampled = jt, this.gpuTimed = jt.headerWord(Wt.I.GpuTimed), this.gpuUs = jt.headerWord(Wt.I.GpuFrameUs))
      }
      logLinks(tt) {
        const jt = window.bloxdRenderDebug;
        for (const qt of this.programLines.failures(null === jt || void 0 === jt ? void 0 : jt.linkFailures)) this.event(qt);
        const bt = this.programLines.heldAtBackstop(null === jt || void 0 === jt ? void 0 : jt.heldAtBackstop);
        null !== bt && Bt(bt);
        for (const qt of this.programLines.summaryLines(null === jt || void 0 === jt ? void 0 : jt.links, null === jt || void 0 === jt ? void 0 : jt.programUse, tt, this.hidden.totals(tt))) Bt(qt);
        const dt = this.compileSummary.line(null === jt || void 0 === jt ? void 0 : jt.compiles, tt);
        null !== dt && Bt(dt), void 0 !== (null === jt || void 0 === jt ? void 0 : jt.prejoin) && jt.prejoin !== this.prejoinLogged && (this.prejoinLogged = jt.prejoin, Bt(`prejoin ${jt.prejoin}`))
      }
      logGrid() {
        var tt;
        const jt = null === (tt = window.bloxdRenderDebug) || void 0 === tt ? void 0 : tt.gridFaces;
        this.gridLogged || void 0 === jt || (this.gridLogged = !0, Bt(`gl1 grid ${jt}`))
      }
      logRenderer() {
        var tt, jt;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const bt = window.bloxdRenderDebug,
          dt = (0, Kt.u)(),
          qt = void 0 === (null === bt || void 0 === bt ? void 0 : bt.parallelCompile) ? "" : `; parallel compile ${bt.parallelCompile}`;
        Bt(`renderer gl ${dt?`${dt.vendor} / ${dt.renderer}`:"(not read)"}; terrain fetch ${null!==(tt=null===bt||void 0===bt?void 0:bt.fetch)&&void 0!==tt?tt:"(not noted)"}${qt}`), Bt(`renderer caps ${null!==(jt=null===bt||void 0===bt?void 0:bt.caps)&&void 0!==jt?jt:"(not noted)"}`)
      }
    }
    let Nt = null;

    function vt(tt) {
      return (0, It.h)(), Nt ??= new Yt(tt), Nt
    }
  },
  5483: (tt, jt, bt) => {
    function dt(tt) {
      if (null === tt) return "backend: none picked (no renderer build)";
      const jt = tt.adapter ? `${tt.adapter.vendor}/${tt.adapter.architecture}` : "none";
      return `backend ${tt.backend}: reason ${tt.reason}, source ${tt.source}, adapter ${jt}`
    }
    bt.d(jt, {
      b: () => dt
    })
  },
  35307: (tt, jt, bt) => {
    function dt(tt) {
      return `hidden ${tt.changes} changes, ${Math.round(tt.hiddenMs)} ms`
    }
    bt.d(jt, {
      e: () => qt,
      g: () => dt
    });
    class qt {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(tt) {
        this.changes++, document.hidden ? this.hiddenSinceMs = tt : this.hiddenSinceMs >= 0 && (this.hiddenMs += tt - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(tt) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? tt - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  42864: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      c: () => Kt,
      f: () => Dt
    });
    var dt = bt(42419),
      qt = bt(42435);

    function Kt(tt) {
      if (tt.queries.drawCensus() < dt.Hb.BYTES) return null;
      const jt = tt.memoryData(tt.scratch(), dt.Hb.BYTES, 4, "the draw census");
      return null === jt ? null : {
        terrainOpaque: dt.Hb.terrainOpaque(jt, 0),
        terrainTransparent: dt.Hb.terrainTransparent(jt, 0),
        terrainPack: dt.Hb.terrainPack(jt, 0),
        earthSky: dt.Hb.earthSky(jt, 0),
        skyMeshes: dt.Hb.skyMeshes(jt, 0),
        regular: dt.Hb.regular(jt, 0),
        thin: dt.Hb.thin(jt, 0),
        line: dt.Hb.line(jt, 0),
        text: dt.Hb.text(jt, 0),
        particles: dt.Hb.particles(jt, 0),
        terrainParts: dt.Hb.terrainParts(jt, 0),
        terrainCompiling: dt.Hb.terrainCompiling(jt, 0),
        ringCopiesMax: dt.Hb.ringCopiesMax(jt, 0),
        ringBusyWrites: dt.Hb.ringBusyWrites(jt, 0)
      }
    }

    function Wt(tt) {
      const {
        terrainOpaque: jt,
        terrainTransparent: bt,
        earthSky: dt,
        skyMeshes: qt,
        regular: Kt,
        thin: Wt,
        line: Dt,
        text: Qt,
        particles: Ct
      } = tt;
      return jt + bt + dt + qt + Kt + Wt + Dt + Qt + Ct
    }

    function Dt() {
      const tt = (0, qt.k)();
      return !0 === (null === tt || void 0 === tt ? void 0 : tt.isCoreRunning) ? function(tt) {
        const jt = Kt(tt);
        if (null === jt) return [];
        const {
          terrainOpaque: bt,
          terrainTransparent: dt,
          terrainPack: qt,
          earthSky: Dt,
          skyMeshes: Qt,
          regular: Ct,
          thin: Jt,
          line: Vt,
          text: pt,
          particles: It
        } = jt;
        return [{
          label: "Drawn",
          value: `${Wt(jt)}`
        }, {
          label: "Terrain",
          value: `${bt} opaque / ${dt} transparent (${qt} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Ct} / ${Jt}`
        }, {
          label: "Text / Lines",
          value: `${pt} / ${Vt}`
        }, {
          label: "Sky / Particles",
          value: `${Dt+Qt} / ${It}`
        }]
      }(tt.api) : []
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);