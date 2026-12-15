export const id = 65;
export const ids = [65];
export const modules = {
  55424: (OO, yO, EO) => {
    EO.d(yO, {
      startRenderLite: () => lO
    });
    var kO = EO(3171),
      LO = EO(2264),
      zO = EO(5550),
      nO = EO(733),
      dO = EO(7271),
      BO = EO(43206),
      HO = EO(7266),
      QO = EO(40656),
      hO = EO(40807),
      VO = EO(40743),
      tO = EO(43073),
      gO = EO(1527);
    var wO = EO(6453),
      bO = EO(37660);
    const DO = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class UO {
      constructor(OO) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = OO
      }
      line(OO, yO) {
        const EO = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === OO || OO === this.noted || yO - this.atMs < EO ? null : (this.noted = OO, this.lines++, this.atMs = yO, `${this.label}: ${OO}`)
      }
    }
    class RO {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new UO("gl links"), this.programUse = new UO("gl programs")
      }
      linkLines(OO) {
        if (!OO) return [];
        const [yO, ...EO] = OO.split("\n"), kO = Number(yO), LO = kO - this.linkLinesLogged, zO = EO.slice(Math.max(0, -LO));
        return this.linkLinesLogged = kO + EO.length, LO > 0 ? [`gl link lines: ${LO} not logged`, ...zO] : zO
      }
      failures(OO) {
        const yO = OO ? OO.split(" ") : [],
          EO = yO.slice(this.failuresLogged).map((OO => {
            var yO;
            const [EO, kO] = OO.split(":"), LO = null !== (yO = DO.get(EO.slice(-1))) && void 0 !== yO ? yO : "";
            return `gl link failed: program row ${parseInt(EO)}${LO}, read ${kO} ms after issue`
          }));
        return this.failuresLogged = yO.length, EO
      }
      heldAtBackstop(OO) {
        return this.heldLogged || void 0 === OO ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${OO}`)
      }
      summaryLines(OO, yO, EO, kO) {
        const LO = this.links.line(OO, EO);
        return [LO && `${LO}; tab ${(0,bO.e)(kO)}`, this.programUse.line(yO, EO)].filter((OO => null !== OO))
      }
    }
    var KO = EO(7096),
      cO = EO(11727);
    class FO {
      constructor() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.hiddenAtFirstMs = 0, this.afterVisibility = !1
      }
      restart() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.afterVisibility = !1
      }
      visibilityChanged() {
        this.lastEndMs = -1, this.afterVisibility = this.firstMs >= 0
      }
      frame(OO, yO) {
        let EO;
        this.firstMs < 0 && (this.firstMs = OO.enteredMs, this.hiddenAtFirstMs = yO.hiddenMs), OO.nested ? EO = "nested" : (EO = this.lastEndMs >= 0 ? OO.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first", this.lastEndMs = OO.coreEndMs, this.afterVisibility = !1);
        const kO = OO.enteredMs - this.firstMs - (yO.hiddenMs - this.hiddenAtFirstMs);
        if (yO.hidden || kO > 6e4 || this.lines >= 30) return null;
        if (OO.coreEndMs - OO.enteredMs < 100 && ("number" !== typeof EO || EO < 150)) return null;
        this.lines++;
        const LO = function(OO, yO) {
          const EO = OO.coreReturnedMs - OO.coreStartMs,
            kO = OO.tickUs / 1e3,
            LO = OO.renderUs / 1e3,
            zO = "first" === yO ? "the first frame" : "visibility" === yO ? "the first frame since the tab was hidden or shown" : "nested" === yO ? "inside another frame's call" : `${(0,cO.d)(yO)} ms since the last frame's call${OO.skippedAnimationFrames>0?` (${OO.skippedAnimationFrames} animation frames skipped)`:""}`;
          return `slow frame +${Math.round(OO.enteredMs)} (${OO.raf?"animation frame":"event's frame"}, ${OO.kind}): ${zO}; feeds ${(0,cO.d)(OO.coreStartMs-OO.enteredMs)} ms, core ${(0,cO.d)(EO)} ms (before ticks ${(0,cO.d)(Math.max(0,EO-kO-LO))}, ${OO.ticks} ticks ${(0,cO.d)(kO)}, render ${(0,cO.d)(LO)}), events ${(0,cO.d)(OO.coreEndMs-OO.coreReturnedMs)} ms`
        }(OO, EO);
        return 30 === this.lines ? `${LO}; later slow frames unlogged` : LO
      }
    }
    class fO {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(OO, yO, EO) {
        if ("none" !== yO && (this.frames++, "paced" === yO && this.paced++, "drawn" === yO)) {
          if (this.drawn++, this.renderUs += EO, this.renderUsMax = Math.max(this.renderUsMax, EO), null !== this.lastDrawnMs) {
            const yO = OO - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, yO), yO >= 50 && this.longGaps++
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

    function GO(OO) {
      return (OO / 1048576).toFixed(1)
    }

    function ZO(OO, yO) {
      const EO = OO / yO;
      return EO >= 10 ? `${Math.round(EO)}` : EO.toFixed(1).replace(/\.0$/, "")
    }

    function vO(OO, yO) {
      return `${(OO/yO/1024).toFixed(1)} KiB`
    }
    const JO = [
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
      pO = 2 ** 31;

    function mO(OO, yO) {
      const EO = yO.windowMs / 1e3,
        kO = [`${Math.round(EO)}s: ${OO.drawn} drawn (${(OO.drawn/EO).toFixed(1)}/s), ${OO.paced} paced, ${OO.frames-OO.drawn-OO.paced} skipped`, `gap max ${Math.round(OO.gapMaxMs)} ms, ${OO.longGaps} over 50 ms`, `render cpu ${OO.drawn?(OO.renderUs/OO.drawn/1e3).toFixed(2):"-"} ms mean, ${(OO.renderUsMax/1e3).toFixed(1)} max`];
      null !== yO.gpu && kO.push(`gpu ${yO.gpu.timed?(yO.gpu.us/yO.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${yO.gpu.timed} timed`);
      const LO = yO.census;
      kO.push(null === LO ? "draws none yet" : `draws ${(0,BO.d)(LO)} (terrain ${LO.terrainOpaque}+${LO.terrainTransparent}, pack ${LO.terrainPack}, meshes ${LO.regular+LO.thin+LO.line+LO.text} (${LO.text} text, ${LO.thin} thin, ${LO.line} line), sky ${LO.earthSky+LO.skyMeshes}, particles ${LO.particles})`), null !== LO && LO.ringCopiesMax > 0 && kO.push(`frame rings ${LO.ringCopiesMax} copies max, ${LO.ringBusyWrites} busy writes so far`);
      const zO = null !== LO && null !== yO.censusBefore ? function(OO, yO, EO) {
        const kO = EO => yO[EO] - OO[EO] >>> 0,
          LO = kO("glCalls");
        if (EO <= 0 || 0 === LO || LO >= pO) return null;
        let zO = LO;
        const nO = [];
        for (const [dO, BO, HO] of JO) {
          const OO = kO(dO),
            yO = void 0 === HO ? 0 : kO(HO);
          if (zO -= OO, zO < 0 || yO >= pO) return null;
          nO.push(`${BO} ${ZO(OO,EO)}${void 0===HO?"":` of ${vO(yO,EO)}`}`)
        }
        return `gl calls ${ZO(LO,EO)} a drawn frame (${nO.join(", ")}, other ${ZO(zO,EO)})`
      }(yO.censusBefore, LO, OO.drawn) : null;
      null !== zO && kO.push(zO);
      const nO = null === yO.gpuBytesBefore ? "" : ` (${yO.gpuBytes>=yO.gpuBytesBefore?"+":"-"}${GO(Math.abs(yO.gpuBytes-yO.gpuBytesBefore))})`;
      return kO.push(`gpu mem ${GO(yO.gpuBytes)} MiB${nO}`), kO.push(`pending ${yO.pending}`, "terrain " + (yO.terrainDrawn ? "drawn" : "not drawn yet")), yO.eventsUnlogged > 0 && kO.push(`${yO.eventsUnlogged} events unlogged`), kO.join("; ")
    }
    class jO {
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

    function sO(OO) {
      (0, gO.j)("renderlite", OO)
    }
    class oO {
      constructor(OO) {
        this.frames = new fO, this.slowFrames = new FO, this.decodeLines = 0, this.events = new jO, this.programLines = new RO, this.compileSummary = new UO("webgpu compiles"), this.hidden = new bO.c, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = OO => {
          const yO = this.decodeLines < 20 ? function(OO) {
            var yO;
            const EO = OO.returnedMs - OO.startMs;
            return EO < 20 && OO.width * OO.height * 4 < 1048576 ? null : `image decode ${null===OO.url?"bytes":null!==(yO=OO.url.split("?")[0].split("/").pop())&&void 0!==yO?yO:OO.url} ${OO.width}x${OO.height} (${Math.round(OO.bytes/1024)} KB PNG) +${Math.round(OO.startMs)}: call ${(0,cO.d)(EO)} ms, bitmap ${(0,cO.d)(OO.resolvedMs-OO.returnedMs)} ms after`
          }(OO) : null;
          null !== yO && (this.decodeLines++, sO(yO))
        }, this.visibilityChanged = () => {
          const OO = performance.now();
          this.hidden.changed(OO), this.slowFrames.visibilityChanged(), this.restartWindow(OO)
        }, this.xh = () => {
          var OO, yO;
          const EO = this.session,
            LO = (0, hO.i)(),
            zO = performance.now();
          var nO;
          if (this.logLinks(zO), this.logGrid(), null === EO || EO.isStopped || !0 !== (null === LO || void 0 === LO ? void 0 : LO.isCoreRunning)) return null === (nO = window.bloxdRenderDebug) || void 0 === nO || delete nO.meshMaterials, void this.restartWindow(zO);
          if (document.hidden) return;
          if (zO - this.windowStart < 2500) return;
          if (! function(OO) {
              return OO < 12 || (OO - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const HO = EO.headerWord(dO.I.GpuTimed),
            VO = EO.headerWord(dO.I.GpuFrameUs),
            tO = this.sampled === EO ? {
              timed: HO - this.gpuTimed >>> 0,
              us: VO - this.gpuUs >>> 0
            } : null,
            gO = (0, BO.g)(LO.api),
            wO = this.sampled === EO ? this.censusAtStart : null;
          this.censusAtStart = gO, this.sampled = EO, this.gpuTimed = HO, this.gpuUs = VO;
          const bO = null !== (OO = null === (yO = (0, QO.nb)((0, kO.D)())) || void 0 === yO ? void 0 : yO.wW()) && void 0 !== OO ? OO : 0;
          sO(mO(this.frames.take(), {
            windowMs: zO - this.windowStart,
            gpu: tO,
            census: gO,
            censusBefore: wO,
            gpuBytes: bO,
            gpuBytesBefore: this.gpuBytes,
            pending: EO.headerWord(dO.I.RenderPending),
            terrainDrawn: 0 !== (EO.headerWord(dO.I.LoadSteps) & dO.$.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const DO = window.bloxdRenderDebug;
          void 0 !== (null === DO || void 0 === DO ? void 0 : DO.meshMaterials) && (sO(`mesh materials ${DO.meshMaterials}`), delete DO.meshMaterials), this.gpuBytes = bO, this.windowStart = zO
        }, this.webGpu = "webgpu" === (null === OO || void 0 === OO ? void 0 : OO.backend), sO(`${(0,KO.c)(OO)}; client ${LO.s.client} (${LO.s.reason})`), setInterval(this.xh, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, tO.j)(this.decoded)
      }
      frame(OO, yO, EO) {
        const kO = performance.now();
        var LO;
        this.session !== OO && (null === (LO = window.bloxdRenderDebug) || void 0 === LO || delete LO.meshMaterials, this.slowFrames.restart());
        this.session = OO;
        const zO = OO.headerWord(dO.I.RenderUs);
        this.frames.frame(EO.coreStartMs, yO, "drawn" === yO ? zO : 0);
        const nO = this.slowFrames.frame({
          ...EO,
          coreReturnedMs: OO.coreReturnedMs,
          coreEndMs: kO,
          tickUs: OO.headerWord(dO.I.TickUs),
          renderUs: zO,
          ticks: OO.headerWord(dO.I.TicksRun),
          kind: yO
        }, {
          hidden: document.hidden,
          hiddenMs: this.hidden.totals(kO).hiddenMs
        });
        null !== nO && sO(nO)
      }
      coreErrors(OO) {
        for (const {
            code: kO,
            detail: LO
          }
          of OO) {
          var yO, EO;
          if (kO >= dO.m.RenderDeviceLost && kO <= dO.m.RenderSerialLinks) this.event(`render error ${(0,HO.oe)(kO)}${null!==(yO=null===(EO=(0,VO.d)(kO,LO))||void 0===EO?void 0:EO.words)&&void 0!==yO?yO:""} (detail ${LO})`)
        }
      }
      reload(OO, yO, EO, kO) {
        this.censusAtStart = null, this.event(`render reload: ${OO?"webgpu":"gl"} ${EO}, losses ${yO}${void 0===kO?"":`: ${kO}`}`)
      }
      glContextLost(OO, yO, EO) {
        const kO = null === yO || void 0 === yO ? void 0 : yO.split(" "),
          LO = 3 === (null === kO || void 0 === kO ? void 0 : kO.length) ? `vertex arrays ${kO[0]}, keyed draws peak ${kO[1]} (sweep floor ${kO[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${OO?"in game":"at home"}: ${LO}, render distance ${null!==EO&&void 0!==EO?EO:"none"}`)
      }
      playable(OO) {
        sO(function(OO) {
          let {
            at: yO,
            sinceBoundMs: EO,
            rendererBound: kO,
            shownBy: LO
          } = OO;
          return `first view playable at ${yO} ms, ${null===EO?"player never bound":`${Math.round(EO)} ms since the player was bound`}, ${null!==LO?`by the ${LO.backstop} backstop, ${LO.cause}`:kO?"drawn whole":"no renderer"}`
        }(OO))
      }
      crashed(OO) {
        let {
          site: yO,
          error: EO,
          header: kO
        } = OO;
        const LO = null !== kO && 0 !== kO.lastError ? `, last error ${(0,HO.oe)(kO.lastError)} (detail ${kO.lastErrorDetail})` : "",
          zO = EO instanceof Error ? `${EO.name}: ${EO.message}` : null === EO || void 0 === EO ? "" : String(EO);
        this.event(`core stopped at ${yO}${LO}${zO&&`: ${zO}`}`)
      }
      event(OO) {
        const yO = this.events.admit(OO);
        null !== yO && sO(yO)
      }
      restartWindow(OO) {
        this.frames.restart(), this.windowStart = OO;
        const yO = this.session,
          EO = (0, hO.i)();
        this.censusAtStart = null === yO || yO.isStopped || !0 !== (null === EO || void 0 === EO ? void 0 : EO.isCoreRunning) ? null : (0, BO.g)(EO.api), null === yO || yO.isStopped ? this.sampled = null : (this.sampled = yO, this.gpuTimed = yO.headerWord(dO.I.GpuTimed), this.gpuUs = yO.headerWord(dO.I.GpuFrameUs))
      }
      logLinks(OO) {
        const yO = window.bloxdRenderDebug;
        for (const LO of this.programLines.failures(null === yO || void 0 === yO ? void 0 : yO.linkFailures)) this.event(LO);
        for (const LO of this.programLines.linkLines(null === yO || void 0 === yO ? void 0 : yO.linkLines)) sO(LO);
        const EO = this.programLines.heldAtBackstop(null === yO || void 0 === yO ? void 0 : yO.heldAtBackstop);
        null !== EO && sO(EO);
        for (const LO of this.programLines.summaryLines(null === yO || void 0 === yO ? void 0 : yO.links, null === yO || void 0 === yO ? void 0 : yO.programUse, OO, this.hidden.totals(OO))) sO(LO);
        const kO = this.compileSummary.line(null === yO || void 0 === yO ? void 0 : yO.compiles, OO);
        if (null !== kO && sO(kO), void 0 !== (null === yO || void 0 === yO ? void 0 : yO.prejoin) && yO.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = yO.prejoin;
          const OO = (0, zO.i)();
          sO(`prejoin ${yO.prejoin}${null===OO?"":`; ${OO}`}`)
        }
        void 0 !== (null === yO || void 0 === yO ? void 0 : yO.underwaterPrewarm) && yO.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = yO.underwaterPrewarm, sO(`underwater ${yO.underwaterPrewarm}`))
      }
      logGrid() {
        var OO;
        const yO = null === (OO = window.bloxdRenderDebug) || void 0 === OO ? void 0 : OO.gridFaces;
        this.gridLogged || void 0 === yO || (this.gridLogged = !0, sO(`gl1 grid ${yO}`))
      }
      logRenderer() {
        var OO, yO;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const EO = window.bloxdRenderDebug,
          kO = (0, nO.A)(),
          LO = void 0 === (null === EO || void 0 === EO ? void 0 : EO.parallelCompile) ? "" : `; parallel compile ${EO.parallelCompile}`;
        sO(`renderer gl ${kO?`${kO.vendor} / ${kO.renderer}`:"(not read)"}; terrain fetch ${null!==(OO=null===EO||void 0===EO?void 0:EO.fetch)&&void 0!==OO?OO:"(not noted)"}${LO}`), sO(`renderer caps ${null!==(yO=null===EO||void 0===EO?void 0:EO.caps)&&void 0!==yO?yO:"(not noted)"}`), (0, zO.e)(this.webGpu) && sO("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let iO = null;

    function lO(OO) {
      return (0, wO.f)(), iO ??= new oO(OO), iO
    }
  },
  7096: (OO, yO, EO) => {
    function kO(OO) {
      if (null === OO) return "backend: none picked (no renderer build)";
      const yO = OO.adapter ? `${OO.adapter.vendor}/${OO.adapter.architecture}` : "none";
      return `backend ${OO.backend}: reason ${OO.reason}, source ${OO.source}, adapter ${yO}`
    }
    EO.d(yO, {
      c: () => kO
    })
  },
  37660: (OO, yO, EO) => {
    function kO(OO) {
      return `hidden ${OO.changes} changes, ${Math.round(OO.hiddenMs)} ms`
    }
    EO.d(yO, {
      c: () => LO,
      e: () => kO
    });
    class LO {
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
  43206: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      g: () => zO,
      h: () => dO
    });
    var kO = EO(42791),
      LO = EO(40807);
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

    function zO(OO) {
      if (OO.queries.drawCensus() < kO.wb.BYTES) return null;
      const yO = OO.memoryData(OO.scratch(), kO.wb.BYTES, 4, "the draw census");
      return null === yO ? null : {
        terrainOpaque: kO.wb.terrainOpaque(yO, 0),
        terrainTransparent: kO.wb.terrainTransparent(yO, 0),
        terrainPack: kO.wb.terrainPack(yO, 0),
        earthSky: kO.wb.earthSky(yO, 0),
        skyMeshes: kO.wb.skyMeshes(yO, 0),
        regular: kO.wb.regular(yO, 0),
        thin: kO.wb.thin(yO, 0),
        line: kO.wb.line(yO, 0),
        text: kO.wb.text(yO, 0),
        particles: kO.wb.particles(yO, 0),
        terrainParts: kO.wb.terrainParts(yO, 0),
        terrainCompiling: kO.wb.terrainCompiling(yO, 0),
        ringCopiesMax: kO.wb.ringCopiesMax(yO, 0),
        ringBusyWrites: kO.wb.ringBusyWrites(yO, 0),
        glCalls: kO.wb.glCalls(yO, 0),
        glDraws: kO.wb.glDraws(yO, 0),
        glBufferBinds: kO.wb.glBufferBinds(yO, 0),
        glRangeBinds: kO.wb.glRangeBinds(yO, 0),
        glAttributes: kO.wb.glAttributes(yO, 0),
        glUniforms: kO.wb.glUniforms(yO, 0),
        glBufferWrites: kO.wb.glBufferWrites(yO, 0),
        glBufferBytes: kO.wb.glBufferBytes(yO, 0),
        glTextureUploads: kO.wb.glTextureUploads(yO, 0),
        glTextureBytes: kO.wb.glTextureBytes(yO, 0),
        glPrograms: kO.wb.glPrograms(yO, 0),
        glTextureBinds: kO.wb.glTextureBinds(yO, 0)
      }
    }

    function nO(OO) {
      const {
        terrainOpaque: yO,
        terrainTransparent: EO,
        earthSky: kO,
        skyMeshes: LO,
        regular: zO,
        thin: nO,
        line: dO,
        text: BO,
        particles: HO
      } = OO;
      return yO + EO + kO + LO + zO + nO + dO + BO + HO
    }

    function dO() {
      const OO = (0, LO.i)();
      return !0 === (null === OO || void 0 === OO ? void 0 : OO.isCoreRunning) ? function(OO) {
        const yO = zO(OO);
        if (null === yO) return [];
        const {
          terrainOpaque: EO,
          terrainTransparent: kO,
          terrainPack: LO,
          earthSky: dO,
          skyMeshes: BO,
          regular: HO,
          thin: QO,
          line: hO,
          text: VO,
          particles: tO
        } = yO;
        return [{
          label: "Drawn",
          value: `${nO(yO)}`
        }, {
          label: "Terrain",
          value: `${EO} opaque / ${kO} transparent (${LO} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${HO} / ${QO}`
        }, {
          label: "Text / Lines",
          value: `${VO} / ${hO}`
        }, {
          label: "Sky / Particles",
          value: `${dO+BO} / ${tO}`
        }]
      }(OO.api) : []
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);