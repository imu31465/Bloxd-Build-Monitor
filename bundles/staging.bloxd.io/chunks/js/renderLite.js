export const id = 70;
export const ids = [70];
export const modules = {
  57148: (II, JI, iI) => {
    iI.d(JI, {
      startRenderLite: () => aI
    });
    var pI = iI(3453),
      rI = iI(2513),
      mI = iI(5994),
      EI = iI(841),
      gI = iI(7864),
      wI = iI(44568),
      MI = iI(7856),
      uI = iI(41789),
      xI = iI(41948),
      kI = iI(41876),
      eI = iI(44437),
      PI = iI(1746);
    var DI = iI(7020),
      LI = iI(38559);
    const XI = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class HI {
      constructor(II) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = II
      }
      line(II, JI) {
        const iI = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === II || II === this.noted || JI - this.atMs < iI ? null : (this.noted = II, this.lines++, this.atMs = JI, `${this.label}: ${II}`)
      }
    }
    class qI {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new HI("gl links"), this.programUse = new HI("gl programs")
      }
      linkLines(II) {
        if (!II) return [];
        const [JI, ...iI] = II.split("\n"), pI = Number(JI), rI = pI - this.linkLinesLogged, mI = iI.slice(Math.max(0, -rI));
        return this.linkLinesLogged = pI + iI.length, rI > 0 ? [`gl link lines: ${rI} not logged`, ...mI] : mI
      }
      failures(II) {
        const JI = II ? II.split(" ") : [],
          iI = JI.slice(this.failuresLogged).map((II => {
            var JI;
            const [iI, pI] = II.split(":"), rI = null !== (JI = XI.get(iI.slice(-1))) && void 0 !== JI ? JI : "";
            return `gl link failed: program row ${parseInt(iI)}${rI}, read ${pI} ms after issue`
          }));
        return this.failuresLogged = JI.length, iI
      }
      heldAtBackstop(II) {
        return this.heldLogged || void 0 === II ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${II}`)
      }
      summaryLines(II, JI, iI, pI) {
        const rI = this.links.line(II, iI);
        return [rI && `${rI}; tab ${(0,LI.d)(pI)}`, this.programUse.line(JI, iI)].filter((II => null !== II))
      }
    }
    var hI = iI(7676),
      ZI = iI(12418);
    class KI {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(II) {
        this.lastEndMs = -1, this.afterVisibility = II
      }
      frame(II) {
        if (II.nested) return "nested";
        const JI = this.lastEndMs >= 0 ? II.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = II.coreEndMs, this.afterVisibility = !1, JI
      }
    }

    function yI(II, JI) {
      return "first" === II ? "the first frame" : "visibility" === II ? "the first frame since the tab was hidden or shown" : "nested" === II ? "inside another frame's call" : `${(0,ZI.c)(II)} ms since the last frame's call${JI>0?` (${JI} animation frames skipped)`:""}`
    }
    class cI {
      constructor() {
        this.firstMs = -1, this.gap = new KI, this.lines = 0, this.hiddenAtFirstMs = 0
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(II, JI) {
        this.firstMs < 0 && (this.firstMs = II.enteredMs, this.hiddenAtFirstMs = JI.hiddenMs);
        const iI = this.gap.frame(II),
          pI = II.enteredMs - this.firstMs - (JI.hiddenMs - this.hiddenAtFirstMs);
        if (JI.hidden || pI > 6e4 || this.lines >= 30) return null;
        if (II.coreEndMs - II.enteredMs < 100 && ("number" !== typeof iI || iI < 150)) return null;
        this.lines++;
        const rI = function(II, JI) {
          const iI = II.coreReturnedMs - II.coreStartMs,
            pI = II.tickUs / 1e3,
            rI = II.renderUs / 1e3;
          return `slow frame +${Math.round(II.enteredMs)} (${II.raf?"animation frame":"event's frame"}, ${II.kind}): ${yI(JI,II.skippedAnimationFrames)}; feeds ${(0,ZI.c)(II.coreStartMs-II.enteredMs)} ms, core ${(0,ZI.c)(iI)} ms (before ticks ${(0,ZI.c)(Math.max(0,iI-pI-rI))}, ${II.ticks} ticks ${(0,ZI.c)(pI)}, render ${(0,ZI.c)(rI)}), events ${(0,ZI.c)(II.coreEndMs-II.coreReturnedMs)} ms`
        }(II, iI);
        return 30 === this.lines ? `${rI}; later slow frames unlogged` : rI
      }
    }
    const nI = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      CI = 2 ** 31;

    function FI(II, JI) {
      const iI = {};
      for (const pI of nI) {
        if (void 0 === JI) {
          iI[pI] = II[pI];
          continue
        }
        const rI = II[pI] - JI[pI] >>> 0;
        if (rI >= CI) return null;
        iI[pI] = rI
      }
      return iI
    }

    function NI(II) {
      return `${Math.round(II/1024)} KB`
    }

    function AI(II) {
      const JI = null === II.draws ? "draws unread" : `${II.draws} draws`;
      if (null === II.gl) return `${II.kind} ${JI}, GL counts unread`;
      const iI = II.gl;
      return 0 === iI.glCalls && null !== II.draws && II.draws > 0 ? `${II.kind} ${JI}` : `${II.kind} ${JI}, ${iI.glCalls} GL calls, ${iI.glBufferWrites} buffer writes ${NI(iI.glBufferBytes)}, ${iI.glTextureUploads} texture uploads ${NI(iI.glTextureBytes)}, ${iI.glPrograms} program switches`
    }
    class VI {
      constructor() {
        this.gap = new KI, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(II, JI) {
        const iI = this.work(II),
          pI = this.gap.frame(II);
        this.framesSeen = !0;
        let rI = null;
        return ("number" === typeof pI && pI >= 1e3 || II.coreEndMs - II.enteredMs >= 1e3) && !JI.hidden && this.lines < 10 && (this.lines++, rI = function(II, JI, iI, pI) {
          const rI = yI(JI, II.skippedAnimationFrames),
            mI = 0 === iI.length ? "no frames before it seen" : iI.map(AI).join(" | ");
          return `stalled frame +${Math.round(II.enteredMs)} (${II.kind}): ${rI}, call ${(0,ZI.c)(II.coreEndMs-II.enteredMs)} ms; the ${iI.length} frames before, oldest first: ${mI}; itself: ${AI(pI)}; ${function(II){let JI=0,iI=0;for(const pI of II)JI+=pI.gpuTimed,iI+=pI.gpuUs;return 0===JI?"gpu timer read none back":`gpu timer read ${JI} back, mean ${(0,ZI.c)(iI/JI/1e3)} ms`}([...iI,pI])}`
        }(II, pI, this.before, iI), 10 === this.lines && (rI += "; later stalled frames unlogged")), this.before.push(iI), this.before.length > 4 && this.before.shift(), rI
      }
      work(II) {
        const JI = null === II.census ? null : FI(II.census),
          iI = null !== II.census && null !== this.lastGl ? FI(II.census, this.lastGl) : null,
          pI = null === this.lastGpuTimed ? 0 : II.gpuTimed - this.lastGpuTimed >>> 0,
          rI = null === this.lastGpuTimed ? 0 : II.gpuUs - this.lastGpuUs >>> 0,
          mI = pI >= CI || rI >= CI ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: pI,
            gpuUs: rI
          };
        return this.lastGl = JI, this.lastGpuTimed = II.gpuTimed, this.lastGpuUs = II.gpuUs, {
          kind: II.kind,
          draws: null === II.census ? null : "drawn" === II.kind ? (0, wI.c)(II.census) : 0,
          gl: iI,
          ...mI
        }
      }
    }
    class bI {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(II, JI, iI) {
        if ("none" !== JI && (this.frames++, "paced" === JI && this.paced++, "drawn" === JI)) {
          if (this.drawn++, this.renderUs += iI, this.renderUsMax = Math.max(this.renderUsMax, iI), null !== this.lastDrawnMs) {
            const JI = II - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, JI), JI >= 50 && this.longGaps++
          }
          this.lastDrawnMs = II
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const II = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, II
      }
    }

    function WI(II) {
      return (II / 1048576).toFixed(1)
    }

    function GI(II, JI) {
      const iI = II / JI;
      return iI >= 10 ? `${Math.round(iI)}` : iI.toFixed(1).replace(/\.0$/, "")
    }

    function jI(II, JI) {
      return `${(II/JI/1024).toFixed(1)} KiB`
    }
    const oI = [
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
      fI = 2 ** 31;

    function sI(II, JI) {
      const iI = JI.windowMs / 1e3,
        pI = [`${Math.round(iI)}s: ${II.drawn} drawn (${(II.drawn/iI).toFixed(1)}/s), ${II.paced} paced, ${II.frames-II.drawn-II.paced} skipped`, `gap max ${Math.round(II.gapMaxMs)} ms, ${II.longGaps} over 50 ms`, `render cpu ${II.drawn?(II.renderUs/II.drawn/1e3).toFixed(2):"-"} ms mean, ${(II.renderUsMax/1e3).toFixed(1)} max`];
      null !== JI.gpu && pI.push(`gpu ${JI.gpu.timed?(JI.gpu.us/JI.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${JI.gpu.timed} timed`);
      const rI = JI.census;
      pI.push(null === rI ? "draws none yet" : `draws ${(0,wI.c)(rI)} (terrain ${rI.terrainOpaque}+${rI.terrainTransparent}, pack ${rI.terrainPack}, meshes ${rI.regular+rI.thin+rI.line+rI.text} (${rI.text} text, ${rI.thin} thin, ${rI.line} line), sky ${rI.earthSky+rI.skyMeshes}, particles ${rI.particles})`), null !== rI && rI.ringCopiesMax > 0 && pI.push(`frame rings ${rI.ringCopiesMax} copies max, ${rI.ringBusyWrites} busy writes so far`);
      const mI = null !== rI && null !== JI.censusBefore ? function(II, JI, iI) {
        const pI = iI => JI[iI] - II[iI] >>> 0,
          rI = pI("glCalls");
        if (iI <= 0 || 0 === rI || rI >= fI) return null;
        let mI = rI;
        const EI = [];
        for (const [gI, wI, MI] of oI) {
          const II = pI(gI),
            JI = void 0 === MI ? 0 : pI(MI);
          if (mI -= II, mI < 0 || JI >= fI) return null;
          EI.push(`${wI} ${GI(II,iI)}${void 0===MI?"":` of ${jI(JI,iI)}`}`)
        }
        return `gl calls ${GI(rI,iI)} a drawn frame (${EI.join(", ")}, other ${GI(mI,iI)})`
      }(JI.censusBefore, rI, II.drawn) : null;
      null !== mI && pI.push(mI);
      const EI = null === JI.gpuBytesBefore ? "" : ` (${JI.gpuBytes>=JI.gpuBytesBefore?"+":"-"}${WI(Math.abs(JI.gpuBytes-JI.gpuBytesBefore))})`;
      return pI.push(`gpu mem ${WI(JI.gpuBytes)} MiB${EI}`), pI.push(`pending ${JI.pending}`, "terrain " + (JI.terrainDrawn ? "drawn" : "not drawn yet")), JI.eventsUnlogged > 0 && pI.push(`${JI.eventsUnlogged} events unlogged`), pI.join("; ")
    }
    class tI {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(II) {
        return this.logged >= 20 || this.seen.has(II) ? (this.unlogged++, null) : (this.seen.add(II), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${II}` : II)
      }
      takeUnlogged() {
        const II = this.unlogged;
        return this.unlogged = 0, II
      }
    }

    function SI(II) {
      (0, PI.k)("renderlite", II)
    }
    class TI {
      constructor(II) {
        this.frames = new bI, this.slowFrames = new cI, this.stalls = new VI, this.decodeLines = 0, this.events = new tI, this.programLines = new qI, this.compileSummary = new HI("webgpu compiles"), this.hidden = new LI.c, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = II => {
          const JI = this.decodeLines < 20 ? function(II) {
            var JI;
            const iI = II.returnedMs - II.startMs;
            return iI < 20 && II.width * II.height * 4 < 1048576 ? null : `image decode ${null===II.url?"bytes":null!==(JI=II.url.split("?")[0].split("/").pop())&&void 0!==JI?JI:II.url} ${II.width}x${II.height} (${Math.round(II.bytes/1024)} KB PNG) +${Math.round(II.startMs)}: call ${(0,ZI.c)(iI)} ms, bitmap ${(0,ZI.c)(II.resolvedMs-II.returnedMs)} ms after`
          }(II) : null;
          null !== JI && (this.decodeLines++, SI(JI))
        }, this.visibilityChanged = () => {
          const II = performance.now();
          this.hidden.changed(II), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(II)
        }, this.Tx = () => {
          var II, JI;
          const iI = this.session,
            rI = (0, xI.i)(),
            mI = performance.now();
          var EI;
          if (this.logLinks(mI), this.logGrid(), null === iI || iI.isStopped || !0 !== (null === rI || void 0 === rI ? void 0 : rI.isCoreRunning)) return null === (EI = window.bloxdRenderDebug) || void 0 === EI || delete EI.meshMaterials, void this.restartWindow(mI);
          if (document.hidden) return;
          if (mI - this.windowStart < 2500) return;
          if (! function(II) {
              return II < 12 || (II - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const MI = iI.headerWord(gI.I.GpuTimed),
            kI = iI.headerWord(gI.I.GpuFrameUs),
            eI = this.sampled === iI ? {
              timed: MI - this.gpuTimed >>> 0,
              us: kI - this.gpuUs >>> 0
            } : null,
            PI = (0, wI.e)(rI.api),
            DI = this.sampled === iI ? this.censusAtStart : null;
          this.censusAtStart = PI, this.sampled = iI, this.gpuTimed = MI, this.gpuUs = kI;
          const LI = null !== (II = null === (JI = (0, uI.Z)((0, pI.D)())) || void 0 === JI ? void 0 : JI.oR()) && void 0 !== II ? II : 0;
          SI(sI(this.frames.take(), {
            windowMs: mI - this.windowStart,
            gpu: eI,
            census: PI,
            censusBefore: DI,
            gpuBytes: LI,
            gpuBytesBefore: this.gpuBytes,
            pending: iI.headerWord(gI.I.RenderPending),
            terrainDrawn: 0 !== (iI.headerWord(gI.I.LoadSteps) & gI.Y.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const XI = window.bloxdRenderDebug;
          void 0 !== (null === XI || void 0 === XI ? void 0 : XI.meshMaterials) && (SI(`mesh materials ${XI.meshMaterials}`), delete XI.meshMaterials), this.gpuBytes = LI, this.windowStart = mI
        }, this.webGpu = "webgpu" === (null === II || void 0 === II ? void 0 : II.backend), SI(`${(0,hI.c)(II)}; client ${rI.r.client} (${rI.r.reason})`), setInterval(this.Tx, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, eI.i)(this.decoded)
      }
      frame(II, JI, iI) {
        const pI = performance.now();
        var rI;
        this.session !== II && (null === (rI = window.bloxdRenderDebug) || void 0 === rI || delete rI.meshMaterials, this.slowFrames.restart(), this.stalls.restart());
        this.session = II;
        const mI = II.headerWord(gI.I.RenderUs);
        this.frames.frame(iI.coreStartMs, JI, "drawn" === JI ? mI : 0);
        const EI = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(pI).hiddenMs
          },
          MI = this.slowFrames.frame({
            ...iI,
            coreReturnedMs: II.coreReturnedMs,
            coreEndMs: pI,
            tickUs: II.headerWord(gI.I.TickUs),
            renderUs: mI,
            ticks: II.headerWord(gI.I.TicksRun),
            kind: JI
          }, EI);
        null !== MI && SI(MI);
        const uI = (0, xI.i)(),
          kI = this.stalls.frame({
            ...iI,
            coreEndMs: pI,
            kind: JI,
            census: !0 === (null === uI || void 0 === uI ? void 0 : uI.isCoreRunning) ? (0, wI.e)(uI.api) : null,
            gpuTimed: II.headerWord(gI.I.GpuTimed),
            gpuUs: II.headerWord(gI.I.GpuFrameUs)
          }, EI);
        null !== kI && SI(kI)
      }
      coreErrors(II) {
        for (const {
            code: pI,
            detail: rI
          }
          of II) {
          var JI, iI;
          if (pI >= gI.n.RenderDeviceLost && pI <= gI.n.RenderSerialLinks) this.event(`render error ${(0,MI.ie)(pI)}${null!==(JI=null===(iI=(0,kI.i)(pI,rI))||void 0===iI?void 0:iI.words)&&void 0!==JI?JI:""} (detail ${rI})`)
        }
      }
      reload(II, JI, iI, pI) {
        this.censusAtStart = null, this.event(`render reload: ${II?"webgpu":"gl"} ${iI}, losses ${JI}${void 0===pI?"":`: ${pI}`}`)
      }
      glContextLost(II, JI, iI) {
        const pI = null === JI || void 0 === JI ? void 0 : JI.split(" "),
          rI = 3 === (null === pI || void 0 === pI ? void 0 : pI.length) ? `vertex arrays ${pI[0]}, keyed draws peak ${pI[1]} (sweep floor ${pI[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${II?"in game":"at home"}: ${rI}, render distance ${null!==iI&&void 0!==iI?iI:"none"}`)
      }
      playable(II) {
        SI(function(II) {
          let {
            at: JI,
            sinceBoundMs: iI,
            rendererBound: pI,
            shownBy: rI
          } = II;
          return `first view playable at ${JI} ms, ${null===iI?"player never bound":`${Math.round(iI)} ms since the player was bound`}, ${null!==rI?`by the ${rI.backstop} backstop, ${rI.cause}`:pI?"drawn whole":"no renderer"}`
        }(II))
      }
      crashed(II) {
        let {
          site: JI,
          error: iI,
          header: pI
        } = II;
        const rI = null !== pI && 0 !== pI.lastError ? `, last error ${(0,MI.ie)(pI.lastError)} (detail ${pI.lastErrorDetail})` : "",
          mI = iI instanceof Error ? `${iI.name}: ${iI.message}` : null === iI || void 0 === iI ? "" : String(iI);
        this.event(`core stopped at ${JI}${rI}${mI&&`: ${mI}`}`)
      }
      event(II) {
        const JI = this.events.admit(II);
        null !== JI && SI(JI)
      }
      restartWindow(II) {
        this.frames.restart(), this.windowStart = II;
        const JI = this.session,
          iI = (0, xI.i)();
        this.censusAtStart = null === JI || JI.isStopped || !0 !== (null === iI || void 0 === iI ? void 0 : iI.isCoreRunning) ? null : (0, wI.e)(iI.api), null === JI || JI.isStopped ? this.sampled = null : (this.sampled = JI, this.gpuTimed = JI.headerWord(gI.I.GpuTimed), this.gpuUs = JI.headerWord(gI.I.GpuFrameUs))
      }
      logLinks(II) {
        const JI = window.bloxdRenderDebug;
        for (const rI of this.programLines.failures(null === JI || void 0 === JI ? void 0 : JI.linkFailures)) this.event(rI);
        for (const rI of this.programLines.linkLines(null === JI || void 0 === JI ? void 0 : JI.linkLines)) SI(rI);
        const iI = this.programLines.heldAtBackstop(null === JI || void 0 === JI ? void 0 : JI.heldAtBackstop);
        null !== iI && SI(iI);
        for (const rI of this.programLines.summaryLines(null === JI || void 0 === JI ? void 0 : JI.links, null === JI || void 0 === JI ? void 0 : JI.programUse, II, this.hidden.totals(II))) SI(rI);
        const pI = this.compileSummary.line(null === JI || void 0 === JI ? void 0 : JI.compiles, II);
        if (null !== pI && SI(pI), void 0 !== (null === JI || void 0 === JI ? void 0 : JI.prejoin) && JI.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = JI.prejoin;
          const II = (0, mI.g)();
          SI(`prejoin ${JI.prejoin}${null===II?"":`; ${II}`}`)
        }
        void 0 !== (null === JI || void 0 === JI ? void 0 : JI.underwaterPrewarm) && JI.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = JI.underwaterPrewarm, SI(`underwater ${JI.underwaterPrewarm}`))
      }
      logGrid() {
        var II;
        const JI = null === (II = window.bloxdRenderDebug) || void 0 === II ? void 0 : II.gridFaces;
        this.gridLogged || void 0 === JI || (this.gridLogged = !0, SI(`gl1 grid ${JI}`))
      }
      logRenderer() {
        var II, JI;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const iI = window.bloxdRenderDebug,
          pI = (0, EI.w)(),
          rI = void 0 === (null === iI || void 0 === iI ? void 0 : iI.parallelCompile) ? "" : `; parallel compile ${iI.parallelCompile}`;
        SI(`renderer gl ${pI?`${pI.vendor} / ${pI.renderer}`:"(not read)"}; terrain fetch ${null!==(II=null===iI||void 0===iI?void 0:iI.fetch)&&void 0!==II?II:"(not noted)"}${rI}`), SI(`renderer caps ${null!==(JI=null===iI||void 0===iI?void 0:iI.caps)&&void 0!==JI?JI:"(not noted)"}`), (0, mI.f)(this.webGpu) && SI("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let dI = null;

    function aI(II) {
      return (0, DI.g)(), dI ??= new TI(II), dI
    }
  },
  7676: (II, JI, iI) => {
    function pI(II) {
      if (null === II) return "backend: none picked (no renderer build)";
      const JI = II.adapter ? `${II.adapter.vendor}/${II.adapter.architecture}` : "none";
      return `backend ${II.backend}: reason ${II.reason}, source ${II.source}, adapter ${JI}`
    }
    iI.d(JI, {
      c: () => pI
    })
  },
  38559: (II, JI, iI) => {
    function pI(II) {
      return `hidden ${II.changes} changes, ${Math.round(II.hiddenMs)} ms`
    }
    iI.d(JI, {
      c: () => rI,
      d: () => pI
    });
    class rI {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(II) {
        this.changes++, document.hidden ? this.hiddenSinceMs = II : this.hiddenSinceMs >= 0 && (this.hiddenMs += II - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(II) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? II - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44568: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      e: () => mI,
      h: () => gI
    });
    var pI = iI(44180),
      rI = iI(41948);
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

    function mI(II) {
      if (II.queries.drawCensus() < pI.vb.BYTES) return null;
      const JI = II.memoryData(II.scratch(), pI.vb.BYTES, 4, "the draw census");
      return null === JI ? null : {
        terrainOpaque: pI.vb.terrainOpaque(JI, 0),
        terrainTransparent: pI.vb.terrainTransparent(JI, 0),
        terrainPack: pI.vb.terrainPack(JI, 0),
        earthSky: pI.vb.earthSky(JI, 0),
        skyMeshes: pI.vb.skyMeshes(JI, 0),
        regular: pI.vb.regular(JI, 0),
        thin: pI.vb.thin(JI, 0),
        line: pI.vb.line(JI, 0),
        text: pI.vb.text(JI, 0),
        particles: pI.vb.particles(JI, 0),
        terrainParts: pI.vb.terrainParts(JI, 0),
        terrainCompiling: pI.vb.terrainCompiling(JI, 0),
        ringCopiesMax: pI.vb.ringCopiesMax(JI, 0),
        ringBusyWrites: pI.vb.ringBusyWrites(JI, 0),
        glCalls: pI.vb.glCalls(JI, 0),
        glDraws: pI.vb.glDraws(JI, 0),
        glBufferBinds: pI.vb.glBufferBinds(JI, 0),
        glRangeBinds: pI.vb.glRangeBinds(JI, 0),
        glAttributes: pI.vb.glAttributes(JI, 0),
        glUniforms: pI.vb.glUniforms(JI, 0),
        glBufferWrites: pI.vb.glBufferWrites(JI, 0),
        glBufferBytes: pI.vb.glBufferBytes(JI, 0),
        glTextureUploads: pI.vb.glTextureUploads(JI, 0),
        glTextureBytes: pI.vb.glTextureBytes(JI, 0),
        glPrograms: pI.vb.glPrograms(JI, 0),
        glTextureBinds: pI.vb.glTextureBinds(JI, 0)
      }
    }

    function EI(II) {
      const {
        terrainOpaque: JI,
        terrainTransparent: iI,
        earthSky: pI,
        skyMeshes: rI,
        regular: mI,
        thin: EI,
        line: gI,
        text: wI,
        particles: MI
      } = II;
      return JI + iI + pI + rI + mI + EI + gI + wI + MI
    }

    function gI() {
      const II = (0, rI.i)();
      return !0 === (null === II || void 0 === II ? void 0 : II.isCoreRunning) ? function(II) {
        const JI = mI(II);
        if (null === JI) return [];
        const {
          terrainOpaque: iI,
          terrainTransparent: pI,
          terrainPack: rI,
          earthSky: gI,
          skyMeshes: wI,
          regular: MI,
          thin: uI,
          line: xI,
          text: kI,
          particles: eI
        } = JI;
        return [{
          label: "Drawn",
          value: `${EI(JI)}`
        }, {
          label: "Terrain",
          value: `${iI} opaque / ${pI} transparent (${rI} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${MI} / ${uI}`
        }, {
          label: "Text / Lines",
          value: `${kI} / ${xI}`
        }, {
          label: "Sky / Particles",
          value: `${gI+wI} / ${eI}`
        }]
      }(II.api) : []
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);