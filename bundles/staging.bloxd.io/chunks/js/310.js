export const id = 310;
export const ids = [310];
export const modules = {
  41179: (ww, Pw, Uw) => {
    function Fw(ww, Pw, Uw) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ww, Pw).getContext("2d", Uw);
      const Fw = document.createElement("canvas");
      return Fw.width = ww, Fw.height = Pw, Fw.getContext("2d", Uw)
    }

    function Dw(ww, Pw) {
      return ww.getContext("2d", Pw)
    }
    Uw.d(Pw, {
      b: () => Dw,
      c: () => Fw
    })
  },
  41429: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw
    });
    const Fw = 1 << 20,
      Dw = 1 << 21,
      uw = 1024,
      jw = 2048;

    function pw(ww, Pw, Uw) {
      const pw = ww + Fw,
        ow = Pw + uw,
        Lw = Uw + Fw;
      return pw < 0 || pw >= Dw || Lw < 0 || Lw >= Dw || ow < 0 || ow >= jw ? -1 : (pw * Dw + Lw) * jw + ow
    }
  },
  41421: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw,
      d: () => jw,
      e: () => Dw,
      h: () => uw,
      k: () => Kw,
      n: () => Lw,
      o: () => ow,
      r: () => pw
    });
    Uw(5692);
    Uw(41429);

    function Fw(ww) {}

    function Dw(ww) {}

    function uw(ww) {}

    function jw(ww) {}

    function pw(ww) {}

    function ow(ww, Pw, Uw) {}

    function Lw(ww) {}

    function Kw(ww) {}
  },
  41411: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => aw,
      d: () => Zw,
      e: () => Nw,
      h: () => fw,
      i: () => rw,
      l: () => Yw,
      o: () => Sw,
      q: () => sw,
      t: () => Ww,
      u: () => nw,
      v: () => mw,
      z: () => Ow,
      C: () => dw,
      D: () => vw,
      E: () => Xw,
      G: () => iw,
      J: () => xw
    });
    var Fw = Uw(7773),
      Dw = Uw(41417),
      uw = (Uw(41421), Uw(3));
    class jw {
      constructor(ww, Pw) {
        this.memory = ww, this.access = Pw, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new uw.i(0), this.f32 = new uw.f(0), this.u8 = new uw.d(0), this.dataView = new uw.h(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, uw.E)(this.memory()), this.u32 = new uw.i(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new uw.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new uw.d(this.buffer, this.ptr, this.capacity), this.dataView = new uw.h(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, uw.E)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(ww) {
        return !!this.fits(ww) || (this.dropped++, !1)
      }
      fits(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const Uw = Pw + ww;
        return Uw <= this.capacity || Uw <= Fw.Gc && 0 !== this.access.reserve(Uw) && (this.refresh(), Uw <= this.capacity)
      }
      consume(ww) {
        const Pw = this.cursor - ww;
        Pw > 0 && ww > 0 && (this.ensureViews(), this.u8.copyWithin(0, ww, this.cursor)), this.cursor = Pw > 0 ? Pw : 0
      }
      writeRecord(ww, Pw, Uw, Dw, uw) {
        if (!this.room(Fw.pb)) return !1;
        const jw = this.cursor >>> 2;
        return this.u32[jw] = 65535 & ww | (65535 & Pw) << 16, this.f32[jw + 1] = Uw, this.f32[jw + 2] = Dw, this.u32[jw + 3] = uw >>> 0, this.cursor += Fw.pb, !0
      }
      writeOptions(ww, Pw) {
        const Uw = Pw.byteLength,
          Dw = Fw.pb + (0, Fw.we)(Uw);
        if (!this.fits(Dw)) return !1;
        const uw = this.cursor,
          jw = uw >>> 2;
        this.u32[jw] = Fw.qb.Options, this.u32[jw + 1] = Uw, this.u32[jw + 2] = 0, this.u32[jw + 3] = ww >>> 0;
        const pw = uw + Fw.pb;
        return this.u8.set(Pw, pw), this.u8.fill(0, pw + Uw, uw + Dw), this.cursor += Dw, !0
      }
      writeWorkerRecord(ww, Pw, Uw, Dw, uw, jw) {
        const pw = jw.byteLength,
          ow = Fw.Id + (0, Fw.we)(pw);
        if (pw > Fw.Gd) return this.dropped++, !1;
        if (!this.room(ow)) return !1;
        const Lw = this.cursor,
          Kw = Lw >>> 2;
        this.u32[Kw] = ww >>> 0, this.u32[Kw + 1] = 65535 & Pw | (65535 & Uw) << 16, this.u32[Kw + 2] = Dw >>> 0, this.u32[Kw + 3] = uw >>> 0, this.u32[Kw + 4] = pw;
        const tw = Lw + Fw.Id;
        return this.u8.set(jw, tw), this.u8.fill(0, tw + pw, Lw + ow), this.cursor += ow, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(ww, Pw) {
        return this.writeNet(Fw.cc.Frame, ww, Pw)
      }
      writeOpen(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Fw.cc.Open, ww, ow(Pw))
      }
      writeClose(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Fw.cc.Close, ww, ow(Pw))
      }
      writeNet(ww, Pw, Uw) {
        const Dw = Uw.byteLength,
          uw = Fw.bc + (0, Fw.we)(Dw);
        if (Dw > Fw.Xb) return this.dropped++, !1;
        if (!this.room(uw)) return !1;
        const jw = this.cursor;
        this.u32[jw >>> 2] = Dw, this.u32[1 + (jw >>> 2)] = (0, Fw.pe)(ww, Pw);
        const pw = jw + Fw.bc;
        return this.u8.set(Uw, pw), this.u8.fill(0, pw + Dw, jw + uw), this.cursor += uw, !0
      }
      zt(ww, Pw, Uw) {
        const Dw = Fw.q + (0, Fw.we)(Uw);
        if (!this.room(Dw)) return -1;
        const uw = this.cursor;
        this.u32[uw >>> 2] = 65535 & ww | (65535 & Pw) << 16, this.u32[1 + (uw >>> 2)] = Uw;
        const jw = uw + Fw.q;
        return this.u8.fill(0, jw, uw + Dw), this.cursor += Dw, jw
      }
      growForCmd(ww) {
        return this.fits(Fw.q + (0, Fw.we)(ww), 0)
      }
      writeCmd(ww, Pw, Uw) {
        const Fw = this.zt(ww, Pw, Uw.byteLength);
        return !(Fw < 0) && (this.u8.set(Uw, Fw), !0)
      }
      copyWritten(ww, Pw) {
        return this.ensureViews(), this.u8.slice(ww, ww + Pw)
      }
    }
    const pw = new uw.d(0);

    function ow(ww) {
      if (0 === ww) return pw;
      const Pw = new uw.d(Fw.$b);
      for (let Uw = 0; Uw < Fw.$b; Uw++) Pw[Uw] = ww >>> 8 * Uw & 255;
      return Pw
    }
    class Lw {
      constructor(ww, Pw) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new jw(Pw, {
          ptr: () => ww.xe(),
          capacity: () => ww.Kww(),
          reserve: Pw => ww.iww(Pw)
        }), this.net = new jw(Pw, {
          ptr: () => ww.sww(),
          capacity: () => ww.nww(),
          reserve: Pw => ww.kww(Pw)
        }), this.worker = new jw(Pw, {
          ptr: () => ww.LPw(),
          capacity: () => ww.oPw(),
          reserve: Pw => ww.xww(Pw)
        }), this.cmd = new jw(Pw, {
          ptr: () => ww.W8(),
          capacity: () => ww.b_(),
          reserve: Pw => ww.K8(Pw)
        })
      }
      reset(ww, Pw, Uw) {
        this.input.consume(ww), this.worker.consume(Pw), this.cmd.consume(Uw)
      }
    }
    var Kw = Uw(5901),
      tw = Uw(41119),
      ew = Uw(4308),
      Qw = Uw(7767),
      hw = Uw(41437);
    const Ew = 1 << 24,
      Zw = "coreFrame",
      gw = "fatalStatus",
      Ww = "otherCall",
      nw = "coreRings",
      sw = "netIn",
      aw = "abi",
      Aw = "netOut",
      lw = "workerOut",
      dw = "worldgenHost",
      Hw = "eventWalker",
      qw = "netEvent",
      Mw = "envEvent",
      mw = "sharedTables",
      fw = "inputAction",
      Bw = "frameSends",
      zw = new Set([Hw, qw, Mw, Bw, fw, mw]),
      Yw = "wasmMemory",
      Sw = "meshHost";

    function iw(ww, Pw) {
      ww.forEachWorkerOut(((Uw, Dw, uw) => {
        if ((0, Fw.ge)(Uw)) try {
          var jw;
          null === (jw = Pw.worldgen) || void 0 === jw || jw.take(Uw, uw)
        } catch (ow) {
          ww.crash(dw, ow)
        } else try {
          var pw;
          null === (pw = Pw.mesh) || void 0 === pw || pw.take(Uw, Dw, uw)
        } catch (ow) {
          ww.crash(Sw, ow)
        }
      }))
    }
    const kw = 1048576;

    function xw(ww, Pw) {
      let Uw = !1;
      const Fw = () => {
        Uw = !1, Pw()
      };
      return () => {
        !Uw && ww.cursor >= kw && (Uw = !0, queueMicrotask(Fw))
      }
    }
    const Gw = new Set([gw, Ww, dw, Sw]);

    function vw(ww) {
      return zw.has(ww.site) ? ww.error instanceof WebAssembly.RuntimeError || (0, Dw.l)(ww.error) : !Gw.has(ww.site) && ww.error instanceof Error
    }
    const Cw = "events",
      yw = [],
      Rw = "debugLog",
      Ow = "terrainTextures",
      Tw = "setShaderPack",
      Jw = "sunShadowTextures",
      Vw = "joinWarm",
      rw = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      Iw = new TextDecoder;

    function Xw(ww, Pw) {
      const {
        site: Uw,
        error: Dw,
        header: uw
      } = ww, jw = uw ? (0, Fw.$d)(uw.lastError) : "noFrame", pw = `CORE-${Uw===gw?jw:Uw}`, ow = null === Dw || void 0 === Dw ? "" : ` ${(0,tw.j)(Dw)}`, Lw = {
        site: Uw,
        wasmBuild: Pw.wasm,
        clientVersion: Pw.client
      };
      return uw && (Lw.status = String(uw.status), Lw.lastError = jw, Lw.lastErrorCode = String(uw.lastError), Lw.lastErrorDetail = String(uw.lastErrorDetail), Lw.errorCount = String(uw.errorCount), Lw.frameIndex = String(uw.frameIndex), Lw.tickIndex = String(uw.tickIndex)), {
        code: pw,
        message: `core ${Uw}, last error ${jw};${ow}`,
        details: Lw
      }
    }
    class Nw {
      constructor(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = ww, this.memory = Pw, this.handlers = Uw, this.webGpu = Fw, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: yw,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Lw(ww, Pw)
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
      framePaces(ww) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.pww(ww)
        } catch (Pw) {
          return this.crash(Zw, Pw), !1
        }
      }
      renderMid(ww) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return Fw.Lb.Refused;
        try {
          return this.core.Re(ww, this.rings.input.cursor)
        } catch (Pw) {
          return this.crash(Zw, Pw), Fw.Lb.Refused
        }
      }
      midRefusal(ww) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.Www) return Ew;
        try {
          return this.core.Www(ww)
        } catch (Pw) {
          return this.crash(Zw, Pw), Ew
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(ww, Pw) {
        var Uw;
        let uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: jw,
          net: pw,
          worker: ow,
          cmd: Lw
        } = this.rings, Kw = pw.cursor, tw = Pw && !this.drawsHeld;
        let ew = Fw.J.Fatal;
        const Ew = jw.cursor,
          Ww = ow.cursor,
          nw = Lw.cursor;
        let aw, Aw = null;
        const lw = this.handlers.onSends;
        try {
          const Pw = (tw ? Fw._.Draws : 0) | (uw ? Fw._.NetAll : 0) | (lw ? Fw._.StopForSends : 0);
          ew = (0, hw.g)((() => {
            let Uw = this.core.frame(ww, Ew, pw.cursor, Ww, Pw, nw);
            for (; Uw === Fw.id && lw;) {
              var Dw;
              if (aw ??= null === (Dw = this.gameHost) || void 0 === Dw ? void 0 : Dw.takeFault(), void 0 === aw && !this.takeSends(lw)) return Fw.J.Fatal;
              Uw = this.core.Xe()
            }
            return Uw
          }))
        } catch (Ow) {
          Aw = {
            error: Ow
          }
        }
        this.coreReturnedMs = performance.now(), aw ??= null === (Uw = this.gameHost) || void 0 === Uw ? void 0 : Uw.takeFault();
        const dw = this.stopped || null !== Aw || void 0 !== aw;
        this.rings.reset(dw ? jw.cursor : Ew, dw ? ow.cursor : Ww, dw ? Lw.cursor : nw);
        const Mw = null === Aw && void 0 === aw,
          mw = Mw && !this.stopped && ew === Fw.J.Fatal && 0 === this.core.sE(),
          fw = Mw && !mw ? this.headerView() : null,
          Bw = mw ? {
            ...null !== (zw = this.lastHeader) && void 0 !== zw ? zw : (0, Fw.xe)(new Uint32Array(Fw.db)),
            status: Fw.J.Fatal,
            lastError: Fw.H.CoreBusy,
            lastErrorDetail: 0
          } : null === fw ? null : (0, Fw.xe)(fw);
        var zw;
        null !== Bw && (this.lastHeader = Bw);
        const Yw = null !== Bw && ew !== Fw.J.Fatal,
          Sw = Yw && null !== fw ? fw[Fw.hb.NetInKept] : 0,
          iw = Yw && Sw <= Kw && Sw % 4 === 0 ? Sw : null;
        var kw, xw;
        null !== Bw && null !== iw && ew === Fw.J.Errors && (null === (kw = (xw = this.handlers).onErrors) || void 0 === kw || kw.call(xw, Bw));
        const Gw = null === iw ? yw : this.readEvents(Kw);
        if (pw.consume(Kw - (null !== iw && void 0 !== iw ? iw : 0)), this.netKept = null !== iw && void 0 !== iw ? iw : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Aw) return this.crash(Zw, void 0 === aw || aw instanceof Dw.e ? Aw.error : aw), !1;
        if (void 0 !== aw || null === Bw) return this.crashOn(Zw, aw), !1;
        if (mw) return this.crash(gw, null), !1;
        const vw = this.headerView()[Fw.hb.FrameDraw];
        if (this.lastFrameKind = (0, Qw.g)(tw, vw), ew === Fw.J.Fatal) return this.crash(gw, null), !1;
        if (null === iw) return this.crash(sw, `the core kept ${Sw} of ${Kw} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const ww = this.frameEvents,
            Pw = this.headerView();
          ww.ptr = Pw[Fw.hb.EventsPtr], ww.len = Pw[Fw.hb.EventsLen], ww.net = Gw, ww.kind = this.lastFrameKind;
          try {
            this.eventWalker(ww)
          } catch (Ow) {
            return this.crashOn(Hw, Ow), !1
          }
          return this.handEnvEvents()
        }
        for (const Fw of Gw) {
          if (this.stopped) return !1;
          try {
            var Cw, Rw;
            null === (Cw = (Rw = this.handlers).onNetEvent) || void 0 === Cw || Cw.call(Rw, Fw)
          } catch (Ow) {
            return this.crashOn(qw, Ow), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const uw of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var ww, Pw;
            null === (ww = (Pw = this.handlers).onReconnectGrace) || void 0 === ww || ww.call(Pw, uw)
          } catch (Dw) {
            return this.crashOn(qw, Dw), !1
          }
        }
        for (const uw of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var Uw, Fw;
            null === (Uw = (Fw = this.handlers).onEnvEvent) || void 0 === Uw || Uw.call(Fw, uw)
          } catch (Dw) {
            return this.crashOn(Mw, Dw), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(ww) {
        this.eventWalker = ww
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: ww
        } = this.rings;
        try {
          const Pw = this.unsentUiPrefs;
          Pw && ww.writeRecord(Fw.qb.UiPrefs, 0, Pw.nametagCutDistance, 0, (0, Fw.Be)(Pw)) && (this.unsentUiPrefs = null);
          const Uw = this.unsentEnvPrefs;
          Uw && ww.writeRecord(Fw.qb.EnvPrefs, (0, Fw.de)(Uw), Uw.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const Dw = this.unsentLookPrefs;
          Dw && ww.writeRecord(Fw.qb.Sensitivity, 0, Dw.mouse, Dw.touch, (0, ew.g)(Dw.fovPercent)) && (this.unsentLookPrefs = null);
          let uw = 0;
          for (const {
              aux: Fw,
              payload: jw
            }
            of this.unsentOptions) {
            if (!ww.writeOptions(Fw, jw)) {
              if (ww.cursor > 0) break;
              this.optionsDropped++
            }
            uw++
          }
          uw > 0 && this.unsentOptions.splice(0, uw)
        } catch (Pw) {
          return this.crash(nw, Pw), !1
        }
        return !0
      }
      setHoldDraws(ww) {
        this.drawsHeld = ww
      }
      setUiPrefs(ww) {
        this.unsentUiPrefs = {
          ...ww
        }
      }
      setEnvPrefs(ww) {
        this.unsentEnvPrefs = {
          ...ww
        }
      }
      setLookPrefs(ww) {
        this.unsentLookPrefs = {
          ...ww
        }
      }
      queueOptions(ww, Pw) {
        return !this.isStopped && (Pw.byteLength > Fw.ec.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: ww,
          payload: Pw
        }), !0))
      }
      setChunkCap(ww) {
        return this.callCore("setChunkCap", null, (Pw => Pw.Tww(ww)))
      }
      shedMemory(ww) {
        const Pw = this.callCore("shedMemory", null, (Pw => Pw.UPw(ww)));
        return 0 === Pw ? null : Pw
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (ww => {
          ww.Mww()
        }))
      }
      addDistanceInUse() {
        const ww = this.callCore("addDistanceInUse", null, (ww => ww.k_()));
        return 0 === ww ? null : ww
      }
      setChunkAddDistance(ww, Pw) {
        return this.callCore("setChunkAddDistance", !1, (Uw => Uw.cww(ww, Pw)))
      }
      setGameHost(ww) {
        return this.callCore("setGameHost", !1, (Pw => (Pw.jww(ww), this.gameHost = ww, !0)))
      }
      setAntiCheatProbes(ww) {
        return this.callCore("setAntiCheatProbes", !1, (Pw => Pw.Rww(ww)))
      }
      setAmbientOcclusion(ww) {
        this.callCore("setAmbientOcclusion", void 0, (Pw => {
          Pw.yww(ww)
        }))
      }
      setPoseLod(ww) {
        this.callCore("setPoseLod", void 0, (Pw => {
          Pw.Iww(ww)
        }))
      }
      setReleaseHiddenDayNight(ww) {
        this.callCore("setReleaseHiddenDayNight", void 0, (Pw => {
          Pw.HJ(ww)
        }))
      }
      setDebugLog(ww, Pw) {
        this.callCore(Rw, void 0, (Uw => {
          Uw.ce(ww, Pw)
        }))
      }
      takeDebugLog(ww) {
        return this.callCore(Rw, [], (Pw => Pw.Te(ww)))
      }
      setTextureLayers(ww) {
        return this.callCore("setTextureLayers", !1, (Pw => Pw.bww(ww)))
      }
      setBlockColours(ww) {
        let {
          blocks: Pw,
          counts: Uw,
          values: Fw
        } = ww;
        return this.callCore("setBlockColours", !1, (ww => ww.LJ(Pw, Uw, Fw)))
      }
      terrainTextureNames() {
        return this.callCore(Ow, [], (ww => ww.pPw()))
      }
      setTerrainTextures(ww, Pw, Uw, Fw) {
        return this.callCore(Ow, !1, (Dw => Dw.oV(ww, Uw, Pw, Fw)))
      }
      setShaderPack(ww, Pw, Uw, Fw, Dw, uw) {
        return this.callCore(Tw, !1, (jw => {
          var pw, ow;
          return null !== (pw = null === (ow = jw.QV) || void 0 === ow ? void 0 : ow.call(jw, ww, Pw, Uw, Fw, Dw, uw)) && void 0 !== pw && pw
        }))
      }
      setShaderPackPreset(ww, Pw) {
        return this.callCore(Tw, !1, (Uw => {
          var Fw, Dw;
          return null !== (Fw = null === (Dw = Uw.zk) || void 0 === Dw ? void 0 : Dw.call(Uw, ww, Pw)) && void 0 !== Fw && Fw
        }))
      }
      warmBeforeJoin(ww, Pw) {
        Pw !== rw.Joined && (0, Kw.f)(this.webGpu) || this.callCore(Vw, void 0, (Uw => {
          var Fw;
          null === (Fw = Uw.uww) || void 0 === Fw || Fw.call(Uw, ww, Pw)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Vw, null, (ww => {
          var Pw, Uw;
          return null !== (Pw = null === (Uw = ww.bJ) || void 0 === Uw ? void 0 : Uw.call(ww)) && void 0 !== Pw ? Pw : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(Jw, null, (ww => {
          var Pw, Uw;
          return null !== (Pw = null === (Uw = ww.FPw) || void 0 === Uw ? void 0 : Uw.call(ww)) && void 0 !== Pw ? Pw : null
        }))
      }
      setSunShadowTexture(ww, Pw, Uw, Fw, Dw) {
        this.callCore(Jw, void 0, (uw => {
          var jw;
          null === (jw = uw.Nww) || void 0 === jw || jw.call(uw, ww, Pw, Uw, Fw, Dw)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(Jw, [], (ww => {
          var Pw, Uw;
          return null !== (Pw = null === (Uw = ww.uPw) || void 0 === Uw ? void 0 : Uw.call(ww)) && void 0 !== Pw ? Pw : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(Jw, null, (ww => {
          var Pw, Uw;
          return null !== (Pw = null === (Uw = ww.DPw) || void 0 === Uw ? void 0 : Uw.call(ww)) && void 0 !== Pw ? Pw : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(Ww, null, (ww => {
          var Pw, Uw;
          return null !== (Pw = null === (Uw = ww.PPw) || void 0 === Uw ? void 0 : Uw.call(ww)) && void 0 !== Pw ? Pw : null
        }))
      }
      callCore(ww, Pw, Uw) {
        if (this.stopped) return Pw;
        try {
          return Uw(this.core)
        } catch (Fw) {
          return this.crash(ww, Fw), Pw
        }
      }
      readEvents(ww) {
        this.netOffsets.length = 0;
        const Pw = this.headerView(),
          Uw = Pw[Fw.hb.EventsPtr],
          Dw = Pw[Fw.hb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Dw) return yw;
        const uw = [],
          jw = this.memory().buffer;
        if (Uw % 4 !== 0 || Uw + Dw > jw.byteLength) return this.crash(Cw, `events of ${Dw} bytes at ${Uw} outside ${jw.byteLength} bytes of memory`), yw;
        const pw = new DataView(jw, Uw, Dw),
          ow = this.rings.net,
          Lw = (Pw, Uw) => Pw + Uw <= ww ? ow.copyWritten(Pw, Uw) : null;
        let Kw = 0;
        for (; Kw < Dw;) {
          const ww = Kw + Fw.T,
            Pw = ww <= Dw ? pw.getUint32(Kw, !0) : -1,
            ow = Pw >>> 16;
          if (Pw < 0 || ow > Dw - ww) return this.crash(Cw, `event record at ${Kw} overruns its ${Dw} bytes`), yw;
          const Mw = 65535 & Pw,
            mw = Pw => pw.getUint32(ww + 4 * Pw, !0);
          if (Mw === Fw.U.RawMessage) {
            const ww = ow >= Fw.Hc.BYTES ? 65535 & mw(1) : -1,
              Pw = ww === Fw.Hc.STRING_TYPE,
              Uw = ow === (Pw ? Fw.Hc.STRING_TYPE_BYTES : Fw.Hc.BYTES) ? Lw(mw(2), mw(3)) : null,
              Dw = Pw && Uw ? Lw(mw(4), mw(5)) : null;
            if (!Uw || Pw && !Dw) return this.crash(Cw, `RawMessage at ${Kw} of ${ow} bytes names bytes outside net-in`), yw;
            this.netOffsets.push(Kw), uw.push({
              type: "message",
              conn: mw(0),
              Uj: ww,
              payloadKind: mw(1) >>> 16,
              payload: Uw,
              stringType: Dw ? Iw.decode(Dw) : null
            })
          } else if (Mw === Fw.U.CoreErrors) {
            var tw, ew;
            const ww = ow >= 4 ? mw(0) : -1;
            if (ww < 0 || ww > Fw.E.PAIRS_MAX || ow !== 4 * (Fw.E.FIXED_WORDS + Fw.E.PAIR_WORDS * ww)) return this.crash(Cw, `CoreErrors at ${Kw} of ${ow} bytes`), yw;
            const Pw = [];
            for (let Uw = 0; Uw < ww; Uw++) Pw.push({
              code: mw(1 + 2 * Uw),
              detail: mw(2 + 2 * Uw)
            });
            null === (tw = (ew = this.handlers).onCoreErrors) || void 0 === tw || tw.call(ew, Pw, mw(1 + 2 * ww))
          } else if (Mw === Fw.U.RenderReload) {
            var Qw, hw;
            if (ow !== Fw.Sc.BYTES) return this.crash(Cw, `RenderReload at ${Kw} of ${ow} bytes`), yw;
            null === (Qw = (hw = this.handlers).onRenderReload) || void 0 === Qw || Qw.call(hw, mw(0), mw(1), mw(2))
          } else if (Mw === Fw.U.JoinPreloadEnded) {
            var Ew, Zw;
            if (ow !== Fw.vb.BYTES) return this.crash(Cw, `JoinPreloadEnded at ${Kw} of ${ow} bytes`), yw;
            null === (Ew = (Zw = this.handlers).onJoinPreloadEnded) || void 0 === Ew || Ew.call(Zw, {
              chunks: mw(Fw.vb.CHUNKS),
              bytes: mw(Fw.vb.BYTES_HELD),
              asked: mw(Fw.vb.ASKED),
              replaced: mw(Fw.vb.REPLACED),
              dropped: mw(Fw.vb.DROPPED)
            })
          } else if (Mw === Fw.U.Images) {
            var gw, Ww;
            null === (gw = (Ww = this.handlers).onImages) || void 0 === gw || gw.call(Ww, new Uint8Array(jw.slice(Uw + ww, Uw + ww + ow)))
          } else if (Mw === Fw.U.ModelRequests)
            for (let Uw = 0; Uw < ow >>> 2; Uw++) {
              var nw, sw;
              null === (nw = (sw = this.handlers).onModelRequest) || void 0 === nw || nw.call(sw, mw(Uw))
            } else if (Mw === Fw.U.ModelTaken) {
              var aw, Aw;
              if (ow < 4) return this.crash(Cw, `ModelTaken at ${Kw} of ${ow} bytes`), yw;
              const ww = new Uint32Array((ow >>> 2) - 1);
              for (let Pw = 0; Pw < ww.length; Pw++) ww[Pw] = mw(1 + Pw);
              null === (aw = (Aw = this.handlers).onModelTaken) || void 0 === aw || aw.call(Aw, mw(0), ww)
            } else if (Mw === Fw.U.TerrainTexturesWanted) {
            var lw, dw;
            if (0 !== ow) return this.crash(Cw, `TerrainTexturesWanted at ${Kw} of ${ow} bytes`), yw;
            null === (lw = (dw = this.handlers).onTerrainTexturesWanted) || void 0 === lw || lw.call(dw)
          } else if (Mw === Fw.U.KeepAliveDue) {
            var Hw, qw;
            if (ow > Fw.wb) return this.crash(Cw, `KeepAliveDue at ${Kw} of ${ow} bytes`), yw;
            null === (Hw = (qw = this.handlers).onKeepAlive) || void 0 === Hw || Hw.call(qw, new Uint8Array(jw, Uw + ww, ow).slice())
          } else if (Mw === Fw.U.ConnectionState) {
            if (ow !== Fw.u) return this.crash(Cw, `ConnectionState at ${Kw} of ${ow} bytes`), yw;
            this.netOffsets.push(Kw), uw.push({
              type: "connection",
              conn: mw(0),
              phase: mw(1),
              code: 0 | mw(2)
            })
          } else if (Mw === Fw.U.EnvLighting || Mw === Fw.U.SkyImages) {
            if (ow !== (Mw === Fw.U.EnvLighting ? Fw.R : Fw.nd)) return this.crash(Cw, `event ${Mw} at ${Kw} of ${ow} bytes`), yw;
            this.envEvents.push({
              kind: Mw,
              payload: new Uint8Array(jw.slice(Uw + ww, Uw + ww + ow))
            })
          } else if (Mw === Fw.U.ReconnectGrace) {
            if (ow !== Fw.oc) return this.crash(Cw, `ReconnectGrace at ${Kw} of ${ow} bytes`), yw;
            const ww = mw(2);
            this.graceEvents.push({
              conn: mw(0),
              graceMs: mw(1),
              sessionBased: 0 !== (ww & Fw.Kc.SessionBased),
              replayOffer: 0 !== (ww & Fw.Kc.ReplayOffer)
            })
          }
          Kw = ww + (0, Fw.we)(ow)
        }
        return uw
      }
      takeSends(ww) {
        this.atSendsStop = !0;
        try {
          ww()
        } catch (Pw) {
          this.crashOn(Bw, Pw)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(ww) {
        this.forEachOut(Aw, "net-out", Fw.hb.NetOutPtr, Fw.hb.NetOutLen, Fw.bc, 0, ((Pw, Uw, Dw, uw) => {
          const jw = (0, Fw.le)(Uw);
          jw === Fw.cc.Frame ? ww((0, Fw.ie)(Uw), Dw) : this.crash(Aw, `net-out record at ${uw} is kind ${jw}, not a frame`)
        }))
      }
      forEachWorkerOut(ww) {
        this.forEachOut(lw, "worker-out", Fw.hb.WorkerOutPtr, Fw.hb.WorkerOutLen, Fw.Ed, 4, ((Pw, Uw, Dw, uw) => {
          const jw = 255 & Pw,
            pw = jw === Fw.Sd.Init ? this.initOf(Dw, uw) : Dw;
          null !== pw && ww(jw, Pw >>> 8 & 16777215, pw)
        }))
      }
      initOf(ww, Pw) {
        const Uw = this.memory().buffer;
        if (ww.byteLength !== Fw.jb) return this.crash(lw, `worker-out Init record at ${Pw} is ${ww.byteLength} bytes, not a view`), null;
        const Dw = new DataView(ww.buffer, ww.byteOffset, Fw.jb),
          uw = Dw.getUint32(0, !0),
          jw = Dw.getUint32(4, !0);
        return uw + jw > Uw.byteLength ? (this.crash(lw, `worker-out Init record at ${Pw} names ${jw} bytes at ${uw} outside ${Uw.byteLength} bytes of memory`), null) : new Uint8Array(Uw, uw, jw)
      }
      forEachOut(ww, Pw, Uw, Dw, uw, jw, pw) {
        if (!this.headerReadable()) return;
        const ow = this.headerView(),
          Lw = ow[Uw],
          Kw = ow[Dw];
        if (0 === Kw) return;
        const tw = this.memory().buffer;
        if (Lw % 4 !== 0 || Lw + Kw > tw.byteLength) return void this.crash(ww, `${Pw} of ${Kw} bytes at ${Lw} outside ${tw.byteLength} bytes of memory`);
        const ew = new DataView(tw, Lw, Kw);
        let Qw = 0;
        for (; Qw < Kw;) {
          const Uw = Qw + uw,
            Dw = Uw <= Kw ? ew.getUint32(Qw + jw, !0) : -1;
          if (Dw < 0 || Dw > Kw - Uw) return void this.crash(ww, `${Pw} record at ${Qw} overruns its ${Kw} bytes`);
          if (pw(ew.getUint32(Qw, !0), ew.getUint32(Qw + 4, !0), new Uint8Array(tw, Lw + Uw, Dw), Qw), this.stopped) return;
          Qw = Uw + (0, Fw.we)(Dw)
        }
      }
      forEachEvent(ww) {
        if (this.stopped || null === this.lastHeader) return;
        const Pw = this.headerView(),
          Uw = Pw[Fw.hb.EventsPtr],
          Dw = Pw[Fw.hb.EventsLen];
        if (0 === Dw) return;
        const uw = this.memory().buffer;
        if (Uw % 4 !== 0 || Uw + Dw > uw.byteLength) return void this.crash(Cw, `events of ${Dw} bytes at ${Uw} outside ${uw.byteLength} bytes of memory`);
        const jw = new DataView(uw, Uw, Dw);
        let pw = 0;
        for (; pw < Dw;) {
          const Pw = pw + Fw.T,
            Uw = Pw <= Dw ? jw.getUint32(pw, !0) : -1,
            uw = Uw >>> 16;
          if (Uw < 0 || uw > Dw - Pw) return void this.crash(Cw, `event record at ${pw} overruns its ${Dw} bytes`);
          ww(65535 & Uw, jw, Pw, uw), pw = Pw + (0, Fw.we)(uw)
        }
      }
      crashOn(ww, Pw) {
        Pw instanceof Dw.e ? this.crash(Cw, Pw.message) : this.crash(ww, Pw)
      }
      retire() {
        this.stopped = !0
      }
      crash(ww, Pw) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: ww,
          error: Pw,
          header: this.lastHeader
        }))
      }
      headerWord(ww) {
        return this.headerReadable() ? this.headerView()[ww] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(ww) {
        const Pw = this.loadCountWords();
        return null !== Pw && (ww.chunksReceived = Pw[Fw.Eb.ChunksReceived], ww.chunksCancelled = this.headerView()[Fw.hb.ChunksCancelled], ww.chunksStored = Pw[Fw.Eb.ChunksStored], ww.jobsSent = Pw[Fw.Eb.JobsSent], ww.jobsDone = Pw[Fw.Eb.JobsDone], ww.jobsInFlight = Pw[Fw.Eb.JobsInFlight], ww.workersLive = Pw[Fw.Eb.WorkersLive], ww.workersRetired = Pw[Fw.Eb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var ww, Pw;
        const Uw = null !== (ww = null === (Pw = this.loadCountWords()) || void 0 === Pw ? void 0 : Pw[Fw.Eb.ViewQueuedPrograms]) && void 0 !== ww ? ww : 0;
        return 0 === Uw ? null : Uw - 1
      }
      readFirstViewWait(ww, Pw) {
        const Uw = this.loadCountWords();
        return null === Uw ? null : [Uw[Fw.Eb.FirstViewLinkMs], Uw[Fw.Eb.FirstViewTerrainMs], Uw[Fw.Eb.FirstViewHeldMs], Uw[Fw.Eb.FirstViewOtherMs], Uw[Fw.Eb.FirstViewGaps], Uw[Fw.Eb.FirstViewGapMs], ww, Pw]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const ww = this.core.Oe();
        if (0 === ww) return null;
        const Pw = this.memory().buffer;
        return Pw !== this.loadCountsBuffer && (this.loadCountsBuffer = Pw, this.loadCounts = new Uint32Array(Pw, ww, Fw.yb)), this.loadCounts
      }
      headerView() {
        const ww = this.memory().buffer;
        return ww !== this.headerBuffer && (this.headerBuffer = ww, this.header = new Uint32Array(ww, this.core.sE(), Fw.db)), this.header
      }
    }
  },
  41437: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      g: () => uw
    });
    var Fw = Uw(7592);
    let Dw = null;

    function uw(ww) {
      Dw = {
        scanned: !1
      };
      try {
        return ww()
      } finally {
        Dw = null
      }
    }

    function jw() {
      const ww = Dw;
      if (null === ww) return (0, Fw.c)();
      const Pw = (0, Fw.c)(!ww.scanned);
      return ww.scanned = !0, Pw
    }
  },
  41570: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw
    });
    const Fw = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  41510: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow,
      c: () => uw,
      g: () => jw
    });
    var Fw = Uw(5715),
      Dw = Uw(5708);

    function uw(ww, Pw) {
      if (void 0 === ww.builtIn) return function(ww, Pw) {
        const Uw = ww.filter((ww => (0, Fw.q)([ww], Pw))),
          Dw = ww => Uw.some((Pw => Pw[ww]));
        return {
          sceneDepth: Dw("sceneDepth"),
          sunShadow: Dw("sunShadow"),
          airShadow: Dw("airShadow")
        }
      }(ww.variants, Pw);
      return {
        sceneDepth: (0, Dw.o)(Pw) && Dw.e[ww.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function jw(ww, Pw) {
      return Pw && function(ww) {
        return pw.test(ww)
      }(ww) ? `${ww}_spot` : ww
    }
    const pw = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function ow(ww) {
      if (void 0 === ww.builtIn) return "compiled";
      const Pw = ww.plantless ? "builtin_plantless" : "builtin",
        Uw = (0, Dw.k)(ww.builtIn);
      return 0 === Uw ? Pw : `${Pw}_levers${Uw}`
    }
  },
  41119: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      i: () => uw,
      j: () => Lw
    });
    var Fw = Uw(3);
    const Dw = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function uw(ww) {
      if (ww instanceof WebAssembly.RuntimeError) return !0;
      const Pw = ww instanceof Error ? ww.stack : void 0;
      return "string" === typeof Pw && Dw.test(Pw)
    }
    const jw = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function pw(ww) {
      var Pw;
      let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ww instanceof Error) || !jw.test(ww.message)) return {};
      if (!("detached" in Uw)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Fw.P)(null === (Pw = (0, Fw.I)(Uw, "detached")) || void 0 === Pw ? void 0 : Pw.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const ow = 500;

    function Lw(ww) {
      let Pw = "[object Object]";
      try {
        Pw = String(ww)
      } catch {}
      if ("[object Object]" !== Pw) return Pw;
      try {
        var Uw, Fw;
        return null !== (Uw = null === (Fw = JSON.stringify(ww)) || void 0 === Fw ? void 0 : Fw.slice(0, ow)) && void 0 !== Uw ? Uw : Pw
      } catch {
        return Pw
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);