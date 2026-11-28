export const id = 58;
export const ids = [58];
export const modules = {
  55274: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      startRenderLite: () => EJ
    });
    var eJ = cJ(2407),
      sJ = cJ(676),
      nJ = cJ(110),
      WJ = cJ(5685),
      PJ = cJ(43006),
      xJ = cJ(5680),
      FJ = cJ(42664),
      iJ = cJ(42576),
      hJ = cJ(42741),
      SJ = cJ(4010),
      RJ = cJ(5310),
      CJ = cJ(35322);
    const tJ = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class gJ {
      constructor(JJ) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = JJ
      }
      line(JJ, ZJ) {
        const cJ = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === JJ || JJ === this.noted || ZJ - this.atMs < cJ ? null : (this.noted = JJ, this.lines++, this.atMs = ZJ, `${this.label}: ${JJ}`)
      }
    }
    class pJ {
      constructor() {
        this.failuresLogged = 0, this.heldLogged = !1, this.links = new gJ("gl links"), this.programUse = new gJ("gl programs")
      }
      failures(JJ) {
        const ZJ = JJ ? JJ.split(" ") : [],
          cJ = ZJ.slice(this.failuresLogged).map((JJ => {
            var ZJ;
            const [cJ, eJ] = JJ.split(":"), sJ = null !== (ZJ = tJ.get(cJ.slice(-1))) && void 0 !== ZJ ? ZJ : "";
            return `gl link failed: program row ${parseInt(cJ)}${sJ}, read ${eJ} ms after issue`
          }));
        return this.failuresLogged = ZJ.length, cJ
      }
      heldAtBackstop(JJ) {
        return this.heldLogged || void 0 === JJ ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${JJ}`)
      }
      summaryLines(JJ, ZJ, cJ, eJ) {
        const sJ = this.links.line(JJ, cJ);
        return [sJ && `${sJ}; tab ${(0,CJ.f)(eJ)}`, this.programUse.line(ZJ, cJ)].filter((JJ => null !== JJ))
      }
    }
    var qJ = cJ(5564);
    class jJ {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(JJ, ZJ, cJ) {
        if ("none" !== ZJ && (this.frames++, "paced" === ZJ && this.paced++, "drawn" === ZJ)) {
          if (this.drawn++, this.renderUs += cJ, this.renderUsMax = Math.max(this.renderUsMax, cJ), null !== this.lastDrawnMs) {
            const ZJ = JJ - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, ZJ), ZJ >= 50 && this.longGaps++
          }
          this.lastDrawnMs = JJ
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const JJ = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, JJ
      }
    }

    function IJ(JJ) {
      return (JJ / 1048576).toFixed(1)
    }
    class wJ {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(JJ) {
        return this.logged >= 20 || this.seen.has(JJ) ? (this.unlogged++, null) : (this.seen.add(JJ), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${JJ}` : JJ)
      }
      takeUnlogged() {
        const JJ = this.unlogged;
        return this.unlogged = 0, JJ
      }
    }

    function LJ(JJ) {
      (0, SJ.l)("renderlite", JJ)
    }
    class AJ {
      constructor(JJ) {
        this.frames = new jJ, this.events = new wJ, this.programLines = new pJ, this.compileSummary = new gJ("webgpu compiles"), this.hidden = new CJ.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.visibilityChanged = () => {
          const JJ = performance.now();
          this.hidden.changed(JJ), this.restartWindow(JJ)
        }, this.rh = () => {
          var JJ, ZJ;
          const cJ = this.session,
            sJ = (0, iJ.f)(),
            nJ = performance.now();
          var xJ;
          if (this.logLinks(nJ), this.logGrid(), null === cJ || cJ.isStopped || !0 !== (null === sJ || void 0 === sJ ? void 0 : sJ.isCoreRunning)) return null === (xJ = window.bloxdRenderDebug) || void 0 === xJ || delete xJ.meshMaterials, void this.restartWindow(nJ);
          if (document.hidden) return;
          if (nJ - this.windowStart < 2500) return;
          if (! function(JJ) {
              return JJ < 12 || (JJ - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const hJ = cJ.headerWord(WJ.H.GpuTimed),
            SJ = cJ.headerWord(WJ.H.GpuFrameUs),
            RJ = this.sampled === cJ ? {
              timed: hJ - this.gpuTimed >>> 0,
              us: SJ - this.gpuUs >>> 0
            } : null;
          this.sampled = cJ, this.gpuTimed = hJ, this.gpuUs = SJ;
          const CJ = null !== (JJ = null === (ZJ = (0, FJ.P)((0, eJ.D)())) || void 0 === ZJ ? void 0 : ZJ.MeJ()) && void 0 !== JJ ? JJ : 0;
          LJ(function(JJ, ZJ) {
            const cJ = ZJ.windowMs / 1e3,
              eJ = [`${Math.round(cJ)}s: ${JJ.drawn} drawn (${(JJ.drawn/cJ).toFixed(1)}/s), ${JJ.paced} paced, ${JJ.frames-JJ.drawn-JJ.paced} skipped`, `gap max ${Math.round(JJ.gapMaxMs)} ms, ${JJ.longGaps} over 50 ms`, `render cpu ${JJ.drawn?(JJ.renderUs/JJ.drawn/1e3).toFixed(2):"-"} ms mean, ${(JJ.renderUsMax/1e3).toFixed(1)} max`];
            null !== ZJ.gpu && eJ.push(`gpu ${ZJ.gpu.timed?(ZJ.gpu.us/ZJ.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${ZJ.gpu.timed} timed`);
            const sJ = ZJ.census;
            eJ.push(null === sJ ? "draws none yet" : `draws ${(0,PJ.d)(sJ)} (terrain ${sJ.terrainOpaque}+${sJ.terrainTransparent}, pack ${sJ.terrainPack}, meshes ${sJ.regular+sJ.thin+sJ.line+sJ.text} (${sJ.text} text, ${sJ.thin} thin, ${sJ.line} line), sky ${sJ.earthSky+sJ.skyMeshes}, particles ${sJ.particles})`), null !== sJ && sJ.ringCopiesMax > 0 && eJ.push(`frame rings ${sJ.ringCopiesMax} copies max, ${sJ.ringBusyWrites} busy writes so far`);
            const nJ = null === ZJ.gpuBytesBefore ? "" : ` (${ZJ.gpuBytes>=ZJ.gpuBytesBefore?"+":"-"}${IJ(Math.abs(ZJ.gpuBytes-ZJ.gpuBytesBefore))})`;
            return eJ.push(`gpu mem ${IJ(ZJ.gpuBytes)} MiB${nJ}`), eJ.push(`pending ${ZJ.pending}`, "terrain " + (ZJ.terrainDrawn ? "drawn" : "not drawn yet")), ZJ.eventsUnlogged > 0 && eJ.push(`${ZJ.eventsUnlogged} events unlogged`), eJ.join("; ")
          }(this.frames.take(), {
            windowMs: nJ - this.windowStart,
            gpu: RJ,
            census: (0, PJ.h)(sJ.api),
            gpuBytes: CJ,
            gpuBytesBefore: this.gpuBytes,
            pending: cJ.headerWord(WJ.H.RenderPending),
            terrainDrawn: 0 !== (cJ.headerWord(WJ.H.LoadSteps) & WJ.W.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const tJ = window.bloxdRenderDebug;
          void 0 !== (null === tJ || void 0 === tJ ? void 0 : tJ.meshMaterials) && (LJ(`mesh materials ${tJ.meshMaterials}`), delete tJ.meshMaterials), this.gpuBytes = CJ, this.windowStart = nJ
        }, LJ(`${(0,qJ.e)(JJ)}; client ${sJ.u.client} (${sJ.u.reason})`), setInterval(this.rh, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(JJ, ZJ, cJ) {
        var eJ;
        this.session !== JJ && (null === (eJ = window.bloxdRenderDebug) || void 0 === eJ || delete eJ.meshMaterials);
        this.session = JJ, this.frames.frame(ZJ, cJ, "drawn" === cJ ? JJ.headerWord(WJ.H.RenderUs) : 0)
      }
      coreErrors(JJ) {
        for (const {
            code: eJ,
            detail: sJ
          }
          of JJ) {
          var ZJ, cJ;
          if (eJ >= WJ.m.RenderDeviceLost && eJ <= WJ.m.RenderSerialLinks) this.event(`render error ${(0,xJ.ne)(eJ)}${null!==(ZJ=null===(cJ=(0,hJ.b)(eJ,sJ))||void 0===cJ?void 0:cJ.words)&&void 0!==ZJ?ZJ:""} (detail ${sJ})`)
        }
      }
      reload(JJ, ZJ, cJ, eJ) {
        this.event(`render reload: ${JJ?"webgpu":"gl"} ${cJ}, losses ${ZJ}${void 0===eJ?"":`: ${eJ}`}`)
      }
      glContextLost(JJ, ZJ, cJ) {
        const eJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.split(" "),
          sJ = 3 === (null === eJ || void 0 === eJ ? void 0 : eJ.length) ? `vertex arrays ${eJ[0]}, keyed draws peak ${eJ[1]} (sweep floor ${eJ[2]})` : "vertex arrays unnoted";
        this.event(`gl context lost ${JJ?"in game":"at home"}: ${sJ}, render distance ${null!==cJ&&void 0!==cJ?cJ:"none"}`)
      }
      crashed(JJ) {
        let {
          site: ZJ,
          error: cJ,
          header: eJ
        } = JJ;
        const sJ = null !== eJ && 0 !== eJ.lastError ? `, last error ${(0,xJ.ne)(eJ.lastError)} (detail ${eJ.lastErrorDetail})` : "",
          nJ = cJ instanceof Error ? `${cJ.name}: ${cJ.message}` : null === cJ || void 0 === cJ ? "" : String(cJ);
        this.event(`core stopped at ${ZJ}${sJ}${nJ&&`: ${nJ}`}`)
      }
      event(JJ) {
        const ZJ = this.events.admit(JJ);
        null !== ZJ && LJ(ZJ)
      }
      restartWindow(JJ) {
        this.frames.restart(), this.windowStart = JJ;
        const ZJ = this.session;
        null === ZJ || ZJ.isStopped ? this.sampled = null : (this.sampled = ZJ, this.gpuTimed = ZJ.headerWord(WJ.H.GpuTimed), this.gpuUs = ZJ.headerWord(WJ.H.GpuFrameUs))
      }
      logLinks(JJ) {
        const ZJ = window.bloxdRenderDebug;
        for (const sJ of this.programLines.failures(null === ZJ || void 0 === ZJ ? void 0 : ZJ.linkFailures)) this.event(sJ);
        const cJ = this.programLines.heldAtBackstop(null === ZJ || void 0 === ZJ ? void 0 : ZJ.heldAtBackstop);
        null !== cJ && LJ(cJ);
        for (const sJ of this.programLines.summaryLines(null === ZJ || void 0 === ZJ ? void 0 : ZJ.links, null === ZJ || void 0 === ZJ ? void 0 : ZJ.programUse, JJ, this.hidden.totals(JJ))) LJ(sJ);
        const eJ = this.compileSummary.line(null === ZJ || void 0 === ZJ ? void 0 : ZJ.compiles, JJ);
        null !== eJ && LJ(eJ), void 0 !== (null === ZJ || void 0 === ZJ ? void 0 : ZJ.prejoin) && ZJ.prejoin !== this.prejoinLogged && (this.prejoinLogged = ZJ.prejoin, LJ(`prejoin ${ZJ.prejoin}`))
      }
      logGrid() {
        var JJ;
        const ZJ = null === (JJ = window.bloxdRenderDebug) || void 0 === JJ ? void 0 : JJ.gridFaces;
        this.gridLogged || void 0 === ZJ || (this.gridLogged = !0, LJ(`gl1 grid ${ZJ}`))
      }
      logRenderer() {
        var JJ, ZJ;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const cJ = window.bloxdRenderDebug,
          eJ = (0, nJ.C)(),
          sJ = void 0 === (null === cJ || void 0 === cJ ? void 0 : cJ.parallelCompile) ? "" : `; parallel compile ${cJ.parallelCompile}`;
        LJ(`renderer gl ${eJ?`${eJ.vendor} / ${eJ.renderer}`:"(not read)"}; terrain fetch ${null!==(JJ=null===cJ||void 0===cJ?void 0:cJ.fetch)&&void 0!==JJ?JJ:"(not noted)"}${sJ}`), LJ(`renderer caps ${null!==(ZJ=null===cJ||void 0===cJ?void 0:cJ.caps)&&void 0!==ZJ?ZJ:"(not noted)"}`)
      }
    }
    let bJ = null;

    function EJ(JJ) {
      return (0, RJ.g)(), bJ ??= new AJ(JJ), bJ
    }
  },
  5564: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      if (null === JJ) return "backend: none picked (no renderer build)";
      const ZJ = JJ.adapter ? `${JJ.adapter.vendor}/${JJ.adapter.architecture}` : "none";
      return `backend ${JJ.backend}: reason ${JJ.reason}, source ${JJ.source}, adapter ${ZJ}`
    }
    cJ.d(ZJ, {
      e: () => eJ
    })
  },
  35322: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return `hidden ${JJ.changes} changes, ${Math.round(JJ.hiddenMs)} ms`
    }
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => eJ
    });
    class sJ {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(JJ) {
        this.changes++, document.hidden ? this.hiddenSinceMs = JJ : this.hiddenSinceMs >= 0 && (this.hiddenMs += JJ - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(JJ) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? JJ - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  43006: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      h: () => nJ,
      i: () => PJ
    });
    var eJ = cJ(42561),
      sJ = cJ(42576);

    function nJ(JJ) {
      if (JJ.queries.drawCensus() < eJ.Qb.BYTES) return null;
      const ZJ = JJ.memoryData(JJ.scratch(), eJ.Qb.BYTES, 4, "the draw census");
      return null === ZJ ? null : {
        terrainOpaque: eJ.Qb.terrainOpaque(ZJ, 0),
        terrainTransparent: eJ.Qb.terrainTransparent(ZJ, 0),
        terrainPack: eJ.Qb.terrainPack(ZJ, 0),
        earthSky: eJ.Qb.earthSky(ZJ, 0),
        skyMeshes: eJ.Qb.skyMeshes(ZJ, 0),
        regular: eJ.Qb.regular(ZJ, 0),
        thin: eJ.Qb.thin(ZJ, 0),
        line: eJ.Qb.line(ZJ, 0),
        text: eJ.Qb.text(ZJ, 0),
        particles: eJ.Qb.particles(ZJ, 0),
        terrainParts: eJ.Qb.terrainParts(ZJ, 0),
        terrainCompiling: eJ.Qb.terrainCompiling(ZJ, 0),
        ringCopiesMax: eJ.Qb.ringCopiesMax(ZJ, 0),
        ringBusyWrites: eJ.Qb.ringBusyWrites(ZJ, 0)
      }
    }

    function WJ(JJ) {
      const {
        terrainOpaque: ZJ,
        terrainTransparent: cJ,
        earthSky: eJ,
        skyMeshes: sJ,
        regular: nJ,
        thin: WJ,
        line: PJ,
        text: xJ,
        particles: FJ
      } = JJ;
      return ZJ + cJ + eJ + sJ + nJ + WJ + PJ + xJ + FJ
    }

    function PJ() {
      const JJ = (0, sJ.f)();
      return !0 === (null === JJ || void 0 === JJ ? void 0 : JJ.isCoreRunning) ? function(JJ) {
        const ZJ = nJ(JJ);
        if (null === ZJ) return [];
        const {
          terrainOpaque: cJ,
          terrainTransparent: eJ,
          terrainPack: sJ,
          earthSky: PJ,
          skyMeshes: xJ,
          regular: FJ,
          thin: iJ,
          line: hJ,
          text: SJ,
          particles: RJ
        } = ZJ;
        return [{
          label: "Drawn",
          value: `${WJ(ZJ)}`
        }, {
          label: "Terrain",
          value: `${cJ} opaque / ${eJ} transparent (${sJ} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${FJ} / ${iJ}`
        }, {
          label: "Text / Lines",
          value: `${SJ} / ${hJ}`
        }, {
          label: "Sky / Particles",
          value: `${PJ+xJ} / ${RJ}`
        }]
      }(JJ.api) : []
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);