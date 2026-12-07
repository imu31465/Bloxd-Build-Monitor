export const id = 64;
export const ids = [64];
export const modules = {
  58189: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      startRenderLite: () => ob
    });
    var Yb = Qb(2975),
      Vb = Qb(1050),
      Hb = Qb(5046),
      Sb = Qb(802),
      rb = Qb(6817),
      fb = Qb(45008),
      mb = Qb(6814),
      Ab = Qb(39343),
      Fb = Qb(39482),
      wb = Qb(39425),
      Xb = Qb(4419);
    var Gb = Qb(6080),
      Tb = Qb(36631);
    const kb = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class ib {
      constructor(bb) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = bb
      }
      line(bb, Lb) {
        const Qb = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === bb || bb === this.noted || Lb - this.atMs < Qb ? null : (this.noted = bb, this.lines++, this.atMs = Lb, `${this.label}: ${bb}`)
      }
    }
    class ab {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new ib("gl links"), this.programUse = new ib("gl programs")
      }
      linkLines(bb) {
        if (!bb) return [];
        const [Lb, ...Qb] = bb.split("\n"), Yb = Number(Lb), Vb = Yb - this.linkLinesLogged, Hb = Qb.slice(Math.max(0, -Vb));
        return this.linkLinesLogged = Yb + Qb.length, Vb > 0 ? [`gl link lines: ${Vb} not logged`, ...Hb] : Hb
      }
      failures(bb) {
        const Lb = bb ? bb.split(" ") : [],
          Qb = Lb.slice(this.failuresLogged).map((bb => {
            var Lb;
            const [Qb, Yb] = bb.split(":"), Vb = null !== (Lb = kb.get(Qb.slice(-1))) && void 0 !== Lb ? Lb : "";
            return `gl link failed: program row ${parseInt(Qb)}${Vb}, read ${Yb} ms after issue`
          }));
        return this.failuresLogged = Lb.length, Qb
      }
      heldAtBackstop(bb) {
        return this.heldLogged || void 0 === bb ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${bb}`)
      }
      summaryLines(bb, Lb, Qb, Yb) {
        const Vb = this.links.line(bb, Qb);
        return [Vb && `${Vb}; tab ${(0,Tb.f)(Yb)}`, this.programUse.line(Lb, Qb)].filter((bb => null !== bb))
      }
    }
    var lb = Qb(6676);
    class Nb {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(bb, Lb, Qb) {
        if ("none" !== Lb && (this.frames++, "paced" === Lb && this.paced++, "drawn" === Lb)) {
          if (this.drawn++, this.renderUs += Qb, this.renderUsMax = Math.max(this.renderUsMax, Qb), null !== this.lastDrawnMs) {
            const Lb = bb - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, Lb), Lb >= 50 && this.longGaps++
          }
          this.lastDrawnMs = bb
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const bb = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, bb
      }
    }

    function sb(bb) {
      return (bb / 1048576).toFixed(1)
    }

    function xb(bb, Lb) {
      const Qb = bb / Lb;
      return Qb >= 10 ? `${Math.round(Qb)}` : Qb.toFixed(1).replace(/\.0$/, "")
    }

    function zb(bb, Lb) {
      return `${(bb/Lb/1024).toFixed(1)} KiB`
    }
    const Pb = [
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
      gb = 2 ** 31;

    function Jb(bb, Lb) {
      const Qb = Lb.windowMs / 1e3,
        Yb = [`${Math.round(Qb)}s: ${bb.drawn} drawn (${(bb.drawn/Qb).toFixed(1)}/s), ${bb.paced} paced, ${bb.frames-bb.drawn-bb.paced} skipped`, `gap max ${Math.round(bb.gapMaxMs)} ms, ${bb.longGaps} over 50 ms`, `render cpu ${bb.drawn?(bb.renderUs/bb.drawn/1e3).toFixed(2):"-"} ms mean, ${(bb.renderUsMax/1e3).toFixed(1)} max`];
      null !== Lb.gpu && Yb.push(`gpu ${Lb.gpu.timed?(Lb.gpu.us/Lb.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Lb.gpu.timed} timed`);
      const Vb = Lb.census;
      Yb.push(null === Vb ? "draws none yet" : `draws ${(0,fb.c)(Vb)} (terrain ${Vb.terrainOpaque}+${Vb.terrainTransparent}, pack ${Vb.terrainPack}, meshes ${Vb.regular+Vb.thin+Vb.line+Vb.text} (${Vb.text} text, ${Vb.thin} thin, ${Vb.line} line), sky ${Vb.earthSky+Vb.skyMeshes}, particles ${Vb.particles})`), null !== Vb && Vb.ringCopiesMax > 0 && Yb.push(`frame rings ${Vb.ringCopiesMax} copies max, ${Vb.ringBusyWrites} busy writes so far`);
      const Hb = null !== Vb && null !== Lb.censusBefore ? function(bb, Lb, Qb) {
        const Yb = Qb => Lb[Qb] - bb[Qb] >>> 0,
          Vb = Yb("glCalls");
        if (Qb <= 0 || 0 === Vb || Vb >= gb) return null;
        let Hb = Vb;
        const Sb = [];
        for (const [rb, fb, mb] of Pb) {
          const bb = Yb(rb),
            Lb = void 0 === mb ? 0 : Yb(mb);
          if (Hb -= bb, Hb < 0 || Lb >= gb) return null;
          Sb.push(`${fb} ${xb(bb,Qb)}${void 0===mb?"":` of ${zb(Lb,Qb)}`}`)
        }
        return `gl calls ${xb(Vb,Qb)} a drawn frame (${Sb.join(", ")}, other ${xb(Hb,Qb)})`
      }(Lb.censusBefore, Vb, bb.drawn) : null;
      null !== Hb && Yb.push(Hb);
      const Sb = null === Lb.gpuBytesBefore ? "" : ` (${Lb.gpuBytes>=Lb.gpuBytesBefore?"+":"-"}${sb(Math.abs(Lb.gpuBytes-Lb.gpuBytesBefore))})`;
      return Yb.push(`gpu mem ${sb(Lb.gpuBytes)} MiB${Sb}`), Yb.push(`pending ${Lb.pending}`, "terrain " + (Lb.terrainDrawn ? "drawn" : "not drawn yet")), Lb.eventsUnlogged > 0 && Yb.push(`${Lb.eventsUnlogged} events unlogged`), Yb.join("; ")
    }
    class eb {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(bb) {
        return this.logged >= 20 || this.seen.has(bb) ? (this.unlogged++, null) : (this.seen.add(bb), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${bb}` : bb)
      }
      takeUnlogged() {
        const bb = this.unlogged;
        return this.unlogged = 0, bb
      }
    }

    function Kb(bb) {
      (0, Xb.j)("renderlite", bb)
    }
    class pb {
      constructor(bb) {
        this.frames = new Nb, this.events = new eb, this.programLines = new ab, this.compileSummary = new ib("webgpu compiles"), this.hidden = new Tb.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const bb = performance.now();
          this.hidden.changed(bb), this.restartWindow(bb)
        }, this.pF = () => {
          var bb, Lb;
          const Qb = this.session,
            Vb = (0, Fb.e)(),
            Hb = performance.now();
          var Sb;
          if (this.logLinks(Hb), this.logGrid(), null === Qb || Qb.isStopped || !0 !== (null === Vb || void 0 === Vb ? void 0 : Vb.isCoreRunning)) return null === (Sb = window.bloxdRenderDebug) || void 0 === Sb || delete Sb.meshMaterials, void this.restartWindow(Hb);
          if (document.hidden) return;
          if (Hb - this.windowStart < 2500) return;
          if (! function(bb) {
              return bb < 12 || (bb - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const mb = Qb.headerWord(rb.I.GpuTimed),
            wb = Qb.headerWord(rb.I.GpuFrameUs),
            Xb = this.sampled === Qb ? {
              timed: mb - this.gpuTimed >>> 0,
              us: wb - this.gpuUs >>> 0
            } : null,
            Gb = (0, fb.g)(Vb.api),
            Tb = this.sampled === Qb ? this.censusAtStart : null;
          this.censusAtStart = Gb, this.sampled = Qb, this.gpuTimed = mb, this.gpuUs = wb;
          const kb = null !== (bb = null === (Lb = (0, Ab.Y)((0, Yb.D)())) || void 0 === Lb ? void 0 : Lb.irb()) && void 0 !== bb ? bb : 0;
          Kb(Jb(this.frames.take(), {
            windowMs: Hb - this.windowStart,
            gpu: Xb,
            census: Gb,
            censusBefore: Tb,
            gpuBytes: kb,
            gpuBytesBefore: this.gpuBytes,
            pending: Qb.headerWord(rb.I.RenderPending),
            terrainDrawn: 0 !== (Qb.headerWord(rb.I.LoadSteps) & rb.V.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const ib = window.bloxdRenderDebug;
          void 0 !== (null === ib || void 0 === ib ? void 0 : ib.meshMaterials) && (Kb(`mesh materials ${ib.meshMaterials}`), delete ib.meshMaterials), this.gpuBytes = kb, this.windowStart = Hb
        }, this.webGpu = "webgpu" === (null === bb || void 0 === bb ? void 0 : bb.backend), Kb(`${(0,lb.e)(bb)}; client ${Vb.x.client} (${Vb.x.reason})`), setInterval(this.pF, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(bb, Lb, Qb) {
        var Yb;
        this.session !== bb && (null === (Yb = window.bloxdRenderDebug) || void 0 === Yb || delete Yb.meshMaterials);
        this.session = bb, this.frames.frame(Lb, Qb, "drawn" === Qb ? bb.headerWord(rb.I.RenderUs) : 0)
      }
      coreErrors(bb) {
        for (const {
            code: Yb,
            detail: Vb
          }
          of bb) {
          var Lb, Qb;
          if (Yb >= rb.n.RenderDeviceLost && Yb <= rb.n.RenderSerialLinks) this.event(`render error ${(0,mb.he)(Yb)}${null!==(Lb=null===(Qb=(0,wb.e)(Yb,Vb))||void 0===Qb?void 0:Qb.words)&&void 0!==Lb?Lb:""} (detail ${Vb})`)
        }
      }
      reload(bb, Lb, Qb, Yb) {
        this.censusAtStart = null, this.event(`render reload: ${bb?"webgpu":"gl"} ${Qb}, losses ${Lb}${void 0===Yb?"":`: ${Yb}`}`)
      }
      glContextLost(bb, Lb, Qb) {
        const Yb = null === Lb || void 0 === Lb ? void 0 : Lb.split(" "),
          Vb = 3 === (null === Yb || void 0 === Yb ? void 0 : Yb.length) ? `vertex arrays ${Yb[0]}, keyed draws peak ${Yb[1]} (sweep floor ${Yb[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${bb?"in game":"at home"}: ${Vb}, render distance ${null!==Qb&&void 0!==Qb?Qb:"none"}`)
      }
      playable(bb) {
        Kb(function(bb) {
          let {
            at: Lb,
            sinceBoundMs: Qb,
            rendererBound: Yb,
            shownBy: Vb
          } = bb;
          return `first view playable at ${Lb} ms, ${null===Qb?"player never bound":`${Math.round(Qb)} ms since the player was bound`}, ${null!==Vb?`by the ${Vb.backstop} backstop, ${Vb.cause}`:Yb?"drawn whole":"no renderer"}`
        }(bb))
      }
      crashed(bb) {
        let {
          site: Lb,
          error: Qb,
          header: Yb
        } = bb;
        const Vb = null !== Yb && 0 !== Yb.lastError ? `, last error ${(0,mb.he)(Yb.lastError)} (detail ${Yb.lastErrorDetail})` : "",
          Hb = Qb instanceof Error ? `${Qb.name}: ${Qb.message}` : null === Qb || void 0 === Qb ? "" : String(Qb);
        this.event(`core stopped at ${Lb}${Vb}${Hb&&`: ${Hb}`}`)
      }
      event(bb) {
        const Lb = this.events.admit(bb);
        null !== Lb && Kb(Lb)
      }
      restartWindow(bb) {
        this.frames.restart(), this.windowStart = bb;
        const Lb = this.session,
          Qb = (0, Fb.e)();
        this.censusAtStart = null === Lb || Lb.isStopped || !0 !== (null === Qb || void 0 === Qb ? void 0 : Qb.isCoreRunning) ? null : (0, fb.g)(Qb.api), null === Lb || Lb.isStopped ? this.sampled = null : (this.sampled = Lb, this.gpuTimed = Lb.headerWord(rb.I.GpuTimed), this.gpuUs = Lb.headerWord(rb.I.GpuFrameUs))
      }
      logLinks(bb) {
        const Lb = window.bloxdRenderDebug;
        for (const Vb of this.programLines.failures(null === Lb || void 0 === Lb ? void 0 : Lb.linkFailures)) this.event(Vb);
        for (const Vb of this.programLines.linkLines(null === Lb || void 0 === Lb ? void 0 : Lb.linkLines)) Kb(Vb);
        const Qb = this.programLines.heldAtBackstop(null === Lb || void 0 === Lb ? void 0 : Lb.heldAtBackstop);
        null !== Qb && Kb(Qb);
        for (const Vb of this.programLines.summaryLines(null === Lb || void 0 === Lb ? void 0 : Lb.links, null === Lb || void 0 === Lb ? void 0 : Lb.programUse, bb, this.hidden.totals(bb))) Kb(Vb);
        const Yb = this.compileSummary.line(null === Lb || void 0 === Lb ? void 0 : Lb.compiles, bb);
        if (null !== Yb && Kb(Yb), void 0 !== (null === Lb || void 0 === Lb ? void 0 : Lb.prejoin) && Lb.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = Lb.prejoin;
          const bb = (0, Hb.j)();
          Kb(`prejoin ${Lb.prejoin}${null===bb?"":`; ${bb}`}`)
        }
        void 0 !== (null === Lb || void 0 === Lb ? void 0 : Lb.underwaterPrewarm) && Lb.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = Lb.underwaterPrewarm, Kb(`underwater ${Lb.underwaterPrewarm}`))
      }
      logGrid() {
        var bb;
        const Lb = null === (bb = window.bloxdRenderDebug) || void 0 === bb ? void 0 : bb.gridFaces;
        this.gridLogged || void 0 === Lb || (this.gridLogged = !0, Kb(`gl1 grid ${Lb}`))
      }
      logRenderer() {
        var bb, Lb;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const Qb = window.bloxdRenderDebug,
          Yb = (0, Sb.A)(),
          Vb = void 0 === (null === Qb || void 0 === Qb ? void 0 : Qb.parallelCompile) ? "" : `; parallel compile ${Qb.parallelCompile}`;
        Kb(`renderer gl ${Yb?`${Yb.vendor} / ${Yb.renderer}`:"(not read)"}; terrain fetch ${null!==(bb=null===Qb||void 0===Qb?void 0:Qb.fetch)&&void 0!==bb?bb:"(not noted)"}${Vb}`), Kb(`renderer caps ${null!==(Lb=null===Qb||void 0===Qb?void 0:Qb.caps)&&void 0!==Lb?Lb:"(not noted)"}`), (0, Hb.f)(this.webGpu) && Kb("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let Mb = null;

    function ob(bb) {
      return (0, Gb.e)(), Mb ??= new pb(bb), Mb
    }
  },
  6676: (bb, Lb, Qb) => {
    function Yb(bb) {
      if (null === bb) return "backend: none picked (no renderer build)";
      const Lb = bb.adapter ? `${bb.adapter.vendor}/${bb.adapter.architecture}` : "none";
      return `backend ${bb.backend}: reason ${bb.reason}, source ${bb.source}, adapter ${Lb}`
    }
    Qb.d(Lb, {
      e: () => Yb
    })
  },
  36631: (bb, Lb, Qb) => {
    function Yb(bb) {
      return `hidden ${bb.changes} changes, ${Math.round(bb.hiddenMs)} ms`
    }
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Yb
    });
    class Vb {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(bb) {
        this.changes++, document.hidden ? this.hiddenSinceMs = bb : this.hiddenSinceMs >= 0 && (this.hiddenMs += bb - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(bb) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? bb - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  45008: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      g: () => Hb,
      k: () => rb
    });
    var Yb = Qb(44771),
      Vb = Qb(39482);

    function Hb(bb) {
      if (bb.queries.drawCensus() < Yb.Bb.BYTES) return null;
      const Lb = bb.memoryData(bb.scratch(), Yb.Bb.BYTES, 4, "the draw census");
      return null === Lb ? null : {
        terrainOpaque: Yb.Bb.terrainOpaque(Lb, 0),
        terrainTransparent: Yb.Bb.terrainTransparent(Lb, 0),
        terrainPack: Yb.Bb.terrainPack(Lb, 0),
        earthSky: Yb.Bb.earthSky(Lb, 0),
        skyMeshes: Yb.Bb.skyMeshes(Lb, 0),
        regular: Yb.Bb.regular(Lb, 0),
        thin: Yb.Bb.thin(Lb, 0),
        line: Yb.Bb.line(Lb, 0),
        text: Yb.Bb.text(Lb, 0),
        particles: Yb.Bb.particles(Lb, 0),
        terrainParts: Yb.Bb.terrainParts(Lb, 0),
        terrainCompiling: Yb.Bb.terrainCompiling(Lb, 0),
        ringCopiesMax: Yb.Bb.ringCopiesMax(Lb, 0),
        ringBusyWrites: Yb.Bb.ringBusyWrites(Lb, 0),
        glCalls: Yb.Bb.glCalls(Lb, 0),
        glDraws: Yb.Bb.glDraws(Lb, 0),
        glBufferBinds: Yb.Bb.glBufferBinds(Lb, 0),
        glRangeBinds: Yb.Bb.glRangeBinds(Lb, 0),
        glAttributes: Yb.Bb.glAttributes(Lb, 0),
        glUniforms: Yb.Bb.glUniforms(Lb, 0),
        glBufferWrites: Yb.Bb.glBufferWrites(Lb, 0),
        glBufferBytes: Yb.Bb.glBufferBytes(Lb, 0),
        glTextureUploads: Yb.Bb.glTextureUploads(Lb, 0),
        glTextureBytes: Yb.Bb.glTextureBytes(Lb, 0),
        glPrograms: Yb.Bb.glPrograms(Lb, 0),
        glTextureBinds: Yb.Bb.glTextureBinds(Lb, 0)
      }
    }

    function Sb(bb) {
      const {
        terrainOpaque: Lb,
        terrainTransparent: Qb,
        earthSky: Yb,
        skyMeshes: Vb,
        regular: Hb,
        thin: Sb,
        line: rb,
        text: fb,
        particles: mb
      } = bb;
      return Lb + Qb + Yb + Vb + Hb + Sb + rb + fb + mb
    }

    function rb() {
      const bb = (0, Vb.e)();
      return !0 === (null === bb || void 0 === bb ? void 0 : bb.isCoreRunning) ? function(bb) {
        const Lb = Hb(bb);
        if (null === Lb) return [];
        const {
          terrainOpaque: Qb,
          terrainTransparent: Yb,
          terrainPack: Vb,
          earthSky: rb,
          skyMeshes: fb,
          regular: mb,
          thin: Ab,
          line: Fb,
          text: wb,
          particles: Xb
        } = Lb;
        return [{
          label: "Drawn",
          value: `${Sb(Lb)}`
        }, {
          label: "Terrain",
          value: `${Qb} opaque / ${Yb} transparent (${Vb} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${mb} / ${Ab}`
        }, {
          label: "Text / Lines",
          value: `${wb} / ${Fb}`
        }, {
          label: "Sky / Particles",
          value: `${rb+fb} / ${Xb}`
        }]
      }(bb.api) : []
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);