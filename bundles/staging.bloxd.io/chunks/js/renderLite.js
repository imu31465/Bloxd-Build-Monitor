export const id = 64;
export const ids = [64];
export const modules = {
  57653: (UU, uU, FU) => {
    FU.d(uU, {
      startRenderLite: () => SU
    });
    var tU = FU(2863),
      aU = FU(755),
      gU = FU(4791),
      pU = FU(139),
      nU = FU(6434),
      NU = FU(44674),
      dU = FU(6432),
      AU = FU(39254),
      oU = FU(39375),
      WU = FU(39323),
      KU = FU(4437),
      xU = FU(6025),
      LU = FU(36585);
    const eU = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class bU {
      constructor(UU) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = UU
      }
      line(UU, uU) {
        const FU = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === UU || UU === this.noted || uU - this.atMs < FU ? null : (this.noted = UU, this.lines++, this.atMs = uU, `${this.label}: ${UU}`)
      }
    }
    class qU {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new bU("gl links"), this.programUse = new bU("gl programs")
      }
      linkLines(UU) {
        if (!UU) return [];
        const [uU, ...FU] = UU.split("\n"), tU = Number(uU), aU = tU - this.linkLinesLogged, gU = FU.slice(Math.max(0, -aU));
        return this.linkLinesLogged = tU + FU.length, aU > 0 ? [`gl link lines: ${aU} not logged`, ...gU] : gU
      }
      failures(UU) {
        const uU = UU ? UU.split(" ") : [],
          FU = uU.slice(this.failuresLogged).map((UU => {
            var uU;
            const [FU, tU] = UU.split(":"), aU = null !== (uU = eU.get(FU.slice(-1))) && void 0 !== uU ? uU : "";
            return `gl link failed: program row ${parseInt(FU)}${aU}, read ${tU} ms after issue`
          }));
        return this.failuresLogged = uU.length, FU
      }
      heldAtBackstop(UU) {
        return this.heldLogged || void 0 === UU ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${UU}`)
      }
      summaryLines(UU, uU, FU, tU) {
        const aU = this.links.line(UU, FU);
        return [aU && `${aU}; tab ${(0,LU.f)(tU)}`, this.programUse.line(uU, FU)].filter((UU => null !== UU))
      }
    }
    var CU = FU(6286);
    class vU {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(UU, uU, FU) {
        if ("none" !== uU && (this.frames++, "paced" === uU && this.paced++, "drawn" === uU)) {
          if (this.drawn++, this.renderUs += FU, this.renderUsMax = Math.max(this.renderUsMax, FU), null !== this.lastDrawnMs) {
            const uU = UU - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, uU), uU >= 50 && this.longGaps++
          }
          this.lastDrawnMs = UU
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const UU = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, UU
      }
    }

    function iU(UU) {
      return (UU / 1048576).toFixed(1)
    }

    function sU(UU, uU) {
      const FU = UU / uU;
      return FU >= 10 ? `${Math.round(FU)}` : FU.toFixed(1).replace(/\.0$/, "")
    }

    function GU(UU, uU) {
      return `${(UU/uU/1024).toFixed(1)} KiB`
    }
    const PU = [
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
      hU = 2 ** 31;

    function EU(UU, uU) {
      const FU = uU.windowMs / 1e3,
        tU = [`${Math.round(FU)}s: ${UU.drawn} drawn (${(UU.drawn/FU).toFixed(1)}/s), ${UU.paced} paced, ${UU.frames-UU.drawn-UU.paced} skipped`, `gap max ${Math.round(UU.gapMaxMs)} ms, ${UU.longGaps} over 50 ms`, `render cpu ${UU.drawn?(UU.renderUs/UU.drawn/1e3).toFixed(2):"-"} ms mean, ${(UU.renderUsMax/1e3).toFixed(1)} max`];
      null !== uU.gpu && tU.push(`gpu ${uU.gpu.timed?(uU.gpu.us/uU.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${uU.gpu.timed} timed`);
      const aU = uU.census;
      tU.push(null === aU ? "draws none yet" : `draws ${(0,NU.d)(aU)} (terrain ${aU.terrainOpaque}+${aU.terrainTransparent}, pack ${aU.terrainPack}, meshes ${aU.regular+aU.thin+aU.line+aU.text} (${aU.text} text, ${aU.thin} thin, ${aU.line} line), sky ${aU.earthSky+aU.skyMeshes}, particles ${aU.particles})`), null !== aU && aU.ringCopiesMax > 0 && tU.push(`frame rings ${aU.ringCopiesMax} copies max, ${aU.ringBusyWrites} busy writes so far`);
      const gU = null !== aU && null !== uU.censusBefore ? function(UU, uU, FU) {
        const tU = FU => uU[FU] - UU[FU] >>> 0,
          aU = tU("glCalls");
        if (FU <= 0 || 0 === aU || aU >= hU) return null;
        let gU = aU;
        const pU = [];
        for (const [nU, NU, dU] of PU) {
          const UU = tU(nU),
            uU = void 0 === dU ? 0 : tU(dU);
          if (gU -= UU, gU < 0 || uU >= hU) return null;
          pU.push(`${NU} ${sU(UU,FU)}${void 0===dU?"":` of ${GU(uU,FU)}`}`)
        }
        return `gl calls ${sU(aU,FU)} a drawn frame (${pU.join(", ")}, other ${sU(gU,FU)})`
      }(uU.censusBefore, aU, UU.drawn) : null;
      null !== gU && tU.push(gU);
      const pU = null === uU.gpuBytesBefore ? "" : ` (${uU.gpuBytes>=uU.gpuBytesBefore?"+":"-"}${iU(Math.abs(uU.gpuBytes-uU.gpuBytesBefore))})`;
      return tU.push(`gpu mem ${iU(uU.gpuBytes)} MiB${pU}`), tU.push(`pending ${uU.pending}`, "terrain " + (uU.terrainDrawn ? "drawn" : "not drawn yet")), uU.eventsUnlogged > 0 && tU.push(`${uU.eventsUnlogged} events unlogged`), tU.join("; ")
    }
    class yU {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(UU) {
        return this.logged >= 20 || this.seen.has(UU) ? (this.unlogged++, null) : (this.seen.add(UU), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${UU}` : UU)
      }
      takeUnlogged() {
        const UU = this.unlogged;
        return this.unlogged = 0, UU
      }
    }

    function cU(UU) {
      (0, KU.l)("renderlite", UU)
    }
    class zU {
      constructor(UU) {
        this.frames = new vU, this.events = new yU, this.programLines = new qU, this.compileSummary = new bU("webgpu compiles"), this.hidden = new LU.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const UU = performance.now();
          this.hidden.changed(UU), this.restartWindow(UU)
        }, this.Bo = () => {
          var UU, uU;
          const FU = this.session,
            aU = (0, oU.l)(),
            gU = performance.now();
          var pU;
          if (this.logLinks(gU), this.logGrid(), null === FU || FU.isStopped || !0 !== (null === aU || void 0 === aU ? void 0 : aU.isCoreRunning)) return null === (pU = window.bloxdRenderDebug) || void 0 === pU || delete pU.meshMaterials, void this.restartWindow(gU);
          if (document.hidden) return;
          if (gU - this.windowStart < 2500) return;
          if (! function(UU) {
              return UU < 12 || (UU - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const dU = FU.headerWord(nU.K.GpuTimed),
            WU = FU.headerWord(nU.K.GpuFrameUs),
            KU = this.sampled === FU ? {
              timed: dU - this.gpuTimed >>> 0,
              us: WU - this.gpuUs >>> 0
            } : null,
            xU = (0, NU.f)(aU.api),
            LU = this.sampled === FU ? this.censusAtStart : null;
          this.censusAtStart = xU, this.sampled = FU, this.gpuTimed = dU, this.gpuUs = WU;
          const eU = null !== (UU = null === (uU = (0, AU.S)((0, tU.C)())) || void 0 === uU ? void 0 : uU.wgU()) && void 0 !== UU ? UU : 0;
          cU(EU(this.frames.take(), {
            windowMs: gU - this.windowStart,
            gpu: KU,
            census: xU,
            censusBefore: LU,
            gpuBytes: eU,
            gpuBytesBefore: this.gpuBytes,
            pending: FU.headerWord(nU.K.RenderPending),
            terrainDrawn: 0 !== (FU.headerWord(nU.K.LoadSteps) & nU.Z.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const bU = window.bloxdRenderDebug;
          void 0 !== (null === bU || void 0 === bU ? void 0 : bU.meshMaterials) && (cU(`mesh materials ${bU.meshMaterials}`), delete bU.meshMaterials), this.gpuBytes = eU, this.windowStart = gU
        }, this.webGpu = "webgpu" === (null === UU || void 0 === UU ? void 0 : UU.backend), cU(`${(0,CU.c)(UU)}; client ${aU.x.client} (${aU.x.reason})`), setInterval(this.Bo, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(UU, uU, FU) {
        var tU;
        this.session !== UU && (null === (tU = window.bloxdRenderDebug) || void 0 === tU || delete tU.meshMaterials);
        this.session = UU, this.frames.frame(uU, FU, "drawn" === FU ? UU.headerWord(nU.K.RenderUs) : 0)
      }
      coreErrors(UU) {
        for (const {
            code: tU,
            detail: aU
          }
          of UU) {
          var uU, FU;
          if (tU >= nU.q.RenderDeviceLost && tU <= nU.q.RenderSerialLinks) this.event(`render error ${(0,dU.fe)(tU)}${null!==(uU=null===(FU=(0,WU.d)(tU,aU))||void 0===FU?void 0:FU.words)&&void 0!==uU?uU:""} (detail ${aU})`)
        }
      }
      reload(UU, uU, FU, tU) {
        this.censusAtStart = null, this.event(`render reload: ${UU?"webgpu":"gl"} ${FU}, losses ${uU}${void 0===tU?"":`: ${tU}`}`)
      }
      glContextLost(UU, uU, FU) {
        const tU = null === uU || void 0 === uU ? void 0 : uU.split(" "),
          aU = 3 === (null === tU || void 0 === tU ? void 0 : tU.length) ? `vertex arrays ${tU[0]}, keyed draws peak ${tU[1]} (sweep floor ${tU[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${UU?"in game":"at home"}: ${aU}, render distance ${null!==FU&&void 0!==FU?FU:"none"}`)
      }
      crashed(UU) {
        let {
          site: uU,
          error: FU,
          header: tU
        } = UU;
        const aU = null !== tU && 0 !== tU.lastError ? `, last error ${(0,dU.fe)(tU.lastError)} (detail ${tU.lastErrorDetail})` : "",
          gU = FU instanceof Error ? `${FU.name}: ${FU.message}` : null === FU || void 0 === FU ? "" : String(FU);
        this.event(`core stopped at ${uU}${aU}${gU&&`: ${gU}`}`)
      }
      event(UU) {
        const uU = this.events.admit(UU);
        null !== uU && cU(uU)
      }
      restartWindow(UU) {
        this.frames.restart(), this.windowStart = UU;
        const uU = this.session,
          FU = (0, oU.l)();
        this.censusAtStart = null === uU || uU.isStopped || !0 !== (null === FU || void 0 === FU ? void 0 : FU.isCoreRunning) ? null : (0, NU.f)(FU.api), null === uU || uU.isStopped ? this.sampled = null : (this.sampled = uU, this.gpuTimed = uU.headerWord(nU.K.GpuTimed), this.gpuUs = uU.headerWord(nU.K.GpuFrameUs))
      }
      logLinks(UU) {
        const uU = window.bloxdRenderDebug;
        for (const aU of this.programLines.failures(null === uU || void 0 === uU ? void 0 : uU.linkFailures)) this.event(aU);
        for (const aU of this.programLines.linkLines(null === uU || void 0 === uU ? void 0 : uU.linkLines)) cU(aU);
        const FU = this.programLines.heldAtBackstop(null === uU || void 0 === uU ? void 0 : uU.heldAtBackstop);
        null !== FU && cU(FU);
        for (const aU of this.programLines.summaryLines(null === uU || void 0 === uU ? void 0 : uU.links, null === uU || void 0 === uU ? void 0 : uU.programUse, UU, this.hidden.totals(UU))) cU(aU);
        const tU = this.compileSummary.line(null === uU || void 0 === uU ? void 0 : uU.compiles, UU);
        if (null !== tU && cU(tU), void 0 !== (null === uU || void 0 === uU ? void 0 : uU.prejoin) && uU.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = uU.prejoin;
          const UU = (0, gU.f)();
          cU(`prejoin ${uU.prejoin}${null===UU?"":`; ${UU}`}`)
        }
      }
      logGrid() {
        var UU;
        const uU = null === (UU = window.bloxdRenderDebug) || void 0 === UU ? void 0 : UU.gridFaces;
        this.gridLogged || void 0 === uU || (this.gridLogged = !0, cU(`gl1 grid ${uU}`))
      }
      logRenderer() {
        var UU, uU;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const FU = window.bloxdRenderDebug,
          tU = (0, pU.s)(),
          aU = void 0 === (null === FU || void 0 === FU ? void 0 : FU.parallelCompile) ? "" : `; parallel compile ${FU.parallelCompile}`;
        cU(`renderer gl ${tU?`${tU.vendor} / ${tU.renderer}`:"(not read)"}; terrain fetch ${null!==(UU=null===FU||void 0===FU?void 0:FU.fetch)&&void 0!==UU?UU:"(not noted)"}${aU}`), cU(`renderer caps ${null!==(uU=null===FU||void 0===FU?void 0:FU.caps)&&void 0!==uU?uU:"(not noted)"}`), (0, gU.e)(this.webGpu) && cU("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let JU = null;

    function SU(UU) {
      return (0, xU.f)(), JU ??= new zU(UU), JU
    }
  },
  6286: (UU, uU, FU) => {
    function tU(UU) {
      if (null === UU) return "backend: none picked (no renderer build)";
      const uU = UU.adapter ? `${UU.adapter.vendor}/${UU.adapter.architecture}` : "none";
      return `backend ${UU.backend}: reason ${UU.reason}, source ${UU.source}, adapter ${uU}`
    }
    FU.d(uU, {
      c: () => tU
    })
  },
  36585: (UU, uU, FU) => {
    function tU(UU) {
      return `hidden ${UU.changes} changes, ${Math.round(UU.hiddenMs)} ms`
    }
    FU.d(uU, {
      b: () => aU,
      f: () => tU
    });
    class aU {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(UU) {
        this.changes++, document.hidden ? this.hiddenSinceMs = UU : this.hiddenSinceMs >= 0 && (this.hiddenMs += UU - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(UU) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? UU - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44674: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      f: () => gU,
      j: () => nU
    });
    var tU = FU(44372),
      aU = FU(39375);

    function gU(UU) {
      if (UU.queries.drawCensus() < tU.Gb.BYTES) return null;
      const uU = UU.memoryData(UU.scratch(), tU.Gb.BYTES, 4, "the draw census");
      return null === uU ? null : {
        terrainOpaque: tU.Gb.terrainOpaque(uU, 0),
        terrainTransparent: tU.Gb.terrainTransparent(uU, 0),
        terrainPack: tU.Gb.terrainPack(uU, 0),
        earthSky: tU.Gb.earthSky(uU, 0),
        skyMeshes: tU.Gb.skyMeshes(uU, 0),
        regular: tU.Gb.regular(uU, 0),
        thin: tU.Gb.thin(uU, 0),
        line: tU.Gb.line(uU, 0),
        text: tU.Gb.text(uU, 0),
        particles: tU.Gb.particles(uU, 0),
        terrainParts: tU.Gb.terrainParts(uU, 0),
        terrainCompiling: tU.Gb.terrainCompiling(uU, 0),
        ringCopiesMax: tU.Gb.ringCopiesMax(uU, 0),
        ringBusyWrites: tU.Gb.ringBusyWrites(uU, 0),
        glCalls: tU.Gb.glCalls(uU, 0),
        glDraws: tU.Gb.glDraws(uU, 0),
        glBufferBinds: tU.Gb.glBufferBinds(uU, 0),
        glRangeBinds: tU.Gb.glRangeBinds(uU, 0),
        glAttributes: tU.Gb.glAttributes(uU, 0),
        glUniforms: tU.Gb.glUniforms(uU, 0),
        glBufferWrites: tU.Gb.glBufferWrites(uU, 0),
        glBufferBytes: tU.Gb.glBufferBytes(uU, 0),
        glTextureUploads: tU.Gb.glTextureUploads(uU, 0),
        glTextureBytes: tU.Gb.glTextureBytes(uU, 0),
        glPrograms: tU.Gb.glPrograms(uU, 0),
        glTextureBinds: tU.Gb.glTextureBinds(uU, 0)
      }
    }

    function pU(UU) {
      const {
        terrainOpaque: uU,
        terrainTransparent: FU,
        earthSky: tU,
        skyMeshes: aU,
        regular: gU,
        thin: pU,
        line: nU,
        text: NU,
        particles: dU
      } = UU;
      return uU + FU + tU + aU + gU + pU + nU + NU + dU
    }

    function nU() {
      const UU = (0, aU.l)();
      return !0 === (null === UU || void 0 === UU ? void 0 : UU.isCoreRunning) ? function(UU) {
        const uU = gU(UU);
        if (null === uU) return [];
        const {
          terrainOpaque: FU,
          terrainTransparent: tU,
          terrainPack: aU,
          earthSky: nU,
          skyMeshes: NU,
          regular: dU,
          thin: AU,
          line: oU,
          text: WU,
          particles: KU
        } = uU;
        return [{
          label: "Drawn",
          value: `${pU(uU)}`
        }, {
          label: "Terrain",
          value: `${FU} opaque / ${tU} transparent (${aU} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${dU} / ${AU}`
        }, {
          label: "Text / Lines",
          value: `${WU} / ${oU}`
        }, {
          label: "Sky / Particles",
          value: `${nU+NU} / ${KU}`
        }]
      }(UU.api) : []
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);