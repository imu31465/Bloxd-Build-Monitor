export const id = 65;
export const ids = [65];
export const modules = {
  54363: (TT, wT, NT) => {
    NT.d(wT, {
      startRenderLite: () => KT
    });
    var dT = NT(3207),
      yT = NT(2341),
      rT = NT(5553),
      xT = NT(786),
      YT = NT(7252),
      GT = NT(42208),
      oT = NT(7249),
      VT = NT(39746),
      hT = NT(39907),
      mT = NT(39846),
      WT = NT(42081),
      BT = NT(1608);
    var FT = NT(6457),
      RT = NT(37169);
    const ST = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class AT {
      constructor(TT) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = TT
      }
      line(TT, wT) {
        const NT = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === TT || TT === this.noted || wT - this.atMs < NT ? null : (this.noted = TT, this.lines++, this.atMs = wT, `${this.label}: ${TT}`)
      }
    }
    class DT {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new AT("gl links"), this.programUse = new AT("gl programs")
      }
      linkLines(TT) {
        if (!TT) return [];
        const [wT, ...NT] = TT.split("\n"), dT = Number(wT), yT = dT - this.linkLinesLogged, rT = NT.slice(Math.max(0, -yT));
        return this.linkLinesLogged = dT + NT.length, yT > 0 ? [`gl link lines: ${yT} not logged`, ...rT] : rT
      }
      failures(TT) {
        const wT = TT ? TT.split(" ") : [],
          NT = wT.slice(this.failuresLogged).map((TT => {
            var wT;
            const [NT, dT] = TT.split(":"), yT = null !== (wT = ST.get(NT.slice(-1))) && void 0 !== wT ? wT : "";
            return `gl link failed: program row ${parseInt(NT)}${yT}, read ${dT} ms after issue`
          }));
        return this.failuresLogged = wT.length, NT
      }
      heldAtBackstop(TT) {
        return this.heldLogged || void 0 === TT ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${TT}`)
      }
      summaryLines(TT, wT, NT, dT) {
        const yT = this.links.line(TT, NT);
        return [yT && `${yT}; tab ${(0,RT.e)(dT)}`, this.programUse.line(wT, NT)].filter((TT => null !== TT))
      }
    }
    var MT = NT(7091),
      uT = NT(11539);
    class fT {
      constructor() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.hiddenAtFirstMs = 0, this.afterVisibility = !1
      }
      restart() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.afterVisibility = !1
      }
      visibilityChanged() {
        this.lastEndMs = -1, this.afterVisibility = this.firstMs >= 0
      }
      frame(TT, wT) {
        let NT;
        this.firstMs < 0 && (this.firstMs = TT.enteredMs, this.hiddenAtFirstMs = wT.hiddenMs), TT.nested ? NT = "nested" : (NT = this.lastEndMs >= 0 ? TT.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first", this.lastEndMs = TT.coreEndMs, this.afterVisibility = !1);
        const dT = TT.enteredMs - this.firstMs - (wT.hiddenMs - this.hiddenAtFirstMs);
        if (wT.hidden || dT > 6e4 || this.lines >= 30) return null;
        if (TT.coreEndMs - TT.enteredMs < 100 && ("number" !== typeof NT || NT < 150)) return null;
        this.lines++;
        const yT = function(TT, wT) {
          const NT = TT.coreReturnedMs - TT.coreStartMs,
            dT = TT.tickUs / 1e3,
            yT = TT.renderUs / 1e3,
            rT = "first" === wT ? "the first frame" : "visibility" === wT ? "the first frame since the tab was hidden or shown" : "nested" === wT ? "inside another frame's call" : `${(0,uT.d)(wT)} ms since the last frame's call${TT.skippedAnimationFrames>0?` (${TT.skippedAnimationFrames} animation frames skipped)`:""}`;
          return `slow frame +${Math.round(TT.enteredMs)} (${TT.raf?"animation frame":"event's frame"}, ${TT.kind}): ${rT}; feeds ${(0,uT.d)(TT.coreStartMs-TT.enteredMs)} ms, core ${(0,uT.d)(NT)} ms (before ticks ${(0,uT.d)(Math.max(0,NT-dT-yT))}, ${TT.ticks} ticks ${(0,uT.d)(dT)}, render ${(0,uT.d)(yT)}), events ${(0,uT.d)(TT.coreEndMs-TT.coreReturnedMs)} ms`
        }(TT, NT);
        return 30 === this.lines ? `${yT}; later slow frames unlogged` : yT
      }
    }
    class kT {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(TT, wT, NT) {
        if ("none" !== wT && (this.frames++, "paced" === wT && this.paced++, "drawn" === wT)) {
          if (this.drawn++, this.renderUs += NT, this.renderUsMax = Math.max(this.renderUsMax, NT), null !== this.lastDrawnMs) {
            const wT = TT - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, wT), wT >= 50 && this.longGaps++
          }
          this.lastDrawnMs = TT
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const TT = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, TT
      }
    }

    function XT(TT) {
      return (TT / 1048576).toFixed(1)
    }

    function UT(TT, wT) {
      const NT = TT / wT;
      return NT >= 10 ? `${Math.round(NT)}` : NT.toFixed(1).replace(/\.0$/, "")
    }

    function lT(TT, wT) {
      return `${(TT/wT/1024).toFixed(1)} KiB`
    }
    const bT = [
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
      gT = 2 ** 31;

    function eT(TT, wT) {
      const NT = wT.windowMs / 1e3,
        dT = [`${Math.round(NT)}s: ${TT.drawn} drawn (${(TT.drawn/NT).toFixed(1)}/s), ${TT.paced} paced, ${TT.frames-TT.drawn-TT.paced} skipped`, `gap max ${Math.round(TT.gapMaxMs)} ms, ${TT.longGaps} over 50 ms`, `render cpu ${TT.drawn?(TT.renderUs/TT.drawn/1e3).toFixed(2):"-"} ms mean, ${(TT.renderUsMax/1e3).toFixed(1)} max`];
      null !== wT.gpu && dT.push(`gpu ${wT.gpu.timed?(wT.gpu.us/wT.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${wT.gpu.timed} timed`);
      const yT = wT.census;
      dT.push(null === yT ? "draws none yet" : `draws ${(0,GT.e)(yT)} (terrain ${yT.terrainOpaque}+${yT.terrainTransparent}, pack ${yT.terrainPack}, meshes ${yT.regular+yT.thin+yT.line+yT.text} (${yT.text} text, ${yT.thin} thin, ${yT.line} line), sky ${yT.earthSky+yT.skyMeshes}, particles ${yT.particles})`), null !== yT && yT.ringCopiesMax > 0 && dT.push(`frame rings ${yT.ringCopiesMax} copies max, ${yT.ringBusyWrites} busy writes so far`);
      const rT = null !== yT && null !== wT.censusBefore ? function(TT, wT, NT) {
        const dT = NT => wT[NT] - TT[NT] >>> 0,
          yT = dT("glCalls");
        if (NT <= 0 || 0 === yT || yT >= gT) return null;
        let rT = yT;
        const xT = [];
        for (const [YT, GT, oT] of bT) {
          const TT = dT(YT),
            wT = void 0 === oT ? 0 : dT(oT);
          if (rT -= TT, rT < 0 || wT >= gT) return null;
          xT.push(`${GT} ${UT(TT,NT)}${void 0===oT?"":` of ${lT(wT,NT)}`}`)
        }
        return `gl calls ${UT(yT,NT)} a drawn frame (${xT.join(", ")}, other ${UT(rT,NT)})`
      }(wT.censusBefore, yT, TT.drawn) : null;
      null !== rT && dT.push(rT);
      const xT = null === wT.gpuBytesBefore ? "" : ` (${wT.gpuBytes>=wT.gpuBytesBefore?"+":"-"}${XT(Math.abs(wT.gpuBytes-wT.gpuBytesBefore))})`;
      return dT.push(`gpu mem ${XT(wT.gpuBytes)} MiB${xT}`), dT.push(`pending ${wT.pending}`, "terrain " + (wT.terrainDrawn ? "drawn" : "not drawn yet")), wT.eventsUnlogged > 0 && dT.push(`${wT.eventsUnlogged} events unlogged`), dT.join("; ")
    }
    class LT {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(TT) {
        return this.logged >= 20 || this.seen.has(TT) ? (this.unlogged++, null) : (this.seen.add(TT), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${TT}` : TT)
      }
      takeUnlogged() {
        const TT = this.unlogged;
        return this.unlogged = 0, TT
      }
    }

    function ET(TT) {
      (0, BT.h)("renderlite", TT)
    }
    class iT {
      constructor(TT) {
        this.frames = new kT, this.slowFrames = new fT, this.decodeLines = 0, this.events = new LT, this.programLines = new DT, this.compileSummary = new AT("webgpu compiles"), this.hidden = new RT.c, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = TT => {
          const wT = this.decodeLines < 20 ? function(TT) {
            var wT;
            const NT = TT.returnedMs - TT.startMs;
            return NT < 20 && TT.width * TT.height * 4 < 1048576 ? null : `image decode ${null===TT.url?"bytes":null!==(wT=TT.url.split("?")[0].split("/").pop())&&void 0!==wT?wT:TT.url} ${TT.width}x${TT.height} (${Math.round(TT.bytes/1024)} KB PNG) +${Math.round(TT.startMs)}: call ${(0,uT.d)(NT)} ms, bitmap ${(0,uT.d)(TT.resolvedMs-TT.returnedMs)} ms after`
          }(TT) : null;
          null !== wT && (this.decodeLines++, ET(wT))
        }, this.visibilityChanged = () => {
          const TT = performance.now();
          this.hidden.changed(TT), this.slowFrames.visibilityChanged(), this.restartWindow(TT)
        }, this.wm = () => {
          var TT, wT;
          const NT = this.session,
            yT = (0, hT.k)(),
            rT = performance.now();
          var xT;
          if (this.logLinks(rT), this.logGrid(), null === NT || NT.isStopped || !0 !== (null === yT || void 0 === yT ? void 0 : yT.isCoreRunning)) return null === (xT = window.bloxdRenderDebug) || void 0 === xT || delete xT.meshMaterials, void this.restartWindow(rT);
          if (document.hidden) return;
          if (rT - this.windowStart < 2500) return;
          if (! function(TT) {
              return TT < 12 || (TT - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const oT = NT.headerWord(YT.O.GpuTimed),
            mT = NT.headerWord(YT.O.GpuFrameUs),
            WT = this.sampled === NT ? {
              timed: oT - this.gpuTimed >>> 0,
              us: mT - this.gpuUs >>> 0
            } : null,
            BT = (0, GT.g)(yT.api),
            FT = this.sampled === NT ? this.censusAtStart : null;
          this.censusAtStart = BT, this.sampled = NT, this.gpuTimed = oT, this.gpuUs = mT;
          const RT = null !== (TT = null === (wT = (0, VT.eb)((0, dT.B)())) || void 0 === wT ? void 0 : wT.M_()) && void 0 !== TT ? TT : 0;
          ET(eT(this.frames.take(), {
            windowMs: rT - this.windowStart,
            gpu: WT,
            census: BT,
            censusBefore: FT,
            gpuBytes: RT,
            gpuBytesBefore: this.gpuBytes,
            pending: NT.headerWord(YT.O.RenderPending),
            terrainDrawn: 0 !== (NT.headerWord(YT.O.LoadSteps) & YT.ab.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const ST = window.bloxdRenderDebug;
          void 0 !== (null === ST || void 0 === ST ? void 0 : ST.meshMaterials) && (ET(`mesh materials ${ST.meshMaterials}`), delete ST.meshMaterials), this.gpuBytes = RT, this.windowStart = rT
        }, this.webGpu = "webgpu" === (null === TT || void 0 === TT ? void 0 : TT.backend), ET(`${(0,MT.b)(TT)}; client ${yT.r.client} (${yT.r.reason})`), setInterval(this.wm, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, WT.j)(this.decoded)
      }
      frame(TT, wT, NT) {
        const dT = performance.now();
        var yT;
        this.session !== TT && (null === (yT = window.bloxdRenderDebug) || void 0 === yT || delete yT.meshMaterials, this.slowFrames.restart());
        this.session = TT;
        const rT = TT.headerWord(YT.O.RenderUs);
        this.frames.frame(NT.coreStartMs, wT, "drawn" === wT ? rT : 0);
        const xT = this.slowFrames.frame({
          ...NT,
          coreReturnedMs: TT.coreReturnedMs,
          coreEndMs: dT,
          tickUs: TT.headerWord(YT.O.TickUs),
          renderUs: rT,
          ticks: TT.headerWord(YT.O.TicksRun),
          kind: wT
        }, {
          hidden: document.hidden,
          hiddenMs: this.hidden.totals(dT).hiddenMs
        });
        null !== xT && ET(xT)
      }
      coreErrors(TT) {
        for (const {
            code: dT,
            detail: yT
          }
          of TT) {
          var wT, NT;
          if (dT >= YT.q.RenderDeviceLost && dT <= YT.q.RenderSerialLinks) this.event(`render error ${(0,oT.pe)(dT)}${null!==(wT=null===(NT=(0,mT.e)(dT,yT))||void 0===NT?void 0:NT.words)&&void 0!==wT?wT:""} (detail ${yT})`)
        }
      }
      reload(TT, wT, NT, dT) {
        this.censusAtStart = null, this.event(`render reload: ${TT?"webgpu":"gl"} ${NT}, losses ${wT}${void 0===dT?"":`: ${dT}`}`)
      }
      glContextLost(TT, wT, NT) {
        const dT = null === wT || void 0 === wT ? void 0 : wT.split(" "),
          yT = 3 === (null === dT || void 0 === dT ? void 0 : dT.length) ? `vertex arrays ${dT[0]}, keyed draws peak ${dT[1]} (sweep floor ${dT[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${TT?"in game":"at home"}: ${yT}, render distance ${null!==NT&&void 0!==NT?NT:"none"}`)
      }
      playable(TT) {
        ET(function(TT) {
          let {
            at: wT,
            sinceBoundMs: NT,
            rendererBound: dT,
            shownBy: yT
          } = TT;
          return `first view playable at ${wT} ms, ${null===NT?"player never bound":`${Math.round(NT)} ms since the player was bound`}, ${null!==yT?`by the ${yT.backstop} backstop, ${yT.cause}`:dT?"drawn whole":"no renderer"}`
        }(TT))
      }
      crashed(TT) {
        let {
          site: wT,
          error: NT,
          header: dT
        } = TT;
        const yT = null !== dT && 0 !== dT.lastError ? `, last error ${(0,oT.pe)(dT.lastError)} (detail ${dT.lastErrorDetail})` : "",
          rT = NT instanceof Error ? `${NT.name}: ${NT.message}` : null === NT || void 0 === NT ? "" : String(NT);
        this.event(`core stopped at ${wT}${yT}${rT&&`: ${rT}`}`)
      }
      event(TT) {
        const wT = this.events.admit(TT);
        null !== wT && ET(wT)
      }
      restartWindow(TT) {
        this.frames.restart(), this.windowStart = TT;
        const wT = this.session,
          NT = (0, hT.k)();
        this.censusAtStart = null === wT || wT.isStopped || !0 !== (null === NT || void 0 === NT ? void 0 : NT.isCoreRunning) ? null : (0, GT.g)(NT.api), null === wT || wT.isStopped ? this.sampled = null : (this.sampled = wT, this.gpuTimed = wT.headerWord(YT.O.GpuTimed), this.gpuUs = wT.headerWord(YT.O.GpuFrameUs))
      }
      logLinks(TT) {
        const wT = window.bloxdRenderDebug;
        for (const yT of this.programLines.failures(null === wT || void 0 === wT ? void 0 : wT.linkFailures)) this.event(yT);
        for (const yT of this.programLines.linkLines(null === wT || void 0 === wT ? void 0 : wT.linkLines)) ET(yT);
        const NT = this.programLines.heldAtBackstop(null === wT || void 0 === wT ? void 0 : wT.heldAtBackstop);
        null !== NT && ET(NT);
        for (const yT of this.programLines.summaryLines(null === wT || void 0 === wT ? void 0 : wT.links, null === wT || void 0 === wT ? void 0 : wT.programUse, TT, this.hidden.totals(TT))) ET(yT);
        const dT = this.compileSummary.line(null === wT || void 0 === wT ? void 0 : wT.compiles, TT);
        if (null !== dT && ET(dT), void 0 !== (null === wT || void 0 === wT ? void 0 : wT.prejoin) && wT.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = wT.prejoin;
          const TT = (0, rT.f)();
          ET(`prejoin ${wT.prejoin}${null===TT?"":`; ${TT}`}`)
        }
        void 0 !== (null === wT || void 0 === wT ? void 0 : wT.underwaterPrewarm) && wT.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = wT.underwaterPrewarm, ET(`underwater ${wT.underwaterPrewarm}`))
      }
      logGrid() {
        var TT;
        const wT = null === (TT = window.bloxdRenderDebug) || void 0 === TT ? void 0 : TT.gridFaces;
        this.gridLogged || void 0 === wT || (this.gridLogged = !0, ET(`gl1 grid ${wT}`))
      }
      logRenderer() {
        var TT, wT;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const NT = window.bloxdRenderDebug,
          dT = (0, xT.z)(),
          yT = void 0 === (null === NT || void 0 === NT ? void 0 : NT.parallelCompile) ? "" : `; parallel compile ${NT.parallelCompile}`;
        ET(`renderer gl ${dT?`${dT.vendor} / ${dT.renderer}`:"(not read)"}; terrain fetch ${null!==(TT=null===NT||void 0===NT?void 0:NT.fetch)&&void 0!==TT?TT:"(not noted)"}${yT}`), ET(`renderer caps ${null!==(wT=null===NT||void 0===NT?void 0:NT.caps)&&void 0!==wT?wT:"(not noted)"}`), (0, rT.e)(this.webGpu) && ET("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let cT = null;

    function KT(TT) {
      return (0, FT.g)(), cT ??= new iT(TT), cT
    }
  },
  7091: (TT, wT, NT) => {
    function dT(TT) {
      if (null === TT) return "backend: none picked (no renderer build)";
      const wT = TT.adapter ? `${TT.adapter.vendor}/${TT.adapter.architecture}` : "none";
      return `backend ${TT.backend}: reason ${TT.reason}, source ${TT.source}, adapter ${wT}`
    }
    NT.d(wT, {
      b: () => dT
    })
  },
  37169: (TT, wT, NT) => {
    function dT(TT) {
      return `hidden ${TT.changes} changes, ${Math.round(TT.hiddenMs)} ms`
    }
    NT.d(wT, {
      c: () => yT,
      e: () => dT
    });
    class yT {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(TT) {
        this.changes++, document.hidden ? this.hiddenSinceMs = TT : this.hiddenSinceMs >= 0 && (this.hiddenMs += TT - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(TT) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? TT - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  42208: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      g: () => rT,
      j: () => YT
    });
    var dT = NT(41830),
      yT = NT(39907);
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

    function rT(TT) {
      if (TT.queries.drawCensus() < dT.yb.BYTES) return null;
      const wT = TT.memoryData(TT.scratch(), dT.yb.BYTES, 4, "the draw census");
      return null === wT ? null : {
        terrainOpaque: dT.yb.terrainOpaque(wT, 0),
        terrainTransparent: dT.yb.terrainTransparent(wT, 0),
        terrainPack: dT.yb.terrainPack(wT, 0),
        earthSky: dT.yb.earthSky(wT, 0),
        skyMeshes: dT.yb.skyMeshes(wT, 0),
        regular: dT.yb.regular(wT, 0),
        thin: dT.yb.thin(wT, 0),
        line: dT.yb.line(wT, 0),
        text: dT.yb.text(wT, 0),
        particles: dT.yb.particles(wT, 0),
        terrainParts: dT.yb.terrainParts(wT, 0),
        terrainCompiling: dT.yb.terrainCompiling(wT, 0),
        ringCopiesMax: dT.yb.ringCopiesMax(wT, 0),
        ringBusyWrites: dT.yb.ringBusyWrites(wT, 0),
        glCalls: dT.yb.glCalls(wT, 0),
        glDraws: dT.yb.glDraws(wT, 0),
        glBufferBinds: dT.yb.glBufferBinds(wT, 0),
        glRangeBinds: dT.yb.glRangeBinds(wT, 0),
        glAttributes: dT.yb.glAttributes(wT, 0),
        glUniforms: dT.yb.glUniforms(wT, 0),
        glBufferWrites: dT.yb.glBufferWrites(wT, 0),
        glBufferBytes: dT.yb.glBufferBytes(wT, 0),
        glTextureUploads: dT.yb.glTextureUploads(wT, 0),
        glTextureBytes: dT.yb.glTextureBytes(wT, 0),
        glPrograms: dT.yb.glPrograms(wT, 0),
        glTextureBinds: dT.yb.glTextureBinds(wT, 0)
      }
    }

    function xT(TT) {
      const {
        terrainOpaque: wT,
        terrainTransparent: NT,
        earthSky: dT,
        skyMeshes: yT,
        regular: rT,
        thin: xT,
        line: YT,
        text: GT,
        particles: oT
      } = TT;
      return wT + NT + dT + yT + rT + xT + YT + GT + oT
    }

    function YT() {
      const TT = (0, yT.k)();
      return !0 === (null === TT || void 0 === TT ? void 0 : TT.isCoreRunning) ? function(TT) {
        const wT = rT(TT);
        if (null === wT) return [];
        const {
          terrainOpaque: NT,
          terrainTransparent: dT,
          terrainPack: yT,
          earthSky: YT,
          skyMeshes: GT,
          regular: oT,
          thin: VT,
          line: hT,
          text: mT,
          particles: WT
        } = wT;
        return [{
          label: "Drawn",
          value: `${xT(wT)}`
        }, {
          label: "Terrain",
          value: `${NT} opaque / ${dT} transparent (${yT} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${oT} / ${VT}`
        }, {
          label: "Text / Lines",
          value: `${mT} / ${hT}`
        }, {
          label: "Sky / Particles",
          value: `${YT+GT} / ${WT}`
        }]
      }(TT.api) : []
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);