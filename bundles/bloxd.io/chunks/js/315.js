export const id = 315;
export const ids = [315];
export const modules = {
  41422: (kk, Rk, jk) => {
    function rk(kk, Rk, jk) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, Rk).getContext("2d", jk);
      const rk = document.createElement("canvas");
      return rk.width = kk, rk.height = Rk, rk.getContext("2d", jk)
    }

    function Yk(kk, Rk) {
      return kk.getContext("2d", Rk)
    }
    jk.d(Rk, {
      c: () => Yk,
      e: () => rk
    })
  },
  41685: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk
    });
    const rk = 1 << 20,
      Yk = 1 << 21,
      Qk = 1024,
      wk = 2048;

    function Tk(kk, Rk, jk) {
      const Tk = kk + rk,
        ck = Rk + Qk,
        yk = jk + rk;
      return Tk < 0 || Tk >= Yk || yk < 0 || yk >= Yk || ck < 0 || ck >= wk ? -1 : (Tk * Yk + yk) * wk + ck
    }
  },
  41676: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      h: () => wk,
      j: () => Yk,
      n: () => Qk,
      r: () => Uk,
      u: () => yk,
      x: () => ck,
      y: () => Tk
    });
    jk(5722);
    jk(41685);

    function rk(kk) {}

    function Yk(kk) {}

    function Qk(kk) {}

    function wk(kk) {}

    function Tk(kk) {}

    function ck(kk, Rk, jk) {}

    function yk(kk) {}

    function Uk(kk) {}
  },
  41668: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => lk,
      g: () => Dk,
      j: () => Ok,
      m: () => Fk,
      p: () => gk,
      r: () => tk,
      v: () => Xk,
      x: () => dk,
      B: () => Bk,
      E: () => Ik,
      G: () => zk,
      J: () => uk,
      M: () => nk,
      O: () => fk,
      S: () => Wk,
      W: () => xk,
      Z: () => Nk
    });
    var rk = jk(7800),
      Yk = jk(41673),
      Qk = (jk(41676), jk(12));
    class wk {
      constructor(kk, Rk) {
        this.memory = kk, this.access = Rk, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Qk.j(0), this.f32 = new Qk.f(0), this.u8 = new Qk.c(0), this.dataView = new Qk.i(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Qk.L)(this.memory()), this.u32 = new Qk.j(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Qk.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Qk.c(this.buffer, this.ptr, this.capacity), this.dataView = new Qk.i(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, Qk.L)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(kk) {
        return !!this.fits(kk) || (this.dropped++, !1)
      }
      fits(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const jk = Rk + kk;
        return jk <= this.capacity || jk <= rk.Ic && 0 !== this.access.reserve(jk) && (this.refresh(), jk <= this.capacity)
      }
      consume(kk) {
        const Rk = this.cursor - kk;
        Rk > 0 && kk > 0 && (this.ensureViews(), this.u8.copyWithin(0, kk, this.cursor)), this.cursor = Rk > 0 ? Rk : 0
      }
      writeRecord(kk, Rk, jk, Yk, Qk) {
        if (!this.room(rk.ob)) return !1;
        const wk = this.cursor >>> 2;
        return this.u32[wk] = 65535 & kk | (65535 & Rk) << 16, this.f32[wk + 1] = jk, this.f32[wk + 2] = Yk, this.u32[wk + 3] = Qk >>> 0, this.cursor += rk.ob, !0
      }
      writeOptions(kk, Rk) {
        const jk = Rk.byteLength,
          Yk = rk.ob + (0, rk.te)(jk);
        if (!this.fits(Yk)) return !1;
        const Qk = this.cursor,
          wk = Qk >>> 2;
        this.u32[wk] = rk.sb.Options, this.u32[wk + 1] = jk, this.u32[wk + 2] = 0, this.u32[wk + 3] = kk >>> 0;
        const Tk = Qk + rk.ob;
        return this.u8.set(Rk, Tk), this.u8.fill(0, Tk + jk, Qk + Yk), this.cursor += Yk, !0
      }
      writeWorkerRecord(kk, Rk, jk, Yk, Qk, wk) {
        const Tk = wk.byteLength,
          ck = rk.Kd + (0, rk.te)(Tk);
        if (Tk > rk.Hd) return this.dropped++, !1;
        if (!this.room(ck)) return !1;
        const yk = this.cursor,
          Uk = yk >>> 2;
        this.u32[Uk] = kk >>> 0, this.u32[Uk + 1] = 65535 & Rk | (65535 & jk) << 16, this.u32[Uk + 2] = Yk >>> 0, this.u32[Uk + 3] = Qk >>> 0, this.u32[Uk + 4] = Tk;
        const Ak = yk + rk.Kd;
        return this.u8.set(wk, Ak), this.u8.fill(0, Ak + Tk, yk + ck), this.cursor += ck, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(kk, Rk) {
        return this.writeNet(rk.Zb.Frame, kk, Rk)
      }
      writeOpen(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(rk.Zb.Open, kk, ck(Rk))
      }
      writeClose(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(rk.Zb.Close, kk, ck(Rk))
      }
      writeNet(kk, Rk, jk) {
        const Yk = jk.byteLength,
          Qk = rk.Xb + (0, rk.te)(Yk);
        if (Yk > rk.Sb) return this.dropped++, !1;
        if (!this.room(Qk)) return !1;
        const wk = this.cursor;
        this.u32[wk >>> 2] = Yk, this.u32[1 + (wk >>> 2)] = (0, rk.ne)(kk, Rk);
        const Tk = wk + rk.Xb;
        return this.u8.set(jk, Tk), this.u8.fill(0, Tk + Yk, wk + Qk), this.cursor += Qk, !0
      }
      HA(kk, Rk, jk) {
        const Yk = rk.n + (0, rk.te)(jk);
        if (!this.room(Yk)) return -1;
        const Qk = this.cursor;
        this.u32[Qk >>> 2] = 65535 & kk | (65535 & Rk) << 16, this.u32[1 + (Qk >>> 2)] = jk;
        const wk = Qk + rk.n;
        return this.u8.fill(0, wk, Qk + Yk), this.cursor += Yk, wk
      }
      growForCmd(kk) {
        return this.fits(rk.n + (0, rk.te)(kk), 0)
      }
      writeCmd(kk, Rk, jk) {
        const rk = this.HA(kk, Rk, jk.byteLength);
        return !(rk < 0) && (this.u8.set(jk, rk), !0)
      }
      copyWritten(kk, Rk) {
        return this.ensureViews(), this.u8.slice(kk, kk + Rk)
      }
    }
    const Tk = new Qk.c(0);

    function ck(kk) {
      if (0 === kk) return Tk;
      const Rk = new Qk.c(rk.Ub);
      for (let jk = 0; jk < rk.Ub; jk++) Rk[jk] = kk >>> 8 * jk & 255;
      return Rk
    }
    class yk {
      constructor(kk, Rk) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new wk(Rk, {
          ptr: () => kk.iC(),
          capacity: () => kk.tkk(),
          reserve: Rk => kk.wRk(Rk)
        }), this.net = new wk(Rk, {
          ptr: () => kk.Pkk(),
          capacity: () => kk.ukk(),
          reserve: Rk => kk.cRk(Rk)
        }), this.worker = new wk(Rk, {
          ptr: () => kk.JRk(),
          capacity: () => kk.xRk(),
          reserve: Rk => kk.yRk(Rk)
        }), this.cmd = new wk(Rk, {
          ptr: () => kk.Gkk(),
          capacity: () => kk.Ckk(),
          reserve: Rk => kk.Ekk(Rk)
        })
      }
      reset(kk, Rk, jk) {
        this.input.consume(kk), this.worker.consume(Rk), this.cmd.consume(jk)
      }
    }
    var Uk = jk(5941),
      Ak = jk(41354),
      Ck = jk(4290),
      Ek = jk(7795),
      Gk = jk(41693);
    const Lk = 1 << 24,
      Dk = "coreFrame",
      bk = "fatalStatus",
      Bk = "otherCall",
      Ik = "coreRings",
      dk = "netIn",
      lk = "abi",
      Sk = "netOut",
      qk = "workerOut",
      nk = "worldgenHost",
      Kk = "eventWalker",
      ak = "netEvent",
      pk = "envEvent",
      zk = "sharedTables",
      Fk = "inputAction",
      Hk = "frameSends",
      Zk = new Set([Kk, ak, pk, Hk, Fk, zk]),
      tk = "wasmMemory",
      Xk = "meshHost";

    function xk(kk, Rk) {
      kk.forEachWorkerOut(((jk, Yk, Qk) => {
        if ((0, rk.fe)(jk)) try {
          var wk;
          null === (wk = Rk.worldgen) || void 0 === wk || wk.take(jk, Qk)
        } catch (ck) {
          kk.crash(nk, ck)
        } else try {
          var Tk;
          null === (Tk = Rk.mesh) || void 0 === Tk || Tk.take(jk, Yk, Qk)
        } catch (ck) {
          kk.crash(Xk, ck)
        }
      }))
    }
    const Jk = 1048576;

    function Nk(kk, Rk) {
      let jk = !1;
      const rk = () => {
        jk = !1, Rk()
      };
      return () => {
        !jk && kk.cursor >= Jk && (jk = !0, queueMicrotask(rk))
      }
    }
    const vk = new Set([bk, Bk, nk, Xk]);

    function fk(kk) {
      return Zk.has(kk.site) ? kk.error instanceof WebAssembly.RuntimeError || (0, Yk.m)(kk.error) : !vk.has(kk.site) && kk.error instanceof Error
    }
    const ik = "events",
      Vk = [],
      sk = "debugLog",
      uk = "terrainTextures",
      Pk = "setShaderPack",
      mk = "sunShadowTextures",
      hk = "joinWarm",
      gk = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      ek = new TextDecoder;

    function Wk(kk, Rk) {
      const {
        site: jk,
        error: Yk,
        header: Qk
      } = kk, wk = Qk ? (0, rk.be)(Qk.lastError) : "noFrame", Tk = `CORE-${jk===bk?wk:jk}`, ck = null === Yk || void 0 === Yk ? "" : ` ${(0,Ak.k)(Yk)}`, yk = {
        site: jk,
        wasmBuild: Rk.wasm,
        clientVersion: Rk.client
      };
      return Qk && (yk.status = String(Qk.status), yk.lastError = wk, yk.lastErrorCode = String(Qk.lastError), yk.lastErrorDetail = String(Qk.lastErrorDetail), yk.errorCount = String(Qk.errorCount), yk.frameIndex = String(Qk.frameIndex), yk.tickIndex = String(Qk.tickIndex)), {
        code: Tk,
        message: `core ${jk}, last error ${wk};${ck}`,
        details: yk
      }
    }
    class Ok {
      constructor(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = kk, this.memory = Rk, this.handlers = jk, this.webGpu = rk, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: Vk,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new yk(kk, Rk)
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
          return this.core.Hkk(kk)
        } catch (Rk) {
          return this.crash(Dk, Rk), !1
        }
      }
      renderMid(kk) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return rk.Jb.Refused;
        try {
          return this.core.hC(kk, this.rings.input.cursor)
        } catch (Rk) {
          return this.crash(Dk, Rk), rk.Jb.Refused
        }
      }
      midRefusal(kk) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.skk) return Lk;
        try {
          return this.core.skk(kk)
        } catch (Rk) {
          return this.crash(Dk, Rk), Lk
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(kk, Rk) {
        var jk;
        let Qk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: wk,
          net: Tk,
          worker: ck,
          cmd: yk
        } = this.rings, Uk = Tk.cursor, Ak = Rk && !this.drawsHeld;
        let Ck = rk.E.Fatal;
        const Lk = wk.cursor,
          Bk = ck.cursor,
          Ik = yk.cursor;
        let lk, Sk = null;
        const qk = this.handlers.onSends;
        try {
          const Rk = (Ak ? rk.X.Draws : 0) | (Qk ? rk.X.NetAll : 0) | (qk ? rk.X.StopForSends : 0);
          Ck = (0, Gk.f)((() => {
            let jk = this.core.frame(kk, Lk, Tk.cursor, Bk, Rk, Ik);
            for (; jk === rk.ld && qk;) {
              var Yk;
              if (lk ??= null === (Yk = this.gameHost) || void 0 === Yk ? void 0 : Yk.takeFault(), void 0 === lk && !this.takeSends(qk)) return rk.E.Fatal;
              jk = this.core.rE()
            }
            return jk
          }))
        } catch (uk) {
          Sk = {
            error: uk
          }
        }
        this.coreReturnedMs = performance.now(), lk ??= null === (jk = this.gameHost) || void 0 === jk ? void 0 : jk.takeFault();
        const nk = this.stopped || null !== Sk || void 0 !== lk;
        this.rings.reset(nk ? wk.cursor : Lk, nk ? ck.cursor : Bk, nk ? yk.cursor : Ik);
        const pk = null === Sk && void 0 === lk,
          zk = pk && !this.stopped && Ck === rk.E.Fatal && 0 === this.core.bL(),
          Fk = pk && !zk ? this.headerView() : null,
          Hk = zk ? {
            ...null !== (Zk = this.lastHeader) && void 0 !== Zk ? Zk : (0, rk.ue)(new Uint32Array(rk.bb)),
            status: rk.E.Fatal,
            lastError: rk.D.CoreBusy,
            lastErrorDetail: 0
          } : null === Fk ? null : (0, rk.ue)(Fk);
        var Zk;
        null !== Hk && (this.lastHeader = Hk);
        const tk = null !== Hk && Ck !== rk.E.Fatal,
          Xk = tk && null !== Fk ? Fk[rk.fb.NetInKept] : 0,
          xk = tk && Xk <= Uk && Xk % 4 === 0 ? Xk : null;
        var Jk, Nk;
        null !== Hk && null !== xk && Ck === rk.E.Errors && (null === (Jk = (Nk = this.handlers).onErrors) || void 0 === Jk || Jk.call(Nk, Hk));
        const vk = null === xk ? Vk : this.readEvents(Uk);
        if (Tk.consume(Uk - (null !== xk && void 0 !== xk ? xk : 0)), this.netKept = null !== xk && void 0 !== xk ? xk : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Sk) return this.crash(Dk, void 0 === lk || lk instanceof Yk.e ? Sk.error : lk), !1;
        if (void 0 !== lk || null === Hk) return this.crashOn(Dk, lk), !1;
        if (zk) return this.crash(bk, null), !1;
        const fk = this.headerView()[rk.fb.FrameDraw];
        if (this.lastFrameKind = (0, Ek.c)(Ak, fk), Ck === rk.E.Fatal) return this.crash(bk, null), !1;
        if (null === xk) return this.crash(dk, `the core kept ${Xk} of ${Uk} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const kk = this.frameEvents,
            Rk = this.headerView();
          kk.ptr = Rk[rk.fb.EventsPtr], kk.len = Rk[rk.fb.EventsLen], kk.net = vk, kk.kind = this.lastFrameKind;
          try {
            this.eventWalker(kk)
          } catch (uk) {
            return this.crashOn(Kk, uk), !1
          }
          return this.handEnvEvents()
        }
        for (const rk of vk) {
          if (this.stopped) return !1;
          try {
            var ik, sk;
            null === (ik = (sk = this.handlers).onNetEvent) || void 0 === ik || ik.call(sk, rk)
          } catch (uk) {
            return this.crashOn(ak, uk), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Qk of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var kk, Rk;
            null === (kk = (Rk = this.handlers).onReconnectGrace) || void 0 === kk || kk.call(Rk, Qk)
          } catch (Yk) {
            return this.crashOn(ak, Yk), !1
          }
        }
        for (const Qk of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var jk, rk;
            null === (jk = (rk = this.handlers).onEnvEvent) || void 0 === jk || jk.call(rk, Qk)
          } catch (Yk) {
            return this.crashOn(pk, Yk), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(kk) {
        this.eventWalker = kk
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: kk
        } = this.rings;
        try {
          const Rk = this.unsentUiPrefs;
          Rk && kk.writeRecord(rk.sb.UiPrefs, 0, Rk.nametagCutDistance, 0, (0, rk.we)(Rk)) && (this.unsentUiPrefs = null);
          const jk = this.unsentEnvPrefs;
          jk && kk.writeRecord(rk.sb.EnvPrefs, (0, rk.ce)(jk), jk.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const Yk = this.unsentLookPrefs;
          Yk && kk.writeRecord(rk.sb.Sensitivity, 0, Yk.mouse, Yk.touch, (0, Ck.g)(Yk.fovPercent)) && (this.unsentLookPrefs = null);
          let Qk = 0;
          for (const {
              aux: rk,
              payload: wk
            }
            of this.unsentOptions) {
            if (!kk.writeOptions(rk, wk)) {
              if (kk.cursor > 0) break;
              this.optionsDropped++
            }
            Qk++
          }
          Qk > 0 && this.unsentOptions.splice(0, Qk)
        } catch (Rk) {
          return this.crash(Ik, Rk), !1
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
      queueOptions(kk, Rk) {
        return !this.isStopped && (Rk.byteLength > rk.ec.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: kk,
          payload: Rk
        }), !0))
      }
      setChunkCap(kk) {
        return this.callCore("setChunkCap", null, (Rk => Rk.BRk(kk)))
      }
      shedMemory(kk) {
        const Rk = this.callCore("shedMemory", null, (Rk => Rk.FRk(kk)));
        return 0 === Rk ? null : Rk
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (kk => {
          kk.kRk()
        }))
      }
      addDistanceInUse() {
        const kk = this.callCore("addDistanceInUse", null, (kk => kk.Qkk()));
        return 0 === kk ? null : kk
      }
      setChunkAddDistance(kk, Rk) {
        return this.callCore("setChunkAddDistance", !1, (jk => jk.bRk(kk, Rk)))
      }
      setGameHost(kk) {
        return this.callCore("setGameHost", !1, (Rk => (Rk.Fkk(kk), this.gameHost = kk, !0)))
      }
      setAntiCheatProbes(kk) {
        return this.callCore("setAntiCheatProbes", !1, (Rk => Rk.LRk(kk)))
      }
      setAmbientOcclusion(kk) {
        this.callCore("setAmbientOcclusion", void 0, (Rk => {
          Rk.GRk(kk)
        }))
      }
      setPoseLod(kk) {
        this.callCore("setPoseLod", void 0, (Rk => {
          Rk.SRk(kk)
        }))
      }
      setReleaseHiddenDayNight(kk) {
        this.callCore("setReleaseHiddenDayNight", void 0, (Rk => {
          Rk.zW(kk)
        }))
      }
      setDebugLog(kk, Rk) {
        this.callCore(sk, void 0, (jk => {
          jk.eC(kk, Rk)
        }))
      }
      takeDebugLog(kk) {
        return this.callCore(sk, [], (Rk => Rk.WC(kk)))
      }
      setTextureLayers(kk) {
        return this.callCore("setTextureLayers", !1, (Rk => Rk.pRk(kk)))
      }
      setBlockColours(kk) {
        let {
          blocks: Rk,
          counts: jk,
          values: rk
        } = kk;
        return this.callCore("setBlockColours", !1, (kk => kk.DW(Rk, jk, rk)))
      }
      terrainTextureNames() {
        return this.callCore(uk, [], (kk => kk.XRk()))
      }
      setTerrainTextures(kk, Rk, jk, rk) {
        return this.callCore(uk, !1, (Yk => Yk.aRk(kk, jk, Rk, rk)))
      }
      setShaderPack(kk, Rk, jk, rk, Yk, Qk) {
        return this.callCore(Pk, !1, (wk => {
          var Tk, ck;
          return null !== (Tk = null === (ck = wk.nRk) || void 0 === ck ? void 0 : ck.call(wk, kk, Rk, jk, rk, Yk, Qk)) && void 0 !== Tk && Tk
        }))
      }
      setShaderPackPreset(kk, Rk) {
        return this.callCore(Pk, !1, (jk => {
          var rk, Yk;
          return null !== (rk = null === (Yk = jk.iH) || void 0 === Yk ? void 0 : Yk.call(jk, kk, Rk)) && void 0 !== rk && rk
        }))
      }
      warmBeforeJoin(kk, Rk) {
        Rk !== gk.Joined && (0, Uk.e)(this.webGpu) || this.callCore(hk, void 0, (jk => {
          var rk;
          null === (rk = jk.pkk) || void 0 === rk || rk.call(jk, kk, Rk)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(hk, null, (kk => {
          var Rk, jk;
          return null !== (Rk = null === (jk = kk.zkk) || void 0 === jk ? void 0 : jk.call(kk)) && void 0 !== Rk ? Rk : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(mk, null, (kk => {
          var Rk, jk;
          return null !== (Rk = null === (jk = kk.HRk) || void 0 === jk ? void 0 : jk.call(kk)) && void 0 !== Rk ? Rk : null
        }))
      }
      setSunShadowTexture(kk, Rk, jk, rk, Yk) {
        this.callCore(mk, void 0, (Qk => {
          var wk;
          null === (wk = Qk.KRk) || void 0 === wk || wk.call(Qk, kk, Rk, jk, rk, Yk)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(mk, [], (kk => {
          var Rk, jk;
          return null !== (Rk = null === (jk = kk.oRk) || void 0 === jk ? void 0 : jk.call(kk)) && void 0 !== Rk ? Rk : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(mk, null, (kk => {
          var Rk, jk;
          return null !== (Rk = null === (jk = kk.ZRk) || void 0 === jk ? void 0 : jk.call(kk)) && void 0 !== Rk ? Rk : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(Bk, null, (kk => {
          var Rk, jk;
          return null !== (Rk = null === (jk = kk.zRk) || void 0 === jk ? void 0 : jk.call(kk)) && void 0 !== Rk ? Rk : null
        }))
      }
      callCore(kk, Rk, jk) {
        if (this.stopped) return Rk;
        try {
          return jk(this.core)
        } catch (rk) {
          return this.crash(kk, rk), Rk
        }
      }
      readEvents(kk) {
        this.netOffsets.length = 0;
        const Rk = this.headerView(),
          jk = Rk[rk.fb.EventsPtr],
          Yk = Rk[rk.fb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Yk) return Vk;
        const Qk = [],
          wk = this.memory().buffer;
        if (jk % 4 !== 0 || jk + Yk > wk.byteLength) return this.crash(ik, `events of ${Yk} bytes at ${jk} outside ${wk.byteLength} bytes of memory`), Vk;
        const Tk = new DataView(wk, jk, Yk),
          ck = this.rings.net,
          yk = (Rk, jk) => Rk + jk <= kk ? ck.copyWritten(Rk, jk) : null;
        let Uk = 0;
        for (; Uk < Yk;) {
          const kk = Uk + rk.Q,
            Rk = kk <= Yk ? Tk.getUint32(Uk, !0) : -1,
            ck = Rk >>> 16;
          if (Rk < 0 || ck > Yk - kk) return this.crash(ik, `event record at ${Uk} overruns its ${Yk} bytes`), Vk;
          const pk = 65535 & Rk,
            zk = Rk => Tk.getUint32(kk + 4 * Rk, !0);
          if (pk === rk.R.RawMessage) {
            const kk = ck >= rk.Lc.BYTES ? 65535 & zk(1) : -1,
              Rk = kk === rk.Lc.STRING_TYPE,
              jk = ck === (Rk ? rk.Lc.STRING_TYPE_BYTES : rk.Lc.BYTES) ? yk(zk(2), zk(3)) : null,
              Yk = Rk && jk ? yk(zk(4), zk(5)) : null;
            if (!jk || Rk && !Yk) return this.crash(ik, `RawMessage at ${Uk} of ${ck} bytes names bytes outside net-in`), Vk;
            this.netOffsets.push(Uk), Qk.push({
              type: "message",
              conn: zk(0),
              TT: kk,
              payloadKind: zk(1) >>> 16,
              payload: jk,
              stringType: Yk ? ek.decode(Yk) : null
            })
          } else if (pk === rk.R.CoreErrors) {
            var Ak, Ck;
            const kk = ck >= 4 ? zk(0) : -1;
            if (kk < 0 || kk > rk.z.PAIRS_MAX || ck !== 4 * (rk.z.FIXED_WORDS + rk.z.PAIR_WORDS * kk)) return this.crash(ik, `CoreErrors at ${Uk} of ${ck} bytes`), Vk;
            const Rk = [];
            for (let jk = 0; jk < kk; jk++) Rk.push({
              code: zk(1 + 2 * jk),
              detail: zk(2 + 2 * jk)
            });
            null === (Ak = (Ck = this.handlers).onCoreErrors) || void 0 === Ak || Ak.call(Ck, Rk, zk(1 + 2 * kk))
          } else if (pk === rk.R.RenderReload) {
            var Ek, Gk;
            if (ck !== rk.Yc.BYTES) return this.crash(ik, `RenderReload at ${Uk} of ${ck} bytes`), Vk;
            null === (Ek = (Gk = this.handlers).onRenderReload) || void 0 === Ek || Ek.call(Gk, zk(0), zk(1), zk(2))
          } else if (pk === rk.R.JoinPreloadEnded) {
            var Lk, Dk;
            if (ck !== rk.xb.BYTES) return this.crash(ik, `JoinPreloadEnded at ${Uk} of ${ck} bytes`), Vk;
            null === (Lk = (Dk = this.handlers).onJoinPreloadEnded) || void 0 === Lk || Lk.call(Dk, {
              chunks: zk(rk.xb.CHUNKS),
              bytes: zk(rk.xb.BYTES_HELD),
              asked: zk(rk.xb.ASKED),
              replaced: zk(rk.xb.REPLACED),
              dropped: zk(rk.xb.DROPPED)
            })
          } else if (pk === rk.R.Images) {
            var bk, Bk;
            null === (bk = (Bk = this.handlers).onImages) || void 0 === bk || bk.call(Bk, new Uint8Array(wk.slice(jk + kk, jk + kk + ck)))
          } else if (pk === rk.R.ModelRequests)
            for (let jk = 0; jk < ck >>> 2; jk++) {
              var Ik, dk;
              null === (Ik = (dk = this.handlers).onModelRequest) || void 0 === Ik || Ik.call(dk, zk(jk))
            } else if (pk === rk.R.ModelTaken) {
              var lk, Sk;
              if (ck < 4) return this.crash(ik, `ModelTaken at ${Uk} of ${ck} bytes`), Vk;
              const kk = new Uint32Array((ck >>> 2) - 1);
              for (let Rk = 0; Rk < kk.length; Rk++) kk[Rk] = zk(1 + Rk);
              null === (lk = (Sk = this.handlers).onModelTaken) || void 0 === lk || lk.call(Sk, zk(0), kk)
            } else if (pk === rk.R.TerrainTexturesWanted) {
            var qk, nk;
            if (0 !== ck) return this.crash(ik, `TerrainTexturesWanted at ${Uk} of ${ck} bytes`), Vk;
            null === (qk = (nk = this.handlers).onTerrainTexturesWanted) || void 0 === qk || qk.call(nk)
          } else if (pk === rk.R.KeepAliveDue) {
            var Kk, ak;
            if (ck > rk.zb) return this.crash(ik, `KeepAliveDue at ${Uk} of ${ck} bytes`), Vk;
            null === (Kk = (ak = this.handlers).onKeepAlive) || void 0 === Kk || Kk.call(ak, new Uint8Array(wk, jk + kk, ck).slice())
          } else if (pk === rk.R.ConnectionState) {
            if (ck !== rk.o) return this.crash(ik, `ConnectionState at ${Uk} of ${ck} bytes`), Vk;
            this.netOffsets.push(Uk), Qk.push({
              type: "connection",
              conn: zk(0),
              phase: zk(1),
              code: 0 | zk(2)
            })
          } else if (pk === rk.R.EnvLighting || pk === rk.R.SkyImages) {
            if (ck !== (pk === rk.R.EnvLighting ? rk.P : rk.rd)) return this.crash(ik, `event ${pk} at ${Uk} of ${ck} bytes`), Vk;
            this.envEvents.push({
              kind: pk,
              payload: new Uint8Array(wk.slice(jk + kk, jk + kk + ck))
            })
          } else if (pk === rk.R.ReconnectGrace) {
            if (ck !== rk.pc) return this.crash(ik, `ReconnectGrace at ${Uk} of ${ck} bytes`), Vk;
            const kk = zk(2);
            this.graceEvents.push({
              conn: zk(0),
              graceMs: zk(1),
              sessionBased: 0 !== (kk & rk.Nc.SessionBased),
              replayOffer: 0 !== (kk & rk.Nc.ReplayOffer)
            })
          }
          Uk = kk + (0, rk.te)(ck)
        }
        return Qk
      }
      takeSends(kk) {
        this.atSendsStop = !0;
        try {
          kk()
        } catch (Rk) {
          this.crashOn(Hk, Rk)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(kk) {
        this.forEachOut(Sk, "net-out", rk.fb.NetOutPtr, rk.fb.NetOutLen, rk.Xb, 0, ((Rk, jk, Yk, Qk) => {
          const wk = (0, rk.ke)(jk);
          wk === rk.Zb.Frame ? kk((0, rk.je)(jk), Yk) : this.crash(Sk, `net-out record at ${Qk} is kind ${wk}, not a frame`)
        }))
      }
      forEachWorkerOut(kk) {
        this.forEachOut(qk, "worker-out", rk.fb.WorkerOutPtr, rk.fb.WorkerOutLen, rk.Dd, 4, ((Rk, jk, Yk, Qk) => {
          const wk = 255 & Rk,
            Tk = wk === rk.Ud.Init ? this.initOf(Yk, Qk) : Yk;
          null !== Tk && kk(wk, Rk >>> 8 & 16777215, Tk)
        }))
      }
      initOf(kk, Rk) {
        const jk = this.memory().buffer;
        if (kk.byteLength !== rk.hb) return this.crash(qk, `worker-out Init record at ${Rk} is ${kk.byteLength} bytes, not a view`), null;
        const Yk = new DataView(kk.buffer, kk.byteOffset, rk.hb),
          Qk = Yk.getUint32(0, !0),
          wk = Yk.getUint32(4, !0);
        return Qk + wk > jk.byteLength ? (this.crash(qk, `worker-out Init record at ${Rk} names ${wk} bytes at ${Qk} outside ${jk.byteLength} bytes of memory`), null) : new Uint8Array(jk, Qk, wk)
      }
      forEachOut(kk, Rk, jk, Yk, Qk, wk, Tk) {
        if (!this.headerReadable()) return;
        const ck = this.headerView(),
          yk = ck[jk],
          Uk = ck[Yk];
        if (0 === Uk) return;
        const Ak = this.memory().buffer;
        if (yk % 4 !== 0 || yk + Uk > Ak.byteLength) return void this.crash(kk, `${Rk} of ${Uk} bytes at ${yk} outside ${Ak.byteLength} bytes of memory`);
        const Ck = new DataView(Ak, yk, Uk);
        let Ek = 0;
        for (; Ek < Uk;) {
          const jk = Ek + Qk,
            Yk = jk <= Uk ? Ck.getUint32(Ek + wk, !0) : -1;
          if (Yk < 0 || Yk > Uk - jk) return void this.crash(kk, `${Rk} record at ${Ek} overruns its ${Uk} bytes`);
          if (Tk(Ck.getUint32(Ek, !0), Ck.getUint32(Ek + 4, !0), new Uint8Array(Ak, yk + jk, Yk), Ek), this.stopped) return;
          Ek = jk + (0, rk.te)(Yk)
        }
      }
      forEachEvent(kk) {
        if (this.stopped || null === this.lastHeader) return;
        const Rk = this.headerView(),
          jk = Rk[rk.fb.EventsPtr],
          Yk = Rk[rk.fb.EventsLen];
        if (0 === Yk) return;
        const Qk = this.memory().buffer;
        if (jk % 4 !== 0 || jk + Yk > Qk.byteLength) return void this.crash(ik, `events of ${Yk} bytes at ${jk} outside ${Qk.byteLength} bytes of memory`);
        const wk = new DataView(Qk, jk, Yk);
        let Tk = 0;
        for (; Tk < Yk;) {
          const Rk = Tk + rk.Q,
            jk = Rk <= Yk ? wk.getUint32(Tk, !0) : -1,
            Qk = jk >>> 16;
          if (jk < 0 || Qk > Yk - Rk) return void this.crash(ik, `event record at ${Tk} overruns its ${Yk} bytes`);
          kk(65535 & jk, wk, Rk, Qk), Tk = Rk + (0, rk.te)(Qk)
        }
      }
      crashOn(kk, Rk) {
        Rk instanceof Yk.e ? this.crash(ik, Rk.message) : this.crash(kk, Rk)
      }
      retire() {
        this.stopped = !0
      }
      crash(kk, Rk) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: kk,
          error: Rk,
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
        const Rk = this.loadCountWords();
        return null !== Rk && (kk.chunksReceived = Rk[rk.Fb.ChunksReceived], kk.chunksCancelled = this.headerView()[rk.fb.ChunksCancelled], kk.chunksStored = Rk[rk.Fb.ChunksStored], kk.jobsSent = Rk[rk.Fb.JobsSent], kk.jobsDone = Rk[rk.Fb.JobsDone], kk.jobsInFlight = Rk[rk.Fb.JobsInFlight], kk.workersLive = Rk[rk.Fb.WorkersLive], kk.workersRetired = Rk[rk.Fb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var kk, Rk;
        const jk = null !== (kk = null === (Rk = this.loadCountWords()) || void 0 === Rk ? void 0 : Rk[rk.Fb.ViewQueuedPrograms]) && void 0 !== kk ? kk : 0;
        return 0 === jk ? null : jk - 1
      }
      readFirstViewWait(kk, Rk) {
        const jk = this.loadCountWords();
        return null === jk ? null : [jk[rk.Fb.FirstViewLinkMs], jk[rk.Fb.FirstViewTerrainMs], jk[rk.Fb.FirstViewHeldMs], jk[rk.Fb.FirstViewOtherMs], jk[rk.Fb.FirstViewGaps], jk[rk.Fb.FirstViewGapMs], kk, Rk]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const kk = this.core.gC();
        if (0 === kk) return null;
        const Rk = this.memory().buffer;
        return Rk !== this.loadCountsBuffer && (this.loadCountsBuffer = Rk, this.loadCounts = new Uint32Array(Rk, kk, rk.Ab)), this.loadCounts
      }
      headerView() {
        const kk = this.memory().buffer;
        return kk !== this.headerBuffer && (this.headerBuffer = kk, this.header = new Uint32Array(kk, this.core.bL(), rk.bb)), this.header
      }
    }
  },
  41693: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      f: () => Qk
    });
    var rk = jk(7623);
    let Yk = null;

    function Qk(kk) {
      Yk = {
        scanned: !1
      };
      try {
        return kk()
      } finally {
        Yk = null
      }
    }

    function wk() {
      const kk = Yk;
      if (null === kk) return (0, rk.e)();
      const Rk = (0, rk.e)(!kk.scanned);
      return kk.scanned = !0, Rk
    }
  },
  41807: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  41758: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      d: () => Qk,
      g: () => wk
    });
    var rk = jk(5744),
      Yk = jk(5739);

    function Qk(kk, Rk) {
      if (void 0 === kk.builtIn) return function(kk, Rk) {
        const jk = kk.filter((kk => (0, rk.n)([kk], Rk))),
          Yk = kk => jk.some((Rk => Rk[kk]));
        return {
          sceneDepth: Yk("sceneDepth"),
          sunShadow: Yk("sunShadow"),
          airShadow: Yk("airShadow")
        }
      }(kk.variants, Rk);
      return {
        sceneDepth: (0, Yk.k)(Rk) && Yk.d[kk.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function wk(kk, Rk) {
      return Rk && function(kk) {
        return Tk.test(kk)
      }(kk) ? `${kk}_spot` : kk
    }
    const Tk = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function ck(kk) {
      if (void 0 === kk.builtIn) return "compiled";
      const Rk = kk.plantless ? "builtin_plantless" : "builtin",
        jk = (0, Yk.g)(kk.builtIn);
      return 0 === jk ? Rk : `${Rk}_levers${jk}`
    }
  },
  41354: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      g: () => Qk,
      k: () => yk
    });
    var rk = jk(12);
    const Yk = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Qk(kk) {
      if (kk instanceof WebAssembly.RuntimeError) return !0;
      const Rk = kk instanceof Error ? kk.stack : void 0;
      return "string" === typeof Rk && Yk.test(Rk)
    }
    const wk = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Tk(kk) {
      var Rk;
      let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(kk instanceof Error) || !wk.test(kk.message)) return {};
      if (!("detached" in jk)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, rk.ab)(null === (Rk = (0, rk.V)(jk, "detached")) || void 0 === Rk ? void 0 : Rk.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const ck = 500;

    function yk(kk) {
      let Rk = "[object Object]";
      try {
        Rk = String(kk)
      } catch {}
      if ("[object Object]" !== Rk) return Rk;
      try {
        var jk, rk;
        return null !== (jk = null === (rk = JSON.stringify(kk)) || void 0 === rk ? void 0 : rk.slice(0, ck)) && void 0 !== jk ? jk : Rk
      } catch {
        return Rk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);