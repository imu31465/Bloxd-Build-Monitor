export const id = 69;
export const ids = [69];
export const modules = {
  40515: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      e: () => qt
    });
    var dt = bt(19);

    function qt(tt) {
      return "refetchCode" === tt || "devDownloadJson" === tt || tt.startsWith("Plugin")
    }

    function Kt(tt, jt) {
      "refetchCode" !== tt ? "Plugin|MobAiPlugin|ShowPetUi" !== tt ? Promise.all([bt.e(128), bt.e(129), bt.e(118), bt.e(120), bt.e(248)]).then((() => bt(54106))).then((bt => {
        let {
          runClientGameMessage: dt
        } = bt;
        dt(tt, jt)
      })).catch((jt => {
        console.error(`Game message ${tt} failed`, jt)
      })) : dt.k.kC("showPetUi", jt) : dt.k.kC("refetchCode")
    }
  },
  10040: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      h: () => Wt,
      i: () => Dt,
      m: () => Qt
    });
    var dt = bt(19);
    const qt = "touchSprintChanged";
    let Kt = !0;

    function Wt() {
      return Kt
    }

    function Dt(tt) {
      tt !== Kt && (Kt = tt, dt.k.kC(qt, tt))
    }

    function Qt(tt, jt) {
      return null !== tt && null !== jt && tt > jt
    }
  },
  54962: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt,
      e: () => qt
    });
    const dt = ["recording", "freecam", "keyframe"];

    function qt() {
      const tt = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(tt[1]) << 32n | BigInt(tt[0])
    }
  },
  35377: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      e: () => Qt
    });
    var dt = bt(16);
    const qt = 24,
      Kt = "farNametags",
      Wt = 1e5;

    function Dt() {
      var tt;
      return null === (tt = dt.e.get("showDistantNametags")) || void 0 === tt || tt
    }

    function Qt() {
      var tt;
      return null !== (tt = function() {
        const tt = new URLSearchParams(window.location.search).get(Kt),
          jt = null === tt || "" === tt ? NaN : Number(tt);
        return Number.isFinite(jt) && jt >= 0 ? Math.min(jt, Wt) : null
      }()) && void 0 !== tt ? tt : Dt() ? 0 : qt
    }
  },
  54958: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      blockIdOf: () => QQ.b,
      clearWasmCameraScreen: () => Rq,
      creativeItemIds: () => rd.creativeItemIds,
      decodeMapSettings: () => VQ,
      drainTextRerasters: () => ba.e,
      enchantmentPerksOf: () => rd.enchantmentPerksOf,
      endGameHost: () => BQ,
      followCursorAim: () => JQ,
      followMenuPrefs: () => iK,
      loadAudio: () => rQ,
      loadClientGame: () => oQ,
      loadTextIcons: () => ba.h,
      rasterText: () => ja.e,
      readBoardToEdit: () => aQ,
      readDrawCensus: () => pQ.c,
      setTextHost: () => ba.o,
      setTextLocalPlayer: () => ba.s,
      showInCreativeInvenOf: () => rd.showInCreativeInvenOf,
      startGameHost: () => lQ,
      startShellAnalytics: () => KQ,
      startSkyFeed: () => Ya,
      textChanged: () => ba.x,
      warmText: () => ja.g,
      wasmCameraScreen: () => iq
    });
    bt(38017);
    var dt = bt(16),
      qt = bt(38262),
      Kt = bt(40657),
      Wt = bt(19),
      Dt = bt(4651),
      Qt = bt(38259),
      Ct = bt(1328),
      Jt = bt(635),
      Vt = bt(39727),
      pt = bt(5589),
      It = bt(42485),
      Tt = bt(42419);
    const nt = Tt.Qb / 4,
      ot = Tt.p.PlaySound,
      rt = Tt.p.SoundReset,
      it = pt.cb.ReplayFailed,
      Rt = pt.cb.RecorderEvent;
    class zt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = tt, this.memory = jt, this.audio = bt, this.serverIds = new Int32Array(256).fill(Tt.jd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Tt.u.BYTES)), this.renderPtr = 0, this.EJ = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Tt.eb(tt, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.NWt(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(tt, jt) {
        const bt = this.eventView();
        return new Uint8Array(bt.buffer, bt.byteOffset + tt, jt)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Tt.u.localId(this.apiView, 0)
      }
      localDeaths() {
        return Tt.u.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const tt = this.apiView,
          jt = Tt.u.entRenderPtr(tt, 0),
          bt = Tt.u.entVisPtr(tt, 0),
          dt = Tt.u.entCapacity(tt, 0);
        if (jt !== this.renderPtr || bt !== this.visPtr || dt !== this.EJ || this.renderBuffer !== this.buffer) {
          this.renderPtr = jt, this.visPtr = bt, this.EJ = dt, this.renderBuffer = this.buffer;
          const tt = this.memoryView(Float32Array, jt, dt * nt, "the render array"),
            qt = this.memoryView(Uint8Array, bt, dt, "the visibility array");
          this.renderCapacity = tt && qt ? dt : 0, this.render = tt && qt ? tt : new Float32Array(0), this.vis = tt && qt ? qt : new Uint8Array(0)
        }
      }
      memoryView(tt, jt, bt, dt) {
        try {
          return (0, It.m)(tt, this.memory().buffer, jt, bt, dt)
        } catch (qt) {
          return this.keepCorruption(qt), null
        }
      }
      memoryData(tt, jt, bt, dt) {
        try {
          return (0, It.c)(this.memory().buffer, tt, jt, bt, dt)
        } catch (qt) {
          return this.keepCorruption(qt), null
        }
      }
      scratchData(tt, jt) {
        const bt = this.scratch(),
          dt = this.scratchView;
        return (null === dt || void 0 === dt ? void 0 : dt.buffer) === this.memory().buffer && dt.byteOffset === bt && dt.byteLength >= tt ? dt : (this.scratchView = this.memoryData(bt, tt, 8, jt), this.scratchView)
      }
      reportCorruption(tt) {
        this.keepCorruption(new It.b(tt))
      }
      keepCorruption(tt) {
        if (!(tt instanceof It.b)) throw tt;
        this.corruption ??= tt
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(tt, jt, bt) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: dt,
          len: qt
        } = tt;
        this.eventsPtr = dt, this.eventsLen = qt, this.eventsBuffer = null;
        const Kt = this.eventView();
        for (let Ct = 0; Ct < qt;) {
          const tt = Kt.getUint32(Ct, !0),
            bt = 65535 & tt,
            dt = tt >>> 16,
            qt = Ct + pt.bb;
          if (bt === Tt.p.EntitySpawned) {
            var Wt;
            if (dt !== Tt.Vb.BYTES) throw vt(bt, Ct, dt);
            const tt = Tt.Vb.serverId(Kt, qt);
            this.spawned(tt, Tt.Vb.index(Kt, qt), Tt.Vb.kind(Kt, qt)), null === (Wt = jt.entityAdded) || void 0 === Wt || Wt.call(jt, tt)
          } else if ((bt === Tt.p.ChunkSlot || bt === Tt.p.EntityInfoChanged) && !(0, Tt.me)(bt, Kt, qt, dt, jt)) throw vt(bt, Ct, dt);
          Ct = qt + (0, pt.Ce)(dt)
        }
        try {
          var Dt;
          null === (Dt = jt.afterPrescan) || void 0 === Dt || Dt.call(jt), this.throwCorruption(), !bt() && this.dispatch(tt, jt, bt) && (this.throwCorruption(), this.applyListener(), jt.afterWalk(tt.kind)), this.throwCorruption()
        } catch (Qt) {
          throw Qt instanceof It.b && (this.corruption ??= Qt), Qt
        } finally {
          bt() || null !== this.corruption || this.applyDespawns(qt, jt)
        }
      }
      applyDespawns(tt, jt) {
        const bt = this.eventView();
        for (let qt = 0; qt < tt;) {
          const tt = bt.getUint32(qt, !0),
            Kt = qt + pt.bb;
          if ((65535 & tt) === Tt.p.EntityDespawned && tt >>> 16 === Tt.Vb.BYTES) {
            const tt = Tt.Vb.serverId(bt, Kt);
            var dt;
            if (this.despawned(tt, Tt.Vb.index(bt, Kt))) null === (dt = jt.entityRemoved) || void 0 === dt || dt.call(jt, tt)
          }
          qt = Kt + (0, pt.Ce)(tt >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(tt, jt, bt) {
        const {
          len: dt,
          net: qt,
          netOffsets: Kt
        } = tt;
        let Wt = this.eventView(),
          Dt = 0;
        for (let Yt = 0; Yt < dt;) {
          const tt = Wt.getUint32(Yt, !0),
            dt = 65535 & tt,
            Ot = tt >>> 16,
            St = Yt + pt.bb;
          let Mt = !1;
          if (Dt < qt.length && Kt[Dt] === Yt) jt.netEvent(qt[Dt]), Dt++, Mt = !0;
          else if (dt === pt.cb.LocalPlayerBound) {
            var Qt;
            if (Ot !== pt.Ub) throw vt(dt, Yt, Ot);
            null === (Qt = jt.localPlayerBound) || void 0 === Qt || Qt.call(jt, Wt.getInt32(St, !0)), Mt = !0
          } else if (dt === pt.cb.LocalHurt) {
            var Ct;
            if (Ot !== pt.Sb) throw vt(dt, Yt, Ot);
            null === (Ct = jt.localHurt) || void 0 === Ct || Ct.call(jt, Wt.getInt32(St, !0), Wt.getFloat32(St + 4, !0), Wt.getUint32(St + 8, !0)), Mt = !0
          } else if (dt === pt.cb.AttackHit) {
            var Jt;
            if (Ot !== pt.e) throw vt(dt, Yt, Ot);
            const tt = Wt.getFloat32(St, !0),
              bt = Wt.getFloat32(St + 4, !0),
              qt = Wt.getFloat32(St + 8, !0),
              Kt = Wt.getUint32(St + 12, !0);
            null === (Jt = jt.attackHit) || void 0 === Jt || Jt.call(jt, tt, bt, qt, 0 !== (Kt & pt.m.Crit), 0 !== (Kt & pt.m.HitSelf))
          } else if (dt === pt.cb.PhysicsType) {
            var Vt;
            if (Ot !== pt.rc) throw vt(dt, Yt, Ot);
            null === (Vt = jt.physicsType) || void 0 === Vt || Vt.call(jt, Wt.getUint32(St, !0), Wt.getInt32(St + 4, !0)), Mt = !0
          } else if (dt === pt.cb.VehicleEffect) {
            var It;
            const tt = Nt(Wt, St, Ot);
            if (null === tt) throw vt(dt, Yt, Ot);
            null === (It = jt.vehicleEffect) || void 0 === It || It.call(jt, tt.op, tt.name, tt.icon, tt.level, tt.durationMs), Mt = !0
          } else if (dt === pt.cb.ZoomChanged) {
            var nt;
            if (Ot !== pt.ie) throw vt(dt, Yt, Ot);
            null === (nt = jt.zoomChanged) || void 0 === nt || nt.call(jt, Wt.getFloat32(St, !0), Wt.getUint8(St + 4)), Mt = !0
          } else if (dt === pt.cb.ZoomDisabled) {
            var zt;
            if (0 !== Ot) throw vt(dt, Yt, Ot);
            null === (zt = jt.zoomDisabled) || void 0 === zt || zt.call(jt), Mt = !0
          } else if (dt === pt.cb.BhopDisabled) {
            var lt;
            if (0 !== Ot) throw vt(dt, Yt, Ot);
            null === (lt = jt.bhopDisabled) || void 0 === lt || lt.call(jt), Mt = !0
          } else if (dt === pt.cb.GameCamera) {
            var Bt;
            null === (Bt = jt.gameCamera) || void 0 === Bt || Bt.call(jt, new Uint8Array(Wt.buffer, Wt.byteOffset + St, Ot).slice()), Mt = !0
          } else if (dt === Tt.p.ChunkSlot || dt === Tt.p.EntityInfoChanged);
          else if (dt >= ot && dt <= rt) {
            if (this.audio && !this.audio.onAudioEvent(dt, Wt, St, Ot)) throw vt(dt, Yt, Ot)
          } else if (dt >= it && dt <= Rt) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(dt, Wt, St, Ot)) throw vt(dt, Yt, Ot);
              Mt = !0
            }
          } else if (dt >= Tt.vd && dt <= Tt.wd && dt !== pt.cb.EnvLighting) {
            if (!(0, Tt.me)(dt, Wt, St, Ot, jt)) throw vt(dt, Yt, Ot);
            Mt = !0
          }
          if (Mt) {
            if (bt()) return !1;
            Wt = this.eventView()
          }
          Yt = St + (0, pt.Ce)(Ot)
        }
        return !bt()
      }
      applyListener() {
        var tt;
        if (!this.audio) return;
        const jt = Tt.u.audioViewPtr(this.apiView, 0),
          bt = this.memory().buffer;
        let dt = this.audioView;
        (null === (tt = dt) || void 0 === tt ? void 0 : tt.buffer) === bt && dt.byteOffset === jt || (dt = (0, It.c)(bt, jt, Tt.v.BYTES, 8, "the audio view"), this.audioView = dt), dt && this.audio.applyListener(dt)
      }
      indexOf(tt) {
        return this.indexById.get("number" === typeof tt ? tt : +tt)
      }
      isLocal(tt) {
        return tt !== Tt.jd && tt === Tt.u.localId(this.apiView, 0)
      }
      zB(tt) {
        const jt = [0, 0, 0];
        return this.readPosition("number" === typeof tt ? tt : +tt, jt) ? jt : null
      }
      readPosition(tt, jt) {
        const bt = this.apiView;
        if (void 0 !== this.indexById.get(tt) && this.isLocal(tt)) {
          for (let tt = 0; tt < 3; tt++) jt[tt] = Tt.u.localPos(bt, 0, tt);
          return !0
        }
        return this.readDrawnPosition(tt, jt)
      }
      readDrawnPosition(tt, jt) {
        const bt = this.apiView,
          dt = this.indexById.get(tt);
        if (void 0 === dt || dt >= this.renderCapacity) return jt[0] = jt[1] = jt[2] = NaN, !1;
        const qt = dt * nt;
        for (let Kt = 0; Kt < 3; Kt++) jt[Kt] = this.render[qt + Kt] + Tt.u.origin(bt, 0, Kt);
        return !0
      }
      checkValid(tt) {
        return void 0 !== this.indexOf(tt)
      }
      isAlive(tt) {
        const jt = this.indexOf(tt);
        if (void 0 === jt) return null;
        if (this.ensureViews(), jt >= this.renderCapacity) return null;
        const bt = this.vis[jt];
        return 0 === bt ? null : 0 !== (bt & Tt.ie.Alive)
      }
      getEntityType(tt) {
        const jt = this.indexOf(tt);
        return void 0 === jt ? this.isLocal("number" === typeof tt ? tt : +tt) ? "Player" : null : Bt(this.kinds[jt])
      }
      spawned(tt, jt, bt) {
        if (jt >= 1048576) throw new It.b(`entity ${tt} spawned at index ${jt}`);
        this.ensureIndex(jt), this.serverIds[jt] === tt && null !== this.idStr[jt] || (this.idStr[jt] = String(tt)), this.serverIds[jt] = tt, this.kinds[jt] = bt, this.indexById.set(tt, jt)
      }
      despawned(tt, jt) {
        let bt = !1;
        return this.indexById.get(tt) === jt && (this.indexById.delete(tt), bt = !0), jt < this.serverIds.length && this.serverIds[jt] === tt && (this.serverIds[jt] = Tt.jd, this.kinds[jt] = 0, this.idStr[jt] = null), bt
      }
      ensureIndex(tt) {
        const jt = this.serverIds.length;
        if (tt < jt) return;
        let bt = 2 * jt;
        for (; bt <= tt;) bt *= 2;
        const dt = new Int32Array(bt).fill(Tt.jd);
        dt.set(this.serverIds), this.serverIds = dt;
        const qt = new Uint16Array(bt);
        qt.set(this.kinds), this.kinds = qt;
        for (let Kt = jt; Kt < bt; Kt++) this.idStr.push(null)
      }
      eventView() {
        const tt = this.memory().buffer;
        return tt !== this.eventsBuffer && (this.eventsBuffer = tt, this.events = new DataView(tt, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const tt = this.memory().buffer;
        this.buffer = tt, this.viewPtr < 0 && (this.viewPtr = this.core.vWt()), this.view = new DataView(tt, this.viewPtr, Tt.u.BYTES), this.rereadDirectory()
      }
    }

    function lt(tt) {
      return tt >>> Tt.e === Tt.t.Item
    }

    function Bt(tt) {
      var jt, bt;
      const dt = tt & Tt.g;
      switch (tt >>> Tt.e) {
        case Tt.t.Lifeform:
          return null !== (jt = Jt.l[dt]) && void 0 !== jt ? jt : null;
        case Tt.t.Throwable:
          return null !== (bt = Vt.k[dt]) && void 0 !== bt ? bt : null;
        case Tt.t.Mesh:
          return "Mesh";
        case Tt.t.Audio:
          return "AudioEntity";
        case Tt.t.Item:
          return "Item";
        default:
          return null
      }
    }
    const Yt = new TextDecoder;

    function Nt(tt, jt, bt) {
      if (bt < pt.Pd.HEAD_BYTES) return null;
      const dt = tt.getUint32(jt, !0),
        qt = tt.getUint32(jt + 20, !0),
        Kt = tt.getUint32(jt + 24, !0),
        Wt = pt.Pd.HEAD_BYTES + (0, pt.Ce)(qt);
      if (dt !== pt.Pd.UPDATE && dt !== pt.Pd.REMOVE || qt > bt || Wt + Kt > bt) return null;
      const Dt = (bt, dt) => Yt.decode(new Uint8Array(tt.buffer, tt.byteOffset + jt + bt, dt)),
        Qt = tt.getFloat64(jt + 12, !0);
      return {
        op: dt,
        level: tt.getFloat64(jt + 4, !0),
        durationMs: Number.isNaN(Qt) ? null : Qt,
        name: Dt(pt.Pd.HEAD_BYTES, qt),
        icon: Dt(Wt, Kt)
      }
    }

    function vt(tt, jt, bt) {
      return new It.b(`event ${tt} at ${jt} of ${bt} bytes`)
    }
    var Ot = bt(7407),
      St = bt(348),
      Mt = bt(1246),
      Ht = bt(40649),
      ct = bt(40515),
      st = bt(2073),
      mt = bt(42844),
      et = bt(2031),
      Ut = bt(38172),
      Gt = bt(40695),
      xt = bt(40677),
      ht = bt(40669),
      Zt = bt(42472),
      Pt = bt(3335),
      ut = bt(40693);

    function gt(tt) {
      if (!(0, ut.d)(tt)) return null;
      const jt = Number(tt);
      return (0 | jt) === jt ? jt : null
    }
    class Xt {
      constructor(tt) {
        this.api = tt, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, ht.o)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.pb = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Tt.jd, this.localName = String(Tt.jd)
      }
      readView() {
        this.defaultPoseRead = !1, this.pb = null;
        const tt = this.api.queries.directorView() >= Tt.Eb.BYTES ? this.api.scratchData(Tt.Eb.BYTES, "the director's view") : null;
        null !== tt && (this.defaultFov = (0, et.y)(Tt.Eb.fov(tt, 0)), this.baseFov = (0, et.y)(Tt.Eb.baseFov(tt, 0)), this.aspect = Tt.Eb.aspect(tt, 0), this.bodyHeading = Tt.Eb.bodyHeading(tt, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(tt) {
        this.viewHeading = tt
      }
      get localPlayerId() {
        const tt = Tt.u.localId(this.api.apiView, 0);
        return tt !== this.localId && (this.localId = tt, this.localName = String(tt)), this.localName
      }
      getEntityPosition(tt) {
        return this.readEntity(tt) ? this.entityFeet : null
      }
      getEntityAimPoint(tt) {
        return this.readEntity(tt) ? this.entityAim : null
      }
      getEntityHeading(tt) {
        const jt = gt(tt);
        if (null === jt) return null;
        const bt = Tt.u.localId(this.api.apiView, 0);
        return jt === bt && bt !== Tt.jd ? this.viewHeading : this.readEntity(tt) ? this.entityHeading : null
      }
      getEntityPitch(tt) {
        return this.readEntity(tt) ? this.entityPitch : null
      }
      getEntityLookHeading(tt) {
        return this.readEntity(tt) ? this.entityLookHeading : null
      }
      raycastTerrain(tt, jt, bt) {
        const dt = this.api.queries.cameraSweep(tt[0], tt[1], tt[2], jt[0], jt[1], jt[2], bt);
        return dt < bt - 1e-6 ? dt : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const tt = this.defaultPose;
        tt.fov = this.defaultFov;
        const jt = this.api.queries.directorDefaultPose() >= Tt.wb.BYTES ? this.api.scratchData(Tt.wb.BYTES, "the director's default pose") : null;
        if (null === jt) return tt;
        for (let bt = 0; bt < 3; bt++) tt.position[bt] = Tt.wb.eye(jt, 0, bt);
        return tt.heading = Tt.wb.heading(jt, 0), tt.pitch = Tt.wb.pitch(jt, 0), tt
      }
      getDefaultFov() {
        return this.defaultFov
      }
      getBaseFov() {
        return this.baseFov
      }
      getAspectRatio() {
        return this.aspect
      }
      readEntity(tt) {
        const jt = gt(tt);
        if (null === jt) return !1;
        if (jt === this.pb) return this.entityLive;
        this.pb = jt;
        const bt = this.api.queries.directorEntity(jt) >= Tt.zb.BYTES ? this.api.scratchData(Tt.zb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== bt, null === bt) return !1;
        for (let Kt = 0; Kt < 3; Kt++) this.entityFeet[Kt] = Tt.zb.feet(bt, 0, Kt), this.entityAim[Kt] = this.entityFeet[Kt];
        this.entityAim[1] += Tt.zb.eyeHeight(bt, 0), this.entityHeading = Tt.zb.heading(bt, 0);
        const dt = Tt.zb.pitch(bt, 0);
        this.entityPitch = Number.isNaN(dt) ? null : dt;
        const qt = Tt.zb.lookHeading(bt, 0);
        return this.entityLookHeading = Number.isNaN(qt) ? null : qt, !0
      }
    }
    const Et = {
        mode: "default"
      },
      Ft = {
        show: () => {},
        clear: () => {}
      };

    function yt() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Lt {
      constructor(tt) {
        this.options = tt, this.OJ = void 0, this.director = void 0, this.latest = Et, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          QG: 0,
          JG: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Tt.sb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.jn = new Int32Array(3 * Tt.Ud), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Tt.Ud), this.OJ = new Xt(tt.api), this.director = new xt.b(this.OJ)
      }
      settingsChanged(tt) {
        let jt = Et;
        if (tt.length > 0) try {
          jt = (0, Zt.b)(tt)
        } catch {}
        this.latest = jt, this.pending = jt
      }
      call(tt, jt, bt, dt, qt, Kt) {
        var Wt, Dt;
        this.holding = !1;
        const Qt = this.answeredPose && 0 === (dt & Tt.Db.Held);
        let Ct;
        try {
          Ct = this.answer(tt, jt, bt, dt, qt, Kt), this.threw = !1
        } catch (Jt) {
          this.options.reportError(Jt);
          Ct = !this.threw && this.answeredPose && !Qt ? this.sendLastPose() : Tt.sb.None, this.threw = !0
        }
        return this.answeredPose = Ct !== Tt.sb.None, this.holding = this.answeredPose && !Qt, null === (Wt = (Dt = this.options).showFacing) || void 0 === Wt || Wt.call(Dt, this.holding ? this.facing : null), Ct
      }
      holdsView() {
        return this.holding
      }
      answer(tt, jt, bt, dt, qt, Kt) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          OJ: Wt
        } = this;
        Wt.readView();
        if (0 !== (dt & Tt.Db.Held) || Wt.setViewHeading((0, Ut.s)(Wt.bodyHeading)), void 0 !== this.pending) {
          const tt = this.pending;
          this.pending = void 0, this.director.setSettings(tt), this.syncShownSettings()
        }
        this.readLook((0, Pt.d)(jt), (0, Pt.d)(bt), dt, (0, Pt.d)(qt), (0, Pt.d)(Kt));
        const Dt = this.director.update(tt / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Dt) return Tt.sb.None;
        const Qt = this.lastPose;
        return (0, ht.k)(Dt.position, Qt.position), Qt.heading = (0, Ut.s)(Dt.heading), Qt.pitch = (0, Ut.h)(Dt.pitch), Qt.fovRadians = (0, et.k)(Dt.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Tt.sb.Pose;
        switch (this.facing) {
          case "camera":
            return Tt.sb.FaceCamera;
          case "cursor":
            return Tt.sb.FaceCursor;
          default:
            return Tt.sb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: tt,
          heading: jt,
          pitch: bt,
          fovRadians: dt
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(tt[0], tt[1], tt[2], jt, bt, dt) ? Tt.sb.None : this.lastAnswer
      }
      afterFrame(tt) {
        tt ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = Et, this.idle()
      }
      restart() {
        const tt = this.holding;
        this.idle(), this.holding = tt
      }
      idle() {
        var tt, jt;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new xt.b(this.OJ), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (tt = (jt = this.options).showFacing) || void 0 === tt || tt.call(jt, null), this.setCentres(0)
      }
      syncShownSettings() {
        const tt = this.director.getSettings();
        if (tt === this.shownSettings) return;
        this.shownSettings = tt;
        const jt = (0, Gt.g)(tt);
        this.facing = jt.facing, this.mouseTurns = jt.mouseTurns
      }
      readLook(tt, jt, bt, dt, qt) {
        const Kt = this.look,
          Wt = 0 !== (bt & Tt.Db.LookPointed);
        if (null === this.mouseTurns && !Wt) return Kt.QG = 0, Kt.JG = 0, void(Kt.pointedAt = void 0);
        let Dt;
        Wt && (this.pointedAt.heading = dt, this.pointedAt.pitch = qt, Dt = this.pointedAt);
        const {
          OJ: Qt
        } = this;
        Qt.setViewHeading((0, Gt.e)(Qt.getViewHeading(), tt, jt, Dt, "look" === this.mouseTurns, Kt))
      }
      writeCentres(tt) {
        const jt = this.next,
          bt = Math.min(tt.length, Tt.Ud);
        for (let dt = 0; dt < bt; dt++)
          for (let bt = 0; bt < 3; bt++) jt[3 * dt + bt] = Math.floor(tt[dt][bt] / Tt.E);
        this.setCentres(bt)
      }
      setCentres(tt) {
        const {
          jn: jt,
          next: bt
        } = this;
        let dt = tt === this.centresLen;
        for (let qt = 0; dt && qt < 3 * tt; qt++) dt = jt[qt] === bt[qt];
        dt || (jt.fill(0), jt.set(bt.subarray(0, 3 * tt)), this.centresLen = tt, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const tt = this.options.cmd();
        null !== tt && (0, Tt.Ff)(tt, 0, this.jn, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var tt, jt, bt;
        return null !== (tt = null === (jt = (bt = this.options).screen) || void 0 === jt ? void 0 : jt.call(bt)) && void 0 !== tt ? tt : Ft
      }
      hidden() {
        var tt;
        return (null !== (tt = this.options.isPageHidden) && void 0 !== tt ? tt : yt)()
      }
      now() {
        var tt, jt, bt;
        return null !== (tt = null === (jt = (bt = this.options).now) || void 0 === jt ? void 0 : jt.call(bt)) && void 0 !== tt ? tt : performance.now()
      }
    }
    var kt = bt(40595),
      ft = bt(42583);
    const wt = Tt.E * Tt.E * Tt.E,
      At = Math.log2(Tt.E),
      tj = Tt.E - 1,
      jj = 65535,
      bj = Tt.U.BYTES / 4,
      dj = new Uint16Array(wt);

    function qj(tt, jt, bt) {
      return tt * Tt.E * Tt.E + jt * Tt.E + bt
    }
    class Kj {
      constructor(tt) {
        this.chunk = tt
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(tt, jt, bt) {
        return qj(tt, jt, bt)
      }
    }
    class Wj {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class Dj {
      constructor(tt, jt, bt, dt) {
        this.table = tt, this.slot = jt, this.generation = bt, this.epoch = dt, this.XV = new Kj(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = dj, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get LI() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get Zp() {
        const tt = this.gameVoxels(),
          jt = this.layers ??= new Uint16Array(Tt.E);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let bt = 0; 0 !== this.staleLayers; bt++) {
          const dt = 1 << bt;
          0 !== (this.staleLayers & dt) && (this.staleLayers &= ~dt, jt[bt] = aj(tt, bt))
        }
        return jt
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const tt = this.voxelData(),
          jt = this.writes;
        if (null === jt || 0 === jt.ids.size) return tt;
        if (jt.from !== tt) {
          const bt = jt.patched ??= new Uint16Array(wt);
          bt.set(tt);
          for (const [tt, dt] of jt.ids) bt[tt] = dt;
          jt.from = tt
        }
        return jt.patched
      }
      written(tt) {
        var jt;
        return null === (jt = this.writes) || void 0 === jt ? void 0 : jt.ids.get(tt)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(tt, jt, bt) {
        const dt = this.writes ??= new Wj;
        dt.ids.set(tt, jt), bt && dt.cleared.add(tt), null !== dt.from && (dt.patched[tt] = jt);
        const qt = 1 << (tt >> At & tj);
        dt.layers |= qt, this.staleLayers |= qt, this.writeCount++
      }
      clearWrites() {
        const tt = this.writes;
        null !== tt && (this.staleLayers |= tt.layers, tt.ids.clear(), tt.cleared.clear(), tt.layers = 0, tt.from = null)
      }
      dataCleared(tt) {
        var jt;
        return !0 === (null === (jt = this.writes) || void 0 === jt ? void 0 : jt.cleared.has(tt))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const tt = this.table.slotWords(),
          jt = this.slot * bj;
        if (this.epoch !== this.table.epoch || jt + bj > tt.length || 0 === tt[jt + 3] || tt[jt + 2] !== this.generation) return this.data = dj, this.dataPtr = 0, dj;
        this.version = tt[jt + 1];
        const bt = tt[jt + 0],
          dt = tt.buffer;
        return bt === this.dataPtr && dt === this.dataBuffer || (this.dataPtr = bt, this.dataBuffer = dt, this.data = this.table.voxelsAt(dt, bt)), this.data
      }
    }

    function aj(tt, jt) {
      const bt = tt[jt * Tt.E];
      for (let dt = 0; dt < Tt.E; dt++) {
        const qt = qj(dt, jt, 0);
        for (let jt = 0; jt < Tt.E; jt++)
          if (tt[qt + jt] !== bt) return jj
      }
      return bt
    }
    const Qj = new Uint32Array(0);

    function Cj(tt, jt, bt) {
      return qj(tt & tj, jt & tj, bt & tj)
    }
    class Jj {
      constructor(tt, jt) {
        this.memory = tt, this.apiView = jt, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = Qj, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = Qj, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(tt, jt, bt, dt, qt, Kt) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Kt === Tt.Y.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (Kt !== Tt.Y.Stored && Kt !== Tt.Y.Unloaded) throw new It.b(`ChunkSlot flags ${Kt}`);
        const Wt = (0, ft.e)(tt, jt, bt);
        if (Wt < 0) return;
        if (Kt === Tt.Y.Unloaded) return void this.chunks.delete(Wt);
        const Dt = this.chunks.get(Wt);
        (null === Dt || void 0 === Dt ? void 0 : Dt.slot) === dt && Dt.generation === qt || this.chunks.set(Wt, new Dj(this, dt, qt, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const tt = this.apiView(),
          jt = Tt.u.chunkSlotsPtr(tt, 0),
          bt = Tt.u.chunkSlotsLen(tt, 0);
        jt === this.slotsPtr && bt === this.slotsLen || (this.slotsPtr = jt, this.slotsLen = bt, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const tt = this.apiView(),
          jt = Tt.u.walkThroughPtr(tt, 0),
          bt = Tt.u.walkThroughLen(tt, 0);
        jt === this.walkPtr && bt === this.walkLen || (this.walkPtr = jt, this.walkLen = bt, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const tt of this.written) tt.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const tt = this.memory().buffer;
        var jt;
        tt !== this.slotsBuffer && (this.slotsBuffer = tt, this.slots = null !== (jt = (0, It.m)(Uint32Array, tt, this.slotsPtr, this.slotsLen * bj, "the chunk directory")) && void 0 !== jt ? jt : Qj);
        return this.slots
      }
      voxelsAt(tt, jt) {
        try {
          var bt;
          return null !== (bt = (0, It.m)(Uint16Array, tt, jt, wt, "a chunk's voxels")) && void 0 !== bt ? bt : dj
        } catch (dt) {
          if (!(dt instanceof It.b)) throw dt;
          return this.corruption ??= dt, dj
        }
      }
      chunk(tt, jt, bt) {
        var dt;
        return null !== (dt = this.chunks.get((0, ft.e)(tt, jt, bt))) && void 0 !== dt ? dt : null
      }
      isLoaded(tt, jt, bt) {
        return void 0 !== this.chunkAt(Math.floor(tt), Math.floor(jt), Math.floor(bt))
      }
      WD(tt, jt, bt) {
        var dt;
        const qt = Math.floor(tt),
          Kt = Math.floor(jt),
          Wt = Math.floor(bt),
          Dt = this.chunkAt(qt, Kt, Wt);
        if (!Dt) return 0;
        const Qt = Cj(qt, Kt, Wt);
        return null !== (dt = Dt.written(Qt)) && void 0 !== dt ? dt : Dt.voxelData()[Qt]
      }
      setOverlay(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Kt = this.chunkAt(tt, jt, bt);
        return !!Kt && (Kt.hasWrites() || this.written.push(Kt), Kt.write(Cj(tt, jt, bt), dt, qt), !0)
      }
      version(tt, jt, bt) {
        var dt, qt;
        return null !== (dt = null === (qt = this.chunks.get((0, ft.e)(tt, jt, bt))) || void 0 === qt ? void 0 : qt.LI) && void 0 !== dt ? dt : null
      }
      scan(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        const Qt = Tt.E;
        let Ct = 0;
        for (let Jt = Math.floor(jt / Qt); Jt * Qt < qt; Jt++) {
          const Vt = Jt * Qt,
            pt = Math.min(qt - Vt, Qt);
          for (let qt = Math.floor(tt / Qt); qt * Qt < dt; qt++) {
            const It = qt * Qt,
              Tt = Math.min(dt - It, Qt);
            for (let dt = Math.floor(bt / Qt); dt * Qt < Kt; dt++) {
              const nt = this.chunks.get((0, ft.e)(qt, Jt, dt));
              if (!nt) continue;
              const ot = dt * Qt,
                rt = Math.max(bt - ot, 0),
                it = Math.min(Kt - ot, Qt),
                Rt = nt.Zp,
                zt = nt.gameVoxels();
              for (let bt = Math.max(jt - Vt, 0); bt < pt; bt++) {
                const jt = Rt[bt];
                if (jt === jj || 0 !== Wt[jt]) {
                  Ct++;
                  for (let jt = Math.max(tt - It, 0); jt < Tt; jt++) {
                    const tt = qj(jt, bt, 0);
                    for (let dt = rt; dt < it; dt++) {
                      const qt = zt[tt + dt];
                      0 !== Wt[qt] && Dt.push(It + jt, Vt + bt, ot + dt, qt)
                    }
                  }
                }
              }
            }
          }
        }
        return Ct
      }
      columnTops(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        (0, kt.e)(((tt, jt, bt) => {
          var dt;
          return null !== (dt = this.chunks.get((0, ft.e)(tt, jt, bt))) && void 0 !== dt ? dt : null
        }), jj, tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt)
      }
      dataCleared(tt, jt, bt) {
        var dt;
        const qt = Math.floor(tt),
          Kt = Math.floor(jt),
          Wt = Math.floor(bt);
        return !0 === (null === (dt = this.chunkAt(qt, Kt, Wt)) || void 0 === dt ? void 0 : dt.dataCleared(Cj(qt, Kt, Wt)))
      }
      isWalkThrough(tt) {
        if (!Number.isInteger(tt) || tt < 0 || tt > 65535) return !1;
        const jt = this.walkWords(),
          bt = tt >>> 5;
        return bt < jt.length && 1 === (jt[bt] >>> (31 & tt) & 1)
      }
      walkWords() {
        const tt = this.memory().buffer;
        var jt;
        tt !== this.walkBuffer && (this.walkBuffer = tt, this.walk = null !== (jt = (0, It.m)(Uint32Array, tt, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== jt ? jt : Qj);
        return this.walk
      }
      chunkAt(tt, jt, bt) {
        if ((0 | tt) !== tt || (0 | jt) !== jt || (0 | bt) !== bt) return;
        const dt = (0, ft.e)(tt >> At, jt >> At, bt >> At);
        return dt !== this.lastKey && (this.lastKey = dt, this.lastChunk = this.chunks.get(dt)), this.lastChunk
      }
    }
    var Vj = bt(39977),
      pj = bt(39297),
      Ij = bt(39719),
      Tj = bt(37864),
      nj = bt(38155),
      oj = bt(35406),
      rj = bt(40600),
      ij = bt(182);
    const Rj = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town"],
      zj = [
        ["ZombieGrunt1", 33],
        ["ZombieGrunt2", 33],
        ["ZombieGrunt3", 33],
        ["ZombieHurt1", 33],
        ["ZombieHurt2", 33],
        ["ZombieHurt3", 33],
        ["ZombieHurt4", 33],
        ["bass", 34],
        ["bassattack", 34],
        ["bd", 34],
        ["bearRoar1", 14],
        ["bearRoar2", 14],
        ["bearRoar3", 14],
        ["bearRoar4", 14],
        ["bearRoar5", 14],
        ["beep", 37],
        ["bigDrumSwish1", 34],
        ["bigDrumSwish2", 34],
        ["bigDrumSwish3", 34],
        ["bow", 44],
        ["bucketEmpty1", 44],
        ["bucketEmpty2", 44],
        ["bucketEmpty3", 44],
        ["bucketFill1", 44],
        ["bucketFill2", 44],
        ["bucketFill3", 44],
        ["bullet_shell_bounce_general_07", 8],
        ["bullet_shell_bounce_general_08", 8],
        ["burp", 44],
        ["cameraShutter", 35],
        ["cannonFire1", 38],
        ["cannonFire2", 38],
        ["cannonFire3", 38],
        ["carCrash", 1],
        ["carDoorClose", 1],
        ["carDoorOpen", 1],
        ["carDriveLoop", 1],
        ["carEngineStart", 1],
        ["carHorn", 1],
        ["carIdleLoop", 1],
        ["carLockChirp", 1],
        ["cashRegister", 39],
        ["catHiss1", 15],
        ["catHiss2", 15],
        ["catHiss3", 15],
        ["catHiss4", 15],
        ["catHurt1", 15],
        ["catHurt2", 15],
        ["catHurt3", 15],
        ["catMeow1", 15],
        ["catMeow2", 15],
        ["catMeow3", 15],
        ["catMeow4", 15],
        ["catMeow5", 15],
        ["caughtFish", 6],
        ["chestClose", 44],
        ["chestOpen", 44],
        ["cloth1", 4],
        ["cloth2", 4],
        ["cloth3", 4],
        ["cloth4", 4],
        ["coinsDrop", 35],
        ["cowHurt1", 16],
        ["cowMoo1", 16],
        ["cowMoo2", 16],
        ["cowMoo3", 16],
        ["croneAttack1", 17],
        ["croneHurt1", 17],
        ["croneIdle1", 17],
        ["crowdAmbience", 2],
        ["crowdCheer", 2],
        ["crowdMurmur", 51],
        ["cryptWhoosh", 3],
        ["deerGrunt1", 18],
        ["deerHurt1", 18],
        ["dogBark1", 19],
        ["dogBark2", 19],
        ["dogBark3", 19],
        ["dogGrowl1", 19],
        ["dogGrowl2", 19],
        ["dogGrowl3", 19],
        ["dogHurt1", 19],
        ["dogHurt2", 19],
        ["doorClose", 44],
        ["doorClose2", 44],
        ["doorKnock", 3],
        ["doorOpen-bloxd1", 44],
        ["doorOpen-bloxd2", 44],
        ["doorbell", 51],
        ["drink", 44],
        ["drumSwish1", 34],
        ["drumSwish2", 34],
        ["eat1", 44],
        ["equip_leather1", 44],
        ["exp_collect", 40],
        ["exp_levelup", 40],
        ["extinguisherSpray", 5],
        ["fallsmall", 41],
        ["fennecYip1", 20],
        ["fennecYip2", 20],
        ["fennecYip3", 20],
        ["fireAlarmBell", 5],
        ["fireBurn", 42],
        ["fireCrackle", 5],
        ["fireTruckHorn", 5],
        ["firecracker1", 43],
        ["firecracker2", 43],
        ["firecracker3", 43],
        ["firecracker4", 43],
        ["futureStrangePulse", 3],
        ["game_start_countdown_01", 7],
        ["game_start_countdown_02", 7],
        ["game_start_countdown_03", 7],
        ["game_start_countdown_final", 7],
        ["gateCreak", 51],
        ["glass1", 4],
        ["glass2", 4],
        ["glass3", 4],
        ["golemGrunt1", 21],
        ["golemGrunt2", 21],
        ["gorillaIdle1", 22],
        ["gorillaIdle2", 22],
        ["gorillaIdle3", 22],
        ["gorillaIdle4", 22],
        ["gorillaRoar1", 22],
        ["grass1", 4],
        ["grass2", 4],
        ["grass3", 4],
        ["grass4", 4],
        ["gravel1", 4],
        ["gravel2", 4],
        ["gravel3", 4],
        ["gravel4", 4],
        ["handcuffsLock", 36],
        ["harp_pling", 34],
        ["hat", 34],
        ["hauntedHorrorImpact", 3],
        ["headshot_04", 8],
        ["headshot_06", 8],
        ["headshot_08", 8],
        ["headshot_11", 8],
        ["hit1", 49],
        ["hit2", 49],
        ["hit3", 49],
        ["hoeTill1", 44],
        ["hoeTill2", 44],
        ["hoeTill3", 44],
        ["hoeTill4", 44],
        ["horrorAccent1", 3],
        ["horrorFright", 3],
        ["horrorMaleDrone", 3],
        ["horseHurt1", 23],
        ["horseHurt2", 23],
        ["horseIdle1", 23],
        ["horseIdle2", 23],
        ["horseIdle3", 23],
        ["indicatorTick", 1],
        ["intensiveRainLoop", 3],
        ["jobComplete", 35],
        ["keysJingle", 51],
        ["kidsPlaying", 51],
        ["knightGrunt1", 24],
        ["knightGrunt2", 24],
        ["knightGrunt3", 24],
        ["laugh1", 45],
        ["laugh2", 45],
        ["laugh3", 45],
        ["lavaFlow", 0],
        ["levelup", 34],
        ["lowDrum1", 34],
        ["lowDrum2", 34],
        ["lowDrum3", 34],
        ["magicAccent1", 46],
        ["magicAccent2", 46],
        ["magicAccent3", 46],
        ["magicAccent4", 46],
        ["messageReceive", 35],
        ["metalDoorKnock", 3],
        ["ominousBellHit", 3],
        ["parkBirds", 51],
        ["phoneNotify", 35],
        ["phoneTap", 35],
        ["phoneVibrate", 35],
        ["pickUp", 4],
        ["pigHurt1", 25],
        ["pigHurt2", 25],
        ["pigHurt3", 25],
        ["pigOink1", 25],
        ["pigOink2", 25],
        ["pigOink3", 25],
        ["pigOink4", 25],
        ["pigOink5", 25],
        ["pistol_cock_01", 9],
        ["pistol_cock_02", 9],
        ["pistol_cock_03", 9],
        ["pistol_cock_06", 9],
        ["pistol_magazine_load_01", 9],
        ["pistol_magazine_load_02", 9],
        ["pistol_magazine_load_03", 9],
        ["pistol_magazine_unload_01", 9],
        ["pistol_magazine_unload_02", 9],
        ["pistol_magazine_unload_03", 9],
        ["pistol_shot_01", 9],
        ["pistol_shot_02", 9],
        ["pistol_shot_03", 9],
        ["pistol_shot_04", 9],
        ["pistol_shot_05", 9],
        ["pulseFromTheDark", 3],
        ["radioBeep", 36],
        ["radioChatter", 36],
        ["reaverAttack1", 26],
        ["reaverAttack2", 26],
        ["reaverAttack3", 26],
        ["reaverGrunt1", 26],
        ["reaverGrunt2", 26],
        ["reaverGrunt3", 26],
        ["reel", 6],
        ["refereeWhistle", 2],
        ["reverseBeep", 1],
        ["rifle_cock_01", 10],
        ["rifle_cock_02", 10],
        ["rifle_magazine_load_01", 10],
        ["rifle_magazine_load_02", 10],
        ["rifle_magazine_load_03", 10],
        ["rifle_magazine_unload_01", 10],
        ["rifle_magazine_unload_02", 10],
        ["rifle_magazine_unload_04", 10],
        ["rifle_shot_01", 10],
        ["rifle_shot_02", 10],
        ["rifle_shot_03", 10],
        ["rifle_shot_04", 10],
        ["rocketEngineLoop", 50],
        ["rpgBeltCloth1", 48],
        ["rpgBeltCloth2", 48],
        ["rpgBeltHandle1", 48],
        ["rpgBeltHandle2", 48],
        ["rpgBookClose", 48],
        ["rpgBookFlip1", 48],
        ["rpgBookFlip2", 48],
        ["rpgBookFlip3", 48],
        ["rpgBookOpen", 48],
        ["rpgBookPlace1", 48],
        ["rpgBookPlace2", 48],
        ["rpgBookPlace3", 48],
        ["rpgChop", 48],
        ["rpgCloth1", 48],
        ["rpgCloth2", 48],
        ["rpgCloth3", 48],
        ["rpgCloth4", 48],
        ["rpgCreak1", 48],
        ["rpgCreak2", 48],
        ["rpgCreak3", 48],
        ["rpgDoorClose1", 48],
        ["rpgDoorClose2", 48],
        ["rpgDoorClose3", 48],
        ["rpgDoorClose4", 48],
        ["rpgDoorOpen1", 48],
        ["rpgDoorOpen2", 48],
        ["rpgDrawKnife1", 48],
        ["rpgDrawKnife2", 48],
        ["rpgDrawKnife3", 48],
        ["rpgDropLeather", 48],
        ["rpgFootstep00", 48],
        ["rpgFootstep01", 48],
        ["rpgFootstep02", 48],
        ["rpgFootstep03", 48],
        ["rpgFootstep04", 48],
        ["rpgFootstep05", 48],
        ["rpgFootstep06", 48],
        ["rpgFootstep07", 48],
        ["rpgFootstep08", 48],
        ["rpgFootstep09", 48],
        ["rpgHandleCoins1", 48],
        ["rpgHandleCoins2", 48],
        ["rpgHandleSmallLeather1", 48],
        ["rpgHandleSmallLeather2", 48],
        ["rpgKnifeSlice1", 48],
        ["rpgKnifeSlice2", 48],
        ["rpgMetalClick", 48],
        ["rpgMetalLatch", 48],
        ["rpgMetalPot1", 48],
        ["rpgMetalPot2", 48],
        ["rpgMetalPot3", 48],
        ["runningSteps", 36],
        ["sand1", 4],
        ["sand2", 4],
        ["sand3", 4],
        ["sand4", 4],
        ["seatbeltClick", 1],
        ["semiAuto_cock_01", 11],
        ["semiAuto_cock_02", 11],
        ["semiAuto_cock_03", 11],
        ["semiAuto_cock_04", 11],
        ["semiAuto_cock_05", 11],
        ["semiAuto_first_shot_01", 11],
        ["semiAuto_magazine_load_01", 11],
        ["semiAuto_magazine_load_02", 11],
        ["semiAuto_magazine_load_03", 11],
        ["semiAuto_magazine_load_04", 11],
        ["semiAuto_magazine_load_05", 11],
        ["semiAuto_magazine_unload_01", 11],
        ["semiAuto_magazine_unload_02", 11],
        ["semiAuto_magazine_unload_03", 11],
        ["semiAuto_magazine_unload_04", 11],
        ["semiAuto_shot_01", 11],
        ["semiAuto_shot_02", 11],
        ["semiAuto_shot_03", 11],
        ["semiAuto_shot_04", 11],
        ["semiAuto_shot_05", 11],
        ["semiAuto_shot_06", 11],
        ["semiAuto_shot_07", 11],
        ["semiAuto_shot_08", 11],
        ["semiAuto_tail_only_shot_01", 11],
        ["sheepBaa1", 27],
        ["sheepBaa2", 27],
        ["sheepBaa3", 27],
        ["sheepBaa4", 27],
        ["sheepHurt1", 27],
        ["shopDoorbell", 51],
        ["shotgun_cock_01", 12],
        ["shotgun_cock_02", 12],
        ["shotgun_cock_03", 12],
        ["shotgun_cock_04", 12],
        ["shotgun_cock_05", 12],
        ["shotgun_load_bullet_01", 12],
        ["shotgun_load_bullet_02", 12],
        ["shotgun_load_bullet_03", 12],
        ["shotgun_load_bullet_04", 12],
        ["shotgun_load_bullet_05", 12],
        ["shotgun_load_bullet_06", 12],
        ["shotgun_load_bullet_07", 12],
        ["shotgun_load_bullet_08", 12],
        ["shotgun_shot_01", 12],
        ["shotgun_shot_02", 12],
        ["shotgun_shot_03", 12],
        ["shotgun_shot_04", 12],
        ["sirenChirp", 36],
        ["sirenWail", 36],
        ["sirenYelp", 36],
        ["skeletonRattle1", 28],
        ["skeletonRattle2", 28],
        ["skeletonRattle3", 28],
        ["skeletonRattle4", 28],
        ["snare", 34],
        ["snow1", 4],
        ["snow2", 4],
        ["snow3", 4],
        ["snow4", 4],
        ["sonarBeep", 34],
        ["splash1", 47],
        ["stagGrunt1", 29],
        ["stagHurt1", 29],
        ["stalkerAttack1", 30],
        ["stalkerIdle1", 30],
        ["step_cloth1", 49],
        ["step_cloth2", 49],
        ["step_cloth3", 49],
        ["step_cloth4", 49],
        ["step_grass1", 49],
        ["step_grass2", 49],
        ["step_grass3", 49],
        ["step_grass4", 49],
        ["step_grass5", 49],
        ["step_gravel1", 49],
        ["step_gravel2", 49],
        ["step_gravel3", 49],
        ["step_gravel4", 49],
        ["step_sand2", 49],
        ["step_sand3", 49],
        ["step_sand4", 49],
        ["step_sand5", 49],
        ["step_snow1", 49],
        ["step_snow2", 49],
        ["step_snow3", 49],
        ["step_snow4", 49],
        ["step_stone1", 49],
        ["step_stone2", 49],
        ["step_stone3", 49],
        ["step_stone4", 49],
        ["step_stone5", 49],
        ["step_stone6", 49],
        ["step_wood1", 49],
        ["step_wood2", 49],
        ["step_wood3", 49],
        ["step_wood4", 49],
        ["step_wood5", 49],
        ["step_wood6", 49],
        ["stone1", 4],
        ["stone2", 4],
        ["stone3", 4],
        ["stone4", 4],
        ["stunZap", 36],
        ["submachine_cock_01", 13],
        ["submachine_cock_02", 13],
        ["submachine_cock_03", 13],
        ["submachine_cock_04", 13],
        ["submachine_first_shot_01", 13],
        ["submachine_magazine_load_01", 13],
        ["submachine_magazine_load_02", 13],
        ["submachine_magazine_load_03", 13],
        ["submachine_magazine_load_04", 13],
        ["submachine_magazine_unload_01", 13],
        ["submachine_magazine_unload_02", 13],
        ["submachine_magazine_unload_03", 13],
        ["submachine_shot_01", 13],
        ["submachine_shot_02", 13],
        ["submachine_shot_03", 13],
        ["submachine_shot_04", 13],
        ["submachine_shot_05", 13],
        ["submachine_shot_06", 13],
        ["submachine_shot_07", 13],
        ["submachine_shot_08", 13],
        ["submachine_shot_09", 13],
        ["submachine_tail_only_shot_01", 13],
        ["successfulBowHit", 44],
        ["suspenseRiser", 3],
        ["sweep6", 49],
        ["thunderRain", 3],
        ["tillPurchase", 35],
        ["trapdoorOpen", 44],
        ["trumpetFlare", 34],
        ["trumpetNote1", 34],
        ["trumpetNote2", 34],
        ["trumpetNote3", 34],
        ["tyreScreech", 1],
        ["vanIdleLoop", 1],
        ["warperGrunt1", 31],
        ["warperGrunt2", 31],
        ["warperGrunt3", 31],
        ["warperGrunt4", 31],
        ["warperGrunt5", 31],
        ["warperPhase1", 31],
        ["warperPhase2", 31],
        ["whistle", 36],
        ["wood1", 4],
        ["wood2", 4],
        ["wood3", 4],
        ["wood4", 4],
        ["wraithGrunt1", 32],
        ["wraithGrunt2", 32],
        ["wraithHurt", 32],
        ["zapAccent1", 3],
        ["zapAccent2", 3]
      ],
      lj = zj.map((tt => {
        let [jt] = tt;
        return jt
      })),
      Bj = Uint8Array.from(zj, (tt => {
        let [, jt] = tt;
        return jt
      })),
      Yj = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      Nj = 8,
      vj = [
        [20, 3],
        [23, 3],
        [26, 2],
        [30, 3],
        [57, 4],
        [83, 2],
        [86, 2],
        [115, 3],
        [125, 4],
        [129, 4],
        [137, 4],
        [192, 4],
        [196, 3],
        [199, 3],
        [202, 5],
        [219, 2],
        [221, 3],
        [224, 3],
        [227, 4],
        [284, 4],
        [289, 5],
        [295, 5],
        [300, 4],
        [304, 8],
        [319, 5],
        [324, 8],
        [332, 4],
        [344, 4],
        [354, 4],
        [358, 5],
        [363, 4],
        [367, 4],
        [371, 4],
        [375, 6],
        [381, 6],
        [387, 4],
        [392, 4],
        [397, 4],
        [401, 3],
        [404, 9],
        [434, 4]
      ];
    var Oj = bt(37825),
      Sj = bt(37840),
      Mj = bt(37856),
      Hj = bt(37836),
      cj = bt(242);
    class sj {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cj.c;
        this.sound = tt, this.onError = jt, this.idle = bt, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = tt => {
          this.cancelIdle = null;
          try {
            if (tt.timeRemaining() >= 1) {
              let tt = this.queue.shift();
              for (; void 0 !== tt && !this.load(tt);) tt = this.queue.shift()
            }
          } catch (jt) {
            this.onError(jt)
          } finally {
            this.schedule()
          }
        }
      }
      preload(tt) {
        const jt = [...tt].sort(((tt, jt) => tt - jt));
        for (const bt of jt) this.asked.has(bt) || (this.asked.add(bt), this.queue.push(bt));
        this.schedule()
      }
      cancel() {
        var tt;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (tt = this.cancelIdle) || void 0 === tt || tt.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(tt) {
        const jt = this.sound(tt, !1),
          bt = this.sound(tt, !0),
          [dt, qt] = "unloaded" === jt.state() && "unloaded" !== bt.state() ? [bt, jt] : [jt, bt],
          Kt = this.gen,
          Wt = () => {
            try {
              Kt === this.gen && "unloaded" === qt.state() && qt.load()
            } catch (tt) {
              this.onError(tt)
            }
          },
          Dt = dt.state();
        return "unloaded" === Dt ? (dt.once("load", Wt), dt.load(), !0) : "unloaded" === qt.state() && ("loading" === Dt ? (dt.once("load", Wt), !1) : (qt.load(), !0))
      }
    }
    var mj = bt(42732);

    function ej(tt) {
      var jt;
      const bt = function(tt) {
        let jt = 0,
          bt = lj.length;
        for (; jt < bt;) {
          const dt = jt + bt >>> 1;
          lj[dt] < tt ? jt = dt + 1 : bt = dt
        }
        return jt
      }(tt);
      if ("" === tt || null === (jt = lj[bt]) || void 0 === jt || !jt.startsWith(tt)) return null;
      if (lj[bt] === tt) return [bt, 1];
      let dt = bt + 1;
      for (; dt < lj.length && lj[dt].startsWith(tt);) dt++;
      return [bt, dt - bt]
    }

    function Uj(tt) {
      let [jt, bt] = tt, dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === bt ? jt : jt + Math.floor(dt() * bt)
    }

    function Gj(tt) {
      for (const jt of vj)
        if (jt[0] <= tt && tt < jt[0] + jt[1]) return jt;
      return null
    }

    function xj(tt) {
      const jt = [];
      for (let bt = 0; bt < Bj.length; bt++) Bj[bt] === tt && jt.push(bt);
      return jt
    }
    const hj = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      Zj = ij.e.ao * ij.e.playerEyeToHeightRatio,
      Pj = [0, 0, -1, 0, 1, 0],
      uj = Rj.indexOf("note");

    function gj(tt) {
      return tt >= 0 ? Math.min(1, tt) : 0
    }
    class Xj {
      constructor(tt, jt, bt, dt, qt) {
        this.group = tt, this.loudness = jt, this.startMs = bt, this.howl = dt, this.host = qt, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const tt = this.host.alive(this.id);
        return tt ? 1e3 * this.howl.duration(this.id) / tt.rate : 0
      }
      isAlive() {
        return void 0 !== this.host.alive(this.id)
      }
      canStop() {
        return this.isAlive() && (this.direct || this.host.started(this.id)) && this.howl.playing(this.id) && !this.howl._playLock
      }
      stop() {
        this.host.drop(this.id)
      }
    }
    class Ej {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          dt = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = tt, this.listener = jt, this.now = bt, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.loader = void 0, this.voices = new Hj.b, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: tt => this.aliveVoice(tt),
          started: tt => this.started.has(tt),
          drop: tt => {
            var jt;
            null === (jt = this.live.get(tt)) || void 0 === jt || jt.howl.stop(tt), this.forget(tt)
          }
        }, this.handlers = {
          playSound: (tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) => {
            if (dt >= lj.length) return;
            const Ct = 0 !== (qt & Tt.de.Loop);
            qt & Tt.de.TwoD ? this.start(dt, !1, Wt, Kt, Dt, Ct, Gj(dt)) : this.startSpatial(dt, Wt, Kt, Dt, Ct, tt, jt, bt, Qt, this.earDistSq(tt, jt, bt), Gj(dt))
          },
          soundPos: (tt, jt, bt, dt) => {
            const qt = this.core.get(dt);
            var Kt;
            void 0 !== qt && (null === (Kt = this.live.get(qt)) || void 0 === Kt || Kt.howl.pos(bt, jt, tt, qt))
          },
          soundSet: (tt, jt, bt, dt) => {
            const qt = this.core.get(tt),
              Kt = void 0 === qt ? void 0 : this.live.get(qt);
            void 0 !== qt && Kt && (this.setRel(qt, jt), Kt.rate = bt, Kt.howl.rate(bt, qt), Kt.spatial && Kt.howl.pannerAttr({
              refDistance: dt
            }, qt))
          },
          soundFade: (tt, jt, bt, dt) => {
            const qt = this.core.get(tt);
            void 0 !== qt && this.fade(qt, jt, bt, 0 !== (dt & Tt.ae.StopAfter))
          },
          soundStop: tt => {
            const jt = this.core.get(tt);
            var bt;
            void 0 !== jt && (null === (bt = this.live.get(jt)) || void 0 === bt || bt.howl.stop(jt), this.forget(jt))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new sj(((tt, jt) => this.howl(tt, jt)), (tt => {
          this.errors++, console.error("Audio preload failed", tt)
        }), dt)
      }
      preload(tt) {
        this.loader.preload(tt)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let tt = 0; tt < lj.length; tt++) {
          if (Sj.b.has(Rj[Bj[tt]])) continue;
          const jt = [];
          for (const bt of [!1, !0]) {
            const dt = Fj(tt, bt),
              qt = this.howls.get(dt);
            void 0 !== qt && "loading" !== qt.state() && jt.push({
              key: dt,
              howl: qt
            })
          }
          if (jt.some((tt => {
              let {
                howl: jt
              } = tt;
              return "loaded" === jt.state()
            })))
            for (const {
                key: tt,
                howl: bt
              }
              of jt) this.howls.delete(tt), "loaded" === bt.state() ? (0, Oj.g)(bt) : bt.unload()
        }
      }
      onAudioEvent(tt, jt, bt, dt) {
        if (tt < Tt.p.PlaySound || tt > Tt.p.SoundReset) return !1;
        try {
          return (0, Tt.me)(tt, jt, bt, dt, this.handlers)
        } catch (qt) {
          return this.errors++, console.error("Audio event failed", qt), !0
        }
      }
      applyListener(tt) {
        const jt = this.nextPose;
        for (let dt = 0; dt < 3; dt++) jt[2 - dt] = Tt.v.listener(tt, 0, dt), jt[5 - dt] = Tt.v.forward(tt, 0, dt), jt[8 - dt] = Tt.v.up(tt, 0, dt);
        0 === jt[3] && 0 === jt[4] && 0 === jt[5] && jt.set(this.posed ? this.pose.subarray(3) : Pj, 3);
        for (let dt = 0; dt < 9; dt++)
          if (!Number.isFinite(jt[dt])) return;
        const bt = this.pose;
        if (this.posed) {
          let tt = !0;
          for (let dt = 0; dt < 9 && tt; dt++) tt = jt[dt] === bt[dt];
          if (tt) return
        }
        this.listener.apply(jt) && (bt.set(jt), this.posed = !0)
      }
      playGame(tt, jt, bt, dt, qt, Kt, Wt) {
        const Dt = ej(tt);
        if (null === Dt) return mj.d;
        const Qt = Uj(Dt),
          Ct = Dt[1] > 1 ? Dt : null;
        if (!bt) {
          const {
            howl: tt,
            id: bt
          } = this.start(Qt, !1, jt, 0, 1, Wt, Ct);
          return this.gameSound(tt, bt, !1)
        }
        const Jt = bt[0],
          Vt = bt[1] + Zj,
          pt = bt[2];
        if (!Number.isFinite(Jt) || !Number.isFinite(Vt) || !Number.isFinite(pt)) return mj.d;
        let It;
        if (dt) {
          const tt = Jt - dt[0],
            jt = Vt - dt[1],
            bt = pt - dt[2];
          if (It = tt * tt + jt * jt + bt * bt, It > qt * qt) return mj.d
        } else It = this.earDistSq(Jt, Vt, pt);
        const Tt = this.startSpatial(Qt, jt, 0, 1, Wt, Jt, Vt, pt, Kt, It, Ct);
        return Tt ? this.gameSound(Tt.howl, Tt.id, !0) : mj.d
      }
      setMaster(tt, jt) {
        this.level = gj(tt);
        const bt = jt ? this.level : 0;
        if (bt !== this.master) {
          this.master = bt;
          for (const [tt, jt] of this.live) jt.fadeMs = 0, jt.gain = jt.rel * this.master, jt.howl.volume(jt.gain, tt)
        }
      }
      stopCore() {
        for (const jt of [...this.core.values()]) {
          var tt;
          null === (tt = this.live.get(jt)) || void 0 === tt || tt.howl.stop(jt)
        }
        this.core.clear()
      }
      stopAll() {
        this.cancelPreload();
        for (const [tt, jt] of [...this.live]) jt.howl.stop(tt), this.forget(tt);
        this.core.clear()
      }
      gameSound(tt, jt, bt) {
        const dt = {
          stop: () => (this.live.has(jt) && tt.stop(jt), dt),
          fade: (tt, bt, qt) => {
            var Kt, Wt;
            const Dt = this.level > 0 ? bt / this.level : bt > 0 && null !== (Kt = null === (Wt = this.live.get(jt)) || void 0 === Wt ? void 0 : Wt.rel) && void 0 !== Kt ? Kt : 0;
            return this.fade(jt, Dt, qt, !1), dt
          },
          rate: bt => {
            const qt = this.live.get(jt);
            return qt && (qt.rate = function(tt) {
              return tt > 0 && tt < 1 / 0 ? tt : 1
            }(bt), tt.rate(qt.rate, jt)), dt
          },
          getVolume: () => {
            var tt, bt;
            return (null !== (tt = null === (bt = this.live.get(jt)) || void 0 === bt ? void 0 : bt.rel) && void 0 !== tt ? tt : 0) * this.level
          },
          getRelativeVolume: () => {
            var tt, bt;
            return null !== (tt = null === (bt = this.live.get(jt)) || void 0 === bt ? void 0 : bt.rel) && void 0 !== tt ? tt : 0
          },
          setRelativeVolume: tt => (this.setRel(jt, tt), dt),
          setPannerAttr: qt => {
            if (bt && this.live.has(jt)) {
              const bt = {
                ...hj,
                refDistance: Tj.k
              };
              for (const [tt, jt] of Object.entries(qt)) "number" !== typeof jt && "string" !== typeof jt || (bt[tt] = jt);
              tt.pannerAttr({
                coneOuterAngle: bt.coneOuterAngle
              }, jt), tt.pannerAttr(bt, jt)
            }
            return dt
          },
          setPosition: qt => (bt && this.live.has(jt) && Number.isFinite(qt[0] + qt[1] + qt[2]) && tt.pos(qt[2], qt[1], qt[0], jt), dt)
        };
        return dt
      }
      startSpatial(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt) {
        const Vt = this.howl(tt, !0);
        let pt = null;
        if (!qt) {
          if (this.failed.has(Vt)) return null;
          const bt = Bj[tt] === uj ? null : (0, Hj.g)(lj[tt]),
            dt = (0, Hj.c)(gj(jt), Math.sqrt(Ct), Qt);
          if (pt = new Xj(bt, dt, this.now(), Vt, this.voiceHost), !this.voices.admit(pt)) return null
        }
        const It = this.start(tt, !0, jt, bt, dt, qt, Jt);
        return pt && (pt.id = It.id, pt.direct = "loaded" === Vt.state() && !Vt._playLock), Vt.pannerAttr({
          coneOuterAngle: 360
        }, It.id), Vt.pannerAttr({
          ...hj,
          refDistance: Qt
        }, It.id), Vt.pos(Dt, Wt, Kt, It.id), !qt && this.posed && (0, Mj.f)() && (0, Mj.e)(Rj[Bj[tt]], lj[tt], Kt - this.pose[2], Dt - this.pose[0]), It
      }
      aliveVoice(tt) {
        const jt = this.live.get(tt);
        if (!jt) return;
        const bt = jt.howl._soundById(tt);
        if (bt && !bt._ended) return jt;
        this.forget(tt)
      }
      earDistSq(tt, jt, bt) {
        if (!this.posed) return 0;
        const dt = tt - this.pose[2],
          qt = jt - this.pose[1],
          Kt = bt - this.pose[0];
        return dt * dt + qt * qt + Kt * Kt
      }
      start(tt, jt, bt, dt, qt, Kt, Wt) {
        const Dt = gj(bt),
          Qt = this.howl(tt, jt);
        "unloaded" === Qt.state() && (Qt.load(), null !== Wt && this.loadPick(Wt, jt));
        const Ct = Qt.play(Oj.d),
          Jt = Dt * this.master;
        return Qt.volume(Jt, Ct), this.live.set(Ct, {
          howl: Qt,
          rel: Dt,
          gain: Jt,
          fadeFrom: Jt,
          fadeAt: 0,
          fadeMs: 0,
          rate: qt,
          handle: dt,
          spatial: jt,
          stopTimer: void 0
        }), 0 !== dt && this.core.set(dt, Ct), 1 !== qt && Qt.rate(qt, Ct), Kt && Qt.loop(!0, Ct), {
          howl: Qt,
          id: Ct
        }
      }
      loadPick(tt, jt) {
        let [bt, dt] = tt;
        for (let Kt = bt; Kt < bt + dt; Kt++) {
          var qt;
          const tt = this.howl(Kt, jt);
          "unloaded" === tt.state() && "loading" !== (null === (qt = this.howls.get(Fj(Kt, !jt))) || void 0 === qt ? void 0 : qt.state()) && tt.load()
        }
      }
      howl(tt, jt) {
        const bt = Fj(tt, jt);
        let dt = this.howls.get(bt);
        if (!dt) {
          const qt = this.createHowl(lj[tt], jt);
          qt.on("end", (tt => {
            qt.loop(tt) || this.forget(tt)
          })), qt.on("stop", (tt => {
            this.forget(tt)
          })), qt.on("play", (tt => {
            this.live.has(tt) && this.started.add(tt)
          })), qt.on("loaderror", (tt => {
            if ("loaded" !== qt.state()) {
              this.failed.add(qt);
              for (const [tt, jt] of this.live) jt.howl === qt && this.forget(tt)
            } else "number" === typeof tt && this.forget(tt)
          })), this.howls.set(bt, qt), dt = qt
        }
        return dt
      }
      setRel(tt, jt) {
        const bt = this.live.get(tt);
        bt && (yj(bt), bt.fadeMs = 0, bt.rel = gj(jt), bt.gain = bt.rel * this.master, bt.howl.volume(bt.gain, tt))
      }
      fade(tt, jt, bt, dt) {
        const qt = this.live.get(tt);
        if (!qt) return;
        yj(qt);
        const {
          howl: Kt
        } = qt, Wt = this.gainNow(qt);
        qt.rel = gj(jt), qt.gain = qt.rel * this.master;
        const Dt = bt > 0 ? Math.min(bt, 65535) : 0,
          Qt = 0 === Dt || Wt === qt.gain;
        qt.fadeMs = Qt ? 0 : Dt, Qt ? Kt.volume(qt.gain, tt) : (qt.fadeFrom = Wt, qt.fadeAt = this.now(), Kt.fade(Wt, qt.gain, Dt, tt)), dt && (Qt ? Kt.stop(tt) : qt.stopTimer = setTimeout((() => {
          qt.stopTimer = void 0, Kt.stop(tt)
        }), Dt))
      }
      gainNow(tt) {
        if (tt.fadeMs > 0) {
          const jt = (this.now() - tt.fadeAt) / tt.fadeMs;
          if (jt < 1) return tt.fadeFrom + (tt.gain - tt.fadeFrom) * Math.max(0, jt);
          tt.fadeMs = 0
        }
        return tt.gain
      }
      forget(tt) {
        this.started.delete(tt);
        const jt = this.live.get(tt);
        jt && (yj(jt), this.live.delete(tt), 0 !== jt.handle && this.core.get(jt.handle) === tt && this.core.delete(jt.handle))
      }
    }

    function Fj(tt, jt) {
      return 2 * tt + (jt ? 1 : 0)
    }

    function yj(tt) {
      void 0 !== tt.stopTimer && (clearTimeout(tt.stopTimer), tt.stopTimer = void 0)
    }
    var Lj = bt(42454),
      kj = bt(40604);
    class fj {
      constructor(tt, jt, bt, dt) {
        this.key = tt, this.model = jt, this.host = dt, this.EJ = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.sWt = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.iI = !1, this.EJ = Math.max(1, Math.ceil(bt)), this.records = new Float32Array(this.EJ * Vj.b), this.isDirty = new Uint8Array(this.EJ), this.tail = new Uint8Array(this.EJ * Tt.Cc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(dt.cmd())
      }
      setOrigin(tt, jt, bt) {
        this.origin[0] = tt, this.origin[1] = jt, this.origin[2] = bt
      }
      markDirty(tt) {
        !this.iI && tt >= 0 && tt < this.EJ && tt < Tt.Cc.Max && this.xI(tt, tt + 1)
      }
      commit(tt) {
        if (this.iI) return;
        (tt = Math.min(Math.max(Math.floor(tt), 0), this.EJ, Tt.Cc.Max)) > this.count && this.xI(this.count, tt), this.count = tt;
        const {
          origin: jt,
          sentOrigin: bt,
          dirtyList: dt
        } = this, qt = this.sWt !== tt, Kt = bt[0] !== jt[0] || bt[1] !== jt[1] || bt[2] !== jt[2];
        if (0 === dt.length && !qt && !Kt) return;
        const Wt = this.host.cmd();
        if (!Wt || !this.make(Wt)) return;
        const Dt = dt.length,
          {
            records: Qt,
            tailView: Ct
          } = this;
        for (let Jt = 0; Jt < Dt; Jt++) {
          const tt = dt[Jt],
            jt = tt * Vj.b,
            bt = Jt * Tt.Cc.Bytes,
            qt = 0 !== Qt[jt + Vj.d] ? Tt.Cc.Hidden : 0;
          Ct.setUint32(bt, (tt | qt) >>> 0, !0), Ct.setFloat32(bt + 4, Qt[jt], !0), Ct.setFloat32(bt + 8, Qt[jt + 1], !0), Ct.setFloat32(bt + 12, Qt[jt + 2], !0)
        }
        if ((0, Tt.Re)(Wt, 0, this.key, tt, jt, Dt, this.tailOf(Dt))) {
          for (let tt = 0; tt < Dt; tt++) this.isDirty[dt[tt]] = 0;
          dt.length = 0, this.sWt = tt, bt[0] = jt[0], bt[1] = jt[1], bt[2] = jt[2]
        }
      }
      grow(tt) {
        (tt = Math.ceil(tt)) <= this.EJ || this.iI || (this.records = (0, kj.e)(this.records, new Float32Array(tt * Vj.b)), this.isDirty = (0, kj.e)(this.isDirty, new Uint8Array(tt)), this.tail = new Uint8Array(tt * Tt.Cc.Bytes), this.tailView = new DataView(this.tail.buffer), this.EJ = tt)
      }
      dispose() {
        this.iI || (this.iI = !0, this.host.iI(this, this.made ? this.key : null))
      }
      make(tt) {
        if (!this.made && tt) {
          const {
            item: jt,
            scale: bt,
            yaw: dt
          } = this.model;
          this.made = (0, Tt.Ve)(tt, 0, this.key, jt, bt, dt)
        }
        return this.made
      }
      tailOf(tt) {
        const jt = tt * Tt.Cc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === jt || (this.tailCut = this.tail.subarray(0, jt)), this.tailCut
      }
      xI(tt, jt) {
        const {
          dirtyList: bt,
          isDirty: dt
        } = this;
        for (let qt = tt; qt < jt; qt++) 0 === dt[qt] && (dt[qt] = 1, bt.push(qt))
      }
    }
    var wj = bt(637),
      Aj = bt(45300);
    const tb = new TextEncoder,
      jb = new Uint8Array(0),
      bb = [0, 0, 0];
    class db {
      constructor(tt, jt) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: tt,
          serverId: jt,
          owes: tt => {
            this.owing.add(tt)
          },
          settled: (tt, jt) => {
            this.owing.delete(tt), jt && this.live.delete(tt)
          }
        }
      }
      create(tt, jt) {
        return bt = tt, wj.n.includes(bt) ? this.add({
          lifeform: Jt.l.indexOf(tt)
        }, jt) : null;
        var bt
      }
      createCosmetic(tt, jt) {
        const bt = Aj.COSMETIC_MODEL_KEYS.get(tt);
        return void 0 === bt ? null : this.add({
          attachment: bt
        }, jt)
      }
      add(tt, jt) {
        const bt = new qb(++this.keys, tt, jt, this.host);
        return this.live.add(bt), bt
      }
      disposeAll() {
        for (const tt of [...this.live]) tt.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const tt = this.host.cmd();
        for (const jt of this.owing)
          if (!jt.sync(tt)) return
      }
    }
    class qb {
      constructor(tt, jt, bt, dt) {
        this.key = tt, this.source = jt, this.scale = bt, this.host = dt, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = jb, this.perch = null, this.owed = 1, this.iI = !1, this.sync()
      }
      setPose(tt, jt) {
        this.iI || (this.feet[0] = tt[0], this.feet[1] = tt[1], this.feet[2] = tt[2], this.yaw = jt, this.owed |= 2, this.sync())
      }
      setVisible(tt) {
        this.iI || tt === this.visible || (this.visible = tt, this.owed |= 4, this.sync())
      }
      setClip(tt) {
        this.iI || tt === this.clip || (this.clip = tt, this.clipBytes = null === tt ? jb : tb.encode(tt), this.owed |= 16, this.sync())
      }
      setPerch(tt) {
        this.iI || (this.perch = tt, this.owed |= 32, this.sync())
      }
      dispose() {
        this.iI || (this.iI = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(tt) ? (this.host.settled(this, this.iI), !0) : (this.host.owes(this), !1)
      }
      write(tt) {
        if (!tt) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Tt._e)(tt, 0, this.key, this.source.lifeform, this.scale) : (0, Tt.we)(tt, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: jt,
          perch: bt
        } = this, dt = (2 & jt ? Tt.$c.Pose : 0) | (4 & jt ? Tt.$c.Visible : 0) | (16 & jt ? Tt.$c.Clip : 0) | (32 & jt ? Tt.$c.Perch : 0);
        if (0 !== dt) {
          var qt, Kt;
          if (!(0, Tt.Ye)(tt, 0, this.key, dt, this.visible ? 1 : 0, bt ? 1 : 0, this.feet, this.yaw, bt ? this.host.serverId(bt.pb) : 0, null !== (qt = null === bt || void 0 === bt ? void 0 : bt.offset) && void 0 !== qt ? qt : bb, null !== (Kt = null === bt || void 0 === bt ? void 0 : bt.yaw) && void 0 !== Kt ? Kt : 0, 16 & jt ? this.clipBytes : jb)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, Tt.We)(tt, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var Kb = bt(42828);

    function Wb(tt, jt, bt, dt) {
      return (0, Kb.e)(), (0, Tt.If)(tt, jt, bt, dt)
    }
    var Db = bt(40620),
      ab = bt(42442),
      Qb = bt(42839);
    const Cb = [0, 0, 0],
      Jb = [0, 0, 0],
      Vb = [0, 0, 0],
      pb = [0, 0, 0],
      Ib = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Tb = [0, 0, 0],
      nb = [0, 0],
      ob = [1, 1, 1],
      rb = 1 / 3;
    const ib = pj.g;

    function Rb(tt) {
      const jt = pj.c[tt],
        bt = jt && pj.g[jt.mainMultiblock];
      return bt && {
        main: bt,
        x: jt.compX,
        y: jt.compY,
        z: jt.compZ
      }
    }

    function zb(tt) {
      if (null === tt || void 0 === tt) return Tt.jd;
      const jt = +tt;
      return Number.isInteger(jt) && jt >= -2147483648 && jt <= 2147483647 && String(jt) === String(tt) ? jt : Tt.jd
    }

    function lb(tt, jt, bt) {
      return (0, Tt.Of)(tt, 0, jt, null !== bt && void 0 !== bt ? bt : Number.NaN)
    }
    class Bb {
      constructor(tt) {
        this.deps = tt, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.cameraTurn = new Db.d((() => this.tables.getClientOption("forcedCameraDirectionTransitionMs")), (tt => {
          var jt, bt;
          null === (jt = (bt = this.deps).setLocalOptions) || void 0 === jt || jt.call(bt, tt)
        })), this.mobModels = new db((() => this.deps.cmd()), zb), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.poolHost = {
          cmd: () => this.deps.cmd(),
          iI: (tt, jt) => {
            this.livePools.delete(tt), null !== jt && (this.owedFrees.push(jt), this.flushOwed())
          }
        }, this.api = tt.api, this.live = tt.live, this.chunks = tt.chunks, this.items = tt.items, this.tables = tt.tables
      }
      isLocal(tt) {
        return null !== tt && void 0 !== tt && +tt === this.api.localId
      }
      assertLocal(tt, jt) {
        if (!this.isLocal(tt)) throw new Error(`Attempted to ${jt} for a player that is not the local player`)
      }
      zB(tt) {
        const jt = this.api.zB(tt);
        if (!jt) throw new Error(`Entity ${tt} has no replicated position`);
        return jt
      }
      checkValid(tt) {
        return !!this.deps.isSessionLive() && (null === tt || void 0 === tt || this.api.checkValid(tt))
      }
      isAlive(tt) {
        return !1 !== this.api.isAlive(tt)
      }
      getItemStat(tt, jt, bt) {
        return this.isLocal(tt) || null !== tt && "Player" === this.api.getEntityType(tt) ? this.tables.getItemStat(jt, bt) : this.tables.getDefaultItemStat(jt, bt)
      }
      getClientOption(tt, jt) {
        return this.assertLocal(tt, "get a client option"), this.tables.getClientOption(jt)
      }
      openShop(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(tt, "open shop"), Wt.k.kC("showShopFromServer", {
          toggle: jt,
          ej: bt
        }, !0)
      }
      sendMessage(tt, jt, bt) {
        this.assertLocal(tt, "send a message");
        const dt = "string" === typeof jt ? [{
          str: jt,
          style: bt
        }] : jt;
        Wt.k.kC("chat", {
          content: dt
        }, !0)
      }
      getEntityType(tt) {
        return this.api.getEntityType(tt)
      }
      getEntityName(tt) {
        const jt = zb(tt);
        return jt === Tt.jd ? void 0 : (0, Lj.h)(this.api, jt)
      }
      hasEffect(tt, jt) {
        const bt = zb(tt);
        return bt !== Tt.jd && (0, Lj.g)(this.api, bt, jt)
      }
      getMetaInfo(tt) {
        return this.tables.getMetaInfo(tt)
      }
      getPlayerDbId(tt) {
        return this.assertLocal(tt, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(tt, jt, bt) {
        if (!this.chunks.dataCleared(tt, jt, bt)) return (0, Lj.e)(this.api, tt, jt, bt)
      }
      WG(tt, jt, bt, dt) {
        this.setBlockId(tt, jt, bt, this.tables.getItemId(dt))
      }
      setOtherEntitySetting(tt, jt, bt, dt) {
        if (!this.isLocal(tt)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Tt.ud, bt)) throw new Error(`Unknown other-entity setting ${bt}`);
        const qt = Tt.ud[bt],
          Kt = zb(jt);
        if (Kt === Tt.jd || !this.deps.beforeWrite()) return;
        const Wt = (0, Zt.f)(dt);
        if (Wt.length > 16384) throw new Error(`The other-entity setting ${bt}'s value is over 16384 bytes`);
        const Dt = this.api.memoryView(Uint8Array, this.api.scratch(), Wt.length, "set_other_entity_setting's value");
        Dt && (Dt.set(Wt), this.api.queries.setOtherEntitySetting(Kt, qt, Wt.length))
      }
      getPositionView(tt) {
        return this.live.position(+tt)
      }
      readDrawnPosition(tt, jt) {
        return this.api.readDrawnPosition(zb(tt), jt)
      }
      getDrawnHeading(tt) {
        const jt = this.drawnEntity(tt);
        if (!jt) return null;
        if (1 === Tt.zb.headingIsDrawn(jt, 0)) return Tt.zb.heading(jt, 0);
        const bt = this.api.apiView;
        return this.isLocal(tt) && 0 === (Tt.u.playerFlags(bt, 0) & Tt.Nd.FreeCam) ? Tt.u.heading(bt, 0) : null
      }
      getDrawnEyeHeight(tt) {
        const jt = this.drawnEntity(tt),
          bt = jt ? Tt.zb.eyeHeight(jt, 0) : 0;
        return bt > 0 ? bt : null
      }
      drawnEntity(tt) {
        const jt = zb(tt);
        return jt === Tt.jd || this.api.queries.directorEntity(jt) < Tt.zb.BYTES ? null : this.api.scratchData(Tt.zb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(tt) {
        const jt = zb(tt);
        return jt !== Tt.jd && 1 === this.api.queries.entityDrawn(jt)
      }
      getPlayerIds() {
        return Qb.d.ids()
      }
      getPlayerCosmetics(tt) {
        var jt;
        return null !== (jt = (0, Qb.g)(tt)) && void 0 !== jt ? jt : null
      }
      getLocalPlayerMovement() {
        const tt = Tt.u.playerFlags(this.api.apiView, 0);
        return 0 === (tt & Tt.Nd.Replay) && this.api.readDrawnPosition(this.api.localId, Vb) ? {
          onGround: 0 !== (tt & Tt.Nd.OnGround),
          jumpHeld: 0 !== (tt & Tt.Nd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, Ij.y)(this.deps.localPhysicsType())
      }
      Ndt(tt) {
        return this.isLocal(tt) ? this.items.ED() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var tt, jt;
        return "Gun" === (null === (tt = this.aliveHeld()) || void 0 === tt || null === (jt = tt.typeObj) || void 0 === jt ? void 0 : jt.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.ED()
      }
      isCrosshairShown() {
        var tt, jt;
        const bt = (0, nj.b)(dt.e.get("crosshairGameView"), dt.e.get("crosshairShownOverride"));
        if (null !== bt) return bt;
        const qt = null === (tt = this.aliveHeld()) || void 0 === tt ? void 0 : tt.typeObj,
          Kt = "Gun" === (null === qt || void 0 === qt ? void 0 : qt.type),
          Wt = Kt || !0 === (null === qt || void 0 === qt ? void 0 : qt.showsAimingUi),
          Dt = 0 === (Tt.u.playerFlags(this.api.apiView, 0) & Tt.Nd.ZoomFirstPerson),
          Qt = null !== (jt = this.tables.getClientOption("gunshotOrigin")) && void 0 !== jt ? jt : null;
        return (0, nj.e)({
          gun: Kt,
          aimable: Wt
        }, Dt, (0, oj.c)(), Qt)
      }
      setCrosshairShown(tt) {
        dt.e.set({
          crosshairShownOverride: tt
        })
      }
      getInventoryFreeSlotCount(tt) {
        return this.isLocal(tt) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(tt) {
        return this.isLocal(tt) ? this.items.selectedSlot : null
      }
      getItemSlot(tt, jt) {
        return this.isLocal(tt) ? this.items.slot(jt) : null
      }
      swapInventorySlots(tt, jt) {
        return this.items.swap(tt, jt)
      }
      isPlayerCrouching(tt) {
        if (this.isLocal(tt)) return 0 !== (Tt.u.playerFlags(this.api.apiView, 0) & Tt.Nd.Crouching);
        const jt = zb(tt);
        return jt !== Tt.jd && 1 === this.api.queries.entityCrouching(jt)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Tt.u.playerFlags(this.api.apiView, 0) & Tt.Nd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.Ajt()
      }
      getActionRay() {
        const tt = this.api.apiView;
        for (let jt = 0; jt < 3; jt++) Ib.origin[jt] = Tt.u.Ibt(tt, 0, jt), Ib.direction[jt] = Tt.u.actionDir(tt, 0, jt);
        return Ib
      }
      canModifyBlockAt(tt, jt, bt) {
        return 1 === this.api.queries.canModify(tt, jt, bt)
      }
      isSolidToPlayerBlockId(tt) {
        return this.tables.isSolidBlockId(tt) && !this.chunks.isWalkThrough(tt)
      }
      blockNameToBlockId(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(tt, jt)
      }
      blockIdToBlockName(tt) {
        return this.tables.nameOfId(tt)
      }
      Xbt(tt, jt, bt, dt, qt) {
        return 1 === this.api.queries.terrainBlocked(dt, tt, jt, bt, zb(null !== qt && void 0 !== qt ? qt : null))
      }
      getChunkVersion(tt, jt, bt) {
        return this.chunks.version(tt, jt, bt)
      }
      scanBlocks(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        return this.chunks.scan(tt, jt, bt, dt, qt, Kt, Wt, Dt)
      }
      readColumnTops(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        this.chunks.columnTops(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt)
      }
      isBlockInLoadedChunk(tt, jt, bt) {
        return this.chunks.isLoaded(tt, jt, bt)
      }
      getBlockId(tt, jt, bt) {
        return this.chunks.WD(tt, jt, bt)
      }
      playSound(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(tt)) return null;
        const Wt = this.playSoundFrom(jt, bt, qt, Kt);
        return 1 === dt ? Wt : Wt.rate(dt)
      }
      preloadSounds(tt) {
        var jt, bt;
        null === (jt = (bt = this.deps).preloadSounds) || void 0 === jt || jt.call(bt, tt)
      }
      playSoundFrom(tt, jt, bt, dt) {
        var qt, Kt;
        const Wt = this.deps.playSound;
        if (!Wt) return mj.d;
        const Dt = null === bt || void 0 === bt ? void 0 : bt.jd,
          Qt = null !== (qt = null === bt || void 0 === bt ? void 0 : bt.maxHearDist) && void 0 !== qt ? qt : Tj.i,
          Ct = null !== (Kt = null === bt || void 0 === bt ? void 0 : bt.refDistance) && void 0 !== Kt ? Kt : Tj.k;
        let Jt = null;
        if (Array.isArray(Dt)) Cb[0] = Dt[0], Cb[1] = Dt[1], Cb[2] = Dt[2], Jt = Cb;
        else if (void 0 !== Dt && null !== Dt) {
          const tt = zb(Dt);
          if (!this.api.isLocal(tt)) {
            if (!this.api.readPosition(tt, Cb)) return mj.d;
            Jt = Cb
          }
        }
        return Wt(tt, jt, Jt, Jt && this.ear(), Qt, Ct, dt)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Jb)) Jb[1] += Zj;
        else {
          const tt = this.api.apiView;
          if (0 === Tt.u.viewProj(tt, 0, 3) && 0 === Tt.u.viewProj(tt, 0, 7) && 0 === Tt.u.viewProj(tt, 0, 11)) return null;
          for (let jt = 0; jt < 3; jt++) Jb[jt] = Tt.u.eye(tt, 0, jt)
        }
        return Number.isFinite(Jb[0] + Jb[1] + Jb[2]) ? Jb : null
      }
      setBlockId(tt, jt, bt, dt) {
        if (!Number.isInteger(dt) || dt < 0 || dt > 65535) throw new Error(`Invalid block id ${dt}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(tt, jt, bt)) return;
        const qt = Math.floor(tt),
          Kt = Math.floor(jt),
          Wt = Math.floor(bt),
          Dt = this.predictedCells(qt, Kt, Wt, dt);
        if (1 === this.api.queries.WG(qt, Kt, Wt, dt)) {
          for (let tt = 0; tt < Dt.length; tt += 5) this.chunks.setOverlay(Dt[tt], Dt[tt + 1], Dt[tt + 2], Dt[tt + 3], 1 === Dt[tt + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(tt, jt) {
        return this.deps.particles.create(tt, jt)
      }
      playParticleEffect(tt) {
        this.deps.particles.playEffect(tt)
      }
      burstParticlePreset(tt, jt, bt) {
        this.deps.particles.burstPreset(tt, jt, bt)
      }
      createGameMesh(tt, jt, bt) {
        const dt = ++this.meshKeys,
          qt = this.deps.cmd();
        if (!qt) return dt;
        const {
          look: Kt,
          colour: Wt
        } = function(tt) {
          switch (tt.kind) {
            case void 0:
            case "flatEmissive":
              return tt.onTop ? {
                look: Tt.fc.FlatOnTop,
                colour: [...tt.rgb, tt.alpha]
              } : tt.opaque ? {
                look: Tt.fc.FlatOpaque,
                colour: [...tt.rgb, 1]
              } : {
                look: Tt.fc.Flat,
                colour: [...tt.rgb, tt.alpha]
              };
            case "chevronPath":
              return {
                look: Tt.fc.Chevrons, colour: [...(0, rj.e)(tt.colour), tt.alpha]
              };
            case "furnaceFire":
              return {
                look: Tt.fc.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(jt), Dt = Math.floor(tt.positions.length / 3), Qt = function(tt, jt) {
          const bt = Math.floor(tt.positions.length / 3),
            dt = tt.indices.length,
            qt = bt * (jt ? 5 : 3),
            Kt = new Uint8Array(4 * (qt + dt)),
            Wt = new DataView(Kt.buffer);
          for (let Ct = 0; Ct < 3 * bt; Ct++) Wt.setFloat32(4 * Ct, tt.positions[Ct], !0);
          if (jt) {
            var Dt;
            const jt = null !== (Dt = tt.uvs) && void 0 !== Dt ? Dt : [];
            for (let tt = 0; tt < 2 * bt; tt++) {
              var Qt;
              Wt.setFloat32(4 * (3 * bt + tt), null !== (Qt = jt[tt]) && void 0 !== Qt ? Qt : 0, !0)
            }
          }
          for (let Ct = 0; Ct < dt; Ct++) Wt.setUint32(4 * (qt + Ct), tt.indices[Ct], !0);
          return Kt
        }(tt, (0, Vj.e)(jt));
        return (0, Tt.Ie)(qt, 0, dt, Kt, Wt, bt, Dt, tt.indices.length, Qt) && this.liveMeshes.add(dt), dt
      }
      setGameMesh(tt, jt) {
        var bt;
        const dt = this.deps.cmd();
        if (!dt) return;
        let qt = 0;
        jt.anchor && (qt |= Tt.jc.Anchor, Tb[0] = jt.anchor[0], Tb[1] = jt.anchor[1], Tb[2] = jt.anchor[2]), void 0 !== jt.visible && (qt |= Tt.jc.Visible), jt.uvOffset && (qt |= Tt.jc.UvOffset, nb[0] = jt.uvOffset[0], nb[1] = jt.uvOffset[1]);
        const Kt = null !== (bt = jt.visibility) && void 0 !== bt ? bt : 1;
        void 0 !== jt.visibility && (qt |= Tt.jc.Visibility), jt.scale && (qt |= Tt.jc.Scale, ob[0] = jt.scale[0], ob[1] = jt.scale[1], ob[2] = jt.scale[2]), 0 !== qt && (0, Tt.Le)(dt, 0, tt, qt, jt.visible ? 1 : 0, Tb, nb, Kt, ob)
      }
      disposeGameMesh(tt) {
        const jt = this.deps.cmd();
        jt && !(0, Tt.Je)(jt, 0, tt) || this.liveMeshes.delete(tt)
      }
      hasPackModel(tt) {
        var jt, bt, dt;
        return null !== (jt = null === (bt = (dt = this.deps).hasPackModel) || void 0 === bt ? void 0 : bt.call(dt, tt)) && void 0 !== jt && jt
      }
      disposeGameOutput() {
        const tt = tt => {
          try {
            tt()
          } catch (jt) {
            console.error("Error freeing client game output", jt)
          }
        };
        for (const jt of [...this.liveMeshes]) tt((() => {
          this.disposeGameMesh(jt)
        }));
        for (const jt of [...this.livePools]) tt((() => {
          jt.dispose()
        }));
        tt((() => {
          this.mobModels.disposeAll()
        })), tt((() => {
          this.setGroundArrowStyle(null)
        })), tt((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), tt((() => {
          this.setCrosshairShown(null)
        })), tt((() => {
          this.cameraTurn.dispose()
        })), tt((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(tt, jt) {
        const bt = this.tables.idOf(tt.item);
        if (void 0 === bt) return null;
        const dt = new fj(++this.poolKeys, {
          item: bt,
          scale: tt.scale,
          yaw: tt.yaw
        }, jt, this.poolHost);
        return this.livePools.add(dt), dt
      }
      createMobModel(tt, jt) {
        return this.mobModels.create(tt, jt)
      }
      createCosmeticModel(tt, jt) {
        return this.mobModels.createCosmetic(tt, jt)
      }
      setRouteChevrons(tt) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !tt || 0 === tt.cells.length) return;
        const jt = `${tt.colour} ${tt.alpha}`;
        jt !== this.routeLook && (this.routeLook = jt, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(tt) {
          const [jt, bt, dt] = tt[0].pos, qt = [], Kt = [], Wt = [];
          return tt.forEach(((tt, Dt) => {
            let {
              pos: Qt,
              way: [Ct, Jt]
            } = tt;
            const Vt = Qt[0] - jt + .5,
              pt = Qt[1] - bt + .04,
              It = Qt[2] - dt + .5,
              [Tt, nt] = [.35 * -Jt, .35 * Ct],
              [ot, rt] = [Dt * rb, (Dt + 1) * rb],
              it = qt.length / 3;
            qt.push(Vt - .5 * Ct + Tt, pt, It - .5 * Jt + nt), qt.push(Vt - .5 * Ct - Tt, pt, It - .5 * Jt - nt), qt.push(Vt + .5 * Ct + Tt, pt, It + .5 * Jt + nt), qt.push(Vt + .5 * Ct - Tt, pt, It + .5 * Jt - nt), Kt.push(0, ot, 1, ot, 0, rt, 1, rt), Wt.push(it, it + 1, it + 2, it + 1, it + 3, it + 2)
          })), {
            positions: qt,
            uvs: Kt,
            indices: Wt
          }
        }(tt.cells), {
          kind: "chevronPath",
          colour: tt.colour,
          alpha: tt.alpha
        }, tt.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(tt) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(tt, 250) / 1e3 * 1.2 * rb) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(tt) {
        this.pendingStyle = tt, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const tt = this.owedFrees;
        if (0 === tt.length && void 0 === this.pendingStyle && void 0 === this.pendingFar) return;
        const jt = this.deps.cmd();
        if (!jt) return tt.length = 0, void(this.pendingFar = void 0);
        let bt = 0;
        for (; bt < tt.length && (0, Tt.Ue)(jt, 0, tt[bt]);) bt++;
        tt.splice(0, bt);
        const dt = this.pendingStyle;
        if (void 0 !== dt) {
          (dt ? (0, Tt.Pf)(jt, 0, dt.width, dt.alpha, 1, dt.endAtSolidFace ? 1 : 0) : (0, Tt.Pf)(jt, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const qt = this.pendingFar;
        void 0 !== qt && (0, Tt.Mf)(jt, 0, null !== qt && void 0 !== qt ? qt : 0, null === qt ? 1 : 0) && (this.pendingFar = void 0)
      }
      setNametagOffset(tt, jt) {
        const bt = this.deps.cmd(),
          dt = zb(tt);
        bt && dt !== Tt.jd && (0, Tt.Zf)(bt, 0, dt, jt)
      }
      setFacingTolerance(tt, jt) {
        const bt = this.deps.cmd(),
          dt = zb(tt);
        bt && dt !== Tt.jd && lb(bt, dt, jt)
      }
      forEachEntity(tt) {
        const {
          api: jt
        } = this;
        for (let bt = 0; bt < jt.idStr.length; bt++) {
          const dt = jt.idStr[bt];
          null === dt || lt(jt.kinds[bt]) || tt(dt)
        }
      }
      getEntityInfo(tt) {
        return this.deps.entityInfo.get(tt)
      }
      isEntityInteractable(tt) {
        const jt = zb(tt);
        return jt !== Tt.jd && 1 === this.api.queries.entityInteractable(jt)
      }
      isLocalPlayer(tt) {
        return this.isLocal(tt)
      }
      getLineOwner(tt) {
        var jt;
        const bt = null === (jt = this.deps.entityInfo.get(tt)) || void 0 === jt ? void 0 : jt.meshOpts;
        if (!bt) return null;
        try {
          const {
            lineToEId: tt
          } = JSON.parse(bt);
          return null !== tt && void 0 !== tt ? tt : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const tt = this.api.apiView;
        return pb[0] = Tt.u.eye(tt, 0, 0), pb[1] = Tt.u.eye(tt, 0, 1), pb[2] = Tt.u.eye(tt, 0, 2), pb
      }
      getCameraFar() {
        return Tt.u.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(tt) {
        null !== tt && (this.farSet = !0), this.pendingFar = tt, this.flushOwed()
      }
      turnCamera(tt, jt) {
        this.cameraTurn.turn(tt, jt)
      }
      clearPickupDelay(tt) {
        const jt = this.deps.cmd(),
          bt = zb(tt);
        jt && bt !== Tt.jd && (0, Tt.re)(jt, 0, bt)
      }
      sendChat(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bt = this.deps.sendCmd();
        return null !== bt && Wb(bt, 0, ab.c.Chat, (0, Zt.f)((0, ab.k)({
          VW: tt,
          pW: jt
        })))
      }
      sendCommand(tt) {
        tt.length <= 119 && this.sendChat(`/${tt}`)
      }
      predictedCells(tt, jt, bt, dt) {
        const qt = this.chunks,
          Kt = [],
          Wt = (tt, jt, bt, dt, qt) => {
            Kt.push(tt, jt, bt, dt, this.tables.blockRootId(qt) === this.tables.blockRootId(dt) ? 0 : 1)
          },
          Dt = qt.WD(tt, jt, bt),
          Qt = Rb(Dt);
        if (Qt) {
          const [dt, Kt, Ct] = [tt - Qt.x, jt - Qt.y, bt - Qt.z], Jt = ib[qt.WD(dt, Kt, Ct)], Vt = null === Jt || void 0 === Jt ? void 0 : Jt.positions.some((tt => tt.id === Dt && tt.x === Qt.x && tt.y === Qt.y && tt.z === Qt.z));
          for (const tt of (Vt && Jt ? Jt : Qt.main).positions) qt.WD(dt + tt.x, Kt + tt.y, Ct + tt.z) === tt.id && Wt(dt + tt.x, Kt + tt.y, Ct + tt.z, 0, tt.id)
        }
        const Ct = Rb(dt);
        if (Ct)
          for (const Vt of Ct.main.positions) {
            const [dt, Kt, Dt] = [tt + Vt.x - Ct.x, jt + Vt.y - Ct.y, bt + Vt.z - Ct.z];
            Wt(dt, Kt, Dt, Vt.id, qt.WD(dt, Kt, Dt))
          } else Wt(tt, jt, bt, dt, Dt);
        const Jt = this.tables;
        if ((0 !== Jt.attachedTopOf(Dt) || 0 !== Jt.attachedTopOf(dt)) && qt.isLoaded(tt, jt + 1, bt)) {
          let Qt = qt.WD(tt, jt + 1, bt);
          for (let dt = 0; dt < Kt.length; dt += 5) Kt[dt] === tt && Kt[dt + 1] === jt + 1 && Kt[dt + 2] === bt && (Qt = Kt[dt + 3]);
          const Ct = this.attachedTopWrite(Dt, dt, Qt);
          void 0 !== Ct && Wt(tt, jt + 1, bt, Ct, Qt)
        }
        return Kt
      }
      attachedTopWrite(tt, jt, bt) {
        const dt = this.tables,
          qt = dt.attachedTopOf(tt),
          Kt = dt.attachedTopOf(jt),
          Wt = 0 !== qt && 0 !== bt && dt.blockRootId(bt) === dt.blockRootId(qt);
        return 0 !== qt && 0 !== Kt && dt.blockRootId(tt) === dt.blockRootId(jt) ? Wt && bt !== Kt ? Kt : void 0 : 0 === Kt || !Wt && 0 !== bt ? Wt ? 0 : void 0 : Kt
      }
    }
    const Yb = Tt.wc + Tt.Ac * Tt.Gc.BYTES,
      Nb = 2147483647,
      vb = new TextDecoder,
      Ob = new TextEncoder,
      Sb = Object.freeze({
        TD: 0,
        yC: null,
        amountAddedToSlot: 0
      }),
      Mb = new Proxy({}, {
        get: () => () => Tt.rd
      });

    function Hb(tt) {
      return Number.isInteger(tt) && tt >= 0 && tt <= 65535
    }

    function cb(tt) {
      return Number.isInteger(tt) && tt >= 0 && tt <= 4294967295
    }
    class sb {
      constructor(tt) {
        this.deps = tt, this.Xq = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Tt.Ac), this.ids = new Uint16Array(Tt.Ac), this.amounts = new Uint16Array(Tt.Ac), this.attrRead = new Float64Array(Tt.Ac).fill(-1), this.stale = new Uint16Array(Tt.Ac), this.staleVersion = new Uint32Array(Tt.Ac), this.instances = new Uint32Array(Tt.Ac), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
      }
      get length() {
        return this.len
      }
      get selectedSlot() {
        return this.selected
      }
      get slotIcon() {
        return this.slotIconId
      }
      get changes() {
        return this.version
      }
      slot(tt) {
        var jt;
        return Number.isInteger(tt) && tt >= 0 && tt < this.len && 0 !== this.ids[tt] && null !== (jt = this.facades[tt]) && void 0 !== jt ? jt : null
      }
      ED() {
        return this.slot(this.selected)
      }
      playerItems() {
        const tt = [];
        for (let jt = 0; jt < Math.min(Tt.yd, this.len); jt++) tt.push(this.slot(jt));
        return tt
      }
      freeSlots() {
        let tt = 0;
        for (let jt = 0; jt < Math.min(Tt.yd - Tt.h, this.len); jt++) 0 === this.ids[jt] && tt++;
        return tt
      }
      amountOf(tt) {
        let jt = 0;
        for (let dt = 0; dt < Math.min(Tt.yd, this.len); dt++) {
          const qt = this.slot(dt);
          var bt;
          if ((null === qt || void 0 === qt ? void 0 : qt.name) === tt) jt += null !== (bt = qt.amount) && void 0 !== bt ? bt : 1
        }
        return jt
      }
      instance(tt) {
        var jt;
        return null !== (jt = this.instances[tt]) && void 0 !== jt ? jt : 0
      }
      watch(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      touch() {
        this.version++
      }
      flush(tt) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const bt of [...this.listeners]) try {
            bt()
          } catch (jt) {
            tt(jt)
          }
        }
      }
      chestOpened(tt, jt, bt) {
        this.Xq[0] = tt, this.Xq[1] = jt, this.Xq[2] = bt, this.version++
      }
      refresh() {
        const tt = this.deps.api.apiView,
          jt = Tt.u.inventoryViewPtr(tt, 0),
          bt = Tt.u.inventoryVersion(tt, 0),
          dt = Tt.u.selectedSlot(tt, 0);
        dt !== this.selected && (this.selected = dt, this.version++);
        const qt = Tt.u.slotIcon(tt, 0);
        if (qt !== this.slotIconId && (this.slotIconId = qt, this.iconChanged = !0), jt === this.viewPtr && bt === this.viewVersion) return;
        this.viewPtr = jt, this.viewVersion = bt;
        const Kt = this.deps.api.memoryData(jt, Yb, 4, "the inventory view"),
          Wt = Kt ? Math.min(Kt.getUint32(0, !0), Tt.Ac) : 0;
        Wt !== this.len && (this.len = Wt, this.version++);
        let Dt = 0;
        for (let Qt = 0; Qt < Tt.Ac; Qt++) {
          const tt = Tt.wc + Qt * Tt.Gc.BYTES,
            jt = null !== Kt && Qt < Wt ? Tt.Gc.item(Kt, tt) : 0;
          if (0 === jt || null === Kt) {
            0 !== this.ids[Qt] && (this.ids[Qt] = 0, this.attrRead[Qt] = -1, this.instances[Qt]++, this.version++);
            continue
          }
          const bt = Tt.Gc.amount(Kt, tt),
            dt = Tt.Gc.attrVersion(Kt, tt);
          jt === this.ids[Qt] && bt === this.amounts[Qt] || this.fill(Qt, jt, bt), dt !== this.attrRead[Qt] && (this.stale[Dt] = Qt, this.staleVersion[Dt] = dt, Dt++)
        }
        Dt > 0 && this.fetchAttributes(Dt)
      }
      fill(tt, jt, bt) {
        const {
          tables: dt
        } = this.deps, qt = jt !== this.ids[tt];
        let Kt = this.facades[tt];
        Kt || (Kt = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[tt] = Kt), qt && (Kt.name = dt.nameOfId(jt), Kt.typeObj = dt.itemType(jt), Kt.attributes = {
          customAttributes: {}
        }, this.attrRead[tt] = -1, this.instances[tt]++), Kt.amount = 0 === bt ? null : bt, this.ids[tt] = jt, this.amounts[tt] = bt, this.version++
      }
      fetchAttributes(tt) {
        const {
          api: jt,
          onError: bt
        } = this.deps, dt = jt.memoryView(Uint16Array, jt.scratch(), tt, "item_attributes_batch's slots");
        if (!dt) return void this.markRead(tt);
        dt.set(this.stale.subarray(0, tt));
        const qt = jt.queries.itemAttributesBatch(tt),
          Kt = 4294967295 === qt ? null : jt.memoryData(jt.scratch(), qt, 4, "item_attributes_batch's answer");
        if (!Kt) return void this.markRead(tt);
        const Wt = new Uint8Array(Kt.buffer, Kt.byteOffset, qt);
        for (let Qt = 0; Qt + 8 <= qt;) {
          const tt = Kt.getUint16(Qt, !0),
            jt = Kt.getUint32(Qt + 4, !0),
            dt = Wt.subarray(Qt + 8, Qt + 8 + jt);
          Qt += 8 + (0, pt.Ce)(jt);
          const qt = this.facades[tt];
          if (qt && 0 !== this.ids[tt] && 0 !== jt) {
            try {
              qt.attributes = JSON.parse(vb.decode(dt))
            } catch (Dt) {
              bt(Dt)
            }
            this.version++
          }
        }
        this.markRead(tt)
      }
      markRead(tt) {
        for (let jt = 0; jt < tt; jt++) this.attrRead[this.stale[jt]] = this.staleVersion[jt]
      }
      swap(tt, jt) {
        return Hb(tt) && Hb(jt) && this.settle(this.queries().invSwap(tt, jt))
      }
      move(tt, jt, bt) {
        return Hb(tt) && Hb(jt) && cb(bt) && this.settle(this.queries().invMove(tt, jt, bt))
      }
      quickMove(tt, jt, bt, dt) {
        var qt, Kt;
        if (!Hb(tt) || !Hb(jt) || !Hb(bt) || null !== dt && !cb(dt)) return null;
        const Wt = this.queries().invQuickMove(tt, jt, bt, null === dt ? -1 : Math.min(dt, Nb)),
          Dt = Wt === Tt.rd ? Tt.Ub : null !== (qt = null === (Kt = this.extras()) || void 0 === Kt ? void 0 : Kt[1]) && void 0 !== qt ? qt : Tt.Ub;
        return this.settle(Wt), Dt === Tt.Ub ? null : Dt
      }
      remove(tt, jt, bt) {
        return Hb(tt) && cb(jt) && this.settle(this.queries().invRemove(tt, jt, bt ? 1 : 0))
      }
      selectSlot(tt) {
        return Hb(tt) && this.settle(this.queries().selectSlot(tt))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(tt, jt, bt) {
        if (!Hb(tt) || !Number.isInteger(jt)) return !1;
        const [dt, qt, Kt] = bt;
        return this.settle(this.queries().invEnchant(tt, jt, Math.floor(dt), Math.floor(qt), Math.floor(Kt)))
      }
      craft(tt, jt, bt) {
        let dt;
        try {
          dt = this.deps.tables.getItemId(tt)
        } catch {
          return Sb
        }
        if (!Hb(jt) || null !== bt && (Number.isNaN(bt) || bt < 0)) return Sb;
        const qt = null === bt || bt > Nb ? -1 : Math.floor(bt),
          Kt = this.queries().craft(dt, jt, qt);
        let Wt = Sb;
        const Dt = Kt === Tt.rd ? null : this.extras();
        if (Dt) {
          const [tt, jt, bt] = Dt;
          Wt = {
            TD: tt,
            yC: jt === Tt.Ub ? null : jt,
            amountAddedToSlot: bt
          }
        }
        return this.settle(Kt), Wt
      }
      salvage(tt, jt, bt) {
        let dt;
        try {
          dt = this.deps.tables.getItemId(jt)
        } catch {
          return !1
        }
        return Hb(tt) && Number.isInteger(bt) && this.settle(this.queries().salvage(tt, dt, Math.max(Math.min(bt, Nb), -Nb)))
      }
      craftingView(tt, jt, bt) {
        var dt;
        if (this.stopped) return null;
        const {
          api: qt,
          onError: Kt
        } = this.deps, Wt = tt ? Ob.encode(tt) : null;
        if (null !== Wt) {
          if (Wt.length > 1024) return Kt(new Error(`The crafting station ${tt}'s name is over 1024 bytes`)), null;
          const jt = qt.memoryView(Uint8Array, qt.scratch(), Wt.length, "crafting_view's station");
          if (!jt) return null;
          jt.set(Wt)
        }
        const Dt = Hb(jt) && Hb(bt),
          Qt = qt.queries.craftingView(null !== (dt = null === Wt || void 0 === Wt ? void 0 : Wt.length) && void 0 !== dt ? dt : 0, Dt ? jt : 0, Dt ? bt : 0);
        return Qt < Tt.rb.BYTES ? (qt.reportCorruption(`crafting_view's answer of ${Qt} bytes`), null) : qt.memoryData(qt.scratch(), Qt, 1, "crafting_view's answer")
      }
      queries() {
        var tt, jt;
        return !1 === (null === (tt = (jt = this.deps).beforeOp) || void 0 === tt ? void 0 : tt.call(jt)) ? (this.stopped = !0, Mb) : this.deps.api.queries
      }
      extras() {
        const {
          api: tt
        } = this.deps;
        return tt.memoryView(Uint32Array, tt.scratch(), 3, "a sync query's extra words")
      }
      settle(tt) {
        if (tt === Tt.qd)(0, Kb.e)();
        else if (tt !== Tt.rd) {
          const jt = this.deps.cmd();
          jt && function(tt, jt, bt) {
            return (0, Kb.e)(), (0, Tt.ig)(tt, jt, bt)
          }(jt, 0, tt) || this.deps.onError(new Error(`Sync op ${tt}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), tt !== Tt.rd
      }
    }
    const mb = 1 / .6,
      eb = [0, 1, 0],
      Ub = [0, 0, 0],
      Gb = new Uint8Array(0),
      xb = 1.2 * ij.e.Do,
      hb = new TextEncoder,
      Zb = [0, 0, 0],
      Pb = [0, 0, 0],
      ub = new Map;

    function gb(tt) {
      let jt = ub.get(tt);
      return jt || (ub.size >= 64 && ub.clear(), jt = hb.encode(`{"emitRate":${tt}}`), ub.set(tt, jt)), jt
    }

    function Xb(tt) {
      return Number.isFinite(tt) && tt > 0 ? tt : 0
    }

    function Eb(tt, jt) {
      for (let bt = 0; bt < 3; bt++) {
        const dt = Math.abs(jt[bt]);
        Zb[bt] = tt[bt] - dt, Pb[bt] = 2 * dt
      }
      return Number.isFinite(Zb[0] + Zb[1] + Zb[2] + Pb[0] + Pb[1] + Pb[2])
    }

    function Fb(tt, jt) {
      return "pos1" === tt || "pos2" === tt ? void 0 : jt
    }

    function yb(tt, jt, bt) {
      return tt.length > Tt.Jd.MaxOpts ? (bt(new Error(`${jt}'s particle opts are over ${Tt.Jd.MaxOpts} bytes of JSON`)), null) : tt
    }
    const Lb = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class kb {
      constructor(tt) {
        this.deps = tt, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(tt, jt) {
        var bt;
        const dt = this.sink(),
          qt = null !== (bt = jt.half) && void 0 !== bt ? bt : Ub;
        if (!dt || this.live >= Tt.Jd.MaxLiveKeys || this.nextKey > Tt.Jd.MaxKey || !Eb(jt.pos, qt)) return Lb;
        const Kt = this.nextKey,
          Wt = yb(function(tt) {
            var jt, bt, dt;
            const qt = JSON.stringify({
              texture: "string" === typeof tt.texture ? tt.texture : "smokePuff",
              EJ: tt.EJ,
              minLifeTime: tt.minLifeTime,
              maxLifeTime: tt.maxLifeTime,
              minSize: tt.minSize,
              maxSize: tt.maxSize,
              minEmitPower: tt.minEmitPower,
              maxEmitPower: tt.maxEmitPower,
              emitRate: Xb(tt.emitRate),
              gravity: null !== (jt = tt.gravity) && void 0 !== jt ? jt : Ub,
              dir1: null !== (bt = tt.dir1) && void 0 !== bt ? bt : eb,
              dir2: null !== (dt = tt.dir2) && void 0 !== dt ? dt : eb,
              colorGradients: tt.colorGradients,
              blendMode: tt.blendMode
            });
            return hb.encode(qt)
          }(tt), "createParticles", this.deps.onError);
        return Wt && (0, Tt.ff)(dt, 0, Kt, 0, Tt.Jd.PresetNone, 0, Zb, Pb, Wt) ? (this.nextKey++, this.live++, this.started = !0, new fb(this, this.session, Kt, tt, qt)) : Lb
      }
      playEffect(tt) {
        const jt = this.sink(),
          {
            pos1: bt,
            pos2: dt
          } = tt;
        if (!jt || !bt || !dt) return;
        for (let Kt = 0; Kt < 3; Kt++) Zb[Kt] = Math.min(bt[Kt], dt[Kt]), Pb[Kt] = Math.abs(dt[Kt] - bt[Kt]);
        if (!Number.isFinite(Zb[0] + Zb[1] + Zb[2] + Pb[0] + Pb[1] + Pb[2])) return;
        const qt = yb(hb.encode(JSON.stringify(tt, Fb)), "playParticleEffect", this.deps.onError);
        qt && (0, Tt.df)(jt, 0, 0, Tt.Jd.PresetNone, Tt.Jd.HasBox, 0, Zb, Pb, qt)
      }
      burstPreset(tt, jt, bt) {
        const dt = this.sink(),
          qt = Math.min(Math.floor(bt), Tt.Jd.MaxBurst);
        if (!dt || !Object.hasOwn(Tt.kc, tt) || !(qt > 0)) return;
        const Kt = xb;
        for (let Wt = 0; Wt < 3; Wt++) Zb[Wt] = jt[Wt] - Kt / 2, Pb[Wt] = Kt;
        Number.isFinite(Zb[0] + Zb[1] + Zb[2]) && (0, Tt.df)(dt, 0, 0, Tt.kc[tt], Tt.Jd.HasBox, qt, Zb, Pb, Gb)
      }
      sessionEnded() {
        this.session++;
        const tt = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !tt || (0, Tt.jf)(tt, 0)
      }
      sinkFor(tt) {
        return tt === this.session ? this.deps.cmd() : null
      }
      stop(tt, jt) {
        const bt = this.sinkFor(tt);
        bt && (0, Tt.lf)(bt, 0, jt) && this.live--
      }
    }
    class fb {
      constructor(tt, jt, bt, dt, qt) {
        this.owner = tt, this.session = jt, this.key = bt, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(qt[0]), Math.abs(qt[1]), Math.abs(qt[2])], this.rate = Xb(dt.emitRate), this.emitted = this.rate > 0;
        const Kt = dt.maxLifeTime * mb * 1e3 + 250;
        this.stopDelayMs = Kt >= 0 ? Math.min(Kt, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(tt, jt) {
        const bt = this.sink();
        if (bt) {
          if (jt)
            for (let tt = 0; tt < 3; tt++) this.half[tt] = Math.abs(jt[tt]);
          Eb(tt, this.half) && (0, Tt.pf)(bt, 0, this.key, Tt.Jd.HasBox, Zb, Pb, Gb)
        }
      }
      setEmitRate(tt) {
        const jt = this.sink(),
          bt = Xb(tt);
        jt && bt !== this.rate && (0, Tt.pf)(jt, 0, this.key, 0, Ub, Ub, gb(bt)) && (this.rate = bt, this.emitted ||= bt > 0)
      }
      emit(tt) {
        const jt = this.sink(),
          bt = Math.min(Math.floor(tt), Tt.Jd.MaxBurst);
        jt && bt > 0 && (0, Tt.df)(jt, 0, this.key, Tt.Jd.PresetNone, 0, bt, Ub, Ub, Gb) && (this.emitted = !0)
      }
      emitPoints(tt, jt, bt) {
        const dt = this.sink(),
          qt = Math.min(Math.floor(bt), Tt.Jd.MaxPoints, Math.floor(jt.length / 4));
        if (!dt || !(qt > 0) || !Number.isFinite(tt[0] + tt[1] + tt[2])) return;
        const Kt = new Uint8Array(jt.buffer, jt.byteOffset, qt * Tt.Jd.PointBytes);
        (0, Tt.ef)(dt, 0, this.key, qt, tt, Kt) && (this.emitted = !0)
      }
      setDirections(tt, jt) {
        const bt = this.sink();
        if (!bt || !Number.isFinite(tt[0] + tt[1] + tt[2] + jt[0] + jt[1] + jt[2])) return;
        const dt = hb.encode(JSON.stringify({
          dir1: [tt[0], tt[1], tt[2]],
          dir2: [jt[0], jt[1], jt[2]]
        }));
        (0, Tt.pf)(bt, 0, this.key, 0, Ub, Ub, dt)
      }
      stop() {
        const tt = this.sink();
        this.stopped = !0, tt && (this.emitted ? (this.rate > 0 && (0, Tt.pf)(tt, 0, this.key, 0, Ub, Ub, gb(0)), setTimeout((() => {
          this.free()
        }), this.stopDelayMs)) : this.free())
      }
      dispose() {
        this.stopped = !0, this.free()
      }
      free() {
        this.freed || (this.freed = !0, this.owner.stop(this.session, this.key))
      }
    }
    const wb = wj.r,
      Ab = new TextDecoder;

    function td(tt, jt) {
      const {
        serverIds: bt,
        kinds: dt
      } = tt;
      let qt = 0;
      for (let Kt = 0; Kt < bt.length; Kt++) {
        const tt = bt[Kt];
        if (tt !== Tt.jd && !lt(dt[Kt])) {
          if (qt === jt.length) {
            const tt = new Int32Array(Math.max(64, 2 * qt));
            tt.set(jt), jt = tt
          }
          jt[qt++] = tt
        }
      }
      return {
        ids: jt,
        count: qt
      }
    }

    function jd(tt, jt) {
      return tt.length >= jt ? tt : new Int32Array(Math.max(jt, 2 * tt.length))
    }

    function bd(tt, jt, bt, dt) {
      for (let qt = 0; qt < bt; qt += 4096) {
        const Kt = Math.min(4096, bt - qt),
          Wt = tt.memoryView(Int32Array, tt.scratch(), Kt, "entity_info_batch's ids");
        if (!Wt) return !1;
        Wt.set(jt.subarray(qt, qt + Kt));
        const Dt = tt.queries.entityInfoBatch(Kt),
          Qt = 4294967295 === Dt ? null : tt.memoryData(tt.scratch(), Dt, 4, "entity_info_batch's records");
        if (!Qt) return !1;
        for (let tt = 0; tt + Tt._b.BYTES <= Dt;) {
          const jt = Tt._b.len(Qt, tt);
          dt(Tt._b.serverId(Qt, tt), dd(Qt, tt, jt)), tt += Tt._b.BYTES + (0, pt.Ce)(jt)
        }
      }
      return !0
    }

    function dd(tt, jt, bt) {
      var dt, qt, Kt;
      const Wt = Tt._b.kind(tt, jt),
        Dt = 0 === Wt ? null : Bt(Wt);
      if (null === Dt) return null;
      const Qt = Tt._b.variation(tt, jt),
        Ct = Tt._b.pose(tt, jt),
        Jt = Tt._b.meta(tt, jt),
        Vt = Tt._b.mesh(tt, jt),
        pt = 0 !== (Tt._b.flags(tt, jt) & Tt.Wb.HasOpts),
        It = wb[Dt];
      return Object.freeze({
        type: Dt,
        variation: Qt === Tt.nd ? void 0 : null !== (dt = null !== (qt = null === It || void 0 === It ? void 0 : It[Qt]) && void 0 !== qt ? qt : null === It || void 0 === It ? void 0 : It[0]) && void 0 !== dt ? dt : "default",
        pose: Ct === Tt.tc ? void 0 : null !== (Kt = Tt.Nb[Ct]) && void 0 !== Kt ? Kt : Tt.Nb[0],
        metaInfo: Jt === Tt.tc ? void 0 : Tt.Yc[Jt],
        meshKind: Vt === Tt.tc ? void 0 : Tt.Vc[Vt],
        meshOpts: pt ? Ab.decode(new Uint8Array(tt.buffer, tt.byteOffset + jt + Tt._b.BYTES, bt)) : void 0
      })
    }
    const qd = 1,
      Kd = 2;
    class Wd {
      constructor(tt) {
        this.deps = tt, this.wanted = 0, this.ED = !1, this.refused = !1
      }
      get on() {
        return this.ED
      }
      want(tt, jt) {
        this.wanted = jt ? this.wanted | tt : this.wanted & ~tt;
        const bt = 0 !== this.wanted;
        if (bt === this.ED) return;
        const dt = this.deps.cmd();
        null !== dt ? (0, Tt.kg)(dt, 0, bt ? 1 : 0) ? (this.ED = bt, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.ED = !1
      }
    }
    class Dd {
      constructor(tt) {
        this.deps = tt, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(tt) {
        var jt;
        return this.complete || this.fill(), null !== (jt = this.entries.get("string" === typeof tt ? tt : String(tt))) && void 0 !== jt ? jt : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(tt) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const tt = new Int32Array(2 * this.pending.length);
            tt.set(this.pending), this.pending = tt
          }
          this.pending[this.pendingCount++] = tt
        }
      }
      removed(tt) {
        this.entries.size > 0 && this.entries.delete(String(tt))
      }
      refresh() {
        const tt = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (tt > 0 && this.complete) {
          const {
            api: jt
          } = this.deps;
          let bt = 0;
          const dt = this.ids = jd(this.ids, tt);
          for (let qt = 0; qt < tt; qt++) {
            const tt = this.pending[qt],
              Kt = jt.indexById.get(tt);
            void 0 === Kt || lt(jt.kinds[Kt]) ? this.entries.delete(String(tt)) : dt[bt++] = tt
          }
          bt > 0 && !this.batch(dt, bt) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(qd, !1)
      }
      fill() {
        const {
          api: tt
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: tt
          } = this.deps, jt = tt.on;
          tt.want(qd, !0), !jt && tt.on && (this.refill = this.midFrame)
        }
        const {
          ids: jt,
          count: bt
        } = td(tt, this.ids);
        this.ids = jt, bt > 0 && !this.batch(jt, bt) && (this.refill = !0)
      }
      batch(tt, jt) {
        return bd(this.deps.api, tt, jt, ((tt, jt) => {
          null === jt ? this.entries.delete(String(tt)) : this.entries.set(String(tt), jt)
        }))
      }
    }
    var Qd = bt(5593);

    function Cd(tt) {
      if ("message" !== tt.type || tt.VW !== Qd.kc.NewClientOptions || tt.payloadKind !== pt.xc.Msgpack) return null;
      const jt = (0, Zt.b)(tt.payload);
      if (null === jt || "object" !== typeof jt || Array.isArray(jt)) throw new Error("NewClientOptions whose body isn't an object of options");
      return jt
    }
    var Jd = bt(1261),
      Vd = bt(38159);

    function pd(tt, jt, bt, dt, qt, Kt, Dt) {
      var Qt, Ct, Jt;
      switch (tt) {
        case Tt.ge.ToggleMenu: {
          const tt = Tt.J[jt];
          Wt.k.kC("toggleMenu", void 0 === tt ? "inventory" : `inventory|${tt}`);
          break
        }
        case Tt.ge.EditBoard:
          Wt.k.kC("EditBoard", {
            pos: 0 === jt ? null : bt
          });
          break;
        case Tt.ge.EditCodeBlock:
        case Tt.ge.ViewCodeBlock:
          Wt.k.kC("EditCodeBlock", {
            pos: bt,
            canChangePos: tt === Tt.ge.EditCodeBlock
          });
          break;
        case Tt.ge.EditCustomLobbyBlock:
          Wt.k.kC("EditCustomLobbyBlock", {
            pos: bt
          });
          break;
        case Tt.ge.OpenIronChest:
          Wt.k.kC("OpenIronChest", {
            pos: bt
          });
          break;
        case Tt.ge.EditNameTag:
          Wt.k.kC("EditNameTag", null !== (Qt = null === (Ct = qt.ED()) || void 0 === Ct || null === (Jt = Ct.attributes.customAttributes) || void 0 === Jt ? void 0 : Jt.text) && void 0 !== Qt ? Qt : "");
          break;
        case Tt.ge.EditBook: {
          var Vt, pt, nt;
          const tt = null === (Vt = qt.ED()) || void 0 === Vt ? void 0 : Vt.attributes;
          Wt.k.kC("EditBook", {
            pages: (0, Jd.N)(null === tt || void 0 === tt || null === (pt = tt.customAttributes) || void 0 === pt ? void 0 : pt.pages),
            title: null !== (nt = null === tt || void 0 === tt ? void 0 : tt.customDisplayName) && void 0 !== nt ? nt : "Title",
            isPublished: !(null === tt || void 0 === tt || !tt.customDescription)
          });
          break
        }
        case Tt.ge.CantChangeBlock:
          ! function(tt, jt) {
            const bt = jt.getClientOption("cantChangeError"),
              dt = jt.getClientOption(tt ? "cantBuildError" : "cantBreakError"),
              qt = tt ? bt : dt;
            (jt.getClientOption("canChange") || qt || "You cannot modify this block" !== bt) && Wt.k.kC("showBottomMessage", {
              message: dt || bt,
              type: "Error"
            })
          }(1 === jt, Kt);
          break;
        case Tt.ge.MiddleBarStart:
          Wt.k.kC("middleScreenBarInitiate", {
            duration: dt,
            TK: 1 === bt[0],
            horizBarRemOffset: jt
          });
          break;
        case Tt.ge.MiddleBarStop:
          Wt.k.kC("middleScreenBarRemove");
          break;
        case Tt.ge.Hitmarker:
          Wt.k.kC("localGunHitmarker", {
            Uj: 1 === jt
          });
          break;
        case Tt.ge.ShotsLeft:
          Wt.k.kC("localPlayerNewShotsLeft", dt);
          break;
        case Tt.ge.AimingOverlay:
          Wt.k.kC("aimingOverlay", 3 === (3 & jt) ? "sniper" : "none");
          break;
        case Tt.ge.BottomMessage:
          Wt.k.kC("showBottomMessage", JSON.parse(Dt()));
          break;
        case Tt.ge.Crosshair:
          qt.inaccuracy = (0, Pt.d)(dt), (0, Vd.b)().crosshairAccuracy(qt.inaccuracy);
          break;
        case Tt.ge.ChargeStage:
          break;
        case Tt.ge.EmoteWheelClose:
          Wt.k.kC("requestEmoteWheelClose");
          break;
        case Tt.ge.BlockMined:
          Wt.k.kC("localBlockMined");
          break;
        default:
          throw new It.b(`UiEvent of no kind: what ${tt}`)
      }
    }
    var Id = bt(39514),
      Td = bt(35462),
      nd = bt(2089),
      od = bt(38250),
      rd = bt(35472),
      Rd = bt(5581);
    const zd = 10,
      ld = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Bd = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      Yd = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function Nd(tt, jt) {
      let bt, dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Kt = () => (bt = (0, nd.n)(bt, jt()), bt);
      return {
        current: Kt,
        watch(jt) {
          const bt = () => {
              jt(Kt())
            },
            Wt = [tt.watch(bt)];
          return null !== dt && Wt.push((0, nd.o)((tt => {
            tt.some(dt) && bt()
          }))), null !== qt && Wt.push(qt(bt)), () => {
            for (const tt of Wt) tt()
          }
        }
      }
    }

    function vd(tt) {
      return tt && {
        name: tt.name,
        amount: tt.amount,
        attributes: tt.attributes
      }
    }
    const Od = new WeakMap;

    function Sd(tt) {
      let jt = Od.get(tt);
      return void 0 === jt && (jt = (0, rd.creativeItemIds)().map((jt => ({
        name: tt.nameOfId(jt),
        amount: tt.isStackableId(jt) ? 1 : null,
        attributes: (0, Id.c)("Gun" === (0, rd.itemTypeOf)(jt) ? {
          type: "Gun",
          clipSize: (0, rd.clipSizeOf)(jt)
        } : void 0)
      }))), Od.set(tt, jt)), jt
    }

    function Md(tt, jt, bt, dt) {
      const qt = jt => (tt.flush(dt), jt),
        Kt = bt => {
          var dt, qt, Kt, Wt, Dt, Qt, Ct;
          const Jt = tt.slot(bt);
          if (!Jt) return null;
          const {
            rootName: Vt,
            metaStr: pt
          } = jt.getMetaInfo(Jt.name);
          return {
            name: Jt.name,
            amount: Jt.amount,
            attributes: Jt.attributes,
            instance: tt.instance(bt),
            displayName: null !== (dt = Jt.attributes.customDisplayName) && void 0 !== dt ? dt : jt.getDisplayName(Vt),
            requiresAmmo: "RequiresAmmo" === pt,
            clipSize: null !== (qt = null !== (Kt = null === (Wt = Jt.attributes.customAttributes) || void 0 === Wt || null === (Dt = Wt.gunStats) || void 0 === Dt ? void 0 : Dt.clipSize) && void 0 !== Kt ? Kt : null === (Qt = jt.getGunStats(Vt)) || void 0 === Qt ? void 0 : Qt.clipSize) && void 0 !== qt ? qt : null === (Ct = Jt.typeObj) || void 0 === Ct ? void 0 : Ct.clipSize
          }
        },
        Dt = function(tt, jt) {
          let bt = null,
            dt = {
              focus: null,
              recipes: [],
              detail: null
            },
            qt = -1;
          const Kt = new Set;
          return {
            read() {
              var Kt, Wt;
              if (null === bt) return null !== dt.focus && (dt = {
                ...dt,
                focus: null
              }), dt;
              if (dt.focus === bt && qt === tt.changes) return dt;
              if (qt = tt.changes, 0 === tt.length) return dt = {
                focus: bt,
                recipes: [],
                detail: null
              }, dt;
              let Dt = 0;
              if (null !== bt.recipe) try {
                Dt = jt.getItemId(bt.recipe.name)
              } catch {}
              const Qt = tt.craftingView(bt.station, Dt, null !== (Kt = null === (Wt = bt.recipe) || void 0 === Wt ? void 0 : Wt.pD) && void 0 !== Kt ? Kt : 0);
              return dt = null === Qt ? {
                focus: bt,
                recipes: [],
                detail: null
              } : function(tt, jt, bt) {
                let dt = Tt.rb.BYTES;
                const qt = [];
                for (let Jt = Tt.rb.recipes(tt, 0); Jt > 0; Jt--) {
                  const bt = Tt.lb.flags(tt, dt),
                    Kt = {
                      name: jt.nameOfId(Tt.lb.item(tt, dt)),
                      pD: Tt.lb.recipe(tt, dt),
                      requires: [],
                      produces: Tt.lb.produces(tt, dt),
                      haveIngredients: 0 !== (bt & Tt.kb.HaveIngredients),
                      listed: 0 !== (bt & Tt.kb.Listed)
                    };
                  let Wt = Tt.lb.requires(tt, dt);
                  for (dt += Tt.lb.BYTES; Wt > 0; Wt--) {
                    const bt = Tt.mb.items(tt, dt);
                    Kt.requires.push({
                      items: sd(tt, dt + Tt.mb.BYTES, bt, jt),
                      amt: Tt.mb.amount(tt, dt)
                    }), dt += Tt.mb.BYTES + 2 * bt
                  }
                  qt.push(Kt)
                }
                const Kt = Tt.rb.flags(tt, 0);
                if (null === bt.recipe || 0 === (Kt & Tt.pb.Detail)) return {
                  focus: bt,
                  recipes: qt,
                  detail: null
                };
                const Wt = {},
                  Dt = {};
                for (let Jt = Tt.rb.ingredients(tt, 0); Jt > 0; Jt--) {
                  const bt = Tt.ib.item(tt, dt),
                    qt = Tt.ib.from(tt, dt),
                    Kt = Tt.ib.amount(tt, dt);
                  dt += Tt.ib.BYTES;
                  const Qt = qt === Tt.F ? null : sd(tt, dt, qt, jt);
                  if (null !== Qt && (dt += 2 * qt), 0 === bt) continue;
                  const Ct = jt.nameOfId(bt);
                  Wt[Ct] = Kt, null !== Qt && (Dt[Ct] = Qt)
                }
                const {
                  name: Qt,
                  pD: Ct
                } = bt.recipe;
                return {
                  focus: bt,
                  recipes: qt,
                  detail: {
                    name: Qt,
                    pD: Ct,
                    craftAllTimes: Tt.rb.craftAllTimes(tt, 0),
                    roomForOne: 0 !== (Kt & Tt.pb.RoomForOne),
                    resultStackable: Boolean(jt.getItemStat(Qt, "stackable")),
                    amounts: Wt,
                    ingredientsCraftedFrom: Dt
                  }
                }
              }(Qt, jt, bt), dt
            },
            setFocus(tt) {
              bt = tt;
              for (const jt of [...Kt]) jt()
            },
            watchFocus: tt => (Kt.add(tt), () => {
              Kt.delete(tt)
            })
          }
        }(tt, jt);
      return {
        states: {
          inventory: Nd(tt, (() => {
            const bt = tt.length;
            if (0 === bt) return ld;
            const dt = [];
            for (let jt = 0; jt < Tt.yd; jt++) dt.push(vd(tt.slot(jt)));
            const qt = tt.slotIcon,
              Kt = dt[tt.selectedSlot];
            0 !== qt && Kt && (dt[tt.selectedSlot] = {
              ...Kt,
              icon: jt.nameOfId(qt)
            });
            const Wt = !0 === jt.getClientOption("creative");
            let Dt = [],
              Qt = null;
            if (bt > Tt.yd) {
              for (let jt = Tt.yd; jt < bt; jt++) Dt.push(vd(tt.slot(jt)));
              Qt = {
                type: null,
                pos: [...tt.Xq],
                numSlots: bt - Tt.yd,
                ironChest: null
              }
            } else Wt && (Dt = Sd(jt));
            return {
              player: dt,
              chestOrCreative: Dt,
              chest: Qt,
              creative: Wt,
              selectedSlot: tt.selectedSlot,
              freeSlots: tt.freeSlots()
            }
          }), (0, nd.l)("creative")),
          hotbar: Nd(tt, (() => {
            if (0 === tt.length) return Bd;
            const jt = [];
            for (let tt = 0; tt < zd; tt++) jt.push(Kt(tt));
            return {
              items: jt,
              ammo: tt.amountOf("Ammo"),
              selectedSlot: tt.selectedSlot
            }
          }), (0, nd.h)("DisplayName", "GunStats")),
          crafting: Nd(tt, Dt.read, null, Dt.watchFocus),
          heldItemAim: Nd(tt, (() => {
            var jt;
            if (!bt()) return Yd;
            const dt = null === (jt = tt.ED()) || void 0 === jt ? void 0 : jt.typeObj,
              qt = "Gun" === (null === dt || void 0 === dt ? void 0 : dt.type);
            return {
              gun: qt,
              aimable: qt || !0 === (null === dt || void 0 === dt ? void 0 : dt.showsAimingUi),
              chargeName: "Chargeable" === (null === dt || void 0 === dt ? void 0 : dt.type) ? dt.name : null
            }
          }), null, (tt => function(tt, jt) {
            let bt = tt();
            return (0, Rd.s)((() => {
              const dt = tt();
              dt !== bt && (bt = dt, jt(dt))
            }))
          }(bt, tt)))
        },
        events: {
          hotbarSlotRequested: (0, nd.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, nd.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, nd.c)("numkeyPressed"),
          inventoryDropRequested: (0, nd.c)("DropInvenItem"),
          chestToggled: (0, nd.c)("chestToggleFromServer"),
          chestRefreshed: (0, nd.c)("chestRefreshedFromServer", cd),
          inventorySynced: (0, nd.c)("syncedInvenFromServer", cd),
          enchantingTableOpened: (0, nd.c)("enchantingTable", (tt => {
            let {
              position: bt,
              WD: dt
            } = tt;
            return {
              position: [...bt],
              blockName: jt.getMetaInfo(dt).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(jt) {
            tt.selectSlot(jt), tt.flush(dt)
          },
          removeInventoryItem(jt) {
            let {
              slot: bt,
              amount: dt,
              drop: Kt
            } = jt;
            return qt(tt.remove(bt, dt, Kt))
          },
          swapInventorySlots(jt) {
            let {
              a: bt,
              b: dt
            } = jt;
            return qt(tt.swap(bt, dt))
          },
          moveInventoryItem(jt) {
            let {
              from: bt,
              to: dt,
              amount: Kt
            } = jt;
            return qt(tt.move(bt, dt, Kt))
          },
          quickMoveInventoryItem(jt) {
            let {
              slot: bt,
              start: dt,
              end: Kt,
              amount: Wt
            } = jt;
            return qt(tt.quickMove(bt, dt, Kt, Wt))
          },
          closeChest() {
            tt.closeChest(), tt.flush(dt), Wt.k.kC("chestClosedByPlayer")
          },
          focusCrafting(tt) {
            Dt.setFocus(tt)
          },
          craftRecipe(jt) {
            let {
              name: bt,
              pD: dt,
              times: Kt
            } = jt;
            return qt(tt.craft(bt, dt, Kt))
          },
          salvageItem(jt) {
            let {
              slot: bt,
              name: dt,
              amount: Kt
            } = jt;
            return qt(tt.salvage(bt, dt, Kt))
          },
          enchantItem(jt) {
            let {
              slot: bt,
              level: dt,
              tablePos: qt
            } = jt;
            tt.enchant(bt, dt, qt)
          }
        },
        queries: {
          enchantingOffer(bt) {
            let {
              slot: dt,
              blockName: qt
            } = bt;
            return function(tt, jt, bt, dt) {
              const qt = tt.slot(bt);
              if (!qt || !jt.getClientOption("canCraft") || !(0, Td.l)(dt) || (0, Td.i)(qt.attributes)) return Hd;
              const Kt = (0, rd.enchantmentPerksOf)(jt.getItemId(qt.name));
              if (0 === Kt.length) return Hd;
              const Wt = [];
              for (let Dt = 0; Dt < od.g; Dt++) {
                const {
                  commonProb: tt,
                  uncommonProb: jt,
                  rareProb: bt,
                  epicProb: qt,
                  legendaryProb: Kt,
                  level: Qt
                } = (0, Td.e)(dt, Dt);
                Wt.push({
                  level: Qt,
                  odds: [tt, jt, bt, qt, Kt].map((tt => 100 * tt))
                })
              }
              return {
                perks: [...Kt],
                options: Wt
              }
            }(tt, jt, dt, qt)
          }
        }
      }
    }
    const Hd = Object.freeze({
      perks: [],
      options: []
    });

    function cd() {
      return null
    }

    function sd(tt, jt, bt, dt) {
      const qt = [];
      for (let Kt = 0; Kt < bt; Kt++) {
        const bt = tt.getUint16(jt + 2 * Kt, !0);
        0 !== bt && qt.push(dt.nameOfId(bt))
      }
      return qt
    }
    class md {
      constructor(tt) {
        this.api = tt, this.positions = new Map, this.targeted = {
          Z6: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          Wn: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(tt) {
        let jt = this.positions.get(tt);
        return jt || (this.api.checkValid(tt) || this.api.isLocal(tt) ? (jt = [NaN, NaN, NaN], this.api.readPosition(tt, jt), this.positions.set(tt, jt), jt) : null)
      }
      Ajt() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [jt, bt] of this.positions) this.api.readPosition(jt, bt) || this.api.checkValid(jt) || this.api.isLocal(jt) || this.positions.delete(jt);
        const tt = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Tt.u.playerFlags(tt, 0) & Tt.Nd.Breaking) && Tt.u.breakingProgress(tt, 0) >= 0, this.isBreaking)
          for (let jt = 0; jt < 3; jt++) this.breaking[jt] = Tt.u.breakingPos(tt, 0, jt)
      }
      refreshTarget() {
        const tt = this.api.apiView,
          jt = Tt.u.targetBlockId(tt, 0);
        if (this.hasTarget = jt !== Tt.kd, this.hasTarget) {
          const bt = this.targeted;
          bt.Z6 = jt;
          for (let jt = 0; jt < 3; jt++) bt.position[jt] = Tt.u.targetBlock(tt, 0, jt), bt.normal[jt] = Tt.u.targetNormal(tt, 0, jt), bt.Wn[jt] = Tt.u.targetAdjacent(tt, 0, jt)
        }
      }
      despawned(tt) {
        const jt = this.positions.get(tt);
        jt && !this.api.isLocal(tt) && (jt.fill(NaN), this.positions.delete(tt))
      }
    }
    var ed = bt(42481),
      Ud = bt(42456),
      Gd = bt(37782),
      xd = bt(37872);
    const hd = 1,
      Zd = 2;
    class Pd {
      constructor() {
        this.game = new xd.f, this.client = new xd.f, this.ED = 0, this.movesFly = null
      }
      setGame(tt) {
        if (null === tt || "object" !== typeof tt) return !1;
        const {
          key: jt,
          value: bt
        } = tt;
        return "string" === typeof jt && (this.game.setBooleanType(jt, Boolean(bt)), !0)
      }
      setClient(tt, jt) {
        this.client.setBooleanType(tt, jt)
      }
      clearGame() {
        this.game = new xd.f, this.movesFly = null
      }
      setMovesFly(tt) {
        this.movesFly = tt
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? hd : 0) | (this.client._getTotalBooleanVal() ? Zd : 0)
      }
      write(tt) {
        const jt = this.perms(),
          {
            movesFly: bt
          } = this;
        if (jt === this.ED && null === bt) return !0;
        let dt = Tt.ac.Keep;
        return null !== bt && (dt = bt ? Tt.ac.On : Tt.ac.Off), !(!tt || !(0, Tt.Ee)(tt, 0, dt, jt, bt ? 1 : 0)) && (this.ED = jt, this.movesFly = null, !0)
      }
    }
    class ud {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = tt, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Dt.e,
          get y() {
            return jt()
          }
        }
      }
      get hasView() {
        const tt = this.api.apiView,
          jt = Tt.u.viewProj;
        return 0 !== jt(tt, 0, 3) || 0 !== jt(tt, 0, 7) || 0 !== jt(tt, 0, 11) || 0 !== jt(tt, 0, 15)
      }
      get cameraPosition() {
        const tt = this.api.apiView,
          {
            eye: jt
          } = this;
        for (let bt = 0; bt < 3; bt++) jt[bt] = Tt.u.eye(tt, 0, bt);
        return jt
      }
      get cameraDirection() {
        const tt = this.api.apiView,
          jt = Tt.u.viewProj,
          bt = jt(tt, 0, 3),
          dt = jt(tt, 0, 7),
          qt = jt(tt, 0, 11),
          Kt = Math.hypot(bt, dt, qt),
          {
            forward: Wt
          } = this;
        return Kt > 0 && (Wt[0] = bt / Kt, Wt[1] = dt / Kt, Wt[2] = qt / Kt), Wt
      }
      get cameraHeading() {
        return Tt.u.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Tt.u.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Tt.u.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Tt.u.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(tt) {
        this.clip(tt);
        const {
          clipX: jt,
          clipY: bt,
          clipW: dt
        } = this;
        if (dt > 0) {
          const tt = jt / dt * 50,
            qt = -bt / dt * 50;
          return Math.abs(tt) <= this.screenBandPct.x && Math.abs(qt) <= this.screenBandPct.y ? {
            x: 50 + tt,
            y: 50 + qt
          } : this.clampToBand(tt, qt)
        }
        const qt = this.cameraPosition,
          Kt = Math.hypot(tt[0] - qt[0], tt[1] - qt[1], tt[2] - qt[2]),
          Wt = this.api.apiView,
          Dt = Tt.u.viewProj,
          Qt = Kt > 0 ? jt / Kt : 0,
          Ct = Kt > 0 ? -bt / Kt : 0,
          Jt = Math.hypot(Dt(Wt, 0, 1), Dt(Wt, 0, 5), Dt(Wt, 0, 9)),
          Vt = Qt / Math.hypot(Dt(Wt, 0, 0), Dt(Wt, 0, 4), Dt(Wt, 0, 8)),
          pt = Ct / Jt,
          It = !(Math.abs(Vt) >= .001 || Math.abs(pt) >= .001);
        return this.clampToBand(Qt, It ? -(Jt || 1) : Ct)
      }
      projectDirectionToScreenPos(tt) {
        if (!this.hasView) return;
        const jt = this.cameraPosition,
          bt = this.along;
        for (let dt = 0; dt < 3; dt++) bt[dt] = jt[dt] + 10 * tt[dt];
        return this.projectWorldPosToScreenPos(bt)
      }
      projectWorldPosToViewport(tt) {
        this.clip(tt);
        const {
          clipX: jt,
          clipY: bt,
          clipW: dt
        } = this;
        return dt > 0 ? {
          x: 50 + jt / dt * 50,
          y: 50 - bt / dt * 50
        } : null
      }
      clip(tt) {
        const jt = this.api.apiView,
          bt = tt[0] - Tt.u.origin(jt, 0, 0),
          dt = tt[1] - Tt.u.origin(jt, 0, 1),
          qt = tt[2] - Tt.u.origin(jt, 0, 2),
          Kt = Tt.u.viewProj;
        this.clipX = Kt(jt, 0, 0) * bt + Kt(jt, 0, 4) * dt + Kt(jt, 0, 8) * qt + Kt(jt, 0, 12), this.clipY = Kt(jt, 0, 1) * bt + Kt(jt, 0, 5) * dt + Kt(jt, 0, 9) * qt + Kt(jt, 0, 13), this.clipW = Kt(jt, 0, 3) * bt + Kt(jt, 0, 7) * dt + Kt(jt, 0, 11) * qt + Kt(jt, 0, 15)
      }
      clampToBand(tt, jt) {
        return (0, Dt.h)(tt, jt, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var gd = bt(5600);
    const Xd = new TextEncoder,
      Ed = new Uint8Array(Tt.R * Tt.N);
    class Fd {
      constructor() {
        this.buttons = [], this.ED = !0
      }
      set(tt) {
        this.buttons = tt, this.ED = !1
      }
      attached() {
        this.ED = 0 === this.buttons.length
      }
      write(tt) {
        if (this.ED) return;
        const jt = new Uint8Array(Tt.R),
          bt = new Uint8Array(Tt.R);
        let dt = 0,
          qt = 0;
        for (const {
            id: Kt,
            keycode: Wt
          }
          of this.buttons) {
          if (dt === Tt.R) break;
          const {
            read: tt,
            written: Dt
          } = Xd.encodeInto(Kt, Ed.subarray(qt, qt + Tt.N));
          if (tt < Kt.length) continue;
          const Qt = gd.g[Wt];
          jt[dt] = "number" === typeof Qt ? Qt : 0, bt[dt] = Dt, dt++, qt += Dt
        }
        this.ED = (0, Tt.oe)(tt, 0, dt, jt, bt, Ed.subarray(0, qt))
      }
    }

    function yd(tt, jt, bt) {
      const dt = Xd.encode(jt);
      return dt.length <= Tt.N && function(tt, jt, bt, dt) {
        return (0, Kb.e)(), (0, Tt.qf)(tt, jt, bt, dt)
      }(tt, 0, bt ? 1 : 0, dt)
    }
    var Ld = bt(40720);
    const kd = new TextDecoder,
      fd = new TextEncoder,
      wd = new Uint8Array(0),
      Ad = [0, 0, 0],
      tq = {
        off: Tt.Qd.Off,
        key: Tt.Qd.Key,
        touch: Tt.Qd.Touch
      };
    class jq {
      constructor(tt) {
        var jt;
        this.options = tt, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new Fd, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Ot.t.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Pd, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.KJ = tt => {
          if ((0, It.f)(tt)) throw tt;
          this.onError(tt)
        }, this.api = tt.api, this.tables = tt.tables, this.onError = null !== (jt = tt.onError) && void 0 !== jt ? jt : tt => {
          console.error("Error in client game callback", tt)
        }, this.renderFrame = new ud(this.api, tt.screenBandY), this.live = new md(this.api), this.chunks = new Jj(this.api.memory, (() => this.api.apiView)), this.items = new sb({
          api: this.api,
          tables: tt.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: tt.beforeOp
        });
        const bt = () => this.stopped() ? null : this.cmd,
          dt = () => this.sessionLive;
        this.entityInfoWatch = new Wd({
          cmd: bt,
          onError: this.onError
        }), this.entityInfo = new Dd({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: dt
        }), this.particles = new kb({
          cmd: bt,
          isSessionLive: dt,
          onError: this.onError
        }), this.clientApi = new Bb({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: tt.tables,
          cmd: bt,
          sendCmd: () => this.sendCmd(),
          isSessionLive: dt,
          beforeWrite: () => {
            var jt;
            if (this.stopped()) return !1;
            const bt = this.generation;
            return !1 !== (null === (jt = tt.beforeWrite) || void 0 === jt ? void 0 : jt.call(tt)) && bt === this.generation
          },
          playerDbId: () => {
            const tt = this.session;
            if (null === tt) throw new Error("No game session has started, so the local player has no DB id");
            return tt.playerDbId
          },
          playSound: tt.playSound,
          preloadSounds: tt.preloadSounds,
          setLocalOptions: tt.setLocalOptions,
          hasPackModel: tt.hasPackModel,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new Lt({
          api: this.api,
          reportError: jt => {
            var bt;
            this.KJ(jt), null === (bt = tt.reportCameraFault) || void 0 === bt || bt.call(tt, jt)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: tt.cameraScreen,
          showFacing: tt.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Md(this.items, this.tables, (() => this.localPlayerAlive()), this.KJ), this.itemSources
      }
      get isSessionLive() {
        return this.sessionLive
      }
      get isCoreRunning() {
        return this.sessionLive && !this.stopped()
      }
      localPlayerAlive() {
        return !this.sessionLive || this.stopped() || !1 !== this.api.isAlive(this.boundId)
      }
      localDeaths() {
        return this.isCoreRunning ? this.api.localDeaths() : null
      }
      clickCodeBlock(tt) {
        const jt = this.sessionLive ? this.sendCmd() : null;
        return null !== jt && (bt = jt, dt = 0, qt = tt[0], Kt = tt[1], Wt = tt[2], (0, Kb.e)(), (0, Tt.se)(bt, dt, qt, Kt, Wt));
        var bt, dt, qt, Kt, Wt
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(tt) {
        const jt = this.liveCmd();
        return null === jt ? (this.pendingZoom = tt, !1) : (this.pendingZoom = null, (0, Tt.eg)(jt, 0, tt, 1))
      }
      jU(tt) {
        const jt = this.stopped() ? null : this.cmd;
        return null !== jt && (0, Tt.ag)(jt, 0, tt ? 1 : 0)
      }
      respawn() {
        const tt = this.sessionLive ? this.sendCmd() : null;
        return null !== tt && (jt = tt, bt = 0, (0, Kb.e)(), (0, Tt.Bf)(jt, bt));
        var jt, bt
      }
      bindCustomButtonKeys(tt) {
        this.customButtons.set(tt)
      }
      pressCustomButton(tt, jt) {
        const bt = this.sessionLive ? this.sendCmd() : null;
        return null !== bt && yd(bt, tt, jt)
      }
      padMove(tt, jt, bt, dt, qt, Kt) {
        const Wt = this.liveCmd();
        return null !== Wt && (0, Tt.cf)(Wt, 0, tt, jt, bt, dt, qt, Kt)
      }
      thirdPersonFor(tt) {
        const jt = this.liveCmd();
        return null !== jt && (0, Tt.jg)(jt, 0, null !== tt && void 0 !== tt ? tt : 1 / 0)
      }
      send(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dt = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== dt && Wb(dt, bt ? pt.Ad : 0, tt, (0, Zt.f)(jt))
      }
      socketAttached(tt) {
        this.openSocket = tt, this.socketLeftSinceAttach = !1
      }
      socketDetached(tt) {
        this.openSocket === tt && (this.openSocket = 0)
      }
      socketLeft() {
        this.openSocket = 0, this.socketLeftSinceAttach = !0
      }
      sendCmd() {
        return this.socketLeftSinceAttach || this.stopped() ? null : this.cmd
      }
      liveCmd() {
        return this.isCoreRunning ? this.cmd : null
      }
      attach(tt) {
        const jt = () => tt.isStopped;
        this.stopped = jt, this.cmd = tt.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const bt = this.api.apiView;
        this.overflowGen = Tt.u.eventOverflowGen(bt, 0), this.resyncOwed = 0 !== Tt.u.eventOverflowMask(bt, 0), tt.setGameHost(this), tt.setEventWalker((tt => {
          this.api.walk(tt, this, jt)
        }))
      }
      watchPromptPick(tt) {
        this.promptWatch = tt, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : bq(Tt.u.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Tt.Dc.None : Tt.u.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Tt.u.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === tt || tt >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, tt, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(tt) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(tt)
      }
      netEvent(tt) {
        "connection" === tt.type ? tt.phase === pt.M.Activated && tt.conn !== this.activeConn && tt.conn > this.closedThrough ? (this.endSession(), this.activeConn = tt.conn, this.endGameGrants(), this.dropGameCamera()) : tt.phase !== pt.M.Left && tt.phase !== pt.M.Closed || tt.conn !== this.activeConn ? tt.phase === pt.M.Resumed && 0 !== this.activeConn && tt.conn > this.closedThrough && (this.activeConn = tt.conn) : this.closeGame() : tt.conn === this.activeConn && 0 !== tt.conn && (tt.VW === Ud.y ? this.gunHit(tt.payload) : tt.VW === Qd.kc.EditItemCraftingRecipes || tt.VW === Ud.U ? this.items.touch() : (this.serverOptions(tt), this.gameMessage(tt)));
        const jt = this.options.onNetEvent;
        jt && this.guard((() => {
          jt(tt)
        }))
      }
      serverOptions(tt) {
        const jt = this.options.serverOptions,
          bt = jt ? this.decoded(Cd, tt) : null;
        if (jt && bt) {
          this.guard((() => {
            jt.applyNewClientOptions(bt)
          }));
          const tt = bt.holdThirdPerson;
          void 0 !== tt && (this.thirdPersonWanted = tt, this.writeOwedThirdPerson())
        }
      }
      gameMessage(tt) {
        let jt = null;
        try {
          jt = function(tt) {
            if ("message" !== tt.type || tt.VW !== Qd.kc.GameCodeMessage || tt.payloadKind !== pt.xc.Msgpack) return null;
            const jt = (0, Zt.b)(tt.payload);
            if (null === jt || "object" !== typeof jt || "string" !== typeof jt.messageType) throw new Error("GameCodeMessage without a messageType");
            return jt
          }(tt)
        } catch (bt) {
          this.sessionLive && this.onError(bt)
        }
        if (jt) {
          const {
            messageType: tt,
            data: bt
          } = jt;
          if ((0, ct.e)(tt)) return void this.guard((() => {
            (0, ct.d)(tt, bt)
          }));
          "freeCamPerms" === tt && this.freeCam.setGame(bt) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (jt => {
            jt.onReceivedMessageFromServer(tt, bt)
          }))
        }
      }
      decoded(tt, jt) {
        try {
          return tt(jt)
        } catch (bt) {
          return this.onError(bt), null
        }
      }
      setClientFreeCameraGrant(tt, jt) {
        this.freeCam.setClient(tt, jt), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(tt) {
        this.freeCam.setMovesFly(tt), this.writeFreeCam()
      }
      setBlockHighlight(tt) {
        this.highlight = tt, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const tt = this.thirdPersonWanted;
        tt !== this.thirdPersonHeld && this.thirdPersonFor(tt ? void 0 : 0) && (this.thirdPersonHeld = tt)
      }
      writeOwedHighlight() {
        const tt = this.liveCmd();
        if (null === tt || !this.highlightOwed) return;
        const jt = this.highlight;
        this.highlightOwed = null === jt ? !(0, Tt.Oe)(tt, 0, Ad, Ad, 0) : !(0, Tt.Oe)(tt, 0, jt.pos, jt.normal, 1)
      }
      localPlayerBound(tt) {
        var jt, bt;
        if (0 === this.activeConn || this.sessionLive && tt === this.boundId) return;
        const dt = this.sessionLive;
        let qt, Kt, Wt, Dt;
        this.endSession(), dt && this.restartGameCamera();
        try {
          var Qt;
          this.session = null;
          const tt = this.options.sessionInfo(this.activeConn);
          if (this.session = tt, !tt) return;
          qt = tt.gameNameWithVariation, Kt = null !== (Qt = (0, St.Tb)(qt)) && void 0 !== Qt ? Qt : void 0, Wt = (0, Mt.r)(tt.lobbyName), Dt = (0, Mt.F)(tt.lobbyName)
        } catch (it) {
          return void this.onError(it)
        }
        const Ct = {
          localPlayerId: String(tt)
        };
        let Jt = {},
          Vt = [];
        try {
          var pt, It;
          Jt = null !== (pt = null === (It = this.options.gameFactory((0, St._b)(qt))) || void 0 === It ? void 0 : It(Dt, Wt, Kt, Ct)) && void 0 !== pt ? pt : {}
        } catch (it) {
          this.KJ(it)
        }
        try {
          var Tt, nt;
          Vt = (0, Ht.b)(null === (Tt = (nt = this.options).defaultPlugins) || void 0 === Tt ? void 0 : Tt.call(nt, Dt, Wt, Kt, Ct), Jt.plugins)
        } catch (it) {
          this.KJ(it)
        }
        const ot = [Jt, ...Vt];
        this.owners = ot, this.tickers = ot.filter((tt => void 0 !== tt.BJ)), this.renderers = ot.filter((tt => void 0 !== tt.onAfterRender)), this.receivers = ot.filter((tt => void 0 !== tt.onReceivedMessageFromServer)), this.writeAltVeto(ot), this.writeHooks(ot), this.writePublicLobby(Dt), this.writeLocalDbId(null !== (jt = null === (bt = this.session) || void 0 === bt ? void 0 : bt.playerDbId) && void 0 !== jt ? jt : null), this.boundId = tt, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(ot, (tt => {
          var jt;
          null === (jt = tt.onCreate) || void 0 === jt || jt.call(tt, this.clientApi)
        }));
        const rt = this.generation;
        setTimeout((() => {
          rt === this.generation && !0 === this.tables.getClientOption("creative") && Sd(this.tables)
        }), 0)
      }
      chunkSlot(tt, jt, bt, dt, qt, Kt) {
        this.chunks.apply(tt, jt, bt, dt, qt, Kt)
      }
      entityAdded(tt) {
        var jt;
        this.entityInfo.stale(tt), null === (jt = this.options.replayEntities) || void 0 === jt || jt.entityAdded(tt)
      }
      entityInfoChanged(tt) {
        var jt;
        this.entityInfo.stale(tt), null === (jt = this.options.replayEntities) || void 0 === jt || jt.entityInfoChanged(tt)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const tt = performance.now();
          this.round(this.tickers, dq), (0, Rd.d)(performance.now() - tt)
        }
      }
      afterWalk(tt) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const jt = this.options.replayEntities;
        jt && this.guard((() => {
          this.entityInfoWatch.want(Kd, jt.wantsWatch), jt.flush(this.entityInfoWatch.on)
        }));
        const bt = this.api.apiView,
          dt = Tt.u.frameMs(bt, 0);
        Gd.r.frame(dt, Tt.u.heading(bt, 0), Tt.u.pitch(bt, 0), Gd.l[tt]);
        const qt = (0, Rd.i)(tt, dt);
        if (null !== qt) {
          const tt = this.renderFrame;
          this.guard((() => {
            (0, Vd.b)().turnDamageIndicators(tt.cameraHeading), (0, Vd.b)().turnSoundCues(tt.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(qt)
          })), this.round(this.renderers, (jt => {
            jt.onAfterRender(qt, tt)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== qt)
        } catch (Wt) {
          this.KJ(Wt)
        }
        this.showZoom(), this.items.flush(this.KJ), this.writePromptWatch(), this.writeCustomButtons();
        const Kt = this.ticks;
        this.ticks = 0, (0, Rd.h)(Kt, tt, qt, this.KJ)
      }
      entityRemoved(tt) {
        this.live.despawned(tt), this.entityInfo.removed(tt)
      }
      ackEventOverflow() {
        const tt = this.api.apiView,
          jt = Tt.u.eventOverflowGen(tt, 0),
          bt = jt - this.overflowGen >>> 0;
        if (0 === bt && !this.resyncOwed) return;
        this.overflowGen = jt;
        const dt = Tt.u.eventOverflowMask(tt, 0),
          qt = this.cmd;
        0 === dt || null === qt || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Tt.Ae)(qt, 0, dt);
        const Kt = this.options.onEventOverflow;
        0 !== bt && Kt && this.guard((() => {
          Kt(dt, bt)
        }))
      }
      gameCall(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        if (tt === Tt.qc.Director) try {
          return this.scriptedCamera.call(jt, bt, dt, qt, Kt, Wt)
        } catch (Ct) {
          return this.KJ(Ct), Tt.sb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return tt === Tt.qc.AltVeto ? Tt.k.Allow : 0;
        try {
          return this.callGames(tt, jt, bt, dt, qt, Kt, Wt, Dt)
        } catch (Ct) {
          throw (0, It.f)(Ct) && (this.fault = Ct), Ct
        }
      }
      takeFault() {
        const tt = this.fault;
        return this.fault = void 0, tt
      }
      callGames(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: Qt
        } = this.options, Ct = String(this.boundId);
        switch (tt) {
          case Tt.qc.AltVeto:
          case Tt.qc.AltAction: {
            const Dt = 0 !== Wt,
              [Jt, Vt, pt] = Dt ? [jt, bt, dt] : [void 0, void 0, void 0],
              It = Dt ? Qt.nameOfId(qt) : "Air",
              nt = bq(Kt);
            if (tt === Tt.qc.AltAction) return this.first((tt => {
              var jt;
              return null === (jt = tt.onPlayerAltAction) || void 0 === jt ? void 0 : jt.call(tt, Ct, Jt, Vt, pt, It, nt)
            })), 0;
            const ot = this.first((tt => {
              var jt;
              return null === (jt = tt.onPlayerAttemptAltAction) || void 0 === jt ? void 0 : jt.call(tt, Ct, Jt, Vt, pt, It, nt)
            }));
            return "preventAction" === ot ? Tt.k.Prevent : "preventPlacement" === ot ? Tt.k.PreventPlacement : Tt.k.Allow
          }
          case Tt.qc.Click: {
            const tt = Dt,
              Jt = 0 !== (tt & Tt.ab.Alt),
              Vt = 0 !== (tt & Tt.ab.HasPos),
              pt = Vt ? Qt.nameOfId(qt) : "Air",
              [It, nt, ot] = Vt ? [jt, bt, dt] : [null, null, null],
              rt = bq(Kt),
              it = 0 !== (tt & Tt.ab.Up),
              Rt = bq(Wt);
            if (0 === (tt & Tt.ab.AttackOnly) && this.first((tt => {
                var jt, bt;
                return it ? null === (jt = tt.onPlayerClickUp) || void 0 === jt ? void 0 : jt.call(tt, Ct, Jt, It, nt, ot, pt, rt) : null === (bt = tt.onPlayerClick) || void 0 === bt ? void 0 : bt.call(tt, Ct, Jt, It, nt, ot, pt, rt)
              })), !it && !Jt && null !== Rt) {
              const tt = this.clientApi.getPositionView(Rt),
                jt = tt ? [tt[0], tt[1], tt[2]] : [0, 0, 0];
              this.first((tt => {
                var bt;
                return null === (bt = tt.onPlayerAttackEntity) || void 0 === bt ? void 0 : bt.call(tt, Ct, Rt, jt)
              }))
            }
            return 0
          }
          case Tt.qc.ChangeBlock: {
            const tt = Qt.nameOfId(qt),
              Wt = Qt.nameOfId(Kt);
            return this.first((qt => {
              var Kt;
              return null === (Kt = qt.onPlayerChangeBlock) || void 0 === Kt ? void 0 : Kt.call(qt, Ct, jt, bt, dt, tt, Wt)
            })), 0
          }
          case Tt.qc.DropItem: {
            const tt = Qt.nameOfId(jt);
            return this.first((jt => {
              var qt;
              return null === (qt = jt.onPlayerDropItem) || void 0 === qt ? void 0 : qt.call(jt, Ct, tt, bt, dt)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${tt}`)), 0
        }
      }
      changeBlockFail(tt, jt, bt, dt, qt, Kt, Wt) {
        const Dt = qt === Tt.cd ? null : kd.decode(this.api.eventBytes(Kt, Math.min(qt, Wt)));
        this.failures.push({
          oj: [tt, jt, bt],
          rj: dt,
          ij: Dt
        })
      }
      changeBlockFailEnd() {
        const tt = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (jt => {
          var bt;
          null === (bt = jt.onChangeBlockFail) || void 0 === bt || bt.call(jt, tt)
        })), this.kC("blockChangeRefused", null), this.kC("EditBoard", {
          pos: null
        }), this.kC("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(tt, jt, bt, dt, qt, Kt) {
        tt === Tt.Hc.ChestOpened ? this.items.chestOpened(bt, dt, qt) : tt !== Tt.Hc.Synced && tt !== Tt.Hc.ChestClosed && tt !== Tt.Hc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(tt, jt, bt, dt) {
            switch (tt) {
              case Tt.Hc.Synced:
                Wt.k.kC("syncedInvenFromServer");
                break;
              case Tt.Hc.ChestOpened:
              case Tt.Hc.ChestClosed:
                Wt.k.kC("chestToggleFromServer", tt === Tt.Hc.ChestOpened, !0);
                break;
              case Tt.Hc.ChestRefreshed:
                Wt.k.kC("chestRefreshedFromServer");
                break;
              case Tt.Hc.EnchantingTable:
                Wt.k.kC("enchantingTable", {
                  WD: dt,
                  position: bt
                });
                break;
              case Tt.Hc.HotbarRequest:
                Wt.k.kC("setSelectedInventorySlotI", jt, !0);
                break;
              case Tt.Hc.Scrolled:
                Wt.k.kC("ScrollInventorySlot", jt);
                break;
              case Tt.Hc.NumberKey:
                Wt.k.kC("numkeyPressed", jt + 1);
                break;
              case Tt.Hc.DropRequested:
                Wt.k.kC("DropInvenItem", 0 !== jt);
                break;
              default:
                throw new It.b(`InventoryEvent of no kind: what ${tt}`)
            }
          }(tt, jt, [bt, dt, qt], Kt)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(tt, jt, bt, dt) {
        this.kC("shotPlayer", {
          playerId: String(tt),
          damage: jt,
          wasCrit: 0 !== dt,
          distance: bt
        })
      }
      localHurt(tt, jt) {
        this.kC("closeShopOnDamaged", null), this.guard((() => {
          Wt.k.kC("damagedByOtherPlayer", {
            Yq: null,
            direction: Number.isNaN(jt) ? null : jt,
            xq: tt
          })
        }))
      }
      attackHit(tt, jt, bt, dt, qt) {
        this.guard((() => {
          Wt.k.kC("yourAttackHit", {
            Uj: dt,
            screenPos: this.renderFrame.projectDirectionToScreenPos([tt, jt, bt]),
            hitSelf: qt
          })
        }))
      }
      physicsType(tt) {
        this.localPhysicsType = tt, this.kC("PlayerPhysicsTypeUpdate", tt)
      }
      vehicleEffect(tt, jt, bt, dt, qt) {
        this.guard((() => {
          tt === pt.Pd.UPDATE ? (0, mt.k)(jt, {
            icon: bt,
            level: dt,
            displayName: null,
            durationMs: qt
          }) : st.e.remove(jt)
        }))
      }
      zoomChanged(tt) {
        this.zoom = tt, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.kC("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.kC("showBottomMessage", Ld.c)
      }
      showZoom() {
        const tt = this.scriptedCamera.holdsView();
        !this.zoomUnshown || tt && this.zoomHeld || (this.zoomUnshown = !1, this.kC("cameraZoomSet", this.zoom)), this.zoomHeld = tt
      }
      gunHit(tt) {
        this.guard((() => {
          const {
            Yq: jt,
            Nq: bt
          } = (0, ed.c)(Ud.y, tt);
          Wt.k.kC("damagedByOtherPlayer", {
            Yq: jt,
            direction: bt
          })
        }))
      }
      uiEvent(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        this.guard((() => {
          pd(tt, jt, [bt, dt, qt], Kt, this.items, this.options.tables, (() => kd.decode(this.api.eventBytes(Wt, Dt))))
        }))
      }
      writeAltVeto(tt) {
        const jt = this.cmd;
        if (!jt) return;
        let bt;
        try {
          bt = function(tt, jt) {
            const bt = new Set;
            let dt = !1;
            for (const qt of tt)
              if (qt.onPlayerAttemptAltAction) {
                if (dt = !0, !qt.altVetoBlocks) return {
                  mode: Tt.he.All,
                  roots: []
                };
                for (const tt of qt.altVetoBlocks) bt.add(jt.getMetaInfo(tt).rootId)
              } return dt ? bt.size > Tt.Uc ? {
              mode: Tt.he.All,
              roots: []
            } : {
              mode: Tt.he.Filter,
              roots: [...bt]
            } : {
              mode: Tt.he.Off,
              roots: []
            }
          }(tt, this.options.tables)
        } catch (qt) {
          this.onError(qt), bt = {
            mode: Tt.he.All,
            roots: []
          }
        }
        if (bt.mode === Tt.he.Off && !this.vetoSet) return;
        const dt = new Uint8Array(new Uint32Array(bt.roots).buffer);
        (0, Tt.Lf)(jt, 0, bt.mode, bt.roots.length, dt) ? this.vetoSet = bt.mode !== Tt.he.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(tt) {
        const jt = this.cmd;
        if (!jt) return;
        const bt = function(tt) {
          let jt = 0;
          for (const bt of tt) bt.onPlayerAltAction && (jt |= 1 << Tt.qc.AltAction), (bt.onPlayerClick || bt.onPlayerClickUp || bt.onPlayerAttackEntity) && (jt |= 1 << Tt.qc.Click), bt.onPlayerChangeBlock && (jt |= 1 << Tt.qc.ChangeBlock), bt.onPlayerDropItem && (jt |= 1 << Tt.qc.DropItem);
          return jt
        }(tt);
        (0 !== bt || this.hooksSet) && ((0, Tt.Tf)(jt, 0, bt) ? this.hooksSet = 0 !== bt : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const tt = this.cmd;
        tt && !this.stopped() && this.customButtons.write(tt)
      }
      writePromptWatch() {
        const tt = this.cmd,
          jt = this.promptWatch;
        jt !== this.promptWatchSent && tt && !this.stopped() && (0, Tt.ng)(tt, 0, tq[jt]) && (this.promptWatchSent = jt)
      }
      writePublicLobby(tt) {
        const jt = this.cmd;
        jt && tt !== this.writtenPublicLobby && ((0, Tt.dg)(jt, 0, tt ? 1 : 0) ? this.writtenPublicLobby = tt : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(tt) {
        const jt = this.cmd;
        jt && ((0, Tt.Wf)(jt, 0, null === tt ? 0 : 1, null === tt ? wd : fd.encode(tt)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(tt) {
        const jt = this.generation;
        for (const dt of this.owners) {
          if (jt !== this.generation) break;
          try {
            const jt = tt(dt);
            if (void 0 !== jt) return jt
          } catch (bt) {
            this.KJ(bt)
          }
        }
      }
      kC(tt, jt) {
        this.guard((() => {
          Wt.k.kC(tt, jt)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (tt) {
          this.KJ(tt)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (tt) {
          this.KJ(tt)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = Ot.t.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const tt = this.owners;
        let jt;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (dt) {
          jt = dt
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (dt) {
          jt ??= dt
        }
        this.round(tt, qq, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (dt) {
          jt ??= dt
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (dt) {
          jt ??= dt
        }
        const bt = this.options.onSessionEnd;
        if (bt) try {
          bt()
        } catch (dt) {
          this.onError(dt)
        }
        void 0 !== jt && this.KJ(jt)
      }
      round(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dt = this.generation;
        for (const Kt of tt) {
          if (dt !== this.generation) break;
          try {
            jt(Kt)
          } catch (qt) {
            bt ? this.onError(qt) : this.KJ(qt)
          }
        }
      }
      guard(tt) {
        try {
          tt()
        } catch (jt) {
          this.KJ(jt)
        }
      }
    }

    function bq(tt) {
      return tt === Tt.gd ? null : String(tt)
    }

    function dq(tt) {
      tt.BJ(pt.Jd)
    }

    function qq(tt) {
      var jt;
      null === (jt = tt.onClose) || void 0 === jt || jt.call(tt)
    }

    function Kq(tt, jt) {
      tt.watch((() => {
        const bt = function(tt) {
          const jt = [],
            bt = Math.min(zd, tt.length);
          for (let qt = 0; qt < bt; qt++) {
            var dt;
            const bt = null === (dt = tt.slot(qt)) || void 0 === dt ? void 0 : dt.typeObj,
              Kt = bt ? (0, rd.gunTypeOf)(bt.id) : void 0;
            void 0 !== Kt && jt.push(Yj[Kt])
          }
          return jt
        }(tt);
        bt.length > 0 && (jt.preload(bt.flatMap((tt => xj(tt)))), jt.preload(xj(Nj)))
      }))
    }
    var Wq = bt(37829),
      Dq = bt(5645),
      aq = bt(37816),
      Qq = bt(37851);

    function Cq(tt) {
      const jt = (0, Wq.countDecodesAs)(new Dq.Howl({
          src: [...(0, aq.p)(tt).src],
          pool: 15,
          preload: !1
        }), "sound"),
        bt = jt.load.bind(jt);
      return jt.load = () => (jt._preload = !0, (0, Qq.f)(tt), bt()), jt
    }

    function Jq(tt, jt, bt) {
      const dt = tt.listener;
      if (dt.positionX) Vq(dt.positionX, jt, bt, 0), Vq(dt.positionY, jt, bt, 1), Vq(dt.positionZ, jt, bt, 2), Vq(dt.forwardX, jt, bt, 3), Vq(dt.forwardY, jt, bt, 4), Vq(dt.forwardZ, jt, bt, 5), Vq(dt.upX, jt, bt, 6), Vq(dt.upY, jt, bt, 7), Vq(dt.upZ, jt, bt, 8);
      else {
        let tt = !1;
        for (let dt = 0; dt < 9; dt++) tt ||= jt[dt] !== bt[dt];
        tt && (dt.setPosition(jt[0], jt[1], jt[2]), dt.setOrientation(jt[3], jt[4], jt[5], jt[6], jt[7], jt[8]), bt.set(jt))
      }
    }

    function Vq(tt, jt, bt, dt) {
      jt[dt] !== bt[dt] && (tt.value = jt[dt], bt[dt] = jt[dt])
    }
    class pq {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(tt) {
        this.pose.set(tt);
        const jt = Dq.Howler.ctx;
        return !!jt && (jt !== this.watchedCtx && (this.watchedCtx = jt, this.written.fill(Number.NaN), jt.addEventListener("statechange", (() => {
          "running" === jt.state && Jq(jt, this.pose, this.written)
        }))), "running" === jt.state && Jq(jt, tt, this.written), !0)
      }
    }
    var Iq = bt(38111),
      Tq = bt(40703);
    let nq = null,
      oq = null;

    function rq() {
      return null === nq && (nq = document.createElement("div"), nq.className = "WasmCameraLayer", nq.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(nq)), nq
    }

    function iq() {
      return oq ??= new Tq.d(new Iq.i(rq)), oq
    }

    function Rq() {
      var tt;
      null === (tt = oq) || void 0 === tt || tt.clear(), zq(null)
    }

    function zq(tt) {
      dt.e.get("scriptedCameraFacing") !== tt && dt.e.set({
        scriptedCameraFacing: tt
      })
    }
    var lq = bt(5847),
      Bq = bt(5798),
      Yq = bt(40732),
      Nq = bt(42869),
      vq = bt(4507);
    const Oq = Object.entries(Tt.mc).reduce(((tt, jt) => {
      let [bt, dt] = jt;
      return tt[dt] = bt, tt
    }), []);

    function Sq(tt, jt) {
      var bt;
      return 0 !== ((null !== (bt = tt.itemFlags[jt]) && void 0 !== bt ? bt : 0) & Tt.Lc.Stackable)
    }
    const Mq = /^(0|[1-9][0-9]*)$/,
      Hq = {
        displayName: (tt, jt) => (0, rd.displayNameOf)(jt),
        description: (tt, jt) => (0, rd.descriptionOf)(jt),
        type: (tt, jt) => (0, rd.itemTypeOf)(jt),
        clipSize: (tt, jt) => (0, rd.clipSizeOf)(jt),
        armourReduction: (tt, jt) => (0, rd.armourReductionOf)(jt),
        scopeType: (tt, jt) => (0, rd.scopeTypeOf)(jt),
        stackable: Sq,
        harvestType: (tt, jt) => Oq[tt.blockHarvestTypes[jt]],
        harvestLevel: (tt, jt) => {
          const bt = tt.blockHarvestLevels[jt];
          return bt === Tt.Pc ? void 0 : bt
        },
        harvests: (tt, jt) => {
          var bt;
          const dt = null !== (bt = tt.itemHarvests[jt]) && void 0 !== bt ? bt : 0;
          return 0 !== dt ? Oq[dt] : void 0 === (0, rd.harvestsNullLevelOf)(jt) ? void 0 : null
        },
        level: (tt, jt) => {
          var bt, dt;
          const qt = null !== (bt = tt.itemLevels[jt]) && void 0 !== bt ? bt : Tt.Pc;
          return qt !== Tt.Pc ? qt : null !== (dt = (0, rd.harvestsNullLevelOf)(jt)) && void 0 !== dt ? dt : void 0
        }
      };

    function cq(tt, jt, bt) {
      return mq(new Uint8Array(Math.floor(tt.length / jt)), tt, jt, bt)
    }

    function sq(tt, jt, bt) {
      return mq(new Uint16Array(Math.floor(tt.length / jt)), tt, jt, bt)
    }

    function mq(tt, jt, bt, dt) {
      const qt = new DataView(jt.buffer, jt.byteOffset, jt.byteLength);
      for (let Kt = 0; Kt < tt.length; Kt++) tt[Kt] = dt(qt, Kt * bt);
      return tt
    }
    class eq {
      constructor(tt, jt) {
        this.options = jt, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = tt => {
          const jt = this.idOf(tt);
          if (void 0 === jt) throw new Error(`No item is named ${tt}, an item's root`);
          return jt
        };
        const bt = jt => {
            const bt = jt();
            return new Uint8Array(tt.memory().buffer, tt.scratch(), bt).slice()
          },
          dt = (new TextDecoder).decode(bt((() => tt.queries.itemNames()))).split("\n"),
          qt = bt((() => tt.queries.blockProps())),
          Kt = bt((() => tt.queries.itemProps()));
        this.props = {
          blockFlags: cq(qt, Tt.A.BYTES, Tt.A.flags),
          blockHarvestTypes: cq(qt, Tt.A.BYTES, Tt.A.harvestType),
          blockHarvestLevels: cq(qt, Tt.A.BYTES, Tt.A.harvestLevel),
          blockAttachedTops: sq(qt, Tt.A.BYTES, Tt.A.attachedTop),
          itemFlags: cq(Kt, Tt.Mc.BYTES, Tt.Mc.flags),
          itemHarvests: cq(Kt, Tt.Mc.BYTES, Tt.Mc.harvests),
          itemLevels: cq(Kt, Tt.Mc.BYTES, Tt.Mc.level)
        }, (0, vq.h)(Object.freeze(dt)), (0, Nq.e)()
      }
      idOf(tt) {
        if ("number" === typeof tt) return void 0 === (0, vq.c)(tt) ? void 0 : tt;
        const jt = (0, vq.b)(tt);
        return void 0 === jt && Mq.test(tt) ? void 0 === (0, vq.c)(+tt) ? void 0 : +tt : jt
      }
      getMetaInfo(tt) {
        if (!tt || tt === lq.e) return lq.g;
        const jt = this.idOf(tt);
        if (void 0 === jt) throw new Error(`Item ${tt} not found in registry`);
        return this.metaOf(jt)
      }
      blockRootId(tt) {
        return 0 !== tt && void 0 !== (0, vq.c)(tt) ? this.metaOf(tt).rootId : tt
      }
      metaOf(tt) {
        return this.metas[tt] ??= (0, Bq.m)((0, vq.c)(tt), tt, this.rootIdOf, (0, rd.rootMetaDescOf)(tt))
      }
      getItemId(tt) {
        if (!tt || tt === lq.e) return 0;
        const jt = this.idOf(tt);
        if (void 0 === jt) throw new Error(`Invalid block name. You sent ${tt}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return jt
      }
      getItemName(tt) {
        if (!tt || tt === lq.e) return lq.e;
        const jt = this.idOf(tt);
        if (void 0 === jt) throw new Error(`Item ${tt} not found in registry`);
        return (0, vq.c)(jt)
      }
      blockNameToBlockId(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (tt === lq.e) return 0;
        let bt = this.idOf(tt);
        if (void 0 === bt || !this.isBlockId(bt)) {
          const jt = tt.indexOf("|"),
            dt = jt > 0 ? (0, vq.b)(tt.slice(0, jt)) : void 0;
          bt = void 0 !== dt && this.isBlockId(dt) && (0, rd.rootMetaDescOf)(dt) === tt ? dt : void 0
        }
        if (void 0 !== bt) return bt;
        if (!jt) throw new Error(`Invalid block name. You sent ${tt}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(tt) {
        return tt > 0 && tt < this.props.blockFlags.length
      }
      nameOfId(tt) {
        return 0 !== tt && (0, vq.c)(tt) || lq.e
      }
      itemType(tt) {
        const jt = tt ? this.idOf(tt) : void 0;
        if (!jt) return null;
        let bt = this.types.get(jt);
        return void 0 === bt && (bt = Object.freeze({
          id: jt,
          name: (0, vq.c)(jt),
          meta: this.getMetaInfo(jt),
          stackable: Sq(this.props, jt),
          type: (0, rd.itemTypeNameOf)(jt),
          clipSize: (0, rd.clipSizeOf)(jt),
          scopeType: (0, rd.scopeTypeOf)(jt),
          showsAimingUi: (0, rd.showsAimingUi)(jt)
        }), this.types.set(jt, bt)), bt
      }
      getItemStat(tt, jt) {
        if (Yq.c.has(jt)) {
          const bt = "minChargeStateToUse" === jt ? this.getMetaInfo(tt).rootName : this.getItemName(tt),
            dt = this.options.get((0, Yq.d)(bt, jt));
          if (null !== dt && void 0 !== dt) return dt
        }
        return this.defaultStat(tt, jt, this.statOf(jt))
      }
      getDisplayName(tt) {
        return this.getItemStat(tt, "displayName")
      }
      getDefaultItemStat(tt, jt) {
        return this.defaultStat(tt, jt, this.statOf(jt))
      }
      statOf(tt) {
        const jt = Hq[tt];
        return void 0 === jt && function(tt, jt) {
          throw new Error(`ClientApi.${tt} is not available yet in the wasm client (${jt})`)
        }(`getItemStat("${tt}")`, `a table of the stat: the wasm client answers ${Object.keys(Hq).join(", ")}`), jt
      }
      defaultStat(tt, jt, bt) {
        const dt = this.idOf(tt),
          qt = void 0 === dt ? void 0 : bt(this.props, dt);
        return null !== qt && void 0 !== qt || "displayName" !== jt ? qt : this.getItemName(tt)
      }
      getClientOption(tt) {
        return this.options.get(tt)
      }
      getGunStats(tt) {
        return this.getClientOption(`${tt}GunStats`)
      }
      watchClientOption(tt, jt) {
        return this.options.subscribe(tt, jt)
      }
      isSolidBlockId(tt) {
        var jt;
        return 0 !== ((null !== (jt = this.props.blockFlags[tt]) && void 0 !== jt ? jt : 0) & Tt.x.Solid)
      }
      isStackableId(tt) {
        return Sq(this.props, tt)
      }
      isFluidBlockId(tt) {
        var jt;
        return 0 !== ((null !== (jt = this.props.blockFlags[tt]) && void 0 !== jt ? jt : 0) & Tt.x.Fluid)
      }
      canPlaceOverBlockId(tt) {
        var jt;
        return 0 !== ((null !== (jt = this.props.blockFlags[tt]) && void 0 !== jt ? jt : 0) & Tt.x.PlaceOver)
      }
      attachedTopOf(tt) {
        var jt;
        return null !== (jt = this.props.blockAttachedTops[tt]) && void 0 !== jt ? jt : 0
      }
      isDroplessBlockId(tt) {
        return (0, rd.dropsNothing)(tt)
      }
    }

    function Uq(tt, jt) {
      const bt = new Map;
      return (dt, qt) => {
        const Kt = jt.idOf(dt),
          Wt = void 0 === Kt ? null : (dt => {
            let qt = bt.get(dt);
            if (void 0 === qt) {
              const Kt = tt.queries.salvageRecipe(dt),
                Wt = new DataView(tt.memory().buffer, tt.scratch(), Kt),
                Dt = [];
              for (let tt = 0; tt + Tt.Wd.BYTES <= Kt; tt += Tt.Wd.BYTES) Dt.push(Object.freeze({
                item: jt.nameOfId(Tt.Wd.item(Wt, tt)),
                amt: Tt.Wd.amount(Wt, tt)
              }));
              qt = 0 === Dt.length ? null : Object.freeze(Dt), bt.set(dt, qt)
            }
            return qt
          })(Kt);
        if (null === Wt || void 0 === qt) return Wt;
        const Dt = qt <= 0 ? 1 : qt;
        return Wt.map((tt => {
          let {
            item: jt,
            amt: bt
          } = tt;
          return {
            item: jt,
            amt: bt * Dt
          }
        }))
      }
    }
    var Gq = bt(42621),
      xq = bt(38415),
      hq = bt(38402),
      Zq = bt(38408),
      Pq = bt(38003),
      uq = bt(42702),
      gq = bt(54962);
    const Xq = -1,
      Eq = new Uint8Array(0),
      Fq = new TextEncoder;

    function yq(tt) {
      if (null === tt) return null;
      const jt = Fq.encode(tt);
      return jt.byteLength < pt.Rc ? jt : jt.subarray(0, pt.Rc - 1)
    }
    class Lq {
      constructor(tt) {
        this.deps = tt, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Xq, this.keyframesSettled = !1, this.reloadFrom = Xq
      }
      reloadKeyframes() {
        var tt, jt;
        this.keyframesVersion = Xq, this.reloadFrom = null !== (tt = null === (jt = this.view()) || void 0 === jt ? void 0 : jt.version) && void 0 !== tt ? tt : Xq
      }
      setPlayback(tt) {
        const jt = 1 === this.deps.core.PWt(tt);
        return jt && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Xq, this.reloadFrom = Xq), jt
      }
      async open(tt, jt) {
        const bt = await this.deps.replay.open(tt, jt);
        return "opening" === bt && (this.reloadKeyframes(), this.deps.recorder.prefetch()), bt
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(tt)), jt)
      }
      setSpeed(tt) {
        this.deps.replay.setSpeed(tt)
      }
      setCameraMode(tt) {
        this.deps.replay.setCameraMode(gq.c.indexOf(tt))
      }
      view() {
        var tt;
        const jt = Tt.u.replayViewPtr(this.deps.apiView(), 0);
        if (0 === jt) return this.lastView = null, null;
        const bt = new DataView(this.deps.buffer(), jt, Tt.Td.BYTES),
          dt = Tt.Td.version(bt, 0),
          qt = this.lastView;
        if (null !== qt && qt.version === dt) return qt;
        const Kt = Tt.Td.markIn(bt, 0),
          Wt = {
            version: dt,
            state: Tt.Td.state(bt, 0),
            cameraMode: null !== (tt = gq.c[Tt.Td.cameraMode(bt, 0)]) && void 0 !== tt ? tt : "recording",
            BJ: Tt.Td.BJ(bt, 0),
            totalTicks: Tt.Td.totalTicks(bt, 0),
            speed: Tt.Td.speed(bt, 0),
            mark: Kt === Tt.Sd ? null : {
              inTick: Kt,
              outTick: Tt.Td.markOut(bt, 0)
            },
            editVersion: Tt.Td.editVersion(bt, 0)
          };
        return this.lastView = Wt, Wt
      }
      keyframes() {
        const tt = this.view();
        if (null === tt) return [];
        tt.version !== this.reloadFrom && (this.reloadFrom = Xq);
        const jt = this.reloadFrom === Xq && tt.state !== pt.ud.Cropping && tt.state !== pt.ud.None,
          bt = jt ? tt.editVersion : tt.version;
        if (bt === this.keyframesVersion && jt === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: dt
        } = this.deps, qt = dt.uWt(), Kt = dt.fn(), Wt = [];
        if (0 !== Kt && qt > 0) {
          const tt = new DataView(this.deps.buffer(), Kt, qt * pt.Gc);
          for (let jt = 0; jt < qt; jt++) {
            const bt = jt * pt.Gc,
              dt = jt => tt.getFloat64(bt + jt, !0);
            Wt.push({
              BJ: tt.getUint32(bt + pt.Pc, !0),
              position: [dt(pt.Nc), dt(pt.Nc + 8), dt(pt.Nc + 16)],
              direction: [dt(pt.Hc), dt(pt.Hc + 8), dt(pt.Hc + 16)],
              easing: [dt(pt.Kc), dt(pt.Kc + 8), dt(pt.Kc + 16), dt(pt.Kc + 24)]
            })
          }
        }
        return this.keyframesVersion = bt, this.keyframesSettled = jt, this.lastKeyframes = Wt, Wt
      }
      addKeyframe() {
        const tt = this.deps.apiView(),
          jt = [Tt.u.eye(tt, 0, 0), Tt.u.eye(tt, 0, 1), Tt.u.eye(tt, 0, 2)];
        return this.deps.replay.addKeyframe(jt, function(tt, jt) {
          const bt = Math.cos(jt);
          return [bt * Math.sin(tt), -Math.sin(jt), bt * Math.cos(tt)]
        }(Tt.u.heading(tt, 0), Tt.u.pitch(tt, 0)))
      }
      setKeyframe(tt) {
        return this.deps.replay.setKeyframe(tt.BJ, Float64Array.from([...tt.position, ...tt.direction, ...tt.easing]))
      }
      moveKeyframe(tt, jt) {
        return this.deps.replay.moveKeyframe(tt, jt)
      }
      deleteKeyframes(tt, jt) {
        return this.deps.replay.deleteKeyframes(tt, jt)
      }
      setMark(tt) {
        var jt, bt;
        return this.deps.replay.setMark(null !== (jt = null === tt || void 0 === tt ? void 0 : tt.inTick) && void 0 !== jt ? jt : -1, null !== (bt = null === tt || void 0 === tt ? void 0 : tt.outTick) && void 0 !== bt ? bt : -1)
      }
      crop(tt, jt) {
        const bt = this.deps.replay.crop(tt, jt);
        return bt && this.reloadKeyframes(), bt
      }
      save(tt) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(tt)
      }
      recorderControl(tt) {
        this.deps.recorder.control(tt)
      }
      recorderPrefs(tt, jt) {
        this.deps.recorder.prefs(tt, jt)
      }
      recorderOption(tt, jt) {
        const bt = this.deps.cmd();
        return null !== bt && (0, Tt.wf)(bt, 0, tt, null === jt ? Eq : Fq.encode(jt))
      }
      recordFlyingText(tt, jt, bt, dt) {
        const qt = this.deps.cmd(),
          Kt = Math.max(0, Math.min(4294967295, Math.round(dt)));
        return null !== qt && (0, Tt.uf)(qt, 0, jt, bt, Kt, Fq.encode(tt))
      }
      recordPlayerKilled(tt, jt, bt, dt) {
        const qt = this.deps.cmd();
        return null !== qt && (0, Tt.zf)(qt, 0, tt, jt, Math.max(0, bt), Fq.encode(dt))
      }
      recordKillfeed(tt, jt, bt) {
        var dt, qt;
        const Kt = this.deps.cmd(),
          Wt = function(tt) {
            const jt = tt.reduce(((tt, jt) => {
                var bt;
                return tt + Qd.qb + (null !== (bt = null === jt || void 0 === jt ? void 0 : jt.byteLength) && void 0 !== bt ? bt : 0)
              }), 0),
              bt = new Uint8Array(jt),
              dt = new DataView(bt.buffer);
            let qt = 0;
            for (const Wt of tt) {
              var Kt;
              dt.setUint16(qt, null !== (Kt = null === Wt || void 0 === Wt ? void 0 : Wt.byteLength) && void 0 !== Kt ? Kt : pt.Rc, !0), qt += Qd.qb, null !== Wt && (bt.set(Wt, qt), qt += Wt.byteLength)
            }
            return bt
          }([yq(tt.name), yq(tt.colour), yq(jt.name), yq(jt.colour), yq(bt)]);
        return null !== Kt && (0, Tt.vf)(Kt, 0, null !== (dt = tt.id) && void 0 !== dt ? dt : Tt.jd, null !== (qt = jt.id) && void 0 !== qt ? qt : Tt.jd, Wt)
      }
      recorderSession(tt, jt) {
        this.deps.recorder.session({
          session: jt,
          lobbyType: tt.lobbyType,
          game: tt.gameNameWithVariation,
          lobby: tt.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.gWt()
      }
      filePartDone(tt, jt) {
        this.deps.recorder.filePartDone(tt, jt)
      }
      fileDone(tt) {
        this.deps.recorder.fileDone(tt)
      }
    }
    const kq = -2147483648;
    class fq {
      constructor(tt) {
        var jt;
        this.deps = tt, this.state = od.d, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (jt = tt.now) && void 0 !== jt ? jt : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var tt, jt, bt;
        return null === (tt = null === (jt = (bt = this.deps).live) || void 0 === jt ? void 0 : jt.call(bt)) || void 0 === tt || tt
      }
      activated(tt) {
        var jt, bt;
        this.live && (this.viewerShown(!0 === (null === (jt = (bt = this.deps).viewerOpen) || void 0 === jt ? void 0 : jt.call(bt))), this.deps.client.recorderSession(tt, (0, gq.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var tt, jt;
        this.live && (this.state.recording || !0 !== (null === (tt = (jt = this.deps).viewerOpen) || void 0 === tt ? void 0 : tt.call(jt))) ? (this.releaseOptions(), this.deps.client.recorderControl(pt.ed.ToggleRecording)) : this.deps.notify(Zq.e.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.client.recorderControl(pt.ed.SaveClip) : this.deps.notify(Zq.e.clippingNotOn)
      }
      viewerShown(tt) {
        this.live && this.deps.client.recorderControl(tt ? pt.ed.ViewerOpened : pt.ed.ViewerClosed)
      }
      setPrefs(tt, jt) {
        this.live && (tt && this.releaseOptions(), this.deps.client.recorderPrefs(tt, jt))
      }
      setAllOptions(tt) {
        var jt;
        this.live && (null === (jt = this.heldOptions) || void 0 === jt || jt.clear(), tt.forEach(((tt, jt) => {
          this.sendOption(jt, tt)
        })))
      }
      setOption(tt, jt) {
        this.live && (this.heldOptions ? this.heldOptions.set(tt, jt) : this.sendOption(tt, jt))
      }
      releaseOptions() {
        const tt = this.heldOptions;
        if (tt) {
          this.heldOptions = null;
          for (const [jt, bt] of tt) this.sendOption(jt, bt)
        }
      }
      sendOption(tt, jt) {
        var bt;
        this.deps.client.recorderOption(tt, void 0 === jt || null === jt ? null : null !== (bt = JSON.stringify(jt)) && void 0 !== bt ? bt : null)
      }
      recordFlyingText(tt, jt, bt, dt) {
        this.live && this.deps.client.recordFlyingText(tt, jt, bt, dt)
      }
      recordPlayerKilled(tt, jt, bt, dt) {
        this.live && this.deps.client.recordPlayerKilled(tt, jt, bt, dt)
      }
      recordKillfeed(tt, jt, bt) {
        this.live && this.deps.client.recordKillfeed(tt, jt, bt)
      }
      BJ() {
        let tt = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, tt = {
            ...tt,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const jt = Math.floor((this.now() - this.recordingSince) / 1e3);
          jt !== tt.seconds && (tt = {
            ...tt,
            seconds: jt
          })
        }
        this.set(tt)
      }
      onEvent(tt) {
        var jt, bt;
        const {
          notify: dt
        } = this.deps, qt = Zq.e;
        switch (tt.what) {
          case pt.ad.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), dt(qt.recordingStarted);
            break;
          case pt.ad.RecordingStopped:
            this.stopRecording(), dt(qt.recordingStopped), this.saveState(pt.nd.Recording, "saving");
            break;
          case pt.ad.RecordingDiscarded:
            this.stopRecording(), dt(qt.recordingDiscarded);
            break;
          case pt.ad.RecordingTurnedOff:
            this.stopRecording(), dt(qt.recordingTurnedOff);
            break;
          case pt.ad.LimitReached:
            dt(qt.limitReached);
            break;
          case pt.ad.ClipSaved:
            this.saveState(pt.nd.Clip, "saving");
            break;
          case pt.ad.ClipEmpty:
            dt(qt.clipEmpty);
            break;
          case pt.ad.ClippingNotOn:
            dt(qt.clippingNotOn);
            break;
          case pt.ad.Disallowed:
            dt(qt.disallowed);
            break;
          case pt.ad.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case pt.ad.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case pt.ad.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case pt.ad.SaveBusy:
            null === (jt = (bt = this.deps).onSaveState) || void 0 === jt || jt.call(bt, tt.kind, "busy"), dt(qt.saveBusy);
            break;
          case pt.ad.CloseViewerFirst:
            dt(qt.closeViewerFirst)
        }
      }
      fileReady(tt, jt) {
        this.deps.download(jt), this.saveState(tt, "done"), this.deps.notify(tt === pt.nd.Clip ? Zq.e.clipSaved : Zq.e.recordingSaved)
      }
      failed(tt) {
        this.saveState(tt, "failed"), this.deps.notify(tt === pt.nd.Clip ? Zq.e.clipFailed : Zq.e.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(od.d)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(tt, jt) {
        var bt, dt;
        null === (bt = (dt = this.deps).onSaveState) || void 0 === bt || bt.call(dt, tt, jt)
      }
      set(tt) {
        tt !== this.state && (this.state = tt, this.deps.onState(tt))
      }
    }
    const wq = new TextDecoder;

    function Aq(tt, jt, bt, dt) {
      const qt = [];
      for (let Kt = 0; Kt < dt; Kt++) {
        if (jt + Qd.qb > bt) return null;
        const dt = tt.getUint16(jt, !0);
        if (jt += Qd.qb, dt !== pt.Rc) {
          if (jt + dt > bt) return null;
          qt.push(wq.decode(new Uint8Array(tt.buffer, tt.byteOffset + jt, dt))), jt += dt
        } else qt.push(null)
      }
      return jt === bt ? qt : null
    }

    function tK(tt, jt) {
      let bt = new DataView(new ArrayBuffer(0)),
        dt = !0;
      const qt = {
        replayFailed: (jt, bt, dt) => {
          tt.replayFailed({
            reason: jt,
            code: bt,
            version: dt
          })
        },
        replayOption: (jt, qt, Kt, Wt) => {
          const Dt = function(tt, jt, bt, dt) {
            switch (jt) {
              case pt.rd.Cleared:
                return 0 === dt ? null : void 0;
              case pt.rd.Text:
                return wq.decode(new Uint8Array(tt.buffer, tt.byteOffset + bt, dt));
              case pt.rd.Int:
                return dt === Int32Array.BYTES_PER_ELEMENT ? tt.getInt32(bt, !0) : void 0;
              case pt.rd.Double:
                return dt === Float64Array.BYTES_PER_ELEMENT ? tt.getFloat64(bt, !0) : void 0;
              default:
                return
            }
          }(bt, qt, Kt, Wt);
          void 0 !== Dt ? tt.replayOption({
            key: jt,
            value: Dt
          }) : dt = !1
        },
        replayUiEvent: (jt, qt, Kt, Wt, Dt, Qt) => {
          const Ct = function(tt, jt, bt, dt, qt, Kt, Wt) {
            const Dt = Kt + Wt;
            switch (jt) {
              case pt.sd.FlyingText: {
                const Wt = Aq(tt, Kt, Dt, 1);
                return null !== Wt && null !== Wt[0] ? {
                  what: jt,
                  LK: bt,
                  yK: dt,
                  angle: qt,
                  contentJson: Wt[0]
                } : null
              }
              case pt.sd.PlayerKilled: {
                const dt = Aq(tt, Kt, Dt, 3);
                return dt ? {
                  what: jt,
                  killstreak: bt,
                  dead: dt[0],
                  killer: dt[1],
                  withItem: dt[2]
                } : null
              }
              case pt.sd.Killfeed: {
                const bt = Aq(tt, Kt, Dt, 7);
                return bt ? {
                  what: jt,
                  killerId: bt[0],
                  killerName: bt[1],
                  killerColour: bt[2],
                  victimId: bt[3],
                  victimName: bt[4],
                  victimColour: bt[5],
                  withItem: bt[6]
                } : null
              }
              default:
                return null
            }
          }(bt, jt, qt, Kt, Wt, Dt, Qt);
          null !== Ct ? tt.replayUiEvent(Ct) : dt = !1
        },
        replayFilePart: (bt, qt, Kt, Wt) => {
          const Dt = jt();
          Kt + Wt > Dt.byteLength ? dt = !1 : tt.filePart(bt, qt, new Uint8Array(Dt, Kt, Wt).slice())
        },
        replayFileReady: (jt, bt, dt, qt) => {
          tt.fileReady({
            save: jt,
            kind: bt,
            parts: dt,
            bytes: qt
          })
        },
        recorderEvent: (jt, bt, dt) => {
          tt.recorderEvent({
            what: jt,
            kind: bt,
            save: dt
          })
        },
        replayOpened: (jt, dt, qt) => {
          tt.replayOpened(wq.decode(new Uint8Array(bt.buffer, bt.byteOffset + dt, qt)))
        }
      };
      return (tt, jt, Kt, Wt) => !(tt < pt.cb.ReplayFailed || tt > pt.cb.RecorderEvent) && (bt = jt, dt = !0, (0, Tt.me)(tt, jt, Kt, Wt, qt) && dt)
    }

    function jK(tt) {
      let jt = null;
      const bt = tK(tt, (() => {
        if (null === jt) throw new Error("a recorder event read outside recorderEventReader's call");
        return jt.buffer
      }));
      return (tt, dt) => {
        jt = dt;
        try {
          ! function(tt, jt) {
            const bt = tt.slice(),
              dt = new DataView(bt.buffer);
            for (let qt = 0; qt < bt.byteLength;) {
              if (qt + pt.bb > bt.byteLength) throw new Error(`the recorder module's events end mid-head at ${qt}`);
              const tt = dt.getUint32(qt, !0),
                Kt = 65535 & tt,
                Wt = tt >>> 16,
                Dt = qt + pt.bb;
              if (Dt + Wt > bt.byteLength || !jt(Kt, dt, Dt, Wt)) throw new Error(`the recorder module wrote a malformed event ${Kt} (${Wt} bytes) at ${qt}`);
              qt = Dt + (0, pt.Ce)(Wt)
            }
          }(tt, bt)
        } finally {
          jt = null
        }
      }
    }
    class bK {
      constructor(tt, jt) {
        this.acks = tt, this.handlers = jt, this.parts = new Map
      }
      onPart(tt, jt, bt) {
        let dt = this.parts.get(tt);
        dt || (dt = [], this.parts.set(tt, dt)), dt[jt] = bt, this.acks.filePartDone(tt, jt)
      }
      onReady(tt) {
        var jt;
        const bt = null !== (jt = this.parts.get(tt.save)) && void 0 !== jt ? jt : [];
        this.parts.delete(tt.save);
        const dt = function(tt, jt, bt) {
          if (tt.length !== jt) return null;
          let dt = 0;
          for (let Wt = 0; Wt < jt; Wt++) {
            if (void 0 === tt[Wt]) return null;
            dt += tt[Wt].byteLength
          }
          if (dt !== bt) return null;
          if (1 === jt) return tt[0];
          const qt = new Uint8Array(bt);
          let Kt = 0;
          for (const Wt of tt) qt.set(Wt, Kt), Kt += Wt.byteLength;
          return qt
        }(bt, tt.parts, tt.bytes);
        this.acks.fileDone(tt.save), null === dt ? this.handlers.fileIncomplete(tt.save, tt.kind) : this.handlers.fileReady(tt.save, tt.kind, dt)
      }
      onDiscarded(tt) {
        this.parts.delete(tt)
      }
    }

    function dK() {
      return bt.e(73).then((() => bt(64635)))
    }
    class qK {
      constructor(tt) {
        this.deps = tt, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: jt
        } = tt;
        this.recorder = new fq({
          client: jt,
          live: () => {
            var tt;
            return !0 !== (null === (tt = this.viewer) || void 0 === tt ? void 0 : tt.inPlayback)
          },
          viewerOpen: tt.viewerOpen,
          notify: tt.notify,
          download: jt => {
            var bt;
            null === (bt = tt.download) || void 0 === bt || bt.call(tt, jt)
          },
          onState: tt.onRecorderState,
          onSaveState: tt.onSaveState
        }), this.parts = new bK(jt, {
          fileReady: (tt, jt, bt) => {
            var dt;
            jt === pt.nd.Edited ? null === (dt = this.viewer) || void 0 === dt || dt.saveDone(bt) : this.recorder.fileReady(jt, bt)
          },
          fileIncomplete: (tt, jt) => {
            this.saveFailed(jt)
          }
        });
        const bt = {
          replayFailed: tt => {
            var jt;
            null === (jt = this.viewer) || void 0 === jt || jt.onFailed(tt)
          },
          replayOption: jt => {
            var bt;
            null === (bt = tt.onReplayOption) || void 0 === bt || bt.call(tt, jt)
          },
          replayUiEvent: jt => {
            var bt;
            null === (bt = tt.onReplayUiEvent) || void 0 === bt || bt.call(tt, jt)
          },
          filePart: (tt, jt, bt) => {
            this.parts.onPart(tt, jt, bt)
          },
          fileReady: tt => {
            this.parts.onReady(tt)
          },
          replayOpened: jt => {
            var bt;
            null === (bt = tt.onReplayOpened) || void 0 === bt || bt.call(tt, jt)
          },
          recorderEvent: tt => {
            var jt;
            switch (tt.what) {
              case pt.ad.FileDiscarded:
                this.parts.onDiscarded(tt.save);
                break;
              case pt.ad.SaveFailed:
                this.saveFailed(tt.kind);
                break;
              case pt.ad.SaveBusy:
                if (null !== (jt = this.viewer) && void 0 !== jt && jt.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(tt);
                break;
              default:
                this.recorder.onEvent(tt)
            }
          }
        };
        this.sink = function(tt, jt) {
          return {
            onReplayEvent: tK(tt, jt)
          }
        }(bt, tt.buffer), this.recorderEvents = jK(bt)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var tt;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (tt = this.deps.loadViewer) && void 0 !== tt ? tt : dK)().catch((tt => {
          throw this.viewerChunk = null, tt
        })), this.viewerChunk.then((tt => (this.viewer ??= new tt.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var tt, jt;
            null === (tt = (jt = this.deps).onViewerChange) || void 0 === tt || tt.call(jt)
          }
        }), this.viewer))))
      }
      activated(tt) {
        this.recorder.activated(tt)
      }
      afterFrame(tt) {
        try {
          tt > 0 && this.recorder.BJ()
        } finally {
          var jt;
          null === (jt = this.viewer) || void 0 === jt || jt.afterFrame()
        }
      }
      end() {
        var tt;
        null === (tt = this.viewer) || void 0 === tt || tt.end()
      }
      saveFailed(tt) {
        var jt;
        tt === pt.nd.Edited ? null === (jt = this.viewer) || void 0 === jt || jt.saveFailed(!1) : this.recorder.failed(tt)
      }
    }
    var KK = bt(42463),
      WK = bt(42483),
      DK = bt(5596),
      aK = bt(42768);
    class QK {
      constructor(tt) {
        this.deps = tt, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(tt, jt) {
        if (!this.deps.live() || 0 === tt && 0 === jt) return;
        const bt = (0, Pt.p)(0, performance.now()),
          dt = this.deps.dragScale();
        (0, aK.f)((() => {
          (0, Pt.x)(pt.Db.MouseDown, 0, 0, 0, bt), (0, Pt.x)(pt.Db.MouseMove, 0, tt * dt, jt * dt, 0), (0, Pt.x)(pt.Db.MouseUp, 0, 0, 0, bt)
        }))
      }
      move(tt) {
        var jt, bt;
        this.analogue[0] = null !== (jt = null === tt || void 0 === tt ? void 0 : tt.x) && void 0 !== jt ? jt : 0, this.analogue[1] = null !== (bt = null === tt || void 0 === tt ? void 0 : tt.y) && void 0 !== bt ? bt : 0, this.send()
      }
      holdVertical(tt, jt) {
        const bt = "freeCamUp" === tt ? Tt.bc.Up : Tt.bc.Down;
        this.keys = jt ? this.keys | bt : this.keys & ~bt, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const tt = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== tt && !(0, Tt.Ge)(tt, 0, this.analogue, this.keys)
      }
    }
    var CK = bt(4829),
      JK = bt(772),
      VK = bt(269),
      pK = bt(75),
      IK = bt(35377),
      TK = bt(747),
      nK = bt(10040);

    function oK() {
      const tt = dt.e.get("clientEscMenuOptions"),
        jt = (0, JK.p)(tt);
      return {
        mouse: (0, pK.isMobile)() ? jt : tt.mouseSensitivity,
        touch: jt,
        fovPercent: tt.cameraFOV
      }
    }

    function rK() {
      const tt = dt.e.get("clientEscMenuOptions"),
        jt = dt.e.get("isTouchScreen") ? (0, JK.p)(tt) : tt.mouseSensitivity,
        bt = oK().mouse;
      return bt > 0 ? jt / bt : 1
    }

    function iK(tt) {
      const jt = () => {
        tt.setSoundPrefs(dt.e.get("soundVolume"), dt.e.get("soundOnFromAd"))
      };
      let bt = null;
      const qt = () => {
        const {
          showFog: jt,
          enableLighting: qt,
          fogChunkDistance: Kt,
          chunkFadeIn: Wt
        } = dt.e.get("clientEscMenuOptions"), Dt = {
          showFog: jt,
          lighting: qt,
          fogChunks: Kt,
          chunkFade: Wt,
          cellLight: (0, CK.o)("cellLight") ? (0, CK.o)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        bt && (0, pt.ne)(bt) === (0, pt.ne)(Dt) && bt.fogChunks === Kt || (bt = Dt, tt.setEnvPrefs(bt))
      };
      let Kt = null;
      const Dt = () => {
        const jt = function() {
          const tt = dt.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: dt.e.get("areNametagsHidden"),
            crouchToggle: tt.crouchIsToggle,
            bhopDisabled: tt.disableBunnyHopping,
            disableBobbing: tt.disableBobbing,
            ezTowering: tt.ezTowering ? (0, VK.g)() : null,
            ezBridging: tt.ezBridging,
            showChunkBorders: tt.showChunkBorders,
            touchWalk: !(0, nK.h)(),
            edgeGuard: tt.touchEdgeGuard,
            edgeGuardLong: (0, TK.b)(),
            nametagCutDistance: (0, IK.e)()
          }
        }();
        (0, St.he)(Kt, jt) || (Kt = jt, tt.setUiPrefs(jt))
      };
      let Qt = null;
      const Ct = () => {
        const jt = oK();
        (0, St.he)(Qt, jt) || (Qt = jt, tt.setLookPrefs(jt))
      };
      jt(), qt(), Dt(), Ct();
      const Jt = [(0, Wt.o)("appManagerUpdated|soundVolume", jt), (0, Wt.o)("appManagerUpdated|soundOnFromAd", jt), (0, Wt.o)("appManagerUpdated|clientEscMenuOptions", (() => {
        qt(), Dt(), Ct()
      })), (0, Wt.o)(nK.d, Dt), (0, Wt.o)("appManagerUpdated|enabledDebugFeatures", qt), (0, Wt.o)("appManagerUpdated|areNametagsHidden", Dt), (0, Wt.o)("appManagerUpdated|showDistantNametags", Dt)];
      return () => {
        for (const tt of Jt) tt()
      }
    }
    var RK = bt(42740),
      zK = bt(42748);
    var lK = (0, zK.c)("lend"),
      BK = (0, zK.c)("starting"),
      YK = (0, zK.c)("generation"),
      NK = (0, zK.c)("end");
    class vK {
      constructor(tt) {
        this.deps = tt, Object.defineProperty(this, NK, {
          value: OK
        }), Object.defineProperty(this, lK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, BK, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, YK, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, RK.d)(this, lK)[lK] || (0, RK.d)(this, BK)[BK]
      }
      async start(tt) {
        if (this.active) return "busy";
        const jt = (0, RK.d)(this, YK)[YK];
        (0, RK.d)(this, BK)[BK] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, RK.d)(this, BK)[BK] = !1
        }
        if (jt !== (0, RK.d)(this, YK)[YK]) return "refused";
        const bt = this.deps.beginSave();
        if (!bt) return "refused";
        const dt = Number(BigInt.asUintN(32, tt)),
          qt = Number(BigInt.asUintN(32, tt >> 32n));
        let Kt = "refused";
        return this.deps.recorderCall(((tt, jt) => {
          const Wt = bt.editState,
            Dt = tt.stage(Wt.length);
          0 !== Dt ? (new Uint8Array(jt.buffer, Dt, Wt.length).set(Wt), tt.XWt(bt.headLen, dt, qt) && (Kt = "sealing")) : Kt = "tooLarge"
        }), !0), "sealing" !== Kt ? (bt.end(), Kt) : ((0, RK.d)(this, lK)[lK] = bt, "sealing")
      }
      beforeRecorderStep() {
        const tt = (0, RK.d)(this, lK)[lK];
        if (!tt) return null;
        let jt = -1,
          bt = 0;
        if (!this.deps.recorderCall((tt => {
            jt = tt.EWt(), jt > 0 && (bt = tt.FWt())
          }))) return (0, RK.d)(this, NK)[NK](tt, "stopped");
        if (jt < 0) return (0, RK.d)(this, NK)[NK](tt, "read");
        if (0 === jt) return null;
        const dt = tt.head(bt, jt);
        let qt = !1;
        if (dt && this.deps.recorderCall(((tt, bt) => {
            const Kt = tt.stage(jt);
            0 !== Kt && (new Uint8Array(bt.buffer, Kt, jt).set(dt), qt = !0)
          }), !0), qt) return null;
        const Kt = tt.givenUp();
        this.deps.recorderCall((tt => {
          tt.yWt()
        }));
        const Wt = (0, RK.d)(this, NK)[NK](tt, Kt ? "givenUp" : "stopped");
        return Kt && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Wt
      }
      stop() {
        (0, RK.d)(this, YK)[YK]++;
        const tt = (0, RK.d)(this, lK)[lK];
        tt && (this.deps.recorderCall((tt => {
          tt.yWt()
        })), (0, RK.d)(this, NK)[NK](tt, "stopped"))
      }
    }

    function OK(tt, jt) {
      return (0, RK.d)(this, lK)[lK] = null, tt.end(), jt
    }

    function SK(tt, jt) {
      const bt = new Uint8Array(4),
        dt = new DataView(bt.buffer);
      return dt.setUint8(0, tt ? 1 : 0), dt.setUint16(2, Math.max(0, Math.min(65535, Math.round(jt))), !0), bt
    }

    function MK(tt, jt) {
      return tt > function(tt) {
        return 16777216 + 314572.8 * Math.max(0, tt)
      }(jt) + 33554432
    }
    let HK = null;

    function cK(tt) {
      return HK ??= async function(tt) {
        const jt = tt.loadInFlight();
        jt && await jt.catch((() => {}));
        if (tt.trapped()) return "trapped";
        if (tt.busy() || !MK(tt.memoryBytes(), tt.clipSeconds())) return "tJ";
        tt.unload();
        let bt = !1;
        try {
          bt = await tt.load()
        } catch {
          bt = !1
        }
        if (!bt) return tt.trapped() ? "trapped" : tt.iI() ? "iI" : "failed";
        return "recycled"
      }(tt).finally((() => {
        HK = null
      })), HK
    }
    const sK = "Replay recording couldn't load, so try again.",
      mK = "Replay recording stopped working, so reload the page to record replays again.",
      eK = new Set([pt.ed.ToggleRecording, pt.ed.SaveClip]);
    var UK = (0, zK.c)("bindings"),
      GK = (0, zK.c)("module"),
      xK = (0, zK.c)("memory"),
      hK = (0, zK.c)("trapped"),
      ZK = (0, zK.c)("iI"),
      PK = (0, zK.c)("recycleDue"),
      uK = (0, zK.c)("loading"),
      gK = (0, zK.c)("generation"),
      XK = (0, zK.c)("viewDrawn"),
      EK = (0, zK.c)("clip"),
      FK = (0, zK.c)("session"),
      yK = (0, zK.c)("control"),
      LK = (0, zK.c)("deferred"),
      kK = (0, zK.c)("coreU8"),
      fK = (0, zK.c)("coreU32"),
      wK = (0, zK.c)("moduleU8"),
      AK = (0, zK.c)("edited"),
      tW = (0, zK.c)("sendSession"),
      jW = (0, zK.c)("checkNotInEvents"),
      bW = (0, zK.c)("clipping"),
      dW = (0, zK.c)("busy"),
      qW = (0, zK.c)("use"),
      KW = (0, zK.c)("ensureLoaded"),
      WW = (0, zK.c)("loadOnce"),
      DW = (0, zK.c)("recycleAfterStep"),
      aW = (0, zK.c)("settleRecycle"),
      QW = (0, zK.c)("load"),
      CW = (0, zK.c)("attach"),
      JW = (0, zK.c)("resendHeld"),
      VW = (0, zK.c)("recycle"),
      pW = (0, zK.c)("send"),
      IW = (0, zK.c)("unload"),
      TW = (0, zK.c)("dropModule"),
      nW = (0, zK.c)("coreBytes"),
      oW = (0, zK.c)("coreWords"),
      rW = (0, zK.c)("moduleBytes"),
      iW = (0, zK.c)("loadFailed"),
      RW = (0, zK.c)("call"),
      zW = (0, zK.c)("guard"),
      lW = (0, zK.c)("trapOn");
    class BW {
      constructor(tt) {
        this.deps = tt, Object.defineProperty(this, lW, {
          value: yW
        }), Object.defineProperty(this, zW, {
          value: FW
        }), Object.defineProperty(this, RW, {
          value: EW
        }), Object.defineProperty(this, iW, {
          value: XW
        }), Object.defineProperty(this, rW, {
          value: gW
        }), Object.defineProperty(this, oW, {
          value: uW
        }), Object.defineProperty(this, nW, {
          value: PW
        }), Object.defineProperty(this, TW, {
          value: ZW
        }), Object.defineProperty(this, IW, {
          value: hW
        }), Object.defineProperty(this, pW, {
          value: xW
        }), Object.defineProperty(this, VW, {
          value: GW
        }), Object.defineProperty(this, JW, {
          value: UW
        }), Object.defineProperty(this, CW, {
          value: eW
        }), Object.defineProperty(this, QW, {
          value: mW
        }), Object.defineProperty(this, aW, {
          value: sW
        }), Object.defineProperty(this, DW, {
          value: cW
        }), Object.defineProperty(this, WW, {
          value: HW
        }), Object.defineProperty(this, KW, {
          value: MW
        }), Object.defineProperty(this, qW, {
          value: SW
        }), Object.defineProperty(this, dW, {
          value: OW
        }), Object.defineProperty(this, bW, {
          value: vW
        }), Object.defineProperty(this, jW, {
          value: NW
        }), Object.defineProperty(this, tW, {
          value: YW
        }), Object.defineProperty(this, UK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, GK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hK, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ZK, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, PK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gK, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, XK, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, EK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, FK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, yK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, LK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, AK, {
          writable: !0,
          value: void 0
        }), (0, RK.d)(this, AK)[AK] = new vK({
          ensureLoaded: () => (0, RK.d)(this, KW)[KW](),
          recorderCall: (tt, jt) => {
            jt && (0, RK.d)(this, jW)[jW]("an edited save's stage");
            const bt = (0, RK.d)(this, RW)[RW](((jt, bt) => (tt(jt, bt), !0)));
            return null !== bt && void 0 !== bt && bt
          },
          beginSave: tt.beginSave,
          givenUp: tt.givenUp
        })
      }
      get active() {
        return null !== (0, RK.d)(this, GK)[GK]
      }
      get trapped() {
        return (0, RK.d)(this, hK)[hK]
      }
      get loading() {
        return null !== (0, RK.d)(this, uK)[uK]
      }
      prefetch() {
        (0, RK.d)(this, ZK)[ZK] || (0, RK.d)(this, hK)[hK] || (0, RK.d)(this, GK)[GK] || (0, RK.d)(this, uK)[uK] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, RK.d)(this, XK)[XK] = !0, (0, RK.d)(this, bW)[bW]() && (0, RK.d)(this, qW)[qW]()
      }
      prefs(tt, jt) {
        (0, RK.d)(this, EK)[EK] = {
          on: tt,
          seconds: jt
        }, (0, RK.d)(this, pW)[pW](pt.Zc.Prefs, SK(tt, jt)), tt && (0, RK.d)(this, XK)[XK] && (0, RK.d)(this, qW)[qW]()
      }
      control(tt) {
        const jt = function(tt) {
          return new Uint8Array([tt, 0, 0, 0])
        }(tt);
        if (eK.has(tt)) {
          if (!(0, RK.d)(this, hK)[hK]) return (0, RK.d)(this, GK)[GK] ? void(0, RK.d)(this, pW)[pW](pt.Zc.Control, jt) : ((0, RK.d)(this, yK)[yK] = jt, void(0, RK.d)(this, qW)[qW]());
          this.deps.failed(mK)
        } else(0, RK.d)(this, ZK)[ZK] || this.deps.coreCommand(pt.Zc.Control, jt)
      }
      session(tt) {
        (0, RK.d)(this, FK)[FK] = tt, (0, RK.d)(this, tW)[tW](tt)
      }
      filePartDone(tt, jt) {
        (0, RK.d)(this, pW)[pW](pt.Zc.FilePartDone, function(tt, jt) {
          const bt = new Uint8Array(8),
            dt = new DataView(bt.buffer);
          return dt.setUint32(0, tt, !0), dt.setUint32(4, jt, !0), bt
        }(tt, jt))
      }
      fileDone(tt) {
        return (0, RK.d)(this, pW)[pW](pt.Zc.FileDone, function(tt) {
          const jt = new Uint8Array(4);
          return new DataView(jt.buffer).setUint32(0, tt, !0), jt
        }(tt)), (0, RK.d)(this, DW)[DW]()
      }
      saveEdited(tt) {
        return (0, RK.d)(this, jW)[jW]("saveEdited"), (0, RK.d)(this, AK)[AK].start(tt)
      }
      afterFrame() {
        if (!(0, RK.d)(this, GK)[GK]) return;
        "read" === (0, RK.d)(this, AK)[AK].beforeRecorderStep() && (0, RK.d)(this, DW)[DW]();
        const tt = (0, RK.d)(this, PK)[PK];
        (0, RK.d)(this, PK)[PK] = null;
        const jt = (0, RK.d)(this, GK)[GK],
          bt = (0, RK.d)(this, xK)[xK];
        if (!jt || !bt) return void(null === tt || void 0 === tt || tt.resolve((0, RK.d)(this, hK)[hK] ? "trapped" : "tJ"));
        const {
          core: dt
        } = this.deps, qt = dt.wWt(2);
        let Kt, Wt, Dt, Qt, Ct = 0,
          Jt = 0;
        if (0 !== qt) {
          var Vt, pt;
          const tt = (0, RK.d)(this, oW)[oW]();
          Ct = null !== (Vt = tt[qt >>> 2]) && void 0 !== Vt ? Vt : 0, Jt = null !== (pt = tt[1 + (qt >>> 2)]) && void 0 !== pt ? pt : 0
        }
        try {
          if (Jt > 0) {
            const tt = jt.feed(Jt);
            0 !== tt && (0, RK.d)(this, rW)[rW](bt).set((0, RK.d)(this, nW)[nW]().subarray(Ct, Ct + Jt), tt)
          }
          Kt = jt.step(), Wt = jt.AWt(), Dt = jt.tDt(), Qt = jt.jDt()
        } catch (It) {
          if (!(0, RK.d)(this, lW)[lW](It)) throw null === tt || void 0 === tt || tt.resolve("tJ"), It;
          return void(null === tt || void 0 === tt || tt.resolve("trapped"))
        }
        if (Kt > 0) {
          const tt = dt.bDt(2, Kt);
          0 !== tt && (0, RK.d)(this, nW)[nW]().set((0, RK.d)(this, rW)[rW](bt).subarray(Wt, Wt + Kt), tt)
        }
        if (Dt > 0) {
          (0, RK.d)(this, LK)[LK] = [];
          try {
            this.deps.events(new Uint8Array(bt.buffer, Qt, Dt), bt)
          } catch (It) {
            throw null === tt || void 0 === tt || tt.resolve("tJ"), It
          } finally {
            const tt = (0, RK.d)(this, LK)[LK];
            (0, RK.d)(this, LK)[LK] = null;
            for (const [jt, bt] of tt)(0, RK.d)(this, pW)[pW](jt, bt)
          }
        }
        if (!(0, RK.d)(this, bW)[bW]() && !(0, RK.d)(this, dW)[dW]()) return (0, RK.d)(this, IW)[IW](), void(null === tt || void 0 === tt || tt.resolve("tJ"));
        null === tt || void 0 === tt || tt.resolve((0, RK.d)(this, VW)[VW]())
      }
      dispose() {
        (0, RK.d)(this, ZK)[ZK] = !0, (0, RK.d)(this, IW)[IW]()
      }
    }

    function YW(tt) {
      (0, RK.d)(this, pW)[pW](pt.Zc.Session, function(tt) {
        const jt = new TextEncoder,
          bt = jt.encode(tt.game).subarray(0, 65535),
          dt = jt.encode(tt.lobby).subarray(0, 65535),
          qt = new Uint8Array(22 + bt.length + 2 + dt.length),
          Kt = new DataView(qt.buffer);
        Kt.setFloat64(0, tt.unixMs, !0), Kt.setBigUint64(8, BigInt.asUintN(64, tt.session), !0), Kt.setUint8(16, tt.lobbyType);
        let Wt = 20;
        for (const Dt of [bt, dt]) Kt.setUint16(Wt, Dt.length, !0), qt.set(Dt, Wt + 2), Wt += 2 + Dt.length;
        return qt
      }({
        ...tt,
        unixMs: this.deps.unixNow()
      }))
    }

    function NW(tt) {
      false
    }

    function vW() {
      var tt, jt;
      return null !== (tt = null === (jt = (0, RK.d)(this, EK)[EK]) || void 0 === jt ? void 0 : jt.on) && void 0 !== tt && tt
    }

    function OW() {
      const tt = (0, RK.d)(this, GK)[GK];
      let jt = !0;
      if (tt) try {
        jt = tt.busy()
      } catch (bt) {
        if (!(0, RK.d)(this, lW)[lW](bt)) throw bt
      }
      return jt || (0, RK.d)(this, AK)[AK].active
    }
    async function SW() {
      !(0, RK.d)(this, ZK)[ZK] && this.deps.allowed() ? await (0, RK.d)(this, KW)[KW]() : (0, RK.d)(this, yK)[yK] = null
    }

    function MW() {
      return (0, RK.d)(this, hK)[hK] || (0, RK.d)(this, ZK)[ZK] ? Promise.resolve(!1) : (0, RK.d)(this, GK)[GK] ? Promise.resolve(!0) : ((0, RK.d)(this, uK)[uK] ??= (0, RK.d)(this, WW)[WW](), (0, RK.d)(this, uK)[uK])
    }
    async function HW() {
      let tt = !1;
      try {
        return tt = await (0, RK.d)(this, QW)[QW](), tt
      } finally {
        tt || ((0, RK.d)(this, yK)[yK] = null), (0, RK.d)(this, uK)[uK] = null
      }
    }

    function cW() {
      if (!(0, RK.d)(this, GK)[GK]) return Promise.resolve((0, RK.d)(this, hK)[hK] ? "trapped" : "tJ");
      if (!(0, RK.d)(this, PK)[PK]) {
        let tt = () => {};
        const jt = new Promise((jt => {
          tt = jt
        }));
        (0, RK.d)(this, PK)[PK] = {
          promise: jt,
          resolve: tt
        }
      }
      return (0, RK.d)(this, PK)[PK].promise
    }

    function sW(tt) {
      const jt = (0, RK.d)(this, PK)[PK];
      (0, RK.d)(this, PK)[PK] = null, null === jt || void 0 === jt || jt.resolve(tt)
    }
    async function mW() {
      let tt = (0, RK.d)(this, UK)[UK];
      if (!tt) {
        const jt = (0, RK.d)(this, gK)[gK];
        try {
          tt = await this.deps.load()
        } catch (bt) {
          return jt === (0, RK.d)(this, gK)[gK] && await (0, RK.d)(this, iW)[iW](bt), !1
        }
        if (jt !== (0, RK.d)(this, gK)[gK]) return this.deps.unload(), !1;
        const dt = tt,
          qt = (0, RK.d)(this, zW)[zW]((() => dt.dDt()));
        if (void 0 === qt) return !1;
        const Kt = this.deps.core.qDt();
        if (qt !== Kt) return await (0, RK.d)(this, iW)[iW](new Error(`recorder port version ${qt}, the core's ${Kt}`)), !1;
        (0, RK.d)(this, UK)[UK] = tt
      }
      const jt = tt;
      try {
        if (!(0, RK.d)(this, zW)[zW]((() => ((0, RK.d)(this, GK)[GK] = new jt.KDt, (0, RK.d)(this, xK)[xK] = jt.kWt(), !0)))) return !1;
        (0, RK.d)(this, JW)[JW]();
        const tt = (0, RK.d)(this, yK)[yK];
        return (0, RK.d)(this, yK)[yK] = null, tt && (0, RK.d)(this, pW)[pW](pt.Zc.Control, tt), (0, RK.d)(this, CW)[CW]()
      } catch (bt) {
        return (0, RK.d)(this, IW)[IW](), await (0, RK.d)(this, iW)[iW](bt), !1
      }
    }

    function eW() {
      return this.deps.core.WDt(0), 1 === this.deps.core.WDt(1) || ((0, RK.d)(this, IW)[IW](), this.deps.failed(sK), !1)
    }

    function UW() {
      (0, RK.d)(this, EK)[EK] && (0, RK.d)(this, pW)[pW](pt.Zc.Prefs, SK((0, RK.d)(this, EK)[EK].on, (0, RK.d)(this, EK)[EK].seconds)), (0, RK.d)(this, FK)[FK] && (0, RK.d)(this, tW)[tW]((0, RK.d)(this, FK)[FK])
    }

    function GW() {
      return cK({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var tt, jt;
          return null !== (tt = null === (jt = (0, RK.d)(this, EK)[EK]) || void 0 === jt ? void 0 : jt.seconds) && void 0 !== tt ? tt : 0
        },
        trapped: () => (0, RK.d)(this, hK)[hK],
        busy: () => (0, RK.d)(this, dW)[dW](),
        loadInFlight: () => (0, RK.d)(this, uK)[uK],
        iI: () => (0, RK.d)(this, ZK)[ZK],
        unload: () => {
          (0, RK.d)(this, IW)[IW]()
        },
        load: () => (0, RK.d)(this, KW)[KW]()
      })
    }

    function xW(tt, jt) {
      (0, RK.d)(this, LK)[LK] ? (0, RK.d)(this, LK)[LK].push([tt, jt]): (0, RK.d)(this, RW)[RW](((bt, dt) => {
        const qt = bt.fWt(jt.length);
        0 !== qt && (new Uint8Array(dt.buffer, qt, jt.length).set(jt), bt.command(tt, jt.length))
      }))
    }

    function hW() {
      (0, RK.d)(this, gK)[gK]++, (0, RK.d)(this, aW)[aW]("tJ"), (0, RK.d)(this, AK)[AK].stop(), this.deps.core.WDt(0), (0, RK.d)(this, TW)[TW](), (0, RK.d)(this, hK)[hK] || ((0, RK.d)(this, UK)[UK] = null, this.deps.unload())
    }

    function ZW() {
      (0, RK.d)(this, RW)[RW]((tt => {
        tt.free()
      })), (0, RK.d)(this, GK)[GK] = null, (0, RK.d)(this, xK)[xK] = null, (0, RK.d)(this, wK)[wK] = null
    }

    function PW() {
      var tt;
      const jt = this.deps.coreBuffer();
      return (null === (tt = (0, RK.d)(this, kK)[kK]) || void 0 === tt ? void 0 : tt.buffer) !== jt && ((0, RK.d)(this, kK)[kK] = new Uint8Array(jt)), (0, RK.d)(this, kK)[kK]
    }

    function uW() {
      var tt;
      const jt = this.deps.coreBuffer();
      return (null === (tt = (0, RK.d)(this, fK)[fK]) || void 0 === tt ? void 0 : tt.buffer) !== jt && ((0, RK.d)(this, fK)[fK] = new Uint32Array(jt, 0, jt.byteLength >>> 2)), (0, RK.d)(this, fK)[fK]
    }

    function gW(tt) {
      var jt;
      const bt = tt.buffer;
      return (null === (jt = (0, RK.d)(this, wK)[wK]) || void 0 === jt ? void 0 : jt.buffer) !== bt && ((0, RK.d)(this, wK)[wK] = new Uint8Array(bt)), (0, RK.d)(this, wK)[wK]
    }
    async function XW(tt) {
      await this.deps.staleOr(tt, (() => {
        this.deps.failed(sK)
      }))
    }

    function EW(tt) {
      const jt = (0, RK.d)(this, GK)[GK],
        bt = (0, RK.d)(this, xK)[xK];
      if (jt && bt) return (0, RK.d)(this, zW)[zW]((() => tt(jt, bt)))
    }

    function FW(tt) {
      if (!(0, RK.d)(this, hK)[hK]) try {
        return tt()
      } catch (jt) {
        if (!(0, RK.d)(this, lW)[lW](jt)) throw jt;
        return
      }
    }

    function yW(tt) {
      return tt instanceof WebAssembly.RuntimeError && ((0, RK.d)(this, hK)[hK] = !0, (0, RK.d)(this, GK)[GK] = null, (0, RK.d)(this, xK)[xK] = null, (0, RK.d)(this, wK)[wK] = null, (0, RK.d)(this, UK)[UK] = null, (0, RK.d)(this, yK)[yK] = null, (0, RK.d)(this, aW)[aW]("trapped"), this.deps.core.WDt(0), (0, RK.d)(this, AK)[AK].stop(), this.deps.crash(this.deps.markTrapped(tt)), this.deps.failed(mK), !0)
    }
    var LW = bt(40174);
    const kW = new Map([
      ["skyblock", () => bt.e(60).then((() => bt(40165)))]
    ]);

    function fW(tt) {
      const jt = kW.get(tt);
      return jt ? jt().then((() => {
        const jt = (0, LW.c)(tt);
        if (!jt) throw new Error(`${tt}'s replay hook module registered no hook`);
        return jt
      })) : null
    }
    class wW {
      constructor(tt) {
        this.deps = tt, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(tt) {
        if (this.pending.clear(), tt === this.game && null !== this.hook) return void(this.all = !0);
        const jt = ++this.generation;
        this.game = tt, this.hook = null, this.all = !1;
        const bt = this.deps.loadHook(tt);
        null === bt || void 0 === bt || bt.then((tt => {
          jt === this.generation && (this.hook = tt, this.all = !0)
        }), (tt => {
          jt === this.generation && this.deps.onError(tt)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(tt) {
        null === this.hook || this.all || this.pending.set(tt, !0)
      }
      entityInfoChanged(tt) {
        null === this.hook || this.all || this.pending.has(tt) || this.pending.set(tt, !1)
      }
      flush(tt) {
        const {
          hook: jt
        } = this;
        if (null === jt || !tt || !this.all && 0 === this.pending.size) return;
        const bt = this.deps.cmd();
        if (null === bt) return;
        const {
          api: dt
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: tt,
            count: jt
          } = td(dt, this.ids);
          this.ids = tt;
          for (let bt = 0; bt < jt; bt++) this.pending.set(tt[bt], !0)
        }
        const qt = this.ids = jd(this.ids, this.pending.size);
        let Kt = 0;
        for (const Ct of this.pending.keys()) qt[Kt++] = Ct;
        const Wt = [],
          Dt = bd(dt, qt, Kt, ((tt, jt) => {
            null !== jt && Wt.push({
              serverId: tt,
              info: jt,
              spawned: !0 === this.pending.get(tt)
            })
          }));
        if (Dt) {
          this.pending.clear();
          for (const {
              serverId: tt,
              info: dt,
              spawned: qt
            }
            of Wt) try {
            jt(dt, {
              setFacingTolerance: jt => {
                null === jt && qt || lb(bt, tt, jt) || this.pending.set(tt, qt)
              }
            })
          } catch (Qt) {
            this.deps.onError(Qt)
          }
        }
      }
    }
    var AW = (0, zK.c)("bindings"),
      tD = (0, zK.c)("module"),
      jD = (0, zK.c)("memory"),
      bD = (0, zK.c)("trapped"),
      dD = (0, zK.c)("generation"),
      qD = (0, zK.c)("loading"),
      KD = (0, zK.c)("lend"),
      WD = (0, zK.c)("givenUp"),
      DD = (0, zK.c)("afterSave"),
      aD = (0, zK.c)("opens"),
      QD = (0, zK.c)("saveAskedAt"),
      CD = (0, zK.c)("unload"),
      JD = (0, zK.c)("dropModule"),
      VD = (0, zK.c)("loadFailed"),
      pD = (0, zK.c)("saveReadsBody"),
      ID = (0, zK.c)("command"),
      TD = (0, zK.c)("call"),
      nD = (0, zK.c)("guard"),
      oD = (0, zK.c)("trapOn");
    class rD {
      constructor(tt) {
        this.deps = tt, Object.defineProperty(this, oD, {
          value: vD
        }), Object.defineProperty(this, nD, {
          value: ND
        }), Object.defineProperty(this, TD, {
          value: YD
        }), Object.defineProperty(this, ID, {
          value: BD
        }), Object.defineProperty(this, pD, {
          get: lD,
          set: void 0
        }), Object.defineProperty(this, VD, {
          value: zD
        }), Object.defineProperty(this, JD, {
          value: RD
        }), Object.defineProperty(this, CD, {
          value: iD
        }), Object.defineProperty(this, AW, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, dD, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, qD, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, KD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, WD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, DD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, aD, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, QD, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, RK.d)(this, tD)[tD] && null === (0, RK.d)(this, DD)[DD]
      }
      async open(tt, jt) {
        if ((0, RK.d)(this, bD)[bD]) return pt.kd.ModuleTrap;
        let bt = (0, RK.d)(this, AW)[AW];
        if (!bt) {
          const tt = (0, RK.d)(this, dD)[dD];
          (0, RK.d)(this, qD)[qD]++;
          try {
            bt = await this.deps.load()
          } catch (qt) {
            return (0, RK.d)(this, qD)[qD]--, tt !== (0, RK.d)(this, dD)[dD] ? "stopped" : (0, RK.d)(this, VD)[VD](qt, jt)
          }
          if ((0, RK.d)(this, qD)[qD]--, tt !== (0, RK.d)(this, dD)[dD]) return (0, RK.d)(this, AW)[AW] || 0 !== (0, RK.d)(this, qD)[qD] || (0, RK.d)(this, bD)[bD] || this.deps.unload(), "stopped";
          if ((0, RK.d)(this, bD)[bD]) return pt.kd.ModuleTrap;
          const dt = bt.dDt(),
            Kt = this.deps.core.qDt();
          if (dt !== Kt) return (0, RK.d)(this, VD)[VD](new Error(`replay port version ${dt}, the core's ${Kt}`), jt);
          (0, RK.d)(this, AW)[AW] = bt
        }
        if (!(0, RK.d)(this, tD)[tD]) {
          const tt = bt;
          if (!(0, RK.d)(this, nD)[nD]((() => {
              (0, RK.d)(this, tD)[tD] = new tt.DDt, (0, RK.d)(this, jD)[jD] = tt.aDt()
            }))) return pt.kd.ModuleTrap
        }
        let dt = !1;
        return (0, RK.d)(this, TD)[TD](((jt, bt) => {
          null !== (0, RK.d)(this, DD)[DD] && jt.step(0, 0);
          const qt = jt.stage(tt.length);
          0 !== qt && (new Uint8Array(bt.buffer, qt, tt.length).set(tt), jt.open(), (0, RK.d)(this, WD)[WD] = (0, RK.d)(this, KD)[KD], (0, RK.d)(this, DD)[DD] = null, (0, RK.d)(this, aD)[aD]++, dt = !0)
        })) ? dt ? "opening" : pt.kd.TooLarge : pt.kd.ModuleTrap
      }
      beforeFrame(tt) {
        const jt = (0, RK.d)(this, tD)[tD],
          bt = (0, RK.d)(this, jD)[jD];
        if (!jt || !bt || null !== (0, RK.d)(this, DD)[DD]) return;
        const {
          core: dt
        } = this.deps, qt = dt.QDt(tt);
        if (qt < 0) return;
        const Kt = Math.floor(qt);
        let Wt, Dt;
        try {
          Wt = jt.step(Kt, qt - Kt), Dt = jt.AWt()
        } catch (Ct) {
          return void(0, RK.d)(this, oD)[oD](Ct)
        }
        const Qt = dt.bDt(1, Wt);
        if (0 === Qt) {
          const tt = (0, RK.d)(this, TD)[TD]((tt => {
            tt.close()
          }));
          if (!tt) return;
          return (0, RK.d)(this, pD)[pD] ? (0, RK.d)(this, DD)[DD] = "drop" : (0, RK.d)(this, JD)[JD](), void dt.CDt(pt.kd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), Qt, Wt).set(new Uint8Array(bt.buffer, Dt, Wt))
      }
      play() {
        (0, RK.d)(this, ID)[ID]((tt => {
          tt.play()
        }))
      }
      pause() {
        (0, RK.d)(this, ID)[ID]((tt => {
          tt.pause()
        }))
      }
      seek(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, RK.d)(this, ID)[ID]((bt => {
          bt.seek(tt, jt)
        }))
      }
      setMark(tt, jt) {
        return (0, RK.d)(this, ID)[ID]((bt => {
          bt.JDt(tt, jt)
        }))
      }
      addKeyframe(tt, jt) {
        return (0, RK.d)(this, ID)[ID]((bt => {
          bt.VDt(tt[0], tt[1], tt[2], jt[0], jt[1], jt[2])
        }))
      }
      setKeyframe(tt, jt) {
        return (0, RK.d)(this, ID)[ID]((bt => {
          bt.pDt(tt, jt)
        }))
      }
      moveKeyframe(tt, jt) {
        return (0, RK.d)(this, ID)[ID]((bt => {
          bt.IDt(tt, jt)
        }))
      }
      deleteKeyframes(tt, jt) {
        return (0, RK.d)(this, ID)[ID]((bt => {
          bt.nDt(tt, jt)
        }))
      }
      crop(tt, jt) {
        return null === (0, RK.d)(this, KD)[KD] && (0, RK.d)(this, ID)[ID]((bt => {
          bt.crop(tt, jt)
        }))
      }
      beginSave() {
        const tt = (0, RK.d)(this, QD)[QD];
        if ((0, RK.d)(this, QD)[QD] = null, null !== tt && tt !== (0, RK.d)(this, aD)[aD]) return null;
        let jt = 0,
          bt = null;
        if ((0, RK.d)(this, TD)[TD](((tt, dt) => {
            jt = tt.save(), 0 !== jt && (bt = new Uint8Array(dt.buffer, tt.oDt(), tt.rDt()).slice())
          })), 0 === jt || !bt) return null;
        const dt = {
          headLen: jt,
          editState: bt,
          givenUp: () => (0, RK.d)(this, WD)[WD] === dt,
          head: (tt, jt) => {
            if ((0, RK.d)(this, KD)[KD] !== dt || !(0, RK.d)(this, pD)[pD]) return null;
            let bt = null;
            return (0, RK.d)(this, TD)[TD](((dt, qt) => {
              const Kt = dt.iDt();
              0 !== Kt && tt >= 0 && jt >= 0 && tt + jt <= Kt && (bt = new Uint8Array(qt.buffer, dt.RDt() + tt, jt))
            })), bt
          },
          end: () => {
            if ((0, RK.d)(this, KD)[KD] !== dt) return;
            (0, RK.d)(this, KD)[KD] = null, (0, RK.d)(this, WD)[WD] = null, (0, RK.d)(this, TD)[TD]((tt => {
              tt.zDt()
            }));
            const tt = (0, RK.d)(this, DD)[DD];
            (0, RK.d)(this, DD)[DD] = null, "unload" === tt ? (0, RK.d)(this, CD)[CD]() : "drop" === tt && (0, RK.d)(this, JD)[JD]()
          }
        };
        return (0, RK.d)(this, KD)[KD] = dt, dt
      }
      askSave() {
        (0, RK.d)(this, QD)[QD] = (0, RK.d)(this, aD)[aD]
      }
      setSpeed(tt) {
        (0, RK.d)(this, ID)[ID]((jt => {
          jt.lDt(tt)
        }))
      }
      setCameraMode(tt) {
        (0, RK.d)(this, ID)[ID]((jt => {
          jt.BDt(tt)
        }))
      }
      close() {
        (0, RK.d)(this, ID)[ID]((tt => {
          tt.close()
        }))
      }
      stop() {
        (0, RK.d)(this, dD)[dD]++, (0, RK.d)(this, pD)[pD] && ((0, RK.d)(this, TD)[TD]((tt => {
          tt.close()
        })), (0, RK.d)(this, tD)[tD]) ? (0, RK.d)(this, DD)[DD] = "unload" : (0, RK.d)(this, CD)[CD]()
      }
    }

    function iD() {
      (0, RK.d)(this, JD)[JD](), (0, RK.d)(this, bD)[bD] || ((0, RK.d)(this, AW)[AW] = null, this.deps.unload())
    }

    function RD() {
      (0, RK.d)(this, TD)[TD]((tt => {
        tt.free()
      })), (0, RK.d)(this, tD)[tD] = null, (0, RK.d)(this, jD)[jD] = null
    }
    async function zD(tt, jt) {
      return await this.deps.staleOr(tt, (() => {}), {
        beforeReload: jt
      }) ? "reloading" : pt.kd.ModuleLoad
    }

    function lD() {
      return null !== (0, RK.d)(this, KD)[KD] && (0, RK.d)(this, WD)[WD] !== (0, RK.d)(this, KD)[KD]
    }

    function BD(tt) {
      return null === (0, RK.d)(this, DD)[DD] && (0, RK.d)(this, TD)[TD](tt)
    }

    function YD(tt) {
      const jt = (0, RK.d)(this, tD)[tD],
        bt = (0, RK.d)(this, jD)[jD];
      return !(!jt || !bt) && (0, RK.d)(this, nD)[nD]((() => {
        tt(jt, bt)
      }))
    }

    function ND(tt) {
      if ((0, RK.d)(this, bD)[bD]) return !1;
      try {
        return tt(), !0
      } catch (jt) {
        return (0, RK.d)(this, oD)[oD](jt), !1
      }
    }

    function vD(tt) {
      if (!(tt instanceof WebAssembly.RuntimeError)) throw tt;
      (0, RK.d)(this, bD)[bD] = !0, (0, RK.d)(this, tD)[tD] = null, (0, RK.d)(this, jD)[jD] = null, (0, RK.d)(this, AW)[AW] = null, this.deps.crash(this.deps.markTrapped(tt)), this.deps.core.CDt(pt.kd.ModuleTrap)
    }
    var OD = bt(7414),
      SD = bt(42856);
    const MD = "[bloxd-wasm-client]";
    const HD = String(kq);

    function cD(tt) {
      return null === tt || tt === HD ? void 0 : tt
    }

    function sD(tt) {
      var jt, bt, dt, qt, Kt, Dt, Qt;
      switch (tt.what) {
        case pt.sd.FlyingText: {
          let jt;
          try {
            jt = JSON.parse(tt.contentJson)
          } catch (Ct) {
            return void console.warn(`${MD} a replay's flying text isn't JSON`, Ct)
          }
          Wt.k.kC("forceFlyingMiddleMessage", {
            content: jt,
            yK: tt.yK,
            angle: tt.angle,
            LK: tt.LK
          });
          break
        }
        case pt.sd.PlayerKilled:
          (0, SD.f)({
            kind: "killed",
            body: {
              deadEId: null !== (jt = cD(tt.dead)) && void 0 !== jt ? jt : "",
              killerEId: cD(tt.killer),
              withItem: null !== (bt = tt.withItem) && void 0 !== bt ? bt : "",
              killstreak: tt.killstreak
            }
          });
          break;
        case pt.sd.Killfeed:
          (0, SD.f)({
            kind: "custom",
            body: {
              killer: {
                eId: cD(tt.killerId),
                name: null !== (dt = tt.killerName) && void 0 !== dt ? dt : void 0,
                colour: null !== (qt = tt.killerColour) && void 0 !== qt ? qt : void 0
              },
              victim: {
                eId: cD(tt.victimId),
                name: null !== (Kt = tt.victimName) && void 0 !== Kt ? Kt : void 0,
                colour: null !== (Dt = tt.victimColour) && void 0 !== Dt ? Dt : void 0
              },
              withItem: null !== (Qt = tt.withItem) && void 0 !== Qt ? Qt : ""
            }
          })
      }
    }
    const mD = "[bloxd-wasm-client]";

    function eD(tt) {
      if (void 0 === tt || null === tt || "" === tt) return null;
      const jt = Number(tt);
      return Number.isInteger(jt) && jt > kq && jt <= 2147483647 ? jt : null
    }

    function UD(tt) {
      return {
        id: eD(tt.eId),
        name: "string" === typeof tt.name ? tt.name : null,
        colour: "string" === typeof tt.colour ? tt.colour : null
      }
    }

    function GD(tt) {
      const jt = (0, WK.m)(Qd.kc.PlayerKilled, (jt => {
          var bt, dt;
          const qt = (0, KK.i)(jt);
          if (!(0, KK.d)(qt)) return;
          const {
            deadEId: Kt,
            killerEId: Wt,
            withItem: Dt,
            killstreak: Qt
          } = qt;
          tt.recordPlayerKilled(null !== (bt = eD(Kt)) && void 0 !== bt ? bt : kq, null !== (dt = eD(Wt)) && void 0 !== dt ? dt : kq, "number" === typeof Qt ? Qt : 0, "string" === typeof Dt ? Dt : "")
        })),
        bt = (0, WK.m)(Qd.kc.CustomKillfeed, (jt => {
          const bt = (0, KK.i)(jt);
          if (!(0, KK.d)(bt) || !(0, KK.d)(bt.killer) || !(0, KK.d)(bt.victim)) return;
          const {
            killer: dt,
            victim: qt,
            withItem: Kt
          } = bt;
          tt.recordKillfeed(UD(dt), UD(qt), "string" === typeof Kt ? Kt : null)
        }));
      return () => {
        jt(), bt()
      }
    }

    function xD(tt) {
      let jt = null;
      const bt = () => {
        const {
          enableClipping: bt,
          clipDurationSeconds: qt
        } = dt.e.get("clientEscMenuOptions"), Kt = `${bt}:${qt}`;
        Kt !== jt && (jt = Kt, tt.recorder.setPrefs(bt, qt))
      };
      return bt(), (0, Wt.o)("appManagerUpdated|clientEscMenuOptions", bt)
    }
    const hD = "replayModule",
      ZD = "recorderModule";

    function PD(tt, jt, bt) {
      return function() {
        return tt.isStopped ? bt : jt(...arguments)
      }
    }
    const uD = {
      open: () => Promise.reject(new Error(Zq.e.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function gD() {
      return bt.e(77).then((() => bt(64853)))
    }

    function XD(tt) {
      (0, Zq.f)({
        text: tt,
        type: "Error"
      })
    }
    class ED {
      constructor(tt) {
        this.deps = tt, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: jt,
          api: dt,
          core: qt
        } = tt, Kt = () => tt.memory().buffer, Wt = () => jt.isStopped ? null : jt.rings.cmd, Dt = PD(jt, ((tt, jt) => qt.bDt(tt, jt)), 0), Qt = () => qt.qDt();
        let Ct = null;
        this.replay = new rD({
          core: {
            QDt: PD(jt, (tt => qt.QDt(tt)), -1),
            bDt: Dt,
            qDt: Qt,
            CDt: PD(jt, (tt => {
              qt.CDt(tt)
            }), void 0)
          },
          coreBuffer: Kt,
          load: async () => (Ct = await bt.e(78).then((() => bt(64868))), Ct.loadReplayModule()),
          unload: () => {
            var tt;
            null === (tt = Ct) || void 0 === tt || tt.unloadReplayModule()
          },
          markTrapped: tt => Ct ? Ct.markReplayTrapped(tt) : new Error(String(tt)),
          staleOr: (jt, bt, dt) => tt.staleOr(hD, jt, bt, dt),
          crash: jt => {
            tt.reportFault(hD, jt)
          }
        });
        let Jt = null;
        this.recorder = new BW({
          core: {
            WDt: PD(jt, (tt => qt.WDt(tt)), 0),
            wWt: PD(jt, (tt => qt.wWt(tt)), 0),
            bDt: Dt,
            qDt: Qt
          },
          coreCommand: (tt, jt) => {
            var bt, dt;
            return null !== (bt = null === (dt = Wt()) || void 0 === dt ? void 0 : dt.writeCmd(tt, 0, jt)) && void 0 !== bt && bt
          },
          coreBuffer: Kt,
          load: async () => (Jt = await gD(), Jt.loadRecorderModule()),
          prefetch: () => {
            gD().then((tt => tt.prefetchRecorderModule())).catch((tt => {
              console.warn(`${mD} the recorder module didn't prefetch, so a save loads it:`, tt)
            }))
          },
          unload: () => {
            var tt;
            null === (tt = Jt) || void 0 === tt || tt.unloadRecorderModule()
          },
          markTrapped: tt => Jt ? Jt.markRecorderTrapped(tt) : new Error(String(tt)),
          memoryBytes: () => {
            var tt, jt;
            return null !== (tt = null === (jt = Jt) || void 0 === jt ? void 0 : jt.recorderMemoryBytes()) && void 0 !== tt ? tt : 0
          },
          staleOr: (jt, bt) => tt.staleOr(ZD, jt, bt),
          crash: jt => {
            tt.reportFault(ZD, jt)
          },
          allowed: () => !0 === tt.options.get("canRecordReplays"),
          failed: tt => {
            this.runtime.recorder.stopped(), XD(tt)
          },
          events: (tt, jt) => {
            this.runtime.recorderEvents(tt, jt)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: XD,
          unixNow: () => Date.now()
        });
        const Vt = new Lq({
          core: {
            PWt: PD(jt, (tt => qt.PWt(tt)), 0),
            gWt: PD(jt, (() => {
              qt.gWt()
            }), void 0),
            fn: PD(jt, (() => qt.fn()), 0),
            uWt: PD(jt, (() => qt.uWt()), 0)
          },
          buffer: Kt,
          apiView: () => dt.apiView,
          cmd: Wt,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new wW({
          api: dt,
          cmd: Wt,
          loadHook: fW,
          onError: tt => {
            console.warn(`${mD} the recorded game's replay hooks:`, tt)
          }
        });
        const pt = new qK({
          client: Vt,
          buffer: Kt,
          setHoldDraws: tt => {
            jt.setHoldDraws(tt)
          },
          notify: Zq.f,
          onRecorderState: () => {
            var tt;
            null === (tt = (0, uq.e)()) || void 0 === tt || tt.recorderChanged()
          },
          onViewerChange: () => {
            var tt;
            null === (tt = (0, uq.e)()) || void 0 === tt || tt.viewerChanged()
          },
          onReplayOption: jt => {
            ! function(tt, jt) {
              var bt, dt;
              const qt = Qd.mb[jt.key];
              if (void 0 === qt) return;
              let Kt = null !== (bt = jt.value) && void 0 !== bt ? bt : JSON.parse(JSON.stringify(null !== (dt = OD.d[qt]) && void 0 !== dt ? dt : null));
              if (null !== jt.value && jt.key < Qd.Ob.Environment && "string" === typeof Kt) try {
                Kt = JSON.parse(Kt)
              } catch (Wt) {
                return void console.warn(`${MD} a replay's ${qt} isn't JSON`, Wt)
              }
              tt.applyNewClientOptions({
                [qt]: Kt
              })
            }(tt.options, jt)
          },
          onReplayUiEvent: sD,
          onReplayOpened: jt => {
            this.entityHooks.opened((0, St._b)(jt)), tt.replayShaderPack(jt)
          },
          meshPending: () => {
            var tt, bt;
            return null !== (tt = null === (bt = jt.lastHeader) || void 0 === bt ? void 0 : bt.renderPending) && void 0 !== tt ? tt : 0
          },
          viewerOpen: Pq.d,
          download: tt => {
            (0, xq.e)(tt)
          }
        });
        this.runtime = pt, dt.replay = pt.sink, (0, uq.r)(pt);
        const It = new QK({
          live: () => {
            var tt;
            return !jt.isStopped && !0 === (null === (tt = pt.currentViewer) || void 0 === tt ? void 0 : tt.inPlayback)
          },
          cmd: Wt,
          dragScale: rK
        });
        this.freecam = It, (0, uq.o)(It), this.recordedOptions = function(tt, jt) {
          const bt = Qd.mb,
            dt = bt.map(((bt, dt) => jt.subscribe(bt, (jt => {
              tt.setOption(dt, jt)
            }))));
          return {
            sendAll() {
              tt.setAllOptions(bt.map((tt => jt.get(tt))))
            },
            stop() {
              for (const tt of dt) tt()
            }
          }
        }(pt.recorder, tt.options), this.stops = [(0, Rd.j)((tt => {
          It.flush();
          try {
            this.replay.beforeFrame(tt)
          } catch (jt) {
            this.deps.reportFault("replayFrame", jt)
          }
        })), (0, Rd.v)(((tt, jt) => {
          try {
            this.recorder.afterFrame(), jt && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (bt) {
            this.deps.reportFault("recorderFrame", bt)
          }
          try {
            pt.afterFrame(tt)
          } catch (bt) {
            this.deps.reportFault("replayRuntime", bt)
          }
        })), xD(pt), () => {
          this.recordedOptions.stop()
        }, GD(pt.recorder), (0, DK.k)((tt => {
          let {
            action: jt,
            down: bt
          } = tt;
          var dt;
          bt && (null === (dt = (0, uq.e)()) || void 0 === dt || dt.keyDown(jt))
        }))];
        const Tt = () => {
          const tt = pt.currentViewer;
          return !0 === (null === tt || void 0 === tt ? void 0 : tt.isOpen) ? tt : null
        };
        (0, hq.i)({
          open: (tt, jt) => this.open(tt, jt),
          replayKey: () => {
            var tt, jt;
            return null !== (tt = null === (jt = Tt()) || void 0 === jt ? void 0 : jt.id) && void 0 !== tt ? tt : null
          },
          saveRefusal: () => {
            var tt, jt;
            return null !== (tt = null === (jt = Tt()) || void 0 === jt ? void 0 : jt.saveRefusal) && void 0 !== tt ? tt : null
          },
          encode: () => {
            var tt, jt;
            return null !== (tt = null === (jt = Tt()) || void 0 === jt ? void 0 : jt.save()) && void 0 !== tt ? tt : Promise.resolve(null)
          },
          fileHandle: () => {
            var tt, jt;
            return null !== (tt = null === (jt = pt.currentViewer) || void 0 === jt ? void 0 : jt.fileHandle) && void 0 !== tt ? tt : null
          },
          markSaved: (tt, jt) => {
            var bt;
            null === (bt = pt.currentViewer) || void 0 === bt || bt.markSaved(tt, jt)
          }
        })
      }
      netEvent(tt) {
        if ("connection" === tt.type)
          if (tt.phase === pt.M.Activated) {
            this.activeConn = tt.conn;
            const jt = this.deps.sessionInfo(tt.conn);
            null !== jt && (this.runtime.activated({
              lobbyType: (0, Mt.r)(jt.lobbyName),
              gameNameWithVariation: jt.gameNameWithVariation,
              lobbyName: jt.lobbyName
            }), this.recordedOptions.sendAll())
          } else tt.phase !== pt.M.Left && tt.phase !== pt.M.Closed || tt.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const tt of this.stops) tt();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, uq.k)() === this.runtime && (0, uq.r)(null), (0, uq.g)() === this.freecam && (0, uq.o)(null), (0, hq.i)(uD), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(tt, jt) {
        const {
          running: bt
        } = this.deps;
        if (bt.isStopped) throw new Error(Zq.e.coreStopped.text);
        if (tt.byteLength > 67108864) throw new Error(Zq.e.cantOpen.text);
        let dt;
        try {
          dt = await async function(tt) {
            const jt = await tt.loadViewer();
            return jt.inPlayback || (0, Rd.H)().leaveGame(null), jt
          }(this.runtime)
        } catch (qt) {
          throw console.warn(`${mD} the replay viewer didn't load`, qt), new Error(Zq.e.viewerLoadFailed.text)
        }
        if (bt.isStopped) throw new Error(Zq.e.coreStopped.text);
        await dt.open(tt, jt)
      }
    }
    var FD = bt(2085);

    function yD(tt, jt) {
      const {
        aux: bt,
        payload: dt
      } = function(tt) {
        return {
          aux: tt.reset ? pt.oc.ResetFirst : 0,
          payload: kD(tt.changes)
        }
      }(jt);
      tt.queueOptions(bt, dt) && (jt.reset && FD.e.reset(), FD.e.apply(jt.changes))
    }
    const LD = new TextEncoder;

    function kD(tt) {
      const jt = new fD;
      return AD(jt, tt), jt.bytes()
    }
    class fD {
      constructor() {
        this.buf = new Uint8Array(256), this.view = new DataView(this.buf.buffer), this.len = 0
      }
      room(tt) {
        if (this.len + tt <= this.buf.length) return;
        const jt = new Uint8Array(Math.max(2 * this.buf.length, this.len + tt));
        jt.set(this.buf.subarray(0, this.len)), this.buf = jt, this.view = new DataView(jt.buffer)
      }
      u8(tt) {
        this.room(1), this.buf[this.len++] = tt
      }
      tagged(tt, jt, bt) {
        this.room(1 + jt), this.buf[this.len++] = tt, 1 === jt ? this.view.setUint8(this.len, bt) : 2 === jt ? this.view.setUint16(this.len, bt) : this.view.setUint32(this.len, bt), this.len += jt
      }
      signed(tt, jt, bt) {
        this.room(1 + jt), this.buf[this.len++] = tt, 1 === jt ? this.view.setInt8(this.len, bt) : 2 === jt ? this.view.setInt16(this.len, bt) : this.view.setInt32(this.len, bt), this.len += jt
      }
      f64(tt) {
        this.room(9), this.buf[this.len++] = 203, this.view.setFloat64(this.len, tt), this.len += 8
      }
      raw(tt) {
        this.room(tt.length), this.buf.set(tt, this.len), this.len += tt.length
      }
      bytes() {
        return this.buf.slice(0, this.len)
      }
    }

    function wD(tt, jt, bt, dt, qt, Kt, Wt) {
      jt < dt ? tt.u8(bt | jt) : null !== qt && jt < 256 ? tt.tagged(qt, 1, jt) : jt < 65536 ? tt.tagged(Kt, 2, jt) : tt.tagged(Wt, 4, jt)
    }

    function AD(tt, jt) {
      switch (typeof jt) {
        case "undefined":
          return void tt.raw(ta);
        case "boolean":
          return void tt.u8(jt ? 195 : 194);
        case "number":
          return void
          function(tt, jt) {
            jt >>> 0 === jt ? jt < 128 ? tt.u8(jt) : jt < 256 ? tt.tagged(204, 1, jt) : jt < 65536 ? tt.tagged(205, 2, jt) : tt.tagged(206, 4, jt) : (jt | 0) === jt ? jt >= -32 ? tt.u8(255 & jt) : jt >= -128 ? tt.signed(208, 1, jt) : jt >= -32768 ? tt.signed(209, 2, jt) : tt.signed(210, 4, jt) : tt.f64(jt)
          }(tt, jt);
        case "string": {
          const bt = LD.encode(jt);
          return wD(tt, bt.length, 160, 32, 217, 218, 219), void tt.raw(bt)
        }
        case "object":
          break;
        default:
          return void tt.u8(192)
      }
      if (null === jt) tt.u8(192);
      else if (Array.isArray(jt)) {
        wD(tt, jt.length, 144, 16, null, 220, 221);
        for (const bt of jt) AD(tt, bt)
      } else if (jt instanceof Uint8Array) wD(tt, jt.length, 0, 0, 196, 197, 198), tt.raw(jt);
      else {
        const bt = Object.keys(jt);
        wD(tt, bt.length, 128, 0, null, 222, 223);
        for (const dt of bt) AD(tt, dt), AD(tt, jt[dt])
      }
    }
    const ta = new Uint8Array([212, 0, 0]);
    var ja = bt(37607),
      ba = bt(37697),
      da = bt(42791),
      qa = bt(42824),
      Ka = bt(2404);
    const Wa = [1e3, 3e3, 9e3];
    class Da {
      constructor(tt) {
        this.host = tt, this.sets = new Map, this.table = [], this.generation = 0, this.iI = !1
      }
      onEvent(tt) {
        const jt = function(tt) {
          if (tt.byteLength !== pt.Dd) return null;
          const jt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
          return {
            want: jt.getUint16(0, !0),
            release: jt.getUint16(2, !0)
          }
        }(tt);
        jt && !this.iI && (jt.release !== pt.Fd && this.release(jt.release), jt.want !== pt.Fd && this.want(jt.want))
      }
      reset(tt) {
        if (!this.iI) {
          for (const [tt, jt] of this.sets) "ready" === jt.state && this.releaseAll(jt.distinct), this.sets.delete(tt);
          this.table = tt, this.generation++
        }
      }
      dispose() {
        if (this.iI) return;
        this.iI = !0, this.generation++, this.table = [];
        const tt = [...this.sets.values()];
        this.sets.clear();
        let jt = null;
        for (const dt of tt)
          for (const tt of "ready" === dt.state ? dt.distinct : []) try {
            this.host.TKt(tt)
          } catch (bt) {
            jt ??= {
              error: bt
            }
          }
        if (jt) throw jt.error
      }
      isReady(tt) {
        var jt;
        return "ready" === (null === (jt = this.sets.get(tt)) || void 0 === jt ? void 0 : jt.state)
      }
      want(tt) {
        const jt = this.sets.get(tt);
        if ("loading" === (null === jt || void 0 === jt ? void 0 : jt.state)) return jt.wanted = !0, void this.capAnswer(tt, jt);
        if ("ready" === (null === jt || void 0 === jt ? void 0 : jt.state)) return void this.host.sendReady(Qa(tt, jt.images, jt.size));
        const bt = this.table[tt];
        if (!bt || 1 !== bt.urls.length && bt.urls.length !== Qd.fc.CubeFaces) return this.host.sendReady(Ca(tt)), void this.host.onLoadFailed(tt, "", new Error(`no image set ${tt}`));
        const dt = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(tt, dt), this.load(tt, bt, dt, this.generation, 0), this.capAnswer(tt, dt)
      }
      capAnswer(tt, jt) {
        this.host.wait(4e3, (() => {
          this.sets.get(tt) === jt && jt.wanted && this.host.sendReady(Ca(tt))
        }))
      }
      load(tt, jt, bt, dt, qt) {
        const Kt = [...new Set(jt.urls)];
        Promise.allSettled(Kt.map((tt => this.host.loadImage(tt, jt.orientation)))).then((Wt => {
          const Dt = Wt.flatMap((tt => "fulfilled" === tt.status ? [tt.value] : [])),
            Qt = dt === this.generation && this.sets.get(tt) === bt,
            Ct = Wt.findIndex((tt => "rejected" === tt.status));
          if (!Qt || !bt.wanted) return this.iI ? void this.releaseAfterDispose(Dt.map(aa)) : (this.releaseAll(Dt.map(aa)), void(Qt && this.sets.delete(tt)));
          Ct < 0 ? this.loaded(tt, jt, Kt, Dt) : (this.releaseAll(Dt.map(aa)), this.host.sendReady(Ca(tt)), qt < Wa.length ? this.host.wait(Wa[qt], (() => {
            dt === this.generation && this.sets.get(tt) === bt && (bt.wanted ? this.load(tt, jt, bt, dt, qt + 1) : this.sets.delete(tt))
          })) : (this.sets.delete(tt), this.host.onLoadFailed(tt, Kt[Ct], Wt[Ct].reason)))
        }))
      }
      loaded(tt, jt, bt, dt) {
        const [qt] = dt, Kt = [qt.width, qt.height], Wt = dt.every((tt => tt.width === Kt[0] && tt.height === Kt[1])), Dt = jt.urls.length === Qd.fc.CubeFaces;
        if (!Wt || Kt[0] <= 0 || Kt[1] <= 0 || Kt[0] > 65535 || Kt[1] > 65535 || Dt && Kt[0] !== Kt[1]) {
          this.releaseAll(dt.map(aa)), this.sets.delete(tt), this.host.sendReady(Ca(tt));
          const bt = dt.map((tt => `${tt.width}x${tt.height}`));
          return void this.host.onLoadFailed(tt, jt.urls[0], new Error(`set ${tt}'s images can't make its texture: ${bt.join(", ")}`))
        }
        const Qt = jt.urls.map((tt => dt[bt.indexOf(tt)].id)),
          Ct = dt.map(aa);
        this.sets.set(tt, {
          state: "ready",
          images: Qt,
          distinct: Ct,
          size: Kt
        }), this.host.sendReady(Qa(tt, Qt, Kt))
      }
      release(tt) {
        const jt = this.sets.get(tt);
        "loading" === (null === jt || void 0 === jt ? void 0 : jt.state) ? jt.wanted = !1: "ready" === (null === jt || void 0 === jt ? void 0 : jt.state) && (this.releaseAll(jt.distinct), this.sets.delete(tt))
      }
      releaseAll(tt) {
        for (const jt of tt) this.host.TKt(jt)
      }
      releaseAfterDispose(tt) {
        for (const jt of tt) try {
          this.host.TKt(jt)
        } catch {}
      }
    }

    function aa(tt) {
      return tt.id
    }

    function Qa(tt, jt, bt) {
      const dt = new Uint8Array(Qd.fc.SkyImagesReadyBytes),
        qt = new DataView(dt.buffer);
      return qt.setUint16(0, tt, !0), qt.setUint16(2, jt.length, !0), qt.setUint16(4, bt[0], !0), qt.setUint16(6, bt[1], !0), jt.slice(0, Qd.fc.CubeFaces).forEach(((tt, jt) => {
        qt.setUint32(8 + 4 * jt, tt, !0)
      })), dt
    }

    function Ca(tt) {
      const jt = new Uint8Array(Qd.fc.SkyImagesReadyBytes),
        bt = new DataView(jt.buffer);
      return bt.setUint16(0, tt, !0), bt.setUint16(2, Qd.fc.Failed, !0), jt
    }
    let Ja = Promise.resolve();
    async function Va(tt, jt) {
      let bt;
      try {
        bt = await (0, Ka.G)(tt)
      } catch (Kt) {
        throw new da.d("fetch", tt, {
          cause: Kt
        })
      }
      const dt = Ja.then((() => async function(tt, jt) {
        const bt = new Blob([tt.slice()]);
        let dt = await createImageBitmap(bt, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: jt
        });
        const qt = 1024 / Math.max(dt.width, dt.height);
        if (qt < 1) {
          const tt = dt;
          try {
            dt = await createImageBitmap(tt, {
              resizeWidth: Math.max(1, Math.round(tt.width * qt)),
              resizeHeight: Math.max(1, Math.round(tt.height * qt)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            tt.close()
          }
        }
        return dt
      }(bt, jt)));
      let qt;
      Ja = dt.catch((() => {}));
      try {
        qt = await dt
      } catch (Kt) {
        throw new da.d("decode", tt, {
          cause: Kt
        })
      }
      return {
        id: (0, da.p)(qt),
        width: qt.width,
        height: qt.height
      }
    }
    var pa = bt(2316),
      Ia = bt(35256),
      Ta = bt(40715);
    const na = pa.h.length,
      oa = new Set([...pa.h, "earth"]);

    function ra(tt) {
      const jt = [],
        bt = [],
        dt = (tt, dt) => {
          if ("custom" === dt.type) {
            bt.push({
              id: tt,
              kind: Qd.fc.KindCustom,
              set: jt.length,
              earth: null
            });
            const qt = [dt.px, dt.py, dt.pz, dt.nx, dt.ny, dt.nz];
            jt.push({
              urls: (0, Ta.h)(qt),
              orientation: "none"
            })
          } else bt.push({
            id: tt,
            kind: Qd.fc.KindEarth,
            set: 0,
            earth: dt
          })
        };
      pa.h.forEach(((jt, bt) => {
        var qt;
        dt(bt, null !== (qt = ia(tt[jt])) && void 0 !== qt ? qt : Ia.n[jt])
      }));
      const qt = ia(tt.earth);
      "earth" === (null === qt || void 0 === qt ? void 0 : qt.type) && dt(na, qt);
      const Kt = new TextEncoder,
        Wt = [],
        Dt = [];
      for (const [It, Tt] of Object.entries(tt)) {
        const tt = oa.has(It) ? null : ia(Tt);
        if (null === tt) continue;
        const jt = Kt.encode(It);
        jt.length > 255 ? Dt.push(`Ignoring texture pack skybox ${It}, whose name is over 255 bytes`) : Wt.length === Qd.fc.MaxAdded ? Dt.push(`Ignoring texture pack skybox ${It}, past the ${Qd.fc.MaxAdded} skies a pack can add`) : (Wt.push(jt), dt(Qd.fc.AddedId, tt))
      }
      const Qt = jt.length;
      jt.push({
        urls: Ia.d.map((tt => Ia.g + tt)),
        orientation: "none"
      }), jt.push({
        urls: [Ia.j],
        orientation: "flipY"
      }), jt.push({
        urls: [Ia.b],
        orientation: "flipY"
      });
      const Ct = Qd.fc.SkyTableHeaderBytes + bt.length * Qd.fc.SkyTableEntryBytes,
        Jt = new Uint8Array(Ct + Wt.reduce(((tt, jt) => tt + 1 + jt.length), 0)),
        Vt = new DataView(Jt.buffer);
      Vt.setUint16(0, Qt, !0), Vt.setUint16(2, Qt + 1, !0), Vt.setUint16(4, Qt + 2, !0), Vt.setUint16(6, bt.length, !0), bt.forEach(((tt, jt) => {
        const bt = Qd.fc.SkyTableHeaderBytes + jt * Qd.fc.SkyTableEntryBytes;
        Vt.setUint16(bt, tt.id, !0), Vt.setUint8(bt + 2, tt.kind);
        const dt = bt + 4;
        tt.earth ? function(tt, jt, bt) {
          const dt = tt;
          let qt = 0,
            Kt = 0;
          for (const [Wt, Dt] of Ra) {
            const tt = dt[Wt];
            "number" === typeof tt && Number.isFinite(tt) && (jt.setFloat32(bt + 4 * Dt, tt, !0), qt |= 1 << Dt)
          }
          for (const [Wt, Dt, Qt] of za) {
            const tt = dt[Wt];
            Array.isArray(tt) && 3 === tt.length && tt.every((tt => "number" === typeof tt && Number.isFinite(tt))) && (tt.forEach(((tt, dt) => {
              jt.setFloat32(bt + Qt + 4 * dt, tt, !0)
            })), qt |= Dt)
          }
          la.forEach(((tt, Kt) => {
            let [Wt, Dt] = tt;
            const Qt = dt[Wt];
            "number" === typeof Qt && Number.isFinite(Qt) && (jt.setFloat32(bt + Qd.s.CameraOffsetAt + 4 * Kt, Qt, !0), qt |= Dt)
          }));
          for (const [Wt, Dt] of Ba) {
            const tt = dt[Wt];
            null !== tt && void 0 !== tt && (qt |= Dt, tt && (Kt |= Dt >>> 14))
          }
          jt.setUint32(bt + Qd.s.PresentAt, qt, !0), jt.setUint8(bt + Qd.s.FlagsAt, Kt)
        }(tt.earth, Vt, dt) : Vt.setUint16(dt, tt.set, !0)
      }));
      let pt = Ct;
      for (const It of Wt) Jt[pt] = It.length, Jt.set(It, pt + 1), pt += 1 + It.length;
      return {
        payload: Jt,
        sets: jt,
        leftOut: Dt
      }
    }

    function ia(tt) {
      if ("object" !== typeof tt || null === tt) return null;
      const jt = tt;
      if ("earth" === jt.type) return tt;
      return "custom" === jt.type && ["px", "py", "pz", "nx", "ny", "nz"].every((tt => {
        const bt = jt[tt];
        return "string" === typeof bt && bt.length > 0
      })) ? tt : null
    }
    const Ra = [
        ["inclination", Qd.s.Inclination],
        ["turbidity", Qd.s.Turbidity],
        ["luminance", Qd.s.Luminance],
        ["rayleigh", Qd.s.Rayleigh],
        ["mieCoefficient", Qd.s.MieCoefficient],
        ["mieDirectionalG", Qd.s.MieDirectionalG],
        ["distance", Qd.s.Distance],
        ["azimuth", Qd.s.Azimuth]
      ],
      za = [
        ["sunPosition", Qd.s.SunPosition, Qd.s.SunPositionAt],
        ["up", Qd.s.Up, Qd.s.UpAt],
        ["vertexTint", Qd.s.VertexTint, Qd.s.VertexTintAt]
      ],
      la = [
        ["xCameraOffset", Qd.s.CameraOffsetX],
        ["yCameraOffset", Qd.s.CameraOffsetY],
        ["zCameraOffset", Qd.s.CameraOffsetZ]
      ],
      Ba = [
        ["useSunPosition", Qd.s.UseSunPosition],
        ["dithering", Qd.s.Dithering],
        ["infiniteDistance", Qd.s.InfiniteDistance]
      ];

    function Ya(tt, jt, bt) {
      const dt = new va({
        writeCmd: tt,
        warn: jt,
        followPack: Na(bt, jt)
      });
      return dt.start(), dt
    }

    function Na(tt, jt) {
      return bt => {
        let dt = () => {};
        const qt = tt((tt => {
          dt(), dt = () => {}, null !== tt ? dt = tt.subscribe((tt => {
            bt(function(tt, jt, bt) {
              if ("object" !== typeof tt || null === tt) return null;
              const dt = tt.skyBoxes;
              if ("object" !== typeof dt || null === dt) return null;
              if ("player" === jt) return dt;
              return Object.fromEntries(Object.entries(dt).filter((tt => {
                let [jt, dt] = tt;
                return !! function(tt) {
                  if ("object" !== typeof tt || null === tt) return !1;
                  return "earth" === tt.type || Object.entries(tt).every((tt => {
                    let [jt, bt] = tt;
                    return "type" === jt || ("" === (dt = bt) || null !== function(tt) {
                      var jt, bt, dt;
                      return "string" !== typeof tt ? null : null !== (jt = null === (bt = Oa.exec(tt)) || void 0 === bt || null === (dt = bt.groups) || void 0 === dt ? void 0 : dt.base64) && void 0 !== jt ? jt : null
                    }(dt));
                    var dt
                  }))
                }(dt) || (bt(`Ignoring texture pack skybox ${jt}, whose faces are not all data URLs`, null), !1)
              })))
            }(tt.pack, null === tt.gameSource ? "player" : "customGame", jt))
          })) : bt(null)
        }));
        return () => {
          qt(), dt()
        }
      }
    }
    class va {
      constructor(tt) {
        var jt, bt, dt;
        this.host = tt, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.iI = !1, this.wait = null !== (jt = tt.wait) && void 0 !== jt ? jt : (tt, jt) => {
          setTimeout(jt, tt)
        }, this.loader = new Da({
          loadImage: null !== (bt = tt.loadImage) && void 0 !== bt ? bt : Va,
          TKt: null !== (dt = tt.TKt) && void 0 !== dt ? dt : da.s,
          sendReady: tt => {
            this.queue.push({
              kind: Qd.fc.SkyImagesReady,
              payload: tt
            })
          },
          onLoadFailed: (jt, bt, dt) => {
            tt.warn(`sky image set ${jt} (${bt}) didn't load: the last sky stays`, dt)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(qa.c, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((tt => {
          this.write(null !== tt && void 0 !== tt ? tt : {})
        }))
      }
      onEvent(tt) {
        this.loader.onEvent(tt)
      }
      drain() {
        if (0 === this.queue.length) return;
        let tt = 0;
        for (; tt < this.queue.length && this.host.writeCmd(this.queue[tt].kind, 0, this.queue[tt].payload);) tt++;
        tt > 0 && this.queue.splice(0, tt)
      }
      dispose() {
        this.iI = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(tt) {
        if (this.iI) return;
        const jt = ra(tt);
        if (!(this.written && (bt = this.written, dt = jt, bt.payload.length === dt.payload.length && bt.payload.every(((tt, jt) => tt === dt.payload[jt])) && bt.sets.length === dt.sets.length && bt.sets.every(((tt, jt) => {
            const bt = dt.sets[jt];
            return tt.orientation === bt.orientation && tt.urls.length === bt.urls.length && tt.urls.every(((tt, jt) => tt === bt.urls[jt]))
          }))))) {
          var bt, dt;
          for (const tt of jt.leftOut) this.host.warn(tt, null);
          this.written = jt, this.loader.reset(jt.sets), this.queue = this.queue.filter((tt => tt.kind !== Qd.fc.SkyImagesReady)), this.queue.push({
            kind: Qd.fc.SkyTable,
            payload: jt.payload
          })
        }
      }
    }
    const Oa = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var Sa = bt(2941),
      Ma = bt(2939),
      Ha = bt(277),
      ca = bt(171),
      sa = bt(3923),
      ma = bt(3930),
      ea = bt(253),
      Ua = bt(261),
      Ga = bt(4006),
      xa = bt(4031),
      ha = bt(4037),
      Za = bt(92),
      Pa = bt(4108),
      ua = bt(4102),
      ga = bt(319),
      Xa = bt(42690);
    class Ea {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, WK.m)(Ud.N, (tt => {
          this.onReply((0, KK.f)(Ud.N, tt), performance.now())
        }))
      }
      onFrame(tt, jt) {
        null === this.id ? this.id = tt : tt !== this.id && (this.id = tt, this.sentMs = document.hidden ? null : jt)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(tt, jt) {
        tt === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(jt - this.sentMs), this.sentMs = null)
      }
      take() {
        const tt = this.roundTripMs;
        return this.roundTripMs = null, tt
      }
      stop() {
        this.stopReplies()
      }
    }
    class Fa {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(tt, jt, bt, dt) {
        const qt = tt - this.sampled >>> 0,
          Kt = jt - this.timed >>> 0,
          Wt = bt - this.frameUs >>> 0,
          Dt = this.primed;
        return this.sampled = tt, this.timed = jt, this.frameUs = bt, this.primed = !0, !(!Dt || qt > 64 || Kt > 64) && (dt && Wt <= 1e6 * Kt && (this.windowTimed += Kt, this.windowUs += Wt), dt && qt > 0)
      }
      reset() {}
      snapshotAndReset() {
        const tt = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: tt,
          submitToDoneMs: null
        }
      }
    }
    const ya = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class La {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(tt, jt) {
        const bt = Math.min(4096, this.count + jt);
        this.samples.fill(tt, this.count, bt), this.count = bt
      }
      clear() {
        this.count = 0
      }
      take() {
        const tt = this.count;
        if (this.count = 0, tt < 30) return ya;
        const jt = this.samples.subarray(0, tt).sort(),
          bt = bt => jt[Math.min(tt - 1, Math.floor(bt * tt))];
        return {
          lagP50Ms: bt(.5),
          lagP90Ms: bt(.9)
        }
      }
    }
    class ka {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new La
      }
      onFrame(tt, jt) {
        const bt = tt.headerWord(Qd.I.Pacing),
          dt = tt.headerWord(Qd.I.PacingLagUs),
          qt = (bt >>> Qd.W.LagsShift) - (this.word >>> Qd.W.LagsShift) & Qd.W.CountMask,
          Kt = qt > 0 ? (dt - this.lagUs >>> 0) / qt / 1e3 : 0,
          Wt = this.primed && qt <= 64 && Kt <= 6e4;
        this.word = bt, this.lagUs = dt, this.primed = !0, Wt && jt && qt > 0 && 0 !== (bt & Qd.W.Defaulted) && this.lags.add(Kt, qt)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(tt) {
        return tt ? this.lags.take() : (this.lags.clear(), ya)
      }
    }
    var fa = bt(3997),
      wa = bt(35394),
      Aa = bt(4012),
      tQ = bt(42728),
      jQ = bt(35386),
      bQ = bt(3938),
      dQ = bt(4017);
    const qQ = {
      none: !0,
      compatibility_mode: !0,
      not_requested: !1,
      webgl_holdback: !1,
      off_after_loss: !1,
      old_intel_driver: !1,
      intel_gen9: !1,
      gpu_class_webgl: !1,
      gpu_wasm_arm: !1,
      safari_26: !1,
      safari_27: !1,
      few_wasm_memories: !1,
      no_webgpu_api: !1,
      no_adapter: !0,
      compatibility_held: !0,
      software_adapter: !0,
      adapter_error: !0,
      load_failed: !0,
      start_no_adapter: !0,
      device_failed: !0,
      start_failed: !0,
      _unloaded: null
    };

    function KQ(tt) {
      return new WQ(tt)
    }
    class WQ {
      constructor(tt) {
        this.shell = tt, this.tracker = new ma.c, this.gpu = new Fa, this.pacing = new ka, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Ea, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new fa.c(this.tracker, ((tt, jt, bt, dt) => {
          this.shell.mainStalled(tt, jt, bt, dt)
        }), (tt => this.shell.Zm(tt))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, wa.b)(tt.backend, tt.canvas, tt.adapterVendor), this.tracker.start((() => !tt.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, bQ.d)("wasm", (() => {
          const {
            n: jt,
            sampleCount: bt
          } = (0, tQ.e)();
          return `${tt.backend}, quality steps aim at up to ${dQ.b.target.maxFps} fps, pixel n ${jt}, msaa ${bt}`
        }), (jt => {
          jt.setLoadCounts(tt.readLoadCounts), this.frameDebug = jt
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(tt) {
        var jt;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(tt), null === (jt = this.frameDebug) || void 0 === jt || jt.animationFrame()
      }
      sendsWent(tt, jt, bt) {
        this.ping.onFrame(tt.headerWord(Qd.I.PingSent), jt), this.sendsStartMs = jt, this.sendsEndMs = bt
      }
      frameRan(tt, jt, bt, dt) {
        var qt;
        this.ping.onFrame(tt.headerWord(Qd.I.PingSent), bt);
        const Kt = this.tracker;
        this.pacing.onFrame(tt, Kt.isSampling());
        const Wt = tt.headerWord(Qd.I.TickUs) / 1e3 + (0, Rd.I)();
        var Dt;
        (Kt.nB(Wt), null === (qt = this.frameDebug) || void 0 === qt || qt.wasmFrame(tt, jt, bt, dt, Kt.isSampling(), Wt), null !== this.game) && (null === (Dt = this.frameDebug) || void 0 === Dt || Dt.inGame());
        const Qt = this.sendsStartMs >= jt ? this.sendsEndMs - this.sendsStartMs : 0,
          Ct = Math.max(0, bt - jt - Wt - Qt);
        if ("drawn" !== dt) return void("paced" === dt ? (this.pacedCpuMs += Ct, this.mainStall.paced()) : "skipped" === dt && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(jt), Kt.onFrameStart(jt);
        this.gpu.onFrame(tt.headerWord(Qd.I.GpuSampled), tt.headerWord(Qd.I.GpuTimed), tt.headerWord(Qd.I.GpuFrameUs), Kt.isSampling()) && Kt.onGpuSampleStarted(), Kt.onFrameCpu(Ct + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(jt)
      }
      framePaced() {
        var tt;
        this.mainStall.paced(), null === (tt = this.frameDebug) || void 0 === tt || tt.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const tt of this.timers) clearInterval(tt);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const tt = this.shell.joinedGame();
        if (tt !== this.game) {
          var jt;
          if (this.game = tt, null !== tt) null === (jt = this.frameDebug) || void 0 === jt || jt.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, this.mainStall.reset()
        }
        return null !== tt
      }
      countFpsFrame(tt) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = tt
        }
        this.fpsFrames++;
        const jt = tt - this.fpsSpanStartMs;
        if (!(jt < ha.e)) {
          if (!document.hidden) {
            const tt = 1e3 * this.fpsFrames / jt;
            this.firstSpanFps ??= tt, this.initialFps = this.firstSpanFps, this.fpsOverTime = tt
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = tt
        }
      }
      flush() {
        const tt = this.followGame(),
          {
            cpuFrameMs: jt,
            refreshHz: bt,
            cpuBottleneck: qt,
            frameIntervalCv: Kt,
            ...Wt
          } = this.tracker.snapshotAndReset(),
          Dt = this.shell.inGame(),
          Qt = Dt && this.inGameAtLastFlush,
          Ct = Qt ? Wt : (0, sa.e)(Wt),
          Jt = this.pacing.snapshotAndReset(Qt);
        if (this.inGameAtLastFlush = Dt, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !tt || !this.shell.canSend()) return;
        const Vt = performance.now(),
          It = (0, xa.z)((0, xa.v)(Vt), this.unsentPage),
          nt = function(tt, jt, bt, qt, Kt, Wt, Dt, Qt) {
            var Ct, Jt, Vt, pt, It;
            const Tt = {},
              {
                canvas: nt
              } = tt,
              ot = (0, Ga.i)({
                refreshHz: jt.refreshHz,
                msaa: tt.msaa(),
                autoMsaaOff: (0, jQ.c)()
              });
            for (const rt of (0, Ma.i)()) {
              const it = rt.name;
              let Rt;
              if ((0, Ha.C)(it)) Rt = (0, xa.e)(it);
              else if ((0, xa.j)(it)) Rt = Qt[it];
              else if ((0, Ga.l)(it)) Rt = ot[it];
              else switch (it) {
                case "fps":
                  Rt = qt;
                  break;
                case "Wa":
                  Rt = Kt;
                  break;
                case "Ja":
                  Rt = (0, Aa.x)((0, tQ.e)().n);
                  break;
                case "Va":
                  Rt = Math.max(nt.width, nt.height);
                  break;
                case "pa":
                  Rt = Math.min(nt.width, nt.height);
                  break;
                case "Ia":
                  Rt = navigator.hardwareConcurrency || null;
                  break;
                case "Ta":
                  Rt = (0, pK.getWebGpuSupported)();
                  break;
                case "na":
                  Rt = null === tt.fallbackReason ? null : qQ[tt.fallbackReason];
                  break;
                case "oa":
                  Rt = jt.cpuFrameMs;
                  break;
                case "ra":
                  Rt = jt.refreshHz;
                  break;
                case "ia":
                  Rt = jt.cpuBottleneck;
                  break;
                case "Ra":
                  Rt = jt.frameIntervalCv;
                  break;
                case "za":
                  Rt = jt.frameMs;
                  break;
                case "la":
                  Rt = jt.tickMs;
                  break;
                case "Sa":
                  Rt = jt.mainBusyShare;
                  break;
                case "Ma":
                  Rt = jt.mainProbeDelayMs;
                  break;
                case "Ba":
                  Rt = jt.longAnimationFramesPerMin;
                  break;
                case "Ya":
                  Rt = jt.longAnimationFrameTimeShare;
                  break;
                case "Na":
                  Rt = jt.longAnimationFrameScriptShare;
                  break;
                case "va":
                  Rt = jt.framesOver50msPerMin;
                  break;
                case "Oa":
                  Rt = jt.framesOver100msPerMin;
                  break;
                case "Ha":
                  Rt = jt.gpuPassMs;
                  break;
                case "ca":
                  Rt = jt.gpuSubmitToDoneMs;
                  break;
                case "sa":
                  Rt = bt.lagP50Ms;
                  break;
                case "ma":
                  Rt = bt.lagP90Ms;
                  break;
                case "ya":
                  Rt = (0, Sa.f)(Wt);
                  break;
                case "Ca":
                  Rt = Dt;
                  break;
                case "ea":
                case "Ua":
                case "Ga":
                case "xa":
                case "ha":
                case "Pa":
                case "ua":
                case "ga":
                case "Xa":
                case "Ea":
                case "Fa":
                case "La":
                case "ka":
                case "fa":
                case "wa":
                  Rt = null;
                  break;
                case "VQ":
                  Rt = (0, pK.getPlatformType)();
                  break;
                case "pQ":
                  Rt = (0, pK.getGpuVendor)();
                  break;
                case "IQ":
                  Rt = Xa.b[tt.backend];
                  break;
                case "TQ":
                  Rt = (0, Za.b)();
                  break;
                case "nQ":
                  Rt = (0, pK.getOperatingSystem)();
                  break;
                case "oQ":
                  Rt = (0, pK.getTrafficSource)();
                  break;
                case "rQ":
                  Rt = null !== (Ct = dt.e.get("gameEntrySource")) && void 0 !== Ct ? Ct : ca.d;
                  break;
                case "iQ":
                  Rt = null !== (Jt = jt.frameLimiter) && void 0 !== Jt ? Jt : ca.d;
                  break;
                case "RQ":
                  Rt = (0, ea.h)();
                  break;
                case "zQ":
                  Rt = null !== (Vt = (0, Ua.b)()) && void 0 !== Vt ? Vt : ca.d;
                  break;
                case "lQ":
                  Rt = (0, ea.b)(nt.width, nt.height);
                  break;
                case "BQ":
                  Rt = (0, Ma.k)(-(new Date).getTimezoneOffset());
                  break;
                case "MQ":
                  Rt = null !== (pt = tt.fallbackReason) && void 0 !== pt ? pt : ca.d;
                  break;
                case "mQ":
                  Rt = "ready";
                  break;
                case "eQ":
                  Rt = (0, pK.getSoftwareRenderer)();
                  break;
                case "NQ":
                  Rt = (0, Pa.d)();
                  break;
                case "vQ":
                  Rt = (0, ua.e)().replayState;
                  break;
                case "OQ":
                  Rt = (0, ua.e)().replaySelection;
                  break;
                case "SQ":
                  Rt = null !== tt.shaderPackReach() ? "true" : "false";
                  break;
                case "UQ":
                  Rt = null !== (It = tt.shaderPackReach()) && void 0 !== It && It.sceneDepth ? "true" : "false";
                  break;
                case "GQ": {
                  const jt = tt.shaderPackReach();
                  Rt = null !== jt && void 0 !== jt && jt.sunShadow ? "all" : null !== jt && void 0 !== jt && jt.airShadow ? "air" : "none";
                  break
                }
                case "xQ":
                  Rt = ga.H;
                  break;
                case "yQ":
                  Rt = (0, xa.n)();
                  break;
                case "YQ": {
                  const jt = tt.sT();
                  Rt = null === jt ? ca.d : String(jt);
                  break
                }
                case "cQ":
                case "sQ":
                  Rt = ca.d;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${it}`)
              }
              if (void 0 === Rt) throw new Error(`Metric ${it} has no value`);
              Tt[it] = Rt
            }
            return Tt
          }(this.shell, {
            cpuFrameMs: jt,
            refreshHz: bt,
            cpuBottleneck: qt,
            frameIntervalCv: Kt,
            ...Ct
          }, Jt, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), It);
        if (! function(tt, jt, bt) {
            return (0, Kb.e)(), tt(Tt.l.Send, jt, bt)
          }(this.shell.writeCmd, pt.Ad, function(tt) {
            const jt = (0, Zt.f)((0, ab.g)(tt)),
              bt = new Uint8Array(Tt.Yd.BYTES + jt.length);
            return new DataView(bt.buffer).setUint16(0, ab.c.AnalyticsUpdate, !0), bt.set(jt, Tt.Yd.BYTES), bt
          }(nt))) return this.unsentPage = It, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Sa.d), (0, xa.r)(nt, "wasm", Vt)
      }
    }
    var DQ = bt(41184);

    function aQ(tt, jt, bt) {
      const dt = new Map;
      return (0, DQ.b)(((tt, bt, dt) => jt.WD(tt, bt, dt)), ((jt, bt, qt) => {
        const Kt = `${jt},${bt},${qt}`;
        return dt.has(Kt) || dt.set(Kt, (0, Lj.e)(tt, jt, bt, qt)), dt.get(Kt)
      }), bt)
    }
    var QQ = bt(41190),
      CQ = bt(42724);

    function JQ(tt) {
      const jt = null !== tt && 0 !== (Tt.u.playerFlags(tt.api.apiView, 0) & Tt.Nd.CursorAim);
      jt !== (0, CQ.p)() && (0, CQ.I)(jt, null !== tt)
    }

    function VQ(tt) {
      return (0, ed.c)(Ud.J, tt)
    }
    var pQ = bt(42864);
    const IQ = new Kt.g((tt => bt(54971)(`./${tt}/${tt}Client`)));
    let TQ = null,
      nQ = null;
    async function oQ(tt) {
      TQ ??= bt.e(33).then((() => bt(40628))).then((tt => {
        nQ = tt.createDefaultClientPlugins
      }), (tt => {
        throw TQ = null, tt
      })), await Promise.all([IQ.load(tt), TQ])
    }

    function rQ(tt) {
      tt.load(new Ej(Cq, new pq))
    }
    let iQ = !1;
    const RQ = new WeakMap;

    function zQ(tt) {
      try {
        tt()
      } catch (jt) {
        console.error("[bloxd-wasm-client] a session-end step failed", jt)
      }
    }

    function lQ(tt, jt) {
      ! function() {
        var tt, jt;
        Dq.Howler.volume();
        const bt = Dq.Howler;
        null === (tt = bt._autoResume) || void 0 === tt || tt.call(bt), null === (jt = bt._autoSuspend) || void 0 === jt || jt.call(bt)
      }();
      const bt = new zt(jt.core, jt.memory, jt.audio);
      let Kt;
      try {
        Kt = new eq(bt, jt.options)
      } catch (pt) {
        return tt.crash(Gq.C, pt), null
      }(0, Qt.f)(Uq(bt, Kt));
      const Jt = new ED({
        running: tt,
        api: bt,
        core: jt.core,
        memory: jt.memory,
        staleOr: jt.staleOr,
        reportFault: jt.reportReplayFault,
        options: jt.options,
        sessionInfo: jt.sessionInfo,
        replayShaderPack: jt.replayShaderPack
      });
      (0, Rd.y)();
      const Vt = new jq({
        api: bt,
        tables: Kt,
        sessionInfo: jt.sessionInfo,
        gameFactory: tt => IQ.loadedFactory(tt),
        defaultPlugins: (tt, jt, bt, dt) => {
          if (null === nQ) throw new Error("The default plugins started before they loaded");
          return nQ(tt, jt, bt, dt)
        },
        serverOptions: jt.options,
        onNetEvent: tt => {
          Jt.netEvent(tt), jt.onNetEvent(tt)
        },
        setLocalOptions: jt => {
          yD(tt, {
            changes: jt,
            reset: !1
          })
        },
        playSound: (tt, bt, dt, qt, Kt, Wt, Dt) => jt.audio.playGame(tt, bt, dt, qt, Kt, Wt, Dt),
        preloadSounds: tt => {
          jt.audio.preload(function(tt) {
            const jt = [];
            for (const bt of tt) {
              const tt = ej(bt);
              if (null !== tt)
                for (let bt = tt[0]; bt < tt[0] + tt[1]; bt++) jt.push(bt)
            }
            return jt
          }(tt))
        },
        onSessionEnd: () => {
          zQ(qt.q), zQ(Rq), zQ((() => {
            dt.e.set({
              openInGameMenuName: null
            })
          })), zQ((() => {
            jt.audio.endSession()
          }))
        },
        beforeWrite: jt.beforeWrite,
        beforeOp: jt.beforeOp,
        cameraScreen: iq,
        showCameraFacing: zq,
        reportCameraFault: jt.reportCameraFault,
        onEventOverflow: jt.onEventOverflow,
        screenBandY: Dt.n,
        replayEntities: Jt.entityHooks,
        hasPackModel: jt.hasPackModel
      });
      return Vt.attach(tt), RQ.set(Vt, Jt), Kq(Vt.items, jt.audio),
        function(tt) {
          tt.setClientFreeCameraGrant("isDev", !1);
          const jt = jt => {
            tt.setClientFreeCameraGrant("hasDeveloperRank", jt.playerHasRank("developer"))
          };
          (0, Wt.o)("userContextUpdated", jt)
        }(Vt), iQ || (iQ = !0, (0, Wt.o)("appManagerUpdated|openInGameMenuName", (tt => {
          !tt && (0, Ct.r)().includes(Ct.e) && (0, Ct.s)(Ct.e)
        }))), Vt
    }

    function BQ(tt) {
      try {
        tt.closeGame()
      } finally {
        var jt;
        null === (jt = RQ.get(tt)) || void 0 === jt || jt.stop(), RQ.delete(tt)
      }
    }
  },
  42728: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Bt,
      e: () => pt,
      i: () => Rt,
      j: () => lt,
      l: () => zt,
      n: () => Yt
    });
    var dt = bt(167),
      qt = bt(16),
      Kt = bt(19),
      Wt = bt(4012),
      Dt = bt(1340),
      Qt = bt(35386),
      Ct = bt(287),
      Jt = bt(75),
      Vt = bt(160);

    function pt() {
      var tt;
      const jt = (0, Wt.E)(),
        bt = function(tt, jt) {
          return {
            sampleCount: tt.antiAliasing ? 4 : 1,
            n: (0, Wt.u)(tt.pixelScale, jt),
            pixelated: (0, Wt.s)(tt.pixelSmoothing)
          }
        }(qt.e.get("clientEscMenuOptions"), jt);
      return bt.sampleCount > 1 && (0, Qt.c)() && (bt.sampleCount = 1), bt.n = null !== (tt = (0, Qt.l)()) && void 0 !== tt ? tt : bt.n, dt.h.includes((0, Jt.getSoftwareRenderer)()) && (bt.sampleCount = 1, bt.n = Math.max(bt.n, (0, Wt.u)(Vt.q.pixelScale, jt))), bt
    }
    let It = null,
      Tt = null;
    const nt = new Set;
    let ot = null;

    function rt() {
      for (const tt of nt) tt()
    }

    function it() {
      if (null === It) {
        const tt = document.createElement("div");
        tt.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", tt.setAttribute("aria-hidden", "true"), document.body.append(tt), Tt = tt, It = new Wt.b(tt, rt)
      }
      return It
    }

    function Rt(tt) {
      const jt = (0, Wt.k)(),
        [bt, dt] = it().size(jt);
      return (0, Wt.e)(bt, dt, jt, tt.n)
    }

    function zt(tt) {
      var jt, bt, dt, qt;
      const Kt = (0, Wt.k)(),
        [Qt, Ct] = it().size(Kt);
      if (Qt <= 0 || Ct <= 0) return null;
      const Jt = (0, Wt.e)(Qt, Ct, Kt, pt().n);
      return (0, Wt.c)(tt, Jt), tt.style.left = `${null!==(jt=null===(bt=ot)||void 0===bt?void 0:bt.rect.left)&&void 0!==jt?jt:0}px`, tt.style.top = `${null!==(dt=null===(qt=ot)||void 0===qt?void 0:qt.rect.top)&&void 0!==dt?dt:0}px`, (0, Dt.U)(tt.style, ot), Jt
    }

    function lt(tt) {
      ot = tt, it(), (0, Dt.M)(Tt.style, tt, ""), rt()
    }

    function Bt(tt, jt) {
      tt.style.imageRendering = (0, Wt.H)(jt.pixelated)
    }

    function Yt(tt, jt) {
      const bt = (0, Kt.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          Bt(tt, pt()), jt()
        })),
        dt = (0, Qt.w)(jt),
        qt = (0, Ct.h)(jt);
      return it(), nt.add(jt), () => {
        bt(), dt(), qt(), nt.delete(jt)
      }
    }
  },
  42791: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      h: () => nt,
      j: () => Qt,
      l: () => zt,
      p: () => Rt,
      s: () => lt
    });
    var dt = bt(2404);
    const qt = 8388608,
      Kt = 1e3,
      Wt = 3e4;
    class Dt extends Error {
      constructor(tt, jt, bt) {
        super(`${"fetch"===tt?"fetching":"decoding"} ${jt} failed`, bt), this.stage = tt, this.source = jt, this.name = "ShellImageError"
      }
    }
    async function Qt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dt.G,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Jt(await Ct(tt, jt), "string" === typeof tt ? tt : null, bt)
    }
    async function Ct(tt, jt) {
      if ("string" !== typeof tt) return tt;
      try {
        return await jt(tt)
      } catch (bt) {
        throw new Dt("fetch", tt, {
          cause: bt
        })
      }
    }
    async function Jt(tt, jt, bt) {
      try {
        const jt = new Blob([tt.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(jt, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: bt
        })
      } catch (dt) {
        throw new Dt("decode", null !== jt && void 0 !== jt ? jt : `${tt.byteLength} bytes`, {
          cause: dt
        })
      }
    }
    let Vt = null;
    const pt = new Map;
    let It = 1;
    const Tt = new Map;

    function nt(tt) {
      var jt;
      if (Vt = tt, null !== tt) {
        null === (jt = tt.oKt) || void 0 === jt || jt.call(tt, it);
        for (const [jt, bt] of pt) ot(tt, jt, bt);
        pt.clear()
      }
    }

    function ot(tt, jt, bt) {
      Tt.has(jt) && void 0 !== tt.nKt ? tt.nKt(jt, bt) : tt.IKt(jt, bt)
    }

    function rt(tt, jt) {
      Vt ? ot(Vt, tt, jt) : pt.set(tt, jt)
    }

    function it(tt) {
      const jt = Tt.get(tt);
      void 0 === jt || jt.decoding || (jt.decoding = !0, Jt(jt.bytes, jt.url, jt.orientation).then((bt => {
        jt.decoding = !1, Tt.get(tt) === jt ? (jt.failures = 0, rt(tt, bt)) : bt.close()
      }), (bt => {
        jt.decoding = !1, jt.failures++, 1 === jt.failures && console.warn(`shellImages: decoding image ${tt} again failed; trying again until it decodes`, bt), setTimeout((() => {
          it(tt)
        }), Math.min(Kt * 2 ** (jt.failures - 1), Wt))
      })))
    }

    function Rt(tt) {
      const jt = It++;
      return rt(jt, tt), jt
    }
    async function zt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dt.G,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        Kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Wt = "string" === typeof tt ? tt : null,
        Dt = await Ct(tt, jt),
        Qt = await Jt(Dt, Wt, bt),
        {
          width: Vt,
          height: pt
        } = Qt,
        nt = It++;
      return Kt && Vt * pt * 4 >= qt && Tt.set(nt, {
        bytes: Dt.slice(),
        url: Wt,
        orientation: bt,
        decoding: !1,
        failures: 0
      }), rt(nt, Qt), {
        id: nt,
        width: Vt,
        height: pt
      }
    }

    function lt(tt) {
      var jt;
      Tt.delete(tt);
      const bt = pt.get(tt);
      if (bt) return bt.close(), void pt.delete(tt);
      null === (jt = Vt) || void 0 === jt || jt.TKt(tt)
    }
  },
  37546: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      g: () => Ct,
      h: () => Wt,
      j: () => Vt
    });
    var dt = bt(37536),
      qt = bt(11);
    const Kt = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Wt(tt) {
      if (tt instanceof WebAssembly.RuntimeError) return !0;
      const jt = tt instanceof Error ? tt.stack : void 0;
      return "string" === typeof jt && Kt.test(jt)
    }

    function Dt(tt, jt, bt) {
      var qt;
      const Wt = tt instanceof Error ? tt.name : "thrown",
        Dt = (tt instanceof Error && null !== (qt = tt.stack) && void 0 !== qt ? qt : "").split("\n").filter((tt => Kt.test(tt))).slice(0, 8).map((tt => tt.trim())),
        Qt = null === jt ? "wasm memory unknown" : `wasm memory ${Math.round(jt/2**20)} MB`,
        Ct = null === bt.panic ? "" : `, panic: ${(0,dt.h)(bt.panic)}`,
        Jt = `${Wt}: ${tt instanceof Error?tt.message:String(tt)}`;
      return `${(0,dt.m)(bt.kind,bt.refusedBytes)} ${Jt} (${Qt})${Ct}${Dt.length>0?` | ${Dt.join(" < ")}`:""}`
    }
    const Qt = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Ct(tt) {
      var jt;
      let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(tt instanceof Error) || !Qt.test(tt.message)) return {};
      if (!("detached" in bt)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, qt.T)(null === (jt = (0, qt.K)(bt, "detached")) || void 0 === jt ? void 0 : jt.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Jt = 500;

    function Vt(tt) {
      let jt = "[object Object]";
      try {
        jt = String(tt)
      } catch {}
      if ("[object Object]" !== jt) return jt;
      try {
        var bt, dt;
        return null !== (bt = null === (dt = JSON.stringify(tt)) || void 0 === dt ? void 0 : dt.slice(0, Jt)) && void 0 !== bt ? bt : jt
      } catch {
        return jt
      }
    }
  },
  54971: (tt, jt, bt) => {
    var dt = {
      "./bedwars/bedwarsClient": [40762, 9],
      "./bridgeBattle/bridgeBattleClient": [40767, 10],
      "./buildAFactory2/buildAFactory2Client": [39950, 89, 86, 87, 258, 275, 11],
      "./classic/classicClient": [40773, 12],
      "./classic/smp2/smp2Client": [40779, 13],
      "./clutch/clutchClient": [40798, 14],
      "./containmentBreach/containmentBreachClient": [40802, 15],
      "./cooking/cookingClient": [40934, 16],
      "./defusal/defusalClient": [40938, 17],
      "./frontline/frontlineClient": [40944, 89, 86, 87, 18],
      "./goalRush/goalRushClient": [40971, 19],
      "./greenville/greenvilleClient": [40975, 181, 226, 20],
      "./hideseek/hideseekClient": [41012, 21],
      "./luckyBedwars/luckyBedwarsClient": [41014, 22],
      "./murderMystery/murderMysteryClient": [41018, 23],
      "./ninetyNineNights/ninetyNineNightsClient": [41024, 24],
      "./oneBlock/oneBlockClient": [41028, 25],
      "./plots/plotsClient": [41048, 26],
      "./pvpCiv/pvpCivClient": [41117, 27],
      "./secretSanta/secretSantaClient": [41123, 28],
      "./shooting/shootingClient": [41126, 282, 29],
      "./skyIslands/skyIslandsClient": [41133, 30],
      "./skyblock/skyblockClient": [39997, 89, 267, 258, 181, 249, 31],
      "./tsunami/tsunamiClient": [41138, 32]
    };

    function qt(tt) {
      if (!bt.o(dt, tt)) return Promise.resolve().then((() => {
        var jt = new Error("Cannot find module '" + tt + "'");
        throw jt.code = "MODULE_NOT_FOUND", jt
      }));
      var jt = dt[tt],
        qt = jt[0];
      return Promise.all(jt.slice(1).map(bt.e)).then((() => bt(qt)))
    }
    qt.keys = () => Object.keys(dt), qt.id = 54971, tt.exports = qt
  },
  37536: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      f: () => Kt,
      h: () => Qt,
      j: () => Wt,
      m: () => qt
    });
    const dt = /^alloc_failed (\d+) bytes$/;

    function qt(tt, jt) {
      return Kt(tt, jt) ? `trap=alloc_failed ${jt} bytes` : `trap=${tt}`
    }

    function Kt(tt, jt) {
      return "unreachable" === tt && jt > 0
    }

    function Wt(tt, jt, bt) {
      const dt = function(tt) {
        return tt instanceof WebAssembly.RuntimeError ? /unreachable/i.test(tt.message) ? "unreachable" : /out of bounds/i.test(tt.message) ? "out_of_bounds" : "runtime_error" : (tt instanceof RangeError || tt instanceof Error && "InternalError" === tt.name) && /call stack|recursion/i.test(tt.message) ? "stack_overflow" : "js_error"
      }(tt);
      if ("unreachable" !== dt) return {
        kind: dt,
        panic: null,
        refusedBytes: 0
      };
      const qt = jt(),
        Kt = bt();
      return {
        kind: dt,
        panic: Kt > 0 ? null : qt,
        refusedBytes: Kt
      }
    }
    const Dt = 300;

    function Qt(tt) {
      return tt.replace(/\s*\n\s*/g, " / ").slice(0, Dt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);