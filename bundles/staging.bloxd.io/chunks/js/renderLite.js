export const id = 64;
export const ids = [64];
export const modules = {
  58008: (xx, px, gx) => {
    gx.d(px, {
      startRenderLite: () => Xx
    });
    var Zx = gx(3027),
      Px = gx(1046),
      Ux = gx(5051),
      bx = gx(819),
      Fx = gx(6830),
      fx = gx(44963),
      zx = gx(6824),
      kx = gx(39438),
      sx = gx(39550),
      ax = gx(39509),
      wx = gx(4468);
    var Nx = gx(6080),
      lx = gx(36781);
    const Ix = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class cx {
      constructor(xx) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = xx
      }
      line(xx, px) {
        const gx = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === xx || xx === this.noted || px - this.atMs < gx ? null : (this.noted = xx, this.lines++, this.atMs = px, `${this.label}: ${xx}`)
      }
    }
    class vx {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new cx("gl links"), this.programUse = new cx("gl programs")
      }
      linkLines(xx) {
        if (!xx) return [];
        const [px, ...gx] = xx.split("\n"), Zx = Number(px), Px = Zx - this.linkLinesLogged, Ux = gx.slice(Math.max(0, -Px));
        return this.linkLinesLogged = Zx + gx.length, Px > 0 ? [`gl link lines: ${Px} not logged`, ...Ux] : Ux
      }
      failures(xx) {
        const px = xx ? xx.split(" ") : [],
          gx = px.slice(this.failuresLogged).map((xx => {
            var px;
            const [gx, Zx] = xx.split(":"), Px = null !== (px = Ix.get(gx.slice(-1))) && void 0 !== px ? px : "";
            return `gl link failed: program row ${parseInt(gx)}${Px}, read ${Zx} ms after issue`
          }));
        return this.failuresLogged = px.length, gx
      }
      heldAtBackstop(xx) {
        return this.heldLogged || void 0 === xx ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${xx}`)
      }
      summaryLines(xx, px, gx, Zx) {
        const Px = this.links.line(xx, gx);
        return [Px && `${Px}; tab ${(0,lx.g)(Zx)}`, this.programUse.line(px, gx)].filter((xx => null !== xx))
      }
    }
    var dx = gx(6673);
    class Yx {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(xx, px, gx) {
        if ("none" !== px && (this.frames++, "paced" === px && this.paced++, "drawn" === px)) {
          if (this.drawn++, this.renderUs += gx, this.renderUsMax = Math.max(this.renderUsMax, gx), null !== this.lastDrawnMs) {
            const px = xx - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, px), px >= 50 && this.longGaps++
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

    function qx(xx) {
      return (xx / 1048576).toFixed(1)
    }

    function hx(xx, px) {
      const gx = xx / px;
      return gx >= 10 ? `${Math.round(gx)}` : gx.toFixed(1).replace(/\.0$/, "")
    }

    function nx(xx, px) {
      return `${(xx/px/1024).toFixed(1)} KiB`
    }
    const ox = [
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
      Lx = 2 ** 31;

    function Tx(xx, px) {
      const gx = px.windowMs / 1e3,
        Zx = [`${Math.round(gx)}s: ${xx.drawn} drawn (${(xx.drawn/gx).toFixed(1)}/s), ${xx.paced} paced, ${xx.frames-xx.drawn-xx.paced} skipped`, `gap max ${Math.round(xx.gapMaxMs)} ms, ${xx.longGaps} over 50 ms`, `render cpu ${xx.drawn?(xx.renderUs/xx.drawn/1e3).toFixed(2):"-"} ms mean, ${(xx.renderUsMax/1e3).toFixed(1)} max`];
      null !== px.gpu && Zx.push(`gpu ${px.gpu.timed?(px.gpu.us/px.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${px.gpu.timed} timed`);
      const Px = px.census;
      Zx.push(null === Px ? "draws none yet" : `draws ${(0,fx.b)(Px)} (terrain ${Px.terrainOpaque}+${Px.terrainTransparent}, pack ${Px.terrainPack}, meshes ${Px.regular+Px.thin+Px.line+Px.text} (${Px.text} text, ${Px.thin} thin, ${Px.line} line), sky ${Px.earthSky+Px.skyMeshes}, particles ${Px.particles})`), null !== Px && Px.ringCopiesMax > 0 && Zx.push(`frame rings ${Px.ringCopiesMax} copies max, ${Px.ringBusyWrites} busy writes so far`);
      const Ux = null !== Px && null !== px.censusBefore ? function(xx, px, gx) {
        const Zx = gx => px[gx] - xx[gx] >>> 0,
          Px = Zx("glCalls");
        if (gx <= 0 || 0 === Px || Px >= Lx) return null;
        let Ux = Px;
        const bx = [];
        for (const [Fx, fx, zx] of ox) {
          const xx = Zx(Fx),
            px = void 0 === zx ? 0 : Zx(zx);
          if (Ux -= xx, Ux < 0 || px >= Lx) return null;
          bx.push(`${fx} ${hx(xx,gx)}${void 0===zx?"":` of ${nx(px,gx)}`}`)
        }
        return `gl calls ${hx(Px,gx)} a drawn frame (${bx.join(", ")}, other ${hx(Ux,gx)})`
      }(px.censusBefore, Px, xx.drawn) : null;
      null !== Ux && Zx.push(Ux);
      const bx = null === px.gpuBytesBefore ? "" : ` (${px.gpuBytes>=px.gpuBytesBefore?"+":"-"}${qx(Math.abs(px.gpuBytes-px.gpuBytesBefore))})`;
      return Zx.push(`gpu mem ${qx(px.gpuBytes)} MiB${bx}`), Zx.push(`pending ${px.pending}`, "terrain " + (px.terrainDrawn ? "drawn" : "not drawn yet")), px.eventsUnlogged > 0 && Zx.push(`${px.eventsUnlogged} events unlogged`), Zx.join("; ")
    }
    class Cx {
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

    function Hx(xx) {
      (0, wx.i)("renderlite", xx)
    }
    class Bx {
      constructor(xx) {
        this.frames = new Yx, this.events = new Cx, this.programLines = new vx, this.compileSummary = new cx("webgpu compiles"), this.hidden = new lx.c, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const xx = performance.now();
          this.hidden.changed(xx), this.restartWindow(xx)
        }, this.Hs = () => {
          var xx, px;
          const gx = this.session,
            Px = (0, sx.f)(),
            Ux = performance.now();
          var bx;
          if (this.logLinks(Ux), this.logGrid(), null === gx || gx.isStopped || !0 !== (null === Px || void 0 === Px ? void 0 : Px.isCoreRunning)) return null === (bx = window.bloxdRenderDebug) || void 0 === bx || delete bx.meshMaterials, void this.restartWindow(Ux);
          if (document.hidden) return;
          if (Ux - this.windowStart < 2500) return;
          if (! function(xx) {
              return xx < 12 || (xx - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const zx = gx.headerWord(Fx.F.GpuTimed),
            ax = gx.headerWord(Fx.F.GpuFrameUs),
            wx = this.sampled === gx ? {
              timed: zx - this.gpuTimed >>> 0,
              us: ax - this.gpuUs >>> 0
            } : null,
            Nx = (0, fx.c)(Px.api),
            lx = this.sampled === gx ? this.censusAtStart : null;
          this.censusAtStart = Nx, this.sampled = gx, this.gpuTimed = zx, this.gpuUs = ax;
          const Ix = null !== (xx = null === (px = (0, kx.U)((0, Zx.A)())) || void 0 === px ? void 0 : px.Pbx()) && void 0 !== xx ? xx : 0;
          Hx(Tx(this.frames.take(), {
            windowMs: Ux - this.windowStart,
            gpu: wx,
            census: Nx,
            censusBefore: lx,
            gpuBytes: Ix,
            gpuBytesBefore: this.gpuBytes,
            pending: gx.headerWord(Fx.F.RenderPending),
            terrainDrawn: 0 !== (gx.headerWord(Fx.F.LoadSteps) & Fx.W.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const cx = window.bloxdRenderDebug;
          void 0 !== (null === cx || void 0 === cx ? void 0 : cx.meshMaterials) && (Hx(`mesh materials ${cx.meshMaterials}`), delete cx.meshMaterials), this.gpuBytes = Ix, this.windowStart = Ux
        }, this.webGpu = "webgpu" === (null === xx || void 0 === xx ? void 0 : xx.backend), Hx(`${(0,dx.d)(xx)}; client ${Px.s.client} (${Px.s.reason})`), setInterval(this.Hs, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(xx, px, gx) {
        var Zx;
        this.session !== xx && (null === (Zx = window.bloxdRenderDebug) || void 0 === Zx || delete Zx.meshMaterials);
        this.session = xx, this.frames.frame(px, gx, "drawn" === gx ? xx.headerWord(Fx.F.RenderUs) : 0)
      }
      coreErrors(xx) {
        for (const {
            code: Zx,
            detail: Px
          }
          of xx) {
          var px, gx;
          if (Zx >= Fx.p.RenderDeviceLost && Zx <= Fx.p.RenderSerialLinks) this.event(`render error ${(0,zx.me)(Zx)}${null!==(px=null===(gx=(0,ax.d)(Zx,Px))||void 0===gx?void 0:gx.words)&&void 0!==px?px:""} (detail ${Px})`)
        }
      }
      reload(xx, px, gx, Zx) {
        this.censusAtStart = null, this.event(`render reload: ${xx?"webgpu":"gl"} ${gx}, losses ${px}${void 0===Zx?"":`: ${Zx}`}`)
      }
      glContextLost(xx, px, gx) {
        const Zx = null === px || void 0 === px ? void 0 : px.split(" "),
          Px = 3 === (null === Zx || void 0 === Zx ? void 0 : Zx.length) ? `vertex arrays ${Zx[0]}, keyed draws peak ${Zx[1]} (sweep floor ${Zx[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${xx?"in game":"at home"}: ${Px}, render distance ${null!==gx&&void 0!==gx?gx:"none"}`)
      }
      playable(xx) {
        Hx(function(xx) {
          let {
            at: px,
            sinceBoundMs: gx,
            rendererBound: Zx,
            shownBy: Px
          } = xx;
          return `first view playable at ${px} ms, ${null===gx?"player never bound":`${Math.round(gx)} ms since the player was bound`}, ${null!==Px?`by the ${Px.backstop} backstop, ${Px.cause}`:Zx?"drawn whole":"no renderer"}`
        }(xx))
      }
      crashed(xx) {
        let {
          site: px,
          error: gx,
          header: Zx
        } = xx;
        const Px = null !== Zx && 0 !== Zx.lastError ? `, last error ${(0,zx.me)(Zx.lastError)} (detail ${Zx.lastErrorDetail})` : "",
          Ux = gx instanceof Error ? `${gx.name}: ${gx.message}` : null === gx || void 0 === gx ? "" : String(gx);
        this.event(`core stopped at ${px}${Px}${Ux&&`: ${Ux}`}`)
      }
      event(xx) {
        const px = this.events.admit(xx);
        null !== px && Hx(px)
      }
      restartWindow(xx) {
        this.frames.restart(), this.windowStart = xx;
        const px = this.session,
          gx = (0, sx.f)();
        this.censusAtStart = null === px || px.isStopped || !0 !== (null === gx || void 0 === gx ? void 0 : gx.isCoreRunning) ? null : (0, fx.c)(gx.api), null === px || px.isStopped ? this.sampled = null : (this.sampled = px, this.gpuTimed = px.headerWord(Fx.F.GpuTimed), this.gpuUs = px.headerWord(Fx.F.GpuFrameUs))
      }
      logLinks(xx) {
        const px = window.bloxdRenderDebug;
        for (const Px of this.programLines.failures(null === px || void 0 === px ? void 0 : px.linkFailures)) this.event(Px);
        for (const Px of this.programLines.linkLines(null === px || void 0 === px ? void 0 : px.linkLines)) Hx(Px);
        const gx = this.programLines.heldAtBackstop(null === px || void 0 === px ? void 0 : px.heldAtBackstop);
        null !== gx && Hx(gx);
        for (const Px of this.programLines.summaryLines(null === px || void 0 === px ? void 0 : px.links, null === px || void 0 === px ? void 0 : px.programUse, xx, this.hidden.totals(xx))) Hx(Px);
        const Zx = this.compileSummary.line(null === px || void 0 === px ? void 0 : px.compiles, xx);
        if (null !== Zx && Hx(Zx), void 0 !== (null === px || void 0 === px ? void 0 : px.prejoin) && px.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = px.prejoin;
          const xx = (0, Ux.i)();
          Hx(`prejoin ${px.prejoin}${null===xx?"":`; ${xx}`}`)
        }
        void 0 !== (null === px || void 0 === px ? void 0 : px.underwaterPrewarm) && px.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = px.underwaterPrewarm, Hx(`underwater ${px.underwaterPrewarm}`))
      }
      logGrid() {
        var xx;
        const px = null === (xx = window.bloxdRenderDebug) || void 0 === xx ? void 0 : xx.gridFaces;
        this.gridLogged || void 0 === px || (this.gridLogged = !0, Hx(`gl1 grid ${px}`))
      }
      logRenderer() {
        var xx, px;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const gx = window.bloxdRenderDebug,
          Zx = (0, bx.C)(),
          Px = void 0 === (null === gx || void 0 === gx ? void 0 : gx.parallelCompile) ? "" : `; parallel compile ${gx.parallelCompile}`;
        Hx(`renderer gl ${Zx?`${Zx.vendor} / ${Zx.renderer}`:"(not read)"}; terrain fetch ${null!==(xx=null===gx||void 0===gx?void 0:gx.fetch)&&void 0!==xx?xx:"(not noted)"}${Px}`), Hx(`renderer caps ${null!==(px=null===gx||void 0===gx?void 0:gx.caps)&&void 0!==px?px:"(not noted)"}`), (0, Ux.g)(this.webGpu) && Hx("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let ex = null;

    function Xx(xx) {
      return (0, Nx.e)(), ex ??= new Bx(xx), ex
    }
  },
  6673: (xx, px, gx) => {
    function Zx(xx) {
      if (null === xx) return "backend: none picked (no renderer build)";
      const px = xx.adapter ? `${xx.adapter.vendor}/${xx.adapter.architecture}` : "none";
      return `backend ${xx.backend}: reason ${xx.reason}, source ${xx.source}, adapter ${px}`
    }
    gx.d(px, {
      d: () => Zx
    })
  },
  36781: (xx, px, gx) => {
    function Zx(xx) {
      return `hidden ${xx.changes} changes, ${Math.round(xx.hiddenMs)} ms`
    }
    gx.d(px, {
      c: () => Px,
      g: () => Zx
    });
    class Px {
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
  44963: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      c: () => Ux,
      d: () => Fx
    });
    var Zx = gx(44670),
      Px = gx(39550);

    function Ux(xx) {
      if (xx.queries.drawCensus() < Zx.qb.BYTES) return null;
      const px = xx.memoryData(xx.scratch(), Zx.qb.BYTES, 4, "the draw census");
      return null === px ? null : {
        terrainOpaque: Zx.qb.terrainOpaque(px, 0),
        terrainTransparent: Zx.qb.terrainTransparent(px, 0),
        terrainPack: Zx.qb.terrainPack(px, 0),
        earthSky: Zx.qb.earthSky(px, 0),
        skyMeshes: Zx.qb.skyMeshes(px, 0),
        regular: Zx.qb.regular(px, 0),
        thin: Zx.qb.thin(px, 0),
        line: Zx.qb.line(px, 0),
        text: Zx.qb.text(px, 0),
        particles: Zx.qb.particles(px, 0),
        terrainParts: Zx.qb.terrainParts(px, 0),
        terrainCompiling: Zx.qb.terrainCompiling(px, 0),
        ringCopiesMax: Zx.qb.ringCopiesMax(px, 0),
        ringBusyWrites: Zx.qb.ringBusyWrites(px, 0),
        glCalls: Zx.qb.glCalls(px, 0),
        glDraws: Zx.qb.glDraws(px, 0),
        glBufferBinds: Zx.qb.glBufferBinds(px, 0),
        glRangeBinds: Zx.qb.glRangeBinds(px, 0),
        glAttributes: Zx.qb.glAttributes(px, 0),
        glUniforms: Zx.qb.glUniforms(px, 0),
        glBufferWrites: Zx.qb.glBufferWrites(px, 0),
        glBufferBytes: Zx.qb.glBufferBytes(px, 0),
        glTextureUploads: Zx.qb.glTextureUploads(px, 0),
        glTextureBytes: Zx.qb.glTextureBytes(px, 0),
        glPrograms: Zx.qb.glPrograms(px, 0),
        glTextureBinds: Zx.qb.glTextureBinds(px, 0)
      }
    }

    function bx(xx) {
      const {
        terrainOpaque: px,
        terrainTransparent: gx,
        earthSky: Zx,
        skyMeshes: Px,
        regular: Ux,
        thin: bx,
        line: Fx,
        text: fx,
        particles: zx
      } = xx;
      return px + gx + Zx + Px + Ux + bx + Fx + fx + zx
    }

    function Fx() {
      const xx = (0, Px.f)();
      return !0 === (null === xx || void 0 === xx ? void 0 : xx.isCoreRunning) ? function(xx) {
        const px = Ux(xx);
        if (null === px) return [];
        const {
          terrainOpaque: gx,
          terrainTransparent: Zx,
          terrainPack: Px,
          earthSky: Fx,
          skyMeshes: fx,
          regular: zx,
          thin: kx,
          line: sx,
          text: ax,
          particles: wx
        } = px;
        return [{
          label: "Drawn",
          value: `${bx(px)}`
        }, {
          label: "Terrain",
          value: `${gx} opaque / ${Zx} transparent (${Px} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${zx} / ${kx}`
        }, {
          label: "Text / Lines",
          value: `${ax} / ${sx}`
        }, {
          label: "Sky / Particles",
          value: `${Fx+fx} / ${wx}`
        }]
      }(xx.api) : []
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);