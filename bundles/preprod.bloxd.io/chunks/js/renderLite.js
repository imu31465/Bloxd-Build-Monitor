export const id = 65;
export const ids = [65];
export const modules = {
  54392: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      startRenderLite: () => Vx
    });
    var Kx = Hx(3139),
      rx = Hx(2275),
      vx = Hx(5450),
      Bx = Hx(792),
      ox = Hx(7158),
      fx = Hx(42435),
      cx = Hx(7155),
      Tx = Hx(39939),
      px = Hx(40091),
      hx = Hx(40040),
      Px = Hx(42323),
      Zx = Hx(2888);
    var jx = Hx(6382),
      Yx = Hx(37299);
    const Sx = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class dx {
      constructor(xx) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = xx
      }
      line(xx, Ex) {
        const Hx = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === xx || xx === this.noted || Ex - this.atMs < Hx ? null : (this.noted = xx, this.lines++, this.atMs = Ex, `${this.label}: ${xx}`)
      }
    }
    class Gx {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new dx("gl links"), this.programUse = new dx("gl programs")
      }
      linkLines(xx) {
        if (!xx) return [];
        const [Ex, ...Hx] = xx.split("\n"), Kx = Number(Ex), rx = Kx - this.linkLinesLogged, vx = Hx.slice(Math.max(0, -rx));
        return this.linkLinesLogged = Kx + Hx.length, rx > 0 ? [`gl link lines: ${rx} not logged`, ...vx] : vx
      }
      failures(xx) {
        const Ex = xx ? xx.split(" ") : [],
          Hx = Ex.slice(this.failuresLogged).map((xx => {
            var Ex;
            const [Hx, Kx] = xx.split(":"), rx = null !== (Ex = Sx.get(Hx.slice(-1))) && void 0 !== Ex ? Ex : "";
            return `gl link failed: program row ${parseInt(Hx)}${rx}, read ${Kx} ms after issue`
          }));
        return this.failuresLogged = Ex.length, Hx
      }
      heldAtBackstop(xx) {
        return this.heldLogged || void 0 === xx ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${xx}`)
      }
      summaryLines(xx, Ex, Hx, Kx) {
        const rx = this.links.line(xx, Hx);
        return [rx && `${rx}; tab ${(0,Yx.h)(Kx)}`, this.programUse.line(Ex, Hx)].filter((xx => null !== xx))
      }
    }
    var ux = Hx(7008),
      ax = Hx(11533);
    class Rx {
      constructor() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.hiddenAtFirstMs = 0, this.afterVisibility = !1
      }
      restart() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.afterVisibility = !1
      }
      visibilityChanged() {
        this.lastEndMs = -1, this.afterVisibility = this.firstMs >= 0
      }
      frame(xx, Ex) {
        let Hx;
        this.firstMs < 0 && (this.firstMs = xx.enteredMs, this.hiddenAtFirstMs = Ex.hiddenMs), xx.nested ? Hx = "nested" : (Hx = this.lastEndMs >= 0 ? xx.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first", this.lastEndMs = xx.coreEndMs, this.afterVisibility = !1);
        const Kx = xx.enteredMs - this.firstMs - (Ex.hiddenMs - this.hiddenAtFirstMs);
        if (Ex.hidden || Kx > 6e4 || this.lines >= 30) return null;
        if (xx.coreEndMs - xx.enteredMs < 100 && ("number" !== typeof Hx || Hx < 150)) return null;
        this.lines++;
        const rx = function(xx, Ex) {
          const Hx = xx.coreReturnedMs - xx.coreStartMs,
            Kx = xx.tickUs / 1e3,
            rx = xx.renderUs / 1e3,
            vx = "first" === Ex ? "the first frame" : "visibility" === Ex ? "the first frame since the tab was hidden or shown" : "nested" === Ex ? "inside another frame's call" : `${(0,ax.c)(Ex)} ms since the last frame's call${xx.skippedAnimationFrames>0?` (${xx.skippedAnimationFrames} animation frames skipped)`:""}`;
          return `slow frame +${Math.round(xx.enteredMs)} (${xx.raf?"animation frame":"event's frame"}, ${xx.kind}): ${vx}; feeds ${(0,ax.c)(xx.coreStartMs-xx.enteredMs)} ms, core ${(0,ax.c)(Hx)} ms (before ticks ${(0,ax.c)(Math.max(0,Hx-Kx-rx))}, ${xx.ticks} ticks ${(0,ax.c)(Kx)}, render ${(0,ax.c)(rx)}), events ${(0,ax.c)(xx.coreEndMs-xx.coreReturnedMs)} ms`
        }(xx, Hx);
        return 30 === this.lines ? `${rx}; later slow frames unlogged` : rx
      }
    }
    class tx {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(xx, Ex, Hx) {
        if ("none" !== Ex && (this.frames++, "paced" === Ex && this.paced++, "drawn" === Ex)) {
          if (this.drawn++, this.renderUs += Hx, this.renderUsMax = Math.max(this.renderUsMax, Hx), null !== this.lastDrawnMs) {
            const Ex = xx - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, Ex), Ex >= 50 && this.longGaps++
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

    function Ax(xx) {
      return (xx / 1048576).toFixed(1)
    }

    function bx(xx, Ex) {
      const Hx = xx / Ex;
      return Hx >= 10 ? `${Math.round(Hx)}` : Hx.toFixed(1).replace(/\.0$/, "")
    }

    function Qx(xx, Ex) {
      return `${(xx/Ex/1024).toFixed(1)} KiB`
    }
    const nx = [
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
      wx = 2 ** 31;

    function Dx(xx, Ex) {
      const Hx = Ex.windowMs / 1e3,
        Kx = [`${Math.round(Hx)}s: ${xx.drawn} drawn (${(xx.drawn/Hx).toFixed(1)}/s), ${xx.paced} paced, ${xx.frames-xx.drawn-xx.paced} skipped`, `gap max ${Math.round(xx.gapMaxMs)} ms, ${xx.longGaps} over 50 ms`, `render cpu ${xx.drawn?(xx.renderUs/xx.drawn/1e3).toFixed(2):"-"} ms mean, ${(xx.renderUsMax/1e3).toFixed(1)} max`];
      null !== Ex.gpu && Kx.push(`gpu ${Ex.gpu.timed?(Ex.gpu.us/Ex.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Ex.gpu.timed} timed`);
      const rx = Ex.census;
      Kx.push(null === rx ? "draws none yet" : `draws ${(0,fx.d)(rx)} (terrain ${rx.terrainOpaque}+${rx.terrainTransparent}, pack ${rx.terrainPack}, meshes ${rx.regular+rx.thin+rx.line+rx.text} (${rx.text} text, ${rx.thin} thin, ${rx.line} line), sky ${rx.earthSky+rx.skyMeshes}, particles ${rx.particles})`), null !== rx && rx.ringCopiesMax > 0 && Kx.push(`frame rings ${rx.ringCopiesMax} copies max, ${rx.ringBusyWrites} busy writes so far`);
      const vx = null !== rx && null !== Ex.censusBefore ? function(xx, Ex, Hx) {
        const Kx = Hx => Ex[Hx] - xx[Hx] >>> 0,
          rx = Kx("glCalls");
        if (Hx <= 0 || 0 === rx || rx >= wx) return null;
        let vx = rx;
        const Bx = [];
        for (const [ox, fx, cx] of nx) {
          const xx = Kx(ox),
            Ex = void 0 === cx ? 0 : Kx(cx);
          if (vx -= xx, vx < 0 || Ex >= wx) return null;
          Bx.push(`${fx} ${bx(xx,Hx)}${void 0===cx?"":` of ${Qx(Ex,Hx)}`}`)
        }
        return `gl calls ${bx(rx,Hx)} a drawn frame (${Bx.join(", ")}, other ${bx(vx,Hx)})`
      }(Ex.censusBefore, rx, xx.drawn) : null;
      null !== vx && Kx.push(vx);
      const Bx = null === Ex.gpuBytesBefore ? "" : ` (${Ex.gpuBytes>=Ex.gpuBytesBefore?"+":"-"}${Ax(Math.abs(Ex.gpuBytes-Ex.gpuBytesBefore))})`;
      return Kx.push(`gpu mem ${Ax(Ex.gpuBytes)} MiB${Bx}`), Kx.push(`pending ${Ex.pending}`, "terrain " + (Ex.terrainDrawn ? "drawn" : "not drawn yet")), Ex.eventsUnlogged > 0 && Kx.push(`${Ex.eventsUnlogged} events unlogged`), Kx.join("; ")
    }
    class Fx {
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

    function Xx(xx) {
      (0, Zx.m)("renderlite", xx)
    }
    class qx {
      constructor(xx) {
        this.frames = new tx, this.slowFrames = new Rx, this.decodeLines = 0, this.events = new Fx, this.programLines = new Gx, this.compileSummary = new dx("webgpu compiles"), this.hidden = new Yx.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = xx => {
          const Ex = this.decodeLines < 20 ? function(xx) {
            var Ex;
            const Hx = xx.returnedMs - xx.startMs;
            return Hx < 20 && xx.width * xx.height * 4 < 1048576 ? null : `image decode ${null===xx.url?"bytes":null!==(Ex=xx.url.split("?")[0].split("/").pop())&&void 0!==Ex?Ex:xx.url} ${xx.width}x${xx.height} (${Math.round(xx.bytes/1024)} KB PNG) +${Math.round(xx.startMs)}: call ${(0,ax.c)(Hx)} ms, bitmap ${(0,ax.c)(xx.resolvedMs-xx.returnedMs)} ms after`
          }(xx) : null;
          null !== Ex && (this.decodeLines++, Xx(Ex))
        }, this.visibilityChanged = () => {
          const xx = performance.now();
          this.hidden.changed(xx), this.slowFrames.visibilityChanged(), this.restartWindow(xx)
        }, this.zp = () => {
          var xx, Ex;
          const Hx = this.session,
            rx = (0, px.i)(),
            vx = performance.now();
          var Bx;
          if (this.logLinks(vx), this.logGrid(), null === Hx || Hx.isStopped || !0 !== (null === rx || void 0 === rx ? void 0 : rx.isCoreRunning)) return null === (Bx = window.bloxdRenderDebug) || void 0 === Bx || delete Bx.meshMaterials, void this.restartWindow(vx);
          if (document.hidden) return;
          if (vx - this.windowStart < 2500) return;
          if (! function(xx) {
              return xx < 12 || (xx - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const cx = Hx.headerWord(ox.I.GpuTimed),
            hx = Hx.headerWord(ox.I.GpuFrameUs),
            Px = this.sampled === Hx ? {
              timed: cx - this.gpuTimed >>> 0,
              us: hx - this.gpuUs >>> 0
            } : null,
            Zx = (0, fx.f)(rx.api),
            jx = this.sampled === Hx ? this.censusAtStart : null;
          this.censusAtStart = Zx, this.sampled = Hx, this.gpuTimed = cx, this.gpuUs = hx;
          const Yx = null !== (xx = null === (Ex = (0, Tx.ib)((0, Kx.D)())) || void 0 === Ex ? void 0 : Ex.oN()) && void 0 !== xx ? xx : 0;
          Xx(Dx(this.frames.take(), {
            windowMs: vx - this.windowStart,
            gpu: Px,
            census: Zx,
            censusBefore: jx,
            gpuBytes: Yx,
            gpuBytesBefore: this.gpuBytes,
            pending: Hx.headerWord(ox.I.RenderPending),
            terrainDrawn: 0 !== (Hx.headerWord(ox.I.LoadSteps) & ox.X.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const Sx = window.bloxdRenderDebug;
          void 0 !== (null === Sx || void 0 === Sx ? void 0 : Sx.meshMaterials) && (Xx(`mesh materials ${Sx.meshMaterials}`), delete Sx.meshMaterials), this.gpuBytes = Yx, this.windowStart = vx
        }, this.webGpu = "webgpu" === (null === xx || void 0 === xx ? void 0 : xx.backend), Xx(`${(0,ux.d)(xx)}; client ${rx.v.client} (${rx.v.reason})`), setInterval(this.zp, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Px.l)(this.decoded)
      }
      frame(xx, Ex, Hx) {
        const Kx = performance.now();
        var rx;
        this.session !== xx && (null === (rx = window.bloxdRenderDebug) || void 0 === rx || delete rx.meshMaterials, this.slowFrames.restart());
        this.session = xx;
        const vx = xx.headerWord(ox.I.RenderUs);
        this.frames.frame(Hx.coreStartMs, Ex, "drawn" === Ex ? vx : 0);
        const Bx = this.slowFrames.frame({
          ...Hx,
          coreReturnedMs: xx.coreReturnedMs,
          coreEndMs: Kx,
          tickUs: xx.headerWord(ox.I.TickUs),
          renderUs: vx,
          ticks: xx.headerWord(ox.I.TicksRun),
          kind: Ex
        }, {
          hidden: document.hidden,
          hiddenMs: this.hidden.totals(Kx).hiddenMs
        });
        null !== Bx && Xx(Bx)
      }
      coreErrors(xx) {
        for (const {
            code: Kx,
            detail: rx
          }
          of xx) {
          var Ex, Hx;
          if (Kx >= ox.m.RenderDeviceLost && Kx <= ox.m.RenderSerialLinks) this.event(`render error ${(0,cx.re)(Kx)}${null!==(Ex=null===(Hx=(0,hx.e)(Kx,rx))||void 0===Hx?void 0:Hx.words)&&void 0!==Ex?Ex:""} (detail ${rx})`)
        }
      }
      reload(xx, Ex, Hx, Kx) {
        this.censusAtStart = null, this.event(`render reload: ${xx?"webgpu":"gl"} ${Hx}, losses ${Ex}${void 0===Kx?"":`: ${Kx}`}`)
      }
      glContextLost(xx, Ex, Hx) {
        const Kx = null === Ex || void 0 === Ex ? void 0 : Ex.split(" "),
          rx = 3 === (null === Kx || void 0 === Kx ? void 0 : Kx.length) ? `vertex arrays ${Kx[0]}, keyed draws peak ${Kx[1]} (sweep floor ${Kx[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${xx?"in game":"at home"}: ${rx}, render distance ${null!==Hx&&void 0!==Hx?Hx:"none"}`)
      }
      playable(xx) {
        Xx(function(xx) {
          let {
            at: Ex,
            sinceBoundMs: Hx,
            rendererBound: Kx,
            shownBy: rx
          } = xx;
          return `first view playable at ${Ex} ms, ${null===Hx?"player never bound":`${Math.round(Hx)} ms since the player was bound`}, ${null!==rx?`by the ${rx.backstop} backstop, ${rx.cause}`:Kx?"drawn whole":"no renderer"}`
        }(xx))
      }
      crashed(xx) {
        let {
          site: Ex,
          error: Hx,
          header: Kx
        } = xx;
        const rx = null !== Kx && 0 !== Kx.lastError ? `, last error ${(0,cx.re)(Kx.lastError)} (detail ${Kx.lastErrorDetail})` : "",
          vx = Hx instanceof Error ? `${Hx.name}: ${Hx.message}` : null === Hx || void 0 === Hx ? "" : String(Hx);
        this.event(`core stopped at ${Ex}${rx}${vx&&`: ${vx}`}`)
      }
      event(xx) {
        const Ex = this.events.admit(xx);
        null !== Ex && Xx(Ex)
      }
      restartWindow(xx) {
        this.frames.restart(), this.windowStart = xx;
        const Ex = this.session,
          Hx = (0, px.i)();
        this.censusAtStart = null === Ex || Ex.isStopped || !0 !== (null === Hx || void 0 === Hx ? void 0 : Hx.isCoreRunning) ? null : (0, fx.f)(Hx.api), null === Ex || Ex.isStopped ? this.sampled = null : (this.sampled = Ex, this.gpuTimed = Ex.headerWord(ox.I.GpuTimed), this.gpuUs = Ex.headerWord(ox.I.GpuFrameUs))
      }
      logLinks(xx) {
        const Ex = window.bloxdRenderDebug;
        for (const rx of this.programLines.failures(null === Ex || void 0 === Ex ? void 0 : Ex.linkFailures)) this.event(rx);
        for (const rx of this.programLines.linkLines(null === Ex || void 0 === Ex ? void 0 : Ex.linkLines)) Xx(rx);
        const Hx = this.programLines.heldAtBackstop(null === Ex || void 0 === Ex ? void 0 : Ex.heldAtBackstop);
        null !== Hx && Xx(Hx);
        for (const rx of this.programLines.summaryLines(null === Ex || void 0 === Ex ? void 0 : Ex.links, null === Ex || void 0 === Ex ? void 0 : Ex.programUse, xx, this.hidden.totals(xx))) Xx(rx);
        const Kx = this.compileSummary.line(null === Ex || void 0 === Ex ? void 0 : Ex.compiles, xx);
        if (null !== Kx && Xx(Kx), void 0 !== (null === Ex || void 0 === Ex ? void 0 : Ex.prejoin) && Ex.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = Ex.prejoin;
          const xx = (0, vx.g)();
          Xx(`prejoin ${Ex.prejoin}${null===xx?"":`; ${xx}`}`)
        }
        void 0 !== (null === Ex || void 0 === Ex ? void 0 : Ex.underwaterPrewarm) && Ex.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = Ex.underwaterPrewarm, Xx(`underwater ${Ex.underwaterPrewarm}`))
      }
      logGrid() {
        var xx;
        const Ex = null === (xx = window.bloxdRenderDebug) || void 0 === xx ? void 0 : xx.gridFaces;
        this.gridLogged || void 0 === Ex || (this.gridLogged = !0, Xx(`gl1 grid ${Ex}`))
      }
      logRenderer() {
        var xx, Ex;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const Hx = window.bloxdRenderDebug,
          Kx = (0, Bx.t)(),
          rx = void 0 === (null === Hx || void 0 === Hx ? void 0 : Hx.parallelCompile) ? "" : `; parallel compile ${Hx.parallelCompile}`;
        Xx(`renderer gl ${Kx?`${Kx.vendor} / ${Kx.renderer}`:"(not read)"}; terrain fetch ${null!==(xx=null===Hx||void 0===Hx?void 0:Hx.fetch)&&void 0!==xx?xx:"(not noted)"}${rx}`), Xx(`renderer caps ${null!==(Ex=null===Hx||void 0===Hx?void 0:Hx.caps)&&void 0!==Ex?Ex:"(not noted)"}`), (0, vx.f)(this.webGpu) && Xx("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let gx = null;

    function Vx(xx) {
      return (0, jx.e)(), gx ??= new qx(xx), gx
    }
  },
  7008: (xx, Ex, Hx) => {
    function Kx(xx) {
      if (null === xx) return "backend: none picked (no renderer build)";
      const Ex = xx.adapter ? `${xx.adapter.vendor}/${xx.adapter.architecture}` : "none";
      return `backend ${xx.backend}: reason ${xx.reason}, source ${xx.source}, adapter ${Ex}`
    }
    Hx.d(Ex, {
      d: () => Kx
    })
  },
  37299: (xx, Ex, Hx) => {
    function Kx(xx) {
      return `hidden ${xx.changes} changes, ${Math.round(xx.hiddenMs)} ms`
    }
    Hx.d(Ex, {
      e: () => rx,
      h: () => Kx
    });
    class rx {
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
  42435: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      f: () => vx,
      i: () => ox
    });
    var Kx = Hx(42067),
      rx = Hx(40091);
    new Set(Object.keys({
      glCalls: !0,
      glDraws: !0,
      glBufferBinds: !0,
      glRangeBinds: !0,
      glAttributes: !0,
      glUniforms: !0,
      glBufferWrites: !0,
      glBufferBytes: !0,
      glTextureUploads: !0,
      glTextureBytes: !0,
      glPrograms: !0,
      glTextureBinds: !0
    }));

    function vx(xx) {
      if (xx.queries.drawCensus() < Kx.xb.BYTES) return null;
      const Ex = xx.memoryData(xx.scratch(), Kx.xb.BYTES, 4, "the draw census");
      return null === Ex ? null : {
        terrainOpaque: Kx.xb.terrainOpaque(Ex, 0),
        terrainTransparent: Kx.xb.terrainTransparent(Ex, 0),
        terrainPack: Kx.xb.terrainPack(Ex, 0),
        earthSky: Kx.xb.earthSky(Ex, 0),
        skyMeshes: Kx.xb.skyMeshes(Ex, 0),
        regular: Kx.xb.regular(Ex, 0),
        thin: Kx.xb.thin(Ex, 0),
        line: Kx.xb.line(Ex, 0),
        text: Kx.xb.text(Ex, 0),
        particles: Kx.xb.particles(Ex, 0),
        terrainParts: Kx.xb.terrainParts(Ex, 0),
        terrainCompiling: Kx.xb.terrainCompiling(Ex, 0),
        ringCopiesMax: Kx.xb.ringCopiesMax(Ex, 0),
        ringBusyWrites: Kx.xb.ringBusyWrites(Ex, 0),
        glCalls: Kx.xb.glCalls(Ex, 0),
        glDraws: Kx.xb.glDraws(Ex, 0),
        glBufferBinds: Kx.xb.glBufferBinds(Ex, 0),
        glRangeBinds: Kx.xb.glRangeBinds(Ex, 0),
        glAttributes: Kx.xb.glAttributes(Ex, 0),
        glUniforms: Kx.xb.glUniforms(Ex, 0),
        glBufferWrites: Kx.xb.glBufferWrites(Ex, 0),
        glBufferBytes: Kx.xb.glBufferBytes(Ex, 0),
        glTextureUploads: Kx.xb.glTextureUploads(Ex, 0),
        glTextureBytes: Kx.xb.glTextureBytes(Ex, 0),
        glPrograms: Kx.xb.glPrograms(Ex, 0),
        glTextureBinds: Kx.xb.glTextureBinds(Ex, 0)
      }
    }

    function Bx(xx) {
      const {
        terrainOpaque: Ex,
        terrainTransparent: Hx,
        earthSky: Kx,
        skyMeshes: rx,
        regular: vx,
        thin: Bx,
        line: ox,
        text: fx,
        particles: cx
      } = xx;
      return Ex + Hx + Kx + rx + vx + Bx + ox + fx + cx
    }

    function ox() {
      const xx = (0, rx.i)();
      return !0 === (null === xx || void 0 === xx ? void 0 : xx.isCoreRunning) ? function(xx) {
        const Ex = vx(xx);
        if (null === Ex) return [];
        const {
          terrainOpaque: Hx,
          terrainTransparent: Kx,
          terrainPack: rx,
          earthSky: ox,
          skyMeshes: fx,
          regular: cx,
          thin: Tx,
          line: px,
          text: hx,
          particles: Px
        } = Ex;
        return [{
          label: "Drawn",
          value: `${Bx(Ex)}`
        }, {
          label: "Terrain",
          value: `${Hx} opaque / ${Kx} transparent (${rx} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${cx} / ${Tx}`
        }, {
          label: "Text / Lines",
          value: `${hx} / ${px}`
        }, {
          label: "Sky / Particles",
          value: `${ox+fx} / ${Px}`
        }]
      }(xx.api) : []
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);