export const id = 70;
export const ids = [70];
export const modules = {
  56717: (UU, jU, eU) => {
    eU.d(jU, {
      startRenderLite: () => CU
    });
    var nU = eU(3467),
      FU = eU(2534),
      OU = eU(6040),
      pU = eU(837),
      KU = eU(7970),
      TU = eU(44491),
      wU = eU(7964),
      qU = eU(41807),
      uU = eU(41950),
      AU = eU(41909),
      lU = eU(44370),
      JU = eU(1731);
    var WU = eU(7101),
      aU = eU(39104);
    const zU = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class fU {
      constructor(UU) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = UU
      }
      line(UU, jU) {
        const eU = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === UU || UU === this.noted || jU - this.atMs < eU ? null : (this.noted = UU, this.lines++, this.atMs = jU, `${this.label}: ${UU}`)
      }
    }
    class tU {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new fU("gl links"), this.programUse = new fU("gl programs")
      }
      linkLines(UU) {
        if (!UU) return [];
        const [jU, ...eU] = UU.split("\n"), nU = Number(jU), FU = nU - this.linkLinesLogged, OU = eU.slice(Math.max(0, -FU));
        return this.linkLinesLogged = nU + eU.length, FU > 0 ? [`gl link lines: ${FU} not logged`, ...OU] : OU
      }
      failures(UU) {
        const jU = UU ? UU.split(" ") : [],
          eU = jU.slice(this.failuresLogged).map((UU => {
            var jU;
            const [eU, nU] = UU.split(":"), FU = null !== (jU = zU.get(eU.slice(-1))) && void 0 !== jU ? jU : "";
            return `gl link failed: program row ${parseInt(eU)}${FU}, read ${nU} ms after issue`
          }));
        return this.failuresLogged = jU.length, eU
      }
      heldAtBackstop(UU) {
        return this.heldLogged || void 0 === UU ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${UU}`)
      }
      summaryLines(UU, jU, eU, nU) {
        const FU = this.links.line(UU, eU);
        return [FU && `${FU}; tab ${(0,aU.g)(nU)}`, this.programUse.line(jU, eU)].filter((UU => null !== UU))
      }
    }
    var HU = eU(7779),
      DU = eU(13028);
    class RU {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(UU) {
        this.lastEndMs = -1, this.afterVisibility = UU
      }
      frame(UU) {
        if (UU.nested) return "nested";
        const jU = this.lastEndMs >= 0 ? UU.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = UU.coreEndMs, this.afterVisibility = !1, jU
      }
    }

    function LU(UU, jU) {
      return "first" === UU ? "the first frame" : "visibility" === UU ? "the first frame since the tab was hidden or shown" : "nested" === UU ? "inside another frame's call" : `${(0,DU.c)(UU)} ms since the last frame's call${jU>0?` (${jU} animation frames skipped)`:""}`
    }
    class SU {
      constructor() {
        this.firstMs = -1, this.gap = new RU, this.lines = 0, this.hiddenAtFirstMs = 0
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(UU, jU) {
        this.firstMs < 0 && (this.firstMs = UU.enteredMs, this.hiddenAtFirstMs = jU.hiddenMs);
        const eU = this.gap.frame(UU),
          nU = UU.enteredMs - this.firstMs - (jU.hiddenMs - this.hiddenAtFirstMs);
        if (jU.hidden || nU > 6e4 || this.lines >= 30) return null;
        if (UU.coreEndMs - UU.enteredMs < 100 && ("number" !== typeof eU || eU < 150)) return null;
        this.lines++;
        const FU = function(UU, jU) {
          const eU = UU.coreReturnedMs - UU.coreStartMs,
            nU = UU.tickUs / 1e3,
            FU = UU.renderUs / 1e3;
          return `slow frame +${Math.round(UU.enteredMs)} (${UU.raf?"animation frame":"event's frame"}, ${UU.kind}): ${LU(jU,UU.skippedAnimationFrames)}; feeds ${(0,DU.c)(UU.coreStartMs-UU.enteredMs)} ms, core ${(0,DU.c)(eU)} ms (before ticks ${(0,DU.c)(Math.max(0,eU-nU-FU))}, ${UU.ticks} ticks ${(0,DU.c)(nU)}, render ${(0,DU.c)(FU)}), events ${(0,DU.c)(UU.coreEndMs-UU.coreReturnedMs)} ms`
        }(UU, eU);
        return 30 === this.lines ? `${FU}; later slow frames unlogged` : FU
      }
    }
    const cU = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      NU = 2 ** 31;

    function XU(UU, jU) {
      const eU = {};
      for (const nU of cU) {
        if (void 0 === jU) {
          eU[nU] = UU[nU];
          continue
        }
        const FU = UU[nU] - jU[nU] >>> 0;
        if (FU >= NU) return null;
        eU[nU] = FU
      }
      return eU
    }

    function oU(UU) {
      return `${Math.round(UU/1024)} KB`
    }

    function EU(UU) {
      const jU = null === UU.draws ? "draws unread" : `${UU.draws} draws`;
      if (null === UU.gl) return `${UU.kind} ${jU}, GL counts unread`;
      const eU = UU.gl;
      return 0 === eU.glCalls && null !== UU.draws && UU.draws > 0 ? `${UU.kind} ${jU}` : `${UU.kind} ${jU}, ${eU.glCalls} GL calls, ${eU.glBufferWrites} buffer writes ${oU(eU.glBufferBytes)}, ${eU.glTextureUploads} texture uploads ${oU(eU.glTextureBytes)}, ${eU.glPrograms} program switches`
    }
    class BU {
      constructor() {
        this.gap = new RU, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(UU, jU) {
        const eU = this.work(UU),
          nU = this.gap.frame(UU);
        this.framesSeen = !0;
        let FU = null;
        return ("number" === typeof nU && nU >= 1e3 || UU.coreEndMs - UU.enteredMs >= 1e3) && !jU.hidden && this.lines < 10 && (this.lines++, FU = function(UU, jU, eU, nU) {
          const FU = LU(jU, UU.skippedAnimationFrames),
            OU = 0 === eU.length ? "no frames before it seen" : eU.map(EU).join(" | ");
          return `stalled frame +${Math.round(UU.enteredMs)} (${UU.kind}): ${FU}, call ${(0,DU.c)(UU.coreEndMs-UU.enteredMs)} ms; the ${eU.length} frames before, oldest first: ${OU}; itself: ${EU(nU)}; ${function(UU){let jU=0,eU=0;for(const nU of UU)jU+=nU.gpuTimed,eU+=nU.gpuUs;return 0===jU?"gpu timer read none back":`gpu timer read ${jU} back, mean ${(0,DU.c)(eU/jU/1e3)} ms`}([...eU,nU])}`
        }(UU, nU, this.before, eU), 10 === this.lines && (FU += "; later stalled frames unlogged")), this.before.push(eU), this.before.length > 4 && this.before.shift(), FU
      }
      work(UU) {
        const jU = null === UU.census ? null : XU(UU.census),
          eU = null !== UU.census && null !== this.lastGl ? XU(UU.census, this.lastGl) : null,
          nU = null === this.lastGpuTimed ? 0 : UU.gpuTimed - this.lastGpuTimed >>> 0,
          FU = null === this.lastGpuTimed ? 0 : UU.gpuUs - this.lastGpuUs >>> 0,
          OU = nU >= NU || FU >= NU ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: nU,
            gpuUs: FU
          };
        return this.lastGl = jU, this.lastGpuTimed = UU.gpuTimed, this.lastGpuUs = UU.gpuUs, {
          kind: UU.kind,
          draws: null === UU.census ? null : "drawn" === UU.kind ? (0, TU.d)(UU.census) : 0,
          gl: eU,
          ...OU
        }
      }
    }
    class ZU {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(UU, jU, eU) {
        if ("none" !== jU && (this.frames++, "paced" === jU && this.paced++, "drawn" === jU)) {
          if (this.drawn++, this.renderUs += eU, this.renderUsMax = Math.max(this.renderUsMax, eU), null !== this.lastDrawnMs) {
            const jU = UU - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, jU), jU >= 50 && this.longGaps++
          }
          this.lastDrawnMs = UU
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const UU = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, UU
      }
    }

    function rU(UU) {
      return (UU / 1048576).toFixed(1)
    }

    function YU(UU, jU) {
      const eU = UU / jU;
      return eU >= 10 ? `${Math.round(eU)}` : eU.toFixed(1).replace(/\.0$/, "")
    }

    function IU(UU, jU) {
      return `${(UU/jU/1024).toFixed(1)} KiB`
    }
    const GU = [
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
      hU = 2 ** 31;

    function VU(UU, jU) {
      const eU = jU.windowMs / 1e3,
        nU = [`${Math.round(eU)}s: ${UU.drawn} drawn (${(UU.drawn/eU).toFixed(1)}/s), ${UU.paced} paced, ${UU.frames-UU.drawn-UU.paced} skipped`, `gap max ${Math.round(UU.gapMaxMs)} ms, ${UU.longGaps} over 50 ms`, `render cpu ${UU.drawn?(UU.renderUs/UU.drawn/1e3).toFixed(2):"-"} ms mean, ${(UU.renderUsMax/1e3).toFixed(1)} max`];
      null !== jU.gpu && nU.push(`gpu ${jU.gpu.timed?(jU.gpu.us/jU.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${jU.gpu.timed} timed`);
      const FU = jU.census;
      nU.push(null === FU ? "draws none yet" : `draws ${(0,TU.d)(FU)} (terrain ${FU.terrainOpaque}+${FU.terrainTransparent}, pack ${FU.terrainPack}, meshes ${FU.regular+FU.thin+FU.line+FU.text} (${FU.text} text, ${FU.thin} thin, ${FU.line} line), sky ${FU.earthSky+FU.skyMeshes}, particles ${FU.particles})`), null !== FU && FU.ringCopiesMax > 0 && nU.push(`frame rings ${FU.ringCopiesMax} copies max, ${FU.ringBusyWrites} busy writes so far`);
      const OU = null !== FU && null !== jU.censusBefore ? function(UU, jU, eU) {
        const nU = eU => jU[eU] - UU[eU] >>> 0,
          FU = nU("glCalls");
        if (eU <= 0 || 0 === FU || FU >= hU) return null;
        let OU = FU;
        const pU = [];
        for (const [KU, TU, wU] of GU) {
          const UU = nU(KU),
            jU = void 0 === wU ? 0 : nU(wU);
          if (OU -= UU, OU < 0 || jU >= hU) return null;
          pU.push(`${TU} ${YU(UU,eU)}${void 0===wU?"":` of ${IU(jU,eU)}`}`)
        }
        return `gl calls ${YU(FU,eU)} a drawn frame (${pU.join(", ")}, other ${YU(OU,eU)})`
      }(jU.censusBefore, FU, UU.drawn) : null;
      null !== OU && nU.push(OU);
      const pU = null === jU.gpuBytesBefore ? "" : ` (${jU.gpuBytes>=jU.gpuBytesBefore?"+":"-"}${rU(Math.abs(jU.gpuBytes-jU.gpuBytesBefore))})`;
      return nU.push(`gpu mem ${rU(jU.gpuBytes)} MiB${pU}`), nU.push(`pending ${jU.pending}`, "terrain " + (jU.terrainDrawn ? "drawn" : "not drawn yet")), jU.eventsUnlogged > 0 && nU.push(`${jU.eventsUnlogged} events unlogged`), nU.join("; ")
    }
    class yU {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(UU) {
        return this.logged >= 20 || this.seen.has(UU) ? (this.unlogged++, null) : (this.seen.add(UU), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${UU}` : UU)
      }
      takeUnlogged() {
        const UU = this.unlogged;
        return this.unlogged = 0, UU
      }
    }

    function iU(UU) {
      (0, JU.h)("renderlite", UU)
    }
    class gU {
      constructor(UU) {
        this.frames = new ZU, this.slowFrames = new SU, this.stalls = new BU, this.decodeLines = 0, this.events = new yU, this.programLines = new tU, this.compileSummary = new fU("webgpu compiles"), this.hidden = new aU.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = UU => {
          const jU = this.decodeLines < 20 ? function(UU) {
            var jU;
            const eU = UU.returnedMs - UU.startMs;
            return eU < 20 && UU.width * UU.height * 4 < 1048576 ? null : `image decode ${null===UU.url?"bytes":null!==(jU=UU.url.split("?")[0].split("/").pop())&&void 0!==jU?jU:UU.url} ${UU.width}x${UU.height} (${Math.round(UU.bytes/1024)} KB PNG) +${Math.round(UU.startMs)}: call ${(0,DU.c)(eU)} ms, bitmap ${(0,DU.c)(UU.resolvedMs-UU.returnedMs)} ms after`
          }(UU) : null;
          null !== jU && (this.decodeLines++, iU(jU))
        }, this.visibilityChanged = () => {
          const UU = performance.now();
          this.hidden.changed(UU), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(UU)
        }, this.yu = () => {
          var UU, jU;
          const eU = this.session,
            FU = (0, uU.i)(),
            OU = performance.now();
          var pU;
          if (this.logLinks(OU), this.logGrid(), null === eU || eU.isStopped || !0 !== (null === FU || void 0 === FU ? void 0 : FU.isCoreRunning)) return null === (pU = window.bloxdRenderDebug) || void 0 === pU || delete pU.meshMaterials, void this.restartWindow(OU);
          if (document.hidden) return;
          if (OU - this.windowStart < 2500) return;
          if (! function(UU) {
              return UU < 12 || (UU - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const wU = eU.headerWord(KU.N.GpuTimed),
            AU = eU.headerWord(KU.N.GpuFrameUs),
            lU = this.sampled === eU ? {
              timed: wU - this.gpuTimed >>> 0,
              us: AU - this.gpuUs >>> 0
            } : null,
            JU = (0, TU.h)(FU.api),
            WU = this.sampled === eU ? this.censusAtStart : null;
          this.censusAtStart = JU, this.sampled = eU, this.gpuTimed = wU, this.gpuUs = AU;
          const aU = null !== (UU = null === (jU = (0, qU.lb)((0, nU.D)())) || void 0 === jU ? void 0 : jU.qm()) && void 0 !== UU ? UU : 0;
          iU(VU(this.frames.take(), {
            windowMs: OU - this.windowStart,
            gpu: lU,
            census: JU,
            censusBefore: WU,
            gpuBytes: aU,
            gpuBytesBefore: this.gpuBytes,
            pending: eU.headerWord(KU.N.RenderPending),
            terrainDrawn: 0 !== (eU.headerWord(KU.N.LoadSteps) & KU.Y.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const zU = window.bloxdRenderDebug;
          void 0 !== (null === zU || void 0 === zU ? void 0 : zU.meshMaterials) && (iU(`mesh materials ${zU.meshMaterials}`), delete zU.meshMaterials), this.gpuBytes = aU, this.windowStart = OU
        }, this.webGpu = "webgpu" === (null === UU || void 0 === UU ? void 0 : UU.backend), iU(`${(0,HU.b)(UU)}; client ${FU.p.client} (${FU.p.reason})`), setInterval(this.yu, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, lU.o)(this.decoded)
      }
      frame(UU, jU, eU) {
        const nU = performance.now();
        var FU;
        this.session !== UU && (null === (FU = window.bloxdRenderDebug) || void 0 === FU || delete FU.meshMaterials, this.slowFrames.restart(), this.stalls.restart());
        this.session = UU;
        const OU = UU.headerWord(KU.N.RenderUs);
        this.frames.frame(eU.coreStartMs, jU, "drawn" === jU ? OU : 0);
        const pU = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(nU).hiddenMs
          },
          wU = this.slowFrames.frame({
            ...eU,
            coreReturnedMs: UU.coreReturnedMs,
            coreEndMs: nU,
            tickUs: UU.headerWord(KU.N.TickUs),
            renderUs: OU,
            ticks: UU.headerWord(KU.N.TicksRun),
            kind: jU
          }, pU);
        null !== wU && iU(wU);
        const qU = (0, uU.i)(),
          AU = this.stalls.frame({
            ...eU,
            coreEndMs: nU,
            kind: jU,
            census: !0 === (null === qU || void 0 === qU ? void 0 : qU.isCoreRunning) ? (0, TU.h)(qU.api) : null,
            gpuTimed: UU.headerWord(KU.N.GpuTimed),
            gpuUs: UU.headerWord(KU.N.GpuFrameUs)
          }, pU);
        null !== AU && iU(AU)
      }
      coreErrors(UU) {
        for (const {
            code: nU,
            detail: FU
          }
          of UU) {
          var jU, eU;
          if (nU >= KU.n.RenderDeviceLost && nU <= KU.n.RenderSerialLinks) this.event(`render error ${(0,wU.oe)(nU)}${null!==(jU=null===(eU=(0,AU.i)(nU,FU))||void 0===eU?void 0:eU.words)&&void 0!==jU?jU:""} (detail ${FU})`)
        }
      }
      reload(UU, jU, eU, nU) {
        this.censusAtStart = null, this.event(`render reload: ${UU?"webgpu":"gl"} ${eU}, losses ${jU}${void 0===nU?"":`: ${nU}`}`)
      }
      glContextLost(UU, jU, eU) {
        const nU = null === jU || void 0 === jU ? void 0 : jU.split(" "),
          FU = 3 === (null === nU || void 0 === nU ? void 0 : nU.length) ? `vertex arrays ${nU[0]}, keyed draws peak ${nU[1]} (sweep floor ${nU[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${UU?"in game":"at home"}: ${FU}, render distance ${null!==eU&&void 0!==eU?eU:"none"}`)
      }
      playable(UU) {
        iU(function(UU) {
          let {
            at: jU,
            sinceBoundMs: eU,
            rendererBound: nU,
            shownBy: FU
          } = UU;
          return `first view playable at ${jU} ms, ${null===eU?"player never bound":`${Math.round(eU)} ms since the player was bound`}, ${null!==FU?`by the ${FU.backstop} backstop, ${FU.cause}`:nU?"drawn whole":"no renderer"}`
        }(UU))
      }
      crashed(UU) {
        let {
          site: jU,
          error: eU,
          header: nU
        } = UU;
        const FU = null !== nU && 0 !== nU.lastError ? `, last error ${(0,wU.oe)(nU.lastError)} (detail ${nU.lastErrorDetail})` : "",
          OU = eU instanceof Error ? `${eU.name}: ${eU.message}` : null === eU || void 0 === eU ? "" : String(eU);
        this.event(`core stopped at ${jU}${FU}${OU&&`: ${OU}`}`)
      }
      event(UU) {
        const jU = this.events.admit(UU);
        null !== jU && iU(jU)
      }
      restartWindow(UU) {
        this.frames.restart(), this.windowStart = UU;
        const jU = this.session,
          eU = (0, uU.i)();
        this.censusAtStart = null === jU || jU.isStopped || !0 !== (null === eU || void 0 === eU ? void 0 : eU.isCoreRunning) ? null : (0, TU.h)(eU.api), null === jU || jU.isStopped ? this.sampled = null : (this.sampled = jU, this.gpuTimed = jU.headerWord(KU.N.GpuTimed), this.gpuUs = jU.headerWord(KU.N.GpuFrameUs))
      }
      logLinks(UU) {
        const jU = window.bloxdRenderDebug;
        for (const FU of this.programLines.failures(null === jU || void 0 === jU ? void 0 : jU.linkFailures)) this.event(FU);
        for (const FU of this.programLines.linkLines(null === jU || void 0 === jU ? void 0 : jU.linkLines)) iU(FU);
        const eU = this.programLines.heldAtBackstop(null === jU || void 0 === jU ? void 0 : jU.heldAtBackstop);
        null !== eU && iU(eU);
        for (const FU of this.programLines.summaryLines(null === jU || void 0 === jU ? void 0 : jU.links, null === jU || void 0 === jU ? void 0 : jU.programUse, UU, this.hidden.totals(UU))) iU(FU);
        const nU = this.compileSummary.line(null === jU || void 0 === jU ? void 0 : jU.compiles, UU);
        if (null !== nU && iU(nU), void 0 !== (null === jU || void 0 === jU ? void 0 : jU.prejoin) && jU.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = jU.prejoin;
          const UU = (0, OU.j)();
          iU(`prejoin ${jU.prejoin}${null===UU?"":`; ${UU}`}`)
        }
        void 0 !== (null === jU || void 0 === jU ? void 0 : jU.underwaterPrewarm) && jU.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = jU.underwaterPrewarm, iU(`underwater ${jU.underwaterPrewarm}`))
      }
      logGrid() {
        var UU;
        const jU = null === (UU = window.bloxdRenderDebug) || void 0 === UU ? void 0 : UU.gridFaces;
        this.gridLogged || void 0 === jU || (this.gridLogged = !0, iU(`gl1 grid ${jU}`))
      }
      logRenderer() {
        var UU, jU;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const eU = window.bloxdRenderDebug,
          nU = (0, pU.t)(),
          FU = void 0 === (null === eU || void 0 === eU ? void 0 : eU.parallelCompile) ? "" : `; parallel compile ${eU.parallelCompile}`;
        iU(`renderer gl ${nU?`${nU.vendor} / ${nU.renderer}`:"(not read)"}; terrain fetch ${null!==(UU=null===eU||void 0===eU?void 0:eU.fetch)&&void 0!==UU?UU:"(not noted)"}${FU}`), iU(`renderer caps ${null!==(jU=null===eU||void 0===eU?void 0:eU.caps)&&void 0!==jU?jU:"(not noted)"}`), (0, OU.f)(this.webGpu) && iU("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let QU = null;

    function CU(UU) {
      return (0, WU.d)(), QU ??= new gU(UU), QU
    }
  },
  7779: (UU, jU, eU) => {
    function nU(UU) {
      if (null === UU) return "backend: none picked (no renderer build)";
      const jU = UU.adapter ? `${UU.adapter.vendor}/${UU.adapter.architecture}` : "none";
      return `backend ${UU.backend}: reason ${UU.reason}, source ${UU.source}, adapter ${jU}`
    }
    eU.d(jU, {
      b: () => nU
    })
  },
  39104: (UU, jU, eU) => {
    function nU(UU) {
      return `hidden ${UU.changes} changes, ${Math.round(UU.hiddenMs)} ms`
    }
    eU.d(jU, {
      d: () => FU,
      g: () => nU
    });
    class FU {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(UU) {
        this.changes++, document.hidden ? this.hiddenSinceMs = UU : this.hiddenSinceMs >= 0 && (this.hiddenMs += UU - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(UU) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? UU - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44491: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      h: () => OU,
      l: () => KU
    });
    var nU = eU(44134),
      FU = eU(41950);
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

    function OU(UU) {
      if (UU.queries.drawCensus() < nU.Ab.BYTES) return null;
      const jU = UU.memoryData(UU.scratch(), nU.Ab.BYTES, 4, "the draw census");
      return null === jU ? null : {
        terrainOpaque: nU.Ab.terrainOpaque(jU, 0),
        terrainTransparent: nU.Ab.terrainTransparent(jU, 0),
        terrainPack: nU.Ab.terrainPack(jU, 0),
        earthSky: nU.Ab.earthSky(jU, 0),
        skyMeshes: nU.Ab.skyMeshes(jU, 0),
        regular: nU.Ab.regular(jU, 0),
        thin: nU.Ab.thin(jU, 0),
        line: nU.Ab.line(jU, 0),
        text: nU.Ab.text(jU, 0),
        particles: nU.Ab.particles(jU, 0),
        terrainParts: nU.Ab.terrainParts(jU, 0),
        terrainCompiling: nU.Ab.terrainCompiling(jU, 0),
        ringCopiesMax: nU.Ab.ringCopiesMax(jU, 0),
        ringBusyWrites: nU.Ab.ringBusyWrites(jU, 0),
        glCalls: nU.Ab.glCalls(jU, 0),
        glDraws: nU.Ab.glDraws(jU, 0),
        glBufferBinds: nU.Ab.glBufferBinds(jU, 0),
        glRangeBinds: nU.Ab.glRangeBinds(jU, 0),
        glAttributes: nU.Ab.glAttributes(jU, 0),
        glUniforms: nU.Ab.glUniforms(jU, 0),
        glBufferWrites: nU.Ab.glBufferWrites(jU, 0),
        glBufferBytes: nU.Ab.glBufferBytes(jU, 0),
        glTextureUploads: nU.Ab.glTextureUploads(jU, 0),
        glTextureBytes: nU.Ab.glTextureBytes(jU, 0),
        glPrograms: nU.Ab.glPrograms(jU, 0),
        glTextureBinds: nU.Ab.glTextureBinds(jU, 0)
      }
    }

    function pU(UU) {
      const {
        terrainOpaque: jU,
        terrainTransparent: eU,
        earthSky: nU,
        skyMeshes: FU,
        regular: OU,
        thin: pU,
        line: KU,
        text: TU,
        particles: wU
      } = UU;
      return jU + eU + nU + FU + OU + pU + KU + TU + wU
    }

    function KU() {
      const UU = (0, FU.i)();
      return !0 === (null === UU || void 0 === UU ? void 0 : UU.isCoreRunning) ? function(UU) {
        const jU = OU(UU);
        if (null === jU) return [];
        const {
          terrainOpaque: eU,
          terrainTransparent: nU,
          terrainPack: FU,
          earthSky: KU,
          skyMeshes: TU,
          regular: wU,
          thin: qU,
          line: uU,
          text: AU,
          particles: lU
        } = jU;
        return [{
          label: "Drawn",
          value: `${pU(jU)}`
        }, {
          label: "Terrain",
          value: `${eU} opaque / ${nU} transparent (${FU} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${wU} / ${qU}`
        }, {
          label: "Text / Lines",
          value: `${AU} / ${uU}`
        }, {
          label: "Sky / Particles",
          value: `${KU+TU} / ${lU}`
        }]
      }(UU.api) : []
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);