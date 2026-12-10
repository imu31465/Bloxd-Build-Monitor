export const id = 65;
export const ids = [65];
export const modules = {
  54217: (rr, Wr, or) => {
    or.d(Wr, {
      startRenderLite: () => br
    });
    var mr = or(3042),
      xr = or(2181),
      Vr = or(5342),
      Zr = or(765),
      dr = or(7003),
      Rr = or(42274),
      gr = or(6995),
      Xr = or(39731),
      nr = or(39879),
      Sr = or(39826),
      Er = or(42157),
      Br = or(2763);
    var Nr = or(6254),
      Ur = or(37199);
    const zr = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Dr {
      constructor(rr) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = rr
      }
      line(rr, Wr) {
        const or = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === rr || rr === this.noted || Wr - this.atMs < or ? null : (this.noted = rr, this.lines++, this.atMs = Wr, `${this.label}: ${rr}`)
      }
    }
    class pr {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Dr("gl links"), this.programUse = new Dr("gl programs")
      }
      linkLines(rr) {
        if (!rr) return [];
        const [Wr, ...or] = rr.split("\n"), mr = Number(Wr), xr = mr - this.linkLinesLogged, Vr = or.slice(Math.max(0, -xr));
        return this.linkLinesLogged = mr + or.length, xr > 0 ? [`gl link lines: ${xr} not logged`, ...Vr] : Vr
      }
      failures(rr) {
        const Wr = rr ? rr.split(" ") : [],
          or = Wr.slice(this.failuresLogged).map((rr => {
            var Wr;
            const [or, mr] = rr.split(":"), xr = null !== (Wr = zr.get(or.slice(-1))) && void 0 !== Wr ? Wr : "";
            return `gl link failed: program row ${parseInt(or)}${xr}, read ${mr} ms after issue`
          }));
        return this.failuresLogged = Wr.length, or
      }
      heldAtBackstop(rr) {
        return this.heldLogged || void 0 === rr ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${rr}`)
      }
      summaryLines(rr, Wr, or, mr) {
        const xr = this.links.line(rr, or);
        return [xr && `${xr}; tab ${(0,Ur.h)(mr)}`, this.programUse.line(Wr, or)].filter((rr => null !== rr))
      }
    }
    var Kr = or(6822),
      Lr = or(11352);
    class lr {
      constructor() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.hiddenAtFirstMs = 0, this.afterVisibility = !1
      }
      restart() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.afterVisibility = !1
      }
      visibilityChanged() {
        this.lastEndMs = -1, this.afterVisibility = this.firstMs >= 0
      }
      frame(rr, Wr) {
        let or;
        this.firstMs < 0 && (this.firstMs = rr.enteredMs, this.hiddenAtFirstMs = Wr.hiddenMs), rr.nested ? or = "nested" : (or = this.lastEndMs >= 0 ? rr.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first", this.lastEndMs = rr.coreEndMs, this.afterVisibility = !1);
        const mr = rr.enteredMs - this.firstMs - (Wr.hiddenMs - this.hiddenAtFirstMs);
        if (Wr.hidden || mr > 6e4 || this.lines >= 30) return null;
        if (rr.coreEndMs - rr.enteredMs < 100 && ("number" !== typeof or || or < 150)) return null;
        this.lines++;
        const xr = function(rr, Wr) {
          const or = rr.coreReturnedMs - rr.coreStartMs,
            mr = rr.tickUs / 1e3,
            xr = rr.renderUs / 1e3,
            Vr = "first" === Wr ? "the first frame" : "visibility" === Wr ? "the first frame since the tab was hidden or shown" : "nested" === Wr ? "inside another frame's call" : `${(0,Lr.d)(Wr)} ms since the last frame's call${rr.skippedAnimationFrames>0?` (${rr.skippedAnimationFrames} animation frames skipped)`:""}`;
          return `slow frame +${Math.round(rr.enteredMs)} (${rr.raf?"animation frame":"event's frame"}, ${rr.kind}): ${Vr}; feeds ${(0,Lr.d)(rr.coreStartMs-rr.enteredMs)} ms, core ${(0,Lr.d)(or)} ms (before ticks ${(0,Lr.d)(Math.max(0,or-mr-xr))}, ${rr.ticks} ticks ${(0,Lr.d)(mr)}, render ${(0,Lr.d)(xr)}), events ${(0,Lr.d)(rr.coreEndMs-rr.coreReturnedMs)} ms`
        }(rr, or);
        return 30 === this.lines ? `${xr}; later slow frames unlogged` : xr
      }
    }
    class Qr {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(rr, Wr, or) {
        if ("none" !== Wr && (this.frames++, "paced" === Wr && this.paced++, "drawn" === Wr)) {
          if (this.drawn++, this.renderUs += or, this.renderUsMax = Math.max(this.renderUsMax, or), null !== this.lastDrawnMs) {
            const Wr = rr - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, Wr), Wr >= 50 && this.longGaps++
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

    function Fr(rr) {
      return (rr / 1048576).toFixed(1)
    }

    function ar(rr, Wr) {
      const or = rr / Wr;
      return or >= 10 ? `${Math.round(or)}` : or.toFixed(1).replace(/\.0$/, "")
    }

    function Cr(rr, Wr) {
      return `${(rr/Wr/1024).toFixed(1)} KiB`
    }
    const Ar = [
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

    function wr(rr, Wr) {
      const or = Wr.windowMs / 1e3,
        mr = [`${Math.round(or)}s: ${rr.drawn} drawn (${(rr.drawn/or).toFixed(1)}/s), ${rr.paced} paced, ${rr.frames-rr.drawn-rr.paced} skipped`, `gap max ${Math.round(rr.gapMaxMs)} ms, ${rr.longGaps} over 50 ms`, `render cpu ${rr.drawn?(rr.renderUs/rr.drawn/1e3).toFixed(2):"-"} ms mean, ${(rr.renderUsMax/1e3).toFixed(1)} max`];
      null !== Wr.gpu && mr.push(`gpu ${Wr.gpu.timed?(Wr.gpu.us/Wr.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Wr.gpu.timed} timed`);
      const xr = Wr.census;
      mr.push(null === xr ? "draws none yet" : `draws ${(0,Rr.b)(xr)} (terrain ${xr.terrainOpaque}+${xr.terrainTransparent}, pack ${xr.terrainPack}, meshes ${xr.regular+xr.thin+xr.line+xr.text} (${xr.text} text, ${xr.thin} thin, ${xr.line} line), sky ${xr.earthSky+xr.skyMeshes}, particles ${xr.particles})`), null !== xr && xr.ringCopiesMax > 0 && mr.push(`frame rings ${xr.ringCopiesMax} copies max, ${xr.ringBusyWrites} busy writes so far`);
      const Vr = null !== xr && null !== Wr.censusBefore ? function(rr, Wr, or) {
        const mr = or => Wr[or] - rr[or] >>> 0,
          xr = mr("glCalls");
        if (or <= 0 || 0 === xr || xr >= fr) return null;
        let Vr = xr;
        const Zr = [];
        for (const [dr, Rr, gr] of Ar) {
          const rr = mr(dr),
            Wr = void 0 === gr ? 0 : mr(gr);
          if (Vr -= rr, Vr < 0 || Wr >= fr) return null;
          Zr.push(`${Rr} ${ar(rr,or)}${void 0===gr?"":` of ${Cr(Wr,or)}`}`)
        }
        return `gl calls ${ar(xr,or)} a drawn frame (${Zr.join(", ")}, other ${ar(Vr,or)})`
      }(Wr.censusBefore, xr, rr.drawn) : null;
      null !== Vr && mr.push(Vr);
      const Zr = null === Wr.gpuBytesBefore ? "" : ` (${Wr.gpuBytes>=Wr.gpuBytesBefore?"+":"-"}${Fr(Math.abs(Wr.gpuBytes-Wr.gpuBytesBefore))})`;
      return mr.push(`gpu mem ${Fr(Wr.gpuBytes)} MiB${Zr}`), mr.push(`pending ${Wr.pending}`, "terrain " + (Wr.terrainDrawn ? "drawn" : "not drawn yet")), Wr.eventsUnlogged > 0 && mr.push(`${Wr.eventsUnlogged} events unlogged`), mr.join("; ")
    }
    class Or {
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

    function kr(rr) {
      (0, Br.k)("renderlite", rr)
    }
    class hr {
      constructor(rr) {
        this.frames = new Qr, this.slowFrames = new lr, this.decodeLines = 0, this.events = new Or, this.programLines = new pr, this.compileSummary = new Dr("webgpu compiles"), this.hidden = new Ur.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = rr => {
          const Wr = this.decodeLines < 20 ? function(rr) {
            var Wr;
            const or = rr.returnedMs - rr.startMs;
            return or < 20 && rr.width * rr.height * 4 < 1048576 ? null : `image decode ${null===rr.url?"bytes":null!==(Wr=rr.url.split("?")[0].split("/").pop())&&void 0!==Wr?Wr:rr.url} ${rr.width}x${rr.height} (${Math.round(rr.bytes/1024)} KB PNG) +${Math.round(rr.startMs)}: call ${(0,Lr.d)(or)} ms, bitmap ${(0,Lr.d)(rr.resolvedMs-rr.returnedMs)} ms after`
          }(rr) : null;
          null !== Wr && (this.decodeLines++, kr(Wr))
        }, this.visibilityChanged = () => {
          const rr = performance.now();
          this.hidden.changed(rr), this.slowFrames.visibilityChanged(), this.restartWindow(rr)
        }, this.yn = () => {
          var rr, Wr;
          const or = this.session,
            xr = (0, nr.i)(),
            Vr = performance.now();
          var Zr;
          if (this.logLinks(Vr), this.logGrid(), null === or || or.isStopped || !0 !== (null === xr || void 0 === xr ? void 0 : xr.isCoreRunning)) return null === (Zr = window.bloxdRenderDebug) || void 0 === Zr || delete Zr.meshMaterials, void this.restartWindow(Vr);
          if (document.hidden) return;
          if (Vr - this.windowStart < 2500) return;
          if (! function(rr) {
              return rr < 12 || (rr - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const gr = or.headerWord(dr.H.GpuTimed),
            Sr = or.headerWord(dr.H.GpuFrameUs),
            Er = this.sampled === or ? {
              timed: gr - this.gpuTimed >>> 0,
              us: Sr - this.gpuUs >>> 0
            } : null,
            Br = (0, Rr.e)(xr.api),
            Nr = this.sampled === or ? this.censusAtStart : null;
          this.censusAtStart = Br, this.sampled = or, this.gpuTimed = gr, this.gpuUs = Sr;
          const Ur = null !== (rr = null === (Wr = (0, Xr.Z)((0, mr.F)())) || void 0 === Wr ? void 0 : Wr.Qy()) && void 0 !== rr ? rr : 0;
          kr(wr(this.frames.take(), {
            windowMs: Vr - this.windowStart,
            gpu: Er,
            census: Br,
            censusBefore: Nr,
            gpuBytes: Ur,
            gpuBytesBefore: this.gpuBytes,
            pending: or.headerWord(dr.H.RenderPending),
            terrainDrawn: 0 !== (or.headerWord(dr.H.LoadSteps) & dr.U.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const zr = window.bloxdRenderDebug;
          void 0 !== (null === zr || void 0 === zr ? void 0 : zr.meshMaterials) && (kr(`mesh materials ${zr.meshMaterials}`), delete zr.meshMaterials), this.gpuBytes = Ur, this.windowStart = Vr
        }, this.webGpu = "webgpu" === (null === rr || void 0 === rr ? void 0 : rr.backend), kr(`${(0,Kr.c)(rr)}; client ${xr.o.client} (${xr.o.reason})`), setInterval(this.yn, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Er.n)(this.decoded)
      }
      frame(rr, Wr, or) {
        const mr = performance.now();
        var xr;
        this.session !== rr && (null === (xr = window.bloxdRenderDebug) || void 0 === xr || delete xr.meshMaterials, this.slowFrames.restart());
        this.session = rr;
        const Vr = rr.headerWord(dr.H.RenderUs);
        this.frames.frame(or.coreStartMs, Wr, "drawn" === Wr ? Vr : 0);
        const Zr = this.slowFrames.frame({
          ...or,
          coreReturnedMs: rr.coreReturnedMs,
          coreEndMs: mr,
          tickUs: rr.headerWord(dr.H.TickUs),
          renderUs: Vr,
          ticks: rr.headerWord(dr.H.TicksRun),
          kind: Wr
        }, {
          hidden: document.hidden,
          hiddenMs: this.hidden.totals(mr).hiddenMs
        });
        null !== Zr && kr(Zr)
      }
      coreErrors(rr) {
        for (const {
            code: mr,
            detail: xr
          }
          of rr) {
          var Wr, or;
          if (mr >= dr.m.RenderDeviceLost && mr <= dr.m.RenderSerialLinks) this.event(`render error ${(0,gr.ne)(mr)}${null!==(Wr=null===(or=(0,Sr.b)(mr,xr))||void 0===or?void 0:or.words)&&void 0!==Wr?Wr:""} (detail ${xr})`)
        }
      }
      reload(rr, Wr, or, mr) {
        this.censusAtStart = null, this.event(`render reload: ${rr?"webgpu":"gl"} ${or}, losses ${Wr}${void 0===mr?"":`: ${mr}`}`)
      }
      glContextLost(rr, Wr, or) {
        const mr = null === Wr || void 0 === Wr ? void 0 : Wr.split(" "),
          xr = 3 === (null === mr || void 0 === mr ? void 0 : mr.length) ? `vertex arrays ${mr[0]}, keyed draws peak ${mr[1]} (sweep floor ${mr[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${rr?"in game":"at home"}: ${xr}, render distance ${null!==or&&void 0!==or?or:"none"}`)
      }
      playable(rr) {
        kr(function(rr) {
          let {
            at: Wr,
            sinceBoundMs: or,
            rendererBound: mr,
            shownBy: xr
          } = rr;
          return `first view playable at ${Wr} ms, ${null===or?"player never bound":`${Math.round(or)} ms since the player was bound`}, ${null!==xr?`by the ${xr.backstop} backstop, ${xr.cause}`:mr?"drawn whole":"no renderer"}`
        }(rr))
      }
      crashed(rr) {
        let {
          site: Wr,
          error: or,
          header: mr
        } = rr;
        const xr = null !== mr && 0 !== mr.lastError ? `, last error ${(0,gr.ne)(mr.lastError)} (detail ${mr.lastErrorDetail})` : "",
          Vr = or instanceof Error ? `${or.name}: ${or.message}` : null === or || void 0 === or ? "" : String(or);
        this.event(`core stopped at ${Wr}${xr}${Vr&&`: ${Vr}`}`)
      }
      event(rr) {
        const Wr = this.events.admit(rr);
        null !== Wr && kr(Wr)
      }
      restartWindow(rr) {
        this.frames.restart(), this.windowStart = rr;
        const Wr = this.session,
          or = (0, nr.i)();
        this.censusAtStart = null === Wr || Wr.isStopped || !0 !== (null === or || void 0 === or ? void 0 : or.isCoreRunning) ? null : (0, Rr.e)(or.api), null === Wr || Wr.isStopped ? this.sampled = null : (this.sampled = Wr, this.gpuTimed = Wr.headerWord(dr.H.GpuTimed), this.gpuUs = Wr.headerWord(dr.H.GpuFrameUs))
      }
      logLinks(rr) {
        const Wr = window.bloxdRenderDebug;
        for (const xr of this.programLines.failures(null === Wr || void 0 === Wr ? void 0 : Wr.linkFailures)) this.event(xr);
        for (const xr of this.programLines.linkLines(null === Wr || void 0 === Wr ? void 0 : Wr.linkLines)) kr(xr);
        const or = this.programLines.heldAtBackstop(null === Wr || void 0 === Wr ? void 0 : Wr.heldAtBackstop);
        null !== or && kr(or);
        for (const xr of this.programLines.summaryLines(null === Wr || void 0 === Wr ? void 0 : Wr.links, null === Wr || void 0 === Wr ? void 0 : Wr.programUse, rr, this.hidden.totals(rr))) kr(xr);
        const mr = this.compileSummary.line(null === Wr || void 0 === Wr ? void 0 : Wr.compiles, rr);
        if (null !== mr && kr(mr), void 0 !== (null === Wr || void 0 === Wr ? void 0 : Wr.prejoin) && Wr.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = Wr.prejoin;
          const rr = (0, Vr.h)();
          kr(`prejoin ${Wr.prejoin}${null===rr?"":`; ${rr}`}`)
        }
        void 0 !== (null === Wr || void 0 === Wr ? void 0 : Wr.underwaterPrewarm) && Wr.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = Wr.underwaterPrewarm, kr(`underwater ${Wr.underwaterPrewarm}`))
      }
      logGrid() {
        var rr;
        const Wr = null === (rr = window.bloxdRenderDebug) || void 0 === rr ? void 0 : rr.gridFaces;
        this.gridLogged || void 0 === Wr || (this.gridLogged = !0, kr(`gl1 grid ${Wr}`))
      }
      logRenderer() {
        var rr, Wr;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const or = window.bloxdRenderDebug,
          mr = (0, Zr.z)(),
          xr = void 0 === (null === or || void 0 === or ? void 0 : or.parallelCompile) ? "" : `; parallel compile ${or.parallelCompile}`;
        kr(`renderer gl ${mr?`${mr.vendor} / ${mr.renderer}`:"(not read)"}; terrain fetch ${null!==(rr=null===or||void 0===or?void 0:or.fetch)&&void 0!==rr?rr:"(not noted)"}${xr}`), kr(`renderer caps ${null!==(Wr=null===or||void 0===or?void 0:or.caps)&&void 0!==Wr?Wr:"(not noted)"}`), (0, Vr.g)(this.webGpu) && kr("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let cr = null;

    function br(rr) {
      return (0, Nr.e)(), cr ??= new hr(rr), cr
    }
  },
  6822: (rr, Wr, or) => {
    function mr(rr) {
      if (null === rr) return "backend: none picked (no renderer build)";
      const Wr = rr.adapter ? `${rr.adapter.vendor}/${rr.adapter.architecture}` : "none";
      return `backend ${rr.backend}: reason ${rr.reason}, source ${rr.source}, adapter ${Wr}`
    }
    or.d(Wr, {
      c: () => mr
    })
  },
  37199: (rr, Wr, or) => {
    function mr(rr) {
      return `hidden ${rr.changes} changes, ${Math.round(rr.hiddenMs)} ms`
    }
    or.d(Wr, {
      e: () => xr,
      h: () => mr
    });
    class xr {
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
  42274: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr,
      e: () => Vr,
      i: () => dr
    });
    var mr = or(41910),
      xr = or(39879);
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

    function Vr(rr) {
      if (rr.queries.drawCensus() < mr.Eb.BYTES) return null;
      const Wr = rr.memoryData(rr.scratch(), mr.Eb.BYTES, 4, "the draw census");
      return null === Wr ? null : {
        terrainOpaque: mr.Eb.terrainOpaque(Wr, 0),
        terrainTransparent: mr.Eb.terrainTransparent(Wr, 0),
        terrainPack: mr.Eb.terrainPack(Wr, 0),
        earthSky: mr.Eb.earthSky(Wr, 0),
        skyMeshes: mr.Eb.skyMeshes(Wr, 0),
        regular: mr.Eb.regular(Wr, 0),
        thin: mr.Eb.thin(Wr, 0),
        line: mr.Eb.line(Wr, 0),
        text: mr.Eb.text(Wr, 0),
        particles: mr.Eb.particles(Wr, 0),
        terrainParts: mr.Eb.terrainParts(Wr, 0),
        terrainCompiling: mr.Eb.terrainCompiling(Wr, 0),
        ringCopiesMax: mr.Eb.ringCopiesMax(Wr, 0),
        ringBusyWrites: mr.Eb.ringBusyWrites(Wr, 0),
        glCalls: mr.Eb.glCalls(Wr, 0),
        glDraws: mr.Eb.glDraws(Wr, 0),
        glBufferBinds: mr.Eb.glBufferBinds(Wr, 0),
        glRangeBinds: mr.Eb.glRangeBinds(Wr, 0),
        glAttributes: mr.Eb.glAttributes(Wr, 0),
        glUniforms: mr.Eb.glUniforms(Wr, 0),
        glBufferWrites: mr.Eb.glBufferWrites(Wr, 0),
        glBufferBytes: mr.Eb.glBufferBytes(Wr, 0),
        glTextureUploads: mr.Eb.glTextureUploads(Wr, 0),
        glTextureBytes: mr.Eb.glTextureBytes(Wr, 0),
        glPrograms: mr.Eb.glPrograms(Wr, 0),
        glTextureBinds: mr.Eb.glTextureBinds(Wr, 0)
      }
    }

    function Zr(rr) {
      const {
        terrainOpaque: Wr,
        terrainTransparent: or,
        earthSky: mr,
        skyMeshes: xr,
        regular: Vr,
        thin: Zr,
        line: dr,
        text: Rr,
        particles: gr
      } = rr;
      return Wr + or + mr + xr + Vr + Zr + dr + Rr + gr
    }

    function dr() {
      const rr = (0, xr.i)();
      return !0 === (null === rr || void 0 === rr ? void 0 : rr.isCoreRunning) ? function(rr) {
        const Wr = Vr(rr);
        if (null === Wr) return [];
        const {
          terrainOpaque: or,
          terrainTransparent: mr,
          terrainPack: xr,
          earthSky: dr,
          skyMeshes: Rr,
          regular: gr,
          thin: Xr,
          line: nr,
          text: Sr,
          particles: Er
        } = Wr;
        return [{
          label: "Drawn",
          value: `${Zr(Wr)}`
        }, {
          label: "Terrain",
          value: `${or} opaque / ${mr} transparent (${xr} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${gr} / ${Xr}`
        }, {
          label: "Text / Lines",
          value: `${Sr} / ${nr}`
        }, {
          label: "Sky / Particles",
          value: `${dr+Rr} / ${Er}`
        }]
      }(rr.api) : []
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);