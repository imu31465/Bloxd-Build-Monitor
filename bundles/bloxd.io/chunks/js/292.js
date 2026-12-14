export const id = 292;
export const ids = [292];
export const modules = {
  40885: (YY, QY, bY) => {
    function lY(YY, QY, bY) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(YY, QY).getContext("2d", bY);
      const lY = document.createElement("canvas");
      return lY.width = YY, lY.height = QY, lY.getContext("2d", bY)
    }

    function HY(YY, QY) {
      return YY.getContext("2d", QY)
    }
    bY.d(QY, {
      b: () => HY,
      e: () => lY
    })
  },
  41103: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY
    });
    const lY = 1 << 20,
      HY = 1 << 21,
      vY = 1024,
      qY = 2048;

    function BY(YY, QY, bY) {
      const BY = YY + lY,
        VY = QY + vY,
        yY = bY + lY;
      return BY < 0 || BY >= HY || yY < 0 || yY >= HY || VY < 0 || VY >= qY ? -1 : (BY * HY + yY) * qY + VY
    }
  },
  41094: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY,
      f: () => qY,
      h: () => HY,
      k: () => vY,
      l: () => pY,
      m: () => yY,
      n: () => VY,
      r: () => BY
    });
    bY(5479);
    bY(41103);

    function lY(YY) {}

    function HY(YY) {}

    function vY(YY) {}

    function qY(YY) {}

    function BY(YY) {}

    function VY(YY, QY, bY) {}

    function yY(YY) {}

    function pY(YY) {}
  },
  41085: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => AY,
      g: () => xY,
      j: () => SY,
      n: () => wY,
      q: () => XY,
      u: () => zY,
      x: () => iY,
      A: () => GY,
      B: () => eY,
      E: () => DY,
      F: () => hY,
      G: () => sY,
      H: () => PY,
      K: () => EY,
      N: () => RY,
      Q: () => uY,
      T: () => WY
    });
    var lY = bY(7455),
      HY = bY(41092),
      vY = (bY(41094), bY(4));
    class qY {
      constructor(YY, QY) {
        this.memory = YY, this.access = QY, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new vY.k(0), this.f32 = new vY.g(0), this.u8 = new vY.c(0), this.dataView = new vY.j(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, vY.H)(this.memory()), this.u32 = new vY.k(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new vY.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new vY.c(this.buffer, this.ptr, this.capacity), this.dataView = new vY.j(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, vY.H)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(YY) {
        return !!this.fits(YY) || (this.dropped++, !1)
      }
      fits(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const bY = QY + YY;
        return bY <= this.capacity || bY <= lY.Oc && 0 !== this.access.reserve(bY) && (this.refresh(), bY <= this.capacity)
      }
      consume(YY) {
        const QY = this.cursor - YY;
        QY > 0 && YY > 0 && (this.ensureViews(), this.u8.copyWithin(0, YY, this.cursor)), this.cursor = QY > 0 ? QY : 0
      }
      writeRecord(YY, QY, bY, HY, vY) {
        if (!this.room(lY.jb)) return !1;
        const qY = this.cursor >>> 2;
        return this.u32[qY] = 65535 & YY | (65535 & QY) << 16, this.f32[qY + 1] = bY, this.f32[qY + 2] = HY, this.u32[qY + 3] = vY >>> 0, this.cursor += lY.jb, !0
      }
      writeOptions(YY, QY) {
        const bY = QY.byteLength,
          HY = lY.jb + (0, lY.Be)(bY);
        if (!this.fits(HY)) return !1;
        const vY = this.cursor,
          qY = vY >>> 2;
        this.u32[qY] = lY.lb.Options, this.u32[qY + 1] = bY, this.u32[qY + 2] = 0, this.u32[qY + 3] = YY >>> 0;
        const BY = vY + lY.jb;
        return this.u8.set(QY, BY), this.u8.fill(0, BY + bY, vY + HY), this.cursor += HY, !0
      }
      writeWorkerRecord(YY, QY, bY, HY, vY, qY) {
        const BY = qY.byteLength,
          VY = lY.Sd + (0, lY.Be)(BY);
        if (BY > lY.Qd) return this.dropped++, !1;
        if (!this.room(VY)) return !1;
        const yY = this.cursor,
          pY = yY >>> 2;
        this.u32[pY] = YY >>> 0, this.u32[pY + 1] = 65535 & QY | (65535 & bY) << 16, this.u32[pY + 2] = HY >>> 0, this.u32[pY + 3] = vY >>> 0, this.u32[pY + 4] = BY;
        const ZY = yY + lY.Sd;
        return this.u8.set(qY, ZY), this.u8.fill(0, ZY + BY, yY + VY), this.cursor += VY, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(YY, QY) {
        return this.writeNet(lY.dc.Frame, YY, QY)
      }
      writeOpen(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(lY.dc.Open, YY, VY(QY))
      }
      writeClose(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(lY.dc.Close, YY, VY(QY))
      }
      writeNet(YY, QY, bY) {
        const HY = bY.byteLength,
          vY = lY.ac + (0, lY.Be)(HY);
        if (HY > lY.Wb) return this.dropped++, !1;
        if (!this.room(vY)) return !1;
        const qY = this.cursor;
        this.u32[qY >>> 2] = HY, this.u32[1 + (qY >>> 2)] = (0, lY.ue)(YY, QY);
        const BY = qY + lY.ac;
        return this.u8.set(bY, BY), this.u8.fill(0, BY + HY, qY + vY), this.cursor += vY, !0
      }
      CZ(YY, QY, bY) {
        const HY = lY.s + (0, lY.Be)(bY);
        if (!this.room(HY)) return -1;
        const vY = this.cursor;
        this.u32[vY >>> 2] = 65535 & YY | (65535 & QY) << 16, this.u32[1 + (vY >>> 2)] = bY;
        const qY = vY + lY.s;
        return this.u8.fill(0, qY, vY + HY), this.cursor += HY, qY
      }
      growForCmd(YY) {
        return this.fits(lY.s + (0, lY.Be)(YY), 0)
      }
      writeCmd(YY, QY, bY) {
        const lY = this.CZ(YY, QY, bY.byteLength);
        return !(lY < 0) && (this.u8.set(bY, lY), !0)
      }
      copyWritten(YY, QY) {
        return this.ensureViews(), this.u8.slice(YY, YY + QY)
      }
    }
    const BY = new vY.c(0);

    function VY(YY) {
      if (0 === YY) return BY;
      const QY = new vY.c(lY._b);
      for (let bY = 0; bY < lY._b; bY++) QY[bY] = YY >>> 8 * bY & 255;
      return QY
    }
    class yY {
      constructor(YY, QY) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new qY(QY, {
          ptr: () => YY.mf(),
          capacity: () => YY.WYY(),
          reserve: QY => YY.yQY(QY)
        }), this.net = new qY(QY, {
          ptr: () => YY.TYY(),
          capacity: () => YY.XYY(),
          reserve: QY => YY.pQY(QY)
        }), this.worker = new qY(QY, {
          ptr: () => YY.OQY(),
          capacity: () => YY.uQY(),
          reserve: QY => YY.ZQY(QY)
        }), this.cmd = new qY(QY, {
          ptr: () => YY.GYY(),
          capacity: () => YY.eYY(),
          reserve: QY => YY.DYY(QY)
        })
      }
      reset(YY, QY, bY) {
        this.input.consume(YY), this.worker.consume(QY), this.cmd.consume(bY)
      }
    }
    var pY = bY(5666),
      ZY = bY(40810),
      fY = bY(4133),
      CY = bY(7450),
      oY = bY(41111);
    const FY = 1 << 24,
      xY = "coreFrame",
      KY = "fatalStatus",
      eY = "otherCall",
      DY = "coreRings",
      GY = "netIn",
      AY = "abi",
      LY = "netOut",
      mY = "workerOut",
      PY = "worldgenHost",
      rY = "eventWalker",
      jY = "netEvent",
      cY = "envEvent",
      hY = "sharedTables",
      wY = "inputAction",
      dY = "frameSends",
      gY = new Set([rY, jY, cY, dY, wY, hY]),
      zY = "wasmMemory",
      iY = "meshHost";

    function uY(YY, QY) {
      YY.forEachWorkerOut(((bY, HY, vY) => {
        if ((0, lY.ne)(bY)) try {
          var qY;
          null === (qY = QY.worldgen) || void 0 === qY || qY.take(bY, vY)
        } catch (VY) {
          YY.crash(PY, VY)
        } else try {
          var BY;
          null === (BY = QY.mesh) || void 0 === BY || BY.take(bY, HY, vY)
        } catch (VY) {
          YY.crash(iY, VY)
        }
      }))
    }
    const OY = 1048576;

    function WY(YY, QY) {
      let bY = !1;
      const lY = () => {
        bY = !1, QY()
      };
      return () => {
        !bY && YY.cursor >= OY && (bY = !0, queueMicrotask(lY))
      }
    }
    const tY = new Set([KY, eY, PY, iY]);

    function EY(YY) {
      return gY.has(YY.site) ? YY.error instanceof WebAssembly.RuntimeError || (0, HY.j)(YY.error) : !tY.has(YY.site) && YY.error instanceof Error
    }
    const UY = "events",
      NY = [],
      IY = "debugLog",
      sY = "terrainTextures",
      nY = "setShaderPack",
      MY = "sunShadowTextures",
      aY = "joinWarm",
      XY = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      TY = new TextDecoder;

    function RY(YY, QY) {
      const {
        site: bY,
        error: HY,
        header: vY
      } = YY, qY = vY ? (0, lY.je)(vY.lastError) : "noFrame", BY = `CORE-${bY===KY?qY:bY}`, VY = null === HY || void 0 === HY ? "" : ` ${(0,ZY.j)(HY)}`, yY = {
        site: bY,
        wasmBuild: QY.wasm,
        clientVersion: QY.client
      };
      return vY && (yY.status = String(vY.status), yY.lastError = qY, yY.lastErrorCode = String(vY.lastError), yY.lastErrorDetail = String(vY.lastErrorDetail), yY.errorCount = String(vY.errorCount), yY.frameIndex = String(vY.frameIndex), yY.tickIndex = String(vY.tickIndex)), {
        code: BY,
        message: `core ${bY}, last error ${qY};${VY}`,
        details: yY
      }
    }
    class SY {
      constructor(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = YY, this.memory = QY, this.handlers = bY, this.webGpu = lY, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: NY,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new yY(YY, QY)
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
      framePaces(YY) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.uYY(YY)
        } catch (QY) {
          return this.crash(xY, QY), !1
        }
      }
      renderMid(YY) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return lY.Pb.Refused;
        try {
          return this.core.wf(YY, this.rings.input.cursor)
        } catch (QY) {
          return this.crash(xY, QY), lY.Pb.Refused
        }
      }
      midRefusal(YY) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.MYY) return FY;
        try {
          return this.core.MYY(YY)
        } catch (QY) {
          return this.crash(xY, QY), FY
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(YY, QY) {
        var bY;
        let vY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: qY,
          net: BY,
          worker: VY,
          cmd: yY
        } = this.rings, pY = BY.cursor, ZY = QY && !this.drawsHeld;
        let fY = lY.H.Fatal;
        const FY = qY.cursor,
          eY = VY.cursor,
          DY = yY.cursor;
        let AY, LY = null;
        const mY = this.handlers.onSends;
        try {
          const QY = (ZY ? lY.V.Draws : 0) | (vY ? lY.V.NetAll : 0) | (mY ? lY.V.StopForSends : 0);
          fY = (0, oY.d)((() => {
            let bY = this.core.frame(YY, FY, BY.cursor, eY, QY, DY);
            for (; bY === lY.ud && mY;) {
              var HY;
              if (AY ??= null === (HY = this.gameHost) || void 0 === HY ? void 0 : HY.takeFault(), void 0 === AY && !this.takeSends(mY)) return lY.H.Fatal;
              bY = this.core.Ef()
            }
            return bY
          }))
        } catch (sY) {
          LY = {
            error: sY
          }
        }
        this.coreReturnedMs = performance.now(), AY ??= null === (bY = this.gameHost) || void 0 === bY ? void 0 : bY.takeFault();
        const PY = this.stopped || null !== LY || void 0 !== AY;
        this.rings.reset(PY ? qY.cursor : FY, PY ? VY.cursor : eY, PY ? yY.cursor : DY);
        const cY = null === LY && void 0 === AY,
          hY = cY && !this.stopped && fY === lY.H.Fatal && 0 === this.core.oF(),
          wY = cY && !hY ? this.headerView() : null,
          dY = hY ? {
            ...null !== (gY = this.lastHeader) && void 0 !== gY ? gY : (0, lY.Fe)(new Uint32Array(lY.X)),
            status: lY.H.Fatal,
            lastError: lY.F.CoreBusy,
            lastErrorDetail: 0
          } : null === wY ? null : (0, lY.Fe)(wY);
        var gY;
        null !== dY && (this.lastHeader = dY);
        const zY = null !== dY && fY !== lY.H.Fatal,
          iY = zY && null !== wY ? wY[lY._.NetInKept] : 0,
          uY = zY && iY <= pY && iY % 4 === 0 ? iY : null;
        var OY, WY;
        null !== dY && null !== uY && fY === lY.H.Errors && (null === (OY = (WY = this.handlers).onErrors) || void 0 === OY || OY.call(WY, dY));
        const tY = null === uY ? NY : this.readEvents(pY);
        if (BY.consume(pY - (null !== uY && void 0 !== uY ? uY : 0)), this.netKept = null !== uY && void 0 !== uY ? uY : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== LY) return this.crash(xY, void 0 === AY || AY instanceof HY.b ? LY.error : AY), !1;
        if (void 0 !== AY || null === dY) return this.crashOn(xY, AY), !1;
        if (hY) return this.crash(KY, null), !1;
        const EY = this.headerView()[lY._.FrameDraw];
        if (this.lastFrameKind = (0, CY.f)(ZY, EY), fY === lY.H.Fatal) return this.crash(KY, null), !1;
        if (null === uY) return this.crash(GY, `the core kept ${iY} of ${pY} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const YY = this.frameEvents,
            QY = this.headerView();
          YY.ptr = QY[lY._.EventsPtr], YY.len = QY[lY._.EventsLen], YY.net = tY, YY.kind = this.lastFrameKind;
          try {
            this.eventWalker(YY)
          } catch (sY) {
            return this.crashOn(rY, sY), !1
          }
          return this.handEnvEvents()
        }
        for (const lY of tY) {
          if (this.stopped) return !1;
          try {
            var UY, IY;
            null === (UY = (IY = this.handlers).onNetEvent) || void 0 === UY || UY.call(IY, lY)
          } catch (sY) {
            return this.crashOn(jY, sY), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const vY of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var YY, QY;
            null === (YY = (QY = this.handlers).onReconnectGrace) || void 0 === YY || YY.call(QY, vY)
          } catch (HY) {
            return this.crashOn(jY, HY), !1
          }
        }
        for (const vY of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var bY, lY;
            null === (bY = (lY = this.handlers).onEnvEvent) || void 0 === bY || bY.call(lY, vY)
          } catch (HY) {
            return this.crashOn(cY, HY), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(YY) {
        this.eventWalker = YY
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: YY
        } = this.rings;
        try {
          const QY = this.unsentUiPrefs;
          QY && YY.writeRecord(lY.lb.UiPrefs, 0, QY.nametagCutDistance, 0, (0, lY.Ge)(QY)) && (this.unsentUiPrefs = null);
          const bY = this.unsentEnvPrefs;
          bY && YY.writeRecord(lY.lb.EnvPrefs, (0, lY.me)(bY), bY.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const HY = this.unsentLookPrefs;
          HY && YY.writeRecord(lY.lb.Sensitivity, 0, HY.mouse, HY.touch, (0, fY.f)(HY.fovPercent)) && (this.unsentLookPrefs = null);
          let vY = 0;
          for (const {
              aux: lY,
              payload: qY
            }
            of this.unsentOptions) {
            if (!YY.writeOptions(lY, qY)) {
              if (YY.cursor > 0) break;
              this.optionsDropped++
            }
            vY++
          }
          vY > 0 && this.unsentOptions.splice(0, vY)
        } catch (QY) {
          return this.crash(DY, QY), !1
        }
        return !0
      }
      setHoldDraws(YY) {
        this.drawsHeld = YY
      }
      setUiPrefs(YY) {
        this.unsentUiPrefs = {
          ...YY
        }
      }
      setEnvPrefs(YY) {
        this.unsentEnvPrefs = {
          ...YY
        }
      }
      setLookPrefs(YY) {
        this.unsentLookPrefs = {
          ...YY
        }
      }
      queueOptions(YY, QY) {
        return !this.isStopped && (QY.byteLength > lY.fc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: YY,
          payload: QY
        }), !0))
      }
      setChunkCap(YY) {
        return this.callCore("setChunkCap", null, (QY => QY.DQY(YY)))
      }
      shedMemory(YY) {
        const QY = this.callCore("shedMemory", null, (QY => QY.hQY(YY)));
        return 0 === QY ? null : QY
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (YY => {
          YY.lQY()
        }))
      }
      addDistanceInUse() {
        const YY = this.callCore("addDistanceInUse", null, (YY => YY.fYY()));
        return 0 === YY ? null : YY
      }
      setChunkAddDistance(YY, QY) {
        return this.callCore("setChunkAddDistance", !1, (bY => bY.eQY(YY, QY)))
      }
      setGameHost(YY) {
        return this.callCore("setGameHost", !1, (QY => (QY.iYY(YY), this.gameHost = YY, !0)))
      }
      setAntiCheatProbes(YY) {
        return this.callCore("setAntiCheatProbes", !1, (QY => QY.xQY(YY)))
      }
      setAmbientOcclusion(YY) {
        this.callCore("setAmbientOcclusion", void 0, (QY => {
          QY.FQY(YY)
        }))
      }
      setPoseLod(YY) {
        this.callCore("setPoseLod", void 0, (QY => {
          QY.mQY(YY)
        }))
      }
      setReleaseHiddenDayNight(YY) {
        this.callCore("setReleaseHiddenDayNight", void 0, (QY => {
          QY.Nk(YY)
        }))
      }
      setDebugLog(YY, QY) {
        this.callCore(IY, void 0, (bY => {
          bY.gf(YY, QY)
        }))
      }
      takeDebugLog(YY) {
        return this.callCore(IY, [], (QY => QY.zf(YY)))
      }
      setTextureLayers(YY) {
        return this.callCore("setTextureLayers", !1, (QY => QY.jQY(YY)))
      }
      setBlockColours(YY) {
        let {
          blocks: QY,
          counts: bY,
          values: lY
        } = YY;
        return this.callCore("setBlockColours", !1, (YY => YY.Gk(QY, bY, lY)))
      }
      terrainTextureNames() {
        return this.callCore(sY, [], (YY => YY.iQY()))
      }
      setTerrainTextures(YY, QY, bY, lY) {
        return this.callCore(sY, !1, (HY => HY.I6(YY, bY, QY, lY)))
      }
      setShaderPack(YY, QY, bY, lY, HY, vY) {
        return this.callCore(nY, !1, (qY => {
          var BY, VY;
          return null !== (BY = null === (VY = qY.f4) || void 0 === VY ? void 0 : VY.call(qY, YY, QY, bY, lY, HY, vY)) && void 0 !== BY && BY
        }))
      }
      setShaderPackPreset(YY, QY) {
        return this.callCore(nY, !1, (bY => {
          var lY, HY;
          return null !== (lY = null === (HY = bY.iW) || void 0 === HY ? void 0 : HY.call(bY, YY, QY)) && void 0 !== lY && lY
        }))
      }
      warmBeforeJoin(YY, QY) {
        QY !== XY.Joined && (0, pY.f)(this.webGpu) || this.callCore(aY, void 0, (bY => {
          var lY;
          null === (lY = bY.zYY) || void 0 === lY || lY.call(bY, YY, QY)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(aY, null, (YY => {
          var QY, bY;
          return null !== (QY = null === (bY = YY.H6) || void 0 === bY ? void 0 : bY.call(YY)) && void 0 !== QY ? QY : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(MY, null, (YY => {
          var QY, bY;
          return null !== (QY = null === (bY = YY.wQY) || void 0 === bY ? void 0 : bY.call(YY)) && void 0 !== QY ? QY : null
        }))
      }
      setSunShadowTexture(YY, QY, bY, lY, HY) {
        this.callCore(MY, void 0, (vY => {
          var qY;
          null === (qY = vY.rQY) || void 0 === qY || qY.call(vY, YY, QY, bY, lY, HY)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(MY, [], (YY => {
          var QY, bY;
          return null !== (QY = null === (bY = YY.gQY) || void 0 === bY ? void 0 : bY.call(YY)) && void 0 !== QY ? QY : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(MY, null, (YY => {
          var QY, bY;
          return null !== (QY = null === (bY = YY.dQY) || void 0 === bY ? void 0 : bY.call(YY)) && void 0 !== QY ? QY : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(eY, null, (YY => {
          var QY, bY;
          return null !== (QY = null === (bY = YY.cQY) || void 0 === bY ? void 0 : bY.call(YY)) && void 0 !== QY ? QY : null
        }))
      }
      callCore(YY, QY, bY) {
        if (this.stopped) return QY;
        try {
          return bY(this.core)
        } catch (lY) {
          return this.crash(YY, lY), QY
        }
      }
      readEvents(YY) {
        this.netOffsets.length = 0;
        const QY = this.headerView(),
          bY = QY[lY._.EventsPtr],
          HY = QY[lY._.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === HY) return NY;
        const vY = [],
          qY = this.memory().buffer;
        if (bY % 4 !== 0 || bY + HY > qY.byteLength) return this.crash(UY, `events of ${HY} bytes at ${bY} outside ${qY.byteLength} bytes of memory`), NY;
        const BY = new DataView(qY, bY, HY),
          VY = this.rings.net,
          yY = (QY, bY) => QY + bY <= YY ? VY.copyWritten(QY, bY) : null;
        let pY = 0;
        for (; pY < HY;) {
          const YY = pY + lY.P,
            QY = YY <= HY ? BY.getUint32(pY, !0) : -1,
            VY = QY >>> 16;
          if (QY < 0 || VY > HY - YY) return this.crash(UY, `event record at ${pY} overruns its ${HY} bytes`), NY;
          const cY = 65535 & QY,
            hY = QY => BY.getUint32(YY + 4 * QY, !0);
          if (cY === lY.Q.RawMessage) {
            const YY = VY >= lY.Qc.BYTES ? 65535 & hY(1) : -1,
              QY = YY === lY.Qc.STRING_TYPE,
              bY = VY === (QY ? lY.Qc.STRING_TYPE_BYTES : lY.Qc.BYTES) ? yY(hY(2), hY(3)) : null,
              HY = QY && bY ? yY(hY(4), hY(5)) : null;
            if (!bY || QY && !HY) return this.crash(UY, `RawMessage at ${pY} of ${VY} bytes names bytes outside net-in`), NY;
            this.netOffsets.push(pY), vY.push({
              type: "message",
              conn: hY(0),
              vB: YY,
              payloadKind: hY(1) >>> 16,
              payload: bY,
              stringType: HY ? TY.decode(HY) : null
            })
          } else if (cY === lY.Q.CoreErrors) {
            var ZY, fY;
            const YY = VY >= 4 ? hY(0) : -1;
            if (YY < 0 || YY > lY.E.PAIRS_MAX || VY !== 4 * (lY.E.FIXED_WORDS + lY.E.PAIR_WORDS * YY)) return this.crash(UY, `CoreErrors at ${pY} of ${VY} bytes`), NY;
            const QY = [];
            for (let bY = 0; bY < YY; bY++) QY.push({
              code: hY(1 + 2 * bY),
              detail: hY(2 + 2 * bY)
            });
            null === (ZY = (fY = this.handlers).onCoreErrors) || void 0 === ZY || ZY.call(fY, QY, hY(1 + 2 * YY))
          } else if (cY === lY.Q.RenderReload) {
            var CY, oY;
            if (VY !== lY._c.BYTES) return this.crash(UY, `RenderReload at ${pY} of ${VY} bytes`), NY;
            null === (CY = (oY = this.handlers).onRenderReload) || void 0 === CY || CY.call(oY, hY(0), hY(1), hY(2))
          } else if (cY === lY.Q.JoinPreloadEnded) {
            var FY, xY;
            if (VY !== lY.qb.BYTES) return this.crash(UY, `JoinPreloadEnded at ${pY} of ${VY} bytes`), NY;
            null === (FY = (xY = this.handlers).onJoinPreloadEnded) || void 0 === FY || FY.call(xY, {
              chunks: hY(lY.qb.CHUNKS),
              bytes: hY(lY.qb.BYTES_HELD),
              asked: hY(lY.qb.ASKED),
              replaced: hY(lY.qb.REPLACED),
              dropped: hY(lY.qb.DROPPED)
            })
          } else if (cY === lY.Q.Images) {
            var KY, eY;
            null === (KY = (eY = this.handlers).onImages) || void 0 === KY || KY.call(eY, new Uint8Array(qY.slice(bY + YY, bY + YY + VY)))
          } else if (cY === lY.Q.ModelRequests)
            for (let bY = 0; bY < VY >>> 2; bY++) {
              var DY, GY;
              null === (DY = (GY = this.handlers).onModelRequest) || void 0 === DY || DY.call(GY, hY(bY))
            } else if (cY === lY.Q.ModelTaken) {
              var AY, LY;
              if (VY < 4) return this.crash(UY, `ModelTaken at ${pY} of ${VY} bytes`), NY;
              const YY = new Uint32Array((VY >>> 2) - 1);
              for (let QY = 0; QY < YY.length; QY++) YY[QY] = hY(1 + QY);
              null === (AY = (LY = this.handlers).onModelTaken) || void 0 === AY || AY.call(LY, hY(0), YY)
            } else if (cY === lY.Q.TerrainTexturesWanted) {
            var mY, PY;
            if (0 !== VY) return this.crash(UY, `TerrainTexturesWanted at ${pY} of ${VY} bytes`), NY;
            null === (mY = (PY = this.handlers).onTerrainTexturesWanted) || void 0 === mY || mY.call(PY)
          } else if (cY === lY.Q.KeepAliveDue) {
            var rY, jY;
            if (VY > lY.ub) return this.crash(UY, `KeepAliveDue at ${pY} of ${VY} bytes`), NY;
            null === (rY = (jY = this.handlers).onKeepAlive) || void 0 === rY || rY.call(jY, new Uint8Array(qY, bY + YY, VY).slice())
          } else if (cY === lY.Q.ConnectionState) {
            if (VY !== lY.v) return this.crash(UY, `ConnectionState at ${pY} of ${VY} bytes`), NY;
            this.netOffsets.push(pY), vY.push({
              type: "connection",
              conn: hY(0),
              phase: hY(1),
              code: 0 | hY(2)
            })
          } else if (cY === lY.Q.EnvLighting || cY === lY.Q.SkyImages) {
            if (VY !== (cY === lY.Q.EnvLighting ? lY.N : lY.Cd)) return this.crash(UY, `event ${cY} at ${pY} of ${VY} bytes`), NY;
            this.envEvents.push({
              kind: cY,
              payload: new Uint8Array(qY.slice(bY + YY, bY + YY + VY))
            })
          } else if (cY === lY.Q.ReconnectGrace) {
            if (VY !== lY.sc) return this.crash(UY, `ReconnectGrace at ${pY} of ${VY} bytes`), NY;
            const YY = hY(2);
            this.graceEvents.push({
              conn: hY(0),
              graceMs: hY(1),
              sessionBased: 0 !== (YY & lY.Sc.SessionBased),
              replayOffer: 0 !== (YY & lY.Sc.ReplayOffer)
            })
          }
          pY = YY + (0, lY.Be)(VY)
        }
        return vY
      }
      takeSends(YY) {
        this.atSendsStop = !0;
        try {
          YY()
        } catch (QY) {
          this.crashOn(dY, QY)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(YY) {
        this.forEachOut(LY, "net-out", lY._.NetOutPtr, lY._.NetOutLen, lY.ac, 0, ((QY, bY, HY, vY) => {
          const qY = (0, lY.se)(bY);
          qY === lY.dc.Frame ? YY((0, lY.pe)(bY), HY) : this.crash(LY, `net-out record at ${vY} is kind ${qY}, not a frame`)
        }))
      }
      forEachWorkerOut(YY) {
        this.forEachOut(mY, "worker-out", lY._.WorkerOutPtr, lY._.WorkerOutLen, lY.Pd, 4, ((QY, bY, HY, vY) => {
          const qY = 255 & QY,
            BY = qY === lY.ce.Init ? this.initOf(HY, vY) : HY;
          null !== BY && YY(qY, QY >>> 8 & 16777215, BY)
        }))
      }
      initOf(YY, QY) {
        const bY = this.memory().buffer;
        if (YY.byteLength !== lY.bb) return this.crash(mY, `worker-out Init record at ${QY} is ${YY.byteLength} bytes, not a view`), null;
        const HY = new DataView(YY.buffer, YY.byteOffset, lY.bb),
          vY = HY.getUint32(0, !0),
          qY = HY.getUint32(4, !0);
        return vY + qY > bY.byteLength ? (this.crash(mY, `worker-out Init record at ${QY} names ${qY} bytes at ${vY} outside ${bY.byteLength} bytes of memory`), null) : new Uint8Array(bY, vY, qY)
      }
      forEachOut(YY, QY, bY, HY, vY, qY, BY) {
        if (!this.headerReadable()) return;
        const VY = this.headerView(),
          yY = VY[bY],
          pY = VY[HY];
        if (0 === pY) return;
        const ZY = this.memory().buffer;
        if (yY % 4 !== 0 || yY + pY > ZY.byteLength) return void this.crash(YY, `${QY} of ${pY} bytes at ${yY} outside ${ZY.byteLength} bytes of memory`);
        const fY = new DataView(ZY, yY, pY);
        let CY = 0;
        for (; CY < pY;) {
          const bY = CY + vY,
            HY = bY <= pY ? fY.getUint32(CY + qY, !0) : -1;
          if (HY < 0 || HY > pY - bY) return void this.crash(YY, `${QY} record at ${CY} overruns its ${pY} bytes`);
          if (BY(fY.getUint32(CY, !0), fY.getUint32(CY + 4, !0), new Uint8Array(ZY, yY + bY, HY), CY), this.stopped) return;
          CY = bY + (0, lY.Be)(HY)
        }
      }
      forEachEvent(YY) {
        if (this.stopped || null === this.lastHeader) return;
        const QY = this.headerView(),
          bY = QY[lY._.EventsPtr],
          HY = QY[lY._.EventsLen];
        if (0 === HY) return;
        const vY = this.memory().buffer;
        if (bY % 4 !== 0 || bY + HY > vY.byteLength) return void this.crash(UY, `events of ${HY} bytes at ${bY} outside ${vY.byteLength} bytes of memory`);
        const qY = new DataView(vY, bY, HY);
        let BY = 0;
        for (; BY < HY;) {
          const QY = BY + lY.P,
            bY = QY <= HY ? qY.getUint32(BY, !0) : -1,
            vY = bY >>> 16;
          if (bY < 0 || vY > HY - QY) return void this.crash(UY, `event record at ${BY} overruns its ${HY} bytes`);
          YY(65535 & bY, qY, QY, vY), BY = QY + (0, lY.Be)(vY)
        }
      }
      crashOn(YY, QY) {
        QY instanceof HY.b ? this.crash(UY, QY.message) : this.crash(YY, QY)
      }
      retire() {
        this.stopped = !0
      }
      crash(YY, QY) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: YY,
          error: QY,
          header: this.lastHeader
        }))
      }
      headerWord(YY) {
        return this.headerReadable() ? this.headerView()[YY] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(YY) {
        const QY = this.loadCountWords();
        return null !== QY && (YY.chunksReceived = QY[lY.Hb.ChunksReceived], YY.chunksCancelled = this.headerView()[lY._.ChunksCancelled], YY.chunksStored = QY[lY.Hb.ChunksStored], YY.jobsSent = QY[lY.Hb.JobsSent], YY.jobsDone = QY[lY.Hb.JobsDone], YY.jobsInFlight = QY[lY.Hb.JobsInFlight], YY.workersLive = QY[lY.Hb.WorkersLive], YY.workersRetired = QY[lY.Hb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var YY, QY;
        const bY = null !== (YY = null === (QY = this.loadCountWords()) || void 0 === QY ? void 0 : QY[lY.Hb.ViewQueuedPrograms]) && void 0 !== YY ? YY : 0;
        return 0 === bY ? null : bY - 1
      }
      readFirstViewWait(YY, QY) {
        const bY = this.loadCountWords();
        return null === bY ? null : [bY[lY.Hb.FirstViewLinkMs], bY[lY.Hb.FirstViewTerrainMs], bY[lY.Hb.FirstViewHeldMs], bY[lY.Hb.FirstViewOtherMs], bY[lY.Hb.FirstViewGaps], bY[lY.Hb.FirstViewGapMs], YY, QY]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const YY = this.core.df();
        if (0 === YY) return null;
        const QY = this.memory().buffer;
        return QY !== this.loadCountsBuffer && (this.loadCountsBuffer = QY, this.loadCounts = new Uint32Array(QY, YY, lY.xb)), this.loadCounts
      }
      headerView() {
        const YY = this.memory().buffer;
        return YY !== this.headerBuffer && (this.headerBuffer = YY, this.header = new Uint32Array(YY, this.core.oF(), lY.X)), this.header
      }
    }
  },
  41111: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY,
      d: () => vY
    });
    var lY = bY(7289);
    let HY = null;

    function vY(YY) {
      HY = {
        scanned: !1
      };
      try {
        return YY()
      } finally {
        HY = null
      }
    }

    function qY() {
      const YY = HY;
      if (null === YY) return (0, lY.c)();
      const QY = (0, lY.c)(!YY.scanned);
      return YY.scanned = !0, QY
    }
  },
  41216: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY
    });
    const lY = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  41180: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      f: () => vY,
      g: () => qY
    });
    var lY = bY(5501),
      HY = bY(5493);

    function vY(YY, QY) {
      if (void 0 === YY.builtIn) return function(YY, QY) {
        const bY = YY.filter((YY => (0, lY.k)([YY], QY))),
          HY = YY => bY.some((QY => QY[YY]));
        return {
          sceneDepth: HY("sceneDepth"),
          sunShadow: HY("sunShadow"),
          airShadow: HY("airShadow")
        }
      }(YY.variants, QY);
      return {
        sceneDepth: (0, HY.m)(QY) && HY.b[YY.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function qY(YY, QY) {
      return QY && function(YY) {
        return BY.test(YY)
      }(YY) ? `${YY}_spot` : YY
    }
    const BY = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function VY(YY) {
      if (void 0 === YY.builtIn) return "compiled";
      const QY = YY.plantless ? "builtin_plantless" : "builtin",
        bY = (0, HY.i)(YY.builtIn);
      return 0 === bY ? QY : `${QY}_levers${bY}`
    }
  },
  40810: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      f: () => vY,
      j: () => yY
    });
    var lY = bY(4);
    const HY = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function vY(YY) {
      if (YY instanceof WebAssembly.RuntimeError) return !0;
      const QY = YY instanceof Error ? YY.stack : void 0;
      return "string" === typeof QY && HY.test(QY)
    }
    const qY = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function BY(YY) {
      var QY;
      let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(YY instanceof Error) || !qY.test(YY.message)) return {};
      if (!("detached" in bY)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, lY.T)(null === (QY = (0, lY.L)(bY, "detached")) || void 0 === QY ? void 0 : QY.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const VY = 500;

    function yY(YY) {
      let QY = "[object Object]";
      try {
        QY = String(YY)
      } catch {}
      if ("[object Object]" !== QY) return QY;
      try {
        var bY, lY;
        return null !== (bY = null === (lY = JSON.stringify(YY)) || void 0 === lY ? void 0 : lY.slice(0, VY)) && void 0 !== bY ? bY : QY
      } catch {
        return QY
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);