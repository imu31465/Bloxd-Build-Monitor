export const id = 70;
export const ids = [70];
export const modules = {
  56298: (kk, Rk, jk) => {
    jk.d(Rk, {
      startRenderLite: () => uk
    });
    var rk = jk(3369),
      Yk = jk(2471),
      Qk = jk(5941),
      wk = jk(803),
      Tk = jk(7802),
      ck = jk(44272),
      yk = jk(7800),
      Uk = jk(41557),
      Ak = jk(41718),
      Ck = jk(41659),
      Ek = jk(44125),
      Gk = jk(1720);
    var Lk = jk(6952),
      Dk = jk(38849);
    const bk = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Bk {
      constructor(kk) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = kk
      }
      line(kk, Rk) {
        const jk = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === kk || kk === this.noted || Rk - this.atMs < jk ? null : (this.noted = kk, this.lines++, this.atMs = Rk, `${this.label}: ${kk}`)
      }
    }
    class Ik {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Bk("gl links"), this.programUse = new Bk("gl programs")
      }
      linkLines(kk) {
        if (!kk) return [];
        const [Rk, ...jk] = kk.split("\n"), rk = Number(Rk), Yk = rk - this.linkLinesLogged, Qk = jk.slice(Math.max(0, -Yk));
        return this.linkLinesLogged = rk + jk.length, Yk > 0 ? [`gl link lines: ${Yk} not logged`, ...Qk] : Qk
      }
      failures(kk) {
        const Rk = kk ? kk.split(" ") : [],
          jk = Rk.slice(this.failuresLogged).map((kk => {
            var Rk;
            const [jk, rk] = kk.split(":"), Yk = null !== (Rk = bk.get(jk.slice(-1))) && void 0 !== Rk ? Rk : "";
            return `gl link failed: program row ${parseInt(jk)}${Yk}, read ${rk} ms after issue`
          }));
        return this.failuresLogged = Rk.length, jk
      }
      heldAtBackstop(kk) {
        return this.heldLogged || void 0 === kk ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${kk}`)
      }
      summaryLines(kk, Rk, jk, rk) {
        const Yk = this.links.line(kk, jk);
        return [Yk && `${Yk}; tab ${(0,Dk.e)(rk)}`, this.programUse.line(Rk, jk)].filter((kk => null !== kk))
      }
    }
    var dk = jk(7630),
      lk = jk(12726);
    class Sk {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(kk) {
        this.lastEndMs = -1, this.afterVisibility = kk
      }
      frame(kk) {
        if (kk.nested) return "nested";
        const Rk = this.lastEndMs >= 0 ? kk.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = kk.coreEndMs, this.afterVisibility = !1, Rk
      }
    }

    function qk(kk, Rk) {
      return "first" === kk ? "the first frame" : "visibility" === kk ? "the first frame since the tab was hidden or shown" : "nested" === kk ? "inside another frame's call" : `${(0,lk.c)(kk)} ms since the last frame's call${Rk>0?` (${Rk} animation frames skipped)`:""}`
    }
    class nk {
      constructor() {
        this.firstMs = -1, this.gap = new Sk, this.lines = 0, this.hiddenAtFirstMs = 0
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(kk, Rk) {
        this.firstMs < 0 && (this.firstMs = kk.enteredMs, this.hiddenAtFirstMs = Rk.hiddenMs);
        const jk = this.gap.frame(kk),
          rk = kk.enteredMs - this.firstMs - (Rk.hiddenMs - this.hiddenAtFirstMs);
        if (Rk.hidden || rk > 6e4 || this.lines >= 30) return null;
        if (kk.coreEndMs - kk.enteredMs < 100 && ("number" !== typeof jk || jk < 150)) return null;
        this.lines++;
        const Yk = function(kk, Rk) {
          const jk = kk.coreReturnedMs - kk.coreStartMs,
            rk = kk.tickUs / 1e3,
            Yk = kk.renderUs / 1e3;
          return `slow frame +${Math.round(kk.enteredMs)} (${kk.raf?"animation frame":"event's frame"}, ${kk.kind}): ${qk(Rk,kk.skippedAnimationFrames)}; feeds ${(0,lk.c)(kk.coreStartMs-kk.enteredMs)} ms, core ${(0,lk.c)(jk)} ms (before ticks ${(0,lk.c)(Math.max(0,jk-rk-Yk))}, ${kk.ticks} ticks ${(0,lk.c)(rk)}, render ${(0,lk.c)(Yk)}), events ${(0,lk.c)(kk.coreEndMs-kk.coreReturnedMs)} ms`
        }(kk, jk);
        return 30 === this.lines ? `${Yk}; later slow frames unlogged` : Yk
      }
    }
    const Kk = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      ak = 2 ** 31;

    function pk(kk, Rk) {
      const jk = {};
      for (const rk of Kk) {
        if (void 0 === Rk) {
          jk[rk] = kk[rk];
          continue
        }
        const Yk = kk[rk] - Rk[rk] >>> 0;
        if (Yk >= ak) return null;
        jk[rk] = Yk
      }
      return jk
    }

    function zk(kk) {
      return `${Math.round(kk/1024)} KB`
    }

    function Fk(kk) {
      const Rk = null === kk.draws ? "draws unread" : `${kk.draws} draws`;
      if (null === kk.gl) return `${kk.kind} ${Rk}, GL counts unread`;
      const jk = kk.gl;
      return 0 === jk.glCalls && null !== kk.draws && kk.draws > 0 ? `${kk.kind} ${Rk}` : `${kk.kind} ${Rk}, ${jk.glCalls} GL calls, ${jk.glBufferWrites} buffer writes ${zk(jk.glBufferBytes)}, ${jk.glTextureUploads} texture uploads ${zk(jk.glTextureBytes)}, ${jk.glPrograms} program switches`
    }
    class Hk {
      constructor() {
        this.gap = new Sk, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(kk, Rk) {
        const jk = this.work(kk),
          rk = this.gap.frame(kk);
        this.framesSeen = !0;
        let Yk = null;
        return ("number" === typeof rk && rk >= 1e3 || kk.coreEndMs - kk.enteredMs >= 1e3) && !Rk.hidden && this.lines < 10 && (this.lines++, Yk = function(kk, Rk, jk, rk) {
          const Yk = qk(Rk, kk.skippedAnimationFrames),
            Qk = 0 === jk.length ? "no frames before it seen" : jk.map(Fk).join(" | ");
          return `stalled frame +${Math.round(kk.enteredMs)} (${kk.kind}): ${Yk}, call ${(0,lk.c)(kk.coreEndMs-kk.enteredMs)} ms; the ${jk.length} frames before, oldest first: ${Qk}; itself: ${Fk(rk)}; ${function(kk){let Rk=0,jk=0;for(const rk of kk)Rk+=rk.gpuTimed,jk+=rk.gpuUs;return 0===Rk?"gpu timer read none back":`gpu timer read ${Rk} back, mean ${(0,lk.c)(jk/Rk/1e3)} ms`}([...jk,rk])}`
        }(kk, rk, this.before, jk), 10 === this.lines && (Yk += "; later stalled frames unlogged")), this.before.push(jk), this.before.length > 4 && this.before.shift(), Yk
      }
      work(kk) {
        const Rk = null === kk.census ? null : pk(kk.census),
          jk = null !== kk.census && null !== this.lastGl ? pk(kk.census, this.lastGl) : null,
          rk = null === this.lastGpuTimed ? 0 : kk.gpuTimed - this.lastGpuTimed >>> 0,
          Yk = null === this.lastGpuTimed ? 0 : kk.gpuUs - this.lastGpuUs >>> 0,
          Qk = rk >= ak || Yk >= ak ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: rk,
            gpuUs: Yk
          };
        return this.lastGl = Rk, this.lastGpuTimed = kk.gpuTimed, this.lastGpuUs = kk.gpuUs, {
          kind: kk.kind,
          draws: null === kk.census ? null : "drawn" === kk.kind ? (0, ck.e)(kk.census) : 0,
          gl: jk,
          ...Qk
        }
      }
    }
    class Zk {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(kk, Rk, jk) {
        if ("none" !== Rk && (this.frames++, "paced" === Rk && this.paced++, "drawn" === Rk)) {
          if (this.drawn++, this.renderUs += jk, this.renderUsMax = Math.max(this.renderUsMax, jk), null !== this.lastDrawnMs) {
            const Rk = kk - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, Rk), Rk >= 50 && this.longGaps++
          }
          this.lastDrawnMs = kk
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const kk = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, kk
      }
    }

    function tk(kk) {
      return (kk / 1048576).toFixed(1)
    }

    function Xk(kk, Rk) {
      const jk = kk / Rk;
      return jk >= 10 ? `${Math.round(jk)}` : jk.toFixed(1).replace(/\.0$/, "")
    }

    function xk(kk, Rk) {
      return `${(kk/Rk/1024).toFixed(1)} KiB`
    }
    const Jk = [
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
      Nk = 2 ** 31;

    function vk(kk, Rk) {
      const jk = Rk.windowMs / 1e3,
        rk = [`${Math.round(jk)}s: ${kk.drawn} drawn (${(kk.drawn/jk).toFixed(1)}/s), ${kk.paced} paced, ${kk.frames-kk.drawn-kk.paced} skipped`, `gap max ${Math.round(kk.gapMaxMs)} ms, ${kk.longGaps} over 50 ms`, `render cpu ${kk.drawn?(kk.renderUs/kk.drawn/1e3).toFixed(2):"-"} ms mean, ${(kk.renderUsMax/1e3).toFixed(1)} max`];
      null !== Rk.gpu && rk.push(`gpu ${Rk.gpu.timed?(Rk.gpu.us/Rk.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Rk.gpu.timed} timed`);
      const Yk = Rk.census;
      rk.push(null === Yk ? "draws none yet" : `draws ${(0,ck.e)(Yk)} (terrain ${Yk.terrainOpaque}+${Yk.terrainTransparent}, pack ${Yk.terrainPack}, meshes ${Yk.regular+Yk.thin+Yk.line+Yk.text} (${Yk.text} text, ${Yk.thin} thin, ${Yk.line} line), sky ${Yk.earthSky+Yk.skyMeshes}, particles ${Yk.particles})`), null !== Yk && Yk.ringCopiesMax > 0 && rk.push(`frame rings ${Yk.ringCopiesMax} copies max, ${Yk.ringBusyWrites} busy writes so far`);
      const Qk = null !== Yk && null !== Rk.censusBefore ? function(kk, Rk, jk) {
        const rk = jk => Rk[jk] - kk[jk] >>> 0,
          Yk = rk("glCalls");
        if (jk <= 0 || 0 === Yk || Yk >= Nk) return null;
        let Qk = Yk;
        const wk = [];
        for (const [Tk, ck, yk] of Jk) {
          const kk = rk(Tk),
            Rk = void 0 === yk ? 0 : rk(yk);
          if (Qk -= kk, Qk < 0 || Rk >= Nk) return null;
          wk.push(`${ck} ${Xk(kk,jk)}${void 0===yk?"":` of ${xk(Rk,jk)}`}`)
        }
        return `gl calls ${Xk(Yk,jk)} a drawn frame (${wk.join(", ")}, other ${Xk(Qk,jk)})`
      }(Rk.censusBefore, Yk, kk.drawn) : null;
      null !== Qk && rk.push(Qk);
      const wk = null === Rk.gpuBytesBefore ? "" : ` (${Rk.gpuBytes>=Rk.gpuBytesBefore?"+":"-"}${tk(Math.abs(Rk.gpuBytes-Rk.gpuBytesBefore))})`;
      return rk.push(`gpu mem ${tk(Rk.gpuBytes)} MiB${wk}`), rk.push(`pending ${Rk.pending}`, "terrain " + (Rk.terrainDrawn ? "drawn" : "not drawn yet")), Rk.eventsUnlogged > 0 && rk.push(`${Rk.eventsUnlogged} events unlogged`), rk.join("; ")
    }
    class fk {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(kk) {
        return this.logged >= 20 || this.seen.has(kk) ? (this.unlogged++, null) : (this.seen.add(kk), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${kk}` : kk)
      }
      takeUnlogged() {
        const kk = this.unlogged;
        return this.unlogged = 0, kk
      }
    }

    function ik(kk) {
      (0, Gk.k)("renderlite", kk)
    }
    class Vk {
      constructor(kk) {
        this.frames = new Zk, this.slowFrames = new nk, this.stalls = new Hk, this.decodeLines = 0, this.events = new fk, this.programLines = new Ik, this.compileSummary = new Bk("webgpu compiles"), this.hidden = new Dk.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = kk => {
          const Rk = this.decodeLines < 20 ? function(kk) {
            var Rk;
            const jk = kk.returnedMs - kk.startMs;
            return jk < 20 && kk.width * kk.height * 4 < 1048576 ? null : `image decode ${null===kk.url?"bytes":null!==(Rk=kk.url.split("?")[0].split("/").pop())&&void 0!==Rk?Rk:kk.url} ${kk.width}x${kk.height} (${Math.round(kk.bytes/1024)} KB PNG) +${Math.round(kk.startMs)}: call ${(0,lk.c)(jk)} ms, bitmap ${(0,lk.c)(kk.resolvedMs-kk.returnedMs)} ms after`
          }(kk) : null;
          null !== Rk && (this.decodeLines++, ik(Rk))
        }, this.visibilityChanged = () => {
          const kk = performance.now();
          this.hidden.changed(kk), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(kk)
        }, this.vA = () => {
          var kk, Rk;
          const jk = this.session,
            Yk = (0, Ak.i)(),
            Qk = performance.now();
          var wk;
          if (this.logLinks(Qk), this.logGrid(), null === jk || jk.isStopped || !0 !== (null === Yk || void 0 === Yk ? void 0 : Yk.isCoreRunning)) return null === (wk = window.bloxdRenderDebug) || void 0 === wk || delete wk.meshMaterials, void this.restartWindow(Qk);
          if (document.hidden) return;
          if (Qk - this.windowStart < 2500) return;
          if (! function(kk) {
              return kk < 12 || (kk - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const yk = jk.headerWord(Tk.K.GpuTimed),
            Ck = jk.headerWord(Tk.K.GpuFrameUs),
            Ek = this.sampled === jk ? {
              timed: yk - this.gpuTimed >>> 0,
              us: Ck - this.gpuUs >>> 0
            } : null,
            Gk = (0, ck.h)(Yk.api),
            Lk = this.sampled === jk ? this.censusAtStart : null;
          this.censusAtStart = Gk, this.sampled = jk, this.gpuTimed = yk, this.gpuUs = Ck;
          const Dk = null !== (kk = null === (Rk = (0, Uk.pb)((0, rk.u)())) || void 0 === Rk ? void 0 : Rk.rM()) && void 0 !== kk ? kk : 0;
          ik(vk(this.frames.take(), {
            windowMs: Qk - this.windowStart,
            gpu: Ek,
            census: Gk,
            censusBefore: Lk,
            gpuBytes: Dk,
            gpuBytesBefore: this.gpuBytes,
            pending: jk.headerWord(Tk.K.RenderPending),
            terrainDrawn: 0 !== (jk.headerWord(Tk.K.LoadSteps) & Tk.V.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const bk = window.bloxdRenderDebug;
          void 0 !== (null === bk || void 0 === bk ? void 0 : bk.meshMaterials) && (ik(`mesh materials ${bk.meshMaterials}`), delete bk.meshMaterials), this.gpuBytes = Dk, this.windowStart = Qk
        }, this.webGpu = "webgpu" === (null === kk || void 0 === kk ? void 0 : kk.backend), ik(`${(0,dk.e)(kk)}; client ${Yk.r.client} (${Yk.r.reason})`), setInterval(this.vA, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Ek.l)(this.decoded)
      }
      frame(kk, Rk, jk) {
        const rk = performance.now();
        var Yk;
        this.session !== kk && (null === (Yk = window.bloxdRenderDebug) || void 0 === Yk || delete Yk.meshMaterials, this.slowFrames.restart(), this.stalls.restart());
        this.session = kk;
        const Qk = kk.headerWord(Tk.K.RenderUs);
        this.frames.frame(jk.coreStartMs, Rk, "drawn" === Rk ? Qk : 0);
        const wk = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(rk).hiddenMs
          },
          yk = this.slowFrames.frame({
            ...jk,
            coreReturnedMs: kk.coreReturnedMs,
            coreEndMs: rk,
            tickUs: kk.headerWord(Tk.K.TickUs),
            renderUs: Qk,
            ticks: kk.headerWord(Tk.K.TicksRun),
            kind: Rk
          }, wk);
        null !== yk && ik(yk);
        const Uk = (0, Ak.i)(),
          Ck = this.stalls.frame({
            ...jk,
            coreEndMs: rk,
            kind: Rk,
            census: !0 === (null === Uk || void 0 === Uk ? void 0 : Uk.isCoreRunning) ? (0, ck.h)(Uk.api) : null,
            gpuTimed: kk.headerWord(Tk.K.GpuTimed),
            gpuUs: kk.headerWord(Tk.K.GpuFrameUs)
          }, wk);
        null !== Ck && ik(Ck)
      }
      coreErrors(kk) {
        for (const {
            code: rk,
            detail: Yk
          }
          of kk) {
          var Rk, jk;
          if (rk >= Tk.m.RenderDeviceLost && rk <= Tk.m.RenderSerialLinks) this.event(`render error ${(0,yk.be)(rk)}${null!==(Rk=null===(jk=(0,Ck.l)(rk,Yk))||void 0===jk?void 0:jk.words)&&void 0!==Rk?Rk:""} (detail ${Yk})`)
        }
      }
      reload(kk, Rk, jk, rk) {
        this.censusAtStart = null, this.event(`render reload: ${kk?"webgpu":"gl"} ${jk}, losses ${Rk}${void 0===rk?"":`: ${rk}`}`)
      }
      glContextLost(kk, Rk, jk) {
        const rk = null === Rk || void 0 === Rk ? void 0 : Rk.split(" "),
          Yk = 3 === (null === rk || void 0 === rk ? void 0 : rk.length) ? `vertex arrays ${rk[0]}, keyed draws peak ${rk[1]} (sweep floor ${rk[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${kk?"in game":"at home"}: ${Yk}, render distance ${null!==jk&&void 0!==jk?jk:"none"}`)
      }
      playable(kk) {
        ik(function(kk) {
          let {
            at: Rk,
            sinceBoundMs: jk,
            rendererBound: rk,
            shownBy: Yk
          } = kk;
          return `first view playable at ${Rk} ms, ${null===jk?"player never bound":`${Math.round(jk)} ms since the player was bound`}, ${null!==Yk?`by the ${Yk.backstop} backstop, ${Yk.cause}`:rk?"drawn whole":"no renderer"}`
        }(kk))
      }
      crashed(kk) {
        let {
          site: Rk,
          error: jk,
          header: rk
        } = kk;
        const Yk = null !== rk && 0 !== rk.lastError ? `, last error ${(0,yk.be)(rk.lastError)} (detail ${rk.lastErrorDetail})` : "",
          Qk = jk instanceof Error ? `${jk.name}: ${jk.message}` : null === jk || void 0 === jk ? "" : String(jk);
        this.event(`core stopped at ${Rk}${Yk}${Qk&&`: ${Qk}`}`)
      }
      event(kk) {
        const Rk = this.events.admit(kk);
        null !== Rk && ik(Rk)
      }
      restartWindow(kk) {
        this.frames.restart(), this.windowStart = kk;
        const Rk = this.session,
          jk = (0, Ak.i)();
        this.censusAtStart = null === Rk || Rk.isStopped || !0 !== (null === jk || void 0 === jk ? void 0 : jk.isCoreRunning) ? null : (0, ck.h)(jk.api), null === Rk || Rk.isStopped ? this.sampled = null : (this.sampled = Rk, this.gpuTimed = Rk.headerWord(Tk.K.GpuTimed), this.gpuUs = Rk.headerWord(Tk.K.GpuFrameUs))
      }
      logLinks(kk) {
        const Rk = window.bloxdRenderDebug;
        for (const Yk of this.programLines.failures(null === Rk || void 0 === Rk ? void 0 : Rk.linkFailures)) this.event(Yk);
        for (const Yk of this.programLines.linkLines(null === Rk || void 0 === Rk ? void 0 : Rk.linkLines)) ik(Yk);
        const jk = this.programLines.heldAtBackstop(null === Rk || void 0 === Rk ? void 0 : Rk.heldAtBackstop);
        null !== jk && ik(jk);
        for (const Yk of this.programLines.summaryLines(null === Rk || void 0 === Rk ? void 0 : Rk.links, null === Rk || void 0 === Rk ? void 0 : Rk.programUse, kk, this.hidden.totals(kk))) ik(Yk);
        const rk = this.compileSummary.line(null === Rk || void 0 === Rk ? void 0 : Rk.compiles, kk);
        if (null !== rk && ik(rk), void 0 !== (null === Rk || void 0 === Rk ? void 0 : Rk.prejoin) && Rk.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = Rk.prejoin;
          const kk = (0, Qk.g)();
          ik(`prejoin ${Rk.prejoin}${null===kk?"":`; ${kk}`}`)
        }
        void 0 !== (null === Rk || void 0 === Rk ? void 0 : Rk.underwaterPrewarm) && Rk.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = Rk.underwaterPrewarm, ik(`underwater ${Rk.underwaterPrewarm}`))
      }
      logGrid() {
        var kk;
        const Rk = null === (kk = window.bloxdRenderDebug) || void 0 === kk ? void 0 : kk.gridFaces;
        this.gridLogged || void 0 === Rk || (this.gridLogged = !0, ik(`gl1 grid ${Rk}`))
      }
      logRenderer() {
        var kk, Rk;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const jk = window.bloxdRenderDebug,
          rk = (0, wk.y)(),
          Yk = void 0 === (null === jk || void 0 === jk ? void 0 : jk.parallelCompile) ? "" : `; parallel compile ${jk.parallelCompile}`;
        ik(`renderer gl ${rk?`${rk.vendor} / ${rk.renderer}`:"(not read)"}; terrain fetch ${null!==(kk=null===jk||void 0===jk?void 0:jk.fetch)&&void 0!==kk?kk:"(not noted)"}${Yk}`), ik(`renderer caps ${null!==(Rk=null===jk||void 0===jk?void 0:jk.caps)&&void 0!==Rk?Rk:"(not noted)"}`), (0, Qk.e)(this.webGpu) && ik("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let sk = null;

    function uk(kk) {
      return (0, Lk.f)(), sk ??= new Vk(kk), sk
    }
  },
  7630: (kk, Rk, jk) => {
    function rk(kk) {
      if (null === kk) return "backend: none picked (no renderer build)";
      const Rk = kk.adapter ? `${kk.adapter.vendor}/${kk.adapter.architecture}` : "none";
      return `backend ${kk.backend}: reason ${kk.reason}, source ${kk.source}, adapter ${Rk}`
    }
    jk.d(Rk, {
      e: () => rk
    })
  },
  38849: (kk, Rk, jk) => {
    function rk(kk) {
      return `hidden ${kk.changes} changes, ${Math.round(kk.hiddenMs)} ms`
    }
    jk.d(Rk, {
      b: () => Yk,
      e: () => rk
    });
    class Yk {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(kk) {
        this.changes++, document.hidden ? this.hiddenSinceMs = kk : this.hiddenSinceMs >= 0 && (this.hiddenMs += kk - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(kk) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? kk - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44272: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      h: () => Qk,
      i: () => Tk
    });
    var rk = jk(43858),
      Yk = jk(41718);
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

    function Qk(kk) {
      if (kk.queries.drawCensus() < rk.Eb.BYTES) return null;
      const Rk = kk.memoryData(kk.scratch(), rk.Eb.BYTES, 4, "the draw census");
      return null === Rk ? null : {
        terrainOpaque: rk.Eb.terrainOpaque(Rk, 0),
        terrainTransparent: rk.Eb.terrainTransparent(Rk, 0),
        terrainPack: rk.Eb.terrainPack(Rk, 0),
        earthSky: rk.Eb.earthSky(Rk, 0),
        skyMeshes: rk.Eb.skyMeshes(Rk, 0),
        regular: rk.Eb.regular(Rk, 0),
        thin: rk.Eb.thin(Rk, 0),
        line: rk.Eb.line(Rk, 0),
        text: rk.Eb.text(Rk, 0),
        particles: rk.Eb.particles(Rk, 0),
        terrainParts: rk.Eb.terrainParts(Rk, 0),
        terrainCompiling: rk.Eb.terrainCompiling(Rk, 0),
        ringCopiesMax: rk.Eb.ringCopiesMax(Rk, 0),
        ringBusyWrites: rk.Eb.ringBusyWrites(Rk, 0),
        glCalls: rk.Eb.glCalls(Rk, 0),
        glDraws: rk.Eb.glDraws(Rk, 0),
        glBufferBinds: rk.Eb.glBufferBinds(Rk, 0),
        glRangeBinds: rk.Eb.glRangeBinds(Rk, 0),
        glAttributes: rk.Eb.glAttributes(Rk, 0),
        glUniforms: rk.Eb.glUniforms(Rk, 0),
        glBufferWrites: rk.Eb.glBufferWrites(Rk, 0),
        glBufferBytes: rk.Eb.glBufferBytes(Rk, 0),
        glTextureUploads: rk.Eb.glTextureUploads(Rk, 0),
        glTextureBytes: rk.Eb.glTextureBytes(Rk, 0),
        glPrograms: rk.Eb.glPrograms(Rk, 0),
        glTextureBinds: rk.Eb.glTextureBinds(Rk, 0)
      }
    }

    function wk(kk) {
      const {
        terrainOpaque: Rk,
        terrainTransparent: jk,
        earthSky: rk,
        skyMeshes: Yk,
        regular: Qk,
        thin: wk,
        line: Tk,
        text: ck,
        particles: yk
      } = kk;
      return Rk + jk + rk + Yk + Qk + wk + Tk + ck + yk
    }

    function Tk() {
      const kk = (0, Yk.i)();
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.isCoreRunning) ? function(kk) {
        const Rk = Qk(kk);
        if (null === Rk) return [];
        const {
          terrainOpaque: jk,
          terrainTransparent: rk,
          terrainPack: Yk,
          earthSky: Tk,
          skyMeshes: ck,
          regular: yk,
          thin: Uk,
          line: Ak,
          text: Ck,
          particles: Ek
        } = Rk;
        return [{
          label: "Drawn",
          value: `${wk(Rk)}`
        }, {
          label: "Terrain",
          value: `${jk} opaque / ${rk} transparent (${Yk} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${yk} / ${Uk}`
        }, {
          label: "Text / Lines",
          value: `${Ck} / ${Ak}`
        }, {
          label: "Sky / Particles",
          value: `${Tk+ck} / ${Ek}`
        }]
      }(kk.api) : []
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);