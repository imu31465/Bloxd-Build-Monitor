export const id = 61;
export const ids = [61];
export const modules = {
  56301: (ee, Me, Pe) => {
    Pe.d(Me, {
      startRenderLite: () => Je
    });
    var Be = Pe(2610),
      fe = Pe(696),
      Ee = Pe(4208),
      Ne = Pe(143),
      Qe = Pe(5949),
      Fe = Pe(43842),
      ge = Pe(5944),
      Ue = Pe(38573),
      Ke = Pe(38712),
      ke = Pe(38650),
      ie = Pe(4115),
      de = Pe(5504),
      me = Pe(35952);
    const Oe = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Re {
      constructor(ee) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = ee
      }
      line(ee, Me) {
        const Pe = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === ee || ee === this.noted || Me - this.atMs < Pe ? null : (this.noted = ee, this.lines++, this.atMs = Me, `${this.label}: ${ee}`)
      }
    }
    class ue {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Re("gl links"), this.programUse = new Re("gl programs")
      }
      linkLines(ee) {
        if (!ee) return [];
        const [Me, ...Pe] = ee.split("\n"), Be = Number(Me), fe = Be - this.linkLinesLogged, Ee = Pe.slice(Math.max(0, -fe));
        return this.linkLinesLogged = Be + Pe.length, fe > 0 ? [`gl link lines: ${fe} not logged`, ...Ee] : Ee
      }
      failures(ee) {
        const Me = ee ? ee.split(" ") : [],
          Pe = Me.slice(this.failuresLogged).map((ee => {
            var Me;
            const [Pe, Be] = ee.split(":"), fe = null !== (Me = Oe.get(Pe.slice(-1))) && void 0 !== Me ? Me : "";
            return `gl link failed: program row ${parseInt(Pe)}${fe}, read ${Be} ms after issue`
          }));
        return this.failuresLogged = Me.length, Pe
      }
      heldAtBackstop(ee) {
        return this.heldLogged || void 0 === ee ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ee}`)
      }
      summaryLines(ee, Me, Pe, Be) {
        const fe = this.links.line(ee, Pe);
        return [fe && `${fe}; tab ${(0,me.f)(Be)}`, this.programUse.line(Me, Pe)].filter((ee => null !== ee))
      }
    }
    var Ze = Pe(5791);
    class Se {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(ee, Me, Pe) {
        if ("none" !== Me && (this.frames++, "paced" === Me && this.paced++, "drawn" === Me)) {
          if (this.drawn++, this.renderUs += Pe, this.renderUsMax = Math.max(this.renderUsMax, Pe), null !== this.lastDrawnMs) {
            const Me = ee - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, Me), Me >= 50 && this.longGaps++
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

    function re(ee) {
      return (ee / 1048576).toFixed(1)
    }

    function Ie(ee, Me) {
      const Pe = ee / Me;
      return Pe >= 10 ? `${Math.round(Pe)}` : Pe.toFixed(1).replace(/\.0$/, "")
    }

    function De(ee, Me) {
      return `${(ee/Me/1024).toFixed(1)} KiB`
    }
    const be = [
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
      ve = 2 ** 31;

    function ne(ee, Me) {
      const Pe = Me.windowMs / 1e3,
        Be = [`${Math.round(Pe)}s: ${ee.drawn} drawn (${(ee.drawn/Pe).toFixed(1)}/s), ${ee.paced} paced, ${ee.frames-ee.drawn-ee.paced} skipped`, `gap max ${Math.round(ee.gapMaxMs)} ms, ${ee.longGaps} over 50 ms`, `render cpu ${ee.drawn?(ee.renderUs/ee.drawn/1e3).toFixed(2):"-"} ms mean, ${(ee.renderUsMax/1e3).toFixed(1)} max`];
      null !== Me.gpu && Be.push(`gpu ${Me.gpu.timed?(Me.gpu.us/Me.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Me.gpu.timed} timed`);
      const fe = Me.census;
      Be.push(null === fe ? "draws none yet" : `draws ${(0,Fe.b)(fe)} (terrain ${fe.terrainOpaque}+${fe.terrainTransparent}, pack ${fe.terrainPack}, meshes ${fe.regular+fe.thin+fe.line+fe.text} (${fe.text} text, ${fe.thin} thin, ${fe.line} line), sky ${fe.earthSky+fe.skyMeshes}, particles ${fe.particles})`), null !== fe && fe.ringCopiesMax > 0 && Be.push(`frame rings ${fe.ringCopiesMax} copies max, ${fe.ringBusyWrites} busy writes so far`);
      const Ee = null !== fe && null !== Me.censusBefore ? function(ee, Me, Pe) {
        const Be = Pe => Me[Pe] - ee[Pe] >>> 0,
          fe = Be("glCalls");
        if (Pe <= 0 || 0 === fe || fe >= ve) return null;
        let Ee = fe;
        const Ne = [];
        for (const [Qe, Fe, ge] of be) {
          const ee = Be(Qe),
            Me = void 0 === ge ? 0 : Be(ge);
          if (Ee -= ee, Ee < 0 || Me >= ve) return null;
          Ne.push(`${Fe} ${Ie(ee,Pe)}${void 0===ge?"":` of ${De(Me,Pe)}`}`)
        }
        return `gl calls ${Ie(fe,Pe)} a drawn frame (${Ne.join(", ")}, other ${Ie(Ee,Pe)})`
      }(Me.censusBefore, fe, ee.drawn) : null;
      null !== Ee && Be.push(Ee);
      const Ne = null === Me.gpuBytesBefore ? "" : ` (${Me.gpuBytes>=Me.gpuBytesBefore?"+":"-"}${re(Math.abs(Me.gpuBytes-Me.gpuBytesBefore))})`;
      return Be.push(`gpu mem ${re(Me.gpuBytes)} MiB${Ne}`), Be.push(`pending ${Me.pending}`, "terrain " + (Me.terrainDrawn ? "drawn" : "not drawn yet")), Me.eventsUnlogged > 0 && Be.push(`${Me.eventsUnlogged} events unlogged`), Be.join("; ")
    }
    class Ae {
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

    function ae(ee) {
      (0, ie.j)("renderlite", ee)
    }
    class oe {
      constructor(ee) {
        this.frames = new Se, this.events = new Ae, this.programLines = new ue, this.compileSummary = new Re("webgpu compiles"), this.hidden = new me.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.webGpu = void 0, this.visibilityChanged = () => {
          const ee = performance.now();
          this.hidden.changed(ee), this.restartWindow(ee)
        }, this.IK = () => {
          var ee, Me;
          const Pe = this.session,
            fe = (0, Ke.e)(),
            Ee = performance.now();
          var Ne;
          if (this.logLinks(Ee), this.logGrid(), null === Pe || Pe.isStopped || !0 !== (null === fe || void 0 === fe ? void 0 : fe.isCoreRunning)) return null === (Ne = window.bloxdRenderDebug) || void 0 === Ne || delete Ne.meshMaterials, void this.restartWindow(Ee);
          if (document.hidden) return;
          if (Ee - this.windowStart < 2500) return;
          if (! function(ee) {
              return ee < 12 || (ee - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const ge = Pe.headerWord(Qe.D.GpuTimed),
            ke = Pe.headerWord(Qe.D.GpuFrameUs),
            ie = this.sampled === Pe ? {
              timed: ge - this.gpuTimed >>> 0,
              us: ke - this.gpuUs >>> 0
            } : null,
            de = (0, Fe.f)(fe.api),
            me = this.sampled === Pe ? this.censusAtStart : null;
          this.censusAtStart = de, this.sampled = Pe, this.gpuTimed = ge, this.gpuUs = ke;
          const Oe = null !== (ee = null === (Me = (0, Ue.Q)((0, Be.C)())) || void 0 === Me ? void 0 : Me.SEe()) && void 0 !== ee ? ee : 0;
          ae(ne(this.frames.take(), {
            windowMs: Ee - this.windowStart,
            gpu: ie,
            census: de,
            censusBefore: me,
            gpuBytes: Oe,
            gpuBytesBefore: this.gpuBytes,
            pending: Pe.headerWord(Qe.D.RenderPending),
            terrainDrawn: 0 !== (Pe.headerWord(Qe.D.LoadSteps) & Qe.U.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const Re = window.bloxdRenderDebug;
          void 0 !== (null === Re || void 0 === Re ? void 0 : Re.meshMaterials) && (ae(`mesh materials ${Re.meshMaterials}`), delete Re.meshMaterials), this.gpuBytes = Oe, this.windowStart = Ee
        }, this.webGpu = "webgpu" === (null === ee || void 0 === ee ? void 0 : ee.backend), ae(`${(0,Ze.c)(ee)}; client ${fe.v.client} (${fe.v.reason})`), setInterval(this.IK, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      frame(ee, Me, Pe) {
        var Be;
        this.session !== ee && (null === (Be = window.bloxdRenderDebug) || void 0 === Be || delete Be.meshMaterials);
        this.session = ee, this.frames.frame(Me, Pe, "drawn" === Pe ? ee.headerWord(Qe.D.RenderUs) : 0)
      }
      coreErrors(ee) {
        for (const {
            code: Be,
            detail: fe
          }
          of ee) {
          var Me, Pe;
          if (Be >= Qe.m.RenderDeviceLost && Be <= Qe.m.RenderSerialLinks) this.event(`render error ${(0,ge.Xd)(Be)}${null!==(Me=null===(Pe=(0,ke.e)(Be,fe))||void 0===Pe?void 0:Pe.words)&&void 0!==Me?Me:""} (detail ${fe})`)
        }
      }
      reload(ee, Me, Pe, Be) {
        this.censusAtStart = null, this.event(`render reload: ${ee?"webgpu":"gl"} ${Pe}, losses ${Me}${void 0===Be?"":`: ${Be}`}`)
      }
      glContextLost(ee, Me, Pe) {
        const Be = null === Me || void 0 === Me ? void 0 : Me.split(" "),
          fe = 3 === (null === Be || void 0 === Be ? void 0 : Be.length) ? `vertex arrays ${Be[0]}, keyed draws peak ${Be[1]} (sweep floor ${Be[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${ee?"in game":"at home"}: ${fe}, render distance ${null!==Pe&&void 0!==Pe?Pe:"none"}`)
      }
      crashed(ee) {
        let {
          site: Me,
          error: Pe,
          header: Be
        } = ee;
        const fe = null !== Be && 0 !== Be.lastError ? `, last error ${(0,ge.Xd)(Be.lastError)} (detail ${Be.lastErrorDetail})` : "",
          Ee = Pe instanceof Error ? `${Pe.name}: ${Pe.message}` : null === Pe || void 0 === Pe ? "" : String(Pe);
        this.event(`core stopped at ${Me}${fe}${Ee&&`: ${Ee}`}`)
      }
      event(ee) {
        const Me = this.events.admit(ee);
        null !== Me && ae(Me)
      }
      restartWindow(ee) {
        this.frames.restart(), this.windowStart = ee;
        const Me = this.session,
          Pe = (0, Ke.e)();
        this.censusAtStart = null === Me || Me.isStopped || !0 !== (null === Pe || void 0 === Pe ? void 0 : Pe.isCoreRunning) ? null : (0, Fe.f)(Pe.api), null === Me || Me.isStopped ? this.sampled = null : (this.sampled = Me, this.gpuTimed = Me.headerWord(Qe.D.GpuTimed), this.gpuUs = Me.headerWord(Qe.D.GpuFrameUs))
      }
      logLinks(ee) {
        const Me = window.bloxdRenderDebug;
        for (const fe of this.programLines.failures(null === Me || void 0 === Me ? void 0 : Me.linkFailures)) this.event(fe);
        for (const fe of this.programLines.linkLines(null === Me || void 0 === Me ? void 0 : Me.linkLines)) ae(fe);
        const Pe = this.programLines.heldAtBackstop(null === Me || void 0 === Me ? void 0 : Me.heldAtBackstop);
        null !== Pe && ae(Pe);
        for (const fe of this.programLines.summaryLines(null === Me || void 0 === Me ? void 0 : Me.links, null === Me || void 0 === Me ? void 0 : Me.programUse, ee, this.hidden.totals(ee))) ae(fe);
        const Be = this.compileSummary.line(null === Me || void 0 === Me ? void 0 : Me.compiles, ee);
        if (null !== Be && ae(Be), void 0 !== (null === Me || void 0 === Me ? void 0 : Me.prejoin) && Me.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = Me.prejoin;
          const ee = (0, Ee.k)();
          ae(`prejoin ${Me.prejoin}${null===ee?"":`; ${ee}`}`)
        }
      }
      logGrid() {
        var ee;
        const Me = null === (ee = window.bloxdRenderDebug) || void 0 === ee ? void 0 : ee.gridFaces;
        this.gridLogged || void 0 === Me || (this.gridLogged = !0, ae(`gl1 grid ${Me}`))
      }
      logRenderer() {
        var ee, Me;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const Pe = window.bloxdRenderDebug,
          Be = (0, Ne.C)(),
          fe = void 0 === (null === Pe || void 0 === Pe ? void 0 : Pe.parallelCompile) ? "" : `; parallel compile ${Pe.parallelCompile}`;
        ae(`renderer gl ${Be?`${Be.vendor} / ${Be.renderer}`:"(not read)"}; terrain fetch ${null!==(ee=null===Pe||void 0===Pe?void 0:Pe.fetch)&&void 0!==ee?ee:"(not noted)"}${fe}`), ae(`renderer caps ${null!==(Me=null===Pe||void 0===Pe?void 0:Pe.caps)&&void 0!==Me?Me:"(not noted)"}`), (0, Ee.g)(this.webGpu) && ae("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let we = null;

    function Je(ee) {
      return (0, de.d)(), we ??= new oe(ee), we
    }
  },
  5791: (ee, Me, Pe) => {
    function Be(ee) {
      if (null === ee) return "backend: none picked (no renderer build)";
      const Me = ee.adapter ? `${ee.adapter.vendor}/${ee.adapter.architecture}` : "none";
      return `backend ${ee.backend}: reason ${ee.reason}, source ${ee.source}, adapter ${Me}`
    }
    Pe.d(Me, {
      c: () => Be
    })
  },
  35952: (ee, Me, Pe) => {
    function Be(ee) {
      return `hidden ${ee.changes} changes, ${Math.round(ee.hiddenMs)} ms`
    }
    Pe.d(Me, {
      d: () => fe,
      f: () => Be
    });
    class fe {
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
  43842: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      f: () => Ee,
      g: () => Qe
    });
    var Be = Pe(43585),
      fe = Pe(38712);

    function Ee(ee) {
      if (ee.queries.drawCensus() < Be.Db.BYTES) return null;
      const Me = ee.memoryData(ee.scratch(), Be.Db.BYTES, 4, "the draw census");
      return null === Me ? null : {
        terrainOpaque: Be.Db.terrainOpaque(Me, 0),
        terrainTransparent: Be.Db.terrainTransparent(Me, 0),
        terrainPack: Be.Db.terrainPack(Me, 0),
        earthSky: Be.Db.earthSky(Me, 0),
        skyMeshes: Be.Db.skyMeshes(Me, 0),
        regular: Be.Db.regular(Me, 0),
        thin: Be.Db.thin(Me, 0),
        line: Be.Db.line(Me, 0),
        text: Be.Db.text(Me, 0),
        particles: Be.Db.particles(Me, 0),
        terrainParts: Be.Db.terrainParts(Me, 0),
        terrainCompiling: Be.Db.terrainCompiling(Me, 0),
        ringCopiesMax: Be.Db.ringCopiesMax(Me, 0),
        ringBusyWrites: Be.Db.ringBusyWrites(Me, 0),
        glCalls: Be.Db.glCalls(Me, 0),
        glDraws: Be.Db.glDraws(Me, 0),
        glBufferBinds: Be.Db.glBufferBinds(Me, 0),
        glRangeBinds: Be.Db.glRangeBinds(Me, 0),
        glAttributes: Be.Db.glAttributes(Me, 0),
        glUniforms: Be.Db.glUniforms(Me, 0),
        glBufferWrites: Be.Db.glBufferWrites(Me, 0),
        glBufferBytes: Be.Db.glBufferBytes(Me, 0),
        glTextureUploads: Be.Db.glTextureUploads(Me, 0),
        glTextureBytes: Be.Db.glTextureBytes(Me, 0),
        glPrograms: Be.Db.glPrograms(Me, 0),
        glTextureBinds: Be.Db.glTextureBinds(Me, 0)
      }
    }

    function Ne(ee) {
      const {
        terrainOpaque: Me,
        terrainTransparent: Pe,
        earthSky: Be,
        skyMeshes: fe,
        regular: Ee,
        thin: Ne,
        line: Qe,
        text: Fe,
        particles: ge
      } = ee;
      return Me + Pe + Be + fe + Ee + Ne + Qe + Fe + ge
    }

    function Qe() {
      const ee = (0, fe.e)();
      return !0 === (null === ee || void 0 === ee ? void 0 : ee.isCoreRunning) ? function(ee) {
        const Me = Ee(ee);
        if (null === Me) return [];
        const {
          terrainOpaque: Pe,
          terrainTransparent: Be,
          terrainPack: fe,
          earthSky: Qe,
          skyMeshes: Fe,
          regular: ge,
          thin: Ue,
          line: Ke,
          text: ke,
          particles: ie
        } = Me;
        return [{
          label: "Drawn",
          value: `${Ne(Me)}`
        }, {
          label: "Terrain",
          value: `${Pe} opaque / ${Be} transparent (${fe} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${ge} / ${Ue}`
        }, {
          label: "Text / Lines",
          value: `${ke} / ${Ke}`
        }, {
          label: "Sky / Particles",
          value: `${Qe+Fe} / ${ie}`
        }]
      }(ee.api) : []
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);