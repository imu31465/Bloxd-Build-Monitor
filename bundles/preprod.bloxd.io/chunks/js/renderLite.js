export const id = 61;
export const ids = [61];
export const modules = {
  56345: (VV, XV, PV) => {
    PV.d(XV, {
      startRenderLite: () => aV
    });
    var tV = PV(2732),
      pV = PV(701),
      fV = PV(4595),
      IV = PV(143),
      SV = PV(6234),
      gV = PV(44142),
      jV = PV(6229),
      ZV = PV(38936),
      cV = PV(39051),
      bV = PV(39006),
      kV = PV(4265),
      LV = PV(5821),
      TV = PV(36278);
    const wV = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class nV {
      constructor(VV) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = VV
      }
      line(VV, XV) {
        const PV = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === VV || VV === this.noted || XV - this.atMs < PV ? null : (this.noted = VV, this.lines++, this.atMs = XV, `${this.label}: ${VV}`)
      }
    }
    class eV {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new nV("gl links"), this.programUse = new nV("gl programs")
      }
      linkLines(VV) {
        if (!VV) return [];
        const [XV, ...PV] = VV.split("\n"), tV = Number(XV), pV = tV - this.linkLinesLogged, fV = PV.slice(Math.max(0, -pV));
        return this.linkLinesLogged = tV + PV.length, pV > 0 ? [`gl link lines: ${pV} not logged`, ...fV] : fV
      }
      failures(VV) {
        const XV = VV ? VV.split(" ") : [],
          PV = XV.slice(this.failuresLogged).map((VV => {
            var XV;
            const [PV, tV] = VV.split(":"), pV = null !== (XV = wV.get(PV.slice(-1))) && void 0 !== XV ? XV : "";
            return `gl link failed: program row ${parseInt(PV)}${pV}, read ${tV} ms after issue`
          }));
        return this.failuresLogged = XV.length, PV
      }
      heldAtBackstop(VV) {
        return this.heldLogged || void 0 === VV ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${VV}`)
      }
      summaryLines(VV, XV, PV, tV) {
        const pV = this.links.line(VV, PV);
        return [pV && `${pV}; tab ${(0,TV.h)(tV)}`, this.programUse.line(XV, PV)].filter((VV => null !== VV))
      }
    }
    var sV = PV(6088);
    class YV {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(VV, XV, PV) {
        if ("none" !== XV && (this.frames++, "paced" === XV && this.paced++, "drawn" === XV)) {
          if (this.drawn++, this.renderUs += PV, this.renderUsMax = Math.max(this.renderUsMax, PV), null !== this.lastDrawnMs) {
            const XV = VV - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, XV), XV >= 50 && this.longGaps++
          }
          this.lastDrawnMs = VV
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const VV = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, VV
      }
    }

    function UV(VV) {
      return (VV / 1048576).toFixed(1)
    }

    function CV(VV, XV) {
      const PV = VV / XV;
      return PV >= 10 ? `${Math.round(PV)}` : PV.toFixed(1).replace(/\.0$/, "")
    }

    function lV(VV, XV) {
      return `${(VV/XV/1024).toFixed(1)} KiB`
    }
    const EV = [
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
      OV = 2 ** 31;

    function FV(VV, XV) {
      const PV = XV.windowMs / 1e3,
        tV = [`${Math.round(PV)}s: ${VV.drawn} drawn (${(VV.drawn/PV).toFixed(1)}/s), ${VV.paced} paced, ${VV.frames-VV.drawn-VV.paced} skipped`, `gap max ${Math.round(VV.gapMaxMs)} ms, ${VV.longGaps} over 50 ms`, `render cpu ${VV.drawn?(VV.renderUs/VV.drawn/1e3).toFixed(2):"-"} ms mean, ${(VV.renderUsMax/1e3).toFixed(1)} max`];
      null !== XV.gpu && tV.push(`gpu ${XV.gpu.timed?(XV.gpu.us/XV.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${XV.gpu.timed} timed`);
      const pV = XV.census;
      tV.push(null === pV ? "draws none yet" : `draws ${(0,gV.c)(pV)} (terrain ${pV.terrainOpaque}+${pV.terrainTransparent}, pack ${pV.terrainPack}, meshes ${pV.regular+pV.thin+pV.line+pV.text} (${pV.text} text, ${pV.thin} thin, ${pV.line} line), sky ${pV.earthSky+pV.skyMeshes}, particles ${pV.particles})`), null !== pV && pV.ringCopiesMax > 0 && tV.push(`frame rings ${pV.ringCopiesMax} copies max, ${pV.ringBusyWrites} busy writes so far`);
      const fV = null !== pV && null !== XV.censusBefore ? function(VV, XV, PV) {
        const tV = PV => XV[PV] - VV[PV] >>> 0,
          pV = tV("glCalls");
        if (PV <= 0 || 0 === pV || pV >= OV) return null;
        let fV = pV;
        const IV = [];
        for (const [SV, gV, jV] of EV) {
          const VV = tV(SV),
            XV = void 0 === jV ? 0 : tV(jV);
          if (fV -= VV, fV < 0 || XV >= OV) return null;
          IV.push(`${gV} ${CV(VV,PV)}${void 0===jV?"":` of ${lV(XV,PV)}`}`)
        }
        return `gl calls ${CV(pV,PV)} a drawn frame (${IV.join(", ")}, other ${CV(fV,PV)})`
      }(XV.censusBefore, pV, VV.drawn) : null;
      null !== fV && tV.push(fV);
      const IV = null === XV.gpuBytesBefore ? "" : ` (${XV.gpuBytes>=XV.gpuBytesBefore?"+":"-"}${UV(Math.abs(XV.gpuBytes-XV.gpuBytesBefore))})`;
      return tV.push(`gpu mem ${UV(XV.gpuBytes)} MiB${IV}`), tV.push(`pending ${XV.pending}`, "terrain " + (XV.terrainDrawn ? "drawn" : "not drawn yet")), XV.eventsUnlogged > 0 && tV.push(`${XV.eventsUnlogged} events unlogged`), tV.join("; ")
    }
    class KV {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(VV) {
        return this.logged >= 20 || this.seen.has(VV) ? (this.unlogged++, null) : (this.seen.add(VV), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${VV}` : VV)
      }
      takeUnlogged() {
        const VV = this.unlogged;
        return this.unlogged = 0, VV
      }
    }

    function rV(VV) {
      (0, kV.i)("renderlite", VV)
    }
    class WV {
      constructor(VV) {
        this.frames = new YV, this.events = new KV, this.programLines = new eV, this.compileSummary = new nV("webgpu compiles"), this.hidden = new TV.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const VV = performance.now();
          this.hidden.changed(VV), this.restartWindow(VV)
        }, this.rc = () => {
          var VV, XV;
          const PV = this.session,
            pV = (0, cV.g)(),
            fV = performance.now();
          var IV;
          if (this.logLinks(fV), this.logGrid(), null === PV || PV.isStopped || !0 !== (null === pV || void 0 === pV ? void 0 : pV.isCoreRunning)) return null === (IV = window.bloxdRenderDebug) || void 0 === IV || delete IV.meshMaterials, void this.restartWindow(fV);
          if (document.hidden) return;
          if (fV - this.windowStart < 2500) return;
          if (! function(VV) {
              return VV < 12 || (VV - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const jV = PV.headerWord(SV.L.GpuTimed),
            bV = PV.headerWord(SV.L.GpuFrameUs),
            kV = this.sampled === PV ? {
              timed: jV - this.gpuTimed >>> 0,
              us: bV - this.gpuUs >>> 0
            } : null,
            LV = (0, gV.f)(pV.api),
            TV = this.sampled === PV ? this.censusAtStart : null;
          this.censusAtStart = LV, this.sampled = PV, this.gpuTimed = jV, this.gpuUs = bV;
          const wV = null !== (VV = null === (XV = (0, ZV.S)((0, tV.C)())) || void 0 === XV ? void 0 : XV.ZfV()) && void 0 !== VV ? VV : 0;
          rV(FV(this.frames.take(), {
            windowMs: fV - this.windowStart,
            gpu: kV,
            census: LV,
            censusBefore: TV,
            gpuBytes: wV,
            gpuBytesBefore: this.gpuBytes,
            pending: PV.headerWord(SV.L.RenderPending),
            terrainDrawn: 0 !== (PV.headerWord(SV.L.LoadSteps) & SV.bb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const nV = window.bloxdRenderDebug;
          void 0 !== (null === nV || void 0 === nV ? void 0 : nV.meshMaterials) && (rV(`mesh materials ${nV.meshMaterials}`), delete nV.meshMaterials), this.gpuBytes = wV, this.windowStart = fV
        }, this.webGpu = "webgpu" === (null === VV || void 0 === VV ? void 0 : VV.backend), rV(`${(0,sV.d)(VV)}; client ${pV.v.client} (${pV.v.reason})`), setInterval(this.rc, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(VV, XV, PV) {
        var tV;
        this.session !== VV && (null === (tV = window.bloxdRenderDebug) || void 0 === tV || delete tV.meshMaterials);
        this.session = VV, this.frames.frame(XV, PV, "drawn" === PV ? VV.headerWord(SV.L.RenderUs) : 0)
      }
      coreErrors(VV) {
        for (const {
            code: tV,
            detail: pV
          }
          of VV) {
          var XV, PV;
          if (tV >= SV.t.RenderDeviceLost && tV <= SV.t.RenderSerialLinks) this.event(`render error ${(0,jV.qe)(tV)}${null!==(XV=null===(PV=(0,bV.b)(tV,pV))||void 0===PV?void 0:PV.words)&&void 0!==XV?XV:""} (detail ${pV})`)
        }
      }
      reload(VV, XV, PV, tV) {
        this.censusAtStart = null, this.event(`render reload: ${VV?"webgpu":"gl"} ${PV}, losses ${XV}${void 0===tV?"":`: ${tV}`}`)
      }
      glContextLost(VV, XV, PV) {
        const tV = null === XV || void 0 === XV ? void 0 : XV.split(" "),
          pV = 3 === (null === tV || void 0 === tV ? void 0 : tV.length) ? `vertex arrays ${tV[0]}, keyed draws peak ${tV[1]} (sweep floor ${tV[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${VV?"in game":"at home"}: ${pV}, render distance ${null!==PV&&void 0!==PV?PV:"none"}`)
      }
      crashed(VV) {
        let {
          site: XV,
          error: PV,
          header: tV
        } = VV;
        const pV = null !== tV && 0 !== tV.lastError ? `, last error ${(0,jV.qe)(tV.lastError)} (detail ${tV.lastErrorDetail})` : "",
          fV = PV instanceof Error ? `${PV.name}: ${PV.message}` : null === PV || void 0 === PV ? "" : String(PV);
        this.event(`core stopped at ${XV}${pV}${fV&&`: ${fV}`}`)
      }
      event(VV) {
        const XV = this.events.admit(VV);
        null !== XV && rV(XV)
      }
      restartWindow(VV) {
        this.frames.restart(), this.windowStart = VV;
        const XV = this.session,
          PV = (0, cV.g)();
        this.censusAtStart = null === XV || XV.isStopped || !0 !== (null === PV || void 0 === PV ? void 0 : PV.isCoreRunning) ? null : (0, gV.f)(PV.api), null === XV || XV.isStopped ? this.sampled = null : (this.sampled = XV, this.gpuTimed = XV.headerWord(SV.L.GpuTimed), this.gpuUs = XV.headerWord(SV.L.GpuFrameUs))
      }
      logLinks(VV) {
        const XV = window.bloxdRenderDebug;
        for (const pV of this.programLines.failures(null === XV || void 0 === XV ? void 0 : XV.linkFailures)) this.event(pV);
        for (const pV of this.programLines.linkLines(null === XV || void 0 === XV ? void 0 : XV.linkLines)) rV(pV);
        const PV = this.programLines.heldAtBackstop(null === XV || void 0 === XV ? void 0 : XV.heldAtBackstop);
        null !== PV && rV(PV);
        for (const pV of this.programLines.summaryLines(null === XV || void 0 === XV ? void 0 : XV.links, null === XV || void 0 === XV ? void 0 : XV.programUse, VV, this.hidden.totals(VV))) rV(pV);
        const tV = this.compileSummary.line(null === XV || void 0 === XV ? void 0 : XV.compiles, VV);
        if (null !== tV && rV(tV), void 0 !== (null === XV || void 0 === XV ? void 0 : XV.prejoin) && XV.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = XV.prejoin;
          const VV = (0, fV.j)();
          rV(`prejoin ${XV.prejoin}${null===VV?"":`; ${VV}`}`)
        }
      }
      logGrid() {
        var VV;
        const XV = null === (VV = window.bloxdRenderDebug) || void 0 === VV ? void 0 : VV.gridFaces;
        this.gridLogged || void 0 === XV || (this.gridLogged = !0, rV(`gl1 grid ${XV}`))
      }
      logRenderer() {
        var VV, XV;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const PV = window.bloxdRenderDebug,
          tV = (0, IV.t)(),
          pV = void 0 === (null === PV || void 0 === PV ? void 0 : PV.parallelCompile) ? "" : `; parallel compile ${PV.parallelCompile}`;
        rV(`renderer gl ${tV?`${tV.vendor} / ${tV.renderer}`:"(not read)"}; terrain fetch ${null!==(VV=null===PV||void 0===PV?void 0:PV.fetch)&&void 0!==VV?VV:"(not noted)"}${pV}`), rV(`renderer caps ${null!==(XV=null===PV||void 0===PV?void 0:PV.caps)&&void 0!==XV?XV:"(not noted)"}`), (0, fV.h)(this.webGpu) && rV("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let dV = null;

    function aV(VV) {
      return (0, LV.g)(), dV ??= new WV(VV), dV
    }
  },
  6088: (VV, XV, PV) => {
    function tV(VV) {
      if (null === VV) return "backend: none picked (no renderer build)";
      const XV = VV.adapter ? `${VV.adapter.vendor}/${VV.adapter.architecture}` : "none";
      return `backend ${VV.backend}: reason ${VV.reason}, source ${VV.source}, adapter ${XV}`
    }
    PV.d(XV, {
      d: () => tV
    })
  },
  36278: (VV, XV, PV) => {
    function tV(VV) {
      return `hidden ${VV.changes} changes, ${Math.round(VV.hiddenMs)} ms`
    }
    PV.d(XV, {
      e: () => pV,
      h: () => tV
    });
    class pV {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(VV) {
        this.changes++, document.hidden ? this.hiddenSinceMs = VV : this.hiddenSinceMs >= 0 && (this.hiddenMs += VV - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(VV) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? VV - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44142: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      f: () => fV,
      g: () => SV
    });
    var tV = PV(43896),
      pV = PV(39051);

    function fV(VV) {
      if (VV.queries.drawCensus() < tV.Db.BYTES) return null;
      const XV = VV.memoryData(VV.scratch(), tV.Db.BYTES, 4, "the draw census");
      return null === XV ? null : {
        terrainOpaque: tV.Db.terrainOpaque(XV, 0),
        terrainTransparent: tV.Db.terrainTransparent(XV, 0),
        terrainPack: tV.Db.terrainPack(XV, 0),
        earthSky: tV.Db.earthSky(XV, 0),
        skyMeshes: tV.Db.skyMeshes(XV, 0),
        regular: tV.Db.regular(XV, 0),
        thin: tV.Db.thin(XV, 0),
        line: tV.Db.line(XV, 0),
        text: tV.Db.text(XV, 0),
        particles: tV.Db.particles(XV, 0),
        terrainParts: tV.Db.terrainParts(XV, 0),
        terrainCompiling: tV.Db.terrainCompiling(XV, 0),
        ringCopiesMax: tV.Db.ringCopiesMax(XV, 0),
        ringBusyWrites: tV.Db.ringBusyWrites(XV, 0),
        glCalls: tV.Db.glCalls(XV, 0),
        glDraws: tV.Db.glDraws(XV, 0),
        glBufferBinds: tV.Db.glBufferBinds(XV, 0),
        glRangeBinds: tV.Db.glRangeBinds(XV, 0),
        glAttributes: tV.Db.glAttributes(XV, 0),
        glUniforms: tV.Db.glUniforms(XV, 0),
        glBufferWrites: tV.Db.glBufferWrites(XV, 0),
        glBufferBytes: tV.Db.glBufferBytes(XV, 0),
        glTextureUploads: tV.Db.glTextureUploads(XV, 0),
        glTextureBytes: tV.Db.glTextureBytes(XV, 0),
        glPrograms: tV.Db.glPrograms(XV, 0),
        glTextureBinds: tV.Db.glTextureBinds(XV, 0)
      }
    }

    function IV(VV) {
      const {
        terrainOpaque: XV,
        terrainTransparent: PV,
        earthSky: tV,
        skyMeshes: pV,
        regular: fV,
        thin: IV,
        line: SV,
        text: gV,
        particles: jV
      } = VV;
      return XV + PV + tV + pV + fV + IV + SV + gV + jV
    }

    function SV() {
      const VV = (0, pV.g)();
      return !0 === (null === VV || void 0 === VV ? void 0 : VV.isCoreRunning) ? function(VV) {
        const XV = fV(VV);
        if (null === XV) return [];
        const {
          terrainOpaque: PV,
          terrainTransparent: tV,
          terrainPack: pV,
          earthSky: SV,
          skyMeshes: gV,
          regular: jV,
          thin: ZV,
          line: cV,
          text: bV,
          particles: kV
        } = XV;
        return [{
          label: "Drawn",
          value: `${IV(XV)}`
        }, {
          label: "Terrain",
          value: `${PV} opaque / ${tV} transparent (${pV} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${jV} / ${ZV}`
        }, {
          label: "Text / Lines",
          value: `${bV} / ${cV}`
        }, {
          label: "Sky / Particles",
          value: `${SV+gV} / ${kV}`
        }]
      }(VV.api) : []
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);