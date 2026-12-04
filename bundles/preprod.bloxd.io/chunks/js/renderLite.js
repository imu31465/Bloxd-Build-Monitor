export const id = 64;
export const ids = [64];
export const modules = {
  57480: (ss, ds, xs) => {
    xs.d(ds, {
      startRenderLite: () => Ts
    });
    var fs = xs(2822),
      Bs = xs(1015),
      Gs = xs(4671),
      Ys = xs(801),
      Xs = xs(6612),
      rs = xs(44629),
      Es = xs(6603),
      qs = xs(39103),
      Ns = xs(39226),
      Ks = xs(39184),
      ws = xs(4348),
      Ls = xs(5916),
      Vs = xs(36499);
    const Fs = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class is {
      constructor(ss) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = ss
      }
      line(ss, ds) {
        const xs = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === ss || ss === this.noted || ds - this.atMs < xs ? null : (this.noted = ss, this.lines++, this.atMs = ds, `${this.label}: ${ss}`)
      }
    }
    class Os {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new is("gl links"), this.programUse = new is("gl programs")
      }
      linkLines(ss) {
        if (!ss) return [];
        const [ds, ...xs] = ss.split("\n"), fs = Number(ds), Bs = fs - this.linkLinesLogged, Gs = xs.slice(Math.max(0, -Bs));
        return this.linkLinesLogged = fs + xs.length, Bs > 0 ? [`gl link lines: ${Bs} not logged`, ...Gs] : Gs
      }
      failures(ss) {
        const ds = ss ? ss.split(" ") : [],
          xs = ds.slice(this.failuresLogged).map((ss => {
            var ds;
            const [xs, fs] = ss.split(":"), Bs = null !== (ds = Fs.get(xs.slice(-1))) && void 0 !== ds ? ds : "";
            return `gl link failed: program row ${parseInt(xs)}${Bs}, read ${fs} ms after issue`
          }));
        return this.failuresLogged = ds.length, xs
      }
      heldAtBackstop(ss) {
        return this.heldLogged || void 0 === ss ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ss}`)
      }
      summaryLines(ss, ds, xs, fs) {
        const Bs = this.links.line(ss, xs);
        return [Bs && `${Bs}; tab ${(0,Vs.c)(fs)}`, this.programUse.line(ds, xs)].filter((ss => null !== ss))
      }
    }
    var ps = xs(6463);
    class us {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(ss, ds, xs) {
        if ("none" !== ds && (this.frames++, "paced" === ds && this.paced++, "drawn" === ds)) {
          if (this.drawn++, this.renderUs += xs, this.renderUsMax = Math.max(this.renderUsMax, xs), null !== this.lastDrawnMs) {
            const ds = ss - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, ds), ds >= 50 && this.longGaps++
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

    function gs(ss) {
      return (ss / 1048576).toFixed(1)
    }

    function es(ss, ds) {
      const xs = ss / ds;
      return xs >= 10 ? `${Math.round(xs)}` : xs.toFixed(1).replace(/\.0$/, "")
    }

    function Rs(ss, ds) {
      return `${(ss/ds/1024).toFixed(1)} KiB`
    }
    const Ss = [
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
      bs = 2 ** 31;

    function Ws(ss, ds) {
      const xs = ds.windowMs / 1e3,
        fs = [`${Math.round(xs)}s: ${ss.drawn} drawn (${(ss.drawn/xs).toFixed(1)}/s), ${ss.paced} paced, ${ss.frames-ss.drawn-ss.paced} skipped`, `gap max ${Math.round(ss.gapMaxMs)} ms, ${ss.longGaps} over 50 ms`, `render cpu ${ss.drawn?(ss.renderUs/ss.drawn/1e3).toFixed(2):"-"} ms mean, ${(ss.renderUsMax/1e3).toFixed(1)} max`];
      null !== ds.gpu && fs.push(`gpu ${ds.gpu.timed?(ds.gpu.us/ds.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${ds.gpu.timed} timed`);
      const Bs = ds.census;
      fs.push(null === Bs ? "draws none yet" : `draws ${(0,rs.e)(Bs)} (terrain ${Bs.terrainOpaque}+${Bs.terrainTransparent}, pack ${Bs.terrainPack}, meshes ${Bs.regular+Bs.thin+Bs.line+Bs.text} (${Bs.text} text, ${Bs.thin} thin, ${Bs.line} line), sky ${Bs.earthSky+Bs.skyMeshes}, particles ${Bs.particles})`), null !== Bs && Bs.ringCopiesMax > 0 && fs.push(`frame rings ${Bs.ringCopiesMax} copies max, ${Bs.ringBusyWrites} busy writes so far`);
      const Gs = null !== Bs && null !== ds.censusBefore ? function(ss, ds, xs) {
        const fs = xs => ds[xs] - ss[xs] >>> 0,
          Bs = fs("glCalls");
        if (xs <= 0 || 0 === Bs || Bs >= bs) return null;
        let Gs = Bs;
        const Ys = [];
        for (const [Xs, rs, Es] of Ss) {
          const ss = fs(Xs),
            ds = void 0 === Es ? 0 : fs(Es);
          if (Gs -= ss, Gs < 0 || ds >= bs) return null;
          Ys.push(`${rs} ${es(ss,xs)}${void 0===Es?"":` of ${Rs(ds,xs)}`}`)
        }
        return `gl calls ${es(Bs,xs)} a drawn frame (${Ys.join(", ")}, other ${es(Gs,xs)})`
      }(ds.censusBefore, Bs, ss.drawn) : null;
      null !== Gs && fs.push(Gs);
      const Ys = null === ds.gpuBytesBefore ? "" : ` (${ds.gpuBytes>=ds.gpuBytesBefore?"+":"-"}${gs(Math.abs(ds.gpuBytes-ds.gpuBytesBefore))})`;
      return fs.push(`gpu mem ${gs(ds.gpuBytes)} MiB${Ys}`), fs.push(`pending ${ds.pending}`, "terrain " + (ds.terrainDrawn ? "drawn" : "not drawn yet")), ds.eventsUnlogged > 0 && fs.push(`${ds.eventsUnlogged} events unlogged`), fs.join("; ")
    }
    class cs {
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
      (0, ws.k)("renderlite", ss)
    }
    class vs {
      constructor(ss) {
        this.frames = new us, this.events = new cs, this.programLines = new Os, this.compileSummary = new is("webgpu compiles"), this.hidden = new Vs.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const ss = performance.now();
          this.hidden.changed(ss), this.restartWindow(ss)
        }, this.zE = () => {
          var ss, ds;
          const xs = this.session,
            Bs = (0, Ns.g)(),
            Gs = performance.now();
          var Ys;
          if (this.logLinks(Gs), this.logGrid(), null === xs || xs.isStopped || !0 !== (null === Bs || void 0 === Bs ? void 0 : Bs.isCoreRunning)) return null === (Ys = window.bloxdRenderDebug) || void 0 === Ys || delete Ys.meshMaterials, void this.restartWindow(Gs);
          if (document.hidden) return;
          if (Gs - this.windowStart < 2500) return;
          if (! function(ss) {
              return ss < 12 || (ss - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const Es = xs.headerWord(Xs.O.GpuTimed),
            Ks = xs.headerWord(Xs.O.GpuFrameUs),
            ws = this.sampled === xs ? {
              timed: Es - this.gpuTimed >>> 0,
              us: Ks - this.gpuUs >>> 0
            } : null,
            Ls = (0, rs.f)(Bs.api),
            Vs = this.sampled === xs ? this.censusAtStart : null;
          this.censusAtStart = Ls, this.sampled = xs, this.gpuTimed = Es, this.gpuUs = Ks;
          const Fs = null !== (ss = null === (ds = (0, qs.Z)((0, fs.B)())) || void 0 === ds ? void 0 : ds.KGs()) && void 0 !== ss ? ss : 0;
          Hs(Ws(this.frames.take(), {
            windowMs: Gs - this.windowStart,
            gpu: ws,
            census: Ls,
            censusBefore: Vs,
            gpuBytes: Fs,
            gpuBytesBefore: this.gpuBytes,
            pending: xs.headerWord(Xs.O.RenderPending),
            terrainDrawn: 0 !== (xs.headerWord(Xs.O.LoadSteps) & Xs.bb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const is = window.bloxdRenderDebug;
          void 0 !== (null === is || void 0 === is ? void 0 : is.meshMaterials) && (Hs(`mesh materials ${is.meshMaterials}`), delete is.meshMaterials), this.gpuBytes = Fs, this.windowStart = Gs
        }, this.webGpu = "webgpu" === (null === ss || void 0 === ss ? void 0 : ss.backend), Hs(`${(0,ps.e)(ss)}; client ${Bs.r.client} (${Bs.r.reason})`), setInterval(this.zE, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(ss, ds, xs) {
        var fs;
        this.session !== ss && (null === (fs = window.bloxdRenderDebug) || void 0 === fs || delete fs.meshMaterials);
        this.session = ss, this.frames.frame(ds, xs, "drawn" === xs ? ss.headerWord(Xs.O.RenderUs) : 0)
      }
      coreErrors(ss) {
        for (const {
            code: fs,
            detail: Bs
          }
          of ss) {
          var ds, xs;
          if (fs >= Xs.n.RenderDeviceLost && fs <= Xs.n.RenderSerialLinks) this.event(`render error ${(0,Es.ne)(fs)}${null!==(ds=null===(xs=(0,Ks.c)(fs,Bs))||void 0===xs?void 0:xs.words)&&void 0!==ds?ds:""} (detail ${Bs})`)
        }
      }
      reload(ss, ds, xs, fs) {
        this.censusAtStart = null, this.event(`render reload: ${ss?"webgpu":"gl"} ${xs}, losses ${ds}${void 0===fs?"":`: ${fs}`}`)
      }
      glContextLost(ss, ds, xs) {
        const fs = null === ds || void 0 === ds ? void 0 : ds.split(" "),
          Bs = 3 === (null === fs || void 0 === fs ? void 0 : fs.length) ? `vertex arrays ${fs[0]}, keyed draws peak ${fs[1]} (sweep floor ${fs[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${ss?"in game":"at home"}: ${Bs}, render distance ${null!==xs&&void 0!==xs?xs:"none"}`)
      }
      crashed(ss) {
        let {
          site: ds,
          error: xs,
          header: fs
        } = ss;
        const Bs = null !== fs && 0 !== fs.lastError ? `, last error ${(0,Es.ne)(fs.lastError)} (detail ${fs.lastErrorDetail})` : "",
          Gs = xs instanceof Error ? `${xs.name}: ${xs.message}` : null === xs || void 0 === xs ? "" : String(xs);
        this.event(`core stopped at ${ds}${Bs}${Gs&&`: ${Gs}`}`)
      }
      event(ss) {
        const ds = this.events.admit(ss);
        null !== ds && Hs(ds)
      }
      restartWindow(ss) {
        this.frames.restart(), this.windowStart = ss;
        const ds = this.session,
          xs = (0, Ns.g)();
        this.censusAtStart = null === ds || ds.isStopped || !0 !== (null === xs || void 0 === xs ? void 0 : xs.isCoreRunning) ? null : (0, rs.f)(xs.api), null === ds || ds.isStopped ? this.sampled = null : (this.sampled = ds, this.gpuTimed = ds.headerWord(Xs.O.GpuTimed), this.gpuUs = ds.headerWord(Xs.O.GpuFrameUs))
      }
      logLinks(ss) {
        const ds = window.bloxdRenderDebug;
        for (const Bs of this.programLines.failures(null === ds || void 0 === ds ? void 0 : ds.linkFailures)) this.event(Bs);
        for (const Bs of this.programLines.linkLines(null === ds || void 0 === ds ? void 0 : ds.linkLines)) Hs(Bs);
        const xs = this.programLines.heldAtBackstop(null === ds || void 0 === ds ? void 0 : ds.heldAtBackstop);
        null !== xs && Hs(xs);
        for (const Bs of this.programLines.summaryLines(null === ds || void 0 === ds ? void 0 : ds.links, null === ds || void 0 === ds ? void 0 : ds.programUse, ss, this.hidden.totals(ss))) Hs(Bs);
        const fs = this.compileSummary.line(null === ds || void 0 === ds ? void 0 : ds.compiles, ss);
        if (null !== fs && Hs(fs), void 0 !== (null === ds || void 0 === ds ? void 0 : ds.prejoin) && ds.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = ds.prejoin;
          const ss = (0, Gs.g)();
          Hs(`prejoin ${ds.prejoin}${null===ss?"":`; ${ss}`}`)
        }
      }
      logGrid() {
        var ss;
        const ds = null === (ss = window.bloxdRenderDebug) || void 0 === ss ? void 0 : ss.gridFaces;
        this.gridLogged || void 0 === ds || (this.gridLogged = !0, Hs(`gl1 grid ${ds}`))
      }
      logRenderer() {
        var ss, ds;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const xs = window.bloxdRenderDebug,
          fs = (0, Ys.x)(),
          Bs = void 0 === (null === xs || void 0 === xs ? void 0 : xs.parallelCompile) ? "" : `; parallel compile ${xs.parallelCompile}`;
        Hs(`renderer gl ${fs?`${fs.vendor} / ${fs.renderer}`:"(not read)"}; terrain fetch ${null!==(ss=null===xs||void 0===xs?void 0:xs.fetch)&&void 0!==ss?ss:"(not noted)"}${Bs}`), Hs(`renderer caps ${null!==(ds=null===xs||void 0===xs?void 0:xs.caps)&&void 0!==ds?ds:"(not noted)"}`), (0, Gs.d)(this.webGpu) && Hs("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let Us = null;

    function Ts(ss) {
      return (0, Ls.f)(), Us ??= new vs(ss), Us
    }
  },
  6463: (ss, ds, xs) => {
    function fs(ss) {
      if (null === ss) return "backend: none picked (no renderer build)";
      const ds = ss.adapter ? `${ss.adapter.vendor}/${ss.adapter.architecture}` : "none";
      return `backend ${ss.backend}: reason ${ss.reason}, source ${ss.source}, adapter ${ds}`
    }
    xs.d(ds, {
      e: () => fs
    })
  },
  36499: (ss, ds, xs) => {
    function fs(ss) {
      return `hidden ${ss.changes} changes, ${Math.round(ss.hiddenMs)} ms`
    }
    xs.d(ds, {
      b: () => Bs,
      c: () => fs
    });
    class Bs {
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
  44629: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      f: () => Gs,
      i: () => Xs
    });
    var fs = xs(44340),
      Bs = xs(39226);

    function Gs(ss) {
      if (ss.queries.drawCensus() < fs.xb.BYTES) return null;
      const ds = ss.memoryData(ss.scratch(), fs.xb.BYTES, 4, "the draw census");
      return null === ds ? null : {
        terrainOpaque: fs.xb.terrainOpaque(ds, 0),
        terrainTransparent: fs.xb.terrainTransparent(ds, 0),
        terrainPack: fs.xb.terrainPack(ds, 0),
        earthSky: fs.xb.earthSky(ds, 0),
        skyMeshes: fs.xb.skyMeshes(ds, 0),
        regular: fs.xb.regular(ds, 0),
        thin: fs.xb.thin(ds, 0),
        line: fs.xb.line(ds, 0),
        text: fs.xb.text(ds, 0),
        particles: fs.xb.particles(ds, 0),
        terrainParts: fs.xb.terrainParts(ds, 0),
        terrainCompiling: fs.xb.terrainCompiling(ds, 0),
        ringCopiesMax: fs.xb.ringCopiesMax(ds, 0),
        ringBusyWrites: fs.xb.ringBusyWrites(ds, 0),
        glCalls: fs.xb.glCalls(ds, 0),
        glDraws: fs.xb.glDraws(ds, 0),
        glBufferBinds: fs.xb.glBufferBinds(ds, 0),
        glRangeBinds: fs.xb.glRangeBinds(ds, 0),
        glAttributes: fs.xb.glAttributes(ds, 0),
        glUniforms: fs.xb.glUniforms(ds, 0),
        glBufferWrites: fs.xb.glBufferWrites(ds, 0),
        glBufferBytes: fs.xb.glBufferBytes(ds, 0),
        glTextureUploads: fs.xb.glTextureUploads(ds, 0),
        glTextureBytes: fs.xb.glTextureBytes(ds, 0),
        glPrograms: fs.xb.glPrograms(ds, 0),
        glTextureBinds: fs.xb.glTextureBinds(ds, 0)
      }
    }

    function Ys(ss) {
      const {
        terrainOpaque: ds,
        terrainTransparent: xs,
        earthSky: fs,
        skyMeshes: Bs,
        regular: Gs,
        thin: Ys,
        line: Xs,
        text: rs,
        particles: Es
      } = ss;
      return ds + xs + fs + Bs + Gs + Ys + Xs + rs + Es
    }

    function Xs() {
      const ss = (0, Bs.g)();
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isCoreRunning) ? function(ss) {
        const ds = Gs(ss);
        if (null === ds) return [];
        const {
          terrainOpaque: xs,
          terrainTransparent: fs,
          terrainPack: Bs,
          earthSky: Xs,
          skyMeshes: rs,
          regular: Es,
          thin: qs,
          line: Ns,
          text: Ks,
          particles: ws
        } = ds;
        return [{
          label: "Drawn",
          value: `${Ys(ds)}`
        }, {
          label: "Terrain",
          value: `${xs} opaque / ${fs} transparent (${Bs} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Es} / ${qs}`
        }, {
          label: "Text / Lines",
          value: `${Ks} / ${Ns}`
        }, {
          label: "Sky / Particles",
          value: `${Xs+rs} / ${ws}`
        }]
      }(ss.api) : []
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);