export const id = 64;
export const ids = [64];
export const modules = {
  58618: (PP, JP, RP) => {
    RP.d(JP, {
      startRenderLite: () => rP
    });
    var AP = RP(3038),
      fP = RP(1054),
      sP = RP(5162),
      SP = RP(825),
      GP = RP(6854),
      lP = RP(45411),
      wP = RP(6846),
      IP = RP(39660),
      gP = RP(39781),
      jP = RP(39736),
      vP = RP(4492);
    var yP = RP(6150),
      zP = RP(36928);
    const pP = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class xP {
      constructor(PP) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = PP
      }
      line(PP, JP) {
        const RP = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === PP || PP === this.noted || JP - this.atMs < RP ? null : (this.noted = PP, this.lines++, this.atMs = JP, `${this.label}: ${PP}`)
      }
    }
    class LP {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new xP("gl links"), this.programUse = new xP("gl programs")
      }
      linkLines(PP) {
        if (!PP) return [];
        const [JP, ...RP] = PP.split("\n"), AP = Number(JP), fP = AP - this.linkLinesLogged, sP = RP.slice(Math.max(0, -fP));
        return this.linkLinesLogged = AP + RP.length, fP > 0 ? [`gl link lines: ${fP} not logged`, ...sP] : sP
      }
      failures(PP) {
        const JP = PP ? PP.split(" ") : [],
          RP = JP.slice(this.failuresLogged).map((PP => {
            var JP;
            const [RP, AP] = PP.split(":"), fP = null !== (JP = pP.get(RP.slice(-1))) && void 0 !== JP ? JP : "";
            return `gl link failed: program row ${parseInt(RP)}${fP}, read ${AP} ms after issue`
          }));
        return this.failuresLogged = JP.length, RP
      }
      heldAtBackstop(PP) {
        return this.heldLogged || void 0 === PP ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${PP}`)
      }
      summaryLines(PP, JP, RP, AP) {
        const fP = this.links.line(PP, RP);
        return [fP && `${fP}; tab ${(0,zP.e)(AP)}`, this.programUse.line(JP, RP)].filter((PP => null !== PP))
      }
    }
    var HP = RP(6699);
    class ZP {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(PP, JP, RP) {
        if ("none" !== JP && (this.frames++, "paced" === JP && this.paced++, "drawn" === JP)) {
          if (this.drawn++, this.renderUs += RP, this.renderUsMax = Math.max(this.renderUsMax, RP), null !== this.lastDrawnMs) {
            const JP = PP - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, JP), JP >= 50 && this.longGaps++
          }
          this.lastDrawnMs = PP
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const PP = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, PP
      }
    }

    function nP(PP) {
      return (PP / 1048576).toFixed(1)
    }

    function DP(PP, JP) {
      const RP = PP / JP;
      return RP >= 10 ? `${Math.round(RP)}` : RP.toFixed(1).replace(/\.0$/, "")
    }

    function TP(PP, JP) {
      return `${(PP/JP/1024).toFixed(1)} KiB`
    }
    const hP = [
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
      aP = 2 ** 31;

    function YP(PP, JP) {
      const RP = JP.windowMs / 1e3,
        AP = [`${Math.round(RP)}s: ${PP.drawn} drawn (${(PP.drawn/RP).toFixed(1)}/s), ${PP.paced} paced, ${PP.frames-PP.drawn-PP.paced} skipped`, `gap max ${Math.round(PP.gapMaxMs)} ms, ${PP.longGaps} over 50 ms`, `render cpu ${PP.drawn?(PP.renderUs/PP.drawn/1e3).toFixed(2):"-"} ms mean, ${(PP.renderUsMax/1e3).toFixed(1)} max`];
      null !== JP.gpu && AP.push(`gpu ${JP.gpu.timed?(JP.gpu.us/JP.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${JP.gpu.timed} timed`);
      const fP = JP.census;
      AP.push(null === fP ? "draws none yet" : `draws ${(0,lP.d)(fP)} (terrain ${fP.terrainOpaque}+${fP.terrainTransparent}, pack ${fP.terrainPack}, meshes ${fP.regular+fP.thin+fP.line+fP.text} (${fP.text} text, ${fP.thin} thin, ${fP.line} line), sky ${fP.earthSky+fP.skyMeshes}, particles ${fP.particles})`), null !== fP && fP.ringCopiesMax > 0 && AP.push(`frame rings ${fP.ringCopiesMax} copies max, ${fP.ringBusyWrites} busy writes so far`);
      const sP = null !== fP && null !== JP.censusBefore ? function(PP, JP, RP) {
        const AP = RP => JP[RP] - PP[RP] >>> 0,
          fP = AP("glCalls");
        if (RP <= 0 || 0 === fP || fP >= aP) return null;
        let sP = fP;
        const SP = [];
        for (const [GP, lP, wP] of hP) {
          const PP = AP(GP),
            JP = void 0 === wP ? 0 : AP(wP);
          if (sP -= PP, sP < 0 || JP >= aP) return null;
          SP.push(`${lP} ${DP(PP,RP)}${void 0===wP?"":` of ${TP(JP,RP)}`}`)
        }
        return `gl calls ${DP(fP,RP)} a drawn frame (${SP.join(", ")}, other ${DP(sP,RP)})`
      }(JP.censusBefore, fP, PP.drawn) : null;
      null !== sP && AP.push(sP);
      const SP = null === JP.gpuBytesBefore ? "" : ` (${JP.gpuBytes>=JP.gpuBytesBefore?"+":"-"}${nP(Math.abs(JP.gpuBytes-JP.gpuBytesBefore))})`;
      return AP.push(`gpu mem ${nP(JP.gpuBytes)} MiB${SP}`), AP.push(`pending ${JP.pending}`, "terrain " + (JP.terrainDrawn ? "drawn" : "not drawn yet")), JP.eventsUnlogged > 0 && AP.push(`${JP.eventsUnlogged} events unlogged`), AP.join("; ")
    }
    class iP {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(PP) {
        return this.logged >= 20 || this.seen.has(PP) ? (this.unlogged++, null) : (this.seen.add(PP), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${PP}` : PP)
      }
      takeUnlogged() {
        const PP = this.unlogged;
        return this.unlogged = 0, PP
      }
    }

    function WP(PP) {
      (0, vP.e)("renderlite", PP)
    }
    class mP {
      constructor(PP) {
        this.frames = new ZP, this.events = new iP, this.programLines = new LP, this.compileSummary = new xP("webgpu compiles"), this.hidden = new zP.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const PP = performance.now();
          this.hidden.changed(PP), this.restartWindow(PP)
        }, this.cg = () => {
          var PP, JP;
          const RP = this.session,
            fP = (0, gP.h)(),
            sP = performance.now();
          var SP;
          if (this.logLinks(sP), this.logGrid(), null === RP || RP.isStopped || !0 !== (null === fP || void 0 === fP ? void 0 : fP.isCoreRunning)) return null === (SP = window.bloxdRenderDebug) || void 0 === SP || delete SP.meshMaterials, void this.restartWindow(sP);
          if (document.hidden) return;
          if (sP - this.windowStart < 2500) return;
          if (! function(PP) {
              return PP < 12 || (PP - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const wP = RP.headerWord(GP.K.GpuTimed),
            jP = RP.headerWord(GP.K.GpuFrameUs),
            vP = this.sampled === RP ? {
              timed: wP - this.gpuTimed >>> 0,
              us: jP - this.gpuUs >>> 0
            } : null,
            yP = (0, lP.h)(fP.api),
            zP = this.sampled === RP ? this.censusAtStart : null;
          this.censusAtStart = yP, this.sampled = RP, this.gpuTimed = wP, this.gpuUs = jP;
          const pP = null !== (PP = null === (JP = (0, IP.P)((0, AP.D)())) || void 0 === JP ? void 0 : JP.dSP()) && void 0 !== PP ? PP : 0;
          WP(YP(this.frames.take(), {
            windowMs: sP - this.windowStart,
            gpu: vP,
            census: yP,
            censusBefore: zP,
            gpuBytes: pP,
            gpuBytesBefore: this.gpuBytes,
            pending: RP.headerWord(GP.K.RenderPending),
            terrainDrawn: 0 !== (RP.headerWord(GP.K.LoadSteps) & GP.X.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const xP = window.bloxdRenderDebug;
          void 0 !== (null === xP || void 0 === xP ? void 0 : xP.meshMaterials) && (WP(`mesh materials ${xP.meshMaterials}`), delete xP.meshMaterials), this.gpuBytes = pP, this.windowStart = sP
        }, this.webGpu = "webgpu" === (null === PP || void 0 === PP ? void 0 : PP.backend), WP(`${(0,HP.d)(PP)}; client ${fP.v.client} (${fP.v.reason})`), setInterval(this.cg, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(PP, JP, RP) {
        var AP;
        this.session !== PP && (null === (AP = window.bloxdRenderDebug) || void 0 === AP || delete AP.meshMaterials);
        this.session = PP, this.frames.frame(JP, RP, "drawn" === RP ? PP.headerWord(GP.K.RenderUs) : 0)
      }
      coreErrors(PP) {
        for (const {
            code: AP,
            detail: fP
          }
          of PP) {
          var JP, RP;
          if (AP >= GP.n.RenderDeviceLost && AP <= GP.n.RenderSerialLinks) this.event(`render error ${(0,wP.be)(AP)}${null!==(JP=null===(RP=(0,jP.e)(AP,fP))||void 0===RP?void 0:RP.words)&&void 0!==JP?JP:""} (detail ${fP})`)
        }
      }
      reload(PP, JP, RP, AP) {
        this.censusAtStart = null, this.event(`render reload: ${PP?"webgpu":"gl"} ${RP}, losses ${JP}${void 0===AP?"":`: ${AP}`}`)
      }
      glContextLost(PP, JP, RP) {
        const AP = null === JP || void 0 === JP ? void 0 : JP.split(" "),
          fP = 3 === (null === AP || void 0 === AP ? void 0 : AP.length) ? `vertex arrays ${AP[0]}, keyed draws peak ${AP[1]} (sweep floor ${AP[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${PP?"in game":"at home"}: ${fP}, render distance ${null!==RP&&void 0!==RP?RP:"none"}`)
      }
      playable(PP) {
        WP(function(PP) {
          let {
            at: JP,
            sinceBoundMs: RP,
            rendererBound: AP,
            shownBy: fP
          } = PP;
          return `first view playable at ${JP} ms, ${null===RP?"player never bound":`${Math.round(RP)} ms since the player was bound`}, ${null!==fP?`by the ${fP.backstop} backstop, ${fP.cause}`:AP?"drawn whole":"no renderer"}`
        }(PP))
      }
      crashed(PP) {
        let {
          site: JP,
          error: RP,
          header: AP
        } = PP;
        const fP = null !== AP && 0 !== AP.lastError ? `, last error ${(0,wP.be)(AP.lastError)} (detail ${AP.lastErrorDetail})` : "",
          sP = RP instanceof Error ? `${RP.name}: ${RP.message}` : null === RP || void 0 === RP ? "" : String(RP);
        this.event(`core stopped at ${JP}${fP}${sP&&`: ${sP}`}`)
      }
      event(PP) {
        const JP = this.events.admit(PP);
        null !== JP && WP(JP)
      }
      restartWindow(PP) {
        this.frames.restart(), this.windowStart = PP;
        const JP = this.session,
          RP = (0, gP.h)();
        this.censusAtStart = null === JP || JP.isStopped || !0 !== (null === RP || void 0 === RP ? void 0 : RP.isCoreRunning) ? null : (0, lP.h)(RP.api), null === JP || JP.isStopped ? this.sampled = null : (this.sampled = JP, this.gpuTimed = JP.headerWord(GP.K.GpuTimed), this.gpuUs = JP.headerWord(GP.K.GpuFrameUs))
      }
      logLinks(PP) {
        const JP = window.bloxdRenderDebug;
        for (const fP of this.programLines.failures(null === JP || void 0 === JP ? void 0 : JP.linkFailures)) this.event(fP);
        for (const fP of this.programLines.linkLines(null === JP || void 0 === JP ? void 0 : JP.linkLines)) WP(fP);
        const RP = this.programLines.heldAtBackstop(null === JP || void 0 === JP ? void 0 : JP.heldAtBackstop);
        null !== RP && WP(RP);
        for (const fP of this.programLines.summaryLines(null === JP || void 0 === JP ? void 0 : JP.links, null === JP || void 0 === JP ? void 0 : JP.programUse, PP, this.hidden.totals(PP))) WP(fP);
        const AP = this.compileSummary.line(null === JP || void 0 === JP ? void 0 : JP.compiles, PP);
        if (null !== AP && WP(AP), void 0 !== (null === JP || void 0 === JP ? void 0 : JP.prejoin) && JP.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = JP.prejoin;
          const PP = (0, sP.j)();
          WP(`prejoin ${JP.prejoin}${null===PP?"":`; ${PP}`}`)
        }
        void 0 !== (null === JP || void 0 === JP ? void 0 : JP.underwaterPrewarm) && JP.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = JP.underwaterPrewarm, WP(`underwater ${JP.underwaterPrewarm}`))
      }
      logGrid() {
        var PP;
        const JP = null === (PP = window.bloxdRenderDebug) || void 0 === PP ? void 0 : PP.gridFaces;
        this.gridLogged || void 0 === JP || (this.gridLogged = !0, WP(`gl1 grid ${JP}`))
      }
      logRenderer() {
        var PP, JP;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const RP = window.bloxdRenderDebug,
          AP = (0, SP.x)(),
          fP = void 0 === (null === RP || void 0 === RP ? void 0 : RP.parallelCompile) ? "" : `; parallel compile ${RP.parallelCompile}`;
        WP(`renderer gl ${AP?`${AP.vendor} / ${AP.renderer}`:"(not read)"}; terrain fetch ${null!==(PP=null===RP||void 0===RP?void 0:RP.fetch)&&void 0!==PP?PP:"(not noted)"}${fP}`), WP(`renderer caps ${null!==(JP=null===RP||void 0===RP?void 0:RP.caps)&&void 0!==JP?JP:"(not noted)"}`), (0, sP.f)(this.webGpu) && WP("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let OP = null;

    function rP(PP) {
      return (0, yP.i)(), OP ??= new mP(PP), OP
    }
  },
  6699: (PP, JP, RP) => {
    function AP(PP) {
      if (null === PP) return "backend: none picked (no renderer build)";
      const JP = PP.adapter ? `${PP.adapter.vendor}/${PP.adapter.architecture}` : "none";
      return `backend ${PP.backend}: reason ${PP.reason}, source ${PP.source}, adapter ${JP}`
    }
    RP.d(JP, {
      d: () => AP
    })
  },
  36928: (PP, JP, RP) => {
    function AP(PP) {
      return `hidden ${PP.changes} changes, ${Math.round(PP.hiddenMs)} ms`
    }
    RP.d(JP, {
      b: () => fP,
      e: () => AP
    });
    class fP {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(PP) {
        this.changes++, document.hidden ? this.hiddenSinceMs = PP : this.hiddenSinceMs >= 0 && (this.hiddenMs += PP - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(PP) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? PP - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  45411: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      h: () => sP,
      l: () => GP
    });
    var AP = RP(45122),
      fP = RP(39781);

    function sP(PP) {
      if (PP.queries.drawCensus() < AP.wb.BYTES) return null;
      const JP = PP.memoryData(PP.scratch(), AP.wb.BYTES, 4, "the draw census");
      return null === JP ? null : {
        terrainOpaque: AP.wb.terrainOpaque(JP, 0),
        terrainTransparent: AP.wb.terrainTransparent(JP, 0),
        terrainPack: AP.wb.terrainPack(JP, 0),
        earthSky: AP.wb.earthSky(JP, 0),
        skyMeshes: AP.wb.skyMeshes(JP, 0),
        regular: AP.wb.regular(JP, 0),
        thin: AP.wb.thin(JP, 0),
        line: AP.wb.line(JP, 0),
        text: AP.wb.text(JP, 0),
        particles: AP.wb.particles(JP, 0),
        terrainParts: AP.wb.terrainParts(JP, 0),
        terrainCompiling: AP.wb.terrainCompiling(JP, 0),
        ringCopiesMax: AP.wb.ringCopiesMax(JP, 0),
        ringBusyWrites: AP.wb.ringBusyWrites(JP, 0),
        glCalls: AP.wb.glCalls(JP, 0),
        glDraws: AP.wb.glDraws(JP, 0),
        glBufferBinds: AP.wb.glBufferBinds(JP, 0),
        glRangeBinds: AP.wb.glRangeBinds(JP, 0),
        glAttributes: AP.wb.glAttributes(JP, 0),
        glUniforms: AP.wb.glUniforms(JP, 0),
        glBufferWrites: AP.wb.glBufferWrites(JP, 0),
        glBufferBytes: AP.wb.glBufferBytes(JP, 0),
        glTextureUploads: AP.wb.glTextureUploads(JP, 0),
        glTextureBytes: AP.wb.glTextureBytes(JP, 0),
        glPrograms: AP.wb.glPrograms(JP, 0),
        glTextureBinds: AP.wb.glTextureBinds(JP, 0)
      }
    }

    function SP(PP) {
      const {
        terrainOpaque: JP,
        terrainTransparent: RP,
        earthSky: AP,
        skyMeshes: fP,
        regular: sP,
        thin: SP,
        line: GP,
        text: lP,
        particles: wP
      } = PP;
      return JP + RP + AP + fP + sP + SP + GP + lP + wP
    }

    function GP() {
      const PP = (0, fP.h)();
      return !0 === (null === PP || void 0 === PP ? void 0 : PP.isCoreRunning) ? function(PP) {
        const JP = sP(PP);
        if (null === JP) return [];
        const {
          terrainOpaque: RP,
          terrainTransparent: AP,
          terrainPack: fP,
          earthSky: GP,
          skyMeshes: lP,
          regular: wP,
          thin: IP,
          line: gP,
          text: jP,
          particles: vP
        } = JP;
        return [{
          label: "Drawn",
          value: `${SP(JP)}`
        }, {
          label: "Terrain",
          value: `${RP} opaque / ${AP} transparent (${fP} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${wP} / ${IP}`
        }, {
          label: "Text / Lines",
          value: `${jP} / ${gP}`
        }, {
          label: "Sky / Particles",
          value: `${GP+lP} / ${vP}`
        }]
      }(PP.api) : []
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);