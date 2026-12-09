export const id = 64;
export const ids = [64];
export const modules = {
  58740: (tt, pt, ht) => {
    ht.d(pt, {
      startRenderLite: () => Pt
    });
    var Lt = ht(3042),
      Rt = ht(1026),
      At = ht(5385),
      bt = ht(776),
      Ut = ht(7145),
      Gt = ht(45692),
      et = ht(7139),
      kt = ht(39943),
      mt = ht(40094),
      Tt = ht(40027),
      Ot = ht(45626),
      rt = ht(2792);
    var ft = ht(6417),
      Kt = ht(37254);
    const it = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class qt {
      constructor(tt) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = tt
      }
      line(tt, pt) {
        const ht = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === tt || tt === this.noted || pt - this.atMs < ht ? null : (this.noted = tt, this.lines++, this.atMs = pt, `${this.label}: ${tt}`)
      }
    }
    class ot {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new qt("gl links"), this.programUse = new qt("gl programs")
      }
      linkLines(tt) {
        if (!tt) return [];
        const [pt, ...ht] = tt.split("\n"), Lt = Number(pt), Rt = Lt - this.linkLinesLogged, At = ht.slice(Math.max(0, -Rt));
        return this.linkLinesLogged = Lt + ht.length, Rt > 0 ? [`gl link lines: ${Rt} not logged`, ...At] : At
      }
      failures(tt) {
        const pt = tt ? tt.split(" ") : [],
          ht = pt.slice(this.failuresLogged).map((tt => {
            var pt;
            const [ht, Lt] = tt.split(":"), Rt = null !== (pt = it.get(ht.slice(-1))) && void 0 !== pt ? pt : "";
            return `gl link failed: program row ${parseInt(ht)}${Rt}, read ${Lt} ms after issue`
          }));
        return this.failuresLogged = pt.length, ht
      }
      heldAtBackstop(tt) {
        return this.heldLogged || void 0 === tt ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${tt}`)
      }
      summaryLines(tt, pt, ht, Lt) {
        const Rt = this.links.line(tt, ht);
        return [Rt && `${Rt}; tab ${(0,Kt.f)(Lt)}`, this.programUse.line(pt, ht)].filter((tt => null !== tt))
      }
    }
    var It = ht(6993),
      Qt = ht(11446);
    class Yt {
      constructor() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.hiddenAtFirstMs = 0, this.afterVisibility = !1
      }
      restart() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.afterVisibility = !1
      }
      visibilityChanged() {
        this.lastEndMs = -1, this.afterVisibility = this.firstMs >= 0
      }
      frame(tt, pt) {
        let ht;
        this.firstMs < 0 && (this.firstMs = tt.enteredMs, this.hiddenAtFirstMs = pt.hiddenMs), tt.nested ? ht = "nested" : (ht = this.lastEndMs >= 0 ? tt.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first", this.lastEndMs = tt.coreEndMs, this.afterVisibility = !1);
        const Lt = tt.enteredMs - this.firstMs - (pt.hiddenMs - this.hiddenAtFirstMs);
        if (pt.hidden || Lt > 6e4 || this.lines >= 30) return null;
        if (tt.coreEndMs - tt.enteredMs < 100 && ("number" !== typeof ht || ht < 150)) return null;
        this.lines++;
        const Rt = function(tt, pt) {
          const ht = tt.coreReturnedMs - tt.coreStartMs,
            Lt = tt.tickUs / 1e3,
            Rt = tt.renderUs / 1e3,
            At = "first" === pt ? "the first frame" : "visibility" === pt ? "the first frame since the tab was hidden or shown" : "nested" === pt ? "inside another frame's call" : `${(0,Qt.c)(pt)} ms since the last frame's call${tt.skippedAnimationFrames>0?` (${tt.skippedAnimationFrames} animation frames skipped)`:""}`;
          return `slow frame +${Math.round(tt.enteredMs)} (${tt.raf?"animation frame":"event's frame"}, ${tt.kind}): ${At}; feeds ${(0,Qt.c)(tt.coreStartMs-tt.enteredMs)} ms, core ${(0,Qt.c)(ht)} ms (before ticks ${(0,Qt.c)(Math.max(0,ht-Lt-Rt))}, ${tt.ticks} ticks ${(0,Qt.c)(Lt)}, render ${(0,Qt.c)(Rt)}), events ${(0,Qt.c)(tt.coreEndMs-tt.coreReturnedMs)} ms`
        }(tt, ht);
        return 30 === this.lines ? `${Rt}; later slow frames unlogged` : Rt
      }
    }
    class Bt {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(tt, pt, ht) {
        if ("none" !== pt && (this.frames++, "paced" === pt && this.paced++, "drawn" === pt)) {
          if (this.drawn++, this.renderUs += ht, this.renderUsMax = Math.max(this.renderUsMax, ht), null !== this.lastDrawnMs) {
            const pt = tt - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, pt), pt >= 50 && this.longGaps++
          }
          this.lastDrawnMs = tt
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const tt = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, tt
      }
    }

    function Dt(tt) {
      return (tt / 1048576).toFixed(1)
    }

    function Mt(tt, pt) {
      const ht = tt / pt;
      return ht >= 10 ? `${Math.round(ht)}` : ht.toFixed(1).replace(/\.0$/, "")
    }

    function Ct(tt, pt) {
      return `${(tt/pt/1024).toFixed(1)} KiB`
    }
    const jt = [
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
      lt = 2 ** 31;

    function Xt(tt, pt) {
      const ht = pt.windowMs / 1e3,
        Lt = [`${Math.round(ht)}s: ${tt.drawn} drawn (${(tt.drawn/ht).toFixed(1)}/s), ${tt.paced} paced, ${tt.frames-tt.drawn-tt.paced} skipped`, `gap max ${Math.round(tt.gapMaxMs)} ms, ${tt.longGaps} over 50 ms`, `render cpu ${tt.drawn?(tt.renderUs/tt.drawn/1e3).toFixed(2):"-"} ms mean, ${(tt.renderUsMax/1e3).toFixed(1)} max`];
      null !== pt.gpu && Lt.push(`gpu ${pt.gpu.timed?(pt.gpu.us/pt.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${pt.gpu.timed} timed`);
      const Rt = pt.census;
      Lt.push(null === Rt ? "draws none yet" : `draws ${(0,Gt.c)(Rt)} (terrain ${Rt.terrainOpaque}+${Rt.terrainTransparent}, pack ${Rt.terrainPack}, meshes ${Rt.regular+Rt.thin+Rt.line+Rt.text} (${Rt.text} text, ${Rt.thin} thin, ${Rt.line} line), sky ${Rt.earthSky+Rt.skyMeshes}, particles ${Rt.particles})`), null !== Rt && Rt.ringCopiesMax > 0 && Lt.push(`frame rings ${Rt.ringCopiesMax} copies max, ${Rt.ringBusyWrites} busy writes so far`);
      const At = null !== Rt && null !== pt.censusBefore ? function(tt, pt, ht) {
        const Lt = ht => pt[ht] - tt[ht] >>> 0,
          Rt = Lt("glCalls");
        if (ht <= 0 || 0 === Rt || Rt >= lt) return null;
        let At = Rt;
        const bt = [];
        for (const [Ut, Gt, et] of jt) {
          const tt = Lt(Ut),
            pt = void 0 === et ? 0 : Lt(et);
          if (At -= tt, At < 0 || pt >= lt) return null;
          bt.push(`${Gt} ${Mt(tt,ht)}${void 0===et?"":` of ${Ct(pt,ht)}`}`)
        }
        return `gl calls ${Mt(Rt,ht)} a drawn frame (${bt.join(", ")}, other ${Mt(At,ht)})`
      }(pt.censusBefore, Rt, tt.drawn) : null;
      null !== At && Lt.push(At);
      const bt = null === pt.gpuBytesBefore ? "" : ` (${pt.gpuBytes>=pt.gpuBytesBefore?"+":"-"}${Dt(Math.abs(pt.gpuBytes-pt.gpuBytesBefore))})`;
      return Lt.push(`gpu mem ${Dt(pt.gpuBytes)} MiB${bt}`), Lt.push(`pending ${pt.pending}`, "terrain " + (pt.terrainDrawn ? "drawn" : "not drawn yet")), pt.eventsUnlogged > 0 && Lt.push(`${pt.eventsUnlogged} events unlogged`), Lt.join("; ")
    }
    class st {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(tt) {
        return this.logged >= 20 || this.seen.has(tt) ? (this.unlogged++, null) : (this.seen.add(tt), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${tt}` : tt)
      }
      takeUnlogged() {
        const tt = this.unlogged;
        return this.unlogged = 0, tt
      }
    }

    function dt(tt) {
      (0, rt.j)("renderlite", tt)
    }
    class Wt {
      constructor(tt) {
        this.frames = new Bt, this.slowFrames = new Yt, this.decodeLines = 0, this.events = new st, this.programLines = new ot, this.compileSummary = new qt("webgpu compiles"), this.hidden = new Kt.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = tt => {
          const pt = this.decodeLines < 20 ? function(tt) {
            var pt;
            const ht = tt.returnedMs - tt.startMs;
            return ht < 20 && tt.width * tt.height * 4 < 1048576 ? null : `image decode ${null===tt.url?"bytes":null!==(pt=tt.url.split("?")[0].split("/").pop())&&void 0!==pt?pt:tt.url} ${tt.width}x${tt.height} (${Math.round(tt.bytes/1024)} KB PNG) +${Math.round(tt.startMs)}: call ${(0,Qt.c)(ht)} ms, bitmap ${(0,Qt.c)(tt.resolvedMs-tt.returnedMs)} ms after`
          }(tt) : null;
          null !== pt && (this.decodeLines++, dt(pt))
        }, this.visibilityChanged = () => {
          const tt = performance.now();
          this.hidden.changed(tt), this.slowFrames.visibilityChanged(), this.restartWindow(tt)
        }, this.Pm = () => {
          var tt, pt;
          const ht = this.session,
            Rt = (0, mt.k)(),
            At = performance.now();
          var bt;
          if (this.logLinks(At), this.logGrid(), null === ht || ht.isStopped || !0 !== (null === Rt || void 0 === Rt ? void 0 : Rt.isCoreRunning)) return null === (bt = window.bloxdRenderDebug) || void 0 === bt || delete bt.meshMaterials, void this.restartWindow(At);
          if (document.hidden) return;
          if (At - this.windowStart < 2500) return;
          if (! function(tt) {
              return tt < 12 || (tt - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const et = ht.headerWord(Ut.K.GpuTimed),
            Tt = ht.headerWord(Ut.K.GpuFrameUs),
            Ot = this.sampled === ht ? {
              timed: et - this.gpuTimed >>> 0,
              us: Tt - this.gpuUs >>> 0
            } : null,
            rt = (0, Gt.g)(Rt.api),
            ft = this.sampled === ht ? this.censusAtStart : null;
          this.censusAtStart = rt, this.sampled = ht, this.gpuTimed = et, this.gpuUs = Tt;
          const Kt = null !== (tt = null === (pt = (0, kt.U)((0, Lt.y)())) || void 0 === pt ? void 0 : pt.Nbt()) && void 0 !== tt ? tt : 0;
          dt(Xt(this.frames.take(), {
            windowMs: At - this.windowStart,
            gpu: Ot,
            census: rt,
            censusBefore: ft,
            gpuBytes: Kt,
            gpuBytesBefore: this.gpuBytes,
            pending: ht.headerWord(Ut.K.RenderPending),
            terrainDrawn: 0 !== (ht.headerWord(Ut.K.LoadSteps) & Ut.Z.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const it = window.bloxdRenderDebug;
          void 0 !== (null === it || void 0 === it ? void 0 : it.meshMaterials) && (dt(`mesh materials ${it.meshMaterials}`), delete it.meshMaterials), this.gpuBytes = Kt, this.windowStart = At
        }, this.webGpu = "webgpu" === (null === tt || void 0 === tt ? void 0 : tt.backend), dt(`${(0,It.e)(tt)}; client ${Rt.p.client} (${Rt.p.reason})`), setInterval(this.Pm, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Ot.s)(this.decoded)
      }
      frame(tt, pt, ht) {
        const Lt = performance.now();
        var Rt;
        this.session !== tt && (null === (Rt = window.bloxdRenderDebug) || void 0 === Rt || delete Rt.meshMaterials, this.slowFrames.restart());
        this.session = tt;
        const At = tt.headerWord(Ut.K.RenderUs);
        this.frames.frame(ht.coreStartMs, pt, "drawn" === pt ? At : 0);
        const bt = this.slowFrames.frame({
          ...ht,
          coreReturnedMs: tt.coreReturnedMs,
          coreEndMs: Lt,
          tickUs: tt.headerWord(Ut.K.TickUs),
          renderUs: At,
          ticks: tt.headerWord(Ut.K.TicksRun),
          kind: pt
        }, {
          hidden: document.hidden,
          hiddenMs: this.hidden.totals(Lt).hiddenMs
        });
        null !== bt && dt(bt)
      }
      coreErrors(tt) {
        for (const {
            code: Lt,
            detail: Rt
          }
          of tt) {
          var pt, ht;
          if (Lt >= Ut.m.RenderDeviceLost && Lt <= Ut.m.RenderSerialLinks) this.event(`render error ${(0,et.Zd)(Lt)}${null!==(pt=null===(ht=(0,Tt.b)(Lt,Rt))||void 0===ht?void 0:ht.words)&&void 0!==pt?pt:""} (detail ${Rt})`)
        }
      }
      reload(tt, pt, ht, Lt) {
        this.censusAtStart = null, this.event(`render reload: ${tt?"webgpu":"gl"} ${ht}, losses ${pt}${void 0===Lt?"":`: ${Lt}`}`)
      }
      glContextLost(tt, pt, ht) {
        const Lt = null === pt || void 0 === pt ? void 0 : pt.split(" "),
          Rt = 3 === (null === Lt || void 0 === Lt ? void 0 : Lt.length) ? `vertex arrays ${Lt[0]}, keyed draws peak ${Lt[1]} (sweep floor ${Lt[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${tt?"in game":"at home"}: ${Rt}, render distance ${null!==ht&&void 0!==ht?ht:"none"}`)
      }
      playable(tt) {
        dt(function(tt) {
          let {
            at: pt,
            sinceBoundMs: ht,
            rendererBound: Lt,
            shownBy: Rt
          } = tt;
          return `first view playable at ${pt} ms, ${null===ht?"player never bound":`${Math.round(ht)} ms since the player was bound`}, ${null!==Rt?`by the ${Rt.backstop} backstop, ${Rt.cause}`:Lt?"drawn whole":"no renderer"}`
        }(tt))
      }
      crashed(tt) {
        let {
          site: pt,
          error: ht,
          header: Lt
        } = tt;
        const Rt = null !== Lt && 0 !== Lt.lastError ? `, last error ${(0,et.Zd)(Lt.lastError)} (detail ${Lt.lastErrorDetail})` : "",
          At = ht instanceof Error ? `${ht.name}: ${ht.message}` : null === ht || void 0 === ht ? "" : String(ht);
        this.event(`core stopped at ${pt}${Rt}${At&&`: ${At}`}`)
      }
      event(tt) {
        const pt = this.events.admit(tt);
        null !== pt && dt(pt)
      }
      restartWindow(tt) {
        this.frames.restart(), this.windowStart = tt;
        const pt = this.session,
          ht = (0, mt.k)();
        this.censusAtStart = null === pt || pt.isStopped || !0 !== (null === ht || void 0 === ht ? void 0 : ht.isCoreRunning) ? null : (0, Gt.g)(ht.api), null === pt || pt.isStopped ? this.sampled = null : (this.sampled = pt, this.gpuTimed = pt.headerWord(Ut.K.GpuTimed), this.gpuUs = pt.headerWord(Ut.K.GpuFrameUs))
      }
      logLinks(tt) {
        const pt = window.bloxdRenderDebug;
        for (const Rt of this.programLines.failures(null === pt || void 0 === pt ? void 0 : pt.linkFailures)) this.event(Rt);
        for (const Rt of this.programLines.linkLines(null === pt || void 0 === pt ? void 0 : pt.linkLines)) dt(Rt);
        const ht = this.programLines.heldAtBackstop(null === pt || void 0 === pt ? void 0 : pt.heldAtBackstop);
        null !== ht && dt(ht);
        for (const Rt of this.programLines.summaryLines(null === pt || void 0 === pt ? void 0 : pt.links, null === pt || void 0 === pt ? void 0 : pt.programUse, tt, this.hidden.totals(tt))) dt(Rt);
        const Lt = this.compileSummary.line(null === pt || void 0 === pt ? void 0 : pt.compiles, tt);
        if (null !== Lt && dt(Lt), void 0 !== (null === pt || void 0 === pt ? void 0 : pt.prejoin) && pt.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = pt.prejoin;
          const tt = (0, At.k)();
          dt(`prejoin ${pt.prejoin}${null===tt?"":`; ${tt}`}`)
        }
        void 0 !== (null === pt || void 0 === pt ? void 0 : pt.underwaterPrewarm) && pt.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = pt.underwaterPrewarm, dt(`underwater ${pt.underwaterPrewarm}`))
      }
      logGrid() {
        var tt;
        const pt = null === (tt = window.bloxdRenderDebug) || void 0 === tt ? void 0 : tt.gridFaces;
        this.gridLogged || void 0 === pt || (this.gridLogged = !0, dt(`gl1 grid ${pt}`))
      }
      logRenderer() {
        var tt, pt;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const ht = window.bloxdRenderDebug,
          Lt = (0, bt.x)(),
          Rt = void 0 === (null === ht || void 0 === ht ? void 0 : ht.parallelCompile) ? "" : `; parallel compile ${ht.parallelCompile}`;
        dt(`renderer gl ${Lt?`${Lt.vendor} / ${Lt.renderer}`:"(not read)"}; terrain fetch ${null!==(tt=null===ht||void 0===ht?void 0:ht.fetch)&&void 0!==tt?tt:"(not noted)"}${Rt}`), dt(`renderer caps ${null!==(pt=null===ht||void 0===ht?void 0:ht.caps)&&void 0!==pt?pt:"(not noted)"}`), (0, At.g)(this.webGpu) && dt("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let ut = null;

    function Pt(tt) {
      return (0, ft.f)(), ut ??= new Wt(tt), ut
    }
  },
  6993: (tt, pt, ht) => {
    function Lt(tt) {
      if (null === tt) return "backend: none picked (no renderer build)";
      const pt = tt.adapter ? `${tt.adapter.vendor}/${tt.adapter.architecture}` : "none";
      return `backend ${tt.backend}: reason ${tt.reason}, source ${tt.source}, adapter ${pt}`
    }
    ht.d(pt, {
      e: () => Lt
    })
  },
  37254: (tt, pt, ht) => {
    function Lt(tt) {
      return `hidden ${tt.changes} changes, ${Math.round(tt.hiddenMs)} ms`
    }
    ht.d(pt, {
      e: () => Rt,
      f: () => Lt
    });
    class Rt {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(tt) {
        this.changes++, document.hidden ? this.hiddenSinceMs = tt : this.hiddenSinceMs >= 0 && (this.hiddenMs += tt - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(tt) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? tt - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  45692: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      g: () => At,
      h: () => Ut
    });
    var Lt = ht(45426),
      Rt = ht(40094);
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

    function At(tt) {
      if (tt.queries.drawCensus() < Lt.Ob.BYTES) return null;
      const pt = tt.memoryData(tt.scratch(), Lt.Ob.BYTES, 4, "the draw census");
      return null === pt ? null : {
        terrainOpaque: Lt.Ob.terrainOpaque(pt, 0),
        terrainTransparent: Lt.Ob.terrainTransparent(pt, 0),
        terrainPack: Lt.Ob.terrainPack(pt, 0),
        earthSky: Lt.Ob.earthSky(pt, 0),
        skyMeshes: Lt.Ob.skyMeshes(pt, 0),
        regular: Lt.Ob.regular(pt, 0),
        thin: Lt.Ob.thin(pt, 0),
        line: Lt.Ob.line(pt, 0),
        text: Lt.Ob.text(pt, 0),
        particles: Lt.Ob.particles(pt, 0),
        terrainParts: Lt.Ob.terrainParts(pt, 0),
        terrainCompiling: Lt.Ob.terrainCompiling(pt, 0),
        ringCopiesMax: Lt.Ob.ringCopiesMax(pt, 0),
        ringBusyWrites: Lt.Ob.ringBusyWrites(pt, 0),
        glCalls: Lt.Ob.glCalls(pt, 0),
        glDraws: Lt.Ob.glDraws(pt, 0),
        glBufferBinds: Lt.Ob.glBufferBinds(pt, 0),
        glRangeBinds: Lt.Ob.glRangeBinds(pt, 0),
        glAttributes: Lt.Ob.glAttributes(pt, 0),
        glUniforms: Lt.Ob.glUniforms(pt, 0),
        glBufferWrites: Lt.Ob.glBufferWrites(pt, 0),
        glBufferBytes: Lt.Ob.glBufferBytes(pt, 0),
        glTextureUploads: Lt.Ob.glTextureUploads(pt, 0),
        glTextureBytes: Lt.Ob.glTextureBytes(pt, 0),
        glPrograms: Lt.Ob.glPrograms(pt, 0),
        glTextureBinds: Lt.Ob.glTextureBinds(pt, 0)
      }
    }

    function bt(tt) {
      const {
        terrainOpaque: pt,
        terrainTransparent: ht,
        earthSky: Lt,
        skyMeshes: Rt,
        regular: At,
        thin: bt,
        line: Ut,
        text: Gt,
        particles: et
      } = tt;
      return pt + ht + Lt + Rt + At + bt + Ut + Gt + et
    }

    function Ut() {
      const tt = (0, Rt.k)();
      return !0 === (null === tt || void 0 === tt ? void 0 : tt.isCoreRunning) ? function(tt) {
        const pt = At(tt);
        if (null === pt) return [];
        const {
          terrainOpaque: ht,
          terrainTransparent: Lt,
          terrainPack: Rt,
          earthSky: Ut,
          skyMeshes: Gt,
          regular: et,
          thin: kt,
          line: mt,
          text: Tt,
          particles: Ot
        } = pt;
        return [{
          label: "Drawn",
          value: `${bt(pt)}`
        }, {
          label: "Terrain",
          value: `${ht} opaque / ${Lt} transparent (${Rt} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${et} / ${kt}`
        }, {
          label: "Text / Lines",
          value: `${Tt} / ${mt}`
        }, {
          label: "Sky / Particles",
          value: `${Ut+Gt} / ${Ot}`
        }]
      }(tt.api) : []
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);