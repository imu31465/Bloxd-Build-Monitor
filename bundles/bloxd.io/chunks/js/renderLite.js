export const id = 64;
export const ids = [64];
export const modules = {
  58354: (ee, Qe, je) => {
    je.d(Qe, {
      startRenderLite: () => Te
    });
    var le = je(2999),
      Me = je(1019),
      ae = je(5154),
      Re = je(795),
      ne = je(6839),
      Ye = je(45314),
      re = je(6834),
      oe = je(39589),
      Ke = je(39735),
      ie = je(39678),
      Ae = je(4462);
    var we = je(6138),
      fe = je(36948);
    const Ne = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Pe {
      constructor(ee) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = ee
      }
      line(ee, Qe) {
        const je = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === ee || ee === this.noted || Qe - this.atMs < je ? null : (this.noted = ee, this.lines++, this.atMs = Qe, `${this.label}: ${ee}`)
      }
    }
    class me {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Pe("gl links"), this.programUse = new Pe("gl programs")
      }
      linkLines(ee) {
        if (!ee) return [];
        const [Qe, ...je] = ee.split("\n"), le = Number(Qe), Me = le - this.linkLinesLogged, ae = je.slice(Math.max(0, -Me));
        return this.linkLinesLogged = le + je.length, Me > 0 ? [`gl link lines: ${Me} not logged`, ...ae] : ae
      }
      failures(ee) {
        const Qe = ee ? ee.split(" ") : [],
          je = Qe.slice(this.failuresLogged).map((ee => {
            var Qe;
            const [je, le] = ee.split(":"), Me = null !== (Qe = Ne.get(je.slice(-1))) && void 0 !== Qe ? Qe : "";
            return `gl link failed: program row ${parseInt(je)}${Me}, read ${le} ms after issue`
          }));
        return this.failuresLogged = Qe.length, je
      }
      heldAtBackstop(ee) {
        return this.heldLogged || void 0 === ee ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ee}`)
      }
      summaryLines(ee, Qe, je, le) {
        const Me = this.links.line(ee, je);
        return [Me && `${Me}; tab ${(0,fe.g)(le)}`, this.programUse.line(Qe, je)].filter((ee => null !== ee))
      }
    }
    var pe = je(6689);
    class ce {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(ee, Qe, je) {
        if ("none" !== Qe && (this.frames++, "paced" === Qe && this.paced++, "drawn" === Qe)) {
          if (this.drawn++, this.renderUs += je, this.renderUsMax = Math.max(this.renderUsMax, je), null !== this.lastDrawnMs) {
            const Qe = ee - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, Qe), Qe >= 50 && this.longGaps++
          }
          this.lastDrawnMs = ee
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const ee = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, ee
      }
    }

    function ve(ee) {
      return (ee / 1048576).toFixed(1)
    }

    function Se(ee, Qe) {
      const je = ee / Qe;
      return je >= 10 ? `${Math.round(je)}` : je.toFixed(1).replace(/\.0$/, "")
    }

    function he(ee, Qe) {
      return `${(ee/Qe/1024).toFixed(1)} KiB`
    }
    const Ge = [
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
      Fe = 2 ** 31;

    function ge(ee, Qe) {
      const je = Qe.windowMs / 1e3,
        le = [`${Math.round(je)}s: ${ee.drawn} drawn (${(ee.drawn/je).toFixed(1)}/s), ${ee.paced} paced, ${ee.frames-ee.drawn-ee.paced} skipped`, `gap max ${Math.round(ee.gapMaxMs)} ms, ${ee.longGaps} over 50 ms`, `render cpu ${ee.drawn?(ee.renderUs/ee.drawn/1e3).toFixed(2):"-"} ms mean, ${(ee.renderUsMax/1e3).toFixed(1)} max`];
      null !== Qe.gpu && le.push(`gpu ${Qe.gpu.timed?(Qe.gpu.us/Qe.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Qe.gpu.timed} timed`);
      const Me = Qe.census;
      le.push(null === Me ? "draws none yet" : `draws ${(0,Ye.c)(Me)} (terrain ${Me.terrainOpaque}+${Me.terrainTransparent}, pack ${Me.terrainPack}, meshes ${Me.regular+Me.thin+Me.line+Me.text} (${Me.text} text, ${Me.thin} thin, ${Me.line} line), sky ${Me.earthSky+Me.skyMeshes}, particles ${Me.particles})`), null !== Me && Me.ringCopiesMax > 0 && le.push(`frame rings ${Me.ringCopiesMax} copies max, ${Me.ringBusyWrites} busy writes so far`);
      const ae = null !== Me && null !== Qe.censusBefore ? function(ee, Qe, je) {
        const le = je => Qe[je] - ee[je] >>> 0,
          Me = le("glCalls");
        if (je <= 0 || 0 === Me || Me >= Fe) return null;
        let ae = Me;
        const Re = [];
        for (const [ne, Ye, re] of Ge) {
          const ee = le(ne),
            Qe = void 0 === re ? 0 : le(re);
          if (ae -= ee, ae < 0 || Qe >= Fe) return null;
          Re.push(`${Ye} ${Se(ee,je)}${void 0===re?"":` of ${he(Qe,je)}`}`)
        }
        return `gl calls ${Se(Me,je)} a drawn frame (${Re.join(", ")}, other ${Se(ae,je)})`
      }(Qe.censusBefore, Me, ee.drawn) : null;
      null !== ae && le.push(ae);
      const Re = null === Qe.gpuBytesBefore ? "" : ` (${Qe.gpuBytes>=Qe.gpuBytesBefore?"+":"-"}${ve(Math.abs(Qe.gpuBytes-Qe.gpuBytesBefore))})`;
      return le.push(`gpu mem ${ve(Qe.gpuBytes)} MiB${Re}`), le.push(`pending ${Qe.pending}`, "terrain " + (Qe.terrainDrawn ? "drawn" : "not drawn yet")), Qe.eventsUnlogged > 0 && le.push(`${Qe.eventsUnlogged} events unlogged`), le.join("; ")
    }
    class te {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(ee) {
        return this.logged >= 20 || this.seen.has(ee) ? (this.unlogged++, null) : (this.seen.add(ee), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ee}` : ee)
      }
      takeUnlogged() {
        const ee = this.unlogged;
        return this.unlogged = 0, ee
      }
    }

    function Be(ee) {
      (0, Ae.p)("renderlite", ee)
    }
    class ze {
      constructor(ee) {
        this.frames = new ce, this.events = new te, this.programLines = new me, this.compileSummary = new Pe("webgpu compiles"), this.hidden = new fe.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const ee = performance.now();
          this.hidden.changed(ee), this.restartWindow(ee)
        }, this.IK = () => {
          var ee, Qe;
          const je = this.session,
            Me = (0, Ke.k)(),
            ae = performance.now();
          var Re;
          if (this.logLinks(ae), this.logGrid(), null === je || je.isStopped || !0 !== (null === Me || void 0 === Me ? void 0 : Me.isCoreRunning)) return null === (Re = window.bloxdRenderDebug) || void 0 === Re || delete Re.meshMaterials, void this.restartWindow(ae);
          if (document.hidden) return;
          if (ae - this.windowStart < 2500) return;
          if (! function(ee) {
              return ee < 12 || (ee - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const re = je.headerWord(ne.E.GpuTimed),
            ie = je.headerWord(ne.E.GpuFrameUs),
            Ae = this.sampled === je ? {
              timed: re - this.gpuTimed >>> 0,
              us: ie - this.gpuUs >>> 0
            } : null,
            we = (0, Ye.f)(Me.api),
            fe = this.sampled === je ? this.censusAtStart : null;
          this.censusAtStart = we, this.sampled = je, this.gpuTimed = re, this.gpuUs = ie;
          const Ne = null !== (ee = null === (Qe = (0, oe.$)((0, le.D)())) || void 0 === Qe ? void 0 : Qe.LRe()) && void 0 !== ee ? ee : 0;
          Be(ge(this.frames.take(), {
            windowMs: ae - this.windowStart,
            gpu: Ae,
            census: we,
            censusBefore: fe,
            gpuBytes: Ne,
            gpuBytesBefore: this.gpuBytes,
            pending: je.headerWord(ne.E.RenderPending),
            terrainDrawn: 0 !== (je.headerWord(ne.E.LoadSteps) & ne.S.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const Pe = window.bloxdRenderDebug;
          void 0 !== (null === Pe || void 0 === Pe ? void 0 : Pe.meshMaterials) && (Be(`mesh materials ${Pe.meshMaterials}`), delete Pe.meshMaterials), this.gpuBytes = Ne, this.windowStart = ae
        }, this.webGpu = "webgpu" === (null === ee || void 0 === ee ? void 0 : ee.backend), Be(`${(0,pe.b)(ee)}; client ${Me.l.client} (${Me.l.reason})`), setInterval(this.IK, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(ee, Qe, je) {
        var le;
        this.session !== ee && (null === (le = window.bloxdRenderDebug) || void 0 === le || delete le.meshMaterials);
        this.session = ee, this.frames.frame(Qe, je, "drawn" === je ? ee.headerWord(ne.E.RenderUs) : 0)
      }
      coreErrors(ee) {
        for (const {
            code: le,
            detail: Me
          }
          of ee) {
          var Qe, je;
          if (le >= ne.m.RenderDeviceLost && le <= ne.m.RenderSerialLinks) this.event(`render error ${(0,re.fe)(le)}${null!==(Qe=null===(je=(0,ie.e)(le,Me))||void 0===je?void 0:je.words)&&void 0!==Qe?Qe:""} (detail ${Me})`)
        }
      }
      reload(ee, Qe, je, le) {
        this.censusAtStart = null, this.event(`render reload: ${ee?"webgpu":"gl"} ${je}, losses ${Qe}${void 0===le?"":`: ${le}`}`)
      }
      glContextLost(ee, Qe, je) {
        const le = null === Qe || void 0 === Qe ? void 0 : Qe.split(" "),
          Me = 3 === (null === le || void 0 === le ? void 0 : le.length) ? `vertex arrays ${le[0]}, keyed draws peak ${le[1]} (sweep floor ${le[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${ee?"in game":"at home"}: ${Me}, render distance ${null!==je&&void 0!==je?je:"none"}`)
      }
      playable(ee) {
        Be(function(ee) {
          let {
            at: Qe,
            sinceBoundMs: je,
            rendererBound: le,
            shownBy: Me
          } = ee;
          return `first view playable at ${Qe} ms, ${null===je?"player never bound":`${Math.round(je)} ms since the player was bound`}, ${null!==Me?`by the ${Me.backstop} backstop, ${Me.cause}`:le?"drawn whole":"no renderer"}`
        }(ee))
      }
      crashed(ee) {
        let {
          site: Qe,
          error: je,
          header: le
        } = ee;
        const Me = null !== le && 0 !== le.lastError ? `, last error ${(0,re.fe)(le.lastError)} (detail ${le.lastErrorDetail})` : "",
          ae = je instanceof Error ? `${je.name}: ${je.message}` : null === je || void 0 === je ? "" : String(je);
        this.event(`core stopped at ${Qe}${Me}${ae&&`: ${ae}`}`)
      }
      event(ee) {
        const Qe = this.events.admit(ee);
        null !== Qe && Be(Qe)
      }
      restartWindow(ee) {
        this.frames.restart(), this.windowStart = ee;
        const Qe = this.session,
          je = (0, Ke.k)();
        this.censusAtStart = null === Qe || Qe.isStopped || !0 !== (null === je || void 0 === je ? void 0 : je.isCoreRunning) ? null : (0, Ye.f)(je.api), null === Qe || Qe.isStopped ? this.sampled = null : (this.sampled = Qe, this.gpuTimed = Qe.headerWord(ne.E.GpuTimed), this.gpuUs = Qe.headerWord(ne.E.GpuFrameUs))
      }
      logLinks(ee) {
        const Qe = window.bloxdRenderDebug;
        for (const Me of this.programLines.failures(null === Qe || void 0 === Qe ? void 0 : Qe.linkFailures)) this.event(Me);
        for (const Me of this.programLines.linkLines(null === Qe || void 0 === Qe ? void 0 : Qe.linkLines)) Be(Me);
        const je = this.programLines.heldAtBackstop(null === Qe || void 0 === Qe ? void 0 : Qe.heldAtBackstop);
        null !== je && Be(je);
        for (const Me of this.programLines.summaryLines(null === Qe || void 0 === Qe ? void 0 : Qe.links, null === Qe || void 0 === Qe ? void 0 : Qe.programUse, ee, this.hidden.totals(ee))) Be(Me);
        const le = this.compileSummary.line(null === Qe || void 0 === Qe ? void 0 : Qe.compiles, ee);
        if (null !== le && Be(le), void 0 !== (null === Qe || void 0 === Qe ? void 0 : Qe.prejoin) && Qe.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = Qe.prejoin;
          const ee = (0, ae.e)();
          Be(`prejoin ${Qe.prejoin}${null===ee?"":`; ${ee}`}`)
        }
        void 0 !== (null === Qe || void 0 === Qe ? void 0 : Qe.underwaterPrewarm) && Qe.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = Qe.underwaterPrewarm, Be(`underwater ${Qe.underwaterPrewarm}`))
      }
      logGrid() {
        var ee;
        const Qe = null === (ee = window.bloxdRenderDebug) || void 0 === ee ? void 0 : ee.gridFaces;
        this.gridLogged || void 0 === Qe || (this.gridLogged = !0, Be(`gl1 grid ${Qe}`))
      }
      logRenderer() {
        var ee, Qe;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const je = window.bloxdRenderDebug,
          le = (0, Re.m)(),
          Me = void 0 === (null === je || void 0 === je ? void 0 : je.parallelCompile) ? "" : `; parallel compile ${je.parallelCompile}`;
        Be(`renderer gl ${le?`${le.vendor} / ${le.renderer}`:"(not read)"}; terrain fetch ${null!==(ee=null===je||void 0===je?void 0:je.fetch)&&void 0!==ee?ee:"(not noted)"}${Me}`), Be(`renderer caps ${null!==(Qe=null===je||void 0===je?void 0:je.caps)&&void 0!==Qe?Qe:"(not noted)"}`), (0, ae.d)(this.webGpu) && Be("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let Le = null;

    function Te(ee) {
      return (0, we.f)(), Le ??= new ze(ee), Le
    }
  },
  6689: (ee, Qe, je) => {
    function le(ee) {
      if (null === ee) return "backend: none picked (no renderer build)";
      const Qe = ee.adapter ? `${ee.adapter.vendor}/${ee.adapter.architecture}` : "none";
      return `backend ${ee.backend}: reason ${ee.reason}, source ${ee.source}, adapter ${Qe}`
    }
    je.d(Qe, {
      b: () => le
    })
  },
  36948: (ee, Qe, je) => {
    function le(ee) {
      return `hidden ${ee.changes} changes, ${Math.round(ee.hiddenMs)} ms`
    }
    je.d(Qe, {
      e: () => Me,
      g: () => le
    });
    class Me {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(ee) {
        this.changes++, document.hidden ? this.hiddenSinceMs = ee : this.hiddenSinceMs >= 0 && (this.hiddenMs += ee - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(ee) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? ee - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  45314: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      f: () => ae,
      g: () => ne
    });
    var le = je(45026),
      Me = je(39735);

    function ae(ee) {
      if (ee.queries.drawCensus() < le.zb.BYTES) return null;
      const Qe = ee.memoryData(ee.scratch(), le.zb.BYTES, 4, "the draw census");
      return null === Qe ? null : {
        terrainOpaque: le.zb.terrainOpaque(Qe, 0),
        terrainTransparent: le.zb.terrainTransparent(Qe, 0),
        terrainPack: le.zb.terrainPack(Qe, 0),
        earthSky: le.zb.earthSky(Qe, 0),
        skyMeshes: le.zb.skyMeshes(Qe, 0),
        regular: le.zb.regular(Qe, 0),
        thin: le.zb.thin(Qe, 0),
        line: le.zb.line(Qe, 0),
        text: le.zb.text(Qe, 0),
        particles: le.zb.particles(Qe, 0),
        terrainParts: le.zb.terrainParts(Qe, 0),
        terrainCompiling: le.zb.terrainCompiling(Qe, 0),
        ringCopiesMax: le.zb.ringCopiesMax(Qe, 0),
        ringBusyWrites: le.zb.ringBusyWrites(Qe, 0),
        glCalls: le.zb.glCalls(Qe, 0),
        glDraws: le.zb.glDraws(Qe, 0),
        glBufferBinds: le.zb.glBufferBinds(Qe, 0),
        glRangeBinds: le.zb.glRangeBinds(Qe, 0),
        glAttributes: le.zb.glAttributes(Qe, 0),
        glUniforms: le.zb.glUniforms(Qe, 0),
        glBufferWrites: le.zb.glBufferWrites(Qe, 0),
        glBufferBytes: le.zb.glBufferBytes(Qe, 0),
        glTextureUploads: le.zb.glTextureUploads(Qe, 0),
        glTextureBytes: le.zb.glTextureBytes(Qe, 0),
        glPrograms: le.zb.glPrograms(Qe, 0),
        glTextureBinds: le.zb.glTextureBinds(Qe, 0)
      }
    }

    function Re(ee) {
      const {
        terrainOpaque: Qe,
        terrainTransparent: je,
        earthSky: le,
        skyMeshes: Me,
        regular: ae,
        thin: Re,
        line: ne,
        text: Ye,
        particles: re
      } = ee;
      return Qe + je + le + Me + ae + Re + ne + Ye + re
    }

    function ne() {
      const ee = (0, Me.k)();
      return !0 === (null === ee || void 0 === ee ? void 0 : ee.isCoreRunning) ? function(ee) {
        const Qe = ae(ee);
        if (null === Qe) return [];
        const {
          terrainOpaque: je,
          terrainTransparent: le,
          terrainPack: Me,
          earthSky: ne,
          skyMeshes: Ye,
          regular: re,
          thin: oe,
          line: Ke,
          text: ie,
          particles: Ae
        } = Qe;
        return [{
          label: "Drawn",
          value: `${Re(Qe)}`
        }, {
          label: "Terrain",
          value: `${je} opaque / ${le} transparent (${Me} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${re} / ${oe}`
        }, {
          label: "Text / Lines",
          value: `${ie} / ${Ke}`
        }, {
          label: "Sky / Particles",
          value: `${ne+Ye} / ${Ae}`
        }]
      }(ee.api) : []
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);