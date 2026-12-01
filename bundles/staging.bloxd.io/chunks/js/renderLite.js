export const id = 61;
export const ids = [61];
export const modules = {
  55845: (rr, Lr, tr) => {
    tr.d(Lr, {
      startRenderLite: () => ir
    });
    var pr = tr(2622),
      sr = tr(693),
      Kr = tr(4354),
      Cr = tr(142),
      br = tr(6082),
      kr = tr(43640),
      Sr = tr(6077),
      Rr = tr(38273),
      Nr = tr(38416),
      yr = tr(38359),
      qr = tr(4217),
      Br = tr(5641),
      ar = tr(35798);
    const er = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Zr {
      constructor(rr) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = rr
      }
      line(rr, Lr) {
        const tr = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === rr || rr === this.noted || Lr - this.atMs < tr ? null : (this.noted = rr, this.lines++, this.atMs = Lr, `${this.label}: ${rr}`)
      }
    }
    class vr {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Zr("gl links"), this.programUse = new Zr("gl programs")
      }
      linkLines(rr) {
        if (!rr) return [];
        const [Lr, ...tr] = rr.split("\n"), pr = Number(Lr), sr = pr - this.linkLinesLogged, Kr = tr.slice(Math.max(0, -sr));
        return this.linkLinesLogged = pr + tr.length, sr > 0 ? [`gl link lines: ${sr} not logged`, ...Kr] : Kr
      }
      failures(rr) {
        const Lr = rr ? rr.split(" ") : [],
          tr = Lr.slice(this.failuresLogged).map((rr => {
            var Lr;
            const [tr, pr] = rr.split(":"), sr = null !== (Lr = er.get(tr.slice(-1))) && void 0 !== Lr ? Lr : "";
            return `gl link failed: program row ${parseInt(tr)}${sr}, read ${pr} ms after issue`
          }));
        return this.failuresLogged = Lr.length, tr
      }
      heldAtBackstop(rr) {
        return this.heldLogged || void 0 === rr ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${rr}`)
      }
      summaryLines(rr, Lr, tr, pr) {
        const sr = this.links.line(rr, tr);
        return [sr && `${sr}; tab ${(0,ar.g)(pr)}`, this.programUse.line(Lr, tr)].filter((rr => null !== rr))
      }
    }
    var wr = tr(5945);
    class xr {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(rr, Lr, tr) {
        if ("none" !== Lr && (this.frames++, "paced" === Lr && this.paced++, "drawn" === Lr)) {
          if (this.drawn++, this.renderUs += tr, this.renderUsMax = Math.max(this.renderUsMax, tr), null !== this.lastDrawnMs) {
            const Lr = rr - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, Lr), Lr >= 50 && this.longGaps++
          }
          this.lastDrawnMs = rr
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const rr = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, rr
      }
    }

    function jr(rr) {
      return (rr / 1048576).toFixed(1)
    }

    function gr(rr, Lr) {
      const tr = rr / Lr;
      return tr >= 10 ? `${Math.round(tr)}` : tr.toFixed(1).replace(/\.0$/, "")
    }

    function cr(rr, Lr) {
      return `${(rr/Lr/1024).toFixed(1)} KiB`
    }
    const lr = [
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
      fr = 2 ** 31;

    function ur(rr, Lr) {
      const tr = Lr.windowMs / 1e3,
        pr = [`${Math.round(tr)}s: ${rr.drawn} drawn (${(rr.drawn/tr).toFixed(1)}/s), ${rr.paced} paced, ${rr.frames-rr.drawn-rr.paced} skipped`, `gap max ${Math.round(rr.gapMaxMs)} ms, ${rr.longGaps} over 50 ms`, `render cpu ${rr.drawn?(rr.renderUs/rr.drawn/1e3).toFixed(2):"-"} ms mean, ${(rr.renderUsMax/1e3).toFixed(1)} max`];
      null !== Lr.gpu && pr.push(`gpu ${Lr.gpu.timed?(Lr.gpu.us/Lr.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Lr.gpu.timed} timed`);
      const sr = Lr.census;
      pr.push(null === sr ? "draws none yet" : `draws ${(0,kr.c)(sr)} (terrain ${sr.terrainOpaque}+${sr.terrainTransparent}, pack ${sr.terrainPack}, meshes ${sr.regular+sr.thin+sr.line+sr.text} (${sr.text} text, ${sr.thin} thin, ${sr.line} line), sky ${sr.earthSky+sr.skyMeshes}, particles ${sr.particles})`), null !== sr && sr.ringCopiesMax > 0 && pr.push(`frame rings ${sr.ringCopiesMax} copies max, ${sr.ringBusyWrites} busy writes so far`);
      const Kr = null !== sr && null !== Lr.censusBefore ? function(rr, Lr, tr) {
        const pr = tr => Lr[tr] - rr[tr] >>> 0,
          sr = pr("glCalls");
        if (tr <= 0 || 0 === sr || sr >= fr) return null;
        let Kr = sr;
        const Cr = [];
        for (const [br, kr, Sr] of lr) {
          const rr = pr(br),
            Lr = void 0 === Sr ? 0 : pr(Sr);
          if (Kr -= rr, Kr < 0 || Lr >= fr) return null;
          Cr.push(`${kr} ${gr(rr,tr)}${void 0===Sr?"":` of ${cr(Lr,tr)}`}`)
        }
        return `gl calls ${gr(sr,tr)} a drawn frame (${Cr.join(", ")}, other ${gr(Kr,tr)})`
      }(Lr.censusBefore, sr, rr.drawn) : null;
      null !== Kr && pr.push(Kr);
      const Cr = null === Lr.gpuBytesBefore ? "" : ` (${Lr.gpuBytes>=Lr.gpuBytesBefore?"+":"-"}${jr(Math.abs(Lr.gpuBytes-Lr.gpuBytesBefore))})`;
      return pr.push(`gpu mem ${jr(Lr.gpuBytes)} MiB${Cr}`), pr.push(`pending ${Lr.pending}`, "terrain " + (Lr.terrainDrawn ? "drawn" : "not drawn yet")), Lr.eventsUnlogged > 0 && pr.push(`${Lr.eventsUnlogged} events unlogged`), pr.join("; ")
    }
    class Hr {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(rr) {
        return this.logged >= 20 || this.seen.has(rr) ? (this.unlogged++, null) : (this.seen.add(rr), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${rr}` : rr)
      }
      takeUnlogged() {
        const rr = this.unlogged;
        return this.unlogged = 0, rr
      }
    }

    function Er(rr) {
      (0, qr.o)("renderlite", rr)
    }
    class Yr {
      constructor(rr) {
        this.frames = new xr, this.events = new Hr, this.programLines = new vr, this.compileSummary = new Zr("webgpu compiles"), this.hidden = new ar.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const rr = performance.now();
          this.hidden.changed(rr), this.restartWindow(rr)
        }, this.ON = () => {
          var rr, Lr;
          const tr = this.session,
            sr = (0, Nr.g)(),
            Kr = performance.now();
          var Cr;
          if (this.logLinks(Kr), this.logGrid(), null === tr || tr.isStopped || !0 !== (null === sr || void 0 === sr ? void 0 : sr.isCoreRunning)) return null === (Cr = window.bloxdRenderDebug) || void 0 === Cr || delete Cr.meshMaterials, void this.restartWindow(Kr);
          if (document.hidden) return;
          if (Kr - this.windowStart < 2500) return;
          if (! function(rr) {
              return rr < 12 || (rr - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const Sr = tr.headerWord(br.J.GpuTimed),
            yr = tr.headerWord(br.J.GpuFrameUs),
            qr = this.sampled === tr ? {
              timed: Sr - this.gpuTimed >>> 0,
              us: yr - this.gpuUs >>> 0
            } : null,
            Br = (0, kr.e)(sr.api),
            ar = this.sampled === tr ? this.censusAtStart : null;
          this.censusAtStart = Br, this.sampled = tr, this.gpuTimed = Sr, this.gpuUs = yr;
          const er = null !== (rr = null === (Lr = (0, Rr.V)((0, pr.F)())) || void 0 === Lr ? void 0 : Lr.WKr()) && void 0 !== rr ? rr : 0;
          Er(ur(this.frames.take(), {
            windowMs: Kr - this.windowStart,
            gpu: qr,
            census: Br,
            censusBefore: ar,
            gpuBytes: er,
            gpuBytesBefore: this.gpuBytes,
            pending: tr.headerWord(br.J.RenderPending),
            terrainDrawn: 0 !== (tr.headerWord(br.J.LoadSteps) & br.Y.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const Zr = window.bloxdRenderDebug;
          void 0 !== (null === Zr || void 0 === Zr ? void 0 : Zr.meshMaterials) && (Er(`mesh materials ${Zr.meshMaterials}`), delete Zr.meshMaterials), this.gpuBytes = er, this.windowStart = Kr
        }, this.webGpu = "webgpu" === (null === rr || void 0 === rr ? void 0 : rr.backend), Er(`${(0,wr.e)(rr)}; client ${sr.v.client} (${sr.v.reason})`), setInterval(this.ON, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(rr, Lr, tr) {
        var pr;
        this.session !== rr && (null === (pr = window.bloxdRenderDebug) || void 0 === pr || delete pr.meshMaterials);
        this.session = rr, this.frames.frame(Lr, tr, "drawn" === tr ? rr.headerWord(br.J.RenderUs) : 0)
      }
      coreErrors(rr) {
        for (const {
            code: pr,
            detail: sr
          }
          of rr) {
          var Lr, tr;
          if (pr >= br.m.RenderDeviceLost && pr <= br.m.RenderSerialLinks) this.event(`render error ${(0,Sr.ge)(pr)}${null!==(Lr=null===(tr=(0,yr.b)(pr,sr))||void 0===tr?void 0:tr.words)&&void 0!==Lr?Lr:""} (detail ${sr})`)
        }
      }
      reload(rr, Lr, tr, pr) {
        this.censusAtStart = null, this.event(`render reload: ${rr?"webgpu":"gl"} ${tr}, losses ${Lr}${void 0===pr?"":`: ${pr}`}`)
      }
      glContextLost(rr, Lr, tr) {
        const pr = null === Lr || void 0 === Lr ? void 0 : Lr.split(" "),
          sr = 3 === (null === pr || void 0 === pr ? void 0 : pr.length) ? `vertex arrays ${pr[0]}, keyed draws peak ${pr[1]} (sweep floor ${pr[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${rr?"in game":"at home"}: ${sr}, render distance ${null!==tr&&void 0!==tr?tr:"none"}`)
      }
      crashed(rr) {
        let {
          site: Lr,
          error: tr,
          header: pr
        } = rr;
        const sr = null !== pr && 0 !== pr.lastError ? `, last error ${(0,Sr.ge)(pr.lastError)} (detail ${pr.lastErrorDetail})` : "",
          Kr = tr instanceof Error ? `${tr.name}: ${tr.message}` : null === tr || void 0 === tr ? "" : String(tr);
        this.event(`core stopped at ${Lr}${sr}${Kr&&`: ${Kr}`}`)
      }
      event(rr) {
        const Lr = this.events.admit(rr);
        null !== Lr && Er(Lr)
      }
      restartWindow(rr) {
        this.frames.restart(), this.windowStart = rr;
        const Lr = this.session,
          tr = (0, Nr.g)();
        this.censusAtStart = null === Lr || Lr.isStopped || !0 !== (null === tr || void 0 === tr ? void 0 : tr.isCoreRunning) ? null : (0, kr.e)(tr.api), null === Lr || Lr.isStopped ? this.sampled = null : (this.sampled = Lr, this.gpuTimed = Lr.headerWord(br.J.GpuTimed), this.gpuUs = Lr.headerWord(br.J.GpuFrameUs))
      }
      logLinks(rr) {
        const Lr = window.bloxdRenderDebug;
        for (const sr of this.programLines.failures(null === Lr || void 0 === Lr ? void 0 : Lr.linkFailures)) this.event(sr);
        for (const sr of this.programLines.linkLines(null === Lr || void 0 === Lr ? void 0 : Lr.linkLines)) Er(sr);
        const tr = this.programLines.heldAtBackstop(null === Lr || void 0 === Lr ? void 0 : Lr.heldAtBackstop);
        null !== tr && Er(tr);
        for (const sr of this.programLines.summaryLines(null === Lr || void 0 === Lr ? void 0 : Lr.links, null === Lr || void 0 === Lr ? void 0 : Lr.programUse, rr, this.hidden.totals(rr))) Er(sr);
        const pr = this.compileSummary.line(null === Lr || void 0 === Lr ? void 0 : Lr.compiles, rr);
        if (null !== pr && Er(pr), void 0 !== (null === Lr || void 0 === Lr ? void 0 : Lr.prejoin) && Lr.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = Lr.prejoin;
          const rr = (0, Kr.i)();
          Er(`prejoin ${Lr.prejoin}${null===rr?"":`; ${rr}`}`)
        }
      }
      logGrid() {
        var rr;
        const Lr = null === (rr = window.bloxdRenderDebug) || void 0 === rr ? void 0 : rr.gridFaces;
        this.gridLogged || void 0 === Lr || (this.gridLogged = !0, Er(`gl1 grid ${Lr}`))
      }
      logRenderer() {
        var rr, Lr;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const tr = window.bloxdRenderDebug,
          pr = (0, Cr.z)(),
          sr = void 0 === (null === tr || void 0 === tr ? void 0 : tr.parallelCompile) ? "" : `; parallel compile ${tr.parallelCompile}`;
        Er(`renderer gl ${pr?`${pr.vendor} / ${pr.renderer}`:"(not read)"}; terrain fetch ${null!==(rr=null===tr||void 0===tr?void 0:tr.fetch)&&void 0!==rr?rr:"(not noted)"}${sr}`), Er(`renderer caps ${null!==(Lr=null===tr||void 0===tr?void 0:tr.caps)&&void 0!==Lr?Lr:"(not noted)"}`), (0, Kr.g)(this.webGpu) && Er("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let Fr = null;

    function ir(rr) {
      return (0, Br.e)(), Fr ??= new Yr(rr), Fr
    }
  },
  5945: (rr, Lr, tr) => {
    function pr(rr) {
      if (null === rr) return "backend: none picked (no renderer build)";
      const Lr = rr.adapter ? `${rr.adapter.vendor}/${rr.adapter.architecture}` : "none";
      return `backend ${rr.backend}: reason ${rr.reason}, source ${rr.source}, adapter ${Lr}`
    }
    tr.d(Lr, {
      e: () => pr
    })
  },
  35798: (rr, Lr, tr) => {
    function pr(rr) {
      return `hidden ${rr.changes} changes, ${Math.round(rr.hiddenMs)} ms`
    }
    tr.d(Lr, {
      d: () => sr,
      g: () => pr
    });
    class sr {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(rr) {
        this.changes++, document.hidden ? this.hiddenSinceMs = rr : this.hiddenSinceMs >= 0 && (this.hiddenMs += rr - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(rr) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? rr - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  43640: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      e: () => Kr,
      i: () => br
    });
    var pr = tr(43357),
      sr = tr(38416);

    function Kr(rr) {
      if (rr.queries.drawCensus() < pr.Bb.BYTES) return null;
      const Lr = rr.memoryData(rr.scratch(), pr.Bb.BYTES, 4, "the draw census");
      return null === Lr ? null : {
        terrainOpaque: pr.Bb.terrainOpaque(Lr, 0),
        terrainTransparent: pr.Bb.terrainTransparent(Lr, 0),
        terrainPack: pr.Bb.terrainPack(Lr, 0),
        earthSky: pr.Bb.earthSky(Lr, 0),
        skyMeshes: pr.Bb.skyMeshes(Lr, 0),
        regular: pr.Bb.regular(Lr, 0),
        thin: pr.Bb.thin(Lr, 0),
        line: pr.Bb.line(Lr, 0),
        text: pr.Bb.text(Lr, 0),
        particles: pr.Bb.particles(Lr, 0),
        terrainParts: pr.Bb.terrainParts(Lr, 0),
        terrainCompiling: pr.Bb.terrainCompiling(Lr, 0),
        ringCopiesMax: pr.Bb.ringCopiesMax(Lr, 0),
        ringBusyWrites: pr.Bb.ringBusyWrites(Lr, 0),
        glCalls: pr.Bb.glCalls(Lr, 0),
        glDraws: pr.Bb.glDraws(Lr, 0),
        glBufferBinds: pr.Bb.glBufferBinds(Lr, 0),
        glRangeBinds: pr.Bb.glRangeBinds(Lr, 0),
        glAttributes: pr.Bb.glAttributes(Lr, 0),
        glUniforms: pr.Bb.glUniforms(Lr, 0),
        glBufferWrites: pr.Bb.glBufferWrites(Lr, 0),
        glBufferBytes: pr.Bb.glBufferBytes(Lr, 0),
        glTextureUploads: pr.Bb.glTextureUploads(Lr, 0),
        glTextureBytes: pr.Bb.glTextureBytes(Lr, 0),
        glPrograms: pr.Bb.glPrograms(Lr, 0),
        glTextureBinds: pr.Bb.glTextureBinds(Lr, 0)
      }
    }

    function Cr(rr) {
      const {
        terrainOpaque: Lr,
        terrainTransparent: tr,
        earthSky: pr,
        skyMeshes: sr,
        regular: Kr,
        thin: Cr,
        line: br,
        text: kr,
        particles: Sr
      } = rr;
      return Lr + tr + pr + sr + Kr + Cr + br + kr + Sr
    }

    function br() {
      const rr = (0, sr.g)();
      return !0 === (null === rr || void 0 === rr ? void 0 : rr.isCoreRunning) ? function(rr) {
        const Lr = Kr(rr);
        if (null === Lr) return [];
        const {
          terrainOpaque: tr,
          terrainTransparent: pr,
          terrainPack: sr,
          earthSky: br,
          skyMeshes: kr,
          regular: Sr,
          thin: Rr,
          line: Nr,
          text: yr,
          particles: qr
        } = Lr;
        return [{
          label: "Drawn",
          value: `${Cr(Lr)}`
        }, {
          label: "Terrain",
          value: `${tr} opaque / ${pr} transparent (${sr} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Sr} / ${Rr}`
        }, {
          label: "Text / Lines",
          value: `${yr} / ${Nr}`
        }, {
          label: "Sky / Particles",
          value: `${br+kr} / ${qr}`
        }]
      }(rr.api) : []
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);