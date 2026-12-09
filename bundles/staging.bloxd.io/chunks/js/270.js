export const id = 270;
export const ids = [270];
export const modules = {
  39710: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne
    });
    const le = 1 << 20,
      Me = 1 << 21,
      ae = 1024,
      Re = 2048;

    function ne(ee, Qe, je) {
      const ne = ee + le,
        Ye = Qe + ae,
        re = je + le;
      return ne < 0 || ne >= Me || re < 0 || re >= Me || Ye < 0 || Ye >= Re ? -1 : (ne * Me + re) * Re + Ye
    }
  },
  39704: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le,
      g: () => Re,
      i: () => Me,
      m: () => ae,
      p: () => oe,
      t: () => re,
      v: () => Ye,
      z: () => ne
    });
    je(4976);
    je(39710);

    function le(ee) {}

    function Me(ee) {}

    function ae(ee) {}

    function Re(ee) {}

    function ne(ee) {}

    function Ye(ee, Qe, je) {}

    function re(ee) {}

    function oe(ee) {}
  },
  39691: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ve,
      d: () => Ne,
      g: () => Ve,
      j: () => ze,
      n: () => Xe,
      q: () => Ue,
      r: () => qe,
      v: () => ce,
      z: () => me,
      D: () => pe,
      F: () => Be,
      J: () => de,
      M: () => Ge,
      O: () => Ie,
      Q: () => Ee,
      U: () => Je,
      V: () => Ce
    });
    var le = je(6834),
      Me = je(39696),
      ae = (je(39704), je(10));
    class Re {
      constructor(ee, Qe) {
        this.memory = ee, this.access = Qe, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new ae.n(0), this.f32 = new ae.i(0), this.u8 = new ae.e(0), this.dataView = new ae.k(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, ae.E)(this.memory()), this.u32 = new ae.n(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new ae.i(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new ae.e(this.buffer, this.ptr, this.capacity), this.dataView = new ae.k(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, ae.E)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(ee) {
        return !!this.fits(ee) || (this.dropped++, !1)
      }
      fits(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const je = Qe + ee;
        return je <= this.capacity || je <= le.Mc && 0 !== this.access.reserve(je) && (this.refresh(), je <= this.capacity)
      }
      consume(ee) {
        const Qe = this.cursor - ee;
        Qe > 0 && ee > 0 && (this.ensureViews(), this.u8.copyWithin(0, ee, this.cursor)), this.cursor = Qe > 0 ? Qe : 0
      }
      writeRecord(ee, Qe, je, Me, ae) {
        if (!this.room(le.mb)) return !1;
        const Re = this.cursor >>> 2;
        return this.u32[Re] = 65535 & ee | (65535 & Qe) << 16, this.f32[Re + 1] = je, this.f32[Re + 2] = Me, this.u32[Re + 3] = ae >>> 0, this.cursor += le.mb, !0
      }
      writeOptions(ee, Qe) {
        const je = Qe.byteLength,
          Me = le.mb + (0, le.ue)(je);
        if (!this.fits(Me)) return !1;
        const ae = this.cursor,
          Re = ae >>> 2;
        this.u32[Re] = le.pb.Options, this.u32[Re + 1] = je, this.u32[Re + 2] = 0, this.u32[Re + 3] = ee >>> 0;
        const ne = ae + le.mb;
        return this.u8.set(Qe, ne), this.u8.fill(0, ne + je, ae + Me), this.cursor += Me, !0
      }
      writeWorkerRecord(ee, Qe, je, Me, ae, Re) {
        const ne = Re.byteLength,
          Ye = le.Rd + (0, le.ue)(ne);
        if (ne > le.Nd) return this.dropped++, !1;
        if (!this.room(Ye)) return !1;
        const re = this.cursor,
          oe = re >>> 2;
        this.u32[oe] = ee >>> 0, this.u32[oe + 1] = 65535 & Qe | (65535 & je) << 16, this.u32[oe + 2] = Me >>> 0, this.u32[oe + 3] = ae >>> 0, this.u32[oe + 4] = ne;
        const Ke = re + le.Rd;
        return this.u8.set(Re, Ke), this.u8.fill(0, Ke + ne, re + Ye), this.cursor += Ye, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(ee, Qe) {
        return this.writeNet(le._b.Frame, ee, Qe)
      }
      writeOpen(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(le._b.Open, ee, Ye(Qe))
      }
      writeClose(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(le._b.Close, ee, Ye(Qe))
      }
      writeNet(ee, Qe, je) {
        const Me = je.byteLength,
          ae = le.Yb + (0, le.ue)(Me);
        if (Me > le.Tb) return this.dropped++, !1;
        if (!this.room(ae)) return !1;
        const Re = this.cursor;
        this.u32[Re >>> 2] = Me, this.u32[1 + (Re >>> 2)] = (0, le.qe)(ee, Qe);
        const ne = Re + le.Yb;
        return this.u8.set(je, ne), this.u8.fill(0, ne + Me, Re + ae), this.cursor += ae, !0
      }
      zK(ee, Qe, je) {
        const Me = le.q + (0, le.ue)(je);
        if (!this.room(Me)) return -1;
        const ae = this.cursor;
        this.u32[ae >>> 2] = 65535 & ee | (65535 & Qe) << 16, this.u32[1 + (ae >>> 2)] = je;
        const Re = ae + le.q;
        return this.u8.fill(0, Re, ae + Me), this.cursor += Me, Re
      }
      growForCmd(ee) {
        return this.fits(le.q + (0, le.ue)(ee), 0)
      }
      writeCmd(ee, Qe, je) {
        const le = this.zK(ee, Qe, je.byteLength);
        return !(le < 0) && (this.u8.set(je, le), !0)
      }
      copyWritten(ee, Qe) {
        return this.ensureViews(), this.u8.slice(ee, ee + Qe)
      }
    }
    const ne = new ae.e(0);

    function Ye(ee) {
      if (0 === ee) return ne;
      const Qe = new ae.e(le.Xb);
      for (let je = 0; je < le.Xb; je++) Qe[je] = ee >>> 8 * je & 255;
      return Qe
    }
    class re {
      constructor(ee, Qe) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Re(Qe, {
          ptr: () => ee.gi(),
          capacity: () => ee.Une(),
          reserve: Qe => ee.aYe(Qe)
        }), this.net = new Re(Qe, {
          ptr: () => ee.dne(),
          capacity: () => ee.bne(),
          reserve: Qe => ee.RYe(Qe)
        }), this.worker = new Re(Qe, {
          ptr: () => ee.qYe(),
          capacity: () => ee.UYe(),
          reserve: Qe => ee.nYe(Qe)
        }), this.cmd = new Re(Qe, {
          ptr: () => ee.fne(),
          capacity: () => ee.Ane(),
          reserve: Qe => ee.wne(Qe)
        })
      }
      reset(ee, Qe, je) {
        this.input.consume(ee), this.worker.consume(Qe), this.cmd.consume(je)
      }
    }
    var oe = je(5154),
      Ke = je(39333),
      ie = je(3852),
      Ae = je(6827),
      we = je(39718);
    const fe = 1 << 24,
      Ne = "coreFrame",
      Pe = "fatalStatus",
      me = "otherCall",
      pe = "coreRings",
      ce = "netIn",
      ve = "abi",
      Se = "netOut",
      he = "workerOut",
      Ge = "worldgenHost",
      Fe = "eventWalker",
      ge = "netEvent",
      te = "envEvent",
      Be = "sharedTables",
      ze = "inputAction",
      Le = "frameSends",
      Te = new Set([Fe, ge, te, Le, ze, Be]),
      Ue = "wasmMemory",
      qe = "meshHost";

    function Je(ee, Qe) {
      ee.forEachWorkerOut(((je, Me, ae) => {
        if ((0, le.je)(je)) try {
          var Re;
          null === (Re = Qe.worldgen) || void 0 === Re || Re.take(je, ae)
        } catch (Ye) {
          ee.crash(Ge, Ye)
        } else try {
          var ne;
          null === (ne = Qe.mesh) || void 0 === ne || ne.take(je, Me, ae)
        } catch (Ye) {
          ee.crash(qe, Ye)
        }
      }))
    }
    const We = 1048576;

    function Ce(ee, Qe) {
      let je = !1;
      const le = () => {
        je = !1, Qe()
      };
      return () => {
        !je && ee.cursor >= We && (je = !0, queueMicrotask(le))
      }
    }
    const ye = new Set([Pe, me, Ge, qe]);

    function Ie(ee) {
      return Te.has(ee.site) ? ee.error instanceof WebAssembly.RuntimeError || (0, Me.l)(ee.error) : !ye.has(ee.site) && ee.error instanceof Error
    }
    const He = "events",
      se = [],
      be = "debugLog",
      de = "terrainTextures",
      ke = "sunShadowTextures",
      Oe = "joinWarm",
      Xe = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      xe = new TextDecoder;

    function Ee(ee, Qe) {
      const {
        site: je,
        error: Me,
        header: ae
      } = ee, Re = ae ? (0, le.fe)(ae.lastError) : "noFrame", ne = `CORE-${je===Pe?Re:je}`, Ye = null === Me || void 0 === Me ? "" : ` ${(0,Ke.h)(Me)}`, re = {
        site: je,
        wasmBuild: Qe.wasm,
        clientVersion: Qe.client
      };
      return ae && (re.status = String(ae.status), re.lastError = Re, re.lastErrorCode = String(ae.lastError), re.lastErrorDetail = String(ae.lastErrorDetail), re.errorCount = String(ae.errorCount), re.frameIndex = String(ae.frameIndex), re.tickIndex = String(ae.tickIndex)), {
        code: ne,
        message: `core ${je}, last error ${Re};${Ye}`,
        details: re
      }
    }
    class Ve {
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = ee, this.memory = Qe, this.handlers = je, this.webGpu = le, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: se,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new re(ee, Qe)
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
          return this.core.Lne(ee)
        } catch (Qe) {
          return this.crash(Ne, Qe), !1
        }
      }
      renderMid(ee) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return le.Mb.Refused;
        try {
          return this.core.oP(ee, this.rings.input.cursor)
        } catch (Qe) {
          return this.crash(Ne, Qe), le.Mb.Refused
        }
      }
      midRefusal(ee) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.sne) return fe;
        try {
          return this.core.sne(ee)
        } catch (Qe) {
          return this.crash(Ne, Qe), fe
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(ee, Qe) {
        var je;
        let ae = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Re,
          net: ne,
          worker: Ye,
          cmd: re
        } = this.rings, oe = ne.cursor, Ke = Qe && !this.drawsHeld;
        let ie = le.M.Fatal;
        const fe = Re.cursor,
          me = Ye.cursor,
          pe = re.cursor;
        let ve, Se = null;
        const he = this.handlers.onSends;
        try {
          const Qe = (Ke ? le.bb.Draws : 0) | (ae ? le.bb.NetAll : 0) | (he ? le.bb.StopForSends : 0);
          ie = (0, we.g)((() => {
            let je = this.core.frame(ee, fe, ne.cursor, me, Qe, pe);
            for (; je === le.pd && he;) {
              var Me;
              if (ve ??= null === (Me = this.gameHost) || void 0 === Me ? void 0 : Me.takeFault(), void 0 === ve && !this.takeSends(he)) return le.M.Fatal;
              je = this.core.pP()
            }
            return je
          }))
        } catch (de) {
          Se = {
            error: de
          }
        }
        ve ??= null === (je = this.gameHost) || void 0 === je ? void 0 : je.takeFault();
        const Ge = this.stopped || null !== Se || void 0 !== ve;
        this.rings.reset(Ge ? Re.cursor : fe, Ge ? Ye.cursor : me, Ge ? re.cursor : pe);
        const te = null === Se && void 0 === ve,
          Be = te && !this.stopped && ie === le.M.Fatal && 0 === this.core.DA(),
          ze = te && !Be ? this.headerView() : null,
          Le = Be ? {
            ...null !== (Te = this.lastHeader) && void 0 !== Te ? Te : (0, le.ye)(new Uint32Array(le.eb)),
            status: le.M.Fatal,
            lastError: le.J.CoreBusy,
            lastErrorDetail: 0
          } : null === ze ? null : (0, le.ye)(ze);
        var Te;
        null !== Le && (this.lastHeader = Le);
        const Ue = null !== Le && ie !== le.M.Fatal,
          qe = Ue && null !== ze ? ze[le.fb.NetInKept] : 0,
          Je = Ue && qe <= oe && qe % 4 === 0 ? qe : null;
        var We, Ce;
        null !== Le && null !== Je && ie === le.M.Errors && (null === (We = (Ce = this.handlers).onErrors) || void 0 === We || We.call(Ce, Le));
        const ye = null === Je ? se : this.readEvents(oe);
        if (ne.consume(oe - (null !== Je && void 0 !== Je ? Je : 0)), this.netKept = null !== Je && void 0 !== Je ? Je : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Se) return this.crash(Ne, void 0 === ve || ve instanceof Me.c ? Se.error : ve), !1;
        if (void 0 !== ve || null === Le) return this.crashOn(Ne, ve), !1;
        if (Be) return this.crash(Pe, null), !1;
        const Ie = this.headerView()[le.fb.FrameDraw];
        if (this.lastFrameKind = (0, Ae.g)(Ke, Ie), ie === le.M.Fatal) return this.crash(Pe, null), !1;
        if (null === Je) return this.crash(ce, `the core kept ${qe} of ${oe} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const ee = this.frameEvents,
            Qe = this.headerView();
          ee.ptr = Qe[le.fb.EventsPtr], ee.len = Qe[le.fb.EventsLen], ee.net = ye, ee.kind = this.lastFrameKind;
          try {
            this.eventWalker(ee)
          } catch (de) {
            return this.crashOn(Fe, de), !1
          }
          return this.handEnvEvents()
        }
        for (const le of ye) {
          if (this.stopped) return !1;
          try {
            var He, be;
            null === (He = (be = this.handlers).onNetEvent) || void 0 === He || He.call(be, le)
          } catch (de) {
            return this.crashOn(ge, de), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const ae of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var ee, Qe;
            null === (ee = (Qe = this.handlers).onReconnectGrace) || void 0 === ee || ee.call(Qe, ae)
          } catch (Me) {
            return this.crashOn(ge, Me), !1
          }
        }
        for (const ae of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var je, le;
            null === (je = (le = this.handlers).onEnvEvent) || void 0 === je || je.call(le, ae)
          } catch (Me) {
            return this.crashOn(te, Me), !1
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
          const Qe = this.unsentUiPrefs;
          Qe && ee.writeRecord(le.pb.UiPrefs, 0, Qe.nametagCutDistance, 0, (0, le.Ae)(Qe)) && (this.unsentUiPrefs = null);
          const je = this.unsentEnvPrefs;
          je && ee.writeRecord(le.pb.EnvPrefs, (0, le.ie)(je), je.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const Me = this.unsentLookPrefs;
          Me && ee.writeRecord(le.pb.Sensitivity, 0, Me.mouse, Me.touch, (0, ie.k)(Me.fovPercent)) && (this.unsentLookPrefs = null);
          let ae = 0;
          for (const {
              aux: le,
              payload: Re
            }
            of this.unsentOptions) {
            if (!ee.writeOptions(le, Re)) {
              if (ee.cursor > 0) break;
              this.optionsDropped++
            }
            ae++
          }
          ae > 0 && this.unsentOptions.splice(0, ae)
        } catch (Qe) {
          return this.crash(pe, Qe), !1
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
      queueOptions(ee, Qe) {
        return !this.isStopped && (Qe.byteLength > le.fc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: ee,
          payload: Qe
        }), !0))
      }
      setChunkCap(ee) {
        return this.callCore("setChunkCap", null, (Qe => Qe.NYe(ee)))
      }
      shedMemory(ee) {
        const Qe = this.callCore("shedMemory", null, (Qe => Qe.gYe(ee)));
        return 0 === Qe ? null : Qe
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (ee => {
          ee.Dne()
        }))
      }
      addDistanceInUse() {
        const ee = this.callCore("addDistanceInUse", null, (ee => ee.ane()));
        return 0 === ee ? null : ee
      }
      setChunkAddDistance(ee, Qe) {
        return this.callCore("setChunkAddDistance", !1, (je => je.fYe(ee, Qe)))
      }
      setGameHost(ee) {
        return this.callCore("setGameHost", !1, (Qe => (Qe.zne(ee), this.gameHost = ee, !0)))
      }
      setAntiCheatProbes(ee) {
        return this.callCore("setAntiCheatProbes", !1, (Qe => Qe.AYe(ee)))
      }
      setAmbientOcclusion(ee) {
        this.callCore("setAmbientOcclusion", void 0, (Qe => {
          Qe.iYe(ee)
        }))
      }
      setPoseLod(ee) {
        this.callCore("setPoseLod", void 0, (Qe => {
          Qe.cYe(ee)
        }))
      }
      setDebugLog(ee, Qe) {
        this.callCore(be, void 0, (je => {
          je.AP(ee, Qe)
        }))
      }
      takeDebugLog(ee) {
        return this.callCore(be, [], (Qe => Qe.wP(ee)))
      }
      setTextureLayers(ee) {
        return this.callCore("setTextureLayers", !1, (Qe => Qe.FYe(ee)))
      }
      setBlockColours(ee) {
        let {
          blocks: Qe,
          counts: je,
          values: le
        } = ee;
        return this.callCore("setBlockColours", !1, (ee => ee.FRe(Qe, je, le)))
      }
      terrainTextureNames() {
        return this.callCore(de, [], (ee => ee.TYe()))
      }
      setTerrainTextures(ee, Qe, je, le) {
        return this.callCore(de, !1, (Me => Me.GYe(ee, je, Qe, le)))
      }
      setShaderPack(ee, Qe, je, le, Me, ae) {
        return this.callCore("setShaderPack", !1, (Re => {
          var ne, Ye;
          return null !== (ne = null === (Ye = Re.SYe) || void 0 === Ye ? void 0 : Ye.call(Re, ee, Qe, je, le, Me, ae)) && void 0 !== ne && ne
        }))
      }
      warmBeforeJoin(ee, Qe) {
        Qe !== Xe.Joined && (0, oe.d)(this.webGpu) || this.callCore(Oe, void 0, (je => {
          var le;
          null === (le = je.tne) || void 0 === le || le.call(je, ee, Qe)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Oe, null, (ee => {
          var Qe, je;
          return null !== (Qe = null === (je = ee.Bne) || void 0 === je ? void 0 : je.call(ee)) && void 0 !== Qe ? Qe : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(ke, null, (ee => {
          var Qe, je;
          return null !== (Qe = null === (je = ee.tYe) || void 0 === je ? void 0 : je.call(ee)) && void 0 !== Qe ? Qe : null
        }))
      }
      setSunShadowTexture(ee, Qe, je, le, Me) {
        this.callCore(ke, void 0, (ae => {
          var Re;
          null === (Re = ae.hYe) || void 0 === Re || Re.call(ae, ee, Qe, je, le, Me)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(ke, [], (ee => {
          var Qe, je;
          return null !== (Qe = null === (je = ee.zYe) || void 0 === je ? void 0 : je.call(ee)) && void 0 !== Qe ? Qe : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(ke, null, (ee => {
          var Qe, je;
          return null !== (Qe = null === (je = ee.BYe) || void 0 === je ? void 0 : je.call(ee)) && void 0 !== Qe ? Qe : null
        }))
      }
      callCore(ee, Qe, je) {
        if (this.stopped) return Qe;
        try {
          return je(this.core)
        } catch (le) {
          return this.crash(ee, le), Qe
        }
      }
      readEvents(ee) {
        this.netOffsets.length = 0;
        const Qe = this.headerView(),
          je = Qe[le.fb.EventsPtr],
          Me = Qe[le.fb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Me) return se;
        const ae = [],
          Re = this.memory().buffer;
        if (je % 4 !== 0 || je + Me > Re.byteLength) return this.crash(He, `events of ${Me} bytes at ${je} outside ${Re.byteLength} bytes of memory`), se;
        const ne = new DataView(Re, je, Me),
          Ye = this.rings.net,
          re = (Qe, je) => Qe + je <= ee ? Ye.copyWritten(Qe, je) : null;
        let oe = 0;
        for (; oe < Me;) {
          const ee = oe + le.U,
            Qe = ee <= Me ? ne.getUint32(oe, !0) : -1,
            Ye = Qe >>> 16;
          if (Qe < 0 || Ye > Me - ee) return this.crash(He, `event record at ${oe} overruns its ${Me} bytes`), se;
          const te = 65535 & Qe,
            Be = Qe => ne.getUint32(ee + 4 * Qe, !0);
          if (te === le.W.RawMessage) {
            const ee = Ye >= le.Nc.BYTES ? 65535 & Be(1) : -1,
              Qe = ee === le.Nc.STRING_TYPE,
              je = Ye === (Qe ? le.Nc.STRING_TYPE_BYTES : le.Nc.BYTES) ? re(Be(2), Be(3)) : null,
              Me = Qe && je ? re(Be(4), Be(5)) : null;
            if (!je || Qe && !Me) return this.crash(He, `RawMessage at ${oe} of ${Ye} bytes names bytes outside net-in`), se;
            this.netOffsets.push(oe), ae.push({
              type: "message",
              conn: Be(0),
              Dr: ee,
              payloadKind: Be(1) >>> 16,
              payload: je,
              stringType: Me ? xe.decode(Me) : null
            })
          } else if (te === le.W.CoreErrors) {
            var Ke, ie;
            const ee = Ye >= 4 ? Be(0) : -1;
            if (ee < 0 || ee > le.H.PAIRS_MAX || Ye !== 4 * (le.H.FIXED_WORDS + le.H.PAIR_WORDS * ee)) return this.crash(He, `CoreErrors at ${oe} of ${Ye} bytes`), se;
            const Qe = [];
            for (let je = 0; je < ee; je++) Qe.push({
              code: Be(1 + 2 * je),
              detail: Be(2 + 2 * je)
            });
            null === (Ke = (ie = this.handlers).onCoreErrors) || void 0 === Ke || Ke.call(ie, Qe, Be(1 + 2 * ee))
          } else if (te === le.W.RenderReload) {
            var Ae, we;
            if (Ye !== le.Zc.BYTES) return this.crash(He, `RenderReload at ${oe} of ${Ye} bytes`), se;
            null === (Ae = (we = this.handlers).onRenderReload) || void 0 === Ae || Ae.call(we, Be(0), Be(1), Be(2))
          } else if (te === le.W.JoinPreloadEnded) {
            var fe, Ne;
            if (Ye !== le.sb.BYTES) return this.crash(He, `JoinPreloadEnded at ${oe} of ${Ye} bytes`), se;
            null === (fe = (Ne = this.handlers).onJoinPreloadEnded) || void 0 === fe || fe.call(Ne, {
              chunks: Be(le.sb.CHUNKS),
              bytes: Be(le.sb.BYTES_HELD),
              asked: Be(le.sb.ASKED),
              replaced: Be(le.sb.REPLACED),
              dropped: Be(le.sb.DROPPED)
            })
          } else if (te === le.W.Images) {
            var Pe, me;
            null === (Pe = (me = this.handlers).onImages) || void 0 === Pe || Pe.call(me, new Uint8Array(Re.slice(je + ee, je + ee + Ye)))
          } else if (te === le.W.ModelRequests)
            for (let je = 0; je < Ye >>> 2; je++) {
              var pe, ce;
              null === (pe = (ce = this.handlers).onModelRequest) || void 0 === pe || pe.call(ce, Be(je))
            } else if (te === le.W.ModelTaken) {
              var ve, Se;
              if (Ye < 4) return this.crash(He, `ModelTaken at ${oe} of ${Ye} bytes`), se;
              const ee = new Uint32Array((Ye >>> 2) - 1);
              for (let Qe = 0; Qe < ee.length; Qe++) ee[Qe] = Be(1 + Qe);
              null === (ve = (Se = this.handlers).onModelTaken) || void 0 === ve || ve.call(Se, Be(0), ee)
            } else if (te === le.W.TerrainTexturesWanted) {
            var he, Ge;
            if (0 !== Ye) return this.crash(He, `TerrainTexturesWanted at ${oe} of ${Ye} bytes`), se;
            null === (he = (Ge = this.handlers).onTerrainTexturesWanted) || void 0 === he || he.call(Ge)
          } else if (te === le.W.KeepAliveDue) {
            var Fe, ge;
            if (Ye > le.wb) return this.crash(He, `KeepAliveDue at ${oe} of ${Ye} bytes`), se;
            null === (Fe = (ge = this.handlers).onKeepAlive) || void 0 === Fe || Fe.call(ge, new Uint8Array(Re, je + ee, Ye).slice())
          } else if (te === le.W.ConnectionState) {
            if (Ye !== le.u) return this.crash(He, `ConnectionState at ${oe} of ${Ye} bytes`), se;
            this.netOffsets.push(oe), ae.push({
              type: "connection",
              conn: Be(0),
              phase: Be(1),
              code: 0 | Be(2)
            })
          } else if (te === le.W.EnvLighting || te === le.W.SkyImages) {
            if (Ye !== (te === le.W.EnvLighting ? le.R : le.ud)) return this.crash(He, `event ${te} at ${oe} of ${Ye} bytes`), se;
            this.envEvents.push({
              kind: te,
              payload: new Uint8Array(Re.slice(je + ee, je + ee + Ye))
            })
          } else if (te === le.W.ReconnectGrace) {
            if (Ye !== le.qc) return this.crash(He, `ReconnectGrace at ${oe} of ${Ye} bytes`), se;
            const ee = Be(2);
            this.graceEvents.push({
              conn: Be(0),
              graceMs: Be(1),
              sessionBased: 0 !== (ee & le.Qc.SessionBased),
              replayOffer: 0 !== (ee & le.Qc.ReplayOffer)
            })
          }
          oe = ee + (0, le.ue)(Ye)
        }
        return ae
      }
      takeSends(ee) {
        this.atSendsStop = !0;
        try {
          ee()
        } catch (Qe) {
          this.crashOn(Le, Qe)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(ee) {
        this.forEachOut(Se, "net-out", le.fb.NetOutPtr, le.fb.NetOutLen, le.Yb, 0, ((Qe, je, Me, ae) => {
          const Re = (0, le.ne)(je);
          Re === le._b.Frame ? ee((0, le.ke)(je), Me) : this.crash(Se, `net-out record at ${ae} is kind ${Re}, not a frame`)
        }))
      }
      forEachWorkerOut(ee) {
        this.forEachOut(he, "worker-out", le.fb.WorkerOutPtr, le.fb.WorkerOutLen, le.Kd, 4, ((Qe, je, Me, ae) => {
          const Re = 255 & Qe,
            ne = Re === le._d.Init ? this.initOf(Me, ae) : Me;
          null !== ne && ee(Re, Qe >>> 8 & 16777215, ne)
        }))
      }
      initOf(ee, Qe) {
        const je = this.memory().buffer;
        if (ee.byteLength !== le.jb) return this.crash(he, `worker-out Init record at ${Qe} is ${ee.byteLength} bytes, not a view`), null;
        const Me = new DataView(ee.buffer, ee.byteOffset, le.jb),
          ae = Me.getUint32(0, !0),
          Re = Me.getUint32(4, !0);
        return ae + Re > je.byteLength ? (this.crash(he, `worker-out Init record at ${Qe} names ${Re} bytes at ${ae} outside ${je.byteLength} bytes of memory`), null) : new Uint8Array(je, ae, Re)
      }
      forEachOut(ee, Qe, je, Me, ae, Re, ne) {
        if (!this.headerReadable()) return;
        const Ye = this.headerView(),
          re = Ye[je],
          oe = Ye[Me];
        if (0 === oe) return;
        const Ke = this.memory().buffer;
        if (re % 4 !== 0 || re + oe > Ke.byteLength) return void this.crash(ee, `${Qe} of ${oe} bytes at ${re} outside ${Ke.byteLength} bytes of memory`);
        const ie = new DataView(Ke, re, oe);
        let Ae = 0;
        for (; Ae < oe;) {
          const je = Ae + ae,
            Me = je <= oe ? ie.getUint32(Ae + Re, !0) : -1;
          if (Me < 0 || Me > oe - je) return void this.crash(ee, `${Qe} record at ${Ae} overruns its ${oe} bytes`);
          if (ne(ie.getUint32(Ae, !0), ie.getUint32(Ae + 4, !0), new Uint8Array(Ke, re + je, Me), Ae), this.stopped) return;
          Ae = je + (0, le.ue)(Me)
        }
      }
      forEachEvent(ee) {
        if (this.stopped || null === this.lastHeader) return;
        const Qe = this.headerView(),
          je = Qe[le.fb.EventsPtr],
          Me = Qe[le.fb.EventsLen];
        if (0 === Me) return;
        const ae = this.memory().buffer;
        if (je % 4 !== 0 || je + Me > ae.byteLength) return void this.crash(He, `events of ${Me} bytes at ${je} outside ${ae.byteLength} bytes of memory`);
        const Re = new DataView(ae, je, Me);
        let ne = 0;
        for (; ne < Me;) {
          const Qe = ne + le.U,
            je = Qe <= Me ? Re.getUint32(ne, !0) : -1,
            ae = je >>> 16;
          if (je < 0 || ae > Me - Qe) return void this.crash(He, `event record at ${ne} overruns its ${Me} bytes`);
          ee(65535 & je, Re, Qe, ae), ne = Qe + (0, le.ue)(ae)
        }
      }
      crashOn(ee, Qe) {
        Qe instanceof Me.c ? this.crash(He, Qe.message) : this.crash(ee, Qe)
      }
      crash(ee, Qe) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: ee,
          error: Qe,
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
        const Qe = this.loadCountWords();
        return null !== Qe && (ee.chunksReceived = Qe[le.Jb.ChunksReceived], ee.chunksCancelled = this.headerView()[le.fb.ChunksCancelled], ee.chunksStored = Qe[le.Jb.ChunksStored], ee.jobsSent = Qe[le.Jb.JobsSent], ee.jobsDone = Qe[le.Jb.JobsDone], ee.jobsInFlight = Qe[le.Jb.JobsInFlight], ee.workersLive = Qe[le.Jb.WorkersLive], ee.workersRetired = Qe[le.Jb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var ee, Qe;
        const je = null !== (ee = null === (Qe = this.loadCountWords()) || void 0 === Qe ? void 0 : Qe[le.Jb.ViewQueuedPrograms]) && void 0 !== ee ? ee : 0;
        return 0 === je ? null : je - 1
      }
      readFirstViewWait(ee, Qe) {
        const je = this.loadCountWords();
        return null === je ? null : [je[le.Jb.FirstViewLinkMs], je[le.Jb.FirstViewTerrainMs], je[le.Jb.FirstViewHeldMs], je[le.Jb.FirstViewOtherMs], je[le.Jb.FirstViewGaps], je[le.Jb.FirstViewGapMs], ee, Qe]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const ee = this.core.iP();
        if (0 === ee) return null;
        const Qe = this.memory().buffer;
        return Qe !== this.loadCountsBuffer && (this.loadCountsBuffer = Qe, this.loadCounts = new Uint32Array(Qe, ee, le.zb)), this.loadCounts
      }
      headerView() {
        const ee = this.memory().buffer;
        return ee !== this.headerBuffer && (this.headerBuffer = ee, this.header = new Uint32Array(ee, this.core.DA(), le.eb)), this.header
      }
    }
  },
  39718: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      g: () => ae
    });
    var le = je(6669);
    let Me = null;

    function ae(ee) {
      Me = {
        scanned: !1
      };
      try {
        return ee()
      } finally {
        Me = null
      }
    }

    function Re() {
      const ee = Me;
      if (null === ee) return (0, le.e)();
      const Qe = (0, le.e)(!ee.scanned);
      return ee.scanned = !0, Qe
    }
  },
  39820: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    const le = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39333: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne,
      c: () => re,
      g: () => Re,
      h: () => Ke
    });
    var le = je(39320),
      Me = je(10);
    const ae = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Re(ee) {
      if (ee instanceof WebAssembly.RuntimeError) return !0;
      const Qe = ee instanceof Error ? ee.stack : void 0;
      return "string" === typeof Qe && ae.test(Qe)
    }

    function ne(ee, Qe, je) {
      var Me;
      const Re = ee instanceof Error ? ee.name : "thrown",
        ne = (ee instanceof Error && null !== (Me = ee.stack) && void 0 !== Me ? Me : "").split("\n").filter((ee => ae.test(ee))).slice(0, 8).map((ee => ee.trim())),
        Ye = null === Qe ? "wasm memory unknown" : `wasm memory ${Math.round(Qe/2**20)} MB`,
        re = null === je.panic ? "" : `, panic: ${(0,le.k)(je.panic)}`,
        oe = `${Re}: ${ee instanceof Error?ee.message:String(ee)}`;
      return `${(0,le.r)(je.kind,je.refusedBytes)} ${oe} (${Ye})${re}${ne.length>0?` | ${ne.join(" < ")}`:""}`
    }
    const Ye = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function re(ee) {
      var Qe;
      let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ee instanceof Error) || !Ye.test(ee.message)) return {};
      if (!("detached" in je)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Me.N)(null === (Qe = (0, Me.G)(je, "detached")) || void 0 === Qe ? void 0 : Qe.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const oe = 500;

    function Ke(ee) {
      let Qe = "[object Object]";
      try {
        Qe = String(ee)
      } catch {}
      if ("[object Object]" !== Qe) return Qe;
      try {
        var je, le;
        return null !== (je = null === (le = JSON.stringify(ee)) || void 0 === le ? void 0 : le.slice(0, oe)) && void 0 !== je ? je : Qe
      } catch {
        return Qe
      }
    }
  },
  39320: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le,
      g: () => ae,
      k: () => Ye,
      n: () => Re,
      r: () => Me
    });
    const le = /^alloc_failed (\d+) bytes$/;

    function Me(ee, Qe) {
      return ae(ee, Qe) ? `trap=alloc_failed ${Qe} bytes` : `trap=${ee}`
    }

    function ae(ee, Qe) {
      return "unreachable" === ee && Qe > 0
    }

    function Re(ee, Qe, je) {
      const le = function(ee) {
        return ee instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ee.message) ? "unreachable" : /out of bounds/i.test(ee.message) ? "out_of_bounds" : "runtime_error" : (ee instanceof RangeError || ee instanceof Error && "InternalError" === ee.name) && /call stack|recursion/i.test(ee.message) ? "stack_overflow" : "js_error"
      }(ee);
      if ("unreachable" !== le) return {
        kind: le,
        panic: null,
        refusedBytes: 0
      };
      const Me = Qe(),
        ae = je();
      return {
        kind: le,
        panic: ae > 0 ? null : Me,
        refusedBytes: ae
      }
    }
    const ne = 300;

    function Ye(ee) {
      return ee.replace(/\s*\n\s*/g, " / ").slice(0, ne)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);