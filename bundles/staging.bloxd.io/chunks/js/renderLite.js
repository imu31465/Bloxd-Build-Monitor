export const id = 65;
export const ids = [65];
export const modules = {
  55564: (pp, op, gp) => {
    gp.d(op, {
      startRenderLite: () => mp
    });
    var Zp = gp(3339),
      Tp = gp(2453),
      zp = gp(5766),
      Op = gp(843),
      Dp = gp(7419),
      ap = gp(43258),
      Bp = gp(7417),
      Ip = gp(40781),
      lp = gp(40925),
      bp = gp(40876),
      jp = gp(43132),
      qp = gp(1735);
    var Cp = gp(6619),
      ip = gp(37776);
    const Up = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class rp {
      constructor(pp) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = pp
      }
      line(pp, op) {
        const gp = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === pp || pp === this.noted || op - this.atMs < gp ? null : (this.noted = pp, this.lines++, this.atMs = op, `${this.label}: ${pp}`)
      }
    }
    class dp {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new rp("gl links"), this.programUse = new rp("gl programs")
      }
      linkLines(pp) {
        if (!pp) return [];
        const [op, ...gp] = pp.split("\n"), Zp = Number(op), Tp = Zp - this.linkLinesLogged, zp = gp.slice(Math.max(0, -Tp));
        return this.linkLinesLogged = Zp + gp.length, Tp > 0 ? [`gl link lines: ${Tp} not logged`, ...zp] : zp
      }
      failures(pp) {
        const op = pp ? pp.split(" ") : [],
          gp = op.slice(this.failuresLogged).map((pp => {
            var op;
            const [gp, Zp] = pp.split(":"), Tp = null !== (op = Up.get(gp.slice(-1))) && void 0 !== op ? op : "";
            return `gl link failed: program row ${parseInt(gp)}${Tp}, read ${Zp} ms after issue`
          }));
        return this.failuresLogged = op.length, gp
      }
      heldAtBackstop(pp) {
        return this.heldLogged || void 0 === pp ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${pp}`)
      }
      summaryLines(pp, op, gp, Zp) {
        const Tp = this.links.line(pp, gp);
        return [Tp && `${Tp}; tab ${(0,ip.h)(Zp)}`, this.programUse.line(op, gp)].filter((pp => null !== pp))
      }
    }
    var Vp = gp(7250),
      vp = gp(11797);
    class Sp {
      constructor() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.hiddenAtFirstMs = 0, this.afterVisibility = !1
      }
      restart() {
        this.firstMs = -1, this.lastEndMs = -1, this.lines = 0, this.afterVisibility = !1
      }
      visibilityChanged() {
        this.lastEndMs = -1, this.afterVisibility = this.firstMs >= 0
      }
      frame(pp, op) {
        let gp;
        this.firstMs < 0 && (this.firstMs = pp.enteredMs, this.hiddenAtFirstMs = op.hiddenMs), pp.nested ? gp = "nested" : (gp = this.lastEndMs >= 0 ? pp.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first", this.lastEndMs = pp.coreEndMs, this.afterVisibility = !1);
        const Zp = pp.enteredMs - this.firstMs - (op.hiddenMs - this.hiddenAtFirstMs);
        if (op.hidden || Zp > 6e4 || this.lines >= 30) return null;
        if (pp.coreEndMs - pp.enteredMs < 100 && ("number" !== typeof gp || gp < 150)) return null;
        this.lines++;
        const Tp = function(pp, op) {
          const gp = pp.coreReturnedMs - pp.coreStartMs,
            Zp = pp.tickUs / 1e3,
            Tp = pp.renderUs / 1e3,
            zp = "first" === op ? "the first frame" : "visibility" === op ? "the first frame since the tab was hidden or shown" : "nested" === op ? "inside another frame's call" : `${(0,vp.d)(op)} ms since the last frame's call${pp.skippedAnimationFrames>0?` (${pp.skippedAnimationFrames} animation frames skipped)`:""}`;
          return `slow frame +${Math.round(pp.enteredMs)} (${pp.raf?"animation frame":"event's frame"}, ${pp.kind}): ${zp}; feeds ${(0,vp.d)(pp.coreStartMs-pp.enteredMs)} ms, core ${(0,vp.d)(gp)} ms (before ticks ${(0,vp.d)(Math.max(0,gp-Zp-Tp))}, ${pp.ticks} ticks ${(0,vp.d)(Zp)}, render ${(0,vp.d)(Tp)}), events ${(0,vp.d)(pp.coreEndMs-pp.coreReturnedMs)} ms`
        }(pp, gp);
        return 30 === this.lines ? `${Tp}; later slow frames unlogged` : Tp
      }
    }
    class Rp {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(pp, op, gp) {
        if ("none" !== op && (this.frames++, "paced" === op && this.paced++, "drawn" === op)) {
          if (this.drawn++, this.renderUs += gp, this.renderUsMax = Math.max(this.renderUsMax, gp), null !== this.lastDrawnMs) {
            const op = pp - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, op), op >= 50 && this.longGaps++
          }
          this.lastDrawnMs = pp
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const pp = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, pp
      }
    }

    function Fp(pp) {
      return (pp / 1048576).toFixed(1)
    }

    function Ap(pp, op) {
      const gp = pp / op;
      return gp >= 10 ? `${Math.round(gp)}` : gp.toFixed(1).replace(/\.0$/, "")
    }

    function yp(pp, op) {
      return `${(pp/op/1024).toFixed(1)} KiB`
    }
    const sp = [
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
      Jp = 2 ** 31;

    function Lp(pp, op) {
      const gp = op.windowMs / 1e3,
        Zp = [`${Math.round(gp)}s: ${pp.drawn} drawn (${(pp.drawn/gp).toFixed(1)}/s), ${pp.paced} paced, ${pp.frames-pp.drawn-pp.paced} skipped`, `gap max ${Math.round(pp.gapMaxMs)} ms, ${pp.longGaps} over 50 ms`, `render cpu ${pp.drawn?(pp.renderUs/pp.drawn/1e3).toFixed(2):"-"} ms mean, ${(pp.renderUsMax/1e3).toFixed(1)} max`];
      null !== op.gpu && Zp.push(`gpu ${op.gpu.timed?(op.gpu.us/op.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${op.gpu.timed} timed`);
      const Tp = op.census;
      Zp.push(null === Tp ? "draws none yet" : `draws ${(0,ap.d)(Tp)} (terrain ${Tp.terrainOpaque}+${Tp.terrainTransparent}, pack ${Tp.terrainPack}, meshes ${Tp.regular+Tp.thin+Tp.line+Tp.text} (${Tp.text} text, ${Tp.thin} thin, ${Tp.line} line), sky ${Tp.earthSky+Tp.skyMeshes}, particles ${Tp.particles})`), null !== Tp && Tp.ringCopiesMax > 0 && Zp.push(`frame rings ${Tp.ringCopiesMax} copies max, ${Tp.ringBusyWrites} busy writes so far`);
      const zp = null !== Tp && null !== op.censusBefore ? function(pp, op, gp) {
        const Zp = gp => op[gp] - pp[gp] >>> 0,
          Tp = Zp("glCalls");
        if (gp <= 0 || 0 === Tp || Tp >= Jp) return null;
        let zp = Tp;
        const Op = [];
        for (const [Dp, ap, Bp] of sp) {
          const pp = Zp(Dp),
            op = void 0 === Bp ? 0 : Zp(Bp);
          if (zp -= pp, zp < 0 || op >= Jp) return null;
          Op.push(`${ap} ${Ap(pp,gp)}${void 0===Bp?"":` of ${yp(op,gp)}`}`)
        }
        return `gl calls ${Ap(Tp,gp)} a drawn frame (${Op.join(", ")}, other ${Ap(zp,gp)})`
      }(op.censusBefore, Tp, pp.drawn) : null;
      null !== zp && Zp.push(zp);
      const Op = null === op.gpuBytesBefore ? "" : ` (${op.gpuBytes>=op.gpuBytesBefore?"+":"-"}${Fp(Math.abs(op.gpuBytes-op.gpuBytesBefore))})`;
      return Zp.push(`gpu mem ${Fp(op.gpuBytes)} MiB${Op}`), Zp.push(`pending ${op.pending}`, "terrain " + (op.terrainDrawn ? "drawn" : "not drawn yet")), op.eventsUnlogged > 0 && Zp.push(`${op.eventsUnlogged} events unlogged`), Zp.join("; ")
    }
    class kp {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(pp) {
        return this.logged >= 20 || this.seen.has(pp) ? (this.unlogged++, null) : (this.seen.add(pp), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${pp}` : pp)
      }
      takeUnlogged() {
        const pp = this.unlogged;
        return this.unlogged = 0, pp
      }
    }

    function Mp(pp) {
      (0, qp.l)("renderlite", pp)
    }
    class np {
      constructor(pp) {
        this.frames = new Rp, this.slowFrames = new Sp, this.decodeLines = 0, this.events = new kp, this.programLines = new dp, this.compileSummary = new rp("webgpu compiles"), this.hidden = new ip.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = pp => {
          const op = this.decodeLines < 20 ? function(pp) {
            var op;
            const gp = pp.returnedMs - pp.startMs;
            return gp < 20 && pp.width * pp.height * 4 < 1048576 ? null : `image decode ${null===pp.url?"bytes":null!==(op=pp.url.split("?")[0].split("/").pop())&&void 0!==op?op:pp.url} ${pp.width}x${pp.height} (${Math.round(pp.bytes/1024)} KB PNG) +${Math.round(pp.startMs)}: call ${(0,vp.d)(gp)} ms, bitmap ${(0,vp.d)(pp.resolvedMs-pp.returnedMs)} ms after`
          }(pp) : null;
          null !== op && (this.decodeLines++, Mp(op))
        }, this.visibilityChanged = () => {
          const pp = performance.now();
          this.hidden.changed(pp), this.slowFrames.visibilityChanged(), this.restartWindow(pp)
        }, this.Ll = () => {
          var pp, op;
          const gp = this.session,
            Tp = (0, lp.h)(),
            zp = performance.now();
          var Op;
          if (this.logLinks(zp), this.logGrid(), null === gp || gp.isStopped || !0 !== (null === Tp || void 0 === Tp ? void 0 : Tp.isCoreRunning)) return null === (Op = window.bloxdRenderDebug) || void 0 === Op || delete Op.meshMaterials, void this.restartWindow(zp);
          if (document.hidden) return;
          if (zp - this.windowStart < 2500) return;
          if (! function(pp) {
              return pp < 12 || (pp - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const Bp = gp.headerWord(Dp.J.GpuTimed),
            bp = gp.headerWord(Dp.J.GpuFrameUs),
            jp = this.sampled === gp ? {
              timed: Bp - this.gpuTimed >>> 0,
              us: bp - this.gpuUs >>> 0
            } : null,
            qp = (0, ap.g)(Tp.api),
            Cp = this.sampled === gp ? this.censusAtStart : null;
          this.censusAtStart = qp, this.sampled = gp, this.gpuTimed = Bp, this.gpuUs = bp;
          const ip = null !== (pp = null === (op = (0, Ip.cb)((0, Zp.y)())) || void 0 === op ? void 0 : op.bY()) && void 0 !== pp ? pp : 0;
          Mp(Lp(this.frames.take(), {
            windowMs: zp - this.windowStart,
            gpu: jp,
            census: qp,
            censusBefore: Cp,
            gpuBytes: ip,
            gpuBytesBefore: this.gpuBytes,
            pending: gp.headerWord(Dp.J.RenderPending),
            terrainDrawn: 0 !== (gp.headerWord(Dp.J.LoadSteps) & Dp.Y.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const Up = window.bloxdRenderDebug;
          void 0 !== (null === Up || void 0 === Up ? void 0 : Up.meshMaterials) && (Mp(`mesh materials ${Up.meshMaterials}`), delete Up.meshMaterials), this.gpuBytes = ip, this.windowStart = zp
        }, this.webGpu = "webgpu" === (null === pp || void 0 === pp ? void 0 : pp.backend), Mp(`${(0,Vp.b)(pp)}; client ${Tp.l.client} (${Tp.l.reason})`), setInterval(this.Ll, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, jp.j)(this.decoded)
      }
      frame(pp, op, gp) {
        const Zp = performance.now();
        var Tp;
        this.session !== pp && (null === (Tp = window.bloxdRenderDebug) || void 0 === Tp || delete Tp.meshMaterials, this.slowFrames.restart());
        this.session = pp;
        const zp = pp.headerWord(Dp.J.RenderUs);
        this.frames.frame(gp.coreStartMs, op, "drawn" === op ? zp : 0);
        const Op = this.slowFrames.frame({
          ...gp,
          coreReturnedMs: pp.coreReturnedMs,
          coreEndMs: Zp,
          tickUs: pp.headerWord(Dp.J.TickUs),
          renderUs: zp,
          ticks: pp.headerWord(Dp.J.TicksRun),
          kind: op
        }, {
          hidden: document.hidden,
          hiddenMs: this.hidden.totals(Zp).hiddenMs
        });
        null !== Op && Mp(Op)
      }
      coreErrors(pp) {
        for (const {
            code: Zp,
            detail: Tp
          }
          of pp) {
          var op, gp;
          if (Zp >= Dp.l.RenderDeviceLost && Zp <= Dp.l.RenderSerialLinks) this.event(`render error ${(0,Bp.ue)(Zp)}${null!==(op=null===(gp=(0,bp.d)(Zp,Tp))||void 0===gp?void 0:gp.words)&&void 0!==op?op:""} (detail ${Tp})`)
        }
      }
      reload(pp, op, gp, Zp) {
        this.censusAtStart = null, this.event(`render reload: ${pp?"webgpu":"gl"} ${gp}, losses ${op}${void 0===Zp?"":`: ${Zp}`}`)
      }
      glContextLost(pp, op, gp) {
        const Zp = null === op || void 0 === op ? void 0 : op.split(" "),
          Tp = 3 === (null === Zp || void 0 === Zp ? void 0 : Zp.length) ? `vertex arrays ${Zp[0]}, keyed draws peak ${Zp[1]} (sweep floor ${Zp[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${pp?"in game":"at home"}: ${Tp}, render distance ${null!==gp&&void 0!==gp?gp:"none"}`)
      }
      playable(pp) {
        Mp(function(pp) {
          let {
            at: op,
            sinceBoundMs: gp,
            rendererBound: Zp,
            shownBy: Tp
          } = pp;
          return `first view playable at ${op} ms, ${null===gp?"player never bound":`${Math.round(gp)} ms since the player was bound`}, ${null!==Tp?`by the ${Tp.backstop} backstop, ${Tp.cause}`:Zp?"drawn whole":"no renderer"}`
        }(pp))
      }
      crashed(pp) {
        let {
          site: op,
          error: gp,
          header: Zp
        } = pp;
        const Tp = null !== Zp && 0 !== Zp.lastError ? `, last error ${(0,Bp.ue)(Zp.lastError)} (detail ${Zp.lastErrorDetail})` : "",
          zp = gp instanceof Error ? `${gp.name}: ${gp.message}` : null === gp || void 0 === gp ? "" : String(gp);
        this.event(`core stopped at ${op}${Tp}${zp&&`: ${zp}`}`)
      }
      event(pp) {
        const op = this.events.admit(pp);
        null !== op && Mp(op)
      }
      restartWindow(pp) {
        this.frames.restart(), this.windowStart = pp;
        const op = this.session,
          gp = (0, lp.h)();
        this.censusAtStart = null === op || op.isStopped || !0 !== (null === gp || void 0 === gp ? void 0 : gp.isCoreRunning) ? null : (0, ap.g)(gp.api), null === op || op.isStopped ? this.sampled = null : (this.sampled = op, this.gpuTimed = op.headerWord(Dp.J.GpuTimed), this.gpuUs = op.headerWord(Dp.J.GpuFrameUs))
      }
      logLinks(pp) {
        const op = window.bloxdRenderDebug;
        for (const Tp of this.programLines.failures(null === op || void 0 === op ? void 0 : op.linkFailures)) this.event(Tp);
        for (const Tp of this.programLines.linkLines(null === op || void 0 === op ? void 0 : op.linkLines)) Mp(Tp);
        const gp = this.programLines.heldAtBackstop(null === op || void 0 === op ? void 0 : op.heldAtBackstop);
        null !== gp && Mp(gp);
        for (const Tp of this.programLines.summaryLines(null === op || void 0 === op ? void 0 : op.links, null === op || void 0 === op ? void 0 : op.programUse, pp, this.hidden.totals(pp))) Mp(Tp);
        const Zp = this.compileSummary.line(null === op || void 0 === op ? void 0 : op.compiles, pp);
        if (null !== Zp && Mp(Zp), void 0 !== (null === op || void 0 === op ? void 0 : op.prejoin) && op.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = op.prejoin;
          const pp = (0, zp.g)();
          Mp(`prejoin ${op.prejoin}${null===pp?"":`; ${pp}`}`)
        }
        void 0 !== (null === op || void 0 === op ? void 0 : op.underwaterPrewarm) && op.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = op.underwaterPrewarm, Mp(`underwater ${op.underwaterPrewarm}`))
      }
      logGrid() {
        var pp;
        const op = null === (pp = window.bloxdRenderDebug) || void 0 === pp ? void 0 : pp.gridFaces;
        this.gridLogged || void 0 === op || (this.gridLogged = !0, Mp(`gl1 grid ${op}`))
      }
      logRenderer() {
        var pp, op;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const gp = window.bloxdRenderDebug,
          Zp = (0, Op.A)(),
          Tp = void 0 === (null === gp || void 0 === gp ? void 0 : gp.parallelCompile) ? "" : `; parallel compile ${gp.parallelCompile}`;
        Mp(`renderer gl ${Zp?`${Zp.vendor} / ${Zp.renderer}`:"(not read)"}; terrain fetch ${null!==(pp=null===gp||void 0===gp?void 0:gp.fetch)&&void 0!==pp?pp:"(not noted)"}${Tp}`), Mp(`renderer caps ${null!==(op=null===gp||void 0===gp?void 0:gp.caps)&&void 0!==op?op:"(not noted)"}`), (0, zp.e)(this.webGpu) && Mp("prejoin held back: android_prejoin_warm_v1 off asked no stage before the join")
      }
    }
    let Xp = null;

    function mp(pp) {
      return (0, Cp.i)(), Xp ??= new np(pp), Xp
    }
  },
  7250: (pp, op, gp) => {
    function Zp(pp) {
      if (null === pp) return "backend: none picked (no renderer build)";
      const op = pp.adapter ? `${pp.adapter.vendor}/${pp.adapter.architecture}` : "none";
      return `backend ${pp.backend}: reason ${pp.reason}, source ${pp.source}, adapter ${op}`
    }
    gp.d(op, {
      b: () => Zp
    })
  },
  37776: (pp, op, gp) => {
    function Zp(pp) {
      return `hidden ${pp.changes} changes, ${Math.round(pp.hiddenMs)} ms`
    }
    gp.d(op, {
      e: () => Tp,
      h: () => Zp
    });
    class Tp {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(pp) {
        this.changes++, document.hidden ? this.hiddenSinceMs = pp : this.hiddenSinceMs >= 0 && (this.hiddenMs += pp - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(pp) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? pp - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  43258: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op,
      g: () => zp,
      i: () => Dp
    });
    var Zp = gp(42882),
      Tp = gp(40925);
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

    function zp(pp) {
      if (pp.queries.drawCensus() < Zp.xb.BYTES) return null;
      const op = pp.memoryData(pp.scratch(), Zp.xb.BYTES, 4, "the draw census");
      return null === op ? null : {
        terrainOpaque: Zp.xb.terrainOpaque(op, 0),
        terrainTransparent: Zp.xb.terrainTransparent(op, 0),
        terrainPack: Zp.xb.terrainPack(op, 0),
        earthSky: Zp.xb.earthSky(op, 0),
        skyMeshes: Zp.xb.skyMeshes(op, 0),
        regular: Zp.xb.regular(op, 0),
        thin: Zp.xb.thin(op, 0),
        line: Zp.xb.line(op, 0),
        text: Zp.xb.text(op, 0),
        particles: Zp.xb.particles(op, 0),
        terrainParts: Zp.xb.terrainParts(op, 0),
        terrainCompiling: Zp.xb.terrainCompiling(op, 0),
        ringCopiesMax: Zp.xb.ringCopiesMax(op, 0),
        ringBusyWrites: Zp.xb.ringBusyWrites(op, 0),
        glCalls: Zp.xb.glCalls(op, 0),
        glDraws: Zp.xb.glDraws(op, 0),
        glBufferBinds: Zp.xb.glBufferBinds(op, 0),
        glRangeBinds: Zp.xb.glRangeBinds(op, 0),
        glAttributes: Zp.xb.glAttributes(op, 0),
        glUniforms: Zp.xb.glUniforms(op, 0),
        glBufferWrites: Zp.xb.glBufferWrites(op, 0),
        glBufferBytes: Zp.xb.glBufferBytes(op, 0),
        glTextureUploads: Zp.xb.glTextureUploads(op, 0),
        glTextureBytes: Zp.xb.glTextureBytes(op, 0),
        glPrograms: Zp.xb.glPrograms(op, 0),
        glTextureBinds: Zp.xb.glTextureBinds(op, 0)
      }
    }

    function Op(pp) {
      const {
        terrainOpaque: op,
        terrainTransparent: gp,
        earthSky: Zp,
        skyMeshes: Tp,
        regular: zp,
        thin: Op,
        line: Dp,
        text: ap,
        particles: Bp
      } = pp;
      return op + gp + Zp + Tp + zp + Op + Dp + ap + Bp
    }

    function Dp() {
      const pp = (0, Tp.h)();
      return !0 === (null === pp || void 0 === pp ? void 0 : pp.isCoreRunning) ? function(pp) {
        const op = zp(pp);
        if (null === op) return [];
        const {
          terrainOpaque: gp,
          terrainTransparent: Zp,
          terrainPack: Tp,
          earthSky: Dp,
          skyMeshes: ap,
          regular: Bp,
          thin: Ip,
          line: lp,
          text: bp,
          particles: jp
        } = op;
        return [{
          label: "Drawn",
          value: `${Op(op)}`
        }, {
          label: "Terrain",
          value: `${gp} opaque / ${Zp} transparent (${Tp} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Bp} / ${Ip}`
        }, {
          label: "Text / Lines",
          value: `${bp} / ${lp}`
        }, {
          label: "Sky / Particles",
          value: `${Dp+ap} / ${jp}`
        }]
      }(pp.api) : []
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);