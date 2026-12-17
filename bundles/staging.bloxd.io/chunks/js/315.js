export const id = 315;
export const ids = [315];
export const modules = {
  41232: (OO, DO, MO) => {
    function TO(OO, DO, MO) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(OO, DO).getContext("2d", MO);
      const TO = document.createElement("canvas");
      return TO.width = OO, TO.height = DO, TO.getContext("2d", MO)
    }

    function SO(OO, DO) {
      return OO.getContext("2d", DO)
    }
    MO.d(DO, {
      b: () => SO,
      c: () => TO
    })
  },
  41504: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO
    });
    const TO = 1 << 20,
      SO = 1 << 21,
      HO = 1024,
      IO = 2048;

    function uO(OO, DO, MO) {
      const uO = OO + TO,
        kO = DO + HO,
        aO = MO + TO;
      return uO < 0 || uO >= SO || aO < 0 || aO >= SO || kO < 0 || kO >= IO ? -1 : (uO * SO + aO) * IO + kO
    }
  },
  41500: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO,
      f: () => IO,
      g: () => SO,
      i: () => HO,
      l: () => QO,
      n: () => aO,
      q: () => kO,
      u: () => uO
    });
    MO(5639);
    MO(41504);

    function TO(OO) {}

    function SO(OO) {}

    function HO(OO) {}

    function IO(OO) {}

    function uO(OO) {}

    function kO(OO, DO, MO) {}

    function aO(OO) {}

    function QO(OO) {}
  },
  41490: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => ZO,
      e: () => xO,
      f: () => bO,
      g: () => yO,
      j: () => oO,
      l: () => WO,
      m: () => fO,
      p: () => CO,
      r: () => pO,
      s: () => wO,
      t: () => eO,
      u: () => BO,
      w: () => sO,
      z: () => hO,
      B: () => VO,
      D: () => NO,
      H: () => dO
    });
    var TO = MO(7734),
      SO = MO(41494),
      HO = (MO(41500), MO(6));
    class IO {
      constructor(OO, DO) {
        this.memory = OO, this.access = DO, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new HO.k(0), this.f32 = new HO.f(0), this.u8 = new HO.b(0), this.dataView = new HO.j(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, HO.G)(this.memory()), this.u32 = new HO.k(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new HO.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new HO.b(this.buffer, this.ptr, this.capacity), this.dataView = new HO.j(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, HO.G)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(OO) {
        return !!this.fits(OO) || (this.dropped++, !1)
      }
      fits(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const MO = DO + OO;
        return MO <= this.capacity || MO <= TO.Hc && 0 !== this.access.reserve(MO) && (this.refresh(), MO <= this.capacity)
      }
      consume(OO) {
        const DO = this.cursor - OO;
        DO > 0 && OO > 0 && (this.ensureViews(), this.u8.copyWithin(0, OO, this.cursor)), this.cursor = DO > 0 ? DO : 0
      }
      writeRecord(OO, DO, MO, SO, HO) {
        if (!this.room(TO.pb)) return !1;
        const IO = this.cursor >>> 2;
        return this.u32[IO] = 65535 & OO | (65535 & DO) << 16, this.f32[IO + 1] = MO, this.f32[IO + 2] = SO, this.u32[IO + 3] = HO >>> 0, this.cursor += TO.pb, !0
      }
      writeOptions(OO, DO) {
        const MO = DO.byteLength,
          SO = TO.pb + (0, TO.re)(MO);
        if (!this.fits(SO)) return !1;
        const HO = this.cursor,
          IO = HO >>> 2;
        this.u32[IO] = TO.rb.Options, this.u32[IO + 1] = MO, this.u32[IO + 2] = 0, this.u32[IO + 3] = OO >>> 0;
        const uO = HO + TO.pb;
        return this.u8.set(DO, uO), this.u8.fill(0, uO + MO, HO + SO), this.cursor += SO, !0
      }
      writeWorkerRecord(OO, DO, MO, SO, HO, IO) {
        const uO = IO.byteLength,
          kO = TO.Md + (0, TO.re)(uO);
        if (uO > TO.Jd) return this.dropped++, !1;
        if (!this.room(kO)) return !1;
        const aO = this.cursor,
          QO = aO >>> 2;
        this.u32[QO] = OO >>> 0, this.u32[QO + 1] = 65535 & DO | (65535 & MO) << 16, this.u32[QO + 2] = SO >>> 0, this.u32[QO + 3] = HO >>> 0, this.u32[QO + 4] = uO;
        const LO = aO + TO.Md;
        return this.u8.set(IO, LO), this.u8.fill(0, LO + uO, aO + kO), this.cursor += kO, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(OO, DO) {
        return this.writeNet(TO.$b.Frame, OO, DO)
      }
      writeOpen(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(TO.$b.Open, OO, kO(DO))
      }
      writeClose(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(TO.$b.Close, OO, kO(DO))
      }
      writeNet(OO, DO, MO) {
        const SO = MO.byteLength,
          HO = TO.Zb + (0, TO.re)(SO);
        if (SO > TO.Wb) return this.dropped++, !1;
        if (!this.room(HO)) return !1;
        const IO = this.cursor;
        this.u32[IO >>> 2] = SO, this.u32[1 + (IO >>> 2)] = (0, TO.ne)(OO, DO);
        const uO = IO + TO.Zb;
        return this.u8.set(MO, uO), this.u8.fill(0, uO + SO, IO + HO), this.cursor += HO, !0
      }
      AL(OO, DO, MO) {
        const SO = TO.r + (0, TO.re)(MO);
        if (!this.room(SO)) return -1;
        const HO = this.cursor;
        this.u32[HO >>> 2] = 65535 & OO | (65535 & DO) << 16, this.u32[1 + (HO >>> 2)] = MO;
        const IO = HO + TO.r;
        return this.u8.fill(0, IO, HO + SO), this.cursor += SO, IO
      }
      growForCmd(OO) {
        return this.fits(TO.r + (0, TO.re)(OO), 0)
      }
      writeCmd(OO, DO, MO) {
        const TO = this.AL(OO, DO, MO.byteLength);
        return !(TO < 0) && (this.u8.set(MO, TO), !0)
      }
      copyWritten(OO, DO) {
        return this.ensureViews(), this.u8.slice(OO, OO + DO)
      }
    }
    const uO = new HO.b(0);

    function kO(OO) {
      if (0 === OO) return uO;
      const DO = new HO.b(TO.Xb);
      for (let MO = 0; MO < TO.Xb; MO++) DO[MO] = OO >>> 8 * MO & 255;
      return DO
    }
    class aO {
      constructor(OO, DO) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new IO(DO, {
          ptr: () => OO.Ag(),
          capacity: () => OO.J_(),
          reserve: DO => OO.pOO(DO)
        }), this.net = new IO(DO, {
          ptr: () => OO.DOO(),
          capacity: () => OO.q4(),
          reserve: DO => OO.wOO(DO)
        }), this.worker = new IO(DO, {
          ptr: () => OO.VOO(),
          capacity: () => OO.vOO(),
          reserve: DO => OO.ZOO(DO)
        }), this.cmd = new IO(DO, {
          ptr: () => OO.T_(),
          capacity: () => OO.w6(),
          reserve: DO => OO.M_(DO)
        })
      }
      reset(OO, DO, MO) {
        this.input.consume(OO), this.worker.consume(DO), this.cmd.consume(MO)
      }
    }
    var QO = MO(5853),
      LO = MO(41164),
      gO = MO(4209),
      zO = MO(7729),
      EO = MO(41509);
    const PO = 1 << 24,
      xO = "coreFrame",
      XO = "fatalStatus",
      pO = "otherCall",
      wO = "coreRings",
      CO = "netIn",
      ZO = "abi",
      KO = "netOut",
      UO = "workerOut",
      sO = "worldgenHost",
      AO = "eventWalker",
      RO = "netEvent",
      jO = "envEvent",
      eO = "sharedTables",
      yO = "inputAction",
      iO = "frameSends",
      YO = new Set([AO, RO, jO, iO, yO, eO]),
      WO = "wasmMemory",
      fO = "meshHost";

    function NO(OO, DO) {
      OO.forEachWorkerOut(((MO, SO, HO) => {
        if ((0, TO.fe)(MO)) try {
          var IO;
          null === (IO = DO.worldgen) || void 0 === IO || IO.take(MO, HO)
        } catch (kO) {
          OO.crash(sO, kO)
        } else try {
          var uO;
          null === (uO = DO.mesh) || void 0 === uO || uO.take(MO, SO, HO)
        } catch (kO) {
          OO.crash(fO, kO)
        }
      }))
    }
    const lO = 1048576;

    function dO(OO, DO) {
      let MO = !1;
      const TO = () => {
        MO = !1, DO()
      };
      return () => {
        !MO && OO.cursor >= lO && (MO = !0, queueMicrotask(TO))
      }
    }
    const qO = new Set([XO, pO, sO, fO]);

    function hO(OO) {
      return YO.has(OO.site) ? OO.error instanceof WebAssembly.RuntimeError || (0, SO.m)(OO.error) : !qO.has(OO.site) && OO.error instanceof Error
    }
    const rO = "events",
      cO = [],
      JO = "debugLog",
      BO = "terrainTextures",
      mO = "setShaderPack",
      FO = "sunShadowTextures",
      tO = "joinWarm",
      oO = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      vO = new TextDecoder;

    function VO(OO, DO) {
      const {
        site: MO,
        error: SO,
        header: HO
      } = OO, IO = HO ? (0, TO.be)(HO.lastError) : "noFrame", uO = `CORE-${MO===XO?IO:MO}`, kO = null === SO || void 0 === SO ? "" : ` ${(0,LO.l)(SO)}`, aO = {
        site: MO,
        wasmBuild: DO.wasm,
        clientVersion: DO.client
      };
      return HO && (aO.status = String(HO.status), aO.lastError = IO, aO.lastErrorCode = String(HO.lastError), aO.lastErrorDetail = String(HO.lastErrorDetail), aO.errorCount = String(HO.errorCount), aO.frameIndex = String(HO.frameIndex), aO.tickIndex = String(HO.tickIndex)), {
        code: uO,
        message: `core ${MO}, last error ${IO};${kO}`,
        details: aO
      }
    }
    class bO {
      constructor(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = OO, this.memory = DO, this.handlers = MO, this.webGpu = TO, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: cO,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new aO(OO, DO)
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
      framePaces(OO) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.l_(OO)
        } catch (DO) {
          return this.crash(xO, DO), !1
        }
      }
      renderMid(OO) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return TO.Nb.Refused;
        try {
          return this.core.ig(OO, this.rings.input.cursor)
        } catch (DO) {
          return this.crash(xO, DO), TO.Nb.Refused
        }
      }
      midRefusal(OO) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.K4) return PO;
        try {
          return this.core.K4(OO)
        } catch (DO) {
          return this.crash(xO, DO), PO
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(OO, DO) {
        var MO;
        let HO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: IO,
          net: uO,
          worker: kO,
          cmd: aO
        } = this.rings, QO = uO.cursor, LO = DO && !this.drawsHeld;
        let gO = TO.K.Fatal;
        const PO = IO.cursor,
          pO = kO.cursor,
          wO = aO.cursor;
        let ZO, KO = null;
        const UO = this.handlers.onSends;
        try {
          const DO = (LO ? TO.ab.Draws : 0) | (HO ? TO.ab.NetAll : 0) | (UO ? TO.ab.StopForSends : 0);
          gO = (0, EO.f)((() => {
            let MO = this.core.frame(OO, PO, uO.cursor, pO, DO, wO);
            for (; MO === TO.nd && UO;) {
              var SO;
              if (ZO ??= null === (SO = this.gameHost) || void 0 === SO ? void 0 : SO.takeFault(), void 0 === ZO && !this.takeSends(UO)) return TO.K.Fatal;
              MO = this.core.hg()
            }
            return MO
          }))
        } catch (BO) {
          KO = {
            error: BO
          }
        }
        this.coreReturnedMs = performance.now(), ZO ??= null === (MO = this.gameHost) || void 0 === MO ? void 0 : MO.takeFault();
        const sO = this.stopped || null !== KO || void 0 !== ZO;
        this.rings.reset(sO ? IO.cursor : PO, sO ? kO.cursor : pO, sO ? aO.cursor : wO);
        const jO = null === KO && void 0 === ZO,
          eO = jO && !this.stopped && gO === TO.K.Fatal && 0 === this.core.CP(),
          yO = jO && !eO ? this.headerView() : null,
          iO = eO ? {
            ...null !== (YO = this.lastHeader) && void 0 !== YO ? YO : (0, TO.ue)(new Uint32Array(TO.db)),
            status: TO.K.Fatal,
            lastError: TO.I.CoreBusy,
            lastErrorDetail: 0
          } : null === yO ? null : (0, TO.ue)(yO);
        var YO;
        null !== iO && (this.lastHeader = iO);
        const WO = null !== iO && gO !== TO.K.Fatal,
          fO = WO && null !== yO ? yO[TO.gb.NetInKept] : 0,
          NO = WO && fO <= QO && fO % 4 === 0 ? fO : null;
        var lO, dO;
        null !== iO && null !== NO && gO === TO.K.Errors && (null === (lO = (dO = this.handlers).onErrors) || void 0 === lO || lO.call(dO, iO));
        const qO = null === NO ? cO : this.readEvents(QO);
        if (uO.consume(QO - (null !== NO && void 0 !== NO ? NO : 0)), this.netKept = null !== NO && void 0 !== NO ? NO : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== KO) return this.crash(xO, void 0 === ZO || ZO instanceof SO.d ? KO.error : ZO), !1;
        if (void 0 !== ZO || null === iO) return this.crashOn(xO, ZO), !1;
        if (eO) return this.crash(XO, null), !1;
        const hO = this.headerView()[TO.gb.FrameDraw];
        if (this.lastFrameKind = (0, zO.e)(LO, hO), gO === TO.K.Fatal) return this.crash(XO, null), !1;
        if (null === NO) return this.crash(CO, `the core kept ${fO} of ${QO} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const OO = this.frameEvents,
            DO = this.headerView();
          OO.ptr = DO[TO.gb.EventsPtr], OO.len = DO[TO.gb.EventsLen], OO.net = qO, OO.kind = this.lastFrameKind;
          try {
            this.eventWalker(OO)
          } catch (BO) {
            return this.crashOn(AO, BO), !1
          }
          return this.handEnvEvents()
        }
        for (const TO of qO) {
          if (this.stopped) return !1;
          try {
            var rO, JO;
            null === (rO = (JO = this.handlers).onNetEvent) || void 0 === rO || rO.call(JO, TO)
          } catch (BO) {
            return this.crashOn(RO, BO), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const HO of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var OO, DO;
            null === (OO = (DO = this.handlers).onReconnectGrace) || void 0 === OO || OO.call(DO, HO)
          } catch (SO) {
            return this.crashOn(RO, SO), !1
          }
        }
        for (const HO of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var MO, TO;
            null === (MO = (TO = this.handlers).onEnvEvent) || void 0 === MO || MO.call(TO, HO)
          } catch (SO) {
            return this.crashOn(jO, SO), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(OO) {
        this.eventWalker = OO
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: OO
        } = this.rings;
        try {
          const DO = this.unsentUiPrefs;
          DO && OO.writeRecord(TO.rb.UiPrefs, 0, DO.nametagCutDistance, 0, (0, TO.ye)(DO)) && (this.unsentUiPrefs = null);
          const MO = this.unsentEnvPrefs;
          MO && OO.writeRecord(TO.rb.EnvPrefs, (0, TO.ce)(MO), MO.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const SO = this.unsentLookPrefs;
          SO && OO.writeRecord(TO.rb.Sensitivity, 0, SO.mouse, SO.touch, (0, gO.i)(SO.fovPercent)) && (this.unsentLookPrefs = null);
          let HO = 0;
          for (const {
              aux: TO,
              payload: IO
            }
            of this.unsentOptions) {
            if (!OO.writeOptions(TO, IO)) {
              if (OO.cursor > 0) break;
              this.optionsDropped++
            }
            HO++
          }
          HO > 0 && this.unsentOptions.splice(0, HO)
        } catch (DO) {
          return this.crash(wO, DO), !1
        }
        return !0
      }
      setHoldDraws(OO) {
        this.drawsHeld = OO
      }
      setUiPrefs(OO) {
        this.unsentUiPrefs = {
          ...OO
        }
      }
      setEnvPrefs(OO) {
        this.unsentEnvPrefs = {
          ...OO
        }
      }
      setLookPrefs(OO) {
        this.unsentLookPrefs = {
          ...OO
        }
      }
      queueOptions(OO, DO) {
        return !this.isStopped && (DO.byteLength > TO.dc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: OO,
          payload: DO
        }), !0))
      }
      setChunkCap(OO) {
        return this.callCore("setChunkCap", null, (DO => DO.yOO(OO)))
      }
      shedMemory(OO) {
        const DO = this.callCore("shedMemory", null, (DO => DO.cOO(OO)));
        return 0 === DO ? null : DO
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (OO => {
          OO.QOO()
        }))
      }
      addDistanceInUse() {
        const OO = this.callCore("addDistanceInUse", null, (OO => OO.Y1()));
        return 0 === OO ? null : OO
      }
      setChunkAddDistance(OO, DO) {
        return this.callCore("setChunkAddDistance", !1, (MO => MO.eOO(OO, DO)))
      }
      setGameHost(OO) {
        return this.callCore("setGameHost", !1, (DO => (DO.N_(OO), this.gameHost = OO, !0)))
      }
      setAntiCheatProbes(OO) {
        return this.callCore("setAntiCheatProbes", !1, (DO => DO.ROO(OO)))
      }
      setAmbientOcclusion(OO) {
        this.callCore("setAmbientOcclusion", void 0, (DO => {
          DO.AOO(OO)
        }))
      }
      setPoseLod(OO) {
        this.callCore("setPoseLod", void 0, (DO => {
          DO.fOO(OO)
        }))
      }
      setReleaseHiddenDayNight(OO) {
        this.callCore("setReleaseHiddenDayNight", void 0, (DO => {
          DO.RJ(OO)
        }))
      }
      setDebugLog(OO, DO) {
        this.callCore(JO, void 0, (MO => {
          MO.Wg(OO, DO)
        }))
      }
      takeDebugLog(OO) {
        return this.callCore(JO, [], (DO => DO.fg(OO)))
      }
      setTextureLayers(OO) {
        return this.callCore("setTextureLayers", !1, (DO => DO.hOO(OO)))
      }
      setBlockColours(OO) {
        let {
          blocks: DO,
          counts: MO,
          values: TO
        } = OO;
        return this.callCore("setBlockColours", !1, (OO => OO.gJ(DO, MO, TO)))
      }
      terrainTextureNames() {
        return this.callCore(BO, [], (OO => OO.oOO()))
      }
      setTerrainTextures(OO, DO, MO, TO) {
        return this.callCore(BO, !1, (SO => SO.qOO(OO, MO, DO, TO)))
      }
      setShaderPack(OO, DO, MO, TO, SO, HO) {
        return this.callCore(mO, !1, (IO => {
          var uO, kO;
          return null !== (uO = null === (kO = IO.lOO) || void 0 === kO ? void 0 : kO.call(IO, OO, DO, MO, TO, SO, HO)) && void 0 !== uO && uO
        }))
      }
      setShaderPackPreset(OO, DO) {
        return this.callCore(mO, !1, (MO => {
          var TO, SO;
          return null !== (TO = null === (SO = MO.iR) || void 0 === SO ? void 0 : SO.call(MO, OO, DO)) && void 0 !== TO && TO
        }))
      }
      warmBeforeJoin(OO, DO) {
        DO !== oO.Joined && (0, QO.d)(this.webGpu) || this.callCore(tO, void 0, (MO => {
          var TO;
          null === (TO = MO.i_) || void 0 === TO || TO.call(MO, OO, DO)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(tO, null, (OO => {
          var DO, MO;
          return null !== (DO = null === (MO = OO.Y_) || void 0 === MO ? void 0 : MO.call(OO)) && void 0 !== DO ? DO : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(FO, null, (OO => {
          var DO, MO;
          return null !== (DO = null === (MO = OO.BOO) || void 0 === MO ? void 0 : MO.call(OO)) && void 0 !== DO ? DO : null
        }))
      }
      setSunShadowTexture(OO, DO, MO, TO, SO) {
        this.callCore(FO, void 0, (HO => {
          var IO;
          null === (IO = HO.dOO) || void 0 === IO || IO.call(HO, OO, DO, MO, TO, SO)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(FO, [], (OO => {
          var DO, MO;
          return null !== (DO = null === (MO = OO.FOO) || void 0 === MO ? void 0 : MO.call(OO)) && void 0 !== DO ? DO : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(FO, null, (OO => {
          var DO, MO;
          return null !== (DO = null === (MO = OO.mOO) || void 0 === MO ? void 0 : MO.call(OO)) && void 0 !== DO ? DO : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(pO, null, (OO => {
          var DO, MO;
          return null !== (DO = null === (MO = OO.rOO) || void 0 === MO ? void 0 : MO.call(OO)) && void 0 !== DO ? DO : null
        }))
      }
      callCore(OO, DO, MO) {
        if (this.stopped) return DO;
        try {
          return MO(this.core)
        } catch (TO) {
          return this.crash(OO, TO), DO
        }
      }
      readEvents(OO) {
        this.netOffsets.length = 0;
        const DO = this.headerView(),
          MO = DO[TO.gb.EventsPtr],
          SO = DO[TO.gb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === SO) return cO;
        const HO = [],
          IO = this.memory().buffer;
        if (MO % 4 !== 0 || MO + SO > IO.byteLength) return this.crash(rO, `events of ${SO} bytes at ${MO} outside ${IO.byteLength} bytes of memory`), cO;
        const uO = new DataView(IO, MO, SO),
          kO = this.rings.net,
          aO = (DO, MO) => DO + MO <= OO ? kO.copyWritten(DO, MO) : null;
        let QO = 0;
        for (; QO < SO;) {
          const OO = QO + TO.W,
            DO = OO <= SO ? uO.getUint32(QO, !0) : -1,
            kO = DO >>> 16;
          if (DO < 0 || kO > SO - OO) return this.crash(rO, `event record at ${QO} overruns its ${SO} bytes`), cO;
          const jO = 65535 & DO,
            eO = DO => uO.getUint32(OO + 4 * DO, !0);
          if (jO === TO.Y.RawMessage) {
            const OO = kO >= TO.Lc.BYTES ? 65535 & eO(1) : -1,
              DO = OO === TO.Lc.STRING_TYPE,
              MO = kO === (DO ? TO.Lc.STRING_TYPE_BYTES : TO.Lc.BYTES) ? aO(eO(2), eO(3)) : null,
              SO = DO && MO ? aO(eO(4), eO(5)) : null;
            if (!MO || DO && !SO) return this.crash(rO, `RawMessage at ${QO} of ${kO} bytes names bytes outside net-in`), cO;
            this.netOffsets.push(QO), HO.push({
              type: "message",
              conn: eO(0),
              xu: OO,
              payloadKind: eO(1) >>> 16,
              payload: MO,
              stringType: SO ? vO.decode(SO) : null
            })
          } else if (jO === TO.Y.CoreErrors) {
            var LO, gO;
            const OO = kO >= 4 ? eO(0) : -1;
            if (OO < 0 || OO > TO.E.PAIRS_MAX || kO !== 4 * (TO.E.FIXED_WORDS + TO.E.PAIR_WORDS * OO)) return this.crash(rO, `CoreErrors at ${QO} of ${kO} bytes`), cO;
            const DO = [];
            for (let MO = 0; MO < OO; MO++) DO.push({
              code: eO(1 + 2 * MO),
              detail: eO(2 + 2 * MO)
            });
            null === (LO = (gO = this.handlers).onCoreErrors) || void 0 === LO || LO.call(gO, DO, eO(1 + 2 * OO))
          } else if (jO === TO.Y.RenderReload) {
            var zO, EO;
            if (kO !== TO.Wc.BYTES) return this.crash(rO, `RenderReload at ${QO} of ${kO} bytes`), cO;
            null === (zO = (EO = this.handlers).onRenderReload) || void 0 === zO || zO.call(EO, eO(0), eO(1), eO(2))
          } else if (jO === TO.Y.JoinPreloadEnded) {
            var PO, xO;
            if (kO !== TO.vb.BYTES) return this.crash(rO, `JoinPreloadEnded at ${QO} of ${kO} bytes`), cO;
            null === (PO = (xO = this.handlers).onJoinPreloadEnded) || void 0 === PO || PO.call(xO, {
              chunks: eO(TO.vb.CHUNKS),
              bytes: eO(TO.vb.BYTES_HELD),
              asked: eO(TO.vb.ASKED),
              replaced: eO(TO.vb.REPLACED),
              dropped: eO(TO.vb.DROPPED)
            })
          } else if (jO === TO.Y.Images) {
            var XO, pO;
            null === (XO = (pO = this.handlers).onImages) || void 0 === XO || XO.call(pO, new Uint8Array(IO.slice(MO + OO, MO + OO + kO)))
          } else if (jO === TO.Y.ModelRequests)
            for (let MO = 0; MO < kO >>> 2; MO++) {
              var wO, CO;
              null === (wO = (CO = this.handlers).onModelRequest) || void 0 === wO || wO.call(CO, eO(MO))
            } else if (jO === TO.Y.ModelTaken) {
              var ZO, KO;
              if (kO < 4) return this.crash(rO, `ModelTaken at ${QO} of ${kO} bytes`), cO;
              const OO = new Uint32Array((kO >>> 2) - 1);
              for (let DO = 0; DO < OO.length; DO++) OO[DO] = eO(1 + DO);
              null === (ZO = (KO = this.handlers).onModelTaken) || void 0 === ZO || ZO.call(KO, eO(0), OO)
            } else if (jO === TO.Y.TerrainTexturesWanted) {
            var UO, sO;
            if (0 !== kO) return this.crash(rO, `TerrainTexturesWanted at ${QO} of ${kO} bytes`), cO;
            null === (UO = (sO = this.handlers).onTerrainTexturesWanted) || void 0 === UO || UO.call(sO)
          } else if (jO === TO.Y.KeepAliveDue) {
            var AO, RO;
            if (kO > TO.yb) return this.crash(rO, `KeepAliveDue at ${QO} of ${kO} bytes`), cO;
            null === (AO = (RO = this.handlers).onKeepAlive) || void 0 === AO || AO.call(RO, new Uint8Array(IO, MO + OO, kO).slice())
          } else if (jO === TO.Y.ConnectionState) {
            if (kO !== TO.v) return this.crash(rO, `ConnectionState at ${QO} of ${kO} bytes`), cO;
            this.netOffsets.push(QO), HO.push({
              type: "connection",
              conn: eO(0),
              phase: eO(1),
              code: 0 | eO(2)
            })
          } else if (jO === TO.Y.EnvLighting || jO === TO.Y.SkyImages) {
            if (kO !== (jO === TO.Y.EnvLighting ? TO.S : TO.sd)) return this.crash(rO, `event ${jO} at ${QO} of ${kO} bytes`), cO;
            this.envEvents.push({
              kind: jO,
              payload: new Uint8Array(IO.slice(MO + OO, MO + OO + kO))
            })
          } else if (jO === TO.Y.ReconnectGrace) {
            if (kO !== TO.nc) return this.crash(rO, `ReconnectGrace at ${QO} of ${kO} bytes`), cO;
            const OO = eO(2);
            this.graceEvents.push({
              conn: eO(0),
              graceMs: eO(1),
              sessionBased: 0 !== (OO & TO.Mc.SessionBased),
              replayOffer: 0 !== (OO & TO.Mc.ReplayOffer)
            })
          }
          QO = OO + (0, TO.re)(kO)
        }
        return HO
      }
      takeSends(OO) {
        this.atSendsStop = !0;
        try {
          OO()
        } catch (DO) {
          this.crashOn(iO, DO)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(OO) {
        this.forEachOut(KO, "net-out", TO.gb.NetOutPtr, TO.gb.NetOutLen, TO.Zb, 0, ((DO, MO, SO, HO) => {
          const IO = (0, TO.ke)(MO);
          IO === TO.$b.Frame ? OO((0, TO.ge)(MO), SO) : this.crash(KO, `net-out record at ${HO} is kind ${IO}, not a frame`)
        }))
      }
      forEachWorkerOut(OO) {
        this.forEachOut(UO, "worker-out", TO.gb.WorkerOutPtr, TO.gb.WorkerOutLen, TO.Fd, 4, ((DO, MO, SO, HO) => {
          const IO = 255 & DO,
            uO = IO === TO.Wd.Init ? this.initOf(SO, HO) : SO;
          null !== uO && OO(IO, DO >>> 8 & 16777215, uO)
        }))
      }
      initOf(OO, DO) {
        const MO = this.memory().buffer;
        if (OO.byteLength !== TO.kb) return this.crash(UO, `worker-out Init record at ${DO} is ${OO.byteLength} bytes, not a view`), null;
        const SO = new DataView(OO.buffer, OO.byteOffset, TO.kb),
          HO = SO.getUint32(0, !0),
          IO = SO.getUint32(4, !0);
        return HO + IO > MO.byteLength ? (this.crash(UO, `worker-out Init record at ${DO} names ${IO} bytes at ${HO} outside ${MO.byteLength} bytes of memory`), null) : new Uint8Array(MO, HO, IO)
      }
      forEachOut(OO, DO, MO, SO, HO, IO, uO) {
        if (!this.headerReadable()) return;
        const kO = this.headerView(),
          aO = kO[MO],
          QO = kO[SO];
        if (0 === QO) return;
        const LO = this.memory().buffer;
        if (aO % 4 !== 0 || aO + QO > LO.byteLength) return void this.crash(OO, `${DO} of ${QO} bytes at ${aO} outside ${LO.byteLength} bytes of memory`);
        const gO = new DataView(LO, aO, QO);
        let zO = 0;
        for (; zO < QO;) {
          const MO = zO + HO,
            SO = MO <= QO ? gO.getUint32(zO + IO, !0) : -1;
          if (SO < 0 || SO > QO - MO) return void this.crash(OO, `${DO} record at ${zO} overruns its ${QO} bytes`);
          if (uO(gO.getUint32(zO, !0), gO.getUint32(zO + 4, !0), new Uint8Array(LO, aO + MO, SO), zO), this.stopped) return;
          zO = MO + (0, TO.re)(SO)
        }
      }
      forEachEvent(OO) {
        if (this.stopped || null === this.lastHeader) return;
        const DO = this.headerView(),
          MO = DO[TO.gb.EventsPtr],
          SO = DO[TO.gb.EventsLen];
        if (0 === SO) return;
        const HO = this.memory().buffer;
        if (MO % 4 !== 0 || MO + SO > HO.byteLength) return void this.crash(rO, `events of ${SO} bytes at ${MO} outside ${HO.byteLength} bytes of memory`);
        const IO = new DataView(HO, MO, SO);
        let uO = 0;
        for (; uO < SO;) {
          const DO = uO + TO.W,
            MO = DO <= SO ? IO.getUint32(uO, !0) : -1,
            HO = MO >>> 16;
          if (MO < 0 || HO > SO - DO) return void this.crash(rO, `event record at ${uO} overruns its ${SO} bytes`);
          OO(65535 & MO, IO, DO, HO), uO = DO + (0, TO.re)(HO)
        }
      }
      crashOn(OO, DO) {
        DO instanceof SO.d ? this.crash(rO, DO.message) : this.crash(OO, DO)
      }
      retire() {
        this.stopped = !0
      }
      crash(OO, DO) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: OO,
          error: DO,
          header: this.lastHeader
        }))
      }
      headerWord(OO) {
        return this.headerReadable() ? this.headerView()[OO] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(OO) {
        const DO = this.loadCountWords();
        return null !== DO && (OO.chunksReceived = DO[TO.Ib.ChunksReceived], OO.chunksCancelled = this.headerView()[TO.gb.ChunksCancelled], OO.chunksStored = DO[TO.Ib.ChunksStored], OO.jobsSent = DO[TO.Ib.JobsSent], OO.jobsDone = DO[TO.Ib.JobsDone], OO.jobsInFlight = DO[TO.Ib.JobsInFlight], OO.workersLive = DO[TO.Ib.WorkersLive], OO.workersRetired = DO[TO.Ib.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var OO, DO;
        const MO = null !== (OO = null === (DO = this.loadCountWords()) || void 0 === DO ? void 0 : DO[TO.Ib.ViewQueuedPrograms]) && void 0 !== OO ? OO : 0;
        return 0 === MO ? null : MO - 1
      }
      readFirstViewWait(OO, DO) {
        const MO = this.loadCountWords();
        return null === MO ? null : [MO[TO.Ib.FirstViewLinkMs], MO[TO.Ib.FirstViewTerrainMs], MO[TO.Ib.FirstViewHeldMs], MO[TO.Ib.FirstViewOtherMs], MO[TO.Ib.FirstViewGaps], MO[TO.Ib.FirstViewGapMs], OO, DO]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const OO = this.core.Yg();
        if (0 === OO) return null;
        const DO = this.memory().buffer;
        return DO !== this.loadCountsBuffer && (this.loadCountsBuffer = DO, this.loadCounts = new Uint32Array(DO, OO, TO.Ab)), this.loadCounts
      }
      headerView() {
        const OO = this.memory().buffer;
        return OO !== this.headerBuffer && (this.headerBuffer = OO, this.header = new Uint32Array(OO, this.core.CP(), TO.db)), this.header
      }
    }
  },
  41509: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      f: () => HO
    });
    var TO = MO(7561);
    let SO = null;

    function HO(OO) {
      SO = {
        scanned: !1
      };
      try {
        return OO()
      } finally {
        SO = null
      }
    }

    function IO() {
      const OO = SO;
      if (null === OO) return (0, TO.b)();
      const DO = (0, TO.b)(!OO.scanned);
      return OO.scanned = !0, DO
    }
  },
  41627: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO
    });
    const TO = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  41574: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      e: () => HO,
      i: () => IO
    });
    var TO = MO(5660),
      SO = MO(5653);

    function HO(OO, DO) {
      if (void 0 === OO.builtIn) return function(OO, DO) {
        const MO = OO.filter((OO => (0, TO.o)([OO], DO))),
          SO = OO => MO.some((DO => DO[OO]));
        return {
          sceneDepth: SO("sceneDepth"),
          sunShadow: SO("sunShadow"),
          airShadow: SO("airShadow")
        }
      }(OO.variants, DO);
      return {
        sceneDepth: (0, SO.m)(DO) && SO.c[OO.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function IO(OO, DO) {
      return DO && function(OO) {
        return uO.test(OO)
      }(OO) ? `${OO}_spot` : OO
    }
    const uO = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function kO(OO) {
      if (void 0 === OO.builtIn) return "compiled";
      const DO = OO.plantless ? "builtin_plantless" : "builtin",
        MO = (0, SO.j)(OO.builtIn);
      return 0 === MO ? DO : `${DO}_levers${MO}`
    }
  },
  41164: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      h: () => HO,
      l: () => aO
    });
    var TO = MO(6);
    const SO = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function HO(OO) {
      if (OO instanceof WebAssembly.RuntimeError) return !0;
      const DO = OO instanceof Error ? OO.stack : void 0;
      return "string" === typeof DO && SO.test(DO)
    }
    const IO = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function uO(OO) {
      var DO;
      let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(OO instanceof Error) || !IO.test(OO.message)) return {};
      if (!("detached" in MO)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, TO.T)(null === (DO = (0, TO.K)(MO, "detached")) || void 0 === DO ? void 0 : DO.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const kO = 500;

    function aO(OO) {
      let DO = "[object Object]";
      try {
        DO = String(OO)
      } catch {}
      if ("[object Object]" !== DO) return DO;
      try {
        var MO, TO;
        return null !== (MO = null === (TO = JSON.stringify(OO)) || void 0 === TO ? void 0 : TO.slice(0, kO)) && void 0 !== MO ? MO : DO
      } catch {
        return DO
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);