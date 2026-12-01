export const id = 59;
export const ids = [59];
export const modules = {
  55992: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      startRenderLite: () => Qx
    });
    var rx = Ox(2671),
      Kx = Ox(769),
      hx = Ox(4299),
      cx = Ox(136),
      Jx = Ox(5964),
      tx = Ox(43623),
      Sx = Ox(5956),
      Dx = Ox(38455),
      ox = Ox(38598),
      ix = Ox(38535),
      Xx = Ox(4160),
      Ix = Ox(5605),
      jx = Ox(35826);
    const Nx = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Ax {
      constructor(xx) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = xx
      }
      line(xx, Hx) {
        const Ox = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === xx || xx === this.noted || Hx - this.atMs < Ox ? null : (this.noted = xx, this.lines++, this.atMs = Hx, `${this.label}: ${xx}`)
      }
    }
    class fx {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Ax("gl links"), this.programUse = new Ax("gl programs")
      }
      linkLines(xx) {
        if (!xx) return [];
        const [Hx, ...Ox] = xx.split("\n"), rx = Number(Hx), Kx = rx - this.linkLinesLogged, hx = Ox.slice(Math.max(0, -Kx));
        return this.linkLinesLogged = rx + Ox.length, Kx > 0 ? [`gl link lines: ${Kx} not logged`, ...hx] : hx
      }
      failures(xx) {
        const Hx = xx ? xx.split(" ") : [],
          Ox = Hx.slice(this.failuresLogged).map((xx => {
            var Hx;
            const [Ox, rx] = xx.split(":"), Kx = null !== (Hx = Nx.get(Ox.slice(-1))) && void 0 !== Hx ? Hx : "";
            return `gl link failed: program row ${parseInt(Ox)}${Kx}, read ${rx} ms after issue`
          }));
        return this.failuresLogged = Hx.length, Ox
      }
      heldAtBackstop(xx) {
        return this.heldLogged || void 0 === xx ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${xx}`)
      }
      summaryLines(xx, Hx, Ox, rx) {
        const Kx = this.links.line(xx, Ox);
        return [Kx && `${Kx}; tab ${(0,jx.h)(rx)}`, this.programUse.line(Hx, Ox)].filter((xx => null !== xx))
      }
    }
    var Tx = Ox(5846);
    class ax {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(xx, Hx, Ox) {
        if ("none" !== Hx && (this.frames++, "paced" === Hx && this.paced++, "drawn" === Hx)) {
          if (this.drawn++, this.renderUs += Ox, this.renderUsMax = Math.max(this.renderUsMax, Ox), null !== this.lastDrawnMs) {
            const Hx = xx - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, Hx), Hx >= 50 && this.longGaps++
          }
          this.lastDrawnMs = xx
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const xx = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, xx
      }
    }

    function Px(xx) {
      return (xx / 1048576).toFixed(1)
    }

    function zx(xx, Hx) {
      const Ox = xx / Hx;
      return Ox >= 10 ? `${Math.round(Ox)}` : Ox.toFixed(1).replace(/\.0$/, "")
    }

    function Wx(xx, Hx) {
      return `${(xx/Hx/1024).toFixed(1)} KiB`
    }
    const Yx = [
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
      Fx = 2 ** 31;

    function ux(xx, Hx) {
      const Ox = Hx.windowMs / 1e3,
        rx = [`${Math.round(Ox)}s: ${xx.drawn} drawn (${(xx.drawn/Ox).toFixed(1)}/s), ${xx.paced} paced, ${xx.frames-xx.drawn-xx.paced} skipped`, `gap max ${Math.round(xx.gapMaxMs)} ms, ${xx.longGaps} over 50 ms`, `render cpu ${xx.drawn?(xx.renderUs/xx.drawn/1e3).toFixed(2):"-"} ms mean, ${(xx.renderUsMax/1e3).toFixed(1)} max`];
      null !== Hx.gpu && rx.push(`gpu ${Hx.gpu.timed?(Hx.gpu.us/Hx.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Hx.gpu.timed} timed`);
      const Kx = Hx.census;
      rx.push(null === Kx ? "draws none yet" : `draws ${(0,tx.b)(Kx)} (terrain ${Kx.terrainOpaque}+${Kx.terrainTransparent}, pack ${Kx.terrainPack}, meshes ${Kx.regular+Kx.thin+Kx.line+Kx.text} (${Kx.text} text, ${Kx.thin} thin, ${Kx.line} line), sky ${Kx.earthSky+Kx.skyMeshes}, particles ${Kx.particles})`), null !== Kx && Kx.ringCopiesMax > 0 && rx.push(`frame rings ${Kx.ringCopiesMax} copies max, ${Kx.ringBusyWrites} busy writes so far`);
      const hx = null !== Kx && null !== Hx.censusBefore ? function(xx, Hx, Ox) {
        const rx = Ox => Hx[Ox] - xx[Ox] >>> 0,
          Kx = rx("glCalls");
        if (Ox <= 0 || 0 === Kx || Kx >= Fx) return null;
        let hx = Kx;
        const cx = [];
        for (const [Jx, tx, Sx] of Yx) {
          const xx = rx(Jx),
            Hx = void 0 === Sx ? 0 : rx(Sx);
          if (hx -= xx, hx < 0 || Hx >= Fx) return null;
          cx.push(`${tx} ${zx(xx,Ox)}${void 0===Sx?"":` of ${Wx(Hx,Ox)}`}`)
        }
        return `gl calls ${zx(Kx,Ox)} a drawn frame (${cx.join(", ")}, other ${zx(hx,Ox)})`
      }(Hx.censusBefore, Kx, xx.drawn) : null;
      null !== hx && rx.push(hx);
      const cx = null === Hx.gpuBytesBefore ? "" : ` (${Hx.gpuBytes>=Hx.gpuBytesBefore?"+":"-"}${Px(Math.abs(Hx.gpuBytes-Hx.gpuBytesBefore))})`;
      return rx.push(`gpu mem ${Px(Hx.gpuBytes)} MiB${cx}`), rx.push(`pending ${Hx.pending}`, "terrain " + (Hx.terrainDrawn ? "drawn" : "not drawn yet")), Hx.eventsUnlogged > 0 && rx.push(`${Hx.eventsUnlogged} events unlogged`), rx.join("; ")
    }
    class dx {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(xx) {
        return this.logged >= 20 || this.seen.has(xx) ? (this.unlogged++, null) : (this.seen.add(xx), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${xx}` : xx)
      }
      takeUnlogged() {
        const xx = this.unlogged;
        return this.unlogged = 0, xx
      }
    }

    function Gx(xx) {
      (0, Xx.j)("renderlite", xx)
    }
    class bx {
      constructor(xx) {
        this.frames = new ax, this.events = new dx, this.programLines = new fx, this.compileSummary = new Ax("webgpu compiles"), this.hidden = new jx.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const xx = performance.now();
          this.hidden.changed(xx), this.restartWindow(xx)
        }, this.xi = () => {
          var xx, Hx;
          const Ox = this.session,
            Kx = (0, ox.g)(),
            hx = performance.now();
          var cx;
          if (this.logLinks(hx), this.logGrid(), null === Ox || Ox.isStopped || !0 !== (null === Kx || void 0 === Kx ? void 0 : Kx.isCoreRunning)) return null === (cx = window.bloxdRenderDebug) || void 0 === cx || delete cx.meshMaterials, void this.restartWindow(hx);
          if (document.hidden) return;
          if (hx - this.windowStart < 2500) return;
          if (! function(xx) {
              return xx < 12 || (xx - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const Sx = Ox.headerWord(Jx.F.GpuTimed),
            ix = Ox.headerWord(Jx.F.GpuFrameUs),
            Xx = this.sampled === Ox ? {
              timed: Sx - this.gpuTimed >>> 0,
              us: ix - this.gpuUs >>> 0
            } : null,
            Ix = (0, tx.e)(Kx.api),
            jx = this.sampled === Ox ? this.censusAtStart : null;
          this.censusAtStart = Ix, this.sampled = Ox, this.gpuTimed = Sx, this.gpuUs = ix;
          const Nx = null !== (xx = null === (Hx = (0, Dx.Q)((0, rx.B)())) || void 0 === Hx ? void 0 : Hx.rhx()) && void 0 !== xx ? xx : 0;
          Gx(ux(this.frames.take(), {
            windowMs: hx - this.windowStart,
            gpu: Xx,
            census: Ix,
            censusBefore: jx,
            gpuBytes: Nx,
            gpuBytesBefore: this.gpuBytes,
            pending: Ox.headerWord(Jx.F.RenderPending),
            terrainDrawn: 0 !== (Ox.headerWord(Jx.F.LoadSteps) & Jx.P.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const Ax = window.bloxdRenderDebug;
          void 0 !== (null === Ax || void 0 === Ax ? void 0 : Ax.meshMaterials) && (Gx(`mesh materials ${Ax.meshMaterials}`), delete Ax.meshMaterials), this.gpuBytes = Nx, this.windowStart = hx
        }, this.webGpu = "webgpu" === (null === xx || void 0 === xx ? void 0 : xx.backend), Gx(`${(0,Tx.d)(xx)}; client ${Kx.u.client} (${Kx.u.reason})`), setInterval(this.xi, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(xx, Hx, Ox) {
        var rx;
        this.session !== xx && (null === (rx = window.bloxdRenderDebug) || void 0 === rx || delete rx.meshMaterials);
        this.session = xx, this.frames.frame(Hx, Ox, "drawn" === Ox ? xx.headerWord(Jx.F.RenderUs) : 0)
      }
      coreErrors(xx) {
        for (const {
            code: rx,
            detail: Kx
          }
          of xx) {
          var Hx, Ox;
          if (rx >= Jx.l.RenderDeviceLost && rx <= Jx.l.RenderSerialLinks) this.event(`render error ${(0,Sx.Pd)(rx)}${null!==(Hx=null===(Ox=(0,ix.e)(rx,Kx))||void 0===Ox?void 0:Ox.words)&&void 0!==Hx?Hx:""} (detail ${Kx})`)
        }
      }
      reload(xx, Hx, Ox, rx) {
        this.censusAtStart = null, this.event(`render reload: ${xx?"webgpu":"gl"} ${Ox}, losses ${Hx}${void 0===rx?"":`: ${rx}`}`)
      }
      glContextLost(xx, Hx, Ox) {
        const rx = null === Hx || void 0 === Hx ? void 0 : Hx.split(" "),
          Kx = 3 === (null === rx || void 0 === rx ? void 0 : rx.length) ? `vertex arrays ${rx[0]}, keyed draws peak ${rx[1]} (sweep floor ${rx[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${xx?"in game":"at home"}: ${Kx}, render distance ${null!==Ox&&void 0!==Ox?Ox:"none"}`)
      }
      crashed(xx) {
        let {
          site: Hx,
          error: Ox,
          header: rx
        } = xx;
        const Kx = null !== rx && 0 !== rx.lastError ? `, last error ${(0,Sx.Pd)(rx.lastError)} (detail ${rx.lastErrorDetail})` : "",
          hx = Ox instanceof Error ? `${Ox.name}: ${Ox.message}` : null === Ox || void 0 === Ox ? "" : String(Ox);
        this.event(`core stopped at ${Hx}${Kx}${hx&&`: ${hx}`}`)
      }
      event(xx) {
        const Hx = this.events.admit(xx);
        null !== Hx && Gx(Hx)
      }
      restartWindow(xx) {
        this.frames.restart(), this.windowStart = xx;
        const Hx = this.session,
          Ox = (0, ox.g)();
        this.censusAtStart = null === Hx || Hx.isStopped || !0 !== (null === Ox || void 0 === Ox ? void 0 : Ox.isCoreRunning) ? null : (0, tx.e)(Ox.api), null === Hx || Hx.isStopped ? this.sampled = null : (this.sampled = Hx, this.gpuTimed = Hx.headerWord(Jx.F.GpuTimed), this.gpuUs = Hx.headerWord(Jx.F.GpuFrameUs))
      }
      logLinks(xx) {
        const Hx = window.bloxdRenderDebug;
        for (const Kx of this.programLines.failures(null === Hx || void 0 === Hx ? void 0 : Hx.linkFailures)) this.event(Kx);
        for (const Kx of this.programLines.linkLines(null === Hx || void 0 === Hx ? void 0 : Hx.linkLines)) Gx(Kx);
        const Ox = this.programLines.heldAtBackstop(null === Hx || void 0 === Hx ? void 0 : Hx.heldAtBackstop);
        null !== Ox && Gx(Ox);
        for (const Kx of this.programLines.summaryLines(null === Hx || void 0 === Hx ? void 0 : Hx.links, null === Hx || void 0 === Hx ? void 0 : Hx.programUse, xx, this.hidden.totals(xx))) Gx(Kx);
        const rx = this.compileSummary.line(null === Hx || void 0 === Hx ? void 0 : Hx.compiles, xx);
        if (null !== rx && Gx(rx), void 0 !== (null === Hx || void 0 === Hx ? void 0 : Hx.prejoin) && Hx.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = Hx.prejoin;
          const xx = (0, hx.j)();
          Gx(`prejoin ${Hx.prejoin}${null===xx?"":`; ${xx}`}`)
        }
      }
      logGrid() {
        var xx;
        const Hx = null === (xx = window.bloxdRenderDebug) || void 0 === xx ? void 0 : xx.gridFaces;
        this.gridLogged || void 0 === Hx || (this.gridLogged = !0, Gx(`gl1 grid ${Hx}`))
      }
      logRenderer() {
        var xx, Hx;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const Ox = window.bloxdRenderDebug,
          rx = (0, cx.u)(),
          Kx = void 0 === (null === Ox || void 0 === Ox ? void 0 : Ox.parallelCompile) ? "" : `; parallel compile ${Ox.parallelCompile}`;
        Gx(`renderer gl ${rx?`${rx.vendor} / ${rx.renderer}`:"(not read)"}; terrain fetch ${null!==(xx=null===Ox||void 0===Ox?void 0:Ox.fetch)&&void 0!==xx?xx:"(not noted)"}${Kx}`), Gx(`renderer caps ${null!==(Hx=null===Ox||void 0===Ox?void 0:Ox.caps)&&void 0!==Hx?Hx:"(not noted)"}`), (0, hx.g)(this.webGpu) && Gx("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let Mx = null;

    function Qx(xx) {
      return (0, Ix.g)(), Mx ??= new bx(xx), Mx
    }
  },
  5846: (xx, Hx, Ox) => {
    function rx(xx) {
      if (null === xx) return "backend: none picked (no renderer build)";
      const Hx = xx.adapter ? `${xx.adapter.vendor}/${xx.adapter.architecture}` : "none";
      return `backend ${xx.backend}: reason ${xx.reason}, source ${xx.source}, adapter ${Hx}`
    }
    Ox.d(Hx, {
      d: () => rx
    })
  },
  35826: (xx, Hx, Ox) => {
    function rx(xx) {
      return `hidden ${xx.changes} changes, ${Math.round(xx.hiddenMs)} ms`
    }
    Ox.d(Hx, {
      e: () => Kx,
      h: () => rx
    });
    class Kx {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(xx) {
        this.changes++, document.hidden ? this.hiddenSinceMs = xx : this.hiddenSinceMs >= 0 && (this.hiddenMs += xx - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(xx) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? xx - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  43623: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      e: () => hx,
      f: () => Jx
    });
    var rx = Ox(43324),
      Kx = Ox(38598);

    function hx(xx) {
      if (xx.queries.drawCensus() < rx.Bb.BYTES) return null;
      const Hx = xx.memoryData(xx.scratch(), rx.Bb.BYTES, 4, "the draw census");
      return null === Hx ? null : {
        terrainOpaque: rx.Bb.terrainOpaque(Hx, 0),
        terrainTransparent: rx.Bb.terrainTransparent(Hx, 0),
        terrainPack: rx.Bb.terrainPack(Hx, 0),
        earthSky: rx.Bb.earthSky(Hx, 0),
        skyMeshes: rx.Bb.skyMeshes(Hx, 0),
        regular: rx.Bb.regular(Hx, 0),
        thin: rx.Bb.thin(Hx, 0),
        line: rx.Bb.line(Hx, 0),
        text: rx.Bb.text(Hx, 0),
        particles: rx.Bb.particles(Hx, 0),
        terrainParts: rx.Bb.terrainParts(Hx, 0),
        terrainCompiling: rx.Bb.terrainCompiling(Hx, 0),
        ringCopiesMax: rx.Bb.ringCopiesMax(Hx, 0),
        ringBusyWrites: rx.Bb.ringBusyWrites(Hx, 0),
        glCalls: rx.Bb.glCalls(Hx, 0),
        glDraws: rx.Bb.glDraws(Hx, 0),
        glBufferBinds: rx.Bb.glBufferBinds(Hx, 0),
        glRangeBinds: rx.Bb.glRangeBinds(Hx, 0),
        glAttributes: rx.Bb.glAttributes(Hx, 0),
        glUniforms: rx.Bb.glUniforms(Hx, 0),
        glBufferWrites: rx.Bb.glBufferWrites(Hx, 0),
        glBufferBytes: rx.Bb.glBufferBytes(Hx, 0),
        glTextureUploads: rx.Bb.glTextureUploads(Hx, 0),
        glTextureBytes: rx.Bb.glTextureBytes(Hx, 0),
        glPrograms: rx.Bb.glPrograms(Hx, 0),
        glTextureBinds: rx.Bb.glTextureBinds(Hx, 0)
      }
    }

    function cx(xx) {
      const {
        terrainOpaque: Hx,
        terrainTransparent: Ox,
        earthSky: rx,
        skyMeshes: Kx,
        regular: hx,
        thin: cx,
        line: Jx,
        text: tx,
        particles: Sx
      } = xx;
      return Hx + Ox + rx + Kx + hx + cx + Jx + tx + Sx
    }

    function Jx() {
      const xx = (0, Kx.g)();
      return !0 === (null === xx || void 0 === xx ? void 0 : xx.isCoreRunning) ? function(xx) {
        const Hx = hx(xx);
        if (null === Hx) return [];
        const {
          terrainOpaque: Ox,
          terrainTransparent: rx,
          terrainPack: Kx,
          earthSky: Jx,
          skyMeshes: tx,
          regular: Sx,
          thin: Dx,
          line: ox,
          text: ix,
          particles: Xx
        } = Hx;
        return [{
          label: "Drawn",
          value: `${cx(Hx)}`
        }, {
          label: "Terrain",
          value: `${Ox} opaque / ${rx} transparent (${Kx} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Sx} / ${Dx}`
        }, {
          label: "Text / Lines",
          value: `${ix} / ${ox}`
        }, {
          label: "Sky / Particles",
          value: `${Jx+tx} / ${Xx}`
        }]
      }(xx.api) : []
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);