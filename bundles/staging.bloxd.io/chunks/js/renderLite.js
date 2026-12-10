export const id = 64;
export const ids = [64];
export const modules = {
  58454: (ss, ws, Gs) => {
    Gs.d(ws, {
      startRenderLite: () => Ss
    });
    var us = Gs(3018),
      ns = Gs(987),
      cs = Gs(5344),
      Es = Gs(761),
      Ks = Gs(7080),
      bs = Gs(45324),
      os = Gs(7073),
      Zs = Gs(39790),
      Us = Gs(39956),
      Ps = Gs(39894),
      xs = Gs(45249),
      qs = Gs(2745);
    var ks = Gs(6319),
      Qs = Gs(37136);
    const Ms = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class ls {
      constructor(ss) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = ss
      }
      line(ss, ws) {
        const Gs = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === ss || ss === this.noted || ws - this.atMs < Gs ? null : (this.noted = ss, this.lines++, this.atMs = ws, `${this.label}: ${ss}`)
      }
    }
    class Cs {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new ls("gl links"), this.programUse = new ls("gl programs")
      }
      linkLines(ss) {
        if (!ss) return [];
        const [ws, ...Gs] = ss.split("\n"), us = Number(ws), ns = us - this.linkLinesLogged, cs = Gs.slice(Math.max(0, -ns));
        return this.linkLinesLogged = us + Gs.length, ns > 0 ? [`gl link lines: ${ns} not logged`, ...cs] : cs
      }
      failures(ss) {
        const ws = ss ? ss.split(" ") : [],
          Gs = ws.slice(this.failuresLogged).map((ss => {
            var ws;
            const [Gs, us] = ss.split(":"), ns = null !== (ws = Ms.get(Gs.slice(-1))) && void 0 !== ws ? ws : "";
            return `gl link failed: program row ${parseInt(Gs)}${ns}, read ${us} ms after issue`
          }));
        return this.failuresLogged = ws.length, Gs
      }
      heldAtBackstop(ss) {
        return this.heldLogged || void 0 === ss ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ss}`)
      }
      summaryLines(ss, ws, Gs, us) {
        const ns = this.links.line(ss, Gs);
        return [ns && `${ns}; tab ${(0,Qs.g)(us)}`, this.programUse.line(ws, Gs)].filter((ss => null !== ss))
      }
    }
    var ms = Gs(6912),
      gs = Gs(11369);
    class rs {
      constructor() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.hiddenAtFirstMs = 0, this.afterVisibility = !1
      }
      restart() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.afterVisibility = !1
      }
      visibilityChanged() {
        this.lastEndMs = -1, this.afterVisibility = this.firstMs >= 0
      }
      frame(ss, ws) {
        let Gs;
        this.firstMs < 0 && (this.firstMs = ss.enteredMs, this.hiddenAtFirstMs = ws.hiddenMs), ss.nested ? Gs = "nested" : (Gs = this.lastEndMs >= 0 ? ss.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first", this.lastEndMs = ss.coreEndMs, this.afterVisibility = !1);
        const us = ss.enteredMs - this.firstMs - (ws.hiddenMs - this.hiddenAtFirstMs);
        if (ws.hidden || us > 6e4 || this.lines >= 30) return null;
        if (ss.coreEndMs - ss.enteredMs < 100 && ("number" !== typeof Gs || Gs < 150)) return null;
        this.lines++;
        const ns = function(ss, ws) {
          const Gs = ss.coreReturnedMs - ss.coreStartMs,
            us = ss.tickUs / 1e3,
            ns = ss.renderUs / 1e3,
            cs = "first" === ws ? "the first frame" : "visibility" === ws ? "the first frame since the tab was hidden or shown" : "nested" === ws ? "inside another frame's call" : `${(0,gs.c)(ws)} ms since the last frame's call${ss.skippedAnimationFrames>0?` (${ss.skippedAnimationFrames} animation frames skipped)`:""}`;
          return `slow frame +${Math.round(ss.enteredMs)} (${ss.raf?"animation frame":"event's frame"}, ${ss.kind}): ${cs}; feeds ${(0,gs.c)(ss.coreStartMs-ss.enteredMs)} ms, core ${(0,gs.c)(Gs)} ms (before ticks ${(0,gs.c)(Math.max(0,Gs-us-ns))}, ${ss.ticks} ticks ${(0,gs.c)(us)}, render ${(0,gs.c)(ns)}), events ${(0,gs.c)(ss.coreEndMs-ss.coreReturnedMs)} ms`
        }(ss, Gs);
        return 30 === this.lines ? `${ns}; later slow frames unlogged` : ns
      }
    }
    class Ds {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(ss, ws, Gs) {
        if ("none" !== ws && (this.frames++, "paced" === ws && this.paced++, "drawn" === ws)) {
          if (this.drawn++, this.renderUs += Gs, this.renderUsMax = Math.max(this.renderUsMax, Gs), null !== this.lastDrawnMs) {
            const ws = ss - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, ws), ws >= 50 && this.longGaps++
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

    function ys(ss) {
      return (ss / 1048576).toFixed(1)
    }

    function Fs(ss, ws) {
      const Gs = ss / ws;
      return Gs >= 10 ? `${Math.round(Gs)}` : Gs.toFixed(1).replace(/\.0$/, "")
    }

    function zs(ss, ws) {
      return `${(ss/ws/1024).toFixed(1)} KiB`
    }
    const Os = [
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
      Is = 2 ** 31;

    function es(ss, ws) {
      const Gs = ws.windowMs / 1e3,
        us = [`${Math.round(Gs)}s: ${ss.drawn} drawn (${(ss.drawn/Gs).toFixed(1)}/s), ${ss.paced} paced, ${ss.frames-ss.drawn-ss.paced} skipped`, `gap max ${Math.round(ss.gapMaxMs)} ms, ${ss.longGaps} over 50 ms`, `render cpu ${ss.drawn?(ss.renderUs/ss.drawn/1e3).toFixed(2):"-"} ms mean, ${(ss.renderUsMax/1e3).toFixed(1)} max`];
      null !== ws.gpu && us.push(`gpu ${ws.gpu.timed?(ws.gpu.us/ws.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${ws.gpu.timed} timed`);
      const ns = ws.census;
      us.push(null === ns ? "draws none yet" : `draws ${(0,bs.e)(ns)} (terrain ${ns.terrainOpaque}+${ns.terrainTransparent}, pack ${ns.terrainPack}, meshes ${ns.regular+ns.thin+ns.line+ns.text} (${ns.text} text, ${ns.thin} thin, ${ns.line} line), sky ${ns.earthSky+ns.skyMeshes}, particles ${ns.particles})`), null !== ns && ns.ringCopiesMax > 0 && us.push(`frame rings ${ns.ringCopiesMax} copies max, ${ns.ringBusyWrites} busy writes so far`);
      const cs = null !== ns && null !== ws.censusBefore ? function(ss, ws, Gs) {
        const us = Gs => ws[Gs] - ss[Gs] >>> 0,
          ns = us("glCalls");
        if (Gs <= 0 || 0 === ns || ns >= Is) return null;
        let cs = ns;
        const Es = [];
        for (const [Ks, bs, os] of Os) {
          const ss = us(Ks),
            ws = void 0 === os ? 0 : us(os);
          if (cs -= ss, cs < 0 || ws >= Is) return null;
          Es.push(`${bs} ${Fs(ss,Gs)}${void 0===os?"":` of ${zs(ws,Gs)}`}`)
        }
        return `gl calls ${Fs(ns,Gs)} a drawn frame (${Es.join(", ")}, other ${Fs(cs,Gs)})`
      }(ws.censusBefore, ns, ss.drawn) : null;
      null !== cs && us.push(cs);
      const Es = null === ws.gpuBytesBefore ? "" : ` (${ws.gpuBytes>=ws.gpuBytesBefore?"+":"-"}${ys(Math.abs(ws.gpuBytes-ws.gpuBytesBefore))})`;
      return us.push(`gpu mem ${ys(ws.gpuBytes)} MiB${Es}`), us.push(`pending ${ws.pending}`, "terrain " + (ws.terrainDrawn ? "drawn" : "not drawn yet")), ws.eventsUnlogged > 0 && us.push(`${ws.eventsUnlogged} events unlogged`), us.join("; ")
    }
    class Bs {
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
      (0, qs.l)("renderlite", ss)
    }
    class Ts {
      constructor(ss) {
        this.frames = new Ds, this.slowFrames = new rs, this.decodeLines = 0, this.events = new Bs, this.programLines = new Cs, this.compileSummary = new ls("webgpu compiles"), this.hidden = new Qs.c, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = ss => {
          const ws = this.decodeLines < 20 ? function(ss) {
            var ws;
            const Gs = ss.returnedMs - ss.startMs;
            return Gs < 20 && ss.width * ss.height * 4 < 1048576 ? null : `image decode ${null===ss.url?"bytes":null!==(ws=ss.url.split("?")[0].split("/").pop())&&void 0!==ws?ws:ss.url} ${ss.width}x${ss.height} (${Math.round(ss.bytes/1024)} KB PNG) +${Math.round(ss.startMs)}: call ${(0,gs.c)(Gs)} ms, bitmap ${(0,gs.c)(ss.resolvedMs-ss.returnedMs)} ms after`
          }(ss) : null;
          null !== ws && (this.decodeLines++, Hs(ws))
        }, this.visibilityChanged = () => {
          const ss = performance.now();
          this.hidden.changed(ss), this.slowFrames.visibilityChanged(), this.restartWindow(ss)
        }, this.vo = () => {
          var ss, ws;
          const Gs = this.session,
            ns = (0, Us.h)(),
            cs = performance.now();
          var Es;
          if (this.logLinks(cs), this.logGrid(), null === Gs || Gs.isStopped || !0 !== (null === ns || void 0 === ns ? void 0 : ns.isCoreRunning)) return null === (Es = window.bloxdRenderDebug) || void 0 === Es || delete Es.meshMaterials, void this.restartWindow(cs);
          if (document.hidden) return;
          if (cs - this.windowStart < 2500) return;
          if (! function(ss) {
              return ss < 12 || (ss - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const os = Gs.headerWord(Ks.L.GpuTimed),
            Ps = Gs.headerWord(Ks.L.GpuFrameUs),
            xs = this.sampled === Gs ? {
              timed: os - this.gpuTimed >>> 0,
              us: Ps - this.gpuUs >>> 0
            } : null,
            qs = (0, bs.f)(ns.api),
            ks = this.sampled === Gs ? this.censusAtStart : null;
          this.censusAtStart = qs, this.sampled = Gs, this.gpuTimed = os, this.gpuUs = Ps;
          const Qs = null !== (ss = null === (ws = (0, Zs.$)((0, us.y)())) || void 0 === ws ? void 0 : ws.uJs()) && void 0 !== ss ? ss : 0;
          Hs(es(this.frames.take(), {
            windowMs: cs - this.windowStart,
            gpu: xs,
            census: qs,
            censusBefore: ks,
            gpuBytes: Qs,
            gpuBytesBefore: this.gpuBytes,
            pending: Gs.headerWord(Ks.L.RenderPending),
            terrainDrawn: 0 !== (Gs.headerWord(Ks.L.LoadSteps) & Ks.Z.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const Ms = window.bloxdRenderDebug;
          void 0 !== (null === Ms || void 0 === Ms ? void 0 : Ms.meshMaterials) && (Hs(`mesh materials ${Ms.meshMaterials}`), delete Ms.meshMaterials), this.gpuBytes = Qs, this.windowStart = cs
        }, this.webGpu = "webgpu" === (null === ss || void 0 === ss ? void 0 : ss.backend), Hs(`${(0,ms.e)(ss)}; client ${ns.o.client} (${ns.o.reason})`), setInterval(this.vo, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, xs.q)(this.decoded)
      }
      frame(ss, ws, Gs) {
        const us = performance.now();
        var ns;
        this.session !== ss && (null === (ns = window.bloxdRenderDebug) || void 0 === ns || delete ns.meshMaterials, this.slowFrames.restart());
        this.session = ss;
        const cs = ss.headerWord(Ks.L.RenderUs);
        this.frames.frame(Gs.coreStartMs, ws, "drawn" === ws ? cs : 0);
        const Es = this.slowFrames.frame({
          ...Gs,
          coreReturnedMs: ss.coreReturnedMs,
          coreEndMs: us,
          tickUs: ss.headerWord(Ks.L.TickUs),
          renderUs: cs,
          ticks: ss.headerWord(Ks.L.TicksRun),
          kind: ws
        }, {
          hidden: document.hidden,
          hiddenMs: this.hidden.totals(us).hiddenMs
        });
        null !== Es && Hs(Es)
      }
      coreErrors(ss) {
        for (const {
            code: us,
            detail: ns
          }
          of ss) {
          var ws, Gs;
          if (us >= Ks.o.RenderDeviceLost && us <= Ks.o.RenderSerialLinks) this.event(`render error ${(0,os.je)(us)}${null!==(ws=null===(Gs=(0,Ps.c)(us,ns))||void 0===Gs?void 0:Gs.words)&&void 0!==ws?ws:""} (detail ${ns})`)
        }
      }
      reload(ss, ws, Gs, us) {
        this.censusAtStart = null, this.event(`render reload: ${ss?"webgpu":"gl"} ${Gs}, losses ${ws}${void 0===us?"":`: ${us}`}`)
      }
      glContextLost(ss, ws, Gs) {
        const us = null === ws || void 0 === ws ? void 0 : ws.split(" "),
          ns = 3 === (null === us || void 0 === us ? void 0 : us.length) ? `vertex arrays ${us[0]}, keyed draws peak ${us[1]} (sweep floor ${us[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${ss?"in game":"at home"}: ${ns}, render distance ${null!==Gs&&void 0!==Gs?Gs:"none"}`)
      }
      playable(ss) {
        Hs(function(ss) {
          let {
            at: ws,
            sinceBoundMs: Gs,
            rendererBound: us,
            shownBy: ns
          } = ss;
          return `first view playable at ${ws} ms, ${null===Gs?"player never bound":`${Math.round(Gs)} ms since the player was bound`}, ${null!==ns?`by the ${ns.backstop} backstop, ${ns.cause}`:us?"drawn whole":"no renderer"}`
        }(ss))
      }
      crashed(ss) {
        let {
          site: ws,
          error: Gs,
          header: us
        } = ss;
        const ns = null !== us && 0 !== us.lastError ? `, last error ${(0,os.je)(us.lastError)} (detail ${us.lastErrorDetail})` : "",
          cs = Gs instanceof Error ? `${Gs.name}: ${Gs.message}` : null === Gs || void 0 === Gs ? "" : String(Gs);
        this.event(`core stopped at ${ws}${ns}${cs&&`: ${cs}`}`)
      }
      event(ss) {
        const ws = this.events.admit(ss);
        null !== ws && Hs(ws)
      }
      restartWindow(ss) {
        this.frames.restart(), this.windowStart = ss;
        const ws = this.session,
          Gs = (0, Us.h)();
        this.censusAtStart = null === ws || ws.isStopped || !0 !== (null === Gs || void 0 === Gs ? void 0 : Gs.isCoreRunning) ? null : (0, bs.f)(Gs.api), null === ws || ws.isStopped ? this.sampled = null : (this.sampled = ws, this.gpuTimed = ws.headerWord(Ks.L.GpuTimed), this.gpuUs = ws.headerWord(Ks.L.GpuFrameUs))
      }
      logLinks(ss) {
        const ws = window.bloxdRenderDebug;
        for (const ns of this.programLines.failures(null === ws || void 0 === ws ? void 0 : ws.linkFailures)) this.event(ns);
        for (const ns of this.programLines.linkLines(null === ws || void 0 === ws ? void 0 : ws.linkLines)) Hs(ns);
        const Gs = this.programLines.heldAtBackstop(null === ws || void 0 === ws ? void 0 : ws.heldAtBackstop);
        null !== Gs && Hs(Gs);
        for (const ns of this.programLines.summaryLines(null === ws || void 0 === ws ? void 0 : ws.links, null === ws || void 0 === ws ? void 0 : ws.programUse, ss, this.hidden.totals(ss))) Hs(ns);
        const us = this.compileSummary.line(null === ws || void 0 === ws ? void 0 : ws.compiles, ss);
        if (null !== us && Hs(us), void 0 !== (null === ws || void 0 === ws ? void 0 : ws.prejoin) && ws.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = ws.prejoin;
          const ss = (0, cs.k)();
          Hs(`prejoin ${ws.prejoin}${null===ss?"":`; ${ss}`}`)
        }
        void 0 !== (null === ws || void 0 === ws ? void 0 : ws.underwaterPrewarm) && ws.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = ws.underwaterPrewarm, Hs(`underwater ${ws.underwaterPrewarm}`))
      }
      logGrid() {
        var ss;
        const ws = null === (ss = window.bloxdRenderDebug) || void 0 === ss ? void 0 : ss.gridFaces;
        this.gridLogged || void 0 === ws || (this.gridLogged = !0, Hs(`gl1 grid ${ws}`))
      }
      logRenderer() {
        var ss, ws;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const Gs = window.bloxdRenderDebug,
          us = (0, Es.w)(),
          ns = void 0 === (null === Gs || void 0 === Gs ? void 0 : Gs.parallelCompile) ? "" : `; parallel compile ${Gs.parallelCompile}`;
        Hs(`renderer gl ${us?`${us.vendor} / ${us.renderer}`:"(not read)"}; terrain fetch ${null!==(ss=null===Gs||void 0===Gs?void 0:Gs.fetch)&&void 0!==ss?ss:"(not noted)"}${ns}`), Hs(`renderer caps ${null!==(ws=null===Gs||void 0===Gs?void 0:Gs.caps)&&void 0!==ws?ws:"(not noted)"}`), (0, cs.g)(this.webGpu) && Hs("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let hs = null;

    function Ss(ss) {
      return (0, ks.f)(), hs ??= new Ts(ss), hs
    }
  },
  6912: (ss, ws, Gs) => {
    function us(ss) {
      if (null === ss) return "backend: none picked (no renderer build)";
      const ws = ss.adapter ? `${ss.adapter.vendor}/${ss.adapter.architecture}` : "none";
      return `backend ${ss.backend}: reason ${ss.reason}, source ${ss.source}, adapter ${ws}`
    }
    Gs.d(ws, {
      e: () => us
    })
  },
  37136: (ss, ws, Gs) => {
    function us(ss) {
      return `hidden ${ss.changes} changes, ${Math.round(ss.hiddenMs)} ms`
    }
    Gs.d(ws, {
      c: () => ns,
      g: () => us
    });
    class ns {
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
  45324: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      f: () => cs,
      i: () => Ks
    });
    var us = Gs(45087),
      ns = Gs(39956);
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

    function cs(ss) {
      if (ss.queries.drawCensus() < us.Db.BYTES) return null;
      const ws = ss.memoryData(ss.scratch(), us.Db.BYTES, 4, "the draw census");
      return null === ws ? null : {
        terrainOpaque: us.Db.terrainOpaque(ws, 0),
        terrainTransparent: us.Db.terrainTransparent(ws, 0),
        terrainPack: us.Db.terrainPack(ws, 0),
        earthSky: us.Db.earthSky(ws, 0),
        skyMeshes: us.Db.skyMeshes(ws, 0),
        regular: us.Db.regular(ws, 0),
        thin: us.Db.thin(ws, 0),
        line: us.Db.line(ws, 0),
        text: us.Db.text(ws, 0),
        particles: us.Db.particles(ws, 0),
        terrainParts: us.Db.terrainParts(ws, 0),
        terrainCompiling: us.Db.terrainCompiling(ws, 0),
        ringCopiesMax: us.Db.ringCopiesMax(ws, 0),
        ringBusyWrites: us.Db.ringBusyWrites(ws, 0),
        glCalls: us.Db.glCalls(ws, 0),
        glDraws: us.Db.glDraws(ws, 0),
        glBufferBinds: us.Db.glBufferBinds(ws, 0),
        glRangeBinds: us.Db.glRangeBinds(ws, 0),
        glAttributes: us.Db.glAttributes(ws, 0),
        glUniforms: us.Db.glUniforms(ws, 0),
        glBufferWrites: us.Db.glBufferWrites(ws, 0),
        glBufferBytes: us.Db.glBufferBytes(ws, 0),
        glTextureUploads: us.Db.glTextureUploads(ws, 0),
        glTextureBytes: us.Db.glTextureBytes(ws, 0),
        glPrograms: us.Db.glPrograms(ws, 0),
        glTextureBinds: us.Db.glTextureBinds(ws, 0)
      }
    }

    function Es(ss) {
      const {
        terrainOpaque: ws,
        terrainTransparent: Gs,
        earthSky: us,
        skyMeshes: ns,
        regular: cs,
        thin: Es,
        line: Ks,
        text: bs,
        particles: os
      } = ss;
      return ws + Gs + us + ns + cs + Es + Ks + bs + os
    }

    function Ks() {
      const ss = (0, ns.h)();
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isCoreRunning) ? function(ss) {
        const ws = cs(ss);
        if (null === ws) return [];
        const {
          terrainOpaque: Gs,
          terrainTransparent: us,
          terrainPack: ns,
          earthSky: Ks,
          skyMeshes: bs,
          regular: os,
          thin: Zs,
          line: Us,
          text: Ps,
          particles: xs
        } = ws;
        return [{
          label: "Drawn",
          value: `${Es(ws)}`
        }, {
          label: "Terrain",
          value: `${Gs} opaque / ${us} transparent (${ns} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${os} / ${Zs}`
        }, {
          label: "Text / Lines",
          value: `${Ps} / ${Us}`
        }, {
          label: "Sky / Particles",
          value: `${Ks+bs} / ${xs}`
        }]
      }(ss.api) : []
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);