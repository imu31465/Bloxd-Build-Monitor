export const id = 64;
export const ids = [64];
export const modules = {
  57427: (FF, cF, IF) => {
    IF.d(cF, {
      startRenderLite: () => qF
    });
    var KF = IF(2727),
      sF = IF(1032),
      AF = IF(4615),
      uF = IF(804),
      iF = IF(6512),
      bF = IF(44278),
      oF = IF(6506),
      rF = IF(38960),
      GF = IF(39086),
      kF = IF(39046),
      QF = IF(4290),
      YF = IF(5839),
      zF = IF(36275);
    const BF = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class JF {
      constructor(FF) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = FF
      }
      line(FF, cF) {
        const IF = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === FF || FF === this.noted || cF - this.atMs < IF ? null : (this.noted = FF, this.lines++, this.atMs = cF, `${this.label}: ${FF}`)
      }
    }
    class SF {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new JF("gl links"), this.programUse = new JF("gl programs")
      }
      linkLines(FF) {
        if (!FF) return [];
        const [cF, ...IF] = FF.split("\n"), KF = Number(cF), sF = KF - this.linkLinesLogged, AF = IF.slice(Math.max(0, -sF));
        return this.linkLinesLogged = KF + IF.length, sF > 0 ? [`gl link lines: ${sF} not logged`, ...AF] : AF
      }
      failures(FF) {
        const cF = FF ? FF.split(" ") : [],
          IF = cF.slice(this.failuresLogged).map((FF => {
            var cF;
            const [IF, KF] = FF.split(":"), sF = null !== (cF = BF.get(IF.slice(-1))) && void 0 !== cF ? cF : "";
            return `gl link failed: program row ${parseInt(IF)}${sF}, read ${KF} ms after issue`
          }));
        return this.failuresLogged = cF.length, IF
      }
      heldAtBackstop(FF) {
        return this.heldLogged || void 0 === FF ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${FF}`)
      }
      summaryLines(FF, cF, IF, KF) {
        const sF = this.links.line(FF, IF);
        return [sF && `${sF}; tab ${(0,zF.d)(KF)}`, this.programUse.line(cF, IF)].filter((FF => null !== FF))
      }
    }
    var VF = IF(6368);
    class tF {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(FF, cF, IF) {
        if ("none" !== cF && (this.frames++, "paced" === cF && this.paced++, "drawn" === cF)) {
          if (this.drawn++, this.renderUs += IF, this.renderUsMax = Math.max(this.renderUsMax, IF), null !== this.lastDrawnMs) {
            const cF = FF - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, cF), cF >= 50 && this.longGaps++
          }
          this.lastDrawnMs = FF
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const FF = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, FF
      }
    }

    function RF(FF) {
      return (FF / 1048576).toFixed(1)
    }

    function pF(FF, cF) {
      const IF = FF / cF;
      return IF >= 10 ? `${Math.round(IF)}` : IF.toFixed(1).replace(/\.0$/, "")
    }

    function fF(FF, cF) {
      return `${(FF/cF/1024).toFixed(1)} KiB`
    }
    const MF = [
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
      eF = 2 ** 31;

    function DF(FF, cF) {
      const IF = cF.windowMs / 1e3,
        KF = [`${Math.round(IF)}s: ${FF.drawn} drawn (${(FF.drawn/IF).toFixed(1)}/s), ${FF.paced} paced, ${FF.frames-FF.drawn-FF.paced} skipped`, `gap max ${Math.round(FF.gapMaxMs)} ms, ${FF.longGaps} over 50 ms`, `render cpu ${FF.drawn?(FF.renderUs/FF.drawn/1e3).toFixed(2):"-"} ms mean, ${(FF.renderUsMax/1e3).toFixed(1)} max`];
      null !== cF.gpu && KF.push(`gpu ${cF.gpu.timed?(cF.gpu.us/cF.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${cF.gpu.timed} timed`);
      const sF = cF.census;
      KF.push(null === sF ? "draws none yet" : `draws ${(0,bF.d)(sF)} (terrain ${sF.terrainOpaque}+${sF.terrainTransparent}, pack ${sF.terrainPack}, meshes ${sF.regular+sF.thin+sF.line+sF.text} (${sF.text} text, ${sF.thin} thin, ${sF.line} line), sky ${sF.earthSky+sF.skyMeshes}, particles ${sF.particles})`), null !== sF && sF.ringCopiesMax > 0 && KF.push(`frame rings ${sF.ringCopiesMax} copies max, ${sF.ringBusyWrites} busy writes so far`);
      const AF = null !== sF && null !== cF.censusBefore ? function(FF, cF, IF) {
        const KF = IF => cF[IF] - FF[IF] >>> 0,
          sF = KF("glCalls");
        if (IF <= 0 || 0 === sF || sF >= eF) return null;
        let AF = sF;
        const uF = [];
        for (const [iF, bF, oF] of MF) {
          const FF = KF(iF),
            cF = void 0 === oF ? 0 : KF(oF);
          if (AF -= FF, AF < 0 || cF >= eF) return null;
          uF.push(`${bF} ${pF(FF,IF)}${void 0===oF?"":` of ${fF(cF,IF)}`}`)
        }
        return `gl calls ${pF(sF,IF)} a drawn frame (${uF.join(", ")}, other ${pF(AF,IF)})`
      }(cF.censusBefore, sF, FF.drawn) : null;
      null !== AF && KF.push(AF);
      const uF = null === cF.gpuBytesBefore ? "" : ` (${cF.gpuBytes>=cF.gpuBytesBefore?"+":"-"}${RF(Math.abs(cF.gpuBytes-cF.gpuBytesBefore))})`;
      return KF.push(`gpu mem ${RF(cF.gpuBytes)} MiB${uF}`), KF.push(`pending ${cF.pending}`, "terrain " + (cF.terrainDrawn ? "drawn" : "not drawn yet")), cF.eventsUnlogged > 0 && KF.push(`${cF.eventsUnlogged} events unlogged`), KF.join("; ")
    }
    class LF {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(FF) {
        return this.logged >= 20 || this.seen.has(FF) ? (this.unlogged++, null) : (this.seen.add(FF), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${FF}` : FF)
      }
      takeUnlogged() {
        const FF = this.unlogged;
        return this.unlogged = 0, FF
      }
    }

    function CF(FF) {
      (0, QF.i)("renderlite", FF)
    }
    class xF {
      constructor(FF) {
        this.frames = new tF, this.events = new LF, this.programLines = new SF, this.compileSummary = new JF("webgpu compiles"), this.hidden = new zF.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const FF = performance.now();
          this.hidden.changed(FF), this.restartWindow(FF)
        }, this.mG = () => {
          var FF, cF;
          const IF = this.session,
            sF = (0, GF.k)(),
            AF = performance.now();
          var uF;
          if (this.logLinks(AF), this.logGrid(), null === IF || IF.isStopped || !0 !== (null === sF || void 0 === sF ? void 0 : sF.isCoreRunning)) return null === (uF = window.bloxdRenderDebug) || void 0 === uF || delete uF.meshMaterials, void this.restartWindow(AF);
          if (document.hidden) return;
          if (AF - this.windowStart < 2500) return;
          if (! function(FF) {
              return FF < 12 || (FF - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const oF = IF.headerWord(iF.N.GpuTimed),
            kF = IF.headerWord(iF.N.GpuFrameUs),
            QF = this.sampled === IF ? {
              timed: oF - this.gpuTimed >>> 0,
              us: kF - this.gpuUs >>> 0
            } : null,
            YF = (0, bF.h)(sF.api),
            zF = this.sampled === IF ? this.censusAtStart : null;
          this.censusAtStart = YF, this.sampled = IF, this.gpuTimed = oF, this.gpuUs = kF;
          const BF = null !== (FF = null === (cF = (0, rF.P)((0, KF.B)())) || void 0 === cF ? void 0 : cF.buF()) && void 0 !== FF ? FF : 0;
          CF(DF(this.frames.take(), {
            windowMs: AF - this.windowStart,
            gpu: QF,
            census: YF,
            censusBefore: zF,
            gpuBytes: BF,
            gpuBytesBefore: this.gpuBytes,
            pending: IF.headerWord(iF.N.RenderPending),
            terrainDrawn: 0 !== (IF.headerWord(iF.N.LoadSteps) & iF.bb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const JF = window.bloxdRenderDebug;
          void 0 !== (null === JF || void 0 === JF ? void 0 : JF.meshMaterials) && (CF(`mesh materials ${JF.meshMaterials}`), delete JF.meshMaterials), this.gpuBytes = BF, this.windowStart = AF
        }, this.webGpu = "webgpu" === (null === FF || void 0 === FF ? void 0 : FF.backend), CF(`${(0,VF.d)(FF)}; client ${sF.t.client} (${sF.t.reason})`), setInterval(this.mG, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(FF, cF, IF) {
        var KF;
        this.session !== FF && (null === (KF = window.bloxdRenderDebug) || void 0 === KF || delete KF.meshMaterials);
        this.session = FF, this.frames.frame(cF, IF, "drawn" === IF ? FF.headerWord(iF.N.RenderUs) : 0)
      }
      coreErrors(FF) {
        for (const {
            code: KF,
            detail: sF
          }
          of FF) {
          var cF, IF;
          if (KF >= iF.n.RenderDeviceLost && KF <= iF.n.RenderSerialLinks) this.event(`render error ${(0,oF.Yd)(KF)}${null!==(cF=null===(IF=(0,kF.c)(KF,sF))||void 0===IF?void 0:IF.words)&&void 0!==cF?cF:""} (detail ${sF})`)
        }
      }
      reload(FF, cF, IF, KF) {
        this.censusAtStart = null, this.event(`render reload: ${FF?"webgpu":"gl"} ${IF}, losses ${cF}${void 0===KF?"":`: ${KF}`}`)
      }
      glContextLost(FF, cF, IF) {
        const KF = null === cF || void 0 === cF ? void 0 : cF.split(" "),
          sF = 3 === (null === KF || void 0 === KF ? void 0 : KF.length) ? `vertex arrays ${KF[0]}, keyed draws peak ${KF[1]} (sweep floor ${KF[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${FF?"in game":"at home"}: ${sF}, render distance ${null!==IF&&void 0!==IF?IF:"none"}`)
      }
      crashed(FF) {
        let {
          site: cF,
          error: IF,
          header: KF
        } = FF;
        const sF = null !== KF && 0 !== KF.lastError ? `, last error ${(0,oF.Yd)(KF.lastError)} (detail ${KF.lastErrorDetail})` : "",
          AF = IF instanceof Error ? `${IF.name}: ${IF.message}` : null === IF || void 0 === IF ? "" : String(IF);
        this.event(`core stopped at ${cF}${sF}${AF&&`: ${AF}`}`)
      }
      event(FF) {
        const cF = this.events.admit(FF);
        null !== cF && CF(cF)
      }
      restartWindow(FF) {
        this.frames.restart(), this.windowStart = FF;
        const cF = this.session,
          IF = (0, GF.k)();
        this.censusAtStart = null === cF || cF.isStopped || !0 !== (null === IF || void 0 === IF ? void 0 : IF.isCoreRunning) ? null : (0, bF.h)(IF.api), null === cF || cF.isStopped ? this.sampled = null : (this.sampled = cF, this.gpuTimed = cF.headerWord(iF.N.GpuTimed), this.gpuUs = cF.headerWord(iF.N.GpuFrameUs))
      }
      logLinks(FF) {
        const cF = window.bloxdRenderDebug;
        for (const sF of this.programLines.failures(null === cF || void 0 === cF ? void 0 : cF.linkFailures)) this.event(sF);
        for (const sF of this.programLines.linkLines(null === cF || void 0 === cF ? void 0 : cF.linkLines)) CF(sF);
        const IF = this.programLines.heldAtBackstop(null === cF || void 0 === cF ? void 0 : cF.heldAtBackstop);
        null !== IF && CF(IF);
        for (const sF of this.programLines.summaryLines(null === cF || void 0 === cF ? void 0 : cF.links, null === cF || void 0 === cF ? void 0 : cF.programUse, FF, this.hidden.totals(FF))) CF(sF);
        const KF = this.compileSummary.line(null === cF || void 0 === cF ? void 0 : cF.compiles, FF);
        if (null !== KF && CF(KF), void 0 !== (null === cF || void 0 === cF ? void 0 : cF.prejoin) && cF.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = cF.prejoin;
          const FF = (0, AF.j)();
          CF(`prejoin ${cF.prejoin}${null===FF?"":`; ${FF}`}`)
        }
      }
      logGrid() {
        var FF;
        const cF = null === (FF = window.bloxdRenderDebug) || void 0 === FF ? void 0 : FF.gridFaces;
        this.gridLogged || void 0 === cF || (this.gridLogged = !0, CF(`gl1 grid ${cF}`))
      }
      logRenderer() {
        var FF, cF;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const IF = window.bloxdRenderDebug,
          KF = (0, uF.v)(),
          sF = void 0 === (null === IF || void 0 === IF ? void 0 : IF.parallelCompile) ? "" : `; parallel compile ${IF.parallelCompile}`;
        CF(`renderer gl ${KF?`${KF.vendor} / ${KF.renderer}`:"(not read)"}; terrain fetch ${null!==(FF=null===IF||void 0===IF?void 0:IF.fetch)&&void 0!==FF?FF:"(not noted)"}${sF}`), CF(`renderer caps ${null!==(cF=null===IF||void 0===IF?void 0:IF.caps)&&void 0!==cF?cF:"(not noted)"}`), (0, AF.h)(this.webGpu) && CF("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let aF = null;

    function qF(FF) {
      return (0, YF.e)(), aF ??= new xF(FF), aF
    }
  },
  6368: (FF, cF, IF) => {
    function KF(FF) {
      if (null === FF) return "backend: none picked (no renderer build)";
      const cF = FF.adapter ? `${FF.adapter.vendor}/${FF.adapter.architecture}` : "none";
      return `backend ${FF.backend}: reason ${FF.reason}, source ${FF.source}, adapter ${cF}`
    }
    IF.d(cF, {
      d: () => KF
    })
  },
  36275: (FF, cF, IF) => {
    function KF(FF) {
      return `hidden ${FF.changes} changes, ${Math.round(FF.hiddenMs)} ms`
    }
    IF.d(cF, {
      b: () => sF,
      d: () => KF
    });
    class sF {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(FF) {
        this.changes++, document.hidden ? this.hiddenSinceMs = FF : this.hiddenSinceMs >= 0 && (this.hiddenMs += FF - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(FF) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? FF - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44278: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      h: () => AF,
      l: () => iF
    });
    var KF = IF(44027),
      sF = IF(39086);

    function AF(FF) {
      if (FF.queries.drawCensus() < KF.Eb.BYTES) return null;
      const cF = FF.memoryData(FF.scratch(), KF.Eb.BYTES, 4, "the draw census");
      return null === cF ? null : {
        terrainOpaque: KF.Eb.terrainOpaque(cF, 0),
        terrainTransparent: KF.Eb.terrainTransparent(cF, 0),
        terrainPack: KF.Eb.terrainPack(cF, 0),
        earthSky: KF.Eb.earthSky(cF, 0),
        skyMeshes: KF.Eb.skyMeshes(cF, 0),
        regular: KF.Eb.regular(cF, 0),
        thin: KF.Eb.thin(cF, 0),
        line: KF.Eb.line(cF, 0),
        text: KF.Eb.text(cF, 0),
        particles: KF.Eb.particles(cF, 0),
        terrainParts: KF.Eb.terrainParts(cF, 0),
        terrainCompiling: KF.Eb.terrainCompiling(cF, 0),
        ringCopiesMax: KF.Eb.ringCopiesMax(cF, 0),
        ringBusyWrites: KF.Eb.ringBusyWrites(cF, 0),
        glCalls: KF.Eb.glCalls(cF, 0),
        glDraws: KF.Eb.glDraws(cF, 0),
        glBufferBinds: KF.Eb.glBufferBinds(cF, 0),
        glRangeBinds: KF.Eb.glRangeBinds(cF, 0),
        glAttributes: KF.Eb.glAttributes(cF, 0),
        glUniforms: KF.Eb.glUniforms(cF, 0),
        glBufferWrites: KF.Eb.glBufferWrites(cF, 0),
        glBufferBytes: KF.Eb.glBufferBytes(cF, 0),
        glTextureUploads: KF.Eb.glTextureUploads(cF, 0),
        glTextureBytes: KF.Eb.glTextureBytes(cF, 0),
        glPrograms: KF.Eb.glPrograms(cF, 0),
        glTextureBinds: KF.Eb.glTextureBinds(cF, 0)
      }
    }

    function uF(FF) {
      const {
        terrainOpaque: cF,
        terrainTransparent: IF,
        earthSky: KF,
        skyMeshes: sF,
        regular: AF,
        thin: uF,
        line: iF,
        text: bF,
        particles: oF
      } = FF;
      return cF + IF + KF + sF + AF + uF + iF + bF + oF
    }

    function iF() {
      const FF = (0, sF.k)();
      return !0 === (null === FF || void 0 === FF ? void 0 : FF.isCoreRunning) ? function(FF) {
        const cF = AF(FF);
        if (null === cF) return [];
        const {
          terrainOpaque: IF,
          terrainTransparent: KF,
          terrainPack: sF,
          earthSky: iF,
          skyMeshes: bF,
          regular: oF,
          thin: rF,
          line: GF,
          text: kF,
          particles: QF
        } = cF;
        return [{
          label: "Drawn",
          value: `${uF(cF)}`
        }, {
          label: "Terrain",
          value: `${IF} opaque / ${KF} transparent (${sF} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${oF} / ${rF}`
        }, {
          label: "Text / Lines",
          value: `${kF} / ${GF}`
        }, {
          label: "Sky / Particles",
          value: `${iF+bF} / ${QF}`
        }]
      }(FF.api) : []
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);