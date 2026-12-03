export const id = 64;
export const ids = [64];
export const modules = {
  57464: (II, RI, sI) => {
    sI.d(RI, {
      startRenderLite: () => ZI
    });
    var WI = sI(2868),
      QI = sI(777),
      TI = sI(4689),
      eI = sI(155),
      gI = sI(6453),
      MI = sI(44483),
      OI = sI(6446),
      lI = sI(39124),
      AI = sI(39247),
      cI = sI(39200),
      zI = sI(4371),
      JI = sI(6011),
      qI = sI(36436);
    const XI = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class wI {
      constructor(II) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = II
      }
      line(II, RI) {
        const sI = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === II || II === this.noted || RI - this.atMs < sI ? null : (this.noted = II, this.lines++, this.atMs = RI, `${this.label}: ${II}`)
      }
    }
    class EI {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new wI("gl links"), this.programUse = new wI("gl programs")
      }
      linkLines(II) {
        if (!II) return [];
        const [RI, ...sI] = II.split("\n"), WI = Number(RI), QI = WI - this.linkLinesLogged, TI = sI.slice(Math.max(0, -QI));
        return this.linkLinesLogged = WI + sI.length, QI > 0 ? [`gl link lines: ${QI} not logged`, ...TI] : TI
      }
      failures(II) {
        const RI = II ? II.split(" ") : [],
          sI = RI.slice(this.failuresLogged).map((II => {
            var RI;
            const [sI, WI] = II.split(":"), QI = null !== (RI = XI.get(sI.slice(-1))) && void 0 !== RI ? RI : "";
            return `gl link failed: program row ${parseInt(sI)}${QI}, read ${WI} ms after issue`
          }));
        return this.failuresLogged = RI.length, sI
      }
      heldAtBackstop(II) {
        return this.heldLogged || void 0 === II ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${II}`)
      }
      summaryLines(II, RI, sI, WI) {
        const QI = this.links.line(II, sI);
        return [QI && `${QI}; tab ${(0,qI.d)(WI)}`, this.programUse.line(RI, sI)].filter((II => null !== II))
      }
    }
    var kI = sI(6289);
    class bI {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(II, RI, sI) {
        if ("none" !== RI && (this.frames++, "paced" === RI && this.paced++, "drawn" === RI)) {
          if (this.drawn++, this.renderUs += sI, this.renderUsMax = Math.max(this.renderUsMax, sI), null !== this.lastDrawnMs) {
            const RI = II - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, RI), RI >= 50 && this.longGaps++
          }
          this.lastDrawnMs = II
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const II = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, II
      }
    }

    function xI(II) {
      return (II / 1048576).toFixed(1)
    }

    function SI(II, RI) {
      const sI = II / RI;
      return sI >= 10 ? `${Math.round(sI)}` : sI.toFixed(1).replace(/\.0$/, "")
    }

    function HI(II, RI) {
      return `${(II/RI/1024).toFixed(1)} KiB`
    }
    const pI = [
        ["glDraws", "draws"],
        ["glBufferBinds", "bindBuffer"],
        ["glRangeBinds", "bindBufferRange"],
        ["glAttributes", "vertex arrays and attribs"],
        ["glUniforms", "uniforms"],
        ["glBufferWrites", "bufferSubData", "glBufferBytes"],
        ["glTextureUploads", "texture uploads", "glTextureBytes"],
        ["glPrograms", "useProgram"],
        ["glTextureBinds", "texture binds"]
      ],
      vI = 2 ** 31;

    function KI(II, RI) {
      const sI = RI.windowMs / 1e3,
        WI = [`${Math.round(sI)}s: ${II.drawn} drawn (${(II.drawn/sI).toFixed(1)}/s), ${II.paced} paced, ${II.frames-II.drawn-II.paced} skipped`, `gap max ${Math.round(II.gapMaxMs)} ms, ${II.longGaps} over 50 ms`, `render cpu ${II.drawn?(II.renderUs/II.drawn/1e3).toFixed(2):"-"} ms mean, ${(II.renderUsMax/1e3).toFixed(1)} max`];
      null !== RI.gpu && WI.push(`gpu ${RI.gpu.timed?(RI.gpu.us/RI.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${RI.gpu.timed} timed`);
      const QI = RI.census;
      WI.push(null === QI ? "draws none yet" : `draws ${(0,MI.c)(QI)} (terrain ${QI.terrainOpaque}+${QI.terrainTransparent}, pack ${QI.terrainPack}, meshes ${QI.regular+QI.thin+QI.line+QI.text} (${QI.text} text, ${QI.thin} thin, ${QI.line} line), sky ${QI.earthSky+QI.skyMeshes}, particles ${QI.particles})`), null !== QI && QI.ringCopiesMax > 0 && WI.push(`frame rings ${QI.ringCopiesMax} copies max, ${QI.ringBusyWrites} busy writes so far`);
      const TI = null !== QI && null !== RI.censusBefore ? function(II, RI, sI) {
        const WI = sI => RI[sI] - II[sI] >>> 0,
          QI = WI("glCalls");
        if (sI <= 0 || 0 === QI || QI >= vI) return null;
        let TI = QI;
        const eI = [];
        for (const [gI, MI, OI] of pI) {
          const II = WI(gI),
            RI = void 0 === OI ? 0 : WI(OI);
          if (TI -= II, TI < 0 || RI >= vI) return null;
          eI.push(`${MI} ${SI(II,sI)}${void 0===OI?"":` of ${HI(RI,sI)}`}`)
        }
        return `gl calls ${SI(QI,sI)} a drawn frame (${eI.join(", ")}, other ${SI(TI,sI)})`
      }(RI.censusBefore, QI, II.drawn) : null;
      null !== TI && WI.push(TI);
      const eI = null === RI.gpuBytesBefore ? "" : ` (${RI.gpuBytes>=RI.gpuBytesBefore?"+":"-"}${xI(Math.abs(RI.gpuBytes-RI.gpuBytesBefore))})`;
      return WI.push(`gpu mem ${xI(RI.gpuBytes)} MiB${eI}`), WI.push(`pending ${RI.pending}`, "terrain " + (RI.terrainDrawn ? "drawn" : "not drawn yet")), RI.eventsUnlogged > 0 && WI.push(`${RI.eventsUnlogged} events unlogged`), WI.join("; ")
    }
    class rI {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(II) {
        return this.logged >= 20 || this.seen.has(II) ? (this.unlogged++, null) : (this.seen.add(II), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${II}` : II)
      }
      takeUnlogged() {
        const II = this.unlogged;
        return this.unlogged = 0, II
      }
    }

    function dI(II) {
      (0, zI.o)("renderlite", II)
    }
    class jI {
      constructor(II) {
        this.frames = new bI, this.events = new rI, this.programLines = new EI, this.compileSummary = new wI("webgpu compiles"), this.hidden = new qI.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const II = performance.now();
          this.hidden.changed(II), this.restartWindow(II)
        }, this.nA = () => {
          var II, RI;
          const sI = this.session,
            QI = (0, AI.k)(),
            TI = performance.now();
          var eI;
          if (this.logLinks(TI), this.logGrid(), null === sI || sI.isStopped || !0 !== (null === QI || void 0 === QI ? void 0 : QI.isCoreRunning)) return null === (eI = window.bloxdRenderDebug) || void 0 === eI || delete eI.meshMaterials, void this.restartWindow(TI);
          if (document.hidden) return;
          if (TI - this.windowStart < 2500) return;
          if (! function(II) {
              return II < 12 || (II - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const OI = sI.headerWord(gI.I.GpuTimed),
            cI = sI.headerWord(gI.I.GpuFrameUs),
            zI = this.sampled === sI ? {
              timed: OI - this.gpuTimed >>> 0,
              us: cI - this.gpuUs >>> 0
            } : null,
            JI = (0, MI.f)(QI.api),
            qI = this.sampled === sI ? this.censusAtStart : null;
          this.censusAtStart = JI, this.sampled = sI, this.gpuTimed = OI, this.gpuUs = cI;
          const XI = null !== (II = null === (RI = (0, lI.S)((0, WI.t)())) || void 0 === RI ? void 0 : RI.PTI()) && void 0 !== II ? II : 0;
          dI(KI(this.frames.take(), {
            windowMs: TI - this.windowStart,
            gpu: zI,
            census: JI,
            censusBefore: qI,
            gpuBytes: XI,
            gpuBytesBefore: this.gpuBytes,
            pending: sI.headerWord(gI.I.RenderPending),
            terrainDrawn: 0 !== (sI.headerWord(gI.I.LoadSteps) & gI.W.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const wI = window.bloxdRenderDebug;
          void 0 !== (null === wI || void 0 === wI ? void 0 : wI.meshMaterials) && (dI(`mesh materials ${wI.meshMaterials}`), delete wI.meshMaterials), this.gpuBytes = XI, this.windowStart = TI
        }, this.webGpu = "webgpu" === (null === II || void 0 === II ? void 0 : II.backend), dI(`${(0,kI.b)(II)}; client ${QI.v.client} (${QI.v.reason})`), setInterval(this.nA, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(II, RI, sI) {
        var WI;
        this.session !== II && (null === (WI = window.bloxdRenderDebug) || void 0 === WI || delete WI.meshMaterials);
        this.session = II, this.frames.frame(RI, sI, "drawn" === sI ? II.headerWord(gI.I.RenderUs) : 0)
      }
      coreErrors(II) {
        for (const {
            code: WI,
            detail: QI
          }
          of II) {
          var RI, sI;
          if (WI >= gI.k.RenderDeviceLost && WI <= gI.k.RenderSerialLinks) this.event(`render error ${(0,OI.qe)(WI)}${null!==(RI=null===(sI=(0,cI.b)(WI,QI))||void 0===sI?void 0:sI.words)&&void 0!==RI?RI:""} (detail ${QI})`)
        }
      }
      reload(II, RI, sI, WI) {
        this.censusAtStart = null, this.event(`render reload: ${II?"webgpu":"gl"} ${sI}, losses ${RI}${void 0===WI?"":`: ${WI}`}`)
      }
      glContextLost(II, RI, sI) {
        const WI = null === RI || void 0 === RI ? void 0 : RI.split(" "),
          QI = 3 === (null === WI || void 0 === WI ? void 0 : WI.length) ? `vertex arrays ${WI[0]}, keyed draws peak ${WI[1]} (sweep floor ${WI[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${II?"in game":"at home"}: ${QI}, render distance ${null!==sI&&void 0!==sI?sI:"none"}`)
      }
      crashed(II) {
        let {
          site: RI,
          error: sI,
          header: WI
        } = II;
        const QI = null !== WI && 0 !== WI.lastError ? `, last error ${(0,OI.qe)(WI.lastError)} (detail ${WI.lastErrorDetail})` : "",
          TI = sI instanceof Error ? `${sI.name}: ${sI.message}` : null === sI || void 0 === sI ? "" : String(sI);
        this.event(`core stopped at ${RI}${QI}${TI&&`: ${TI}`}`)
      }
      event(II) {
        const RI = this.events.admit(II);
        null !== RI && dI(RI)
      }
      restartWindow(II) {
        this.frames.restart(), this.windowStart = II;
        const RI = this.session,
          sI = (0, AI.k)();
        this.censusAtStart = null === RI || RI.isStopped || !0 !== (null === sI || void 0 === sI ? void 0 : sI.isCoreRunning) ? null : (0, MI.f)(sI.api), null === RI || RI.isStopped ? this.sampled = null : (this.sampled = RI, this.gpuTimed = RI.headerWord(gI.I.GpuTimed), this.gpuUs = RI.headerWord(gI.I.GpuFrameUs))
      }
      logLinks(II) {
        const RI = window.bloxdRenderDebug;
        for (const QI of this.programLines.failures(null === RI || void 0 === RI ? void 0 : RI.linkFailures)) this.event(QI);
        for (const QI of this.programLines.linkLines(null === RI || void 0 === RI ? void 0 : RI.linkLines)) dI(QI);
        const sI = this.programLines.heldAtBackstop(null === RI || void 0 === RI ? void 0 : RI.heldAtBackstop);
        null !== sI && dI(sI);
        for (const QI of this.programLines.summaryLines(null === RI || void 0 === RI ? void 0 : RI.links, null === RI || void 0 === RI ? void 0 : RI.programUse, II, this.hidden.totals(II))) dI(QI);
        const WI = this.compileSummary.line(null === RI || void 0 === RI ? void 0 : RI.compiles, II);
        if (null !== WI && dI(WI), void 0 !== (null === RI || void 0 === RI ? void 0 : RI.prejoin) && RI.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = RI.prejoin;
          const II = (0, TI.l)();
          dI(`prejoin ${RI.prejoin}${null===II?"":`; ${II}`}`)
        }
      }
      logGrid() {
        var II;
        const RI = null === (II = window.bloxdRenderDebug) || void 0 === II ? void 0 : II.gridFaces;
        this.gridLogged || void 0 === RI || (this.gridLogged = !0, dI(`gl1 grid ${RI}`))
      }
      logRenderer() {
        var II, RI;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const sI = window.bloxdRenderDebug,
          WI = (0, eI.u)(),
          QI = void 0 === (null === sI || void 0 === sI ? void 0 : sI.parallelCompile) ? "" : `; parallel compile ${sI.parallelCompile}`;
        dI(`renderer gl ${WI?`${WI.vendor} / ${WI.renderer}`:"(not read)"}; terrain fetch ${null!==(II=null===sI||void 0===sI?void 0:sI.fetch)&&void 0!==II?II:"(not noted)"}${QI}`), dI(`renderer caps ${null!==(RI=null===sI||void 0===sI?void 0:sI.caps)&&void 0!==RI?RI:"(not noted)"}`), (0, TI.h)(this.webGpu) && dI("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let nI = null;

    function ZI(II) {
      return (0, JI.h)(), nI ??= new jI(II), nI
    }
  },
  6289: (II, RI, sI) => {
    function WI(II) {
      if (null === II) return "backend: none picked (no renderer build)";
      const RI = II.adapter ? `${II.adapter.vendor}/${II.adapter.architecture}` : "none";
      return `backend ${II.backend}: reason ${II.reason}, source ${II.source}, adapter ${RI}`
    }
    sI.d(RI, {
      b: () => WI
    })
  },
  36436: (II, RI, sI) => {
    function WI(II) {
      return `hidden ${II.changes} changes, ${Math.round(II.hiddenMs)} ms`
    }
    sI.d(RI, {
      b: () => QI,
      d: () => WI
    });
    class QI {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(II) {
        this.changes++, document.hidden ? this.hiddenSinceMs = II : this.hiddenSinceMs >= 0 && (this.hiddenMs += II - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(II) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? II - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44483: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      f: () => TI,
      h: () => gI
    });
    var WI = sI(44198),
      QI = sI(39247);

    function TI(II) {
      if (II.queries.drawCensus() < WI.mb.BYTES) return null;
      const RI = II.memoryData(II.scratch(), WI.mb.BYTES, 4, "the draw census");
      return null === RI ? null : {
        terrainOpaque: WI.mb.terrainOpaque(RI, 0),
        terrainTransparent: WI.mb.terrainTransparent(RI, 0),
        terrainPack: WI.mb.terrainPack(RI, 0),
        earthSky: WI.mb.earthSky(RI, 0),
        skyMeshes: WI.mb.skyMeshes(RI, 0),
        regular: WI.mb.regular(RI, 0),
        thin: WI.mb.thin(RI, 0),
        line: WI.mb.line(RI, 0),
        text: WI.mb.text(RI, 0),
        particles: WI.mb.particles(RI, 0),
        terrainParts: WI.mb.terrainParts(RI, 0),
        terrainCompiling: WI.mb.terrainCompiling(RI, 0),
        ringCopiesMax: WI.mb.ringCopiesMax(RI, 0),
        ringBusyWrites: WI.mb.ringBusyWrites(RI, 0),
        glCalls: WI.mb.glCalls(RI, 0),
        glDraws: WI.mb.glDraws(RI, 0),
        glBufferBinds: WI.mb.glBufferBinds(RI, 0),
        glRangeBinds: WI.mb.glRangeBinds(RI, 0),
        glAttributes: WI.mb.glAttributes(RI, 0),
        glUniforms: WI.mb.glUniforms(RI, 0),
        glBufferWrites: WI.mb.glBufferWrites(RI, 0),
        glBufferBytes: WI.mb.glBufferBytes(RI, 0),
        glTextureUploads: WI.mb.glTextureUploads(RI, 0),
        glTextureBytes: WI.mb.glTextureBytes(RI, 0),
        glPrograms: WI.mb.glPrograms(RI, 0),
        glTextureBinds: WI.mb.glTextureBinds(RI, 0)
      }
    }

    function eI(II) {
      const {
        terrainOpaque: RI,
        terrainTransparent: sI,
        earthSky: WI,
        skyMeshes: QI,
        regular: TI,
        thin: eI,
        line: gI,
        text: MI,
        particles: OI
      } = II;
      return RI + sI + WI + QI + TI + eI + gI + MI + OI
    }

    function gI() {
      const II = (0, QI.k)();
      return !0 === (null === II || void 0 === II ? void 0 : II.isCoreRunning) ? function(II) {
        const RI = TI(II);
        if (null === RI) return [];
        const {
          terrainOpaque: sI,
          terrainTransparent: WI,
          terrainPack: QI,
          earthSky: gI,
          skyMeshes: MI,
          regular: OI,
          thin: lI,
          line: AI,
          text: cI,
          particles: zI
        } = RI;
        return [{
          label: "Drawn",
          value: `${eI(RI)}`
        }, {
          label: "Terrain",
          value: `${sI} opaque / ${WI} transparent (${QI} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${OI} / ${lI}`
        }, {
          label: "Text / Lines",
          value: `${cI} / ${AI}`
        }, {
          label: "Sky / Particles",
          value: `${gI+MI} / ${zI}`
        }]
      }(II.api) : []
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);