export const id = 70;
export const ids = [70];
export const modules = {
  56401: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      startRenderLite: () => Ow
    });
    var Fw = Uw(3392),
      Dw = Uw(2464),
      uw = Uw(5901),
      jw = Uw(840),
      pw = Uw(7782),
      ow = Uw(44067),
      Lw = Uw(7773),
      Kw = Uw(41297),
      tw = Uw(41463),
      ew = Uw(41400),
      Qw = Uw(43931),
      hw = Uw(1691);
    var Ew = Uw(6933),
      Zw = Uw(38221);
    const gw = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Ww {
      constructor(ww) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = ww
      }
      line(ww, Pw) {
        const Uw = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === ww || ww === this.noted || Pw - this.atMs < Uw ? null : (this.noted = ww, this.lines++, this.atMs = Pw, `${this.label}: ${ww}`)
      }
    }
    class nw {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Ww("gl links"), this.programUse = new Ww("gl programs")
      }
      linkLines(ww) {
        if (!ww) return [];
        const [Pw, ...Uw] = ww.split("\n"), Fw = Number(Pw), Dw = Fw - this.linkLinesLogged, uw = Uw.slice(Math.max(0, -Dw));
        return this.linkLinesLogged = Fw + Uw.length, Dw > 0 ? [`gl link lines: ${Dw} not logged`, ...uw] : uw
      }
      failures(ww) {
        const Pw = ww ? ww.split(" ") : [],
          Uw = Pw.slice(this.failuresLogged).map((ww => {
            var Pw;
            const [Uw, Fw] = ww.split(":"), Dw = null !== (Pw = gw.get(Uw.slice(-1))) && void 0 !== Pw ? Pw : "";
            return `gl link failed: program row ${parseInt(Uw)}${Dw}, read ${Fw} ms after issue`
          }));
        return this.failuresLogged = Pw.length, Uw
      }
      heldAtBackstop(ww) {
        return this.heldLogged || void 0 === ww ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ww}`)
      }
      summaryLines(ww, Pw, Uw, Fw) {
        const Dw = this.links.line(ww, Uw);
        return [Dw && `${Dw}; tab ${(0,Zw.f)(Fw)}`, this.programUse.line(Pw, Uw)].filter((ww => null !== ww))
      }
    }
    var sw = Uw(7594),
      aw = Uw(12205);
    class Aw {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(ww) {
        this.lastEndMs = -1, this.afterVisibility = ww
      }
      frame(ww) {
        if (ww.nested) return "nested";
        const Pw = this.lastEndMs >= 0 ? ww.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = ww.coreEndMs, this.afterVisibility = !1, Pw
      }
    }

    function lw(ww, Pw) {
      return "first" === ww ? "the first frame" : "visibility" === ww ? "the first frame since the tab was hidden or shown" : "nested" === ww ? "inside another frame's call" : `${(0,aw.b)(ww)} ms since the last frame's call${Pw>0?` (${Pw} animation frames skipped)`:""}`
    }
    class dw {
      constructor() {
        this.firstMs = -1, this.gap = new Aw, this.lines = 0, this.hiddenAtFirstMs = 0
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(ww, Pw) {
        this.firstMs < 0 && (this.firstMs = ww.enteredMs, this.hiddenAtFirstMs = Pw.hiddenMs);
        const Uw = this.gap.frame(ww),
          Fw = ww.enteredMs - this.firstMs - (Pw.hiddenMs - this.hiddenAtFirstMs);
        if (Pw.hidden || Fw > 6e4 || this.lines >= 30) return null;
        if (ww.coreEndMs - ww.enteredMs < 100 && ("number" !== typeof Uw || Uw < 150)) return null;
        this.lines++;
        const Dw = function(ww, Pw) {
          const Uw = ww.coreReturnedMs - ww.coreStartMs,
            Fw = ww.tickUs / 1e3,
            Dw = ww.renderUs / 1e3;
          return `slow frame +${Math.round(ww.enteredMs)} (${ww.raf?"animation frame":"event's frame"}, ${ww.kind}): ${lw(Pw,ww.skippedAnimationFrames)}; feeds ${(0,aw.b)(ww.coreStartMs-ww.enteredMs)} ms, core ${(0,aw.b)(Uw)} ms (before ticks ${(0,aw.b)(Math.max(0,Uw-Fw-Dw))}, ${ww.ticks} ticks ${(0,aw.b)(Fw)}, render ${(0,aw.b)(Dw)}), events ${(0,aw.b)(ww.coreEndMs-ww.coreReturnedMs)} ms`
        }(ww, Uw);
        return 30 === this.lines ? `${Dw}; later slow frames unlogged` : Dw
      }
    }
    const Hw = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      qw = 2 ** 31;

    function Mw(ww, Pw) {
      const Uw = {};
      for (const Fw of Hw) {
        if (void 0 === Pw) {
          Uw[Fw] = ww[Fw];
          continue
        }
        const Dw = ww[Fw] - Pw[Fw] >>> 0;
        if (Dw >= qw) return null;
        Uw[Fw] = Dw
      }
      return Uw
    }

    function mw(ww) {
      return `${Math.round(ww/1024)} KB`
    }

    function fw(ww) {
      const Pw = null === ww.draws ? "draws unread" : `${ww.draws} draws`;
      if (null === ww.gl) return `${ww.kind} ${Pw}, GL counts unread`;
      const Uw = ww.gl;
      return 0 === Uw.glCalls && null !== ww.draws && ww.draws > 0 ? `${ww.kind} ${Pw}` : `${ww.kind} ${Pw}, ${Uw.glCalls} GL calls, ${Uw.glBufferWrites} buffer writes ${mw(Uw.glBufferBytes)}, ${Uw.glTextureUploads} texture uploads ${mw(Uw.glTextureBytes)}, ${Uw.glPrograms} program switches`
    }
    class Bw {
      constructor() {
        this.gap = new Aw, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(ww, Pw) {
        const Uw = this.work(ww),
          Fw = this.gap.frame(ww);
        this.framesSeen = !0;
        let Dw = null;
        return ("number" === typeof Fw && Fw >= 1e3 || ww.coreEndMs - ww.enteredMs >= 1e3) && !Pw.hidden && this.lines < 10 && (this.lines++, Dw = function(ww, Pw, Uw, Fw) {
          const Dw = lw(Pw, ww.skippedAnimationFrames),
            uw = 0 === Uw.length ? "no frames before it seen" : Uw.map(fw).join(" | ");
          return `stalled frame +${Math.round(ww.enteredMs)} (${ww.kind}): ${Dw}, call ${(0,aw.b)(ww.coreEndMs-ww.enteredMs)} ms; the ${Uw.length} frames before, oldest first: ${uw}; itself: ${fw(Fw)}; ${function(ww){let Pw=0,Uw=0;for(const Fw of ww)Pw+=Fw.gpuTimed,Uw+=Fw.gpuUs;return 0===Pw?"gpu timer read none back":`gpu timer read ${Pw} back, mean ${(0,aw.b)(Uw/Pw/1e3)} ms`}([...Uw,Fw])}`
        }(ww, Fw, this.before, Uw), 10 === this.lines && (Dw += "; later stalled frames unlogged")), this.before.push(Uw), this.before.length > 4 && this.before.shift(), Dw
      }
      work(ww) {
        const Pw = null === ww.census ? null : Mw(ww.census),
          Uw = null !== ww.census && null !== this.lastGl ? Mw(ww.census, this.lastGl) : null,
          Fw = null === this.lastGpuTimed ? 0 : ww.gpuTimed - this.lastGpuTimed >>> 0,
          Dw = null === this.lastGpuTimed ? 0 : ww.gpuUs - this.lastGpuUs >>> 0,
          uw = Fw >= qw || Dw >= qw ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: Fw,
            gpuUs: Dw
          };
        return this.lastGl = Pw, this.lastGpuTimed = ww.gpuTimed, this.lastGpuUs = ww.gpuUs, {
          kind: ww.kind,
          draws: null === ww.census ? null : "drawn" === ww.kind ? (0, ow.e)(ww.census) : 0,
          gl: Uw,
          ...uw
        }
      }
    }
    class zw {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(ww, Pw, Uw) {
        if ("none" !== Pw && (this.frames++, "paced" === Pw && this.paced++, "drawn" === Pw)) {
          if (this.drawn++, this.renderUs += Uw, this.renderUsMax = Math.max(this.renderUsMax, Uw), null !== this.lastDrawnMs) {
            const Pw = ww - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, Pw), Pw >= 50 && this.longGaps++
          }
          this.lastDrawnMs = ww
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const ww = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, ww
      }
    }

    function Yw(ww) {
      return (ww / 1048576).toFixed(1)
    }

    function Sw(ww, Pw) {
      const Uw = ww / Pw;
      return Uw >= 10 ? `${Math.round(Uw)}` : Uw.toFixed(1).replace(/\.0$/, "")
    }

    function iw(ww, Pw) {
      return `${(ww/Pw/1024).toFixed(1)} KiB`
    }
    const kw = [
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
      xw = 2 ** 31;

    function Gw(ww, Pw) {
      const Uw = Pw.windowMs / 1e3,
        Fw = [`${Math.round(Uw)}s: ${ww.drawn} drawn (${(ww.drawn/Uw).toFixed(1)}/s), ${ww.paced} paced, ${ww.frames-ww.drawn-ww.paced} skipped`, `gap max ${Math.round(ww.gapMaxMs)} ms, ${ww.longGaps} over 50 ms`, `render cpu ${ww.drawn?(ww.renderUs/ww.drawn/1e3).toFixed(2):"-"} ms mean, ${(ww.renderUsMax/1e3).toFixed(1)} max`];
      null !== Pw.gpu && Fw.push(`gpu ${Pw.gpu.timed?(Pw.gpu.us/Pw.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Pw.gpu.timed} timed`);
      const Dw = Pw.census;
      Fw.push(null === Dw ? "draws none yet" : `draws ${(0,ow.e)(Dw)} (terrain ${Dw.terrainOpaque}+${Dw.terrainTransparent}, pack ${Dw.terrainPack}, meshes ${Dw.regular+Dw.thin+Dw.line+Dw.text} (${Dw.text} text, ${Dw.thin} thin, ${Dw.line} line), sky ${Dw.earthSky+Dw.skyMeshes}, particles ${Dw.particles})`), null !== Dw && Dw.ringCopiesMax > 0 && Fw.push(`frame rings ${Dw.ringCopiesMax} copies max, ${Dw.ringBusyWrites} busy writes so far`);
      const uw = null !== Dw && null !== Pw.censusBefore ? function(ww, Pw, Uw) {
        const Fw = Uw => Pw[Uw] - ww[Uw] >>> 0,
          Dw = Fw("glCalls");
        if (Uw <= 0 || 0 === Dw || Dw >= xw) return null;
        let uw = Dw;
        const jw = [];
        for (const [pw, ow, Lw] of kw) {
          const ww = Fw(pw),
            Pw = void 0 === Lw ? 0 : Fw(Lw);
          if (uw -= ww, uw < 0 || Pw >= xw) return null;
          jw.push(`${ow} ${Sw(ww,Uw)}${void 0===Lw?"":` of ${iw(Pw,Uw)}`}`)
        }
        return `gl calls ${Sw(Dw,Uw)} a drawn frame (${jw.join(", ")}, other ${Sw(uw,Uw)})`
      }(Pw.censusBefore, Dw, ww.drawn) : null;
      null !== uw && Fw.push(uw);
      const jw = null === Pw.gpuBytesBefore ? "" : ` (${Pw.gpuBytes>=Pw.gpuBytesBefore?"+":"-"}${Yw(Math.abs(Pw.gpuBytes-Pw.gpuBytesBefore))})`;
      return Fw.push(`gpu mem ${Yw(Pw.gpuBytes)} MiB${jw}`), Fw.push(`pending ${Pw.pending}`, "terrain " + (Pw.terrainDrawn ? "drawn" : "not drawn yet")), Pw.eventsUnlogged > 0 && Fw.push(`${Pw.eventsUnlogged} events unlogged`), Fw.join("; ")
    }
    class vw {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(ww) {
        return this.logged >= 20 || this.seen.has(ww) ? (this.unlogged++, null) : (this.seen.add(ww), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ww}` : ww)
      }
      takeUnlogged() {
        const ww = this.unlogged;
        return this.unlogged = 0, ww
      }
    }

    function Cw(ww) {
      (0, hw.i)("renderlite", ww)
    }
    class yw {
      constructor(ww) {
        this.frames = new zw, this.slowFrames = new dw, this.stalls = new Bw, this.decodeLines = 0, this.events = new vw, this.programLines = new nw, this.compileSummary = new Ww("webgpu compiles"), this.hidden = new Zw.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = ww => {
          const Pw = this.decodeLines < 20 ? function(ww) {
            var Pw;
            const Uw = ww.returnedMs - ww.startMs;
            return Uw < 20 && ww.width * ww.height * 4 < 1048576 ? null : `image decode ${null===ww.url?"bytes":null!==(Pw=ww.url.split("?")[0].split("/").pop())&&void 0!==Pw?Pw:ww.url} ${ww.width}x${ww.height} (${Math.round(ww.bytes/1024)} KB PNG) +${Math.round(ww.startMs)}: call ${(0,aw.b)(Uw)} ms, bitmap ${(0,aw.b)(ww.resolvedMs-ww.returnedMs)} ms after`
          }(ww) : null;
          null !== Pw && (this.decodeLines++, Cw(Pw))
        }, this.visibilityChanged = () => {
          const ww = performance.now();
          this.hidden.changed(ww), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(ww)
        }, this.yt = () => {
          var ww, Pw;
          const Uw = this.session,
            Dw = (0, tw.k)(),
            uw = performance.now();
          var jw;
          if (this.logLinks(uw), this.logGrid(), null === Uw || Uw.isStopped || !0 !== (null === Dw || void 0 === Dw ? void 0 : Dw.isCoreRunning)) return null === (jw = window.bloxdRenderDebug) || void 0 === jw || delete jw.meshMaterials, void this.restartWindow(uw);
          if (document.hidden) return;
          if (uw - this.windowStart < 2500) return;
          if (! function(ww) {
              return ww < 12 || (ww - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const Lw = Uw.headerWord(pw.J.GpuTimed),
            ew = Uw.headerWord(pw.J.GpuFrameUs),
            Qw = this.sampled === Uw ? {
              timed: Lw - this.gpuTimed >>> 0,
              us: ew - this.gpuUs >>> 0
            } : null,
            hw = (0, ow.h)(Dw.api),
            Ew = this.sampled === Uw ? this.censusAtStart : null;
          this.censusAtStart = hw, this.sampled = Uw, this.gpuTimed = Lw, this.gpuUs = ew;
          const Zw = null !== (ww = null === (Pw = (0, Kw.Z)((0, Fw.x)())) || void 0 === Pw ? void 0 : Pw.xJ()) && void 0 !== ww ? ww : 0;
          Cw(Gw(this.frames.take(), {
            windowMs: uw - this.windowStart,
            gpu: Qw,
            census: hw,
            censusBefore: Ew,
            gpuBytes: Zw,
            gpuBytesBefore: this.gpuBytes,
            pending: Uw.headerWord(pw.J.RenderPending),
            terrainDrawn: 0 !== (Uw.headerWord(pw.J.LoadSteps) & pw._.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const gw = window.bloxdRenderDebug;
          void 0 !== (null === gw || void 0 === gw ? void 0 : gw.meshMaterials) && (Cw(`mesh materials ${gw.meshMaterials}`), delete gw.meshMaterials), this.gpuBytes = Zw, this.windowStart = uw
        }, this.webGpu = "webgpu" === (null === ww || void 0 === ww ? void 0 : ww.backend), Cw(`${(0,sw.b)(ww)}; client ${Dw.m.client} (${Dw.m.reason})`), setInterval(this.yt, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Qw.n)(this.decoded)
      }
      frame(ww, Pw, Uw) {
        const Fw = performance.now();
        var Dw;
        this.session !== ww && (null === (Dw = window.bloxdRenderDebug) || void 0 === Dw || delete Dw.meshMaterials, this.slowFrames.restart(), this.stalls.restart());
        this.session = ww;
        const uw = ww.headerWord(pw.J.RenderUs);
        this.frames.frame(Uw.coreStartMs, Pw, "drawn" === Pw ? uw : 0);
        const jw = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(Fw).hiddenMs
          },
          Lw = this.slowFrames.frame({
            ...Uw,
            coreReturnedMs: ww.coreReturnedMs,
            coreEndMs: Fw,
            tickUs: ww.headerWord(pw.J.TickUs),
            renderUs: uw,
            ticks: ww.headerWord(pw.J.TicksRun),
            kind: Pw
          }, jw);
        null !== Lw && Cw(Lw);
        const Kw = (0, tw.k)(),
          ew = this.stalls.frame({
            ...Uw,
            coreEndMs: Fw,
            kind: Pw,
            census: !0 === (null === Kw || void 0 === Kw ? void 0 : Kw.isCoreRunning) ? (0, ow.h)(Kw.api) : null,
            gpuTimed: ww.headerWord(pw.J.GpuTimed),
            gpuUs: ww.headerWord(pw.J.GpuFrameUs)
          }, jw);
        null !== ew && Cw(ew)
      }
      coreErrors(ww) {
        for (const {
            code: Fw,
            detail: Dw
          }
          of ww) {
          var Pw, Uw;
          if (Fw >= pw.o.RenderDeviceLost && Fw <= pw.o.RenderSerialLinks) this.event(`render error ${(0,Lw.$d)(Fw)}${null!==(Pw=null===(Uw=(0,ew.g)(Fw,Dw))||void 0===Uw?void 0:Uw.words)&&void 0!==Pw?Pw:""} (detail ${Dw})`)
        }
      }
      reload(ww, Pw, Uw, Fw) {
        this.censusAtStart = null, this.event(`render reload: ${ww?"webgpu":"gl"} ${Uw}, losses ${Pw}${void 0===Fw?"":`: ${Fw}`}`)
      }
      glContextLost(ww, Pw, Uw) {
        const Fw = null === Pw || void 0 === Pw ? void 0 : Pw.split(" "),
          Dw = 3 === (null === Fw || void 0 === Fw ? void 0 : Fw.length) ? `vertex arrays ${Fw[0]}, keyed draws peak ${Fw[1]} (sweep floor ${Fw[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${ww?"in game":"at home"}: ${Dw}, render distance ${null!==Uw&&void 0!==Uw?Uw:"none"}`)
      }
      playable(ww) {
        Cw(function(ww) {
          let {
            at: Pw,
            sinceBoundMs: Uw,
            rendererBound: Fw,
            shownBy: Dw
          } = ww;
          return `first view playable at ${Pw} ms, ${null===Uw?"player never bound":`${Math.round(Uw)} ms since the player was bound`}, ${null!==Dw?`by the ${Dw.backstop} backstop, ${Dw.cause}`:Fw?"drawn whole":"no renderer"}`
        }(ww))
      }
      crashed(ww) {
        let {
          site: Pw,
          error: Uw,
          header: Fw
        } = ww;
        const Dw = null !== Fw && 0 !== Fw.lastError ? `, last error ${(0,Lw.$d)(Fw.lastError)} (detail ${Fw.lastErrorDetail})` : "",
          uw = Uw instanceof Error ? `${Uw.name}: ${Uw.message}` : null === Uw || void 0 === Uw ? "" : String(Uw);
        this.event(`core stopped at ${Pw}${Dw}${uw&&`: ${uw}`}`)
      }
      event(ww) {
        const Pw = this.events.admit(ww);
        null !== Pw && Cw(Pw)
      }
      restartWindow(ww) {
        this.frames.restart(), this.windowStart = ww;
        const Pw = this.session,
          Uw = (0, tw.k)();
        this.censusAtStart = null === Pw || Pw.isStopped || !0 !== (null === Uw || void 0 === Uw ? void 0 : Uw.isCoreRunning) ? null : (0, ow.h)(Uw.api), null === Pw || Pw.isStopped ? this.sampled = null : (this.sampled = Pw, this.gpuTimed = Pw.headerWord(pw.J.GpuTimed), this.gpuUs = Pw.headerWord(pw.J.GpuFrameUs))
      }
      logLinks(ww) {
        const Pw = window.bloxdRenderDebug;
        for (const Dw of this.programLines.failures(null === Pw || void 0 === Pw ? void 0 : Pw.linkFailures)) this.event(Dw);
        for (const Dw of this.programLines.linkLines(null === Pw || void 0 === Pw ? void 0 : Pw.linkLines)) Cw(Dw);
        const Uw = this.programLines.heldAtBackstop(null === Pw || void 0 === Pw ? void 0 : Pw.heldAtBackstop);
        null !== Uw && Cw(Uw);
        for (const Dw of this.programLines.summaryLines(null === Pw || void 0 === Pw ? void 0 : Pw.links, null === Pw || void 0 === Pw ? void 0 : Pw.programUse, ww, this.hidden.totals(ww))) Cw(Dw);
        const Fw = this.compileSummary.line(null === Pw || void 0 === Pw ? void 0 : Pw.compiles, ww);
        if (null !== Fw && Cw(Fw), void 0 !== (null === Pw || void 0 === Pw ? void 0 : Pw.prejoin) && Pw.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = Pw.prejoin;
          const ww = (0, uw.h)();
          Cw(`prejoin ${Pw.prejoin}${null===ww?"":`; ${ww}`}`)
        }
        void 0 !== (null === Pw || void 0 === Pw ? void 0 : Pw.underwaterPrewarm) && Pw.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = Pw.underwaterPrewarm, Cw(`underwater ${Pw.underwaterPrewarm}`))
      }
      logGrid() {
        var ww;
        const Pw = null === (ww = window.bloxdRenderDebug) || void 0 === ww ? void 0 : ww.gridFaces;
        this.gridLogged || void 0 === Pw || (this.gridLogged = !0, Cw(`gl1 grid ${Pw}`))
      }
      logRenderer() {
        var ww, Pw;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const Uw = window.bloxdRenderDebug,
          Fw = (0, jw.D)(),
          Dw = void 0 === (null === Uw || void 0 === Uw ? void 0 : Uw.parallelCompile) ? "" : `; parallel compile ${Uw.parallelCompile}`;
        Cw(`renderer gl ${Fw?`${Fw.vendor} / ${Fw.renderer}`:"(not read)"}; terrain fetch ${null!==(ww=null===Uw||void 0===Uw?void 0:Uw.fetch)&&void 0!==ww?ww:"(not noted)"}${Dw}`), Cw(`renderer caps ${null!==(Pw=null===Uw||void 0===Uw?void 0:Uw.caps)&&void 0!==Pw?Pw:"(not noted)"}`), (0, uw.f)(this.webGpu) && Cw("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let Rw = null;

    function Ow(ww) {
      return (0, Ew.i)(), Rw ??= new yw(ww), Rw
    }
  },
  7594: (ww, Pw, Uw) => {
    function Fw(ww) {
      if (null === ww) return "backend: none picked (no renderer build)";
      const Pw = ww.adapter ? `${ww.adapter.vendor}/${ww.adapter.architecture}` : "none";
      return `backend ${ww.backend}: reason ${ww.reason}, source ${ww.source}, adapter ${Pw}`
    }
    Uw.d(Pw, {
      b: () => Fw
    })
  },
  38221: (ww, Pw, Uw) => {
    function Fw(ww) {
      return `hidden ${ww.changes} changes, ${Math.round(ww.hiddenMs)} ms`
    }
    Uw.d(Pw, {
      e: () => Dw,
      f: () => Fw
    });
    class Dw {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(ww) {
        this.changes++, document.hidden ? this.hiddenSinceMs = ww : this.hiddenSinceMs >= 0 && (this.hiddenMs += ww - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(ww) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? ww - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44067: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      h: () => uw,
      j: () => pw
    });
    var Fw = Uw(43663),
      Dw = Uw(41463);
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

    function uw(ww) {
      if (ww.queries.drawCensus() < Fw.Ab.BYTES) return null;
      const Pw = ww.memoryData(ww.scratch(), Fw.Ab.BYTES, 4, "the draw census");
      return null === Pw ? null : {
        terrainOpaque: Fw.Ab.terrainOpaque(Pw, 0),
        terrainTransparent: Fw.Ab.terrainTransparent(Pw, 0),
        terrainPack: Fw.Ab.terrainPack(Pw, 0),
        earthSky: Fw.Ab.earthSky(Pw, 0),
        skyMeshes: Fw.Ab.skyMeshes(Pw, 0),
        regular: Fw.Ab.regular(Pw, 0),
        thin: Fw.Ab.thin(Pw, 0),
        line: Fw.Ab.line(Pw, 0),
        text: Fw.Ab.text(Pw, 0),
        particles: Fw.Ab.particles(Pw, 0),
        terrainParts: Fw.Ab.terrainParts(Pw, 0),
        terrainCompiling: Fw.Ab.terrainCompiling(Pw, 0),
        ringCopiesMax: Fw.Ab.ringCopiesMax(Pw, 0),
        ringBusyWrites: Fw.Ab.ringBusyWrites(Pw, 0),
        glCalls: Fw.Ab.glCalls(Pw, 0),
        glDraws: Fw.Ab.glDraws(Pw, 0),
        glBufferBinds: Fw.Ab.glBufferBinds(Pw, 0),
        glRangeBinds: Fw.Ab.glRangeBinds(Pw, 0),
        glAttributes: Fw.Ab.glAttributes(Pw, 0),
        glUniforms: Fw.Ab.glUniforms(Pw, 0),
        glBufferWrites: Fw.Ab.glBufferWrites(Pw, 0),
        glBufferBytes: Fw.Ab.glBufferBytes(Pw, 0),
        glTextureUploads: Fw.Ab.glTextureUploads(Pw, 0),
        glTextureBytes: Fw.Ab.glTextureBytes(Pw, 0),
        glPrograms: Fw.Ab.glPrograms(Pw, 0),
        glTextureBinds: Fw.Ab.glTextureBinds(Pw, 0)
      }
    }

    function jw(ww) {
      const {
        terrainOpaque: Pw,
        terrainTransparent: Uw,
        earthSky: Fw,
        skyMeshes: Dw,
        regular: uw,
        thin: jw,
        line: pw,
        text: ow,
        particles: Lw
      } = ww;
      return Pw + Uw + Fw + Dw + uw + jw + pw + ow + Lw
    }

    function pw() {
      const ww = (0, Dw.k)();
      return !0 === (null === ww || void 0 === ww ? void 0 : ww.isCoreRunning) ? function(ww) {
        const Pw = uw(ww);
        if (null === Pw) return [];
        const {
          terrainOpaque: Uw,
          terrainTransparent: Fw,
          terrainPack: Dw,
          earthSky: pw,
          skyMeshes: ow,
          regular: Lw,
          thin: Kw,
          line: tw,
          text: ew,
          particles: Qw
        } = Pw;
        return [{
          label: "Drawn",
          value: `${jw(Pw)}`
        }, {
          label: "Terrain",
          value: `${Uw} opaque / ${Fw} transparent (${Dw} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Lw} / ${Kw}`
        }, {
          label: "Text / Lines",
          value: `${ew} / ${tw}`
        }, {
          label: "Sky / Particles",
          value: `${pw+ow} / ${Qw}`
        }]
      }(ww.api) : []
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);