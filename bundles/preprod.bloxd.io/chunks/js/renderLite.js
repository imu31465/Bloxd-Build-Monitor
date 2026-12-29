export const id = 68;
export const ids = [68];
export const modules = {
  56163: (kk, ek, Ck) => {
    Ck.d(ek, {
      startRenderLite: () => mk
    });
    var Xk = Ck(3568),
      Sk = Ck(2607),
      Tk = Ck(6489),
      wk = Ck(782),
      ik = Ck(8612),
      Gk = Ck(45092),
      Vk = Ck(8610),
      Yk = Ck(42435),
      dk = Ck(42602),
      uk = Ck(42533),
      Kk = Ck(44948),
      Qk = Ck(2417);
    var Jk = Ck(7671),
      Pk = Ck(44960);
    const xk = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class ck {
      constructor(kk) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = kk
      }
      line(kk, ek) {
        const Ck = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === kk || kk === this.noted || ek - this.atMs < Ck ? null : (this.noted = kk, this.lines++, this.atMs = ek, `${this.label}: ${kk}`)
      }
    }
    class Ak {
      constructor() {
        this.entriesLogged = 0, this.linesLogged = 0, this.stuckLines = 0, this.running = void 0, this.runningLogged = void 0
      }
      lines(kk) {
        const ek = null === kk || void 0 === kk ? void 0 : kk.compilesRunning;
        if (void 0 === kk || void 0 === ek) return [];
        const Ck = ek === this.running && ek !== this.runningLogged && !ek.startsWith("running 0;");
        this.running = ek;
        const Xk = [];
        let Sk = "";
        const Tk = kk => {
          "" !== Sk && this.text(`${Sk} ${kk}`, ek).length > 350 && (Xk.push(this.logged(Sk, ek)), Sk = ""), Sk += "" === Sk ? kk : ` ${kk}`
        };
        let wk = 0,
          ik = 0,
          Gk = 0;
        for (let dk = kk[`compileTime${this.entriesLogged}`]; void 0 !== dk; dk = kk[`compileTime${this.entriesLogged}`]) {
          var Vk, Yk;
          this.entriesLogged++;
          const kk = /:(\d+)(-\S+)?$/.exec(dk),
            ek = Number(null !== (Vk = null === kk || void 0 === kk ? void 0 : kk[1]) && void 0 !== Vk ? Vk : 1 / 0),
            Ck = null !== (Yk = null === kk || void 0 === kk ? void 0 : kk[2]) && void 0 !== Yk ? Yk : "";
          ek >= 250 || Ck.endsWith("-failed") ? Tk(dk) : (wk++, "-blocking" === Ck && (ik++, Gk += ek))
        }
        return wk > 0 && Tk(`+${wk} under 250 ms${ik>0?`, ${ik} blocking ${Gk} ms`:""}`), "" !== Sk ? Xk.push(this.logged(Sk, ek)) : Ck && this.stuckLines < 20 && (this.stuckLines++, Xk.push(this.logged("none ended", ek))), Xk
      }
      soFar(kk) {
        var ek, Ck;
        const Xk = null === kk || void 0 === kk ? void 0 : kk.compilesRunning;
        if (void 0 === Xk) return null;
        return `compiles running ${null!==(ek=null===(Ck=/^running (\d+)/.exec(Xk))||void 0===Ck?void 0:Ck[1])&&void 0!==ek?ek:"?"}${Xk.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
      }
      text(kk, ek) {
        return `webgpu compile times ${this.linesLogged+1}: ${kk}; ${ek}`
      }
      logged(kk, ek) {
        const Ck = this.text(kk, ek);
        return this.linesLogged++, this.runningLogged = ek, Ck
      }
    }
    class yk {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new ck("gl links"), this.programUse = new ck("gl programs")
      }
      linkLines(kk) {
        if (!kk) return [];
        const [ek, ...Ck] = kk.split("\n"), Xk = Number(ek), Sk = Xk - this.linkLinesLogged, Tk = Ck.slice(Math.max(0, -Sk));
        return this.linkLinesLogged = Xk + Ck.length, Sk > 0 ? [`gl link lines: ${Sk} not logged`, ...Tk] : Tk
      }
      failures(kk) {
        const ek = kk ? kk.split(" ") : [],
          Ck = ek.slice(this.failuresLogged).map((kk => {
            var ek;
            const [Ck, Xk] = kk.split(":"), Sk = null !== (ek = xk.get(Ck.slice(-1))) && void 0 !== ek ? ek : "";
            return `gl link failed: program row ${parseInt(Ck)}${Sk}, read ${Xk} ms after issue`
          }));
        return this.failuresLogged = ek.length, Ck
      }
      heldAtBackstop(kk) {
        return this.heldLogged || void 0 === kk ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${kk}`)
      }
      summaryLines(kk, ek, Ck, Xk) {
        const Sk = this.links.line(kk, Ck);
        return [Sk && `${Sk}; tab ${(0,Pk.g)(Xk)}`, this.programUse.line(ek, Ck)].filter((kk => null !== kk))
      }
    }
    var Uk = Ck(8345),
      Rk = Ck(13772);
    class lk {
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
        const ek = this.lastEndMs >= 0 ? kk.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = kk.coreEndMs, this.afterVisibility = !1, ek
      }
    }

    function pk(kk, ek) {
      return "first" === kk ? "the first frame" : "visibility" === kk ? "the first frame since the tab was hidden or shown" : "nested" === kk ? "inside another frame's call" : `${(0,Rk.c)(kk)} ms since the last frame's call${ek>0?` (${ek} animation frames skipped)`:""}`
    }
    class nk {
      constructor(kk, ek) {
        this.max = kk, this.unlogged = ek, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(kk) {
        return this.used++, this.used === this.max ? `${kk}; ${this.unlogged}` : kk
      }
    }
    class fk {
      constructor() {
        this.firstMs = -1, this.gap = new lk, this.lines = new nk(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new nk(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(kk, ek) {
        this.viewMs < 0 && (this.viewMs = kk, this.hiddenAtViewMs = ek)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(kk, ek) {
        this.firstMs < 0 && (this.firstMs = kk.enteredMs, this.hiddenAtFirstMs = ek.hiddenMs);
        const Ck = this.gap.frame(kk);
        if (ek.hidden || kk.coreEndMs - kk.enteredMs < 100 && ("number" !== typeof Ck || Ck < 150)) return null;
        const Xk = this.viewMs >= 0 && kk.enteredMs >= this.viewMs ? kk.enteredMs - this.viewMs : null;
        if (null !== Xk && Xk - (ek.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(Zk(kk, Ck, Xk)) : null;
        return kk.enteredMs - this.firstMs - (ek.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(Zk(kk, Ck, Xk))
      }
    }

    function Zk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Xk = kk.coreReturnedMs - kk.coreStartMs,
        Sk = kk.tickUs / 1e3,
        Tk = kk.renderUs / 1e3,
        wk = null === Ck ? "" : `, view +${Math.round(Ck)}`;
      return `slow frame +${Math.round(kk.enteredMs)} (${function(kk){switch(kk.caller){case"animationFrame":return kk.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(kk)}, ${kk.kind}${wk}): ${pk(ek,kk.skippedAnimationFrames)}; feeds ${(0,Rk.c)(kk.coreStartMs-kk.enteredMs)} ms, core ${(0,Rk.c)(Xk)} ms (before ticks ${(0,Rk.c)(Math.max(0,Xk-Sk-Tk))}, ${kk.ticks} ticks ${(0,Rk.c)(Sk)}, render ${(0,Rk.c)(Tk)}), events ${(0,Rk.c)(kk.coreEndMs-kk.coreReturnedMs)} ms; net ${(0,Rk.c)(kk.netUs/1e3)} ms, kept ${kk.netKept} B, streak ${kk.netStreak}${kk.netAll?", read all":""}` + function(kk) {
        if (0 === kk.renderUs) return "";
        const ek = Math.max(0, kk.renderUs - kk.sendsUs - kk.prepUs - kk.drawUs - kk.emitUs);
        return `; render split: sends ${(0,Rk.c)(kk.sendsUs/1e3)}, prep ${(0,Rk.c)(kk.prepUs/1e3)}, gl ${(0,Rk.c)(kk.drawUs/1e3)}, emit ${(0,Rk.c)(kk.emitUs/1e3)}, other ${(0,Rk.c)(ek/1e3)}`
      }(kk) + function(kk) {
        if (0 === kk.eventsReadMs) return "";
        const ek = 0 === kk.afterWalkMs ? kk.coreEndMs : kk.afterWalkMs,
          Ck = kk.eventsReadMs - kk.coreReturnedMs;
        return `; events split: read ${(0,Rk.c)(Ck)}, walk ${(0,Rk.c)(ek-kk.eventsReadMs)}, after ${(0,Rk.c)(kk.coreEndMs-ek)}`
      }(kk)
    }
    const ak = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      qk = 2 ** 31;

    function bk(kk, ek) {
      const Ck = {};
      for (const Xk of ak) {
        if (void 0 === ek) {
          Ck[Xk] = kk[Xk];
          continue
        }
        const Sk = kk[Xk] - ek[Xk] >>> 0;
        if (Sk >= qk) return null;
        Ck[Xk] = Sk
      }
      return Ck
    }

    function rk(kk) {
      return `${Math.round(kk/1024)} KB`
    }

    function Mk(kk) {
      const ek = null === kk.draws ? "draws unread" : `${kk.draws} draws`;
      if (null === kk.gl) return `${kk.kind} ${ek}, GL counts unread`;
      const Ck = kk.gl;
      return 0 === Ck.glCalls && null !== kk.draws && kk.draws > 0 ? `${kk.kind} ${ek}` : `${kk.kind} ${ek}, ${Ck.glCalls} GL calls, ${Ck.glBufferWrites} buffer writes ${rk(Ck.glBufferBytes)}, ${Ck.glTextureUploads} texture uploads ${rk(Ck.glTextureBytes)}, ${Ck.glPrograms} program switches`
    }
    class jk {
      constructor() {
        this.gap = new lk, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(kk, ek) {
        const Ck = this.work(kk),
          Xk = this.gap.frame(kk);
        this.framesSeen = !0;
        let Sk = null;
        return ("number" === typeof Xk && Xk >= 1e3 || kk.coreEndMs - kk.enteredMs >= 1e3) && !ek.hidden && this.lines < 10 && (this.lines++, Sk = function(kk, ek, Ck, Xk) {
          const Sk = pk(ek, kk.skippedAnimationFrames),
            Tk = 0 === Ck.length ? "no frames before it seen" : Ck.map(Mk).join(" | ");
          return `stalled frame +${Math.round(kk.enteredMs)} (${kk.kind}): ${Sk}, call ${(0,Rk.c)(kk.coreEndMs-kk.enteredMs)} ms; the ${Ck.length} frames before, oldest first: ${Tk}; itself: ${Mk(Xk)}; ${function(kk){let ek=0,Ck=0;for(const Xk of kk)ek+=Xk.gpuTimed,Ck+=Xk.gpuUs;return 0===ek?"gpu timer read none back":`gpu timer read ${ek} back, mean ${(0,Rk.c)(Ck/ek/1e3)} ms`}([...Ck,Xk])}`
        }(kk, Xk, this.before, Ck), 10 === this.lines && (Sk += "; later stalled frames unlogged")), this.before.push(Ck), this.before.length > 4 && this.before.shift(), Sk
      }
      work(kk) {
        const ek = null === kk.census ? null : bk(kk.census),
          Ck = null !== kk.census && null !== this.lastGl ? bk(kk.census, this.lastGl) : null,
          Xk = null === this.lastGpuTimed ? 0 : kk.gpuTimed - this.lastGpuTimed >>> 0,
          Sk = null === this.lastGpuTimed ? 0 : kk.gpuUs - this.lastGpuUs >>> 0,
          Tk = Xk >= qk || Sk >= qk ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: Xk,
            gpuUs: Sk
          };
        return this.lastGl = ek, this.lastGpuTimed = kk.gpuTimed, this.lastGpuUs = kk.gpuUs, {
          kind: kk.kind,
          draws: null === kk.census ? null : "drawn" === kk.kind ? (0, Gk.d)(kk.census) : 0,
          gl: Ck,
          ...Tk
        }
      }
    }
    class Lk {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(kk, ek, Ck) {
        if ("none" !== ek && (this.frames++, "paced" === ek && this.paced++, "drawn" === ek)) {
          if (this.drawn++, this.renderUs += Ck, this.renderUsMax = Math.max(this.renderUsMax, Ck), null !== this.lastDrawnMs) {
            const ek = kk - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, ek), ek >= 50 && this.longGaps++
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

    function zk(kk) {
      return (kk / 1048576).toFixed(1)
    }

    function hk(kk, ek) {
      const Ck = kk / ek;
      return Ck >= 10 ? `${Math.round(Ck)}` : Ck.toFixed(1).replace(/\.0$/, "")
    }

    function Dk(kk, ek) {
      return `${(kk/ek/1024).toFixed(1)} KiB`
    }
    const Ek = [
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
      sk = 2 ** 31;

    function Ik(kk, ek) {
      const Ck = ek.windowMs / 1e3,
        Xk = [`${Math.round(Ck)}s: ${kk.drawn} drawn (${(kk.drawn/Ck).toFixed(1)}/s), ${kk.paced} paced, ${kk.frames-kk.drawn-kk.paced} skipped`, `gap max ${Math.round(kk.gapMaxMs)} ms, ${kk.longGaps} over 50 ms`, ...null === ek.compiles ? [] : [ek.compiles], `render cpu ${kk.drawn?(kk.renderUs/kk.drawn/1e3).toFixed(2):"-"} ms mean, ${(kk.renderUsMax/1e3).toFixed(1)} max`];
      null !== ek.gpu && Xk.push(`gpu ${ek.gpu.timed?(ek.gpu.us/ek.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${ek.gpu.timed} timed`);
      const Sk = ek.census;
      Xk.push(null === Sk ? "draws none yet" : `draws ${(0,Gk.d)(Sk)} (terrain ${Sk.terrainOpaque}+${Sk.terrainTransparent}, pack ${Sk.terrainPack}, meshes ${Sk.regular+Sk.thin+Sk.line+Sk.text} (${Sk.text} text, ${Sk.thin} thin, ${Sk.line} line), sky ${Sk.earthSky+Sk.skyMeshes}, particles ${Sk.particles})`), null !== Sk && Sk.ringCopiesMax > 0 && Xk.push(`frame rings ${Sk.ringCopiesMax} copies max, ${Sk.ringBusyWrites} busy writes so far`);
      const Tk = null !== Sk && null !== ek.censusBefore ? function(kk, ek, Ck) {
        const Xk = Ck => ek[Ck] - kk[Ck] >>> 0,
          Sk = Xk("glCalls");
        if (Ck <= 0 || 0 === Sk || Sk >= sk) return null;
        let Tk = Sk;
        const wk = [];
        for (const [ik, Gk, Vk] of Ek) {
          const kk = Xk(ik),
            ek = void 0 === Vk ? 0 : Xk(Vk);
          if (Tk -= kk, Tk < 0 || ek >= sk) return null;
          wk.push(`${Gk} ${hk(kk,Ck)}${void 0===Vk?"":` of ${Dk(ek,Ck)}`}`)
        }
        return `gl calls ${hk(Sk,Ck)} a drawn frame (${wk.join(", ")}, other ${hk(Tk,Ck)})`
      }(ek.censusBefore, Sk, kk.drawn) : null;
      null !== Tk && Xk.push(Tk);
      const wk = null === ek.gpuBytesBefore ? "" : ` (${ek.gpuBytes>=ek.gpuBytesBefore?"+":"-"}${zk(Math.abs(ek.gpuBytes-ek.gpuBytesBefore))})`;
      return Xk.push(`gpu mem ${zk(ek.gpuBytes)} MiB${wk}`), Xk.push(`pending ${ek.pending}`, "terrain " + (ek.terrainDrawn ? "drawn" : "not drawn yet")), ek.eventsUnlogged > 0 && Xk.push(`${ek.eventsUnlogged} events unlogged`), Xk.join("; ")
    }
    class tk {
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

    function Wk(kk) {
      (0, Qk.i)("renderlite", kk)
    }
    class Hk {
      constructor(kk) {
        this.frames = new Lk, this.slowFrames = new fk, this.stalls = new jk, this.decodeLines = 0, this.events = new tk, this.programLines = new yk, this.compileSummary = new ck("webgpu compiles"), this.compileTimes = new Ak, this.hidden = new Pk.c, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = kk => {
          const ek = this.decodeLines < 20 ? function(kk) {
            var ek;
            const Ck = kk.returnedMs - kk.startMs;
            return Ck < 20 && kk.width * kk.height * 4 < 1048576 ? null : `image decode ${null===kk.url?"bytes":null!==(ek=kk.url.split("?")[0].split("/").pop())&&void 0!==ek?ek:kk.url} ${kk.width}x${kk.height} (${Math.round(kk.bytes/1024)} KB PNG) +${Math.round(kk.startMs)}: call ${(0,Rk.c)(Ck)} ms, bitmap ${(0,Rk.c)(kk.resolvedMs-kk.returnedMs)} ms after`
          }(kk) : null;
          null !== ek && (this.decodeLines++, Wk(ek))
        }, this.visibilityChanged = () => {
          const kk = performance.now();
          this.hidden.changed(kk), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(kk)
        }, this.pd = () => {
          var kk, ek;
          const Ck = this.session,
            Sk = (0, dk.f)(),
            Tk = performance.now();
          var wk;
          if (this.logLinks(Tk), this.logGrid(), null === Ck || Ck.isStopped || !0 !== (null === Sk || void 0 === Sk ? void 0 : Sk.isCoreRunning)) return null === (wk = window.bloxdRenderDebug) || void 0 === wk || delete wk.meshMaterials, void this.restartWindow(Tk);
          if (document.hidden) return;
          if (Tk - this.windowStart < 2500) return;
          if (! function(kk) {
              return kk < 12 || (kk - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const Vk = Ck.headerWord(ik.ob.GpuTimed),
            uk = Ck.headerWord(ik.ob.GpuFrameUs),
            Kk = this.sampled === Ck ? {
              timed: Vk - this.gpuTimed >>> 0,
              us: uk - this.gpuUs >>> 0
            } : null,
            Qk = (0, Gk.g)(Sk.api),
            Jk = this.sampled === Ck ? this.censusAtStart : null;
          this.censusAtStart = Qk, this.sampled = Ck, this.gpuTimed = Vk, this.gpuUs = uk;
          const Pk = null !== (kk = null === (ek = (0, Yk.ub)((0, Xk.v)())) || void 0 === ek ? void 0 : ek.lN()) && void 0 !== kk ? kk : 0;
          Wk(Ik(this.frames.take(), {
            windowMs: Tk - this.windowStart,
            gpu: Kk,
            census: Qk,
            censusBefore: Jk,
            gpuBytes: Pk,
            gpuBytesBefore: this.gpuBytes,
            pending: Ck.headerWord(ik.ob.RenderPending),
            terrainDrawn: 0 !== (Ck.headerWord(ik.ob.LoadSteps) & ik.Eb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged(),
            compiles: this.compileTimes.soFar(window.bloxdRenderDebug)
          }));
          const xk = window.bloxdRenderDebug;
          void 0 !== (null === xk || void 0 === xk ? void 0 : xk.meshMaterials) && (Wk(`mesh materials ${xk.meshMaterials}`), delete xk.meshMaterials), this.gpuBytes = Pk, this.windowStart = Tk
        }, this.webGpu = "webgpu" === (null === kk || void 0 === kk ? void 0 : kk.backend), Wk(`${(0,Uk.e)(kk)}; client ${Sk.l.client} (${Sk.l.reason})`), setInterval(this.pd, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Kk.k)(this.decoded)
      }
      frame(kk, ek, Ck) {
        const Xk = performance.now();
        var Sk;
        this.session !== kk && (null === (Sk = window.bloxdRenderDebug) || void 0 === Sk || delete Sk.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), kk.timesEvents = !0);
        this.session = kk;
        const Tk = kk.headerWord(ik.ob.RenderUs);
        this.frames.frame(Ck.coreStartMs, ek, "drawn" === ek ? Tk : 0);
        const wk = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(Xk).hiddenMs
          },
          Vk = this.slowFrames.frame({
            ...Ck,
            coreReturnedMs: kk.coreReturnedMs,
            coreEndMs: Xk,
            tickUs: kk.headerWord(ik.ob.TickUs),
            renderUs: Tk,
            ticks: kk.headerWord(ik.ob.TicksRun),
            kind: ek,
            netUs: kk.headerWord(ik.ob.NetDrainUs),
            netKept: kk.headerWord(ik.ob.NetInKept),
            netStreak: kk.headerWord(ik.ob.NetKeptStreak),
            sendsUs: kk.headerWord(ik.ob.RenderSendsUs),
            prepUs: kk.headerWord(ik.ob.RenderPrepUs),
            drawUs: kk.headerWord(ik.ob.RenderDrawUs),
            emitUs: kk.headerWord(ik.ob.RenderEmitUs),
            eventsReadMs: kk.eventsReadMs,
            afterWalkMs: kk.afterWalkMs
          }, wk);
        null !== Vk && Wk(Vk);
        const Yk = (0, dk.f)(),
          uk = this.stalls.frame({
            ...Ck,
            coreEndMs: Xk,
            kind: ek,
            census: !0 === (null === Yk || void 0 === Yk ? void 0 : Yk.isCoreRunning) ? (0, Gk.g)(Yk.api) : null,
            gpuTimed: kk.headerWord(ik.ob.GpuTimed),
            gpuUs: kk.headerWord(ik.ob.GpuFrameUs)
          }, wk);
        null !== uk && Wk(uk)
      }
      coreErrors(kk) {
        for (const {
            code: Xk,
            detail: Sk
          }
          of kk) {
          var ek, Ck;
          if (Xk >= ik.P.RenderDeviceLost && Xk <= ik.P.RenderSerialLinks) this.event(`render error ${(0,Vk.Te)(Xk)}${null!==(ek=null===(Ck=(0,uk.f)(Xk,Sk))||void 0===Ck?void 0:Ck.words)&&void 0!==ek?ek:""} (detail ${Sk})`)
        }
      }
      reload(kk, ek, Ck, Xk) {
        this.censusAtStart = null, this.event(`render reload: ${kk?"webgpu":"gl"} ${Ck}, losses ${ek}${void 0===Xk?"":`: ${Xk}`}`)
      }
      glContextLost(kk, ek, Ck) {
        const Xk = null === ek || void 0 === ek ? void 0 : ek.split(" "),
          Sk = 3 === (null === Xk || void 0 === Xk ? void 0 : Xk.length) ? `vertex arrays ${Xk[0]}, keyed draws peak ${Xk[1]} (sweep floor ${Xk[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${kk?"in game":"at home"}: ${Sk}, render distance ${null!==Ck&&void 0!==Ck?Ck:"none"}`)
      }
      playable(kk) {
        Wk(function(kk) {
          let {
            at: ek,
            sinceBoundMs: Ck,
            rendererBound: Xk,
            shownBy: Sk
          } = kk;
          return `first view playable at ${ek} ms, ${null===Ck?"player never bound":`${Math.round(Ck)} ms since the player was bound`}, ${null!==Sk?`by the ${Sk.backstop} backstop, ${Sk.cause}`:Xk?"drawn whole":"no renderer"}`
        }(kk)), this.slowFrames.viewed(kk.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(kk) {
        let {
          site: ek,
          error: Ck,
          header: Xk
        } = kk;
        const Sk = null !== Xk && 0 !== Xk.lastError ? `, last error ${(0,Vk.Te)(Xk.lastError)} (detail ${Xk.lastErrorDetail})` : "",
          Tk = Ck instanceof Error ? `${Ck.name}: ${Ck.message}` : null === Ck || void 0 === Ck ? "" : String(Ck);
        this.event(`core stopped at ${ek}${Sk}${Tk&&`: ${Tk}`}`)
      }
      event(kk) {
        const ek = this.events.admit(kk);
        null !== ek && Wk(ek)
      }
      restartWindow(kk) {
        this.frames.restart(), this.windowStart = kk;
        const ek = this.session,
          Ck = (0, dk.f)();
        this.censusAtStart = null === ek || ek.isStopped || !0 !== (null === Ck || void 0 === Ck ? void 0 : Ck.isCoreRunning) ? null : (0, Gk.g)(Ck.api), null === ek || ek.isStopped ? this.sampled = null : (this.sampled = ek, this.gpuTimed = ek.headerWord(ik.ob.GpuTimed), this.gpuUs = ek.headerWord(ik.ob.GpuFrameUs))
      }
      logLinks(kk) {
        const ek = window.bloxdRenderDebug;
        for (const Sk of this.programLines.failures(null === ek || void 0 === ek ? void 0 : ek.linkFailures)) this.event(Sk);
        for (const Sk of this.programLines.linkLines(null === ek || void 0 === ek ? void 0 : ek.linkLines)) Wk(Sk);
        const Ck = this.programLines.heldAtBackstop(null === ek || void 0 === ek ? void 0 : ek.heldAtBackstop);
        null !== Ck && Wk(Ck);
        for (const Sk of this.programLines.summaryLines(null === ek || void 0 === ek ? void 0 : ek.links, null === ek || void 0 === ek ? void 0 : ek.programUse, kk, this.hidden.totals(kk))) Wk(Sk);
        const Xk = this.compileSummary.line(null === ek || void 0 === ek ? void 0 : ek.compiles, kk);
        null !== Xk && Wk(Xk);
        for (const Sk of this.compileTimes.lines(ek)) Wk(Sk);
        if (void 0 !== (null === ek || void 0 === ek ? void 0 : ek.prejoin) && ek.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = ek.prejoin;
          const kk = (0, Tk.d)();
          Wk(`prejoin ${ek.prejoin}${null===kk?"":`; ${kk}`}`)
        }
        void 0 !== (null === ek || void 0 === ek ? void 0 : ek.underwaterPrewarm) && ek.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = ek.underwaterPrewarm, Wk(`underwater ${ek.underwaterPrewarm}`))
      }
      logGrid() {
        var kk;
        const ek = null === (kk = window.bloxdRenderDebug) || void 0 === kk ? void 0 : kk.gridFaces;
        this.gridLogged || void 0 === ek || (this.gridLogged = !0, Wk(`gl1 grid ${ek}`))
      }
      logRenderer() {
        var kk, ek;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const Ck = window.bloxdRenderDebug,
          Xk = (0, wk.A)(),
          Sk = void 0 === (null === Ck || void 0 === Ck ? void 0 : Ck.parallelCompile) ? "" : `; parallel compile ${Ck.parallelCompile}`;
        Wk(`renderer gl ${Xk?`${Xk.vendor} / ${Xk.renderer}`:"(not read)"}; terrain fetch ${null!==(kk=null===Ck||void 0===Ck?void 0:Ck.fetch)&&void 0!==kk?kk:"(not noted)"}${Sk}`), Wk(`renderer caps ${null!==(ek=null===Ck||void 0===Ck?void 0:Ck.caps)&&void 0!==ek?ek:"(not noted)"}`), (0, Tk.b)(this.webGpu) && Wk("prejoin held back: the Android app asked no stage before the join")
      }
    }
    let vk = null;

    function mk(kk) {
      return (0, Jk.g)(), vk ??= new Hk(kk), vk
    }
  },
  8345: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(6524);

    function Sk(kk) {
      var ek;
      let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, Xk.d)();
      if (null === kk) return "backend: none picked (no renderer build)";
      const Sk = kk.adapter ? `${kk.adapter.vendor}/${kk.adapter.architecture}` : "none",
        Tk = null !== (ek = kk.featureLevel) && void 0 !== ek ? ek : kk.adapter ? "core" : "none",
        wk = null === Ck ? "" : `, android_compat_webgpu_v1 ${Ck}`;
      return `backend ${kk.backend}: reason ${kk.reason}, source ${kk.source}, adapter ${Sk}, featureLevel ${Tk}${wk}`
    }
  },
  45092: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      g: () => Tk,
      j: () => ik
    });
    var Xk = Ck(44626),
      Sk = Ck(42602);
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

    function Tk(kk) {
      if (kk.queries.drawCensus() < Xk.Cb.BYTES) return null;
      const ek = kk.memoryData(kk.scratch(), Xk.Cb.BYTES, 4, "the draw census");
      return null === ek ? null : {
        terrainOpaque: Xk.Cb.terrainOpaque(ek, 0),
        terrainTransparent: Xk.Cb.terrainTransparent(ek, 0),
        terrainPack: Xk.Cb.terrainPack(ek, 0),
        earthSky: Xk.Cb.earthSky(ek, 0),
        skyMeshes: Xk.Cb.skyMeshes(ek, 0),
        regular: Xk.Cb.regular(ek, 0),
        thin: Xk.Cb.thin(ek, 0),
        line: Xk.Cb.line(ek, 0),
        text: Xk.Cb.text(ek, 0),
        particles: Xk.Cb.particles(ek, 0),
        terrainParts: Xk.Cb.terrainParts(ek, 0),
        terrainCompiling: Xk.Cb.terrainCompiling(ek, 0),
        ringCopiesMax: Xk.Cb.ringCopiesMax(ek, 0),
        ringBusyWrites: Xk.Cb.ringBusyWrites(ek, 0),
        glCalls: Xk.Cb.glCalls(ek, 0),
        glDraws: Xk.Cb.glDraws(ek, 0),
        glBufferBinds: Xk.Cb.glBufferBinds(ek, 0),
        glRangeBinds: Xk.Cb.glRangeBinds(ek, 0),
        glAttributes: Xk.Cb.glAttributes(ek, 0),
        glUniforms: Xk.Cb.glUniforms(ek, 0),
        glBufferWrites: Xk.Cb.glBufferWrites(ek, 0),
        glBufferBytes: Xk.Cb.glBufferBytes(ek, 0),
        glTextureUploads: Xk.Cb.glTextureUploads(ek, 0),
        glTextureBytes: Xk.Cb.glTextureBytes(ek, 0),
        glPrograms: Xk.Cb.glPrograms(ek, 0),
        glTextureBinds: Xk.Cb.glTextureBinds(ek, 0)
      }
    }

    function wk(kk) {
      const {
        terrainOpaque: ek,
        terrainTransparent: Ck,
        earthSky: Xk,
        skyMeshes: Sk,
        regular: Tk,
        thin: wk,
        line: ik,
        text: Gk,
        particles: Vk
      } = kk;
      return ek + Ck + Xk + Sk + Tk + wk + ik + Gk + Vk
    }

    function ik() {
      const kk = (0, Sk.f)();
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.isCoreRunning) ? function(kk) {
        const ek = Tk(kk);
        if (null === ek) return [];
        const {
          terrainOpaque: Ck,
          terrainTransparent: Xk,
          terrainPack: Sk,
          earthSky: ik,
          skyMeshes: Gk,
          regular: Vk,
          thin: Yk,
          line: dk,
          text: uk,
          particles: Kk
        } = ek;
        return [{
          label: "Drawn",
          value: `${wk(ek)}`
        }, {
          label: "Terrain",
          value: `${Ck} opaque / ${Xk} transparent (${Sk} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Vk} / ${Yk}`
        }, {
          label: "Text / Lines",
          value: `${uk} / ${dk}`
        }, {
          label: "Sky / Particles",
          value: `${ik+Gk} / ${Kk}`
        }]
      }(kk.api) : []
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);