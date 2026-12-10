export const id = 272;
export const ids = [272];
export const modules = {
  39610: (rr, Wr, or) => {
    function mr(rr, Wr, or) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(rr, Wr).getContext("2d", or);
      const mr = document.createElement("canvas");
      return mr.width = rr, mr.height = Wr, mr.getContext("2d", or)
    }

    function xr(rr, Wr) {
      return rr.getContext("2d", Wr)
    }
    or.d(Wr, {
      d: () => xr,
      e: () => mr
    })
  },
  39851: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr
    });
    const mr = 1 << 20,
      xr = 1 << 21,
      Vr = 1024,
      Zr = 2048;

    function dr(rr, Wr, or) {
      const dr = rr + mr,
        Rr = Wr + Vr,
        gr = or + mr;
      return dr < 0 || dr >= xr || gr < 0 || gr >= xr || Rr < 0 || Rr >= Zr ? -1 : (dr * xr + gr) * Zr + Rr
    }
  },
  39849: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr,
      e: () => Zr,
      i: () => xr,
      m: () => Vr,
      p: () => Xr,
      s: () => gr,
      t: () => Rr,
      w: () => dr
    });
    or(5192);
    or(39851);

    function mr(rr) {}

    function xr(rr) {}

    function Vr(rr) {}

    function Zr(rr) {}

    function dr(rr) {}

    function Rr(rr, Wr, or) {}

    function gr(rr) {}

    function Xr(rr) {}
  },
  39837: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Lr,
      f: () => Ur,
      i: () => yr,
      j: () => wr,
      m: () => Tr,
      n: () => hr,
      p: () => cr,
      t: () => Kr,
      u: () => Dr,
      x: () => pr,
      y: () => fr,
      C: () => qr,
      G: () => Fr,
      J: () => Ir,
      N: () => sr,
      Q: () => br,
      U: () => tr
    });
    var mr = or(6995),
      xr = or(39841),
      Vr = (or(39849), or(8));
    class Zr {
      constructor(rr, Wr) {
        this.memory = rr, this.access = Wr, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Vr.l(0), this.f32 = new Vr.f(0), this.u8 = new Vr.e(0), this.dataView = new Vr.h(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Vr.I)(this.memory()), this.u32 = new Vr.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Vr.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Vr.e(this.buffer, this.ptr, this.capacity), this.dataView = new Vr.h(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, Vr.I)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(rr) {
        return !!this.fits(rr) || (this.dropped++, !1)
      }
      fits(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const or = Wr + rr;
        return or <= this.capacity || or <= mr.Wc && 0 !== this.access.reserve(or) && (this.refresh(), or <= this.capacity)
      }
      consume(rr) {
        const Wr = this.cursor - rr;
        Wr > 0 && rr > 0 && (this.ensureViews(), this.u8.copyWithin(0, rr, this.cursor)), this.cursor = Wr > 0 ? Wr : 0
      }
      writeRecord(rr, Wr, or, xr, Vr) {
        if (!this.room(mr.Fb)) return !1;
        const Zr = this.cursor >>> 2;
        return this.u32[Zr] = 65535 & rr | (65535 & Wr) << 16, this.f32[Zr + 1] = or, this.f32[Zr + 2] = xr, this.u32[Zr + 3] = Vr >>> 0, this.cursor += mr.Fb, !0
      }
      writeOptions(rr, Wr) {
        const or = Wr.byteLength,
          xr = mr.Fb + (0, mr.Je)(or);
        if (!this.fits(xr)) return !1;
        const Vr = this.cursor,
          Zr = Vr >>> 2;
        this.u32[Zr] = mr.Ib.Options, this.u32[Zr + 1] = or, this.u32[Zr + 2] = 0, this.u32[Zr + 3] = rr >>> 0;
        const dr = Vr + mr.Fb;
        return this.u8.set(Wr, dr), this.u8.fill(0, dr + or, Vr + xr), this.cursor += xr, !0
      }
      writeWorkerRecord(rr, Wr, or, xr, Vr, Zr) {
        const dr = Zr.byteLength,
          Rr = mr.Zd + (0, mr.Je)(dr);
        if (dr > mr.Wd) return this.dropped++, !1;
        if (!this.room(Rr)) return !1;
        const gr = this.cursor,
          Xr = gr >>> 2;
        this.u32[Xr] = rr >>> 0, this.u32[Xr + 1] = 65535 & Wr | (65535 & or) << 16, this.u32[Xr + 2] = xr >>> 0, this.u32[Xr + 3] = Vr >>> 0, this.u32[Xr + 4] = dr;
        const nr = gr + mr.Zd;
        return this.u8.set(Zr, nr), this.u8.fill(0, nr + dr, gr + Rr), this.cursor += Rr, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(rr, Wr) {
        return this.writeNet(mr.oc.Frame, rr, Wr)
      }
      writeOpen(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(mr.oc.Open, rr, Rr(Wr))
      }
      writeClose(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(mr.oc.Close, rr, Rr(Wr))
      }
      writeNet(rr, Wr, or) {
        const xr = or.byteLength,
          Vr = mr.nc + (0, mr.Je)(xr);
        if (xr > mr.hc) return this.dropped++, !1;
        if (!this.room(Vr)) return !1;
        const Zr = this.cursor;
        this.u32[Zr >>> 2] = xr, this.u32[1 + (Zr >>> 2)] = (0, mr.Ge)(rr, Wr);
        const dr = Zr + mr.nc;
        return this.u8.set(or, dr), this.u8.fill(0, dr + xr, Zr + Vr), this.cursor += Vr, !0
      }
      vn(rr, Wr, or) {
        const xr = mr.t + (0, mr.Je)(or);
        if (!this.room(xr)) return -1;
        const Vr = this.cursor;
        this.u32[Vr >>> 2] = 65535 & rr | (65535 & Wr) << 16, this.u32[1 + (Vr >>> 2)] = or;
        const Zr = Vr + mr.t;
        return this.u8.fill(0, Zr, Vr + xr), this.cursor += xr, Zr
      }
      growForCmd(rr) {
        return this.fits(mr.t + (0, mr.Je)(rr), 0)
      }
      writeCmd(rr, Wr, or) {
        const mr = this.vn(rr, Wr, or.byteLength);
        return !(mr < 0) && (this.u8.set(or, mr), !0)
      }
      copyWritten(rr, Wr) {
        return this.ensureViews(), this.u8.slice(rr, rr + Wr)
      }
    }
    const dr = new Vr.e(0);

    function Rr(rr) {
      if (0 === rr) return dr;
      const Wr = new Vr.e(mr.kc);
      for (let or = 0; or < mr.kc; or++) Wr[or] = rr >>> 8 * or & 255;
      return Wr
    }
    class gr {
      constructor(rr, Wr) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Zr(Wr, {
          ptr: () => rr.iS(),
          capacity: () => rr.Qrr(),
          reserve: Wr => rr.jrr(Wr)
        }), this.net = new Zr(Wr, {
          ptr: () => rr.trr(),
          capacity: () => rr.Grr(),
          reserve: Wr => rr.rWr(Wr)
        }), this.worker = new Zr(Wr, {
          ptr: () => rr.fWr(),
          capacity: () => rr.AWr(),
          reserve: Wr => rr.WWr(Wr)
        }), this.cmd = new Zr(Wr, {
          ptr: () => rr.Zrr(),
          capacity: () => rr.xrr(),
          reserve: Wr => rr.Vrr(Wr)
        })
      }
      reset(rr, Wr, or) {
        this.input.consume(rr), this.worker.consume(Wr), this.cmd.consume(or)
      }
    }
    var Xr = or(5342),
      nr = or(39539),
      Sr = or(3911),
      Er = or(6992),
      Br = or(39857);
    const Nr = 1 << 24,
      Ur = "coreFrame",
      zr = "fatalStatus",
      Dr = "otherCall",
      pr = "coreRings",
      Kr = "netIn",
      Lr = "abi",
      lr = "netOut",
      Qr = "workerOut",
      Fr = "worldgenHost",
      ar = "eventWalker",
      Cr = "netEvent",
      Ar = "envEvent",
      fr = "sharedTables",
      wr = "inputAction",
      Or = "frameSends",
      kr = new Set([ar, Cr, Ar, Or, wr, fr]),
      hr = "wasmMemory",
      cr = "meshHost";

    function br(rr, Wr) {
      rr.forEachWorkerOut(((or, xr, Vr) => {
        if ((0, mr.ue)(or)) try {
          var Zr;
          null === (Zr = Wr.worldgen) || void 0 === Zr || Zr.take(or, Vr)
        } catch (Rr) {
          rr.crash(Fr, Rr)
        } else try {
          var dr;
          null === (dr = Wr.mesh) || void 0 === dr || dr.take(or, xr, Vr)
        } catch (Rr) {
          rr.crash(cr, Rr)
        }
      }))
    }
    const Gr = 1048576;

    function tr(rr, Wr) {
      let or = !1;
      const mr = () => {
        or = !1, Wr()
      };
      return () => {
        !or && rr.cursor >= Gr && (or = !0, queueMicrotask(mr))
      }
    }
    const er = new Set([zr, Dr, Fr, cr]);

    function Ir(rr) {
      return kr.has(rr.site) ? rr.error instanceof WebAssembly.RuntimeError || (0, xr.k)(rr.error) : !er.has(rr.site) && rr.error instanceof Error
    }
    const vr = "events",
      Mr = [],
      Jr = "debugLog",
      qr = "terrainTextures",
      Hr = "sunShadowTextures",
      ur = "joinWarm",
      Tr = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      Yr = new TextDecoder;

    function sr(rr, Wr) {
      const {
        site: or,
        error: xr,
        header: Vr
      } = rr, Zr = Vr ? (0, mr.ne)(Vr.lastError) : "noFrame", dr = `CORE-${or===zr?Zr:or}`, Rr = null === xr || void 0 === xr ? "" : ` ${(0,nr.j)(xr)}`, gr = {
        site: or,
        wasmBuild: Wr.wasm,
        clientVersion: Wr.client
      };
      return Vr && (gr.status = String(Vr.status), gr.lastError = Zr, gr.lastErrorCode = String(Vr.lastError), gr.lastErrorDetail = String(Vr.lastErrorDetail), gr.errorCount = String(Vr.errorCount), gr.frameIndex = String(Vr.frameIndex), gr.tickIndex = String(Vr.tickIndex)), {
        code: dr,
        message: `core ${or}, last error ${Zr};${Rr}`,
        details: gr
      }
    }
    class yr {
      constructor(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = rr, this.memory = Wr, this.handlers = or, this.webGpu = mr, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: Mr,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new gr(rr, Wr)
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
      framePaces(rr) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.Lrr(rr)
        } catch (Wr) {
          return this.crash(Ur, Wr), !1
        }
      }
      renderMid(rr) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return mr.$b.Refused;
        try {
          return this.core.mE(rr, this.rings.input.cursor)
        } catch (Wr) {
          return this.crash(Ur, Wr), mr.$b.Refused
        }
      }
      midRefusal(rr) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.hrr) return Nr;
        try {
          return this.core.hrr(rr)
        } catch (Wr) {
          return this.crash(Ur, Wr), Nr
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(rr, Wr) {
        var or;
        let Vr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Zr,
          net: dr,
          worker: Rr,
          cmd: gr
        } = this.rings, Xr = dr.cursor, nr = Wr && !this.drawsHeld;
        let Sr = mr.Q.Fatal;
        const Nr = Zr.cursor,
          Dr = Rr.cursor,
          pr = gr.cursor;
        let Lr, lr = null;
        const Qr = this.handlers.onSends;
        try {
          const Wr = (nr ? mr.ob.Draws : 0) | (Vr ? mr.ob.NetAll : 0) | (Qr ? mr.ob.StopForSends : 0);
          Sr = (0, Br.d)((() => {
            let or = this.core.frame(rr, Nr, dr.cursor, Dr, Wr, pr);
            for (; or === mr.Bd && Qr;) {
              var xr;
              if (Lr ??= null === (xr = this.gameHost) || void 0 === xr ? void 0 : xr.takeFault(), void 0 === Lr && !this.takeSends(Qr)) return mr.Q.Fatal;
              or = this.core.UE()
            }
            return or
          }))
        } catch (qr) {
          lr = {
            error: qr
          }
        }
        this.coreReturnedMs = performance.now(), Lr ??= null === (or = this.gameHost) || void 0 === or ? void 0 : or.takeFault();
        const Fr = this.stopped || null !== lr || void 0 !== Lr;
        this.rings.reset(Fr ? Zr.cursor : Nr, Fr ? Rr.cursor : Dr, Fr ? gr.cursor : pr);
        const Ar = null === lr && void 0 === Lr,
          fr = Ar && !this.stopped && Sr === mr.Q.Fatal && 0 === this.core.CN(),
          wr = Ar && !fr ? this.headerView() : null,
          Or = fr ? {
            ...null !== (kr = this.lastHeader) && void 0 !== kr ? kr : (0, mr.Ke)(new Uint32Array(mr.tb)),
            status: mr.Q.Fatal,
            lastError: mr.N.CoreBusy,
            lastErrorDetail: 0
          } : null === wr ? null : (0, mr.Ke)(wr);
        var kr;
        null !== Or && (this.lastHeader = Or);
        const hr = null !== Or && Sr !== mr.Q.Fatal,
          cr = hr && null !== wr ? wr[mr.wb.NetInKept] : 0,
          br = hr && cr <= Xr && cr % 4 === 0 ? cr : null;
        var Gr, tr;
        null !== Or && null !== br && Sr === mr.Q.Errors && (null === (Gr = (tr = this.handlers).onErrors) || void 0 === Gr || Gr.call(tr, Or));
        const er = null === br ? Mr : this.readEvents(Xr);
        if (dr.consume(Xr - (null !== br && void 0 !== br ? br : 0)), this.netKept = null !== br && void 0 !== br ? br : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== lr) return this.crash(Ur, void 0 === Lr || Lr instanceof xr.e ? lr.error : Lr), !1;
        if (void 0 !== Lr || null === Or) return this.crashOn(Ur, Lr), !1;
        if (fr) return this.crash(zr, null), !1;
        const Ir = this.headerView()[mr.wb.FrameDraw];
        if (this.lastFrameKind = (0, Er.h)(nr, Ir), Sr === mr.Q.Fatal) return this.crash(zr, null), !1;
        if (null === br) return this.crash(Kr, `the core kept ${cr} of ${Xr} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const rr = this.frameEvents,
            Wr = this.headerView();
          rr.ptr = Wr[mr.wb.EventsPtr], rr.len = Wr[mr.wb.EventsLen], rr.net = er, rr.kind = this.lastFrameKind;
          try {
            this.eventWalker(rr)
          } catch (qr) {
            return this.crashOn(ar, qr), !1
          }
          return this.handEnvEvents()
        }
        for (const mr of er) {
          if (this.stopped) return !1;
          try {
            var vr, Jr;
            null === (vr = (Jr = this.handlers).onNetEvent) || void 0 === vr || vr.call(Jr, mr)
          } catch (qr) {
            return this.crashOn(Cr, qr), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Vr of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var rr, Wr;
            null === (rr = (Wr = this.handlers).onReconnectGrace) || void 0 === rr || rr.call(Wr, Vr)
          } catch (xr) {
            return this.crashOn(Cr, xr), !1
          }
        }
        for (const Vr of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var or, mr;
            null === (or = (mr = this.handlers).onEnvEvent) || void 0 === or || or.call(mr, Vr)
          } catch (xr) {
            return this.crashOn(Ar, xr), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(rr) {
        this.eventWalker = rr
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: rr
        } = this.rings;
        try {
          const Wr = this.unsentUiPrefs;
          Wr && rr.writeRecord(mr.Ib.UiPrefs, 0, Wr.nametagCutDistance, 0, (0, mr.Oe)(Wr)) && (this.unsentUiPrefs = null);
          const or = this.unsentEnvPrefs;
          or && rr.writeRecord(mr.Ib.EnvPrefs, (0, mr.qe)(or), or.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const xr = this.unsentLookPrefs;
          xr && rr.writeRecord(mr.Ib.Sensitivity, 0, xr.mouse, xr.touch, (0, Sr.g)(xr.fovPercent)) && (this.unsentLookPrefs = null);
          let Vr = 0;
          for (const {
              aux: mr,
              payload: Zr
            }
            of this.unsentOptions) {
            if (!rr.writeOptions(mr, Zr)) {
              if (rr.cursor > 0) break;
              this.optionsDropped++
            }
            Vr++
          }
          Vr > 0 && this.unsentOptions.splice(0, Vr)
        } catch (Wr) {
          return this.crash(pr, Wr), !1
        }
        return !0
      }
      setHoldDraws(rr) {
        this.drawsHeld = rr
      }
      setUiPrefs(rr) {
        this.unsentUiPrefs = {
          ...rr
        }
      }
      setEnvPrefs(rr) {
        this.unsentEnvPrefs = {
          ...rr
        }
      }
      setLookPrefs(rr) {
        this.unsentLookPrefs = {
          ...rr
        }
      }
      queueOptions(rr, Wr) {
        return !this.isStopped && (Wr.byteLength > mr.tc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: rr,
          payload: Wr
        }), !0))
      }
      setChunkCap(rr) {
        return this.callCore("setChunkCap", null, (Wr => Wr.XWr(rr)))
      }
      shedMemory(rr) {
        const Wr = this.callCore("shedMemory", null, (Wr => Wr.LWr(rr)));
        return 0 === Wr ? null : Wr
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (rr => {
          rr.urr()
        }))
      }
      addDistanceInUse() {
        const rr = this.callCore("addDistanceInUse", null, (rr => rr.B3()));
        return 0 === rr ? null : rr
      }
      setChunkAddDistance(rr, Wr) {
        return this.callCore("setChunkAddDistance", !1, (or => or.gWr(rr, Wr)))
      }
      setGameHost(rr) {
        return this.callCore("setGameHost", !1, (Wr => (Wr.Krr(rr), this.gameHost = rr, !0)))
      }
      setAntiCheatProbes(rr) {
        return this.callCore("setAntiCheatProbes", !1, (Wr => Wr.dWr(rr)))
      }
      setAmbientOcclusion(rr) {
        this.callCore("setAmbientOcclusion", void 0, (Wr => {
          Wr.ZWr(rr)
        }))
      }
      setPoseLod(rr) {
        this.callCore("setPoseLod", void 0, (Wr => {
          Wr.BWr(rr)
        }))
      }
      setReleaseHiddenDayNight(rr) {
        this.callCore("setReleaseHiddenDayNight", void 0, (Wr => {
          Wr.Wy(rr)
        }))
      }
      setDebugLog(rr, Wr) {
        this.callCore(Jr, void 0, (or => {
          or.ZE(rr, Wr)
        }))
      }
      takeDebugLog(rr) {
        return this.callCore(Jr, [], (Wr => Wr.dE(rr)))
      }
      setTextureLayers(rr) {
        return this.callCore("setTextureLayers", !1, (Wr => Wr.KWr(rr)))
      }
      setBlockColours(rr) {
        let {
          blocks: Wr,
          counts: or,
          values: mr
        } = rr;
        return this.callCore("setBlockColours", !1, (rr => rr.bY(Wr, or, mr)))
      }
      terrainTextureNames() {
        return this.callCore(qr, [], (rr => rr.CWr()))
      }
      setTerrainTextures(rr, Wr, or, mr) {
        return this.callCore(qr, !1, (xr => xr.pWr(rr, or, Wr, mr)))
      }
      setShaderPack(rr, Wr, or, mr, xr, Vr) {
        return this.callCore("setShaderPack", !1, (Zr => {
          var dr, Rr;
          return null !== (dr = null === (Rr = Zr.UWr) || void 0 === Rr ? void 0 : Rr.call(Zr, rr, Wr, or, mr, xr, Vr)) && void 0 !== dr && dr
        }))
      }
      warmBeforeJoin(rr, Wr) {
        Wr !== Tr.Joined && (0, Xr.g)(this.webGpu) || this.callCore(ur, void 0, (or => {
          var mr;
          null === (mr = or.Drr) || void 0 === mr || mr.call(or, rr, Wr)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(ur, null, (rr => {
          var Wr, or;
          return null !== (Wr = null === (or = rr.prr) || void 0 === or ? void 0 : or.call(rr)) && void 0 !== Wr ? Wr : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(Hr, null, (rr => {
          var Wr, or;
          return null !== (Wr = null === (or = rr.lWr) || void 0 === or ? void 0 : or.call(rr)) && void 0 !== Wr ? Wr : null
        }))
      }
      setSunShadowTexture(rr, Wr, or, mr, xr) {
        this.callCore(Hr, void 0, (Vr => {
          var Zr;
          null === (Zr = Vr.DWr) || void 0 === Zr || Zr.call(Vr, rr, Wr, or, mr, xr)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(Hr, [], (rr => {
          var Wr, or;
          return null !== (Wr = null === (or = rr.FWr) || void 0 === or ? void 0 : or.call(rr)) && void 0 !== Wr ? Wr : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(Hr, null, (rr => {
          var Wr, or;
          return null !== (Wr = null === (or = rr.QWr) || void 0 === or ? void 0 : or.call(rr)) && void 0 !== Wr ? Wr : null
        }))
      }
      callCore(rr, Wr, or) {
        if (this.stopped) return Wr;
        try {
          return or(this.core)
        } catch (mr) {
          return this.crash(rr, mr), Wr
        }
      }
      readEvents(rr) {
        this.netOffsets.length = 0;
        const Wr = this.headerView(),
          or = Wr[mr.wb.EventsPtr],
          xr = Wr[mr.wb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === xr) return Mr;
        const Vr = [],
          Zr = this.memory().buffer;
        if (or % 4 !== 0 || or + xr > Zr.byteLength) return this.crash(vr, `events of ${xr} bytes at ${or} outside ${Zr.byteLength} bytes of memory`), Mr;
        const dr = new DataView(Zr, or, xr),
          Rr = this.rings.net,
          gr = (Wr, or) => Wr + or <= rr ? Rr.copyWritten(Wr, or) : null;
        let Xr = 0;
        for (; Xr < xr;) {
          const rr = Xr + mr.bb,
            Wr = rr <= xr ? dr.getUint32(Xr, !0) : -1,
            Rr = Wr >>> 16;
          if (Wr < 0 || Rr > xr - rr) return this.crash(vr, `event record at ${Xr} overruns its ${xr} bytes`), Mr;
          const Ar = 65535 & Wr,
            fr = Wr => dr.getUint32(rr + 4 * Wr, !0);
          if (Ar === mr.cb.RawMessage) {
            const rr = Rr >= mr.Zc.BYTES ? 65535 & fr(1) : -1,
              Wr = rr === mr.Zc.STRING_TYPE,
              or = Rr === (Wr ? mr.Zc.STRING_TYPE_BYTES : mr.Zc.BYTES) ? gr(fr(2), fr(3)) : null,
              xr = Wr && or ? gr(fr(4), fr(5)) : null;
            if (!or || Wr && !xr) return this.crash(vr, `RawMessage at ${Xr} of ${Rr} bytes names bytes outside net-in`), Mr;
            this.netOffsets.push(Xr), Vr.push({
              type: "message",
              conn: fr(0),
              LZ: rr,
              payloadKind: fr(1) >>> 16,
              payload: or,
              stringType: xr ? Yr.decode(xr) : null
            })
          } else if (Ar === mr.cb.CoreErrors) {
            var nr, Sr;
            const rr = Rr >= 4 ? fr(0) : -1;
            if (rr < 0 || rr > mr.J.PAIRS_MAX || Rr !== 4 * (mr.J.FIXED_WORDS + mr.J.PAIR_WORDS * rr)) return this.crash(vr, `CoreErrors at ${Xr} of ${Rr} bytes`), Mr;
            const Wr = [];
            for (let or = 0; or < rr; or++) Wr.push({
              code: fr(1 + 2 * or),
              detail: fr(2 + 2 * or)
            });
            null === (nr = (Sr = this.handlers).onCoreErrors) || void 0 === nr || nr.call(Sr, Wr, fr(1 + 2 * rr))
          } else if (Ar === mr.cb.RenderReload) {
            var Er, Br;
            if (Rr !== mr.ld.BYTES) return this.crash(vr, `RenderReload at ${Xr} of ${Rr} bytes`), Mr;
            null === (Er = (Br = this.handlers).onRenderReload) || void 0 === Er || Er.call(Br, fr(0), fr(1), fr(2))
          } else if (Ar === mr.cb.JoinPreloadEnded) {
            var Nr, Ur;
            if (Rr !== mr.Ob.BYTES) return this.crash(vr, `JoinPreloadEnded at ${Xr} of ${Rr} bytes`), Mr;
            null === (Nr = (Ur = this.handlers).onJoinPreloadEnded) || void 0 === Nr || Nr.call(Ur, {
              chunks: fr(mr.Ob.CHUNKS),
              bytes: fr(mr.Ob.BYTES_HELD),
              asked: fr(mr.Ob.ASKED),
              replaced: fr(mr.Ob.REPLACED),
              dropped: fr(mr.Ob.DROPPED)
            })
          } else if (Ar === mr.cb.Images) {
            var zr, Dr;
            null === (zr = (Dr = this.handlers).onImages) || void 0 === zr || zr.call(Dr, new Uint8Array(Zr.slice(or + rr, or + rr + Rr)))
          } else if (Ar === mr.cb.ModelRequests)
            for (let or = 0; or < Rr >>> 2; or++) {
              var pr, Kr;
              null === (pr = (Kr = this.handlers).onModelRequest) || void 0 === pr || pr.call(Kr, fr(or))
            } else if (Ar === mr.cb.ModelTaken) {
              var Lr, lr;
              if (Rr < 4) return this.crash(vr, `ModelTaken at ${Xr} of ${Rr} bytes`), Mr;
              const rr = new Uint32Array((Rr >>> 2) - 1);
              for (let Wr = 0; Wr < rr.length; Wr++) rr[Wr] = fr(1 + Wr);
              null === (Lr = (lr = this.handlers).onModelTaken) || void 0 === Lr || Lr.call(lr, fr(0), rr)
            } else if (Ar === mr.cb.TerrainTexturesWanted) {
            var Qr, Fr;
            if (0 !== Rr) return this.crash(vr, `TerrainTexturesWanted at ${Xr} of ${Rr} bytes`), Mr;
            null === (Qr = (Fr = this.handlers).onTerrainTexturesWanted) || void 0 === Qr || Qr.call(Fr)
          } else if (Ar === mr.cb.KeepAliveDue) {
            var ar, Cr;
            if (Rr > mr.Rb) return this.crash(vr, `KeepAliveDue at ${Xr} of ${Rr} bytes`), Mr;
            null === (ar = (Cr = this.handlers).onKeepAlive) || void 0 === ar || ar.call(Cr, new Uint8Array(Zr, or + rr, Rr).slice())
          } else if (Ar === mr.cb.ConnectionState) {
            if (Rr !== mr.w) return this.crash(vr, `ConnectionState at ${Xr} of ${Rr} bytes`), Mr;
            this.netOffsets.push(Xr), Vr.push({
              type: "connection",
              conn: fr(0),
              phase: fr(1),
              code: 0 | fr(2)
            })
          } else if (Ar === mr.cb.EnvLighting || Ar === mr.cb.SkyImages) {
            if (Rr !== (Ar === mr.cb.EnvLighting ? mr.ab : mr.Ed)) return this.crash(vr, `event ${Ar} at ${Xr} of ${Rr} bytes`), Mr;
            this.envEvents.push({
              kind: Ar,
              payload: new Uint8Array(Zr.slice(or + rr, or + rr + Rr))
            })
          } else if (Ar === mr.cb.ReconnectGrace) {
            if (Rr !== mr.Hc) return this.crash(vr, `ReconnectGrace at ${Xr} of ${Rr} bytes`), Mr;
            const rr = fr(2);
            this.graceEvents.push({
              conn: fr(0),
              graceMs: fr(1),
              sessionBased: 0 !== (rr & mr.bd.SessionBased),
              replayOffer: 0 !== (rr & mr.bd.ReplayOffer)
            })
          }
          Xr = rr + (0, mr.Je)(Rr)
        }
        return Vr
      }
      takeSends(rr) {
        this.atSendsStop = !0;
        try {
          rr()
        } catch (Wr) {
          this.crashOn(Or, Wr)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(rr) {
        this.forEachOut(lr, "net-out", mr.wb.NetOutPtr, mr.wb.NetOutLen, mr.nc, 0, ((Wr, or, xr, Vr) => {
          const Zr = (0, mr.Ce)(or);
          Zr === mr.oc.Frame ? rr((0, mr.ye)(or), xr) : this.crash(lr, `net-out record at ${Vr} is kind ${Zr}, not a frame`)
        }))
      }
      forEachWorkerOut(rr) {
        this.forEachOut(Qr, "worker-out", mr.wb.WorkerOutPtr, mr.wb.WorkerOutLen, mr.Td, 4, ((Wr, or, xr, Vr) => {
          const Zr = 255 & Wr,
            dr = Zr === mr.ge.Init ? this.initOf(xr, Vr) : xr;
          null !== dr && rr(Zr, Wr >>> 8 & 16777215, dr)
        }))
      }
      initOf(rr, Wr) {
        const or = this.memory().buffer;
        if (rr.byteLength !== mr.Ab) return this.crash(Qr, `worker-out Init record at ${Wr} is ${rr.byteLength} bytes, not a view`), null;
        const xr = new DataView(rr.buffer, rr.byteOffset, mr.Ab),
          Vr = xr.getUint32(0, !0),
          Zr = xr.getUint32(4, !0);
        return Vr + Zr > or.byteLength ? (this.crash(Qr, `worker-out Init record at ${Wr} names ${Zr} bytes at ${Vr} outside ${or.byteLength} bytes of memory`), null) : new Uint8Array(or, Vr, Zr)
      }
      forEachOut(rr, Wr, or, xr, Vr, Zr, dr) {
        if (!this.headerReadable()) return;
        const Rr = this.headerView(),
          gr = Rr[or],
          Xr = Rr[xr];
        if (0 === Xr) return;
        const nr = this.memory().buffer;
        if (gr % 4 !== 0 || gr + Xr > nr.byteLength) return void this.crash(rr, `${Wr} of ${Xr} bytes at ${gr} outside ${nr.byteLength} bytes of memory`);
        const Sr = new DataView(nr, gr, Xr);
        let Er = 0;
        for (; Er < Xr;) {
          const or = Er + Vr,
            xr = or <= Xr ? Sr.getUint32(Er + Zr, !0) : -1;
          if (xr < 0 || xr > Xr - or) return void this.crash(rr, `${Wr} record at ${Er} overruns its ${Xr} bytes`);
          if (dr(Sr.getUint32(Er, !0), Sr.getUint32(Er + 4, !0), new Uint8Array(nr, gr + or, xr), Er), this.stopped) return;
          Er = or + (0, mr.Je)(xr)
        }
      }
      forEachEvent(rr) {
        if (this.stopped || null === this.lastHeader) return;
        const Wr = this.headerView(),
          or = Wr[mr.wb.EventsPtr],
          xr = Wr[mr.wb.EventsLen];
        if (0 === xr) return;
        const Vr = this.memory().buffer;
        if (or % 4 !== 0 || or + xr > Vr.byteLength) return void this.crash(vr, `events of ${xr} bytes at ${or} outside ${Vr.byteLength} bytes of memory`);
        const Zr = new DataView(Vr, or, xr);
        let dr = 0;
        for (; dr < xr;) {
          const Wr = dr + mr.bb,
            or = Wr <= xr ? Zr.getUint32(dr, !0) : -1,
            Vr = or >>> 16;
          if (or < 0 || Vr > xr - Wr) return void this.crash(vr, `event record at ${dr} overruns its ${xr} bytes`);
          rr(65535 & or, Zr, Wr, Vr), dr = Wr + (0, mr.Je)(Vr)
        }
      }
      crashOn(rr, Wr) {
        Wr instanceof xr.e ? this.crash(vr, Wr.message) : this.crash(rr, Wr)
      }
      retire() {
        this.stopped = !0
      }
      crash(rr, Wr) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: rr,
          error: Wr,
          header: this.lastHeader
        }))
      }
      headerWord(rr) {
        return this.headerReadable() ? this.headerView()[rr] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(rr) {
        const Wr = this.loadCountWords();
        return null !== Wr && (rr.chunksReceived = Wr[mr._b.ChunksReceived], rr.chunksCancelled = this.headerView()[mr.wb.ChunksCancelled], rr.chunksStored = Wr[mr._b.ChunksStored], rr.jobsSent = Wr[mr._b.JobsSent], rr.jobsDone = Wr[mr._b.JobsDone], rr.jobsInFlight = Wr[mr._b.JobsInFlight], rr.workersLive = Wr[mr._b.WorkersLive], rr.workersRetired = Wr[mr._b.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var rr, Wr;
        const or = null !== (rr = null === (Wr = this.loadCountWords()) || void 0 === Wr ? void 0 : Wr[mr._b.ViewQueuedPrograms]) && void 0 !== rr ? rr : 0;
        return 0 === or ? null : or - 1
      }
      readFirstViewWait(rr, Wr) {
        const or = this.loadCountWords();
        return null === or ? null : [or[mr._b.FirstViewLinkMs], or[mr._b.FirstViewTerrainMs], or[mr._b.FirstViewHeldMs], or[mr._b.FirstViewOtherMs], or[mr._b.FirstViewGaps], or[mr._b.FirstViewGapMs], rr, Wr]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const rr = this.core.xE();
        if (0 === rr) return null;
        const Wr = this.memory().buffer;
        return Wr !== this.loadCountsBuffer && (this.loadCountsBuffer = Wr, this.loadCounts = new Uint32Array(Wr, rr, mr.Ub)), this.loadCounts
      }
      headerView() {
        const rr = this.memory().buffer;
        return rr !== this.headerBuffer && (this.headerBuffer = rr, this.header = new Uint32Array(rr, this.core.CN(), mr.tb)), this.header
      }
    }
  },
  39857: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      d: () => Vr
    });
    var mr = or(6820);
    let xr = null;

    function Vr(rr) {
      xr = {
        scanned: !1
      };
      try {
        return rr()
      } finally {
        xr = null
      }
    }

    function Zr() {
      const rr = xr;
      if (null === rr) return (0, mr.d)();
      const Wr = (0, mr.d)(!rr.scanned);
      return rr.scanned = !0, Wr
    }
  },
  39964: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    const mr = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39689: (rr, Wr, or) => {
    function mr() {
      return or(39691)
    }

    function xr() {
      return or(39699)
    }

    function Vr(rr) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(rr)
    }
    or.d(Wr, {
      c: () => Vr,
      d: () => mr,
      g: () => xr
    })
  },
  39539: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      g: () => Vr,
      j: () => gr
    });
    var mr = or(8);
    const xr = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Vr(rr) {
      if (rr instanceof WebAssembly.RuntimeError) return !0;
      const Wr = rr instanceof Error ? rr.stack : void 0;
      return "string" === typeof Wr && xr.test(Wr)
    }
    const Zr = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function dr(rr) {
      var Wr;
      let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(rr instanceof Error) || !Zr.test(rr.message)) return {};
      if (!("detached" in or)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, mr.T)(null === (Wr = (0, mr.O)(or, "detached")) || void 0 === Wr ? void 0 : Wr.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Rr = 500;

    function gr(rr) {
      let Wr = "[object Object]";
      try {
        Wr = String(rr)
      } catch {}
      if ("[object Object]" !== Wr) return Wr;
      try {
        var or, mr;
        return null !== (or = null === (mr = JSON.stringify(rr)) || void 0 === mr ? void 0 : mr.slice(0, Rr)) && void 0 !== or ? or : Wr
      } catch {
        return Wr
      }
    }
  },
  39691: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39699: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);