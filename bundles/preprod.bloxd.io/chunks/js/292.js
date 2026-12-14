export const id = 292;
export const ids = [292];
export const modules = {
  40646: (pp, op, gp) => {
    function Zp(pp, op, gp) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(pp, op).getContext("2d", gp);
      const Zp = document.createElement("canvas");
      return Zp.width = pp, Zp.height = op, Zp.getContext("2d", gp)
    }

    function Tp(pp, op) {
      return pp.getContext("2d", op)
    }
    gp.d(op, {
      b: () => Tp,
      d: () => Zp
    })
  },
  40900: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp
    });
    const Zp = 1 << 20,
      Tp = 1 << 21,
      zp = 1024,
      Op = 2048;

    function Dp(pp, op, gp) {
      const Dp = pp + Zp,
        ap = op + zp,
        Bp = gp + Zp;
      return Dp < 0 || Dp >= Tp || Bp < 0 || Bp >= Tp || ap < 0 || ap >= Op ? -1 : (Dp * Tp + Bp) * Op + ap
    }
  },
  40898: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp,
      f: () => Op,
      i: () => Tp,
      m: () => zp,
      o: () => Ip,
      s: () => Bp,
      w: () => ap,
      x: () => Dp
    });
    gp(5576);
    gp(40900);

    function Zp(pp) {}

    function Tp(pp) {}

    function zp(pp) {}

    function Op(pp) {}

    function Dp(pp) {}

    function ap(pp, op, gp) {}

    function Bp(pp) {}

    function Ip(pp) {}
  },
  40889: (pp, op, gp) => {
    gp.d(op, {
      c: () => vp,
      g: () => ip,
      j: () => Kp,
      m: () => Lp,
      q: () => tp,
      u: () => np,
      w: () => Xp,
      A: () => Vp,
      B: () => rp,
      C: () => dp,
      G: () => Jp,
      H: () => xp,
      L: () => Fp,
      O: () => wp,
      Q: () => fp,
      T: () => mp,
      X: () => cp
    });
    var Zp = gp(7417),
      Tp = gp(40894),
      zp = (gp(40898), gp(8));
    class Op {
      constructor(pp, op) {
        this.memory = pp, this.access = op, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new zp.l(0), this.f32 = new zp.h(0), this.u8 = new zp.e(0), this.dataView = new zp.k(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, zp.H)(this.memory()), this.u32 = new zp.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new zp.h(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new zp.e(this.buffer, this.ptr, this.capacity), this.dataView = new zp.k(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, zp.H)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(pp) {
        return !!this.fits(pp) || (this.dropped++, !1)
      }
      fits(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const gp = op + pp;
        return gp <= this.capacity || gp <= Zp.ad && 0 !== this.access.reserve(gp) && (this.refresh(), gp <= this.capacity)
      }
      consume(pp) {
        const op = this.cursor - pp;
        op > 0 && pp > 0 && (this.ensureViews(), this.u8.copyWithin(0, pp, this.cursor)), this.cursor = op > 0 ? op : 0
      }
      writeRecord(pp, op, gp, Tp, zp) {
        if (!this.room(Zp.zb)) return !1;
        const Op = this.cursor >>> 2;
        return this.u32[Op] = 65535 & pp | (65535 & op) << 16, this.f32[Op + 1] = gp, this.f32[Op + 2] = Tp, this.u32[Op + 3] = zp >>> 0, this.cursor += Zp.zb, !0
      }
      writeOptions(pp, op) {
        const gp = op.byteLength,
          Tp = Zp.zb + (0, Zp.Fe)(gp);
        if (!this.fits(Tp)) return !1;
        const zp = this.cursor,
          Op = zp >>> 2;
        this.u32[Op] = Zp.Cb.Options, this.u32[Op + 1] = gp, this.u32[Op + 2] = 0, this.u32[Op + 3] = pp >>> 0;
        const Dp = zp + Zp.zb;
        return this.u8.set(op, Dp), this.u8.fill(0, Dp + gp, zp + Tp), this.cursor += Tp, !0
      }
      writeWorkerRecord(pp, op, gp, Tp, zp, Op) {
        const Dp = Op.byteLength,
          ap = Zp.be + (0, Zp.Fe)(Dp);
        if (Dp > Zp.$d) return this.dropped++, !1;
        if (!this.room(ap)) return !1;
        const Bp = this.cursor,
          Ip = Bp >>> 2;
        this.u32[Ip] = pp >>> 0, this.u32[Ip + 1] = 65535 & op | (65535 & gp) << 16, this.u32[Ip + 2] = Tp >>> 0, this.u32[Ip + 3] = zp >>> 0, this.u32[Ip + 4] = Dp;
        const lp = Bp + Zp.be;
        return this.u8.set(Op, lp), this.u8.fill(0, lp + Dp, Bp + ap), this.cursor += ap, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(pp, op) {
        return this.writeNet(Zp.nc.Frame, pp, op)
      }
      writeOpen(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Zp.nc.Open, pp, ap(op))
      }
      writeClose(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Zp.nc.Close, pp, ap(op))
      }
      writeNet(pp, op, gp) {
        const Tp = gp.byteLength,
          zp = Zp.lc + (0, Zp.Fe)(Tp);
        if (Tp > Zp.hc) return this.dropped++, !1;
        if (!this.room(zp)) return !1;
        const Op = this.cursor;
        this.u32[Op >>> 2] = Tp, this.u32[1 + (Op >>> 2)] = (0, Zp.Be)(pp, op);
        const Dp = Op + Zp.lc;
        return this.u8.set(gp, Dp), this.u8.fill(0, Dp + Tp, Op + zp), this.cursor += zp, !0
      }
      vl(pp, op, gp) {
        const Tp = Zp.s + (0, Zp.Fe)(gp);
        if (!this.room(Tp)) return -1;
        const zp = this.cursor;
        this.u32[zp >>> 2] = 65535 & pp | (65535 & op) << 16, this.u32[1 + (zp >>> 2)] = gp;
        const Op = zp + Zp.s;
        return this.u8.fill(0, Op, zp + Tp), this.cursor += Tp, Op
      }
      growForCmd(pp) {
        return this.fits(Zp.s + (0, Zp.Fe)(pp), 0)
      }
      writeCmd(pp, op, gp) {
        const Zp = this.vl(pp, op, gp.byteLength);
        return !(Zp < 0) && (this.u8.set(gp, Zp), !0)
      }
      copyWritten(pp, op) {
        return this.ensureViews(), this.u8.slice(pp, pp + op)
      }
    }
    const Dp = new zp.e(0);

    function ap(pp) {
      if (0 === pp) return Dp;
      const op = new zp.e(Zp.kc);
      for (let gp = 0; gp < Zp.kc; gp++) op[gp] = pp >>> 8 * gp & 255;
      return op
    }
    class Bp {
      constructor(pp, op) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Op(op, {
          ptr: () => pp.Rb(),
          capacity: () => pp.o5(),
          reserve: op => pp.Ipp(op)
        }), this.net = new Op(op, {
          ptr: () => pp.K8(),
          capacity: () => pp.W8(),
          reserve: op => pp.lpp(op)
        }), this.worker = new Op(op, {
          ptr: () => pp.Ppp(),
          capacity: () => pp.wpp(),
          reserve: op => pp.jpp(op)
        }), this.cmd = new Op(op, {
          ptr: () => pp.A_(),
          capacity: () => pp.R_(),
          reserve: op => pp.F_(op)
        })
      }
      reset(pp, op, gp) {
        this.input.consume(pp), this.worker.consume(op), this.cmd.consume(gp)
      }
    }
    var Ip = gp(5766),
      lp = gp(40569),
      bp = gp(4220),
      jp = gp(7411),
      qp = gp(40902);
    const Cp = 1 << 24,
      ip = "coreFrame",
      Up = "fatalStatus",
      rp = "otherCall",
      dp = "coreRings",
      Vp = "netIn",
      vp = "abi",
      Sp = "netOut",
      Rp = "workerOut",
      Fp = "worldgenHost",
      Ap = "eventWalker",
      yp = "netEvent",
      sp = "envEvent",
      Jp = "sharedTables",
      Lp = "inputAction",
      kp = "frameSends",
      Mp = new Set([Ap, yp, sp, kp, Lp, Jp]),
      np = "wasmMemory",
      Xp = "meshHost";

    function mp(pp, op) {
      pp.forEachWorkerOut(((gp, Tp, zp) => {
        if ((0, Zp.ye)(gp)) try {
          var Op;
          null === (Op = op.worldgen) || void 0 === Op || Op.take(gp, zp)
        } catch (ap) {
          pp.crash(Fp, ap)
        } else try {
          var Dp;
          null === (Dp = op.mesh) || void 0 === Dp || Dp.take(gp, Tp, zp)
        } catch (ap) {
          pp.crash(Xp, ap)
        }
      }))
    }
    const Wp = 1048576;

    function cp(pp, op) {
      let gp = !1;
      const Zp = () => {
        gp = !1, op()
      };
      return () => {
        !gp && pp.cursor >= Wp && (gp = !0, queueMicrotask(Zp))
      }
    }
    const Gp = new Set([Up, rp, Fp, Xp]);

    function wp(pp) {
      return Mp.has(pp.site) ? pp.error instanceof WebAssembly.RuntimeError || (0, Tp.k)(pp.error) : !Gp.has(pp.site) && pp.error instanceof Error
    }
    const Pp = "events",
      Hp = [],
      Yp = "debugLog",
      xp = "terrainTextures",
      Qp = "setShaderPack",
      Ep = "sunShadowTextures",
      hp = "joinWarm",
      tp = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      ep = new TextDecoder;

    function fp(pp, op) {
      const {
        site: gp,
        error: Tp,
        header: zp
      } = pp, Op = zp ? (0, Zp.ue)(zp.lastError) : "noFrame", Dp = `CORE-${gp===Up?Op:gp}`, ap = null === Tp || void 0 === Tp ? "" : ` ${(0,lp.j)(Tp)}`, Bp = {
        site: gp,
        wasmBuild: op.wasm,
        clientVersion: op.client
      };
      return zp && (Bp.status = String(zp.status), Bp.lastError = Op, Bp.lastErrorCode = String(zp.lastError), Bp.lastErrorDetail = String(zp.lastErrorDetail), Bp.errorCount = String(zp.errorCount), Bp.frameIndex = String(zp.frameIndex), Bp.tickIndex = String(zp.tickIndex)), {
        code: Dp,
        message: `core ${gp}, last error ${Op};${ap}`,
        details: Bp
      }
    }
    class Kp {
      constructor(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = pp, this.memory = op, this.handlers = gp, this.webGpu = Zp, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: Hp,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Bp(pp, op)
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
      framePaces(pp) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.f_(pp)
        } catch (op) {
          return this.crash(ip, op), !1
        }
      }
      renderMid(pp) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return Zp.Zb.Refused;
        try {
          return this.core.Jb(pp, this.rings.input.cursor)
        } catch (op) {
          return this.crash(ip, op), Zp.Zb.Refused
        }
      }
      midRefusal(pp) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.H0) return Cp;
        try {
          return this.core.H0(pp)
        } catch (op) {
          return this.crash(ip, op), Cp
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(pp, op) {
        var gp;
        let zp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Op,
          net: Dp,
          worker: ap,
          cmd: Bp
        } = this.rings, Ip = Dp.cursor, lp = op && !this.drawsHeld;
        let bp = Zp.O.Fatal;
        const Cp = Op.cursor,
          rp = ap.cursor,
          dp = Bp.cursor;
        let vp, Sp = null;
        const Rp = this.handlers.onSends;
        try {
          const op = (lp ? Zp.jb.Draws : 0) | (zp ? Zp.jb.NetAll : 0) | (Rp ? Zp.jb.StopForSends : 0);
          bp = (0, qp.e)((() => {
            let gp = this.core.frame(pp, Cp, Dp.cursor, rp, op, dp);
            for (; gp === Zp.Ed && Rp;) {
              var Tp;
              if (vp ??= null === (Tp = this.gameHost) || void 0 === Tp ? void 0 : Tp.takeFault(), void 0 === vp && !this.takeSends(Rp)) return Zp.O.Fatal;
              gp = this.core.Wb()
            }
            return gp
          }))
        } catch (xp) {
          Sp = {
            error: xp
          }
        }
        this.coreReturnedMs = performance.now(), vp ??= null === (gp = this.gameHost) || void 0 === gp ? void 0 : gp.takeFault();
        const Fp = this.stopped || null !== Sp || void 0 !== vp;
        this.rings.reset(Fp ? Op.cursor : Cp, Fp ? ap.cursor : rp, Fp ? Bp.cursor : dp);
        const sp = null === Sp && void 0 === vp,
          Jp = sp && !this.stopped && bp === Zp.O.Fatal && 0 === this.core.oC(),
          Lp = sp && !Jp ? this.headerView() : null,
          kp = Jp ? {
            ...null !== (Mp = this.lastHeader) && void 0 !== Mp ? Mp : (0, Zp.Ie)(new Uint32Array(Zp.ob)),
            status: Zp.O.Fatal,
            lastError: Zp.L.CoreBusy,
            lastErrorDetail: 0
          } : null === Lp ? null : (0, Zp.Ie)(Lp);
        var Mp;
        null !== kp && (this.lastHeader = kp);
        const np = null !== kp && bp !== Zp.O.Fatal,
          Xp = np && null !== Lp ? Lp[Zp.pb.NetInKept] : 0,
          mp = np && Xp <= Ip && Xp % 4 === 0 ? Xp : null;
        var Wp, cp;
        null !== kp && null !== mp && bp === Zp.O.Errors && (null === (Wp = (cp = this.handlers).onErrors) || void 0 === Wp || Wp.call(cp, kp));
        const Gp = null === mp ? Hp : this.readEvents(Ip);
        if (Dp.consume(Ip - (null !== mp && void 0 !== mp ? mp : 0)), this.netKept = null !== mp && void 0 !== mp ? mp : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Sp) return this.crash(ip, void 0 === vp || vp instanceof Tp.d ? Sp.error : vp), !1;
        if (void 0 !== vp || null === kp) return this.crashOn(ip, vp), !1;
        if (Jp) return this.crash(Up, null), !1;
        const wp = this.headerView()[Zp.pb.FrameDraw];
        if (this.lastFrameKind = (0, jp.c)(lp, wp), bp === Zp.O.Fatal) return this.crash(Up, null), !1;
        if (null === mp) return this.crash(Vp, `the core kept ${Xp} of ${Ip} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const pp = this.frameEvents,
            op = this.headerView();
          pp.ptr = op[Zp.pb.EventsPtr], pp.len = op[Zp.pb.EventsLen], pp.net = Gp, pp.kind = this.lastFrameKind;
          try {
            this.eventWalker(pp)
          } catch (xp) {
            return this.crashOn(Ap, xp), !1
          }
          return this.handEnvEvents()
        }
        for (const Zp of Gp) {
          if (this.stopped) return !1;
          try {
            var Pp, Yp;
            null === (Pp = (Yp = this.handlers).onNetEvent) || void 0 === Pp || Pp.call(Yp, Zp)
          } catch (xp) {
            return this.crashOn(yp, xp), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const zp of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var pp, op;
            null === (pp = (op = this.handlers).onReconnectGrace) || void 0 === pp || pp.call(op, zp)
          } catch (Tp) {
            return this.crashOn(yp, Tp), !1
          }
        }
        for (const zp of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var gp, Zp;
            null === (gp = (Zp = this.handlers).onEnvEvent) || void 0 === gp || gp.call(Zp, zp)
          } catch (Tp) {
            return this.crashOn(sp, Tp), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(pp) {
        this.eventWalker = pp
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: pp
        } = this.rings;
        try {
          const op = this.unsentUiPrefs;
          op && pp.writeRecord(Zp.Cb.UiPrefs, 0, op.nametagCutDistance, 0, (0, Zp.Ke)(op)) && (this.unsentUiPrefs = null);
          const gp = this.unsentEnvPrefs;
          gp && pp.writeRecord(Zp.Cb.EnvPrefs, (0, Zp.ve)(gp), gp.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const Tp = this.unsentLookPrefs;
          Tp && pp.writeRecord(Zp.Cb.Sensitivity, 0, Tp.mouse, Tp.touch, (0, bp.h)(Tp.fovPercent)) && (this.unsentLookPrefs = null);
          let zp = 0;
          for (const {
              aux: Zp,
              payload: Op
            }
            of this.unsentOptions) {
            if (!pp.writeOptions(Zp, Op)) {
              if (pp.cursor > 0) break;
              this.optionsDropped++
            }
            zp++
          }
          zp > 0 && this.unsentOptions.splice(0, zp)
        } catch (op) {
          return this.crash(dp, op), !1
        }
        return !0
      }
      setHoldDraws(pp) {
        this.drawsHeld = pp
      }
      setUiPrefs(pp) {
        this.unsentUiPrefs = {
          ...pp
        }
      }
      setEnvPrefs(pp) {
        this.unsentEnvPrefs = {
          ...pp
        }
      }
      setLookPrefs(pp) {
        this.unsentLookPrefs = {
          ...pp
        }
      }
      queueOptions(pp, op) {
        return !this.isStopped && (op.byteLength > Zp.tc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: pp,
          payload: op
        }), !0))
      }
      setChunkCap(pp) {
        return this.callCore("setChunkCap", null, (op => op.vpp(pp)))
      }
      shedMemory(pp) {
        const op = this.callCore("shedMemory", null, (op => op.Mpp(pp)));
        return 0 === op ? null : op
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (pp => {
          pp.Zpp()
        }))
      }
      addDistanceInUse() {
        const pp = this.callCore("addDistanceInUse", null, (pp => pp.j_()));
        return 0 === pp ? null : pp
      }
      setChunkAddDistance(pp, op) {
        return this.callCore("setChunkAddDistance", !1, (gp => gp.Vpp(pp, op)))
      }
      setGameHost(pp) {
        return this.callCore("setGameHost", !1, (op => (op.h_(pp), this.gameHost = pp, !0)))
      }
      setAntiCheatProbes(pp) {
        return this.callCore("setAntiCheatProbes", !1, (op => op.rpp(pp)))
      }
      setAmbientOcclusion(pp) {
        this.callCore("setAmbientOcclusion", void 0, (op => {
          op.Upp(pp)
        }))
      }
      setPoseLod(pp) {
        this.callCore("setPoseLod", void 0, (op => {
          op.ypp(pp)
        }))
      }
      setReleaseHiddenDayNight(pp) {
        this.callCore("setReleaseHiddenDayNight", void 0, (op => {
          op.pY(pp)
        }))
      }
      setDebugLog(pp, op) {
        this.callCore(Yp, void 0, (gp => {
          gp.kb(pp, op)
        }))
      }
      takeDebugLog(pp) {
        return this.callCore(Yp, [], (op => op.Mb(pp)))
      }
      setTextureLayers(pp) {
        return this.callCore("setTextureLayers", !1, (op => op.Lpp(pp)))
      }
      setBlockColours(pp) {
        let {
          blocks: op,
          counts: gp,
          values: Zp
        } = pp;
        return this.callCore("setBlockColours", !1, (pp => pp.WH(op, gp, Zp)))
      }
      terrainTextureNames() {
        return this.callCore(xp, [], (pp => pp.Gpp()))
      }
      setTerrainTextures(pp, op, gp, Zp) {
        return this.callCore(xp, !1, (Tp => Tp.vY(pp, gp, op, Zp)))
      }
      setShaderPack(pp, op, gp, Zp, Tp, zp) {
        return this.callCore(Qp, !1, (Op => {
          var Dp, ap;
          return null !== (Dp = null === (ap = Op.FY) || void 0 === ap ? void 0 : ap.call(Op, pp, op, gp, Zp, Tp, zp)) && void 0 !== Dp && Dp
        }))
      }
      setShaderPackPreset(pp, op) {
        return this.callCore(Qp, !1, (gp => {
          var Zp, Tp;
          return null !== (Zp = null === (Tp = gp.iL) || void 0 === Tp ? void 0 : Tp.call(gp, pp, op)) && void 0 !== Zp && Zp
        }))
      }
      warmBeforeJoin(pp, op) {
        op !== tp.Joined && (0, Ip.e)(this.webGpu) || this.callCore(hp, void 0, (gp => {
          var Zp;
          null === (Zp = gp.E_) || void 0 === Zp || Zp.call(gp, pp, op)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(hp, null, (pp => {
          var op, gp;
          return null !== (op = null === (gp = pp.VY) || void 0 === gp ? void 0 : gp.call(pp)) && void 0 !== op ? op : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(Ep, null, (pp => {
          var op, gp;
          return null !== (op = null === (gp = pp.npp) || void 0 === gp ? void 0 : gp.call(pp)) && void 0 !== op ? op : null
        }))
      }
      setSunShadowTexture(pp, op, gp, Zp, Tp) {
        this.callCore(Ep, void 0, (zp => {
          var Op;
          null === (Op = zp.Jpp) || void 0 === Op || Op.call(zp, pp, op, gp, Zp, Tp)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(Ep, [], (pp => {
          var op, gp;
          return null !== (op = null === (gp = pp.mpp) || void 0 === gp ? void 0 : gp.call(pp)) && void 0 !== op ? op : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(Ep, null, (pp => {
          var op, gp;
          return null !== (op = null === (gp = pp.Xpp) || void 0 === gp ? void 0 : gp.call(pp)) && void 0 !== op ? op : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(rp, null, (pp => {
          var op, gp;
          return null !== (op = null === (gp = pp.kpp) || void 0 === gp ? void 0 : gp.call(pp)) && void 0 !== op ? op : null
        }))
      }
      callCore(pp, op, gp) {
        if (this.stopped) return op;
        try {
          return gp(this.core)
        } catch (Zp) {
          return this.crash(pp, Zp), op
        }
      }
      readEvents(pp) {
        this.netOffsets.length = 0;
        const op = this.headerView(),
          gp = op[Zp.pb.EventsPtr],
          Tp = op[Zp.pb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Tp) return Hp;
        const zp = [],
          Op = this.memory().buffer;
        if (gp % 4 !== 0 || gp + Tp > Op.byteLength) return this.crash(Pp, `events of ${Tp} bytes at ${gp} outside ${Op.byteLength} bytes of memory`), Hp;
        const Dp = new DataView(Op, gp, Tp),
          ap = this.rings.net,
          Bp = (op, gp) => op + gp <= pp ? ap.copyWritten(op, gp) : null;
        let Ip = 0;
        for (; Ip < Tp;) {
          const pp = Ip + Zp.Z,
            op = pp <= Tp ? Dp.getUint32(Ip, !0) : -1,
            ap = op >>> 16;
          if (op < 0 || ap > Tp - pp) return this.crash(Pp, `event record at ${Ip} overruns its ${Tp} bytes`), Hp;
          const sp = 65535 & op,
            Jp = op => Dp.getUint32(pp + 4 * op, !0);
          if (sp === Zp.ab.RawMessage) {
            const pp = ap >= Zp.cd.BYTES ? 65535 & Jp(1) : -1,
              op = pp === Zp.cd.STRING_TYPE,
              gp = ap === (op ? Zp.cd.STRING_TYPE_BYTES : Zp.cd.BYTES) ? Bp(Jp(2), Jp(3)) : null,
              Tp = op && gp ? Bp(Jp(4), Jp(5)) : null;
            if (!gp || op && !Tp) return this.crash(Pp, `RawMessage at ${Ip} of ${ap} bytes names bytes outside net-in`), Hp;
            this.netOffsets.push(Ip), zp.push({
              type: "message",
              conn: Jp(0),
              dD: pp,
              payloadKind: Jp(1) >>> 16,
              payload: gp,
              stringType: Tp ? ep.decode(Tp) : null
            })
          } else if (sp === Zp.ab.CoreErrors) {
            var lp, bp;
            const pp = ap >= 4 ? Jp(0) : -1;
            if (pp < 0 || pp > Zp.H.PAIRS_MAX || ap !== 4 * (Zp.H.FIXED_WORDS + Zp.H.PAIR_WORDS * pp)) return this.crash(Pp, `CoreErrors at ${Ip} of ${ap} bytes`), Hp;
            const op = [];
            for (let gp = 0; gp < pp; gp++) op.push({
              code: Jp(1 + 2 * gp),
              detail: Jp(2 + 2 * gp)
            });
            null === (lp = (bp = this.handlers).onCoreErrors) || void 0 === lp || lp.call(bp, op, Jp(1 + 2 * pp))
          } else if (sp === Zp.ab.RenderReload) {
            var jp, qp;
            if (ap !== Zp.nd.BYTES) return this.crash(Pp, `RenderReload at ${Ip} of ${ap} bytes`), Hp;
            null === (jp = (qp = this.handlers).onRenderReload) || void 0 === jp || jp.call(qp, Jp(0), Jp(1), Jp(2))
          } else if (sp === Zp.ab.JoinPreloadEnded) {
            var Cp, ip;
            if (ap !== Zp.Fb.BYTES) return this.crash(Pp, `JoinPreloadEnded at ${Ip} of ${ap} bytes`), Hp;
            null === (Cp = (ip = this.handlers).onJoinPreloadEnded) || void 0 === Cp || Cp.call(ip, {
              chunks: Jp(Zp.Fb.CHUNKS),
              bytes: Jp(Zp.Fb.BYTES_HELD),
              asked: Jp(Zp.Fb.ASKED),
              replaced: Jp(Zp.Fb.REPLACED),
              dropped: Jp(Zp.Fb.DROPPED)
            })
          } else if (sp === Zp.ab.Images) {
            var Up, rp;
            null === (Up = (rp = this.handlers).onImages) || void 0 === Up || Up.call(rp, new Uint8Array(Op.slice(gp + pp, gp + pp + ap)))
          } else if (sp === Zp.ab.ModelRequests)
            for (let gp = 0; gp < ap >>> 2; gp++) {
              var dp, Vp;
              null === (dp = (Vp = this.handlers).onModelRequest) || void 0 === dp || dp.call(Vp, Jp(gp))
            } else if (sp === Zp.ab.ModelTaken) {
              var vp, Sp;
              if (ap < 4) return this.crash(Pp, `ModelTaken at ${Ip} of ${ap} bytes`), Hp;
              const pp = new Uint32Array((ap >>> 2) - 1);
              for (let op = 0; op < pp.length; op++) pp[op] = Jp(1 + op);
              null === (vp = (Sp = this.handlers).onModelTaken) || void 0 === vp || vp.call(Sp, Jp(0), pp)
            } else if (sp === Zp.ab.TerrainTexturesWanted) {
            var Rp, Fp;
            if (0 !== ap) return this.crash(Pp, `TerrainTexturesWanted at ${Ip} of ${ap} bytes`), Hp;
            null === (Rp = (Fp = this.handlers).onTerrainTexturesWanted) || void 0 === Rp || Rp.call(Fp)
          } else if (sp === Zp.ab.KeepAliveDue) {
            var Ap, yp;
            if (ap > Zp.Ib) return this.crash(Pp, `KeepAliveDue at ${Ip} of ${ap} bytes`), Hp;
            null === (Ap = (yp = this.handlers).onKeepAlive) || void 0 === Ap || Ap.call(yp, new Uint8Array(Op, gp + pp, ap).slice())
          } else if (sp === Zp.ab.ConnectionState) {
            if (ap !== Zp.v) return this.crash(Pp, `ConnectionState at ${Ip} of ${ap} bytes`), Hp;
            this.netOffsets.push(Ip), zp.push({
              type: "connection",
              conn: Jp(0),
              phase: Jp(1),
              code: 0 | Jp(2)
            })
          } else if (sp === Zp.ab.EnvLighting || sp === Zp.ab.SkyImages) {
            if (ap !== (sp === Zp.ab.EnvLighting ? Zp.X : Zp.Kd)) return this.crash(Pp, `event ${sp} at ${Ip} of ${ap} bytes`), Hp;
            this.envEvents.push({
              kind: sp,
              payload: new Uint8Array(Op.slice(gp + pp, gp + pp + ap))
            })
          } else if (sp === Zp.ab.ReconnectGrace) {
            if (ap !== Zp.Lc) return this.crash(Pp, `ReconnectGrace at ${Ip} of ${ap} bytes`), Hp;
            const pp = Jp(2);
            this.graceEvents.push({
              conn: Jp(0),
              graceMs: Jp(1),
              sessionBased: 0 !== (pp & Zp.gd.SessionBased),
              replayOffer: 0 !== (pp & Zp.gd.ReplayOffer)
            })
          }
          Ip = pp + (0, Zp.Fe)(ap)
        }
        return zp
      }
      takeSends(pp) {
        this.atSendsStop = !0;
        try {
          pp()
        } catch (op) {
          this.crashOn(kp, op)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(pp) {
        this.forEachOut(Sp, "net-out", Zp.pb.NetOutPtr, Zp.pb.NetOutLen, Zp.lc, 0, ((op, gp, Tp, zp) => {
          const Op = (0, Zp.Ae)(gp);
          Op === Zp.nc.Frame ? pp((0, Zp.ze)(gp), Tp) : this.crash(Sp, `net-out record at ${zp} is kind ${Op}, not a frame`)
        }))
      }
      forEachWorkerOut(pp) {
        this.forEachOut(Rp, "worker-out", Zp.pb.WorkerOutPtr, Zp.pb.WorkerOutLen, Zp.Zd, 4, ((op, gp, Tp, zp) => {
          const Op = 255 & op,
            Dp = Op === Zp.le.Init ? this.initOf(Tp, zp) : Tp;
          null !== Dp && pp(Op, op >>> 8 & 16777215, Dp)
        }))
      }
      initOf(pp, op) {
        const gp = this.memory().buffer;
        if (pp.byteLength !== Zp.sb) return this.crash(Rp, `worker-out Init record at ${op} is ${pp.byteLength} bytes, not a view`), null;
        const Tp = new DataView(pp.buffer, pp.byteOffset, Zp.sb),
          zp = Tp.getUint32(0, !0),
          Op = Tp.getUint32(4, !0);
        return zp + Op > gp.byteLength ? (this.crash(Rp, `worker-out Init record at ${op} names ${Op} bytes at ${zp} outside ${gp.byteLength} bytes of memory`), null) : new Uint8Array(gp, zp, Op)
      }
      forEachOut(pp, op, gp, Tp, zp, Op, Dp) {
        if (!this.headerReadable()) return;
        const ap = this.headerView(),
          Bp = ap[gp],
          Ip = ap[Tp];
        if (0 === Ip) return;
        const lp = this.memory().buffer;
        if (Bp % 4 !== 0 || Bp + Ip > lp.byteLength) return void this.crash(pp, `${op} of ${Ip} bytes at ${Bp} outside ${lp.byteLength} bytes of memory`);
        const bp = new DataView(lp, Bp, Ip);
        let jp = 0;
        for (; jp < Ip;) {
          const gp = jp + zp,
            Tp = gp <= Ip ? bp.getUint32(jp + Op, !0) : -1;
          if (Tp < 0 || Tp > Ip - gp) return void this.crash(pp, `${op} record at ${jp} overruns its ${Ip} bytes`);
          if (Dp(bp.getUint32(jp, !0), bp.getUint32(jp + 4, !0), new Uint8Array(lp, Bp + gp, Tp), jp), this.stopped) return;
          jp = gp + (0, Zp.Fe)(Tp)
        }
      }
      forEachEvent(pp) {
        if (this.stopped || null === this.lastHeader) return;
        const op = this.headerView(),
          gp = op[Zp.pb.EventsPtr],
          Tp = op[Zp.pb.EventsLen];
        if (0 === Tp) return;
        const zp = this.memory().buffer;
        if (gp % 4 !== 0 || gp + Tp > zp.byteLength) return void this.crash(Pp, `events of ${Tp} bytes at ${gp} outside ${zp.byteLength} bytes of memory`);
        const Op = new DataView(zp, gp, Tp);
        let Dp = 0;
        for (; Dp < Tp;) {
          const op = Dp + Zp.Z,
            gp = op <= Tp ? Op.getUint32(Dp, !0) : -1,
            zp = gp >>> 16;
          if (gp < 0 || zp > Tp - op) return void this.crash(Pp, `event record at ${Dp} overruns its ${Tp} bytes`);
          pp(65535 & gp, Op, op, zp), Dp = op + (0, Zp.Fe)(zp)
        }
      }
      crashOn(pp, op) {
        op instanceof Tp.d ? this.crash(Pp, op.message) : this.crash(pp, op)
      }
      retire() {
        this.stopped = !0
      }
      crash(pp, op) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: pp,
          error: op,
          header: this.lastHeader
        }))
      }
      headerWord(pp) {
        return this.headerReadable() ? this.headerView()[pp] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(pp) {
        const op = this.loadCountWords();
        return null !== op && (pp.chunksReceived = op[Zp.Tb.ChunksReceived], pp.chunksCancelled = this.headerView()[Zp.pb.ChunksCancelled], pp.chunksStored = op[Zp.Tb.ChunksStored], pp.jobsSent = op[Zp.Tb.JobsSent], pp.jobsDone = op[Zp.Tb.JobsDone], pp.jobsInFlight = op[Zp.Tb.JobsInFlight], pp.workersLive = op[Zp.Tb.WorkersLive], pp.workersRetired = op[Zp.Tb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var pp, op;
        const gp = null !== (pp = null === (op = this.loadCountWords()) || void 0 === op ? void 0 : op[Zp.Tb.ViewQueuedPrograms]) && void 0 !== pp ? pp : 0;
        return 0 === gp ? null : gp - 1
      }
      readFirstViewWait(pp, op) {
        const gp = this.loadCountWords();
        return null === gp ? null : [gp[Zp.Tb.FirstViewLinkMs], gp[Zp.Tb.FirstViewTerrainMs], gp[Zp.Tb.FirstViewHeldMs], gp[Zp.Tb.FirstViewOtherMs], gp[Zp.Tb.FirstViewGaps], gp[Zp.Tb.FirstViewGapMs], pp, op]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const pp = this.core.Lb();
        if (0 === pp) return null;
        const op = this.memory().buffer;
        return op !== this.loadCountsBuffer && (this.loadCountsBuffer = op, this.loadCounts = new Uint32Array(op, pp, Zp.Kb)), this.loadCounts
      }
      headerView() {
        const pp = this.memory().buffer;
        return pp !== this.headerBuffer && (this.headerBuffer = pp, this.header = new Uint32Array(pp, this.core.oC(), Zp.ob)), this.header
      }
    }
  },
  40902: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      e: () => zp
    });
    var Zp = gp(7247);
    let Tp = null;

    function zp(pp) {
      Tp = {
        scanned: !1
      };
      try {
        return pp()
      } finally {
        Tp = null
      }
    }

    function Op() {
      const pp = Tp;
      if (null === pp) return (0, Zp.e)();
      const op = (0, Zp.e)(!pp.scanned);
      return pp.scanned = !0, op
    }
  },
  41012: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp
    });
    const Zp = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  40963: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap,
      f: () => zp,
      g: () => Op
    });
    var Zp = gp(5600),
      Tp = gp(5598);

    function zp(pp, op) {
      if (void 0 === pp.builtIn) return function(pp, op) {
        const gp = pp.filter((pp => (0, Zp.n)([pp], op))),
          Tp = pp => gp.some((op => op[pp]));
        return {
          sceneDepth: Tp("sceneDepth"),
          sunShadow: Tp("sunShadow"),
          airShadow: Tp("airShadow")
        }
      }(pp.variants, op);
      return {
        sceneDepth: (0, Tp.l)(op) && Tp.c[pp.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function Op(pp, op) {
      return op && function(pp) {
        return Dp.test(pp)
      }(pp) ? `${pp}_spot` : pp
    }
    const Dp = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function ap(pp) {
      if (void 0 === pp.builtIn) return "compiled";
      const op = pp.plantless ? "builtin_plantless" : "builtin",
        gp = (0, Tp.h)(pp.builtIn);
      return 0 === gp ? op : `${op}_levers${gp}`
    }
  },
  40569: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      h: () => zp,
      j: () => Bp
    });
    var Zp = gp(8);
    const Tp = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function zp(pp) {
      if (pp instanceof WebAssembly.RuntimeError) return !0;
      const op = pp instanceof Error ? pp.stack : void 0;
      return "string" === typeof op && Tp.test(op)
    }
    const Op = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Dp(pp) {
      var op;
      let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(pp instanceof Error) || !Op.test(pp.message)) return {};
      if (!("detached" in gp)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Zp.S)(null === (op = (0, Zp.L)(gp, "detached")) || void 0 === op ? void 0 : op.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const ap = 500;

    function Bp(pp) {
      let op = "[object Object]";
      try {
        op = String(pp)
      } catch {}
      if ("[object Object]" !== op) return op;
      try {
        var gp, Zp;
        return null !== (gp = null === (Zp = JSON.stringify(pp)) || void 0 === Zp ? void 0 : Zp.slice(0, ap)) && void 0 !== gp ? gp : op
      } catch {
        return op
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);