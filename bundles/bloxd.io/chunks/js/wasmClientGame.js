export const id = 69;
export const ids = [69];
export const modules = {
  40598: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      g: () => sJ
    });
    var eJ = cJ(18);

    function sJ(JJ) {
      return "refetchCode" === JJ || "devDownloadJson" === JJ || JJ.startsWith("Plugin")
    }

    function nJ(JJ, ZJ) {
      "refetchCode" !== JJ ? "Plugin|MobAiPlugin|ShowPetUi" !== JJ ? Promise.all([cJ.e(128), cJ.e(129), cJ.e(118), cJ.e(120), cJ.e(248)]).then((() => cJ(54323))).then((cJ => {
        let {
          runClientGameMessage: eJ
        } = cJ;
        eJ(JJ, ZJ)
      })).catch((ZJ => {
        console.error(`Game message ${JJ} failed`, ZJ)
      })) : eJ.j.ph("showPetUi", ZJ) : eJ.j.ph("refetchCode")
    }
  },
  10183: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ,
      f: () => WJ,
      j: () => PJ,
      m: () => xJ
    });
    var eJ = cJ(18);
    const sJ = "touchSprintChanged";
    let nJ = !0;

    function WJ() {
      return nJ
    }

    function PJ(JJ) {
      JJ !== nJ && (nJ = JJ, eJ.j.ph(sJ, JJ))
    }

    function xJ(JJ, ZJ) {
      return null !== JJ && null !== ZJ && JJ > ZJ
    }
  },
  55216: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ,
      f: () => sJ
    });
    const eJ = ["recording", "freecam", "keyframe"];

    function sJ() {
      const JJ = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(JJ[1]) << 32n | BigInt(JJ[0])
    }
  },
  35397: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => PJ,
      f: () => xJ
    });
    var eJ = cJ(16);
    const sJ = 24,
      nJ = "farNametags",
      WJ = 1e5;

    function PJ() {
      var JJ;
      return null === (JJ = eJ.d.get("showDistantNametags")) || void 0 === JJ || JJ
    }

    function xJ() {
      var JJ;
      return null !== (JJ = function() {
        const JJ = new URLSearchParams(window.location.search).get(nJ),
          ZJ = null === JJ || "" === JJ ? NaN : Number(JJ);
        return Number.isFinite(ZJ) && ZJ >= 0 ? Math.min(ZJ, WJ) : null
      }()) && void 0 !== JJ ? JJ : PJ() ? 0 : sJ
    }
  },
  55212: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      blockIdOf: () => hF.b,
      clearWasmCameraScreen: () => qs,
      creativeItemIds: () => ge.creativeItemIds,
      decodeMapSettings: () => CF,
      drainTextRerasters: () => sx.d,
      enchantmentPerksOf: () => ge.enchantmentPerksOf,
      endGameHost: () => EF,
      followCursorAim: () => RF,
      followMenuPrefs: () => jn,
      loadAudio: () => IF,
      loadClientGame: () => jF,
      loadTextIcons: () => sx.e,
      rasterText: () => ex.i,
      readBoardToEdit: () => iF,
      readDrawCensus: () => tF.h,
      setTextHost: () => sx.j,
      setTextLocalPlayer: () => sx.m,
      showInCreativeInvenOf: () => ge.showInCreativeInvenOf,
      startGameHost: () => bF,
      startShellAnalytics: () => PF,
      startSkyFeed: () => Hx,
      textChanged: () => sx.q,
      warmText: () => ex.n,
      wasmCameraScreen: () => ps
    });
    cJ(38073);
    var eJ = cJ(16),
      sJ = cJ(38295),
      nJ = cJ(40785),
      WJ = cJ(18),
      PJ = cJ(4725),
      xJ = cJ(38290),
      FJ = cJ(1325),
      iJ = cJ(636),
      hJ = cJ(39725),
      SJ = cJ(5680),
      RJ = cJ(42624),
      CJ = cJ(42561);
    const tJ = CJ.Yb / 4,
      gJ = CJ.u.PlaySound,
      pJ = CJ.u.SoundReset,
      qJ = SJ.Z.ReplayFailed,
      jJ = SJ.Z.RecorderEvent;
    class IJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = JJ, this.memory = ZJ, this.audio = cJ, this.serverIds = new Int32Array(256).fill(CJ.wd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(CJ.z.BYTES)), this.renderPtr = 0, this.tS = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new CJ.nb(JJ, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.InJ(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(JJ, ZJ) {
        const cJ = this.eventView();
        return new Uint8Array(cJ.buffer, cJ.byteOffset + JJ, ZJ)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return CJ.z.localId(this.apiView, 0)
      }
      localDeaths() {
        return CJ.z.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const JJ = this.apiView,
          ZJ = CJ.z.entRenderPtr(JJ, 0),
          cJ = CJ.z.entVisPtr(JJ, 0),
          eJ = CJ.z.entCapacity(JJ, 0);
        if (ZJ !== this.renderPtr || cJ !== this.visPtr || eJ !== this.tS || this.renderBuffer !== this.buffer) {
          this.renderPtr = ZJ, this.visPtr = cJ, this.tS = eJ, this.renderBuffer = this.buffer;
          const JJ = this.memoryView(Float32Array, ZJ, eJ * tJ, "the render array"),
            sJ = this.memoryView(Uint8Array, cJ, eJ, "the visibility array");
          this.renderCapacity = JJ && sJ ? eJ : 0, this.render = JJ && sJ ? JJ : new Float32Array(0), this.vis = JJ && sJ ? sJ : new Uint8Array(0)
        }
      }
      memoryView(JJ, ZJ, cJ, eJ) {
        try {
          return (0, RJ.m)(JJ, this.memory().buffer, ZJ, cJ, eJ)
        } catch (sJ) {
          return this.keepCorruption(sJ), null
        }
      }
      memoryData(JJ, ZJ, cJ, eJ) {
        try {
          return (0, RJ.e)(this.memory().buffer, JJ, ZJ, cJ, eJ)
        } catch (sJ) {
          return this.keepCorruption(sJ), null
        }
      }
      scratchData(JJ, ZJ) {
        const cJ = this.scratch(),
          eJ = this.scratchView;
        return (null === eJ || void 0 === eJ ? void 0 : eJ.buffer) === this.memory().buffer && eJ.byteOffset === cJ && eJ.byteLength >= JJ ? eJ : (this.scratchView = this.memoryData(cJ, JJ, 8, ZJ), this.scratchView)
      }
      reportCorruption(JJ) {
        this.keepCorruption(new RJ.b(JJ))
      }
      keepCorruption(JJ) {
        if (!(JJ instanceof RJ.b)) throw JJ;
        this.corruption ??= JJ
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(JJ, ZJ, cJ) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: eJ,
          len: sJ
        } = JJ;
        this.eventsPtr = eJ, this.eventsLen = sJ, this.eventsBuffer = null;
        const nJ = this.eventView();
        for (let FJ = 0; FJ < sJ;) {
          const JJ = nJ.getUint32(FJ, !0),
            cJ = 65535 & JJ,
            eJ = JJ >>> 16,
            sJ = FJ + SJ.W;
          if (cJ === CJ.u.EntitySpawned) {
            var WJ;
            if (eJ !== CJ.dc.BYTES) throw EJ(cJ, FJ, eJ);
            const JJ = CJ.dc.serverId(nJ, sJ);
            this.spawned(JJ, CJ.dc.index(nJ, sJ), CJ.dc.kind(nJ, sJ)), null === (WJ = ZJ.entityAdded) || void 0 === WJ || WJ.call(ZJ, JJ)
          } else if ((cJ === CJ.u.ChunkSlot || cJ === CJ.u.EntityInfoChanged) && !(0, CJ.ve)(cJ, nJ, sJ, eJ, ZJ)) throw EJ(cJ, FJ, eJ);
          FJ = sJ + (0, SJ.ye)(eJ)
        }
        try {
          var PJ;
          null === (PJ = ZJ.afterPrescan) || void 0 === PJ || PJ.call(ZJ), this.throwCorruption(), !cJ() && this.dispatch(JJ, ZJ, cJ) && (this.throwCorruption(), this.applyListener(), ZJ.afterWalk(JJ.kind)), this.throwCorruption()
        } catch (xJ) {
          throw xJ instanceof RJ.b && (this.corruption ??= xJ), xJ
        } finally {
          cJ() || null !== this.corruption || this.applyDespawns(sJ, ZJ)
        }
      }
      applyDespawns(JJ, ZJ) {
        const cJ = this.eventView();
        for (let sJ = 0; sJ < JJ;) {
          const JJ = cJ.getUint32(sJ, !0),
            nJ = sJ + SJ.W;
          if ((65535 & JJ) === CJ.u.EntityDespawned && JJ >>> 16 === CJ.dc.BYTES) {
            const JJ = CJ.dc.serverId(cJ, nJ);
            var eJ;
            if (this.despawned(JJ, CJ.dc.index(cJ, nJ))) null === (eJ = ZJ.entityRemoved) || void 0 === eJ || eJ.call(ZJ, JJ)
          }
          sJ = nJ + (0, SJ.ye)(JJ >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(JJ, ZJ, cJ) {
        const {
          len: eJ,
          net: sJ,
          netOffsets: nJ
        } = JJ;
        let WJ = this.eventView(),
          PJ = 0;
        for (let AJ = 0; AJ < eJ;) {
          const JJ = WJ.getUint32(AJ, !0),
            eJ = 65535 & JJ,
            HJ = JJ >>> 16,
            aJ = AJ + SJ.W;
          let vJ = !1;
          if (PJ < sJ.length && nJ[PJ] === AJ) ZJ.netEvent(sJ[PJ]), PJ++, vJ = !0;
          else if (eJ === SJ.Z.LocalPlayerBound) {
            var xJ;
            if (HJ !== SJ.Kb) throw EJ(eJ, AJ, HJ);
            null === (xJ = ZJ.localPlayerBound) || void 0 === xJ || xJ.call(ZJ, WJ.getInt32(aJ, !0)), vJ = !0
          } else if (eJ === SJ.Z.LocalHurt) {
            var FJ;
            if (HJ !== SJ.Ib) throw EJ(eJ, AJ, HJ);
            null === (FJ = ZJ.localHurt) || void 0 === FJ || FJ.call(ZJ, WJ.getInt32(aJ, !0), WJ.getFloat32(aJ + 4, !0), WJ.getUint32(aJ + 8, !0)), vJ = !0
          } else if (eJ === SJ.Z.AttackHit) {
            var iJ;
            if (HJ !== SJ.b) throw EJ(eJ, AJ, HJ);
            const JJ = WJ.getFloat32(aJ, !0),
              cJ = WJ.getFloat32(aJ + 4, !0),
              sJ = WJ.getFloat32(aJ + 8, !0),
              nJ = WJ.getUint32(aJ + 12, !0);
            null === (iJ = ZJ.attackHit) || void 0 === iJ || iJ.call(ZJ, JJ, cJ, sJ, 0 !== (nJ & SJ.i.Crit), 0 !== (nJ & SJ.i.HitSelf))
          } else if (eJ === SJ.Z.PhysicsType) {
            var hJ;
            if (HJ !== SJ.gc) throw EJ(eJ, AJ, HJ);
            null === (hJ = ZJ.physicsType) || void 0 === hJ || hJ.call(ZJ, WJ.getUint32(aJ, !0), WJ.getInt32(aJ + 4, !0)), vJ = !0
          } else if (eJ === SJ.Z.VehicleEffect) {
            var RJ;
            const JJ = bJ(WJ, aJ, HJ);
            if (null === JJ) throw EJ(eJ, AJ, HJ);
            null === (RJ = ZJ.vehicleEffect) || void 0 === RJ || RJ.call(ZJ, JJ.op, JJ.name, JJ.icon, JJ.level, JJ.durationMs), vJ = !0
          } else if (eJ === SJ.Z.ZoomChanged) {
            var tJ;
            if (HJ !== SJ.le) throw EJ(eJ, AJ, HJ);
            null === (tJ = ZJ.zoomChanged) || void 0 === tJ || tJ.call(ZJ, WJ.getFloat32(aJ, !0), WJ.getUint8(aJ + 4)), vJ = !0
          } else if (eJ === SJ.Z.ZoomDisabled) {
            var IJ;
            if (0 !== HJ) throw EJ(eJ, AJ, HJ);
            null === (IJ = ZJ.zoomDisabled) || void 0 === IJ || IJ.call(ZJ), vJ = !0
          } else if (eJ === SJ.Z.BhopDisabled) {
            var wJ;
            if (0 !== HJ) throw EJ(eJ, AJ, HJ);
            null === (wJ = ZJ.bhopDisabled) || void 0 === wJ || wJ.call(ZJ), vJ = !0
          } else if (eJ === SJ.Z.GameCamera) {
            var LJ;
            null === (LJ = ZJ.gameCamera) || void 0 === LJ || LJ.call(ZJ, new Uint8Array(WJ.buffer, WJ.byteOffset + aJ, HJ).slice()), vJ = !0
          } else if (eJ === CJ.u.ChunkSlot || eJ === CJ.u.EntityInfoChanged);
          else if (eJ >= gJ && eJ <= pJ) {
            if (this.audio && !this.audio.onAudioEvent(eJ, WJ, aJ, HJ)) throw EJ(eJ, AJ, HJ)
          } else if (eJ >= qJ && eJ <= jJ) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(eJ, WJ, aJ, HJ)) throw EJ(eJ, AJ, HJ);
              vJ = !0
            }
          } else if (eJ >= CJ.Ed && eJ <= CJ.Gd && eJ !== SJ.Z.EnvLighting) {
            if (!(0, CJ.ve)(eJ, WJ, aJ, HJ, ZJ)) throw EJ(eJ, AJ, HJ);
            vJ = !0
          }
          if (vJ) {
            if (cJ()) return !1;
            WJ = this.eventView()
          }
          AJ = aJ + (0, SJ.ye)(HJ)
        }
        return !cJ()
      }
      applyListener() {
        var JJ;
        if (!this.audio) return;
        const ZJ = CJ.z.audioViewPtr(this.apiView, 0),
          cJ = this.memory().buffer;
        let eJ = this.audioView;
        (null === (JJ = eJ) || void 0 === JJ ? void 0 : JJ.buffer) === cJ && eJ.byteOffset === ZJ || (eJ = (0, RJ.e)(cJ, ZJ, CJ.D.BYTES, 8, "the audio view"), this.audioView = eJ), eJ && this.audio.applyListener(eJ)
      }
      indexOf(JJ) {
        return this.indexById.get("number" === typeof JJ ? JJ : +JJ)
      }
      isLocal(JJ) {
        return JJ !== CJ.wd && JJ === CJ.z.localId(this.apiView, 0)
      }
      vI(JJ) {
        const ZJ = [0, 0, 0];
        return this.readPosition("number" === typeof JJ ? JJ : +JJ, ZJ) ? ZJ : null
      }
      readPosition(JJ, ZJ) {
        const cJ = this.apiView;
        if (void 0 !== this.indexById.get(JJ) && this.isLocal(JJ)) {
          for (let JJ = 0; JJ < 3; JJ++) ZJ[JJ] = CJ.z.localPos(cJ, 0, JJ);
          return !0
        }
        return this.readDrawnPosition(JJ, ZJ)
      }
      readDrawnPosition(JJ, ZJ) {
        const cJ = this.apiView,
          eJ = this.indexById.get(JJ);
        if (void 0 === eJ || eJ >= this.renderCapacity) return ZJ[0] = ZJ[1] = ZJ[2] = NaN, !1;
        const sJ = eJ * tJ;
        for (let nJ = 0; nJ < 3; nJ++) ZJ[nJ] = this.render[sJ + nJ] + CJ.z.origin(cJ, 0, nJ);
        return !0
      }
      checkValid(JJ) {
        return void 0 !== this.indexOf(JJ)
      }
      isAlive(JJ) {
        const ZJ = this.indexOf(JJ);
        if (void 0 === ZJ) return null;
        if (this.ensureViews(), ZJ >= this.renderCapacity) return null;
        const cJ = this.vis[ZJ];
        return 0 === cJ ? null : 0 !== (cJ & CJ.ue.Alive)
      }
      getEntityType(JJ) {
        const ZJ = this.indexOf(JJ);
        return void 0 === ZJ ? this.isLocal("number" === typeof JJ ? JJ : +JJ) ? "Player" : null : LJ(this.kinds[ZJ])
      }
      spawned(JJ, ZJ, cJ) {
        if (ZJ >= 1048576) throw new RJ.b(`entity ${JJ} spawned at index ${ZJ}`);
        this.ensureIndex(ZJ), this.serverIds[ZJ] === JJ && null !== this.idStr[ZJ] || (this.idStr[ZJ] = String(JJ)), this.serverIds[ZJ] = JJ, this.kinds[ZJ] = cJ, this.indexById.set(JJ, ZJ)
      }
      despawned(JJ, ZJ) {
        let cJ = !1;
        return this.indexById.get(JJ) === ZJ && (this.indexById.delete(JJ), cJ = !0), ZJ < this.serverIds.length && this.serverIds[ZJ] === JJ && (this.serverIds[ZJ] = CJ.wd, this.kinds[ZJ] = 0, this.idStr[ZJ] = null), cJ
      }
      ensureIndex(JJ) {
        const ZJ = this.serverIds.length;
        if (JJ < ZJ) return;
        let cJ = 2 * ZJ;
        for (; cJ <= JJ;) cJ *= 2;
        const eJ = new Int32Array(cJ).fill(CJ.wd);
        eJ.set(this.serverIds), this.serverIds = eJ;
        const sJ = new Uint16Array(cJ);
        sJ.set(this.kinds), this.kinds = sJ;
        for (let nJ = ZJ; nJ < cJ; nJ++) this.idStr.push(null)
      }
      eventView() {
        const JJ = this.memory().buffer;
        return JJ !== this.eventsBuffer && (this.eventsBuffer = JJ, this.events = new DataView(JJ, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const JJ = this.memory().buffer;
        this.buffer = JJ, this.viewPtr < 0 && (this.viewPtr = this.core.wnJ()), this.view = new DataView(JJ, this.viewPtr, CJ.z.BYTES), this.rereadDirectory()
      }
    }

    function wJ(JJ) {
      return JJ >>> CJ.e === CJ.x.Item
    }

    function LJ(JJ) {
      var ZJ, cJ;
      const eJ = JJ & CJ.i;
      switch (JJ >>> CJ.e) {
        case CJ.x.Lifeform:
          return null !== (ZJ = iJ.i[eJ]) && void 0 !== ZJ ? ZJ : null;
        case CJ.x.Throwable:
          return null !== (cJ = hJ.l[eJ]) && void 0 !== cJ ? cJ : null;
        case CJ.x.Mesh:
          return "Mesh";
        case CJ.x.Audio:
          return "AudioEntity";
        case CJ.x.Item:
          return "Item";
        default:
          return null
      }
    }
    const AJ = new TextDecoder;

    function bJ(JJ, ZJ, cJ) {
      if (cJ < SJ.Qd.HEAD_BYTES) return null;
      const eJ = JJ.getUint32(ZJ, !0),
        sJ = JJ.getUint32(ZJ + 20, !0),
        nJ = JJ.getUint32(ZJ + 24, !0),
        WJ = SJ.Qd.HEAD_BYTES + (0, SJ.ye)(sJ);
      if (eJ !== SJ.Qd.UPDATE && eJ !== SJ.Qd.REMOVE || sJ > cJ || WJ + nJ > cJ) return null;
      const PJ = (cJ, eJ) => AJ.decode(new Uint8Array(JJ.buffer, JJ.byteOffset + ZJ + cJ, eJ)),
        xJ = JJ.getFloat64(ZJ + 12, !0);
      return {
        op: eJ,
        level: JJ.getFloat64(ZJ + 4, !0),
        durationMs: Number.isNaN(xJ) ? null : xJ,
        name: PJ(SJ.Qd.HEAD_BYTES, sJ),
        icon: PJ(WJ, nJ)
      }
    }

    function EJ(JJ, ZJ, cJ) {
      return new RJ.b(`event ${JJ} at ${ZJ} of ${cJ} bytes`)
    }
    var HJ = cJ(7537),
      aJ = cJ(378),
      vJ = cJ(1247),
      zJ = cJ(40780),
      QJ = cJ(40598),
      VJ = cJ(2102),
      GJ = cJ(42993),
      kJ = cJ(2040),
      dJ = cJ(38226),
      MJ = cJ(40831),
      YJ = cJ(40810),
      uJ = cJ(40799),
      OJ = cJ(42606),
      KJ = cJ(3452),
      lJ = cJ(40822);

    function NJ(JJ) {
      if (!(0, lJ.e)(JJ)) return null;
      const ZJ = Number(JJ);
      return (0 | ZJ) === ZJ ? ZJ : null
    }
    class yJ {
      constructor(JJ) {
        this.api = JJ, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, uJ.h)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Pc = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = CJ.wd, this.localName = String(CJ.wd)
      }
      readView() {
        this.defaultPoseRead = !1, this.Pc = null;
        const JJ = this.api.queries.directorView() >= CJ.Mb.BYTES ? this.api.scratchData(CJ.Mb.BYTES, "the director's view") : null;
        null !== JJ && (this.defaultFov = (0, kJ.C)(CJ.Mb.fov(JJ, 0)), this.baseFov = (0, kJ.C)(CJ.Mb.baseFov(JJ, 0)), this.aspect = CJ.Mb.aspect(JJ, 0), this.bodyHeading = CJ.Mb.bodyHeading(JJ, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(JJ) {
        this.viewHeading = JJ
      }
      get localPlayerId() {
        const JJ = CJ.z.localId(this.api.apiView, 0);
        return JJ !== this.localId && (this.localId = JJ, this.localName = String(JJ)), this.localName
      }
      getEntityPosition(JJ) {
        return this.readEntity(JJ) ? this.entityFeet : null
      }
      getEntityAimPoint(JJ) {
        return this.readEntity(JJ) ? this.entityAim : null
      }
      getEntityHeading(JJ) {
        const ZJ = NJ(JJ);
        if (null === ZJ) return null;
        const cJ = CJ.z.localId(this.api.apiView, 0);
        return ZJ === cJ && cJ !== CJ.wd ? this.viewHeading : this.readEntity(JJ) ? this.entityHeading : null
      }
      getEntityPitch(JJ) {
        return this.readEntity(JJ) ? this.entityPitch : null
      }
      getEntityLookHeading(JJ) {
        return this.readEntity(JJ) ? this.entityLookHeading : null
      }
      raycastTerrain(JJ, ZJ, cJ) {
        const eJ = this.api.queries.cameraSweep(JJ[0], JJ[1], JJ[2], ZJ[0], ZJ[1], ZJ[2], cJ);
        return eJ < cJ - 1e-6 ? eJ : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const JJ = this.defaultPose;
        JJ.fov = this.defaultFov;
        const ZJ = this.api.queries.directorDefaultPose() >= CJ.Cb.BYTES ? this.api.scratchData(CJ.Cb.BYTES, "the director's default pose") : null;
        if (null === ZJ) return JJ;
        for (let cJ = 0; cJ < 3; cJ++) JJ.position[cJ] = CJ.Cb.eye(ZJ, 0, cJ);
        return JJ.heading = CJ.Cb.heading(ZJ, 0), JJ.pitch = CJ.Cb.pitch(ZJ, 0), JJ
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
      readEntity(JJ) {
        const ZJ = NJ(JJ);
        if (null === ZJ) return !1;
        if (ZJ === this.Pc) return this.entityLive;
        this.Pc = ZJ;
        const cJ = this.api.queries.directorEntity(ZJ) >= CJ.Fb.BYTES ? this.api.scratchData(CJ.Fb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== cJ, null === cJ) return !1;
        for (let nJ = 0; nJ < 3; nJ++) this.entityFeet[nJ] = CJ.Fb.feet(cJ, 0, nJ), this.entityAim[nJ] = this.entityFeet[nJ];
        this.entityAim[1] += CJ.Fb.eyeHeight(cJ, 0), this.entityHeading = CJ.Fb.heading(cJ, 0);
        const eJ = CJ.Fb.pitch(cJ, 0);
        this.entityPitch = Number.isNaN(eJ) ? null : eJ;
        const sJ = CJ.Fb.lookHeading(cJ, 0);
        return this.entityLookHeading = Number.isNaN(sJ) ? null : sJ, !0
      }
    }
    const DJ = {
        mode: "default"
      },
      BJ = {
        show: () => {},
        clear: () => {}
      };

    function rJ() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class mJ {
      constructor(JJ) {
        this.options = JJ, this.Uh = void 0, this.director = void 0, this.latest = DJ, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          YG: 0,
          lG: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = CJ.Ab.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.vg = new Int32Array(3 * CJ.ae), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * CJ.ae), this.Uh = new yJ(JJ.api), this.director = new YJ.c(this.Uh)
      }
      settingsChanged(JJ) {
        let ZJ = DJ;
        if (JJ.length > 0) try {
          ZJ = (0, OJ.e)(JJ)
        } catch {}
        this.latest = ZJ, this.pending = ZJ
      }
      call(JJ, ZJ, cJ, eJ, sJ, nJ) {
        var WJ, PJ;
        this.holding = !1;
        const xJ = this.answeredPose && 0 === (eJ & CJ.Ib.Held);
        let FJ;
        try {
          FJ = this.answer(JJ, ZJ, cJ, eJ, sJ, nJ), this.threw = !1
        } catch (iJ) {
          this.options.reportError(iJ);
          FJ = !this.threw && this.answeredPose && !xJ ? this.sendLastPose() : CJ.Ab.None, this.threw = !0
        }
        return this.answeredPose = FJ !== CJ.Ab.None, this.holding = this.answeredPose && !xJ, null === (WJ = (PJ = this.options).showFacing) || void 0 === WJ || WJ.call(PJ, this.holding ? this.facing : null), FJ
      }
      holdsView() {
        return this.holding
      }
      answer(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Uh: WJ
        } = this;
        WJ.readView();
        if (0 !== (eJ & CJ.Ib.Held) || WJ.setViewHeading((0, dJ.v)(WJ.bodyHeading)), void 0 !== this.pending) {
          const JJ = this.pending;
          this.pending = void 0, this.director.setSettings(JJ), this.syncShownSettings()
        }
        this.readLook((0, KJ.e)(ZJ), (0, KJ.e)(cJ), eJ, (0, KJ.e)(sJ), (0, KJ.e)(nJ));
        const PJ = this.director.update(JJ / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !PJ) return CJ.Ab.None;
        const xJ = this.lastPose;
        return (0, uJ.f)(PJ.position, xJ.position), xJ.heading = (0, dJ.v)(PJ.heading), xJ.pitch = (0, dJ.h)(PJ.pitch), xJ.fovRadians = (0, kJ.i)(PJ.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return CJ.Ab.Pose;
        switch (this.facing) {
          case "camera":
            return CJ.Ab.FaceCamera;
          case "cursor":
            return CJ.Ab.FaceCursor;
          default:
            return CJ.Ab.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: JJ,
          heading: ZJ,
          pitch: cJ,
          fovRadians: eJ
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(JJ[0], JJ[1], JJ[2], ZJ, cJ, eJ) ? CJ.Ab.None : this.lastAnswer
      }
      afterFrame(JJ) {
        JJ ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = DJ, this.idle()
      }
      restart() {
        const JJ = this.holding;
        this.idle(), this.holding = JJ
      }
      idle() {
        var JJ, ZJ;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new YJ.c(this.Uh), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (JJ = (ZJ = this.options).showFacing) || void 0 === JJ || JJ.call(ZJ, null), this.setCentres(0)
      }
      syncShownSettings() {
        const JJ = this.director.getSettings();
        if (JJ === this.shownSettings) return;
        this.shownSettings = JJ;
        const ZJ = (0, MJ.c)(JJ);
        this.facing = ZJ.facing, this.mouseTurns = ZJ.mouseTurns
      }
      readLook(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = this.look,
          WJ = 0 !== (cJ & CJ.Ib.LookPointed);
        if (null === this.mouseTurns && !WJ) return nJ.YG = 0, nJ.lG = 0, void(nJ.pointedAt = void 0);
        let PJ;
        WJ && (this.pointedAt.heading = eJ, this.pointedAt.pitch = sJ, PJ = this.pointedAt);
        const {
          Uh: xJ
        } = this;
        xJ.setViewHeading((0, MJ.b)(xJ.getViewHeading(), JJ, ZJ, PJ, "look" === this.mouseTurns, nJ))
      }
      writeCentres(JJ) {
        const ZJ = this.next,
          cJ = Math.min(JJ.length, CJ.ae);
        for (let eJ = 0; eJ < cJ; eJ++)
          for (let cJ = 0; cJ < 3; cJ++) ZJ[3 * eJ + cJ] = Math.floor(JJ[eJ][cJ] / CJ.P);
        this.setCentres(cJ)
      }
      setCentres(JJ) {
        const {
          vg: ZJ,
          next: cJ
        } = this;
        let eJ = JJ === this.centresLen;
        for (let sJ = 0; eJ && sJ < 3 * JJ; sJ++) eJ = ZJ[sJ] === cJ[sJ];
        eJ || (ZJ.fill(0), ZJ.set(cJ.subarray(0, 3 * JJ)), this.centresLen = JJ, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const JJ = this.options.cmd();
        null !== JJ && (0, CJ.bg)(JJ, 0, this.vg, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var JJ, ZJ, cJ;
        return null !== (JJ = null === (ZJ = (cJ = this.options).screen) || void 0 === ZJ ? void 0 : ZJ.call(cJ)) && void 0 !== JJ ? JJ : BJ
      }
      hidden() {
        var JJ;
        return (null !== (JJ = this.options.isPageHidden) && void 0 !== JJ ? JJ : rJ)()
      }
      now() {
        var JJ, ZJ, cJ;
        return null !== (JJ = null === (ZJ = (cJ = this.options).now) || void 0 === ZJ ? void 0 : ZJ.call(cJ)) && void 0 !== JJ ? JJ : performance.now()
      }
    }
    var fJ = cJ(40708),
      XJ = cJ(42710);
    const UJ = CJ.P * CJ.P * CJ.P,
      TJ = Math.log2(CJ.P),
      oJ = CJ.P - 1,
      JZ = 65535,
      ZZ = CJ.db.BYTES / 4,
      cZ = new Uint16Array(UJ);

    function eZ(JJ, ZJ, cJ) {
      return JJ * CJ.P * CJ.P + ZJ * CJ.P + cJ
    }
    class sZ {
      constructor(JJ) {
        this.chunk = JJ
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(JJ, ZJ, cJ) {
        return eZ(JJ, ZJ, cJ)
      }
    }
    class nZ {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class WZ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.table = JJ, this.slot = ZJ, this.generation = cJ, this.epoch = eJ, this.tR = new sZ(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = cZ, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get gt() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get FC() {
        const JJ = this.gameVoxels(),
          ZJ = this.layers ??= new Uint16Array(CJ.P);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let cJ = 0; 0 !== this.staleLayers; cJ++) {
          const eJ = 1 << cJ;
          0 !== (this.staleLayers & eJ) && (this.staleLayers &= ~eJ, ZJ[cJ] = PZ(JJ, cJ))
        }
        return ZJ
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const JJ = this.voxelData(),
          ZJ = this.writes;
        if (null === ZJ || 0 === ZJ.ids.size) return JJ;
        if (ZJ.from !== JJ) {
          const cJ = ZJ.patched ??= new Uint16Array(UJ);
          cJ.set(JJ);
          for (const [JJ, eJ] of ZJ.ids) cJ[JJ] = eJ;
          ZJ.from = JJ
        }
        return ZJ.patched
      }
      written(JJ) {
        var ZJ;
        return null === (ZJ = this.writes) || void 0 === ZJ ? void 0 : ZJ.ids.get(JJ)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(JJ, ZJ, cJ) {
        const eJ = this.writes ??= new nZ;
        eJ.ids.set(JJ, ZJ), cJ && eJ.cleared.add(JJ), null !== eJ.from && (eJ.patched[JJ] = ZJ);
        const sJ = 1 << (JJ >> TJ & oJ);
        eJ.layers |= sJ, this.staleLayers |= sJ, this.writeCount++
      }
      clearWrites() {
        const JJ = this.writes;
        null !== JJ && (this.staleLayers |= JJ.layers, JJ.ids.clear(), JJ.cleared.clear(), JJ.layers = 0, JJ.from = null)
      }
      dataCleared(JJ) {
        var ZJ;
        return !0 === (null === (ZJ = this.writes) || void 0 === ZJ ? void 0 : ZJ.cleared.has(JJ))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const JJ = this.table.slotWords(),
          ZJ = this.slot * ZZ;
        if (this.epoch !== this.table.epoch || ZJ + ZZ > JJ.length || 0 === JJ[ZJ + 3] || JJ[ZJ + 2] !== this.generation) return this.data = cZ, this.dataPtr = 0, cZ;
        this.version = JJ[ZJ + 1];
        const cJ = JJ[ZJ + 0],
          eJ = JJ.buffer;
        return cJ === this.dataPtr && eJ === this.dataBuffer || (this.dataPtr = cJ, this.dataBuffer = eJ, this.data = this.table.voxelsAt(eJ, cJ)), this.data
      }
    }

    function PZ(JJ, ZJ) {
      const cJ = JJ[ZJ * CJ.P];
      for (let eJ = 0; eJ < CJ.P; eJ++) {
        const sJ = eZ(eJ, ZJ, 0);
        for (let ZJ = 0; ZJ < CJ.P; ZJ++)
          if (JJ[sJ + ZJ] !== cJ) return JZ
      }
      return cJ
    }
    const xZ = new Uint32Array(0);

    function FZ(JJ, ZJ, cJ) {
      return eZ(JJ & oJ, ZJ & oJ, cJ & oJ)
    }
    class iZ {
      constructor(JJ, ZJ) {
        this.memory = JJ, this.apiView = ZJ, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = xZ, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = xZ, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(JJ, ZJ, cJ, eJ, sJ, nJ) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, nJ === CJ.hb.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (nJ !== CJ.hb.Stored && nJ !== CJ.hb.Unloaded) throw new RJ.b(`ChunkSlot flags ${nJ}`);
        const WJ = (0, XJ.d)(JJ, ZJ, cJ);
        if (WJ < 0) return;
        if (nJ === CJ.hb.Unloaded) return void this.chunks.delete(WJ);
        const PJ = this.chunks.get(WJ);
        (null === PJ || void 0 === PJ ? void 0 : PJ.slot) === eJ && PJ.generation === sJ || this.chunks.set(WJ, new WZ(this, eJ, sJ, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const JJ = this.apiView(),
          ZJ = CJ.z.chunkSlotsPtr(JJ, 0),
          cJ = CJ.z.chunkSlotsLen(JJ, 0);
        ZJ === this.slotsPtr && cJ === this.slotsLen || (this.slotsPtr = ZJ, this.slotsLen = cJ, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const JJ = this.apiView(),
          ZJ = CJ.z.walkThroughPtr(JJ, 0),
          cJ = CJ.z.walkThroughLen(JJ, 0);
        ZJ === this.walkPtr && cJ === this.walkLen || (this.walkPtr = ZJ, this.walkLen = cJ, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const JJ of this.written) JJ.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const JJ = this.memory().buffer;
        var ZJ;
        JJ !== this.slotsBuffer && (this.slotsBuffer = JJ, this.slots = null !== (ZJ = (0, RJ.m)(Uint32Array, JJ, this.slotsPtr, this.slotsLen * ZZ, "the chunk directory")) && void 0 !== ZJ ? ZJ : xZ);
        return this.slots
      }
      voxelsAt(JJ, ZJ) {
        try {
          var cJ;
          return null !== (cJ = (0, RJ.m)(Uint16Array, JJ, ZJ, UJ, "a chunk's voxels")) && void 0 !== cJ ? cJ : cZ
        } catch (eJ) {
          if (!(eJ instanceof RJ.b)) throw eJ;
          return this.corruption ??= eJ, cZ
        }
      }
      chunk(JJ, ZJ, cJ) {
        var eJ;
        return null !== (eJ = this.chunks.get((0, XJ.d)(JJ, ZJ, cJ))) && void 0 !== eJ ? eJ : null
      }
      isLoaded(JJ, ZJ, cJ) {
        return void 0 !== this.chunkAt(Math.floor(JJ), Math.floor(ZJ), Math.floor(cJ))
      }
      IP(JJ, ZJ, cJ) {
        var eJ;
        const sJ = Math.floor(JJ),
          nJ = Math.floor(ZJ),
          WJ = Math.floor(cJ),
          PJ = this.chunkAt(sJ, nJ, WJ);
        if (!PJ) return 0;
        const xJ = FZ(sJ, nJ, WJ);
        return null !== (eJ = PJ.written(xJ)) && void 0 !== eJ ? eJ : PJ.voxelData()[xJ]
      }
      setOverlay(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const nJ = this.chunkAt(JJ, ZJ, cJ);
        return !!nJ && (nJ.hasWrites() || this.written.push(nJ), nJ.write(FZ(JJ, ZJ, cJ), eJ, sJ), !0)
      }
      version(JJ, ZJ, cJ) {
        var eJ, sJ;
        return null !== (eJ = null === (sJ = this.chunks.get((0, XJ.d)(JJ, ZJ, cJ))) || void 0 === sJ ? void 0 : sJ.gt) && void 0 !== eJ ? eJ : null
      }
      scan(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        const xJ = CJ.P;
        let FJ = 0;
        for (let iJ = Math.floor(ZJ / xJ); iJ * xJ < sJ; iJ++) {
          const hJ = iJ * xJ,
            SJ = Math.min(sJ - hJ, xJ);
          for (let sJ = Math.floor(JJ / xJ); sJ * xJ < eJ; sJ++) {
            const RJ = sJ * xJ,
              CJ = Math.min(eJ - RJ, xJ);
            for (let eJ = Math.floor(cJ / xJ); eJ * xJ < nJ; eJ++) {
              const tJ = this.chunks.get((0, XJ.d)(sJ, iJ, eJ));
              if (!tJ) continue;
              const gJ = eJ * xJ,
                pJ = Math.max(cJ - gJ, 0),
                qJ = Math.min(nJ - gJ, xJ),
                jJ = tJ.FC,
                IJ = tJ.gameVoxels();
              for (let cJ = Math.max(ZJ - hJ, 0); cJ < SJ; cJ++) {
                const ZJ = jJ[cJ];
                if (ZJ === JZ || 0 !== WJ[ZJ]) {
                  FJ++;
                  for (let ZJ = Math.max(JJ - RJ, 0); ZJ < CJ; ZJ++) {
                    const JJ = eZ(ZJ, cJ, 0);
                    for (let eJ = pJ; eJ < qJ; eJ++) {
                      const sJ = IJ[JJ + eJ];
                      0 !== WJ[sJ] && PJ.push(RJ + ZJ, hJ + cJ, gJ + eJ, sJ)
                    }
                  }
                }
              }
            }
          }
        }
        return FJ
      }
      columnTops(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        (0, fJ.e)(((JJ, ZJ, cJ) => {
          var eJ;
          return null !== (eJ = this.chunks.get((0, XJ.d)(JJ, ZJ, cJ))) && void 0 !== eJ ? eJ : null
        }), JZ, JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ)
      }
      dataCleared(JJ, ZJ, cJ) {
        var eJ;
        const sJ = Math.floor(JJ),
          nJ = Math.floor(ZJ),
          WJ = Math.floor(cJ);
        return !0 === (null === (eJ = this.chunkAt(sJ, nJ, WJ)) || void 0 === eJ ? void 0 : eJ.dataCleared(FZ(sJ, nJ, WJ)))
      }
      isWalkThrough(JJ) {
        if (!Number.isInteger(JJ) || JJ < 0 || JJ > 65535) return !1;
        const ZJ = this.walkWords(),
          cJ = JJ >>> 5;
        return cJ < ZJ.length && 1 === (ZJ[cJ] >>> (31 & JJ) & 1)
      }
      walkWords() {
        const JJ = this.memory().buffer;
        var ZJ;
        JJ !== this.walkBuffer && (this.walkBuffer = JJ, this.walk = null !== (ZJ = (0, RJ.m)(Uint32Array, JJ, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== ZJ ? ZJ : xZ);
        return this.walk
      }
      chunkAt(JJ, ZJ, cJ) {
        if ((0 | JJ) !== JJ || (0 | ZJ) !== ZJ || (0 | cJ) !== cJ) return;
        const eJ = (0, XJ.d)(JJ >> TJ, ZJ >> TJ, cJ >> TJ);
        return eJ !== this.lastKey && (this.lastKey = eJ, this.lastChunk = this.chunks.get(eJ)), this.lastChunk
      }
    }
    var hZ = cJ(40009),
      SZ = cJ(39314),
      RZ = cJ(39712),
      CZ = cJ(37946),
      tZ = cJ(38205),
      gZ = cJ(35427),
      pZ = cJ(40717),
      qZ = cJ(186);
    const jZ = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town"],
      IZ = [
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
      wZ = IZ.map((JJ => {
        let [ZJ] = JJ;
        return ZJ
      })),
      LZ = Uint8Array.from(IZ, (JJ => {
        let [, ZJ] = JJ;
        return ZJ
      })),
      AZ = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      bZ = 8,
      EZ = [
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
    var HZ = cJ(37894),
      aZ = cJ(37916),
      vZ = cJ(37940),
      zZ = cJ(37912),
      QZ = cJ(259);
    class VZ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QZ.d;
        this.sound = JJ, this.onError = ZJ, this.idle = cJ, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = JJ => {
          this.cancelIdle = null;
          try {
            if (JJ.timeRemaining() >= 1) {
              let JJ = this.queue.shift();
              for (; void 0 !== JJ && !this.load(JJ);) JJ = this.queue.shift()
            }
          } catch (ZJ) {
            this.onError(ZJ)
          } finally {
            this.schedule()
          }
        }
      }
      preload(JJ) {
        const ZJ = [...JJ].sort(((JJ, ZJ) => JJ - ZJ));
        for (const cJ of ZJ) this.asked.has(cJ) || (this.asked.add(cJ), this.queue.push(cJ));
        this.schedule()
      }
      cancel() {
        var JJ;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (JJ = this.cancelIdle) || void 0 === JJ || JJ.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(JJ) {
        const ZJ = this.sound(JJ, !1),
          cJ = this.sound(JJ, !0),
          [eJ, sJ] = "unloaded" === ZJ.state() && "unloaded" !== cJ.state() ? [cJ, ZJ] : [ZJ, cJ],
          nJ = this.gen,
          WJ = () => {
            try {
              nJ === this.gen && "unloaded" === sJ.state() && sJ.load()
            } catch (JJ) {
              this.onError(JJ)
            }
          },
          PJ = eJ.state();
        return "unloaded" === PJ ? (eJ.once("load", WJ), eJ.load(), !0) : "unloaded" === sJ.state() && ("loading" === PJ ? (eJ.once("load", WJ), !1) : (sJ.load(), !0))
      }
    }
    var GZ = cJ(42874);

    function kZ(JJ) {
      var ZJ;
      const cJ = function(JJ) {
        let ZJ = 0,
          cJ = wZ.length;
        for (; ZJ < cJ;) {
          const eJ = ZJ + cJ >>> 1;
          wZ[eJ] < JJ ? ZJ = eJ + 1 : cJ = eJ
        }
        return ZJ
      }(JJ);
      if ("" === JJ || null === (ZJ = wZ[cJ]) || void 0 === ZJ || !ZJ.startsWith(JJ)) return null;
      if (wZ[cJ] === JJ) return [cJ, 1];
      let eJ = cJ + 1;
      for (; eJ < wZ.length && wZ[eJ].startsWith(JJ);) eJ++;
      return [cJ, eJ - cJ]
    }

    function dZ(JJ) {
      let [ZJ, cJ] = JJ, eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === cJ ? ZJ : ZJ + Math.floor(eJ() * cJ)
    }

    function MZ(JJ) {
      for (const ZJ of EZ)
        if (ZJ[0] <= JJ && JJ < ZJ[0] + ZJ[1]) return ZJ;
      return null
    }

    function YZ(JJ) {
      const ZJ = [];
      for (let cJ = 0; cJ < LZ.length; cJ++) LZ[cJ] === JJ && ZJ.push(cJ);
      return ZJ
    }
    const uZ = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      OZ = qZ.h.Ip * qZ.h.playerEyeToHeightRatio,
      KZ = [0, 0, -1, 0, 1, 0],
      lZ = jZ.indexOf("note");

    function NZ(JJ) {
      return JJ >= 0 ? Math.min(1, JJ) : 0
    }
    class yZ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.group = JJ, this.loudness = ZJ, this.startMs = cJ, this.howl = eJ, this.host = sJ, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const JJ = this.host.alive(this.id);
        return JJ ? 1e3 * this.howl.duration(this.id) / JJ.rate : 0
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
    class DZ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = JJ, this.listener = ZJ, this.now = cJ, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.loader = void 0, this.voices = new zZ.c, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: JJ => this.aliveVoice(JJ),
          started: JJ => this.started.has(JJ),
          drop: JJ => {
            var ZJ;
            null === (ZJ = this.live.get(JJ)) || void 0 === ZJ || ZJ.howl.stop(JJ), this.forget(JJ)
          }
        }, this.handlers = {
          playSound: (JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) => {
            if (eJ >= wZ.length) return;
            const FJ = 0 !== (sJ & CJ.ne.Loop);
            sJ & CJ.ne.TwoD ? this.start(eJ, !1, WJ, nJ, PJ, FJ, MZ(eJ)) : this.startSpatial(eJ, WJ, nJ, PJ, FJ, JJ, ZJ, cJ, xJ, this.earDistSq(JJ, ZJ, cJ), MZ(eJ))
          },
          soundPos: (JJ, ZJ, cJ, eJ) => {
            const sJ = this.core.get(eJ);
            var nJ;
            void 0 !== sJ && (null === (nJ = this.live.get(sJ)) || void 0 === nJ || nJ.howl.pos(cJ, ZJ, JJ, sJ))
          },
          soundSet: (JJ, ZJ, cJ, eJ) => {
            const sJ = this.core.get(JJ),
              nJ = void 0 === sJ ? void 0 : this.live.get(sJ);
            void 0 !== sJ && nJ && (this.setRel(sJ, ZJ), nJ.rate = cJ, nJ.howl.rate(cJ, sJ), nJ.spatial && nJ.howl.pannerAttr({
              refDistance: eJ
            }, sJ))
          },
          soundFade: (JJ, ZJ, cJ, eJ) => {
            const sJ = this.core.get(JJ);
            void 0 !== sJ && this.fade(sJ, ZJ, cJ, 0 !== (eJ & CJ.ke.StopAfter))
          },
          soundStop: JJ => {
            const ZJ = this.core.get(JJ);
            var cJ;
            void 0 !== ZJ && (null === (cJ = this.live.get(ZJ)) || void 0 === cJ || cJ.howl.stop(ZJ), this.forget(ZJ))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new VZ(((JJ, ZJ) => this.howl(JJ, ZJ)), (JJ => {
          this.errors++, console.error("Audio preload failed", JJ)
        }), eJ)
      }
      preload(JJ) {
        this.loader.preload(JJ)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let JJ = 0; JJ < wZ.length; JJ++) {
          if (aZ.c.has(jZ[LZ[JJ]])) continue;
          const ZJ = [];
          for (const cJ of [!1, !0]) {
            const eJ = BZ(JJ, cJ),
              sJ = this.howls.get(eJ);
            void 0 !== sJ && "loading" !== sJ.state() && ZJ.push({
              key: eJ,
              howl: sJ
            })
          }
          if (ZJ.some((JJ => {
              let {
                howl: ZJ
              } = JJ;
              return "loaded" === ZJ.state()
            })))
            for (const {
                key: JJ,
                howl: cJ
              }
              of ZJ) this.howls.delete(JJ), "loaded" === cJ.state() ? (0, HZ.e)(cJ) : cJ.unload()
        }
      }
      onAudioEvent(JJ, ZJ, cJ, eJ) {
        if (JJ < CJ.u.PlaySound || JJ > CJ.u.SoundReset) return !1;
        try {
          return (0, CJ.ve)(JJ, ZJ, cJ, eJ, this.handlers)
        } catch (sJ) {
          return this.errors++, console.error("Audio event failed", sJ), !0
        }
      }
      applyListener(JJ) {
        const ZJ = this.nextPose;
        for (let eJ = 0; eJ < 3; eJ++) ZJ[2 - eJ] = CJ.D.listener(JJ, 0, eJ), ZJ[5 - eJ] = CJ.D.forward(JJ, 0, eJ), ZJ[8 - eJ] = CJ.D.up(JJ, 0, eJ);
        0 === ZJ[3] && 0 === ZJ[4] && 0 === ZJ[5] && ZJ.set(this.posed ? this.pose.subarray(3) : KZ, 3);
        for (let eJ = 0; eJ < 9; eJ++)
          if (!Number.isFinite(ZJ[eJ])) return;
        const cJ = this.pose;
        if (this.posed) {
          let JJ = !0;
          for (let eJ = 0; eJ < 9 && JJ; eJ++) JJ = ZJ[eJ] === cJ[eJ];
          if (JJ) return
        }
        this.listener.apply(ZJ) && (cJ.set(ZJ), this.posed = !0)
      }
      playGame(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        const PJ = kZ(JJ);
        if (null === PJ) return GZ.c;
        const xJ = dZ(PJ),
          FJ = PJ[1] > 1 ? PJ : null;
        if (!cJ) {
          const {
            howl: JJ,
            id: cJ
          } = this.start(xJ, !1, ZJ, 0, 1, WJ, FJ);
          return this.gameSound(JJ, cJ, !1)
        }
        const iJ = cJ[0],
          hJ = cJ[1] + OZ,
          SJ = cJ[2];
        if (!Number.isFinite(iJ) || !Number.isFinite(hJ) || !Number.isFinite(SJ)) return GZ.c;
        let RJ;
        if (eJ) {
          const JJ = iJ - eJ[0],
            ZJ = hJ - eJ[1],
            cJ = SJ - eJ[2];
          if (RJ = JJ * JJ + ZJ * ZJ + cJ * cJ, RJ > sJ * sJ) return GZ.c
        } else RJ = this.earDistSq(iJ, hJ, SJ);
        const CJ = this.startSpatial(xJ, ZJ, 0, 1, WJ, iJ, hJ, SJ, nJ, RJ, FJ);
        return CJ ? this.gameSound(CJ.howl, CJ.id, !0) : GZ.c
      }
      setMaster(JJ, ZJ) {
        this.level = NZ(JJ);
        const cJ = ZJ ? this.level : 0;
        if (cJ !== this.master) {
          this.master = cJ;
          for (const [JJ, ZJ] of this.live) ZJ.fadeMs = 0, ZJ.gain = ZJ.rel * this.master, ZJ.howl.volume(ZJ.gain, JJ)
        }
      }
      stopCore() {
        for (const ZJ of [...this.core.values()]) {
          var JJ;
          null === (JJ = this.live.get(ZJ)) || void 0 === JJ || JJ.howl.stop(ZJ)
        }
        this.core.clear()
      }
      stopAll() {
        this.cancelPreload();
        for (const [JJ, ZJ] of [...this.live]) ZJ.howl.stop(JJ), this.forget(JJ);
        this.core.clear()
      }
      gameSound(JJ, ZJ, cJ) {
        const eJ = {
          stop: () => (this.live.has(ZJ) && JJ.stop(ZJ), eJ),
          fade: (JJ, cJ, sJ) => {
            var nJ, WJ;
            const PJ = this.level > 0 ? cJ / this.level : cJ > 0 && null !== (nJ = null === (WJ = this.live.get(ZJ)) || void 0 === WJ ? void 0 : WJ.rel) && void 0 !== nJ ? nJ : 0;
            return this.fade(ZJ, PJ, sJ, !1), eJ
          },
          rate: cJ => {
            const sJ = this.live.get(ZJ);
            return sJ && (sJ.rate = function(JJ) {
              return JJ > 0 && JJ < 1 / 0 ? JJ : 1
            }(cJ), JJ.rate(sJ.rate, ZJ)), eJ
          },
          getVolume: () => {
            var JJ, cJ;
            return (null !== (JJ = null === (cJ = this.live.get(ZJ)) || void 0 === cJ ? void 0 : cJ.rel) && void 0 !== JJ ? JJ : 0) * this.level
          },
          getRelativeVolume: () => {
            var JJ, cJ;
            return null !== (JJ = null === (cJ = this.live.get(ZJ)) || void 0 === cJ ? void 0 : cJ.rel) && void 0 !== JJ ? JJ : 0
          },
          setRelativeVolume: JJ => (this.setRel(ZJ, JJ), eJ),
          setPannerAttr: sJ => {
            if (cJ && this.live.has(ZJ)) {
              const cJ = {
                ...uZ,
                refDistance: CZ.f
              };
              for (const [JJ, ZJ] of Object.entries(sJ)) "number" !== typeof ZJ && "string" !== typeof ZJ || (cJ[JJ] = ZJ);
              JJ.pannerAttr({
                coneOuterAngle: cJ.coneOuterAngle
              }, ZJ), JJ.pannerAttr(cJ, ZJ)
            }
            return eJ
          },
          setPosition: sJ => (cJ && this.live.has(ZJ) && Number.isFinite(sJ[0] + sJ[1] + sJ[2]) && JJ.pos(sJ[2], sJ[1], sJ[0], ZJ), eJ)
        };
        return eJ
      }
      startSpatial(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ) {
        const hJ = this.howl(JJ, !0);
        let SJ = null;
        if (!sJ) {
          if (this.failed.has(hJ)) return null;
          const cJ = LZ[JJ] === lZ ? null : (0, zZ.i)(wZ[JJ]),
            eJ = (0, zZ.e)(NZ(ZJ), Math.sqrt(FJ), xJ);
          if (SJ = new yZ(cJ, eJ, this.now(), hJ, this.voiceHost), !this.voices.admit(SJ)) return null
        }
        const RJ = this.start(JJ, !0, ZJ, cJ, eJ, sJ, iJ);
        return SJ && (SJ.id = RJ.id, SJ.direct = "loaded" === hJ.state() && !hJ._playLock), hJ.pannerAttr({
          coneOuterAngle: 360
        }, RJ.id), hJ.pannerAttr({
          ...uZ,
          refDistance: xJ
        }, RJ.id), hJ.pos(PJ, WJ, nJ, RJ.id), !sJ && this.posed && (0, vZ.i)() && (0, vZ.h)(jZ[LZ[JJ]], wZ[JJ], nJ - this.pose[2], PJ - this.pose[0]), RJ
      }
      aliveVoice(JJ) {
        const ZJ = this.live.get(JJ);
        if (!ZJ) return;
        const cJ = ZJ.howl._soundById(JJ);
        if (cJ && !cJ._ended) return ZJ;
        this.forget(JJ)
      }
      earDistSq(JJ, ZJ, cJ) {
        if (!this.posed) return 0;
        const eJ = JJ - this.pose[2],
          sJ = ZJ - this.pose[1],
          nJ = cJ - this.pose[0];
        return eJ * eJ + sJ * sJ + nJ * nJ
      }
      start(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        const PJ = NZ(cJ),
          xJ = this.howl(JJ, ZJ);
        "unloaded" === xJ.state() && (xJ.load(), null !== WJ && this.loadPick(WJ, ZJ));
        const FJ = xJ.play(HZ.b),
          iJ = PJ * this.master;
        return xJ.volume(iJ, FJ), this.live.set(FJ, {
          howl: xJ,
          rel: PJ,
          gain: iJ,
          fadeFrom: iJ,
          fadeAt: 0,
          fadeMs: 0,
          rate: sJ,
          handle: eJ,
          spatial: ZJ,
          stopTimer: void 0
        }), 0 !== eJ && this.core.set(eJ, FJ), 1 !== sJ && xJ.rate(sJ, FJ), nJ && xJ.loop(!0, FJ), {
          howl: xJ,
          id: FJ
        }
      }
      loadPick(JJ, ZJ) {
        let [cJ, eJ] = JJ;
        for (let nJ = cJ; nJ < cJ + eJ; nJ++) {
          var sJ;
          const JJ = this.howl(nJ, ZJ);
          "unloaded" === JJ.state() && "loading" !== (null === (sJ = this.howls.get(BZ(nJ, !ZJ))) || void 0 === sJ ? void 0 : sJ.state()) && JJ.load()
        }
      }
      howl(JJ, ZJ) {
        const cJ = BZ(JJ, ZJ);
        let eJ = this.howls.get(cJ);
        if (!eJ) {
          const sJ = this.createHowl(wZ[JJ], ZJ);
          sJ.on("end", (JJ => {
            sJ.loop(JJ) || this.forget(JJ)
          })), sJ.on("stop", (JJ => {
            this.forget(JJ)
          })), sJ.on("play", (JJ => {
            this.live.has(JJ) && this.started.add(JJ)
          })), sJ.on("loaderror", (JJ => {
            if ("loaded" !== sJ.state()) {
              this.failed.add(sJ);
              for (const [JJ, ZJ] of this.live) ZJ.howl === sJ && this.forget(JJ)
            } else "number" === typeof JJ && this.forget(JJ)
          })), this.howls.set(cJ, sJ), eJ = sJ
        }
        return eJ
      }
      setRel(JJ, ZJ) {
        const cJ = this.live.get(JJ);
        cJ && (rZ(cJ), cJ.fadeMs = 0, cJ.rel = NZ(ZJ), cJ.gain = cJ.rel * this.master, cJ.howl.volume(cJ.gain, JJ))
      }
      fade(JJ, ZJ, cJ, eJ) {
        const sJ = this.live.get(JJ);
        if (!sJ) return;
        rZ(sJ);
        const {
          howl: nJ
        } = sJ, WJ = this.gainNow(sJ);
        sJ.rel = NZ(ZJ), sJ.gain = sJ.rel * this.master;
        const PJ = cJ > 0 ? Math.min(cJ, 65535) : 0,
          xJ = 0 === PJ || WJ === sJ.gain;
        sJ.fadeMs = xJ ? 0 : PJ, xJ ? nJ.volume(sJ.gain, JJ) : (sJ.fadeFrom = WJ, sJ.fadeAt = this.now(), nJ.fade(WJ, sJ.gain, PJ, JJ)), eJ && (xJ ? nJ.stop(JJ) : sJ.stopTimer = setTimeout((() => {
          sJ.stopTimer = void 0, nJ.stop(JJ)
        }), PJ))
      }
      gainNow(JJ) {
        if (JJ.fadeMs > 0) {
          const ZJ = (this.now() - JJ.fadeAt) / JJ.fadeMs;
          if (ZJ < 1) return JJ.fadeFrom + (JJ.gain - JJ.fadeFrom) * Math.max(0, ZJ);
          JJ.fadeMs = 0
        }
        return JJ.gain
      }
      forget(JJ) {
        this.started.delete(JJ);
        const ZJ = this.live.get(JJ);
        ZJ && (rZ(ZJ), this.live.delete(JJ), 0 !== ZJ.handle && this.core.get(ZJ.handle) === JJ && this.core.delete(ZJ.handle))
      }
    }

    function BZ(JJ, ZJ) {
      return 2 * JJ + (ZJ ? 1 : 0)
    }

    function rZ(JJ) {
      void 0 !== JJ.stopTimer && (clearTimeout(JJ.stopTimer), JJ.stopTimer = void 0)
    }
    var mZ = cJ(42593),
      fZ = cJ(40725);
    class XZ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.key = JJ, this.model = ZJ, this.host = eJ, this.tS = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.anJ = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.KC = !1, this.tS = Math.max(1, Math.ceil(cJ)), this.records = new Float32Array(this.tS * hZ.b), this.isDirty = new Uint8Array(this.tS), this.tail = new Uint8Array(this.tS * CJ.Ic.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(eJ.cmd())
      }
      setOrigin(JJ, ZJ, cJ) {
        this.origin[0] = JJ, this.origin[1] = ZJ, this.origin[2] = cJ
      }
      markDirty(JJ) {
        !this.KC && JJ >= 0 && JJ < this.tS && JJ < CJ.Ic.Max && this.Wt(JJ, JJ + 1)
      }
      commit(JJ) {
        if (this.KC) return;
        (JJ = Math.min(Math.max(Math.floor(JJ), 0), this.tS, CJ.Ic.Max)) > this.count && this.Wt(this.count, JJ), this.count = JJ;
        const {
          origin: ZJ,
          sentOrigin: cJ,
          dirtyList: eJ
        } = this, sJ = this.anJ !== JJ, nJ = cJ[0] !== ZJ[0] || cJ[1] !== ZJ[1] || cJ[2] !== ZJ[2];
        if (0 === eJ.length && !sJ && !nJ) return;
        const WJ = this.host.cmd();
        if (!WJ || !this.make(WJ)) return;
        const PJ = eJ.length,
          {
            records: xJ,
            tailView: FJ
          } = this;
        for (let iJ = 0; iJ < PJ; iJ++) {
          const JJ = eJ[iJ],
            ZJ = JJ * hZ.b,
            cJ = iJ * CJ.Ic.Bytes,
            sJ = 0 !== xJ[ZJ + hZ.c] ? CJ.Ic.Hidden : 0;
          FJ.setUint32(cJ, (JJ | sJ) >>> 0, !0), FJ.setFloat32(cJ + 4, xJ[ZJ], !0), FJ.setFloat32(cJ + 8, xJ[ZJ + 1], !0), FJ.setFloat32(cJ + 12, xJ[ZJ + 2], !0)
        }
        if ((0, CJ._e)(WJ, 0, this.key, JJ, ZJ, PJ, this.tailOf(PJ))) {
          for (let JJ = 0; JJ < PJ; JJ++) this.isDirty[eJ[JJ]] = 0;
          eJ.length = 0, this.anJ = JJ, cJ[0] = ZJ[0], cJ[1] = ZJ[1], cJ[2] = ZJ[2]
        }
      }
      grow(JJ) {
        (JJ = Math.ceil(JJ)) <= this.tS || this.KC || (this.records = (0, fZ.b)(this.records, new Float32Array(JJ * hZ.b)), this.isDirty = (0, fZ.b)(this.isDirty, new Uint8Array(JJ)), this.tail = new Uint8Array(JJ * CJ.Ic.Bytes), this.tailView = new DataView(this.tail.buffer), this.tS = JJ)
      }
      dispose() {
        this.KC || (this.KC = !0, this.host.KC(this, this.made ? this.key : null))
      }
      make(JJ) {
        if (!this.made && JJ) {
          const {
            item: ZJ,
            scale: cJ,
            yaw: eJ
          } = this.model;
          this.made = (0, CJ.af)(JJ, 0, this.key, ZJ, cJ, eJ)
        }
        return this.made
      }
      tailOf(JJ) {
        const ZJ = JJ * CJ.Ic.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === ZJ || (this.tailCut = this.tail.subarray(0, ZJ)), this.tailCut
      }
      Wt(JJ, ZJ) {
        const {
          dirtyList: cJ,
          isDirty: eJ
        } = this;
        for (let sJ = JJ; sJ < ZJ; sJ++) 0 === eJ[sJ] && (eJ[sJ] = 1, cJ.push(sJ))
      }
    }
    var UZ = cJ(638),
      TZ = cJ(45445);
    const oZ = new TextEncoder,
      Jc = new Uint8Array(0),
      Zc = [0, 0, 0];
    class cc {
      constructor(JJ, ZJ) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: JJ,
          serverId: ZJ,
          owes: JJ => {
            this.owing.add(JJ)
          },
          settled: (JJ, ZJ) => {
            this.owing.delete(JJ), ZJ && this.live.delete(JJ)
          }
        }
      }
      create(JJ, ZJ) {
        return cJ = JJ, UZ.o.includes(cJ) ? this.add({
          lifeform: iJ.i.indexOf(JJ)
        }, ZJ) : null;
        var cJ
      }
      createCosmetic(JJ, ZJ) {
        const cJ = TZ.COSMETIC_MODEL_KEYS.get(JJ);
        return void 0 === cJ ? null : this.add({
          attachment: cJ
        }, ZJ)
      }
      add(JJ, ZJ) {
        const cJ = new ec(++this.keys, JJ, ZJ, this.host);
        return this.live.add(cJ), cJ
      }
      disposeAll() {
        for (const JJ of [...this.live]) JJ.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const JJ = this.host.cmd();
        for (const ZJ of this.owing)
          if (!ZJ.sync(JJ)) return
      }
    }
    class ec {
      constructor(JJ, ZJ, cJ, eJ) {
        this.key = JJ, this.source = ZJ, this.scale = cJ, this.host = eJ, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Jc, this.perch = null, this.owed = 1, this.KC = !1, this.sync()
      }
      setPose(JJ, ZJ) {
        this.KC || (this.feet[0] = JJ[0], this.feet[1] = JJ[1], this.feet[2] = JJ[2], this.yaw = ZJ, this.owed |= 2, this.sync())
      }
      setVisible(JJ) {
        this.KC || JJ === this.visible || (this.visible = JJ, this.owed |= 4, this.sync())
      }
      setClip(JJ) {
        this.KC || JJ === this.clip || (this.clip = JJ, this.clipBytes = null === JJ ? Jc : oZ.encode(JJ), this.owed |= 16, this.sync())
      }
      setPerch(JJ) {
        this.KC || (this.perch = JJ, this.owed |= 32, this.sync())
      }
      dispose() {
        this.KC || (this.KC = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(JJ) ? (this.host.settled(this, this.KC), !0) : (this.host.owes(this), !1)
      }
      write(JJ) {
        if (!JJ) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, CJ.mf)(JJ, 0, this.key, this.source.lifeform, this.scale) : (0, CJ.Fe)(JJ, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: ZJ,
          perch: cJ
        } = this, eJ = (2 & ZJ ? CJ.od.Pose : 0) | (4 & ZJ ? CJ.od.Visible : 0) | (16 & ZJ ? CJ.od.Clip : 0) | (32 & ZJ ? CJ.od.Perch : 0);
        if (0 !== eJ) {
          var sJ, nJ;
          if (!(0, CJ.if)(JJ, 0, this.key, eJ, this.visible ? 1 : 0, cJ ? 1 : 0, this.feet, this.yaw, cJ ? this.host.serverId(cJ.Pc) : 0, null !== (sJ = null === cJ || void 0 === cJ ? void 0 : cJ.offset) && void 0 !== sJ ? sJ : Zc, null !== (nJ = null === cJ || void 0 === cJ ? void 0 : cJ.yaw) && void 0 !== nJ ? nJ : 0, 16 & ZJ ? this.clipBytes : Jc)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, CJ.ef)(JJ, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var sc = cJ(42973);

    function nc(JJ, ZJ, cJ, eJ) {
      return (0, sc.e)(), (0, CJ.cg)(JJ, ZJ, cJ, eJ)
    }
    var Wc = cJ(40746),
      Pc = cJ(42579),
      xc = cJ(42989);
    const Fc = [0, 0, 0],
      ic = [0, 0, 0],
      hc = [0, 0, 0],
      Sc = [0, 0, 0],
      Rc = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Cc = [0, 0, 0],
      tc = [0, 0],
      gc = [1, 1, 1],
      pc = 1 / 3;
    const qc = SZ.f;

    function jc(JJ) {
      const ZJ = SZ.d[JJ],
        cJ = ZJ && SZ.f[ZJ.mainMultiblock];
      return cJ && {
        main: cJ,
        x: ZJ.compX,
        y: ZJ.compY,
        z: ZJ.compZ
      }
    }

    function Ic(JJ) {
      if (null === JJ || void 0 === JJ) return CJ.wd;
      const ZJ = +JJ;
      return Number.isInteger(ZJ) && ZJ >= -2147483648 && ZJ <= 2147483647 && String(ZJ) === String(JJ) ? ZJ : CJ.wd
    }

    function wc(JJ, ZJ, cJ) {
      return (0, CJ.kg)(JJ, 0, ZJ, null !== cJ && void 0 !== cJ ? cJ : Number.NaN)
    }
    class Lc {
      constructor(JJ) {
        this.deps = JJ, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.cameraTurn = new Wc.e((() => this.tables.getClientOption("forcedCameraDirectionTransitionMs")), (JJ => {
          var ZJ, cJ;
          null === (ZJ = (cJ = this.deps).setLocalOptions) || void 0 === ZJ || ZJ.call(cJ, JJ)
        })), this.mobModels = new cc((() => this.deps.cmd()), Ic), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.poolHost = {
          cmd: () => this.deps.cmd(),
          KC: (JJ, ZJ) => {
            this.livePools.delete(JJ), null !== ZJ && (this.owedFrees.push(ZJ), this.flushOwed())
          }
        }, this.api = JJ.api, this.live = JJ.live, this.chunks = JJ.chunks, this.items = JJ.items, this.tables = JJ.tables
      }
      isLocal(JJ) {
        return null !== JJ && void 0 !== JJ && +JJ === this.api.localId
      }
      assertLocal(JJ, ZJ) {
        if (!this.isLocal(JJ)) throw new Error(`Attempted to ${ZJ} for a player that is not the local player`)
      }
      vI(JJ) {
        const ZJ = this.api.vI(JJ);
        if (!ZJ) throw new Error(`Entity ${JJ} has no replicated position`);
        return ZJ
      }
      checkValid(JJ) {
        return !!this.deps.isSessionLive() && (null === JJ || void 0 === JJ || this.api.checkValid(JJ))
      }
      isAlive(JJ) {
        return !1 !== this.api.isAlive(JJ)
      }
      getItemStat(JJ, ZJ, cJ) {
        return this.isLocal(JJ) || null !== JJ && "Player" === this.api.getEntityType(JJ) ? this.tables.getItemStat(ZJ, cJ) : this.tables.getDefaultItemStat(ZJ, cJ)
      }
      getClientOption(JJ, ZJ) {
        return this.assertLocal(JJ, "get a client option"), this.tables.getClientOption(ZJ)
      }
      openShop(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(JJ, "open shop"), WJ.j.ph("showShopFromServer", {
          toggle: ZJ,
          aZ: cJ
        }, !0)
      }
      sendMessage(JJ, ZJ, cJ) {
        this.assertLocal(JJ, "send a message");
        const eJ = "string" === typeof ZJ ? [{
          str: ZJ,
          style: cJ
        }] : ZJ;
        WJ.j.ph("chat", {
          content: eJ
        }, !0)
      }
      getEntityType(JJ) {
        return this.api.getEntityType(JJ)
      }
      getEntityName(JJ) {
        const ZJ = Ic(JJ);
        return ZJ === CJ.wd ? void 0 : (0, mZ.h)(this.api, ZJ)
      }
      hasEffect(JJ, ZJ) {
        const cJ = Ic(JJ);
        return cJ !== CJ.wd && (0, mZ.e)(this.api, cJ, ZJ)
      }
      getMetaInfo(JJ) {
        return this.tables.getMetaInfo(JJ)
      }
      getPlayerDbId(JJ) {
        return this.assertLocal(JJ, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(JJ, ZJ, cJ) {
        if (!this.chunks.dataCleared(JJ, ZJ, cJ)) return (0, mZ.b)(this.api, JJ, ZJ, cJ)
      }
      vG(JJ, ZJ, cJ, eJ) {
        this.setBlockId(JJ, ZJ, cJ, this.tables.getItemId(eJ))
      }
      setOtherEntitySetting(JJ, ZJ, cJ, eJ) {
        if (!this.isLocal(JJ)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(CJ.Dd, cJ)) throw new Error(`Unknown other-entity setting ${cJ}`);
        const sJ = CJ.Dd[cJ],
          nJ = Ic(ZJ);
        if (nJ === CJ.wd || !this.deps.beforeWrite()) return;
        const WJ = (0, OJ.i)(eJ);
        if (WJ.length > 16384) throw new Error(`The other-entity setting ${cJ}'s value is over 16384 bytes`);
        const PJ = this.api.memoryView(Uint8Array, this.api.scratch(), WJ.length, "set_other_entity_setting's value");
        PJ && (PJ.set(WJ), this.api.queries.setOtherEntitySetting(nJ, sJ, WJ.length))
      }
      getPositionView(JJ) {
        return this.live.position(+JJ)
      }
      readDrawnPosition(JJ, ZJ) {
        return this.api.readDrawnPosition(Ic(JJ), ZJ)
      }
      getDrawnHeading(JJ) {
        const ZJ = this.drawnEntity(JJ);
        if (!ZJ) return null;
        if (1 === CJ.Fb.headingIsDrawn(ZJ, 0)) return CJ.Fb.heading(ZJ, 0);
        const cJ = this.api.apiView;
        return this.isLocal(JJ) && 0 === (CJ.z.playerFlags(cJ, 0) & CJ.Vd.FreeCam) ? CJ.z.heading(cJ, 0) : null
      }
      getDrawnEyeHeight(JJ) {
        const ZJ = this.drawnEntity(JJ),
          cJ = ZJ ? CJ.Fb.eyeHeight(ZJ, 0) : 0;
        return cJ > 0 ? cJ : null
      }
      drawnEntity(JJ) {
        const ZJ = Ic(JJ);
        return ZJ === CJ.wd || this.api.queries.directorEntity(ZJ) < CJ.Fb.BYTES ? null : this.api.scratchData(CJ.Fb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(JJ) {
        const ZJ = Ic(JJ);
        return ZJ !== CJ.wd && 1 === this.api.queries.entityDrawn(ZJ)
      }
      getPlayerIds() {
        return xc.f.ids()
      }
      getPlayerCosmetics(JJ) {
        var ZJ;
        return null !== (ZJ = (0, xc.g)(JJ)) && void 0 !== ZJ ? ZJ : null
      }
      getLocalPlayerMovement() {
        const JJ = CJ.z.playerFlags(this.api.apiView, 0);
        return 0 === (JJ & CJ.Vd.Replay) && this.api.readDrawnPosition(this.api.localId, hc) ? {
          onGround: 0 !== (JJ & CJ.Vd.OnGround),
          jumpHeld: 0 !== (JJ & CJ.Vd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, RZ.w)(this.deps.localPhysicsType())
      }
      EcJ(JJ) {
        return this.isLocal(JJ) ? this.items.xx() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var JJ, ZJ;
        return "Gun" === (null === (JJ = this.aliveHeld()) || void 0 === JJ || null === (ZJ = JJ.typeObj) || void 0 === ZJ ? void 0 : ZJ.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.xx()
      }
      isCrosshairShown() {
        var JJ, ZJ;
        const cJ = (0, tZ.d)(eJ.d.get("crosshairGameView"), eJ.d.get("crosshairShownOverride"));
        if (null !== cJ) return cJ;
        const sJ = null === (JJ = this.aliveHeld()) || void 0 === JJ ? void 0 : JJ.typeObj,
          nJ = "Gun" === (null === sJ || void 0 === sJ ? void 0 : sJ.type),
          WJ = nJ || !0 === (null === sJ || void 0 === sJ ? void 0 : sJ.showsAimingUi),
          PJ = 0 === (CJ.z.playerFlags(this.api.apiView, 0) & CJ.Vd.ZoomFirstPerson),
          xJ = null !== (ZJ = this.tables.getClientOption("gunshotOrigin")) && void 0 !== ZJ ? ZJ : null;
        return (0, tZ.l)({
          gun: nJ,
          aimable: WJ
        }, PJ, (0, gZ.d)(), xJ)
      }
      setCrosshairShown(JJ) {
        eJ.d.set({
          crosshairShownOverride: JJ
        })
      }
      getInventoryFreeSlotCount(JJ) {
        return this.isLocal(JJ) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(JJ) {
        return this.isLocal(JJ) ? this.items.selectedSlot : null
      }
      getItemSlot(JJ, ZJ) {
        return this.isLocal(JJ) ? this.items.slot(ZJ) : null
      }
      swapInventorySlots(JJ, ZJ) {
        return this.items.swap(JJ, ZJ)
      }
      isPlayerCrouching(JJ) {
        if (this.isLocal(JJ)) return 0 !== (CJ.z.playerFlags(this.api.apiView, 0) & CJ.Vd.Crouching);
        const ZJ = Ic(JJ);
        return ZJ !== CJ.wd && 1 === this.api.queries.entityCrouching(ZJ)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (CJ.z.playerFlags(this.api.apiView, 0) & CJ.Vd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.PZJ()
      }
      getActionRay() {
        const JJ = this.api.apiView;
        for (let ZJ = 0; ZJ < 3; ZJ++) Rc.origin[ZJ] = CJ.z.AZJ(JJ, 0, ZJ), Rc.direction[ZJ] = CJ.z.actionDir(JJ, 0, ZJ);
        return Rc
      }
      canModifyBlockAt(JJ, ZJ, cJ) {
        return 1 === this.api.queries.canModify(JJ, ZJ, cJ)
      }
      isSolidToPlayerBlockId(JJ) {
        return this.tables.isSolidBlockId(JJ) && !this.chunks.isWalkThrough(JJ)
      }
      blockNameToBlockId(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(JJ, ZJ)
      }
      blockIdToBlockName(JJ) {
        return this.tables.nameOfId(JJ)
      }
      mZJ(JJ, ZJ, cJ, eJ, sJ) {
        return 1 === this.api.queries.terrainBlocked(eJ, JJ, ZJ, cJ, Ic(null !== sJ && void 0 !== sJ ? sJ : null))
      }
      getChunkVersion(JJ, ZJ, cJ) {
        return this.chunks.version(JJ, ZJ, cJ)
      }
      scanBlocks(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        return this.chunks.scan(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ)
      }
      readColumnTops(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        this.chunks.columnTops(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ)
      }
      isBlockInLoadedChunk(JJ, ZJ, cJ) {
        return this.chunks.isLoaded(JJ, ZJ, cJ)
      }
      getBlockId(JJ, ZJ, cJ) {
        return this.chunks.IP(JJ, ZJ, cJ)
      }
      playSound(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(JJ)) return null;
        const WJ = this.playSoundFrom(ZJ, cJ, sJ, nJ);
        return 1 === eJ ? WJ : WJ.rate(eJ)
      }
      preloadSounds(JJ) {
        var ZJ, cJ;
        null === (ZJ = (cJ = this.deps).preloadSounds) || void 0 === ZJ || ZJ.call(cJ, JJ)
      }
      playSoundFrom(JJ, ZJ, cJ, eJ) {
        var sJ, nJ;
        const WJ = this.deps.playSound;
        if (!WJ) return GZ.c;
        const PJ = null === cJ || void 0 === cJ ? void 0 : cJ.Xc,
          xJ = null !== (sJ = null === cJ || void 0 === cJ ? void 0 : cJ.maxHearDist) && void 0 !== sJ ? sJ : CZ.d,
          FJ = null !== (nJ = null === cJ || void 0 === cJ ? void 0 : cJ.refDistance) && void 0 !== nJ ? nJ : CZ.f;
        let iJ = null;
        if (Array.isArray(PJ)) Fc[0] = PJ[0], Fc[1] = PJ[1], Fc[2] = PJ[2], iJ = Fc;
        else if (void 0 !== PJ && null !== PJ) {
          const JJ = Ic(PJ);
          if (!this.api.isLocal(JJ)) {
            if (!this.api.readPosition(JJ, Fc)) return GZ.c;
            iJ = Fc
          }
        }
        return WJ(JJ, ZJ, iJ, iJ && this.ear(), xJ, FJ, eJ)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, ic)) ic[1] += OZ;
        else {
          const JJ = this.api.apiView;
          if (0 === CJ.z.viewProj(JJ, 0, 3) && 0 === CJ.z.viewProj(JJ, 0, 7) && 0 === CJ.z.viewProj(JJ, 0, 11)) return null;
          for (let ZJ = 0; ZJ < 3; ZJ++) ic[ZJ] = CJ.z.eye(JJ, 0, ZJ)
        }
        return Number.isFinite(ic[0] + ic[1] + ic[2]) ? ic : null
      }
      setBlockId(JJ, ZJ, cJ, eJ) {
        if (!Number.isInteger(eJ) || eJ < 0 || eJ > 65535) throw new Error(`Invalid block id ${eJ}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(JJ, ZJ, cJ)) return;
        const sJ = Math.floor(JJ),
          nJ = Math.floor(ZJ),
          WJ = Math.floor(cJ),
          PJ = this.predictedCells(sJ, nJ, WJ, eJ);
        if (1 === this.api.queries.vG(sJ, nJ, WJ, eJ)) {
          for (let JJ = 0; JJ < PJ.length; JJ += 5) this.chunks.setOverlay(PJ[JJ], PJ[JJ + 1], PJ[JJ + 2], PJ[JJ + 3], 1 === PJ[JJ + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(JJ, ZJ) {
        return this.deps.particles.create(JJ, ZJ)
      }
      playParticleEffect(JJ) {
        this.deps.particles.playEffect(JJ)
      }
      burstParticlePreset(JJ, ZJ, cJ) {
        this.deps.particles.burstPreset(JJ, ZJ, cJ)
      }
      createGameMesh(JJ, ZJ, cJ) {
        const eJ = ++this.meshKeys,
          sJ = this.deps.cmd();
        if (!sJ) return eJ;
        const {
          look: nJ,
          colour: WJ
        } = function(JJ) {
          switch (JJ.kind) {
            case void 0:
            case "flatEmissive":
              return JJ.onTop ? {
                look: CJ.oc.FlatOnTop,
                colour: [...JJ.rgb, JJ.alpha]
              } : JJ.opaque ? {
                look: CJ.oc.FlatOpaque,
                colour: [...JJ.rgb, 1]
              } : {
                look: CJ.oc.Flat,
                colour: [...JJ.rgb, JJ.alpha]
              };
            case "chevronPath":
              return {
                look: CJ.oc.Chevrons, colour: [...(0, pZ.b)(JJ.colour), JJ.alpha]
              };
            case "furnaceFire":
              return {
                look: CJ.oc.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(ZJ), PJ = Math.floor(JJ.positions.length / 3), xJ = function(JJ, ZJ) {
          const cJ = Math.floor(JJ.positions.length / 3),
            eJ = JJ.indices.length,
            sJ = cJ * (ZJ ? 5 : 3),
            nJ = new Uint8Array(4 * (sJ + eJ)),
            WJ = new DataView(nJ.buffer);
          for (let FJ = 0; FJ < 3 * cJ; FJ++) WJ.setFloat32(4 * FJ, JJ.positions[FJ], !0);
          if (ZJ) {
            var PJ;
            const ZJ = null !== (PJ = JJ.uvs) && void 0 !== PJ ? PJ : [];
            for (let JJ = 0; JJ < 2 * cJ; JJ++) {
              var xJ;
              WJ.setFloat32(4 * (3 * cJ + JJ), null !== (xJ = ZJ[JJ]) && void 0 !== xJ ? xJ : 0, !0)
            }
          }
          for (let FJ = 0; FJ < eJ; FJ++) WJ.setUint32(4 * (sJ + FJ), JJ.indices[FJ], !0);
          return nJ
        }(JJ, (0, hZ.d)(ZJ));
        return (0, CJ.Se)(sJ, 0, eJ, nJ, WJ, cJ, PJ, JJ.indices.length, xJ) && this.liveMeshes.add(eJ), eJ
      }
      setGameMesh(JJ, ZJ) {
        var cJ;
        const eJ = this.deps.cmd();
        if (!eJ) return;
        let sJ = 0;
        ZJ.anchor && (sJ |= CJ.qc.Anchor, Cc[0] = ZJ.anchor[0], Cc[1] = ZJ.anchor[1], Cc[2] = ZJ.anchor[2]), void 0 !== ZJ.visible && (sJ |= CJ.qc.Visible), ZJ.uvOffset && (sJ |= CJ.qc.UvOffset, tc[0] = ZJ.uvOffset[0], tc[1] = ZJ.uvOffset[1]);
        const nJ = null !== (cJ = ZJ.visibility) && void 0 !== cJ ? cJ : 1;
        void 0 !== ZJ.visibility && (sJ |= CJ.qc.Visibility), ZJ.scale && (sJ |= CJ.qc.Scale, gc[0] = ZJ.scale[0], gc[1] = ZJ.scale[1], gc[2] = ZJ.scale[2]), 0 !== sJ && (0, CJ.We)(eJ, 0, JJ, sJ, ZJ.visible ? 1 : 0, Cc, tc, nJ, gc)
      }
      disposeGameMesh(JJ) {
        const ZJ = this.deps.cmd();
        ZJ && !(0, CJ.Ue)(ZJ, 0, JJ) || this.liveMeshes.delete(JJ)
      }
      hasPackModel(JJ) {
        var ZJ, cJ, eJ;
        return null !== (ZJ = null === (cJ = (eJ = this.deps).hasPackModel) || void 0 === cJ ? void 0 : cJ.call(eJ, JJ)) && void 0 !== ZJ && ZJ
      }
      disposeGameOutput() {
        const JJ = JJ => {
          try {
            JJ()
          } catch (ZJ) {
            console.error("Error freeing client game output", ZJ)
          }
        };
        for (const ZJ of [...this.liveMeshes]) JJ((() => {
          this.disposeGameMesh(ZJ)
        }));
        for (const ZJ of [...this.livePools]) JJ((() => {
          ZJ.dispose()
        }));
        JJ((() => {
          this.mobModels.disposeAll()
        })), JJ((() => {
          this.setGroundArrowStyle(null)
        })), JJ((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), JJ((() => {
          this.setCrosshairShown(null)
        })), JJ((() => {
          this.cameraTurn.dispose()
        })), JJ((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(JJ, ZJ) {
        const cJ = this.tables.idOf(JJ.item);
        if (void 0 === cJ) return null;
        const eJ = new XZ(++this.poolKeys, {
          item: cJ,
          scale: JJ.scale,
          yaw: JJ.yaw
        }, ZJ, this.poolHost);
        return this.livePools.add(eJ), eJ
      }
      createMobModel(JJ, ZJ) {
        return this.mobModels.create(JJ, ZJ)
      }
      createCosmeticModel(JJ, ZJ) {
        return this.mobModels.createCosmetic(JJ, ZJ)
      }
      setRouteChevrons(JJ) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !JJ || 0 === JJ.cells.length) return;
        const ZJ = `${JJ.colour} ${JJ.alpha}`;
        ZJ !== this.routeLook && (this.routeLook = ZJ, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(JJ) {
          const [ZJ, cJ, eJ] = JJ[0].pos, sJ = [], nJ = [], WJ = [];
          return JJ.forEach(((JJ, PJ) => {
            let {
              pos: xJ,
              way: [FJ, iJ]
            } = JJ;
            const hJ = xJ[0] - ZJ + .5,
              SJ = xJ[1] - cJ + .04,
              RJ = xJ[2] - eJ + .5,
              [CJ, tJ] = [.35 * -iJ, .35 * FJ],
              [gJ, pJ] = [PJ * pc, (PJ + 1) * pc],
              qJ = sJ.length / 3;
            sJ.push(hJ - .5 * FJ + CJ, SJ, RJ - .5 * iJ + tJ), sJ.push(hJ - .5 * FJ - CJ, SJ, RJ - .5 * iJ - tJ), sJ.push(hJ + .5 * FJ + CJ, SJ, RJ + .5 * iJ + tJ), sJ.push(hJ + .5 * FJ - CJ, SJ, RJ + .5 * iJ - tJ), nJ.push(0, gJ, 1, gJ, 0, pJ, 1, pJ), WJ.push(qJ, qJ + 1, qJ + 2, qJ + 1, qJ + 3, qJ + 2)
          })), {
            positions: sJ,
            uvs: nJ,
            indices: WJ
          }
        }(JJ.cells), {
          kind: "chevronPath",
          colour: JJ.colour,
          alpha: JJ.alpha
        }, JJ.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(JJ) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(JJ, 250) / 1e3 * 1.2 * pc) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(JJ) {
        this.pendingStyle = JJ, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const JJ = this.owedFrees;
        if (0 === JJ.length && void 0 === this.pendingStyle && void 0 === this.pendingFar) return;
        const ZJ = this.deps.cmd();
        if (!ZJ) return JJ.length = 0, void(this.pendingFar = void 0);
        let cJ = 0;
        for (; cJ < JJ.length && (0, CJ.$e)(ZJ, 0, JJ[cJ]);) cJ++;
        JJ.splice(0, cJ);
        const eJ = this.pendingStyle;
        if (void 0 !== eJ) {
          (eJ ? (0, CJ.og)(ZJ, 0, eJ.width, eJ.alpha, 1, eJ.endAtSolidFace ? 1 : 0) : (0, CJ.og)(ZJ, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const sJ = this.pendingFar;
        void 0 !== sJ && (0, CJ.gg)(ZJ, 0, null !== sJ && void 0 !== sJ ? sJ : 0, null === sJ ? 1 : 0) && (this.pendingFar = void 0)
      }
      setNametagOffset(JJ, ZJ) {
        const cJ = this.deps.cmd(),
          eJ = Ic(JJ);
        cJ && eJ !== CJ.wd && (0, CJ.wg)(cJ, 0, eJ, ZJ)
      }
      setFacingTolerance(JJ, ZJ) {
        const cJ = this.deps.cmd(),
          eJ = Ic(JJ);
        cJ && eJ !== CJ.wd && wc(cJ, eJ, ZJ)
      }
      forEachEntity(JJ) {
        const {
          api: ZJ
        } = this;
        for (let cJ = 0; cJ < ZJ.idStr.length; cJ++) {
          const eJ = ZJ.idStr[cJ];
          null === eJ || wJ(ZJ.kinds[cJ]) || JJ(eJ)
        }
      }
      getEntityInfo(JJ) {
        return this.deps.entityInfo.get(JJ)
      }
      isEntityInteractable(JJ) {
        const ZJ = Ic(JJ);
        return ZJ !== CJ.wd && 1 === this.api.queries.entityInteractable(ZJ)
      }
      isLocalPlayer(JJ) {
        return this.isLocal(JJ)
      }
      getLineOwner(JJ) {
        var ZJ;
        const cJ = null === (ZJ = this.deps.entityInfo.get(JJ)) || void 0 === ZJ ? void 0 : ZJ.meshOpts;
        if (!cJ) return null;
        try {
          const {
            lineToEId: JJ
          } = JSON.parse(cJ);
          return null !== JJ && void 0 !== JJ ? JJ : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const JJ = this.api.apiView;
        return Sc[0] = CJ.z.eye(JJ, 0, 0), Sc[1] = CJ.z.eye(JJ, 0, 1), Sc[2] = CJ.z.eye(JJ, 0, 2), Sc
      }
      getCameraFar() {
        return CJ.z.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(JJ) {
        null !== JJ && (this.farSet = !0), this.pendingFar = JJ, this.flushOwed()
      }
      turnCamera(JJ, ZJ) {
        this.cameraTurn.turn(JJ, ZJ)
      }
      clearPickupDelay(JJ) {
        const ZJ = this.deps.cmd(),
          cJ = Ic(JJ);
        ZJ && cJ !== CJ.wd && (0, CJ.Ce)(ZJ, 0, cJ)
      }
      sendChat(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const cJ = this.deps.sendCmd();
        return null !== cJ && nc(cJ, 0, Pc.b.Chat, (0, OJ.i)((0, Pc.i)({
          HW: JJ,
          aW: ZJ
        })))
      }
      sendCommand(JJ) {
        JJ.length <= 119 && this.sendChat(`/${JJ}`)
      }
      predictedCells(JJ, ZJ, cJ, eJ) {
        const sJ = this.chunks,
          nJ = [],
          WJ = (JJ, ZJ, cJ, eJ, sJ) => {
            nJ.push(JJ, ZJ, cJ, eJ, this.tables.blockRootId(sJ) === this.tables.blockRootId(eJ) ? 0 : 1)
          },
          PJ = sJ.IP(JJ, ZJ, cJ),
          xJ = jc(PJ);
        if (xJ) {
          const [eJ, nJ, FJ] = [JJ - xJ.x, ZJ - xJ.y, cJ - xJ.z], iJ = qc[sJ.IP(eJ, nJ, FJ)], hJ = null === iJ || void 0 === iJ ? void 0 : iJ.positions.some((JJ => JJ.id === PJ && JJ.x === xJ.x && JJ.y === xJ.y && JJ.z === xJ.z));
          for (const JJ of (hJ && iJ ? iJ : xJ.main).positions) sJ.IP(eJ + JJ.x, nJ + JJ.y, FJ + JJ.z) === JJ.id && WJ(eJ + JJ.x, nJ + JJ.y, FJ + JJ.z, 0, JJ.id)
        }
        const FJ = jc(eJ);
        if (FJ)
          for (const hJ of FJ.main.positions) {
            const [eJ, nJ, PJ] = [JJ + hJ.x - FJ.x, ZJ + hJ.y - FJ.y, cJ + hJ.z - FJ.z];
            WJ(eJ, nJ, PJ, hJ.id, sJ.IP(eJ, nJ, PJ))
          } else WJ(JJ, ZJ, cJ, eJ, PJ);
        const iJ = this.tables;
        if ((0 !== iJ.attachedTopOf(PJ) || 0 !== iJ.attachedTopOf(eJ)) && sJ.isLoaded(JJ, ZJ + 1, cJ)) {
          let xJ = sJ.IP(JJ, ZJ + 1, cJ);
          for (let eJ = 0; eJ < nJ.length; eJ += 5) nJ[eJ] === JJ && nJ[eJ + 1] === ZJ + 1 && nJ[eJ + 2] === cJ && (xJ = nJ[eJ + 3]);
          const FJ = this.attachedTopWrite(PJ, eJ, xJ);
          void 0 !== FJ && WJ(JJ, ZJ + 1, cJ, FJ, xJ)
        }
        return nJ
      }
      attachedTopWrite(JJ, ZJ, cJ) {
        const eJ = this.tables,
          sJ = eJ.attachedTopOf(JJ),
          nJ = eJ.attachedTopOf(ZJ),
          WJ = 0 !== sJ && 0 !== cJ && eJ.blockRootId(cJ) === eJ.blockRootId(sJ);
        return 0 !== sJ && 0 !== nJ && eJ.blockRootId(JJ) === eJ.blockRootId(ZJ) ? WJ && cJ !== nJ ? nJ : void 0 : 0 === nJ || !WJ && 0 !== cJ ? WJ ? 0 : void 0 : nJ
      }
    }
    const Ac = CJ.Gc + CJ.Hc * CJ.Oc.BYTES,
      bc = 2147483647,
      Ec = new TextDecoder,
      Hc = new TextEncoder,
      ac = Object.freeze({
        vP: 0,
        gh: null,
        amountAddedToSlot: 0
      }),
      vc = new Proxy({}, {
        get: () => () => CJ.Bd
      });

    function zc(JJ) {
      return Number.isInteger(JJ) && JJ >= 0 && JJ <= 65535
    }

    function Qc(JJ) {
      return Number.isInteger(JJ) && JJ >= 0 && JJ <= 4294967295
    }
    class Vc {
      constructor(JJ) {
        this.deps = JJ, this.Ts = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(CJ.Hc), this.ids = new Uint16Array(CJ.Hc), this.amounts = new Uint16Array(CJ.Hc), this.attrRead = new Float64Array(CJ.Hc).fill(-1), this.stale = new Uint16Array(CJ.Hc), this.staleVersion = new Uint32Array(CJ.Hc), this.instances = new Uint32Array(CJ.Hc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(JJ) {
        var ZJ;
        return Number.isInteger(JJ) && JJ >= 0 && JJ < this.len && 0 !== this.ids[JJ] && null !== (ZJ = this.facades[JJ]) && void 0 !== ZJ ? ZJ : null
      }
      xx() {
        return this.slot(this.selected)
      }
      playerItems() {
        const JJ = [];
        for (let ZJ = 0; ZJ < Math.min(CJ.Jd, this.len); ZJ++) JJ.push(this.slot(ZJ));
        return JJ
      }
      freeSlots() {
        let JJ = 0;
        for (let ZJ = 0; ZJ < Math.min(CJ.Jd - CJ.l, this.len); ZJ++) 0 === this.ids[ZJ] && JJ++;
        return JJ
      }
      amountOf(JJ) {
        let ZJ = 0;
        for (let eJ = 0; eJ < Math.min(CJ.Jd, this.len); eJ++) {
          const sJ = this.slot(eJ);
          var cJ;
          if ((null === sJ || void 0 === sJ ? void 0 : sJ.name) === JJ) ZJ += null !== (cJ = sJ.amount) && void 0 !== cJ ? cJ : 1
        }
        return ZJ
      }
      instance(JJ) {
        var ZJ;
        return null !== (ZJ = this.instances[JJ]) && void 0 !== ZJ ? ZJ : 0
      }
      watch(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      touch() {
        this.version++
      }
      flush(JJ) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const cJ of [...this.listeners]) try {
            cJ()
          } catch (ZJ) {
            JJ(ZJ)
          }
        }
      }
      chestOpened(JJ, ZJ, cJ) {
        this.Ts[0] = JJ, this.Ts[1] = ZJ, this.Ts[2] = cJ, this.version++
      }
      refresh() {
        const JJ = this.deps.api.apiView,
          ZJ = CJ.z.inventoryViewPtr(JJ, 0),
          cJ = CJ.z.inventoryVersion(JJ, 0),
          eJ = CJ.z.selectedSlot(JJ, 0);
        eJ !== this.selected && (this.selected = eJ, this.version++);
        const sJ = CJ.z.slotIcon(JJ, 0);
        if (sJ !== this.slotIconId && (this.slotIconId = sJ, this.iconChanged = !0), ZJ === this.viewPtr && cJ === this.viewVersion) return;
        this.viewPtr = ZJ, this.viewVersion = cJ;
        const nJ = this.deps.api.memoryData(ZJ, Ac, 4, "the inventory view"),
          WJ = nJ ? Math.min(nJ.getUint32(0, !0), CJ.Hc) : 0;
        WJ !== this.len && (this.len = WJ, this.version++);
        let PJ = 0;
        for (let xJ = 0; xJ < CJ.Hc; xJ++) {
          const JJ = CJ.Gc + xJ * CJ.Oc.BYTES,
            ZJ = null !== nJ && xJ < WJ ? CJ.Oc.item(nJ, JJ) : 0;
          if (0 === ZJ || null === nJ) {
            0 !== this.ids[xJ] && (this.ids[xJ] = 0, this.attrRead[xJ] = -1, this.instances[xJ]++, this.version++);
            continue
          }
          const cJ = CJ.Oc.amount(nJ, JJ),
            eJ = CJ.Oc.attrVersion(nJ, JJ);
          ZJ === this.ids[xJ] && cJ === this.amounts[xJ] || this.fill(xJ, ZJ, cJ), eJ !== this.attrRead[xJ] && (this.stale[PJ] = xJ, this.staleVersion[PJ] = eJ, PJ++)
        }
        PJ > 0 && this.fetchAttributes(PJ)
      }
      fill(JJ, ZJ, cJ) {
        const {
          tables: eJ
        } = this.deps, sJ = ZJ !== this.ids[JJ];
        let nJ = this.facades[JJ];
        nJ || (nJ = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[JJ] = nJ), sJ && (nJ.name = eJ.nameOfId(ZJ), nJ.typeObj = eJ.itemType(ZJ), nJ.attributes = {
          customAttributes: {}
        }, this.attrRead[JJ] = -1, this.instances[JJ]++), nJ.amount = 0 === cJ ? null : cJ, this.ids[JJ] = ZJ, this.amounts[JJ] = cJ, this.version++
      }
      fetchAttributes(JJ) {
        const {
          api: ZJ,
          onError: cJ
        } = this.deps, eJ = ZJ.memoryView(Uint16Array, ZJ.scratch(), JJ, "item_attributes_batch's slots");
        if (!eJ) return void this.markRead(JJ);
        eJ.set(this.stale.subarray(0, JJ));
        const sJ = ZJ.queries.itemAttributesBatch(JJ),
          nJ = 4294967295 === sJ ? null : ZJ.memoryData(ZJ.scratch(), sJ, 4, "item_attributes_batch's answer");
        if (!nJ) return void this.markRead(JJ);
        const WJ = new Uint8Array(nJ.buffer, nJ.byteOffset, sJ);
        for (let xJ = 0; xJ + 8 <= sJ;) {
          const JJ = nJ.getUint16(xJ, !0),
            ZJ = nJ.getUint32(xJ + 4, !0),
            eJ = WJ.subarray(xJ + 8, xJ + 8 + ZJ);
          xJ += 8 + (0, SJ.ye)(ZJ);
          const sJ = this.facades[JJ];
          if (sJ && 0 !== this.ids[JJ] && 0 !== ZJ) {
            try {
              sJ.attributes = JSON.parse(Ec.decode(eJ))
            } catch (PJ) {
              cJ(PJ)
            }
            this.version++
          }
        }
        this.markRead(JJ)
      }
      markRead(JJ) {
        for (let ZJ = 0; ZJ < JJ; ZJ++) this.attrRead[this.stale[ZJ]] = this.staleVersion[ZJ]
      }
      swap(JJ, ZJ) {
        return zc(JJ) && zc(ZJ) && this.settle(this.queries().invSwap(JJ, ZJ))
      }
      move(JJ, ZJ, cJ) {
        return zc(JJ) && zc(ZJ) && Qc(cJ) && this.settle(this.queries().invMove(JJ, ZJ, cJ))
      }
      quickMove(JJ, ZJ, cJ, eJ) {
        var sJ, nJ;
        if (!zc(JJ) || !zc(ZJ) || !zc(cJ) || null !== eJ && !Qc(eJ)) return null;
        const WJ = this.queries().invQuickMove(JJ, ZJ, cJ, null === eJ ? -1 : Math.min(eJ, bc)),
          PJ = WJ === CJ.Bd ? CJ.$b : null !== (sJ = null === (nJ = this.extras()) || void 0 === nJ ? void 0 : nJ[1]) && void 0 !== sJ ? sJ : CJ.$b;
        return this.settle(WJ), PJ === CJ.$b ? null : PJ
      }
      remove(JJ, ZJ, cJ) {
        return zc(JJ) && Qc(ZJ) && this.settle(this.queries().invRemove(JJ, ZJ, cJ ? 1 : 0))
      }
      selectSlot(JJ) {
        return zc(JJ) && this.settle(this.queries().selectSlot(JJ))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(JJ, ZJ, cJ) {
        if (!zc(JJ) || !Number.isInteger(ZJ)) return !1;
        const [eJ, sJ, nJ] = cJ;
        return this.settle(this.queries().invEnchant(JJ, ZJ, Math.floor(eJ), Math.floor(sJ), Math.floor(nJ)))
      }
      craft(JJ, ZJ, cJ) {
        let eJ;
        try {
          eJ = this.deps.tables.getItemId(JJ)
        } catch {
          return ac
        }
        if (!zc(ZJ) || null !== cJ && (Number.isNaN(cJ) || cJ < 0)) return ac;
        const sJ = null === cJ || cJ > bc ? -1 : Math.floor(cJ),
          nJ = this.queries().craft(eJ, ZJ, sJ);
        let WJ = ac;
        const PJ = nJ === CJ.Bd ? null : this.extras();
        if (PJ) {
          const [JJ, ZJ, cJ] = PJ;
          WJ = {
            vP: JJ,
            gh: ZJ === CJ.$b ? null : ZJ,
            amountAddedToSlot: cJ
          }
        }
        return this.settle(nJ), WJ
      }
      salvage(JJ, ZJ, cJ) {
        let eJ;
        try {
          eJ = this.deps.tables.getItemId(ZJ)
        } catch {
          return !1
        }
        return zc(JJ) && Number.isInteger(cJ) && this.settle(this.queries().salvage(JJ, eJ, Math.max(Math.min(cJ, bc), -bc)))
      }
      craftingView(JJ, ZJ, cJ) {
        var eJ;
        if (this.stopped) return null;
        const {
          api: sJ,
          onError: nJ
        } = this.deps, WJ = JJ ? Hc.encode(JJ) : null;
        if (null !== WJ) {
          if (WJ.length > 1024) return nJ(new Error(`The crafting station ${JJ}'s name is over 1024 bytes`)), null;
          const ZJ = sJ.memoryView(Uint8Array, sJ.scratch(), WJ.length, "crafting_view's station");
          if (!ZJ) return null;
          ZJ.set(WJ)
        }
        const PJ = zc(ZJ) && zc(cJ),
          xJ = sJ.queries.craftingView(null !== (eJ = null === WJ || void 0 === WJ ? void 0 : WJ.length) && void 0 !== eJ ? eJ : 0, PJ ? ZJ : 0, PJ ? cJ : 0);
        return xJ < CJ.xb.BYTES ? (sJ.reportCorruption(`crafting_view's answer of ${xJ} bytes`), null) : sJ.memoryData(sJ.scratch(), xJ, 1, "crafting_view's answer")
      }
      queries() {
        var JJ, ZJ;
        return !1 === (null === (JJ = (ZJ = this.deps).beforeOp) || void 0 === JJ ? void 0 : JJ.call(ZJ)) ? (this.stopped = !0, vc) : this.deps.api.queries
      }
      extras() {
        const {
          api: JJ
        } = this.deps;
        return JJ.memoryView(Uint32Array, JJ.scratch(), 3, "a sync query's extra words")
      }
      settle(JJ) {
        if (JJ === CJ.Ad)(0, sc.e)();
        else if (JJ !== CJ.Bd) {
          const ZJ = this.deps.cmd();
          ZJ && function(JJ, ZJ, cJ) {
            return (0, sc.e)(), (0, CJ.Eg)(JJ, ZJ, cJ)
          }(ZJ, 0, JJ) || this.deps.onError(new Error(`Sync op ${JJ}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), JJ !== CJ.Bd
      }
    }
    const Gc = 1 / .6,
      kc = [0, 1, 0],
      dc = [0, 0, 0],
      Mc = new Uint8Array(0),
      Yc = 1.2 * qZ.h.jp,
      uc = new TextEncoder,
      Oc = [0, 0, 0],
      Kc = [0, 0, 0],
      lc = new Map;

    function Nc(JJ) {
      let ZJ = lc.get(JJ);
      return ZJ || (lc.size >= 64 && lc.clear(), ZJ = uc.encode(`{"emitRate":${JJ}}`), lc.set(JJ, ZJ)), ZJ
    }

    function yc(JJ) {
      return Number.isFinite(JJ) && JJ > 0 ? JJ : 0
    }

    function Dc(JJ, ZJ) {
      for (let cJ = 0; cJ < 3; cJ++) {
        const eJ = Math.abs(ZJ[cJ]);
        Oc[cJ] = JJ[cJ] - eJ, Kc[cJ] = 2 * eJ
      }
      return Number.isFinite(Oc[0] + Oc[1] + Oc[2] + Kc[0] + Kc[1] + Kc[2])
    }

    function Bc(JJ, ZJ) {
      return "pos1" === JJ || "pos2" === JJ ? void 0 : ZJ
    }

    function rc(JJ, ZJ, cJ) {
      return JJ.length > CJ.Td.MaxOpts ? (cJ(new Error(`${ZJ}'s particle opts are over ${CJ.Td.MaxOpts} bytes of JSON`)), null) : JJ
    }
    const mc = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class fc {
      constructor(JJ) {
        this.deps = JJ, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(JJ, ZJ) {
        var cJ;
        const eJ = this.sink(),
          sJ = null !== (cJ = ZJ.half) && void 0 !== cJ ? cJ : dc;
        if (!eJ || this.live >= CJ.Td.MaxLiveKeys || this.nextKey > CJ.Td.MaxKey || !Dc(ZJ.pos, sJ)) return mc;
        const nJ = this.nextKey,
          WJ = rc(function(JJ) {
            var ZJ, cJ, eJ;
            const sJ = JSON.stringify({
              texture: "string" === typeof JJ.texture ? JJ.texture : "smokePuff",
              tS: JJ.tS,
              minLifeTime: JJ.minLifeTime,
              maxLifeTime: JJ.maxLifeTime,
              minSize: JJ.minSize,
              maxSize: JJ.maxSize,
              minEmitPower: JJ.minEmitPower,
              maxEmitPower: JJ.maxEmitPower,
              emitRate: yc(JJ.emitRate),
              gravity: null !== (ZJ = JJ.gravity) && void 0 !== ZJ ? ZJ : dc,
              dir1: null !== (cJ = JJ.dir1) && void 0 !== cJ ? cJ : kc,
              dir2: null !== (eJ = JJ.dir2) && void 0 !== eJ ? eJ : kc,
              colorGradients: JJ.colorGradients,
              blendMode: JJ.blendMode
            });
            return uc.encode(sJ)
          }(JJ), "createParticles", this.deps.onError);
        return WJ && (0, CJ.zf)(eJ, 0, nJ, 0, CJ.Td.PresetNone, 0, Oc, Kc, WJ) ? (this.nextKey++, this.live++, this.started = !0, new Xc(this, this.session, nJ, JJ, sJ)) : mc
      }
      playEffect(JJ) {
        const ZJ = this.sink(),
          {
            pos1: cJ,
            pos2: eJ
          } = JJ;
        if (!ZJ || !cJ || !eJ) return;
        for (let nJ = 0; nJ < 3; nJ++) Oc[nJ] = Math.min(cJ[nJ], eJ[nJ]), Kc[nJ] = Math.abs(eJ[nJ] - cJ[nJ]);
        if (!Number.isFinite(Oc[0] + Oc[1] + Oc[2] + Kc[0] + Kc[1] + Kc[2])) return;
        const sJ = rc(uc.encode(JSON.stringify(JJ, Bc)), "playParticleEffect", this.deps.onError);
        sJ && (0, CJ.uf)(ZJ, 0, 0, CJ.Td.PresetNone, CJ.Td.HasBox, 0, Oc, Kc, sJ)
      }
      burstPreset(JJ, ZJ, cJ) {
        const eJ = this.sink(),
          sJ = Math.min(Math.floor(cJ), CJ.Td.MaxBurst);
        if (!eJ || !Object.hasOwn(CJ.tc, JJ) || !(sJ > 0)) return;
        const nJ = Yc;
        for (let WJ = 0; WJ < 3; WJ++) Oc[WJ] = ZJ[WJ] - nJ / 2, Kc[WJ] = nJ;
        Number.isFinite(Oc[0] + Oc[1] + Oc[2]) && (0, CJ.uf)(eJ, 0, 0, CJ.tc[JJ], CJ.Td.HasBox, sJ, Oc, Kc, Mc)
      }
      sessionEnded() {
        this.session++;
        const JJ = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !JJ || (0, CJ.Df)(JJ, 0)
      }
      sinkFor(JJ) {
        return JJ === this.session ? this.deps.cmd() : null
      }
      stop(JJ, ZJ) {
        const cJ = this.sinkFor(JJ);
        cJ && (0, CJ.Gf)(cJ, 0, ZJ) && this.live--
      }
    }
    class Xc {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.owner = JJ, this.session = ZJ, this.key = cJ, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(sJ[0]), Math.abs(sJ[1]), Math.abs(sJ[2])], this.rate = yc(eJ.emitRate), this.emitted = this.rate > 0;
        const nJ = eJ.maxLifeTime * Gc * 1e3 + 250;
        this.stopDelayMs = nJ >= 0 ? Math.min(nJ, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(JJ, ZJ) {
        const cJ = this.sink();
        if (cJ) {
          if (ZJ)
            for (let JJ = 0; JJ < 3; JJ++) this.half[JJ] = Math.abs(ZJ[JJ]);
          Dc(JJ, this.half) && (0, CJ.Kf)(cJ, 0, this.key, CJ.Td.HasBox, Oc, Kc, Mc)
        }
      }
      setEmitRate(JJ) {
        const ZJ = this.sink(),
          cJ = yc(JJ);
        ZJ && cJ !== this.rate && (0, CJ.Kf)(ZJ, 0, this.key, 0, dc, dc, Nc(cJ)) && (this.rate = cJ, this.emitted ||= cJ > 0)
      }
      emit(JJ) {
        const ZJ = this.sink(),
          cJ = Math.min(Math.floor(JJ), CJ.Td.MaxBurst);
        ZJ && cJ > 0 && (0, CJ.uf)(ZJ, 0, this.key, CJ.Td.PresetNone, 0, cJ, dc, dc, Mc) && (this.emitted = !0)
      }
      emitPoints(JJ, ZJ, cJ) {
        const eJ = this.sink(),
          sJ = Math.min(Math.floor(cJ), CJ.Td.MaxPoints, Math.floor(ZJ.length / 4));
        if (!eJ || !(sJ > 0) || !Number.isFinite(JJ[0] + JJ[1] + JJ[2])) return;
        const nJ = new Uint8Array(ZJ.buffer, ZJ.byteOffset, sJ * CJ.Td.PointBytes);
        (0, CJ.xf)(eJ, 0, this.key, sJ, JJ, nJ) && (this.emitted = !0)
      }
      setDirections(JJ, ZJ) {
        const cJ = this.sink();
        if (!cJ || !Number.isFinite(JJ[0] + JJ[1] + JJ[2] + ZJ[0] + ZJ[1] + ZJ[2])) return;
        const eJ = uc.encode(JSON.stringify({
          dir1: [JJ[0], JJ[1], JJ[2]],
          dir2: [ZJ[0], ZJ[1], ZJ[2]]
        }));
        (0, CJ.Kf)(cJ, 0, this.key, 0, dc, dc, eJ)
      }
      stop() {
        const JJ = this.sink();
        this.stopped = !0, JJ && (this.emitted ? (this.rate > 0 && (0, CJ.Kf)(JJ, 0, this.key, 0, dc, dc, Nc(0)), setTimeout((() => {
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
    const Uc = UZ.s,
      Tc = new TextDecoder;

    function oc(JJ, ZJ) {
      const {
        serverIds: cJ,
        kinds: eJ
      } = JJ;
      let sJ = 0;
      for (let nJ = 0; nJ < cJ.length; nJ++) {
        const JJ = cJ[nJ];
        if (JJ !== CJ.wd && !wJ(eJ[nJ])) {
          if (sJ === ZJ.length) {
            const JJ = new Int32Array(Math.max(64, 2 * sJ));
            JJ.set(ZJ), ZJ = JJ
          }
          ZJ[sJ++] = JJ
        }
      }
      return {
        ids: ZJ,
        count: sJ
      }
    }

    function Je(JJ, ZJ) {
      return JJ.length >= ZJ ? JJ : new Int32Array(Math.max(ZJ, 2 * JJ.length))
    }

    function Ze(JJ, ZJ, cJ, eJ) {
      for (let sJ = 0; sJ < cJ; sJ += 4096) {
        const nJ = Math.min(4096, cJ - sJ),
          WJ = JJ.memoryView(Int32Array, JJ.scratch(), nJ, "entity_info_batch's ids");
        if (!WJ) return !1;
        WJ.set(ZJ.subarray(sJ, sJ + nJ));
        const PJ = JJ.queries.entityInfoBatch(nJ),
          xJ = 4294967295 === PJ ? null : JJ.memoryData(JJ.scratch(), PJ, 4, "entity_info_batch's records");
        if (!xJ) return !1;
        for (let JJ = 0; JJ + CJ.hc.BYTES <= PJ;) {
          const ZJ = CJ.hc.len(xJ, JJ);
          eJ(CJ.hc.serverId(xJ, JJ), ce(xJ, JJ, ZJ)), JJ += CJ.hc.BYTES + (0, SJ.ye)(ZJ)
        }
      }
      return !0
    }

    function ce(JJ, ZJ, cJ) {
      var eJ, sJ, nJ;
      const WJ = CJ.hc.kind(JJ, ZJ),
        PJ = 0 === WJ ? null : LJ(WJ);
      if (null === PJ) return null;
      const xJ = CJ.hc.variation(JJ, ZJ),
        FJ = CJ.hc.pose(JJ, ZJ),
        iJ = CJ.hc.meta(JJ, ZJ),
        hJ = CJ.hc.mesh(JJ, ZJ),
        SJ = 0 !== (CJ.hc.flags(JJ, ZJ) & CJ.gc.HasOpts),
        RJ = Uc[PJ];
      return Object.freeze({
        type: PJ,
        variation: xJ === CJ.zd ? void 0 : null !== (eJ = null !== (sJ = null === RJ || void 0 === RJ ? void 0 : RJ[xJ]) && void 0 !== sJ ? sJ : null === RJ || void 0 === RJ ? void 0 : RJ[0]) && void 0 !== eJ ? eJ : "default",
        pose: FJ === CJ.Cc ? void 0 : null !== (nJ = CJ.Vb[FJ]) && void 0 !== nJ ? nJ : CJ.Vb[0],
        metaInfo: iJ === CJ.Cc ? void 0 : CJ.nd[iJ],
        meshKind: hJ === CJ.Cc ? void 0 : CJ.ld[hJ],
        meshOpts: SJ ? Tc.decode(new Uint8Array(JJ.buffer, JJ.byteOffset + ZJ + CJ.hc.BYTES, cJ)) : void 0
      })
    }
    const ee = 1,
      se = 2;
    class ne {
      constructor(JJ) {
        this.deps = JJ, this.wanted = 0, this.xx = !1, this.refused = !1
      }
      get on() {
        return this.xx
      }
      want(JJ, ZJ) {
        this.wanted = ZJ ? this.wanted | JJ : this.wanted & ~JJ;
        const cJ = 0 !== this.wanted;
        if (cJ === this.xx) return;
        const eJ = this.deps.cmd();
        null !== eJ ? (0, CJ.Mg)(eJ, 0, cJ ? 1 : 0) ? (this.xx = cJ, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.xx = !1
      }
    }
    class We {
      constructor(JJ) {
        this.deps = JJ, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(JJ) {
        var ZJ;
        return this.complete || this.fill(), null !== (ZJ = this.entries.get("string" === typeof JJ ? JJ : String(JJ))) && void 0 !== ZJ ? ZJ : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(JJ) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const JJ = new Int32Array(2 * this.pending.length);
            JJ.set(this.pending), this.pending = JJ
          }
          this.pending[this.pendingCount++] = JJ
        }
      }
      removed(JJ) {
        this.entries.size > 0 && this.entries.delete(String(JJ))
      }
      refresh() {
        const JJ = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (JJ > 0 && this.complete) {
          const {
            api: ZJ
          } = this.deps;
          let cJ = 0;
          const eJ = this.ids = Je(this.ids, JJ);
          for (let sJ = 0; sJ < JJ; sJ++) {
            const JJ = this.pending[sJ],
              nJ = ZJ.indexById.get(JJ);
            void 0 === nJ || wJ(ZJ.kinds[nJ]) ? this.entries.delete(String(JJ)) : eJ[cJ++] = JJ
          }
          cJ > 0 && !this.batch(eJ, cJ) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(ee, !1)
      }
      fill() {
        const {
          api: JJ
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: JJ
          } = this.deps, ZJ = JJ.on;
          JJ.want(ee, !0), !ZJ && JJ.on && (this.refill = this.midFrame)
        }
        const {
          ids: ZJ,
          count: cJ
        } = oc(JJ, this.ids);
        this.ids = ZJ, cJ > 0 && !this.batch(ZJ, cJ) && (this.refill = !0)
      }
      batch(JJ, ZJ) {
        return Ze(this.deps.api, JJ, ZJ, ((JJ, ZJ) => {
          null === ZJ ? this.entries.delete(String(JJ)) : this.entries.set(String(JJ), ZJ)
        }))
      }
    }
    var Pe = cJ(5685);

    function xe(JJ) {
      if ("message" !== JJ.type || JJ.HW !== Pe.yc.NewClientOptions || JJ.payloadKind !== SJ.mc.Msgpack) return null;
      const ZJ = (0, OJ.e)(JJ.payload);
      if (null === ZJ || "object" !== typeof ZJ || Array.isArray(ZJ)) throw new Error("NewClientOptions whose body isn't an object of options");
      return ZJ
    }
    var Fe = cJ(1266),
      ie = cJ(38207);

    function he(JJ, ZJ, cJ, eJ, sJ, nJ, PJ) {
      var xJ, FJ, iJ;
      switch (JJ) {
        case CJ.pe.ToggleMenu: {
          const JJ = CJ.V[ZJ];
          WJ.j.ph("toggleMenu", void 0 === JJ ? "inventory" : `inventory|${JJ}`);
          break
        }
        case CJ.pe.EditBoard:
          WJ.j.ph("EditBoard", {
            pos: 0 === ZJ ? null : cJ
          });
          break;
        case CJ.pe.EditCodeBlock:
        case CJ.pe.ViewCodeBlock:
          WJ.j.ph("EditCodeBlock", {
            pos: cJ,
            canChangePos: JJ === CJ.pe.EditCodeBlock
          });
          break;
        case CJ.pe.EditCustomLobbyBlock:
          WJ.j.ph("EditCustomLobbyBlock", {
            pos: cJ
          });
          break;
        case CJ.pe.OpenIronChest:
          WJ.j.ph("OpenIronChest", {
            pos: cJ
          });
          break;
        case CJ.pe.EditNameTag:
          WJ.j.ph("EditNameTag", null !== (xJ = null === (FJ = sJ.xx()) || void 0 === FJ || null === (iJ = FJ.attributes.customAttributes) || void 0 === iJ ? void 0 : iJ.text) && void 0 !== xJ ? xJ : "");
          break;
        case CJ.pe.EditBook: {
          var hJ, SJ, tJ;
          const JJ = null === (hJ = sJ.xx()) || void 0 === hJ ? void 0 : hJ.attributes;
          WJ.j.ph("EditBook", {
            pages: (0, Fe.L)(null === JJ || void 0 === JJ || null === (SJ = JJ.customAttributes) || void 0 === SJ ? void 0 : SJ.pages),
            title: null !== (tJ = null === JJ || void 0 === JJ ? void 0 : JJ.customDisplayName) && void 0 !== tJ ? tJ : "Title",
            isPublished: !(null === JJ || void 0 === JJ || !JJ.customDescription)
          });
          break
        }
        case CJ.pe.CantChangeBlock:
          ! function(JJ, ZJ) {
            const cJ = ZJ.getClientOption("cantChangeError"),
              eJ = ZJ.getClientOption(JJ ? "cantBuildError" : "cantBreakError"),
              sJ = JJ ? cJ : eJ;
            (ZJ.getClientOption("canChange") || sJ || "You cannot modify this block" !== cJ) && WJ.j.ph("showBottomMessage", {
              message: eJ || cJ,
              type: "Error"
            })
          }(1 === ZJ, nJ);
          break;
        case CJ.pe.MiddleBarStart:
          WJ.j.ph("middleScreenBarInitiate", {
            duration: eJ,
            Hn: 1 === cJ[0],
            horizBarRemOffset: ZJ
          });
          break;
        case CJ.pe.MiddleBarStop:
          WJ.j.ph("middleScreenBarRemove");
          break;
        case CJ.pe.Hitmarker:
          WJ.j.ph("localGunHitmarker", {
            vZ: 1 === ZJ
          });
          break;
        case CJ.pe.ShotsLeft:
          WJ.j.ph("localPlayerNewShotsLeft", eJ);
          break;
        case CJ.pe.AimingOverlay:
          WJ.j.ph("aimingOverlay", 3 === (3 & ZJ) ? "sniper" : "none");
          break;
        case CJ.pe.BottomMessage:
          WJ.j.ph("showBottomMessage", JSON.parse(PJ()));
          break;
        case CJ.pe.Crosshair:
          sJ.inaccuracy = (0, KJ.e)(eJ), (0, ie.d)().crosshairAccuracy(sJ.inaccuracy);
          break;
        case CJ.pe.ChargeStage:
          break;
        case CJ.pe.EmoteWheelClose:
          WJ.j.ph("requestEmoteWheelClose");
          break;
        case CJ.pe.BlockMined:
          WJ.j.ph("localBlockMined");
          break;
        default:
          throw new RJ.b(`UiEvent of no kind: what ${JJ}`)
      }
    }
    var Se = cJ(39483),
      Re = cJ(35470),
      Ce = cJ(2129),
      te = cJ(38285),
      ge = cJ(35483),
      pe = cJ(5671);
    const qe = 10,
      je = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Ie = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      we = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function Le(JJ, ZJ) {
      let cJ, eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const nJ = () => (cJ = (0, Ce.n)(cJ, ZJ()), cJ);
      return {
        current: nJ,
        watch(ZJ) {
          const cJ = () => {
              ZJ(nJ())
            },
            WJ = [JJ.watch(cJ)];
          return null !== eJ && WJ.push((0, Ce.r)((JJ => {
            JJ.some(eJ) && cJ()
          }))), null !== sJ && WJ.push(sJ(cJ)), () => {
            for (const JJ of WJ) JJ()
          }
        }
      }
    }

    function Ae(JJ) {
      return JJ && {
        name: JJ.name,
        amount: JJ.amount,
        attributes: JJ.attributes
      }
    }
    const be = new WeakMap;

    function Ee(JJ) {
      let ZJ = be.get(JJ);
      return void 0 === ZJ && (ZJ = (0, ge.creativeItemIds)().map((ZJ => ({
        name: JJ.nameOfId(ZJ),
        amount: JJ.isStackableId(ZJ) ? 1 : null,
        attributes: (0, Se.b)("Gun" === (0, ge.itemTypeOf)(ZJ) ? {
          type: "Gun",
          clipSize: (0, ge.clipSizeOf)(ZJ)
        } : void 0)
      }))), be.set(JJ, ZJ)), ZJ
    }

    function He(JJ, ZJ, cJ, eJ) {
      const sJ = ZJ => (JJ.flush(eJ), ZJ),
        nJ = cJ => {
          var eJ, sJ, nJ, WJ, PJ, xJ, FJ;
          const iJ = JJ.slot(cJ);
          if (!iJ) return null;
          const {
            rootName: hJ,
            metaStr: SJ
          } = ZJ.getMetaInfo(iJ.name);
          return {
            name: iJ.name,
            amount: iJ.amount,
            attributes: iJ.attributes,
            instance: JJ.instance(cJ),
            displayName: null !== (eJ = iJ.attributes.customDisplayName) && void 0 !== eJ ? eJ : ZJ.getDisplayName(hJ),
            requiresAmmo: "RequiresAmmo" === SJ,
            clipSize: null !== (sJ = null !== (nJ = null === (WJ = iJ.attributes.customAttributes) || void 0 === WJ || null === (PJ = WJ.gunStats) || void 0 === PJ ? void 0 : PJ.clipSize) && void 0 !== nJ ? nJ : null === (xJ = ZJ.getGunStats(hJ)) || void 0 === xJ ? void 0 : xJ.clipSize) && void 0 !== sJ ? sJ : null === (FJ = iJ.typeObj) || void 0 === FJ ? void 0 : FJ.clipSize
          }
        },
        PJ = function(JJ, ZJ) {
          let cJ = null,
            eJ = {
              focus: null,
              recipes: [],
              detail: null
            },
            sJ = -1;
          const nJ = new Set;
          return {
            read() {
              var nJ, WJ;
              if (null === cJ) return null !== eJ.focus && (eJ = {
                ...eJ,
                focus: null
              }), eJ;
              if (eJ.focus === cJ && sJ === JJ.changes) return eJ;
              if (sJ = JJ.changes, 0 === JJ.length) return eJ = {
                focus: cJ,
                recipes: [],
                detail: null
              }, eJ;
              let PJ = 0;
              if (null !== cJ.recipe) try {
                PJ = ZJ.getItemId(cJ.recipe.name)
              } catch {}
              const xJ = JJ.craftingView(cJ.station, PJ, null !== (nJ = null === (WJ = cJ.recipe) || void 0 === WJ ? void 0 : WJ.aP) && void 0 !== nJ ? nJ : 0);
              return eJ = null === xJ ? {
                focus: cJ,
                recipes: [],
                detail: null
              } : function(JJ, ZJ, cJ) {
                let eJ = CJ.xb.BYTES;
                const sJ = [];
                for (let iJ = CJ.xb.recipes(JJ, 0); iJ > 0; iJ--) {
                  const cJ = CJ.rb.flags(JJ, eJ),
                    nJ = {
                      name: ZJ.nameOfId(CJ.rb.item(JJ, eJ)),
                      aP: CJ.rb.recipe(JJ, eJ),
                      requires: [],
                      produces: CJ.rb.produces(JJ, eJ),
                      haveIngredients: 0 !== (cJ & CJ.qb.HaveIngredients),
                      listed: 0 !== (cJ & CJ.qb.Listed)
                    };
                  let WJ = CJ.rb.requires(JJ, eJ);
                  for (eJ += CJ.rb.BYTES; WJ > 0; WJ--) {
                    const cJ = CJ.tb.items(JJ, eJ);
                    nJ.requires.push({
                      items: ze(JJ, eJ + CJ.tb.BYTES, cJ, ZJ),
                      amt: CJ.tb.amount(JJ, eJ)
                    }), eJ += CJ.tb.BYTES + 2 * cJ
                  }
                  sJ.push(nJ)
                }
                const nJ = CJ.xb.flags(JJ, 0);
                if (null === cJ.recipe || 0 === (nJ & CJ.wb.Detail)) return {
                  focus: cJ,
                  recipes: sJ,
                  detail: null
                };
                const WJ = {},
                  PJ = {};
                for (let iJ = CJ.xb.ingredients(JJ, 0); iJ > 0; iJ--) {
                  const cJ = CJ.ob.item(JJ, eJ),
                    sJ = CJ.ob.from(JJ, eJ),
                    nJ = CJ.ob.amount(JJ, eJ);
                  eJ += CJ.ob.BYTES;
                  const xJ = sJ === CJ.R ? null : ze(JJ, eJ, sJ, ZJ);
                  if (null !== xJ && (eJ += 2 * sJ), 0 === cJ) continue;
                  const FJ = ZJ.nameOfId(cJ);
                  WJ[FJ] = nJ, null !== xJ && (PJ[FJ] = xJ)
                }
                const {
                  name: xJ,
                  aP: FJ
                } = cJ.recipe;
                return {
                  focus: cJ,
                  recipes: sJ,
                  detail: {
                    name: xJ,
                    aP: FJ,
                    craftAllTimes: CJ.xb.craftAllTimes(JJ, 0),
                    roomForOne: 0 !== (nJ & CJ.wb.RoomForOne),
                    resultStackable: Boolean(ZJ.getItemStat(xJ, "stackable")),
                    amounts: WJ,
                    ingredientsCraftedFrom: PJ
                  }
                }
              }(xJ, ZJ, cJ), eJ
            },
            setFocus(JJ) {
              cJ = JJ;
              for (const ZJ of [...nJ]) ZJ()
            },
            watchFocus: JJ => (nJ.add(JJ), () => {
              nJ.delete(JJ)
            })
          }
        }(JJ, ZJ);
      return {
        states: {
          inventory: Le(JJ, (() => {
            const cJ = JJ.length;
            if (0 === cJ) return je;
            const eJ = [];
            for (let ZJ = 0; ZJ < CJ.Jd; ZJ++) eJ.push(Ae(JJ.slot(ZJ)));
            const sJ = JJ.slotIcon,
              nJ = eJ[JJ.selectedSlot];
            0 !== sJ && nJ && (eJ[JJ.selectedSlot] = {
              ...nJ,
              icon: ZJ.nameOfId(sJ)
            });
            const WJ = !0 === ZJ.getClientOption("creative");
            let PJ = [],
              xJ = null;
            if (cJ > CJ.Jd) {
              for (let ZJ = CJ.Jd; ZJ < cJ; ZJ++) PJ.push(Ae(JJ.slot(ZJ)));
              xJ = {
                type: null,
                pos: [...JJ.Ts],
                numSlots: cJ - CJ.Jd,
                ironChest: null
              }
            } else WJ && (PJ = Ee(ZJ));
            return {
              player: eJ,
              chestOrCreative: PJ,
              chest: xJ,
              creative: WJ,
              selectedSlot: JJ.selectedSlot,
              freeSlots: JJ.freeSlots()
            }
          }), (0, Ce.i)("creative")),
          hotbar: Le(JJ, (() => {
            if (0 === JJ.length) return Ie;
            const ZJ = [];
            for (let JJ = 0; JJ < qe; JJ++) ZJ.push(nJ(JJ));
            return {
              items: ZJ,
              ammo: JJ.amountOf("Ammo"),
              selectedSlot: JJ.selectedSlot
            }
          }), (0, Ce.g)("DisplayName", "GunStats")),
          crafting: Le(JJ, PJ.read, null, PJ.watchFocus),
          heldItemAim: Le(JJ, (() => {
            var ZJ;
            if (!cJ()) return we;
            const eJ = null === (ZJ = JJ.xx()) || void 0 === ZJ ? void 0 : ZJ.typeObj,
              sJ = "Gun" === (null === eJ || void 0 === eJ ? void 0 : eJ.type);
            return {
              gun: sJ,
              aimable: sJ || !0 === (null === eJ || void 0 === eJ ? void 0 : eJ.showsAimingUi),
              chargeName: "Chargeable" === (null === eJ || void 0 === eJ ? void 0 : eJ.type) ? eJ.name : null
            }
          }), null, (JJ => function(JJ, ZJ) {
            let cJ = JJ();
            return (0, pe.y)((() => {
              const eJ = JJ();
              eJ !== cJ && (cJ = eJ, ZJ(eJ))
            }))
          }(cJ, JJ)))
        },
        events: {
          hotbarSlotRequested: (0, Ce.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Ce.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, Ce.c)("numkeyPressed"),
          inventoryDropRequested: (0, Ce.c)("DropInvenItem"),
          chestToggled: (0, Ce.c)("chestToggleFromServer"),
          chestRefreshed: (0, Ce.c)("chestRefreshedFromServer", ve),
          inventorySynced: (0, Ce.c)("syncedInvenFromServer", ve),
          enchantingTableOpened: (0, Ce.c)("enchantingTable", (JJ => {
            let {
              position: cJ,
              IP: eJ
            } = JJ;
            return {
              position: [...cJ],
              blockName: ZJ.getMetaInfo(eJ).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(ZJ) {
            JJ.selectSlot(ZJ), JJ.flush(eJ)
          },
          removeInventoryItem(ZJ) {
            let {
              slot: cJ,
              amount: eJ,
              drop: nJ
            } = ZJ;
            return sJ(JJ.remove(cJ, eJ, nJ))
          },
          swapInventorySlots(ZJ) {
            let {
              a: cJ,
              b: eJ
            } = ZJ;
            return sJ(JJ.swap(cJ, eJ))
          },
          moveInventoryItem(ZJ) {
            let {
              from: cJ,
              to: eJ,
              amount: nJ
            } = ZJ;
            return sJ(JJ.move(cJ, eJ, nJ))
          },
          quickMoveInventoryItem(ZJ) {
            let {
              slot: cJ,
              start: eJ,
              end: nJ,
              amount: WJ
            } = ZJ;
            return sJ(JJ.quickMove(cJ, eJ, nJ, WJ))
          },
          closeChest() {
            JJ.closeChest(), JJ.flush(eJ), WJ.j.ph("chestClosedByPlayer")
          },
          focusCrafting(JJ) {
            PJ.setFocus(JJ)
          },
          craftRecipe(ZJ) {
            let {
              name: cJ,
              aP: eJ,
              times: nJ
            } = ZJ;
            return sJ(JJ.craft(cJ, eJ, nJ))
          },
          salvageItem(ZJ) {
            let {
              slot: cJ,
              name: eJ,
              amount: nJ
            } = ZJ;
            return sJ(JJ.salvage(cJ, eJ, nJ))
          },
          enchantItem(ZJ) {
            let {
              slot: cJ,
              level: eJ,
              tablePos: sJ
            } = ZJ;
            JJ.enchant(cJ, eJ, sJ)
          }
        },
        queries: {
          enchantingOffer(cJ) {
            let {
              slot: eJ,
              blockName: sJ
            } = cJ;
            return function(JJ, ZJ, cJ, eJ) {
              const sJ = JJ.slot(cJ);
              if (!sJ || !ZJ.getClientOption("canCraft") || !(0, Re.r)(eJ) || (0, Re.p)(sJ.attributes)) return ae;
              const nJ = (0, ge.enchantmentPerksOf)(ZJ.getItemId(sJ.name));
              if (0 === nJ.length) return ae;
              const WJ = [];
              for (let PJ = 0; PJ < te.g; PJ++) {
                const {
                  commonProb: JJ,
                  uncommonProb: ZJ,
                  rareProb: cJ,
                  epicProb: sJ,
                  legendaryProb: nJ,
                  level: xJ
                } = (0, Re.g)(eJ, PJ);
                WJ.push({
                  level: xJ,
                  odds: [JJ, ZJ, cJ, sJ, nJ].map((JJ => 100 * JJ))
                })
              }
              return {
                perks: [...nJ],
                options: WJ
              }
            }(JJ, ZJ, eJ, sJ)
          }
        }
      }
    }
    const ae = Object.freeze({
      perks: [],
      options: []
    });

    function ve() {
      return null
    }

    function ze(JJ, ZJ, cJ, eJ) {
      const sJ = [];
      for (let nJ = 0; nJ < cJ; nJ++) {
        const cJ = JJ.getUint16(ZJ + 2 * nJ, !0);
        0 !== cJ && sJ.push(eJ.nameOfId(cJ))
      }
      return sJ
    }
    class Qe {
      constructor(JJ) {
        this.api = JJ, this.positions = new Map, this.targeted = {
          J9: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          kg: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(JJ) {
        let ZJ = this.positions.get(JJ);
        return ZJ || (this.api.checkValid(JJ) || this.api.isLocal(JJ) ? (ZJ = [NaN, NaN, NaN], this.api.readPosition(JJ, ZJ), this.positions.set(JJ, ZJ), ZJ) : null)
      }
      PZJ() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [ZJ, cJ] of this.positions) this.api.readPosition(ZJ, cJ) || this.api.checkValid(ZJ) || this.api.isLocal(ZJ) || this.positions.delete(ZJ);
        const JJ = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (CJ.z.playerFlags(JJ, 0) & CJ.Vd.Breaking) && CJ.z.breakingProgress(JJ, 0) >= 0, this.isBreaking)
          for (let ZJ = 0; ZJ < 3; ZJ++) this.breaking[ZJ] = CJ.z.breakingPos(JJ, 0, ZJ)
      }
      refreshTarget() {
        const JJ = this.api.apiView,
          ZJ = CJ.z.targetBlockId(JJ, 0);
        if (this.hasTarget = ZJ !== CJ.xd, this.hasTarget) {
          const cJ = this.targeted;
          cJ.J9 = ZJ;
          for (let ZJ = 0; ZJ < 3; ZJ++) cJ.position[ZJ] = CJ.z.targetBlock(JJ, 0, ZJ), cJ.normal[ZJ] = CJ.z.targetNormal(JJ, 0, ZJ), cJ.kg[ZJ] = CJ.z.targetAdjacent(JJ, 0, ZJ)
        }
      }
      despawned(JJ) {
        const ZJ = this.positions.get(JJ);
        ZJ && !this.api.isLocal(JJ) && (ZJ.fill(NaN), this.positions.delete(JJ))
      }
    }
    var Ve = cJ(42614),
      Ge = cJ(42596),
      ke = cJ(37858),
      de = cJ(37955);
    const Me = 1,
      Ye = 2;
    class ue {
      constructor() {
        this.game = new de.e, this.client = new de.e, this.xx = 0, this.movesFly = null
      }
      setGame(JJ) {
        if (null === JJ || "object" !== typeof JJ) return !1;
        const {
          key: ZJ,
          value: cJ
        } = JJ;
        return "string" === typeof ZJ && (this.game.setBooleanType(ZJ, Boolean(cJ)), !0)
      }
      setClient(JJ, ZJ) {
        this.client.setBooleanType(JJ, ZJ)
      }
      clearGame() {
        this.game = new de.e, this.movesFly = null
      }
      setMovesFly(JJ) {
        this.movesFly = JJ
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? Me : 0) | (this.client._getTotalBooleanVal() ? Ye : 0)
      }
      write(JJ) {
        const ZJ = this.perms(),
          {
            movesFly: cJ
          } = this;
        if (ZJ === this.xx && null === cJ) return !0;
        let eJ = CJ.jc.Keep;
        return null !== cJ && (eJ = cJ ? CJ.jc.On : CJ.jc.Off), !(!JJ || !(0, CJ.Me)(JJ, 0, eJ, ZJ, cJ ? 1 : 0)) && (this.xx = ZJ, this.movesFly = null, !0)
      }
    }
    class Oe {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = JJ, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: PJ.e,
          get y() {
            return ZJ()
          }
        }
      }
      get hasView() {
        const JJ = this.api.apiView,
          ZJ = CJ.z.viewProj;
        return 0 !== ZJ(JJ, 0, 3) || 0 !== ZJ(JJ, 0, 7) || 0 !== ZJ(JJ, 0, 11) || 0 !== ZJ(JJ, 0, 15)
      }
      get cameraPosition() {
        const JJ = this.api.apiView,
          {
            eye: ZJ
          } = this;
        for (let cJ = 0; cJ < 3; cJ++) ZJ[cJ] = CJ.z.eye(JJ, 0, cJ);
        return ZJ
      }
      get cameraDirection() {
        const JJ = this.api.apiView,
          ZJ = CJ.z.viewProj,
          cJ = ZJ(JJ, 0, 3),
          eJ = ZJ(JJ, 0, 7),
          sJ = ZJ(JJ, 0, 11),
          nJ = Math.hypot(cJ, eJ, sJ),
          {
            forward: WJ
          } = this;
        return nJ > 0 && (WJ[0] = cJ / nJ, WJ[1] = eJ / nJ, WJ[2] = sJ / nJ), WJ
      }
      get cameraHeading() {
        return CJ.z.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return CJ.z.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return CJ.z.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return CJ.z.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(JJ) {
        this.clip(JJ);
        const {
          clipX: ZJ,
          clipY: cJ,
          clipW: eJ
        } = this;
        if (eJ > 0) {
          const JJ = ZJ / eJ * 50,
            sJ = -cJ / eJ * 50;
          return Math.abs(JJ) <= this.screenBandPct.x && Math.abs(sJ) <= this.screenBandPct.y ? {
            x: 50 + JJ,
            y: 50 + sJ
          } : this.clampToBand(JJ, sJ)
        }
        const sJ = this.cameraPosition,
          nJ = Math.hypot(JJ[0] - sJ[0], JJ[1] - sJ[1], JJ[2] - sJ[2]),
          WJ = this.api.apiView,
          PJ = CJ.z.viewProj,
          xJ = nJ > 0 ? ZJ / nJ : 0,
          FJ = nJ > 0 ? -cJ / nJ : 0,
          iJ = Math.hypot(PJ(WJ, 0, 1), PJ(WJ, 0, 5), PJ(WJ, 0, 9)),
          hJ = xJ / Math.hypot(PJ(WJ, 0, 0), PJ(WJ, 0, 4), PJ(WJ, 0, 8)),
          SJ = FJ / iJ,
          RJ = !(Math.abs(hJ) >= .001 || Math.abs(SJ) >= .001);
        return this.clampToBand(xJ, RJ ? -(iJ || 1) : FJ)
      }
      projectDirectionToScreenPos(JJ) {
        if (!this.hasView) return;
        const ZJ = this.cameraPosition,
          cJ = this.along;
        for (let eJ = 0; eJ < 3; eJ++) cJ[eJ] = ZJ[eJ] + 10 * JJ[eJ];
        return this.projectWorldPosToScreenPos(cJ)
      }
      projectWorldPosToViewport(JJ) {
        this.clip(JJ);
        const {
          clipX: ZJ,
          clipY: cJ,
          clipW: eJ
        } = this;
        return eJ > 0 ? {
          x: 50 + ZJ / eJ * 50,
          y: 50 - cJ / eJ * 50
        } : null
      }
      clip(JJ) {
        const ZJ = this.api.apiView,
          cJ = JJ[0] - CJ.z.origin(ZJ, 0, 0),
          eJ = JJ[1] - CJ.z.origin(ZJ, 0, 1),
          sJ = JJ[2] - CJ.z.origin(ZJ, 0, 2),
          nJ = CJ.z.viewProj;
        this.clipX = nJ(ZJ, 0, 0) * cJ + nJ(ZJ, 0, 4) * eJ + nJ(ZJ, 0, 8) * sJ + nJ(ZJ, 0, 12), this.clipY = nJ(ZJ, 0, 1) * cJ + nJ(ZJ, 0, 5) * eJ + nJ(ZJ, 0, 9) * sJ + nJ(ZJ, 0, 13), this.clipW = nJ(ZJ, 0, 3) * cJ + nJ(ZJ, 0, 7) * eJ + nJ(ZJ, 0, 11) * sJ + nJ(ZJ, 0, 15)
      }
      clampToBand(JJ, ZJ) {
        return (0, PJ.g)(JJ, ZJ, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Ke = cJ(5692);
    const le = new TextEncoder,
      Ne = new Uint8Array(CJ.ab * CJ.Z);
    class ye {
      constructor() {
        this.buttons = [], this.xx = !0
      }
      set(JJ) {
        this.buttons = JJ, this.xx = !1
      }
      attached() {
        this.xx = 0 === this.buttons.length
      }
      write(JJ) {
        if (this.xx) return;
        const ZJ = new Uint8Array(CJ.ab),
          cJ = new Uint8Array(CJ.ab);
        let eJ = 0,
          sJ = 0;
        for (const {
            id: nJ,
            keycode: WJ
          }
          of this.buttons) {
          if (eJ === CJ.ab) break;
          const {
            read: JJ,
            written: PJ
          } = le.encodeInto(nJ, Ne.subarray(sJ, sJ + CJ.Z));
          if (JJ < nJ.length) continue;
          const xJ = Ke.k[WJ];
          ZJ[eJ] = "number" === typeof xJ ? xJ : 0, cJ[eJ] = PJ, eJ++, sJ += PJ
        }
        this.xx = (0, CJ.ze)(JJ, 0, eJ, ZJ, cJ, Ne.subarray(0, sJ))
      }
    }

    function De(JJ, ZJ, cJ) {
      const eJ = le.encode(ZJ);
      return eJ.length <= CJ.Z && function(JJ, ZJ, cJ, eJ) {
        return (0, sc.e)(), (0, CJ.Of)(JJ, ZJ, cJ, eJ)
      }(JJ, 0, cJ ? 1 : 0, eJ)
    }
    var Be = cJ(40858);
    const re = new TextDecoder,
      me = new TextEncoder,
      fe = new Uint8Array(0),
      Xe = [0, 0, 0],
      Ue = {
        off: CJ.Wd.Off,
        key: CJ.Wd.Key,
        touch: CJ.Wd.Touch
      };
    class Te {
      constructor(JJ) {
        var ZJ;
        this.options = JJ, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new ye, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = HJ.o.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new ue, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Eh = JJ => {
          if ((0, RJ.h)(JJ)) throw JJ;
          this.onError(JJ)
        }, this.api = JJ.api, this.tables = JJ.tables, this.onError = null !== (ZJ = JJ.onError) && void 0 !== ZJ ? ZJ : JJ => {
          console.error("Error in client game callback", JJ)
        }, this.renderFrame = new Oe(this.api, JJ.screenBandY), this.live = new Qe(this.api), this.chunks = new iZ(this.api.memory, (() => this.api.apiView)), this.items = new Vc({
          api: this.api,
          tables: JJ.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: JJ.beforeOp
        });
        const cJ = () => this.stopped() ? null : this.cmd,
          eJ = () => this.sessionLive;
        this.entityInfoWatch = new ne({
          cmd: cJ,
          onError: this.onError
        }), this.entityInfo = new We({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: eJ
        }), this.particles = new fc({
          cmd: cJ,
          isSessionLive: eJ,
          onError: this.onError
        }), this.clientApi = new Lc({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: JJ.tables,
          cmd: cJ,
          sendCmd: () => this.sendCmd(),
          isSessionLive: eJ,
          beforeWrite: () => {
            var ZJ;
            if (this.stopped()) return !1;
            const cJ = this.generation;
            return !1 !== (null === (ZJ = JJ.beforeWrite) || void 0 === ZJ ? void 0 : ZJ.call(JJ)) && cJ === this.generation
          },
          playerDbId: () => {
            const JJ = this.session;
            if (null === JJ) throw new Error("No game session has started, so the local player has no DB id");
            return JJ.playerDbId
          },
          playSound: JJ.playSound,
          preloadSounds: JJ.preloadSounds,
          setLocalOptions: JJ.setLocalOptions,
          hasPackModel: JJ.hasPackModel,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new mJ({
          api: this.api,
          reportError: ZJ => {
            var cJ;
            this.Eh(ZJ), null === (cJ = JJ.reportCameraFault) || void 0 === cJ || cJ.call(JJ, ZJ)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: JJ.cameraScreen,
          showFacing: JJ.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= He(this.items, this.tables, (() => this.localPlayerAlive()), this.Eh), this.itemSources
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
      clickCodeBlock(JJ) {
        const ZJ = this.sessionLive ? this.sendCmd() : null;
        return null !== ZJ && (cJ = ZJ, eJ = 0, sJ = JJ[0], nJ = JJ[1], WJ = JJ[2], (0, sc.e)(), (0, CJ.De)(cJ, eJ, sJ, nJ, WJ));
        var cJ, eJ, sJ, nJ, WJ
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(JJ) {
        const ZJ = this.liveCmd();
        return null === ZJ ? (this.pendingZoom = JJ, !1) : (this.pendingZoom = null, (0, CJ.Bg)(ZJ, 0, JJ, 1))
      }
      oV(JJ) {
        const ZJ = this.stopped() ? null : this.cmd;
        return null !== ZJ && (0, CJ.yg)(ZJ, 0, JJ ? 1 : 0)
      }
      respawn() {
        const JJ = this.sessionLive ? this.sendCmd() : null;
        return null !== JJ && (ZJ = JJ, cJ = 0, (0, sc.e)(), (0, CJ.ag)(ZJ, cJ));
        var ZJ, cJ
      }
      bindCustomButtonKeys(JJ) {
        this.customButtons.set(JJ)
      }
      pressCustomButton(JJ, ZJ) {
        const cJ = this.sessionLive ? this.sendCmd() : null;
        return null !== cJ && De(cJ, JJ, ZJ)
      }
      padMove(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = this.liveCmd();
        return null !== WJ && (0, CJ.qf)(WJ, 0, JJ, ZJ, cJ, eJ, sJ, nJ)
      }
      thirdPersonFor(JJ) {
        const ZJ = this.liveCmd();
        return null !== ZJ && (0, CJ.Ig)(ZJ, 0, null !== JJ && void 0 !== JJ ? JJ : 1 / 0)
      }
      send(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const eJ = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== eJ && nc(eJ, cJ ? SJ.Cd : 0, JJ, (0, OJ.i)(ZJ))
      }
      socketAttached(JJ) {
        this.openSocket = JJ, this.socketLeftSinceAttach = !1
      }
      socketDetached(JJ) {
        this.openSocket === JJ && (this.openSocket = 0)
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
      attach(JJ) {
        const ZJ = () => JJ.isStopped;
        this.stopped = ZJ, this.cmd = JJ.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const cJ = this.api.apiView;
        this.overflowGen = CJ.z.eventOverflowGen(cJ, 0), this.resyncOwed = 0 !== CJ.z.eventOverflowMask(cJ, 0), JJ.setGameHost(this), JJ.setEventWalker((JJ => {
          this.api.walk(JJ, this, ZJ)
        }))
      }
      watchPromptPick(JJ) {
        this.promptWatch = JJ, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : oe(CJ.z.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? CJ.Kc.None : CJ.z.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : CJ.z.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === JJ || JJ >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, JJ, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(JJ) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(JJ)
      }
      netEvent(JJ) {
        "connection" === JJ.type ? JJ.phase === SJ.y.Activated && JJ.conn !== this.activeConn && JJ.conn > this.closedThrough ? (this.endSession(), this.activeConn = JJ.conn, this.endGameGrants(), this.dropGameCamera()) : JJ.phase !== SJ.y.Left && JJ.phase !== SJ.y.Closed || JJ.conn !== this.activeConn ? JJ.phase === SJ.y.Resumed && 0 !== this.activeConn && JJ.conn > this.closedThrough && (this.activeConn = JJ.conn) : this.closeGame() : JJ.conn === this.activeConn && 0 !== JJ.conn && (JJ.HW === Ge.z ? this.gunHit(JJ.payload) : JJ.HW === Pe.yc.EditItemCraftingRecipes || JJ.HW === Ge.U ? this.items.touch() : (this.serverOptions(JJ), this.gameMessage(JJ)));
        const ZJ = this.options.onNetEvent;
        ZJ && this.guard((() => {
          ZJ(JJ)
        }))
      }
      serverOptions(JJ) {
        const ZJ = this.options.serverOptions,
          cJ = ZJ ? this.decoded(xe, JJ) : null;
        if (ZJ && cJ) {
          this.guard((() => {
            ZJ.applyNewClientOptions(cJ)
          }));
          const JJ = cJ.holdThirdPerson;
          void 0 !== JJ && (this.thirdPersonWanted = JJ, this.writeOwedThirdPerson())
        }
      }
      gameMessage(JJ) {
        let ZJ = null;
        try {
          ZJ = function(JJ) {
            if ("message" !== JJ.type || JJ.HW !== Pe.yc.GameCodeMessage || JJ.payloadKind !== SJ.mc.Msgpack) return null;
            const ZJ = (0, OJ.e)(JJ.payload);
            if (null === ZJ || "object" !== typeof ZJ || "string" !== typeof ZJ.messageType) throw new Error("GameCodeMessage without a messageType");
            return ZJ
          }(JJ)
        } catch (cJ) {
          this.sessionLive && this.onError(cJ)
        }
        if (ZJ) {
          const {
            messageType: JJ,
            data: cJ
          } = ZJ;
          if ((0, QJ.g)(JJ)) return void this.guard((() => {
            (0, QJ.d)(JJ, cJ)
          }));
          "freeCamPerms" === JJ && this.freeCam.setGame(cJ) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (ZJ => {
            ZJ.onReceivedMessageFromServer(JJ, cJ)
          }))
        }
      }
      decoded(JJ, ZJ) {
        try {
          return JJ(ZJ)
        } catch (cJ) {
          return this.onError(cJ), null
        }
      }
      setClientFreeCameraGrant(JJ, ZJ) {
        this.freeCam.setClient(JJ, ZJ), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(JJ) {
        this.freeCam.setMovesFly(JJ), this.writeFreeCam()
      }
      setBlockHighlight(JJ) {
        this.highlight = JJ, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const JJ = this.thirdPersonWanted;
        JJ !== this.thirdPersonHeld && this.thirdPersonFor(JJ ? void 0 : 0) && (this.thirdPersonHeld = JJ)
      }
      writeOwedHighlight() {
        const JJ = this.liveCmd();
        if (null === JJ || !this.highlightOwed) return;
        const ZJ = this.highlight;
        this.highlightOwed = null === ZJ ? !(0, CJ.Xe)(JJ, 0, Xe, Xe, 0) : !(0, CJ.Xe)(JJ, 0, ZJ.pos, ZJ.normal, 1)
      }
      localPlayerBound(JJ) {
        var ZJ, cJ;
        if (0 === this.activeConn || this.sessionLive && JJ === this.boundId) return;
        const eJ = this.sessionLive;
        let sJ, nJ, WJ, PJ;
        this.endSession(), eJ && this.restartGameCamera();
        try {
          var xJ;
          this.session = null;
          const JJ = this.options.sessionInfo(this.activeConn);
          if (this.session = JJ, !JJ) return;
          sJ = JJ.gameNameWithVariation, nJ = null !== (xJ = (0, aJ._b)(sJ)) && void 0 !== xJ ? xJ : void 0, WJ = (0, vJ.q)(JJ.lobbyName), PJ = (0, vJ.G)(JJ.lobbyName)
        } catch (qJ) {
          return void this.onError(qJ)
        }
        const FJ = {
          localPlayerId: String(JJ)
        };
        let iJ = {},
          hJ = [];
        try {
          var SJ, RJ;
          iJ = null !== (SJ = null === (RJ = this.options.gameFactory((0, aJ.cc)(sJ))) || void 0 === RJ ? void 0 : RJ(PJ, WJ, nJ, FJ)) && void 0 !== SJ ? SJ : {}
        } catch (qJ) {
          this.Eh(qJ)
        }
        try {
          var CJ, tJ;
          hJ = (0, zJ.e)(null === (CJ = (tJ = this.options).defaultPlugins) || void 0 === CJ ? void 0 : CJ.call(tJ, PJ, WJ, nJ, FJ), iJ.plugins)
        } catch (qJ) {
          this.Eh(qJ)
        }
        const gJ = [iJ, ...hJ];
        this.owners = gJ, this.tickers = gJ.filter((JJ => void 0 !== JJ.rh)), this.renderers = gJ.filter((JJ => void 0 !== JJ.onAfterRender)), this.receivers = gJ.filter((JJ => void 0 !== JJ.onReceivedMessageFromServer)), this.writeAltVeto(gJ), this.writeHooks(gJ), this.writePublicLobby(PJ), this.writeLocalDbId(null !== (ZJ = null === (cJ = this.session) || void 0 === cJ ? void 0 : cJ.playerDbId) && void 0 !== ZJ ? ZJ : null), this.boundId = JJ, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(gJ, (JJ => {
          var ZJ;
          null === (ZJ = JJ.onCreate) || void 0 === ZJ || ZJ.call(JJ, this.clientApi)
        }));
        const pJ = this.generation;
        setTimeout((() => {
          pJ === this.generation && !0 === this.tables.getClientOption("creative") && Ee(this.tables)
        }), 0)
      }
      chunkSlot(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this.chunks.apply(JJ, ZJ, cJ, eJ, sJ, nJ)
      }
      entityAdded(JJ) {
        var ZJ;
        this.entityInfo.stale(JJ), null === (ZJ = this.options.replayEntities) || void 0 === ZJ || ZJ.entityAdded(JJ)
      }
      entityInfoChanged(JJ) {
        var ZJ;
        this.entityInfo.stale(JJ), null === (ZJ = this.options.replayEntities) || void 0 === ZJ || ZJ.entityInfoChanged(JJ)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const JJ = performance.now();
          this.round(this.tickers, Zs), (0, pe.d)(performance.now() - JJ)
        }
      }
      afterWalk(JJ) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const ZJ = this.options.replayEntities;
        ZJ && this.guard((() => {
          this.entityInfoWatch.want(se, ZJ.wantsWatch), ZJ.flush(this.entityInfoWatch.on)
        }));
        const cJ = this.api.apiView,
          eJ = CJ.z.frameMs(cJ, 0);
        ke.p.frame(eJ, CJ.z.heading(cJ, 0), CJ.z.pitch(cJ, 0), ke.i[JJ]);
        const sJ = (0, pe.k)(JJ, eJ);
        if (null !== sJ) {
          const JJ = this.renderFrame;
          this.guard((() => {
            (0, ie.d)().turnDamageIndicators(JJ.cameraHeading), (0, ie.d)().turnSoundCues(JJ.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(sJ)
          })), this.round(this.renderers, (ZJ => {
            ZJ.onAfterRender(sJ, JJ)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== sJ)
        } catch (WJ) {
          this.Eh(WJ)
        }
        this.showZoom(), this.items.flush(this.Eh), this.writePromptWatch(), this.writeCustomButtons();
        const nJ = this.ticks;
        this.ticks = 0, (0, pe.j)(nJ, JJ, sJ, this.Eh)
      }
      entityRemoved(JJ) {
        this.live.despawned(JJ), this.entityInfo.removed(JJ)
      }
      ackEventOverflow() {
        const JJ = this.api.apiView,
          ZJ = CJ.z.eventOverflowGen(JJ, 0),
          cJ = ZJ - this.overflowGen >>> 0;
        if (0 === cJ && !this.resyncOwed) return;
        this.overflowGen = ZJ;
        const eJ = CJ.z.eventOverflowMask(JJ, 0),
          sJ = this.cmd;
        0 === eJ || null === sJ || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, CJ.Je)(sJ, 0, eJ);
        const nJ = this.options.onEventOverflow;
        0 !== cJ && nJ && this.guard((() => {
          nJ(eJ, cJ)
        }))
      }
      gameCall(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        if (JJ === CJ.zc.Director) try {
          return this.scriptedCamera.call(ZJ, cJ, eJ, sJ, nJ, WJ)
        } catch (FJ) {
          return this.Eh(FJ), CJ.Ab.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return JJ === CJ.zc.AltVeto ? CJ.p.Allow : 0;
        try {
          return this.callGames(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ)
        } catch (FJ) {
          throw (0, RJ.h)(FJ) && (this.fault = FJ), FJ
        }
      }
      takeFault() {
        const JJ = this.fault;
        return this.fault = void 0, JJ
      }
      callGames(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: xJ
        } = this.options, FJ = String(this.boundId);
        switch (JJ) {
          case CJ.zc.AltVeto:
          case CJ.zc.AltAction: {
            const PJ = 0 !== WJ,
              [iJ, hJ, SJ] = PJ ? [ZJ, cJ, eJ] : [void 0, void 0, void 0],
              RJ = PJ ? xJ.nameOfId(sJ) : "Air",
              tJ = oe(nJ);
            if (JJ === CJ.zc.AltAction) return this.first((JJ => {
              var ZJ;
              return null === (ZJ = JJ.onPlayerAltAction) || void 0 === ZJ ? void 0 : ZJ.call(JJ, FJ, iJ, hJ, SJ, RJ, tJ)
            })), 0;
            const gJ = this.first((JJ => {
              var ZJ;
              return null === (ZJ = JJ.onPlayerAttemptAltAction) || void 0 === ZJ ? void 0 : ZJ.call(JJ, FJ, iJ, hJ, SJ, RJ, tJ)
            }));
            return "preventAction" === gJ ? CJ.p.Prevent : "preventPlacement" === gJ ? CJ.p.PreventPlacement : CJ.p.Allow
          }
          case CJ.zc.Click: {
            const JJ = PJ,
              iJ = 0 !== (JJ & CJ.kb.Alt),
              hJ = 0 !== (JJ & CJ.kb.HasPos),
              SJ = hJ ? xJ.nameOfId(sJ) : "Air",
              [RJ, tJ, gJ] = hJ ? [ZJ, cJ, eJ] : [null, null, null],
              pJ = oe(nJ),
              qJ = 0 !== (JJ & CJ.kb.Up),
              jJ = oe(WJ);
            if (0 === (JJ & CJ.kb.AttackOnly) && this.first((JJ => {
                var ZJ, cJ;
                return qJ ? null === (ZJ = JJ.onPlayerClickUp) || void 0 === ZJ ? void 0 : ZJ.call(JJ, FJ, iJ, RJ, tJ, gJ, SJ, pJ) : null === (cJ = JJ.onPlayerClick) || void 0 === cJ ? void 0 : cJ.call(JJ, FJ, iJ, RJ, tJ, gJ, SJ, pJ)
              })), !qJ && !iJ && null !== jJ) {
              const JJ = this.clientApi.getPositionView(jJ),
                ZJ = JJ ? [JJ[0], JJ[1], JJ[2]] : [0, 0, 0];
              this.first((JJ => {
                var cJ;
                return null === (cJ = JJ.onPlayerAttackEntity) || void 0 === cJ ? void 0 : cJ.call(JJ, FJ, jJ, ZJ)
              }))
            }
            return 0
          }
          case CJ.zc.ChangeBlock: {
            const JJ = xJ.nameOfId(sJ),
              WJ = xJ.nameOfId(nJ);
            return this.first((sJ => {
              var nJ;
              return null === (nJ = sJ.onPlayerChangeBlock) || void 0 === nJ ? void 0 : nJ.call(sJ, FJ, ZJ, cJ, eJ, JJ, WJ)
            })), 0
          }
          case CJ.zc.DropItem: {
            const JJ = xJ.nameOfId(ZJ);
            return this.first((ZJ => {
              var sJ;
              return null === (sJ = ZJ.onPlayerDropItem) || void 0 === sJ ? void 0 : sJ.call(ZJ, FJ, JJ, cJ, eJ)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${JJ}`)), 0
        }
      }
      changeBlockFail(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        const PJ = sJ === CJ.rd ? null : re.decode(this.api.eventBytes(nJ, Math.min(sJ, WJ)));
        this.failures.push({
          iZ: [JJ, ZJ, cJ],
          hZ: eJ,
          SZ: PJ
        })
      }
      changeBlockFailEnd() {
        const JJ = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (ZJ => {
          var cJ;
          null === (cJ = ZJ.onChangeBlockFail) || void 0 === cJ || cJ.call(ZJ, JJ)
        })), this.ph("blockChangeRefused", null), this.ph("EditBoard", {
          pos: null
        }), this.ph("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(JJ, ZJ, cJ, eJ, sJ, nJ) {
        JJ === CJ.Rc.ChestOpened ? this.items.chestOpened(cJ, eJ, sJ) : JJ !== CJ.Rc.Synced && JJ !== CJ.Rc.ChestClosed && JJ !== CJ.Rc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(JJ, ZJ, cJ, eJ) {
            switch (JJ) {
              case CJ.Rc.Synced:
                WJ.j.ph("syncedInvenFromServer");
                break;
              case CJ.Rc.ChestOpened:
              case CJ.Rc.ChestClosed:
                WJ.j.ph("chestToggleFromServer", JJ === CJ.Rc.ChestOpened, !0);
                break;
              case CJ.Rc.ChestRefreshed:
                WJ.j.ph("chestRefreshedFromServer");
                break;
              case CJ.Rc.EnchantingTable:
                WJ.j.ph("enchantingTable", {
                  IP: eJ,
                  position: cJ
                });
                break;
              case CJ.Rc.HotbarRequest:
                WJ.j.ph("setSelectedInventorySlotI", ZJ, !0);
                break;
              case CJ.Rc.Scrolled:
                WJ.j.ph("ScrollInventorySlot", ZJ);
                break;
              case CJ.Rc.NumberKey:
                WJ.j.ph("numkeyPressed", ZJ + 1);
                break;
              case CJ.Rc.DropRequested:
                WJ.j.ph("DropInvenItem", 0 !== ZJ);
                break;
              default:
                throw new RJ.b(`InventoryEvent of no kind: what ${JJ}`)
            }
          }(JJ, ZJ, [cJ, eJ, sJ], nJ)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(JJ, ZJ, cJ, eJ) {
        this.ph("shotPlayer", {
          playerId: String(JJ),
          damage: ZJ,
          wasCrit: 0 !== eJ,
          distance: cJ
        })
      }
      localHurt(JJ, ZJ) {
        this.ph("closeShopOnDamaged", null), this.guard((() => {
          WJ.j.ph("damagedByOtherPlayer", {
            vs: null,
            direction: Number.isNaN(ZJ) ? null : ZJ,
            ys: JJ
          })
        }))
      }
      attackHit(JJ, ZJ, cJ, eJ, sJ) {
        this.guard((() => {
          WJ.j.ph("yourAttackHit", {
            vZ: eJ,
            screenPos: this.renderFrame.projectDirectionToScreenPos([JJ, ZJ, cJ]),
            hitSelf: sJ
          })
        }))
      }
      physicsType(JJ) {
        this.localPhysicsType = JJ, this.ph("PlayerPhysicsTypeUpdate", JJ)
      }
      vehicleEffect(JJ, ZJ, cJ, eJ, sJ) {
        this.guard((() => {
          JJ === SJ.Qd.UPDATE ? (0, GJ.k)(ZJ, {
            icon: cJ,
            level: eJ,
            displayName: null,
            durationMs: sJ
          }) : VJ.c.remove(ZJ)
        }))
      }
      zoomChanged(JJ) {
        this.zoom = JJ, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.ph("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.ph("showBottomMessage", Be.e)
      }
      showZoom() {
        const JJ = this.scriptedCamera.holdsView();
        !this.zoomUnshown || JJ && this.zoomHeld || (this.zoomUnshown = !1, this.ph("cameraZoomSet", this.zoom)), this.zoomHeld = JJ
      }
      gunHit(JJ) {
        this.guard((() => {
          const {
            vs: ZJ,
            zs: cJ
          } = (0, Ve.c)(Ge.z, JJ);
          WJ.j.ph("damagedByOtherPlayer", {
            vs: ZJ,
            direction: cJ
          })
        }))
      }
      uiEvent(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        this.guard((() => {
          he(JJ, ZJ, [cJ, eJ, sJ], nJ, this.items, this.options.tables, (() => re.decode(this.api.eventBytes(WJ, PJ))))
        }))
      }
      writeAltVeto(JJ) {
        const ZJ = this.cmd;
        if (!ZJ) return;
        let cJ;
        try {
          cJ = function(JJ, ZJ) {
            const cJ = new Set;
            let eJ = !1;
            for (const sJ of JJ)
              if (sJ.onPlayerAttemptAltAction) {
                if (eJ = !0, !sJ.altVetoBlocks) return {
                  mode: CJ.te.All,
                  roots: []
                };
                for (const JJ of sJ.altVetoBlocks) cJ.add(ZJ.getMetaInfo(JJ).rootId)
              } return eJ ? cJ.size > CJ.hd ? {
              mode: CJ.te.All,
              roots: []
            } : {
              mode: CJ.te.Filter,
              roots: [...cJ]
            } : {
              mode: CJ.te.Off,
              roots: []
            }
          }(JJ, this.options.tables)
        } catch (sJ) {
          this.onError(sJ), cJ = {
            mode: CJ.te.All,
            roots: []
          }
        }
        if (cJ.mode === CJ.te.Off && !this.vetoSet) return;
        const eJ = new Uint8Array(new Uint32Array(cJ.roots).buffer);
        (0, CJ.eg)(ZJ, 0, cJ.mode, cJ.roots.length, eJ) ? this.vetoSet = cJ.mode !== CJ.te.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(JJ) {
        const ZJ = this.cmd;
        if (!ZJ) return;
        const cJ = function(JJ) {
          let ZJ = 0;
          for (const cJ of JJ) cJ.onPlayerAltAction && (ZJ |= 1 << CJ.zc.AltAction), (cJ.onPlayerClick || cJ.onPlayerClickUp || cJ.onPlayerAttackEntity) && (ZJ |= 1 << CJ.zc.Click), cJ.onPlayerChangeBlock && (ZJ |= 1 << CJ.zc.ChangeBlock), cJ.onPlayerDropItem && (ZJ |= 1 << CJ.zc.DropItem);
          return ZJ
        }(JJ);
        (0 !== cJ || this.hooksSet) && ((0, CJ.qg)(ZJ, 0, cJ) ? this.hooksSet = 0 !== cJ : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const JJ = this.cmd;
        JJ && !this.stopped() && this.customButtons.write(JJ)
      }
      writePromptWatch() {
        const JJ = this.cmd,
          ZJ = this.promptWatch;
        ZJ !== this.promptWatchSent && JJ && !this.stopped() && (0, CJ.Pg)(JJ, 0, Ue[ZJ]) && (this.promptWatchSent = ZJ)
      }
      writePublicLobby(JJ) {
        const ZJ = this.cmd;
        ZJ && JJ !== this.writtenPublicLobby && ((0, CJ.zg)(ZJ, 0, JJ ? 1 : 0) ? this.writtenPublicLobby = JJ : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(JJ) {
        const ZJ = this.cmd;
        ZJ && ((0, CJ.ug)(ZJ, 0, null === JJ ? 0 : 1, null === JJ ? fe : me.encode(JJ)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(JJ) {
        const ZJ = this.generation;
        for (const eJ of this.owners) {
          if (ZJ !== this.generation) break;
          try {
            const ZJ = JJ(eJ);
            if (void 0 !== ZJ) return ZJ
          } catch (cJ) {
            this.Eh(cJ)
          }
        }
      }
      ph(JJ, ZJ) {
        this.guard((() => {
          WJ.j.ph(JJ, ZJ)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (JJ) {
          this.Eh(JJ)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (JJ) {
          this.Eh(JJ)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = HJ.o.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const JJ = this.owners;
        let ZJ;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (eJ) {
          ZJ = eJ
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (eJ) {
          ZJ ??= eJ
        }
        this.round(JJ, cs, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (eJ) {
          ZJ ??= eJ
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (eJ) {
          ZJ ??= eJ
        }
        const cJ = this.options.onSessionEnd;
        if (cJ) try {
          cJ()
        } catch (eJ) {
          this.onError(eJ)
        }
        void 0 !== ZJ && this.Eh(ZJ)
      }
      round(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const eJ = this.generation;
        for (const nJ of JJ) {
          if (eJ !== this.generation) break;
          try {
            ZJ(nJ)
          } catch (sJ) {
            cJ ? this.onError(sJ) : this.Eh(sJ)
          }
        }
      }
      guard(JJ) {
        try {
          JJ()
        } catch (ZJ) {
          this.Eh(ZJ)
        }
      }
    }

    function oe(JJ) {
      return JJ === CJ.ud ? null : String(JJ)
    }

    function Zs(JJ) {
      JJ.rh(SJ.Ld)
    }

    function cs(JJ) {
      var ZJ;
      null === (ZJ = JJ.onClose) || void 0 === ZJ || ZJ.call(JJ)
    }

    function es(JJ, ZJ) {
      JJ.watch((() => {
        const cJ = function(JJ) {
          const ZJ = [],
            cJ = Math.min(qe, JJ.length);
          for (let sJ = 0; sJ < cJ; sJ++) {
            var eJ;
            const cJ = null === (eJ = JJ.slot(sJ)) || void 0 === eJ ? void 0 : eJ.typeObj,
              nJ = cJ ? (0, ge.gunTypeOf)(cJ.id) : void 0;
            void 0 !== nJ && ZJ.push(AZ[nJ])
          }
          return ZJ
        }(JJ);
        cJ.length > 0 && (ZJ.preload(cJ.flatMap((JJ => YZ(JJ)))), ZJ.preload(YZ(bZ)))
      }))
    }
    var ss = cJ(37902),
      ns = cJ(5730),
      Ws = cJ(37888),
      Ps = cJ(37927);

    function xs(JJ) {
      const ZJ = (0, ss.countDecodesAs)(new ns.Howl({
          src: [...(0, Ws.q)(JJ).src],
          pool: 15,
          preload: !1
        }), "sound"),
        cJ = ZJ.load.bind(ZJ);
      return ZJ.load = () => (ZJ._preload = !0, (0, Ps.f)(JJ), cJ()), ZJ
    }

    function Fs(JJ, ZJ, cJ) {
      const eJ = JJ.listener;
      if (eJ.positionX) is(eJ.positionX, ZJ, cJ, 0), is(eJ.positionY, ZJ, cJ, 1), is(eJ.positionZ, ZJ, cJ, 2), is(eJ.forwardX, ZJ, cJ, 3), is(eJ.forwardY, ZJ, cJ, 4), is(eJ.forwardZ, ZJ, cJ, 5), is(eJ.upX, ZJ, cJ, 6), is(eJ.upY, ZJ, cJ, 7), is(eJ.upZ, ZJ, cJ, 8);
      else {
        let JJ = !1;
        for (let eJ = 0; eJ < 9; eJ++) JJ ||= ZJ[eJ] !== cJ[eJ];
        JJ && (eJ.setPosition(ZJ[0], ZJ[1], ZJ[2]), eJ.setOrientation(ZJ[3], ZJ[4], ZJ[5], ZJ[6], ZJ[7], ZJ[8]), cJ.set(ZJ))
      }
    }

    function is(JJ, ZJ, cJ, eJ) {
      ZJ[eJ] !== cJ[eJ] && (JJ.value = ZJ[eJ], cJ[eJ] = ZJ[eJ])
    }
    class hs {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(JJ) {
        this.pose.set(JJ);
        const ZJ = ns.Howler.ctx;
        return !!ZJ && (ZJ !== this.watchedCtx && (this.watchedCtx = ZJ, this.written.fill(Number.NaN), ZJ.addEventListener("statechange", (() => {
          "running" === ZJ.state && Fs(ZJ, this.pose, this.written)
        }))), "running" === ZJ.state && Fs(ZJ, JJ, this.written), !0)
      }
    }
    var Ss = cJ(38154),
      Rs = cJ(40837);
    let Cs = null,
      ts = null;

    function gs() {
      return null === Cs && (Cs = document.createElement("div"), Cs.className = "WasmCameraLayer", Cs.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(Cs)), Cs
    }

    function ps() {
      return ts ??= new Rs.e(new Ss.d(gs)), ts
    }

    function qs() {
      var JJ;
      null === (JJ = ts) || void 0 === JJ || JJ.clear(), Is(null)
    }

    function Is(JJ) {
      eJ.d.get("scriptedCameraFacing") !== JJ && eJ.d.set({
        scriptedCameraFacing: JJ
      })
    }
    var ws = cJ(5932),
      Ls = cJ(5875),
      As = cJ(40875),
      bs = cJ(43015),
      Es = cJ(4588);
    const Hs = Object.entries(CJ.vc).reduce(((JJ, ZJ) => {
      let [cJ, eJ] = ZJ;
      return JJ[eJ] = cJ, JJ
    }), []);

    function as(JJ, ZJ) {
      var cJ;
      return 0 !== ((null !== (cJ = JJ.itemFlags[ZJ]) && void 0 !== cJ ? cJ : 0) & CJ.Uc.Stackable)
    }
    const vs = /^(0|[1-9][0-9]*)$/,
      zs = {
        displayName: (JJ, ZJ) => (0, ge.displayNameOf)(ZJ),
        description: (JJ, ZJ) => (0, ge.descriptionOf)(ZJ),
        type: (JJ, ZJ) => (0, ge.itemTypeOf)(ZJ),
        clipSize: (JJ, ZJ) => (0, ge.clipSizeOf)(ZJ),
        armourReduction: (JJ, ZJ) => (0, ge.armourReductionOf)(ZJ),
        scopeType: (JJ, ZJ) => (0, ge.scopeTypeOf)(ZJ),
        stackable: as,
        harvestType: (JJ, ZJ) => Hs[JJ.blockHarvestTypes[ZJ]],
        harvestLevel: (JJ, ZJ) => {
          const cJ = JJ.blockHarvestLevels[ZJ];
          return cJ === CJ.ad ? void 0 : cJ
        },
        harvests: (JJ, ZJ) => {
          var cJ;
          const eJ = null !== (cJ = JJ.itemHarvests[ZJ]) && void 0 !== cJ ? cJ : 0;
          return 0 !== eJ ? Hs[eJ] : void 0 === (0, ge.harvestsNullLevelOf)(ZJ) ? void 0 : null
        },
        level: (JJ, ZJ) => {
          var cJ, eJ;
          const sJ = null !== (cJ = JJ.itemLevels[ZJ]) && void 0 !== cJ ? cJ : CJ.ad;
          return sJ !== CJ.ad ? sJ : null !== (eJ = (0, ge.harvestsNullLevelOf)(ZJ)) && void 0 !== eJ ? eJ : void 0
        }
      };

    function Qs(JJ, ZJ, cJ) {
      return Gs(new Uint8Array(Math.floor(JJ.length / ZJ)), JJ, ZJ, cJ)
    }

    function Vs(JJ, ZJ, cJ) {
      return Gs(new Uint16Array(Math.floor(JJ.length / ZJ)), JJ, ZJ, cJ)
    }

    function Gs(JJ, ZJ, cJ, eJ) {
      const sJ = new DataView(ZJ.buffer, ZJ.byteOffset, ZJ.byteLength);
      for (let nJ = 0; nJ < JJ.length; nJ++) JJ[nJ] = eJ(sJ, nJ * cJ);
      return JJ
    }
    class ks {
      constructor(JJ, ZJ) {
        this.options = ZJ, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = JJ => {
          const ZJ = this.idOf(JJ);
          if (void 0 === ZJ) throw new Error(`No item is named ${JJ}, an item's root`);
          return ZJ
        };
        const cJ = ZJ => {
            const cJ = ZJ();
            return new Uint8Array(JJ.memory().buffer, JJ.scratch(), cJ).slice()
          },
          eJ = (new TextDecoder).decode(cJ((() => JJ.queries.itemNames()))).split("\n"),
          sJ = cJ((() => JJ.queries.blockProps())),
          nJ = cJ((() => JJ.queries.itemProps()));
        this.props = {
          blockFlags: Qs(sJ, CJ.L.BYTES, CJ.L.flags),
          blockHarvestTypes: Qs(sJ, CJ.L.BYTES, CJ.L.harvestType),
          blockHarvestLevels: Qs(sJ, CJ.L.BYTES, CJ.L.harvestLevel),
          blockAttachedTops: Vs(sJ, CJ.L.BYTES, CJ.L.attachedTop),
          itemFlags: Qs(nJ, CJ.Yc.BYTES, CJ.Yc.flags),
          itemHarvests: Qs(nJ, CJ.Yc.BYTES, CJ.Yc.harvests),
          itemLevels: Qs(nJ, CJ.Yc.BYTES, CJ.Yc.level)
        }, (0, Es.j)(Object.freeze(eJ)), (0, bs.h)()
      }
      idOf(JJ) {
        if ("number" === typeof JJ) return void 0 === (0, Es.g)(JJ) ? void 0 : JJ;
        const ZJ = (0, Es.d)(JJ);
        return void 0 === ZJ && vs.test(JJ) ? void 0 === (0, Es.g)(+JJ) ? void 0 : +JJ : ZJ
      }
      getMetaInfo(JJ) {
        if (!JJ || JJ === ws.e) return ws.h;
        const ZJ = this.idOf(JJ);
        if (void 0 === ZJ) throw new Error(`Item ${JJ} not found in registry`);
        return this.metaOf(ZJ)
      }
      blockRootId(JJ) {
        return 0 !== JJ && void 0 !== (0, Es.g)(JJ) ? this.metaOf(JJ).rootId : JJ
      }
      metaOf(JJ) {
        return this.metas[JJ] ??= (0, Ls.i)((0, Es.g)(JJ), JJ, this.rootIdOf, (0, ge.rootMetaDescOf)(JJ))
      }
      getItemId(JJ) {
        if (!JJ || JJ === ws.e) return 0;
        const ZJ = this.idOf(JJ);
        if (void 0 === ZJ) throw new Error(`Invalid block name. You sent ${JJ}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return ZJ
      }
      getItemName(JJ) {
        if (!JJ || JJ === ws.e) return ws.e;
        const ZJ = this.idOf(JJ);
        if (void 0 === ZJ) throw new Error(`Item ${JJ} not found in registry`);
        return (0, Es.g)(ZJ)
      }
      blockNameToBlockId(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (JJ === ws.e) return 0;
        let cJ = this.idOf(JJ);
        if (void 0 === cJ || !this.isBlockId(cJ)) {
          const ZJ = JJ.indexOf("|"),
            eJ = ZJ > 0 ? (0, Es.d)(JJ.slice(0, ZJ)) : void 0;
          cJ = void 0 !== eJ && this.isBlockId(eJ) && (0, ge.rootMetaDescOf)(eJ) === JJ ? eJ : void 0
        }
        if (void 0 !== cJ) return cJ;
        if (!ZJ) throw new Error(`Invalid block name. You sent ${JJ}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(JJ) {
        return JJ > 0 && JJ < this.props.blockFlags.length
      }
      nameOfId(JJ) {
        return 0 !== JJ && (0, Es.g)(JJ) || ws.e
      }
      itemType(JJ) {
        const ZJ = JJ ? this.idOf(JJ) : void 0;
        if (!ZJ) return null;
        let cJ = this.types.get(ZJ);
        return void 0 === cJ && (cJ = Object.freeze({
          id: ZJ,
          name: (0, Es.g)(ZJ),
          meta: this.getMetaInfo(ZJ),
          stackable: as(this.props, ZJ),
          type: (0, ge.itemTypeNameOf)(ZJ),
          clipSize: (0, ge.clipSizeOf)(ZJ),
          scopeType: (0, ge.scopeTypeOf)(ZJ),
          showsAimingUi: (0, ge.showsAimingUi)(ZJ)
        }), this.types.set(ZJ, cJ)), cJ
      }
      getItemStat(JJ, ZJ) {
        if (As.d.has(ZJ)) {
          const cJ = "minChargeStateToUse" === ZJ ? this.getMetaInfo(JJ).rootName : this.getItemName(JJ),
            eJ = this.options.get((0, As.h)(cJ, ZJ));
          if (null !== eJ && void 0 !== eJ) return eJ
        }
        return this.defaultStat(JJ, ZJ, this.statOf(ZJ))
      }
      getDisplayName(JJ) {
        return this.getItemStat(JJ, "displayName")
      }
      getDefaultItemStat(JJ, ZJ) {
        return this.defaultStat(JJ, ZJ, this.statOf(ZJ))
      }
      statOf(JJ) {
        const ZJ = zs[JJ];
        return void 0 === ZJ && function(JJ, ZJ) {
          throw new Error(`ClientApi.${JJ} is not available yet in the wasm client (${ZJ})`)
        }(`getItemStat("${JJ}")`, `a table of the stat: the wasm client answers ${Object.keys(zs).join(", ")}`), ZJ
      }
      defaultStat(JJ, ZJ, cJ) {
        const eJ = this.idOf(JJ),
          sJ = void 0 === eJ ? void 0 : cJ(this.props, eJ);
        return null !== sJ && void 0 !== sJ || "displayName" !== ZJ ? sJ : this.getItemName(JJ)
      }
      getClientOption(JJ) {
        return this.options.get(JJ)
      }
      getGunStats(JJ) {
        return this.getClientOption(`${JJ}GunStats`)
      }
      watchClientOption(JJ, ZJ) {
        return this.options.subscribe(JJ, ZJ)
      }
      isSolidBlockId(JJ) {
        var ZJ;
        return 0 !== ((null !== (ZJ = this.props.blockFlags[JJ]) && void 0 !== ZJ ? ZJ : 0) & CJ.H.Solid)
      }
      isStackableId(JJ) {
        return as(this.props, JJ)
      }
      isFluidBlockId(JJ) {
        var ZJ;
        return 0 !== ((null !== (ZJ = this.props.blockFlags[JJ]) && void 0 !== ZJ ? ZJ : 0) & CJ.H.Fluid)
      }
      canPlaceOverBlockId(JJ) {
        var ZJ;
        return 0 !== ((null !== (ZJ = this.props.blockFlags[JJ]) && void 0 !== ZJ ? ZJ : 0) & CJ.H.PlaceOver)
      }
      attachedTopOf(JJ) {
        var ZJ;
        return null !== (ZJ = this.props.blockAttachedTops[JJ]) && void 0 !== ZJ ? ZJ : 0
      }
      isDroplessBlockId(JJ) {
        return (0, ge.dropsNothing)(JJ)
      }
    }

    function ds(JJ, ZJ) {
      const cJ = new Map;
      return (eJ, sJ) => {
        const nJ = ZJ.idOf(eJ),
          WJ = void 0 === nJ ? null : (eJ => {
            let sJ = cJ.get(eJ);
            if (void 0 === sJ) {
              const nJ = JJ.queries.salvageRecipe(eJ),
                WJ = new DataView(JJ.memory().buffer, JJ.scratch(), nJ),
                PJ = [];
              for (let JJ = 0; JJ + CJ.fe.BYTES <= nJ; JJ += CJ.fe.BYTES) PJ.push(Object.freeze({
                item: ZJ.nameOfId(CJ.fe.item(WJ, JJ)),
                amt: CJ.fe.amount(WJ, JJ)
              }));
              sJ = 0 === PJ.length ? null : Object.freeze(PJ), cJ.set(eJ, sJ)
            }
            return sJ
          })(nJ);
        if (null === WJ || void 0 === sJ) return WJ;
        const PJ = sJ <= 0 ? 1 : sJ;
        return WJ.map((JJ => {
          let {
            item: ZJ,
            amt: cJ
          } = JJ;
          return {
            item: ZJ,
            amt: cJ * PJ
          }
        }))
      }
    }
    var Ms = cJ(42750),
      Ys = cJ(38442),
      us = cJ(38421),
      Os = cJ(38426),
      Ks = cJ(38062),
      ls = cJ(42847),
      Ns = cJ(55216);
    const ys = -1,
      Ds = new Uint8Array(0),
      Bs = new TextEncoder;

    function rs(JJ) {
      if (null === JJ) return null;
      const ZJ = Bs.encode(JJ);
      return ZJ.byteLength < SJ.Kc ? ZJ : ZJ.subarray(0, SJ.Kc - 1)
    }
    class ms {
      constructor(JJ) {
        this.deps = JJ, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = ys, this.keyframesSettled = !1, this.reloadFrom = ys
      }
      reloadKeyframes() {
        var JJ, ZJ;
        this.keyframesVersion = ys, this.reloadFrom = null !== (JJ = null === (ZJ = this.view()) || void 0 === ZJ ? void 0 : ZJ.version) && void 0 !== JJ ? JJ : ys
      }
      setPlayback(JJ) {
        const ZJ = 1 === this.deps.core.MnJ(JJ);
        return ZJ && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = ys, this.reloadFrom = ys), ZJ
      }
      async open(JJ, ZJ) {
        const cJ = await this.deps.replay.open(JJ, ZJ);
        return "opening" === cJ && (this.reloadKeyframes(), this.deps.recorder.prefetch()), cJ
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(JJ)), ZJ)
      }
      setSpeed(JJ) {
        this.deps.replay.setSpeed(JJ)
      }
      setCameraMode(JJ) {
        this.deps.replay.setCameraMode(Ns.c.indexOf(JJ))
      }
      view() {
        var JJ;
        const ZJ = CJ.z.replayViewPtr(this.deps.apiView(), 0);
        if (0 === ZJ) return this.lastView = null, null;
        const cJ = new DataView(this.deps.buffer(), ZJ, CJ.$d.BYTES),
          eJ = CJ.$d.version(cJ, 0),
          sJ = this.lastView;
        if (null !== sJ && sJ.version === eJ) return sJ;
        const nJ = CJ.$d.markIn(cJ, 0),
          WJ = {
            version: eJ,
            state: CJ.$d.state(cJ, 0),
            cameraMode: null !== (JJ = Ns.c[CJ.$d.cameraMode(cJ, 0)]) && void 0 !== JJ ? JJ : "recording",
            rh: CJ.$d.rh(cJ, 0),
            totalTicks: CJ.$d.totalTicks(cJ, 0),
            speed: CJ.$d.speed(cJ, 0),
            mark: nJ === CJ._d ? null : {
              inTick: nJ,
              outTick: CJ.$d.markOut(cJ, 0)
            },
            editVersion: CJ.$d.editVersion(cJ, 0)
          };
        return this.lastView = WJ, WJ
      }
      keyframes() {
        const JJ = this.view();
        if (null === JJ) return [];
        JJ.version !== this.reloadFrom && (this.reloadFrom = ys);
        const ZJ = this.reloadFrom === ys && JJ.state !== SJ.wd.Cropping && JJ.state !== SJ.wd.None,
          cJ = ZJ ? JJ.editVersion : JJ.version;
        if (cJ === this.keyframesVersion && ZJ === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: eJ
        } = this.deps, sJ = eJ.YnJ(), nJ = eJ.Rp(), WJ = [];
        if (0 !== nJ && sJ > 0) {
          const JJ = new DataView(this.deps.buffer(), nJ, sJ * SJ.yc);
          for (let ZJ = 0; ZJ < sJ; ZJ++) {
            const cJ = ZJ * SJ.yc,
              eJ = ZJ => JJ.getFloat64(cJ + ZJ, !0);
            WJ.push({
              rh: JJ.getUint32(cJ + SJ.Jc, !0),
              position: [eJ(SJ.Gc), eJ(SJ.Gc + 8), eJ(SJ.Gc + 16)],
              direction: [eJ(SJ.Bc), eJ(SJ.Bc + 8), eJ(SJ.Bc + 16)],
              easing: [eJ(SJ.Ec), eJ(SJ.Ec + 8), eJ(SJ.Ec + 16), eJ(SJ.Ec + 24)]
            })
          }
        }
        return this.keyframesVersion = cJ, this.keyframesSettled = ZJ, this.lastKeyframes = WJ, WJ
      }
      addKeyframe() {
        const JJ = this.deps.apiView(),
          ZJ = [CJ.z.eye(JJ, 0, 0), CJ.z.eye(JJ, 0, 1), CJ.z.eye(JJ, 0, 2)];
        return this.deps.replay.addKeyframe(ZJ, function(JJ, ZJ) {
          const cJ = Math.cos(ZJ);
          return [cJ * Math.sin(JJ), -Math.sin(ZJ), cJ * Math.cos(JJ)]
        }(CJ.z.heading(JJ, 0), CJ.z.pitch(JJ, 0)))
      }
      setKeyframe(JJ) {
        return this.deps.replay.setKeyframe(JJ.rh, Float64Array.from([...JJ.position, ...JJ.direction, ...JJ.easing]))
      }
      moveKeyframe(JJ, ZJ) {
        return this.deps.replay.moveKeyframe(JJ, ZJ)
      }
      deleteKeyframes(JJ, ZJ) {
        return this.deps.replay.deleteKeyframes(JJ, ZJ)
      }
      setMark(JJ) {
        var ZJ, cJ;
        return this.deps.replay.setMark(null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.inTick) && void 0 !== ZJ ? ZJ : -1, null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.outTick) && void 0 !== cJ ? cJ : -1)
      }
      crop(JJ, ZJ) {
        const cJ = this.deps.replay.crop(JJ, ZJ);
        return cJ && this.reloadKeyframes(), cJ
      }
      save(JJ) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(JJ)
      }
      recorderControl(JJ) {
        this.deps.recorder.control(JJ)
      }
      recorderPrefs(JJ, ZJ) {
        this.deps.recorder.prefs(JJ, ZJ)
      }
      recorderOption(JJ, ZJ) {
        const cJ = this.deps.cmd();
        return null !== cJ && (0, CJ.Xf)(cJ, 0, JJ, null === ZJ ? Ds : Bs.encode(ZJ))
      }
      recordFlyingText(JJ, ZJ, cJ, eJ) {
        const sJ = this.deps.cmd(),
          nJ = Math.max(0, Math.min(4294967295, Math.round(eJ)));
        return null !== sJ && (0, CJ.Sf)(sJ, 0, ZJ, cJ, nJ, Bs.encode(JJ))
      }
      recordPlayerKilled(JJ, ZJ, cJ, eJ) {
        const sJ = this.deps.cmd();
        return null !== sJ && (0, CJ.Yf)(sJ, 0, JJ, ZJ, Math.max(0, cJ), Bs.encode(eJ))
      }
      recordKillfeed(JJ, ZJ, cJ) {
        var eJ, sJ;
        const nJ = this.deps.cmd(),
          WJ = function(JJ) {
            const ZJ = JJ.reduce(((JJ, ZJ) => {
                var cJ;
                return JJ + Pe.Ab + (null !== (cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.byteLength) && void 0 !== cJ ? cJ : 0)
              }), 0),
              cJ = new Uint8Array(ZJ),
              eJ = new DataView(cJ.buffer);
            let sJ = 0;
            for (const WJ of JJ) {
              var nJ;
              eJ.setUint16(sJ, null !== (nJ = null === WJ || void 0 === WJ ? void 0 : WJ.byteLength) && void 0 !== nJ ? nJ : SJ.Kc, !0), sJ += Pe.Ab, null !== WJ && (cJ.set(WJ, sJ), sJ += WJ.byteLength)
            }
            return cJ
          }([rs(JJ.name), rs(JJ.colour), rs(ZJ.name), rs(ZJ.colour), rs(cJ)]);
        return null !== nJ && (0, CJ.Uf)(nJ, 0, null !== (eJ = JJ.id) && void 0 !== eJ ? eJ : CJ.wd, null !== (sJ = ZJ.id) && void 0 !== sJ ? sJ : CJ.wd, WJ)
      }
      recorderSession(JJ, ZJ) {
        this.deps.recorder.session({
          session: ZJ,
          lobbyType: JJ.lobbyType,
          game: JJ.gameNameWithVariation,
          lobby: JJ.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.unJ()
      }
      filePartDone(JJ, ZJ) {
        this.deps.recorder.filePartDone(JJ, ZJ)
      }
      fileDone(JJ) {
        this.deps.recorder.fileDone(JJ)
      }
    }
    const fs = -2147483648;
    class Xs {
      constructor(JJ) {
        var ZJ;
        this.deps = JJ, this.state = te.d, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (ZJ = JJ.now) && void 0 !== ZJ ? ZJ : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var JJ, ZJ, cJ;
        return null === (JJ = null === (ZJ = (cJ = this.deps).live) || void 0 === ZJ ? void 0 : ZJ.call(cJ)) || void 0 === JJ || JJ
      }
      activated(JJ) {
        var ZJ, cJ;
        this.live && (this.viewerShown(!0 === (null === (ZJ = (cJ = this.deps).viewerOpen) || void 0 === ZJ ? void 0 : ZJ.call(cJ))), this.deps.client.recorderSession(JJ, (0, Ns.f)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var JJ, ZJ;
        this.live && (this.state.recording || !0 !== (null === (JJ = (ZJ = this.deps).viewerOpen) || void 0 === JJ ? void 0 : JJ.call(ZJ))) ? (this.releaseOptions(), this.deps.client.recorderControl(SJ.Yc.ToggleRecording)) : this.deps.notify(Os.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.client.recorderControl(SJ.Yc.SaveClip) : this.deps.notify(Os.b.clippingNotOn)
      }
      viewerShown(JJ) {
        this.live && this.deps.client.recorderControl(JJ ? SJ.Yc.ViewerOpened : SJ.Yc.ViewerClosed)
      }
      setPrefs(JJ, ZJ) {
        this.live && (JJ && this.releaseOptions(), this.deps.client.recorderPrefs(JJ, ZJ))
      }
      setAllOptions(JJ) {
        var ZJ;
        this.live && (null === (ZJ = this.heldOptions) || void 0 === ZJ || ZJ.clear(), JJ.forEach(((JJ, ZJ) => {
          this.sendOption(ZJ, JJ)
        })))
      }
      setOption(JJ, ZJ) {
        this.live && (this.heldOptions ? this.heldOptions.set(JJ, ZJ) : this.sendOption(JJ, ZJ))
      }
      releaseOptions() {
        const JJ = this.heldOptions;
        if (JJ) {
          this.heldOptions = null;
          for (const [ZJ, cJ] of JJ) this.sendOption(ZJ, cJ)
        }
      }
      sendOption(JJ, ZJ) {
        var cJ;
        this.deps.client.recorderOption(JJ, void 0 === ZJ || null === ZJ ? null : null !== (cJ = JSON.stringify(ZJ)) && void 0 !== cJ ? cJ : null)
      }
      recordFlyingText(JJ, ZJ, cJ, eJ) {
        this.live && this.deps.client.recordFlyingText(JJ, ZJ, cJ, eJ)
      }
      recordPlayerKilled(JJ, ZJ, cJ, eJ) {
        this.live && this.deps.client.recordPlayerKilled(JJ, ZJ, cJ, eJ)
      }
      recordKillfeed(JJ, ZJ, cJ) {
        this.live && this.deps.client.recordKillfeed(JJ, ZJ, cJ)
      }
      rh() {
        let JJ = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, JJ = {
            ...JJ,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const ZJ = Math.floor((this.now() - this.recordingSince) / 1e3);
          ZJ !== JJ.seconds && (JJ = {
            ...JJ,
            seconds: ZJ
          })
        }
        this.set(JJ)
      }
      onEvent(JJ) {
        var ZJ, cJ;
        const {
          notify: eJ
        } = this.deps, sJ = Os.b;
        switch (JJ.what) {
          case SJ.Vc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), eJ(sJ.recordingStarted);
            break;
          case SJ.Vc.RecordingStopped:
            this.stopRecording(), eJ(sJ.recordingStopped), this.saveState(SJ.kd.Recording, "saving");
            break;
          case SJ.Vc.RecordingDiscarded:
            this.stopRecording(), eJ(sJ.recordingDiscarded);
            break;
          case SJ.Vc.RecordingTurnedOff:
            this.stopRecording(), eJ(sJ.recordingTurnedOff);
            break;
          case SJ.Vc.LimitReached:
            eJ(sJ.limitReached);
            break;
          case SJ.Vc.ClipSaved:
            this.saveState(SJ.kd.Clip, "saving");
            break;
          case SJ.Vc.ClipEmpty:
            eJ(sJ.clipEmpty);
            break;
          case SJ.Vc.ClippingNotOn:
            eJ(sJ.clippingNotOn);
            break;
          case SJ.Vc.Disallowed:
            eJ(sJ.disallowed);
            break;
          case SJ.Vc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case SJ.Vc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case SJ.Vc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case SJ.Vc.SaveBusy:
            null === (ZJ = (cJ = this.deps).onSaveState) || void 0 === ZJ || ZJ.call(cJ, JJ.kind, "busy"), eJ(sJ.saveBusy);
            break;
          case SJ.Vc.CloseViewerFirst:
            eJ(sJ.closeViewerFirst)
        }
      }
      fileReady(JJ, ZJ) {
        this.deps.download(ZJ), this.saveState(JJ, "done"), this.deps.notify(JJ === SJ.kd.Clip ? Os.b.clipSaved : Os.b.recordingSaved)
      }
      failed(JJ) {
        this.saveState(JJ, "failed"), this.deps.notify(JJ === SJ.kd.Clip ? Os.b.clipFailed : Os.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(te.d)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(JJ, ZJ) {
        var cJ, eJ;
        null === (cJ = (eJ = this.deps).onSaveState) || void 0 === cJ || cJ.call(eJ, JJ, ZJ)
      }
      set(JJ) {
        JJ !== this.state && (this.state = JJ, this.deps.onState(JJ))
      }
    }
    const Us = new TextDecoder;

    function Ts(JJ, ZJ, cJ, eJ) {
      const sJ = [];
      for (let nJ = 0; nJ < eJ; nJ++) {
        if (ZJ + Pe.Ab > cJ) return null;
        const eJ = JJ.getUint16(ZJ, !0);
        if (ZJ += Pe.Ab, eJ !== SJ.Kc) {
          if (ZJ + eJ > cJ) return null;
          sJ.push(Us.decode(new Uint8Array(JJ.buffer, JJ.byteOffset + ZJ, eJ))), ZJ += eJ
        } else sJ.push(null)
      }
      return ZJ === cJ ? sJ : null
    }

    function os(JJ, ZJ) {
      let cJ = new DataView(new ArrayBuffer(0)),
        eJ = !0;
      const sJ = {
        replayFailed: (ZJ, cJ, eJ) => {
          JJ.replayFailed({
            reason: ZJ,
            code: cJ,
            version: eJ
          })
        },
        replayOption: (ZJ, sJ, nJ, WJ) => {
          const PJ = function(JJ, ZJ, cJ, eJ) {
            switch (ZJ) {
              case SJ.od.Cleared:
                return 0 === eJ ? null : void 0;
              case SJ.od.Text:
                return Us.decode(new Uint8Array(JJ.buffer, JJ.byteOffset + cJ, eJ));
              case SJ.od.Int:
                return eJ === Int32Array.BYTES_PER_ELEMENT ? JJ.getInt32(cJ, !0) : void 0;
              case SJ.od.Double:
                return eJ === Float64Array.BYTES_PER_ELEMENT ? JJ.getFloat64(cJ, !0) : void 0;
              default:
                return
            }
          }(cJ, sJ, nJ, WJ);
          void 0 !== PJ ? JJ.replayOption({
            key: ZJ,
            value: PJ
          }) : eJ = !1
        },
        replayUiEvent: (ZJ, sJ, nJ, WJ, PJ, xJ) => {
          const FJ = function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
            const PJ = nJ + WJ;
            switch (ZJ) {
              case SJ.sd.FlyingText: {
                const WJ = Ts(JJ, nJ, PJ, 1);
                return null !== WJ && null !== WJ[0] ? {
                  what: ZJ,
                  FW: cJ,
                  xW: eJ,
                  angle: sJ,
                  contentJson: WJ[0]
                } : null
              }
              case SJ.sd.PlayerKilled: {
                const eJ = Ts(JJ, nJ, PJ, 3);
                return eJ ? {
                  what: ZJ,
                  killstreak: cJ,
                  dead: eJ[0],
                  killer: eJ[1],
                  withItem: eJ[2]
                } : null
              }
              case SJ.sd.Killfeed: {
                const cJ = Ts(JJ, nJ, PJ, 7);
                return cJ ? {
                  what: ZJ,
                  killerId: cJ[0],
                  killerName: cJ[1],
                  killerColour: cJ[2],
                  victimId: cJ[3],
                  victimName: cJ[4],
                  victimColour: cJ[5],
                  withItem: cJ[6]
                } : null
              }
              default:
                return null
            }
          }(cJ, ZJ, sJ, nJ, WJ, PJ, xJ);
          null !== FJ ? JJ.replayUiEvent(FJ) : eJ = !1
        },
        replayFilePart: (cJ, sJ, nJ, WJ) => {
          const PJ = ZJ();
          nJ + WJ > PJ.byteLength ? eJ = !1 : JJ.filePart(cJ, sJ, new Uint8Array(PJ, nJ, WJ).slice())
        },
        replayFileReady: (ZJ, cJ, eJ, sJ) => {
          JJ.fileReady({
            save: ZJ,
            kind: cJ,
            parts: eJ,
            bytes: sJ
          })
        },
        recorderEvent: (ZJ, cJ, eJ) => {
          JJ.recorderEvent({
            what: ZJ,
            kind: cJ,
            save: eJ
          })
        },
        replayOpened: (ZJ, eJ, sJ) => {
          JJ.replayOpened(Us.decode(new Uint8Array(cJ.buffer, cJ.byteOffset + eJ, sJ)))
        }
      };
      return (JJ, ZJ, nJ, WJ) => !(JJ < SJ.Z.ReplayFailed || JJ > SJ.Z.RecorderEvent) && (cJ = ZJ, eJ = !0, (0, CJ.ve)(JJ, ZJ, nJ, WJ, sJ) && eJ)
    }

    function Jn(JJ) {
      let ZJ = null;
      const cJ = os(JJ, (() => {
        if (null === ZJ) throw new Error("a recorder event read outside recorderEventReader's call");
        return ZJ.buffer
      }));
      return (JJ, eJ) => {
        ZJ = eJ;
        try {
          ! function(JJ, ZJ) {
            const cJ = JJ.slice(),
              eJ = new DataView(cJ.buffer);
            for (let sJ = 0; sJ < cJ.byteLength;) {
              if (sJ + SJ.W > cJ.byteLength) throw new Error(`the recorder module's events end mid-head at ${sJ}`);
              const JJ = eJ.getUint32(sJ, !0),
                nJ = 65535 & JJ,
                WJ = JJ >>> 16,
                PJ = sJ + SJ.W;
              if (PJ + WJ > cJ.byteLength || !ZJ(nJ, eJ, PJ, WJ)) throw new Error(`the recorder module wrote a malformed event ${nJ} (${WJ} bytes) at ${sJ}`);
              sJ = PJ + (0, SJ.ye)(WJ)
            }
          }(JJ, cJ)
        } finally {
          ZJ = null
        }
      }
    }
    class Zn {
      constructor(JJ, ZJ) {
        this.acks = JJ, this.handlers = ZJ, this.parts = new Map
      }
      onPart(JJ, ZJ, cJ) {
        let eJ = this.parts.get(JJ);
        eJ || (eJ = [], this.parts.set(JJ, eJ)), eJ[ZJ] = cJ, this.acks.filePartDone(JJ, ZJ)
      }
      onReady(JJ) {
        var ZJ;
        const cJ = null !== (ZJ = this.parts.get(JJ.save)) && void 0 !== ZJ ? ZJ : [];
        this.parts.delete(JJ.save);
        const eJ = function(JJ, ZJ, cJ) {
          if (JJ.length !== ZJ) return null;
          let eJ = 0;
          for (let WJ = 0; WJ < ZJ; WJ++) {
            if (void 0 === JJ[WJ]) return null;
            eJ += JJ[WJ].byteLength
          }
          if (eJ !== cJ) return null;
          if (1 === ZJ) return JJ[0];
          const sJ = new Uint8Array(cJ);
          let nJ = 0;
          for (const WJ of JJ) sJ.set(WJ, nJ), nJ += WJ.byteLength;
          return sJ
        }(cJ, JJ.parts, JJ.bytes);
        this.acks.fileDone(JJ.save), null === eJ ? this.handlers.fileIncomplete(JJ.save, JJ.kind) : this.handlers.fileReady(JJ.save, JJ.kind, eJ)
      }
      onDiscarded(JJ) {
        this.parts.delete(JJ)
      }
    }

    function cn() {
      return cJ.e(73).then((() => cJ(64869)))
    }
    class en {
      constructor(JJ) {
        this.deps = JJ, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: ZJ
        } = JJ;
        this.recorder = new Xs({
          client: ZJ,
          live: () => {
            var JJ;
            return !0 !== (null === (JJ = this.viewer) || void 0 === JJ ? void 0 : JJ.inPlayback)
          },
          viewerOpen: JJ.viewerOpen,
          notify: JJ.notify,
          download: ZJ => {
            var cJ;
            null === (cJ = JJ.download) || void 0 === cJ || cJ.call(JJ, ZJ)
          },
          onState: JJ.onRecorderState,
          onSaveState: JJ.onSaveState
        }), this.parts = new Zn(ZJ, {
          fileReady: (JJ, ZJ, cJ) => {
            var eJ;
            ZJ === SJ.kd.Edited ? null === (eJ = this.viewer) || void 0 === eJ || eJ.saveDone(cJ) : this.recorder.fileReady(ZJ, cJ)
          },
          fileIncomplete: (JJ, ZJ) => {
            this.saveFailed(ZJ)
          }
        });
        const cJ = {
          replayFailed: JJ => {
            var ZJ;
            null === (ZJ = this.viewer) || void 0 === ZJ || ZJ.onFailed(JJ)
          },
          replayOption: ZJ => {
            var cJ;
            null === (cJ = JJ.onReplayOption) || void 0 === cJ || cJ.call(JJ, ZJ)
          },
          replayUiEvent: ZJ => {
            var cJ;
            null === (cJ = JJ.onReplayUiEvent) || void 0 === cJ || cJ.call(JJ, ZJ)
          },
          filePart: (JJ, ZJ, cJ) => {
            this.parts.onPart(JJ, ZJ, cJ)
          },
          fileReady: JJ => {
            this.parts.onReady(JJ)
          },
          replayOpened: ZJ => {
            var cJ;
            null === (cJ = JJ.onReplayOpened) || void 0 === cJ || cJ.call(JJ, ZJ)
          },
          recorderEvent: JJ => {
            var ZJ;
            switch (JJ.what) {
              case SJ.Vc.FileDiscarded:
                this.parts.onDiscarded(JJ.save);
                break;
              case SJ.Vc.SaveFailed:
                this.saveFailed(JJ.kind);
                break;
              case SJ.Vc.SaveBusy:
                if (null !== (ZJ = this.viewer) && void 0 !== ZJ && ZJ.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(JJ);
                break;
              default:
                this.recorder.onEvent(JJ)
            }
          }
        };
        this.sink = function(JJ, ZJ) {
          return {
            onReplayEvent: os(JJ, ZJ)
          }
        }(cJ, JJ.buffer), this.recorderEvents = Jn(cJ)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var JJ;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (JJ = this.deps.loadViewer) && void 0 !== JJ ? JJ : cn)().catch((JJ => {
          throw this.viewerChunk = null, JJ
        })), this.viewerChunk.then((JJ => (this.viewer ??= new JJ.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var JJ, ZJ;
            null === (JJ = (ZJ = this.deps).onViewerChange) || void 0 === JJ || JJ.call(ZJ)
          }
        }), this.viewer))))
      }
      activated(JJ) {
        this.recorder.activated(JJ)
      }
      afterFrame(JJ) {
        try {
          JJ > 0 && this.recorder.rh()
        } finally {
          var ZJ;
          null === (ZJ = this.viewer) || void 0 === ZJ || ZJ.afterFrame()
        }
      }
      end() {
        var JJ;
        null === (JJ = this.viewer) || void 0 === JJ || JJ.end()
      }
      saveFailed(JJ) {
        var ZJ;
        JJ === SJ.kd.Edited ? null === (ZJ = this.viewer) || void 0 === ZJ || ZJ.saveFailed(!1) : this.recorder.failed(JJ)
      }
    }
    var sn = cJ(42598),
      nn = cJ(42617),
      Wn = cJ(5687),
      Pn = cJ(42900);
    class xn {
      constructor(JJ) {
        this.deps = JJ, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(JJ, ZJ) {
        if (!this.deps.live() || 0 === JJ && 0 === ZJ) return;
        const cJ = (0, KJ.s)(0, performance.now()),
          eJ = this.deps.dragScale();
        (0, Pn.m)((() => {
          (0, KJ.y)(SJ.ub.MouseDown, 0, 0, 0, cJ), (0, KJ.y)(SJ.ub.MouseMove, 0, JJ * eJ, ZJ * eJ, 0), (0, KJ.y)(SJ.ub.MouseUp, 0, 0, 0, cJ)
        }))
      }
      move(JJ) {
        var ZJ, cJ;
        this.analogue[0] = null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.x) && void 0 !== ZJ ? ZJ : 0, this.analogue[1] = null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.y) && void 0 !== cJ ? cJ : 0, this.send()
      }
      holdVertical(JJ, ZJ) {
        const cJ = "freeCamUp" === JJ ? CJ.nc.Up : CJ.nc.Down;
        this.keys = ZJ ? this.keys | cJ : this.keys & ~cJ, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const JJ = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== JJ && !(0, CJ.Pe)(JJ, 0, this.analogue, this.keys)
      }
    }
    var Fn = cJ(4893),
      hn = cJ(770),
      Sn = cJ(289),
      Rn = cJ(80),
      Cn = cJ(35397),
      tn = cJ(751),
      gn = cJ(10183);

    function pn() {
      const JJ = eJ.d.get("clientEscMenuOptions"),
        ZJ = (0, hn.s)(JJ);
      return {
        mouse: (0, Rn.isMobile)() ? ZJ : JJ.mouseSensitivity,
        touch: ZJ,
        fovPercent: JJ.cameraFOV
      }
    }

    function qn() {
      const JJ = eJ.d.get("clientEscMenuOptions"),
        ZJ = eJ.d.get("isTouchScreen") ? (0, hn.s)(JJ) : JJ.mouseSensitivity,
        cJ = pn().mouse;
      return cJ > 0 ? ZJ / cJ : 1
    }

    function jn(JJ) {
      const ZJ = () => {
        JJ.setSoundPrefs(eJ.d.get("soundVolume"), eJ.d.get("soundOnFromAd"))
      };
      let cJ = null;
      const sJ = () => {
        const {
          showFog: ZJ,
          enableLighting: sJ,
          fogChunkDistance: nJ,
          chunkFadeIn: WJ
        } = eJ.d.get("clientEscMenuOptions"), PJ = {
          showFog: ZJ,
          lighting: sJ,
          fogChunks: nJ,
          chunkFade: WJ,
          cellLight: (0, Fn.k)("cellLight") ? (0, Fn.k)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        cJ && (0, SJ.oe)(cJ) === (0, SJ.oe)(PJ) && cJ.fogChunks === nJ || (cJ = PJ, JJ.setEnvPrefs(cJ))
      };
      let nJ = null;
      const PJ = () => {
        const ZJ = function() {
          const JJ = eJ.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: eJ.d.get("areNametagsHidden"),
            crouchToggle: JJ.crouchIsToggle,
            bhopDisabled: JJ.disableBunnyHopping,
            disableBobbing: JJ.disableBobbing,
            ezTowering: JJ.ezTowering ? (0, Sn.f)() : null,
            ezBridging: JJ.ezBridging,
            showChunkBorders: JJ.showChunkBorders,
            touchWalk: !(0, gn.f)(),
            edgeGuard: JJ.touchEdgeGuard,
            edgeGuardLong: (0, tn.b)(),
            nametagCutDistance: (0, Cn.f)()
          }
        }();
        (0, aJ.ue)(nJ, ZJ) || (nJ = ZJ, JJ.setUiPrefs(ZJ))
      };
      let xJ = null;
      const FJ = () => {
        const ZJ = pn();
        (0, aJ.ue)(xJ, ZJ) || (xJ = ZJ, JJ.setLookPrefs(ZJ))
      };
      ZJ(), sJ(), PJ(), FJ();
      const iJ = [(0, WJ.k)("appManagerUpdated|soundVolume", ZJ), (0, WJ.k)("appManagerUpdated|soundOnFromAd", ZJ), (0, WJ.k)("appManagerUpdated|clientEscMenuOptions", (() => {
        sJ(), PJ(), FJ()
      })), (0, WJ.k)(gn.d, PJ), (0, WJ.k)("appManagerUpdated|enabledDebugFeatures", sJ), (0, WJ.k)("appManagerUpdated|areNametagsHidden", PJ), (0, WJ.k)("appManagerUpdated|showDistantNametags", PJ)];
      return () => {
        for (const JJ of iJ) JJ()
      }
    }
    var In = cJ(42878),
      wn = cJ(42881);
    var Ln = (0, wn.b)("lend"),
      An = (0, wn.b)("starting"),
      bn = (0, wn.b)("generation"),
      En = (0, wn.b)("end");
    class Hn {
      constructor(JJ) {
        this.deps = JJ, Object.defineProperty(this, En, {
          value: an
        }), Object.defineProperty(this, Ln, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, An, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, bn, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, In.e)(this, Ln)[Ln] || (0, In.e)(this, An)[An]
      }
      async start(JJ) {
        if (this.active) return "busy";
        const ZJ = (0, In.e)(this, bn)[bn];
        (0, In.e)(this, An)[An] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, In.e)(this, An)[An] = !1
        }
        if (ZJ !== (0, In.e)(this, bn)[bn]) return "refused";
        const cJ = this.deps.beginSave();
        if (!cJ) return "refused";
        const eJ = Number(BigInt.asUintN(32, JJ)),
          sJ = Number(BigInt.asUintN(32, JJ >> 32n));
        let nJ = "refused";
        return this.deps.recorderCall(((JJ, ZJ) => {
          const WJ = cJ.editState,
            PJ = JJ.stage(WJ.length);
          0 !== PJ ? (new Uint8Array(ZJ.buffer, PJ, WJ.length).set(WJ), JJ.OnJ(cJ.headLen, eJ, sJ) && (nJ = "sealing")) : nJ = "tooLarge"
        }), !0), "sealing" !== nJ ? (cJ.end(), nJ) : ((0, In.e)(this, Ln)[Ln] = cJ, "sealing")
      }
      beforeRecorderStep() {
        const JJ = (0, In.e)(this, Ln)[Ln];
        if (!JJ) return null;
        let ZJ = -1,
          cJ = 0;
        if (!this.deps.recorderCall((JJ => {
            ZJ = JJ.KnJ(), ZJ > 0 && (cJ = JJ.lnJ())
          }))) return (0, In.e)(this, En)[En](JJ, "stopped");
        if (ZJ < 0) return (0, In.e)(this, En)[En](JJ, "read");
        if (0 === ZJ) return null;
        const eJ = JJ.head(cJ, ZJ);
        let sJ = !1;
        if (eJ && this.deps.recorderCall(((JJ, cJ) => {
            const nJ = JJ.stage(ZJ);
            0 !== nJ && (new Uint8Array(cJ.buffer, nJ, ZJ).set(eJ), sJ = !0)
          }), !0), sJ) return null;
        const nJ = JJ.givenUp();
        this.deps.recorderCall((JJ => {
          JJ.NnJ()
        }));
        const WJ = (0, In.e)(this, En)[En](JJ, nJ ? "givenUp" : "stopped");
        return nJ && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), WJ
      }
      stop() {
        (0, In.e)(this, bn)[bn]++;
        const JJ = (0, In.e)(this, Ln)[Ln];
        JJ && (this.deps.recorderCall((JJ => {
          JJ.NnJ()
        })), (0, In.e)(this, En)[En](JJ, "stopped"))
      }
    }

    function an(JJ, ZJ) {
      return (0, In.e)(this, Ln)[Ln] = null, JJ.end(), ZJ
    }

    function vn(JJ, ZJ) {
      const cJ = new Uint8Array(4),
        eJ = new DataView(cJ.buffer);
      return eJ.setUint8(0, JJ ? 1 : 0), eJ.setUint16(2, Math.max(0, Math.min(65535, Math.round(ZJ))), !0), cJ
    }

    function zn(JJ, ZJ) {
      return JJ > function(JJ) {
        return 16777216 + 314572.8 * Math.max(0, JJ)
      }(ZJ) + 33554432
    }
    let Qn = null;

    function Vn(JJ) {
      return Qn ??= async function(JJ) {
        const ZJ = JJ.loadInFlight();
        ZJ && await ZJ.catch((() => {}));
        if (JJ.trapped()) return "trapped";
        if (JJ.busy() || !zn(JJ.memoryBytes(), JJ.clipSeconds())) return "Ih";
        JJ.unload();
        let cJ = !1;
        try {
          cJ = await JJ.load()
        } catch {
          cJ = !1
        }
        if (!cJ) return JJ.trapped() ? "trapped" : JJ.KC() ? "KC" : "failed";
        return "recycled"
      }(JJ).finally((() => {
        Qn = null
      })), Qn
    }
    const Gn = "Replay recording couldn't load, so try again.",
      kn = "Replay recording stopped working, so reload the page to record replays again.",
      dn = new Set([SJ.Yc.ToggleRecording, SJ.Yc.SaveClip]);
    var Mn = (0, wn.b)("bindings"),
      Yn = (0, wn.b)("module"),
      un = (0, wn.b)("memory"),
      On = (0, wn.b)("trapped"),
      Kn = (0, wn.b)("KC"),
      Nn = (0, wn.b)("recycleDue"),
      yn = (0, wn.b)("loading"),
      Dn = (0, wn.b)("generation"),
      Bn = (0, wn.b)("viewDrawn"),
      rn = (0, wn.b)("clip"),
      mn = (0, wn.b)("session"),
      fn = (0, wn.b)("control"),
      Xn = (0, wn.b)("deferred"),
      Un = (0, wn.b)("coreU8"),
      Tn = (0, wn.b)("coreU32"),
      JW = (0, wn.b)("moduleU8"),
      ZW = (0, wn.b)("edited"),
      cW = (0, wn.b)("sendSession"),
      eW = (0, wn.b)("checkNotInEvents"),
      sW = (0, wn.b)("clipping"),
      nW = (0, wn.b)("busy"),
      WW = (0, wn.b)("use"),
      PW = (0, wn.b)("ensureLoaded"),
      xW = (0, wn.b)("loadOnce"),
      FW = (0, wn.b)("recycleAfterStep"),
      iW = (0, wn.b)("settleRecycle"),
      hW = (0, wn.b)("load"),
      SW = (0, wn.b)("attach"),
      RW = (0, wn.b)("resendHeld"),
      CW = (0, wn.b)("recycle"),
      tW = (0, wn.b)("send"),
      gW = (0, wn.b)("unload"),
      pW = (0, wn.b)("dropModule"),
      qW = (0, wn.b)("coreBytes"),
      jW = (0, wn.b)("coreWords"),
      IW = (0, wn.b)("moduleBytes"),
      wW = (0, wn.b)("loadFailed"),
      LW = (0, wn.b)("call"),
      AW = (0, wn.b)("guard"),
      bW = (0, wn.b)("trapOn");
    class EW {
      constructor(JJ) {
        this.deps = JJ, Object.defineProperty(this, bW, {
          value: XW
        }), Object.defineProperty(this, AW, {
          value: fW
        }), Object.defineProperty(this, LW, {
          value: mW
        }), Object.defineProperty(this, wW, {
          value: rW
        }), Object.defineProperty(this, IW, {
          value: BW
        }), Object.defineProperty(this, jW, {
          value: DW
        }), Object.defineProperty(this, qW, {
          value: yW
        }), Object.defineProperty(this, pW, {
          value: NW
        }), Object.defineProperty(this, gW, {
          value: lW
        }), Object.defineProperty(this, tW, {
          value: KW
        }), Object.defineProperty(this, CW, {
          value: OW
        }), Object.defineProperty(this, RW, {
          value: uW
        }), Object.defineProperty(this, SW, {
          value: YW
        }), Object.defineProperty(this, hW, {
          value: MW
        }), Object.defineProperty(this, iW, {
          value: dW
        }), Object.defineProperty(this, FW, {
          value: kW
        }), Object.defineProperty(this, xW, {
          value: GW
        }), Object.defineProperty(this, PW, {
          value: VW
        }), Object.defineProperty(this, WW, {
          value: QW
        }), Object.defineProperty(this, nW, {
          value: zW
        }), Object.defineProperty(this, sW, {
          value: vW
        }), Object.defineProperty(this, eW, {
          value: aW
        }), Object.defineProperty(this, cW, {
          value: HW
        }), Object.defineProperty(this, Mn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Yn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, un, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, On, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Kn, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Nn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, yn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Dn, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Bn, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, rn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Xn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Un, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Tn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, JW, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ZW, {
          writable: !0,
          value: void 0
        }), (0, In.e)(this, ZW)[ZW] = new Hn({
          ensureLoaded: () => (0, In.e)(this, PW)[PW](),
          recorderCall: (JJ, ZJ) => {
            ZJ && (0, In.e)(this, eW)[eW]("an edited save's stage");
            const cJ = (0, In.e)(this, LW)[LW](((ZJ, cJ) => (JJ(ZJ, cJ), !0)));
            return null !== cJ && void 0 !== cJ && cJ
          },
          beginSave: JJ.beginSave,
          givenUp: JJ.givenUp
        })
      }
      get active() {
        return null !== (0, In.e)(this, Yn)[Yn]
      }
      get trapped() {
        return (0, In.e)(this, On)[On]
      }
      get loading() {
        return null !== (0, In.e)(this, yn)[yn]
      }
      prefetch() {
        (0, In.e)(this, Kn)[Kn] || (0, In.e)(this, On)[On] || (0, In.e)(this, Yn)[Yn] || (0, In.e)(this, yn)[yn] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, In.e)(this, Bn)[Bn] = !0, (0, In.e)(this, sW)[sW]() && (0, In.e)(this, WW)[WW]()
      }
      prefs(JJ, ZJ) {
        (0, In.e)(this, rn)[rn] = {
          on: JJ,
          seconds: ZJ
        }, (0, In.e)(this, tW)[tW](SJ.Sc.Prefs, vn(JJ, ZJ)), JJ && (0, In.e)(this, Bn)[Bn] && (0, In.e)(this, WW)[WW]()
      }
      control(JJ) {
        const ZJ = function(JJ) {
          return new Uint8Array([JJ, 0, 0, 0])
        }(JJ);
        if (dn.has(JJ)) {
          if (!(0, In.e)(this, On)[On]) return (0, In.e)(this, Yn)[Yn] ? void(0, In.e)(this, tW)[tW](SJ.Sc.Control, ZJ) : ((0, In.e)(this, fn)[fn] = ZJ, void(0, In.e)(this, WW)[WW]());
          this.deps.failed(kn)
        } else(0, In.e)(this, Kn)[Kn] || this.deps.coreCommand(SJ.Sc.Control, ZJ)
      }
      session(JJ) {
        (0, In.e)(this, mn)[mn] = JJ, (0, In.e)(this, cW)[cW](JJ)
      }
      filePartDone(JJ, ZJ) {
        (0, In.e)(this, tW)[tW](SJ.Sc.FilePartDone, function(JJ, ZJ) {
          const cJ = new Uint8Array(8),
            eJ = new DataView(cJ.buffer);
          return eJ.setUint32(0, JJ, !0), eJ.setUint32(4, ZJ, !0), cJ
        }(JJ, ZJ))
      }
      fileDone(JJ) {
        return (0, In.e)(this, tW)[tW](SJ.Sc.FileDone, function(JJ) {
          const ZJ = new Uint8Array(4);
          return new DataView(ZJ.buffer).setUint32(0, JJ, !0), ZJ
        }(JJ)), (0, In.e)(this, FW)[FW]()
      }
      saveEdited(JJ) {
        return (0, In.e)(this, eW)[eW]("saveEdited"), (0, In.e)(this, ZW)[ZW].start(JJ)
      }
      afterFrame() {
        if (!(0, In.e)(this, Yn)[Yn]) return;
        "read" === (0, In.e)(this, ZW)[ZW].beforeRecorderStep() && (0, In.e)(this, FW)[FW]();
        const JJ = (0, In.e)(this, Nn)[Nn];
        (0, In.e)(this, Nn)[Nn] = null;
        const ZJ = (0, In.e)(this, Yn)[Yn],
          cJ = (0, In.e)(this, un)[un];
        if (!ZJ || !cJ) return void(null === JJ || void 0 === JJ || JJ.resolve((0, In.e)(this, On)[On] ? "trapped" : "Ih"));
        const {
          core: eJ
        } = this.deps, sJ = eJ.BnJ(2);
        let nJ, WJ, PJ, xJ, FJ = 0,
          iJ = 0;
        if (0 !== sJ) {
          var hJ, SJ;
          const JJ = (0, In.e)(this, jW)[jW]();
          FJ = null !== (hJ = JJ[sJ >>> 2]) && void 0 !== hJ ? hJ : 0, iJ = null !== (SJ = JJ[1 + (sJ >>> 2)]) && void 0 !== SJ ? SJ : 0
        }
        try {
          if (iJ > 0) {
            const JJ = ZJ.feed(iJ);
            0 !== JJ && (0, In.e)(this, IW)[IW](cJ).set((0, In.e)(this, qW)[qW]().subarray(FJ, FJ + iJ), JJ)
          }
          nJ = ZJ.step(), WJ = ZJ.rnJ(), PJ = ZJ.mnJ(), xJ = ZJ.fnJ()
        } catch (RJ) {
          if (!(0, In.e)(this, bW)[bW](RJ)) throw null === JJ || void 0 === JJ || JJ.resolve("Ih"), RJ;
          return void(null === JJ || void 0 === JJ || JJ.resolve("trapped"))
        }
        if (nJ > 0) {
          const JJ = eJ.XnJ(2, nJ);
          0 !== JJ && (0, In.e)(this, qW)[qW]().set((0, In.e)(this, IW)[IW](cJ).subarray(WJ, WJ + nJ), JJ)
        }
        if (PJ > 0) {
          (0, In.e)(this, Xn)[Xn] = [];
          try {
            this.deps.events(new Uint8Array(cJ.buffer, xJ, PJ), cJ)
          } catch (RJ) {
            throw null === JJ || void 0 === JJ || JJ.resolve("Ih"), RJ
          } finally {
            const JJ = (0, In.e)(this, Xn)[Xn];
            (0, In.e)(this, Xn)[Xn] = null;
            for (const [ZJ, cJ] of JJ)(0, In.e)(this, tW)[tW](ZJ, cJ)
          }
        }
        if (!(0, In.e)(this, sW)[sW]() && !(0, In.e)(this, nW)[nW]()) return (0, In.e)(this, gW)[gW](), void(null === JJ || void 0 === JJ || JJ.resolve("Ih"));
        null === JJ || void 0 === JJ || JJ.resolve((0, In.e)(this, CW)[CW]())
      }
      dispose() {
        (0, In.e)(this, Kn)[Kn] = !0, (0, In.e)(this, gW)[gW]()
      }
    }

    function HW(JJ) {
      (0, In.e)(this, tW)[tW](SJ.Sc.Session, function(JJ) {
        const ZJ = new TextEncoder,
          cJ = ZJ.encode(JJ.game).subarray(0, 65535),
          eJ = ZJ.encode(JJ.lobby).subarray(0, 65535),
          sJ = new Uint8Array(22 + cJ.length + 2 + eJ.length),
          nJ = new DataView(sJ.buffer);
        nJ.setFloat64(0, JJ.unixMs, !0), nJ.setBigUint64(8, BigInt.asUintN(64, JJ.session), !0), nJ.setUint8(16, JJ.lobbyType);
        let WJ = 20;
        for (const PJ of [cJ, eJ]) nJ.setUint16(WJ, PJ.length, !0), sJ.set(PJ, WJ + 2), WJ += 2 + PJ.length;
        return sJ
      }({
        ...JJ,
        unixMs: this.deps.unixNow()
      }))
    }

    function aW(JJ) {
      false
    }

    function vW() {
      var JJ, ZJ;
      return null !== (JJ = null === (ZJ = (0, In.e)(this, rn)[rn]) || void 0 === ZJ ? void 0 : ZJ.on) && void 0 !== JJ && JJ
    }

    function zW() {
      const JJ = (0, In.e)(this, Yn)[Yn];
      let ZJ = !0;
      if (JJ) try {
        ZJ = JJ.busy()
      } catch (cJ) {
        if (!(0, In.e)(this, bW)[bW](cJ)) throw cJ
      }
      return ZJ || (0, In.e)(this, ZW)[ZW].active
    }
    async function QW() {
      !(0, In.e)(this, Kn)[Kn] && this.deps.allowed() ? await (0, In.e)(this, PW)[PW]() : (0, In.e)(this, fn)[fn] = null
    }

    function VW() {
      return (0, In.e)(this, On)[On] || (0, In.e)(this, Kn)[Kn] ? Promise.resolve(!1) : (0, In.e)(this, Yn)[Yn] ? Promise.resolve(!0) : ((0, In.e)(this, yn)[yn] ??= (0, In.e)(this, xW)[xW](), (0, In.e)(this, yn)[yn])
    }
    async function GW() {
      let JJ = !1;
      try {
        return JJ = await (0, In.e)(this, hW)[hW](), JJ
      } finally {
        JJ || ((0, In.e)(this, fn)[fn] = null), (0, In.e)(this, yn)[yn] = null
      }
    }

    function kW() {
      if (!(0, In.e)(this, Yn)[Yn]) return Promise.resolve((0, In.e)(this, On)[On] ? "trapped" : "Ih");
      if (!(0, In.e)(this, Nn)[Nn]) {
        let JJ = () => {};
        const ZJ = new Promise((ZJ => {
          JJ = ZJ
        }));
        (0, In.e)(this, Nn)[Nn] = {
          promise: ZJ,
          resolve: JJ
        }
      }
      return (0, In.e)(this, Nn)[Nn].promise
    }

    function dW(JJ) {
      const ZJ = (0, In.e)(this, Nn)[Nn];
      (0, In.e)(this, Nn)[Nn] = null, null === ZJ || void 0 === ZJ || ZJ.resolve(JJ)
    }
    async function MW() {
      let JJ = (0, In.e)(this, Mn)[Mn];
      if (!JJ) {
        const ZJ = (0, In.e)(this, Dn)[Dn];
        try {
          JJ = await this.deps.load()
        } catch (cJ) {
          return ZJ === (0, In.e)(this, Dn)[Dn] && await (0, In.e)(this, wW)[wW](cJ), !1
        }
        if (ZJ !== (0, In.e)(this, Dn)[Dn]) return this.deps.unload(), !1;
        const eJ = JJ,
          sJ = (0, In.e)(this, AW)[AW]((() => eJ.UnJ()));
        if (void 0 === sJ) return !1;
        const nJ = this.deps.core.TnJ();
        if (sJ !== nJ) return await (0, In.e)(this, wW)[wW](new Error(`recorder port version ${sJ}, the core's ${nJ}`)), !1;
        (0, In.e)(this, Mn)[Mn] = JJ
      }
      const ZJ = JJ;
      try {
        if (!(0, In.e)(this, AW)[AW]((() => ((0, In.e)(this, Yn)[Yn] = new ZJ.onJ, (0, In.e)(this, un)[un] = ZJ.ynJ(), !0)))) return !1;
        (0, In.e)(this, RW)[RW]();
        const JJ = (0, In.e)(this, fn)[fn];
        return (0, In.e)(this, fn)[fn] = null, JJ && (0, In.e)(this, tW)[tW](SJ.Sc.Control, JJ), (0, In.e)(this, SW)[SW]()
      } catch (cJ) {
        return (0, In.e)(this, gW)[gW](), await (0, In.e)(this, wW)[wW](cJ), !1
      }
    }

    function YW() {
      return this.deps.core.JWJ(0), 1 === this.deps.core.JWJ(1) || ((0, In.e)(this, gW)[gW](), this.deps.failed(Gn), !1)
    }

    function uW() {
      (0, In.e)(this, rn)[rn] && (0, In.e)(this, tW)[tW](SJ.Sc.Prefs, vn((0, In.e)(this, rn)[rn].on, (0, In.e)(this, rn)[rn].seconds)), (0, In.e)(this, mn)[mn] && (0, In.e)(this, cW)[cW]((0, In.e)(this, mn)[mn])
    }

    function OW() {
      return Vn({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var JJ, ZJ;
          return null !== (JJ = null === (ZJ = (0, In.e)(this, rn)[rn]) || void 0 === ZJ ? void 0 : ZJ.seconds) && void 0 !== JJ ? JJ : 0
        },
        trapped: () => (0, In.e)(this, On)[On],
        busy: () => (0, In.e)(this, nW)[nW](),
        loadInFlight: () => (0, In.e)(this, yn)[yn],
        KC: () => (0, In.e)(this, Kn)[Kn],
        unload: () => {
          (0, In.e)(this, gW)[gW]()
        },
        load: () => (0, In.e)(this, PW)[PW]()
      })
    }

    function KW(JJ, ZJ) {
      (0, In.e)(this, Xn)[Xn] ? (0, In.e)(this, Xn)[Xn].push([JJ, ZJ]): (0, In.e)(this, LW)[LW](((cJ, eJ) => {
        const sJ = cJ.DnJ(ZJ.length);
        0 !== sJ && (new Uint8Array(eJ.buffer, sJ, ZJ.length).set(ZJ), cJ.command(JJ, ZJ.length))
      }))
    }

    function lW() {
      (0, In.e)(this, Dn)[Dn]++, (0, In.e)(this, iW)[iW]("Ih"), (0, In.e)(this, ZW)[ZW].stop(), this.deps.core.JWJ(0), (0, In.e)(this, pW)[pW](), (0, In.e)(this, On)[On] || ((0, In.e)(this, Mn)[Mn] = null, this.deps.unload())
    }

    function NW() {
      (0, In.e)(this, LW)[LW]((JJ => {
        JJ.free()
      })), (0, In.e)(this, Yn)[Yn] = null, (0, In.e)(this, un)[un] = null, (0, In.e)(this, JW)[JW] = null
    }

    function yW() {
      var JJ;
      const ZJ = this.deps.coreBuffer();
      return (null === (JJ = (0, In.e)(this, Un)[Un]) || void 0 === JJ ? void 0 : JJ.buffer) !== ZJ && ((0, In.e)(this, Un)[Un] = new Uint8Array(ZJ)), (0, In.e)(this, Un)[Un]
    }

    function DW() {
      var JJ;
      const ZJ = this.deps.coreBuffer();
      return (null === (JJ = (0, In.e)(this, Tn)[Tn]) || void 0 === JJ ? void 0 : JJ.buffer) !== ZJ && ((0, In.e)(this, Tn)[Tn] = new Uint32Array(ZJ, 0, ZJ.byteLength >>> 2)), (0, In.e)(this, Tn)[Tn]
    }

    function BW(JJ) {
      var ZJ;
      const cJ = JJ.buffer;
      return (null === (ZJ = (0, In.e)(this, JW)[JW]) || void 0 === ZJ ? void 0 : ZJ.buffer) !== cJ && ((0, In.e)(this, JW)[JW] = new Uint8Array(cJ)), (0, In.e)(this, JW)[JW]
    }
    async function rW(JJ) {
      await this.deps.staleOr(JJ, (() => {
        this.deps.failed(Gn)
      }))
    }

    function mW(JJ) {
      const ZJ = (0, In.e)(this, Yn)[Yn],
        cJ = (0, In.e)(this, un)[un];
      if (ZJ && cJ) return (0, In.e)(this, AW)[AW]((() => JJ(ZJ, cJ)))
    }

    function fW(JJ) {
      if (!(0, In.e)(this, On)[On]) try {
        return JJ()
      } catch (ZJ) {
        if (!(0, In.e)(this, bW)[bW](ZJ)) throw ZJ;
        return
      }
    }

    function XW(JJ) {
      return JJ instanceof WebAssembly.RuntimeError && ((0, In.e)(this, On)[On] = !0, (0, In.e)(this, Yn)[Yn] = null, (0, In.e)(this, un)[un] = null, (0, In.e)(this, JW)[JW] = null, (0, In.e)(this, Mn)[Mn] = null, (0, In.e)(this, fn)[fn] = null, (0, In.e)(this, iW)[iW]("trapped"), this.deps.core.JWJ(0), (0, In.e)(this, ZW)[ZW].stop(), this.deps.crash(this.deps.markTrapped(JJ)), this.deps.failed(kn), !0)
    }
    var UW = cJ(40227);
    const TW = new Map([
      ["skyblock", () => cJ.e(60).then((() => cJ(40224)))]
    ]);

    function oW(JJ) {
      const ZJ = TW.get(JJ);
      return ZJ ? ZJ().then((() => {
        const ZJ = (0, UW.d)(JJ);
        if (!ZJ) throw new Error(`${JJ}'s replay hook module registered no hook`);
        return ZJ
      })) : null
    }
    class JP {
      constructor(JJ) {
        this.deps = JJ, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(JJ) {
        if (this.pending.clear(), JJ === this.game && null !== this.hook) return void(this.all = !0);
        const ZJ = ++this.generation;
        this.game = JJ, this.hook = null, this.all = !1;
        const cJ = this.deps.loadHook(JJ);
        null === cJ || void 0 === cJ || cJ.then((JJ => {
          ZJ === this.generation && (this.hook = JJ, this.all = !0)
        }), (JJ => {
          ZJ === this.generation && this.deps.onError(JJ)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(JJ) {
        null === this.hook || this.all || this.pending.set(JJ, !0)
      }
      entityInfoChanged(JJ) {
        null === this.hook || this.all || this.pending.has(JJ) || this.pending.set(JJ, !1)
      }
      flush(JJ) {
        const {
          hook: ZJ
        } = this;
        if (null === ZJ || !JJ || !this.all && 0 === this.pending.size) return;
        const cJ = this.deps.cmd();
        if (null === cJ) return;
        const {
          api: eJ
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: JJ,
            count: ZJ
          } = oc(eJ, this.ids);
          this.ids = JJ;
          for (let cJ = 0; cJ < ZJ; cJ++) this.pending.set(JJ[cJ], !0)
        }
        const sJ = this.ids = Je(this.ids, this.pending.size);
        let nJ = 0;
        for (const FJ of this.pending.keys()) sJ[nJ++] = FJ;
        const WJ = [],
          PJ = Ze(eJ, sJ, nJ, ((JJ, ZJ) => {
            null !== ZJ && WJ.push({
              serverId: JJ,
              info: ZJ,
              spawned: !0 === this.pending.get(JJ)
            })
          }));
        if (PJ) {
          this.pending.clear();
          for (const {
              serverId: JJ,
              info: eJ,
              spawned: sJ
            }
            of WJ) try {
            ZJ(eJ, {
              setFacingTolerance: ZJ => {
                null === ZJ && sJ || wc(cJ, JJ, ZJ) || this.pending.set(JJ, sJ)
              }
            })
          } catch (xJ) {
            this.deps.onError(xJ)
          }
        }
      }
    }
    var ZP = (0, wn.b)("bindings"),
      cP = (0, wn.b)("module"),
      eP = (0, wn.b)("memory"),
      sP = (0, wn.b)("trapped"),
      nP = (0, wn.b)("generation"),
      WP = (0, wn.b)("loading"),
      PP = (0, wn.b)("lend"),
      xP = (0, wn.b)("givenUp"),
      FP = (0, wn.b)("afterSave"),
      iP = (0, wn.b)("opens"),
      hP = (0, wn.b)("saveAskedAt"),
      SP = (0, wn.b)("unload"),
      RP = (0, wn.b)("dropModule"),
      CP = (0, wn.b)("loadFailed"),
      tP = (0, wn.b)("saveReadsBody"),
      gP = (0, wn.b)("command"),
      pP = (0, wn.b)("call"),
      qP = (0, wn.b)("guard"),
      jP = (0, wn.b)("trapOn");
    class IP {
      constructor(JJ) {
        this.deps = JJ, Object.defineProperty(this, jP, {
          value: vP
        }), Object.defineProperty(this, qP, {
          value: aP
        }), Object.defineProperty(this, pP, {
          value: HP
        }), Object.defineProperty(this, gP, {
          value: EP
        }), Object.defineProperty(this, tP, {
          get: bP,
          set: void 0
        }), Object.defineProperty(this, CP, {
          value: AP
        }), Object.defineProperty(this, RP, {
          value: LP
        }), Object.defineProperty(this, SP, {
          value: wP
        }), Object.defineProperty(this, ZP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, eP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sP, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, nP, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, WP, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, PP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, FP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, iP, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, hP, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, In.e)(this, cP)[cP] && null === (0, In.e)(this, FP)[FP]
      }
      async open(JJ, ZJ) {
        if ((0, In.e)(this, sP)[sP]) return SJ.gd.ModuleTrap;
        let cJ = (0, In.e)(this, ZP)[ZP];
        if (!cJ) {
          const JJ = (0, In.e)(this, nP)[nP];
          (0, In.e)(this, WP)[WP]++;
          try {
            cJ = await this.deps.load()
          } catch (sJ) {
            return (0, In.e)(this, WP)[WP]--, JJ !== (0, In.e)(this, nP)[nP] ? "stopped" : (0, In.e)(this, CP)[CP](sJ, ZJ)
          }
          if ((0, In.e)(this, WP)[WP]--, JJ !== (0, In.e)(this, nP)[nP]) return (0, In.e)(this, ZP)[ZP] || 0 !== (0, In.e)(this, WP)[WP] || (0, In.e)(this, sP)[sP] || this.deps.unload(), "stopped";
          if ((0, In.e)(this, sP)[sP]) return SJ.gd.ModuleTrap;
          const eJ = cJ.UnJ(),
            nJ = this.deps.core.TnJ();
          if (eJ !== nJ) return (0, In.e)(this, CP)[CP](new Error(`replay port version ${eJ}, the core's ${nJ}`), ZJ);
          (0, In.e)(this, ZP)[ZP] = cJ
        }
        if (!(0, In.e)(this, cP)[cP]) {
          const JJ = cJ;
          if (!(0, In.e)(this, qP)[qP]((() => {
              (0, In.e)(this, cP)[cP] = new JJ.cWJ, (0, In.e)(this, eP)[eP] = JJ.eWJ()
            }))) return SJ.gd.ModuleTrap
        }
        let eJ = !1;
        return (0, In.e)(this, pP)[pP](((ZJ, cJ) => {
          null !== (0, In.e)(this, FP)[FP] && ZJ.step(0, 0);
          const sJ = ZJ.stage(JJ.length);
          0 !== sJ && (new Uint8Array(cJ.buffer, sJ, JJ.length).set(JJ), ZJ.open(), (0, In.e)(this, xP)[xP] = (0, In.e)(this, PP)[PP], (0, In.e)(this, FP)[FP] = null, (0, In.e)(this, iP)[iP]++, eJ = !0)
        })) ? eJ ? "opening" : SJ.gd.TooLarge : SJ.gd.ModuleTrap
      }
      beforeFrame(JJ) {
        const ZJ = (0, In.e)(this, cP)[cP],
          cJ = (0, In.e)(this, eP)[eP];
        if (!ZJ || !cJ || null !== (0, In.e)(this, FP)[FP]) return;
        const {
          core: eJ
        } = this.deps, sJ = eJ.sWJ(JJ);
        if (sJ < 0) return;
        const nJ = Math.floor(sJ);
        let WJ, PJ;
        try {
          WJ = ZJ.step(nJ, sJ - nJ), PJ = ZJ.rnJ()
        } catch (FJ) {
          return void(0, In.e)(this, jP)[jP](FJ)
        }
        const xJ = eJ.XnJ(1, WJ);
        if (0 === xJ) {
          const JJ = (0, In.e)(this, pP)[pP]((JJ => {
            JJ.close()
          }));
          if (!JJ) return;
          return (0, In.e)(this, tP)[tP] ? (0, In.e)(this, FP)[FP] = "drop" : (0, In.e)(this, RP)[RP](), void eJ.nWJ(SJ.gd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), xJ, WJ).set(new Uint8Array(cJ.buffer, PJ, WJ))
      }
      play() {
        (0, In.e)(this, gP)[gP]((JJ => {
          JJ.play()
        }))
      }
      pause() {
        (0, In.e)(this, gP)[gP]((JJ => {
          JJ.pause()
        }))
      }
      seek(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, In.e)(this, gP)[gP]((cJ => {
          cJ.seek(JJ, ZJ)
        }))
      }
      setMark(JJ, ZJ) {
        return (0, In.e)(this, gP)[gP]((cJ => {
          cJ.WWJ(JJ, ZJ)
        }))
      }
      addKeyframe(JJ, ZJ) {
        return (0, In.e)(this, gP)[gP]((cJ => {
          cJ.PWJ(JJ[0], JJ[1], JJ[2], ZJ[0], ZJ[1], ZJ[2])
        }))
      }
      setKeyframe(JJ, ZJ) {
        return (0, In.e)(this, gP)[gP]((cJ => {
          cJ.xWJ(JJ, ZJ)
        }))
      }
      moveKeyframe(JJ, ZJ) {
        return (0, In.e)(this, gP)[gP]((cJ => {
          cJ.FWJ(JJ, ZJ)
        }))
      }
      deleteKeyframes(JJ, ZJ) {
        return (0, In.e)(this, gP)[gP]((cJ => {
          cJ.iWJ(JJ, ZJ)
        }))
      }
      crop(JJ, ZJ) {
        return null === (0, In.e)(this, PP)[PP] && (0, In.e)(this, gP)[gP]((cJ => {
          cJ.crop(JJ, ZJ)
        }))
      }
      beginSave() {
        const JJ = (0, In.e)(this, hP)[hP];
        if ((0, In.e)(this, hP)[hP] = null, null !== JJ && JJ !== (0, In.e)(this, iP)[iP]) return null;
        let ZJ = 0,
          cJ = null;
        if ((0, In.e)(this, pP)[pP](((JJ, eJ) => {
            ZJ = JJ.save(), 0 !== ZJ && (cJ = new Uint8Array(eJ.buffer, JJ.hWJ(), JJ.SWJ()).slice())
          })), 0 === ZJ || !cJ) return null;
        const eJ = {
          headLen: ZJ,
          editState: cJ,
          givenUp: () => (0, In.e)(this, xP)[xP] === eJ,
          head: (JJ, ZJ) => {
            if ((0, In.e)(this, PP)[PP] !== eJ || !(0, In.e)(this, tP)[tP]) return null;
            let cJ = null;
            return (0, In.e)(this, pP)[pP](((eJ, sJ) => {
              const nJ = eJ.RWJ();
              0 !== nJ && JJ >= 0 && ZJ >= 0 && JJ + ZJ <= nJ && (cJ = new Uint8Array(sJ.buffer, eJ.CWJ() + JJ, ZJ))
            })), cJ
          },
          end: () => {
            if ((0, In.e)(this, PP)[PP] !== eJ) return;
            (0, In.e)(this, PP)[PP] = null, (0, In.e)(this, xP)[xP] = null, (0, In.e)(this, pP)[pP]((JJ => {
              JJ.tWJ()
            }));
            const JJ = (0, In.e)(this, FP)[FP];
            (0, In.e)(this, FP)[FP] = null, "unload" === JJ ? (0, In.e)(this, SP)[SP]() : "drop" === JJ && (0, In.e)(this, RP)[RP]()
          }
        };
        return (0, In.e)(this, PP)[PP] = eJ, eJ
      }
      askSave() {
        (0, In.e)(this, hP)[hP] = (0, In.e)(this, iP)[iP]
      }
      setSpeed(JJ) {
        (0, In.e)(this, gP)[gP]((ZJ => {
          ZJ.gWJ(JJ)
        }))
      }
      setCameraMode(JJ) {
        (0, In.e)(this, gP)[gP]((ZJ => {
          ZJ.pWJ(JJ)
        }))
      }
      close() {
        (0, In.e)(this, gP)[gP]((JJ => {
          JJ.close()
        }))
      }
      stop() {
        (0, In.e)(this, nP)[nP]++, (0, In.e)(this, tP)[tP] && ((0, In.e)(this, pP)[pP]((JJ => {
          JJ.close()
        })), (0, In.e)(this, cP)[cP]) ? (0, In.e)(this, FP)[FP] = "unload" : (0, In.e)(this, SP)[SP]()
      }
    }

    function wP() {
      (0, In.e)(this, RP)[RP](), (0, In.e)(this, sP)[sP] || ((0, In.e)(this, ZP)[ZP] = null, this.deps.unload())
    }

    function LP() {
      (0, In.e)(this, pP)[pP]((JJ => {
        JJ.free()
      })), (0, In.e)(this, cP)[cP] = null, (0, In.e)(this, eP)[eP] = null
    }
    async function AP(JJ, ZJ) {
      return await this.deps.staleOr(JJ, (() => {}), {
        beforeReload: ZJ
      }) ? "reloading" : SJ.gd.ModuleLoad
    }

    function bP() {
      return null !== (0, In.e)(this, PP)[PP] && (0, In.e)(this, xP)[xP] !== (0, In.e)(this, PP)[PP]
    }

    function EP(JJ) {
      return null === (0, In.e)(this, FP)[FP] && (0, In.e)(this, pP)[pP](JJ)
    }

    function HP(JJ) {
      const ZJ = (0, In.e)(this, cP)[cP],
        cJ = (0, In.e)(this, eP)[eP];
      return !(!ZJ || !cJ) && (0, In.e)(this, qP)[qP]((() => {
        JJ(ZJ, cJ)
      }))
    }

    function aP(JJ) {
      if ((0, In.e)(this, sP)[sP]) return !1;
      try {
        return JJ(), !0
      } catch (ZJ) {
        return (0, In.e)(this, jP)[jP](ZJ), !1
      }
    }

    function vP(JJ) {
      if (!(JJ instanceof WebAssembly.RuntimeError)) throw JJ;
      (0, In.e)(this, sP)[sP] = !0, (0, In.e)(this, cP)[cP] = null, (0, In.e)(this, eP)[eP] = null, (0, In.e)(this, ZP)[ZP] = null, this.deps.crash(this.deps.markTrapped(JJ)), this.deps.core.nWJ(SJ.gd.ModuleTrap)
    }
    var zP = cJ(7540),
      QP = cJ(42999);
    const VP = "[bloxd-wasm-client]";
    const GP = String(fs);

    function kP(JJ) {
      return null === JJ || JJ === GP ? void 0 : JJ
    }

    function dP(JJ) {
      var ZJ, cJ, eJ, sJ, nJ, PJ, xJ;
      switch (JJ.what) {
        case SJ.sd.FlyingText: {
          let ZJ;
          try {
            ZJ = JSON.parse(JJ.contentJson)
          } catch (FJ) {
            return void console.warn(`${VP} a replay's flying text isn't JSON`, FJ)
          }
          WJ.j.ph("forceFlyingMiddleMessage", {
            content: ZJ,
            xW: JJ.xW,
            angle: JJ.angle,
            FW: JJ.FW
          });
          break
        }
        case SJ.sd.PlayerKilled:
          (0, QP.h)({
            kind: "killed",
            body: {
              deadEId: null !== (ZJ = kP(JJ.dead)) && void 0 !== ZJ ? ZJ : "",
              killerEId: kP(JJ.killer),
              withItem: null !== (cJ = JJ.withItem) && void 0 !== cJ ? cJ : "",
              killstreak: JJ.killstreak
            }
          });
          break;
        case SJ.sd.Killfeed:
          (0, QP.h)({
            kind: "custom",
            body: {
              killer: {
                eId: kP(JJ.killerId),
                name: null !== (eJ = JJ.killerName) && void 0 !== eJ ? eJ : void 0,
                colour: null !== (sJ = JJ.killerColour) && void 0 !== sJ ? sJ : void 0
              },
              victim: {
                eId: kP(JJ.victimId),
                name: null !== (nJ = JJ.victimName) && void 0 !== nJ ? nJ : void 0,
                colour: null !== (PJ = JJ.victimColour) && void 0 !== PJ ? PJ : void 0
              },
              withItem: null !== (xJ = JJ.withItem) && void 0 !== xJ ? xJ : ""
            }
          })
      }
    }
    const MP = "[bloxd-wasm-client]";

    function YP(JJ) {
      if (void 0 === JJ || null === JJ || "" === JJ) return null;
      const ZJ = Number(JJ);
      return Number.isInteger(ZJ) && ZJ > fs && ZJ <= 2147483647 ? ZJ : null
    }

    function uP(JJ) {
      return {
        id: YP(JJ.eId),
        name: "string" === typeof JJ.name ? JJ.name : null,
        colour: "string" === typeof JJ.colour ? JJ.colour : null
      }
    }

    function OP(JJ) {
      const ZJ = (0, nn.l)(Pe.yc.PlayerKilled, (ZJ => {
          var cJ, eJ;
          const sJ = (0, sn.i)(ZJ);
          if (!(0, sn.c)(sJ)) return;
          const {
            deadEId: nJ,
            killerEId: WJ,
            withItem: PJ,
            killstreak: xJ
          } = sJ;
          JJ.recordPlayerKilled(null !== (cJ = YP(nJ)) && void 0 !== cJ ? cJ : fs, null !== (eJ = YP(WJ)) && void 0 !== eJ ? eJ : fs, "number" === typeof xJ ? xJ : 0, "string" === typeof PJ ? PJ : "")
        })),
        cJ = (0, nn.l)(Pe.yc.CustomKillfeed, (ZJ => {
          const cJ = (0, sn.i)(ZJ);
          if (!(0, sn.c)(cJ) || !(0, sn.c)(cJ.killer) || !(0, sn.c)(cJ.victim)) return;
          const {
            killer: eJ,
            victim: sJ,
            withItem: nJ
          } = cJ;
          JJ.recordKillfeed(uP(eJ), uP(sJ), "string" === typeof nJ ? nJ : null)
        }));
      return () => {
        ZJ(), cJ()
      }
    }

    function KP(JJ) {
      let ZJ = null;
      const cJ = () => {
        const {
          enableClipping: cJ,
          clipDurationSeconds: sJ
        } = eJ.d.get("clientEscMenuOptions"), nJ = `${cJ}:${sJ}`;
        nJ !== ZJ && (ZJ = nJ, JJ.recorder.setPrefs(cJ, sJ))
      };
      return cJ(), (0, WJ.k)("appManagerUpdated|clientEscMenuOptions", cJ)
    }
    const lP = "replayModule",
      NP = "recorderModule";

    function yP(JJ, ZJ, cJ) {
      return function() {
        return JJ.isStopped ? cJ : ZJ(...arguments)
      }
    }
    const DP = {
      open: () => Promise.reject(new Error(Os.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function BP() {
      return cJ.e(77).then((() => cJ(65082)))
    }

    function rP(JJ) {
      (0, Os.e)({
        text: JJ,
        type: "Error"
      })
    }
    class mP {
      constructor(JJ) {
        this.deps = JJ, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: ZJ,
          api: eJ,
          core: sJ
        } = JJ, nJ = () => JJ.memory().buffer, WJ = () => ZJ.isStopped ? null : ZJ.rings.cmd, PJ = yP(ZJ, ((JJ, ZJ) => sJ.XnJ(JJ, ZJ)), 0), xJ = () => sJ.TnJ();
        let FJ = null;
        this.replay = new IP({
          core: {
            sWJ: yP(ZJ, (JJ => sJ.sWJ(JJ)), -1),
            XnJ: PJ,
            TnJ: xJ,
            nWJ: yP(ZJ, (JJ => {
              sJ.nWJ(JJ)
            }), void 0)
          },
          coreBuffer: nJ,
          load: async () => (FJ = await cJ.e(78).then((() => cJ(65096))), FJ.loadReplayModule()),
          unload: () => {
            var JJ;
            null === (JJ = FJ) || void 0 === JJ || JJ.unloadReplayModule()
          },
          markTrapped: JJ => FJ ? FJ.markReplayTrapped(JJ) : new Error(String(JJ)),
          staleOr: (ZJ, cJ, eJ) => JJ.staleOr(lP, ZJ, cJ, eJ),
          crash: ZJ => {
            JJ.reportFault(lP, ZJ)
          }
        });
        let iJ = null;
        this.recorder = new EW({
          core: {
            JWJ: yP(ZJ, (JJ => sJ.JWJ(JJ)), 0),
            BnJ: yP(ZJ, (JJ => sJ.BnJ(JJ)), 0),
            XnJ: PJ,
            TnJ: xJ
          },
          coreCommand: (JJ, ZJ) => {
            var cJ, eJ;
            return null !== (cJ = null === (eJ = WJ()) || void 0 === eJ ? void 0 : eJ.writeCmd(JJ, 0, ZJ)) && void 0 !== cJ && cJ
          },
          coreBuffer: nJ,
          load: async () => (iJ = await BP(), iJ.loadRecorderModule()),
          prefetch: () => {
            BP().then((JJ => JJ.prefetchRecorderModule())).catch((JJ => {
              console.warn(`${MP} the recorder module didn't prefetch, so a save loads it:`, JJ)
            }))
          },
          unload: () => {
            var JJ;
            null === (JJ = iJ) || void 0 === JJ || JJ.unloadRecorderModule()
          },
          markTrapped: JJ => iJ ? iJ.markRecorderTrapped(JJ) : new Error(String(JJ)),
          memoryBytes: () => {
            var JJ, ZJ;
            return null !== (JJ = null === (ZJ = iJ) || void 0 === ZJ ? void 0 : ZJ.recorderMemoryBytes()) && void 0 !== JJ ? JJ : 0
          },
          staleOr: (ZJ, cJ) => JJ.staleOr(NP, ZJ, cJ),
          crash: ZJ => {
            JJ.reportFault(NP, ZJ)
          },
          allowed: () => !0 === JJ.options.get("canRecordReplays"),
          failed: JJ => {
            this.runtime.recorder.stopped(), rP(JJ)
          },
          events: (JJ, ZJ) => {
            this.runtime.recorderEvents(JJ, ZJ)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: rP,
          unixNow: () => Date.now()
        });
        const hJ = new ms({
          core: {
            MnJ: yP(ZJ, (JJ => sJ.MnJ(JJ)), 0),
            unJ: yP(ZJ, (() => {
              sJ.unJ()
            }), void 0),
            Rp: yP(ZJ, (() => sJ.Rp()), 0),
            YnJ: yP(ZJ, (() => sJ.YnJ()), 0)
          },
          buffer: nJ,
          apiView: () => eJ.apiView,
          cmd: WJ,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new JP({
          api: eJ,
          cmd: WJ,
          loadHook: oW,
          onError: JJ => {
            console.warn(`${MP} the recorded game's replay hooks:`, JJ)
          }
        });
        const SJ = new en({
          client: hJ,
          buffer: nJ,
          setHoldDraws: JJ => {
            ZJ.setHoldDraws(JJ)
          },
          notify: Os.e,
          onRecorderState: () => {
            var JJ;
            null === (JJ = (0, ls.f)()) || void 0 === JJ || JJ.recorderChanged()
          },
          onViewerChange: () => {
            var JJ;
            null === (JJ = (0, ls.f)()) || void 0 === JJ || JJ.viewerChanged()
          },
          onReplayOption: ZJ => {
            ! function(JJ, ZJ) {
              var cJ, eJ;
              const sJ = Pe.yb[ZJ.key];
              if (void 0 === sJ) return;
              let nJ = null !== (cJ = ZJ.value) && void 0 !== cJ ? cJ : JSON.parse(JSON.stringify(null !== (eJ = zP.d[sJ]) && void 0 !== eJ ? eJ : null));
              if (null !== ZJ.value && ZJ.key < Pe.dc.Environment && "string" === typeof nJ) try {
                nJ = JSON.parse(nJ)
              } catch (WJ) {
                return void console.warn(`${VP} a replay's ${sJ} isn't JSON`, WJ)
              }
              JJ.applyNewClientOptions({
                [sJ]: nJ
              })
            }(JJ.options, ZJ)
          },
          onReplayUiEvent: dP,
          onReplayOpened: ZJ => {
            this.entityHooks.opened((0, aJ.cc)(ZJ)), JJ.replayShaderPack(ZJ)
          },
          meshPending: () => {
            var JJ, cJ;
            return null !== (JJ = null === (cJ = ZJ.lastHeader) || void 0 === cJ ? void 0 : cJ.renderPending) && void 0 !== JJ ? JJ : 0
          },
          viewerOpen: Ks.c,
          download: JJ => {
            (0, Ys.f)(JJ)
          }
        });
        this.runtime = SJ, eJ.replay = SJ.sink, (0, ls.v)(SJ);
        const RJ = new xn({
          live: () => {
            var JJ;
            return !ZJ.isStopped && !0 === (null === (JJ = SJ.currentViewer) || void 0 === JJ ? void 0 : JJ.inPlayback)
          },
          cmd: WJ,
          dragScale: qn
        });
        this.freecam = RJ, (0, ls.s)(RJ), this.recordedOptions = function(JJ, ZJ) {
          const cJ = Pe.yb,
            eJ = cJ.map(((cJ, eJ) => ZJ.subscribe(cJ, (ZJ => {
              JJ.setOption(eJ, ZJ)
            }))));
          return {
            sendAll() {
              JJ.setAllOptions(cJ.map((JJ => ZJ.get(JJ))))
            },
            stop() {
              for (const JJ of eJ) JJ()
            }
          }
        }(SJ.recorder, JJ.options), this.stops = [(0, pe.o)((JJ => {
          RJ.flush();
          try {
            this.replay.beforeFrame(JJ)
          } catch (ZJ) {
            this.deps.reportFault("replayFrame", ZJ)
          }
        })), (0, pe.z)(((JJ, ZJ) => {
          try {
            this.recorder.afterFrame(), ZJ && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (cJ) {
            this.deps.reportFault("recorderFrame", cJ)
          }
          try {
            SJ.afterFrame(JJ)
          } catch (cJ) {
            this.deps.reportFault("replayRuntime", cJ)
          }
        })), KP(SJ), () => {
          this.recordedOptions.stop()
        }, OP(SJ.recorder), (0, Wn.h)((JJ => {
          let {
            action: ZJ,
            down: cJ
          } = JJ;
          var eJ;
          cJ && (null === (eJ = (0, ls.f)()) || void 0 === eJ || eJ.keyDown(ZJ))
        }))];
        const CJ = () => {
          const JJ = SJ.currentViewer;
          return !0 === (null === JJ || void 0 === JJ ? void 0 : JJ.isOpen) ? JJ : null
        };
        (0, us.h)({
          open: (JJ, ZJ) => this.open(JJ, ZJ),
          replayKey: () => {
            var JJ, ZJ;
            return null !== (JJ = null === (ZJ = CJ()) || void 0 === ZJ ? void 0 : ZJ.id) && void 0 !== JJ ? JJ : null
          },
          saveRefusal: () => {
            var JJ, ZJ;
            return null !== (JJ = null === (ZJ = CJ()) || void 0 === ZJ ? void 0 : ZJ.saveRefusal) && void 0 !== JJ ? JJ : null
          },
          encode: () => {
            var JJ, ZJ;
            return null !== (JJ = null === (ZJ = CJ()) || void 0 === ZJ ? void 0 : ZJ.save()) && void 0 !== JJ ? JJ : Promise.resolve(null)
          },
          fileHandle: () => {
            var JJ, ZJ;
            return null !== (JJ = null === (ZJ = SJ.currentViewer) || void 0 === ZJ ? void 0 : ZJ.fileHandle) && void 0 !== JJ ? JJ : null
          },
          markSaved: (JJ, ZJ) => {
            var cJ;
            null === (cJ = SJ.currentViewer) || void 0 === cJ || cJ.markSaved(JJ, ZJ)
          }
        })
      }
      netEvent(JJ) {
        if ("connection" === JJ.type)
          if (JJ.phase === SJ.y.Activated) {
            this.activeConn = JJ.conn;
            const ZJ = this.deps.sessionInfo(JJ.conn);
            null !== ZJ && (this.runtime.activated({
              lobbyType: (0, vJ.q)(ZJ.lobbyName),
              gameNameWithVariation: ZJ.gameNameWithVariation,
              lobbyName: ZJ.lobbyName
            }), this.recordedOptions.sendAll())
          } else JJ.phase !== SJ.y.Left && JJ.phase !== SJ.y.Closed || JJ.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const JJ of this.stops) JJ();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, ls.k)() === this.runtime && (0, ls.v)(null), (0, ls.j)() === this.freecam && (0, ls.s)(null), (0, us.h)(DP), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(JJ, ZJ) {
        const {
          running: cJ
        } = this.deps;
        if (cJ.isStopped) throw new Error(Os.b.coreStopped.text);
        if (JJ.byteLength > 67108864) throw new Error(Os.b.cantOpen.text);
        let eJ;
        try {
          eJ = await async function(JJ) {
            const ZJ = await JJ.loadViewer();
            return ZJ.inPlayback || (0, pe.I)().leaveGame(null), ZJ
          }(this.runtime)
        } catch (sJ) {
          throw console.warn(`${MP} the replay viewer didn't load`, sJ), new Error(Os.b.viewerLoadFailed.text)
        }
        if (cJ.isStopped) throw new Error(Os.b.coreStopped.text);
        await eJ.open(JJ, ZJ)
      }
    }
    var fP = cJ(2113);

    function XP(JJ, ZJ) {
      const {
        aux: cJ,
        payload: eJ
      } = function(JJ) {
        return {
          aux: JJ.reset ? SJ.dc.ResetFirst : 0,
          payload: TP(JJ.changes)
        }
      }(ZJ);
      JJ.queueOptions(cJ, eJ) && (ZJ.reset && fP.b.reset(), fP.b.apply(ZJ.changes))
    }
    const UP = new TextEncoder;

    function TP(JJ) {
      const ZJ = new oP;
      return Zx(ZJ, JJ), ZJ.bytes()
    }
    class oP {
      constructor() {
        this.buf = new Uint8Array(256), this.view = new DataView(this.buf.buffer), this.len = 0
      }
      room(JJ) {
        if (this.len + JJ <= this.buf.length) return;
        const ZJ = new Uint8Array(Math.max(2 * this.buf.length, this.len + JJ));
        ZJ.set(this.buf.subarray(0, this.len)), this.buf = ZJ, this.view = new DataView(ZJ.buffer)
      }
      u8(JJ) {
        this.room(1), this.buf[this.len++] = JJ
      }
      tagged(JJ, ZJ, cJ) {
        this.room(1 + ZJ), this.buf[this.len++] = JJ, 1 === ZJ ? this.view.setUint8(this.len, cJ) : 2 === ZJ ? this.view.setUint16(this.len, cJ) : this.view.setUint32(this.len, cJ), this.len += ZJ
      }
      signed(JJ, ZJ, cJ) {
        this.room(1 + ZJ), this.buf[this.len++] = JJ, 1 === ZJ ? this.view.setInt8(this.len, cJ) : 2 === ZJ ? this.view.setInt16(this.len, cJ) : this.view.setInt32(this.len, cJ), this.len += ZJ
      }
      f64(JJ) {
        this.room(9), this.buf[this.len++] = 203, this.view.setFloat64(this.len, JJ), this.len += 8
      }
      raw(JJ) {
        this.room(JJ.length), this.buf.set(JJ, this.len), this.len += JJ.length
      }
      bytes() {
        return this.buf.slice(0, this.len)
      }
    }

    function Jx(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      ZJ < eJ ? JJ.u8(cJ | ZJ) : null !== sJ && ZJ < 256 ? JJ.tagged(sJ, 1, ZJ) : ZJ < 65536 ? JJ.tagged(nJ, 2, ZJ) : JJ.tagged(WJ, 4, ZJ)
    }

    function Zx(JJ, ZJ) {
      switch (typeof ZJ) {
        case "undefined":
          return void JJ.raw(cx);
        case "boolean":
          return void JJ.u8(ZJ ? 195 : 194);
        case "number":
          return void
          function(JJ, ZJ) {
            ZJ >>> 0 === ZJ ? ZJ < 128 ? JJ.u8(ZJ) : ZJ < 256 ? JJ.tagged(204, 1, ZJ) : ZJ < 65536 ? JJ.tagged(205, 2, ZJ) : JJ.tagged(206, 4, ZJ) : (ZJ | 0) === ZJ ? ZJ >= -32 ? JJ.u8(255 & ZJ) : ZJ >= -128 ? JJ.signed(208, 1, ZJ) : ZJ >= -32768 ? JJ.signed(209, 2, ZJ) : JJ.signed(210, 4, ZJ) : JJ.f64(ZJ)
          }(JJ, ZJ);
        case "string": {
          const cJ = UP.encode(ZJ);
          return Jx(JJ, cJ.length, 160, 32, 217, 218, 219), void JJ.raw(cJ)
        }
        case "object":
          break;
        default:
          return void JJ.u8(192)
      }
      if (null === ZJ) JJ.u8(192);
      else if (Array.isArray(ZJ)) {
        Jx(JJ, ZJ.length, 144, 16, null, 220, 221);
        for (const cJ of ZJ) Zx(JJ, cJ)
      } else if (ZJ instanceof Uint8Array) Jx(JJ, ZJ.length, 0, 0, 196, 197, 198), JJ.raw(ZJ);
      else {
        const cJ = Object.keys(ZJ);
        Jx(JJ, cJ.length, 128, 0, null, 222, 223);
        for (const eJ of cJ) Zx(JJ, eJ), Zx(JJ, ZJ[eJ])
      }
    }
    const cx = new Uint8Array([212, 0, 0]);
    var ex = cJ(37656),
      sx = cJ(37758),
      nx = cJ(42932),
      Wx = cJ(42969),
      Px = cJ(2414);
    const xx = [1e3, 3e3, 9e3];
    class Fx {
      constructor(JJ) {
        this.host = JJ, this.sets = new Map, this.table = [], this.generation = 0, this.KC = !1
      }
      onEvent(JJ) {
        const ZJ = function(JJ) {
          if (JJ.byteLength !== SJ.Gd) return null;
          const ZJ = new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength);
          return {
            want: ZJ.getUint16(0, !0),
            release: ZJ.getUint16(2, !0)
          }
        }(JJ);
        ZJ && !this.KC && (ZJ.release !== SJ.Hd && this.release(ZJ.release), ZJ.want !== SJ.Hd && this.want(ZJ.want))
      }
      reset(JJ) {
        if (!this.KC) {
          for (const [JJ, ZJ] of this.sets) "ready" === ZJ.state && this.releaseAll(ZJ.distinct), this.sets.delete(JJ);
          this.table = JJ, this.generation++
        }
      }
      dispose() {
        if (this.KC) return;
        this.KC = !0, this.generation++, this.table = [];
        const JJ = [...this.sets.values()];
        this.sets.clear();
        let ZJ = null;
        for (const eJ of JJ)
          for (const JJ of "ready" === eJ.state ? eJ.distinct : []) try {
            this.host.hsJ(JJ)
          } catch (cJ) {
            ZJ ??= {
              error: cJ
            }
          }
        if (ZJ) throw ZJ.error
      }
      isReady(JJ) {
        var ZJ;
        return "ready" === (null === (ZJ = this.sets.get(JJ)) || void 0 === ZJ ? void 0 : ZJ.state)
      }
      want(JJ) {
        const ZJ = this.sets.get(JJ);
        if ("loading" === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.state)) return ZJ.wanted = !0, void this.capAnswer(JJ, ZJ);
        if ("ready" === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.state)) return void this.host.sendReady(hx(JJ, ZJ.images, ZJ.size));
        const cJ = this.table[JJ];
        if (!cJ || 1 !== cJ.urls.length && cJ.urls.length !== Pe.uc.CubeFaces) return this.host.sendReady(Sx(JJ)), void this.host.onLoadFailed(JJ, "", new Error(`no image set ${JJ}`));
        const eJ = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(JJ, eJ), this.load(JJ, cJ, eJ, this.generation, 0), this.capAnswer(JJ, eJ)
      }
      capAnswer(JJ, ZJ) {
        this.host.wait(4e3, (() => {
          this.sets.get(JJ) === ZJ && ZJ.wanted && this.host.sendReady(Sx(JJ))
        }))
      }
      load(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = [...new Set(ZJ.urls)];
        Promise.allSettled(nJ.map((JJ => this.host.loadImage(JJ, ZJ.orientation)))).then((WJ => {
          const PJ = WJ.flatMap((JJ => "fulfilled" === JJ.status ? [JJ.value] : [])),
            xJ = eJ === this.generation && this.sets.get(JJ) === cJ,
            FJ = WJ.findIndex((JJ => "rejected" === JJ.status));
          if (!xJ || !cJ.wanted) return this.KC ? void this.releaseAfterDispose(PJ.map(ix)) : (this.releaseAll(PJ.map(ix)), void(xJ && this.sets.delete(JJ)));
          FJ < 0 ? this.loaded(JJ, ZJ, nJ, PJ) : (this.releaseAll(PJ.map(ix)), this.host.sendReady(Sx(JJ)), sJ < xx.length ? this.host.wait(xx[sJ], (() => {
            eJ === this.generation && this.sets.get(JJ) === cJ && (cJ.wanted ? this.load(JJ, ZJ, cJ, eJ, sJ + 1) : this.sets.delete(JJ))
          })) : (this.sets.delete(JJ), this.host.onLoadFailed(JJ, nJ[FJ], WJ[FJ].reason)))
        }))
      }
      loaded(JJ, ZJ, cJ, eJ) {
        const [sJ] = eJ, nJ = [sJ.width, sJ.height], WJ = eJ.every((JJ => JJ.width === nJ[0] && JJ.height === nJ[1])), PJ = ZJ.urls.length === Pe.uc.CubeFaces;
        if (!WJ || nJ[0] <= 0 || nJ[1] <= 0 || nJ[0] > 65535 || nJ[1] > 65535 || PJ && nJ[0] !== nJ[1]) {
          this.releaseAll(eJ.map(ix)), this.sets.delete(JJ), this.host.sendReady(Sx(JJ));
          const cJ = eJ.map((JJ => `${JJ.width}x${JJ.height}`));
          return void this.host.onLoadFailed(JJ, ZJ.urls[0], new Error(`set ${JJ}'s images can't make its texture: ${cJ.join(", ")}`))
        }
        const xJ = ZJ.urls.map((JJ => eJ[cJ.indexOf(JJ)].id)),
          FJ = eJ.map(ix);
        this.sets.set(JJ, {
          state: "ready",
          images: xJ,
          distinct: FJ,
          size: nJ
        }), this.host.sendReady(hx(JJ, xJ, nJ))
      }
      release(JJ) {
        const ZJ = this.sets.get(JJ);
        "loading" === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.state) ? ZJ.wanted = !1: "ready" === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.state) && (this.releaseAll(ZJ.distinct), this.sets.delete(JJ))
      }
      releaseAll(JJ) {
        for (const ZJ of JJ) this.host.hsJ(ZJ)
      }
      releaseAfterDispose(JJ) {
        for (const ZJ of JJ) try {
          this.host.hsJ(ZJ)
        } catch {}
      }
    }

    function ix(JJ) {
      return JJ.id
    }

    function hx(JJ, ZJ, cJ) {
      const eJ = new Uint8Array(Pe.uc.SkyImagesReadyBytes),
        sJ = new DataView(eJ.buffer);
      return sJ.setUint16(0, JJ, !0), sJ.setUint16(2, ZJ.length, !0), sJ.setUint16(4, cJ[0], !0), sJ.setUint16(6, cJ[1], !0), ZJ.slice(0, Pe.uc.CubeFaces).forEach(((JJ, ZJ) => {
        sJ.setUint32(8 + 4 * ZJ, JJ, !0)
      })), eJ
    }

    function Sx(JJ) {
      const ZJ = new Uint8Array(Pe.uc.SkyImagesReadyBytes),
        cJ = new DataView(ZJ.buffer);
      return cJ.setUint16(0, JJ, !0), cJ.setUint16(2, Pe.uc.Failed, !0), ZJ
    }
    let Rx = Promise.resolve();
    async function Cx(JJ, ZJ) {
      let cJ;
      try {
        cJ = await (0, Px.G)(JJ)
      } catch (nJ) {
        throw new nx.e("fetch", JJ, {
          cause: nJ
        })
      }
      const eJ = Rx.then((() => async function(JJ, ZJ) {
        const cJ = new Blob([JJ.slice()]);
        let eJ = await createImageBitmap(cJ, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: ZJ
        });
        const sJ = 1024 / Math.max(eJ.width, eJ.height);
        if (sJ < 1) {
          const JJ = eJ;
          try {
            eJ = await createImageBitmap(JJ, {
              resizeWidth: Math.max(1, Math.round(JJ.width * sJ)),
              resizeHeight: Math.max(1, Math.round(JJ.height * sJ)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            JJ.close()
          }
        }
        return eJ
      }(cJ, ZJ)));
      let sJ;
      Rx = eJ.catch((() => {}));
      try {
        sJ = await eJ
      } catch (nJ) {
        throw new nx.e("decode", JJ, {
          cause: nJ
        })
      }
      return {
        id: (0, nx.t)(sJ),
        width: sJ.width,
        height: sJ.height
      }
    }
    var tx = cJ(2333),
      gx = cJ(35281),
      px = cJ(40853);
    const qx = tx.e.length,
      jx = new Set([...tx.e, "earth"]);

    function Ix(JJ) {
      const ZJ = [],
        cJ = [],
        eJ = (JJ, eJ) => {
          if ("custom" === eJ.type) {
            cJ.push({
              id: JJ,
              kind: Pe.uc.KindCustom,
              set: ZJ.length,
              earth: null
            });
            const sJ = [eJ.px, eJ.py, eJ.pz, eJ.nx, eJ.ny, eJ.nz];
            ZJ.push({
              urls: (0, px.f)(sJ),
              orientation: "none"
            })
          } else cJ.push({
            id: JJ,
            kind: Pe.uc.KindEarth,
            set: 0,
            earth: eJ
          })
        };
      tx.e.forEach(((ZJ, cJ) => {
        var sJ;
        eJ(cJ, null !== (sJ = wx(JJ[ZJ])) && void 0 !== sJ ? sJ : gx.j[ZJ])
      }));
      const sJ = wx(JJ.earth);
      "earth" === (null === sJ || void 0 === sJ ? void 0 : sJ.type) && eJ(qx, sJ);
      const nJ = new TextEncoder,
        WJ = [],
        PJ = [];
      for (const [RJ, CJ] of Object.entries(JJ)) {
        const JJ = jx.has(RJ) ? null : wx(CJ);
        if (null === JJ) continue;
        const ZJ = nJ.encode(RJ);
        ZJ.length > 255 ? PJ.push(`Ignoring texture pack skybox ${RJ}, whose name is over 255 bytes`) : WJ.length === Pe.uc.MaxAdded ? PJ.push(`Ignoring texture pack skybox ${RJ}, past the ${Pe.uc.MaxAdded} skies a pack can add`) : (WJ.push(ZJ), eJ(Pe.uc.AddedId, JJ))
      }
      const xJ = ZJ.length;
      ZJ.push({
        urls: gx.f.map((JJ => gx.g + JJ)),
        orientation: "none"
      }), ZJ.push({
        urls: [gx.h],
        orientation: "flipY"
      }), ZJ.push({
        urls: [gx.b],
        orientation: "flipY"
      });
      const FJ = Pe.uc.SkyTableHeaderBytes + cJ.length * Pe.uc.SkyTableEntryBytes,
        iJ = new Uint8Array(FJ + WJ.reduce(((JJ, ZJ) => JJ + 1 + ZJ.length), 0)),
        hJ = new DataView(iJ.buffer);
      hJ.setUint16(0, xJ, !0), hJ.setUint16(2, xJ + 1, !0), hJ.setUint16(4, xJ + 2, !0), hJ.setUint16(6, cJ.length, !0), cJ.forEach(((JJ, ZJ) => {
        const cJ = Pe.uc.SkyTableHeaderBytes + ZJ * Pe.uc.SkyTableEntryBytes;
        hJ.setUint16(cJ, JJ.id, !0), hJ.setUint8(cJ + 2, JJ.kind);
        const eJ = cJ + 4;
        JJ.earth ? function(JJ, ZJ, cJ) {
          const eJ = JJ;
          let sJ = 0,
            nJ = 0;
          for (const [WJ, PJ] of Lx) {
            const JJ = eJ[WJ];
            "number" === typeof JJ && Number.isFinite(JJ) && (ZJ.setFloat32(cJ + 4 * PJ, JJ, !0), sJ |= 1 << PJ)
          }
          for (const [WJ, PJ, xJ] of Ax) {
            const JJ = eJ[WJ];
            Array.isArray(JJ) && 3 === JJ.length && JJ.every((JJ => "number" === typeof JJ && Number.isFinite(JJ))) && (JJ.forEach(((JJ, eJ) => {
              ZJ.setFloat32(cJ + xJ + 4 * eJ, JJ, !0)
            })), sJ |= PJ)
          }
          bx.forEach(((JJ, nJ) => {
            let [WJ, PJ] = JJ;
            const xJ = eJ[WJ];
            "number" === typeof xJ && Number.isFinite(xJ) && (ZJ.setFloat32(cJ + Pe.t.CameraOffsetAt + 4 * nJ, xJ, !0), sJ |= PJ)
          }));
          for (const [WJ, PJ] of Ex) {
            const JJ = eJ[WJ];
            null !== JJ && void 0 !== JJ && (sJ |= PJ, JJ && (nJ |= PJ >>> 14))
          }
          ZJ.setUint32(cJ + Pe.t.PresentAt, sJ, !0), ZJ.setUint8(cJ + Pe.t.FlagsAt, nJ)
        }(JJ.earth, hJ, eJ) : hJ.setUint16(eJ, JJ.set, !0)
      }));
      let SJ = FJ;
      for (const RJ of WJ) iJ[SJ] = RJ.length, iJ.set(RJ, SJ + 1), SJ += 1 + RJ.length;
      return {
        payload: iJ,
        sets: ZJ,
        leftOut: PJ
      }
    }

    function wx(JJ) {
      if ("object" !== typeof JJ || null === JJ) return null;
      const ZJ = JJ;
      if ("earth" === ZJ.type) return JJ;
      return "custom" === ZJ.type && ["px", "py", "pz", "nx", "ny", "nz"].every((JJ => {
        const cJ = ZJ[JJ];
        return "string" === typeof cJ && cJ.length > 0
      })) ? JJ : null
    }
    const Lx = [
        ["inclination", Pe.t.Inclination],
        ["turbidity", Pe.t.Turbidity],
        ["luminance", Pe.t.Luminance],
        ["rayleigh", Pe.t.Rayleigh],
        ["mieCoefficient", Pe.t.MieCoefficient],
        ["mieDirectionalG", Pe.t.MieDirectionalG],
        ["distance", Pe.t.Distance],
        ["azimuth", Pe.t.Azimuth]
      ],
      Ax = [
        ["sunPosition", Pe.t.SunPosition, Pe.t.SunPositionAt],
        ["up", Pe.t.Up, Pe.t.UpAt],
        ["vertexTint", Pe.t.VertexTint, Pe.t.VertexTintAt]
      ],
      bx = [
        ["xCameraOffset", Pe.t.CameraOffsetX],
        ["yCameraOffset", Pe.t.CameraOffsetY],
        ["zCameraOffset", Pe.t.CameraOffsetZ]
      ],
      Ex = [
        ["useSunPosition", Pe.t.UseSunPosition],
        ["dithering", Pe.t.Dithering],
        ["infiniteDistance", Pe.t.InfiniteDistance]
      ];

    function Hx(JJ, ZJ, cJ) {
      const eJ = new vx({
        writeCmd: JJ,
        warn: ZJ,
        followPack: ax(cJ, ZJ)
      });
      return eJ.start(), eJ
    }

    function ax(JJ, ZJ) {
      return cJ => {
        let eJ = () => {};
        const sJ = JJ((JJ => {
          eJ(), eJ = () => {}, null !== JJ ? eJ = JJ.subscribe((JJ => {
            cJ(function(JJ, ZJ, cJ) {
              if ("object" !== typeof JJ || null === JJ) return null;
              const eJ = JJ.skyBoxes;
              if ("object" !== typeof eJ || null === eJ) return null;
              if ("player" === ZJ) return eJ;
              return Object.fromEntries(Object.entries(eJ).filter((JJ => {
                let [ZJ, eJ] = JJ;
                return !! function(JJ) {
                  if ("object" !== typeof JJ || null === JJ) return !1;
                  return "earth" === JJ.type || Object.entries(JJ).every((JJ => {
                    let [ZJ, cJ] = JJ;
                    return "type" === ZJ || ("" === (eJ = cJ) || null !== function(JJ) {
                      var ZJ, cJ, eJ;
                      return "string" !== typeof JJ ? null : null !== (ZJ = null === (cJ = zx.exec(JJ)) || void 0 === cJ || null === (eJ = cJ.groups) || void 0 === eJ ? void 0 : eJ.base64) && void 0 !== ZJ ? ZJ : null
                    }(eJ));
                    var eJ
                  }))
                }(eJ) || (cJ(`Ignoring texture pack skybox ${ZJ}, whose faces are not all data URLs`, null), !1)
              })))
            }(JJ.pack, null === JJ.gameSource ? "player" : "customGame", ZJ))
          })) : cJ(null)
        }));
        return () => {
          sJ(), eJ()
        }
      }
    }
    class vx {
      constructor(JJ) {
        var ZJ, cJ, eJ;
        this.host = JJ, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.KC = !1, this.wait = null !== (ZJ = JJ.wait) && void 0 !== ZJ ? ZJ : (JJ, ZJ) => {
          setTimeout(ZJ, JJ)
        }, this.loader = new Fx({
          loadImage: null !== (cJ = JJ.loadImage) && void 0 !== cJ ? cJ : Cx,
          hsJ: null !== (eJ = JJ.hsJ) && void 0 !== eJ ? eJ : nx.v,
          sendReady: JJ => {
            this.queue.push({
              kind: Pe.uc.SkyImagesReady,
              payload: JJ
            })
          },
          onLoadFailed: (ZJ, cJ, eJ) => {
            JJ.warn(`sky image set ${ZJ} (${cJ}) didn't load: the last sky stays`, eJ)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(Wx.d, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((JJ => {
          this.write(null !== JJ && void 0 !== JJ ? JJ : {})
        }))
      }
      onEvent(JJ) {
        this.loader.onEvent(JJ)
      }
      drain() {
        if (0 === this.queue.length) return;
        let JJ = 0;
        for (; JJ < this.queue.length && this.host.writeCmd(this.queue[JJ].kind, 0, this.queue[JJ].payload);) JJ++;
        JJ > 0 && this.queue.splice(0, JJ)
      }
      dispose() {
        this.KC = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(JJ) {
        if (this.KC) return;
        const ZJ = Ix(JJ);
        if (!(this.written && (cJ = this.written, eJ = ZJ, cJ.payload.length === eJ.payload.length && cJ.payload.every(((JJ, ZJ) => JJ === eJ.payload[ZJ])) && cJ.sets.length === eJ.sets.length && cJ.sets.every(((JJ, ZJ) => {
            const cJ = eJ.sets[ZJ];
            return JJ.orientation === cJ.orientation && JJ.urls.length === cJ.urls.length && JJ.urls.every(((JJ, ZJ) => JJ === cJ.urls[ZJ]))
          }))))) {
          var cJ, eJ;
          for (const JJ of ZJ.leftOut) this.host.warn(JJ, null);
          this.written = ZJ, this.loader.reset(ZJ.sets), this.queue = this.queue.filter((JJ => JJ.kind !== Pe.uc.SkyImagesReady)), this.queue.push({
            kind: Pe.uc.SkyTable,
            payload: ZJ.payload
          })
        }
      }
    }
    const zx = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var Qx = cJ(3008),
      Vx = cJ(3002),
      Gx = cJ(302),
      kx = cJ(163),
      dx = cJ(3988),
      Mx = cJ(3999),
      Yx = cJ(274),
      ux = cJ(280),
      Ox = cJ(4081),
      Kx = cJ(4114),
      lx = cJ(4123),
      Nx = cJ(98),
      yx = cJ(4199),
      Dx = cJ(4195),
      Bx = cJ(351),
      rx = cJ(42835);
    class mx {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, nn.l)(Ge.M, (JJ => {
          this.onReply((0, sn.g)(Ge.M, JJ), performance.now())
        }))
      }
      onFrame(JJ, ZJ) {
        null === this.id ? this.id = JJ : JJ !== this.id && (this.id = JJ, this.sentMs = document.hidden ? null : ZJ)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(JJ, ZJ) {
        JJ === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(ZJ - this.sentMs), this.sentMs = null)
      }
      take() {
        const JJ = this.roundTripMs;
        return this.roundTripMs = null, JJ
      }
      stop() {
        this.stopReplies()
      }
    }
    class fx {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(JJ, ZJ, cJ, eJ) {
        const sJ = JJ - this.sampled >>> 0,
          nJ = ZJ - this.timed >>> 0,
          WJ = cJ - this.frameUs >>> 0,
          PJ = this.primed;
        return this.sampled = JJ, this.timed = ZJ, this.frameUs = cJ, this.primed = !0, !(!PJ || sJ > 64 || nJ > 64) && (eJ && WJ <= 1e6 * nJ && (this.windowTimed += nJ, this.windowUs += WJ), eJ && sJ > 0)
      }
      reset() {}
      snapshotAndReset() {
        const JJ = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: JJ,
          submitToDoneMs: null
        }
      }
    }
    const Xx = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class Ux {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(JJ, ZJ) {
        const cJ = Math.min(4096, this.count + ZJ);
        this.samples.fill(JJ, this.count, cJ), this.count = cJ
      }
      clear() {
        this.count = 0
      }
      take() {
        const JJ = this.count;
        if (this.count = 0, JJ < 30) return Xx;
        const ZJ = this.samples.subarray(0, JJ).sort(),
          cJ = cJ => ZJ[Math.min(JJ - 1, Math.floor(cJ * JJ))];
        return {
          lagP50Ms: cJ(.5),
          lagP90Ms: cJ(.9)
        }
      }
    }
    class Tx {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Ux
      }
      onFrame(JJ, ZJ) {
        const cJ = JJ.headerWord(Pe.H.Pacing),
          eJ = JJ.headerWord(Pe.H.PacingLagUs),
          sJ = (cJ >>> Pe.$.LagsShift) - (this.word >>> Pe.$.LagsShift) & Pe.$.CountMask,
          nJ = sJ > 0 ? (eJ - this.lagUs >>> 0) / sJ / 1e3 : 0,
          WJ = this.primed && sJ <= 64 && nJ <= 6e4;
        this.word = cJ, this.lagUs = eJ, this.primed = !0, WJ && ZJ && sJ > 0 && 0 !== (cJ & Pe.$.Defaulted) && this.lags.add(nJ, sJ)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(JJ) {
        return JJ ? this.lags.take() : (this.lags.clear(), Xx)
      }
    }
    var ox = cJ(4066),
      JF = cJ(35404),
      ZF = cJ(4084),
      cF = cJ(42870),
      eF = cJ(35402),
      sF = cJ(4004),
      nF = cJ(4093);
    const WF = {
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

    function PF(JJ) {
      return new xF(JJ)
    }
    class xF {
      constructor(JJ) {
        this.shell = JJ, this.tracker = new Mx.c, this.gpu = new fx, this.pacing = new Tx, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new mx, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new ox.d(this.tracker, ((JJ, ZJ, cJ, eJ) => {
          this.shell.mainStalled(JJ, ZJ, cJ, eJ)
        }), (JJ => this.shell.mV(JJ))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, JF.b)(JJ.backend, JJ.canvas, JJ.adapterVendor), this.tracker.start((() => !JJ.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, sF.b)("wasm", (() => {
          const {
            n: ZJ,
            sampleCount: cJ
          } = (0, cF.f)();
          return `${JJ.backend}, quality steps aim at up to ${nF.b.target.maxFps} fps, pixel n ${ZJ}, msaa ${cJ}`
        }), (ZJ => {
          ZJ.setLoadCounts(JJ.readLoadCounts), this.frameDebug = ZJ
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(JJ) {
        var ZJ;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(JJ), null === (ZJ = this.frameDebug) || void 0 === ZJ || ZJ.animationFrame()
      }
      sendsWent(JJ, ZJ, cJ) {
        this.ping.onFrame(JJ.headerWord(Pe.H.PingSent), ZJ), this.sendsStartMs = ZJ, this.sendsEndMs = cJ
      }
      frameRan(JJ, ZJ, cJ, eJ) {
        var sJ;
        this.ping.onFrame(JJ.headerWord(Pe.H.PingSent), cJ);
        const nJ = this.tracker;
        this.pacing.onFrame(JJ, nJ.isSampling());
        const WJ = JJ.headerWord(Pe.H.TickUs) / 1e3 + (0, pe.J)();
        var PJ;
        (nJ.xI(WJ), null === (sJ = this.frameDebug) || void 0 === sJ || sJ.wasmFrame(JJ, ZJ, cJ, eJ, nJ.isSampling(), WJ), null !== this.game) && (null === (PJ = this.frameDebug) || void 0 === PJ || PJ.inGame());
        const xJ = this.sendsStartMs >= ZJ ? this.sendsEndMs - this.sendsStartMs : 0,
          FJ = Math.max(0, cJ - ZJ - WJ - xJ);
        if ("drawn" !== eJ) return void("paced" === eJ ? (this.pacedCpuMs += FJ, this.mainStall.paced()) : "skipped" === eJ && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(ZJ), nJ.onFrameStart(ZJ);
        this.gpu.onFrame(JJ.headerWord(Pe.H.GpuSampled), JJ.headerWord(Pe.H.GpuTimed), JJ.headerWord(Pe.H.GpuFrameUs), nJ.isSampling()) && nJ.onGpuSampleStarted(), nJ.onFrameCpu(FJ + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(ZJ)
      }
      framePaced() {
        var JJ;
        this.mainStall.paced(), null === (JJ = this.frameDebug) || void 0 === JJ || JJ.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const JJ of this.timers) clearInterval(JJ);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const JJ = this.shell.joinedGame();
        if (JJ !== this.game) {
          var ZJ;
          if (this.game = JJ, null !== JJ) null === (ZJ = this.frameDebug) || void 0 === ZJ || ZJ.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, this.mainStall.reset()
        }
        return null !== JJ
      }
      countFpsFrame(JJ) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = JJ
        }
        this.fpsFrames++;
        const ZJ = JJ - this.fpsSpanStartMs;
        if (!(ZJ < lx.c)) {
          if (!document.hidden) {
            const JJ = 1e3 * this.fpsFrames / ZJ;
            this.firstSpanFps ??= JJ, this.initialFps = this.firstSpanFps, this.fpsOverTime = JJ
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = JJ
        }
      }
      flush() {
        const JJ = this.followGame(),
          {
            cpuFrameMs: ZJ,
            refreshHz: cJ,
            cpuBottleneck: sJ,
            frameIntervalCv: nJ,
            ...WJ
          } = this.tracker.snapshotAndReset(),
          PJ = this.shell.inGame(),
          xJ = PJ && this.inGameAtLastFlush,
          FJ = xJ ? WJ : (0, dx.f)(WJ),
          iJ = this.pacing.snapshotAndReset(xJ);
        if (this.inGameAtLastFlush = PJ, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !JJ || !this.shell.canSend()) return;
        const hJ = performance.now(),
          RJ = (0, Kx.u)((0, Kx.r)(hJ), this.unsentPage),
          tJ = function(JJ, ZJ, cJ, sJ, nJ, WJ, PJ, xJ) {
            var FJ, iJ, hJ, SJ, RJ;
            const CJ = {},
              {
                canvas: tJ
              } = JJ,
              gJ = (0, Ox.i)({
                refreshHz: ZJ.refreshHz,
                msaa: JJ.msaa(),
                autoMsaaOff: (0, eF.d)()
              });
            for (const pJ of (0, Vx.d)()) {
              const qJ = pJ.name;
              let jJ;
              if ((0, Gx.P)(qJ)) jJ = (0, Kx.d)(qJ);
              else if ((0, Kx.h)(qJ)) jJ = xJ[qJ];
              else if ((0, Ox.k)(qJ)) jJ = gJ[qJ];
              else switch (qJ) {
                case "fps":
                  jJ = sJ;
                  break;
                case "Ax":
                  jJ = nJ;
                  break;
                case "zx":
                  jJ = (0, ZF.G)((0, cF.f)().n);
                  break;
                case "Qx":
                  jJ = Math.max(tJ.width, tJ.height);
                  break;
                case "Vx":
                  jJ = Math.min(tJ.width, tJ.height);
                  break;
                case "Gx":
                  jJ = navigator.hardwareConcurrency || null;
                  break;
                case "kx":
                  jJ = (0, Rn.getWebGpuSupported)();
                  break;
                case "Mx":
                  jJ = null === JJ.fallbackReason ? null : WF[JJ.fallbackReason];
                  break;
                case "Yx":
                  jJ = ZJ.cpuFrameMs;
                  break;
                case "ux":
                  jJ = ZJ.refreshHz;
                  break;
                case "Ox":
                  jJ = ZJ.cpuBottleneck;
                  break;
                case "Kx":
                  jJ = ZJ.frameIntervalCv;
                  break;
                case "lx":
                  jJ = ZJ.frameMs;
                  break;
                case "Nx":
                  jJ = ZJ.tickMs;
                  break;
                case "Ux":
                  jJ = ZJ.mainBusyShare;
                  break;
                case "Tx":
                  jJ = ZJ.mainProbeDelayMs;
                  break;
                case "yx":
                  jJ = ZJ.longAnimationFramesPerMin;
                  break;
                case "Dx":
                  jJ = ZJ.longAnimationFrameTimeShare;
                  break;
                case "Bx":
                  jJ = ZJ.longAnimationFrameScriptShare;
                  break;
                case "mx":
                  jJ = ZJ.framesOver50msPerMin;
                  break;
                case "Xx":
                  jJ = ZJ.framesOver100msPerMin;
                  break;
                case "ox":
                  jJ = ZJ.gpuPassMs;
                  break;
                case "JF":
                  jJ = ZJ.gpuSubmitToDoneMs;
                  break;
                case "ZF":
                  jJ = cJ.lagP50Ms;
                  break;
                case "cF":
                  jJ = cJ.lagP90Ms;
                  break;
                case "CF":
                  jJ = (0, Qx.f)(WJ);
                  break;
                case "vx":
                  jJ = PJ;
                  break;
                case "eF":
                case "sF":
                case "nF":
                case "WF":
                case "PF":
                case "xF":
                case "FF":
                case "iF":
                case "hF":
                case "SF":
                case "RF":
                case "tF":
                case "gF":
                case "pF":
                case "qF":
                  jJ = null;
                  break;
                case "GF":
                  jJ = (0, Rn.getPlatformType)();
                  break;
                case "kF":
                  jJ = (0, Rn.getGpuVendor)();
                  break;
                case "dF":
                  jJ = rx.b[JJ.backend];
                  break;
                case "MF":
                  jJ = (0, Nx.d)();
                  break;
                case "YF":
                  jJ = (0, Rn.getOperatingSystem)();
                  break;
                case "uF":
                  jJ = (0, Rn.getTrafficSource)();
                  break;
                case "KF":
                  jJ = null !== (FJ = eJ.d.get("gameEntrySource")) && void 0 !== FJ ? FJ : kx.g;
                  break;
                case "lF":
                  jJ = null !== (iJ = ZJ.frameLimiter) && void 0 !== iJ ? iJ : kx.g;
                  break;
                case "NF":
                  jJ = (0, Yx.k)();
                  break;
                case "yF":
                  jJ = null !== (hJ = (0, ux.d)()) && void 0 !== hJ ? hJ : kx.g;
                  break;
                case "DF":
                  jJ = (0, Yx.e)(tJ.width, tJ.height);
                  break;
                case "BF":
                  jJ = (0, Vx.h)(-(new Date).getTimezoneOffset());
                  break;
                case "TF":
                  jJ = null !== (SJ = JJ.fallbackReason) && void 0 !== SJ ? SJ : kx.g;
                  break;
                case "Zi":
                  jJ = "ready";
                  break;
                case "ci":
                  jJ = (0, Rn.getSoftwareRenderer)();
                  break;
                case "mF":
                  jJ = (0, yx.b)();
                  break;
                case "fF":
                  jJ = (0, Dx.f)().replayState;
                  break;
                case "XF":
                  jJ = (0, Dx.f)().replaySelection;
                  break;
                case "UF":
                  jJ = null !== JJ.shaderPackReach() ? "true" : "false";
                  break;
                case "ei":
                  jJ = null !== (RJ = JJ.shaderPackReach()) && void 0 !== RJ && RJ.sceneDepth ? "true" : "false";
                  break;
                case "si": {
                  const ZJ = JJ.shaderPackReach();
                  jJ = null !== ZJ && void 0 !== ZJ && ZJ.sunShadow ? "all" : null !== ZJ && void 0 !== ZJ && ZJ.airShadow ? "air" : "none";
                  break
                }
                case "ni":
                  jJ = Bx.H;
                  break;
                case "Ri":
                  jJ = (0, Kx.i)();
                  break;
                case "rF": {
                  const ZJ = JJ.Wg();
                  jJ = null === ZJ ? kx.g : String(ZJ);
                  break
                }
                case "oF":
                case "Ji":
                  jJ = kx.g;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${qJ}`)
              }
              if (void 0 === jJ) throw new Error(`Metric ${qJ} has no value`);
              CJ[qJ] = jJ
            }
            return CJ
          }(this.shell, {
            cpuFrameMs: ZJ,
            refreshHz: cJ,
            cpuBottleneck: sJ,
            frameIntervalCv: nJ,
            ...FJ
          }, iJ, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), RJ);
        if (! function(JJ, ZJ, cJ) {
            return (0, sc.e)(), JJ(CJ.t.Send, ZJ, cJ)
          }(this.shell.writeCmd, SJ.Cd, function(JJ) {
            const ZJ = (0, OJ.i)((0, Pc.e)(JJ)),
              cJ = new Uint8Array(CJ.ie.BYTES + ZJ.length);
            return new DataView(cJ.buffer).setUint16(0, Pc.b.AnalyticsUpdate, !0), cJ.set(ZJ, CJ.ie.BYTES), cJ
          }(tJ))) return this.unsentPage = RJ, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Qx.d), (0, Kx.n)(tJ, "wasm", hJ)
      }
    }
    var FF = cJ(41342);

    function iF(JJ, ZJ, cJ) {
      const eJ = new Map;
      return (0, FF.c)(((JJ, cJ, eJ) => ZJ.IP(JJ, cJ, eJ)), ((ZJ, cJ, sJ) => {
        const nJ = `${ZJ},${cJ},${sJ}`;
        return eJ.has(nJ) || eJ.set(nJ, (0, mZ.b)(JJ, ZJ, cJ, sJ)), eJ.get(nJ)
      }), cJ)
    }
    var hF = cJ(41348),
      SF = cJ(42865);

    function RF(JJ) {
      const ZJ = null !== JJ && 0 !== (CJ.z.playerFlags(JJ.api.apiView, 0) & CJ.Vd.CursorAim);
      ZJ !== (0, SF.l)() && (0, SF.I)(ZJ, null !== JJ)
    }

    function CF(JJ) {
      return (0, Ve.c)(Ge.I, JJ)
    }
    var tF = cJ(43006);
    const gF = new nJ.d((JJ => cJ(55222)(`./${JJ}/${JJ}Client`)));
    let pF = null,
      qF = null;
    async function jF(JJ) {
      pF ??= cJ.e(33).then((() => cJ(40757))).then((JJ => {
        qF = JJ.createDefaultClientPlugins
      }), (JJ => {
        throw pF = null, JJ
      })), await Promise.all([gF.load(JJ), pF])
    }

    function IF(JJ) {
      JJ.load(new DZ(xs, new hs))
    }
    let wF = !1;
    const LF = new WeakMap;

    function AF(JJ) {
      try {
        JJ()
      } catch (ZJ) {
        console.error("[bloxd-wasm-client] a session-end step failed", ZJ)
      }
    }

    function bF(JJ, ZJ) {
      ! function() {
        var JJ, ZJ;
        ns.Howler.volume();
        const cJ = ns.Howler;
        null === (JJ = cJ._autoResume) || void 0 === JJ || JJ.call(cJ), null === (ZJ = cJ._autoSuspend) || void 0 === ZJ || ZJ.call(cJ)
      }();
      const cJ = new IJ(ZJ.core, ZJ.memory, ZJ.audio);
      let nJ;
      try {
        nJ = new ks(cJ, ZJ.options)
      } catch (SJ) {
        return JJ.crash(Ms.E, SJ), null
      }(0, xJ.h)(ds(cJ, nJ));
      const iJ = new mP({
        running: JJ,
        api: cJ,
        core: ZJ.core,
        memory: ZJ.memory,
        staleOr: ZJ.staleOr,
        reportFault: ZJ.reportReplayFault,
        options: ZJ.options,
        sessionInfo: ZJ.sessionInfo,
        replayShaderPack: ZJ.replayShaderPack
      });
      (0, pe.C)();
      const hJ = new Te({
        api: cJ,
        tables: nJ,
        sessionInfo: ZJ.sessionInfo,
        gameFactory: JJ => gF.loadedFactory(JJ),
        defaultPlugins: (JJ, ZJ, cJ, eJ) => {
          if (null === qF) throw new Error("The default plugins started before they loaded");
          return qF(JJ, ZJ, cJ, eJ)
        },
        serverOptions: ZJ.options,
        onNetEvent: JJ => {
          iJ.netEvent(JJ), ZJ.onNetEvent(JJ)
        },
        setLocalOptions: ZJ => {
          XP(JJ, {
            changes: ZJ,
            reset: !1
          })
        },
        playSound: (JJ, cJ, eJ, sJ, nJ, WJ, PJ) => ZJ.audio.playGame(JJ, cJ, eJ, sJ, nJ, WJ, PJ),
        preloadSounds: JJ => {
          ZJ.audio.preload(function(JJ) {
            const ZJ = [];
            for (const cJ of JJ) {
              const JJ = kZ(cJ);
              if (null !== JJ)
                for (let cJ = JJ[0]; cJ < JJ[0] + JJ[1]; cJ++) ZJ.push(cJ)
            }
            return ZJ
          }(JJ))
        },
        onSessionEnd: () => {
          AF(sJ.m), AF(qs), AF((() => {
            eJ.d.set({
              openInGameMenuName: null
            })
          })), AF((() => {
            ZJ.audio.endSession()
          }))
        },
        beforeWrite: ZJ.beforeWrite,
        beforeOp: ZJ.beforeOp,
        cameraScreen: ps,
        showCameraFacing: Is,
        reportCameraFault: ZJ.reportCameraFault,
        onEventOverflow: ZJ.onEventOverflow,
        screenBandY: PJ.j,
        replayEntities: iJ.entityHooks,
        hasPackModel: ZJ.hasPackModel
      });
      return hJ.attach(JJ), LF.set(hJ, iJ), es(hJ.items, ZJ.audio),
        function(JJ) {
          JJ.setClientFreeCameraGrant("isDev", !1);
          const ZJ = ZJ => {
            JJ.setClientFreeCameraGrant("hasDeveloperRank", ZJ.playerHasRank("developer"))
          };
          (0, WJ.k)("userContextUpdated", ZJ)
        }(hJ), wF || (wF = !0, (0, WJ.k)("appManagerUpdated|openInGameMenuName", (JJ => {
          !JJ && (0, FJ.p)().includes(FJ.d) && (0, FJ.t)(FJ.d)
        }))), hJ
    }

    function EF(JJ) {
      try {
        JJ.closeGame()
      } finally {
        var ZJ;
        null === (ZJ = LF.get(JJ)) || void 0 === ZJ || ZJ.stop(), LF.delete(JJ)
      }
    }
  },
  42870: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => LJ,
      f: () => SJ,
      i: () => jJ,
      m: () => wJ,
      n: () => IJ,
      p: () => AJ
    });
    var eJ = cJ(160),
      sJ = cJ(16),
      nJ = cJ(18),
      WJ = cJ(4084),
      PJ = cJ(1332),
      xJ = cJ(35402),
      FJ = cJ(308),
      iJ = cJ(80),
      hJ = cJ(155);

    function SJ() {
      var JJ;
      const ZJ = (0, WJ.Q)(),
        cJ = function(JJ, ZJ) {
          return {
            sampleCount: JJ.antiAliasing ? 4 : 1,
            n: (0, WJ.E)(JJ.pixelScale, ZJ),
            pixelated: (0, WJ.B)(JJ.pixelSmoothing)
          }
        }(sJ.d.get("clientEscMenuOptions"), ZJ);
      return cJ.sampleCount > 1 && (0, xJ.d)() && (cJ.sampleCount = 1), cJ.n = null !== (JJ = (0, xJ.n)()) && void 0 !== JJ ? JJ : cJ.n, eJ.i.includes((0, iJ.getSoftwareRenderer)()) && (cJ.sampleCount = 1, cJ.n = Math.max(cJ.n, (0, WJ.E)(hJ.s.pixelScale, ZJ))), cJ
    }
    let RJ = null,
      CJ = null;
    const tJ = new Set;
    let gJ = null;

    function pJ() {
      for (const JJ of tJ) JJ()
    }

    function qJ() {
      if (null === RJ) {
        const JJ = document.createElement("div");
        JJ.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", JJ.setAttribute("aria-hidden", "true"), document.body.append(JJ), CJ = JJ, RJ = new WJ.e(JJ, pJ)
      }
      return RJ
    }

    function jJ(JJ) {
      const ZJ = (0, WJ.m)(),
        [cJ, eJ] = qJ().size(ZJ);
      return (0, WJ.h)(cJ, eJ, ZJ, JJ.n)
    }

    function IJ(JJ) {
      var ZJ, cJ, eJ, sJ;
      const nJ = (0, WJ.m)(),
        [xJ, FJ] = qJ().size(nJ);
      if (xJ <= 0 || FJ <= 0) return null;
      const iJ = (0, WJ.h)(xJ, FJ, nJ, SJ().n);
      return (0, WJ.f)(JJ, iJ), JJ.style.left = `${null!==(ZJ=null===(cJ=gJ)||void 0===cJ?void 0:cJ.rect.left)&&void 0!==ZJ?ZJ:0}px`, JJ.style.top = `${null!==(eJ=null===(sJ=gJ)||void 0===sJ?void 0:sJ.rect.top)&&void 0!==eJ?eJ:0}px`, (0, PJ.U)(JJ.style, gJ), iJ
    }

    function wJ(JJ) {
      gJ = JJ, qJ(), (0, PJ.O)(CJ.style, JJ, ""), pJ()
    }

    function LJ(JJ, ZJ) {
      JJ.style.imageRendering = (0, WJ.S)(ZJ.pixelated)
    }

    function AJ(JJ, ZJ) {
      const cJ = (0, nJ.k)("appManagerUpdated|clientEscMenuOptions", (() => {
          LJ(JJ, SJ()), ZJ()
        })),
        eJ = (0, xJ.B)(ZJ),
        sJ = (0, FJ.o)(ZJ);
      return qJ(), tJ.add(ZJ), () => {
        cJ(), eJ(), sJ(), tJ.delete(ZJ)
      }
    }
  },
  42932: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      i: () => tJ,
      m: () => xJ,
      q: () => IJ,
      t: () => jJ,
      v: () => wJ
    });
    var eJ = cJ(2414);
    const sJ = 8388608,
      nJ = 1e3,
      WJ = 3e4;
    class PJ extends Error {
      constructor(JJ, ZJ, cJ) {
        super(`${"fetch"===JJ?"fetching":"decoding"} ${ZJ} failed`, cJ), this.stage = JJ, this.source = ZJ, this.name = "ShellImageError"
      }
    }
    async function xJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eJ.G,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return iJ(await FJ(JJ, ZJ), "string" === typeof JJ ? JJ : null, cJ)
    }
    async function FJ(JJ, ZJ) {
      if ("string" !== typeof JJ) return JJ;
      try {
        return await ZJ(JJ)
      } catch (cJ) {
        throw new PJ("fetch", JJ, {
          cause: cJ
        })
      }
    }
    async function iJ(JJ, ZJ, cJ) {
      try {
        const ZJ = new Blob([JJ.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(ZJ, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: cJ
        })
      } catch (eJ) {
        throw new PJ("decode", null !== ZJ && void 0 !== ZJ ? ZJ : `${JJ.byteLength} bytes`, {
          cause: eJ
        })
      }
    }
    let hJ = null;
    const SJ = new Map;
    let RJ = 1;
    const CJ = new Map;

    function tJ(JJ) {
      var ZJ;
      if (hJ = JJ, null !== JJ) {
        null === (ZJ = JJ.RsJ) || void 0 === ZJ || ZJ.call(JJ, qJ);
        for (const [ZJ, cJ] of SJ) gJ(JJ, ZJ, cJ);
        SJ.clear()
      }
    }

    function gJ(JJ, ZJ, cJ) {
      CJ.has(ZJ) && void 0 !== JJ.SsJ ? JJ.SsJ(ZJ, cJ) : JJ.isJ(ZJ, cJ)
    }

    function pJ(JJ, ZJ) {
      hJ ? gJ(hJ, JJ, ZJ) : SJ.set(JJ, ZJ)
    }

    function qJ(JJ) {
      const ZJ = CJ.get(JJ);
      void 0 === ZJ || ZJ.decoding || (ZJ.decoding = !0, iJ(ZJ.bytes, ZJ.url, ZJ.orientation).then((cJ => {
        ZJ.decoding = !1, CJ.get(JJ) === ZJ ? (ZJ.failures = 0, pJ(JJ, cJ)) : cJ.close()
      }), (cJ => {
        ZJ.decoding = !1, ZJ.failures++, 1 === ZJ.failures && console.warn(`shellImages: decoding image ${JJ} again failed; trying again until it decodes`, cJ), setTimeout((() => {
          qJ(JJ)
        }), Math.min(nJ * 2 ** (ZJ.failures - 1), WJ))
      })))
    }

    function jJ(JJ) {
      const ZJ = RJ++;
      return pJ(ZJ, JJ), ZJ
    }
    async function IJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eJ.G,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        nJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const WJ = "string" === typeof JJ ? JJ : null,
        PJ = await FJ(JJ, ZJ),
        xJ = await iJ(PJ, WJ, cJ),
        {
          width: hJ,
          height: SJ
        } = xJ,
        tJ = RJ++;
      return nJ && hJ * SJ * 4 >= sJ && CJ.set(tJ, {
        bytes: PJ.slice(),
        url: WJ,
        orientation: cJ,
        decoding: !1,
        failures: 0
      }), pJ(tJ, xJ), {
        id: tJ,
        width: hJ,
        height: SJ
      }
    }

    function wJ(JJ) {
      var ZJ;
      CJ.delete(JJ);
      const cJ = SJ.get(JJ);
      if (cJ) return cJ.close(), void SJ.delete(JJ);
      null === (ZJ = hJ) || void 0 === ZJ || ZJ.hsJ(JJ)
    }
  },
  37587: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => PJ,
      f: () => FJ,
      j: () => WJ,
      k: () => hJ
    });
    var eJ = cJ(37577),
      sJ = cJ(7);
    const nJ = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function WJ(JJ) {
      if (JJ instanceof WebAssembly.RuntimeError) return !0;
      const ZJ = JJ instanceof Error ? JJ.stack : void 0;
      return "string" === typeof ZJ && nJ.test(ZJ)
    }

    function PJ(JJ, ZJ, cJ) {
      var sJ;
      const WJ = JJ instanceof Error ? JJ.name : "thrown",
        PJ = (JJ instanceof Error && null !== (sJ = JJ.stack) && void 0 !== sJ ? sJ : "").split("\n").filter((JJ => nJ.test(JJ))).slice(0, 8).map((JJ => JJ.trim())),
        xJ = null === ZJ ? "wasm memory unknown" : `wasm memory ${Math.round(ZJ/2**20)} MB`,
        FJ = null === cJ.panic ? "" : `, panic: ${(0,eJ.k)(cJ.panic)}`,
        iJ = `${WJ}: ${JJ instanceof Error?JJ.message:String(JJ)}`;
      return `${(0,eJ.p)(cJ.kind,cJ.refusedBytes)} ${iJ} (${xJ})${FJ}${PJ.length>0?` | ${PJ.join(" < ")}`:""}`
    }
    const xJ = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function FJ(JJ) {
      var ZJ;
      let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(JJ instanceof Error) || !xJ.test(JJ.message)) return {};
      if (!("detached" in cJ)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, sJ.$)(null === (ZJ = (0, sJ.T)(cJ, "detached")) || void 0 === ZJ ? void 0 : ZJ.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const iJ = 500;

    function hJ(JJ) {
      let ZJ = "[object Object]";
      try {
        ZJ = String(JJ)
      } catch {}
      if ("[object Object]" !== ZJ) return ZJ;
      try {
        var cJ, eJ;
        return null !== (cJ = null === (eJ = JSON.stringify(JJ)) || void 0 === eJ ? void 0 : eJ.slice(0, iJ)) && void 0 !== cJ ? cJ : ZJ
      } catch {
        return ZJ
      }
    }
  },
  55222: (JJ, ZJ, cJ) => {
    var eJ = {
      "./bedwars/bedwarsClient": [40906, 9],
      "./bridgeBattle/bridgeBattleClient": [40908, 10],
      "./buildAFactory2/buildAFactory2Client": [39979, 89, 86, 87, 258, 275, 11],
      "./classic/classicClient": [40914, 12],
      "./classic/smp2/smp2Client": [40922, 13],
      "./clutch/clutchClient": [40938, 14],
      "./containmentBreach/containmentBreachClient": [40942, 15],
      "./cooking/cookingClient": [41080, 16],
      "./defusal/defusalClient": [41085, 17],
      "./frontline/frontlineClient": [41093, 89, 86, 87, 18],
      "./goalRush/goalRushClient": [41111, 19],
      "./greenville/greenvilleClient": [41113, 181, 226, 20],
      "./hideseek/hideseekClient": [41138, 21],
      "./luckyBedwars/luckyBedwarsClient": [41145, 22],
      "./murderMystery/murderMysteryClient": [41154, 23],
      "./ninetyNineNights/ninetyNineNightsClient": [41157, 24],
      "./oneBlock/oneBlockClient": [41163, 25],
      "./plots/plotsClient": [41173, 26],
      "./pvpCiv/pvpCivClient": [41248, 27],
      "./secretSanta/secretSantaClient": [41254, 28],
      "./shooting/shootingClient": [41256, 282, 29],
      "./skyIslands/skyIslandsClient": [41263, 30],
      "./skyblock/skyblockClient": [40029, 89, 267, 258, 181, 249, 31],
      "./tsunami/tsunamiClient": [41268, 32]
    };

    function sJ(JJ) {
      if (!cJ.o(eJ, JJ)) return Promise.resolve().then((() => {
        var ZJ = new Error("Cannot find module '" + JJ + "'");
        throw ZJ.code = "MODULE_NOT_FOUND", ZJ
      }));
      var ZJ = eJ[JJ],
        sJ = ZJ[0];
      return Promise.all(ZJ.slice(1).map(cJ.e)).then((() => cJ(sJ)))
    }
    sJ.keys = () => Object.keys(eJ), sJ.id = 55222, JJ.exports = sJ
  },
  37577: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ,
      g: () => nJ,
      k: () => xJ,
      n: () => WJ,
      p: () => sJ
    });
    const eJ = /^alloc_failed (\d+) bytes$/;

    function sJ(JJ, ZJ) {
      return nJ(JJ, ZJ) ? `trap=alloc_failed ${ZJ} bytes` : `trap=${JJ}`
    }

    function nJ(JJ, ZJ) {
      return "unreachable" === JJ && ZJ > 0
    }

    function WJ(JJ, ZJ, cJ) {
      const eJ = function(JJ) {
        return JJ instanceof WebAssembly.RuntimeError ? /unreachable/i.test(JJ.message) ? "unreachable" : /out of bounds/i.test(JJ.message) ? "out_of_bounds" : "runtime_error" : (JJ instanceof RangeError || JJ instanceof Error && "InternalError" === JJ.name) && /call stack|recursion/i.test(JJ.message) ? "stack_overflow" : "js_error"
      }(JJ);
      if ("unreachable" !== eJ) return {
        kind: eJ,
        panic: null,
        refusedBytes: 0
      };
      const sJ = ZJ(),
        nJ = cJ();
      return {
        kind: eJ,
        panic: nJ > 0 ? null : sJ,
        refusedBytes: nJ
      }
    }
    const PJ = 300;

    function xJ(JJ) {
      return JJ.replace(/\s*\n\s*/g, " / ").slice(0, PJ)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);