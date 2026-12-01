export const id = 61;
export const ids = [61];
export const modules = {
  56017: (FF, jF, pF) => {
    pF.d(jF, {
      startRenderLite: () => LF
    });
    var HF = pF(2530),
      oF = pF(691),
      vF = pF(4281),
      WF = pF(117),
      tF = pF(6070),
      KF = pF(43648),
      zF = pF(6064),
      CF = pF(38456),
      qF = pF(38593),
      gF = pF(38536),
      iF = pF(4155),
      lF = pF(5666),
      sF = pF(35892);
    const ZF = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class yF {
      constructor(FF) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = FF
      }
      line(FF, jF) {
        const pF = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === FF || FF === this.noted || jF - this.atMs < pF ? null : (this.noted = FF, this.lines++, this.atMs = jF, `${this.label}: ${FF}`)
      }
    }
    class JF {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new yF("gl links"), this.programUse = new yF("gl programs")
      }
      linkLines(FF) {
        if (!FF) return [];
        const [jF, ...pF] = FF.split("\n"), HF = Number(jF), oF = HF - this.linkLinesLogged, vF = pF.slice(Math.max(0, -oF));
        return this.linkLinesLogged = HF + pF.length, oF > 0 ? [`gl link lines: ${oF} not logged`, ...vF] : vF
      }
      failures(FF) {
        const jF = FF ? FF.split(" ") : [],
          pF = jF.slice(this.failuresLogged).map((FF => {
            var jF;
            const [pF, HF] = FF.split(":"), oF = null !== (jF = ZF.get(pF.slice(-1))) && void 0 !== jF ? jF : "";
            return `gl link failed: program row ${parseInt(pF)}${oF}, read ${HF} ms after issue`
          }));
        return this.failuresLogged = jF.length, pF
      }
      heldAtBackstop(FF) {
        return this.heldLogged || void 0 === FF ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${FF}`)
      }
      summaryLines(FF, jF, pF, HF) {
        const oF = this.links.line(FF, pF);
        return [oF && `${oF}; tab ${(0,sF.f)(HF)}`, this.programUse.line(jF, pF)].filter((FF => null !== FF))
      }
    }
    var RF = pF(5935);
    class DF {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(FF, jF, pF) {
        if ("none" !== jF && (this.frames++, "paced" === jF && this.paced++, "drawn" === jF)) {
          if (this.drawn++, this.renderUs += pF, this.renderUsMax = Math.max(this.renderUsMax, pF), null !== this.lastDrawnMs) {
            const jF = FF - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, jF), jF >= 50 && this.longGaps++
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

    function hF(FF) {
      return (FF / 1048576).toFixed(1)
    }

    function bF(FF, jF) {
      const pF = FF / jF;
      return pF >= 10 ? `${Math.round(pF)}` : pF.toFixed(1).replace(/\.0$/, "")
    }

    function OF(FF, jF) {
      return `${(FF/jF/1024).toFixed(1)} KiB`
    }
    const YF = [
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
      XF = 2 ** 31;

    function QF(FF, jF) {
      const pF = jF.windowMs / 1e3,
        HF = [`${Math.round(pF)}s: ${FF.drawn} drawn (${(FF.drawn/pF).toFixed(1)}/s), ${FF.paced} paced, ${FF.frames-FF.drawn-FF.paced} skipped`, `gap max ${Math.round(FF.gapMaxMs)} ms, ${FF.longGaps} over 50 ms`, `render cpu ${FF.drawn?(FF.renderUs/FF.drawn/1e3).toFixed(2):"-"} ms mean, ${(FF.renderUsMax/1e3).toFixed(1)} max`];
      null !== jF.gpu && HF.push(`gpu ${jF.gpu.timed?(jF.gpu.us/jF.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${jF.gpu.timed} timed`);
      const oF = jF.census;
      HF.push(null === oF ? "draws none yet" : `draws ${(0,KF.c)(oF)} (terrain ${oF.terrainOpaque}+${oF.terrainTransparent}, pack ${oF.terrainPack}, meshes ${oF.regular+oF.thin+oF.line+oF.text} (${oF.text} text, ${oF.thin} thin, ${oF.line} line), sky ${oF.earthSky+oF.skyMeshes}, particles ${oF.particles})`), null !== oF && oF.ringCopiesMax > 0 && HF.push(`frame rings ${oF.ringCopiesMax} copies max, ${oF.ringBusyWrites} busy writes so far`);
      const vF = null !== oF && null !== jF.censusBefore ? function(FF, jF, pF) {
        const HF = pF => jF[pF] - FF[pF] >>> 0,
          oF = HF("glCalls");
        if (pF <= 0 || 0 === oF || oF >= XF) return null;
        let vF = oF;
        const WF = [];
        for (const [tF, KF, zF] of YF) {
          const FF = HF(tF),
            jF = void 0 === zF ? 0 : HF(zF);
          if (vF -= FF, vF < 0 || jF >= XF) return null;
          WF.push(`${KF} ${bF(FF,pF)}${void 0===zF?"":` of ${OF(jF,pF)}`}`)
        }
        return `gl calls ${bF(oF,pF)} a drawn frame (${WF.join(", ")}, other ${bF(vF,pF)})`
      }(jF.censusBefore, oF, FF.drawn) : null;
      null !== vF && HF.push(vF);
      const WF = null === jF.gpuBytesBefore ? "" : ` (${jF.gpuBytes>=jF.gpuBytesBefore?"+":"-"}${hF(Math.abs(jF.gpuBytes-jF.gpuBytesBefore))})`;
      return HF.push(`gpu mem ${hF(jF.gpuBytes)} MiB${WF}`), HF.push(`pending ${jF.pending}`, "terrain " + (jF.terrainDrawn ? "drawn" : "not drawn yet")), jF.eventsUnlogged > 0 && HF.push(`${jF.eventsUnlogged} events unlogged`), HF.join("; ")
    }
    class mF {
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

    function IF(FF) {
      (0, iF.m)("renderlite", FF)
    }
    class MF {
      constructor(FF) {
        this.frames = new DF, this.events = new mF, this.programLines = new JF, this.compileSummary = new yF("webgpu compiles"), this.hidden = new sF.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const FF = performance.now();
          this.hidden.changed(FF), this.restartWindow(FF)
        }, this.Mq = () => {
          var FF, jF;
          const pF = this.session,
            oF = (0, qF.i)(),
            vF = performance.now();
          var WF;
          if (this.logLinks(vF), this.logGrid(), null === pF || pF.isStopped || !0 !== (null === oF || void 0 === oF ? void 0 : oF.isCoreRunning)) return null === (WF = window.bloxdRenderDebug) || void 0 === WF || delete WF.meshMaterials, void this.restartWindow(vF);
          if (document.hidden) return;
          if (vF - this.windowStart < 2500) return;
          if (! function(FF) {
              return FF < 12 || (FF - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const zF = pF.headerWord(tF.K.GpuTimed),
            gF = pF.headerWord(tF.K.GpuFrameUs),
            iF = this.sampled === pF ? {
              timed: zF - this.gpuTimed >>> 0,
              us: gF - this.gpuUs >>> 0
            } : null,
            lF = (0, KF.e)(oF.api),
            sF = this.sampled === pF ? this.censusAtStart : null;
          this.censusAtStart = lF, this.sampled = pF, this.gpuTimed = zF, this.gpuUs = gF;
          const ZF = null !== (FF = null === (jF = (0, CF.S)((0, HF.A)())) || void 0 === jF ? void 0 : jF.WvF()) && void 0 !== FF ? FF : 0;
          IF(QF(this.frames.take(), {
            windowMs: vF - this.windowStart,
            gpu: iF,
            census: lF,
            censusBefore: sF,
            gpuBytes: ZF,
            gpuBytesBefore: this.gpuBytes,
            pending: pF.headerWord(tF.K.RenderPending),
            terrainDrawn: 0 !== (pF.headerWord(tF.K.LoadSteps) & tF.X.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const yF = window.bloxdRenderDebug;
          void 0 !== (null === yF || void 0 === yF ? void 0 : yF.meshMaterials) && (IF(`mesh materials ${yF.meshMaterials}`), delete yF.meshMaterials), this.gpuBytes = ZF, this.windowStart = vF
        }, this.webGpu = "webgpu" === (null === FF || void 0 === FF ? void 0 : FF.backend), IF(`${(0,RF.b)(FF)}; client ${oF.t.client} (${oF.t.reason})`), setInterval(this.Mq, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(FF, jF, pF) {
        var HF;
        this.session !== FF && (null === (HF = window.bloxdRenderDebug) || void 0 === HF || delete HF.meshMaterials);
        this.session = FF, this.frames.frame(jF, pF, "drawn" === pF ? FF.headerWord(tF.K.RenderUs) : 0)
      }
      coreErrors(FF) {
        for (const {
            code: HF,
            detail: oF
          }
          of FF) {
          var jF, pF;
          if (HF >= tF.n.RenderDeviceLost && HF <= tF.n.RenderSerialLinks) this.event(`render error ${(0,zF.ge)(HF)}${null!==(jF=null===(pF=(0,gF.b)(HF,oF))||void 0===pF?void 0:pF.words)&&void 0!==jF?jF:""} (detail ${oF})`)
        }
      }
      reload(FF, jF, pF, HF) {
        this.censusAtStart = null, this.event(`render reload: ${FF?"webgpu":"gl"} ${pF}, losses ${jF}${void 0===HF?"":`: ${HF}`}`)
      }
      glContextLost(FF, jF, pF) {
        const HF = null === jF || void 0 === jF ? void 0 : jF.split(" "),
          oF = 3 === (null === HF || void 0 === HF ? void 0 : HF.length) ? `vertex arrays ${HF[0]}, keyed draws peak ${HF[1]} (sweep floor ${HF[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${FF?"in game":"at home"}: ${oF}, render distance ${null!==pF&&void 0!==pF?pF:"none"}`)
      }
      crashed(FF) {
        let {
          site: jF,
          error: pF,
          header: HF
        } = FF;
        const oF = null !== HF && 0 !== HF.lastError ? `, last error ${(0,zF.ge)(HF.lastError)} (detail ${HF.lastErrorDetail})` : "",
          vF = pF instanceof Error ? `${pF.name}: ${pF.message}` : null === pF || void 0 === pF ? "" : String(pF);
        this.event(`core stopped at ${jF}${oF}${vF&&`: ${vF}`}`)
      }
      event(FF) {
        const jF = this.events.admit(FF);
        null !== jF && IF(jF)
      }
      restartWindow(FF) {
        this.frames.restart(), this.windowStart = FF;
        const jF = this.session,
          pF = (0, qF.i)();
        this.censusAtStart = null === jF || jF.isStopped || !0 !== (null === pF || void 0 === pF ? void 0 : pF.isCoreRunning) ? null : (0, KF.e)(pF.api), null === jF || jF.isStopped ? this.sampled = null : (this.sampled = jF, this.gpuTimed = jF.headerWord(tF.K.GpuTimed), this.gpuUs = jF.headerWord(tF.K.GpuFrameUs))
      }
      logLinks(FF) {
        const jF = window.bloxdRenderDebug;
        for (const oF of this.programLines.failures(null === jF || void 0 === jF ? void 0 : jF.linkFailures)) this.event(oF);
        for (const oF of this.programLines.linkLines(null === jF || void 0 === jF ? void 0 : jF.linkLines)) IF(oF);
        const pF = this.programLines.heldAtBackstop(null === jF || void 0 === jF ? void 0 : jF.heldAtBackstop);
        null !== pF && IF(pF);
        for (const oF of this.programLines.summaryLines(null === jF || void 0 === jF ? void 0 : jF.links, null === jF || void 0 === jF ? void 0 : jF.programUse, FF, this.hidden.totals(FF))) IF(oF);
        const HF = this.compileSummary.line(null === jF || void 0 === jF ? void 0 : jF.compiles, FF);
        if (null !== HF && IF(HF), void 0 !== (null === jF || void 0 === jF ? void 0 : jF.prejoin) && jF.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = jF.prejoin;
          const FF = (0, vF.k)();
          IF(`prejoin ${jF.prejoin}${null===FF?"":`; ${FF}`}`)
        }
      }
      logGrid() {
        var FF;
        const jF = null === (FF = window.bloxdRenderDebug) || void 0 === FF ? void 0 : FF.gridFaces;
        this.gridLogged || void 0 === jF || (this.gridLogged = !0, IF(`gl1 grid ${jF}`))
      }
      logRenderer() {
        var FF, jF;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const pF = window.bloxdRenderDebug,
          HF = (0, WF.x)(),
          oF = void 0 === (null === pF || void 0 === pF ? void 0 : pF.parallelCompile) ? "" : `; parallel compile ${pF.parallelCompile}`;
        IF(`renderer gl ${HF?`${HF.vendor} / ${HF.renderer}`:"(not read)"}; terrain fetch ${null!==(FF=null===pF||void 0===pF?void 0:pF.fetch)&&void 0!==FF?FF:"(not noted)"}${oF}`), IF(`renderer caps ${null!==(jF=null===pF||void 0===pF?void 0:pF.caps)&&void 0!==jF?jF:"(not noted)"}`), (0, vF.i)(this.webGpu) && IF("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let TF = null;

    function LF(FF) {
      return (0, lF.g)(), TF ??= new MF(FF), TF
    }
  },
  5935: (FF, jF, pF) => {
    function HF(FF) {
      if (null === FF) return "backend: none picked (no renderer build)";
      const jF = FF.adapter ? `${FF.adapter.vendor}/${FF.adapter.architecture}` : "none";
      return `backend ${FF.backend}: reason ${FF.reason}, source ${FF.source}, adapter ${jF}`
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  35892: (FF, jF, pF) => {
    function HF(FF) {
      return `hidden ${FF.changes} changes, ${Math.round(FF.hiddenMs)} ms`
    }
    pF.d(jF, {
      b: () => oF,
      f: () => HF
    });
    class oF {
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
  43648: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      e: () => vF,
      h: () => tF
    });
    var HF = pF(43346),
      oF = pF(38593);

    function vF(FF) {
      if (FF.queries.drawCensus() < HF.Jb.BYTES) return null;
      const jF = FF.memoryData(FF.scratch(), HF.Jb.BYTES, 4, "the draw census");
      return null === jF ? null : {
        terrainOpaque: HF.Jb.terrainOpaque(jF, 0),
        terrainTransparent: HF.Jb.terrainTransparent(jF, 0),
        terrainPack: HF.Jb.terrainPack(jF, 0),
        earthSky: HF.Jb.earthSky(jF, 0),
        skyMeshes: HF.Jb.skyMeshes(jF, 0),
        regular: HF.Jb.regular(jF, 0),
        thin: HF.Jb.thin(jF, 0),
        line: HF.Jb.line(jF, 0),
        text: HF.Jb.text(jF, 0),
        particles: HF.Jb.particles(jF, 0),
        terrainParts: HF.Jb.terrainParts(jF, 0),
        terrainCompiling: HF.Jb.terrainCompiling(jF, 0),
        ringCopiesMax: HF.Jb.ringCopiesMax(jF, 0),
        ringBusyWrites: HF.Jb.ringBusyWrites(jF, 0),
        glCalls: HF.Jb.glCalls(jF, 0),
        glDraws: HF.Jb.glDraws(jF, 0),
        glBufferBinds: HF.Jb.glBufferBinds(jF, 0),
        glRangeBinds: HF.Jb.glRangeBinds(jF, 0),
        glAttributes: HF.Jb.glAttributes(jF, 0),
        glUniforms: HF.Jb.glUniforms(jF, 0),
        glBufferWrites: HF.Jb.glBufferWrites(jF, 0),
        glBufferBytes: HF.Jb.glBufferBytes(jF, 0),
        glTextureUploads: HF.Jb.glTextureUploads(jF, 0),
        glTextureBytes: HF.Jb.glTextureBytes(jF, 0),
        glPrograms: HF.Jb.glPrograms(jF, 0),
        glTextureBinds: HF.Jb.glTextureBinds(jF, 0)
      }
    }

    function WF(FF) {
      const {
        terrainOpaque: jF,
        terrainTransparent: pF,
        earthSky: HF,
        skyMeshes: oF,
        regular: vF,
        thin: WF,
        line: tF,
        text: KF,
        particles: zF
      } = FF;
      return jF + pF + HF + oF + vF + WF + tF + KF + zF
    }

    function tF() {
      const FF = (0, oF.i)();
      return !0 === (null === FF || void 0 === FF ? void 0 : FF.isCoreRunning) ? function(FF) {
        const jF = vF(FF);
        if (null === jF) return [];
        const {
          terrainOpaque: pF,
          terrainTransparent: HF,
          terrainPack: oF,
          earthSky: tF,
          skyMeshes: KF,
          regular: zF,
          thin: CF,
          line: qF,
          text: gF,
          particles: iF
        } = jF;
        return [{
          label: "Drawn",
          value: `${WF(jF)}`
        }, {
          label: "Terrain",
          value: `${pF} opaque / ${HF} transparent (${oF} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${zF} / ${CF}`
        }, {
          label: "Text / Lines",
          value: `${gF} / ${qF}`
        }, {
          label: "Sky / Particles",
          value: `${tF+KF} / ${iF}`
        }]
      }(FF.api) : []
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);