export const id = 64;
export const ids = [64];
export const modules = {
  57445: (ss, Cs, ts) => {
    ts.d(Cs, {
      startRenderLite: () => bs
    });
    var ks = ts(2822),
      os = ts(994),
      Es = ts(4731),
      Ps = ts(758),
      Os = ts(6665),
      zs = ts(44430),
      hs = ts(6656),
      ps = ts(39044),
      xs = ts(39159),
      Ds = ts(39104),
      qs = ts(4391),
      fs = ts(5950),
      Hs = ts(36352);
    const Ts = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Ms {
      constructor(ss) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = ss
      }
      line(ss, Cs) {
        const ts = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === ss || ss === this.noted || Cs - this.atMs < ts ? null : (this.noted = ss, this.lines++, this.atMs = Cs, `${this.label}: ${ss}`)
      }
    }
    class ws {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Ms("gl links"), this.programUse = new Ms("gl programs")
      }
      linkLines(ss) {
        if (!ss) return [];
        const [Cs, ...ts] = ss.split("\n"), ks = Number(Cs), os = ks - this.linkLinesLogged, Es = ts.slice(Math.max(0, -os));
        return this.linkLinesLogged = ks + ts.length, os > 0 ? [`gl link lines: ${os} not logged`, ...Es] : Es
      }
      failures(ss) {
        const Cs = ss ? ss.split(" ") : [],
          ts = Cs.slice(this.failuresLogged).map((ss => {
            var Cs;
            const [ts, ks] = ss.split(":"), os = null !== (Cs = Ts.get(ts.slice(-1))) && void 0 !== Cs ? Cs : "";
            return `gl link failed: program row ${parseInt(ts)}${os}, read ${ks} ms after issue`
          }));
        return this.failuresLogged = Cs.length, ts
      }
      heldAtBackstop(ss) {
        return this.heldLogged || void 0 === ss ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ss}`)
      }
      summaryLines(ss, Cs, ts, ks) {
        const os = this.links.line(ss, ts);
        return [os && `${os}; tab ${(0,Hs.h)(ks)}`, this.programUse.line(Cs, ts)].filter((ss => null !== ss))
      }
    }
    var Xs = ts(6519);
    class As {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(ss, Cs, ts) {
        if ("none" !== Cs && (this.frames++, "paced" === Cs && this.paced++, "drawn" === Cs)) {
          if (this.drawn++, this.renderUs += ts, this.renderUsMax = Math.max(this.renderUsMax, ts), null !== this.lastDrawnMs) {
            const Cs = ss - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, Cs), Cs >= 50 && this.longGaps++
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

    function Ss(ss) {
      return (ss / 1048576).toFixed(1)
    }

    function us(ss, Cs) {
      const ts = ss / Cs;
      return ts >= 10 ? `${Math.round(ts)}` : ts.toFixed(1).replace(/\.0$/, "")
    }

    function ns(ss, Cs) {
      return `${(ss/Cs/1024).toFixed(1)} KiB`
    }
    const vs = [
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
      ls = 2 ** 31;

    function Vs(ss, Cs) {
      const ts = Cs.windowMs / 1e3,
        ks = [`${Math.round(ts)}s: ${ss.drawn} drawn (${(ss.drawn/ts).toFixed(1)}/s), ${ss.paced} paced, ${ss.frames-ss.drawn-ss.paced} skipped`, `gap max ${Math.round(ss.gapMaxMs)} ms, ${ss.longGaps} over 50 ms`, `render cpu ${ss.drawn?(ss.renderUs/ss.drawn/1e3).toFixed(2):"-"} ms mean, ${(ss.renderUsMax/1e3).toFixed(1)} max`];
      null !== Cs.gpu && ks.push(`gpu ${Cs.gpu.timed?(Cs.gpu.us/Cs.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Cs.gpu.timed} timed`);
      const os = Cs.census;
      ks.push(null === os ? "draws none yet" : `draws ${(0,zs.c)(os)} (terrain ${os.terrainOpaque}+${os.terrainTransparent}, pack ${os.terrainPack}, meshes ${os.regular+os.thin+os.line+os.text} (${os.text} text, ${os.thin} thin, ${os.line} line), sky ${os.earthSky+os.skyMeshes}, particles ${os.particles})`), null !== os && os.ringCopiesMax > 0 && ks.push(`frame rings ${os.ringCopiesMax} copies max, ${os.ringBusyWrites} busy writes so far`);
      const Es = null !== os && null !== Cs.censusBefore ? function(ss, Cs, ts) {
        const ks = ts => Cs[ts] - ss[ts] >>> 0,
          os = ks("glCalls");
        if (ts <= 0 || 0 === os || os >= ls) return null;
        let Es = os;
        const Ps = [];
        for (const [Os, zs, hs] of vs) {
          const ss = ks(Os),
            Cs = void 0 === hs ? 0 : ks(hs);
          if (Es -= ss, Es < 0 || Cs >= ls) return null;
          Ps.push(`${zs} ${us(ss,ts)}${void 0===hs?"":` of ${ns(Cs,ts)}`}`)
        }
        return `gl calls ${us(os,ts)} a drawn frame (${Ps.join(", ")}, other ${us(Es,ts)})`
      }(Cs.censusBefore, os, ss.drawn) : null;
      null !== Es && ks.push(Es);
      const Ps = null === Cs.gpuBytesBefore ? "" : ` (${Cs.gpuBytes>=Cs.gpuBytesBefore?"+":"-"}${Ss(Math.abs(Cs.gpuBytes-Cs.gpuBytesBefore))})`;
      return ks.push(`gpu mem ${Ss(Cs.gpuBytes)} MiB${Ps}`), ks.push(`pending ${Cs.pending}`, "terrain " + (Cs.terrainDrawn ? "drawn" : "not drawn yet")), Cs.eventsUnlogged > 0 && ks.push(`${Cs.eventsUnlogged} events unlogged`), ks.join("; ")
    }
    class Gs {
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

    function as(ss) {
      (0, qs.k)("renderlite", ss)
    }
    class Fs {
      constructor(ss) {
        this.frames = new As, this.events = new Gs, this.programLines = new ws, this.compileSummary = new Ms("webgpu compiles"), this.hidden = new Hs.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const ss = performance.now();
          this.hidden.changed(ss), this.restartWindow(ss)
        }, this.kD = () => {
          var ss, Cs;
          const ts = this.session,
            os = (0, xs.h)(),
            Es = performance.now();
          var Ps;
          if (this.logLinks(Es), this.logGrid(), null === ts || ts.isStopped || !0 !== (null === os || void 0 === os ? void 0 : os.isCoreRunning)) return null === (Ps = window.bloxdRenderDebug) || void 0 === Ps || delete Ps.meshMaterials, void this.restartWindow(Es);
          if (document.hidden) return;
          if (Es - this.windowStart < 2500) return;
          if (! function(ss) {
              return ss < 12 || (ss - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const hs = ts.headerWord(Os.F.GpuTimed),
            Ds = ts.headerWord(Os.F.GpuFrameUs),
            qs = this.sampled === ts ? {
              timed: hs - this.gpuTimed >>> 0,
              us: Ds - this.gpuUs >>> 0
            } : null,
            fs = (0, zs.f)(os.api),
            Hs = this.sampled === ts ? this.censusAtStart : null;
          this.censusAtStart = fs, this.sampled = ts, this.gpuTimed = hs, this.gpuUs = Ds;
          const Ts = null !== (ss = null === (Cs = (0, ps.P)((0, ks.z)())) || void 0 === Cs ? void 0 : Cs.dPs()) && void 0 !== ss ? ss : 0;
          as(Vs(this.frames.take(), {
            windowMs: Es - this.windowStart,
            gpu: qs,
            census: fs,
            censusBefore: Hs,
            gpuBytes: Ts,
            gpuBytesBefore: this.gpuBytes,
            pending: ts.headerWord(Os.F.RenderPending),
            terrainDrawn: 0 !== (ts.headerWord(Os.F.LoadSteps) & Os.Q.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const Ms = window.bloxdRenderDebug;
          void 0 !== (null === Ms || void 0 === Ms ? void 0 : Ms.meshMaterials) && (as(`mesh materials ${Ms.meshMaterials}`), delete Ms.meshMaterials), this.gpuBytes = Ts, this.windowStart = Es
        }, this.webGpu = "webgpu" === (null === ss || void 0 === ss ? void 0 : ss.backend), as(`${(0,Xs.c)(ss)}; client ${os.t.client} (${os.t.reason})`), setInterval(this.kD, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(ss, Cs, ts) {
        var ks;
        this.session !== ss && (null === (ks = window.bloxdRenderDebug) || void 0 === ks || delete ks.meshMaterials);
        this.session = ss, this.frames.frame(Cs, ts, "drawn" === ts ? ss.headerWord(Os.F.RenderUs) : 0)
      }
      coreErrors(ss) {
        for (const {
            code: ks,
            detail: os
          }
          of ss) {
          var Cs, ts;
          if (ks >= Os.l.RenderDeviceLost && ks <= Os.l.RenderSerialLinks) this.event(`render error ${(0,hs.le)(ks)}${null!==(Cs=null===(ts=(0,Ds.d)(ks,os))||void 0===ts?void 0:ts.words)&&void 0!==Cs?Cs:""} (detail ${os})`)
        }
      }
      reload(ss, Cs, ts, ks) {
        this.censusAtStart = null, this.event(`render reload: ${ss?"webgpu":"gl"} ${ts}, losses ${Cs}${void 0===ks?"":`: ${ks}`}`)
      }
      glContextLost(ss, Cs, ts) {
        const ks = null === Cs || void 0 === Cs ? void 0 : Cs.split(" "),
          os = 3 === (null === ks || void 0 === ks ? void 0 : ks.length) ? `vertex arrays ${ks[0]}, keyed draws peak ${ks[1]} (sweep floor ${ks[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${ss?"in game":"at home"}: ${os}, render distance ${null!==ts&&void 0!==ts?ts:"none"}`)
      }
      crashed(ss) {
        let {
          site: Cs,
          error: ts,
          header: ks
        } = ss;
        const os = null !== ks && 0 !== ks.lastError ? `, last error ${(0,hs.le)(ks.lastError)} (detail ${ks.lastErrorDetail})` : "",
          Es = ts instanceof Error ? `${ts.name}: ${ts.message}` : null === ts || void 0 === ts ? "" : String(ts);
        this.event(`core stopped at ${Cs}${os}${Es&&`: ${Es}`}`)
      }
      event(ss) {
        const Cs = this.events.admit(ss);
        null !== Cs && as(Cs)
      }
      restartWindow(ss) {
        this.frames.restart(), this.windowStart = ss;
        const Cs = this.session,
          ts = (0, xs.h)();
        this.censusAtStart = null === Cs || Cs.isStopped || !0 !== (null === ts || void 0 === ts ? void 0 : ts.isCoreRunning) ? null : (0, zs.f)(ts.api), null === Cs || Cs.isStopped ? this.sampled = null : (this.sampled = Cs, this.gpuTimed = Cs.headerWord(Os.F.GpuTimed), this.gpuUs = Cs.headerWord(Os.F.GpuFrameUs))
      }
      logLinks(ss) {
        const Cs = window.bloxdRenderDebug;
        for (const os of this.programLines.failures(null === Cs || void 0 === Cs ? void 0 : Cs.linkFailures)) this.event(os);
        for (const os of this.programLines.linkLines(null === Cs || void 0 === Cs ? void 0 : Cs.linkLines)) as(os);
        const ts = this.programLines.heldAtBackstop(null === Cs || void 0 === Cs ? void 0 : Cs.heldAtBackstop);
        null !== ts && as(ts);
        for (const os of this.programLines.summaryLines(null === Cs || void 0 === Cs ? void 0 : Cs.links, null === Cs || void 0 === Cs ? void 0 : Cs.programUse, ss, this.hidden.totals(ss))) as(os);
        const ks = this.compileSummary.line(null === Cs || void 0 === Cs ? void 0 : Cs.compiles, ss);
        if (null !== ks && as(ks), void 0 !== (null === Cs || void 0 === Cs ? void 0 : Cs.prejoin) && Cs.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = Cs.prejoin;
          const ss = (0, Es.e)();
          as(`prejoin ${Cs.prejoin}${null===ss?"":`; ${ss}`}`)
        }
      }
      logGrid() {
        var ss;
        const Cs = null === (ss = window.bloxdRenderDebug) || void 0 === ss ? void 0 : ss.gridFaces;
        this.gridLogged || void 0 === Cs || (this.gridLogged = !0, as(`gl1 grid ${Cs}`))
      }
      logRenderer() {
        var ss, Cs;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const ts = window.bloxdRenderDebug,
          ks = (0, Ps.z)(),
          os = void 0 === (null === ts || void 0 === ts ? void 0 : ts.parallelCompile) ? "" : `; parallel compile ${ts.parallelCompile}`;
        as(`renderer gl ${ks?`${ks.vendor} / ${ks.renderer}`:"(not read)"}; terrain fetch ${null!==(ss=null===ts||void 0===ts?void 0:ts.fetch)&&void 0!==ss?ss:"(not noted)"}${os}`), as(`renderer caps ${null!==(Cs=null===ts||void 0===ts?void 0:ts.caps)&&void 0!==Cs?Cs:"(not noted)"}`), (0, Es.c)(this.webGpu) && as("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let Bs = null;

    function bs(ss) {
      return (0, fs.d)(), Bs ??= new Fs(ss), Bs
    }
  },
  6519: (ss, Cs, ts) => {
    function ks(ss) {
      if (null === ss) return "backend: none picked (no renderer build)";
      const Cs = ss.adapter ? `${ss.adapter.vendor}/${ss.adapter.architecture}` : "none";
      return `backend ${ss.backend}: reason ${ss.reason}, source ${ss.source}, adapter ${Cs}`
    }
    ts.d(Cs, {
      c: () => ks
    })
  },
  36352: (ss, Cs, ts) => {
    function ks(ss) {
      return `hidden ${ss.changes} changes, ${Math.round(ss.hiddenMs)} ms`
    }
    ts.d(Cs, {
      d: () => os,
      h: () => ks
    });
    class os {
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
  44430: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      f: () => Es,
      g: () => Os
    });
    var ks = ts(44137),
      os = ts(39159);

    function Es(ss) {
      if (ss.queries.drawCensus() < ks.Bb.BYTES) return null;
      const Cs = ss.memoryData(ss.scratch(), ks.Bb.BYTES, 4, "the draw census");
      return null === Cs ? null : {
        terrainOpaque: ks.Bb.terrainOpaque(Cs, 0),
        terrainTransparent: ks.Bb.terrainTransparent(Cs, 0),
        terrainPack: ks.Bb.terrainPack(Cs, 0),
        earthSky: ks.Bb.earthSky(Cs, 0),
        skyMeshes: ks.Bb.skyMeshes(Cs, 0),
        regular: ks.Bb.regular(Cs, 0),
        thin: ks.Bb.thin(Cs, 0),
        line: ks.Bb.line(Cs, 0),
        text: ks.Bb.text(Cs, 0),
        particles: ks.Bb.particles(Cs, 0),
        terrainParts: ks.Bb.terrainParts(Cs, 0),
        terrainCompiling: ks.Bb.terrainCompiling(Cs, 0),
        ringCopiesMax: ks.Bb.ringCopiesMax(Cs, 0),
        ringBusyWrites: ks.Bb.ringBusyWrites(Cs, 0),
        glCalls: ks.Bb.glCalls(Cs, 0),
        glDraws: ks.Bb.glDraws(Cs, 0),
        glBufferBinds: ks.Bb.glBufferBinds(Cs, 0),
        glRangeBinds: ks.Bb.glRangeBinds(Cs, 0),
        glAttributes: ks.Bb.glAttributes(Cs, 0),
        glUniforms: ks.Bb.glUniforms(Cs, 0),
        glBufferWrites: ks.Bb.glBufferWrites(Cs, 0),
        glBufferBytes: ks.Bb.glBufferBytes(Cs, 0),
        glTextureUploads: ks.Bb.glTextureUploads(Cs, 0),
        glTextureBytes: ks.Bb.glTextureBytes(Cs, 0),
        glPrograms: ks.Bb.glPrograms(Cs, 0),
        glTextureBinds: ks.Bb.glTextureBinds(Cs, 0)
      }
    }

    function Ps(ss) {
      const {
        terrainOpaque: Cs,
        terrainTransparent: ts,
        earthSky: ks,
        skyMeshes: os,
        regular: Es,
        thin: Ps,
        line: Os,
        text: zs,
        particles: hs
      } = ss;
      return Cs + ts + ks + os + Es + Ps + Os + zs + hs
    }

    function Os() {
      const ss = (0, os.h)();
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isCoreRunning) ? function(ss) {
        const Cs = Es(ss);
        if (null === Cs) return [];
        const {
          terrainOpaque: ts,
          terrainTransparent: ks,
          terrainPack: os,
          earthSky: Os,
          skyMeshes: zs,
          regular: hs,
          thin: ps,
          line: xs,
          text: Ds,
          particles: qs
        } = Cs;
        return [{
          label: "Drawn",
          value: `${Ps(Cs)}`
        }, {
          label: "Terrain",
          value: `${ts} opaque / ${ks} transparent (${os} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${hs} / ${ps}`
        }, {
          label: "Text / Lines",
          value: `${Ds} / ${xs}`
        }, {
          label: "Sky / Particles",
          value: `${Os+zs} / ${qs}`
        }]
      }(ss.api) : []
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);