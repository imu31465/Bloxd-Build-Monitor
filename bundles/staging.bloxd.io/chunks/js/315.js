export const id = 315;
export const ids = [315];
export const modules = {
  41183: (ee, Pe, Ne) => {
    function Me(ee, Pe, Ne) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ee, Pe).getContext("2d", Ne);
      const Me = document.createElement("canvas");
      return Me.width = ee, Me.height = Pe, Me.getContext("2d", Ne)
    }

    function qe(ee, Pe) {
      return ee.getContext("2d", Pe)
    }
    Ne.d(Pe, {
      e: () => qe,
      h: () => Me
    })
  },
  41463: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te
    });
    const Me = 1 << 20,
      qe = 1 << 21,
      ye = 1024,
      Ye = 2048;

    function te(ee, Pe, Ne) {
      const te = ee + Me,
        le = Pe + ye,
        se = Ne + Me;
      return te < 0 || te >= qe || se < 0 || se >= qe || le < 0 || le >= Ye ? -1 : (te * qe + se) * Ye + le
    }
  },
  41455: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      e: () => Ye,
      h: () => qe,
      l: () => ye,
      m: () => Qe,
      o: () => se,
      q: () => le,
      u: () => te
    });
    Ne(5766);
    Ne(41463);

    function Me(ee) {}

    function qe(ee) {}

    function ye(ee) {}

    function Ye(ee) {}

    function te(ee) {}

    function le(ee, Pe, Ne) {}

    function se(ee) {}

    function Qe(ee) {}
  },
  41438: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Fe,
      e: () => ue,
      i: () => ce,
      l: () => De,
      o: () => Ie,
      r: () => pe,
      v: () => Ae,
      w: () => Ve,
      y: () => Xe,
      z: () => de,
      B: () => ke,
      E: () => re,
      F: () => je,
      J: () => Te,
      M: () => Oe,
      N: () => ne,
      Q: () => we
    });
    var Me = Ne(7847),
      qe = Ne(41447),
      ye = (Ne(41455), Ne(6));
    class Ye {
      constructor(ee, Pe) {
        this.memory = ee, this.access = Pe, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new ye.m(0), this.f32 = new ye.g(0), this.u8 = new ye.e(0), this.dataView = new ye.k(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, ye.J)(this.memory()), this.u32 = new ye.m(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new ye.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new ye.e(this.buffer, this.ptr, this.capacity), this.dataView = new ye.k(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, ye.J)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(ee) {
        return !!this.fits(ee) || (this.dropped++, !1)
      }
      fits(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const Ne = Pe + ee;
        return Ne <= this.capacity || Ne <= Me.Uc && 0 !== this.access.reserve(Ne) && (this.refresh(), Ne <= this.capacity)
      }
      consume(ee) {
        const Pe = this.cursor - ee;
        Pe > 0 && ee > 0 && (this.ensureViews(), this.u8.copyWithin(0, ee, this.cursor)), this.cursor = Pe > 0 ? Pe : 0
      }
      writeRecord(ee, Pe, Ne, qe, ye) {
        if (!this.room(Me.vb)) return !1;
        const Ye = this.cursor >>> 2;
        return this.u32[Ye] = 65535 & ee | (65535 & Pe) << 16, this.f32[Ye + 1] = Ne, this.f32[Ye + 2] = qe, this.u32[Ye + 3] = ye >>> 0, this.cursor += Me.vb, !0
      }
      writeOptions(ee, Pe) {
        const Ne = Pe.byteLength,
          qe = Me.vb + (0, Me.Ge)(Ne);
        if (!this.fits(qe)) return !1;
        const ye = this.cursor,
          Ye = ye >>> 2;
        this.u32[Ye] = Me.zb.Options, this.u32[Ye + 1] = Ne, this.u32[Ye + 2] = 0, this.u32[Ye + 3] = ee >>> 0;
        const te = ye + Me.vb;
        return this.u8.set(Pe, te), this.u8.fill(0, te + Ne, ye + qe), this.cursor += qe, !0
      }
      writeWorkerRecord(ee, Pe, Ne, qe, ye, Ye) {
        const te = Ye.byteLength,
          le = Me.Rd + (0, Me.Ge)(te);
        if (te > Me.Od) return this.dropped++, !1;
        if (!this.room(le)) return !1;
        const se = this.cursor,
          Qe = se >>> 2;
        this.u32[Qe] = ee >>> 0, this.u32[Qe + 1] = 65535 & Pe | (65535 & Ne) << 16, this.u32[Qe + 2] = qe >>> 0, this.u32[Qe + 3] = ye >>> 0, this.u32[Qe + 4] = te;
        const xe = se + Me.Rd;
        return this.u8.set(Ye, xe), this.u8.fill(0, xe + te, se + le), this.cursor += le, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(ee, Pe) {
        return this.writeNet(Me.nc.Frame, ee, Pe)
      }
      writeOpen(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Me.nc.Open, ee, le(Pe))
      }
      writeClose(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Me.nc.Close, ee, le(Pe))
      }
      writeNet(ee, Pe, Ne) {
        const qe = Ne.byteLength,
          ye = Me.jc + (0, Me.Ge)(qe);
        if (qe > Me.fc) return this.dropped++, !1;
        if (!this.room(ye)) return !1;
        const Ye = this.cursor;
        this.u32[Ye >>> 2] = qe, this.u32[1 + (Ye >>> 2)] = (0, Me.Ce)(ee, Pe);
        const te = Ye + Me.jc;
        return this.u8.set(Ne, te), this.u8.fill(0, te + qe, Ye + ye), this.cursor += ye, !0
      }
      bx(ee, Pe, Ne) {
        const qe = Me.r + (0, Me.Ge)(Ne);
        if (!this.room(qe)) return -1;
        const ye = this.cursor;
        this.u32[ye >>> 2] = 65535 & ee | (65535 & Pe) << 16, this.u32[1 + (ye >>> 2)] = Ne;
        const Ye = ye + Me.r;
        return this.u8.fill(0, Ye, ye + qe), this.cursor += qe, Ye
      }
      growForCmd(ee) {
        return this.fits(Me.r + (0, Me.Ge)(ee), 0)
      }
      writeCmd(ee, Pe, Ne) {
        const Me = this.bx(ee, Pe, Ne.byteLength);
        return !(Me < 0) && (this.u8.set(Ne, Me), !0)
      }
      copyWritten(ee, Pe) {
        return this.ensureViews(), this.u8.slice(ee, ee + Pe)
      }
    }
    const te = new ye.e(0);

    function le(ee) {
      if (0 === ee) return te;
      const Pe = new ye.e(Me.hc);
      for (let Ne = 0; Ne < Me.hc; Ne++) Pe[Ne] = ee >>> 8 * Ne & 255;
      return Pe
    }
    class se {
      constructor(ee, Pe) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Ye(Pe, {
          ptr: () => ee.YL(),
          capacity: () => ee.lee(),
          reserve: Pe => ee.Tee(Pe)
        }), this.net = new Ye(Pe, {
          ptr: () => ee.jee(),
          capacity: () => ee.Zee(),
          reserve: Pe => ee.oee(Pe)
        }), this.worker = new Ye(Pe, {
          ptr: () => ee.dPe(),
          capacity: () => ee.XPe(),
          reserve: Pe => ee.gee(Pe)
        }), this.cmd = new Ye(Pe, {
          ptr: () => ee.B_(),
          capacity: () => ee.o_(),
          reserve: Pe => ee.r_(Pe)
        })
      }
      reset(ee, Pe, Ne) {
        this.input.consume(ee), this.worker.consume(Pe), this.cmd.consume(Ne)
      }
    }
    var Qe = Ne(5975),
      xe = Ne(41100),
      Re = Ne(4231),
      Le = Ne(7841),
      me = Ne(41470);
    const he = 1 << 24,
      ue = "coreFrame",
      He = "fatalStatus",
      Xe = "otherCall",
      de = "coreRings",
      Ve = "netIn",
      Fe = "abi",
      Se = "netOut",
      Ze = "workerOut",
      je = "worldgenHost",
      Ke = "eventWalker",
      ze = "netEvent",
      We = "envEvent",
      ke = "sharedTables",
      De = "inputAction",
      Je = "frameSends",
      ve = new Set([Ke, ze, We, Je, De, ke]),
      pe = "wasmMemory",
      Ae = "meshHost";

    function ne(ee, Pe) {
      ee.forEachWorkerOut(((Ne, qe, ye) => {
        if ((0, Me.ue)(Ne)) try {
          var Ye;
          null === (Ye = Pe.worldgen) || void 0 === Ye || Ye.take(Ne, ye)
        } catch (le) {
          ee.crash(je, le)
        } else try {
          var te;
          null === (te = Pe.mesh) || void 0 === te || te.take(Ne, qe, ye)
        } catch (le) {
          ee.crash(Ae, le)
        }
      }))
    }
    const Ue = 1048576;

    function we(ee, Pe) {
      let Ne = !1;
      const Me = () => {
        Ne = !1, Pe()
      };
      return () => {
        !Ne && ee.cursor >= Ue && (Ne = !0, queueMicrotask(Me))
      }
    }
    const Ee = new Set([He, Xe, je, Ae]);

    function Te(ee) {
      return ve.has(ee.site) ? ee.error instanceof WebAssembly.RuntimeError || (0, qe.h)(ee.error) : !Ee.has(ee.site) && ee.error instanceof Error
    }
    const oe = "events",
      ge = [],
      Ge = "debugLog",
      re = "terrainTextures",
      Be = "setShaderPack",
      Ce = "sunShadowTextures",
      fe = "joinWarm",
      Ie = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      ie = new TextDecoder;

    function Oe(ee, Pe) {
      const {
        site: Ne,
        error: qe,
        header: ye
      } = ee, Ye = ye ? (0, Me.oe)(ye.lastError) : "noFrame", te = `CORE-${Ne===He?Ye:Ne}`, le = null === qe || void 0 === qe ? "" : ` ${(0,xe.l)(qe)}`, se = {
        site: Ne,
        wasmBuild: Pe.wasm,
        clientVersion: Pe.client
      };
      return ye && (se.status = String(ye.status), se.lastError = Ye, se.lastErrorCode = String(ye.lastError), se.lastErrorDetail = String(ye.lastErrorDetail), se.errorCount = String(ye.errorCount), se.frameIndex = String(ye.frameIndex), se.tickIndex = String(ye.tickIndex)), {
        code: te,
        message: `core ${Ne}, last error ${Ye};${le}`,
        details: se
      }
    }
    class ce {
      constructor(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = ee, this.memory = Pe, this.handlers = Ne, this.webGpu = Me, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: ge,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new se(ee, Pe)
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
      framePaces(ee) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.qee(ee)
        } catch (Pe) {
          return this.crash(ue, Pe), !1
        }
      }
      renderMid(ee) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return Me._b.Refused;
        try {
          return this.core.xL(ee, this.rings.input.cursor)
        } catch (Pe) {
          return this.crash(ue, Pe), Me._b.Refused
        }
      }
      midRefusal(ee) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.Fee) return he;
        try {
          return this.core.Fee(ee)
        } catch (Pe) {
          return this.crash(ue, Pe), he
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(ee, Pe) {
        var Ne;
        let ye = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Ye,
          net: te,
          worker: le,
          cmd: se
        } = this.rings, Qe = te.cursor, xe = Pe && !this.drawsHeld;
        let Re = Me.N.Fatal;
        const he = Ye.cursor,
          Xe = le.cursor,
          de = se.cursor;
        let Fe, Se = null;
        const Ze = this.handlers.onSends;
        try {
          const Pe = (xe ? Me.bb.Draws : 0) | (ye ? Me.bb.NetAll : 0) | (Ze ? Me.bb.StopForSends : 0);
          Re = (0, me.f)((() => {
            let Ne = this.core.frame(ee, he, te.cursor, Xe, Pe, de);
            for (; Ne === Me.ud && Ze;) {
              var qe;
              if (Fe ??= null === (qe = this.gameHost) || void 0 === qe ? void 0 : qe.takeFault(), void 0 === Fe && !this.takeSends(Ze)) return Me.N.Fatal;
              Ne = this.core.XL()
            }
            return Ne
          }))
        } catch (re) {
          Se = {
            error: re
          }
        }
        this.coreReturnedMs = performance.now(), Fe ??= null === (Ne = this.gameHost) || void 0 === Ne ? void 0 : Ne.takeFault();
        const je = this.stopped || null !== Se || void 0 !== Fe;
        this.rings.reset(je ? Ye.cursor : he, je ? le.cursor : Xe, je ? se.cursor : de);
        const We = null === Se && void 0 === Fe,
          ke = We && !this.stopped && Re === Me.N.Fatal && 0 === this.core.Jh(),
          De = We && !ke ? this.headerView() : null,
          Je = ke ? {
            ...null !== (ve = this.lastHeader) && void 0 !== ve ? ve : (0, Me.Je)(new Uint32Array(Me.hb)),
            status: Me.N.Fatal,
            lastError: Me.K.CoreBusy,
            lastErrorDetail: 0
          } : null === De ? null : (0, Me.Je)(De);
        var ve;
        null !== Je && (this.lastHeader = Je);
        const pe = null !== Je && Re !== Me.N.Fatal,
          Ae = pe && null !== De ? De[Me.kb.NetInKept] : 0,
          ne = pe && Ae <= Qe && Ae % 4 === 0 ? Ae : null;
        var Ue, we;
        null !== Je && null !== ne && Re === Me.N.Errors && (null === (Ue = (we = this.handlers).onErrors) || void 0 === Ue || Ue.call(we, Je));
        const Ee = null === ne ? ge : this.readEvents(Qe);
        if (te.consume(Qe - (null !== ne && void 0 !== ne ? ne : 0)), this.netKept = null !== ne && void 0 !== ne ? ne : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Se) return this.crash(ue, void 0 === Fe || Fe instanceof qe.b ? Se.error : Fe), !1;
        if (void 0 !== Fe || null === Je) return this.crashOn(ue, Fe), !1;
        if (ke) return this.crash(He, null), !1;
        const Te = this.headerView()[Me.kb.FrameDraw];
        if (this.lastFrameKind = (0, Le.h)(xe, Te), Re === Me.N.Fatal) return this.crash(He, null), !1;
        if (null === ne) return this.crash(Ve, `the core kept ${Ae} of ${Qe} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const ee = this.frameEvents,
            Pe = this.headerView();
          ee.ptr = Pe[Me.kb.EventsPtr], ee.len = Pe[Me.kb.EventsLen], ee.net = Ee, ee.kind = this.lastFrameKind;
          try {
            this.eventWalker(ee)
          } catch (re) {
            return this.crashOn(Ke, re), !1
          }
          return this.handEnvEvents()
        }
        for (const Me of Ee) {
          if (this.stopped) return !1;
          try {
            var oe, Ge;
            null === (oe = (Ge = this.handlers).onNetEvent) || void 0 === oe || oe.call(Ge, Me)
          } catch (re) {
            return this.crashOn(ze, re), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const ye of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var ee, Pe;
            null === (ee = (Pe = this.handlers).onReconnectGrace) || void 0 === ee || ee.call(Pe, ye)
          } catch (qe) {
            return this.crashOn(ze, qe), !1
          }
        }
        for (const ye of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var Ne, Me;
            null === (Ne = (Me = this.handlers).onEnvEvent) || void 0 === Ne || Ne.call(Me, ye)
          } catch (qe) {
            return this.crashOn(We, qe), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(ee) {
        this.eventWalker = ee
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: ee
        } = this.rings;
        try {
          const Pe = this.unsentUiPrefs;
          Pe && ee.writeRecord(Me.zb.UiPrefs, 0, Pe.nametagCutDistance, 0, (0, Me.Me)(Pe)) && (this.unsentUiPrefs = null);
          const Ne = this.unsentEnvPrefs;
          Ne && ee.writeRecord(Me.zb.EnvPrefs, (0, Me.se)(Ne), Ne.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const qe = this.unsentLookPrefs;
          qe && ee.writeRecord(Me.zb.Sensitivity, 0, qe.mouse, qe.touch, (0, Re.k)(qe.fovPercent)) && (this.unsentLookPrefs = null);
          let ye = 0;
          for (const {
              aux: Me,
              payload: Ye
            }
            of this.unsentOptions) {
            if (!ee.writeOptions(Me, Ye)) {
              if (ee.cursor > 0) break;
              this.optionsDropped++
            }
            ye++
          }
          ye > 0 && this.unsentOptions.splice(0, ye)
        } catch (Pe) {
          return this.crash(de, Pe), !1
        }
        return !0
      }
      setHoldDraws(ee) {
        this.drawsHeld = ee
      }
      setUiPrefs(ee) {
        this.unsentUiPrefs = {
          ...ee
        }
      }
      setEnvPrefs(ee) {
        this.unsentEnvPrefs = {
          ...ee
        }
      }
      setLookPrefs(ee) {
        this.unsentLookPrefs = {
          ...ee
        }
      }
      queueOptions(ee, Pe) {
        return !this.isStopped && (Pe.byteLength > Me.sc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: ee,
          payload: Pe
        }), !0))
      }
      setChunkCap(ee) {
        return this.callCore("setChunkCap", null, (Pe => Pe.ePe(ee)))
      }
      shedMemory(ee) {
        const Pe = this.callCore("shedMemory", null, (Pe => Pe.RPe(ee)));
        return 0 === Pe ? null : Pe
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (ee => {
          ee.pee()
        }))
      }
      addDistanceInUse() {
        const ee = this.callCore("addDistanceInUse", null, (ee => ee.j_()));
        return 0 === ee ? null : ee
      }
      setChunkAddDistance(ee, Pe) {
        return this.callCore("setChunkAddDistance", !1, (Ne => Ne.aee(ee, Pe)))
      }
      setGameHost(ee) {
        return this.callCore("setGameHost", !1, (Pe => (Pe.Mee(ee), this.gameHost = ee, !0)))
      }
      setAntiCheatProbes(ee) {
        return this.callCore("setAntiCheatProbes", !1, (Pe => Pe.iee(ee)))
      }
      setAmbientOcclusion(ee) {
        this.callCore("setAmbientOcclusion", void 0, (Pe => {
          Pe.Iee(ee)
        }))
      }
      setPoseLod(ee) {
        this.callCore("setPoseLod", void 0, (Pe => {
          Pe.yPe(ee)
        }))
      }
      setReleaseHiddenDayNight(ee) {
        this.callCore("setReleaseHiddenDayNight", void 0, (Pe => {
          Pe.xG(ee)
        }))
      }
      setDebugLog(ee, Pe) {
        this.callCore(Ge, void 0, (Ne => {
          Ne.LL(ee, Pe)
        }))
      }
      takeDebugLog(ee) {
        return this.callCore(Ge, [], (Pe => Pe.mL(ee)))
      }
      setTextureLayers(ee) {
        return this.callCore("setTextureLayers", !1, (Pe => Pe.QPe(ee)))
      }
      setBlockColours(ee) {
        let {
          blocks: Pe,
          counts: Ne,
          values: Me
        } = ee;
        return this.callCore("setBlockColours", !1, (ee => ee.lG(Pe, Ne, Me)))
      }
      terrainTextureNames() {
        return this.callCore(re, [], (ee => ee.HPe()))
      }
      setTerrainTextures(ee, Pe, Ne, Me) {
        return this.callCore(re, !1, (qe => qe.sPe(ee, Ne, Pe, Me)))
      }
      setShaderPack(ee, Pe, Ne, Me, qe, ye) {
        return this.callCore(Be, !1, (Ye => {
          var te, le;
          return null !== (te = null === (le = Ye.tPe) || void 0 === le ? void 0 : le.call(Ye, ee, Pe, Ne, Me, qe, ye)) && void 0 !== te && te
        }))
      }
      setShaderPackPreset(ee, Pe) {
        return this.callCore(Be, !1, (Ne => {
          var Me, qe;
          return null !== (Me = null === (qe = Ne.Zk) || void 0 === qe ? void 0 : qe.call(Ne, ee, Pe)) && void 0 !== Me && Me
        }))
      }
      warmBeforeJoin(ee, Pe) {
        Pe !== Ie.Joined && (0, Qe.f)(this.webGpu) || this.callCore(fe, void 0, (Ne => {
          var Me;
          null === (Me = Ne.Pee) || void 0 === Me || Me.call(Ne, ee, Pe)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(fe, null, (ee => {
          var Pe, Ne;
          return null !== (Pe = null === (Ne = ee.Nee) || void 0 === Ne ? void 0 : Ne.call(ee)) && void 0 !== Pe ? Pe : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(Ce, null, (ee => {
          var Pe, Ne;
          return null !== (Pe = null === (Ne = ee.LPe) || void 0 === Ne ? void 0 : Ne.call(ee)) && void 0 !== Pe ? Pe : null
        }))
      }
      setSunShadowTexture(ee, Pe, Ne, Me, qe) {
        this.callCore(Ce, void 0, (ye => {
          var Ye;
          null === (Ye = ye.lPe) || void 0 === Ye || Ye.call(ye, ee, Pe, Ne, Me, qe)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(Ce, [], (ee => {
          var Pe, Ne;
          return null !== (Pe = null === (Ne = ee.hPe) || void 0 === Ne ? void 0 : Ne.call(ee)) && void 0 !== Pe ? Pe : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(Ce, null, (ee => {
          var Pe, Ne;
          return null !== (Pe = null === (Ne = ee.mPe) || void 0 === Ne ? void 0 : Ne.call(ee)) && void 0 !== Pe ? Pe : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(Xe, null, (ee => {
          var Pe, Ne;
          return null !== (Pe = null === (Ne = ee.xPe) || void 0 === Ne ? void 0 : Ne.call(ee)) && void 0 !== Pe ? Pe : null
        }))
      }
      callCore(ee, Pe, Ne) {
        if (this.stopped) return Pe;
        try {
          return Ne(this.core)
        } catch (Me) {
          return this.crash(ee, Me), Pe
        }
      }
      readEvents(ee) {
        this.netOffsets.length = 0;
        const Pe = this.headerView(),
          Ne = Pe[Me.kb.EventsPtr],
          qe = Pe[Me.kb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === qe) return ge;
        const ye = [],
          Ye = this.memory().buffer;
        if (Ne % 4 !== 0 || Ne + qe > Ye.byteLength) return this.crash(oe, `events of ${qe} bytes at ${Ne} outside ${Ye.byteLength} bytes of memory`), ge;
        const te = new DataView(Ye, Ne, qe),
          le = this.rings.net,
          se = (Pe, Ne) => Pe + Ne <= ee ? le.copyWritten(Pe, Ne) : null;
        let Qe = 0;
        for (; Qe < qe;) {
          const ee = Qe + Me.V,
            Pe = ee <= qe ? te.getUint32(Qe, !0) : -1,
            le = Pe >>> 16;
          if (Pe < 0 || le > qe - ee) return this.crash(oe, `event record at ${Qe} overruns its ${qe} bytes`), ge;
          const We = 65535 & Pe,
            ke = Pe => te.getUint32(ee + 4 * Pe, !0);
          if (We === Me.Z.RawMessage) {
            const ee = le >= Me.Wc.BYTES ? 65535 & ke(1) : -1,
              Pe = ee === Me.Wc.STRING_TYPE,
              Ne = le === (Pe ? Me.Wc.STRING_TYPE_BYTES : Me.Wc.BYTES) ? se(ke(2), ke(3)) : null,
              qe = Pe && Ne ? se(ke(4), ke(5)) : null;
            if (!Ne || Pe && !qe) return this.crash(oe, `RawMessage at ${Qe} of ${le} bytes names bytes outside net-in`), ge;
            this.netOffsets.push(Qe), ye.push({
              type: "message",
              conn: ke(0),
              Rt: ee,
              payloadKind: ke(1) >>> 16,
              payload: Ne,
              stringType: qe ? ie.decode(qe) : null
            })
          } else if (We === Me.Z.CoreErrors) {
            var xe, Re;
            const ee = le >= 4 ? ke(0) : -1;
            if (ee < 0 || ee > Me.J.PAIRS_MAX || le !== 4 * (Me.J.FIXED_WORDS + Me.J.PAIR_WORDS * ee)) return this.crash(oe, `CoreErrors at ${Qe} of ${le} bytes`), ge;
            const Pe = [];
            for (let Ne = 0; Ne < ee; Ne++) Pe.push({
              code: ke(1 + 2 * Ne),
              detail: ke(2 + 2 * Ne)
            });
            null === (xe = (Re = this.handlers).onCoreErrors) || void 0 === xe || xe.call(Re, Pe, ke(1 + 2 * ee))
          } else if (We === Me.Z.RenderReload) {
            var Le, me;
            if (le !== Me.ed.BYTES) return this.crash(oe, `RenderReload at ${Qe} of ${le} bytes`), ge;
            null === (Le = (me = this.handlers).onRenderReload) || void 0 === Le || Le.call(me, ke(0), ke(1), ke(2))
          } else if (We === Me.Z.JoinPreloadEnded) {
            var he, ue;
            if (le !== Me.Gb.BYTES) return this.crash(oe, `JoinPreloadEnded at ${Qe} of ${le} bytes`), ge;
            null === (he = (ue = this.handlers).onJoinPreloadEnded) || void 0 === he || he.call(ue, {
              chunks: ke(Me.Gb.CHUNKS),
              bytes: ke(Me.Gb.BYTES_HELD),
              asked: ke(Me.Gb.ASKED),
              replaced: ke(Me.Gb.REPLACED),
              dropped: ke(Me.Gb.DROPPED)
            })
          } else if (We === Me.Z.Images) {
            var He, Xe;
            null === (He = (Xe = this.handlers).onImages) || void 0 === He || He.call(Xe, new Uint8Array(Ye.slice(Ne + ee, Ne + ee + le)))
          } else if (We === Me.Z.ModelRequests)
            for (let Ne = 0; Ne < le >>> 2; Ne++) {
              var de, Ve;
              null === (de = (Ve = this.handlers).onModelRequest) || void 0 === de || de.call(Ve, ke(Ne))
            } else if (We === Me.Z.ModelTaken) {
              var Fe, Se;
              if (le < 4) return this.crash(oe, `ModelTaken at ${Qe} of ${le} bytes`), ge;
              const ee = new Uint32Array((le >>> 2) - 1);
              for (let Pe = 0; Pe < ee.length; Pe++) ee[Pe] = ke(1 + Pe);
              null === (Fe = (Se = this.handlers).onModelTaken) || void 0 === Fe || Fe.call(Se, ke(0), ee)
            } else if (We === Me.Z.TerrainTexturesWanted) {
            var Ze, je;
            if (0 !== le) return this.crash(oe, `TerrainTexturesWanted at ${Qe} of ${le} bytes`), ge;
            null === (Ze = (je = this.handlers).onTerrainTexturesWanted) || void 0 === Ze || Ze.call(je)
          } else if (We === Me.Z.KeepAliveDue) {
            var Ke, ze;
            if (le > Me.Ib) return this.crash(oe, `KeepAliveDue at ${Qe} of ${le} bytes`), ge;
            null === (Ke = (ze = this.handlers).onKeepAlive) || void 0 === Ke || Ke.call(ze, new Uint8Array(Ye, Ne + ee, le).slice())
          } else if (We === Me.Z.ConnectionState) {
            if (le !== Me.u) return this.crash(oe, `ConnectionState at ${Qe} of ${le} bytes`), ge;
            this.netOffsets.push(Qe), ye.push({
              type: "connection",
              conn: ke(0),
              phase: ke(1),
              code: 0 | ke(2)
            })
          } else if (We === Me.Z.EnvLighting || We === Me.Z.SkyImages) {
            if (le !== (We === Me.Z.EnvLighting ? Me.U : Me.zd)) return this.crash(oe, `event ${We} at ${Qe} of ${le} bytes`), ge;
            this.envEvents.push({
              kind: We,
              payload: new Uint8Array(Ye.slice(Ne + ee, Ne + ee + le))
            })
          } else if (We === Me.Z.ReconnectGrace) {
            if (le !== Me.Hc) return this.crash(oe, `ReconnectGrace at ${Qe} of ${le} bytes`), ge;
            const ee = ke(2);
            this.graceEvents.push({
              conn: ke(0),
              graceMs: ke(1),
              sessionBased: 0 !== (ee & Me.Yc.SessionBased),
              replayOffer: 0 !== (ee & Me.Yc.ReplayOffer)
            })
          }
          Qe = ee + (0, Me.Ge)(le)
        }
        return ye
      }
      takeSends(ee) {
        this.atSendsStop = !0;
        try {
          ee()
        } catch (Pe) {
          this.crashOn(Je, Pe)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(ee) {
        this.forEachOut(Se, "net-out", Me.kb.NetOutPtr, Me.kb.NetOutLen, Me.jc, 0, ((Pe, Ne, qe, ye) => {
          const Ye = (0, Me.ye)(Ne);
          Ye === Me.nc.Frame ? ee((0, Me.ve)(Ne), qe) : this.crash(Se, `net-out record at ${ye} is kind ${Ye}, not a frame`)
        }))
      }
      forEachWorkerOut(ee) {
        this.forEachOut(Ze, "worker-out", Me.kb.WorkerOutPtr, Me.kb.WorkerOutLen, Me.Kd, 4, ((Pe, Ne, qe, ye) => {
          const Ye = 255 & Pe,
            te = Ye === Me.ce.Init ? this.initOf(qe, ye) : qe;
          null !== te && ee(Ye, Pe >>> 8 & 16777215, te)
        }))
      }
      initOf(ee, Pe) {
        const Ne = this.memory().buffer;
        if (ee.byteLength !== Me.ob) return this.crash(Ze, `worker-out Init record at ${Pe} is ${ee.byteLength} bytes, not a view`), null;
        const qe = new DataView(ee.buffer, ee.byteOffset, Me.ob),
          ye = qe.getUint32(0, !0),
          Ye = qe.getUint32(4, !0);
        return ye + Ye > Ne.byteLength ? (this.crash(Ze, `worker-out Init record at ${Pe} names ${Ye} bytes at ${ye} outside ${Ne.byteLength} bytes of memory`), null) : new Uint8Array(Ne, ye, Ye)
      }
      forEachOut(ee, Pe, Ne, qe, ye, Ye, te) {
        if (!this.headerReadable()) return;
        const le = this.headerView(),
          se = le[Ne],
          Qe = le[qe];
        if (0 === Qe) return;
        const xe = this.memory().buffer;
        if (se % 4 !== 0 || se + Qe > xe.byteLength) return void this.crash(ee, `${Pe} of ${Qe} bytes at ${se} outside ${xe.byteLength} bytes of memory`);
        const Re = new DataView(xe, se, Qe);
        let Le = 0;
        for (; Le < Qe;) {
          const Ne = Le + ye,
            qe = Ne <= Qe ? Re.getUint32(Le + Ye, !0) : -1;
          if (qe < 0 || qe > Qe - Ne) return void this.crash(ee, `${Pe} record at ${Le} overruns its ${Qe} bytes`);
          if (te(Re.getUint32(Le, !0), Re.getUint32(Le + 4, !0), new Uint8Array(xe, se + Ne, qe), Le), this.stopped) return;
          Le = Ne + (0, Me.Ge)(qe)
        }
      }
      forEachEvent(ee) {
        if (this.stopped || null === this.lastHeader) return;
        const Pe = this.headerView(),
          Ne = Pe[Me.kb.EventsPtr],
          qe = Pe[Me.kb.EventsLen];
        if (0 === qe) return;
        const ye = this.memory().buffer;
        if (Ne % 4 !== 0 || Ne + qe > ye.byteLength) return void this.crash(oe, `events of ${qe} bytes at ${Ne} outside ${ye.byteLength} bytes of memory`);
        const Ye = new DataView(ye, Ne, qe);
        let te = 0;
        for (; te < qe;) {
          const Pe = te + Me.V,
            Ne = Pe <= qe ? Ye.getUint32(te, !0) : -1,
            ye = Ne >>> 16;
          if (Ne < 0 || ye > qe - Pe) return void this.crash(oe, `event record at ${te} overruns its ${qe} bytes`);
          ee(65535 & Ne, Ye, Pe, ye), te = Pe + (0, Me.Ge)(ye)
        }
      }
      crashOn(ee, Pe) {
        Pe instanceof qe.b ? this.crash(oe, Pe.message) : this.crash(ee, Pe)
      }
      retire() {
        this.stopped = !0
      }
      crash(ee, Pe) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: ee,
          error: Pe,
          header: this.lastHeader
        }))
      }
      headerWord(ee) {
        return this.headerReadable() ? this.headerView()[ee] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(ee) {
        const Pe = this.loadCountWords();
        return null !== Pe && (ee.chunksReceived = Pe[Me.Tb.ChunksReceived], ee.chunksCancelled = this.headerView()[Me.kb.ChunksCancelled], ee.chunksStored = Pe[Me.Tb.ChunksStored], ee.jobsSent = Pe[Me.Tb.JobsSent], ee.jobsDone = Pe[Me.Tb.JobsDone], ee.jobsInFlight = Pe[Me.Tb.JobsInFlight], ee.workersLive = Pe[Me.Tb.WorkersLive], ee.workersRetired = Pe[Me.Tb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var ee, Pe;
        const Ne = null !== (ee = null === (Pe = this.loadCountWords()) || void 0 === Pe ? void 0 : Pe[Me.Tb.ViewQueuedPrograms]) && void 0 !== ee ? ee : 0;
        return 0 === Ne ? null : Ne - 1
      }
      readFirstViewWait(ee, Pe) {
        const Ne = this.loadCountWords();
        return null === Ne ? null : [Ne[Me.Tb.FirstViewLinkMs], Ne[Me.Tb.FirstViewTerrainMs], Ne[Me.Tb.FirstViewHeldMs], Ne[Me.Tb.FirstViewOtherMs], Ne[Me.Tb.FirstViewGaps], Ne[Me.Tb.FirstViewGapMs], ee, Pe]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const ee = this.core.RL();
        if (0 === ee) return null;
        const Pe = this.memory().buffer;
        return Pe !== this.loadCountsBuffer && (this.loadCountsBuffer = Pe, this.loadCounts = new Uint32Array(Pe, ee, Me.Mb)), this.loadCounts
      }
      headerView() {
        const ee = this.memory().buffer;
        return ee !== this.headerBuffer && (this.headerBuffer = ee, this.header = new Uint32Array(ee, this.core.Jh(), Me.hb)), this.header
      }
    }
  },
  41470: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      f: () => ye
    });
    var Me = Ne(7653);
    let qe = null;

    function ye(ee) {
      qe = {
        scanned: !1
      };
      try {
        return ee()
      } finally {
        qe = null
      }
    }

    function Ye() {
      const ee = qe;
      if (null === ee) return (0, Me.e)();
      const Pe = (0, Me.e)(!ee.scanned);
      return ee.scanned = !0, Pe
    }
  },
  41590: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me
    });
    const Me = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  41538: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le,
      h: () => ye,
      j: () => Ye
    });
    var Me = Ne(5792),
      qe = Ne(5788);

    function ye(ee, Pe) {
      if (void 0 === ee.builtIn) return function(ee, Pe) {
        const Ne = ee.filter((ee => (0, Me.p)([ee], Pe))),
          qe = ee => Ne.some((Pe => Pe[ee]));
        return {
          sceneDepth: qe("sceneDepth"),
          sunShadow: qe("sunShadow"),
          airShadow: qe("airShadow")
        }
      }(ee.variants, Pe);
      return {
        sceneDepth: (0, qe.l)(Pe) && qe.c[ee.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function Ye(ee, Pe) {
      return Pe && function(ee) {
        return te.test(ee)
      }(ee) ? `${ee}_spot` : ee
    }
    const te = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function le(ee) {
      if (void 0 === ee.builtIn) return "compiled";
      const Pe = ee.plantless ? "builtin_plantless" : "builtin",
        Ne = (0, qe.i)(ee.builtIn);
      return 0 === Ne ? Pe : `${Pe}_levers${Ne}`
    }
  },
  41100: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      i: () => ye,
      l: () => se
    });
    var Me = Ne(6);
    const qe = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function ye(ee) {
      if (ee instanceof WebAssembly.RuntimeError) return !0;
      const Pe = ee instanceof Error ? ee.stack : void 0;
      return "string" === typeof Pe && qe.test(Pe)
    }
    const Ye = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function te(ee) {
      var Pe;
      let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ee instanceof Error) || !Ye.test(ee.message)) return {};
      if (!("detached" in Ne)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Me.$)(null === (Pe = (0, Me.Q)(Ne, "detached")) || void 0 === Pe ? void 0 : Pe.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const le = 500;

    function se(ee) {
      let Pe = "[object Object]";
      try {
        Pe = String(ee)
      } catch {}
      if ("[object Object]" !== Pe) return Pe;
      try {
        var Ne, Me;
        return null !== (Ne = null === (Me = JSON.stringify(ee)) || void 0 === Me ? void 0 : Me.slice(0, le)) && void 0 !== Ne ? Ne : Pe
      } catch {
        return Pe
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);