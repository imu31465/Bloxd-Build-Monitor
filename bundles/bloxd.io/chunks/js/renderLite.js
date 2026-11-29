export const id = 58;
export const ids = [58];
export const modules = {
  55046: (XX, RX, CX) => {
    CX.d(RX, {
      startRenderLite: () => ZX
    });
    var fX = CX(2471),
      aX = CX(710),
      nX = CX(139),
      AX = CX(5538),
      oX = CX(43041),
      iX = CX(5536),
      LX = CX(42683),
      cX = CX(42566),
      dX = CX(42759),
      hX = CX(3947),
      PX = CX(5214),
      GX = CX(35351);
    const NX = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class eX {
      constructor(XX) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = XX
      }
      line(XX, RX) {
        const CX = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === XX || XX === this.noted || RX - this.atMs < CX ? null : (this.noted = XX, this.lines++, this.atMs = RX, `${this.label}: ${XX}`)
      }
    }
    class bX {
      constructor() {
        this.failuresLogged = 0, this.heldLogged = !1, this.links = new eX("gl links"), this.programUse = new eX("gl programs")
      }
      failures(XX) {
        const RX = XX ? XX.split(" ") : [],
          CX = RX.slice(this.failuresLogged).map((XX => {
            var RX;
            const [CX, fX] = XX.split(":"), aX = null !== (RX = NX.get(CX.slice(-1))) && void 0 !== RX ? RX : "";
            return `gl link failed: program row ${parseInt(CX)}${aX}, read ${fX} ms after issue`
          }));
        return this.failuresLogged = RX.length, CX
      }
      heldAtBackstop(XX) {
        return this.heldLogged || void 0 === XX ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${XX}`)
      }
      summaryLines(XX, RX, CX, fX) {
        const aX = this.links.line(XX, CX);
        return [aX && `${aX}; tab ${(0,GX.i)(fX)}`, this.programUse.line(RX, CX)].filter((XX => null !== XX))
      }
    }
    var QX = CX(5444);
    class TX {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(XX, RX, CX) {
        if ("none" !== RX && (this.frames++, "paced" === RX && this.paced++, "drawn" === RX)) {
          if (this.drawn++, this.renderUs += CX, this.renderUsMax = Math.max(this.renderUsMax, CX), null !== this.lastDrawnMs) {
            const RX = XX - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, RX), RX >= 50 && this.longGaps++
          }
          this.lastDrawnMs = XX
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const XX = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, XX
      }
    }

    function uX(XX) {
      return (XX / 1048576).toFixed(1)
    }
    class jX {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(XX) {
        return this.logged >= 20 || this.seen.has(XX) ? (this.unlogged++, null) : (this.seen.add(XX), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${XX}` : XX)
      }
      takeUnlogged() {
        const XX = this.unlogged;
        return this.unlogged = 0, XX
      }
    }

    function SX(XX) {
      (0, hX.n)("renderlite", XX)
    }
    class zX {
      constructor(XX) {
        this.frames = new TX, this.events = new jX, this.programLines = new bX, this.compileSummary = new eX("webgpu compiles"), this.hidden = new GX.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.visibilityChanged = () => {
          const XX = performance.now();
          this.hidden.changed(XX), this.restartWindow(XX)
        }, this.Id = () => {
          var XX, RX;
          const CX = this.session,
            aX = (0, cX.h)(),
            nX = performance.now();
          var iX;
          if (this.logLinks(nX), this.logGrid(), null === CX || CX.isStopped || !0 !== (null === aX || void 0 === aX ? void 0 : aX.isCoreRunning)) return null === (iX = window.bloxdRenderDebug) || void 0 === iX || delete iX.meshMaterials, void this.restartWindow(nX);
          if (document.hidden) return;
          if (nX - this.windowStart < 2500) return;
          if (! function(XX) {
              return XX < 12 || (XX - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const dX = CX.headerWord(AX.M.GpuTimed),
            hX = CX.headerWord(AX.M.GpuFrameUs),
            PX = this.sampled === CX ? {
              timed: dX - this.gpuTimed >>> 0,
              us: hX - this.gpuUs >>> 0
            } : null;
          this.sampled = CX, this.gpuTimed = dX, this.gpuUs = hX;
          const GX = null !== (XX = null === (RX = (0, LX.N)((0, fX.D)())) || void 0 === RX ? void 0 : RX.efX()) && void 0 !== XX ? XX : 0;
          SX(function(XX, RX) {
            const CX = RX.windowMs / 1e3,
              fX = [`${Math.round(CX)}s: ${XX.drawn} drawn (${(XX.drawn/CX).toFixed(1)}/s), ${XX.paced} paced, ${XX.frames-XX.drawn-XX.paced} skipped`, `gap max ${Math.round(XX.gapMaxMs)} ms, ${XX.longGaps} over 50 ms`, `render cpu ${XX.drawn?(XX.renderUs/XX.drawn/1e3).toFixed(2):"-"} ms mean, ${(XX.renderUsMax/1e3).toFixed(1)} max`];
            null !== RX.gpu && fX.push(`gpu ${RX.gpu.timed?(RX.gpu.us/RX.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${RX.gpu.timed} timed`);
            const aX = RX.census;
            fX.push(null === aX ? "draws none yet" : `draws ${(0,oX.b)(aX)} (terrain ${aX.terrainOpaque}+${aX.terrainTransparent}, pack ${aX.terrainPack}, meshes ${aX.regular+aX.thin+aX.line+aX.text} (${aX.text} text, ${aX.thin} thin, ${aX.line} line), sky ${aX.earthSky+aX.skyMeshes}, particles ${aX.particles})`), null !== aX && aX.ringCopiesMax > 0 && fX.push(`frame rings ${aX.ringCopiesMax} copies max, ${aX.ringBusyWrites} busy writes so far`);
            const nX = null === RX.gpuBytesBefore ? "" : ` (${RX.gpuBytes>=RX.gpuBytesBefore?"+":"-"}${uX(Math.abs(RX.gpuBytes-RX.gpuBytesBefore))})`;
            return fX.push(`gpu mem ${uX(RX.gpuBytes)} MiB${nX}`), fX.push(`pending ${RX.pending}`, "terrain " + (RX.terrainDrawn ? "drawn" : "not drawn yet")), RX.eventsUnlogged > 0 && fX.push(`${RX.eventsUnlogged} events unlogged`), fX.join("; ")
          }(this.frames.take(), {
            windowMs: nX - this.windowStart,
            gpu: PX,
            census: (0, oX.c)(aX.api),
            gpuBytes: GX,
            gpuBytesBefore: this.gpuBytes,
            pending: CX.headerWord(AX.M.RenderPending),
            terrainDrawn: 0 !== (CX.headerWord(AX.M.LoadSteps) & AX.bb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const NX = window.bloxdRenderDebug;
          void 0 !== (null === NX || void 0 === NX ? void 0 : NX.meshMaterials) && (SX(`mesh materials ${NX.meshMaterials}`), delete NX.meshMaterials), this.gpuBytes = GX, this.windowStart = nX
        }, SX(`${(0,QX.e)(XX)}; client ${aX.x.client} (${aX.x.reason})`), setInterval(this.Id, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(XX, RX, CX) {
        var fX;
        this.session !== XX && (null === (fX = window.bloxdRenderDebug) || void 0 === fX || delete fX.meshMaterials);
        this.session = XX, this.frames.frame(RX, CX, "drawn" === CX ? XX.headerWord(AX.M.RenderUs) : 0)
      }
      coreErrors(XX) {
        for (const {
            code: fX,
            detail: aX
          }
          of XX) {
          var RX, CX;
          if (fX >= AX.o.RenderDeviceLost && fX <= AX.o.RenderSerialLinks) this.event(`render error ${(0,iX.Zd)(fX)}${null!==(RX=null===(CX=(0,dX.b)(fX,aX))||void 0===CX?void 0:CX.words)&&void 0!==RX?RX:""} (detail ${aX})`)
        }
      }
      reload(XX, RX, CX, fX) {
        this.event(`render reload: ${XX?"webgpu":"gl"} ${CX}, losses ${RX}${void 0===fX?"":`: ${fX}`}`)
      }
      glContextLost(XX, RX, CX) {
        const fX = null === RX || void 0 === RX ? void 0 : RX.split(" "),
          aX = 3 === (null === fX || void 0 === fX ? void 0 : fX.length) ? `vertex arrays ${fX[0]}, keyed draws peak ${fX[1]} (sweep floor ${fX[2]})` : "vertex arrays unnoted";
        this.event(`gl context lost ${XX?"in game":"at home"}: ${aX}, render distance ${null!==CX&&void 0!==CX?CX:"none"}`)
      }
      crashed(XX) {
        let {
          site: RX,
          error: CX,
          header: fX
        } = XX;
        const aX = null !== fX && 0 !== fX.lastError ? `, last error ${(0,iX.Zd)(fX.lastError)} (detail ${fX.lastErrorDetail})` : "",
          nX = CX instanceof Error ? `${CX.name}: ${CX.message}` : null === CX || void 0 === CX ? "" : String(CX);
        this.event(`core stopped at ${RX}${aX}${nX&&`: ${nX}`}`)
      }
      event(XX) {
        const RX = this.events.admit(XX);
        null !== RX && SX(RX)
      }
      restartWindow(XX) {
        this.frames.restart(), this.windowStart = XX;
        const RX = this.session;
        null === RX || RX.isStopped ? this.sampled = null : (this.sampled = RX, this.gpuTimed = RX.headerWord(AX.M.GpuTimed), this.gpuUs = RX.headerWord(AX.M.GpuFrameUs))
      }
      logLinks(XX) {
        const RX = window.bloxdRenderDebug;
        for (const aX of this.programLines.failures(null === RX || void 0 === RX ? void 0 : RX.linkFailures)) this.event(aX);
        const CX = this.programLines.heldAtBackstop(null === RX || void 0 === RX ? void 0 : RX.heldAtBackstop);
        null !== CX && SX(CX);
        for (const aX of this.programLines.summaryLines(null === RX || void 0 === RX ? void 0 : RX.links, null === RX || void 0 === RX ? void 0 : RX.programUse, XX, this.hidden.totals(XX))) SX(aX);
        const fX = this.compileSummary.line(null === RX || void 0 === RX ? void 0 : RX.compiles, XX);
        null !== fX && SX(fX), void 0 !== (null === RX || void 0 === RX ? void 0 : RX.prejoin) && RX.prejoin !== this.prejoinLogged && (this.prejoinLogged = RX.prejoin, SX(`prejoin ${RX.prejoin}`))
      }
      logGrid() {
        var XX;
        const RX = null === (XX = window.bloxdRenderDebug) || void 0 === XX ? void 0 : XX.gridFaces;
        this.gridLogged || void 0 === RX || (this.gridLogged = !0, SX(`gl1 grid ${RX}`))
      }
      logRenderer() {
        var XX, RX;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const CX = window.bloxdRenderDebug,
          fX = (0, nX.y)(),
          aX = void 0 === (null === CX || void 0 === CX ? void 0 : CX.parallelCompile) ? "" : `; parallel compile ${CX.parallelCompile}`;
        SX(`renderer gl ${fX?`${fX.vendor} / ${fX.renderer}`:"(not read)"}; terrain fetch ${null!==(XX=null===CX||void 0===CX?void 0:CX.fetch)&&void 0!==XX?XX:"(not noted)"}${aX}`), SX(`renderer caps ${null!==(RX=null===CX||void 0===CX?void 0:CX.caps)&&void 0!==RX?RX:"(not noted)"}`)
      }
    }
    let WX = null;

    function ZX(XX) {
      return (0, PX.d)(), WX ??= new zX(XX), WX
    }
  },
  5444: (XX, RX, CX) => {
    function fX(XX) {
      if (null === XX) return "backend: none picked (no renderer build)";
      const RX = XX.adapter ? `${XX.adapter.vendor}/${XX.adapter.architecture}` : "none";
      return `backend ${XX.backend}: reason ${XX.reason}, source ${XX.source}, adapter ${RX}`
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  35351: (XX, RX, CX) => {
    function fX(XX) {
      return `hidden ${XX.changes} changes, ${Math.round(XX.hiddenMs)} ms`
    }
    CX.d(RX, {
      e: () => aX,
      i: () => fX
    });
    class aX {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(XX) {
        this.changes++, document.hidden ? this.hiddenSinceMs = XX : this.hiddenSinceMs >= 0 && (this.hiddenMs += XX - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(XX) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? XX - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  43041: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX,
      c: () => nX,
      d: () => oX
    });
    var fX = CX(42555),
      aX = CX(42566);

    function nX(XX) {
      if (XX.queries.drawCensus() < fX.Db.BYTES) return null;
      const RX = XX.memoryData(XX.scratch(), fX.Db.BYTES, 4, "the draw census");
      return null === RX ? null : {
        terrainOpaque: fX.Db.terrainOpaque(RX, 0),
        terrainTransparent: fX.Db.terrainTransparent(RX, 0),
        terrainPack: fX.Db.terrainPack(RX, 0),
        earthSky: fX.Db.earthSky(RX, 0),
        skyMeshes: fX.Db.skyMeshes(RX, 0),
        regular: fX.Db.regular(RX, 0),
        thin: fX.Db.thin(RX, 0),
        line: fX.Db.line(RX, 0),
        text: fX.Db.text(RX, 0),
        particles: fX.Db.particles(RX, 0),
        terrainParts: fX.Db.terrainParts(RX, 0),
        terrainCompiling: fX.Db.terrainCompiling(RX, 0),
        ringCopiesMax: fX.Db.ringCopiesMax(RX, 0),
        ringBusyWrites: fX.Db.ringBusyWrites(RX, 0)
      }
    }

    function AX(XX) {
      const {
        terrainOpaque: RX,
        terrainTransparent: CX,
        earthSky: fX,
        skyMeshes: aX,
        regular: nX,
        thin: AX,
        line: oX,
        text: iX,
        particles: LX
      } = XX;
      return RX + CX + fX + aX + nX + AX + oX + iX + LX
    }

    function oX() {
      const XX = (0, aX.h)();
      return !0 === (null === XX || void 0 === XX ? void 0 : XX.isCoreRunning) ? function(XX) {
        const RX = nX(XX);
        if (null === RX) return [];
        const {
          terrainOpaque: CX,
          terrainTransparent: fX,
          terrainPack: aX,
          earthSky: oX,
          skyMeshes: iX,
          regular: LX,
          thin: cX,
          line: dX,
          text: hX,
          particles: PX
        } = RX;
        return [{
          label: "Drawn",
          value: `${AX(RX)}`
        }, {
          label: "Terrain",
          value: `${CX} opaque / ${fX} transparent (${aX} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${LX} / ${cX}`
        }, {
          label: "Text / Lines",
          value: `${hX} / ${dX}`
        }, {
          label: "Sky / Particles",
          value: `${oX+iX} / ${PX}`
        }]
      }(XX.api) : []
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);