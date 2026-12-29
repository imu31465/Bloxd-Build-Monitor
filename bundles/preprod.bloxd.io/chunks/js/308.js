export const id = 308;
export const ids = [308];
export const modules = {
  42319: (kk, ek, Ck) => {
    function Xk(kk, ek, Ck) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, ek).getContext("2d", Ck);
      const Xk = document.createElement("canvas");
      return Xk.width = kk, Xk.height = ek, Xk.getContext("2d", Ck)
    }

    function Sk(kk, ek) {
      return kk.getContext("2d", ek)
    }
    Ck.d(ek, {
      c: () => Sk,
      e: () => Xk
    })
  },
  42567: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik
    });
    const Xk = 1 << 20,
      Sk = 1 << 21,
      Tk = 1024,
      wk = 2048;

    function ik(kk, ek, Ck) {
      const ik = kk + Xk,
        Gk = ek + Tk,
        Vk = Ck + Xk;
      return ik < 0 || ik >= Sk || Vk < 0 || Vk >= Sk || Gk < 0 || Gk >= wk ? -1 : (ik * Sk + Vk) * wk + Gk
    }
  },
  42562: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk,
      e: () => wk,
      g: () => Sk,
      j: () => Tk,
      l: () => Yk,
      n: () => Vk,
      q: () => Gk,
      s: () => ik
    });
    Ck(6452);
    Ck(42567);

    function Xk(kk) {}

    function Sk(kk) {}

    function Tk(kk) {}

    function wk(kk) {}

    function ik(kk) {}

    function Gk(kk, ek, Ck) {}

    function Vk(kk) {}

    function Yk(kk) {}
  },
  42551: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => lk,
      g: () => Fk,
      k: () => rk,
      n: () => Lk,
      o: () => zk,
      p: () => Rk,
      s: () => yk,
      w: () => Uk,
      A: () => bk,
      D: () => vk,
      E: () => fk,
      G: () => Ik,
      K: () => Bk,
      M: () => hk,
      P: () => Ek
    });
    var Xk = Ck(8610),
      Sk = Ck(42553),
      Tk = (Ck(42562), Ck(6));
    class wk {
      constructor(kk, ek) {
        this.memory = kk, this.access = ek, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Tk.n(0), this.f32 = new Tk.h(0), this.u8 = new Tk.d(0), this.dataView = new Tk.l(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Tk.K)(this.memory()), this.u32 = new Tk.n(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Tk.h(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Tk.d(this.buffer, this.ptr, this.capacity), this.dataView = new Tk.l(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, Tk.K)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(kk) {
        return !!this.fits(kk) || (this.dropped++, !1)
      }
      fits(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const Ck = ek + kk;
        return Ck <= this.capacity || Ck <= Xk.pd && 0 !== this.access.reserve(Ck) && (this.refresh(), Ck <= this.capacity)
      }
      consume(kk) {
        const ek = this.cursor - kk;
        ek > 0 && kk > 0 && (this.ensureViews(), this.u8.copyWithin(0, kk, this.cursor)), this.cursor = ek > 0 ? ek : 0
      }
      writeRecord(kk, ek, Ck, Sk, Tk) {
        if (!this.room(Xk.Ub)) return !1;
        const wk = this.cursor >>> 2;
        return this.u32[wk] = 65535 & kk | (65535 & ek) << 16, this.f32[wk + 1] = Ck, this.f32[wk + 2] = Sk, this.u32[wk + 3] = Tk >>> 0, this.cursor += Xk.Ub, !0
      }
      writeOptions(kk, ek) {
        const Ck = ek.byteLength,
          Sk = Xk.Ub + (0, Xk.ff)(Ck);
        if (!this.fits(Sk)) return !1;
        const Tk = this.cursor,
          wk = Tk >>> 2;
        this.u32[wk] = Xk.Wb.Options, this.u32[wk + 1] = Ck, this.u32[wk + 2] = 0, this.u32[wk + 3] = kk >>> 0;
        const ik = Tk + Xk.Ub;
        return this.u8.set(ek, ik), this.u8.fill(0, ik + Ck, Tk + Sk), this.cursor += Sk, !0
      }
      writeWorkerRecord(kk, ek, Ck, Sk, Tk, wk) {
        const ik = wk.byteLength,
          Gk = Xk.De + (0, Xk.ff)(ik);
        if (ik > Xk.ze) return this.dropped++, !1;
        if (!this.room(Gk)) return !1;
        const Vk = this.cursor,
          Yk = Vk >>> 2;
        this.u32[Yk] = kk >>> 0, this.u32[Yk + 1] = 65535 & ek | (65535 & Ck) << 16, this.u32[Yk + 2] = Sk >>> 0, this.u32[Yk + 3] = Tk >>> 0, this.u32[Yk + 4] = ik;
        const dk = Vk + Xk.De;
        return this.u8.set(wk, dk), this.u8.fill(0, dk + ik, Vk + Gk), this.cursor += Gk, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(kk, ek) {
        return this.writeNet(Xk.Cc.Frame, kk, ek)
      }
      writeOpen(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Xk.Cc.Open, kk, Gk(ek))
      }
      writeClose(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Xk.Cc.Close, kk, Gk(ek))
      }
      writeNet(kk, ek, Ck) {
        const Sk = Ck.byteLength,
          Tk = Xk.zc + (0, Xk.ff)(Sk);
        if (Sk > Xk.wc) return this.dropped++, !1;
        if (!this.room(Tk)) return !1;
        const wk = this.cursor;
        this.u32[wk >>> 2] = Sk, this.u32[1 + (wk >>> 2)] = (0, Xk.bf)(kk, ek);
        const ik = wk + Xk.zc;
        return this.u8.set(Ck, ik), this.u8.fill(0, ik + Sk, wk + Tk), this.cursor += Tk, !0
      }
      xd(kk, ek, Ck) {
        const Sk = Xk.O + (0, Xk.ff)(Ck);
        if (!this.room(Sk)) return -1;
        const Tk = this.cursor;
        this.u32[Tk >>> 2] = 65535 & kk | (65535 & ek) << 16, this.u32[1 + (Tk >>> 2)] = Ck;
        const wk = Tk + Xk.O;
        return this.u8.fill(0, wk, Tk + Sk), this.cursor += Sk, wk
      }
      growForCmd(kk) {
        return this.fits(Xk.O + (0, Xk.ff)(kk), 0)
      }
      writeCmd(kk, ek, Ck) {
        const Xk = this.xd(kk, ek, Ck.byteLength);
        return !(Xk < 0) && (this.u8.set(Ck, Xk), !0)
      }
      copyWritten(kk, ek) {
        return this.ensureViews(), this.u8.slice(kk, kk + ek)
      }
    }
    const ik = new Tk.d(0);

    function Gk(kk) {
      if (0 === kk) return ik;
      const ek = new Tk.d(Xk.yc);
      for (let Ck = 0; Ck < Xk.yc; Ck++) ek[Ck] = kk >>> 8 * Ck & 255;
      return ek
    }
    class Vk {
      constructor(kk, ek) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new wk(ek, {
          ptr: () => kk.Bu(),
          capacity: () => kk.Y1(),
          reserve: ek => kk.Akk(ek)
        }), this.net = new wk(ek, {
          ptr: () => kk.okk(),
          capacity: () => kk.Skk(),
          reserve: ek => kk.ykk(ek)
        }), this.worker = new wk(ek, {
          ptr: () => kk.eek(),
          capacity: () => kk.kek(),
          reserve: ek => kk.Ukk(ek)
        }), this.cmd = new wk(ek, {
          ptr: () => kk.y_(),
          capacity: () => kk.P_(),
          reserve: ek => kk.x_(ek)
        })
      }
      reset(kk, ek, Ck) {
        this.input.consume(kk), this.worker.consume(ek), this.cmd.consume(Ck)
      }
    }
    var Yk = Ck(6489),
      dk = Ck(42571),
      uk = Ck(42573),
      Kk = Ck(42258),
      Qk = Ck(4737),
      Jk = Ck(8607),
      Pk = Ck(42579);
    const xk = 1 << 24,
      ck = "coreFrame",
      Ak = "fatalStatus",
      yk = "otherCall",
      Uk = "coreRings",
      Rk = "netIn",
      lk = "abi",
      pk = "netOut",
      nk = "workerOut",
      fk = "worldgenHost",
      Zk = "eventWalker",
      ak = "netEvent",
      qk = "envEvent",
      bk = "sharedTables",
      rk = "inputAction",
      Mk = "frameSends",
      jk = new Set([Zk, ak, qk, Mk, rk, bk]),
      Lk = "wasmMemory",
      zk = "meshHost";

    function hk(kk, ek) {
      kk.forEachWorkerOut(((Ck, Sk, Tk) => {
        if ((0, Xk.Ye)(Ck)) try {
          var wk;
          null === (wk = ek.worldgen) || void 0 === wk || wk.take(Ck, Tk)
        } catch (Gk) {
          kk.crash(fk, Gk)
        } else try {
          var ik;
          null === (ik = ek.mesh) || void 0 === ik || ik.take(Ck, Sk, Tk)
        } catch (Gk) {
          kk.crash(zk, Gk)
        }
      }))
    }
    const Dk = 1048576;

    function Ek(kk, ek) {
      let Ck = !1;
      const Xk = () => {
        Ck = !1, ek()
      };
      return () => {
        !Ck && kk.cursor >= Dk && (Ck = !0, queueMicrotask(Xk))
      }
    }
    const sk = new Set([Ak, yk, fk, zk]);

    function Ik(kk) {
      return jk.has(kk.site) ? kk.error instanceof WebAssembly.RuntimeError || (0, Sk.m)(kk.error) : !sk.has(kk.site) && kk.error instanceof Error
    }
    const tk = "events",
      Wk = [],
      Hk = "debugLog",
      vk = "terrainTextures",
      mk = "setShaderPack",
      Ok = "sunShadowTextures",
      gk = "joinWarm",
      Nk = new TextDecoder;

    function Bk(kk, ek) {
      const {
        site: Ck,
        error: Sk,
        header: Tk
      } = kk, wk = Tk ? (0, Xk.Te)(Tk.lastError) : "noFrame", ik = `CORE-${Ck===Ak?wk:Ck}`, Gk = null === Sk || void 0 === Sk ? "" : ` ${(0,Kk.h)(Sk)}`, Vk = {
        site: Ck,
        wasmBuild: ek.wasm,
        clientVersion: ek.client
      };
      return Tk && (Vk.status = String(Tk.status), Vk.lastError = wk, Vk.lastErrorCode = String(Tk.lastError), Vk.lastErrorDetail = String(Tk.lastErrorDetail), Vk.errorCount = String(Tk.errorCount), Vk.frameIndex = String(Tk.frameIndex), Vk.tickIndex = String(Tk.tickIndex)), {
        code: ik,
        message: `core ${Ck}, last error ${wk};${Gk}`,
        details: Vk
      }
    }
    class Fk {
      constructor(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = kk, this.memory = ek, this.handlers = Ck, this.webGpu = Xk, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: Wk,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Vk(kk, ek)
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
      framePaces(kk) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.N_(kk)
        } catch (ek) {
          return this.crash(ck, ek), !1
        }
      }
      renderMid(kk) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return Xk.pc.Refused;
        try {
          return this.core.oK(kk, this.rings.input.cursor)
        } catch (ek) {
          return this.crash(ck, ek), Xk.pc.Refused
        }
      }
      midRefusal(kk) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.Xkk) return xk;
        try {
          return this.core.Xkk(kk)
        } catch (ek) {
          return this.crash(ck, ek), xk
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(kk, ek) {
        var Ck;
        let Tk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: wk,
          net: ik,
          worker: Gk,
          cmd: Vk
        } = this.rings, Yk = ik.cursor, dk = ek && !this.drawsHeld;
        let uk = Xk.fb.Fatal;
        const Kk = wk.cursor,
          Qk = Gk.cursor,
          xk = Vk.cursor;
        let yk, Uk = null;
        const lk = this.handlers.onSends;
        try {
          const ek = (dk ? Xk.Bb.Draws : 0) | (Tk ? Xk.Bb.NetAll : 0) | (lk ? Xk.Bb.StopForSends : 0);
          uk = (0, Pk.h)((() => {
            let Ck = this.core.frame(kk, Kk, ik.cursor, Qk, ek, xk);
            for (; Ck === Xk.Vd && lk;) {
              var Sk;
              if (yk ??= null === (Sk = this.gameHost) || void 0 === Sk ? void 0 : Sk.takeFault(), void 0 === yk && !this.takeSends(lk)) return Xk.fb.Fatal;
              Ck = this.core.KK()
            }
            return Ck
          }))
        } catch (tk) {
          Uk = {
            error: tk
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, yk ??= null === (Ck = this.gameHost) || void 0 === Ck ? void 0 : Ck.takeFault();
        const pk = this.stopped || null !== Uk || void 0 !== yk;
        this.rings.reset(pk ? wk.cursor : Kk, pk ? Gk.cursor : Qk, pk ? Vk.cursor : xk);
        const nk = null === Uk && void 0 === yk,
          fk = nk && !this.stopped && uk === Xk.fb.Fatal && 0 === this.core.Z2(),
          qk = nk && !fk ? this.headerView() : null,
          bk = fk ? {
            ...null !== (rk = this.lastHeader) && void 0 !== rk ? rk : (0, Xk.hf)(new Uint32Array(Xk.Ib)),
            status: Xk.fb.Fatal,
            lastError: Xk.bb.CoreBusy,
            lastErrorDetail: 0
          } : null === qk ? null : (0, Xk.hf)(qk);
        var rk;
        null !== bk && (this.lastHeader = bk);
        const Mk = null !== bk && uk !== Xk.fb.Fatal,
          jk = Mk && null !== qk ? qk[Xk.Mb.NetInKept] : 0,
          Lk = Mk && jk <= Yk && jk % 4 === 0 ? jk : null;
        var zk, hk;
        null !== bk && null !== Lk && uk === Xk.fb.Errors && (null === (zk = (hk = this.handlers).onErrors) || void 0 === zk || zk.call(hk, bk));
        const Dk = null === Lk ? Wk : this.readEvents(Yk);
        if (ik.consume(Yk - (null !== Lk && void 0 !== Lk ? Lk : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== Lk && void 0 !== Lk ? Lk : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Uk) return this.crash(ck, void 0 === yk || yk instanceof Sk.d ? Uk.error : yk), !1;
        if (void 0 !== yk || null === bk) return this.crashOn(ck, yk), !1;
        if (fk) return this.crash(Ak, null), !1;
        const Ek = this.headerView()[Xk.Mb.FrameDraw];
        if (this.lastFrameKind = (0, Jk.c)(dk, Ek), uk === Xk.fb.Fatal) return this.crash(Ak, null), !1;
        if (null === Lk) return this.crash(Rk, `the core kept ${jk} of ${Yk} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const kk = this.frameEvents,
            ek = this.headerView();
          kk.ptr = ek[Xk.Mb.EventsPtr], kk.len = ek[Xk.Mb.EventsLen], kk.net = Dk, kk.kind = this.lastFrameKind;
          try {
            this.eventWalker(kk)
          } catch (tk) {
            return this.crashOn(Zk, tk), !1
          }
          return this.handEnvEvents()
        }
        for (const Xk of Dk) {
          if (this.stopped) return !1;
          try {
            var sk, Ik;
            null === (sk = (Ik = this.handlers).onNetEvent) || void 0 === sk || sk.call(Ik, Xk)
          } catch (tk) {
            return this.crashOn(ak, tk), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Tk of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var kk, ek;
            null === (kk = (ek = this.handlers).onReconnectGrace) || void 0 === kk || kk.call(ek, Tk)
          } catch (Sk) {
            return this.crashOn(ak, Sk), !1
          }
        }
        for (const Tk of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var Ck, Xk;
            null === (Ck = (Xk = this.handlers).onEnvEvent) || void 0 === Ck || Ck.call(Xk, Tk)
          } catch (Sk) {
            return this.crashOn(qk, Sk), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(kk) {
        this.eventWalker = kk
      }
      get afterWalkMs() {
        var kk;
        return null !== (kk = this.frameEvents.afterWalkMs) && void 0 !== kk ? kk : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: kk
        } = this.rings;
        try {
          const ek = this.unsentUiPrefs;
          ek && kk.writeRecord(Xk.Wb.UiPrefs, 0, ek.nametagCutDistance, 0, (0, Xk.jf)(ek)) && (this.unsentUiPrefs = null);
          const Ck = this.unsentEnvPrefs;
          Ck && kk.writeRecord(Xk.Wb.EnvPrefs, (0, Xk.Ue)(Ck), Ck.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const Sk = this.unsentLookPrefs;
          Sk && kk.writeRecord(Xk.Wb.Sensitivity, 0, Sk.mouse, Sk.touch, (0, Qk.h)(Sk.fovPercent)) && (this.unsentLookPrefs = null);
          let Tk = 0;
          for (const {
              aux: Xk,
              payload: wk
            }
            of this.unsentOptions) {
            if (!kk.writeOptions(Xk, wk)) {
              if (kk.cursor > 0) break;
              this.optionsDropped++
            }
            Tk++
          }
          Tk > 0 && this.unsentOptions.splice(0, Tk)
        } catch (ek) {
          return this.crash(Uk, ek), !1
        }
        return !0
      }
      setHoldDraws(kk) {
        this.drawsHeld = kk
      }
      setUiPrefs(kk) {
        this.unsentUiPrefs = {
          ...kk
        }
      }
      setEnvPrefs(kk) {
        this.unsentEnvPrefs = {
          ...kk
        }
      }
      setLookPrefs(kk) {
        this.unsentLookPrefs = {
          ...kk
        }
      }
      queueOptions(kk, ek) {
        return !this.isStopped && (ek.byteLength > Xk.Hc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: kk,
          payload: ek
        }), !0))
      }
      setChunkCap(kk) {
        return this.callCore("setChunkCap", null, (ek => ek.bkk(kk)))
      }
      shedMemory(kk) {
        const ek = this.callCore("shedMemory", null, (ek => ek.Hkk(kk)));
        return 0 === ek ? null : ek
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (kk => {
          kk.Kkk()
        }))
      }
      addDistanceInUse() {
        const kk = this.callCore("addDistanceInUse", null, (kk => kk.k_()));
        return 0 === kk ? null : kk
      }
      setChunkAddDistance(kk, ek) {
        return this.callCore("setChunkAddDistance", !1, (Ck => Ck.qkk(kk, ek)))
      }
      setGameHost(kk) {
        return this.callCore("setGameHost", !1, (ek => (ek.m_(kk), this.gameHost = kk, !0)))
      }
      setAntiCheatProbes(kk) {
        return this.callCore("setAntiCheatProbes", !1, (ek => ek.fkk(kk)))
      }
      setAmbientOcclusion(kk) {
        this.callCore("setAmbientOcclusion", void 0, (ek => {
          ek.nkk(kk)
        }))
      }
      setPoseLod(kk) {
        this.callCore("setPoseLod", void 0, (ek => {
          ek.Lkk(kk)
        }))
      }
      setReleaseHiddenDayNight(kk) {
        this.callCore("setReleaseHiddenDayNight", void 0, (ek => {
          ek.qN(kk)
        }))
      }
      setAmbient(kk) {
        this.callCore("setAmbient", void 0, (ek => {
          ek.VK(kk)
        }))
      }
      setDebugLog(kk, ek) {
        this.callCore(Hk, void 0, (Ck => {
          Ck.iK(kk, ek)
        }))
      }
      takeDebugLog(kk) {
        return this.callCore(Hk, [], (ek => ek.GK(kk)))
      }
      setTextureLayers(kk) {
        return this.callCore("setTextureLayers", !1, (ek => ek.tkk(kk)))
      }
      setBlockColours(kk) {
        let {
          blocks: ek,
          counts: Ck,
          values: Xk
        } = kk;
        return this.callCore("setBlockColours", !1, (kk => kk.dN(ek, Ck, Xk)))
      }
      terrainTextureNames() {
        return this.callCore(vk, [], (kk => kk.Fkk()))
      }
      setTerrainTextures(kk, ek, Ck, Xk) {
        return this.callCore(vk, !1, (Sk => Sk.Ikk(kk, Ck, ek, Xk)))
      }
      setShaderPack(kk, ek, Ck, Xk, Sk, Tk) {
        return this.callCore(mk, !1, (wk => {
          var ik, Gk;
          return null !== (ik = null === (Gk = wk.Dkk) || void 0 === Gk ? void 0 : Gk.call(wk, kk, ek, Ck, Xk, Sk, Tk)) && void 0 !== ik && ik
        }))
      }
      setShaderPackPreset(kk, ek) {
        return this.callCore(mk, !1, (Ck => {
          var Xk, Sk;
          return null !== (Xk = null === (Sk = Ck.uL) || void 0 === Sk ? void 0 : Sk.call(Ck, kk, ek)) && void 0 !== Xk && Xk
        }))
      }
      setShaderPackSeconds(kk) {
        return this.callCore(mk, !1, (ek => !!ek.Ekk && (ek.Ekk(kk), !0)))
      }
      warmBeforeJoin(kk, ek, Ck) {
        (0, dk.c)(ek, performance.now()), ek !== uk.c.Joined && ((0, Yk.o)(this.webGpu), (0, Yk.b)(this.webGpu)) || this.callCore(gk, void 0, (Xk => {
          var Sk;
          null === (Sk = Xk.E_) || void 0 === Sk || Sk.call(Xk, kk, ek, Ck)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(gk, null, (kk => {
          var ek, Ck;
          return null !== (ek = null === (Ck = kk.v_) || void 0 === Ck ? void 0 : Ck.call(kk)) && void 0 !== ek ? ek : null
        }))
      }
      takeJoinWarmCounts() {
        return this.callCore(gk, new Uint32Array, (kk => {
          var ek, Ck;
          return null !== (ek = null === (Ck = kk.Kx) || void 0 === Ck ? void 0 : Ck.call(kk)) && void 0 !== ek ? ek : new Uint32Array
        }))
      }
      takeHeldRows() {
        return this.callCore(yk, [], (kk => {
          var ek, Ck;
          return null !== (ek = null === (Ck = kk.gkk) || void 0 === Ck ? void 0 : Ck.call(kk)) && void 0 !== ek ? ek : []
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(Ok, null, (kk => {
          var ek, Ck;
          return null !== (ek = null === (Ck = kk.vkk) || void 0 === Ck ? void 0 : Ck.call(kk)) && void 0 !== ek ? ek : null
        }))
      }
      setSunShadowTexture(kk, ek, Ck, Xk, Sk) {
        this.callCore(Ok, void 0, (Tk => {
          var wk;
          null === (wk = Tk.skk) || void 0 === wk || wk.call(Tk, kk, ek, Ck, Xk, Sk)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(Ok, [], (kk => {
          var ek, Ck;
          return null !== (ek = null === (Ck = kk.Nkk) || void 0 === Ck ? void 0 : Ck.call(kk)) && void 0 !== ek ? ek : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(Ok, null, (kk => {
          var ek, Ck;
          return null !== (ek = null === (Ck = kk.mkk) || void 0 === Ck ? void 0 : Ck.call(kk)) && void 0 !== ek ? ek : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(yk, null, (kk => {
          var ek, Ck;
          return null !== (ek = null === (Ck = kk.Wkk) || void 0 === Ck ? void 0 : Ck.call(kk)) && void 0 !== ek ? ek : null
        }))
      }
      callCore(kk, ek, Ck) {
        if (this.stopped) return ek;
        try {
          return Ck(this.core)
        } catch (Xk) {
          return this.crash(kk, Xk), ek
        }
      }
      readEvents(kk) {
        this.netOffsets.length = 0;
        const ek = this.headerView(),
          Ck = ek[Xk.Mb.EventsPtr],
          Sk = ek[Xk.Mb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Sk) return Wk;
        const Tk = [],
          wk = this.memory().buffer;
        if (Ck % 4 !== 0 || Ck + Sk > wk.byteLength) return this.crash(tk, `events of ${Sk} bytes at ${Ck} outside ${wk.byteLength} bytes of memory`), Wk;
        const ik = new DataView(wk, Ck, Sk),
          Gk = this.rings.net,
          Vk = (ek, Ck) => ek + Ck <= kk ? Gk.copyWritten(ek, Ck) : null;
        let Yk = 0;
        for (; Yk < Sk;) {
          const kk = Yk + Xk.pb,
            ek = kk <= Sk ? ik.getUint32(Yk, !0) : -1,
            Gk = ek >>> 16;
          if (ek < 0 || Gk > Sk - kk) return this.crash(tk, `event record at ${Yk} overruns its ${Sk} bytes`), Wk;
          const Zk = 65535 & ek,
            ak = ek => ik.getUint32(kk + 4 * ek, !0);
          if (Zk === Xk.sb.RawMessage) {
            const kk = Gk >= Xk.rd.BYTES ? 65535 & ak(1) : -1,
              ek = kk === Xk.rd.STRING_TYPE,
              Ck = Gk === (ek ? Xk.rd.STRING_TYPE_BYTES : Xk.rd.BYTES) ? Vk(ak(2), ak(3)) : null,
              Sk = ek && Ck ? Vk(ak(4), ak(5)) : null;
            if (!Ck || ek && !Sk) return this.crash(tk, `RawMessage at ${Yk} of ${Gk} bytes names bytes outside net-in`), Wk;
            this.netOffsets.push(Yk), Tk.push({
              type: "message",
              conn: ak(0),
              Qw: kk,
              payloadKind: ak(1) >>> 16,
              payload: Ck,
              stringType: Sk ? Nk.decode(Sk) : null
            })
          } else if (Zk === Xk.sb.CoreErrors) {
            var dk, uk;
            const kk = Gk >= 4 ? ak(0) : -1;
            if (kk < 0 || kk > Xk.$.PAIRS_MAX || Gk !== 4 * (Xk.$.FIXED_WORDS + Xk.$.PAIR_WORDS * kk)) return this.crash(tk, `CoreErrors at ${Yk} of ${Gk} bytes`), Wk;
            const ek = [];
            for (let Ck = 0; Ck < kk; Ck++) ek.push({
              code: ak(1 + 2 * Ck),
              detail: ak(2 + 2 * Ck)
            });
            null === (dk = (uk = this.handlers).onCoreErrors) || void 0 === dk || dk.call(uk, ek, ak(1 + 2 * kk))
          } else if (Zk === Xk.sb.RenderReload) {
            var Kk, Qk;
            if (Gk !== Xk.Cd.BYTES) return this.crash(tk, `RenderReload at ${Yk} of ${Gk} bytes`), Wk;
            null === (Kk = (Qk = this.handlers).onRenderReload) || void 0 === Kk || Kk.call(Qk, ak(0), ak(1), ak(2))
          } else if (Zk === Xk.sb.JoinPreloadEnded) {
            var Jk, Pk;
            if (Gk !== Xk.bc.BYTES) return this.crash(tk, `JoinPreloadEnded at ${Yk} of ${Gk} bytes`), Wk;
            null === (Jk = (Pk = this.handlers).onJoinPreloadEnded) || void 0 === Jk || Jk.call(Pk, {
              chunks: ak(Xk.bc.CHUNKS),
              bytes: ak(Xk.bc.BYTES_HELD),
              asked: ak(Xk.bc.ASKED),
              replaced: ak(Xk.bc.REPLACED),
              dropped: ak(Xk.bc.DROPPED)
            })
          } else if (Zk === Xk.sb.Images) {
            var xk, ck;
            null === (xk = (ck = this.handlers).onImages) || void 0 === xk || xk.call(ck, new Uint8Array(wk.slice(Ck + kk, Ck + kk + Gk)))
          } else if (Zk === Xk.sb.ModelRequests)
            for (let Ck = 0; Ck < Gk >>> 2; Ck++) {
              var Ak, yk;
              null === (Ak = (yk = this.handlers).onModelRequest) || void 0 === Ak || Ak.call(yk, ak(Ck))
            } else if (Zk === Xk.sb.ModelTaken) {
              var Uk, Rk;
              if (Gk < 4) return this.crash(tk, `ModelTaken at ${Yk} of ${Gk} bytes`), Wk;
              const kk = new Uint32Array((Gk >>> 2) - 1);
              for (let ek = 0; ek < kk.length; ek++) kk[ek] = ak(1 + ek);
              null === (Uk = (Rk = this.handlers).onModelTaken) || void 0 === Uk || Uk.call(Rk, ak(0), kk)
            } else if (Zk === Xk.sb.TerrainTexturesWanted) {
            var lk, pk;
            if (0 !== Gk) return this.crash(tk, `TerrainTexturesWanted at ${Yk} of ${Gk} bytes`), Wk;
            null === (lk = (pk = this.handlers).onTerrainTexturesWanted) || void 0 === lk || lk.call(pk)
          } else if (Zk === Xk.sb.KeepAliveDue) {
            var nk, fk;
            if (Gk > Xk.cc) return this.crash(tk, `KeepAliveDue at ${Yk} of ${Gk} bytes`), Wk;
            null === (nk = (fk = this.handlers).onKeepAlive) || void 0 === nk || nk.call(fk, new Uint8Array(wk, Ck + kk, Gk).slice())
          } else if (Zk === Xk.sb.ConnectionState) {
            if (Gk !== Xk.R) return this.crash(tk, `ConnectionState at ${Yk} of ${Gk} bytes`), Wk;
            this.netOffsets.push(Yk), Tk.push({
              type: "connection",
              conn: ak(0),
              phase: ak(1),
              code: 0 | ak(2)
            })
          } else if (Zk === Xk.sb.EnvLighting || Zk === Xk.sb.SkyImages) {
            if (Gk !== (Zk === Xk.sb.EnvLighting ? Xk.lb : Xk.be)) return this.crash(tk, `event ${Zk} at ${Yk} of ${Gk} bytes`), Wk;
            this.envEvents.push({
              kind: Zk,
              payload: new Uint8Array(wk.slice(Ck + kk, Ck + kk + Gk))
            })
          } else if (Zk === Xk.sb.ReconnectGrace) {
            if (Gk !== Xk._c) return this.crash(tk, `ReconnectGrace at ${Yk} of ${Gk} bytes`), Wk;
            const kk = ak(2);
            this.graceEvents.push({
              conn: ak(0),
              graceMs: ak(1),
              sessionBased: 0 !== (kk & Xk.sd.SessionBased),
              replayOffer: 0 !== (kk & Xk.sd.ReplayOffer)
            })
          }
          Yk = kk + (0, Xk.ff)(Gk)
        }
        return Tk
      }
      takeSends(kk) {
        this.atSendsStop = !0;
        try {
          kk()
        } catch (ek) {
          this.crashOn(Mk, ek)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(kk) {
        this.forEachOut(pk, "net-out", Xk.Mb.NetOutPtr, Xk.Mb.NetOutLen, Xk.zc, 0, ((ek, Ck, Sk, Tk) => {
          const wk = (0, Xk.$e)(Ck);
          wk === Xk.Cc.Frame ? kk((0, Xk._e)(Ck), Sk) : this.crash(pk, `net-out record at ${Tk} is kind ${wk}, not a frame`)
        }))
      }
      forEachWorkerOut(kk) {
        this.forEachOut(nk, "worker-out", Xk.Mb.WorkerOutPtr, Xk.Mb.WorkerOutLen, Xk.xe, 4, ((ek, Ck, Sk, Tk) => {
          const wk = 255 & ek,
            ik = wk === Xk.Oe.Init ? this.initOf(Sk, Tk) : Sk;
          null !== ik && kk(wk, ek >>> 8 & 16777215, ik)
        }))
      }
      initOf(kk, ek) {
        const Ck = this.memory().buffer;
        if (kk.byteLength !== Xk.Qb) return this.crash(nk, `worker-out Init record at ${ek} is ${kk.byteLength} bytes, not a view`), null;
        const Sk = new DataView(kk.buffer, kk.byteOffset, Xk.Qb),
          Tk = Sk.getUint32(0, !0),
          wk = Sk.getUint32(4, !0);
        return Tk + wk > Ck.byteLength ? (this.crash(nk, `worker-out Init record at ${ek} names ${wk} bytes at ${Tk} outside ${Ck.byteLength} bytes of memory`), null) : new Uint8Array(Ck, Tk, wk)
      }
      forEachOut(kk, ek, Ck, Sk, Tk, wk, ik) {
        if (!this.headerReadable()) return;
        const Gk = this.headerView(),
          Vk = Gk[Ck],
          Yk = Gk[Sk];
        if (0 === Yk) return;
        const dk = this.memory().buffer;
        if (Vk % 4 !== 0 || Vk + Yk > dk.byteLength) return void this.crash(kk, `${ek} of ${Yk} bytes at ${Vk} outside ${dk.byteLength} bytes of memory`);
        const uk = new DataView(dk, Vk, Yk);
        let Kk = 0;
        for (; Kk < Yk;) {
          const Ck = Kk + Tk,
            Sk = Ck <= Yk ? uk.getUint32(Kk + wk, !0) : -1;
          if (Sk < 0 || Sk > Yk - Ck) return void this.crash(kk, `${ek} record at ${Kk} overruns its ${Yk} bytes`);
          if (ik(uk.getUint32(Kk, !0), uk.getUint32(Kk + 4, !0), new Uint8Array(dk, Vk + Ck, Sk), Kk), this.stopped) return;
          Kk = Ck + (0, Xk.ff)(Sk)
        }
      }
      forEachEvent(kk) {
        if (this.stopped || null === this.lastHeader) return;
        const ek = this.headerView(),
          Ck = ek[Xk.Mb.EventsPtr],
          Sk = ek[Xk.Mb.EventsLen];
        if (0 === Sk) return;
        const Tk = this.memory().buffer;
        if (Ck % 4 !== 0 || Ck + Sk > Tk.byteLength) return void this.crash(tk, `events of ${Sk} bytes at ${Ck} outside ${Tk.byteLength} bytes of memory`);
        const wk = new DataView(Tk, Ck, Sk);
        let ik = 0;
        for (; ik < Sk;) {
          const ek = ik + Xk.pb,
            Ck = ek <= Sk ? wk.getUint32(ik, !0) : -1,
            Tk = Ck >>> 16;
          if (Ck < 0 || Tk > Sk - ek) return void this.crash(tk, `event record at ${ik} overruns its ${Sk} bytes`);
          kk(65535 & Ck, wk, ek, Tk), ik = ek + (0, Xk.ff)(Tk)
        }
      }
      crashOn(kk, ek) {
        ek instanceof Sk.d ? this.crash(tk, ek.message) : this.crash(kk, ek)
      }
      retire() {
        this.stopped = !0
      }
      crash(kk, ek) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: kk,
          error: ek,
          header: this.lastHeader
        }))
      }
      headerWord(kk) {
        return this.headerReadable() ? this.headerView()[kk] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(kk) {
        const ek = this.loadCountWords();
        return null !== ek && (kk.chunksReceived = ek[Xk.mc.ChunksReceived], kk.chunksCancelled = this.headerView()[Xk.Mb.ChunksCancelled], kk.chunksStored = ek[Xk.mc.ChunksStored], kk.jobsSent = ek[Xk.mc.JobsSent], kk.jobsDone = ek[Xk.mc.JobsDone], kk.jobsInFlight = ek[Xk.mc.JobsInFlight], kk.workersLive = ek[Xk.mc.WorkersLive], kk.workersRetired = ek[Xk.mc.WorkersRetired], !0)
      }
      readWorldgenCounts(kk) {
        const ek = this.loadCountWords();
        return null !== ek && (kk.results = ek[Xk.mc.WorldgenResults], kk.workerMs = ek[Xk.mc.WorldgenWorkerMs], kk.od = ek[Xk.mc.WorldgenKept], kk.replaced = ek[Xk.mc.WorldgenReplaced], !0)
      }
      readFillCounts(kk) {
        const ek = this.loadCountWords();
        return null !== ek && (kk.chunksWanted = ek[Xk.mc.ChunksWanted], kk.jobsOpen = ek[Xk.mc.JobsInFlight] + ek[Xk.mc.JobsQueued], kk.jobsDone = ek[Xk.mc.JobsDone], !0)
      }
      readFirstViewChunks() {
        const kk = this.loadCountWords();
        return null === kk ? null : {
          received: kk[Xk.mc.ChunksReceived],
          ik: this.headerView()[Xk.Mb.ChunksCancelled],
          stored: kk[Xk.mc.ChunksStored],
          generated: kk[Xk.mc.WorldgenResults],
          requestsWaiting: kk[Xk.mc.RequestsWaiting],
          oldestRequestMs: kk[Xk.mc.OldestRequestMs]
        }
      }
      readViewQueuedPrograms() {
        var kk, ek;
        const Ck = null !== (kk = null === (ek = this.loadCountWords()) || void 0 === ek ? void 0 : ek[Xk.mc.ViewQueuedPrograms]) && void 0 !== kk ? kk : 0;
        return 0 === Ck ? null : Ck - 1
      }
      readFirstViewWait(kk, ek) {
        const Ck = this.loadCountWords();
        return null === Ck ? null : [Ck[Xk.mc.FirstViewLinkMs], Ck[Xk.mc.FirstViewTerrainMs], Ck[Xk.mc.FirstViewHeldMs], Ck[Xk.mc.FirstViewOtherMs], Ck[Xk.mc.FirstViewGaps], Ck[Xk.mc.FirstViewGapMs], kk, ek]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const kk = this.core.wK();
        if (0 === kk) return null;
        const ek = this.memory().buffer;
        return ek !== this.loadCountsBuffer && (this.loadCountsBuffer = ek, this.loadCounts = new Uint32Array(ek, kk, Xk.fc)), this.loadCounts
      }
      headerView() {
        const kk = this.memory().buffer;
        return kk !== this.headerBuffer && (this.headerBuffer = kk, this.header = new Uint32Array(kk, this.core.Z2(), Xk.Ib)), this.header
      }
    }
  },
  42571: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk,
      f: () => dk
    });
    var Xk = Ck(1635),
      Sk = Ck(6489),
      Tk = Ck(42573);
    const wk = ["warm_cut", "warm_compiling", "warm_done", "warm_uncounted"];
    let ik = null,
      Gk = null,
      Vk = !1;

    function Yk(kk, ek) {
      kk !== Tk.c.Joined ? (ik ??= ek, Vk ||= null !== Gk) : Gk = ek
    }

    function dk(kk) {
      const ek = kk.webGpu ? (0, Sk.j)() : null;
      if (null === ek || null === ik || null === Gk) return;
      const Ck = Gk - ik;
      (0, Xk.K)(Vk ? [{
        value: "warm_rejoined",
        amount: Ck
      }] : function(kk, ek, Ck) {
        if (!kk) return [{
          value: "warm_app",
          amount: Ck
        }];
        if (0 === ek.length) return [{
          value: "warm_unstarted",
          amount: Ck
        }];
        const [Xk, Sk, Tk, ik] = ek, Gk = wk[Xk];
        if ("warm_uncounted" === Gk) return [{
          value: Gk,
          amount: Ck
        }];
        return [{
          value: Gk,
          amount: Ck
        }, {
          value: "warm_built",
          amount: Sk
        }, {
          value: "warm_view_ready",
          amount: ik
        }, {
          value: "warm_view_left",
          amount: Tk - ik
        }]
      }("early" === ek, kk.takeJoinWarmCounts(), Ck))
    }
  },
  42573: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = {
      Home: 0,
      Play: 1,
      Joined: 2
    }
  },
  42579: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      h: () => Tk
    });
    var Xk = Ck(8340);
    let Sk = null;

    function Tk(kk) {
      Sk = {
        scanned: !1
      };
      try {
        return kk()
      } finally {
        Sk = null
      }
    }

    function wk() {
      const kk = Sk;
      if (null === kk) return (0, Xk.b)();
      const ek = (0, Xk.b)(!kk.scanned);
      return kk.scanned = !0, ek
    }
  },
  42721: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk
    });
    const Xk = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  42654: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Vk,
      f: () => wk,
      j: () => ik,
      n: () => Tk
    });
    var Xk = Ck(6484),
      Sk = Ck(6481);

    function Tk(kk) {
      return null !== kk && void 0 !== kk && kk.sunShadow ? "all" : null !== kk && void 0 !== kk && kk.airShadow ? "air" : "none"
    }

    function wk(kk, ek) {
      if (void 0 === kk.builtIn) return function(kk, ek) {
        const Ck = kk.filter((kk => (0, Xk.r)([kk], ek))),
          Sk = kk => Ck.some((ek => ek[kk]));
        return {
          sceneDepth: Sk("sceneDepth"),
          sunShadow: Sk("sunShadow"),
          airShadow: Sk("airShadow")
        }
      }(kk.variants, ek);
      return {
        sceneDepth: (0, Sk.g)(ek) && Sk.c[kk.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function ik(kk, ek) {
      return ek && function(kk) {
        return Gk.test(kk)
      }(kk) ? `${kk}_spot` : kk
    }
    const Gk = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function Vk(kk) {
      if (void 0 === kk.builtIn) return "compiled";
      const ek = kk.plantless ? "builtin_plantless" : "builtin",
        Ck = (0, Sk.f)(kk.builtIn);
      return 0 === Ck ? ek : `${ek}_levers${Ck}`
    }
  },
  42258: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      f: () => Tk,
      h: () => Vk
    });
    var Xk = Ck(6);
    const Sk = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Tk(kk) {
      if (kk instanceof WebAssembly.RuntimeError) return !0;
      const ek = kk instanceof Error ? kk.stack : void 0;
      return "string" === typeof ek && Sk.test(ek)
    }
    const wk = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function ik(kk) {
      var ek;
      let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(kk instanceof Error) || !wk.test(kk.message)) return {};
      if (!("detached" in Ck)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Xk._)(null === (ek = (0, Xk.O)(Ck, "detached")) || void 0 === ek ? void 0 : ek.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Gk = 500;

    function Vk(kk) {
      let ek = "[object Object]";
      try {
        ek = String(kk)
      } catch {}
      if ("[object Object]" !== ek) return ek;
      try {
        var Ck, Xk;
        return null !== (Ck = null === (Xk = JSON.stringify(kk)) || void 0 === Xk ? void 0 : Xk.slice(0, Gk)) && void 0 !== Ck ? Ck : ek
      } catch {
        return ek
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);