export const id = 65;
export const ids = [65];
export const modules = {
  54215: (ff, tf, If) => {
    If.d(tf, {
      startRenderLite: () => Pf
    });
    var bf = If(3087),
      ef = If(2256),
      Lf = If(5298),
      nf = If(791),
      Ef = If(6964),
      af = If(42253),
      df = If(6959),
      sf = If(39749),
      Df = If(39900),
      zf = If(39848),
      uf = If(42122),
      Xf = If(2847);
    var of = If(6245), Cf = If(37203);
    const wf = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Uf {
      constructor(ff) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = ff
      }
      line(ff, tf) {
        const If = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === ff || ff === this.noted || tf - this.atMs < If ? null : (this.noted = ff, this.lines++, this.atMs = tf, `${this.label}: ${ff}`)
      }
    }
    class Jf {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Uf("gl links"), this.programUse = new Uf("gl programs")
      }
      linkLines(ff) {
        if (!ff) return [];
        const [tf, ...If] = ff.split("\n"), bf = Number(tf), ef = bf - this.linkLinesLogged, Lf = If.slice(Math.max(0, -ef));
        return this.linkLinesLogged = bf + If.length, ef > 0 ? [`gl link lines: ${ef} not logged`, ...Lf] : Lf
      }
      failures(ff) {
        const tf = ff ? ff.split(" ") : [],
          If = tf.slice(this.failuresLogged).map((ff => {
            var tf;
            const [If, bf] = ff.split(":"), ef = null !== (tf = wf.get(If.slice(-1))) && void 0 !== tf ? tf : "";
            return `gl link failed: program row ${parseInt(If)}${ef}, read ${bf} ms after issue`
          }));
        return this.failuresLogged = tf.length, If
      }
      heldAtBackstop(ff) {
        return this.heldLogged || void 0 === ff ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ff}`)
      }
      summaryLines(ff, tf, If, bf) {
        const ef = this.links.line(ff, If);
        return [ef && `${ef}; tab ${(0,Cf.e)(bf)}`, this.programUse.line(tf, If)].filter((ff => null !== ff))
      }
    }
    var rf = If(6827),
      Tf = If(11335);
    class Of {
      constructor() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.hiddenAtFirstMs = 0, this.afterVisibility = !1
      }
      restart() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.afterVisibility = !1
      }
      visibilityChanged() {
        this.lastEndMs = -1, this.afterVisibility = this.firstMs >= 0
      }
      frame(ff, tf) {
        let If;
        this.firstMs < 0 && (this.firstMs = ff.enteredMs, this.hiddenAtFirstMs = tf.hiddenMs), ff.nested ? If = "nested" : (If = this.lastEndMs >= 0 ? ff.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first", this.lastEndMs = ff.coreEndMs, this.afterVisibility = !1);
        const bf = ff.enteredMs - this.firstMs - (tf.hiddenMs - this.hiddenAtFirstMs);
        if (tf.hidden || bf > 6e4 || this.lines >= 30) return null;
        if (ff.coreEndMs - ff.enteredMs < 100 && ("number" !== typeof If || If < 150)) return null;
        this.lines++;
        const ef = function(ff, tf) {
          const If = ff.coreReturnedMs - ff.coreStartMs,
            bf = ff.tickUs / 1e3,
            ef = ff.renderUs / 1e3,
            Lf = "first" === tf ? "the first frame" : "visibility" === tf ? "the first frame since the tab was hidden or shown" : "nested" === tf ? "inside another frame's call" : `${(0,Tf.b)(tf)} ms since the last frame's call${ff.skippedAnimationFrames>0?` (${ff.skippedAnimationFrames} animation frames skipped)`:""}`;
          return `slow frame +${Math.round(ff.enteredMs)} (${ff.raf?"animation frame":"event's frame"}, ${ff.kind}): ${Lf}; feeds ${(0,Tf.b)(ff.coreStartMs-ff.enteredMs)} ms, core ${(0,Tf.b)(If)} ms (before ticks ${(0,Tf.b)(Math.max(0,If-bf-ef))}, ${ff.ticks} ticks ${(0,Tf.b)(bf)}, render ${(0,Tf.b)(ef)}), events ${(0,Tf.b)(ff.coreEndMs-ff.coreReturnedMs)} ms`
        }(ff, If);
        return 30 === this.lines ? `${ef}; later slow frames unlogged` : ef
      }
    }
    class kf {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(ff, tf, If) {
        if ("none" !== tf && (this.frames++, "paced" === tf && this.paced++, "drawn" === tf)) {
          if (this.drawn++, this.renderUs += If, this.renderUsMax = Math.max(this.renderUsMax, If), null !== this.lastDrawnMs) {
            const tf = ff - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, tf), tf >= 50 && this.longGaps++
          }
          this.lastDrawnMs = ff
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const ff = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, ff
      }
    }

    function Kf(ff) {
      return (ff / 1048576).toFixed(1)
    }

    function lf(ff, tf) {
      const If = ff / tf;
      return If >= 10 ? `${Math.round(If)}` : If.toFixed(1).replace(/\.0$/, "")
    }

    function Bf(ff, tf) {
      return `${(ff/tf/1024).toFixed(1)} KiB`
    }
    const Qf = [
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
      Yf = 2 ** 31;

    function Af(ff, tf) {
      const If = tf.windowMs / 1e3,
        bf = [`${Math.round(If)}s: ${ff.drawn} drawn (${(ff.drawn/If).toFixed(1)}/s), ${ff.paced} paced, ${ff.frames-ff.drawn-ff.paced} skipped`, `gap max ${Math.round(ff.gapMaxMs)} ms, ${ff.longGaps} over 50 ms`, `render cpu ${ff.drawn?(ff.renderUs/ff.drawn/1e3).toFixed(2):"-"} ms mean, ${(ff.renderUsMax/1e3).toFixed(1)} max`];
      null !== tf.gpu && bf.push(`gpu ${tf.gpu.timed?(tf.gpu.us/tf.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${tf.gpu.timed} timed`);
      const ef = tf.census;
      bf.push(null === ef ? "draws none yet" : `draws ${(0,af.c)(ef)} (terrain ${ef.terrainOpaque}+${ef.terrainTransparent}, pack ${ef.terrainPack}, meshes ${ef.regular+ef.thin+ef.line+ef.text} (${ef.text} text, ${ef.thin} thin, ${ef.line} line), sky ${ef.earthSky+ef.skyMeshes}, particles ${ef.particles})`), null !== ef && ef.ringCopiesMax > 0 && bf.push(`frame rings ${ef.ringCopiesMax} copies max, ${ef.ringBusyWrites} busy writes so far`);
      const Lf = null !== ef && null !== tf.censusBefore ? function(ff, tf, If) {
        const bf = If => tf[If] - ff[If] >>> 0,
          ef = bf("glCalls");
        if (If <= 0 || 0 === ef || ef >= Yf) return null;
        let Lf = ef;
        const nf = [];
        for (const [Ef, af, df] of Qf) {
          const ff = bf(Ef),
            tf = void 0 === df ? 0 : bf(df);
          if (Lf -= ff, Lf < 0 || tf >= Yf) return null;
          nf.push(`${af} ${lf(ff,If)}${void 0===df?"":` of ${Bf(tf,If)}`}`)
        }
        return `gl calls ${lf(ef,If)} a drawn frame (${nf.join(", ")}, other ${lf(Lf,If)})`
      }(tf.censusBefore, ef, ff.drawn) : null;
      null !== Lf && bf.push(Lf);
      const nf = null === tf.gpuBytesBefore ? "" : ` (${tf.gpuBytes>=tf.gpuBytesBefore?"+":"-"}${Kf(Math.abs(tf.gpuBytes-tf.gpuBytesBefore))})`;
      return bf.push(`gpu mem ${Kf(tf.gpuBytes)} MiB${nf}`), bf.push(`pending ${tf.pending}`, "terrain " + (tf.terrainDrawn ? "drawn" : "not drawn yet")), tf.eventsUnlogged > 0 && bf.push(`${tf.eventsUnlogged} events unlogged`), bf.join("; ")
    }
    class Sf {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(ff) {
        return this.logged >= 20 || this.seen.has(ff) ? (this.unlogged++, null) : (this.seen.add(ff), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ff}` : ff)
      }
      takeUnlogged() {
        const ff = this.unlogged;
        return this.unlogged = 0, ff
      }
    }

    function Vf(ff) {
      (0, Xf.i)("renderlite", ff)
    }
    class jf {
      constructor(ff) {
        this.frames = new kf, this.slowFrames = new Of, this.decodeLines = 0, this.events = new Sf, this.programLines = new Jf, this.compileSummary = new Uf("webgpu compiles"), this.hidden = new Cf.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = ff => {
          const tf = this.decodeLines < 20 ? function(ff) {
            var tf;
            const If = ff.returnedMs - ff.startMs;
            return If < 20 && ff.width * ff.height * 4 < 1048576 ? null : `image decode ${null===ff.url?"bytes":null!==(tf=ff.url.split("?")[0].split("/").pop())&&void 0!==tf?tf:ff.url} ${ff.width}x${ff.height} (${Math.round(ff.bytes/1024)} KB PNG) +${Math.round(ff.startMs)}: call ${(0,Tf.b)(If)} ms, bitmap ${(0,Tf.b)(ff.resolvedMs-ff.returnedMs)} ms after`
          }(ff) : null;
          null !== tf && (this.decodeLines++, Vf(tf))
        }, this.visibilityChanged = () => {
          const ff = performance.now();
          this.hidden.changed(ff), this.slowFrames.visibilityChanged(), this.restartWindow(ff)
        }, this.tD = () => {
          var ff, tf;
          const If = this.session,
            ef = (0, Df.i)(),
            Lf = performance.now();
          var nf;
          if (this.logLinks(Lf), this.logGrid(), null === If || If.isStopped || !0 !== (null === ef || void 0 === ef ? void 0 : ef.isCoreRunning)) return null === (nf = window.bloxdRenderDebug) || void 0 === nf || delete nf.meshMaterials, void this.restartWindow(Lf);
          if (document.hidden) return;
          if (Lf - this.windowStart < 2500) return;
          if (! function(ff) {
              return ff < 12 || (ff - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const df = If.headerWord(Ef.K.GpuTimed),
            zf = If.headerWord(Ef.K.GpuFrameUs),
            uf = this.sampled === If ? {
              timed: df - this.gpuTimed >>> 0,
              us: zf - this.gpuUs >>> 0
            } : null,
            Xf = (0, af.g)(ef.api),
            of = this.sampled === If ? this.censusAtStart : null;
          this.censusAtStart = Xf, this.sampled = If, this.gpuTimed = df, this.gpuUs = zf;
          const Cf = null !== (ff = null === (tf = (0, sf.ab)((0, bf.x)())) || void 0 === tf ? void 0 : tf.lG()) && void 0 !== ff ? ff : 0;
          Vf(Af(this.frames.take(), {
            windowMs: Lf - this.windowStart,
            gpu: uf,
            census: Xf,
            censusBefore: of,
            gpuBytes: Cf,
            gpuBytesBefore: this.gpuBytes,
            pending: If.headerWord(Ef.K.RenderPending),
            terrainDrawn: 0 !== (If.headerWord(Ef.K.LoadSteps) & Ef.$.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const wf = window.bloxdRenderDebug;
          void 0 !== (null === wf || void 0 === wf ? void 0 : wf.meshMaterials) && (Vf(`mesh materials ${wf.meshMaterials}`), delete wf.meshMaterials), this.gpuBytes = Cf, this.windowStart = Lf
        }, this.webGpu = "webgpu" === (null === ff || void 0 === ff ? void 0 : ff.backend), Vf(`${(0,rf.b)(ff)}; client ${ef.n.client} (${ef.n.reason})`), setInterval(this.tD, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, uf.p)(this.decoded)
      }
      frame(ff, tf, If) {
        const bf = performance.now();
        var ef;
        this.session !== ff && (null === (ef = window.bloxdRenderDebug) || void 0 === ef || delete ef.meshMaterials, this.slowFrames.restart());
        this.session = ff;
        const Lf = ff.headerWord(Ef.K.RenderUs);
        this.frames.frame(If.coreStartMs, tf, "drawn" === tf ? Lf : 0);
        const nf = this.slowFrames.frame({
          ...If,
          coreReturnedMs: ff.coreReturnedMs,
          coreEndMs: bf,
          tickUs: ff.headerWord(Ef.K.TickUs),
          renderUs: Lf,
          ticks: ff.headerWord(Ef.K.TicksRun),
          kind: tf
        }, {
          hidden: document.hidden,
          hiddenMs: this.hidden.totals(bf).hiddenMs
        });
        null !== nf && Vf(nf)
      }
      coreErrors(ff) {
        for (const {
            code: bf,
            detail: ef
          }
          of ff) {
          var tf, If;
          if (bf >= Ef.p.RenderDeviceLost && bf <= Ef.p.RenderSerialLinks) this.event(`render error ${(0,df.Td)(bf)}${null!==(tf=null===(If=(0,zf.b)(bf,ef))||void 0===If?void 0:If.words)&&void 0!==tf?tf:""} (detail ${ef})`)
        }
      }
      reload(ff, tf, If, bf) {
        this.censusAtStart = null, this.event(`render reload: ${ff?"webgpu":"gl"} ${If}, losses ${tf}${void 0===bf?"":`: ${bf}`}`)
      }
      glContextLost(ff, tf, If) {
        const bf = null === tf || void 0 === tf ? void 0 : tf.split(" "),
          ef = 3 === (null === bf || void 0 === bf ? void 0 : bf.length) ? `vertex arrays ${bf[0]}, keyed draws peak ${bf[1]} (sweep floor ${bf[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${ff?"in game":"at home"}: ${ef}, render distance ${null!==If&&void 0!==If?If:"none"}`)
      }
      playable(ff) {
        Vf(function(ff) {
          let {
            at: tf,
            sinceBoundMs: If,
            rendererBound: bf,
            shownBy: ef
          } = ff;
          return `first view playable at ${tf} ms, ${null===If?"player never bound":`${Math.round(If)} ms since the player was bound`}, ${null!==ef?`by the ${ef.backstop} backstop, ${ef.cause}`:bf?"drawn whole":"no renderer"}`
        }(ff))
      }
      crashed(ff) {
        let {
          site: tf,
          error: If,
          header: bf
        } = ff;
        const ef = null !== bf && 0 !== bf.lastError ? `, last error ${(0,df.Td)(bf.lastError)} (detail ${bf.lastErrorDetail})` : "",
          Lf = If instanceof Error ? `${If.name}: ${If.message}` : null === If || void 0 === If ? "" : String(If);
        this.event(`core stopped at ${tf}${ef}${Lf&&`: ${Lf}`}`)
      }
      event(ff) {
        const tf = this.events.admit(ff);
        null !== tf && Vf(tf)
      }
      restartWindow(ff) {
        this.frames.restart(), this.windowStart = ff;
        const tf = this.session,
          If = (0, Df.i)();
        this.censusAtStart = null === tf || tf.isStopped || !0 !== (null === If || void 0 === If ? void 0 : If.isCoreRunning) ? null : (0, af.g)(If.api), null === tf || tf.isStopped ? this.sampled = null : (this.sampled = tf, this.gpuTimed = tf.headerWord(Ef.K.GpuTimed), this.gpuUs = tf.headerWord(Ef.K.GpuFrameUs))
      }
      logLinks(ff) {
        const tf = window.bloxdRenderDebug;
        for (const ef of this.programLines.failures(null === tf || void 0 === tf ? void 0 : tf.linkFailures)) this.event(ef);
        for (const ef of this.programLines.linkLines(null === tf || void 0 === tf ? void 0 : tf.linkLines)) Vf(ef);
        const If = this.programLines.heldAtBackstop(null === tf || void 0 === tf ? void 0 : tf.heldAtBackstop);
        null !== If && Vf(If);
        for (const ef of this.programLines.summaryLines(null === tf || void 0 === tf ? void 0 : tf.links, null === tf || void 0 === tf ? void 0 : tf.programUse, ff, this.hidden.totals(ff))) Vf(ef);
        const bf = this.compileSummary.line(null === tf || void 0 === tf ? void 0 : tf.compiles, ff);
        if (null !== bf && Vf(bf), void 0 !== (null === tf || void 0 === tf ? void 0 : tf.prejoin) && tf.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = tf.prejoin;
          const ff = (0, Lf.k)();
          Vf(`prejoin ${tf.prejoin}${null===ff?"":`; ${ff}`}`)
        }
        void 0 !== (null === tf || void 0 === tf ? void 0 : tf.underwaterPrewarm) && tf.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = tf.underwaterPrewarm, Vf(`underwater ${tf.underwaterPrewarm}`))
      }
      logGrid() {
        var ff;
        const tf = null === (ff = window.bloxdRenderDebug) || void 0 === ff ? void 0 : ff.gridFaces;
        this.gridLogged || void 0 === tf || (this.gridLogged = !0, Vf(`gl1 grid ${tf}`))
      }
      logRenderer() {
        var ff, tf;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const If = window.bloxdRenderDebug,
          bf = (0, nf.y)(),
          ef = void 0 === (null === If || void 0 === If ? void 0 : If.parallelCompile) ? "" : `; parallel compile ${If.parallelCompile}`;
        Vf(`renderer gl ${bf?`${bf.vendor} / ${bf.renderer}`:"(not read)"}; terrain fetch ${null!==(ff=null===If||void 0===If?void 0:If.fetch)&&void 0!==ff?ff:"(not noted)"}${ef}`), Vf(`renderer caps ${null!==(tf=null===If||void 0===If?void 0:If.caps)&&void 0!==tf?tf:"(not noted)"}`), (0, Lf.g)(this.webGpu) && Vf("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let Rf = null;

    function Pf(ff) {
      return (0, of.c)(), Rf ??= new jf(ff), Rf
    }
  },
  6827: (ff, tf, If) => {
    function bf(ff) {
      if (null === ff) return "backend: none picked (no renderer build)";
      const tf = ff.adapter ? `${ff.adapter.vendor}/${ff.adapter.architecture}` : "none";
      return `backend ${ff.backend}: reason ${ff.reason}, source ${ff.source}, adapter ${tf}`
    }
    If.d(tf, {
      b: () => bf
    })
  },
  37203: (ff, tf, If) => {
    function bf(ff) {
      return `hidden ${ff.changes} changes, ${Math.round(ff.hiddenMs)} ms`
    }
    If.d(tf, {
      d: () => ef,
      e: () => bf
    });
    class ef {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(ff) {
        this.changes++, document.hidden ? this.hiddenSinceMs = ff : this.hiddenSinceMs >= 0 && (this.hiddenMs += ff - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(ff) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? ff - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  42253: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      g: () => Lf,
      j: () => Ef
    });
    var bf = If(41866),
      ef = If(39900);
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

    function Lf(ff) {
      if (ff.queries.drawCensus() < bf.Ob.BYTES) return null;
      const tf = ff.memoryData(ff.scratch(), bf.Ob.BYTES, 4, "the draw census");
      return null === tf ? null : {
        terrainOpaque: bf.Ob.terrainOpaque(tf, 0),
        terrainTransparent: bf.Ob.terrainTransparent(tf, 0),
        terrainPack: bf.Ob.terrainPack(tf, 0),
        earthSky: bf.Ob.earthSky(tf, 0),
        skyMeshes: bf.Ob.skyMeshes(tf, 0),
        regular: bf.Ob.regular(tf, 0),
        thin: bf.Ob.thin(tf, 0),
        line: bf.Ob.line(tf, 0),
        text: bf.Ob.text(tf, 0),
        particles: bf.Ob.particles(tf, 0),
        terrainParts: bf.Ob.terrainParts(tf, 0),
        terrainCompiling: bf.Ob.terrainCompiling(tf, 0),
        ringCopiesMax: bf.Ob.ringCopiesMax(tf, 0),
        ringBusyWrites: bf.Ob.ringBusyWrites(tf, 0),
        glCalls: bf.Ob.glCalls(tf, 0),
        glDraws: bf.Ob.glDraws(tf, 0),
        glBufferBinds: bf.Ob.glBufferBinds(tf, 0),
        glRangeBinds: bf.Ob.glRangeBinds(tf, 0),
        glAttributes: bf.Ob.glAttributes(tf, 0),
        glUniforms: bf.Ob.glUniforms(tf, 0),
        glBufferWrites: bf.Ob.glBufferWrites(tf, 0),
        glBufferBytes: bf.Ob.glBufferBytes(tf, 0),
        glTextureUploads: bf.Ob.glTextureUploads(tf, 0),
        glTextureBytes: bf.Ob.glTextureBytes(tf, 0),
        glPrograms: bf.Ob.glPrograms(tf, 0),
        glTextureBinds: bf.Ob.glTextureBinds(tf, 0)
      }
    }

    function nf(ff) {
      const {
        terrainOpaque: tf,
        terrainTransparent: If,
        earthSky: bf,
        skyMeshes: ef,
        regular: Lf,
        thin: nf,
        line: Ef,
        text: af,
        particles: df
      } = ff;
      return tf + If + bf + ef + Lf + nf + Ef + af + df
    }

    function Ef() {
      const ff = (0, ef.i)();
      return !0 === (null === ff || void 0 === ff ? void 0 : ff.isCoreRunning) ? function(ff) {
        const tf = Lf(ff);
        if (null === tf) return [];
        const {
          terrainOpaque: If,
          terrainTransparent: bf,
          terrainPack: ef,
          earthSky: Ef,
          skyMeshes: af,
          regular: df,
          thin: sf,
          line: Df,
          text: zf,
          particles: uf
        } = tf;
        return [{
          label: "Drawn",
          value: `${nf(tf)}`
        }, {
          label: "Terrain",
          value: `${If} opaque / ${bf} transparent (${ef} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${df} / ${sf}`
        }, {
          label: "Text / Lines",
          value: `${zf} / ${Df}`
        }, {
          label: "Sky / Particles",
          value: `${Ef+af} / ${uf}`
        }]
      }(ff.api) : []
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);