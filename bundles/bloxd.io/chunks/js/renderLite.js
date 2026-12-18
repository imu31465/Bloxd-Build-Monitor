export const id = 70;
export const ids = [70];
export const modules = {
  56021: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      startRenderLite: () => re
    });
    var Me = Ne(3393),
      qe = Ne(2488),
      ye = Ne(5975),
      Ye = Ne(818),
      te = Ne(7850),
      le = Ne(44083),
      se = Ne(7847),
      Qe = Ne(41311),
      xe = Ne(41496),
      Re = Ne(41424),
      Le = Ne(43960),
      me = Ne(1723);
    var he = Ne(6993),
      ue = Ne(38623);
    const He = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Xe {
      constructor(ee) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = ee
      }
      line(ee, Pe) {
        const Ne = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === ee || ee === this.noted || Pe - this.atMs < Ne ? null : (this.noted = ee, this.lines++, this.atMs = Pe, `${this.label}: ${ee}`)
      }
    }
    class de {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Xe("gl links"), this.programUse = new Xe("gl programs")
      }
      linkLines(ee) {
        if (!ee) return [];
        const [Pe, ...Ne] = ee.split("\n"), Me = Number(Pe), qe = Me - this.linkLinesLogged, ye = Ne.slice(Math.max(0, -qe));
        return this.linkLinesLogged = Me + Ne.length, qe > 0 ? [`gl link lines: ${qe} not logged`, ...ye] : ye
      }
      failures(ee) {
        const Pe = ee ? ee.split(" ") : [],
          Ne = Pe.slice(this.failuresLogged).map((ee => {
            var Pe;
            const [Ne, Me] = ee.split(":"), qe = null !== (Pe = He.get(Ne.slice(-1))) && void 0 !== Pe ? Pe : "";
            return `gl link failed: program row ${parseInt(Ne)}${qe}, read ${Me} ms after issue`
          }));
        return this.failuresLogged = Pe.length, Ne
      }
      heldAtBackstop(ee) {
        return this.heldLogged || void 0 === ee ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ee}`)
      }
      summaryLines(ee, Pe, Ne, Me) {
        const qe = this.links.line(ee, Ne);
        return [qe && `${qe}; tab ${(0,ue.e)(Me)}`, this.programUse.line(Pe, Ne)].filter((ee => null !== ee))
      }
    }
    var Ve = Ne(7661),
      Fe = Ne(12838);
    class Se {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(ee) {
        this.lastEndMs = -1, this.afterVisibility = ee
      }
      frame(ee) {
        if (ee.nested) return "nested";
        const Pe = this.lastEndMs >= 0 ? ee.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = ee.coreEndMs, this.afterVisibility = !1, Pe
      }
    }

    function Ze(ee, Pe) {
      return "first" === ee ? "the first frame" : "visibility" === ee ? "the first frame since the tab was hidden or shown" : "nested" === ee ? "inside another frame's call" : `${(0,Fe.d)(ee)} ms since the last frame's call${Pe>0?` (${Pe} animation frames skipped)`:""}`
    }
    class je {
      constructor() {
        this.firstMs = -1, this.gap = new Se, this.lines = 0, this.hiddenAtFirstMs = 0
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(ee, Pe) {
        this.firstMs < 0 && (this.firstMs = ee.enteredMs, this.hiddenAtFirstMs = Pe.hiddenMs);
        const Ne = this.gap.frame(ee),
          Me = ee.enteredMs - this.firstMs - (Pe.hiddenMs - this.hiddenAtFirstMs);
        if (Pe.hidden || Me > 6e4 || this.lines >= 30) return null;
        if (ee.coreEndMs - ee.enteredMs < 100 && ("number" !== typeof Ne || Ne < 150)) return null;
        this.lines++;
        const qe = function(ee, Pe) {
          const Ne = ee.coreReturnedMs - ee.coreStartMs,
            Me = ee.tickUs / 1e3,
            qe = ee.renderUs / 1e3;
          return `slow frame +${Math.round(ee.enteredMs)} (${ee.raf?"animation frame":"event's frame"}, ${ee.kind}): ${Ze(Pe,ee.skippedAnimationFrames)}; feeds ${(0,Fe.d)(ee.coreStartMs-ee.enteredMs)} ms, core ${(0,Fe.d)(Ne)} ms (before ticks ${(0,Fe.d)(Math.max(0,Ne-Me-qe))}, ${ee.ticks} ticks ${(0,Fe.d)(Me)}, render ${(0,Fe.d)(qe)}), events ${(0,Fe.d)(ee.coreEndMs-ee.coreReturnedMs)} ms`
        }(ee, Ne);
        return 30 === this.lines ? `${qe}; later slow frames unlogged` : qe
      }
    }
    const Ke = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      ze = 2 ** 31;

    function We(ee, Pe) {
      const Ne = {};
      for (const Me of Ke) {
        if (void 0 === Pe) {
          Ne[Me] = ee[Me];
          continue
        }
        const qe = ee[Me] - Pe[Me] >>> 0;
        if (qe >= ze) return null;
        Ne[Me] = qe
      }
      return Ne
    }

    function ke(ee) {
      return `${Math.round(ee/1024)} KB`
    }

    function De(ee) {
      const Pe = null === ee.draws ? "draws unread" : `${ee.draws} draws`;
      if (null === ee.gl) return `${ee.kind} ${Pe}, GL counts unread`;
      const Ne = ee.gl;
      return 0 === Ne.glCalls && null !== ee.draws && ee.draws > 0 ? `${ee.kind} ${Pe}` : `${ee.kind} ${Pe}, ${Ne.glCalls} GL calls, ${Ne.glBufferWrites} buffer writes ${ke(Ne.glBufferBytes)}, ${Ne.glTextureUploads} texture uploads ${ke(Ne.glTextureBytes)}, ${Ne.glPrograms} program switches`
    }
    class Je {
      constructor() {
        this.gap = new Se, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(ee, Pe) {
        const Ne = this.work(ee),
          Me = this.gap.frame(ee);
        this.framesSeen = !0;
        let qe = null;
        return ("number" === typeof Me && Me >= 1e3 || ee.coreEndMs - ee.enteredMs >= 1e3) && !Pe.hidden && this.lines < 10 && (this.lines++, qe = function(ee, Pe, Ne, Me) {
          const qe = Ze(Pe, ee.skippedAnimationFrames),
            ye = 0 === Ne.length ? "no frames before it seen" : Ne.map(De).join(" | ");
          return `stalled frame +${Math.round(ee.enteredMs)} (${ee.kind}): ${qe}, call ${(0,Fe.d)(ee.coreEndMs-ee.enteredMs)} ms; the ${Ne.length} frames before, oldest first: ${ye}; itself: ${De(Me)}; ${function(ee){let Pe=0,Ne=0;for(const Me of ee)Pe+=Me.gpuTimed,Ne+=Me.gpuUs;return 0===Pe?"gpu timer read none back":`gpu timer read ${Pe} back, mean ${(0,Fe.d)(Ne/Pe/1e3)} ms`}([...Ne,Me])}`
        }(ee, Me, this.before, Ne), 10 === this.lines && (qe += "; later stalled frames unlogged")), this.before.push(Ne), this.before.length > 4 && this.before.shift(), qe
      }
      work(ee) {
        const Pe = null === ee.census ? null : We(ee.census),
          Ne = null !== ee.census && null !== this.lastGl ? We(ee.census, this.lastGl) : null,
          Me = null === this.lastGpuTimed ? 0 : ee.gpuTimed - this.lastGpuTimed >>> 0,
          qe = null === this.lastGpuTimed ? 0 : ee.gpuUs - this.lastGpuUs >>> 0,
          ye = Me >= ze || qe >= ze ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: Me,
            gpuUs: qe
          };
        return this.lastGl = Pe, this.lastGpuTimed = ee.gpuTimed, this.lastGpuUs = ee.gpuUs, {
          kind: ee.kind,
          draws: null === ee.census ? null : "drawn" === ee.kind ? (0, le.b)(ee.census) : 0,
          gl: Ne,
          ...ye
        }
      }
    }
    class ve {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(ee, Pe, Ne) {
        if ("none" !== Pe && (this.frames++, "paced" === Pe && this.paced++, "drawn" === Pe)) {
          if (this.drawn++, this.renderUs += Ne, this.renderUsMax = Math.max(this.renderUsMax, Ne), null !== this.lastDrawnMs) {
            const Pe = ee - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, Pe), Pe >= 50 && this.longGaps++
          }
          this.lastDrawnMs = ee
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const ee = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, ee
      }
    }

    function pe(ee) {
      return (ee / 1048576).toFixed(1)
    }

    function Ae(ee, Pe) {
      const Ne = ee / Pe;
      return Ne >= 10 ? `${Math.round(Ne)}` : Ne.toFixed(1).replace(/\.0$/, "")
    }

    function ne(ee, Pe) {
      return `${(ee/Pe/1024).toFixed(1)} KiB`
    }
    const Ue = [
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
      we = 2 ** 31;

    function Ee(ee, Pe) {
      const Ne = Pe.windowMs / 1e3,
        Me = [`${Math.round(Ne)}s: ${ee.drawn} drawn (${(ee.drawn/Ne).toFixed(1)}/s), ${ee.paced} paced, ${ee.frames-ee.drawn-ee.paced} skipped`, `gap max ${Math.round(ee.gapMaxMs)} ms, ${ee.longGaps} over 50 ms`, `render cpu ${ee.drawn?(ee.renderUs/ee.drawn/1e3).toFixed(2):"-"} ms mean, ${(ee.renderUsMax/1e3).toFixed(1)} max`];
      null !== Pe.gpu && Me.push(`gpu ${Pe.gpu.timed?(Pe.gpu.us/Pe.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Pe.gpu.timed} timed`);
      const qe = Pe.census;
      Me.push(null === qe ? "draws none yet" : `draws ${(0,le.b)(qe)} (terrain ${qe.terrainOpaque}+${qe.terrainTransparent}, pack ${qe.terrainPack}, meshes ${qe.regular+qe.thin+qe.line+qe.text} (${qe.text} text, ${qe.thin} thin, ${qe.line} line), sky ${qe.earthSky+qe.skyMeshes}, particles ${qe.particles})`), null !== qe && qe.ringCopiesMax > 0 && Me.push(`frame rings ${qe.ringCopiesMax} copies max, ${qe.ringBusyWrites} busy writes so far`);
      const ye = null !== qe && null !== Pe.censusBefore ? function(ee, Pe, Ne) {
        const Me = Ne => Pe[Ne] - ee[Ne] >>> 0,
          qe = Me("glCalls");
        if (Ne <= 0 || 0 === qe || qe >= we) return null;
        let ye = qe;
        const Ye = [];
        for (const [te, le, se] of Ue) {
          const ee = Me(te),
            Pe = void 0 === se ? 0 : Me(se);
          if (ye -= ee, ye < 0 || Pe >= we) return null;
          Ye.push(`${le} ${Ae(ee,Ne)}${void 0===se?"":` of ${ne(Pe,Ne)}`}`)
        }
        return `gl calls ${Ae(qe,Ne)} a drawn frame (${Ye.join(", ")}, other ${Ae(ye,Ne)})`
      }(Pe.censusBefore, qe, ee.drawn) : null;
      null !== ye && Me.push(ye);
      const Ye = null === Pe.gpuBytesBefore ? "" : ` (${Pe.gpuBytes>=Pe.gpuBytesBefore?"+":"-"}${pe(Math.abs(Pe.gpuBytes-Pe.gpuBytesBefore))})`;
      return Me.push(`gpu mem ${pe(Pe.gpuBytes)} MiB${Ye}`), Me.push(`pending ${Pe.pending}`, "terrain " + (Pe.terrainDrawn ? "drawn" : "not drawn yet")), Pe.eventsUnlogged > 0 && Me.push(`${Pe.eventsUnlogged} events unlogged`), Me.join("; ")
    }
    class Te {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(ee) {
        return this.logged >= 20 || this.seen.has(ee) ? (this.unlogged++, null) : (this.seen.add(ee), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ee}` : ee)
      }
      takeUnlogged() {
        const ee = this.unlogged;
        return this.unlogged = 0, ee
      }
    }

    function oe(ee) {
      (0, me.l)("renderlite", ee)
    }
    class ge {
      constructor(ee) {
        this.frames = new ve, this.slowFrames = new je, this.stalls = new Je, this.decodeLines = 0, this.events = new Te, this.programLines = new de, this.compileSummary = new Xe("webgpu compiles"), this.hidden = new ue.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = ee => {
          const Pe = this.decodeLines < 20 ? function(ee) {
            var Pe;
            const Ne = ee.returnedMs - ee.startMs;
            return Ne < 20 && ee.width * ee.height * 4 < 1048576 ? null : `image decode ${null===ee.url?"bytes":null!==(Pe=ee.url.split("?")[0].split("/").pop())&&void 0!==Pe?Pe:ee.url} ${ee.width}x${ee.height} (${Math.round(ee.bytes/1024)} KB PNG) +${Math.round(ee.startMs)}: call ${(0,Fe.d)(Ne)} ms, bitmap ${(0,Fe.d)(ee.resolvedMs-ee.returnedMs)} ms after`
          }(ee) : null;
          null !== Pe && (this.decodeLines++, oe(Pe))
        }, this.visibilityChanged = () => {
          const ee = performance.now();
          this.hidden.changed(ee), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(ee)
        }, this.tR = () => {
          var ee, Pe;
          const Ne = this.session,
            qe = (0, xe.i)(),
            ye = performance.now();
          var Ye;
          if (this.logLinks(ye), this.logGrid(), null === Ne || Ne.isStopped || !0 !== (null === qe || void 0 === qe ? void 0 : qe.isCoreRunning)) return null === (Ye = window.bloxdRenderDebug) || void 0 === Ye || delete Ye.meshMaterials, void this.restartWindow(ye);
          if (document.hidden) return;
          if (ye - this.windowStart < 2500) return;
          if (! function(ee) {
              return ee < 12 || (ee - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const se = Ne.headerWord(te.K.GpuTimed),
            Re = Ne.headerWord(te.K.GpuFrameUs),
            Le = this.sampled === Ne ? {
              timed: se - this.gpuTimed >>> 0,
              us: Re - this.gpuUs >>> 0
            } : null,
            me = (0, le.d)(qe.api),
            he = this.sampled === Ne ? this.censusAtStart : null;
          this.censusAtStart = me, this.sampled = Ne, this.gpuTimed = se, this.gpuUs = Re;
          const ue = null !== (ee = null === (Pe = (0, Qe.gb)((0, Me.A)())) || void 0 === Pe ? void 0 : Pe.vG()) && void 0 !== ee ? ee : 0;
          oe(Ee(this.frames.take(), {
            windowMs: ye - this.windowStart,
            gpu: Le,
            census: me,
            censusBefore: he,
            gpuBytes: ue,
            gpuBytesBefore: this.gpuBytes,
            pending: Ne.headerWord(te.K.RenderPending),
            terrainDrawn: 0 !== (Ne.headerWord(te.K.LoadSteps) & te.Z.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const He = window.bloxdRenderDebug;
          void 0 !== (null === He || void 0 === He ? void 0 : He.meshMaterials) && (oe(`mesh materials ${He.meshMaterials}`), delete He.meshMaterials), this.gpuBytes = ue, this.windowStart = ye
        }, this.webGpu = "webgpu" === (null === ee || void 0 === ee ? void 0 : ee.backend), oe(`${(0,Ve.d)(ee)}; client ${qe.r.client} (${qe.r.reason})`), setInterval(this.tR, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Le.k)(this.decoded)
      }
      frame(ee, Pe, Ne) {
        const Me = performance.now();
        var qe;
        this.session !== ee && (null === (qe = window.bloxdRenderDebug) || void 0 === qe || delete qe.meshMaterials, this.slowFrames.restart(), this.stalls.restart());
        this.session = ee;
        const ye = ee.headerWord(te.K.RenderUs);
        this.frames.frame(Ne.coreStartMs, Pe, "drawn" === Pe ? ye : 0);
        const Ye = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(Me).hiddenMs
          },
          se = this.slowFrames.frame({
            ...Ne,
            coreReturnedMs: ee.coreReturnedMs,
            coreEndMs: Me,
            tickUs: ee.headerWord(te.K.TickUs),
            renderUs: ye,
            ticks: ee.headerWord(te.K.TicksRun),
            kind: Pe
          }, Ye);
        null !== se && oe(se);
        const Qe = (0, xe.i)(),
          Re = this.stalls.frame({
            ...Ne,
            coreEndMs: Me,
            kind: Pe,
            census: !0 === (null === Qe || void 0 === Qe ? void 0 : Qe.isCoreRunning) ? (0, le.d)(Qe.api) : null,
            gpuTimed: ee.headerWord(te.K.GpuTimed),
            gpuUs: ee.headerWord(te.K.GpuFrameUs)
          }, Ye);
        null !== Re && oe(Re)
      }
      coreErrors(ee) {
        for (const {
            code: Me,
            detail: qe
          }
          of ee) {
          var Pe, Ne;
          if (Me >= te.k.RenderDeviceLost && Me <= te.k.RenderSerialLinks) this.event(`render error ${(0,se.oe)(Me)}${null!==(Pe=null===(Ne=(0,Re.h)(Me,qe))||void 0===Ne?void 0:Ne.words)&&void 0!==Pe?Pe:""} (detail ${qe})`)
        }
      }
      reload(ee, Pe, Ne, Me) {
        this.censusAtStart = null, this.event(`render reload: ${ee?"webgpu":"gl"} ${Ne}, losses ${Pe}${void 0===Me?"":`: ${Me}`}`)
      }
      glContextLost(ee, Pe, Ne) {
        const Me = null === Pe || void 0 === Pe ? void 0 : Pe.split(" "),
          qe = 3 === (null === Me || void 0 === Me ? void 0 : Me.length) ? `vertex arrays ${Me[0]}, keyed draws peak ${Me[1]} (sweep floor ${Me[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${ee?"in game":"at home"}: ${qe}, render distance ${null!==Ne&&void 0!==Ne?Ne:"none"}`)
      }
      playable(ee) {
        oe(function(ee) {
          let {
            at: Pe,
            sinceBoundMs: Ne,
            rendererBound: Me,
            shownBy: qe
          } = ee;
          return `first view playable at ${Pe} ms, ${null===Ne?"player never bound":`${Math.round(Ne)} ms since the player was bound`}, ${null!==qe?`by the ${qe.backstop} backstop, ${qe.cause}`:Me?"drawn whole":"no renderer"}`
        }(ee))
      }
      crashed(ee) {
        let {
          site: Pe,
          error: Ne,
          header: Me
        } = ee;
        const qe = null !== Me && 0 !== Me.lastError ? `, last error ${(0,se.oe)(Me.lastError)} (detail ${Me.lastErrorDetail})` : "",
          ye = Ne instanceof Error ? `${Ne.name}: ${Ne.message}` : null === Ne || void 0 === Ne ? "" : String(Ne);
        this.event(`core stopped at ${Pe}${qe}${ye&&`: ${ye}`}`)
      }
      event(ee) {
        const Pe = this.events.admit(ee);
        null !== Pe && oe(Pe)
      }
      restartWindow(ee) {
        this.frames.restart(), this.windowStart = ee;
        const Pe = this.session,
          Ne = (0, xe.i)();
        this.censusAtStart = null === Pe || Pe.isStopped || !0 !== (null === Ne || void 0 === Ne ? void 0 : Ne.isCoreRunning) ? null : (0, le.d)(Ne.api), null === Pe || Pe.isStopped ? this.sampled = null : (this.sampled = Pe, this.gpuTimed = Pe.headerWord(te.K.GpuTimed), this.gpuUs = Pe.headerWord(te.K.GpuFrameUs))
      }
      logLinks(ee) {
        const Pe = window.bloxdRenderDebug;
        for (const qe of this.programLines.failures(null === Pe || void 0 === Pe ? void 0 : Pe.linkFailures)) this.event(qe);
        for (const qe of this.programLines.linkLines(null === Pe || void 0 === Pe ? void 0 : Pe.linkLines)) oe(qe);
        const Ne = this.programLines.heldAtBackstop(null === Pe || void 0 === Pe ? void 0 : Pe.heldAtBackstop);
        null !== Ne && oe(Ne);
        for (const qe of this.programLines.summaryLines(null === Pe || void 0 === Pe ? void 0 : Pe.links, null === Pe || void 0 === Pe ? void 0 : Pe.programUse, ee, this.hidden.totals(ee))) oe(qe);
        const Me = this.compileSummary.line(null === Pe || void 0 === Pe ? void 0 : Pe.compiles, ee);
        if (null !== Me && oe(Me), void 0 !== (null === Pe || void 0 === Pe ? void 0 : Pe.prejoin) && Pe.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = Pe.prejoin;
          const ee = (0, ye.h)();
          oe(`prejoin ${Pe.prejoin}${null===ee?"":`; ${ee}`}`)
        }
        void 0 !== (null === Pe || void 0 === Pe ? void 0 : Pe.underwaterPrewarm) && Pe.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = Pe.underwaterPrewarm, oe(`underwater ${Pe.underwaterPrewarm}`))
      }
      logGrid() {
        var ee;
        const Pe = null === (ee = window.bloxdRenderDebug) || void 0 === ee ? void 0 : ee.gridFaces;
        this.gridLogged || void 0 === Pe || (this.gridLogged = !0, oe(`gl1 grid ${Pe}`))
      }
      logRenderer() {
        var ee, Pe;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const Ne = window.bloxdRenderDebug,
          Me = (0, Ye.v)(),
          qe = void 0 === (null === Ne || void 0 === Ne ? void 0 : Ne.parallelCompile) ? "" : `; parallel compile ${Ne.parallelCompile}`;
        oe(`renderer gl ${Me?`${Me.vendor} / ${Me.renderer}`:"(not read)"}; terrain fetch ${null!==(ee=null===Ne||void 0===Ne?void 0:Ne.fetch)&&void 0!==ee?ee:"(not noted)"}${qe}`), oe(`renderer caps ${null!==(Pe=null===Ne||void 0===Ne?void 0:Ne.caps)&&void 0!==Pe?Pe:"(not noted)"}`), (0, ye.f)(this.webGpu) && oe("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let Ge = null;

    function re(ee) {
      return (0, he.f)(), Ge ??= new ge(ee), Ge
    }
  },
  7661: (ee, Pe, Ne) => {
    function Me(ee) {
      if (null === ee) return "backend: none picked (no renderer build)";
      const Pe = ee.adapter ? `${ee.adapter.vendor}/${ee.adapter.architecture}` : "none";
      return `backend ${ee.backend}: reason ${ee.reason}, source ${ee.source}, adapter ${Pe}`
    }
    Ne.d(Pe, {
      d: () => Me
    })
  },
  38623: (ee, Pe, Ne) => {
    function Me(ee) {
      return `hidden ${ee.changes} changes, ${Math.round(ee.hiddenMs)} ms`
    }
    Ne.d(Pe, {
      d: () => qe,
      e: () => Me
    });
    class qe {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(ee) {
        this.changes++, document.hidden ? this.hiddenSinceMs = ee : this.hiddenSinceMs >= 0 && (this.hiddenMs += ee - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(ee) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? ee - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44083: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      d: () => ye,
      f: () => te
    });
    var Me = Ne(43666),
      qe = Ne(41496);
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

    function ye(ee) {
      if (ee.queries.drawCensus() < Me.Bb.BYTES) return null;
      const Pe = ee.memoryData(ee.scratch(), Me.Bb.BYTES, 4, "the draw census");
      return null === Pe ? null : {
        terrainOpaque: Me.Bb.terrainOpaque(Pe, 0),
        terrainTransparent: Me.Bb.terrainTransparent(Pe, 0),
        terrainPack: Me.Bb.terrainPack(Pe, 0),
        earthSky: Me.Bb.earthSky(Pe, 0),
        skyMeshes: Me.Bb.skyMeshes(Pe, 0),
        regular: Me.Bb.regular(Pe, 0),
        thin: Me.Bb.thin(Pe, 0),
        line: Me.Bb.line(Pe, 0),
        text: Me.Bb.text(Pe, 0),
        particles: Me.Bb.particles(Pe, 0),
        terrainParts: Me.Bb.terrainParts(Pe, 0),
        terrainCompiling: Me.Bb.terrainCompiling(Pe, 0),
        ringCopiesMax: Me.Bb.ringCopiesMax(Pe, 0),
        ringBusyWrites: Me.Bb.ringBusyWrites(Pe, 0),
        glCalls: Me.Bb.glCalls(Pe, 0),
        glDraws: Me.Bb.glDraws(Pe, 0),
        glBufferBinds: Me.Bb.glBufferBinds(Pe, 0),
        glRangeBinds: Me.Bb.glRangeBinds(Pe, 0),
        glAttributes: Me.Bb.glAttributes(Pe, 0),
        glUniforms: Me.Bb.glUniforms(Pe, 0),
        glBufferWrites: Me.Bb.glBufferWrites(Pe, 0),
        glBufferBytes: Me.Bb.glBufferBytes(Pe, 0),
        glTextureUploads: Me.Bb.glTextureUploads(Pe, 0),
        glTextureBytes: Me.Bb.glTextureBytes(Pe, 0),
        glPrograms: Me.Bb.glPrograms(Pe, 0),
        glTextureBinds: Me.Bb.glTextureBinds(Pe, 0)
      }
    }

    function Ye(ee) {
      const {
        terrainOpaque: Pe,
        terrainTransparent: Ne,
        earthSky: Me,
        skyMeshes: qe,
        regular: ye,
        thin: Ye,
        line: te,
        text: le,
        particles: se
      } = ee;
      return Pe + Ne + Me + qe + ye + Ye + te + le + se
    }

    function te() {
      const ee = (0, qe.i)();
      return !0 === (null === ee || void 0 === ee ? void 0 : ee.isCoreRunning) ? function(ee) {
        const Pe = ye(ee);
        if (null === Pe) return [];
        const {
          terrainOpaque: Ne,
          terrainTransparent: Me,
          terrainPack: qe,
          earthSky: te,
          skyMeshes: le,
          regular: se,
          thin: Qe,
          line: xe,
          text: Re,
          particles: Le
        } = Pe;
        return [{
          label: "Drawn",
          value: `${Ye(Pe)}`
        }, {
          label: "Terrain",
          value: `${Ne} opaque / ${Me} transparent (${qe} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${se} / ${Qe}`
        }, {
          label: "Text / Lines",
          value: `${Re} / ${xe}`
        }, {
          label: "Sky / Particles",
          value: `${te+le} / ${Le}`
        }]
      }(ee.api) : []
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);