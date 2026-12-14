export const id = 65;
export const ids = [65];
export const modules = {
  55768: (YY, QY, bY) => {
    bY.d(QY, {
      startRenderLite: () => uY
    });
    var lY = bY(3224),
      HY = bY(2393),
      vY = bY(5666),
      qY = bY(799),
      BY = bY(7463),
      VY = bY(43506),
      yY = bY(7455),
      pY = bY(40989),
      ZY = bY(41137),
      fY = bY(41070),
      CY = bY(43383),
      oY = bY(1688);
    var FY = bY(6626),
      xY = bY(37976);
    const KY = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class eY {
      constructor(YY) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = YY
      }
      line(YY, QY) {
        const bY = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === YY || YY === this.noted || QY - this.atMs < bY ? null : (this.noted = YY, this.lines++, this.atMs = QY, `${this.label}: ${YY}`)
      }
    }
    class DY {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new eY("gl links"), this.programUse = new eY("gl programs")
      }
      linkLines(YY) {
        if (!YY) return [];
        const [QY, ...bY] = YY.split("\n"), lY = Number(QY), HY = lY - this.linkLinesLogged, vY = bY.slice(Math.max(0, -HY));
        return this.linkLinesLogged = lY + bY.length, HY > 0 ? [`gl link lines: ${HY} not logged`, ...vY] : vY
      }
      failures(YY) {
        const QY = YY ? YY.split(" ") : [],
          bY = QY.slice(this.failuresLogged).map((YY => {
            var QY;
            const [bY, lY] = YY.split(":"), HY = null !== (QY = KY.get(bY.slice(-1))) && void 0 !== QY ? QY : "";
            return `gl link failed: program row ${parseInt(bY)}${HY}, read ${lY} ms after issue`
          }));
        return this.failuresLogged = QY.length, bY
      }
      heldAtBackstop(YY) {
        return this.heldLogged || void 0 === YY ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${YY}`)
      }
      summaryLines(YY, QY, bY, lY) {
        const HY = this.links.line(YY, bY);
        return [HY && `${HY}; tab ${(0,xY.f)(lY)}`, this.programUse.line(QY, bY)].filter((YY => null !== YY))
      }
    }
    var GY = bY(7292),
      AY = bY(11968);
    class LY {
      constructor() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.hiddenAtFirstMs = 0, this.afterVisibility = !1
      }
      restart() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.afterVisibility = !1
      }
      visibilityChanged() {
        this.lastEndMs = -1, this.afterVisibility = this.firstMs >= 0
      }
      frame(YY, QY) {
        let bY;
        this.firstMs < 0 && (this.firstMs = YY.enteredMs, this.hiddenAtFirstMs = QY.hiddenMs), YY.nested ? bY = "nested" : (bY = this.lastEndMs >= 0 ? YY.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first", this.lastEndMs = YY.coreEndMs, this.afterVisibility = !1);
        const lY = YY.enteredMs - this.firstMs - (QY.hiddenMs - this.hiddenAtFirstMs);
        if (QY.hidden || lY > 6e4 || this.lines >= 30) return null;
        if (YY.coreEndMs - YY.enteredMs < 100 && ("number" !== typeof bY || bY < 150)) return null;
        this.lines++;
        const HY = function(YY, QY) {
          const bY = YY.coreReturnedMs - YY.coreStartMs,
            lY = YY.tickUs / 1e3,
            HY = YY.renderUs / 1e3,
            vY = "first" === QY ? "the first frame" : "visibility" === QY ? "the first frame since the tab was hidden or shown" : "nested" === QY ? "inside another frame's call" : `${(0,AY.d)(QY)} ms since the last frame's call${YY.skippedAnimationFrames>0?` (${YY.skippedAnimationFrames} animation frames skipped)`:""}`;
          return `slow frame +${Math.round(YY.enteredMs)} (${YY.raf?"animation frame":"event's frame"}, ${YY.kind}): ${vY}; feeds ${(0,AY.d)(YY.coreStartMs-YY.enteredMs)} ms, core ${(0,AY.d)(bY)} ms (before ticks ${(0,AY.d)(Math.max(0,bY-lY-HY))}, ${YY.ticks} ticks ${(0,AY.d)(lY)}, render ${(0,AY.d)(HY)}), events ${(0,AY.d)(YY.coreEndMs-YY.coreReturnedMs)} ms`
        }(YY, bY);
        return 30 === this.lines ? `${HY}; later slow frames unlogged` : HY
      }
    }
    class mY {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(YY, QY, bY) {
        if ("none" !== QY && (this.frames++, "paced" === QY && this.paced++, "drawn" === QY)) {
          if (this.drawn++, this.renderUs += bY, this.renderUsMax = Math.max(this.renderUsMax, bY), null !== this.lastDrawnMs) {
            const QY = YY - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, QY), QY >= 50 && this.longGaps++
          }
          this.lastDrawnMs = YY
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const YY = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, YY
      }
    }

    function PY(YY) {
      return (YY / 1048576).toFixed(1)
    }

    function rY(YY, QY) {
      const bY = YY / QY;
      return bY >= 10 ? `${Math.round(bY)}` : bY.toFixed(1).replace(/\.0$/, "")
    }

    function jY(YY, QY) {
      return `${(YY/QY/1024).toFixed(1)} KiB`
    }
    const cY = [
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
      hY = 2 ** 31;

    function wY(YY, QY) {
      const bY = QY.windowMs / 1e3,
        lY = [`${Math.round(bY)}s: ${YY.drawn} drawn (${(YY.drawn/bY).toFixed(1)}/s), ${YY.paced} paced, ${YY.frames-YY.drawn-YY.paced} skipped`, `gap max ${Math.round(YY.gapMaxMs)} ms, ${YY.longGaps} over 50 ms`, `render cpu ${YY.drawn?(YY.renderUs/YY.drawn/1e3).toFixed(2):"-"} ms mean, ${(YY.renderUsMax/1e3).toFixed(1)} max`];
      null !== QY.gpu && lY.push(`gpu ${QY.gpu.timed?(QY.gpu.us/QY.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${QY.gpu.timed} timed`);
      const HY = QY.census;
      lY.push(null === HY ? "draws none yet" : `draws ${(0,VY.b)(HY)} (terrain ${HY.terrainOpaque}+${HY.terrainTransparent}, pack ${HY.terrainPack}, meshes ${HY.regular+HY.thin+HY.line+HY.text} (${HY.text} text, ${HY.thin} thin, ${HY.line} line), sky ${HY.earthSky+HY.skyMeshes}, particles ${HY.particles})`), null !== HY && HY.ringCopiesMax > 0 && lY.push(`frame rings ${HY.ringCopiesMax} copies max, ${HY.ringBusyWrites} busy writes so far`);
      const vY = null !== HY && null !== QY.censusBefore ? function(YY, QY, bY) {
        const lY = bY => QY[bY] - YY[bY] >>> 0,
          HY = lY("glCalls");
        if (bY <= 0 || 0 === HY || HY >= hY) return null;
        let vY = HY;
        const qY = [];
        for (const [BY, VY, yY] of cY) {
          const YY = lY(BY),
            QY = void 0 === yY ? 0 : lY(yY);
          if (vY -= YY, vY < 0 || QY >= hY) return null;
          qY.push(`${VY} ${rY(YY,bY)}${void 0===yY?"":` of ${jY(QY,bY)}`}`)
        }
        return `gl calls ${rY(HY,bY)} a drawn frame (${qY.join(", ")}, other ${rY(vY,bY)})`
      }(QY.censusBefore, HY, YY.drawn) : null;
      null !== vY && lY.push(vY);
      const qY = null === QY.gpuBytesBefore ? "" : ` (${QY.gpuBytes>=QY.gpuBytesBefore?"+":"-"}${PY(Math.abs(QY.gpuBytes-QY.gpuBytesBefore))})`;
      return lY.push(`gpu mem ${PY(QY.gpuBytes)} MiB${qY}`), lY.push(`pending ${QY.pending}`, "terrain " + (QY.terrainDrawn ? "drawn" : "not drawn yet")), QY.eventsUnlogged > 0 && lY.push(`${QY.eventsUnlogged} events unlogged`), lY.join("; ")
    }
    class dY {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(YY) {
        return this.logged >= 20 || this.seen.has(YY) ? (this.unlogged++, null) : (this.seen.add(YY), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${YY}` : YY)
      }
      takeUnlogged() {
        const YY = this.unlogged;
        return this.unlogged = 0, YY
      }
    }

    function gY(YY) {
      (0, oY.j)("renderlite", YY)
    }
    class zY {
      constructor(YY) {
        this.frames = new mY, this.slowFrames = new LY, this.decodeLines = 0, this.events = new dY, this.programLines = new DY, this.compileSummary = new eY("webgpu compiles"), this.hidden = new xY.c, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = YY => {
          const QY = this.decodeLines < 20 ? function(YY) {
            var QY;
            const bY = YY.returnedMs - YY.startMs;
            return bY < 20 && YY.width * YY.height * 4 < 1048576 ? null : `image decode ${null===YY.url?"bytes":null!==(QY=YY.url.split("?")[0].split("/").pop())&&void 0!==QY?QY:YY.url} ${YY.width}x${YY.height} (${Math.round(YY.bytes/1024)} KB PNG) +${Math.round(YY.startMs)}: call ${(0,AY.d)(bY)} ms, bitmap ${(0,AY.d)(YY.resolvedMs-YY.returnedMs)} ms after`
          }(YY) : null;
          null !== QY && (this.decodeLines++, gY(QY))
        }, this.visibilityChanged = () => {
          const YY = performance.now();
          this.hidden.changed(YY), this.slowFrames.visibilityChanged(), this.restartWindow(YY)
        }, this.AZ = () => {
          var YY, QY;
          const bY = this.session,
            HY = (0, ZY.i)(),
            vY = performance.now();
          var qY;
          if (this.logLinks(vY), this.logGrid(), null === bY || bY.isStopped || !0 !== (null === HY || void 0 === HY ? void 0 : HY.isCoreRunning)) return null === (qY = window.bloxdRenderDebug) || void 0 === qY || delete qY.meshMaterials, void this.restartWindow(vY);
          if (document.hidden) return;
          if (vY - this.windowStart < 2500) return;
          if (! function(YY) {
              return YY < 12 || (YY - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const yY = bY.headerWord(BY.H.GpuTimed),
            fY = bY.headerWord(BY.H.GpuFrameUs),
            CY = this.sampled === bY ? {
              timed: yY - this.gpuTimed >>> 0,
              us: fY - this.gpuUs >>> 0
            } : null,
            oY = (0, VY.d)(HY.api),
            FY = this.sampled === bY ? this.censusAtStart : null;
          this.censusAtStart = oY, this.sampled = bY, this.gpuTimed = yY, this.gpuUs = fY;
          const xY = null !== (YY = null === (QY = (0, pY.jb)((0, lY.v)())) || void 0 === QY ? void 0 : QY.G9()) && void 0 !== YY ? YY : 0;
          gY(wY(this.frames.take(), {
            windowMs: vY - this.windowStart,
            gpu: CY,
            census: oY,
            censusBefore: FY,
            gpuBytes: xY,
            gpuBytesBefore: this.gpuBytes,
            pending: bY.headerWord(BY.H.RenderPending),
            terrainDrawn: 0 !== (bY.headerWord(BY.H.LoadSteps) & BY.Y.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const KY = window.bloxdRenderDebug;
          void 0 !== (null === KY || void 0 === KY ? void 0 : KY.meshMaterials) && (gY(`mesh materials ${KY.meshMaterials}`), delete KY.meshMaterials), this.gpuBytes = xY, this.windowStart = vY
        }, this.webGpu = "webgpu" === (null === YY || void 0 === YY ? void 0 : YY.backend), gY(`${(0,GY.e)(YY)}; client ${HY.p.client} (${HY.p.reason})`), setInterval(this.AZ, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, CY.k)(this.decoded)
      }
      frame(YY, QY, bY) {
        const lY = performance.now();
        var HY;
        this.session !== YY && (null === (HY = window.bloxdRenderDebug) || void 0 === HY || delete HY.meshMaterials, this.slowFrames.restart());
        this.session = YY;
        const vY = YY.headerWord(BY.H.RenderUs);
        this.frames.frame(bY.coreStartMs, QY, "drawn" === QY ? vY : 0);
        const qY = this.slowFrames.frame({
          ...bY,
          coreReturnedMs: YY.coreReturnedMs,
          coreEndMs: lY,
          tickUs: YY.headerWord(BY.H.TickUs),
          renderUs: vY,
          ticks: YY.headerWord(BY.H.TicksRun),
          kind: QY
        }, {
          hidden: document.hidden,
          hiddenMs: this.hidden.totals(lY).hiddenMs
        });
        null !== qY && gY(qY)
      }
      coreErrors(YY) {
        for (const {
            code: lY,
            detail: HY
          }
          of YY) {
          var QY, bY;
          if (lY >= BY.j.RenderDeviceLost && lY <= BY.j.RenderSerialLinks) this.event(`render error ${(0,yY.je)(lY)}${null!==(QY=null===(bY=(0,fY.e)(lY,HY))||void 0===bY?void 0:bY.words)&&void 0!==QY?QY:""} (detail ${HY})`)
        }
      }
      reload(YY, QY, bY, lY) {
        this.censusAtStart = null, this.event(`render reload: ${YY?"webgpu":"gl"} ${bY}, losses ${QY}${void 0===lY?"":`: ${lY}`}`)
      }
      glContextLost(YY, QY, bY) {
        const lY = null === QY || void 0 === QY ? void 0 : QY.split(" "),
          HY = 3 === (null === lY || void 0 === lY ? void 0 : lY.length) ? `vertex arrays ${lY[0]}, keyed draws peak ${lY[1]} (sweep floor ${lY[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${YY?"in game":"at home"}: ${HY}, render distance ${null!==bY&&void 0!==bY?bY:"none"}`)
      }
      playable(YY) {
        gY(function(YY) {
          let {
            at: QY,
            sinceBoundMs: bY,
            rendererBound: lY,
            shownBy: HY
          } = YY;
          return `first view playable at ${QY} ms, ${null===bY?"player never bound":`${Math.round(bY)} ms since the player was bound`}, ${null!==HY?`by the ${HY.backstop} backstop, ${HY.cause}`:lY?"drawn whole":"no renderer"}`
        }(YY))
      }
      crashed(YY) {
        let {
          site: QY,
          error: bY,
          header: lY
        } = YY;
        const HY = null !== lY && 0 !== lY.lastError ? `, last error ${(0,yY.je)(lY.lastError)} (detail ${lY.lastErrorDetail})` : "",
          vY = bY instanceof Error ? `${bY.name}: ${bY.message}` : null === bY || void 0 === bY ? "" : String(bY);
        this.event(`core stopped at ${QY}${HY}${vY&&`: ${vY}`}`)
      }
      event(YY) {
        const QY = this.events.admit(YY);
        null !== QY && gY(QY)
      }
      restartWindow(YY) {
        this.frames.restart(), this.windowStart = YY;
        const QY = this.session,
          bY = (0, ZY.i)();
        this.censusAtStart = null === QY || QY.isStopped || !0 !== (null === bY || void 0 === bY ? void 0 : bY.isCoreRunning) ? null : (0, VY.d)(bY.api), null === QY || QY.isStopped ? this.sampled = null : (this.sampled = QY, this.gpuTimed = QY.headerWord(BY.H.GpuTimed), this.gpuUs = QY.headerWord(BY.H.GpuFrameUs))
      }
      logLinks(YY) {
        const QY = window.bloxdRenderDebug;
        for (const HY of this.programLines.failures(null === QY || void 0 === QY ? void 0 : QY.linkFailures)) this.event(HY);
        for (const HY of this.programLines.linkLines(null === QY || void 0 === QY ? void 0 : QY.linkLines)) gY(HY);
        const bY = this.programLines.heldAtBackstop(null === QY || void 0 === QY ? void 0 : QY.heldAtBackstop);
        null !== bY && gY(bY);
        for (const HY of this.programLines.summaryLines(null === QY || void 0 === QY ? void 0 : QY.links, null === QY || void 0 === QY ? void 0 : QY.programUse, YY, this.hidden.totals(YY))) gY(HY);
        const lY = this.compileSummary.line(null === QY || void 0 === QY ? void 0 : QY.compiles, YY);
        if (null !== lY && gY(lY), void 0 !== (null === QY || void 0 === QY ? void 0 : QY.prejoin) && QY.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = QY.prejoin;
          const YY = (0, vY.j)();
          gY(`prejoin ${QY.prejoin}${null===YY?"":`; ${YY}`}`)
        }
        void 0 !== (null === QY || void 0 === QY ? void 0 : QY.underwaterPrewarm) && QY.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = QY.underwaterPrewarm, gY(`underwater ${QY.underwaterPrewarm}`))
      }
      logGrid() {
        var YY;
        const QY = null === (YY = window.bloxdRenderDebug) || void 0 === YY ? void 0 : YY.gridFaces;
        this.gridLogged || void 0 === QY || (this.gridLogged = !0, gY(`gl1 grid ${QY}`))
      }
      logRenderer() {
        var YY, QY;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const bY = window.bloxdRenderDebug,
          lY = (0, qY.A)(),
          HY = void 0 === (null === bY || void 0 === bY ? void 0 : bY.parallelCompile) ? "" : `; parallel compile ${bY.parallelCompile}`;
        gY(`renderer gl ${lY?`${lY.vendor} / ${lY.renderer}`:"(not read)"}; terrain fetch ${null!==(YY=null===bY||void 0===bY?void 0:bY.fetch)&&void 0!==YY?YY:"(not noted)"}${HY}`), gY(`renderer caps ${null!==(QY=null===bY||void 0===bY?void 0:bY.caps)&&void 0!==QY?QY:"(not noted)"}`), (0, vY.f)(this.webGpu) && gY("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let iY = null;

    function uY(YY) {
      return (0, FY.f)(), iY ??= new zY(YY), iY
    }
  },
  7292: (YY, QY, bY) => {
    function lY(YY) {
      if (null === YY) return "backend: none picked (no renderer build)";
      const QY = YY.adapter ? `${YY.adapter.vendor}/${YY.adapter.architecture}` : "none";
      return `backend ${YY.backend}: reason ${YY.reason}, source ${YY.source}, adapter ${QY}`
    }
    bY.d(QY, {
      e: () => lY
    })
  },
  37976: (YY, QY, bY) => {
    function lY(YY) {
      return `hidden ${YY.changes} changes, ${Math.round(YY.hiddenMs)} ms`
    }
    bY.d(QY, {
      c: () => HY,
      f: () => lY
    });
    class HY {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(YY) {
        this.changes++, document.hidden ? this.hiddenSinceMs = YY : this.hiddenSinceMs >= 0 && (this.hiddenMs += YY - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(YY) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? YY - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  43506: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY,
      d: () => vY,
      g: () => BY
    });
    var lY = bY(43147),
      HY = bY(41137);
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

    function vY(YY) {
      if (YY.queries.drawCensus() < lY.Bb.BYTES) return null;
      const QY = YY.memoryData(YY.scratch(), lY.Bb.BYTES, 4, "the draw census");
      return null === QY ? null : {
        terrainOpaque: lY.Bb.terrainOpaque(QY, 0),
        terrainTransparent: lY.Bb.terrainTransparent(QY, 0),
        terrainPack: lY.Bb.terrainPack(QY, 0),
        earthSky: lY.Bb.earthSky(QY, 0),
        skyMeshes: lY.Bb.skyMeshes(QY, 0),
        regular: lY.Bb.regular(QY, 0),
        thin: lY.Bb.thin(QY, 0),
        line: lY.Bb.line(QY, 0),
        text: lY.Bb.text(QY, 0),
        particles: lY.Bb.particles(QY, 0),
        terrainParts: lY.Bb.terrainParts(QY, 0),
        terrainCompiling: lY.Bb.terrainCompiling(QY, 0),
        ringCopiesMax: lY.Bb.ringCopiesMax(QY, 0),
        ringBusyWrites: lY.Bb.ringBusyWrites(QY, 0),
        glCalls: lY.Bb.glCalls(QY, 0),
        glDraws: lY.Bb.glDraws(QY, 0),
        glBufferBinds: lY.Bb.glBufferBinds(QY, 0),
        glRangeBinds: lY.Bb.glRangeBinds(QY, 0),
        glAttributes: lY.Bb.glAttributes(QY, 0),
        glUniforms: lY.Bb.glUniforms(QY, 0),
        glBufferWrites: lY.Bb.glBufferWrites(QY, 0),
        glBufferBytes: lY.Bb.glBufferBytes(QY, 0),
        glTextureUploads: lY.Bb.glTextureUploads(QY, 0),
        glTextureBytes: lY.Bb.glTextureBytes(QY, 0),
        glPrograms: lY.Bb.glPrograms(QY, 0),
        glTextureBinds: lY.Bb.glTextureBinds(QY, 0)
      }
    }

    function qY(YY) {
      const {
        terrainOpaque: QY,
        terrainTransparent: bY,
        earthSky: lY,
        skyMeshes: HY,
        regular: vY,
        thin: qY,
        line: BY,
        text: VY,
        particles: yY
      } = YY;
      return QY + bY + lY + HY + vY + qY + BY + VY + yY
    }

    function BY() {
      const YY = (0, HY.i)();
      return !0 === (null === YY || void 0 === YY ? void 0 : YY.isCoreRunning) ? function(YY) {
        const QY = vY(YY);
        if (null === QY) return [];
        const {
          terrainOpaque: bY,
          terrainTransparent: lY,
          terrainPack: HY,
          earthSky: BY,
          skyMeshes: VY,
          regular: yY,
          thin: pY,
          line: ZY,
          text: fY,
          particles: CY
        } = QY;
        return [{
          label: "Drawn",
          value: `${qY(QY)}`
        }, {
          label: "Terrain",
          value: `${bY} opaque / ${lY} transparent (${HY} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${yY} / ${pY}`
        }, {
          label: "Text / Lines",
          value: `${fY} / ${ZY}`
        }, {
          label: "Sky / Particles",
          value: `${BY+VY} / ${CY}`
        }]
      }(YY.api) : []
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);