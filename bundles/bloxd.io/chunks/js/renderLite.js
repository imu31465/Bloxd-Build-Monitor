export const id = 59;
export const ids = [59];
export const modules = {
  55417: (ss, Qs, fs) => {
    fs.d(Qs, {
      startRenderLite: () => us
    });
    var Ts = fs(2454),
      ws = fs(676),
      Ds = fs(4222),
      Ks = fs(125),
      ls = fs(5932),
      Fs = fs(43265),
      vs = fs(5926),
      Us = fs(38133),
      Hs = fs(38266),
      as = fs(38214),
      Bs = fs(4071),
      Os = fs(5564),
      As = fs(35575);
    const Ms = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class ys {
      constructor(ss) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = ss
      }
      line(ss, Qs) {
        const fs = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === ss || ss === this.noted || Qs - this.atMs < fs ? null : (this.noted = ss, this.lines++, this.atMs = Qs, `${this.label}: ${ss}`)
      }
    }
    class es {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new ys("gl links"), this.programUse = new ys("gl programs")
      }
      linkLines(ss) {
        if (!ss) return [];
        const [Qs, ...fs] = ss.split("\n"), Ts = Number(Qs), ws = Ts - this.linkLinesLogged, Ds = fs.slice(Math.max(0, -ws));
        return this.linkLinesLogged = Ts + fs.length, ws > 0 ? [`gl link lines: ${ws} not logged`, ...Ds] : Ds
      }
      failures(ss) {
        const Qs = ss ? ss.split(" ") : [],
          fs = Qs.slice(this.failuresLogged).map((ss => {
            var Qs;
            const [fs, Ts] = ss.split(":"), ws = null !== (Qs = Ms.get(fs.slice(-1))) && void 0 !== Qs ? Qs : "";
            return `gl link failed: program row ${parseInt(fs)}${ws}, read ${Ts} ms after issue`
          }));
        return this.failuresLogged = Qs.length, fs
      }
      heldAtBackstop(ss) {
        return this.heldLogged || void 0 === ss ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ss}`)
      }
      summaryLines(ss, Qs, fs, Ts) {
        const ws = this.links.line(ss, fs);
        return [ws && `${ws}; tab ${(0,As.e)(Ts)}`, this.programUse.line(Qs, fs)].filter((ss => null !== ss))
      }
    }
    var ns = fs(5808);
    class Ns {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(ss, Qs, fs) {
        if ("none" !== Qs && (this.frames++, "paced" === Qs && this.paced++, "drawn" === Qs)) {
          if (this.drawn++, this.renderUs += fs, this.renderUsMax = Math.max(this.renderUsMax, fs), null !== this.lastDrawnMs) {
            const Qs = ss - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, Qs), Qs >= 50 && this.longGaps++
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

    function cs(ss) {
      return (ss / 1048576).toFixed(1)
    }

    function Gs(ss, Qs) {
      const fs = ss / Qs;
      return fs >= 10 ? `${Math.round(fs)}` : fs.toFixed(1).replace(/\.0$/, "")
    }

    function Cs(ss, Qs) {
      return `${(ss/Qs/1024).toFixed(1)} KiB`
    }
    const ks = [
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
      hs = 2 ** 31;

    function Zs(ss, Qs) {
      const fs = Qs.windowMs / 1e3,
        Ts = [`${Math.round(fs)}s: ${ss.drawn} drawn (${(ss.drawn/fs).toFixed(1)}/s), ${ss.paced} paced, ${ss.frames-ss.drawn-ss.paced} skipped`, `gap max ${Math.round(ss.gapMaxMs)} ms, ${ss.longGaps} over 50 ms`, `render cpu ${ss.drawn?(ss.renderUs/ss.drawn/1e3).toFixed(2):"-"} ms mean, ${(ss.renderUsMax/1e3).toFixed(1)} max`];
      null !== Qs.gpu && Ts.push(`gpu ${Qs.gpu.timed?(Qs.gpu.us/Qs.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Qs.gpu.timed} timed`);
      const ws = Qs.census;
      Ts.push(null === ws ? "draws none yet" : `draws ${(0,Fs.c)(ws)} (terrain ${ws.terrainOpaque}+${ws.terrainTransparent}, pack ${ws.terrainPack}, meshes ${ws.regular+ws.thin+ws.line+ws.text} (${ws.text} text, ${ws.thin} thin, ${ws.line} line), sky ${ws.earthSky+ws.skyMeshes}, particles ${ws.particles})`), null !== ws && ws.ringCopiesMax > 0 && Ts.push(`frame rings ${ws.ringCopiesMax} copies max, ${ws.ringBusyWrites} busy writes so far`);
      const Ds = null !== ws && null !== Qs.censusBefore ? function(ss, Qs, fs) {
        const Ts = fs => Qs[fs] - ss[fs] >>> 0,
          ws = Ts("glCalls");
        if (fs <= 0 || 0 === ws || ws >= hs) return null;
        let Ds = ws;
        const Ks = [];
        for (const [ls, Fs, vs] of ks) {
          const ss = Ts(ls),
            Qs = void 0 === vs ? 0 : Ts(vs);
          if (Ds -= ss, Ds < 0 || Qs >= hs) return null;
          Ks.push(`${Fs} ${Gs(ss,fs)}${void 0===vs?"":` of ${Cs(Qs,fs)}`}`)
        }
        return `gl calls ${Gs(ws,fs)} a drawn frame (${Ks.join(", ")}, other ${Gs(Ds,fs)})`
      }(Qs.censusBefore, ws, ss.drawn) : null;
      null !== Ds && Ts.push(Ds);
      const Ks = null === Qs.gpuBytesBefore ? "" : ` (${Qs.gpuBytes>=Qs.gpuBytesBefore?"+":"-"}${cs(Math.abs(Qs.gpuBytes-Qs.gpuBytesBefore))})`;
      return Ts.push(`gpu mem ${cs(Qs.gpuBytes)} MiB${Ks}`), Ts.push(`pending ${Qs.pending}`, "terrain " + (Qs.terrainDrawn ? "drawn" : "not drawn yet")), Qs.eventsUnlogged > 0 && Ts.push(`${Qs.eventsUnlogged} events unlogged`), Ts.join("; ")
    }
    class Ls {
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

    function ds(ss) {
      (0, Bs.j)("renderlite", ss)
    }
    class ts {
      constructor(ss) {
        this.frames = new Ns, this.events = new Ls, this.programLines = new es, this.compileSummary = new ys("webgpu compiles"), this.hidden = new As.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const ss = performance.now();
          this.hidden.changed(ss), this.restartWindow(ss)
        }, this.kH = () => {
          var ss, Qs;
          const fs = this.session,
            ws = (0, Hs.i)(),
            Ds = performance.now();
          var Ks;
          if (this.logLinks(Ds), this.logGrid(), null === fs || fs.isStopped || !0 !== (null === ws || void 0 === ws ? void 0 : ws.isCoreRunning)) return null === (Ks = window.bloxdRenderDebug) || void 0 === Ks || delete Ks.meshMaterials, void this.restartWindow(Ds);
          if (document.hidden) return;
          if (Ds - this.windowStart < 2500) return;
          if (! function(ss) {
              return ss < 12 || (ss - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const vs = fs.headerWord(ls.N.GpuTimed),
            as = fs.headerWord(ls.N.GpuFrameUs),
            Bs = this.sampled === fs ? {
              timed: vs - this.gpuTimed >>> 0,
              us: as - this.gpuUs >>> 0
            } : null,
            Os = (0, Fs.g)(ws.api),
            As = this.sampled === fs ? this.censusAtStart : null;
          this.censusAtStart = Os, this.sampled = fs, this.gpuTimed = vs, this.gpuUs = as;
          const Ms = null !== (ss = null === (Qs = (0, Us.P)((0, Ts.F)())) || void 0 === Qs ? void 0 : Qs.FDs()) && void 0 !== ss ? ss : 0;
          ds(Zs(this.frames.take(), {
            windowMs: Ds - this.windowStart,
            gpu: Bs,
            census: Os,
            censusBefore: As,
            gpuBytes: Ms,
            gpuBytesBefore: this.gpuBytes,
            pending: fs.headerWord(ls.N.RenderPending),
            terrainDrawn: 0 !== (fs.headerWord(ls.N.LoadSteps) & ls.cb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const ys = window.bloxdRenderDebug;
          void 0 !== (null === ys || void 0 === ys ? void 0 : ys.meshMaterials) && (ds(`mesh materials ${ys.meshMaterials}`), delete ys.meshMaterials), this.gpuBytes = Ms, this.windowStart = Ds
        }, this.webGpu = "webgpu" === (null === ss || void 0 === ss ? void 0 : ss.backend), ds(`${(0,ns.b)(ss)}; client ${ws.w.client} (${ws.w.reason})`), setInterval(this.kH, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(ss, Qs, fs) {
        var Ts;
        this.session !== ss && (null === (Ts = window.bloxdRenderDebug) || void 0 === Ts || delete Ts.meshMaterials);
        this.session = ss, this.frames.frame(Qs, fs, "drawn" === fs ? ss.headerWord(ls.N.RenderUs) : 0)
      }
      coreErrors(ss) {
        for (const {
            code: Ts,
            detail: ws
          }
          of ss) {
          var Qs, fs;
          if (Ts >= ls.s.RenderDeviceLost && Ts <= ls.s.RenderSerialLinks) this.event(`render error ${(0,vs.ve)(Ts)}${null!==(Qs=null===(fs=(0,as.c)(Ts,ws))||void 0===fs?void 0:fs.words)&&void 0!==Qs?Qs:""} (detail ${ws})`)
        }
      }
      reload(ss, Qs, fs, Ts) {
        this.censusAtStart = null, this.event(`render reload: ${ss?"webgpu":"gl"} ${fs}, losses ${Qs}${void 0===Ts?"":`: ${Ts}`}`)
      }
      glContextLost(ss, Qs, fs) {
        const Ts = null === Qs || void 0 === Qs ? void 0 : Qs.split(" "),
          ws = 3 === (null === Ts || void 0 === Ts ? void 0 : Ts.length) ? `vertex arrays ${Ts[0]}, keyed draws peak ${Ts[1]} (sweep floor ${Ts[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${ss?"in game":"at home"}: ${ws}, render distance ${null!==fs&&void 0!==fs?fs:"none"}`)
      }
      crashed(ss) {
        let {
          site: Qs,
          error: fs,
          header: Ts
        } = ss;
        const ws = null !== Ts && 0 !== Ts.lastError ? `, last error ${(0,vs.ve)(Ts.lastError)} (detail ${Ts.lastErrorDetail})` : "",
          Ds = fs instanceof Error ? `${fs.name}: ${fs.message}` : null === fs || void 0 === fs ? "" : String(fs);
        this.event(`core stopped at ${Qs}${ws}${Ds&&`: ${Ds}`}`)
      }
      event(ss) {
        const Qs = this.events.admit(ss);
        null !== Qs && ds(Qs)
      }
      restartWindow(ss) {
        this.frames.restart(), this.windowStart = ss;
        const Qs = this.session,
          fs = (0, Hs.i)();
        this.censusAtStart = null === Qs || Qs.isStopped || !0 !== (null === fs || void 0 === fs ? void 0 : fs.isCoreRunning) ? null : (0, Fs.g)(fs.api), null === Qs || Qs.isStopped ? this.sampled = null : (this.sampled = Qs, this.gpuTimed = Qs.headerWord(ls.N.GpuTimed), this.gpuUs = Qs.headerWord(ls.N.GpuFrameUs))
      }
      logLinks(ss) {
        const Qs = window.bloxdRenderDebug;
        for (const ws of this.programLines.failures(null === Qs || void 0 === Qs ? void 0 : Qs.linkFailures)) this.event(ws);
        for (const ws of this.programLines.linkLines(null === Qs || void 0 === Qs ? void 0 : Qs.linkLines)) ds(ws);
        const fs = this.programLines.heldAtBackstop(null === Qs || void 0 === Qs ? void 0 : Qs.heldAtBackstop);
        null !== fs && ds(fs);
        for (const ws of this.programLines.summaryLines(null === Qs || void 0 === Qs ? void 0 : Qs.links, null === Qs || void 0 === Qs ? void 0 : Qs.programUse, ss, this.hidden.totals(ss))) ds(ws);
        const Ts = this.compileSummary.line(null === Qs || void 0 === Qs ? void 0 : Qs.compiles, ss);
        if (null !== Ts && ds(Ts), void 0 !== (null === Qs || void 0 === Qs ? void 0 : Qs.prejoin) && Qs.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = Qs.prejoin;
          const ss = (0, Ds.m)();
          ds(`prejoin ${Qs.prejoin}${null===ss?"":`; ${ss}`}`)
        }
      }
      logGrid() {
        var ss;
        const Qs = null === (ss = window.bloxdRenderDebug) || void 0 === ss ? void 0 : ss.gridFaces;
        this.gridLogged || void 0 === Qs || (this.gridLogged = !0, ds(`gl1 grid ${Qs}`))
      }
      logRenderer() {
        var ss, Qs;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const fs = window.bloxdRenderDebug,
          Ts = (0, Ks.w)(),
          ws = void 0 === (null === fs || void 0 === fs ? void 0 : fs.parallelCompile) ? "" : `; parallel compile ${fs.parallelCompile}`;
        ds(`renderer gl ${Ts?`${Ts.vendor} / ${Ts.renderer}`:"(not read)"}; terrain fetch ${null!==(ss=null===fs||void 0===fs?void 0:fs.fetch)&&void 0!==ss?ss:"(not noted)"}${ws}`), ds(`renderer caps ${null!==(Qs=null===fs||void 0===fs?void 0:fs.caps)&&void 0!==Qs?Qs:"(not noted)"}`), (0, Ds.i)(this.webGpu) && ds("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let rs = null;

    function us(ss) {
      return (0, Os.g)(), rs ??= new ts(ss), rs
    }
  },
  5808: (ss, Qs, fs) => {
    function Ts(ss) {
      if (null === ss) return "backend: none picked (no renderer build)";
      const Qs = ss.adapter ? `${ss.adapter.vendor}/${ss.adapter.architecture}` : "none";
      return `backend ${ss.backend}: reason ${ss.reason}, source ${ss.source}, adapter ${Qs}`
    }
    fs.d(Qs, {
      b: () => Ts
    })
  },
  35575: (ss, Qs, fs) => {
    function Ts(ss) {
      return `hidden ${ss.changes} changes, ${Math.round(ss.hiddenMs)} ms`
    }
    fs.d(Qs, {
      d: () => ws,
      e: () => Ts
    });
    class ws {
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
  43265: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      g: () => Ds,
      k: () => ls
    });
    var Ts = fs(42973),
      ws = fs(38266);

    function Ds(ss) {
      if (ss.queries.drawCensus() < Ts.Cb.BYTES) return null;
      const Qs = ss.memoryData(ss.scratch(), Ts.Cb.BYTES, 4, "the draw census");
      return null === Qs ? null : {
        terrainOpaque: Ts.Cb.terrainOpaque(Qs, 0),
        terrainTransparent: Ts.Cb.terrainTransparent(Qs, 0),
        terrainPack: Ts.Cb.terrainPack(Qs, 0),
        earthSky: Ts.Cb.earthSky(Qs, 0),
        skyMeshes: Ts.Cb.skyMeshes(Qs, 0),
        regular: Ts.Cb.regular(Qs, 0),
        thin: Ts.Cb.thin(Qs, 0),
        line: Ts.Cb.line(Qs, 0),
        text: Ts.Cb.text(Qs, 0),
        particles: Ts.Cb.particles(Qs, 0),
        terrainParts: Ts.Cb.terrainParts(Qs, 0),
        terrainCompiling: Ts.Cb.terrainCompiling(Qs, 0),
        ringCopiesMax: Ts.Cb.ringCopiesMax(Qs, 0),
        ringBusyWrites: Ts.Cb.ringBusyWrites(Qs, 0),
        glCalls: Ts.Cb.glCalls(Qs, 0),
        glDraws: Ts.Cb.glDraws(Qs, 0),
        glBufferBinds: Ts.Cb.glBufferBinds(Qs, 0),
        glRangeBinds: Ts.Cb.glRangeBinds(Qs, 0),
        glAttributes: Ts.Cb.glAttributes(Qs, 0),
        glUniforms: Ts.Cb.glUniforms(Qs, 0),
        glBufferWrites: Ts.Cb.glBufferWrites(Qs, 0),
        glBufferBytes: Ts.Cb.glBufferBytes(Qs, 0),
        glTextureUploads: Ts.Cb.glTextureUploads(Qs, 0),
        glTextureBytes: Ts.Cb.glTextureBytes(Qs, 0),
        glPrograms: Ts.Cb.glPrograms(Qs, 0),
        glTextureBinds: Ts.Cb.glTextureBinds(Qs, 0)
      }
    }

    function Ks(ss) {
      const {
        terrainOpaque: Qs,
        terrainTransparent: fs,
        earthSky: Ts,
        skyMeshes: ws,
        regular: Ds,
        thin: Ks,
        line: ls,
        text: Fs,
        particles: vs
      } = ss;
      return Qs + fs + Ts + ws + Ds + Ks + ls + Fs + vs
    }

    function ls() {
      const ss = (0, ws.i)();
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isCoreRunning) ? function(ss) {
        const Qs = Ds(ss);
        if (null === Qs) return [];
        const {
          terrainOpaque: fs,
          terrainTransparent: Ts,
          terrainPack: ws,
          earthSky: ls,
          skyMeshes: Fs,
          regular: vs,
          thin: Us,
          line: Hs,
          text: as,
          particles: Bs
        } = Qs;
        return [{
          label: "Drawn",
          value: `${Ks(Qs)}`
        }, {
          label: "Terrain",
          value: `${fs} opaque / ${Ts} transparent (${ws} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${vs} / ${Us}`
        }, {
          label: "Text / Lines",
          value: `${as} / ${Hs}`
        }, {
          label: "Sky / Particles",
          value: `${ls+Fs} / ${Bs}`
        }]
      }(ss.api) : []
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);