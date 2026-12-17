export const id = 70;
export const ids = [70];
export const modules = {
  56500: (OO, DO, MO) => {
    MO.d(DO, {
      startRenderLite: () => BO
    });
    var TO = MO(3330),
      SO = MO(2444),
      HO = MO(5853),
      IO = MO(732),
      uO = MO(7740),
      kO = MO(44181),
      aO = MO(7734),
      QO = MO(41373),
      LO = MO(41535),
      gO = MO(41476),
      zO = MO(44046),
      EO = MO(1687);
    var PO = MO(6939),
      xO = MO(38675);
    const XO = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class pO {
      constructor(OO) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = OO
      }
      line(OO, DO) {
        const MO = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === OO || OO === this.noted || DO - this.atMs < MO ? null : (this.noted = OO, this.lines++, this.atMs = DO, `${this.label}: ${OO}`)
      }
    }
    class wO {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new pO("gl links"), this.programUse = new pO("gl programs")
      }
      linkLines(OO) {
        if (!OO) return [];
        const [DO, ...MO] = OO.split("\n"), TO = Number(DO), SO = TO - this.linkLinesLogged, HO = MO.slice(Math.max(0, -SO));
        return this.linkLinesLogged = TO + MO.length, SO > 0 ? [`gl link lines: ${SO} not logged`, ...HO] : HO
      }
      failures(OO) {
        const DO = OO ? OO.split(" ") : [],
          MO = DO.slice(this.failuresLogged).map((OO => {
            var DO;
            const [MO, TO] = OO.split(":"), SO = null !== (DO = XO.get(MO.slice(-1))) && void 0 !== DO ? DO : "";
            return `gl link failed: program row ${parseInt(MO)}${SO}, read ${TO} ms after issue`
          }));
        return this.failuresLogged = DO.length, MO
      }
      heldAtBackstop(OO) {
        return this.heldLogged || void 0 === OO ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${OO}`)
      }
      summaryLines(OO, DO, MO, TO) {
        const SO = this.links.line(OO, MO);
        return [SO && `${SO}; tab ${(0,xO.g)(TO)}`, this.programUse.line(DO, MO)].filter((OO => null !== OO))
      }
    }
    var CO = MO(7564),
      ZO = MO(12702);
    class KO {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(OO) {
        this.lastEndMs = -1, this.afterVisibility = OO
      }
      frame(OO) {
        if (OO.nested) return "nested";
        const DO = this.lastEndMs >= 0 ? OO.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = OO.coreEndMs, this.afterVisibility = !1, DO
      }
    }

    function UO(OO, DO) {
      return "first" === OO ? "the first frame" : "visibility" === OO ? "the first frame since the tab was hidden or shown" : "nested" === OO ? "inside another frame's call" : `${(0,ZO.d)(OO)} ms since the last frame's call${DO>0?` (${DO} animation frames skipped)`:""}`
    }
    class sO {
      constructor() {
        this.firstMs = -1, this.gap = new KO, this.lines = 0, this.hiddenAtFirstMs = 0
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(OO, DO) {
        this.firstMs < 0 && (this.firstMs = OO.enteredMs, this.hiddenAtFirstMs = DO.hiddenMs);
        const MO = this.gap.frame(OO),
          TO = OO.enteredMs - this.firstMs - (DO.hiddenMs - this.hiddenAtFirstMs);
        if (DO.hidden || TO > 6e4 || this.lines >= 30) return null;
        if (OO.coreEndMs - OO.enteredMs < 100 && ("number" !== typeof MO || MO < 150)) return null;
        this.lines++;
        const SO = function(OO, DO) {
          const MO = OO.coreReturnedMs - OO.coreStartMs,
            TO = OO.tickUs / 1e3,
            SO = OO.renderUs / 1e3;
          return `slow frame +${Math.round(OO.enteredMs)} (${OO.raf?"animation frame":"event's frame"}, ${OO.kind}): ${UO(DO,OO.skippedAnimationFrames)}; feeds ${(0,ZO.d)(OO.coreStartMs-OO.enteredMs)} ms, core ${(0,ZO.d)(MO)} ms (before ticks ${(0,ZO.d)(Math.max(0,MO-TO-SO))}, ${OO.ticks} ticks ${(0,ZO.d)(TO)}, render ${(0,ZO.d)(SO)}), events ${(0,ZO.d)(OO.coreEndMs-OO.coreReturnedMs)} ms`
        }(OO, MO);
        return 30 === this.lines ? `${SO}; later slow frames unlogged` : SO
      }
    }
    const AO = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      RO = 2 ** 31;

    function jO(OO, DO) {
      const MO = {};
      for (const TO of AO) {
        if (void 0 === DO) {
          MO[TO] = OO[TO];
          continue
        }
        const SO = OO[TO] - DO[TO] >>> 0;
        if (SO >= RO) return null;
        MO[TO] = SO
      }
      return MO
    }

    function eO(OO) {
      return `${Math.round(OO/1024)} KB`
    }

    function yO(OO) {
      const DO = null === OO.draws ? "draws unread" : `${OO.draws} draws`;
      if (null === OO.gl) return `${OO.kind} ${DO}, GL counts unread`;
      const MO = OO.gl;
      return 0 === MO.glCalls && null !== OO.draws && OO.draws > 0 ? `${OO.kind} ${DO}` : `${OO.kind} ${DO}, ${MO.glCalls} GL calls, ${MO.glBufferWrites} buffer writes ${eO(MO.glBufferBytes)}, ${MO.glTextureUploads} texture uploads ${eO(MO.glTextureBytes)}, ${MO.glPrograms} program switches`
    }
    class iO {
      constructor() {
        this.gap = new KO, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(OO, DO) {
        const MO = this.work(OO),
          TO = this.gap.frame(OO);
        this.framesSeen = !0;
        let SO = null;
        return ("number" === typeof TO && TO >= 1e3 || OO.coreEndMs - OO.enteredMs >= 1e3) && !DO.hidden && this.lines < 10 && (this.lines++, SO = function(OO, DO, MO, TO) {
          const SO = UO(DO, OO.skippedAnimationFrames),
            HO = 0 === MO.length ? "no frames before it seen" : MO.map(yO).join(" | ");
          return `stalled frame +${Math.round(OO.enteredMs)} (${OO.kind}): ${SO}, call ${(0,ZO.d)(OO.coreEndMs-OO.enteredMs)} ms; the ${MO.length} frames before, oldest first: ${HO}; itself: ${yO(TO)}; ${function(OO){let DO=0,MO=0;for(const TO of OO)DO+=TO.gpuTimed,MO+=TO.gpuUs;return 0===DO?"gpu timer read none back":`gpu timer read ${DO} back, mean ${(0,ZO.d)(MO/DO/1e3)} ms`}([...MO,TO])}`
        }(OO, TO, this.before, MO), 10 === this.lines && (SO += "; later stalled frames unlogged")), this.before.push(MO), this.before.length > 4 && this.before.shift(), SO
      }
      work(OO) {
        const DO = null === OO.census ? null : jO(OO.census),
          MO = null !== OO.census && null !== this.lastGl ? jO(OO.census, this.lastGl) : null,
          TO = null === this.lastGpuTimed ? 0 : OO.gpuTimed - this.lastGpuTimed >>> 0,
          SO = null === this.lastGpuTimed ? 0 : OO.gpuUs - this.lastGpuUs >>> 0,
          HO = TO >= RO || SO >= RO ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: TO,
            gpuUs: SO
          };
        return this.lastGl = DO, this.lastGpuTimed = OO.gpuTimed, this.lastGpuUs = OO.gpuUs, {
          kind: OO.kind,
          draws: null === OO.census ? null : "drawn" === OO.kind ? (0, kO.e)(OO.census) : 0,
          gl: MO,
          ...HO
        }
      }
    }
    class YO {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(OO, DO, MO) {
        if ("none" !== DO && (this.frames++, "paced" === DO && this.paced++, "drawn" === DO)) {
          if (this.drawn++, this.renderUs += MO, this.renderUsMax = Math.max(this.renderUsMax, MO), null !== this.lastDrawnMs) {
            const DO = OO - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, DO), DO >= 50 && this.longGaps++
          }
          this.lastDrawnMs = OO
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const OO = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, OO
      }
    }

    function WO(OO) {
      return (OO / 1048576).toFixed(1)
    }

    function fO(OO, DO) {
      const MO = OO / DO;
      return MO >= 10 ? `${Math.round(MO)}` : MO.toFixed(1).replace(/\.0$/, "")
    }

    function NO(OO, DO) {
      return `${(OO/DO/1024).toFixed(1)} KiB`
    }
    const lO = [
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
      dO = 2 ** 31;

    function qO(OO, DO) {
      const MO = DO.windowMs / 1e3,
        TO = [`${Math.round(MO)}s: ${OO.drawn} drawn (${(OO.drawn/MO).toFixed(1)}/s), ${OO.paced} paced, ${OO.frames-OO.drawn-OO.paced} skipped`, `gap max ${Math.round(OO.gapMaxMs)} ms, ${OO.longGaps} over 50 ms`, `render cpu ${OO.drawn?(OO.renderUs/OO.drawn/1e3).toFixed(2):"-"} ms mean, ${(OO.renderUsMax/1e3).toFixed(1)} max`];
      null !== DO.gpu && TO.push(`gpu ${DO.gpu.timed?(DO.gpu.us/DO.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${DO.gpu.timed} timed`);
      const SO = DO.census;
      TO.push(null === SO ? "draws none yet" : `draws ${(0,kO.e)(SO)} (terrain ${SO.terrainOpaque}+${SO.terrainTransparent}, pack ${SO.terrainPack}, meshes ${SO.regular+SO.thin+SO.line+SO.text} (${SO.text} text, ${SO.thin} thin, ${SO.line} line), sky ${SO.earthSky+SO.skyMeshes}, particles ${SO.particles})`), null !== SO && SO.ringCopiesMax > 0 && TO.push(`frame rings ${SO.ringCopiesMax} copies max, ${SO.ringBusyWrites} busy writes so far`);
      const HO = null !== SO && null !== DO.censusBefore ? function(OO, DO, MO) {
        const TO = MO => DO[MO] - OO[MO] >>> 0,
          SO = TO("glCalls");
        if (MO <= 0 || 0 === SO || SO >= dO) return null;
        let HO = SO;
        const IO = [];
        for (const [uO, kO, aO] of lO) {
          const OO = TO(uO),
            DO = void 0 === aO ? 0 : TO(aO);
          if (HO -= OO, HO < 0 || DO >= dO) return null;
          IO.push(`${kO} ${fO(OO,MO)}${void 0===aO?"":` of ${NO(DO,MO)}`}`)
        }
        return `gl calls ${fO(SO,MO)} a drawn frame (${IO.join(", ")}, other ${fO(HO,MO)})`
      }(DO.censusBefore, SO, OO.drawn) : null;
      null !== HO && TO.push(HO);
      const IO = null === DO.gpuBytesBefore ? "" : ` (${DO.gpuBytes>=DO.gpuBytesBefore?"+":"-"}${WO(Math.abs(DO.gpuBytes-DO.gpuBytesBefore))})`;
      return TO.push(`gpu mem ${WO(DO.gpuBytes)} MiB${IO}`), TO.push(`pending ${DO.pending}`, "terrain " + (DO.terrainDrawn ? "drawn" : "not drawn yet")), DO.eventsUnlogged > 0 && TO.push(`${DO.eventsUnlogged} events unlogged`), TO.join("; ")
    }
    class hO {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(OO) {
        return this.logged >= 20 || this.seen.has(OO) ? (this.unlogged++, null) : (this.seen.add(OO), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${OO}` : OO)
      }
      takeUnlogged() {
        const OO = this.unlogged;
        return this.unlogged = 0, OO
      }
    }

    function rO(OO) {
      (0, EO.f)("renderlite", OO)
    }
    class cO {
      constructor(OO) {
        this.frames = new YO, this.slowFrames = new sO, this.stalls = new iO, this.decodeLines = 0, this.events = new hO, this.programLines = new wO, this.compileSummary = new pO("webgpu compiles"), this.hidden = new xO.c, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = OO => {
          const DO = this.decodeLines < 20 ? function(OO) {
            var DO;
            const MO = OO.returnedMs - OO.startMs;
            return MO < 20 && OO.width * OO.height * 4 < 1048576 ? null : `image decode ${null===OO.url?"bytes":null!==(DO=OO.url.split("?")[0].split("/").pop())&&void 0!==DO?DO:OO.url} ${OO.width}x${OO.height} (${Math.round(OO.bytes/1024)} KB PNG) +${Math.round(OO.startMs)}: call ${(0,ZO.d)(MO)} ms, bitmap ${(0,ZO.d)(OO.resolvedMs-OO.returnedMs)} ms after`
          }(OO) : null;
          null !== DO && (this.decodeLines++, rO(DO))
        }, this.visibilityChanged = () => {
          const OO = performance.now();
          this.hidden.changed(OO), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(OO)
        }, this.fL = () => {
          var OO, DO;
          const MO = this.session,
            SO = (0, LO.l)(),
            HO = performance.now();
          var IO;
          if (this.logLinks(HO), this.logGrid(), null === MO || MO.isStopped || !0 !== (null === SO || void 0 === SO ? void 0 : SO.isCoreRunning)) return null === (IO = window.bloxdRenderDebug) || void 0 === IO || delete IO.meshMaterials, void this.restartWindow(HO);
          if (document.hidden) return;
          if (HO - this.windowStart < 2500) return;
          if (! function(OO) {
              return OO < 12 || (OO - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const aO = MO.headerWord(uO.K.GpuTimed),
            gO = MO.headerWord(uO.K.GpuFrameUs),
            zO = this.sampled === MO ? {
              timed: aO - this.gpuTimed >>> 0,
              us: gO - this.gpuUs >>> 0
            } : null,
            EO = (0, kO.i)(SO.api),
            PO = this.sampled === MO ? this.censusAtStart : null;
          this.censusAtStart = EO, this.sampled = MO, this.gpuTimed = aO, this.gpuUs = gO;
          const xO = null !== (OO = null === (DO = (0, QO.ib)((0, TO.z)())) || void 0 === DO ? void 0 : DO.mJ()) && void 0 !== OO ? OO : 0;
          rO(qO(this.frames.take(), {
            windowMs: HO - this.windowStart,
            gpu: zO,
            census: EO,
            censusBefore: PO,
            gpuBytes: xO,
            gpuBytesBefore: this.gpuBytes,
            pending: MO.headerWord(uO.K.RenderPending),
            terrainDrawn: 0 !== (MO.headerWord(uO.K.LoadSteps) & uO.W.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const XO = window.bloxdRenderDebug;
          void 0 !== (null === XO || void 0 === XO ? void 0 : XO.meshMaterials) && (rO(`mesh materials ${XO.meshMaterials}`), delete XO.meshMaterials), this.gpuBytes = xO, this.windowStart = HO
        }, this.webGpu = "webgpu" === (null === OO || void 0 === OO ? void 0 : OO.backend), rO(`${(0,CO.d)(OO)}; client ${SO.p.client} (${SO.p.reason})`), setInterval(this.fL, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, zO.j)(this.decoded)
      }
      frame(OO, DO, MO) {
        const TO = performance.now();
        var SO;
        this.session !== OO && (null === (SO = window.bloxdRenderDebug) || void 0 === SO || delete SO.meshMaterials, this.slowFrames.restart(), this.stalls.restart());
        this.session = OO;
        const HO = OO.headerWord(uO.K.RenderUs);
        this.frames.frame(MO.coreStartMs, DO, "drawn" === DO ? HO : 0);
        const IO = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(TO).hiddenMs
          },
          aO = this.slowFrames.frame({
            ...MO,
            coreReturnedMs: OO.coreReturnedMs,
            coreEndMs: TO,
            tickUs: OO.headerWord(uO.K.TickUs),
            renderUs: HO,
            ticks: OO.headerWord(uO.K.TicksRun),
            kind: DO
          }, IO);
        null !== aO && rO(aO);
        const QO = (0, LO.l)(),
          gO = this.stalls.frame({
            ...MO,
            coreEndMs: TO,
            kind: DO,
            census: !0 === (null === QO || void 0 === QO ? void 0 : QO.isCoreRunning) ? (0, kO.i)(QO.api) : null,
            gpuTimed: OO.headerWord(uO.K.GpuTimed),
            gpuUs: OO.headerWord(uO.K.GpuFrameUs)
          }, IO);
        null !== gO && rO(gO)
      }
      coreErrors(OO) {
        for (const {
            code: TO,
            detail: SO
          }
          of OO) {
          var DO, MO;
          if (TO >= uO.j.RenderDeviceLost && TO <= uO.j.RenderSerialLinks) this.event(`render error ${(0,aO.be)(TO)}${null!==(DO=null===(MO=(0,gO.l)(TO,SO))||void 0===MO?void 0:MO.words)&&void 0!==DO?DO:""} (detail ${SO})`)
        }
      }
      reload(OO, DO, MO, TO) {
        this.censusAtStart = null, this.event(`render reload: ${OO?"webgpu":"gl"} ${MO}, losses ${DO}${void 0===TO?"":`: ${TO}`}`)
      }
      glContextLost(OO, DO, MO) {
        const TO = null === DO || void 0 === DO ? void 0 : DO.split(" "),
          SO = 3 === (null === TO || void 0 === TO ? void 0 : TO.length) ? `vertex arrays ${TO[0]}, keyed draws peak ${TO[1]} (sweep floor ${TO[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${OO?"in game":"at home"}: ${SO}, render distance ${null!==MO&&void 0!==MO?MO:"none"}`)
      }
      playable(OO) {
        rO(function(OO) {
          let {
            at: DO,
            sinceBoundMs: MO,
            rendererBound: TO,
            shownBy: SO
          } = OO;
          return `first view playable at ${DO} ms, ${null===MO?"player never bound":`${Math.round(MO)} ms since the player was bound`}, ${null!==SO?`by the ${SO.backstop} backstop, ${SO.cause}`:TO?"drawn whole":"no renderer"}`
        }(OO))
      }
      crashed(OO) {
        let {
          site: DO,
          error: MO,
          header: TO
        } = OO;
        const SO = null !== TO && 0 !== TO.lastError ? `, last error ${(0,aO.be)(TO.lastError)} (detail ${TO.lastErrorDetail})` : "",
          HO = MO instanceof Error ? `${MO.name}: ${MO.message}` : null === MO || void 0 === MO ? "" : String(MO);
        this.event(`core stopped at ${DO}${SO}${HO&&`: ${HO}`}`)
      }
      event(OO) {
        const DO = this.events.admit(OO);
        null !== DO && rO(DO)
      }
      restartWindow(OO) {
        this.frames.restart(), this.windowStart = OO;
        const DO = this.session,
          MO = (0, LO.l)();
        this.censusAtStart = null === DO || DO.isStopped || !0 !== (null === MO || void 0 === MO ? void 0 : MO.isCoreRunning) ? null : (0, kO.i)(MO.api), null === DO || DO.isStopped ? this.sampled = null : (this.sampled = DO, this.gpuTimed = DO.headerWord(uO.K.GpuTimed), this.gpuUs = DO.headerWord(uO.K.GpuFrameUs))
      }
      logLinks(OO) {
        const DO = window.bloxdRenderDebug;
        for (const SO of this.programLines.failures(null === DO || void 0 === DO ? void 0 : DO.linkFailures)) this.event(SO);
        for (const SO of this.programLines.linkLines(null === DO || void 0 === DO ? void 0 : DO.linkLines)) rO(SO);
        const MO = this.programLines.heldAtBackstop(null === DO || void 0 === DO ? void 0 : DO.heldAtBackstop);
        null !== MO && rO(MO);
        for (const SO of this.programLines.summaryLines(null === DO || void 0 === DO ? void 0 : DO.links, null === DO || void 0 === DO ? void 0 : DO.programUse, OO, this.hidden.totals(OO))) rO(SO);
        const TO = this.compileSummary.line(null === DO || void 0 === DO ? void 0 : DO.compiles, OO);
        if (null !== TO && rO(TO), void 0 !== (null === DO || void 0 === DO ? void 0 : DO.prejoin) && DO.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = DO.prejoin;
          const OO = (0, HO.g)();
          rO(`prejoin ${DO.prejoin}${null===OO?"":`; ${OO}`}`)
        }
        void 0 !== (null === DO || void 0 === DO ? void 0 : DO.underwaterPrewarm) && DO.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = DO.underwaterPrewarm, rO(`underwater ${DO.underwaterPrewarm}`))
      }
      logGrid() {
        var OO;
        const DO = null === (OO = window.bloxdRenderDebug) || void 0 === OO ? void 0 : OO.gridFaces;
        this.gridLogged || void 0 === DO || (this.gridLogged = !0, rO(`gl1 grid ${DO}`))
      }
      logRenderer() {
        var OO, DO;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const MO = window.bloxdRenderDebug,
          TO = (0, IO.x)(),
          SO = void 0 === (null === MO || void 0 === MO ? void 0 : MO.parallelCompile) ? "" : `; parallel compile ${MO.parallelCompile}`;
        rO(`renderer gl ${TO?`${TO.vendor} / ${TO.renderer}`:"(not read)"}; terrain fetch ${null!==(OO=null===MO||void 0===MO?void 0:MO.fetch)&&void 0!==OO?OO:"(not noted)"}${SO}`), rO(`renderer caps ${null!==(DO=null===MO||void 0===MO?void 0:MO.caps)&&void 0!==DO?DO:"(not noted)"}`), (0, HO.d)(this.webGpu) && rO("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let JO = null;

    function BO(OO) {
      return (0, PO.i)(), JO ??= new cO(OO), JO
    }
  },
  7564: (OO, DO, MO) => {
    function TO(OO) {
      if (null === OO) return "backend: none picked (no renderer build)";
      const DO = OO.adapter ? `${OO.adapter.vendor}/${OO.adapter.architecture}` : "none";
      return `backend ${OO.backend}: reason ${OO.reason}, source ${OO.source}, adapter ${DO}`
    }
    MO.d(DO, {
      d: () => TO
    })
  },
  38675: (OO, DO, MO) => {
    function TO(OO) {
      return `hidden ${OO.changes} changes, ${Math.round(OO.hiddenMs)} ms`
    }
    MO.d(DO, {
      c: () => SO,
      g: () => TO
    });
    class SO {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(OO) {
        this.changes++, document.hidden ? this.hiddenSinceMs = OO : this.hiddenSinceMs >= 0 && (this.hiddenMs += OO - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(OO) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? OO - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44181: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      i: () => HO,
      j: () => uO
    });
    var TO = MO(43782),
      SO = MO(41535);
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

    function HO(OO) {
      if (OO.queries.drawCensus() < TO.vb.BYTES) return null;
      const DO = OO.memoryData(OO.scratch(), TO.vb.BYTES, 4, "the draw census");
      return null === DO ? null : {
        terrainOpaque: TO.vb.terrainOpaque(DO, 0),
        terrainTransparent: TO.vb.terrainTransparent(DO, 0),
        terrainPack: TO.vb.terrainPack(DO, 0),
        earthSky: TO.vb.earthSky(DO, 0),
        skyMeshes: TO.vb.skyMeshes(DO, 0),
        regular: TO.vb.regular(DO, 0),
        thin: TO.vb.thin(DO, 0),
        line: TO.vb.line(DO, 0),
        text: TO.vb.text(DO, 0),
        particles: TO.vb.particles(DO, 0),
        terrainParts: TO.vb.terrainParts(DO, 0),
        terrainCompiling: TO.vb.terrainCompiling(DO, 0),
        ringCopiesMax: TO.vb.ringCopiesMax(DO, 0),
        ringBusyWrites: TO.vb.ringBusyWrites(DO, 0),
        glCalls: TO.vb.glCalls(DO, 0),
        glDraws: TO.vb.glDraws(DO, 0),
        glBufferBinds: TO.vb.glBufferBinds(DO, 0),
        glRangeBinds: TO.vb.glRangeBinds(DO, 0),
        glAttributes: TO.vb.glAttributes(DO, 0),
        glUniforms: TO.vb.glUniforms(DO, 0),
        glBufferWrites: TO.vb.glBufferWrites(DO, 0),
        glBufferBytes: TO.vb.glBufferBytes(DO, 0),
        glTextureUploads: TO.vb.glTextureUploads(DO, 0),
        glTextureBytes: TO.vb.glTextureBytes(DO, 0),
        glPrograms: TO.vb.glPrograms(DO, 0),
        glTextureBinds: TO.vb.glTextureBinds(DO, 0)
      }
    }

    function IO(OO) {
      const {
        terrainOpaque: DO,
        terrainTransparent: MO,
        earthSky: TO,
        skyMeshes: SO,
        regular: HO,
        thin: IO,
        line: uO,
        text: kO,
        particles: aO
      } = OO;
      return DO + MO + TO + SO + HO + IO + uO + kO + aO
    }

    function uO() {
      const OO = (0, SO.l)();
      return !0 === (null === OO || void 0 === OO ? void 0 : OO.isCoreRunning) ? function(OO) {
        const DO = HO(OO);
        if (null === DO) return [];
        const {
          terrainOpaque: MO,
          terrainTransparent: TO,
          terrainPack: SO,
          earthSky: uO,
          skyMeshes: kO,
          regular: aO,
          thin: QO,
          line: LO,
          text: gO,
          particles: zO
        } = DO;
        return [{
          label: "Drawn",
          value: `${IO(DO)}`
        }, {
          label: "Terrain",
          value: `${MO} opaque / ${TO} transparent (${SO} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${aO} / ${QO}`
        }, {
          label: "Text / Lines",
          value: `${gO} / ${LO}`
        }, {
          label: "Sky / Particles",
          value: `${uO+kO} / ${zO}`
        }]
      }(OO.api) : []
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);