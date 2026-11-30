export const id = 59;
export const ids = [59];
export const modules = {
  55446: (CC, DC, lC) => {
    lC.d(DC, {
      startRenderLite: () => TC
    });
    var oC = lC(2567),
      aC = lC(728),
      PC = lC(4224),
      AC = lC(152),
      KC = lC(5932),
      LC = lC(43380),
      vC = lC(5928),
      bC = lC(38188),
      cC = lC(38313),
      hC = lC(38271),
      kC = lC(4101),
      QC = lC(5569),
      rC = lC(35681);
    const yC = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class iC {
      constructor(CC) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = CC
      }
      line(CC, DC) {
        const lC = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === CC || CC === this.noted || DC - this.atMs < lC ? null : (this.noted = CC, this.lines++, this.atMs = DC, `${this.label}: ${CC}`)
      }
    }
    class XC {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new iC("gl links"), this.programUse = new iC("gl programs")
      }
      linkLines(CC) {
        if (!CC) return [];
        const [DC, ...lC] = CC.split("\n"), oC = Number(DC), aC = oC - this.linkLinesLogged, PC = lC.slice(Math.max(0, -aC));
        return this.linkLinesLogged = oC + lC.length, aC > 0 ? [`gl link lines: ${aC} not logged`, ...PC] : PC
      }
      failures(CC) {
        const DC = CC ? CC.split(" ") : [],
          lC = DC.slice(this.failuresLogged).map((CC => {
            var DC;
            const [lC, oC] = CC.split(":"), aC = null !== (DC = yC.get(lC.slice(-1))) && void 0 !== DC ? DC : "";
            return `gl link failed: program row ${parseInt(lC)}${aC}, read ${oC} ms after issue`
          }));
        return this.failuresLogged = DC.length, lC
      }
      heldAtBackstop(CC) {
        return this.heldLogged || void 0 === CC ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${CC}`)
      }
      summaryLines(CC, DC, lC, oC) {
        const aC = this.links.line(CC, lC);
        return [aC && `${aC}; tab ${(0,rC.f)(oC)}`, this.programUse.line(DC, lC)].filter((CC => null !== CC))
      }
    }
    var RC = lC(5805);
    class EC {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(CC, DC, lC) {
        if ("none" !== DC && (this.frames++, "paced" === DC && this.paced++, "drawn" === DC)) {
          if (this.drawn++, this.renderUs += lC, this.renderUsMax = Math.max(this.renderUsMax, lC), null !== this.lastDrawnMs) {
            const DC = CC - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, DC), DC >= 50 && this.longGaps++
          }
          this.lastDrawnMs = CC
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const CC = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, CC
      }
    }

    function xC(CC) {
      return (CC / 1048576).toFixed(1)
    }

    function nC(CC, DC) {
      const lC = CC / DC;
      return lC >= 10 ? `${Math.round(lC)}` : lC.toFixed(1).replace(/\.0$/, "")
    }

    function wC(CC, DC) {
      return `${(CC/DC/1024).toFixed(1)} KiB`
    }
    const uC = [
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
      jC = 2 ** 31;

    function SC(CC, DC) {
      const lC = DC.windowMs / 1e3,
        oC = [`${Math.round(lC)}s: ${CC.drawn} drawn (${(CC.drawn/lC).toFixed(1)}/s), ${CC.paced} paced, ${CC.frames-CC.drawn-CC.paced} skipped`, `gap max ${Math.round(CC.gapMaxMs)} ms, ${CC.longGaps} over 50 ms`, `render cpu ${CC.drawn?(CC.renderUs/CC.drawn/1e3).toFixed(2):"-"} ms mean, ${(CC.renderUsMax/1e3).toFixed(1)} max`];
      null !== DC.gpu && oC.push(`gpu ${DC.gpu.timed?(DC.gpu.us/DC.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${DC.gpu.timed} timed`);
      const aC = DC.census;
      oC.push(null === aC ? "draws none yet" : `draws ${(0,LC.d)(aC)} (terrain ${aC.terrainOpaque}+${aC.terrainTransparent}, pack ${aC.terrainPack}, meshes ${aC.regular+aC.thin+aC.line+aC.text} (${aC.text} text, ${aC.thin} thin, ${aC.line} line), sky ${aC.earthSky+aC.skyMeshes}, particles ${aC.particles})`), null !== aC && aC.ringCopiesMax > 0 && oC.push(`frame rings ${aC.ringCopiesMax} copies max, ${aC.ringBusyWrites} busy writes so far`);
      const PC = null !== aC && null !== DC.censusBefore ? function(CC, DC, lC) {
        const oC = lC => DC[lC] - CC[lC] >>> 0,
          aC = oC("glCalls");
        if (lC <= 0 || 0 === aC || aC >= jC) return null;
        let PC = aC;
        const AC = [];
        for (const [KC, LC, vC] of uC) {
          const CC = oC(KC),
            DC = void 0 === vC ? 0 : oC(vC);
          if (PC -= CC, PC < 0 || DC >= jC) return null;
          AC.push(`${LC} ${nC(CC,lC)}${void 0===vC?"":` of ${wC(DC,lC)}`}`)
        }
        return `gl calls ${nC(aC,lC)} a drawn frame (${AC.join(", ")}, other ${nC(PC,lC)})`
      }(DC.censusBefore, aC, CC.drawn) : null;
      null !== PC && oC.push(PC);
      const AC = null === DC.gpuBytesBefore ? "" : ` (${DC.gpuBytes>=DC.gpuBytesBefore?"+":"-"}${xC(Math.abs(DC.gpuBytes-DC.gpuBytesBefore))})`;
      return oC.push(`gpu mem ${xC(DC.gpuBytes)} MiB${AC}`), oC.push(`pending ${DC.pending}`, "terrain " + (DC.terrainDrawn ? "drawn" : "not drawn yet")), DC.eventsUnlogged > 0 && oC.push(`${DC.eventsUnlogged} events unlogged`), oC.join("; ")
    }
    class BC {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(CC) {
        return this.logged >= 20 || this.seen.has(CC) ? (this.unlogged++, null) : (this.seen.add(CC), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${CC}` : CC)
      }
      takeUnlogged() {
        const CC = this.unlogged;
        return this.unlogged = 0, CC
      }
    }

    function sC(CC) {
      (0, kC.m)("renderlite", CC)
    }
    class ZC {
      constructor(CC) {
        this.frames = new EC, this.events = new BC, this.programLines = new XC, this.compileSummary = new iC("webgpu compiles"), this.hidden = new rC.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const CC = performance.now();
          this.hidden.changed(CC), this.restartWindow(CC)
        }, this.jc = () => {
          var CC, DC;
          const lC = this.session,
            aC = (0, cC.h)(),
            PC = performance.now();
          var AC;
          if (this.logLinks(PC), this.logGrid(), null === lC || lC.isStopped || !0 !== (null === aC || void 0 === aC ? void 0 : aC.isCoreRunning)) return null === (AC = window.bloxdRenderDebug) || void 0 === AC || delete AC.meshMaterials, void this.restartWindow(PC);
          if (document.hidden) return;
          if (PC - this.windowStart < 2500) return;
          if (! function(CC) {
              return CC < 12 || (CC - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const vC = lC.headerWord(KC.J.GpuTimed),
            hC = lC.headerWord(KC.J.GpuFrameUs),
            kC = this.sampled === lC ? {
              timed: vC - this.gpuTimed >>> 0,
              us: hC - this.gpuUs >>> 0
            } : null,
            QC = (0, LC.f)(aC.api),
            rC = this.sampled === lC ? this.censusAtStart : null;
          this.censusAtStart = QC, this.sampled = lC, this.gpuTimed = vC, this.gpuUs = hC;
          const yC = null !== (CC = null === (DC = (0, bC.P)((0, oC.F)())) || void 0 === DC ? void 0 : DC.qaC()) && void 0 !== CC ? CC : 0;
          sC(SC(this.frames.take(), {
            windowMs: PC - this.windowStart,
            gpu: kC,
            census: QC,
            censusBefore: rC,
            gpuBytes: yC,
            gpuBytesBefore: this.gpuBytes,
            pending: lC.headerWord(KC.J.RenderPending),
            terrainDrawn: 0 !== (lC.headerWord(KC.J.LoadSteps) & KC._.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const iC = window.bloxdRenderDebug;
          void 0 !== (null === iC || void 0 === iC ? void 0 : iC.meshMaterials) && (sC(`mesh materials ${iC.meshMaterials}`), delete iC.meshMaterials), this.gpuBytes = yC, this.windowStart = PC
        }, this.webGpu = "webgpu" === (null === CC || void 0 === CC ? void 0 : CC.backend), sC(`${(0,RC.d)(CC)}; client ${aC.y.client} (${aC.y.reason})`), setInterval(this.jc, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(CC, DC, lC) {
        var oC;
        this.session !== CC && (null === (oC = window.bloxdRenderDebug) || void 0 === oC || delete oC.meshMaterials);
        this.session = CC, this.frames.frame(DC, lC, "drawn" === lC ? CC.headerWord(KC.J.RenderUs) : 0)
      }
      coreErrors(CC) {
        for (const {
            code: oC,
            detail: aC
          }
          of CC) {
          var DC, lC;
          if (oC >= KC.l.RenderDeviceLost && oC <= KC.l.RenderSerialLinks) this.event(`render error ${(0,vC.ae)(oC)}${null!==(DC=null===(lC=(0,hC.b)(oC,aC))||void 0===lC?void 0:lC.words)&&void 0!==DC?DC:""} (detail ${aC})`)
        }
      }
      reload(CC, DC, lC, oC) {
        this.censusAtStart = null, this.event(`render reload: ${CC?"webgpu":"gl"} ${lC}, losses ${DC}${void 0===oC?"":`: ${oC}`}`)
      }
      glContextLost(CC, DC, lC) {
        const oC = null === DC || void 0 === DC ? void 0 : DC.split(" "),
          aC = 3 === (null === oC || void 0 === oC ? void 0 : oC.length) ? `vertex arrays ${oC[0]}, keyed draws peak ${oC[1]} (sweep floor ${oC[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${CC?"in game":"at home"}: ${aC}, render distance ${null!==lC&&void 0!==lC?lC:"none"}`)
      }
      crashed(CC) {
        let {
          site: DC,
          error: lC,
          header: oC
        } = CC;
        const aC = null !== oC && 0 !== oC.lastError ? `, last error ${(0,vC.ae)(oC.lastError)} (detail ${oC.lastErrorDetail})` : "",
          PC = lC instanceof Error ? `${lC.name}: ${lC.message}` : null === lC || void 0 === lC ? "" : String(lC);
        this.event(`core stopped at ${DC}${aC}${PC&&`: ${PC}`}`)
      }
      event(CC) {
        const DC = this.events.admit(CC);
        null !== DC && sC(DC)
      }
      restartWindow(CC) {
        this.frames.restart(), this.windowStart = CC;
        const DC = this.session,
          lC = (0, cC.h)();
        this.censusAtStart = null === DC || DC.isStopped || !0 !== (null === lC || void 0 === lC ? void 0 : lC.isCoreRunning) ? null : (0, LC.f)(lC.api), null === DC || DC.isStopped ? this.sampled = null : (this.sampled = DC, this.gpuTimed = DC.headerWord(KC.J.GpuTimed), this.gpuUs = DC.headerWord(KC.J.GpuFrameUs))
      }
      logLinks(CC) {
        const DC = window.bloxdRenderDebug;
        for (const aC of this.programLines.failures(null === DC || void 0 === DC ? void 0 : DC.linkFailures)) this.event(aC);
        for (const aC of this.programLines.linkLines(null === DC || void 0 === DC ? void 0 : DC.linkLines)) sC(aC);
        const lC = this.programLines.heldAtBackstop(null === DC || void 0 === DC ? void 0 : DC.heldAtBackstop);
        null !== lC && sC(lC);
        for (const aC of this.programLines.summaryLines(null === DC || void 0 === DC ? void 0 : DC.links, null === DC || void 0 === DC ? void 0 : DC.programUse, CC, this.hidden.totals(CC))) sC(aC);
        const oC = this.compileSummary.line(null === DC || void 0 === DC ? void 0 : DC.compiles, CC);
        if (null !== oC && sC(oC), void 0 !== (null === DC || void 0 === DC ? void 0 : DC.prejoin) && DC.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = DC.prejoin;
          const CC = (0, PC.d)();
          sC(`prejoin ${DC.prejoin}${null===CC?"":`; ${CC}`}`)
        }
      }
      logGrid() {
        var CC;
        const DC = null === (CC = window.bloxdRenderDebug) || void 0 === CC ? void 0 : CC.gridFaces;
        this.gridLogged || void 0 === DC || (this.gridLogged = !0, sC(`gl1 grid ${DC}`))
      }
      logRenderer() {
        var CC, DC;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const lC = window.bloxdRenderDebug,
          oC = (0, AC.w)(),
          aC = void 0 === (null === lC || void 0 === lC ? void 0 : lC.parallelCompile) ? "" : `; parallel compile ${lC.parallelCompile}`;
        sC(`renderer gl ${oC?`${oC.vendor} / ${oC.renderer}`:"(not read)"}; terrain fetch ${null!==(CC=null===lC||void 0===lC?void 0:lC.fetch)&&void 0!==CC?CC:"(not noted)"}${aC}`), sC(`renderer caps ${null!==(DC=null===lC||void 0===lC?void 0:lC.caps)&&void 0!==DC?DC:"(not noted)"}`), (0, PC.c)(this.webGpu) && sC("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let UC = null;

    function TC(CC) {
      return (0, QC.e)(), UC ??= new ZC(CC), UC
    }
  },
  5805: (CC, DC, lC) => {
    function oC(CC) {
      if (null === CC) return "backend: none picked (no renderer build)";
      const DC = CC.adapter ? `${CC.adapter.vendor}/${CC.adapter.architecture}` : "none";
      return `backend ${CC.backend}: reason ${CC.reason}, source ${CC.source}, adapter ${DC}`
    }
    lC.d(DC, {
      d: () => oC
    })
  },
  35681: (CC, DC, lC) => {
    function oC(CC) {
      return `hidden ${CC.changes} changes, ${Math.round(CC.hiddenMs)} ms`
    }
    lC.d(DC, {
      b: () => aC,
      f: () => oC
    });
    class aC {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(CC) {
        this.changes++, document.hidden ? this.hiddenSinceMs = CC : this.hiddenSinceMs >= 0 && (this.hiddenMs += CC - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(CC) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? CC - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  43380: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      f: () => PC,
      i: () => KC
    });
    var oC = lC(43104),
      aC = lC(38313);

    function PC(CC) {
      if (CC.queries.drawCensus() < oC.sb.BYTES) return null;
      const DC = CC.memoryData(CC.scratch(), oC.sb.BYTES, 4, "the draw census");
      return null === DC ? null : {
        terrainOpaque: oC.sb.terrainOpaque(DC, 0),
        terrainTransparent: oC.sb.terrainTransparent(DC, 0),
        terrainPack: oC.sb.terrainPack(DC, 0),
        earthSky: oC.sb.earthSky(DC, 0),
        skyMeshes: oC.sb.skyMeshes(DC, 0),
        regular: oC.sb.regular(DC, 0),
        thin: oC.sb.thin(DC, 0),
        line: oC.sb.line(DC, 0),
        text: oC.sb.text(DC, 0),
        particles: oC.sb.particles(DC, 0),
        terrainParts: oC.sb.terrainParts(DC, 0),
        terrainCompiling: oC.sb.terrainCompiling(DC, 0),
        ringCopiesMax: oC.sb.ringCopiesMax(DC, 0),
        ringBusyWrites: oC.sb.ringBusyWrites(DC, 0),
        glCalls: oC.sb.glCalls(DC, 0),
        glDraws: oC.sb.glDraws(DC, 0),
        glBufferBinds: oC.sb.glBufferBinds(DC, 0),
        glRangeBinds: oC.sb.glRangeBinds(DC, 0),
        glAttributes: oC.sb.glAttributes(DC, 0),
        glUniforms: oC.sb.glUniforms(DC, 0),
        glBufferWrites: oC.sb.glBufferWrites(DC, 0),
        glBufferBytes: oC.sb.glBufferBytes(DC, 0),
        glTextureUploads: oC.sb.glTextureUploads(DC, 0),
        glTextureBytes: oC.sb.glTextureBytes(DC, 0),
        glPrograms: oC.sb.glPrograms(DC, 0),
        glTextureBinds: oC.sb.glTextureBinds(DC, 0)
      }
    }

    function AC(CC) {
      const {
        terrainOpaque: DC,
        terrainTransparent: lC,
        earthSky: oC,
        skyMeshes: aC,
        regular: PC,
        thin: AC,
        line: KC,
        text: LC,
        particles: vC
      } = CC;
      return DC + lC + oC + aC + PC + AC + KC + LC + vC
    }

    function KC() {
      const CC = (0, aC.h)();
      return !0 === (null === CC || void 0 === CC ? void 0 : CC.isCoreRunning) ? function(CC) {
        const DC = PC(CC);
        if (null === DC) return [];
        const {
          terrainOpaque: lC,
          terrainTransparent: oC,
          terrainPack: aC,
          earthSky: KC,
          skyMeshes: LC,
          regular: vC,
          thin: bC,
          line: cC,
          text: hC,
          particles: kC
        } = DC;
        return [{
          label: "Drawn",
          value: `${AC(DC)}`
        }, {
          label: "Terrain",
          value: `${lC} opaque / ${oC} transparent (${aC} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${vC} / ${bC}`
        }, {
          label: "Text / Lines",
          value: `${hC} / ${cC}`
        }, {
          label: "Sky / Particles",
          value: `${KC+LC} / ${kC}`
        }]
      }(CC.api) : []
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);