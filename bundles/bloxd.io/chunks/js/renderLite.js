export const id = 64;
export const ids = [64];
export const modules = {
  57472: (ss, Ms, qs) => {
    qs.d(Ms, {
      startRenderLite: () => Is
    });
    var Ps = qs(2794),
      as = qs(1048),
      Ys = qs(4638),
      bs = qs(821),
      gs = qs(6512),
      vs = qs(44381),
      Fs = qs(6510),
      zs = qs(38892),
      Xs = qs(38999),
      ds = qs(38953),
      os = qs(4321),
      Bs = qs(5861),
      Os = qs(36278);
    const is = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Ds {
      constructor(ss) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = ss
      }
      line(ss, Ms) {
        const qs = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === ss || ss === this.noted || Ms - this.atMs < qs ? null : (this.noted = ss, this.lines++, this.atMs = Ms, `${this.label}: ${ss}`)
      }
    }
    class ts {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Ds("gl links"), this.programUse = new Ds("gl programs")
      }
      linkLines(ss) {
        if (!ss) return [];
        const [Ms, ...qs] = ss.split("\n"), Ps = Number(Ms), as = Ps - this.linkLinesLogged, Ys = qs.slice(Math.max(0, -as));
        return this.linkLinesLogged = Ps + qs.length, as > 0 ? [`gl link lines: ${as} not logged`, ...Ys] : Ys
      }
      failures(ss) {
        const Ms = ss ? ss.split(" ") : [],
          qs = Ms.slice(this.failuresLogged).map((ss => {
            var Ms;
            const [qs, Ps] = ss.split(":"), as = null !== (Ms = is.get(qs.slice(-1))) && void 0 !== Ms ? Ms : "";
            return `gl link failed: program row ${parseInt(qs)}${as}, read ${Ps} ms after issue`
          }));
        return this.failuresLogged = Ms.length, qs
      }
      heldAtBackstop(ss) {
        return this.heldLogged || void 0 === ss ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ss}`)
      }
      summaryLines(ss, Ms, qs, Ps) {
        const as = this.links.line(ss, qs);
        return [as && `${as}; tab ${(0,Os.f)(Ps)}`, this.programUse.line(Ms, qs)].filter((ss => null !== ss))
      }
    }
    var Gs = qs(6367);
    class Zs {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(ss, Ms, qs) {
        if ("none" !== Ms && (this.frames++, "paced" === Ms && this.paced++, "drawn" === Ms)) {
          if (this.drawn++, this.renderUs += qs, this.renderUsMax = Math.max(this.renderUsMax, qs), null !== this.lastDrawnMs) {
            const Ms = ss - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, Ms), Ms >= 50 && this.longGaps++
          }
          this.lastDrawnMs = ss
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const ss = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, ss
      }
    }

    function Us(ss) {
      return (ss / 1048576).toFixed(1)
    }

    function Qs(ss, Ms) {
      const qs = ss / Ms;
      return qs >= 10 ? `${Math.round(qs)}` : qs.toFixed(1).replace(/\.0$/, "")
    }

    function Ws(ss, Ms) {
      return `${(ss/Ms/1024).toFixed(1)} KiB`
    }
    const Es = [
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
      cs = 2 ** 31;

    function Ss(ss, Ms) {
      const qs = Ms.windowMs / 1e3,
        Ps = [`${Math.round(qs)}s: ${ss.drawn} drawn (${(ss.drawn/qs).toFixed(1)}/s), ${ss.paced} paced, ${ss.frames-ss.drawn-ss.paced} skipped`, `gap max ${Math.round(ss.gapMaxMs)} ms, ${ss.longGaps} over 50 ms`, `render cpu ${ss.drawn?(ss.renderUs/ss.drawn/1e3).toFixed(2):"-"} ms mean, ${(ss.renderUsMax/1e3).toFixed(1)} max`];
      null !== Ms.gpu && Ps.push(`gpu ${Ms.gpu.timed?(Ms.gpu.us/Ms.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Ms.gpu.timed} timed`);
      const as = Ms.census;
      Ps.push(null === as ? "draws none yet" : `draws ${(0,vs.d)(as)} (terrain ${as.terrainOpaque}+${as.terrainTransparent}, pack ${as.terrainPack}, meshes ${as.regular+as.thin+as.line+as.text} (${as.text} text, ${as.thin} thin, ${as.line} line), sky ${as.earthSky+as.skyMeshes}, particles ${as.particles})`), null !== as && as.ringCopiesMax > 0 && Ps.push(`frame rings ${as.ringCopiesMax} copies max, ${as.ringBusyWrites} busy writes so far`);
      const Ys = null !== as && null !== Ms.censusBefore ? function(ss, Ms, qs) {
        const Ps = qs => Ms[qs] - ss[qs] >>> 0,
          as = Ps("glCalls");
        if (qs <= 0 || 0 === as || as >= cs) return null;
        let Ys = as;
        const bs = [];
        for (const [gs, vs, Fs] of Es) {
          const ss = Ps(gs),
            Ms = void 0 === Fs ? 0 : Ps(Fs);
          if (Ys -= ss, Ys < 0 || Ms >= cs) return null;
          bs.push(`${vs} ${Qs(ss,qs)}${void 0===Fs?"":` of ${Ws(Ms,qs)}`}`)
        }
        return `gl calls ${Qs(as,qs)} a drawn frame (${bs.join(", ")}, other ${Qs(Ys,qs)})`
      }(Ms.censusBefore, as, ss.drawn) : null;
      null !== Ys && Ps.push(Ys);
      const bs = null === Ms.gpuBytesBefore ? "" : ` (${Ms.gpuBytes>=Ms.gpuBytesBefore?"+":"-"}${Us(Math.abs(Ms.gpuBytes-Ms.gpuBytesBefore))})`;
      return Ps.push(`gpu mem ${Us(Ms.gpuBytes)} MiB${bs}`), Ps.push(`pending ${Ms.pending}`, "terrain " + (Ms.terrainDrawn ? "drawn" : "not drawn yet")), Ms.eventsUnlogged > 0 && Ps.push(`${Ms.eventsUnlogged} events unlogged`), Ps.join("; ")
    }
    class ps {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(ss) {
        return this.logged >= 20 || this.seen.has(ss) ? (this.unlogged++, null) : (this.seen.add(ss), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ss}` : ss)
      }
      takeUnlogged() {
        const ss = this.unlogged;
        return this.unlogged = 0, ss
      }
    }

    function Hs(ss) {
      (0, os.k)("renderlite", ss)
    }
    class Ks {
      constructor(ss) {
        this.frames = new Zs, this.events = new ps, this.programLines = new ts, this.compileSummary = new Ds("webgpu compiles"), this.hidden = new Os.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const ss = performance.now();
          this.hidden.changed(ss), this.restartWindow(ss)
        }, this.iX = () => {
          var ss, Ms;
          const qs = this.session,
            as = (0, Xs.k)(),
            Ys = performance.now();
          var bs;
          if (this.logLinks(Ys), this.logGrid(), null === qs || qs.isStopped || !0 !== (null === as || void 0 === as ? void 0 : as.isCoreRunning)) return null === (bs = window.bloxdRenderDebug) || void 0 === bs || delete bs.meshMaterials, void this.restartWindow(Ys);
          if (document.hidden) return;
          if (Ys - this.windowStart < 2500) return;
          if (! function(ss) {
              return ss < 12 || (ss - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const Fs = qs.headerWord(gs.E.GpuTimed),
            ds = qs.headerWord(gs.E.GpuFrameUs),
            os = this.sampled === qs ? {
              timed: Fs - this.gpuTimed >>> 0,
              us: ds - this.gpuUs >>> 0
            } : null,
            Bs = (0, vs.g)(as.api),
            Os = this.sampled === qs ? this.censusAtStart : null;
          this.censusAtStart = Bs, this.sampled = qs, this.gpuTimed = Fs, this.gpuUs = ds;
          const is = null !== (ss = null === (Ms = (0, zs.R)((0, Ps.F)())) || void 0 === Ms ? void 0 : Ms.kbs()) && void 0 !== ss ? ss : 0;
          Hs(Ss(this.frames.take(), {
            windowMs: Ys - this.windowStart,
            gpu: os,
            census: Bs,
            censusBefore: Os,
            gpuBytes: is,
            gpuBytesBefore: this.gpuBytes,
            pending: qs.headerWord(gs.E.RenderPending),
            terrainDrawn: 0 !== (qs.headerWord(gs.E.LoadSteps) & gs.V.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const Ds = window.bloxdRenderDebug;
          void 0 !== (null === Ds || void 0 === Ds ? void 0 : Ds.meshMaterials) && (Hs(`mesh materials ${Ds.meshMaterials}`), delete Ds.meshMaterials), this.gpuBytes = is, this.windowStart = Ys
        }, this.webGpu = "webgpu" === (null === ss || void 0 === ss ? void 0 : ss.backend), Hs(`${(0,Gs.d)(ss)}; client ${as.z.client} (${as.z.reason})`), setInterval(this.iX, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(ss, Ms, qs) {
        var Ps;
        this.session !== ss && (null === (Ps = window.bloxdRenderDebug) || void 0 === Ps || delete Ps.meshMaterials);
        this.session = ss, this.frames.frame(Ms, qs, "drawn" === qs ? ss.headerWord(gs.E.RenderUs) : 0)
      }
      coreErrors(ss) {
        for (const {
            code: Ps,
            detail: as
          }
          of ss) {
          var Ms, qs;
          if (Ps >= gs.m.RenderDeviceLost && Ps <= gs.m.RenderSerialLinks) this.event(`render error ${(0,Fs.ze)(Ps)}${null!==(Ms=null===(qs=(0,ds.b)(Ps,as))||void 0===qs?void 0:qs.words)&&void 0!==Ms?Ms:""} (detail ${as})`)
        }
      }
      reload(ss, Ms, qs, Ps) {
        this.censusAtStart = null, this.event(`render reload: ${ss?"webgpu":"gl"} ${qs}, losses ${Ms}${void 0===Ps?"":`: ${Ps}`}`)
      }
      glContextLost(ss, Ms, qs) {
        const Ps = null === Ms || void 0 === Ms ? void 0 : Ms.split(" "),
          as = 3 === (null === Ps || void 0 === Ps ? void 0 : Ps.length) ? `vertex arrays ${Ps[0]}, keyed draws peak ${Ps[1]} (sweep floor ${Ps[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${ss?"in game":"at home"}: ${as}, render distance ${null!==qs&&void 0!==qs?qs:"none"}`)
      }
      crashed(ss) {
        let {
          site: Ms,
          error: qs,
          header: Ps
        } = ss;
        const as = null !== Ps && 0 !== Ps.lastError ? `, last error ${(0,Fs.ze)(Ps.lastError)} (detail ${Ps.lastErrorDetail})` : "",
          Ys = qs instanceof Error ? `${qs.name}: ${qs.message}` : null === qs || void 0 === qs ? "" : String(qs);
        this.event(`core stopped at ${Ms}${as}${Ys&&`: ${Ys}`}`)
      }
      event(ss) {
        const Ms = this.events.admit(ss);
        null !== Ms && Hs(Ms)
      }
      restartWindow(ss) {
        this.frames.restart(), this.windowStart = ss;
        const Ms = this.session,
          qs = (0, Xs.k)();
        this.censusAtStart = null === Ms || Ms.isStopped || !0 !== (null === qs || void 0 === qs ? void 0 : qs.isCoreRunning) ? null : (0, vs.g)(qs.api), null === Ms || Ms.isStopped ? this.sampled = null : (this.sampled = Ms, this.gpuTimed = Ms.headerWord(gs.E.GpuTimed), this.gpuUs = Ms.headerWord(gs.E.GpuFrameUs))
      }
      logLinks(ss) {
        const Ms = window.bloxdRenderDebug;
        for (const as of this.programLines.failures(null === Ms || void 0 === Ms ? void 0 : Ms.linkFailures)) this.event(as);
        for (const as of this.programLines.linkLines(null === Ms || void 0 === Ms ? void 0 : Ms.linkLines)) Hs(as);
        const qs = this.programLines.heldAtBackstop(null === Ms || void 0 === Ms ? void 0 : Ms.heldAtBackstop);
        null !== qs && Hs(qs);
        for (const as of this.programLines.summaryLines(null === Ms || void 0 === Ms ? void 0 : Ms.links, null === Ms || void 0 === Ms ? void 0 : Ms.programUse, ss, this.hidden.totals(ss))) Hs(as);
        const Ps = this.compileSummary.line(null === Ms || void 0 === Ms ? void 0 : Ms.compiles, ss);
        if (null !== Ps && Hs(Ps), void 0 !== (null === Ms || void 0 === Ms ? void 0 : Ms.prejoin) && Ms.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = Ms.prejoin;
          const ss = (0, Ys.l)();
          Hs(`prejoin ${Ms.prejoin}${null===ss?"":`; ${ss}`}`)
        }
      }
      logGrid() {
        var ss;
        const Ms = null === (ss = window.bloxdRenderDebug) || void 0 === ss ? void 0 : ss.gridFaces;
        this.gridLogged || void 0 === Ms || (this.gridLogged = !0, Hs(`gl1 grid ${Ms}`))
      }
      logRenderer() {
        var ss, Ms;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const qs = window.bloxdRenderDebug,
          Ps = (0, bs.v)(),
          as = void 0 === (null === qs || void 0 === qs ? void 0 : qs.parallelCompile) ? "" : `; parallel compile ${qs.parallelCompile}`;
        Hs(`renderer gl ${Ps?`${Ps.vendor} / ${Ps.renderer}`:"(not read)"}; terrain fetch ${null!==(ss=null===qs||void 0===qs?void 0:qs.fetch)&&void 0!==ss?ss:"(not noted)"}${as}`), Hs(`renderer caps ${null!==(Ms=null===qs||void 0===qs?void 0:qs.caps)&&void 0!==Ms?Ms:"(not noted)"}`), (0, Ys.i)(this.webGpu) && Hs("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let ns = null;

    function Is(ss) {
      return (0, Bs.d)(), ns ??= new Ks(ss), ns
    }
  },
  6367: (ss, Ms, qs) => {
    function Ps(ss) {
      if (null === ss) return "backend: none picked (no renderer build)";
      const Ms = ss.adapter ? `${ss.adapter.vendor}/${ss.adapter.architecture}` : "none";
      return `backend ${ss.backend}: reason ${ss.reason}, source ${ss.source}, adapter ${Ms}`
    }
    qs.d(Ms, {
      d: () => Ps
    })
  },
  36278: (ss, Ms, qs) => {
    function Ps(ss) {
      return `hidden ${ss.changes} changes, ${Math.round(ss.hiddenMs)} ms`
    }
    qs.d(Ms, {
      d: () => as,
      f: () => Ps
    });
    class as {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(ss) {
        this.changes++, document.hidden ? this.hiddenSinceMs = ss : this.hiddenSinceMs >= 0 && (this.hiddenMs += ss - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(ss) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? ss - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44381: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      g: () => Ys,
      j: () => gs
    });
    var Ps = qs(44116),
      as = qs(38999);

    function Ys(ss) {
      if (ss.queries.drawCensus() < Ps.wb.BYTES) return null;
      const Ms = ss.memoryData(ss.scratch(), Ps.wb.BYTES, 4, "the draw census");
      return null === Ms ? null : {
        terrainOpaque: Ps.wb.terrainOpaque(Ms, 0),
        terrainTransparent: Ps.wb.terrainTransparent(Ms, 0),
        terrainPack: Ps.wb.terrainPack(Ms, 0),
        earthSky: Ps.wb.earthSky(Ms, 0),
        skyMeshes: Ps.wb.skyMeshes(Ms, 0),
        regular: Ps.wb.regular(Ms, 0),
        thin: Ps.wb.thin(Ms, 0),
        line: Ps.wb.line(Ms, 0),
        text: Ps.wb.text(Ms, 0),
        particles: Ps.wb.particles(Ms, 0),
        terrainParts: Ps.wb.terrainParts(Ms, 0),
        terrainCompiling: Ps.wb.terrainCompiling(Ms, 0),
        ringCopiesMax: Ps.wb.ringCopiesMax(Ms, 0),
        ringBusyWrites: Ps.wb.ringBusyWrites(Ms, 0),
        glCalls: Ps.wb.glCalls(Ms, 0),
        glDraws: Ps.wb.glDraws(Ms, 0),
        glBufferBinds: Ps.wb.glBufferBinds(Ms, 0),
        glRangeBinds: Ps.wb.glRangeBinds(Ms, 0),
        glAttributes: Ps.wb.glAttributes(Ms, 0),
        glUniforms: Ps.wb.glUniforms(Ms, 0),
        glBufferWrites: Ps.wb.glBufferWrites(Ms, 0),
        glBufferBytes: Ps.wb.glBufferBytes(Ms, 0),
        glTextureUploads: Ps.wb.glTextureUploads(Ms, 0),
        glTextureBytes: Ps.wb.glTextureBytes(Ms, 0),
        glPrograms: Ps.wb.glPrograms(Ms, 0),
        glTextureBinds: Ps.wb.glTextureBinds(Ms, 0)
      }
    }

    function bs(ss) {
      const {
        terrainOpaque: Ms,
        terrainTransparent: qs,
        earthSky: Ps,
        skyMeshes: as,
        regular: Ys,
        thin: bs,
        line: gs,
        text: vs,
        particles: Fs
      } = ss;
      return Ms + qs + Ps + as + Ys + bs + gs + vs + Fs
    }

    function gs() {
      const ss = (0, as.k)();
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isCoreRunning) ? function(ss) {
        const Ms = Ys(ss);
        if (null === Ms) return [];
        const {
          terrainOpaque: qs,
          terrainTransparent: Ps,
          terrainPack: as,
          earthSky: gs,
          skyMeshes: vs,
          regular: Fs,
          thin: zs,
          line: Xs,
          text: ds,
          particles: os
        } = Ms;
        return [{
          label: "Drawn",
          value: `${bs(Ms)}`
        }, {
          label: "Terrain",
          value: `${qs} opaque / ${Ps} transparent (${as} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Fs} / ${zs}`
        }, {
          label: "Text / Lines",
          value: `${ds} / ${Xs}`
        }, {
          label: "Sky / Particles",
          value: `${gs+vs} / ${os}`
        }]
      }(ss.api) : []
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);