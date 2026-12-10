export const id = 64;
export const ids = [64];
export const modules = {
  58814: (NN, nN, eN) => {
    eN.d(nN, {
      startRenderLite: () => DN
    });
    var tN = eN(3143),
      ON = eN(1060),
      VN = eN(5464),
      uN = eN(812),
      KN = eN(7217),
      HN = eN(45607),
      FN = eN(7215),
      fN = eN(39927),
      rN = eN(40084),
      dN = eN(40017),
      LN = eN(45532),
      BN = eN(2892);
    var jN = eN(6466),
      TN = eN(37260);
    const hN = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class RN {
      constructor(NN) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = NN
      }
      line(NN, nN) {
        const eN = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === NN || NN === this.noted || nN - this.atMs < eN ? null : (this.noted = NN, this.lines++, this.atMs = nN, `${this.label}: ${NN}`)
      }
    }
    class XN {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new RN("gl links"), this.programUse = new RN("gl programs")
      }
      linkLines(NN) {
        if (!NN) return [];
        const [nN, ...eN] = NN.split("\n"), tN = Number(nN), ON = tN - this.linkLinesLogged, VN = eN.slice(Math.max(0, -ON));
        return this.linkLinesLogged = tN + eN.length, ON > 0 ? [`gl link lines: ${ON} not logged`, ...VN] : VN
      }
      failures(NN) {
        const nN = NN ? NN.split(" ") : [],
          eN = nN.slice(this.failuresLogged).map((NN => {
            var nN;
            const [eN, tN] = NN.split(":"), ON = null !== (nN = hN.get(eN.slice(-1))) && void 0 !== nN ? nN : "";
            return `gl link failed: program row ${parseInt(eN)}${ON}, read ${tN} ms after issue`
          }));
        return this.failuresLogged = nN.length, eN
      }
      heldAtBackstop(NN) {
        return this.heldLogged || void 0 === NN ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${NN}`)
      }
      summaryLines(NN, nN, eN, tN) {
        const ON = this.links.line(NN, eN);
        return [ON && `${ON}; tab ${(0,TN.c)(tN)}`, this.programUse.line(nN, eN)].filter((NN => null !== NN))
      }
    }
    var YN = eN(7041),
      gN = eN(11640);
    class JN {
      constructor() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.hiddenAtFirstMs = 0, this.afterVisibility = !1
      }
      restart() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.afterVisibility = !1
      }
      visibilityChanged() {
        this.lastEndMs = -1, this.afterVisibility = this.firstMs >= 0
      }
      frame(NN, nN) {
        let eN;
        this.firstMs < 0 && (this.firstMs = NN.enteredMs, this.hiddenAtFirstMs = nN.hiddenMs), NN.nested ? eN = "nested" : (eN = this.lastEndMs >= 0 ? NN.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first", this.lastEndMs = NN.coreEndMs, this.afterVisibility = !1);
        const tN = NN.enteredMs - this.firstMs - (nN.hiddenMs - this.hiddenAtFirstMs);
        if (nN.hidden || tN > 6e4 || this.lines >= 30) return null;
        if (NN.coreEndMs - NN.enteredMs < 100 && ("number" !== typeof eN || eN < 150)) return null;
        this.lines++;
        const ON = function(NN, nN) {
          const eN = NN.coreReturnedMs - NN.coreStartMs,
            tN = NN.tickUs / 1e3,
            ON = NN.renderUs / 1e3,
            VN = "first" === nN ? "the first frame" : "visibility" === nN ? "the first frame since the tab was hidden or shown" : "nested" === nN ? "inside another frame's call" : `${(0,gN.b)(nN)} ms since the last frame's call${NN.skippedAnimationFrames>0?` (${NN.skippedAnimationFrames} animation frames skipped)`:""}`;
          return `slow frame +${Math.round(NN.enteredMs)} (${NN.raf?"animation frame":"event's frame"}, ${NN.kind}): ${VN}; feeds ${(0,gN.b)(NN.coreStartMs-NN.enteredMs)} ms, core ${(0,gN.b)(eN)} ms (before ticks ${(0,gN.b)(Math.max(0,eN-tN-ON))}, ${NN.ticks} ticks ${(0,gN.b)(tN)}, render ${(0,gN.b)(ON)}), events ${(0,gN.b)(NN.coreEndMs-NN.coreReturnedMs)} ms`
        }(NN, eN);
        return 30 === this.lines ? `${ON}; later slow frames unlogged` : ON
      }
    }
    class iN {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(NN, nN, eN) {
        if ("none" !== nN && (this.frames++, "paced" === nN && this.paced++, "drawn" === nN)) {
          if (this.drawn++, this.renderUs += eN, this.renderUsMax = Math.max(this.renderUsMax, eN), null !== this.lastDrawnMs) {
            const nN = NN - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, nN), nN >= 50 && this.longGaps++
          }
          this.lastDrawnMs = NN
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const NN = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, NN
      }
    }

    function wN(NN) {
      return (NN / 1048576).toFixed(1)
    }

    function ZN(NN, nN) {
      const eN = NN / nN;
      return eN >= 10 ? `${Math.round(eN)}` : eN.toFixed(1).replace(/\.0$/, "")
    }

    function bN(NN, nN) {
      return `${(NN/nN/1024).toFixed(1)} KiB`
    }
    const GN = [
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
      sN = 2 ** 31;

    function cN(NN, nN) {
      const eN = nN.windowMs / 1e3,
        tN = [`${Math.round(eN)}s: ${NN.drawn} drawn (${(NN.drawn/eN).toFixed(1)}/s), ${NN.paced} paced, ${NN.frames-NN.drawn-NN.paced} skipped`, `gap max ${Math.round(NN.gapMaxMs)} ms, ${NN.longGaps} over 50 ms`, `render cpu ${NN.drawn?(NN.renderUs/NN.drawn/1e3).toFixed(2):"-"} ms mean, ${(NN.renderUsMax/1e3).toFixed(1)} max`];
      null !== nN.gpu && tN.push(`gpu ${nN.gpu.timed?(nN.gpu.us/nN.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${nN.gpu.timed} timed`);
      const ON = nN.census;
      tN.push(null === ON ? "draws none yet" : `draws ${(0,HN.c)(ON)} (terrain ${ON.terrainOpaque}+${ON.terrainTransparent}, pack ${ON.terrainPack}, meshes ${ON.regular+ON.thin+ON.line+ON.text} (${ON.text} text, ${ON.thin} thin, ${ON.line} line), sky ${ON.earthSky+ON.skyMeshes}, particles ${ON.particles})`), null !== ON && ON.ringCopiesMax > 0 && tN.push(`frame rings ${ON.ringCopiesMax} copies max, ${ON.ringBusyWrites} busy writes so far`);
      const VN = null !== ON && null !== nN.censusBefore ? function(NN, nN, eN) {
        const tN = eN => nN[eN] - NN[eN] >>> 0,
          ON = tN("glCalls");
        if (eN <= 0 || 0 === ON || ON >= sN) return null;
        let VN = ON;
        const uN = [];
        for (const [KN, HN, FN] of GN) {
          const NN = tN(KN),
            nN = void 0 === FN ? 0 : tN(FN);
          if (VN -= NN, VN < 0 || nN >= sN) return null;
          uN.push(`${HN} ${ZN(NN,eN)}${void 0===FN?"":` of ${bN(nN,eN)}`}`)
        }
        return `gl calls ${ZN(ON,eN)} a drawn frame (${uN.join(", ")}, other ${ZN(VN,eN)})`
      }(nN.censusBefore, ON, NN.drawn) : null;
      null !== VN && tN.push(VN);
      const uN = null === nN.gpuBytesBefore ? "" : ` (${nN.gpuBytes>=nN.gpuBytesBefore?"+":"-"}${wN(Math.abs(nN.gpuBytes-nN.gpuBytesBefore))})`;
      return tN.push(`gpu mem ${wN(nN.gpuBytes)} MiB${uN}`), tN.push(`pending ${nN.pending}`, "terrain " + (nN.terrainDrawn ? "drawn" : "not drawn yet")), nN.eventsUnlogged > 0 && tN.push(`${nN.eventsUnlogged} events unlogged`), tN.join("; ")
    }
    class oN {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(NN) {
        return this.logged >= 20 || this.seen.has(NN) ? (this.unlogged++, null) : (this.seen.add(NN), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${NN}` : NN)
      }
      takeUnlogged() {
        const NN = this.unlogged;
        return this.unlogged = 0, NN
      }
    }

    function yN(NN) {
      (0, BN.l)("renderlite", NN)
    }
    class CN {
      constructor(NN) {
        this.frames = new iN, this.slowFrames = new JN, this.decodeLines = 0, this.events = new oN, this.programLines = new XN, this.compileSummary = new RN("webgpu compiles"), this.hidden = new TN.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = NN => {
          const nN = this.decodeLines < 20 ? function(NN) {
            var nN;
            const eN = NN.returnedMs - NN.startMs;
            return eN < 20 && NN.width * NN.height * 4 < 1048576 ? null : `image decode ${null===NN.url?"bytes":null!==(nN=NN.url.split("?")[0].split("/").pop())&&void 0!==nN?nN:NN.url} ${NN.width}x${NN.height} (${Math.round(NN.bytes/1024)} KB PNG) +${Math.round(NN.startMs)}: call ${(0,gN.b)(eN)} ms, bitmap ${(0,gN.b)(NN.resolvedMs-NN.returnedMs)} ms after`
          }(NN) : null;
          null !== nN && (this.decodeLines++, yN(nN))
        }, this.visibilityChanged = () => {
          const NN = performance.now();
          this.hidden.changed(NN), this.slowFrames.visibilityChanged(), this.restartWindow(NN)
        }, this.kr = () => {
          var NN, nN;
          const eN = this.session,
            ON = (0, rN.i)(),
            VN = performance.now();
          var uN;
          if (this.logLinks(VN), this.logGrid(), null === eN || eN.isStopped || !0 !== (null === ON || void 0 === ON ? void 0 : ON.isCoreRunning)) return null === (uN = window.bloxdRenderDebug) || void 0 === uN || delete uN.meshMaterials, void this.restartWindow(VN);
          if (document.hidden) return;
          if (VN - this.windowStart < 2500) return;
          if (! function(NN) {
              return NN < 12 || (NN - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const FN = eN.headerWord(KN.F.GpuTimed),
            dN = eN.headerWord(KN.F.GpuFrameUs),
            LN = this.sampled === eN ? {
              timed: FN - this.gpuTimed >>> 0,
              us: dN - this.gpuUs >>> 0
            } : null,
            BN = (0, HN.f)(ON.api),
            jN = this.sampled === eN ? this.censusAtStart : null;
          this.censusAtStart = BN, this.sampled = eN, this.gpuTimed = FN, this.gpuUs = dN;
          const TN = null !== (NN = null === (nN = (0, fN.S)((0, tN.x)())) || void 0 === nN ? void 0 : nN.CuN()) && void 0 !== NN ? NN : 0;
          yN(cN(this.frames.take(), {
            windowMs: VN - this.windowStart,
            gpu: LN,
            census: BN,
            censusBefore: jN,
            gpuBytes: TN,
            gpuBytesBefore: this.gpuBytes,
            pending: eN.headerWord(KN.F.RenderPending),
            terrainDrawn: 0 !== (eN.headerWord(KN.F.LoadSteps) & KN.V.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const hN = window.bloxdRenderDebug;
          void 0 !== (null === hN || void 0 === hN ? void 0 : hN.meshMaterials) && (yN(`mesh materials ${hN.meshMaterials}`), delete hN.meshMaterials), this.gpuBytes = TN, this.windowStart = VN
        }, this.webGpu = "webgpu" === (null === NN || void 0 === NN ? void 0 : NN.backend), yN(`${(0,YN.e)(NN)}; client ${ON.q.client} (${ON.q.reason})`), setInterval(this.kr, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, LN.m)(this.decoded)
      }
      frame(NN, nN, eN) {
        const tN = performance.now();
        var ON;
        this.session !== NN && (null === (ON = window.bloxdRenderDebug) || void 0 === ON || delete ON.meshMaterials, this.slowFrames.restart());
        this.session = NN;
        const VN = NN.headerWord(KN.F.RenderUs);
        this.frames.frame(eN.coreStartMs, nN, "drawn" === nN ? VN : 0);
        const uN = this.slowFrames.frame({
          ...eN,
          coreReturnedMs: NN.coreReturnedMs,
          coreEndMs: tN,
          tickUs: NN.headerWord(KN.F.TickUs),
          renderUs: VN,
          ticks: NN.headerWord(KN.F.TicksRun),
          kind: nN
        }, {
          hidden: document.hidden,
          hiddenMs: this.hidden.totals(tN).hiddenMs
        });
        null !== uN && yN(uN)
      }
      coreErrors(NN) {
        for (const {
            code: tN,
            detail: ON
          }
          of NN) {
          var nN, eN;
          if (tN >= KN.k.RenderDeviceLost && tN <= KN.k.RenderSerialLinks) this.event(`render error ${(0,FN.me)(tN)}${null!==(nN=null===(eN=(0,dN.d)(tN,ON))||void 0===eN?void 0:eN.words)&&void 0!==nN?nN:""} (detail ${ON})`)
        }
      }
      reload(NN, nN, eN, tN) {
        this.censusAtStart = null, this.event(`render reload: ${NN?"webgpu":"gl"} ${eN}, losses ${nN}${void 0===tN?"":`: ${tN}`}`)
      }
      glContextLost(NN, nN, eN) {
        const tN = null === nN || void 0 === nN ? void 0 : nN.split(" "),
          ON = 3 === (null === tN || void 0 === tN ? void 0 : tN.length) ? `vertex arrays ${tN[0]}, keyed draws peak ${tN[1]} (sweep floor ${tN[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${NN?"in game":"at home"}: ${ON}, render distance ${null!==eN&&void 0!==eN?eN:"none"}`)
      }
      playable(NN) {
        yN(function(NN) {
          let {
            at: nN,
            sinceBoundMs: eN,
            rendererBound: tN,
            shownBy: ON
          } = NN;
          return `first view playable at ${nN} ms, ${null===eN?"player never bound":`${Math.round(eN)} ms since the player was bound`}, ${null!==ON?`by the ${ON.backstop} backstop, ${ON.cause}`:tN?"drawn whole":"no renderer"}`
        }(NN))
      }
      crashed(NN) {
        let {
          site: nN,
          error: eN,
          header: tN
        } = NN;
        const ON = null !== tN && 0 !== tN.lastError ? `, last error ${(0,FN.me)(tN.lastError)} (detail ${tN.lastErrorDetail})` : "",
          VN = eN instanceof Error ? `${eN.name}: ${eN.message}` : null === eN || void 0 === eN ? "" : String(eN);
        this.event(`core stopped at ${nN}${ON}${VN&&`: ${VN}`}`)
      }
      event(NN) {
        const nN = this.events.admit(NN);
        null !== nN && yN(nN)
      }
      restartWindow(NN) {
        this.frames.restart(), this.windowStart = NN;
        const nN = this.session,
          eN = (0, rN.i)();
        this.censusAtStart = null === nN || nN.isStopped || !0 !== (null === eN || void 0 === eN ? void 0 : eN.isCoreRunning) ? null : (0, HN.f)(eN.api), null === nN || nN.isStopped ? this.sampled = null : (this.sampled = nN, this.gpuTimed = nN.headerWord(KN.F.GpuTimed), this.gpuUs = nN.headerWord(KN.F.GpuFrameUs))
      }
      logLinks(NN) {
        const nN = window.bloxdRenderDebug;
        for (const ON of this.programLines.failures(null === nN || void 0 === nN ? void 0 : nN.linkFailures)) this.event(ON);
        for (const ON of this.programLines.linkLines(null === nN || void 0 === nN ? void 0 : nN.linkLines)) yN(ON);
        const eN = this.programLines.heldAtBackstop(null === nN || void 0 === nN ? void 0 : nN.heldAtBackstop);
        null !== eN && yN(eN);
        for (const ON of this.programLines.summaryLines(null === nN || void 0 === nN ? void 0 : nN.links, null === nN || void 0 === nN ? void 0 : nN.programUse, NN, this.hidden.totals(NN))) yN(ON);
        const tN = this.compileSummary.line(null === nN || void 0 === nN ? void 0 : nN.compiles, NN);
        if (null !== tN && yN(tN), void 0 !== (null === nN || void 0 === nN ? void 0 : nN.prejoin) && nN.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = nN.prejoin;
          const NN = (0, VN.j)();
          yN(`prejoin ${nN.prejoin}${null===NN?"":`; ${NN}`}`)
        }
        void 0 !== (null === nN || void 0 === nN ? void 0 : nN.underwaterPrewarm) && nN.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = nN.underwaterPrewarm, yN(`underwater ${nN.underwaterPrewarm}`))
      }
      logGrid() {
        var NN;
        const nN = null === (NN = window.bloxdRenderDebug) || void 0 === NN ? void 0 : NN.gridFaces;
        this.gridLogged || void 0 === nN || (this.gridLogged = !0, yN(`gl1 grid ${nN}`))
      }
      logRenderer() {
        var NN, nN;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const eN = window.bloxdRenderDebug,
          tN = (0, uN.r)(),
          ON = void 0 === (null === eN || void 0 === eN ? void 0 : eN.parallelCompile) ? "" : `; parallel compile ${eN.parallelCompile}`;
        yN(`renderer gl ${tN?`${tN.vendor} / ${tN.renderer}`:"(not read)"}; terrain fetch ${null!==(NN=null===eN||void 0===eN?void 0:eN.fetch)&&void 0!==NN?NN:"(not noted)"}${ON}`), yN(`renderer caps ${null!==(nN=null===eN||void 0===eN?void 0:eN.caps)&&void 0!==nN?nN:"(not noted)"}`), (0, VN.f)(this.webGpu) && yN("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let MN = null;

    function DN(NN) {
      return (0, jN.e)(), MN ??= new CN(NN), MN
    }
  },
  7041: (NN, nN, eN) => {
    function tN(NN) {
      if (null === NN) return "backend: none picked (no renderer build)";
      const nN = NN.adapter ? `${NN.adapter.vendor}/${NN.adapter.architecture}` : "none";
      return `backend ${NN.backend}: reason ${NN.reason}, source ${NN.source}, adapter ${nN}`
    }
    eN.d(nN, {
      e: () => tN
    })
  },
  37260: (NN, nN, eN) => {
    function tN(NN) {
      return `hidden ${NN.changes} changes, ${Math.round(NN.hiddenMs)} ms`
    }
    eN.d(nN, {
      b: () => ON,
      c: () => tN
    });
    class ON {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(NN) {
        this.changes++, document.hidden ? this.hiddenSinceMs = NN : this.hiddenSinceMs >= 0 && (this.hiddenMs += NN - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(NN) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? NN - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  45607: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN,
      f: () => VN,
      j: () => KN
    });
    var tN = eN(45324),
      ON = eN(40084);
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

    function VN(NN) {
      if (NN.queries.drawCensus() < tN.Bb.BYTES) return null;
      const nN = NN.memoryData(NN.scratch(), tN.Bb.BYTES, 4, "the draw census");
      return null === nN ? null : {
        terrainOpaque: tN.Bb.terrainOpaque(nN, 0),
        terrainTransparent: tN.Bb.terrainTransparent(nN, 0),
        terrainPack: tN.Bb.terrainPack(nN, 0),
        earthSky: tN.Bb.earthSky(nN, 0),
        skyMeshes: tN.Bb.skyMeshes(nN, 0),
        regular: tN.Bb.regular(nN, 0),
        thin: tN.Bb.thin(nN, 0),
        line: tN.Bb.line(nN, 0),
        text: tN.Bb.text(nN, 0),
        particles: tN.Bb.particles(nN, 0),
        terrainParts: tN.Bb.terrainParts(nN, 0),
        terrainCompiling: tN.Bb.terrainCompiling(nN, 0),
        ringCopiesMax: tN.Bb.ringCopiesMax(nN, 0),
        ringBusyWrites: tN.Bb.ringBusyWrites(nN, 0),
        glCalls: tN.Bb.glCalls(nN, 0),
        glDraws: tN.Bb.glDraws(nN, 0),
        glBufferBinds: tN.Bb.glBufferBinds(nN, 0),
        glRangeBinds: tN.Bb.glRangeBinds(nN, 0),
        glAttributes: tN.Bb.glAttributes(nN, 0),
        glUniforms: tN.Bb.glUniforms(nN, 0),
        glBufferWrites: tN.Bb.glBufferWrites(nN, 0),
        glBufferBytes: tN.Bb.glBufferBytes(nN, 0),
        glTextureUploads: tN.Bb.glTextureUploads(nN, 0),
        glTextureBytes: tN.Bb.glTextureBytes(nN, 0),
        glPrograms: tN.Bb.glPrograms(nN, 0),
        glTextureBinds: tN.Bb.glTextureBinds(nN, 0)
      }
    }

    function uN(NN) {
      const {
        terrainOpaque: nN,
        terrainTransparent: eN,
        earthSky: tN,
        skyMeshes: ON,
        regular: VN,
        thin: uN,
        line: KN,
        text: HN,
        particles: FN
      } = NN;
      return nN + eN + tN + ON + VN + uN + KN + HN + FN
    }

    function KN() {
      const NN = (0, ON.i)();
      return !0 === (null === NN || void 0 === NN ? void 0 : NN.isCoreRunning) ? function(NN) {
        const nN = VN(NN);
        if (null === nN) return [];
        const {
          terrainOpaque: eN,
          terrainTransparent: tN,
          terrainPack: ON,
          earthSky: KN,
          skyMeshes: HN,
          regular: FN,
          thin: fN,
          line: rN,
          text: dN,
          particles: LN
        } = nN;
        return [{
          label: "Drawn",
          value: `${uN(nN)}`
        }, {
          label: "Terrain",
          value: `${eN} opaque / ${tN} transparent (${ON} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${FN} / ${fN}`
        }, {
          label: "Text / Lines",
          value: `${dN} / ${rN}`
        }, {
          label: "Sky / Particles",
          value: `${KN+HN} / ${LN}`
        }]
      }(NN.api) : []
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);