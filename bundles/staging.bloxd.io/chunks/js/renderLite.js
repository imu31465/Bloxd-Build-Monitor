export const id = 68;
export const ids = [68];
export const modules = {
  56457: (DD, JD, FD) => {
    FD.d(JD, {
      startRenderLite: () => gD
    });
    var kD = FD(3289),
      sD = FD(2578),
      UD = FD(5740),
      xD = FD(786),
      dD = FD(7546),
      uD = FD(44195),
      pD = FD(7543),
      zD = FD(41397),
      jD = FD(41551),
      tD = FD(41492),
      eD = FD(44068),
      yD = FD(1633);
    var hD = FD(6709),
      rD = FD(38198);
    const GD = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class BD {
      constructor(DD) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = DD
      }
      line(DD, JD) {
        const FD = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === DD || DD === this.noted || JD - this.atMs < FD ? null : (this.noted = DD, this.lines++, this.atMs = JD, `${this.label}: ${DD}`)
      }
    }
    class LD {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new BD("gl links"), this.programUse = new BD("gl programs")
      }
      linkLines(DD) {
        if (!DD) return [];
        const [JD, ...FD] = DD.split("\n"), kD = Number(JD), sD = kD - this.linkLinesLogged, UD = FD.slice(Math.max(0, -sD));
        return this.linkLinesLogged = kD + FD.length, sD > 0 ? [`gl link lines: ${sD} not logged`, ...UD] : UD
      }
      failures(DD) {
        const JD = DD ? DD.split(" ") : [],
          FD = JD.slice(this.failuresLogged).map((DD => {
            var JD;
            const [FD, kD] = DD.split(":"), sD = null !== (JD = GD.get(FD.slice(-1))) && void 0 !== JD ? JD : "";
            return `gl link failed: program row ${parseInt(FD)}${sD}, read ${kD} ms after issue`
          }));
        return this.failuresLogged = JD.length, FD
      }
      heldAtBackstop(DD) {
        return this.heldLogged || void 0 === DD ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${DD}`)
      }
      summaryLines(DD, JD, FD, kD) {
        const sD = this.links.line(DD, FD);
        return [sD && `${sD}; tab ${(0,rD.h)(kD)}`, this.programUse.line(JD, FD)].filter((DD => null !== DD))
      }
    }
    var SD = FD(7360),
      fD = FD(12071);
    class nD {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(DD) {
        this.lastEndMs = -1, this.afterVisibility = DD
      }
      frame(DD) {
        if (DD.nested) return "nested";
        const JD = this.lastEndMs >= 0 ? DD.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = DD.coreEndMs, this.afterVisibility = !1, JD
      }
    }

    function qD(DD, JD) {
      return "first" === DD ? "the first frame" : "visibility" === DD ? "the first frame since the tab was hidden or shown" : "nested" === DD ? "inside another frame's call" : `${(0,fD.d)(DD)} ms since the last frame's call${JD>0?` (${JD} animation frames skipped)`:""}`
    }
    class ID {
      constructor() {
        this.firstMs = -1, this.gap = new nD, this.lines = 0, this.hiddenAtFirstMs = 0
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(DD, JD) {
        this.firstMs < 0 && (this.firstMs = DD.enteredMs, this.hiddenAtFirstMs = JD.hiddenMs);
        const FD = this.gap.frame(DD),
          kD = DD.enteredMs - this.firstMs - (JD.hiddenMs - this.hiddenAtFirstMs);
        if (JD.hidden || kD > 6e4 || this.lines >= 30) return null;
        if (DD.coreEndMs - DD.enteredMs < 100 && ("number" !== typeof FD || FD < 150)) return null;
        this.lines++;
        const sD = function(DD, JD) {
          const FD = DD.coreReturnedMs - DD.coreStartMs,
            kD = DD.tickUs / 1e3,
            sD = DD.renderUs / 1e3;
          return `slow frame +${Math.round(DD.enteredMs)} (${DD.raf?"animation frame":"event's frame"}, ${DD.kind}): ${qD(JD,DD.skippedAnimationFrames)}; feeds ${(0,fD.d)(DD.coreStartMs-DD.enteredMs)} ms, core ${(0,fD.d)(FD)} ms (before ticks ${(0,fD.d)(Math.max(0,FD-kD-sD))}, ${DD.ticks} ticks ${(0,fD.d)(kD)}, render ${(0,fD.d)(sD)}), events ${(0,fD.d)(DD.coreEndMs-DD.coreReturnedMs)} ms`
        }(DD, FD);
        return 30 === this.lines ? `${sD}; later slow frames unlogged` : sD
      }
    }
    const cD = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      CD = 2 ** 31;

    function ZD(DD, JD) {
      const FD = {};
      for (const kD of cD) {
        if (void 0 === JD) {
          FD[kD] = DD[kD];
          continue
        }
        const sD = DD[kD] - JD[kD] >>> 0;
        if (sD >= CD) return null;
        FD[kD] = sD
      }
      return FD
    }

    function VD(DD) {
      return `${Math.round(DD/1024)} KB`
    }

    function bD(DD) {
      const JD = null === DD.draws ? "draws unread" : `${DD.draws} draws`;
      if (null === DD.gl) return `${DD.kind} ${JD}, GL counts unread`;
      const FD = DD.gl;
      return 0 === FD.glCalls && null !== DD.draws && DD.draws > 0 ? `${DD.kind} ${JD}` : `${DD.kind} ${JD}, ${FD.glCalls} GL calls, ${FD.glBufferWrites} buffer writes ${VD(FD.glBufferBytes)}, ${FD.glTextureUploads} texture uploads ${VD(FD.glTextureBytes)}, ${FD.glPrograms} program switches`
    }
    class TD {
      constructor() {
        this.gap = new nD, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(DD, JD) {
        const FD = this.work(DD),
          kD = this.gap.frame(DD);
        this.framesSeen = !0;
        let sD = null;
        return ("number" === typeof kD && kD >= 1e3 || DD.coreEndMs - DD.enteredMs >= 1e3) && !JD.hidden && this.lines < 10 && (this.lines++, sD = function(DD, JD, FD, kD) {
          const sD = qD(JD, DD.skippedAnimationFrames),
            UD = 0 === FD.length ? "no frames before it seen" : FD.map(bD).join(" | ");
          return `stalled frame +${Math.round(DD.enteredMs)} (${DD.kind}): ${sD}, call ${(0,fD.d)(DD.coreEndMs-DD.enteredMs)} ms; the ${FD.length} frames before, oldest first: ${UD}; itself: ${bD(kD)}; ${function(DD){let JD=0,FD=0;for(const kD of DD)JD+=kD.gpuTimed,FD+=kD.gpuUs;return 0===JD?"gpu timer read none back":`gpu timer read ${JD} back, mean ${(0,fD.d)(FD/JD/1e3)} ms`}([...FD,kD])}`
        }(DD, kD, this.before, FD), 10 === this.lines && (sD += "; later stalled frames unlogged")), this.before.push(FD), this.before.length > 4 && this.before.shift(), sD
      }
      work(DD) {
        const JD = null === DD.census ? null : ZD(DD.census),
          FD = null !== DD.census && null !== this.lastGl ? ZD(DD.census, this.lastGl) : null,
          kD = null === this.lastGpuTimed ? 0 : DD.gpuTimed - this.lastGpuTimed >>> 0,
          sD = null === this.lastGpuTimed ? 0 : DD.gpuUs - this.lastGpuUs >>> 0,
          UD = kD >= CD || sD >= CD ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: kD,
            gpuUs: sD
          };
        return this.lastGl = JD, this.lastGpuTimed = DD.gpuTimed, this.lastGpuUs = DD.gpuUs, {
          kind: DD.kind,
          draws: null === DD.census ? null : "drawn" === DD.kind ? (0, uD.c)(DD.census) : 0,
          gl: FD,
          ...UD
        }
      }
    }
    class iD {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(DD, JD, FD) {
        if ("none" !== JD && (this.frames++, "paced" === JD && this.paced++, "drawn" === JD)) {
          if (this.drawn++, this.renderUs += FD, this.renderUsMax = Math.max(this.renderUsMax, FD), null !== this.lastDrawnMs) {
            const JD = DD - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, JD), JD >= 50 && this.longGaps++
          }
          this.lastDrawnMs = DD
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const DD = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, DD
      }
    }

    function mD(DD) {
      return (DD / 1048576).toFixed(1)
    }

    function KD(DD, JD) {
      const FD = DD / JD;
      return FD >= 10 ? `${Math.round(FD)}` : FD.toFixed(1).replace(/\.0$/, "")
    }

    function ED(DD, JD) {
      return `${(DD/JD/1024).toFixed(1)} KiB`
    }
    const YD = [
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
      MD = 2 ** 31;

    function ND(DD, JD) {
      const FD = JD.windowMs / 1e3,
        kD = [`${Math.round(FD)}s: ${DD.drawn} drawn (${(DD.drawn/FD).toFixed(1)}/s), ${DD.paced} paced, ${DD.frames-DD.drawn-DD.paced} skipped`, `gap max ${Math.round(DD.gapMaxMs)} ms, ${DD.longGaps} over 50 ms`, `render cpu ${DD.drawn?(DD.renderUs/DD.drawn/1e3).toFixed(2):"-"} ms mean, ${(DD.renderUsMax/1e3).toFixed(1)} max`];
      null !== JD.gpu && kD.push(`gpu ${JD.gpu.timed?(JD.gpu.us/JD.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${JD.gpu.timed} timed`);
      const sD = JD.census;
      kD.push(null === sD ? "draws none yet" : `draws ${(0,uD.c)(sD)} (terrain ${sD.terrainOpaque}+${sD.terrainTransparent}, pack ${sD.terrainPack}, meshes ${sD.regular+sD.thin+sD.line+sD.text} (${sD.text} text, ${sD.thin} thin, ${sD.line} line), sky ${sD.earthSky+sD.skyMeshes}, particles ${sD.particles})`), null !== sD && sD.ringCopiesMax > 0 && kD.push(`frame rings ${sD.ringCopiesMax} copies max, ${sD.ringBusyWrites} busy writes so far`);
      const UD = null !== sD && null !== JD.censusBefore ? function(DD, JD, FD) {
        const kD = FD => JD[FD] - DD[FD] >>> 0,
          sD = kD("glCalls");
        if (FD <= 0 || 0 === sD || sD >= MD) return null;
        let UD = sD;
        const xD = [];
        for (const [dD, uD, pD] of YD) {
          const DD = kD(dD),
            JD = void 0 === pD ? 0 : kD(pD);
          if (UD -= DD, UD < 0 || JD >= MD) return null;
          xD.push(`${uD} ${KD(DD,FD)}${void 0===pD?"":` of ${ED(JD,FD)}`}`)
        }
        return `gl calls ${KD(sD,FD)} a drawn frame (${xD.join(", ")}, other ${KD(UD,FD)})`
      }(JD.censusBefore, sD, DD.drawn) : null;
      null !== UD && kD.push(UD);
      const xD = null === JD.gpuBytesBefore ? "" : ` (${JD.gpuBytes>=JD.gpuBytesBefore?"+":"-"}${mD(Math.abs(JD.gpuBytes-JD.gpuBytesBefore))})`;
      return kD.push(`gpu mem ${mD(JD.gpuBytes)} MiB${xD}`), kD.push(`pending ${JD.pending}`, "terrain " + (JD.terrainDrawn ? "drawn" : "not drawn yet")), JD.eventsUnlogged > 0 && kD.push(`${JD.eventsUnlogged} events unlogged`), kD.join("; ")
    }
    class aD {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(DD) {
        return this.logged >= 20 || this.seen.has(DD) ? (this.unlogged++, null) : (this.seen.add(DD), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${DD}` : DD)
      }
      takeUnlogged() {
        const DD = this.unlogged;
        return this.unlogged = 0, DD
      }
    }

    function RD(DD) {
      (0, yD.h)("renderlite", DD)
    }
    class HD {
      constructor(DD) {
        this.frames = new iD, this.slowFrames = new ID, this.stalls = new TD, this.decodeLines = 0, this.events = new aD, this.programLines = new LD, this.compileSummary = new BD("webgpu compiles"), this.hidden = new rD.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = DD => {
          const JD = this.decodeLines < 20 ? function(DD) {
            var JD;
            const FD = DD.returnedMs - DD.startMs;
            return FD < 20 && DD.width * DD.height * 4 < 1048576 ? null : `image decode ${null===DD.url?"bytes":null!==(JD=DD.url.split("?")[0].split("/").pop())&&void 0!==JD?JD:DD.url} ${DD.width}x${DD.height} (${Math.round(DD.bytes/1024)} KB PNG) +${Math.round(DD.startMs)}: call ${(0,fD.d)(FD)} ms, bitmap ${(0,fD.d)(DD.resolvedMs-DD.returnedMs)} ms after`
          }(DD) : null;
          null !== JD && (this.decodeLines++, RD(JD))
        }, this.visibilityChanged = () => {
          const DD = performance.now();
          this.hidden.changed(DD), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(DD)
        }, this.Yj = () => {
          var DD, JD;
          const FD = this.session,
            sD = (0, jD.h)(),
            UD = performance.now();
          var xD;
          if (this.logLinks(UD), this.logGrid(), null === FD || FD.isStopped || !0 !== (null === sD || void 0 === sD ? void 0 : sD.isCoreRunning)) return null === (xD = window.bloxdRenderDebug) || void 0 === xD || delete xD.meshMaterials, void this.restartWindow(UD);
          if (document.hidden) return;
          if (UD - this.windowStart < 2500) return;
          if (! function(DD) {
              return DD < 12 || (DD - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const pD = FD.headerWord(dD.M.GpuTimed),
            tD = FD.headerWord(dD.M.GpuFrameUs),
            eD = this.sampled === FD ? {
              timed: pD - this.gpuTimed >>> 0,
              us: tD - this.gpuUs >>> 0
            } : null,
            yD = (0, uD.g)(sD.api),
            hD = this.sampled === FD ? this.censusAtStart : null;
          this.censusAtStart = yD, this.sampled = FD, this.gpuTimed = pD, this.gpuUs = tD;
          const rD = null !== (DD = null === (JD = (0, zD.gb)((0, kD.z)())) || void 0 === JD ? void 0 : JD.wR()) && void 0 !== DD ? DD : 0;
          RD(ND(this.frames.take(), {
            windowMs: UD - this.windowStart,
            gpu: eD,
            census: yD,
            censusBefore: hD,
            gpuBytes: rD,
            gpuBytesBefore: this.gpuBytes,
            pending: FD.headerWord(dD.M.RenderPending),
            terrainDrawn: 0 !== (FD.headerWord(dD.M.LoadSteps) & dD.bb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const GD = window.bloxdRenderDebug;
          void 0 !== (null === GD || void 0 === GD ? void 0 : GD.meshMaterials) && (RD(`mesh materials ${GD.meshMaterials}`), delete GD.meshMaterials), this.gpuBytes = rD, this.windowStart = UD
        }, this.webGpu = "webgpu" === (null === DD || void 0 === DD ? void 0 : DD.backend), RD(`${(0,SD.e)(DD)}; client ${sD.r.client} (${sD.r.reason})`), setInterval(this.Yj, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, eD.k)(this.decoded)
      }
      frame(DD, JD, FD) {
        const kD = performance.now();
        var sD;
        this.session !== DD && (null === (sD = window.bloxdRenderDebug) || void 0 === sD || delete sD.meshMaterials, this.slowFrames.restart(), this.stalls.restart());
        this.session = DD;
        const UD = DD.headerWord(dD.M.RenderUs);
        this.frames.frame(FD.coreStartMs, JD, "drawn" === JD ? UD : 0);
        const xD = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(kD).hiddenMs
          },
          pD = this.slowFrames.frame({
            ...FD,
            coreReturnedMs: DD.coreReturnedMs,
            coreEndMs: kD,
            tickUs: DD.headerWord(dD.M.TickUs),
            renderUs: UD,
            ticks: DD.headerWord(dD.M.TicksRun),
            kind: JD
          }, xD);
        null !== pD && RD(pD);
        const zD = (0, jD.h)(),
          tD = this.stalls.frame({
            ...FD,
            coreEndMs: kD,
            kind: JD,
            census: !0 === (null === zD || void 0 === zD ? void 0 : zD.isCoreRunning) ? (0, uD.g)(zD.api) : null,
            gpuTimed: DD.headerWord(dD.M.GpuTimed),
            gpuUs: DD.headerWord(dD.M.GpuFrameUs)
          }, xD);
        null !== tD && RD(tD)
      }
      coreErrors(DD) {
        for (const {
            code: kD,
            detail: sD
          }
          of DD) {
          var JD, FD;
          if (kD >= dD.n.RenderDeviceLost && kD <= dD.n.RenderSerialLinks) this.event(`render error ${(0,pD.fe)(kD)}${null!==(JD=null===(FD=(0,tD.f)(kD,sD))||void 0===FD?void 0:FD.words)&&void 0!==JD?JD:""} (detail ${sD})`)
        }
      }
      reload(DD, JD, FD, kD) {
        this.censusAtStart = null, this.event(`render reload: ${DD?"webgpu":"gl"} ${FD}, losses ${JD}${void 0===kD?"":`: ${kD}`}`)
      }
      glContextLost(DD, JD, FD) {
        const kD = null === JD || void 0 === JD ? void 0 : JD.split(" "),
          sD = 3 === (null === kD || void 0 === kD ? void 0 : kD.length) ? `vertex arrays ${kD[0]}, keyed draws peak ${kD[1]} (sweep floor ${kD[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${DD?"in game":"at home"}: ${sD}, render distance ${null!==FD&&void 0!==FD?FD:"none"}`)
      }
      playable(DD) {
        RD(function(DD) {
          let {
            at: JD,
            sinceBoundMs: FD,
            rendererBound: kD,
            shownBy: sD
          } = DD;
          return `first view playable at ${JD} ms, ${null===FD?"player never bound":`${Math.round(FD)} ms since the player was bound`}, ${null!==sD?`by the ${sD.backstop} backstop, ${sD.cause}`:kD?"drawn whole":"no renderer"}`
        }(DD))
      }
      crashed(DD) {
        let {
          site: JD,
          error: FD,
          header: kD
        } = DD;
        const sD = null !== kD && 0 !== kD.lastError ? `, last error ${(0,pD.fe)(kD.lastError)} (detail ${kD.lastErrorDetail})` : "",
          UD = FD instanceof Error ? `${FD.name}: ${FD.message}` : null === FD || void 0 === FD ? "" : String(FD);
        this.event(`core stopped at ${JD}${sD}${UD&&`: ${UD}`}`)
      }
      event(DD) {
        const JD = this.events.admit(DD);
        null !== JD && RD(JD)
      }
      restartWindow(DD) {
        this.frames.restart(), this.windowStart = DD;
        const JD = this.session,
          FD = (0, jD.h)();
        this.censusAtStart = null === JD || JD.isStopped || !0 !== (null === FD || void 0 === FD ? void 0 : FD.isCoreRunning) ? null : (0, uD.g)(FD.api), null === JD || JD.isStopped ? this.sampled = null : (this.sampled = JD, this.gpuTimed = JD.headerWord(dD.M.GpuTimed), this.gpuUs = JD.headerWord(dD.M.GpuFrameUs))
      }
      logLinks(DD) {
        const JD = window.bloxdRenderDebug;
        for (const sD of this.programLines.failures(null === JD || void 0 === JD ? void 0 : JD.linkFailures)) this.event(sD);
        for (const sD of this.programLines.linkLines(null === JD || void 0 === JD ? void 0 : JD.linkLines)) RD(sD);
        const FD = this.programLines.heldAtBackstop(null === JD || void 0 === JD ? void 0 : JD.heldAtBackstop);
        null !== FD && RD(FD);
        for (const sD of this.programLines.summaryLines(null === JD || void 0 === JD ? void 0 : JD.links, null === JD || void 0 === JD ? void 0 : JD.programUse, DD, this.hidden.totals(DD))) RD(sD);
        const kD = this.compileSummary.line(null === JD || void 0 === JD ? void 0 : JD.compiles, DD);
        if (null !== kD && RD(kD), void 0 !== (null === JD || void 0 === JD ? void 0 : JD.prejoin) && JD.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = JD.prejoin;
          const DD = (0, UD.i)();
          RD(`prejoin ${JD.prejoin}${null===DD?"":`; ${DD}`}`)
        }
        void 0 !== (null === JD || void 0 === JD ? void 0 : JD.underwaterPrewarm) && JD.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = JD.underwaterPrewarm, RD(`underwater ${JD.underwaterPrewarm}`))
      }
      logGrid() {
        var DD;
        const JD = null === (DD = window.bloxdRenderDebug) || void 0 === DD ? void 0 : DD.gridFaces;
        this.gridLogged || void 0 === JD || (this.gridLogged = !0, RD(`gl1 grid ${JD}`))
      }
      logRenderer() {
        var DD, JD;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const FD = window.bloxdRenderDebug,
          kD = (0, xD.B)(),
          sD = void 0 === (null === FD || void 0 === FD ? void 0 : FD.parallelCompile) ? "" : `; parallel compile ${FD.parallelCompile}`;
        RD(`renderer gl ${kD?`${kD.vendor} / ${kD.renderer}`:"(not read)"}; terrain fetch ${null!==(DD=null===FD||void 0===FD?void 0:FD.fetch)&&void 0!==DD?DD:"(not noted)"}${sD}`), RD(`renderer caps ${null!==(JD=null===FD||void 0===FD?void 0:FD.caps)&&void 0!==JD?JD:"(not noted)"}`), (0, UD.g)(this.webGpu) && RD("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let oD = null;

    function gD(DD) {
      return (0, hD.f)(), oD ??= new HD(DD), oD
    }
  },
  7360: (DD, JD, FD) => {
    function kD(DD) {
      if (null === DD) return "backend: none picked (no renderer build)";
      const JD = DD.adapter ? `${DD.adapter.vendor}/${DD.adapter.architecture}` : "none";
      return `backend ${DD.backend}: reason ${DD.reason}, source ${DD.source}, adapter ${JD}`
    }
    FD.d(JD, {
      e: () => kD
    })
  },
  38198: (DD, JD, FD) => {
    function kD(DD) {
      return `hidden ${DD.changes} changes, ${Math.round(DD.hiddenMs)} ms`
    }
    FD.d(JD, {
      d: () => sD,
      h: () => kD
    });
    class sD {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(DD) {
        this.changes++, document.hidden ? this.hiddenSinceMs = DD : this.hiddenSinceMs >= 0 && (this.hiddenMs += DD - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(DD) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? DD - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44195: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      g: () => UD,
      i: () => dD
    });
    var kD = FD(43822),
      sD = FD(41551);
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

    function UD(DD) {
      if (DD.queries.drawCensus() < kD.Ib.BYTES) return null;
      const JD = DD.memoryData(DD.scratch(), kD.Ib.BYTES, 4, "the draw census");
      return null === JD ? null : {
        terrainOpaque: kD.Ib.terrainOpaque(JD, 0),
        terrainTransparent: kD.Ib.terrainTransparent(JD, 0),
        terrainPack: kD.Ib.terrainPack(JD, 0),
        earthSky: kD.Ib.earthSky(JD, 0),
        skyMeshes: kD.Ib.skyMeshes(JD, 0),
        regular: kD.Ib.regular(JD, 0),
        thin: kD.Ib.thin(JD, 0),
        line: kD.Ib.line(JD, 0),
        text: kD.Ib.text(JD, 0),
        particles: kD.Ib.particles(JD, 0),
        terrainParts: kD.Ib.terrainParts(JD, 0),
        terrainCompiling: kD.Ib.terrainCompiling(JD, 0),
        ringCopiesMax: kD.Ib.ringCopiesMax(JD, 0),
        ringBusyWrites: kD.Ib.ringBusyWrites(JD, 0),
        glCalls: kD.Ib.glCalls(JD, 0),
        glDraws: kD.Ib.glDraws(JD, 0),
        glBufferBinds: kD.Ib.glBufferBinds(JD, 0),
        glRangeBinds: kD.Ib.glRangeBinds(JD, 0),
        glAttributes: kD.Ib.glAttributes(JD, 0),
        glUniforms: kD.Ib.glUniforms(JD, 0),
        glBufferWrites: kD.Ib.glBufferWrites(JD, 0),
        glBufferBytes: kD.Ib.glBufferBytes(JD, 0),
        glTextureUploads: kD.Ib.glTextureUploads(JD, 0),
        glTextureBytes: kD.Ib.glTextureBytes(JD, 0),
        glPrograms: kD.Ib.glPrograms(JD, 0),
        glTextureBinds: kD.Ib.glTextureBinds(JD, 0)
      }
    }

    function xD(DD) {
      const {
        terrainOpaque: JD,
        terrainTransparent: FD,
        earthSky: kD,
        skyMeshes: sD,
        regular: UD,
        thin: xD,
        line: dD,
        text: uD,
        particles: pD
      } = DD;
      return JD + FD + kD + sD + UD + xD + dD + uD + pD
    }

    function dD() {
      const DD = (0, sD.h)();
      return !0 === (null === DD || void 0 === DD ? void 0 : DD.isCoreRunning) ? function(DD) {
        const JD = UD(DD);
        if (null === JD) return [];
        const {
          terrainOpaque: FD,
          terrainTransparent: kD,
          terrainPack: sD,
          earthSky: dD,
          skyMeshes: uD,
          regular: pD,
          thin: zD,
          line: jD,
          text: tD,
          particles: eD
        } = JD;
        return [{
          label: "Drawn",
          value: `${xD(JD)}`
        }, {
          label: "Terrain",
          value: `${FD} opaque / ${kD} transparent (${sD} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${pD} / ${zD}`
        }, {
          label: "Text / Lines",
          value: `${tD} / ${jD}`
        }, {
          label: "Sky / Particles",
          value: `${dD+uD} / ${eD}`
        }]
      }(DD.api) : []
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);