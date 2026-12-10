export const id = 272;
export const ids = [272];
export const modules = {
  39628: (ff, tf, If) => {
    function bf(ff, tf, If) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ff, tf).getContext("2d", If);
      const bf = document.createElement("canvas");
      return bf.width = ff, bf.height = tf, bf.getContext("2d", If)
    }

    function ef(ff, tf) {
      return ff.getContext("2d", tf)
    }
    If.d(tf, {
      d: () => ef,
      f: () => bf
    })
  },
  39878: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef
    });
    const bf = 1 << 20,
      ef = 1 << 21,
      Lf = 1024,
      nf = 2048;

    function Ef(ff, tf, If) {
      const Ef = ff + bf,
        af = tf + Lf,
        df = If + bf;
      return Ef < 0 || Ef >= ef || df < 0 || df >= ef || af < 0 || af >= nf ? -1 : (Ef * ef + df) * nf + af
    }
  },
  39873: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      g: () => nf,
      i: () => ef,
      k: () => Lf,
      m: () => sf,
      q: () => df,
      u: () => af,
      x: () => Ef
    });
    If(5172);
    If(39878);

    function bf(ff) {}

    function ef(ff) {}

    function Lf(ff) {}

    function nf(ff) {}

    function Ef(ff) {}

    function af(ff, tf, If) {}

    function df(ff) {}

    function sf(ff) {}
  },
  39859: (ff, tf, If) => {
    If.d(tf, {
      e: () => Tf,
      i: () => Cf,
      j: () => Ff,
      l: () => Af,
      p: () => qf,
      s: () => jf,
      v: () => Rf,
      y: () => rf,
      B: () => Uf,
      D: () => Jf,
      G: () => Yf,
      I: () => xf,
      L: () => Kf,
      M: () => vf,
      Q: () => pf,
      U: () => Pf,
      Y: () => mf
    });
    var bf = If(6959),
      ef = If(39865),
      Lf = (If(39873), If(6));
    class nf {
      constructor(ff, tf) {
        this.memory = ff, this.access = tf, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Lf.g(0), this.f32 = new Lf.c(0), this.u8 = new Lf.b(0), this.dataView = new Lf.e(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Lf.I)(this.memory()), this.u32 = new Lf.g(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Lf.c(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Lf.b(this.buffer, this.ptr, this.capacity), this.dataView = new Lf.e(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, Lf.I)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(ff) {
        return !!this.fits(ff) || (this.dropped++, !1)
      }
      fits(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const If = tf + ff;
        return If <= this.capacity || If <= bf.Jc && 0 !== this.access.reserve(If) && (this.refresh(), If <= this.capacity)
      }
      consume(ff) {
        const tf = this.cursor - ff;
        tf > 0 && ff > 0 && (this.ensureViews(), this.u8.copyWithin(0, ff, this.cursor)), this.cursor = tf > 0 ? tf : 0
      }
      writeRecord(ff, tf, If, ef, Lf) {
        if (!this.room(bf.tb)) return !1;
        const nf = this.cursor >>> 2;
        return this.u32[nf] = 65535 & ff | (65535 & tf) << 16, this.f32[nf + 1] = If, this.f32[nf + 2] = ef, this.u32[nf + 3] = Lf >>> 0, this.cursor += bf.tb, !0
      }
      writeOptions(ff, tf) {
        const If = tf.byteLength,
          ef = bf.tb + (0, bf.le)(If);
        if (!this.fits(ef)) return !1;
        const Lf = this.cursor,
          nf = Lf >>> 2;
        this.u32[nf] = bf.ub.Options, this.u32[nf + 1] = If, this.u32[nf + 2] = 0, this.u32[nf + 3] = ff >>> 0;
        const Ef = Lf + bf.tb;
        return this.u8.set(tf, Ef), this.u8.fill(0, Ef + If, Lf + ef), this.cursor += ef, !0
      }
      writeWorkerRecord(ff, tf, If, ef, Lf, nf) {
        const Ef = nf.byteLength,
          af = bf.Ed + (0, bf.le)(Ef);
        if (Ef > bf.Bd) return this.dropped++, !1;
        if (!this.room(af)) return !1;
        const df = this.cursor,
          sf = df >>> 2;
        this.u32[sf] = ff >>> 0, this.u32[sf + 1] = 65535 & tf | (65535 & If) << 16, this.u32[sf + 2] = ef >>> 0, this.u32[sf + 3] = Lf >>> 0, this.u32[sf + 4] = Ef;
        const Df = df + bf.Ed;
        return this.u8.set(nf, Df), this.u8.fill(0, Df + Ef, df + af), this.cursor += af, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(ff, tf) {
        return this.writeNet(bf.Wb.Frame, ff, tf)
      }
      writeOpen(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(bf.Wb.Open, ff, af(tf))
      }
      writeClose(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(bf.Wb.Close, ff, af(tf))
      }
      writeNet(ff, tf, If) {
        const ef = If.byteLength,
          Lf = bf.Vb + (0, bf.le)(ef);
        if (ef > bf.Qb) return this.dropped++, !1;
        if (!this.room(Lf)) return !1;
        const nf = this.cursor;
        this.u32[nf >>> 2] = ef, this.u32[1 + (nf >>> 2)] = (0, bf.ge)(ff, tf);
        const Ef = nf + bf.Vb;
        return this.u8.set(If, Ef), this.u8.fill(0, Ef + ef, nf + Lf), this.cursor += Lf, !0
      }
      xs(ff, tf, If) {
        const ef = bf.t + (0, bf.le)(If);
        if (!this.room(ef)) return -1;
        const Lf = this.cursor;
        this.u32[Lf >>> 2] = 65535 & ff | (65535 & tf) << 16, this.u32[1 + (Lf >>> 2)] = If;
        const nf = Lf + bf.t;
        return this.u8.fill(0, nf, Lf + ef), this.cursor += ef, nf
      }
      growForCmd(ff) {
        return this.fits(bf.t + (0, bf.le)(ff), 0)
      }
      writeCmd(ff, tf, If) {
        const bf = this.xs(ff, tf, If.byteLength);
        return !(bf < 0) && (this.u8.set(If, bf), !0)
      }
      copyWritten(ff, tf) {
        return this.ensureViews(), this.u8.slice(ff, ff + tf)
      }
    }
    const Ef = new Lf.b(0);

    function af(ff) {
      if (0 === ff) return Ef;
      const tf = new Lf.b(bf.Rb);
      for (let If = 0; If < bf.Rb; If++) tf[If] = ff >>> 8 * If & 255;
      return tf
    }
    class df {
      constructor(ff, tf) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new nf(tf, {
          ptr: () => ff.WD(),
          capacity: () => ff.K9(),
          reserve: tf => ff.y_(tf)
        }), this.net = new nf(tf, {
          ptr: () => ff.J_(),
          capacity: () => ff.o_(),
          reserve: tf => ff.m_(tf)
        }), this.worker = new nf(tf, {
          ptr: () => ff.sff(),
          capacity: () => ff.cff(),
          reserve: tf => ff.v_(tf)
        }), this.cmd = new nf(tf, {
          ptr: () => ff.YH(),
          capacity: () => ff.UH(),
          reserve: tf => ff.JH(tf)
        })
      }
      reset(ff, tf, If) {
        this.input.consume(ff), this.worker.consume(tf), this.cmd.consume(If)
      }
    }
    var sf = If(5298),
      Df = If(39544),
      zf = If(3927),
      uf = If(6955),
      Xf = If(39884);
    const of = 1 << 24, Cf = "coreFrame", wf = "fatalStatus", Uf = "otherCall", Jf = "coreRings", rf = "netIn", Tf = "abi", Of = "netOut", kf = "workerOut", Kf = "worldgenHost", lf = "eventWalker", Bf = "netEvent", Qf = "envEvent", Yf = "sharedTables", Af = "inputAction", Sf = "frameSends", Vf = new Set([lf, Bf, Qf, Sf, Af, Yf]), jf = "wasmMemory", Rf = "meshHost";

    function Pf(ff, tf) {
      ff.forEachWorkerOut(((If, ef, Lf) => {
        if ((0, bf.Yd)(If)) try {
          var nf;
          null === (nf = tf.worldgen) || void 0 === nf || nf.take(If, Lf)
        } catch (af) {
          ff.crash(Kf, af)
        } else try {
          var Ef;
          null === (Ef = tf.mesh) || void 0 === Ef || Ef.take(If, ef, Lf)
        } catch (af) {
          ff.crash(Rf, af)
        }
      }))
    }
    const yf = 1048576;

    function mf(ff, tf) {
      let If = !1;
      const bf = () => {
        If = !1, tf()
      };
      return () => {
        !If && ff.cursor >= yf && (If = !0, queueMicrotask(bf))
      }
    }
    const hf = new Set([wf, Uf, Kf, Rf]);

    function vf(ff) {
      return Vf.has(ff.site) ? ff.error instanceof WebAssembly.RuntimeError || (0, ef.k)(ff.error) : !hf.has(ff.site) && ff.error instanceof Error
    }
    const Nf = "events",
      Gf = [],
      Zf = "debugLog",
      xf = "terrainTextures",
      Mf = "sunShadowTextures",
      Wf = "joinWarm",
      qf = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      gf = new TextDecoder;

    function pf(ff, tf) {
      const {
        site: If,
        error: ef,
        header: Lf
      } = ff, nf = Lf ? (0, bf.Td)(Lf.lastError) : "noFrame", Ef = `CORE-${If===wf?nf:If}`, af = null === ef || void 0 === ef ? "" : ` ${(0,Df.f)(ef)}`, df = {
        site: If,
        wasmBuild: tf.wasm,
        clientVersion: tf.client
      };
      return Lf && (df.status = String(Lf.status), df.lastError = nf, df.lastErrorCode = String(Lf.lastError), df.lastErrorDetail = String(Lf.lastErrorDetail), df.errorCount = String(Lf.errorCount), df.frameIndex = String(Lf.frameIndex), df.tickIndex = String(Lf.tickIndex)), {
        code: Ef,
        message: `core ${If}, last error ${nf};${af}`,
        details: df
      }
    }
    class Ff {
      constructor(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = ff, this.memory = tf, this.handlers = If, this.webGpu = bf, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: Gf,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new df(ff, tf)
      }
      get netKeptFrames() {
        return this.keptFrames
      }
      get netWrittenSinceFrame() {
        return this.rings.net.cursor - this.netKept
      }
      hasPendingCommands() {
        return this.rings.cmd.cursor > 0
      }
      framePaces(ff) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.I9(ff)
        } catch (tf) {
          return this.crash(Cf, tf), !1
        }
      }
      renderMid(ff) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return bf.Mb.Refused;
        try {
          return this.core.HD(ff, this.rings.input.cursor)
        } catch (tf) {
          return this.crash(Cf, tf), bf.Mb.Refused
        }
      }
      midRefusal(ff) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.E_) return of;
        try {
          return this.core.E_(ff)
        } catch (tf) {
          return this.crash(Cf, tf), of
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(ff, tf) {
        var If;
        let Lf = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: nf,
          net: Ef,
          worker: af,
          cmd: df
        } = this.rings, sf = Ef.cursor, Df = tf && !this.drawsHeld;
        let zf = bf.U.Fatal;
        const of = nf.cursor, Uf = af.cursor, Jf = df.cursor;
        let Tf, Of = null;
        const kf = this.handlers.onSends;
        try {
          const tf = (Df ? bf.jb.Draws : 0) | (Lf ? bf.jb.NetAll : 0) | (kf ? bf.jb.StopForSends : 0);
          zf = (0, Xf.g)((() => {
            let If = this.core.frame(ff, of, Ef.cursor, Uf, tf, Jf);
            for (; If === bf.kd && kf;) {
              var ef;
              if (Tf ??= null === (ef = this.gameHost) || void 0 === ef ? void 0 : ef.takeFault(), void 0 === Tf && !this.takeSends(kf)) return bf.U.Fatal;
              If = this.core.Ez()
            }
            return If
          }))
        } catch (xf) {
          Of = {
            error: xf
          }
        }
        this.coreReturnedMs = performance.now(), Tf ??= null === (If = this.gameHost) || void 0 === If ? void 0 : If.takeFault();
        const Kf = this.stopped || null !== Of || void 0 !== Tf;
        this.rings.reset(Kf ? nf.cursor : of, Kf ? af.cursor : Uf, Kf ? df.cursor : Jf);
        const Qf = null === Of && void 0 === Tf,
          Yf = Qf && !this.stopped && zf === bf.U.Fatal && 0 === this.core.kX(),
          Af = Qf && !Yf ? this.headerView() : null,
          Sf = Yf ? {
            ...null !== (Vf = this.lastHeader) && void 0 !== Vf ? Vf : (0, bf.oe)(new Uint32Array(bf.mb)),
            status: bf.U.Fatal,
            lastError: bf.Q.CoreBusy,
            lastErrorDetail: 0
          } : null === Af ? null : (0, bf.oe)(Af);
        var Vf;
        null !== Sf && (this.lastHeader = Sf);
        const jf = null !== Sf && zf !== bf.U.Fatal,
          Rf = jf && null !== Af ? Af[bf.nb.NetInKept] : 0,
          Pf = jf && Rf <= sf && Rf % 4 === 0 ? Rf : null;
        var yf, mf;
        null !== Sf && null !== Pf && zf === bf.U.Errors && (null === (yf = (mf = this.handlers).onErrors) || void 0 === yf || yf.call(mf, Sf));
        const hf = null === Pf ? Gf : this.readEvents(sf);
        if (Ef.consume(sf - (null !== Pf && void 0 !== Pf ? Pf : 0)), this.netKept = null !== Pf && void 0 !== Pf ? Pf : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Of) return this.crash(Cf, void 0 === Tf || Tf instanceof ef.d ? Of.error : Tf), !1;
        if (void 0 !== Tf || null === Sf) return this.crashOn(Cf, Tf), !1;
        if (Yf) return this.crash(wf, null), !1;
        const vf = this.headerView()[bf.nb.FrameDraw];
        if (this.lastFrameKind = (0, uf.h)(Df, vf), zf === bf.U.Fatal) return this.crash(wf, null), !1;
        if (null === Pf) return this.crash(rf, `the core kept ${Rf} of ${sf} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const ff = this.frameEvents,
            tf = this.headerView();
          ff.ptr = tf[bf.nb.EventsPtr], ff.len = tf[bf.nb.EventsLen], ff.net = hf, ff.kind = this.lastFrameKind;
          try {
            this.eventWalker(ff)
          } catch (xf) {
            return this.crashOn(lf, xf), !1
          }
          return this.handEnvEvents()
        }
        for (const bf of hf) {
          if (this.stopped) return !1;
          try {
            var Nf, Zf;
            null === (Nf = (Zf = this.handlers).onNetEvent) || void 0 === Nf || Nf.call(Zf, bf)
          } catch (xf) {
            return this.crashOn(Bf, xf), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Lf of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var ff, tf;
            null === (ff = (tf = this.handlers).onReconnectGrace) || void 0 === ff || ff.call(tf, Lf)
          } catch (ef) {
            return this.crashOn(Bf, ef), !1
          }
        }
        for (const Lf of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var If, bf;
            null === (If = (bf = this.handlers).onEnvEvent) || void 0 === If || If.call(bf, Lf)
          } catch (ef) {
            return this.crashOn(Qf, ef), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(ff) {
        this.eventWalker = ff
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: ff
        } = this.rings;
        try {
          const tf = this.unsentUiPrefs;
          tf && ff.writeRecord(bf.ub.UiPrefs, 0, tf.nametagCutDistance, 0, (0, bf.se)(tf)) && (this.unsentUiPrefs = null);
          const If = this.unsentEnvPrefs;
          If && ff.writeRecord(bf.ub.EnvPrefs, (0, bf.Xd)(If), If.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const ef = this.unsentLookPrefs;
          ef && ff.writeRecord(bf.ub.Sensitivity, 0, ef.mouse, ef.touch, (0, zf.j)(ef.fovPercent)) && (this.unsentLookPrefs = null);
          let Lf = 0;
          for (const {
              aux: bf,
              payload: nf
            }
            of this.unsentOptions) {
            if (!ff.writeOptions(bf, nf)) {
              if (ff.cursor > 0) break;
              this.optionsDropped++
            }
            Lf++
          }
          Lf > 0 && this.unsentOptions.splice(0, Lf)
        } catch (tf) {
          return this.crash(Jf, tf), !1
        }
        return !0
      }
      setHoldDraws(ff) {
        this.drawsHeld = ff
      }
      setUiPrefs(ff) {
        this.unsentUiPrefs = {
          ...ff
        }
      }
      setEnvPrefs(ff) {
        this.unsentEnvPrefs = {
          ...ff
        }
      }
      setLookPrefs(ff) {
        this.unsentLookPrefs = {
          ...ff
        }
      }
      queueOptions(ff, tf) {
        return !this.isStopped && (tf.byteLength > bf.bc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: ff,
          payload: tf
        }), !0))
      }
      setChunkCap(ff) {
        return this.callCore("setChunkCap", null, (tf => tf.K3(ff)))
      }
      shedMemory(ff) {
        const tf = this.callCore("shedMemory", null, (tf => tf.tff(ff)));
        return 0 === tf ? null : tf
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (ff => {
          ff.Y_()
        }))
      }
      addDistanceInUse() {
        const ff = this.callCore("addDistanceInUse", null, (ff => ff.SF()));
        return 0 === ff ? null : ff
      }
      setChunkAddDistance(ff, tf) {
        return this.callCore("setChunkAddDistance", !1, (If => If.I3(ff, tf)))
      }
      setGameHost(ff) {
        return this.callCore("setGameHost", !1, (tf => (tf.H0(ff), this.gameHost = ff, !0)))
      }
      setAntiCheatProbes(ff) {
        return this.callCore("setAntiCheatProbes", !1, (tf => tf.p_(ff)))
      }
      setAmbientOcclusion(ff) {
        this.callCore("setAmbientOcclusion", void 0, (tf => {
          tf.M_(ff)
        }))
      }
      setPoseLod(ff) {
        this.callCore("setPoseLod", void 0, (tf => {
          tf.H6(ff)
        }))
      }
      setReleaseHiddenDayNight(ff) {
        this.callCore("setReleaseHiddenDayNight", void 0, (tf => {
          tf.wG(ff)
        }))
      }
      setDebugLog(ff, tf) {
        this.callCore(Zf, void 0, (If => {
          If.tz(ff, tf)
        }))
      }
      takeDebugLog(ff) {
        return this.callCore(Zf, [], (tf => tf.Iz(ff)))
      }
      setTextureLayers(ff) {
        return this.callCore("setTextureLayers", !1, (tf => tf.W8(ff)))
      }
      setBlockColours(ff) {
        let {
          blocks: tf,
          counts: If,
          values: bf
        } = ff;
        return this.callCore("setBlockColours", !1, (ff => ff.nG(tf, If, bf)))
      }
      terrainTextureNames() {
        return this.callCore(xf, [], (ff => ff.aff()))
      }
      setTerrainTextures(ff, tf, If, bf) {
        return this.callCore(xf, !1, (ef => ef.K8(ff, If, tf, bf)))
      }
      setShaderPack(ff, tf, If, bf, ef, Lf) {
        return this.callCore("setShaderPack", !1, (nf => {
          var Ef, af;
          return null !== (Ef = null === (af = nf.B5) || void 0 === af ? void 0 : af.call(nf, ff, tf, If, bf, ef, Lf)) && void 0 !== Ef && Ef
        }))
      }
      warmBeforeJoin(ff, tf) {
        tf !== qf.Joined && (0, sf.g)(this.webGpu) || this.callCore(Wf, void 0, (If => {
          var bf;
          null === (bf = If.W4) || void 0 === bf || bf.call(If, ff, tf)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Wf, null, (ff => {
          var tf, If;
          return null !== (tf = null === (If = ff.q4) || void 0 === If ? void 0 : If.call(ff)) && void 0 !== tf ? tf : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(Mf, null, (ff => {
          var tf, If;
          return null !== (tf = null === (If = ff.Iff) || void 0 === If ? void 0 : If.call(ff)) && void 0 !== tf ? tf : null
        }))
      }
      setSunShadowTexture(ff, tf, If, bf, ef) {
        this.callCore(Mf, void 0, (Lf => {
          var nf;
          null === (nf = Lf.E1) || void 0 === nf || nf.call(Lf, ff, tf, If, bf, ef)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(Mf, [], (ff => {
          var tf, If;
          return null !== (tf = null === (If = ff.nff) || void 0 === If ? void 0 : If.call(ff)) && void 0 !== tf ? tf : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(Mf, null, (ff => {
          var tf, If;
          return null !== (tf = null === (If = ff.Lff) || void 0 === If ? void 0 : If.call(ff)) && void 0 !== tf ? tf : null
        }))
      }
      callCore(ff, tf, If) {
        if (this.stopped) return tf;
        try {
          return If(this.core)
        } catch (bf) {
          return this.crash(ff, bf), tf
        }
      }
      readEvents(ff) {
        this.netOffsets.length = 0;
        const tf = this.headerView(),
          If = tf[bf.nb.EventsPtr],
          ef = tf[bf.nb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === ef) return Gf;
        const Lf = [],
          nf = this.memory().buffer;
        if (If % 4 !== 0 || If + ef > nf.byteLength) return this.crash(Nf, `events of ${ef} bytes at ${If} outside ${nf.byteLength} bytes of memory`), Gf;
        const Ef = new DataView(nf, If, ef),
          af = this.rings.net,
          df = (tf, If) => tf + If <= ff ? af.copyWritten(tf, If) : null;
        let sf = 0;
        for (; sf < ef;) {
          const ff = sf + bf.$,
            tf = ff <= ef ? Ef.getUint32(sf, !0) : -1,
            af = tf >>> 16;
          if (tf < 0 || af > ef - ff) return this.crash(Nf, `event record at ${sf} overruns its ${ef} bytes`), Gf;
          const Qf = 65535 & tf,
            Yf = tf => Ef.getUint32(ff + 4 * tf, !0);
          if (Qf === bf.ab.RawMessage) {
            const ff = af >= bf.Lc.BYTES ? 65535 & Yf(1) : -1,
              tf = ff === bf.Lc.STRING_TYPE,
              If = af === (tf ? bf.Lc.STRING_TYPE_BYTES : bf.Lc.BYTES) ? df(Yf(2), Yf(3)) : null,
              ef = tf && If ? df(Yf(4), Yf(5)) : null;
            if (!If || tf && !ef) return this.crash(Nf, `RawMessage at ${sf} of ${af} bytes names bytes outside net-in`), Gf;
            this.netOffsets.push(sf), Lf.push({
              type: "message",
              conn: Yf(0),
              Xn: ff,
              payloadKind: Yf(1) >>> 16,
              payload: If,
              stringType: ef ? gf.decode(ef) : null
            })
          } else if (Qf === bf.ab.CoreErrors) {
            var Df, zf;
            const ff = af >= 4 ? Yf(0) : -1;
            if (ff < 0 || ff > bf.N.PAIRS_MAX || af !== 4 * (bf.N.FIXED_WORDS + bf.N.PAIR_WORDS * ff)) return this.crash(Nf, `CoreErrors at ${sf} of ${af} bytes`), Gf;
            const tf = [];
            for (let If = 0; If < ff; If++) tf.push({
              code: Yf(1 + 2 * If),
              detail: Yf(2 + 2 * If)
            });
            null === (Df = (zf = this.handlers).onCoreErrors) || void 0 === Df || Df.call(zf, tf, Yf(1 + 2 * ff))
          } else if (Qf === bf.ab.RenderReload) {
            var uf, Xf;
            if (af !== bf.Uc.BYTES) return this.crash(Nf, `RenderReload at ${sf} of ${af} bytes`), Gf;
            null === (uf = (Xf = this.handlers).onRenderReload) || void 0 === uf || uf.call(Xf, Yf(0), Yf(1), Yf(2))
          } else if (Qf === bf.ab.JoinPreloadEnded) {
            var of, Cf;
            if (af !== bf.Bb.BYTES) return this.crash(Nf, `JoinPreloadEnded at ${sf} of ${af} bytes`), Gf;
            null === (of = (Cf = this.handlers).onJoinPreloadEnded) || void 0 === of || of.call(Cf, {
              chunks: Yf(bf.Bb.CHUNKS),
              bytes: Yf(bf.Bb.BYTES_HELD),
              asked: Yf(bf.Bb.ASKED),
              replaced: Yf(bf.Bb.REPLACED),
              dropped: Yf(bf.Bb.DROPPED)
            })
          } else if (Qf === bf.ab.Images) {
            var wf, Uf;
            null === (wf = (Uf = this.handlers).onImages) || void 0 === wf || wf.call(Uf, new Uint8Array(nf.slice(If + ff, If + ff + af)))
          } else if (Qf === bf.ab.ModelRequests)
            for (let If = 0; If < af >>> 2; If++) {
              var Jf, rf;
              null === (Jf = (rf = this.handlers).onModelRequest) || void 0 === Jf || Jf.call(rf, Yf(If))
            } else if (Qf === bf.ab.ModelTaken) {
              var Tf, Of;
              if (af < 4) return this.crash(Nf, `ModelTaken at ${sf} of ${af} bytes`), Gf;
              const ff = new Uint32Array((af >>> 2) - 1);
              for (let tf = 0; tf < ff.length; tf++) ff[tf] = Yf(1 + tf);
              null === (Tf = (Of = this.handlers).onModelTaken) || void 0 === Tf || Tf.call(Of, Yf(0), ff)
            } else if (Qf === bf.ab.TerrainTexturesWanted) {
            var kf, Kf;
            if (0 !== af) return this.crash(Nf, `TerrainTexturesWanted at ${sf} of ${af} bytes`), Gf;
            null === (kf = (Kf = this.handlers).onTerrainTexturesWanted) || void 0 === kf || kf.call(Kf)
          } else if (Qf === bf.ab.KeepAliveDue) {
            var lf, Bf;
            if (af > bf.Cb) return this.crash(Nf, `KeepAliveDue at ${sf} of ${af} bytes`), Gf;
            null === (lf = (Bf = this.handlers).onKeepAlive) || void 0 === lf || lf.call(Bf, new Uint8Array(nf, If + ff, af).slice())
          } else if (Qf === bf.ab.ConnectionState) {
            if (af !== bf.x) return this.crash(Nf, `ConnectionState at ${sf} of ${af} bytes`), Gf;
            this.netOffsets.push(sf), Lf.push({
              type: "connection",
              conn: Yf(0),
              phase: Yf(1),
              code: 0 | Yf(2)
            })
          } else if (Qf === bf.ab.EnvLighting || Qf === bf.ab.SkyImages) {
            if (af !== (Qf === bf.ab.EnvLighting ? bf._ : bf.nd)) return this.crash(Nf, `event ${Qf} at ${sf} of ${af} bytes`), Gf;
            this.envEvents.push({
              kind: Qf,
              payload: new Uint8Array(nf.slice(If + ff, If + ff + af))
            })
          } else if (Qf === bf.ab.ReconnectGrace) {
            if (af !== bf.rc) return this.crash(Nf, `ReconnectGrace at ${sf} of ${af} bytes`), Gf;
            const ff = Yf(2);
            this.graceEvents.push({
              conn: Yf(0),
              graceMs: Yf(1),
              sessionBased: 0 !== (ff & bf.Oc.SessionBased),
              replayOffer: 0 !== (ff & bf.Oc.ReplayOffer)
            })
          }
          sf = ff + (0, bf.le)(af)
        }
        return Lf
      }
      takeSends(ff) {
        this.atSendsStop = !0;
        try {
          ff()
        } catch (tf) {
          this.crashOn(Sf, tf)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(ff) {
        this.forEachOut(Of, "net-out", bf.nb.NetOutPtr, bf.nb.NetOutLen, bf.Vb, 0, ((tf, If, ef, Lf) => {
          const nf = (0, bf.ce)(If);
          nf === bf.Wb.Frame ? ff((0, bf.$d)(If), ef) : this.crash(Of, `net-out record at ${Lf} is kind ${nf}, not a frame`)
        }))
      }
      forEachWorkerOut(ff) {
        this.forEachOut(kf, "worker-out", bf.nb.WorkerOutPtr, bf.nb.WorkerOutLen, bf.yd, 4, ((tf, If, ef, Lf) => {
          const nf = 255 & tf,
            Ef = nf === bf.Md.Init ? this.initOf(ef, Lf) : ef;
          null !== Ef && ff(nf, tf >>> 8 & 16777215, Ef)
        }))
      }
      initOf(ff, tf) {
        const If = this.memory().buffer;
        if (ff.byteLength !== bf.ob) return this.crash(kf, `worker-out Init record at ${tf} is ${ff.byteLength} bytes, not a view`), null;
        const ef = new DataView(ff.buffer, ff.byteOffset, bf.ob),
          Lf = ef.getUint32(0, !0),
          nf = ef.getUint32(4, !0);
        return Lf + nf > If.byteLength ? (this.crash(kf, `worker-out Init record at ${tf} names ${nf} bytes at ${Lf} outside ${If.byteLength} bytes of memory`), null) : new Uint8Array(If, Lf, nf)
      }
      forEachOut(ff, tf, If, ef, Lf, nf, Ef) {
        if (!this.headerReadable()) return;
        const af = this.headerView(),
          df = af[If],
          sf = af[ef];
        if (0 === sf) return;
        const Df = this.memory().buffer;
        if (df % 4 !== 0 || df + sf > Df.byteLength) return void this.crash(ff, `${tf} of ${sf} bytes at ${df} outside ${Df.byteLength} bytes of memory`);
        const zf = new DataView(Df, df, sf);
        let uf = 0;
        for (; uf < sf;) {
          const If = uf + Lf,
            ef = If <= sf ? zf.getUint32(uf + nf, !0) : -1;
          if (ef < 0 || ef > sf - If) return void this.crash(ff, `${tf} record at ${uf} overruns its ${sf} bytes`);
          if (Ef(zf.getUint32(uf, !0), zf.getUint32(uf + 4, !0), new Uint8Array(Df, df + If, ef), uf), this.stopped) return;
          uf = If + (0, bf.le)(ef)
        }
      }
      forEachEvent(ff) {
        if (this.stopped || null === this.lastHeader) return;
        const tf = this.headerView(),
          If = tf[bf.nb.EventsPtr],
          ef = tf[bf.nb.EventsLen];
        if (0 === ef) return;
        const Lf = this.memory().buffer;
        if (If % 4 !== 0 || If + ef > Lf.byteLength) return void this.crash(Nf, `events of ${ef} bytes at ${If} outside ${Lf.byteLength} bytes of memory`);
        const nf = new DataView(Lf, If, ef);
        let Ef = 0;
        for (; Ef < ef;) {
          const tf = Ef + bf.$,
            If = tf <= ef ? nf.getUint32(Ef, !0) : -1,
            Lf = If >>> 16;
          if (If < 0 || Lf > ef - tf) return void this.crash(Nf, `event record at ${Ef} overruns its ${ef} bytes`);
          ff(65535 & If, nf, tf, Lf), Ef = tf + (0, bf.le)(Lf)
        }
      }
      crashOn(ff, tf) {
        tf instanceof ef.d ? this.crash(Nf, tf.message) : this.crash(ff, tf)
      }
      retire() {
        this.stopped = !0
      }
      crash(ff, tf) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: ff,
          error: tf,
          header: this.lastHeader
        }))
      }
      headerWord(ff) {
        return this.headerReadable() ? this.headerView()[ff] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(ff) {
        const tf = this.loadCountWords();
        return null !== tf && (ff.chunksReceived = tf[bf.Ib.ChunksReceived], ff.chunksCancelled = this.headerView()[bf.nb.ChunksCancelled], ff.chunksStored = tf[bf.Ib.ChunksStored], ff.jobsSent = tf[bf.Ib.JobsSent], ff.jobsDone = tf[bf.Ib.JobsDone], ff.jobsInFlight = tf[bf.Ib.JobsInFlight], ff.workersLive = tf[bf.Ib.WorkersLive], ff.workersRetired = tf[bf.Ib.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var ff, tf;
        const If = null !== (ff = null === (tf = this.loadCountWords()) || void 0 === tf ? void 0 : tf[bf.Ib.ViewQueuedPrograms]) && void 0 !== ff ? ff : 0;
        return 0 === If ? null : If - 1
      }
      readFirstViewWait(ff, tf) {
        const If = this.loadCountWords();
        return null === If ? null : [If[bf.Ib.FirstViewLinkMs], If[bf.Ib.FirstViewTerrainMs], If[bf.Ib.FirstViewHeldMs], If[bf.Ib.FirstViewOtherMs], If[bf.Ib.FirstViewGaps], If[bf.Ib.FirstViewGapMs], ff, tf]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const ff = this.core.fz();
        if (0 === ff) return null;
        const tf = this.memory().buffer;
        return tf !== this.loadCountsBuffer && (this.loadCountsBuffer = tf, this.loadCounts = new Uint32Array(tf, ff, bf.Eb)), this.loadCounts
      }
      headerView() {
        const ff = this.memory().buffer;
        return ff !== this.headerBuffer && (this.headerBuffer = ff, this.header = new Uint32Array(ff, this.core.kX(), bf.mb)), this.header
      }
    }
  },
  39884: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      g: () => Lf
    });
    var bf = If(6818);
    let ef = null;

    function Lf(ff) {
      ef = {
        scanned: !1
      };
      try {
        return ff()
      } finally {
        ef = null
      }
    }

    function nf() {
      const ff = ef;
      if (null === ff) return (0, bf.b)();
      const tf = (0, bf.b)(!ff.scanned);
      return ff.scanned = !0, tf
    }
  },
  39963: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    const bf = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39705: (ff, tf, If) => {
    function bf() {
      return If(39714)
    }

    function ef() {
      return If(39723)
    }

    function Lf(ff) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ff)
    }
    If.d(tf, {
      d: () => Lf,
      h: () => bf,
      l: () => ef
    })
  },
  39544: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef,
      d: () => Lf,
      f: () => df
    });
    var bf = If(6);
    const ef = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Lf(ff) {
      if (ff instanceof WebAssembly.RuntimeError) return !0;
      const tf = ff instanceof Error ? ff.stack : void 0;
      return "string" === typeof tf && ef.test(tf)
    }
    const nf = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Ef(ff) {
      var tf;
      let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ff instanceof Error) || !nf.test(ff.message)) return {};
      if (!("detached" in If)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, bf.W)(null === (tf = (0, bf.N)(If, "detached")) || void 0 === tf ? void 0 : tf.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const af = 500;

    function df(ff) {
      let tf = "[object Object]";
      try {
        tf = String(ff)
      } catch {}
      if ("[object Object]" !== tf) return tf;
      try {
        var If, bf;
        return null !== (If = null === (bf = JSON.stringify(ff)) || void 0 === bf ? void 0 : bf.slice(0, af)) && void 0 !== If ? If : tf
      } catch {
        return tf
      }
    }
  },
  39714: (ff, tf, If) => {
    ff.exports = If.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39723: (ff, tf, If) => {
    ff.exports = If.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);