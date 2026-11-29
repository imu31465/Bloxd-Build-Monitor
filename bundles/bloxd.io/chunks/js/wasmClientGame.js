export const id = 69;
export const ids = [69];
export const modules = {
  40634: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX,
      d: () => aX
    });
    var fX = CX(27);

    function aX(XX) {
      return "refetchCode" === XX || "devDownloadJson" === XX || XX.startsWith("Plugin")
    }

    function nX(XX, RX) {
      "refetchCode" !== XX ? "Plugin|MobAiPlugin|ShowPetUi" !== XX ? Promise.all([CX.e(128), CX.e(129), CX.e(118), CX.e(120), CX.e(248)]).then((() => CX(54128))).then((CX => {
        let {
          runClientGameMessage: fX
        } = CX;
        fX(XX, RX)
      })).catch((RX => {
        console.error(`Game message ${XX} failed`, RX)
      })) : fX.j.ed("showPetUi", RX) : fX.j.ed("refetchCode")
    }
  },
  10063: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      g: () => AX,
      k: () => oX,
      o: () => iX
    });
    var fX = CX(27);
    const aX = "touchSprintChanged";
    let nX = !0;

    function AX() {
      return nX
    }

    function oX(XX) {
      XX !== nX && (nX = XX, fX.j.ed(aX, XX))
    }

    function iX(XX, RX) {
      return null !== XX && null !== RX && XX > RX
    }
  },
  54978: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      f: () => aX
    });
    const fX = ["recording", "freecam", "keyframe"];

    function aX() {
      const XX = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(XX[1]) << 32n | BigInt(XX[0])
    }
  },
  35414: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      e: () => iX
    });
    var fX = CX(23);
    const aX = 24,
      nX = "farNametags",
      AX = 1e5;

    function oX() {
      var XX;
      return null === (XX = fX.d.get("showDistantNametags")) || void 0 === XX || XX
    }

    function iX() {
      var XX;
      return null !== (XX = function() {
        const XX = new URLSearchParams(window.location.search).get(nX),
          RX = null === XX || "" === XX ? NaN : Number(XX);
        return Number.isFinite(RX) && RX >= 0 ? Math.min(RX, AX) : null
      }()) && void 0 !== XX ? XX : oX() ? 0 : aX
    }
  },
  54975: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      blockIdOf: () => NL.c,
      clearWasmCameraScreen: () => Ta,
      creativeItemIds: () => Qf.creativeItemIds,
      decodeMapSettings: () => QL,
      drainTextRerasters: () => Ai.e,
      enchantmentPerksOf: () => Qf.enchantmentPerksOf,
      endGameHost: () => VL,
      followCursorAim: () => bL,
      followMenuPrefs: () => un,
      loadAudio: () => WL,
      loadClientGame: () => zL,
      loadTextIcons: () => Ai.f,
      rasterText: () => ni.f,
      readBoardToEdit: () => GL,
      readDrawCensus: () => TL.c,
      setTextHost: () => Ai.o,
      setTextLocalPlayer: () => Ai.r,
      showInCreativeInvenOf: () => Qf.showInCreativeInvenOf,
      startGameHost: () => BL,
      startShellAnalytics: () => dL,
      startSkyFeed: () => Mi,
      textChanged: () => Ai.x,
      warmText: () => ni.k,
      wasmCameraScreen: () => Qa
    });
    CX(38032);
    var fX = CX(23),
      aX = CX(38272),
      nX = CX(40801),
      AX = CX(27),
      oX = CX(4635),
      iX = CX(38264),
      LX = CX(1385),
      cX = CX(671),
      dX = CX(39758),
      hX = CX(5536),
      PX = CX(42615),
      GX = CX(42555);
    const NX = GX.Kb / 4,
      eX = GX.r.PlaySound,
      bX = GX.r.SoundReset,
      QX = hX.bb.ReplayFailed,
      TX = hX.bb.RecorderEvent;
    class uX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = XX, this.memory = RX, this.audio = CX, this.serverIds = new Int32Array(256).fill(GX._c), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(GX.v.BYTES)), this.renderPtr = 0, this.dh = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new GX.Y(XX, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.AnX(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(XX, RX) {
        const CX = this.eventView();
        return new Uint8Array(CX.buffer, CX.byteOffset + XX, RX)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return GX.v.localId(this.apiView, 0)
      }
      localDeaths() {
        return GX.v.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const XX = this.apiView,
          RX = GX.v.entRenderPtr(XX, 0),
          CX = GX.v.entVisPtr(XX, 0),
          fX = GX.v.entCapacity(XX, 0);
        if (RX !== this.renderPtr || CX !== this.visPtr || fX !== this.dh || this.renderBuffer !== this.buffer) {
          this.renderPtr = RX, this.visPtr = CX, this.dh = fX, this.renderBuffer = this.buffer;
          const XX = this.memoryView(Float32Array, RX, fX * NX, "the render array"),
            aX = this.memoryView(Uint8Array, CX, fX, "the visibility array");
          this.renderCapacity = XX && aX ? fX : 0, this.render = XX && aX ? XX : new Float32Array(0), this.vis = XX && aX ? aX : new Uint8Array(0)
        }
      }
      memoryView(XX, RX, CX, fX) {
        try {
          return (0, PX.k)(XX, this.memory().buffer, RX, CX, fX)
        } catch (aX) {
          return this.keepCorruption(aX), null
        }
      }
      memoryData(XX, RX, CX, fX) {
        try {
          return (0, PX.d)(this.memory().buffer, XX, RX, CX, fX)
        } catch (aX) {
          return this.keepCorruption(aX), null
        }
      }
      scratchData(XX, RX) {
        const CX = this.scratch(),
          fX = this.scratchView;
        return (null === fX || void 0 === fX ? void 0 : fX.buffer) === this.memory().buffer && fX.byteOffset === CX && fX.byteLength >= XX ? fX : (this.scratchView = this.memoryData(CX, XX, 8, RX), this.scratchView)
      }
      reportCorruption(XX) {
        this.keepCorruption(new PX.b(XX))
      }
      keepCorruption(XX) {
        if (!(XX instanceof PX.b)) throw XX;
        this.corruption ??= XX
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(XX, RX, CX) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: fX,
          len: aX
        } = XX;
        this.eventsPtr = fX, this.eventsLen = aX, this.eventsBuffer = null;
        const nX = this.eventView();
        for (let LX = 0; LX < aX;) {
          const XX = nX.getUint32(LX, !0),
            CX = 65535 & XX,
            fX = XX >>> 16,
            aX = LX + hX.ab;
          if (CX === GX.r.EntitySpawned) {
            var AX;
            if (fX !== GX.Pb.BYTES) throw ZX(CX, LX, fX);
            const XX = GX.Pb.serverId(nX, aX);
            this.spawned(XX, GX.Pb.index(nX, aX), GX.Pb.kind(nX, aX)), null === (AX = RX.entityAdded) || void 0 === AX || AX.call(RX, XX)
          } else if ((CX === GX.r.ChunkSlot || CX === GX.r.EntityInfoChanged) && !(0, GX.oe)(CX, nX, aX, fX, RX)) throw ZX(CX, LX, fX);
          LX = aX + (0, hX.pe)(fX)
        }
        try {
          var oX;
          null === (oX = RX.afterPrescan) || void 0 === oX || oX.call(RX), this.throwCorruption(), !CX() && this.dispatch(XX, RX, CX) && (this.throwCorruption(), this.applyListener(), RX.afterWalk(XX.kind)), this.throwCorruption()
        } catch (iX) {
          throw iX instanceof PX.b && (this.corruption ??= iX), iX
        } finally {
          CX() || null !== this.corruption || this.applyDespawns(aX, RX)
        }
      }
      applyDespawns(XX, RX) {
        const CX = this.eventView();
        for (let aX = 0; aX < XX;) {
          const XX = CX.getUint32(aX, !0),
            nX = aX + hX.ab;
          if ((65535 & XX) === GX.r.EntityDespawned && XX >>> 16 === GX.Pb.BYTES) {
            const XX = GX.Pb.serverId(CX, nX);
            var fX;
            if (this.despawned(XX, GX.Pb.index(CX, nX))) null === (fX = RX.entityRemoved) || void 0 === fX || fX.call(RX, XX)
          }
          aX = nX + (0, hX.pe)(XX >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(XX, RX, CX) {
        const {
          len: fX,
          net: aX,
          netOffsets: nX
        } = XX;
        let AX = this.eventView(),
          oX = 0;
        for (let zX = 0; zX < fX;) {
          const XX = AX.getUint32(zX, !0),
            fX = 65535 & XX,
            JX = XX >>> 16,
            pX = zX + hX.ab;
          let BX = !1;
          if (oX < aX.length && nX[oX] === zX) RX.netEvent(aX[oX]), oX++, BX = !0;
          else if (fX === hX.bb.LocalPlayerBound) {
            var iX;
            if (JX !== hX.Ib) throw ZX(fX, zX, JX);
            null === (iX = RX.localPlayerBound) || void 0 === iX || iX.call(RX, AX.getInt32(pX, !0)), BX = !0
          } else if (fX === hX.bb.LocalHurt) {
            var LX;
            if (JX !== hX.Hb) throw ZX(fX, zX, JX);
            null === (LX = RX.localHurt) || void 0 === LX || LX.call(RX, AX.getInt32(pX, !0), AX.getFloat32(pX + 4, !0), AX.getUint32(pX + 8, !0)), BX = !0
          } else if (fX === hX.bb.AttackHit) {
            var cX;
            if (JX !== hX.b) throw ZX(fX, zX, JX);
            const XX = AX.getFloat32(pX, !0),
              CX = AX.getFloat32(pX + 4, !0),
              aX = AX.getFloat32(pX + 8, !0),
              nX = AX.getUint32(pX + 12, !0);
            null === (cX = RX.attackHit) || void 0 === cX || cX.call(RX, XX, CX, aX, 0 !== (nX & hX.m.Crit), 0 !== (nX & hX.m.HitSelf))
          } else if (fX === hX.bb.PhysicsType) {
            var dX;
            if (JX !== hX.cc) throw ZX(fX, zX, JX);
            null === (dX = RX.physicsType) || void 0 === dX || dX.call(RX, AX.getUint32(pX, !0), AX.getInt32(pX + 4, !0)), BX = !0
          } else if (fX === hX.bb.VehicleEffect) {
            var PX;
            const XX = WX(AX, pX, JX);
            if (null === XX) throw ZX(fX, zX, JX);
            null === (PX = RX.vehicleEffect) || void 0 === PX || PX.call(RX, XX.op, XX.name, XX.icon, XX.level, XX.durationMs), BX = !0
          } else if (fX === hX.bb.ZoomChanged) {
            var NX;
            if (JX !== hX.Yd) throw ZX(fX, zX, JX);
            null === (NX = RX.zoomChanged) || void 0 === NX || NX.call(RX, AX.getFloat32(pX, !0), AX.getUint8(pX + 4)), BX = !0
          } else if (fX === hX.bb.ZoomDisabled) {
            var uX;
            if (0 !== JX) throw ZX(fX, zX, JX);
            null === (uX = RX.zoomDisabled) || void 0 === uX || uX.call(RX), BX = !0
          } else if (fX === hX.bb.BhopDisabled) {
            var jX;
            if (0 !== JX) throw ZX(fX, zX, JX);
            null === (jX = RX.bhopDisabled) || void 0 === jX || jX.call(RX), BX = !0
          } else if (fX === hX.bb.GameCamera) {
            var SX;
            null === (SX = RX.gameCamera) || void 0 === SX || SX.call(RX, new Uint8Array(AX.buffer, AX.byteOffset + pX, JX).slice()), BX = !0
          } else if (fX === GX.r.ChunkSlot || fX === GX.r.EntityInfoChanged);
          else if (fX >= eX && fX <= bX) {
            if (this.audio && !this.audio.onAudioEvent(fX, AX, pX, JX)) throw ZX(fX, zX, JX)
          } else if (fX >= QX && fX <= TX) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(fX, AX, pX, JX)) throw ZX(fX, zX, JX);
              BX = !0
            }
          } else if (fX >= GX.ld && fX <= GX.md && fX !== hX.bb.EnvLighting) {
            if (!(0, GX.oe)(fX, AX, pX, JX, RX)) throw ZX(fX, zX, JX);
            BX = !0
          }
          if (BX) {
            if (CX()) return !1;
            AX = this.eventView()
          }
          zX = pX + (0, hX.pe)(JX)
        }
        return !CX()
      }
      applyListener() {
        var XX;
        if (!this.audio) return;
        const RX = GX.v.audioViewPtr(this.apiView, 0),
          CX = this.memory().buffer;
        let fX = this.audioView;
        (null === (XX = fX) || void 0 === XX ? void 0 : XX.buffer) === CX && fX.byteOffset === RX || (fX = (0, PX.d)(CX, RX, GX.z.BYTES, 8, "the audio view"), this.audioView = fX), fX && this.audio.applyListener(fX)
      }
      indexOf(XX) {
        return this.indexById.get("number" === typeof XX ? XX : +XX)
      }
      isLocal(XX) {
        return XX !== GX._c && XX === GX.v.localId(this.apiView, 0)
      }
      iW(XX) {
        const RX = [0, 0, 0];
        return this.readPosition("number" === typeof XX ? XX : +XX, RX) ? RX : null
      }
      readPosition(XX, RX) {
        const CX = this.apiView;
        if (void 0 !== this.indexById.get(XX) && this.isLocal(XX)) {
          for (let XX = 0; XX < 3; XX++) RX[XX] = GX.v.localPos(CX, 0, XX);
          return !0
        }
        return this.readDrawnPosition(XX, RX)
      }
      readDrawnPosition(XX, RX) {
        const CX = this.apiView,
          fX = this.indexById.get(XX);
        if (void 0 === fX || fX >= this.renderCapacity) return RX[0] = RX[1] = RX[2] = NaN, !1;
        const aX = fX * NX;
        for (let nX = 0; nX < 3; nX++) RX[nX] = this.render[aX + nX] + GX.v.origin(CX, 0, nX);
        return !0
      }
      checkValid(XX) {
        return void 0 !== this.indexOf(XX)
      }
      isAlive(XX) {
        const RX = this.indexOf(XX);
        if (void 0 === RX) return null;
        if (this.ensureViews(), RX >= this.renderCapacity) return null;
        const CX = this.vis[RX];
        return 0 === CX ? null : 0 !== (CX & GX.me.Alive)
      }
      getEntityType(XX) {
        const RX = this.indexOf(XX);
        return void 0 === RX ? this.isLocal("number" === typeof XX ? XX : +XX) ? "Player" : null : SX(this.kinds[RX])
      }
      spawned(XX, RX, CX) {
        if (RX >= 1048576) throw new PX.b(`entity ${XX} spawned at index ${RX}`);
        this.ensureIndex(RX), this.serverIds[RX] === XX && null !== this.idStr[RX] || (this.idStr[RX] = String(XX)), this.serverIds[RX] = XX, this.kinds[RX] = CX, this.indexById.set(XX, RX)
      }
      despawned(XX, RX) {
        let CX = !1;
        return this.indexById.get(XX) === RX && (this.indexById.delete(XX), CX = !0), RX < this.serverIds.length && this.serverIds[RX] === XX && (this.serverIds[RX] = GX._c, this.kinds[RX] = 0, this.idStr[RX] = null), CX
      }
      ensureIndex(XX) {
        const RX = this.serverIds.length;
        if (XX < RX) return;
        let CX = 2 * RX;
        for (; CX <= XX;) CX *= 2;
        const fX = new Int32Array(CX).fill(GX._c);
        fX.set(this.serverIds), this.serverIds = fX;
        const aX = new Uint16Array(CX);
        aX.set(this.kinds), this.kinds = aX;
        for (let nX = RX; nX < CX; nX++) this.idStr.push(null)
      }
      eventView() {
        const XX = this.memory().buffer;
        return XX !== this.eventsBuffer && (this.eventsBuffer = XX, this.events = new DataView(XX, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const XX = this.memory().buffer;
        this.buffer = XX, this.viewPtr < 0 && (this.viewPtr = this.core.onX()), this.view = new DataView(XX, this.viewPtr, GX.v.BYTES), this.rereadDirectory()
      }
    }

    function jX(XX) {
      return XX >>> GX.d === GX.s.Item
    }

    function SX(XX) {
      var RX, CX;
      const fX = XX & GX.g;
      switch (XX >>> GX.d) {
        case GX.s.Lifeform:
          return null !== (RX = cX.l[fX]) && void 0 !== RX ? RX : null;
        case GX.s.Throwable:
          return null !== (CX = dX.o[fX]) && void 0 !== CX ? CX : null;
        case GX.s.Mesh:
          return "Mesh";
        case GX.s.Audio:
          return "AudioEntity";
        case GX.s.Item:
          return "Item";
        default:
          return null
      }
    }
    const zX = new TextDecoder;

    function WX(XX, RX, CX) {
      if (CX < hX.Gd.HEAD_BYTES) return null;
      const fX = XX.getUint32(RX, !0),
        aX = XX.getUint32(RX + 20, !0),
        nX = XX.getUint32(RX + 24, !0),
        AX = hX.Gd.HEAD_BYTES + (0, hX.pe)(aX);
      if (fX !== hX.Gd.UPDATE && fX !== hX.Gd.REMOVE || aX > CX || AX + nX > CX) return null;
      const oX = (CX, fX) => zX.decode(new Uint8Array(XX.buffer, XX.byteOffset + RX + CX, fX)),
        iX = XX.getFloat64(RX + 12, !0);
      return {
        op: fX,
        level: XX.getFloat64(RX + 4, !0),
        durationMs: Number.isNaN(iX) ? null : iX,
        name: oX(hX.Gd.HEAD_BYTES, aX),
        icon: oX(AX, nX)
      }
    }

    function ZX(XX, RX, CX) {
      return new PX.b(`event ${XX} at ${RX} of ${CX} bytes`)
    }
    var JX = CX(7402),
      pX = CX(395),
      BX = CX(1314),
      VX = CX(40798),
      MX = CX(40634),
      UX = CX(2152),
      FX = CX(43024),
      xX = CX(2110),
      yX = CX(38185),
      kX = CX(40850),
      mX = CX(40827),
      vX = CX(40813),
      KX = CX(42603),
      qX = CX(3442),
      lX = CX(40841);

    function YX(XX) {
      if (!(0, lX.d)(XX)) return null;
      const RX = Number(XX);
      return (0 | RX) === RX ? RX : null
    }
    class DX {
      constructor(XX) {
        this.api = XX, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, vX.k)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.cC = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = GX._c, this.localName = String(GX._c)
      }
      readView() {
        this.defaultPoseRead = !1, this.cC = null;
        const XX = this.api.queries.directorView() >= GX.zb.BYTES ? this.api.scratchData(GX.zb.BYTES, "the director's view") : null;
        null !== XX && (this.defaultFov = (0, xX.D)(GX.zb.fov(XX, 0)), this.baseFov = (0, xX.D)(GX.zb.baseFov(XX, 0)), this.aspect = GX.zb.aspect(XX, 0), this.bodyHeading = GX.zb.bodyHeading(XX, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(XX) {
        this.viewHeading = XX
      }
      get localPlayerId() {
        const XX = GX.v.localId(this.api.apiView, 0);
        return XX !== this.localId && (this.localId = XX, this.localName = String(XX)), this.localName
      }
      getEntityPosition(XX) {
        return this.readEntity(XX) ? this.entityFeet : null
      }
      getEntityAimPoint(XX) {
        return this.readEntity(XX) ? this.entityAim : null
      }
      getEntityHeading(XX) {
        const RX = YX(XX);
        if (null === RX) return null;
        const CX = GX.v.localId(this.api.apiView, 0);
        return RX === CX && CX !== GX._c ? this.viewHeading : this.readEntity(XX) ? this.entityHeading : null
      }
      getEntityPitch(XX) {
        return this.readEntity(XX) ? this.entityPitch : null
      }
      getEntityLookHeading(XX) {
        return this.readEntity(XX) ? this.entityLookHeading : null
      }
      raycastTerrain(XX, RX, CX) {
        const fX = this.api.queries.cameraSweep(XX[0], XX[1], XX[2], RX[0], RX[1], RX[2], CX);
        return fX < CX - 1e-6 ? fX : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const XX = this.defaultPose;
        XX.fov = this.defaultFov;
        const RX = this.api.queries.directorDefaultPose() >= GX.ub.BYTES ? this.api.scratchData(GX.ub.BYTES, "the director's default pose") : null;
        if (null === RX) return XX;
        for (let CX = 0; CX < 3; CX++) XX.position[CX] = GX.ub.eye(RX, 0, CX);
        return XX.heading = GX.ub.heading(RX, 0), XX.pitch = GX.ub.pitch(RX, 0), XX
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
      readEntity(XX) {
        const RX = YX(XX);
        if (null === RX) return !1;
        if (RX === this.cC) return this.entityLive;
        this.cC = RX;
        const CX = this.api.queries.directorEntity(RX) >= GX.vb.BYTES ? this.api.scratchData(GX.vb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== CX, null === CX) return !1;
        for (let nX = 0; nX < 3; nX++) this.entityFeet[nX] = GX.vb.feet(CX, 0, nX), this.entityAim[nX] = this.entityFeet[nX];
        this.entityAim[1] += GX.vb.eyeHeight(CX, 0), this.entityHeading = GX.vb.heading(CX, 0);
        const fX = GX.vb.pitch(CX, 0);
        this.entityPitch = Number.isNaN(fX) ? null : fX;
        const aX = GX.vb.lookHeading(CX, 0);
        return this.entityLookHeading = Number.isNaN(aX) ? null : aX, !0
      }
    }
    const IX = {
        mode: "default"
      },
      wX = {
        show: () => {},
        clear: () => {}
      };

    function HX() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class sX {
      constructor(XX) {
        this.options = XX, this.Od = void 0, this.director = void 0, this.latest = IX, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          pU: 0,
          kU: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = GX.qb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Te = new Int32Array(3 * GX.Qd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * GX.Qd), this.Od = new DX(XX.api), this.director = new mX.b(this.Od)
      }
      settingsChanged(XX) {
        let RX = IX;
        if (XX.length > 0) try {
          RX = (0, KX.e)(XX)
        } catch {}
        this.latest = RX, this.pending = RX
      }
      call(XX, RX, CX, fX, aX, nX) {
        var AX, oX;
        this.holding = !1;
        const iX = this.answeredPose && 0 === (fX & GX.xb.Held);
        let LX;
        try {
          LX = this.answer(XX, RX, CX, fX, aX, nX), this.threw = !1
        } catch (cX) {
          this.options.reportError(cX);
          LX = !this.threw && this.answeredPose && !iX ? this.sendLastPose() : GX.qb.None, this.threw = !0
        }
        return this.answeredPose = LX !== GX.qb.None, this.holding = this.answeredPose && !iX, null === (AX = (oX = this.options).showFacing) || void 0 === AX || AX.call(oX, this.holding ? this.facing : null), LX
      }
      holdsView() {
        return this.holding
      }
      answer(XX, RX, CX, fX, aX, nX) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Od: AX
        } = this;
        AX.readView();
        if (0 !== (fX & GX.xb.Held) || AX.setViewHeading((0, yX.t)(AX.bodyHeading)), void 0 !== this.pending) {
          const XX = this.pending;
          this.pending = void 0, this.director.setSettings(XX), this.syncShownSettings()
        }
        this.readLook((0, qX.d)(RX), (0, qX.d)(CX), fX, (0, qX.d)(aX), (0, qX.d)(nX));
        const oX = this.director.update(XX / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !oX) return GX.qb.None;
        const iX = this.lastPose;
        return (0, vX.i)(oX.position, iX.position), iX.heading = (0, yX.t)(oX.heading), iX.pitch = (0, yX.h)(oX.pitch), iX.fovRadians = (0, xX.l)(oX.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return GX.qb.Pose;
        switch (this.facing) {
          case "camera":
            return GX.qb.FaceCamera;
          case "cursor":
            return GX.qb.FaceCursor;
          default:
            return GX.qb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: XX,
          heading: RX,
          pitch: CX,
          fovRadians: fX
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(XX[0], XX[1], XX[2], RX, CX, fX) ? GX.qb.None : this.lastAnswer
      }
      afterFrame(XX) {
        XX ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = IX, this.idle()
      }
      restart() {
        const XX = this.holding;
        this.idle(), this.holding = XX
      }
      idle() {
        var XX, RX;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new mX.b(this.Od), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (XX = (RX = this.options).showFacing) || void 0 === XX || XX.call(RX, null), this.setCentres(0)
      }
      syncShownSettings() {
        const XX = this.director.getSettings();
        if (XX === this.shownSettings) return;
        this.shownSettings = XX;
        const RX = (0, kX.g)(XX);
        this.facing = RX.facing, this.mouseTurns = RX.mouseTurns
      }
      readLook(XX, RX, CX, fX, aX) {
        const nX = this.look,
          AX = 0 !== (CX & GX.xb.LookPointed);
        if (null === this.mouseTurns && !AX) return nX.pU = 0, nX.kU = 0, void(nX.pointedAt = void 0);
        let oX;
        AX && (this.pointedAt.heading = fX, this.pointedAt.pitch = aX, oX = this.pointedAt);
        const {
          Od: iX
        } = this;
        iX.setViewHeading((0, kX.d)(iX.getViewHeading(), XX, RX, oX, "look" === this.mouseTurns, nX))
      }
      writeCentres(XX) {
        const RX = this.next,
          CX = Math.min(XX.length, GX.Qd);
        for (let fX = 0; fX < CX; fX++)
          for (let CX = 0; CX < 3; CX++) RX[3 * fX + CX] = Math.floor(XX[fX][CX] / GX.I);
        this.setCentres(CX)
      }
      setCentres(XX) {
        const {
          Te: RX,
          next: CX
        } = this;
        let fX = XX === this.centresLen;
        for (let aX = 0; fX && aX < 3 * XX; aX++) fX = RX[aX] === CX[aX];
        fX || (RX.fill(0), RX.set(CX.subarray(0, 3 * XX)), this.centresLen = XX, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const XX = this.options.cmd();
        null !== XX && (0, GX.Pf)(XX, 0, this.Te, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var XX, RX, CX;
        return null !== (XX = null === (RX = (CX = this.options).screen) || void 0 === RX ? void 0 : RX.call(CX)) && void 0 !== XX ? XX : wX
      }
      hidden() {
        var XX;
        return (null !== (XX = this.options.isPageHidden) && void 0 !== XX ? XX : HX)()
      }
      now() {
        var XX, RX, CX;
        return null !== (XX = null === (RX = (CX = this.options).now) || void 0 === RX ? void 0 : RX.call(CX)) && void 0 !== XX ? XX : performance.now()
      }
    }
    var OX = CX(40743),
      gX = CX(42723);
    const EX = GX.I * GX.I * GX.I,
      tX = Math.log2(GX.I),
      rX = GX.I - 1,
      XR = 65535,
      RR = GX.Q.BYTES / 4,
      CR = new Uint16Array(EX);

    function fR(XX, RX, CX) {
      return XX * GX.I * GX.I + RX * GX.I + CX
    }
    class aR {
      constructor(XX) {
        this.chunk = XX
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(XX, RX, CX) {
        return fR(XX, RX, CX)
      }
    }
    class nR {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class AR {
      constructor(XX, RX, CX, fX) {
        this.table = XX, this.slot = RX, this.generation = CX, this.epoch = fX, this.GP = new aR(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = CR, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get hN() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get iG() {
        const XX = this.gameVoxels(),
          RX = this.layers ??= new Uint16Array(GX.I);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let CX = 0; 0 !== this.staleLayers; CX++) {
          const fX = 1 << CX;
          0 !== (this.staleLayers & fX) && (this.staleLayers &= ~fX, RX[CX] = oR(XX, CX))
        }
        return RX
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const XX = this.voxelData(),
          RX = this.writes;
        if (null === RX || 0 === RX.ids.size) return XX;
        if (RX.from !== XX) {
          const CX = RX.patched ??= new Uint16Array(EX);
          CX.set(XX);
          for (const [XX, fX] of RX.ids) CX[XX] = fX;
          RX.from = XX
        }
        return RX.patched
      }
      written(XX) {
        var RX;
        return null === (RX = this.writes) || void 0 === RX ? void 0 : RX.ids.get(XX)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(XX, RX, CX) {
        const fX = this.writes ??= new nR;
        fX.ids.set(XX, RX), CX && fX.cleared.add(XX), null !== fX.from && (fX.patched[XX] = RX);
        const aX = 1 << (XX >> tX & rX);
        fX.layers |= aX, this.staleLayers |= aX, this.writeCount++
      }
      clearWrites() {
        const XX = this.writes;
        null !== XX && (this.staleLayers |= XX.layers, XX.ids.clear(), XX.cleared.clear(), XX.layers = 0, XX.from = null)
      }
      dataCleared(XX) {
        var RX;
        return !0 === (null === (RX = this.writes) || void 0 === RX ? void 0 : RX.cleared.has(XX))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const XX = this.table.slotWords(),
          RX = this.slot * RR;
        if (this.epoch !== this.table.epoch || RX + RR > XX.length || 0 === XX[RX + 3] || XX[RX + 2] !== this.generation) return this.data = CR, this.dataPtr = 0, CR;
        this.version = XX[RX + 1];
        const CX = XX[RX + 0],
          fX = XX.buffer;
        return CX === this.dataPtr && fX === this.dataBuffer || (this.dataPtr = CX, this.dataBuffer = fX, this.data = this.table.voxelsAt(fX, CX)), this.data
      }
    }

    function oR(XX, RX) {
      const CX = XX[RX * GX.I];
      for (let fX = 0; fX < GX.I; fX++) {
        const aX = fR(fX, RX, 0);
        for (let RX = 0; RX < GX.I; RX++)
          if (XX[aX + RX] !== CX) return XR
      }
      return CX
    }
    const iR = new Uint32Array(0);

    function LR(XX, RX, CX) {
      return fR(XX & rX, RX & rX, CX & rX)
    }
    class cR {
      constructor(XX, RX) {
        this.memory = XX, this.apiView = RX, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = iR, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = iR, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(XX, RX, CX, fX, aX, nX) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, nX === GX.R.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (nX !== GX.R.Stored && nX !== GX.R.Unloaded) throw new PX.b(`ChunkSlot flags ${nX}`);
        const AX = (0, gX.b)(XX, RX, CX);
        if (AX < 0) return;
        if (nX === GX.R.Unloaded) return void this.chunks.delete(AX);
        const oX = this.chunks.get(AX);
        (null === oX || void 0 === oX ? void 0 : oX.slot) === fX && oX.generation === aX || this.chunks.set(AX, new AR(this, fX, aX, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const XX = this.apiView(),
          RX = GX.v.chunkSlotsPtr(XX, 0),
          CX = GX.v.chunkSlotsLen(XX, 0);
        RX === this.slotsPtr && CX === this.slotsLen || (this.slotsPtr = RX, this.slotsLen = CX, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const XX = this.apiView(),
          RX = GX.v.walkThroughPtr(XX, 0),
          CX = GX.v.walkThroughLen(XX, 0);
        RX === this.walkPtr && CX === this.walkLen || (this.walkPtr = RX, this.walkLen = CX, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const XX of this.written) XX.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const XX = this.memory().buffer;
        var RX;
        XX !== this.slotsBuffer && (this.slotsBuffer = XX, this.slots = null !== (RX = (0, PX.k)(Uint32Array, XX, this.slotsPtr, this.slotsLen * RR, "the chunk directory")) && void 0 !== RX ? RX : iR);
        return this.slots
      }
      voxelsAt(XX, RX) {
        try {
          var CX;
          return null !== (CX = (0, PX.k)(Uint16Array, XX, RX, EX, "a chunk's voxels")) && void 0 !== CX ? CX : CR
        } catch (fX) {
          if (!(fX instanceof PX.b)) throw fX;
          return this.corruption ??= fX, CR
        }
      }
      chunk(XX, RX, CX) {
        var fX;
        return null !== (fX = this.chunks.get((0, gX.b)(XX, RX, CX))) && void 0 !== fX ? fX : null
      }
      isLoaded(XX, RX, CX) {
        return void 0 !== this.chunkAt(Math.floor(XX), Math.floor(RX), Math.floor(CX))
      }
      eo(XX, RX, CX) {
        var fX;
        const aX = Math.floor(XX),
          nX = Math.floor(RX),
          AX = Math.floor(CX),
          oX = this.chunkAt(aX, nX, AX);
        if (!oX) return 0;
        const iX = LR(aX, nX, AX);
        return null !== (fX = oX.written(iX)) && void 0 !== fX ? fX : oX.voxelData()[iX]
      }
      setOverlay(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const nX = this.chunkAt(XX, RX, CX);
        return !!nX && (nX.hasWrites() || this.written.push(nX), nX.write(LR(XX, RX, CX), fX, aX), !0)
      }
      version(XX, RX, CX) {
        var fX, aX;
        return null !== (fX = null === (aX = this.chunks.get((0, gX.b)(XX, RX, CX))) || void 0 === aX ? void 0 : aX.hN) && void 0 !== fX ? fX : null
      }
      scan(XX, RX, CX, fX, aX, nX, AX, oX) {
        const iX = GX.I;
        let LX = 0;
        for (let cX = Math.floor(RX / iX); cX * iX < aX; cX++) {
          const dX = cX * iX,
            hX = Math.min(aX - dX, iX);
          for (let aX = Math.floor(XX / iX); aX * iX < fX; aX++) {
            const PX = aX * iX,
              GX = Math.min(fX - PX, iX);
            for (let fX = Math.floor(CX / iX); fX * iX < nX; fX++) {
              const NX = this.chunks.get((0, gX.b)(aX, cX, fX));
              if (!NX) continue;
              const eX = fX * iX,
                bX = Math.max(CX - eX, 0),
                QX = Math.min(nX - eX, iX),
                TX = NX.iG,
                uX = NX.gameVoxels();
              for (let CX = Math.max(RX - dX, 0); CX < hX; CX++) {
                const RX = TX[CX];
                if (RX === XR || 0 !== AX[RX]) {
                  LX++;
                  for (let RX = Math.max(XX - PX, 0); RX < GX; RX++) {
                    const XX = fR(RX, CX, 0);
                    for (let fX = bX; fX < QX; fX++) {
                      const aX = uX[XX + fX];
                      0 !== AX[aX] && oX.push(PX + RX, dX + CX, eX + fX, aX)
                    }
                  }
                }
              }
            }
          }
        }
        return LX
      }
      columnTops(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        (0, OX.d)(((XX, RX, CX) => {
          var fX;
          return null !== (fX = this.chunks.get((0, gX.b)(XX, RX, CX))) && void 0 !== fX ? fX : null
        }), XR, XX, RX, CX, fX, aX, nX, AX, oX, iX)
      }
      dataCleared(XX, RX, CX) {
        var fX;
        const aX = Math.floor(XX),
          nX = Math.floor(RX),
          AX = Math.floor(CX);
        return !0 === (null === (fX = this.chunkAt(aX, nX, AX)) || void 0 === fX ? void 0 : fX.dataCleared(LR(aX, nX, AX)))
      }
      isWalkThrough(XX) {
        if (!Number.isInteger(XX) || XX < 0 || XX > 65535) return !1;
        const RX = this.walkWords(),
          CX = XX >>> 5;
        return CX < RX.length && 1 === (RX[CX] >>> (31 & XX) & 1)
      }
      walkWords() {
        const XX = this.memory().buffer;
        var RX;
        XX !== this.walkBuffer && (this.walkBuffer = XX, this.walk = null !== (RX = (0, PX.k)(Uint32Array, XX, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== RX ? RX : iR);
        return this.walk
      }
      chunkAt(XX, RX, CX) {
        if ((0 | XX) !== XX || (0 | RX) !== RX || (0 | CX) !== CX) return;
        const fX = (0, gX.b)(XX >> tX, RX >> tX, CX >> tX);
        return fX !== this.lastKey && (this.lastKey = fX, this.lastChunk = this.chunks.get(fX)), this.lastChunk
      }
    }
    var dR = CX(40039),
      hR = CX(39317),
      PR = CX(39741),
      GR = CX(37890),
      NR = CX(38155),
      eR = CX(35451),
      bR = CX(40751),
      QR = CX(210);
    const TR = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town"],
      uR = [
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
      jR = uR.map((XX => {
        let [RX] = XX;
        return RX
      })),
      SR = Uint8Array.from(uR, (XX => {
        let [, RX] = XX;
        return RX
      })),
      zR = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      WR = 8,
      ZR = [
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
    var JR = CX(37846),
      pR = CX(37867),
      BR = CX(37885),
      VR = CX(37859),
      MR = CX(266);
    class UR {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : MR.c;
        this.sound = XX, this.onError = RX, this.idle = CX, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = XX => {
          this.cancelIdle = null;
          try {
            if (XX.timeRemaining() >= 1) {
              let XX = this.queue.shift();
              for (; void 0 !== XX && !this.load(XX);) XX = this.queue.shift()
            }
          } catch (RX) {
            this.onError(RX)
          } finally {
            this.schedule()
          }
        }
      }
      preload(XX) {
        const RX = [...XX].sort(((XX, RX) => XX - RX));
        for (const CX of RX) this.asked.has(CX) || (this.asked.add(CX), this.queue.push(CX));
        this.schedule()
      }
      cancel() {
        var XX;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (XX = this.cancelIdle) || void 0 === XX || XX.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(XX) {
        const RX = this.sound(XX, !1),
          CX = this.sound(XX, !0),
          [fX, aX] = "unloaded" === RX.state() && "unloaded" !== CX.state() ? [CX, RX] : [RX, CX],
          nX = this.gen,
          AX = () => {
            try {
              nX === this.gen && "unloaded" === aX.state() && aX.load()
            } catch (XX) {
              this.onError(XX)
            }
          },
          oX = fX.state();
        return "unloaded" === oX ? (fX.once("load", AX), fX.load(), !0) : "unloaded" === aX.state() && ("loading" === oX ? (fX.once("load", AX), !1) : (aX.load(), !0))
      }
    }
    var FR = CX(42915);

    function xR(XX) {
      var RX;
      const CX = function(XX) {
        let RX = 0,
          CX = jR.length;
        for (; RX < CX;) {
          const fX = RX + CX >>> 1;
          jR[fX] < XX ? RX = fX + 1 : CX = fX
        }
        return RX
      }(XX);
      if ("" === XX || null === (RX = jR[CX]) || void 0 === RX || !RX.startsWith(XX)) return null;
      if (jR[CX] === XX) return [CX, 1];
      let fX = CX + 1;
      for (; fX < jR.length && jR[fX].startsWith(XX);) fX++;
      return [CX, fX - CX]
    }

    function yR(XX) {
      let [RX, CX] = XX, fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === CX ? RX : RX + Math.floor(fX() * CX)
    }

    function kR(XX) {
      for (const RX of ZR)
        if (RX[0] <= XX && XX < RX[0] + RX[1]) return RX;
      return null
    }

    function mR(XX) {
      const RX = [];
      for (let CX = 0; CX < SR.length; CX++) SR[CX] === XX && RX.push(CX);
      return RX
    }
    const vR = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      KR = QR.d.Nb * QR.d.playerEyeToHeightRatio,
      qR = [0, 0, -1, 0, 1, 0],
      lR = TR.indexOf("note");

    function YR(XX) {
      return XX >= 0 ? Math.min(1, XX) : 0
    }
    class DR {
      constructor(XX, RX, CX, fX, aX) {
        this.group = XX, this.loudness = RX, this.startMs = CX, this.howl = fX, this.host = aX, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const XX = this.host.alive(this.id);
        return XX ? 1e3 * this.howl.duration(this.id) / XX.rate : 0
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
    class IR {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          fX = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = XX, this.listener = RX, this.now = CX, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.loader = void 0, this.voices = new VR.b, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: XX => this.aliveVoice(XX),
          started: XX => this.started.has(XX),
          drop: XX => {
            var RX;
            null === (RX = this.live.get(XX)) || void 0 === RX || RX.howl.stop(XX), this.forget(XX)
          }
        }, this.handlers = {
          playSound: (XX, RX, CX, fX, aX, nX, AX, oX, iX) => {
            if (fX >= jR.length) return;
            const LX = 0 !== (aX & GX.de.Loop);
            aX & GX.de.TwoD ? this.start(fX, !1, AX, nX, oX, LX, kR(fX)) : this.startSpatial(fX, AX, nX, oX, LX, XX, RX, CX, iX, this.earDistSq(XX, RX, CX), kR(fX))
          },
          soundPos: (XX, RX, CX, fX) => {
            const aX = this.core.get(fX);
            var nX;
            void 0 !== aX && (null === (nX = this.live.get(aX)) || void 0 === nX || nX.howl.pos(CX, RX, XX, aX))
          },
          soundSet: (XX, RX, CX, fX) => {
            const aX = this.core.get(XX),
              nX = void 0 === aX ? void 0 : this.live.get(aX);
            void 0 !== aX && nX && (this.setRel(aX, RX), nX.rate = CX, nX.howl.rate(CX, aX), nX.spatial && nX.howl.pannerAttr({
              refDistance: fX
            }, aX))
          },
          soundFade: (XX, RX, CX, fX) => {
            const aX = this.core.get(XX);
            void 0 !== aX && this.fade(aX, RX, CX, 0 !== (fX & GX.ae.StopAfter))
          },
          soundStop: XX => {
            const RX = this.core.get(XX);
            var CX;
            void 0 !== RX && (null === (CX = this.live.get(RX)) || void 0 === CX || CX.howl.stop(RX), this.forget(RX))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new UR(((XX, RX) => this.howl(XX, RX)), (XX => {
          this.errors++, console.error("Audio preload failed", XX)
        }), fX)
      }
      preload(XX) {
        this.loader.preload(XX)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let XX = 0; XX < jR.length; XX++) {
          if (pR.d.has(TR[SR[XX]])) continue;
          const RX = [];
          for (const CX of [!1, !0]) {
            const fX = wR(XX, CX),
              aX = this.howls.get(fX);
            void 0 !== aX && "loading" !== aX.state() && RX.push({
              key: fX,
              howl: aX
            })
          }
          if (RX.some((XX => {
              let {
                howl: RX
              } = XX;
              return "loaded" === RX.state()
            })))
            for (const {
                key: XX,
                howl: CX
              }
              of RX) this.howls.delete(XX), "loaded" === CX.state() ? (0, JR.i)(CX) : CX.unload()
        }
      }
      onAudioEvent(XX, RX, CX, fX) {
        if (XX < GX.r.PlaySound || XX > GX.r.SoundReset) return !1;
        try {
          return (0, GX.oe)(XX, RX, CX, fX, this.handlers)
        } catch (aX) {
          return this.errors++, console.error("Audio event failed", aX), !0
        }
      }
      applyListener(XX) {
        const RX = this.nextPose;
        for (let fX = 0; fX < 3; fX++) RX[2 - fX] = GX.z.listener(XX, 0, fX), RX[5 - fX] = GX.z.forward(XX, 0, fX), RX[8 - fX] = GX.z.up(XX, 0, fX);
        0 === RX[3] && 0 === RX[4] && 0 === RX[5] && RX.set(this.posed ? this.pose.subarray(3) : qR, 3);
        for (let fX = 0; fX < 9; fX++)
          if (!Number.isFinite(RX[fX])) return;
        const CX = this.pose;
        if (this.posed) {
          let XX = !0;
          for (let fX = 0; fX < 9 && XX; fX++) XX = RX[fX] === CX[fX];
          if (XX) return
        }
        this.listener.apply(RX) && (CX.set(RX), this.posed = !0)
      }
      playGame(XX, RX, CX, fX, aX, nX, AX) {
        const oX = xR(XX);
        if (null === oX) return FR.b;
        const iX = yR(oX),
          LX = oX[1] > 1 ? oX : null;
        if (!CX) {
          const {
            howl: XX,
            id: CX
          } = this.start(iX, !1, RX, 0, 1, AX, LX);
          return this.gameSound(XX, CX, !1)
        }
        const cX = CX[0],
          dX = CX[1] + KR,
          hX = CX[2];
        if (!Number.isFinite(cX) || !Number.isFinite(dX) || !Number.isFinite(hX)) return FR.b;
        let PX;
        if (fX) {
          const XX = cX - fX[0],
            RX = dX - fX[1],
            CX = hX - fX[2];
          if (PX = XX * XX + RX * RX + CX * CX, PX > aX * aX) return FR.b
        } else PX = this.earDistSq(cX, dX, hX);
        const GX = this.startSpatial(iX, RX, 0, 1, AX, cX, dX, hX, nX, PX, LX);
        return GX ? this.gameSound(GX.howl, GX.id, !0) : FR.b
      }
      setMaster(XX, RX) {
        this.level = YR(XX);
        const CX = RX ? this.level : 0;
        if (CX !== this.master) {
          this.master = CX;
          for (const [XX, RX] of this.live) RX.fadeMs = 0, RX.gain = RX.rel * this.master, RX.howl.volume(RX.gain, XX)
        }
      }
      stopCore() {
        for (const RX of [...this.core.values()]) {
          var XX;
          null === (XX = this.live.get(RX)) || void 0 === XX || XX.howl.stop(RX)
        }
        this.core.clear()
      }
      stopAll() {
        this.cancelPreload();
        for (const [XX, RX] of [...this.live]) RX.howl.stop(XX), this.forget(XX);
        this.core.clear()
      }
      gameSound(XX, RX, CX) {
        const fX = {
          stop: () => (this.live.has(RX) && XX.stop(RX), fX),
          fade: (XX, CX, aX) => {
            var nX, AX;
            const oX = this.level > 0 ? CX / this.level : CX > 0 && null !== (nX = null === (AX = this.live.get(RX)) || void 0 === AX ? void 0 : AX.rel) && void 0 !== nX ? nX : 0;
            return this.fade(RX, oX, aX, !1), fX
          },
          rate: CX => {
            const aX = this.live.get(RX);
            return aX && (aX.rate = function(XX) {
              return XX > 0 && XX < 1 / 0 ? XX : 1
            }(CX), XX.rate(aX.rate, RX)), fX
          },
          getVolume: () => {
            var XX, CX;
            return (null !== (XX = null === (CX = this.live.get(RX)) || void 0 === CX ? void 0 : CX.rel) && void 0 !== XX ? XX : 0) * this.level
          },
          getRelativeVolume: () => {
            var XX, CX;
            return null !== (XX = null === (CX = this.live.get(RX)) || void 0 === CX ? void 0 : CX.rel) && void 0 !== XX ? XX : 0
          },
          setRelativeVolume: XX => (this.setRel(RX, XX), fX),
          setPannerAttr: aX => {
            if (CX && this.live.has(RX)) {
              const CX = {
                ...vR,
                refDistance: GR.g
              };
              for (const [XX, RX] of Object.entries(aX)) "number" !== typeof RX && "string" !== typeof RX || (CX[XX] = RX);
              XX.pannerAttr({
                coneOuterAngle: CX.coneOuterAngle
              }, RX), XX.pannerAttr(CX, RX)
            }
            return fX
          },
          setPosition: aX => (CX && this.live.has(RX) && Number.isFinite(aX[0] + aX[1] + aX[2]) && XX.pos(aX[2], aX[1], aX[0], RX), fX)
        };
        return fX
      }
      startSpatial(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX) {
        const dX = this.howl(XX, !0);
        let hX = null;
        if (!aX) {
          if (this.failed.has(dX)) return null;
          const CX = SR[XX] === lR ? null : (0, VR.f)(jR[XX]),
            fX = (0, VR.e)(YR(RX), Math.sqrt(LX), iX);
          if (hX = new DR(CX, fX, this.now(), dX, this.voiceHost), !this.voices.admit(hX)) return null
        }
        const PX = this.start(XX, !0, RX, CX, fX, aX, cX);
        return hX && (hX.id = PX.id, hX.direct = "loaded" === dX.state() && !dX._playLock), dX.pannerAttr({
          coneOuterAngle: 360
        }, PX.id), dX.pannerAttr({
          ...vR,
          refDistance: iX
        }, PX.id), dX.pos(oX, AX, nX, PX.id), !aX && this.posed && (0, BR.h)() && (0, BR.f)(TR[SR[XX]], jR[XX], nX - this.pose[2], oX - this.pose[0]), PX
      }
      aliveVoice(XX) {
        const RX = this.live.get(XX);
        if (!RX) return;
        const CX = RX.howl._soundById(XX);
        if (CX && !CX._ended) return RX;
        this.forget(XX)
      }
      earDistSq(XX, RX, CX) {
        if (!this.posed) return 0;
        const fX = XX - this.pose[2],
          aX = RX - this.pose[1],
          nX = CX - this.pose[0];
        return fX * fX + aX * aX + nX * nX
      }
      start(XX, RX, CX, fX, aX, nX, AX) {
        const oX = YR(CX),
          iX = this.howl(XX, RX);
        "unloaded" === iX.state() && (iX.load(), null !== AX && this.loadPick(AX, RX));
        const LX = iX.play(JR.e),
          cX = oX * this.master;
        return iX.volume(cX, LX), this.live.set(LX, {
          howl: iX,
          rel: oX,
          gain: cX,
          fadeFrom: cX,
          fadeAt: 0,
          fadeMs: 0,
          rate: aX,
          handle: fX,
          spatial: RX,
          stopTimer: void 0
        }), 0 !== fX && this.core.set(fX, LX), 1 !== aX && iX.rate(aX, LX), nX && iX.loop(!0, LX), {
          howl: iX,
          id: LX
        }
      }
      loadPick(XX, RX) {
        let [CX, fX] = XX;
        for (let nX = CX; nX < CX + fX; nX++) {
          var aX;
          const XX = this.howl(nX, RX);
          "unloaded" === XX.state() && "loading" !== (null === (aX = this.howls.get(wR(nX, !RX))) || void 0 === aX ? void 0 : aX.state()) && XX.load()
        }
      }
      howl(XX, RX) {
        const CX = wR(XX, RX);
        let fX = this.howls.get(CX);
        if (!fX) {
          const aX = this.createHowl(jR[XX], RX);
          aX.on("end", (XX => {
            aX.loop(XX) || this.forget(XX)
          })), aX.on("stop", (XX => {
            this.forget(XX)
          })), aX.on("play", (XX => {
            this.live.has(XX) && this.started.add(XX)
          })), aX.on("loaderror", (XX => {
            if ("loaded" !== aX.state()) {
              this.failed.add(aX);
              for (const [XX, RX] of this.live) RX.howl === aX && this.forget(XX)
            } else "number" === typeof XX && this.forget(XX)
          })), this.howls.set(CX, aX), fX = aX
        }
        return fX
      }
      setRel(XX, RX) {
        const CX = this.live.get(XX);
        CX && (HR(CX), CX.fadeMs = 0, CX.rel = YR(RX), CX.gain = CX.rel * this.master, CX.howl.volume(CX.gain, XX))
      }
      fade(XX, RX, CX, fX) {
        const aX = this.live.get(XX);
        if (!aX) return;
        HR(aX);
        const {
          howl: nX
        } = aX, AX = this.gainNow(aX);
        aX.rel = YR(RX), aX.gain = aX.rel * this.master;
        const oX = CX > 0 ? Math.min(CX, 65535) : 0,
          iX = 0 === oX || AX === aX.gain;
        aX.fadeMs = iX ? 0 : oX, iX ? nX.volume(aX.gain, XX) : (aX.fadeFrom = AX, aX.fadeAt = this.now(), nX.fade(AX, aX.gain, oX, XX)), fX && (iX ? nX.stop(XX) : aX.stopTimer = setTimeout((() => {
          aX.stopTimer = void 0, nX.stop(XX)
        }), oX))
      }
      gainNow(XX) {
        if (XX.fadeMs > 0) {
          const RX = (this.now() - XX.fadeAt) / XX.fadeMs;
          if (RX < 1) return XX.fadeFrom + (XX.gain - XX.fadeFrom) * Math.max(0, RX);
          XX.fadeMs = 0
        }
        return XX.gain
      }
      forget(XX) {
        this.started.delete(XX);
        const RX = this.live.get(XX);
        RX && (HR(RX), this.live.delete(XX), 0 !== RX.handle && this.core.get(RX.handle) === XX && this.core.delete(RX.handle))
      }
    }

    function wR(XX, RX) {
      return 2 * XX + (RX ? 1 : 0)
    }

    function HR(XX) {
      void 0 !== XX.stopTimer && (clearTimeout(XX.stopTimer), XX.stopTimer = void 0)
    }
    var sR = CX(42590),
      OR = CX(40756);
    class gR {
      constructor(XX, RX, CX, fX) {
        this.key = XX, this.model = RX, this.host = fX, this.dh = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.GnX = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.vG = !1, this.dh = Math.max(1, Math.ceil(CX)), this.records = new Float32Array(this.dh * dR.e), this.isDirty = new Uint8Array(this.dh), this.tail = new Uint8Array(this.dh * GX.vc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(fX.cmd())
      }
      setOrigin(XX, RX, CX) {
        this.origin[0] = XX, this.origin[1] = RX, this.origin[2] = CX
      }
      markDirty(XX) {
        !this.vG && XX >= 0 && XX < this.dh && XX < GX.vc.Max && this.fN(XX, XX + 1)
      }
      commit(XX) {
        if (this.vG) return;
        (XX = Math.min(Math.max(Math.floor(XX), 0), this.dh, GX.vc.Max)) > this.count && this.fN(this.count, XX), this.count = XX;
        const {
          origin: RX,
          sentOrigin: CX,
          dirtyList: fX
        } = this, aX = this.GnX !== XX, nX = CX[0] !== RX[0] || CX[1] !== RX[1] || CX[2] !== RX[2];
        if (0 === fX.length && !aX && !nX) return;
        const AX = this.host.cmd();
        if (!AX || !this.make(AX)) return;
        const oX = fX.length,
          {
            records: iX,
            tailView: LX
          } = this;
        for (let cX = 0; cX < oX; cX++) {
          const XX = fX[cX],
            RX = XX * dR.e,
            CX = cX * GX.vc.Bytes,
            aX = 0 !== iX[RX + dR.i] ? GX.vc.Hidden : 0;
          LX.setUint32(CX, (XX | aX) >>> 0, !0), LX.setFloat32(CX + 4, iX[RX], !0), LX.setFloat32(CX + 8, iX[RX + 1], !0), LX.setFloat32(CX + 12, iX[RX + 2], !0)
        }
        if ((0, GX.Pe)(AX, 0, this.key, XX, RX, oX, this.tailOf(oX))) {
          for (let XX = 0; XX < oX; XX++) this.isDirty[fX[XX]] = 0;
          fX.length = 0, this.GnX = XX, CX[0] = RX[0], CX[1] = RX[1], CX[2] = RX[2]
        }
      }
      grow(XX) {
        (XX = Math.ceil(XX)) <= this.dh || this.vG || (this.records = (0, OR.c)(this.records, new Float32Array(XX * dR.e)), this.isDirty = (0, OR.c)(this.isDirty, new Uint8Array(XX)), this.tail = new Uint8Array(XX * GX.vc.Bytes), this.tailView = new DataView(this.tail.buffer), this.dh = XX)
      }
      dispose() {
        this.vG || (this.vG = !0, this.host.vG(this, this.made ? this.key : null))
      }
      make(XX) {
        if (!this.made && XX) {
          const {
            item: RX,
            scale: CX,
            yaw: fX
          } = this.model;
          this.made = (0, GX.We)(XX, 0, this.key, RX, CX, fX)
        }
        return this.made
      }
      tailOf(XX) {
        const RX = XX * GX.vc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === RX || (this.tailCut = this.tail.subarray(0, RX)), this.tailCut
      }
      fN(XX, RX) {
        const {
          dirtyList: CX,
          isDirty: fX
        } = this;
        for (let aX = XX; aX < RX; aX++) 0 === fX[aX] && (fX[aX] = 1, CX.push(aX))
      }
    }
    var ER = CX(677),
      tR = CX(45510);
    const rR = new TextEncoder,
      XC = new Uint8Array(0),
      RC = [0, 0, 0];
    class CC {
      constructor(XX, RX) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: XX,
          serverId: RX,
          owes: XX => {
            this.owing.add(XX)
          },
          settled: (XX, RX) => {
            this.owing.delete(XX), RX && this.live.delete(XX)
          }
        }
      }
      create(XX, RX) {
        return CX = XX, ER.n.includes(CX) ? this.add({
          lifeform: cX.l.indexOf(XX)
        }, RX) : null;
        var CX
      }
      createCosmetic(XX, RX) {
        const CX = tR.COSMETIC_MODEL_KEYS.get(XX);
        return void 0 === CX ? null : this.add({
          attachment: CX
        }, RX)
      }
      add(XX, RX) {
        const CX = new fC(++this.keys, XX, RX, this.host);
        return this.live.add(CX), CX
      }
      disposeAll() {
        for (const XX of [...this.live]) XX.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const XX = this.host.cmd();
        for (const RX of this.owing)
          if (!RX.sync(XX)) return
      }
    }
    class fC {
      constructor(XX, RX, CX, fX) {
        this.key = XX, this.source = RX, this.scale = CX, this.host = fX, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = XC, this.perch = null, this.owed = 1, this.vG = !1, this.sync()
      }
      setPose(XX, RX) {
        this.vG || (this.feet[0] = XX[0], this.feet[1] = XX[1], this.feet[2] = XX[2], this.yaw = RX, this.owed |= 2, this.sync())
      }
      setVisible(XX) {
        this.vG || XX === this.visible || (this.visible = XX, this.owed |= 4, this.sync())
      }
      setClip(XX) {
        this.vG || XX === this.clip || (this.clip = XX, this.clipBytes = null === XX ? XC : rR.encode(XX), this.owed |= 16, this.sync())
      }
      setPerch(XX) {
        this.vG || (this.perch = XX, this.owed |= 32, this.sync())
      }
      dispose() {
        this.vG || (this.vG = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(XX) ? (this.host.settled(this, this.vG), !0) : (this.host.owes(this), !1)
      }
      write(XX) {
        if (!XX) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, GX.cf)(XX, 0, this.key, this.source.lifeform, this.scale) : (0, GX.we)(XX, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: RX,
          perch: CX
        } = this, fX = (2 & RX ? GX.Uc.Pose : 0) | (4 & RX ? GX.Uc.Visible : 0) | (16 & RX ? GX.Uc.Clip : 0) | (32 & RX ? GX.Uc.Perch : 0);
        if (0 !== fX) {
          var aX, nX;
          if (!(0, GX.$e)(XX, 0, this.key, fX, this.visible ? 1 : 0, CX ? 1 : 0, this.feet, this.yaw, CX ? this.host.serverId(CX.cC) : 0, null !== (aX = null === CX || void 0 === CX ? void 0 : CX.offset) && void 0 !== aX ? aX : RC, null !== (nX = null === CX || void 0 === CX ? void 0 : CX.yaw) && void 0 !== nX ? nX : 0, 16 & RX ? this.clipBytes : XC)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, GX.Ze)(XX, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var aC = CX(43010);

    function nC(XX, RX, CX, fX) {
      return (0, aC.c)(), (0, GX.Qf)(XX, RX, CX, fX)
    }
    var AC = CX(40765),
      oC = CX(42575),
      iC = CX(43020);
    const LC = [0, 0, 0],
      cC = [0, 0, 0],
      dC = [0, 0, 0],
      hC = [0, 0, 0],
      PC = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      GC = [0, 0, 0],
      NC = [0, 0],
      eC = [1, 1, 1],
      bC = 1 / 3;
    const QC = hR.f;

    function TC(XX) {
      const RX = hR.c[XX],
        CX = RX && hR.f[RX.mainMultiblock];
      return CX && {
        main: CX,
        x: RX.compX,
        y: RX.compY,
        z: RX.compZ
      }
    }

    function uC(XX) {
      if (null === XX || void 0 === XX) return GX._c;
      const RX = +XX;
      return Number.isInteger(RX) && RX >= -2147483648 && RX <= 2147483647 && String(RX) === String(XX) ? RX : GX._c
    }

    function jC(XX, RX, CX) {
      return (0, GX.Zf)(XX, 0, RX, null !== CX && void 0 !== CX ? CX : Number.NaN)
    }
    class SC {
      constructor(XX) {
        this.deps = XX, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.cameraTurn = new AC.c((() => this.tables.getClientOption("forcedCameraDirectionTransitionMs")), (XX => {
          var RX, CX;
          null === (RX = (CX = this.deps).setLocalOptions) || void 0 === RX || RX.call(CX, XX)
        })), this.mobModels = new CC((() => this.deps.cmd()), uC), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.poolHost = {
          cmd: () => this.deps.cmd(),
          vG: (XX, RX) => {
            this.livePools.delete(XX), null !== RX && (this.owedFrees.push(RX), this.flushOwed())
          }
        }, this.api = XX.api, this.live = XX.live, this.chunks = XX.chunks, this.items = XX.items, this.tables = XX.tables
      }
      isLocal(XX) {
        return null !== XX && void 0 !== XX && +XX === this.api.localId
      }
      assertLocal(XX, RX) {
        if (!this.isLocal(XX)) throw new Error(`Attempted to ${RX} for a player that is not the local player`)
      }
      iW(XX) {
        const RX = this.api.iW(XX);
        if (!RX) throw new Error(`Entity ${XX} has no replicated position`);
        return RX
      }
      checkValid(XX) {
        return !!this.deps.isSessionLive() && (null === XX || void 0 === XX || this.api.checkValid(XX))
      }
      isAlive(XX) {
        return !1 !== this.api.isAlive(XX)
      }
      getItemStat(XX, RX, CX) {
        return this.isLocal(XX) || null !== XX && "Player" === this.api.getEntityType(XX) ? this.tables.getItemStat(RX, CX) : this.tables.getDefaultItemStat(RX, CX)
      }
      getClientOption(XX, RX) {
        return this.assertLocal(XX, "get a client option"), this.tables.getClientOption(RX)
      }
      openShop(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(XX, "open shop"), AX.j.ed("showShopFromServer", {
          toggle: RX,
          VR: CX
        }, !0)
      }
      sendMessage(XX, RX, CX) {
        this.assertLocal(XX, "send a message");
        const fX = "string" === typeof RX ? [{
          str: RX,
          style: CX
        }] : RX;
        AX.j.ed("chat", {
          content: fX
        }, !0)
      }
      getEntityType(XX) {
        return this.api.getEntityType(XX)
      }
      getEntityName(XX) {
        const RX = uC(XX);
        return RX === GX._c ? void 0 : (0, sR.j)(this.api, RX)
      }
      hasEffect(XX, RX) {
        const CX = uC(XX);
        return CX !== GX._c && (0, sR.f)(this.api, CX, RX)
      }
      getMetaInfo(XX) {
        return this.tables.getMetaInfo(XX)
      }
      getPlayerDbId(XX) {
        return this.assertLocal(XX, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(XX, RX, CX) {
        if (!this.chunks.dataCleared(XX, RX, CX)) return (0, sR.b)(this.api, XX, RX, CX)
      }
      jU(XX, RX, CX, fX) {
        this.setBlockId(XX, RX, CX, this.tables.getItemId(fX))
      }
      setOtherEntitySetting(XX, RX, CX, fX) {
        if (!this.isLocal(XX)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(GX.kd, CX)) throw new Error(`Unknown other-entity setting ${CX}`);
        const aX = GX.kd[CX],
          nX = uC(RX);
        if (nX === GX._c || !this.deps.beforeWrite()) return;
        const AX = (0, KX.i)(fX);
        if (AX.length > 16384) throw new Error(`The other-entity setting ${CX}'s value is over 16384 bytes`);
        const oX = this.api.memoryView(Uint8Array, this.api.scratch(), AX.length, "set_other_entity_setting's value");
        oX && (oX.set(AX), this.api.queries.setOtherEntitySetting(nX, aX, AX.length))
      }
      getPositionView(XX) {
        return this.live.position(+XX)
      }
      readDrawnPosition(XX, RX) {
        return this.api.readDrawnPosition(uC(XX), RX)
      }
      getDrawnHeading(XX) {
        const RX = this.drawnEntity(XX);
        if (!RX) return null;
        if (1 === GX.vb.headingIsDrawn(RX, 0)) return GX.vb.heading(RX, 0);
        const CX = this.api.apiView;
        return this.isLocal(XX) && 0 === (GX.v.playerFlags(CX, 0) & GX.Kd.FreeCam) ? GX.v.heading(CX, 0) : null
      }
      getDrawnEyeHeight(XX) {
        const RX = this.drawnEntity(XX),
          CX = RX ? GX.vb.eyeHeight(RX, 0) : 0;
        return CX > 0 ? CX : null
      }
      drawnEntity(XX) {
        const RX = uC(XX);
        return RX === GX._c || this.api.queries.directorEntity(RX) < GX.vb.BYTES ? null : this.api.scratchData(GX.vb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(XX) {
        const RX = uC(XX);
        return RX !== GX._c && 1 === this.api.queries.entityDrawn(RX)
      }
      getPlayerIds() {
        return iC.g.ids()
      }
      getPlayerCosmetics(XX) {
        var RX;
        return null !== (RX = (0, iC.j)(XX)) && void 0 !== RX ? RX : null
      }
      getLocalPlayerMovement() {
        const XX = GX.v.playerFlags(this.api.apiView, 0);
        return 0 === (XX & GX.Kd.Replay) && this.api.readDrawnPosition(this.api.localId, dC) ? {
          onGround: 0 !== (XX & GX.Kd.OnGround),
          jumpHeld: 0 !== (XX & GX.Kd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, PR.s)(this.deps.localPhysicsType())
      }
      ACX(XX) {
        return this.isLocal(XX) ? this.items.ii() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var XX, RX;
        return "Gun" === (null === (XX = this.aliveHeld()) || void 0 === XX || null === (RX = XX.typeObj) || void 0 === RX ? void 0 : RX.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.ii()
      }
      isCrosshairShown() {
        var XX, RX;
        const CX = (0, NR.b)(fX.d.get("crosshairGameView"), fX.d.get("crosshairShownOverride"));
        if (null !== CX) return CX;
        const aX = null === (XX = this.aliveHeld()) || void 0 === XX ? void 0 : XX.typeObj,
          nX = "Gun" === (null === aX || void 0 === aX ? void 0 : aX.type),
          AX = nX || !0 === (null === aX || void 0 === aX ? void 0 : aX.showsAimingUi),
          oX = 0 === (GX.v.playerFlags(this.api.apiView, 0) & GX.Kd.ZoomFirstPerson),
          iX = null !== (RX = this.tables.getClientOption("gunshotOrigin")) && void 0 !== RX ? RX : null;
        return (0, NR.e)({
          gun: nX,
          aimable: AX
        }, oX, (0, eR.c)(), iX)
      }
      setCrosshairShown(XX) {
        fX.d.set({
          crosshairShownOverride: XX
        })
      }
      getInventoryFreeSlotCount(XX) {
        return this.isLocal(XX) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(XX) {
        return this.isLocal(XX) ? this.items.selectedSlot : null
      }
      getItemSlot(XX, RX) {
        return this.isLocal(XX) ? this.items.slot(RX) : null
      }
      swapInventorySlots(XX, RX) {
        return this.items.swap(XX, RX)
      }
      isPlayerCrouching(XX) {
        if (this.isLocal(XX)) return 0 !== (GX.v.playerFlags(this.api.apiView, 0) & GX.Kd.Crouching);
        const RX = uC(XX);
        return RX !== GX._c && 1 === this.api.queries.entityCrouching(RX)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (GX.v.playerFlags(this.api.apiView, 0) & GX.Kd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.qXX()
      }
      getActionRay() {
        const XX = this.api.apiView;
        for (let RX = 0; RX < 3; RX++) PC.origin[RX] = GX.v.fRX(XX, 0, RX), PC.direction[RX] = GX.v.actionDir(XX, 0, RX);
        return PC
      }
      canModifyBlockAt(XX, RX, CX) {
        return 1 === this.api.queries.canModify(XX, RX, CX)
      }
      isSolidToPlayerBlockId(XX) {
        return this.tables.isSolidBlockId(XX) && !this.chunks.isWalkThrough(XX)
      }
      blockNameToBlockId(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(XX, RX)
      }
      blockIdToBlockName(XX) {
        return this.tables.nameOfId(XX)
      }
      pRX(XX, RX, CX, fX, aX) {
        return 1 === this.api.queries.terrainBlocked(fX, XX, RX, CX, uC(null !== aX && void 0 !== aX ? aX : null))
      }
      getChunkVersion(XX, RX, CX) {
        return this.chunks.version(XX, RX, CX)
      }
      scanBlocks(XX, RX, CX, fX, aX, nX, AX, oX) {
        return this.chunks.scan(XX, RX, CX, fX, aX, nX, AX, oX)
      }
      readColumnTops(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        this.chunks.columnTops(XX, RX, CX, fX, aX, nX, AX, oX, iX)
      }
      isBlockInLoadedChunk(XX, RX, CX) {
        return this.chunks.isLoaded(XX, RX, CX)
      }
      getBlockId(XX, RX, CX) {
        return this.chunks.eo(XX, RX, CX)
      }
      playSound(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(XX)) return null;
        const AX = this.playSoundFrom(RX, CX, aX, nX);
        return 1 === fX ? AX : AX.rate(fX)
      }
      preloadSounds(XX) {
        var RX, CX;
        null === (RX = (CX = this.deps).preloadSounds) || void 0 === RX || RX.call(CX, XX)
      }
      playSoundFrom(XX, RX, CX, fX) {
        var aX, nX;
        const AX = this.deps.playSound;
        if (!AX) return FR.b;
        const oX = null === CX || void 0 === CX ? void 0 : CX.tC,
          iX = null !== (aX = null === CX || void 0 === CX ? void 0 : CX.maxHearDist) && void 0 !== aX ? aX : GR.d,
          LX = null !== (nX = null === CX || void 0 === CX ? void 0 : CX.refDistance) && void 0 !== nX ? nX : GR.g;
        let cX = null;
        if (Array.isArray(oX)) LC[0] = oX[0], LC[1] = oX[1], LC[2] = oX[2], cX = LC;
        else if (void 0 !== oX && null !== oX) {
          const XX = uC(oX);
          if (!this.api.isLocal(XX)) {
            if (!this.api.readPosition(XX, LC)) return FR.b;
            cX = LC
          }
        }
        return AX(XX, RX, cX, cX && this.ear(), iX, LX, fX)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, cC)) cC[1] += KR;
        else {
          const XX = this.api.apiView;
          if (0 === GX.v.viewProj(XX, 0, 3) && 0 === GX.v.viewProj(XX, 0, 7) && 0 === GX.v.viewProj(XX, 0, 11)) return null;
          for (let RX = 0; RX < 3; RX++) cC[RX] = GX.v.eye(XX, 0, RX)
        }
        return Number.isFinite(cC[0] + cC[1] + cC[2]) ? cC : null
      }
      setBlockId(XX, RX, CX, fX) {
        if (!Number.isInteger(fX) || fX < 0 || fX > 65535) throw new Error(`Invalid block id ${fX}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(XX, RX, CX)) return;
        const aX = Math.floor(XX),
          nX = Math.floor(RX),
          AX = Math.floor(CX),
          oX = this.predictedCells(aX, nX, AX, fX);
        if (1 === this.api.queries.jU(aX, nX, AX, fX)) {
          for (let XX = 0; XX < oX.length; XX += 5) this.chunks.setOverlay(oX[XX], oX[XX + 1], oX[XX + 2], oX[XX + 3], 1 === oX[XX + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(XX, RX) {
        return this.deps.particles.create(XX, RX)
      }
      playParticleEffect(XX) {
        this.deps.particles.playEffect(XX)
      }
      burstParticlePreset(XX, RX, CX) {
        this.deps.particles.burstPreset(XX, RX, CX)
      }
      createGameMesh(XX, RX, CX) {
        const fX = ++this.meshKeys,
          aX = this.deps.cmd();
        if (!aX) return fX;
        const {
          look: nX,
          colour: AX
        } = function(XX) {
          switch (XX.kind) {
            case void 0:
            case "flatEmissive":
              return XX.onTop ? {
                look: GX.ac.FlatOnTop,
                colour: [...XX.rgb, XX.alpha]
              } : XX.opaque ? {
                look: GX.ac.FlatOpaque,
                colour: [...XX.rgb, 1]
              } : {
                look: GX.ac.Flat,
                colour: [...XX.rgb, XX.alpha]
              };
            case "chevronPath":
              return {
                look: GX.ac.Chevrons, colour: [...(0, bR.e)(XX.colour), XX.alpha]
              };
            case "furnaceFire":
              return {
                look: GX.ac.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(RX), oX = Math.floor(XX.positions.length / 3), iX = function(XX, RX) {
          const CX = Math.floor(XX.positions.length / 3),
            fX = XX.indices.length,
            aX = CX * (RX ? 5 : 3),
            nX = new Uint8Array(4 * (aX + fX)),
            AX = new DataView(nX.buffer);
          for (let LX = 0; LX < 3 * CX; LX++) AX.setFloat32(4 * LX, XX.positions[LX], !0);
          if (RX) {
            var oX;
            const RX = null !== (oX = XX.uvs) && void 0 !== oX ? oX : [];
            for (let XX = 0; XX < 2 * CX; XX++) {
              var iX;
              AX.setFloat32(4 * (3 * CX + XX), null !== (iX = RX[XX]) && void 0 !== iX ? iX : 0, !0)
            }
          }
          for (let LX = 0; LX < fX; LX++) AX.setUint32(4 * (aX + LX), XX.indices[LX], !0);
          return nX
        }(XX, (0, dR.m)(RX));
        return (0, GX.Ie)(aX, 0, fX, nX, AX, CX, oX, XX.indices.length, iX) && this.liveMeshes.add(fX), fX
      }
      setGameMesh(XX, RX) {
        var CX;
        const fX = this.deps.cmd();
        if (!fX) return;
        let aX = 0;
        RX.anchor && (aX |= GX.cc.Anchor, GC[0] = RX.anchor[0], GC[1] = RX.anchor[1], GC[2] = RX.anchor[2]), void 0 !== RX.visible && (aX |= GX.cc.Visible), RX.uvOffset && (aX |= GX.cc.UvOffset, NC[0] = RX.uvOffset[0], NC[1] = RX.uvOffset[1]);
        const nX = null !== (CX = RX.visibility) && void 0 !== CX ? CX : 1;
        void 0 !== RX.visibility && (aX |= GX.cc.Visibility), RX.scale && (aX |= GX.cc.Scale, eC[0] = RX.scale[0], eC[1] = RX.scale[1], eC[2] = RX.scale[2]), 0 !== aX && (0, GX.Le)(fX, 0, XX, aX, RX.visible ? 1 : 0, GC, NC, nX, eC)
      }
      disposeGameMesh(XX) {
        const RX = this.deps.cmd();
        RX && !(0, GX.Ke)(RX, 0, XX) || this.liveMeshes.delete(XX)
      }
      hasPackModel(XX) {
        var RX, CX, fX;
        return null !== (RX = null === (CX = (fX = this.deps).hasPackModel) || void 0 === CX ? void 0 : CX.call(fX, XX)) && void 0 !== RX && RX
      }
      disposeGameOutput() {
        const XX = XX => {
          try {
            XX()
          } catch (RX) {
            console.error("Error freeing client game output", RX)
          }
        };
        for (const RX of [...this.liveMeshes]) XX((() => {
          this.disposeGameMesh(RX)
        }));
        for (const RX of [...this.livePools]) XX((() => {
          RX.dispose()
        }));
        XX((() => {
          this.mobModels.disposeAll()
        })), XX((() => {
          this.setGroundArrowStyle(null)
        })), XX((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), XX((() => {
          this.setCrosshairShown(null)
        })), XX((() => {
          this.cameraTurn.dispose()
        })), XX((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(XX, RX) {
        const CX = this.tables.idOf(XX.item);
        if (void 0 === CX) return null;
        const fX = new gR(++this.poolKeys, {
          item: CX,
          scale: XX.scale,
          yaw: XX.yaw
        }, RX, this.poolHost);
        return this.livePools.add(fX), fX
      }
      createMobModel(XX, RX) {
        return this.mobModels.create(XX, RX)
      }
      createCosmeticModel(XX, RX) {
        return this.mobModels.createCosmetic(XX, RX)
      }
      setRouteChevrons(XX) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !XX || 0 === XX.cells.length) return;
        const RX = `${XX.colour} ${XX.alpha}`;
        RX !== this.routeLook && (this.routeLook = RX, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(XX) {
          const [RX, CX, fX] = XX[0].pos, aX = [], nX = [], AX = [];
          return XX.forEach(((XX, oX) => {
            let {
              pos: iX,
              way: [LX, cX]
            } = XX;
            const dX = iX[0] - RX + .5,
              hX = iX[1] - CX + .04,
              PX = iX[2] - fX + .5,
              [GX, NX] = [.35 * -cX, .35 * LX],
              [eX, bX] = [oX * bC, (oX + 1) * bC],
              QX = aX.length / 3;
            aX.push(dX - .5 * LX + GX, hX, PX - .5 * cX + NX), aX.push(dX - .5 * LX - GX, hX, PX - .5 * cX - NX), aX.push(dX + .5 * LX + GX, hX, PX + .5 * cX + NX), aX.push(dX + .5 * LX - GX, hX, PX + .5 * cX - NX), nX.push(0, eX, 1, eX, 0, bX, 1, bX), AX.push(QX, QX + 1, QX + 2, QX + 1, QX + 3, QX + 2)
          })), {
            positions: aX,
            uvs: nX,
            indices: AX
          }
        }(XX.cells), {
          kind: "chevronPath",
          colour: XX.colour,
          alpha: XX.alpha
        }, XX.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(XX) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(XX, 250) / 1e3 * 1.2 * bC) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(XX) {
        this.pendingStyle = XX, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const XX = this.owedFrees;
        if (0 === XX.length && void 0 === this.pendingStyle && void 0 === this.pendingFar) return;
        const RX = this.deps.cmd();
        if (!RX) return XX.length = 0, void(this.pendingFar = void 0);
        let CX = 0;
        for (; CX < XX.length && (0, GX.Se)(RX, 0, XX[CX]);) CX++;
        XX.splice(0, CX);
        const fX = this.pendingStyle;
        if (void 0 !== fX) {
          (fX ? (0, GX._f)(RX, 0, fX.width, fX.alpha, 1, fX.endAtSolidFace ? 1 : 0) : (0, GX._f)(RX, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const aX = this.pendingFar;
        void 0 !== aX && (0, GX.Vf)(RX, 0, null !== aX && void 0 !== aX ? aX : 0, null === aX ? 1 : 0) && (this.pendingFar = void 0)
      }
      setNametagOffset(XX, RX) {
        const CX = this.deps.cmd(),
          fX = uC(XX);
        CX && fX !== GX._c && (0, GX.cg)(CX, 0, fX, RX)
      }
      setFacingTolerance(XX, RX) {
        const CX = this.deps.cmd(),
          fX = uC(XX);
        CX && fX !== GX._c && jC(CX, fX, RX)
      }
      forEachEntity(XX) {
        const {
          api: RX
        } = this;
        for (let CX = 0; CX < RX.idStr.length; CX++) {
          const fX = RX.idStr[CX];
          null === fX || jX(RX.kinds[CX]) || XX(fX)
        }
      }
      getEntityInfo(XX) {
        return this.deps.entityInfo.get(XX)
      }
      isEntityInteractable(XX) {
        const RX = uC(XX);
        return RX !== GX._c && 1 === this.api.queries.entityInteractable(RX)
      }
      isLocalPlayer(XX) {
        return this.isLocal(XX)
      }
      getLineOwner(XX) {
        var RX;
        const CX = null === (RX = this.deps.entityInfo.get(XX)) || void 0 === RX ? void 0 : RX.meshOpts;
        if (!CX) return null;
        try {
          const {
            lineToEId: XX
          } = JSON.parse(CX);
          return null !== XX && void 0 !== XX ? XX : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const XX = this.api.apiView;
        return hC[0] = GX.v.eye(XX, 0, 0), hC[1] = GX.v.eye(XX, 0, 1), hC[2] = GX.v.eye(XX, 0, 2), hC
      }
      getCameraFar() {
        return GX.v.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(XX) {
        null !== XX && (this.farSet = !0), this.pendingFar = XX, this.flushOwed()
      }
      turnCamera(XX, RX) {
        this.cameraTurn.turn(XX, RX)
      }
      clearPickupDelay(XX) {
        const RX = this.deps.cmd(),
          CX = uC(XX);
        RX && CX !== GX._c && (0, GX.se)(RX, 0, CX)
      }
      sendChat(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const CX = this.deps.sendCmd();
        return null !== CX && nC(CX, 0, oC.e.Chat, (0, KX.i)((0, oC.l)({
          bA: XX,
          QA: RX
        })))
      }
      sendCommand(XX) {
        XX.length <= 119 && this.sendChat(`/${XX}`)
      }
      predictedCells(XX, RX, CX, fX) {
        const aX = this.chunks,
          nX = [],
          AX = (XX, RX, CX, fX, aX) => {
            nX.push(XX, RX, CX, fX, this.tables.blockRootId(aX) === this.tables.blockRootId(fX) ? 0 : 1)
          },
          oX = aX.eo(XX, RX, CX),
          iX = TC(oX);
        if (iX) {
          const [fX, nX, LX] = [XX - iX.x, RX - iX.y, CX - iX.z], cX = QC[aX.eo(fX, nX, LX)], dX = null === cX || void 0 === cX ? void 0 : cX.positions.some((XX => XX.id === oX && XX.x === iX.x && XX.y === iX.y && XX.z === iX.z));
          for (const XX of (dX && cX ? cX : iX.main).positions) aX.eo(fX + XX.x, nX + XX.y, LX + XX.z) === XX.id && AX(fX + XX.x, nX + XX.y, LX + XX.z, 0, XX.id)
        }
        const LX = TC(fX);
        if (LX)
          for (const dX of LX.main.positions) {
            const [fX, nX, oX] = [XX + dX.x - LX.x, RX + dX.y - LX.y, CX + dX.z - LX.z];
            AX(fX, nX, oX, dX.id, aX.eo(fX, nX, oX))
          } else AX(XX, RX, CX, fX, oX);
        const cX = this.tables;
        if ((0 !== cX.attachedTopOf(oX) || 0 !== cX.attachedTopOf(fX)) && aX.isLoaded(XX, RX + 1, CX)) {
          let iX = aX.eo(XX, RX + 1, CX);
          for (let fX = 0; fX < nX.length; fX += 5) nX[fX] === XX && nX[fX + 1] === RX + 1 && nX[fX + 2] === CX && (iX = nX[fX + 3]);
          const LX = this.attachedTopWrite(oX, fX, iX);
          void 0 !== LX && AX(XX, RX + 1, CX, LX, iX)
        }
        return nX
      }
      attachedTopWrite(XX, RX, CX) {
        const fX = this.tables,
          aX = fX.attachedTopOf(XX),
          nX = fX.attachedTopOf(RX),
          AX = 0 !== aX && 0 !== CX && fX.blockRootId(CX) === fX.blockRootId(aX);
        return 0 !== aX && 0 !== nX && fX.blockRootId(XX) === fX.blockRootId(RX) ? AX && CX !== nX ? nX : void 0 : 0 === nX || !AX && 0 !== CX ? AX ? 0 : void 0 : nX
      }
    }
    const zC = GX.nc + GX.rc * GX.Bc.BYTES,
      WC = 2147483647,
      ZC = new TextDecoder,
      JC = new TextEncoder,
      pC = Object.freeze({
        Jo: 0,
        Nd: null,
        amountAddedToSlot: 0
      }),
      BC = new Proxy({}, {
        get: () => () => GX.jd
      });

    function VC(XX) {
      return Number.isInteger(XX) && XX >= 0 && XX <= 65535
    }

    function MC(XX) {
      return Number.isInteger(XX) && XX >= 0 && XX <= 4294967295
    }
    class UC {
      constructor(XX) {
        this.deps = XX, this.Ya = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(GX.rc), this.ids = new Uint16Array(GX.rc), this.amounts = new Uint16Array(GX.rc), this.attrRead = new Float64Array(GX.rc).fill(-1), this.stale = new Uint16Array(GX.rc), this.staleVersion = new Uint32Array(GX.rc), this.instances = new Uint32Array(GX.rc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(XX) {
        var RX;
        return Number.isInteger(XX) && XX >= 0 && XX < this.len && 0 !== this.ids[XX] && null !== (RX = this.facades[XX]) && void 0 !== RX ? RX : null
      }
      ii() {
        return this.slot(this.selected)
      }
      playerItems() {
        const XX = [];
        for (let RX = 0; RX < Math.min(GX.qd, this.len); RX++) XX.push(this.slot(RX));
        return XX
      }
      freeSlots() {
        let XX = 0;
        for (let RX = 0; RX < Math.min(GX.qd - GX.i, this.len); RX++) 0 === this.ids[RX] && XX++;
        return XX
      }
      amountOf(XX) {
        let RX = 0;
        for (let fX = 0; fX < Math.min(GX.qd, this.len); fX++) {
          const aX = this.slot(fX);
          var CX;
          if ((null === aX || void 0 === aX ? void 0 : aX.name) === XX) RX += null !== (CX = aX.amount) && void 0 !== CX ? CX : 1
        }
        return RX
      }
      instance(XX) {
        var RX;
        return null !== (RX = this.instances[XX]) && void 0 !== RX ? RX : 0
      }
      watch(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      touch() {
        this.version++
      }
      flush(XX) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const CX of [...this.listeners]) try {
            CX()
          } catch (RX) {
            XX(RX)
          }
        }
      }
      chestOpened(XX, RX, CX) {
        this.Ya[0] = XX, this.Ya[1] = RX, this.Ya[2] = CX, this.version++
      }
      refresh() {
        const XX = this.deps.api.apiView,
          RX = GX.v.inventoryViewPtr(XX, 0),
          CX = GX.v.inventoryVersion(XX, 0),
          fX = GX.v.selectedSlot(XX, 0);
        fX !== this.selected && (this.selected = fX, this.version++);
        const aX = GX.v.slotIcon(XX, 0);
        if (aX !== this.slotIconId && (this.slotIconId = aX, this.iconChanged = !0), RX === this.viewPtr && CX === this.viewVersion) return;
        this.viewPtr = RX, this.viewVersion = CX;
        const nX = this.deps.api.memoryData(RX, zC, 4, "the inventory view"),
          AX = nX ? Math.min(nX.getUint32(0, !0), GX.rc) : 0;
        AX !== this.len && (this.len = AX, this.version++);
        let oX = 0;
        for (let iX = 0; iX < GX.rc; iX++) {
          const XX = GX.nc + iX * GX.Bc.BYTES,
            RX = null !== nX && iX < AX ? GX.Bc.item(nX, XX) : 0;
          if (0 === RX || null === nX) {
            0 !== this.ids[iX] && (this.ids[iX] = 0, this.attrRead[iX] = -1, this.instances[iX]++, this.version++);
            continue
          }
          const CX = GX.Bc.amount(nX, XX),
            fX = GX.Bc.attrVersion(nX, XX);
          RX === this.ids[iX] && CX === this.amounts[iX] || this.fill(iX, RX, CX), fX !== this.attrRead[iX] && (this.stale[oX] = iX, this.staleVersion[oX] = fX, oX++)
        }
        oX > 0 && this.fetchAttributes(oX)
      }
      fill(XX, RX, CX) {
        const {
          tables: fX
        } = this.deps, aX = RX !== this.ids[XX];
        let nX = this.facades[XX];
        nX || (nX = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[XX] = nX), aX && (nX.name = fX.nameOfId(RX), nX.typeObj = fX.itemType(RX), nX.attributes = {
          customAttributes: {}
        }, this.attrRead[XX] = -1, this.instances[XX]++), nX.amount = 0 === CX ? null : CX, this.ids[XX] = RX, this.amounts[XX] = CX, this.version++
      }
      fetchAttributes(XX) {
        const {
          api: RX,
          onError: CX
        } = this.deps, fX = RX.memoryView(Uint16Array, RX.scratch(), XX, "item_attributes_batch's slots");
        if (!fX) return void this.markRead(XX);
        fX.set(this.stale.subarray(0, XX));
        const aX = RX.queries.itemAttributesBatch(XX),
          nX = 4294967295 === aX ? null : RX.memoryData(RX.scratch(), aX, 4, "item_attributes_batch's answer");
        if (!nX) return void this.markRead(XX);
        const AX = new Uint8Array(nX.buffer, nX.byteOffset, aX);
        for (let iX = 0; iX + 8 <= aX;) {
          const XX = nX.getUint16(iX, !0),
            RX = nX.getUint32(iX + 4, !0),
            fX = AX.subarray(iX + 8, iX + 8 + RX);
          iX += 8 + (0, hX.pe)(RX);
          const aX = this.facades[XX];
          if (aX && 0 !== this.ids[XX] && 0 !== RX) {
            try {
              aX.attributes = JSON.parse(ZC.decode(fX))
            } catch (oX) {
              CX(oX)
            }
            this.version++
          }
        }
        this.markRead(XX)
      }
      markRead(XX) {
        for (let RX = 0; RX < XX; RX++) this.attrRead[this.stale[RX]] = this.staleVersion[RX]
      }
      swap(XX, RX) {
        return VC(XX) && VC(RX) && this.settle(this.queries().invSwap(XX, RX))
      }
      move(XX, RX, CX) {
        return VC(XX) && VC(RX) && MC(CX) && this.settle(this.queries().invMove(XX, RX, CX))
      }
      quickMove(XX, RX, CX, fX) {
        var aX, nX;
        if (!VC(XX) || !VC(RX) || !VC(CX) || null !== fX && !MC(fX)) return null;
        const AX = this.queries().invQuickMove(XX, RX, CX, null === fX ? -1 : Math.min(fX, WC)),
          oX = AX === GX.jd ? GX.Nb : null !== (aX = null === (nX = this.extras()) || void 0 === nX ? void 0 : nX[1]) && void 0 !== aX ? aX : GX.Nb;
        return this.settle(AX), oX === GX.Nb ? null : oX
      }
      remove(XX, RX, CX) {
        return VC(XX) && MC(RX) && this.settle(this.queries().invRemove(XX, RX, CX ? 1 : 0))
      }
      selectSlot(XX) {
        return VC(XX) && this.settle(this.queries().selectSlot(XX))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(XX, RX, CX) {
        if (!VC(XX) || !Number.isInteger(RX)) return !1;
        const [fX, aX, nX] = CX;
        return this.settle(this.queries().invEnchant(XX, RX, Math.floor(fX), Math.floor(aX), Math.floor(nX)))
      }
      craft(XX, RX, CX) {
        let fX;
        try {
          fX = this.deps.tables.getItemId(XX)
        } catch {
          return pC
        }
        if (!VC(RX) || null !== CX && (Number.isNaN(CX) || CX < 0)) return pC;
        const aX = null === CX || CX > WC ? -1 : Math.floor(CX),
          nX = this.queries().craft(fX, RX, aX);
        let AX = pC;
        const oX = nX === GX.jd ? null : this.extras();
        if (oX) {
          const [XX, RX, CX] = oX;
          AX = {
            Jo: XX,
            Nd: RX === GX.Nb ? null : RX,
            amountAddedToSlot: CX
          }
        }
        return this.settle(nX), AX
      }
      salvage(XX, RX, CX) {
        let fX;
        try {
          fX = this.deps.tables.getItemId(RX)
        } catch {
          return !1
        }
        return VC(XX) && Number.isInteger(CX) && this.settle(this.queries().salvage(XX, fX, Math.max(Math.min(CX, WC), -WC)))
      }
      craftingView(XX, RX, CX) {
        var fX;
        if (this.stopped) return null;
        const {
          api: aX,
          onError: nX
        } = this.deps, AX = XX ? JC.encode(XX) : null;
        if (null !== AX) {
          if (AX.length > 1024) return nX(new Error(`The crafting station ${XX}'s name is over 1024 bytes`)), null;
          const RX = aX.memoryView(Uint8Array, aX.scratch(), AX.length, "crafting_view's station");
          if (!RX) return null;
          RX.set(AX)
        }
        const oX = VC(RX) && VC(CX),
          iX = aX.queries.craftingView(null !== (fX = null === AX || void 0 === AX ? void 0 : AX.length) && void 0 !== fX ? fX : 0, oX ? RX : 0, oX ? CX : 0);
        return iX < GX.nb.BYTES ? (aX.reportCorruption(`crafting_view's answer of ${iX} bytes`), null) : aX.memoryData(aX.scratch(), iX, 1, "crafting_view's answer")
      }
      queries() {
        var XX, RX;
        return !1 === (null === (XX = (RX = this.deps).beforeOp) || void 0 === XX ? void 0 : XX.call(RX)) ? (this.stopped = !0, BC) : this.deps.api.queries
      }
      extras() {
        const {
          api: XX
        } = this.deps;
        return XX.memoryView(Uint32Array, XX.scratch(), 3, "a sync query's extra words")
      }
      settle(XX) {
        if (XX === GX.gd)(0, aC.c)();
        else if (XX !== GX.jd) {
          const RX = this.deps.cmd();
          RX && function(XX, RX, CX) {
            return (0, aC.c)(), (0, GX.ng)(XX, RX, CX)
          }(RX, 0, XX) || this.deps.onError(new Error(`Sync op ${XX}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), XX !== GX.jd
      }
    }
    const FC = 1 / .6,
      xC = [0, 1, 0],
      yC = [0, 0, 0],
      kC = new Uint8Array(0),
      mC = 1.2 * QR.d.Gb,
      vC = new TextEncoder,
      KC = [0, 0, 0],
      qC = [0, 0, 0],
      lC = new Map;

    function YC(XX) {
      let RX = lC.get(XX);
      return RX || (lC.size >= 64 && lC.clear(), RX = vC.encode(`{"emitRate":${XX}}`), lC.set(XX, RX)), RX
    }

    function DC(XX) {
      return Number.isFinite(XX) && XX > 0 ? XX : 0
    }

    function IC(XX, RX) {
      for (let CX = 0; CX < 3; CX++) {
        const fX = Math.abs(RX[CX]);
        KC[CX] = XX[CX] - fX, qC[CX] = 2 * fX
      }
      return Number.isFinite(KC[0] + KC[1] + KC[2] + qC[0] + qC[1] + qC[2])
    }

    function wC(XX, RX) {
      return "pos1" === XX || "pos2" === XX ? void 0 : RX
    }

    function HC(XX, RX, CX) {
      return XX.length > GX.Hd.MaxOpts ? (CX(new Error(`${RX}'s particle opts are over ${GX.Hd.MaxOpts} bytes of JSON`)), null) : XX
    }
    const sC = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class OC {
      constructor(XX) {
        this.deps = XX, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(XX, RX) {
        var CX;
        const fX = this.sink(),
          aX = null !== (CX = RX.half) && void 0 !== CX ? CX : yC;
        if (!fX || this.live >= GX.Hd.MaxLiveKeys || this.nextKey > GX.Hd.MaxKey || !IC(RX.pos, aX)) return sC;
        const nX = this.nextKey,
          AX = HC(function(XX) {
            var RX, CX, fX;
            const aX = JSON.stringify({
              texture: "string" === typeof XX.texture ? XX.texture : "smokePuff",
              dh: XX.dh,
              minLifeTime: XX.minLifeTime,
              maxLifeTime: XX.maxLifeTime,
              minSize: XX.minSize,
              maxSize: XX.maxSize,
              minEmitPower: XX.minEmitPower,
              maxEmitPower: XX.maxEmitPower,
              emitRate: DC(XX.emitRate),
              gravity: null !== (RX = XX.gravity) && void 0 !== RX ? RX : yC,
              dir1: null !== (CX = XX.dir1) && void 0 !== CX ? CX : xC,
              dir2: null !== (fX = XX.dir2) && void 0 !== fX ? fX : xC,
              colorGradients: XX.colorGradients,
              blendMode: XX.blendMode
            });
            return vC.encode(aX)
          }(XX), "createParticles", this.deps.onError);
        return AX && (0, GX.rf)(fX, 0, nX, 0, GX.Hd.PresetNone, 0, KC, qC, AX) ? (this.nextKey++, this.live++, this.started = !0, new gC(this, this.session, nX, XX, aX)) : sC
      }
      playEffect(XX) {
        const RX = this.sink(),
          {
            pos1: CX,
            pos2: fX
          } = XX;
        if (!RX || !CX || !fX) return;
        for (let nX = 0; nX < 3; nX++) KC[nX] = Math.min(CX[nX], fX[nX]), qC[nX] = Math.abs(fX[nX] - CX[nX]);
        if (!Number.isFinite(KC[0] + KC[1] + KC[2] + qC[0] + qC[1] + qC[2])) return;
        const aX = HC(vC.encode(JSON.stringify(XX, wC)), "playParticleEffect", this.deps.onError);
        aX && (0, GX.jf)(RX, 0, 0, GX.Hd.PresetNone, GX.Hd.HasBox, 0, KC, qC, aX)
      }
      burstPreset(XX, RX, CX) {
        const fX = this.sink(),
          aX = Math.min(Math.floor(CX), GX.Hd.MaxBurst);
        if (!fX || !Object.hasOwn(GX.ec, XX) || !(aX > 0)) return;
        const nX = mC;
        for (let AX = 0; AX < 3; AX++) KC[AX] = RX[AX] - nX / 2, qC[AX] = nX;
        Number.isFinite(KC[0] + KC[1] + KC[2]) && (0, GX.jf)(fX, 0, 0, GX.ec[XX], GX.Hd.HasBox, aX, KC, qC, kC)
      }
      sessionEnded() {
        this.session++;
        const XX = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !XX || (0, GX.tf)(XX, 0)
      }
      sinkFor(XX) {
        return XX === this.session ? this.deps.cmd() : null
      }
      stop(XX, RX) {
        const CX = this.sinkFor(XX);
        CX && (0, GX.uf)(CX, 0, RX) && this.live--
      }
    }
    class gC {
      constructor(XX, RX, CX, fX, aX) {
        this.owner = XX, this.session = RX, this.key = CX, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(aX[0]), Math.abs(aX[1]), Math.abs(aX[2])], this.rate = DC(fX.emitRate), this.emitted = this.rate > 0;
        const nX = fX.maxLifeTime * FC * 1e3 + 250;
        this.stopDelayMs = nX >= 0 ? Math.min(nX, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(XX, RX) {
        const CX = this.sink();
        if (CX) {
          if (RX)
            for (let XX = 0; XX < 3; XX++) this.half[XX] = Math.abs(RX[XX]);
          IC(XX, this.half) && (0, GX.xf)(CX, 0, this.key, GX.Hd.HasBox, KC, qC, kC)
        }
      }
      setEmitRate(XX) {
        const RX = this.sink(),
          CX = DC(XX);
        RX && CX !== this.rate && (0, GX.xf)(RX, 0, this.key, 0, yC, yC, YC(CX)) && (this.rate = CX, this.emitted ||= CX > 0)
      }
      emit(XX) {
        const RX = this.sink(),
          CX = Math.min(Math.floor(XX), GX.Hd.MaxBurst);
        RX && CX > 0 && (0, GX.jf)(RX, 0, this.key, GX.Hd.PresetNone, 0, CX, yC, yC, kC) && (this.emitted = !0)
      }
      emitPoints(XX, RX, CX) {
        const fX = this.sink(),
          aX = Math.min(Math.floor(CX), GX.Hd.MaxPoints, Math.floor(RX.length / 4));
        if (!fX || !(aX > 0) || !Number.isFinite(XX[0] + XX[1] + XX[2])) return;
        const nX = new Uint8Array(RX.buffer, RX.byteOffset, aX * GX.Hd.PointBytes);
        (0, GX.nf)(fX, 0, this.key, aX, XX, nX) && (this.emitted = !0)
      }
      setDirections(XX, RX) {
        const CX = this.sink();
        if (!CX || !Number.isFinite(XX[0] + XX[1] + XX[2] + RX[0] + RX[1] + RX[2])) return;
        const fX = vC.encode(JSON.stringify({
          dir1: [XX[0], XX[1], XX[2]],
          dir2: [RX[0], RX[1], RX[2]]
        }));
        (0, GX.xf)(CX, 0, this.key, 0, yC, yC, fX)
      }
      stop() {
        const XX = this.sink();
        this.stopped = !0, XX && (this.emitted ? (this.rate > 0 && (0, GX.xf)(XX, 0, this.key, 0, yC, yC, YC(0)), setTimeout((() => {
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
    const EC = ER.o,
      tC = new TextDecoder;

    function rC(XX, RX) {
      const {
        serverIds: CX,
        kinds: fX
      } = XX;
      let aX = 0;
      for (let nX = 0; nX < CX.length; nX++) {
        const XX = CX[nX];
        if (XX !== GX._c && !jX(fX[nX])) {
          if (aX === RX.length) {
            const XX = new Int32Array(Math.max(64, 2 * aX));
            XX.set(RX), RX = XX
          }
          RX[aX++] = XX
        }
      }
      return {
        ids: RX,
        count: aX
      }
    }

    function Xf(XX, RX) {
      return XX.length >= RX ? XX : new Int32Array(Math.max(RX, 2 * XX.length))
    }

    function Rf(XX, RX, CX, fX) {
      for (let aX = 0; aX < CX; aX += 4096) {
        const nX = Math.min(4096, CX - aX),
          AX = XX.memoryView(Int32Array, XX.scratch(), nX, "entity_info_batch's ids");
        if (!AX) return !1;
        AX.set(RX.subarray(aX, aX + nX));
        const oX = XX.queries.entityInfoBatch(nX),
          iX = 4294967295 === oX ? null : XX.memoryData(XX.scratch(), oX, 4, "entity_info_batch's records");
        if (!iX) return !1;
        for (let XX = 0; XX + GX.Ub.BYTES <= oX;) {
          const RX = GX.Ub.len(iX, XX);
          fX(GX.Ub.serverId(iX, XX), Cf(iX, XX, RX)), XX += GX.Ub.BYTES + (0, hX.pe)(RX)
        }
      }
      return !0
    }

    function Cf(XX, RX, CX) {
      var fX, aX, nX;
      const AX = GX.Ub.kind(XX, RX),
        oX = 0 === AX ? null : SX(AX);
      if (null === oX) return null;
      const iX = GX.Ub.variation(XX, RX),
        LX = GX.Ub.pose(XX, RX),
        cX = GX.Ub.meta(XX, RX),
        dX = GX.Ub.mesh(XX, RX),
        hX = 0 !== (GX.Ub.flags(XX, RX) & GX.Rb.HasOpts),
        PX = EC[oX];
      return Object.freeze({
        type: oX,
        variation: iX === GX.dd ? void 0 : null !== (fX = null !== (aX = null === PX || void 0 === PX ? void 0 : PX[iX]) && void 0 !== aX ? aX : null === PX || void 0 === PX ? void 0 : PX[0]) && void 0 !== fX ? fX : "default",
        pose: LX === GX.kc ? void 0 : null !== (nX = GX.Jb[LX]) && void 0 !== nX ? nX : GX.Jb[0],
        metaInfo: cX === GX.kc ? void 0 : GX.Tc[cX],
        meshKind: dX === GX.kc ? void 0 : GX.Qc[dX],
        meshOpts: hX ? tC.decode(new Uint8Array(XX.buffer, XX.byteOffset + RX + GX.Ub.BYTES, CX)) : void 0
      })
    }
    const ff = 1,
      af = 2;
    class nf {
      constructor(XX) {
        this.deps = XX, this.wanted = 0, this.ii = !1, this.refused = !1
      }
      get on() {
        return this.ii
      }
      want(XX, RX) {
        this.wanted = RX ? this.wanted | XX : this.wanted & ~XX;
        const CX = 0 !== this.wanted;
        if (CX === this.ii) return;
        const fX = this.deps.cmd();
        null !== fX ? (0, GX.ug)(fX, 0, CX ? 1 : 0) ? (this.ii = CX, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.ii = !1
      }
    }
    class Af {
      constructor(XX) {
        this.deps = XX, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(XX) {
        var RX;
        return this.complete || this.fill(), null !== (RX = this.entries.get("string" === typeof XX ? XX : String(XX))) && void 0 !== RX ? RX : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(XX) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const XX = new Int32Array(2 * this.pending.length);
            XX.set(this.pending), this.pending = XX
          }
          this.pending[this.pendingCount++] = XX
        }
      }
      removed(XX) {
        this.entries.size > 0 && this.entries.delete(String(XX))
      }
      refresh() {
        const XX = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (XX > 0 && this.complete) {
          const {
            api: RX
          } = this.deps;
          let CX = 0;
          const fX = this.ids = Xf(this.ids, XX);
          for (let aX = 0; aX < XX; aX++) {
            const XX = this.pending[aX],
              nX = RX.indexById.get(XX);
            void 0 === nX || jX(RX.kinds[nX]) ? this.entries.delete(String(XX)) : fX[CX++] = XX
          }
          CX > 0 && !this.batch(fX, CX) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(ff, !1)
      }
      fill() {
        const {
          api: XX
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: XX
          } = this.deps, RX = XX.on;
          XX.want(ff, !0), !RX && XX.on && (this.refill = this.midFrame)
        }
        const {
          ids: RX,
          count: CX
        } = rC(XX, this.ids);
        this.ids = RX, CX > 0 && !this.batch(RX, CX) && (this.refill = !0)
      }
      batch(XX, RX) {
        return Rf(this.deps.api, XX, RX, ((XX, RX) => {
          null === RX ? this.entries.delete(String(XX)) : this.entries.set(String(XX), RX)
        }))
      }
    }
    var of = CX(5538);

    function Lf(XX) {
      if ("message" !== XX.type || XX.bA !== of.sc.NewClientOptions || XX.payloadKind !== hX.fc.Msgpack) return null;
      const RX = (0, KX.e)(XX.payload);
      if (null === RX || "object" !== typeof RX || Array.isArray(RX)) throw new Error("NewClientOptions whose body isn't an object of options");
      return RX
    }
    var df = CX(1329),
      hf = CX(38163);

    function Pf(XX, RX, CX, fX, aX, nX, oX) {
      var iX, LX, cX;
      switch (XX) {
        case GX.he.ToggleMenu: {
          const XX = GX.L[RX];
          AX.j.ed("toggleMenu", void 0 === XX ? "inventory" : `inventory|${XX}`);
          break
        }
        case GX.he.EditBoard:
          AX.j.ed("EditBoard", {
            pos: 0 === RX ? null : CX
          });
          break;
        case GX.he.EditCodeBlock:
        case GX.he.ViewCodeBlock:
          AX.j.ed("EditCodeBlock", {
            pos: CX,
            canChangePos: XX === GX.he.EditCodeBlock
          });
          break;
        case GX.he.EditCustomLobbyBlock:
          AX.j.ed("EditCustomLobbyBlock", {
            pos: CX
          });
          break;
        case GX.he.OpenIronChest:
          AX.j.ed("OpenIronChest", {
            pos: CX
          });
          break;
        case GX.he.EditNameTag:
          AX.j.ed("EditNameTag", null !== (iX = null === (LX = aX.ii()) || void 0 === LX || null === (cX = LX.attributes.customAttributes) || void 0 === cX ? void 0 : cX.text) && void 0 !== iX ? iX : "");
          break;
        case GX.he.EditBook: {
          var dX, hX, NX;
          const XX = null === (dX = aX.ii()) || void 0 === dX ? void 0 : dX.attributes;
          AX.j.ed("EditBook", {
            pages: (0, df.N)(null === XX || void 0 === XX || null === (hX = XX.customAttributes) || void 0 === hX ? void 0 : hX.pages),
            title: null !== (NX = null === XX || void 0 === XX ? void 0 : XX.customDisplayName) && void 0 !== NX ? NX : "Title",
            isPublished: !(null === XX || void 0 === XX || !XX.customDescription)
          });
          break
        }
        case GX.he.CantChangeBlock:
          ! function(XX, RX) {
            const CX = RX.getClientOption("cantChangeError"),
              fX = RX.getClientOption(XX ? "cantBuildError" : "cantBreakError"),
              aX = XX ? CX : fX;
            (RX.getClientOption("canChange") || aX || "You cannot modify this block" !== CX) && AX.j.ed("showBottomMessage", {
              message: fX || CX,
              type: "Error"
            })
          }(1 === RX, nX);
          break;
        case GX.he.MiddleBarStart:
          AX.j.ed("middleScreenBarInitiate", {
            duration: fX,
            Qn: 1 === CX[0],
            horizBarRemOffset: RX
          });
          break;
        case GX.he.MiddleBarStop:
          AX.j.ed("middleScreenBarRemove");
          break;
        case GX.he.Hitmarker:
          AX.j.ed("localGunHitmarker", {
            MR: 1 === RX
          });
          break;
        case GX.he.ShotsLeft:
          AX.j.ed("localPlayerNewShotsLeft", fX);
          break;
        case GX.he.AimingOverlay:
          AX.j.ed("aimingOverlay", 3 === (3 & RX) ? "sniper" : "none");
          break;
        case GX.he.BottomMessage:
          AX.j.ed("showBottomMessage", JSON.parse(oX()));
          break;
        case GX.he.Crosshair:
          aX.inaccuracy = (0, qX.d)(fX), (0, hf.c)().crosshairAccuracy(aX.inaccuracy);
          break;
        case GX.he.ChargeStage:
          break;
        case GX.he.EmoteWheelClose:
          AX.j.ed("requestEmoteWheelClose");
          break;
        case GX.he.BlockMined:
          AX.j.ed("localBlockMined");
          break;
        default:
          throw new PX.b(`UiEvent of no kind: what ${XX}`)
      }
    }
    var Gf = CX(39528),
      Nf = CX(35495),
      ef = CX(2183),
      bf = CX(38262),
      Qf = CX(35503),
      Tf = CX(5525);
    const uf = 10,
      jf = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Sf = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      zf = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function Wf(XX, RX) {
      let CX, fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const nX = () => (CX = (0, ef.r)(CX, RX()), CX);
      return {
        current: nX,
        watch(RX) {
          const CX = () => {
              RX(nX())
            },
            AX = [XX.watch(CX)];
          return null !== fX && AX.push((0, ef.u)((XX => {
            XX.some(fX) && CX()
          }))), null !== aX && AX.push(aX(CX)), () => {
            for (const XX of AX) XX()
          }
        }
      }
    }

    function Zf(XX) {
      return XX && {
        name: XX.name,
        amount: XX.amount,
        attributes: XX.attributes
      }
    }
    const Jf = new WeakMap;

    function pf(XX) {
      let RX = Jf.get(XX);
      return void 0 === RX && (RX = (0, Qf.creativeItemIds)().map((RX => ({
        name: XX.nameOfId(RX),
        amount: XX.isStackableId(RX) ? 1 : null,
        attributes: (0, Gf.e)("Gun" === (0, Qf.itemTypeOf)(RX) ? {
          type: "Gun",
          clipSize: (0, Qf.clipSizeOf)(RX)
        } : void 0)
      }))), Jf.set(XX, RX)), RX
    }

    function Bf(XX, RX, CX, fX) {
      const aX = RX => (XX.flush(fX), RX),
        nX = CX => {
          var fX, aX, nX, AX, oX, iX, LX;
          const cX = XX.slot(CX);
          if (!cX) return null;
          const {
            rootName: dX,
            metaStr: hX
          } = RX.getMetaInfo(cX.name);
          return {
            name: cX.name,
            amount: cX.amount,
            attributes: cX.attributes,
            instance: XX.instance(CX),
            displayName: null !== (fX = cX.attributes.customDisplayName) && void 0 !== fX ? fX : RX.getDisplayName(dX),
            requiresAmmo: "RequiresAmmo" === hX,
            clipSize: null !== (aX = null !== (nX = null === (AX = cX.attributes.customAttributes) || void 0 === AX || null === (oX = AX.gunStats) || void 0 === oX ? void 0 : oX.clipSize) && void 0 !== nX ? nX : null === (iX = RX.getGunStats(dX)) || void 0 === iX ? void 0 : iX.clipSize) && void 0 !== aX ? aX : null === (LX = cX.typeObj) || void 0 === LX ? void 0 : LX.clipSize
          }
        },
        oX = function(XX, RX) {
          let CX = null,
            fX = {
              focus: null,
              recipes: [],
              detail: null
            },
            aX = -1;
          const nX = new Set;
          return {
            read() {
              var nX, AX;
              if (null === CX) return null !== fX.focus && (fX = {
                ...fX,
                focus: null
              }), fX;
              if (fX.focus === CX && aX === XX.changes) return fX;
              if (aX = XX.changes, 0 === XX.length) return fX = {
                focus: CX,
                recipes: [],
                detail: null
              }, fX;
              let oX = 0;
              if (null !== CX.recipe) try {
                oX = RX.getItemId(CX.recipe.name)
              } catch {}
              const iX = XX.craftingView(CX.station, oX, null !== (nX = null === (AX = CX.recipe) || void 0 === AX ? void 0 : AX.Zo) && void 0 !== nX ? nX : 0);
              return fX = null === iX ? {
                focus: CX,
                recipes: [],
                detail: null
              } : function(XX, RX, CX) {
                let fX = GX.nb.BYTES;
                const aX = [];
                for (let cX = GX.nb.recipes(XX, 0); cX > 0; cX--) {
                  const CX = GX.fb.flags(XX, fX),
                    nX = {
                      name: RX.nameOfId(GX.fb.item(XX, fX)),
                      Zo: GX.fb.recipe(XX, fX),
                      requires: [],
                      produces: GX.fb.produces(XX, fX),
                      haveIngredients: 0 !== (CX & GX.cb.HaveIngredients),
                      listed: 0 !== (CX & GX.cb.Listed)
                    };
                  let AX = GX.fb.requires(XX, fX);
                  for (fX += GX.fb.BYTES; AX > 0; AX--) {
                    const CX = GX.hb.items(XX, fX);
                    nX.requires.push({
                      items: Uf(XX, fX + GX.hb.BYTES, CX, RX),
                      amt: GX.hb.amount(XX, fX)
                    }), fX += GX.hb.BYTES + 2 * CX
                  }
                  aX.push(nX)
                }
                const nX = GX.nb.flags(XX, 0);
                if (null === CX.recipe || 0 === (nX & GX.jb.Detail)) return {
                  focus: CX,
                  recipes: aX,
                  detail: null
                };
                const AX = {},
                  oX = {};
                for (let cX = GX.nb.ingredients(XX, 0); cX > 0; cX--) {
                  const CX = GX._.item(XX, fX),
                    aX = GX._.from(XX, fX),
                    nX = GX._.amount(XX, fX);
                  fX += GX._.BYTES;
                  const iX = aX === GX.J ? null : Uf(XX, fX, aX, RX);
                  if (null !== iX && (fX += 2 * aX), 0 === CX) continue;
                  const LX = RX.nameOfId(CX);
                  AX[LX] = nX, null !== iX && (oX[LX] = iX)
                }
                const {
                  name: iX,
                  Zo: LX
                } = CX.recipe;
                return {
                  focus: CX,
                  recipes: aX,
                  detail: {
                    name: iX,
                    Zo: LX,
                    craftAllTimes: GX.nb.craftAllTimes(XX, 0),
                    roomForOne: 0 !== (nX & GX.jb.RoomForOne),
                    resultStackable: Boolean(RX.getItemStat(iX, "stackable")),
                    amounts: AX,
                    ingredientsCraftedFrom: oX
                  }
                }
              }(iX, RX, CX), fX
            },
            setFocus(XX) {
              CX = XX;
              for (const RX of [...nX]) RX()
            },
            watchFocus: XX => (nX.add(XX), () => {
              nX.delete(XX)
            })
          }
        }(XX, RX);
      return {
        states: {
          inventory: Wf(XX, (() => {
            const CX = XX.length;
            if (0 === CX) return jf;
            const fX = [];
            for (let RX = 0; RX < GX.qd; RX++) fX.push(Zf(XX.slot(RX)));
            const aX = XX.slotIcon,
              nX = fX[XX.selectedSlot];
            0 !== aX && nX && (fX[XX.selectedSlot] = {
              ...nX,
              icon: RX.nameOfId(aX)
            });
            const AX = !0 === RX.getClientOption("creative");
            let oX = [],
              iX = null;
            if (CX > GX.qd) {
              for (let RX = GX.qd; RX < CX; RX++) oX.push(Zf(XX.slot(RX)));
              iX = {
                type: null,
                pos: [...XX.Ya],
                numSlots: CX - GX.qd,
                ironChest: null
              }
            } else AX && (oX = pf(RX));
            return {
              player: fX,
              chestOrCreative: oX,
              chest: iX,
              creative: AX,
              selectedSlot: XX.selectedSlot,
              freeSlots: XX.freeSlots()
            }
          }), (0, ef.m)("creative")),
          hotbar: Wf(XX, (() => {
            if (0 === XX.length) return Sf;
            const RX = [];
            for (let XX = 0; XX < uf; XX++) RX.push(nX(XX));
            return {
              items: RX,
              ammo: XX.amountOf("Ammo"),
              selectedSlot: XX.selectedSlot
            }
          }), (0, ef.l)("DisplayName", "GunStats")),
          crafting: Wf(XX, oX.read, null, oX.watchFocus),
          heldItemAim: Wf(XX, (() => {
            var RX;
            if (!CX()) return zf;
            const fX = null === (RX = XX.ii()) || void 0 === RX ? void 0 : RX.typeObj,
              aX = "Gun" === (null === fX || void 0 === fX ? void 0 : fX.type);
            return {
              gun: aX,
              aimable: aX || !0 === (null === fX || void 0 === fX ? void 0 : fX.showsAimingUi),
              chargeName: "Chargeable" === (null === fX || void 0 === fX ? void 0 : fX.type) ? fX.name : null
            }
          }), null, (XX => function(XX, RX) {
            let CX = XX();
            return (0, Tf.w)((() => {
              const fX = XX();
              fX !== CX && (CX = fX, RX(fX))
            }))
          }(CX, XX)))
        },
        events: {
          hotbarSlotRequested: (0, ef.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, ef.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, ef.d)("numkeyPressed"),
          inventoryDropRequested: (0, ef.d)("DropInvenItem"),
          chestToggled: (0, ef.d)("chestToggleFromServer"),
          chestRefreshed: (0, ef.d)("chestRefreshedFromServer", Mf),
          inventorySynced: (0, ef.d)("syncedInvenFromServer", Mf),
          enchantingTableOpened: (0, ef.d)("enchantingTable", (XX => {
            let {
              position: CX,
              eo: fX
            } = XX;
            return {
              position: [...CX],
              blockName: RX.getMetaInfo(fX).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(RX) {
            XX.selectSlot(RX), XX.flush(fX)
          },
          removeInventoryItem(RX) {
            let {
              slot: CX,
              amount: fX,
              drop: nX
            } = RX;
            return aX(XX.remove(CX, fX, nX))
          },
          swapInventorySlots(RX) {
            let {
              a: CX,
              b: fX
            } = RX;
            return aX(XX.swap(CX, fX))
          },
          moveInventoryItem(RX) {
            let {
              from: CX,
              to: fX,
              amount: nX
            } = RX;
            return aX(XX.move(CX, fX, nX))
          },
          quickMoveInventoryItem(RX) {
            let {
              slot: CX,
              start: fX,
              end: nX,
              amount: AX
            } = RX;
            return aX(XX.quickMove(CX, fX, nX, AX))
          },
          closeChest() {
            XX.closeChest(), XX.flush(fX), AX.j.ed("chestClosedByPlayer")
          },
          focusCrafting(XX) {
            oX.setFocus(XX)
          },
          craftRecipe(RX) {
            let {
              name: CX,
              Zo: fX,
              times: nX
            } = RX;
            return aX(XX.craft(CX, fX, nX))
          },
          salvageItem(RX) {
            let {
              slot: CX,
              name: fX,
              amount: nX
            } = RX;
            return aX(XX.salvage(CX, fX, nX))
          },
          enchantItem(RX) {
            let {
              slot: CX,
              level: fX,
              tablePos: aX
            } = RX;
            XX.enchant(CX, fX, aX)
          }
        },
        queries: {
          enchantingOffer(CX) {
            let {
              slot: fX,
              blockName: aX
            } = CX;
            return function(XX, RX, CX, fX) {
              const aX = XX.slot(CX);
              if (!aX || !RX.getClientOption("canCraft") || !(0, Nf.m)(fX) || (0, Nf.j)(aX.attributes)) return Vf;
              const nX = (0, Qf.enchantmentPerksOf)(RX.getItemId(aX.name));
              if (0 === nX.length) return Vf;
              const AX = [];
              for (let oX = 0; oX < bf.e; oX++) {
                const {
                  commonProb: XX,
                  uncommonProb: RX,
                  rareProb: CX,
                  epicProb: aX,
                  legendaryProb: nX,
                  level: iX
                } = (0, Nf.g)(fX, oX);
                AX.push({
                  level: iX,
                  odds: [XX, RX, CX, aX, nX].map((XX => 100 * XX))
                })
              }
              return {
                perks: [...nX],
                options: AX
              }
            }(XX, RX, fX, aX)
          }
        }
      }
    }
    const Vf = Object.freeze({
      perks: [],
      options: []
    });

    function Mf() {
      return null
    }

    function Uf(XX, RX, CX, fX) {
      const aX = [];
      for (let nX = 0; nX < CX; nX++) {
        const CX = XX.getUint16(RX + 2 * nX, !0);
        0 !== CX && aX.push(fX.nameOfId(CX))
      }
      return aX
    }
    class Ff {
      constructor(XX) {
        this.api = XX, this.positions = new Map, this.targeted = {
          R7: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          Ze: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(XX) {
        let RX = this.positions.get(XX);
        return RX || (this.api.checkValid(XX) || this.api.isLocal(XX) ? (RX = [NaN, NaN, NaN], this.api.readPosition(XX, RX), this.positions.set(XX, RX), RX) : null)
      }
      qXX() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [RX, CX] of this.positions) this.api.readPosition(RX, CX) || this.api.checkValid(RX) || this.api.isLocal(RX) || this.positions.delete(RX);
        const XX = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (GX.v.playerFlags(XX, 0) & GX.Kd.Breaking) && GX.v.breakingProgress(XX, 0) >= 0, this.isBreaking)
          for (let RX = 0; RX < 3; RX++) this.breaking[RX] = GX.v.breakingPos(XX, 0, RX)
      }
      refreshTarget() {
        const XX = this.api.apiView,
          RX = GX.v.targetBlockId(XX, 0);
        if (this.hasTarget = RX !== GX.$c, this.hasTarget) {
          const CX = this.targeted;
          CX.R7 = RX;
          for (let RX = 0; RX < 3; RX++) CX.position[RX] = GX.v.targetBlock(XX, 0, RX), CX.normal[RX] = GX.v.targetNormal(XX, 0, RX), CX.Ze[RX] = GX.v.targetAdjacent(XX, 0, RX)
        }
      }
      despawned(XX) {
        const RX = this.positions.get(XX);
        RX && !this.api.isLocal(XX) && (RX.fill(NaN), this.positions.delete(XX))
      }
    }
    var xf = CX(42605),
      yf = CX(42596),
      kf = CX(37805),
      mf = CX(37899);
    const vf = 1,
      Kf = 2;
    class qf {
      constructor() {
        this.game = new mf.c, this.client = new mf.c, this.ii = 0, this.movesFly = null
      }
      setGame(XX) {
        if (null === XX || "object" !== typeof XX) return !1;
        const {
          key: RX,
          value: CX
        } = XX;
        return "string" === typeof RX && (this.game.setBooleanType(RX, Boolean(CX)), !0)
      }
      setClient(XX, RX) {
        this.client.setBooleanType(XX, RX)
      }
      clearGame() {
        this.game = new mf.c, this.movesFly = null
      }
      setMovesFly(XX) {
        this.movesFly = XX
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? vf : 0) | (this.client._getTotalBooleanVal() ? Kf : 0)
      }
      write(XX) {
        const RX = this.perms(),
          {
            movesFly: CX
          } = this;
        if (RX === this.ii && null === CX) return !0;
        let fX = GX.Xb.Keep;
        return null !== CX && (fX = CX ? GX.Xb.On : GX.Xb.Off), !(!XX || !(0, GX.Ce)(XX, 0, fX, RX, CX ? 1 : 0)) && (this.ii = RX, this.movesFly = null, !0)
      }
    }
    class lf {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = XX, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: oX.e,
          get y() {
            return RX()
          }
        }
      }
      get hasView() {
        const XX = this.api.apiView,
          RX = GX.v.viewProj;
        return 0 !== RX(XX, 0, 3) || 0 !== RX(XX, 0, 7) || 0 !== RX(XX, 0, 11) || 0 !== RX(XX, 0, 15)
      }
      get cameraPosition() {
        const XX = this.api.apiView,
          {
            eye: RX
          } = this;
        for (let CX = 0; CX < 3; CX++) RX[CX] = GX.v.eye(XX, 0, CX);
        return RX
      }
      get cameraDirection() {
        const XX = this.api.apiView,
          RX = GX.v.viewProj,
          CX = RX(XX, 0, 3),
          fX = RX(XX, 0, 7),
          aX = RX(XX, 0, 11),
          nX = Math.hypot(CX, fX, aX),
          {
            forward: AX
          } = this;
        return nX > 0 && (AX[0] = CX / nX, AX[1] = fX / nX, AX[2] = aX / nX), AX
      }
      get cameraHeading() {
        return GX.v.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return GX.v.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return GX.v.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return GX.v.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(XX) {
        this.clip(XX);
        const {
          clipX: RX,
          clipY: CX,
          clipW: fX
        } = this;
        if (fX > 0) {
          const XX = RX / fX * 50,
            aX = -CX / fX * 50;
          return Math.abs(XX) <= this.screenBandPct.x && Math.abs(aX) <= this.screenBandPct.y ? {
            x: 50 + XX,
            y: 50 + aX
          } : this.clampToBand(XX, aX)
        }
        const aX = this.cameraPosition,
          nX = Math.hypot(XX[0] - aX[0], XX[1] - aX[1], XX[2] - aX[2]),
          AX = this.api.apiView,
          oX = GX.v.viewProj,
          iX = nX > 0 ? RX / nX : 0,
          LX = nX > 0 ? -CX / nX : 0,
          cX = Math.hypot(oX(AX, 0, 1), oX(AX, 0, 5), oX(AX, 0, 9)),
          dX = iX / Math.hypot(oX(AX, 0, 0), oX(AX, 0, 4), oX(AX, 0, 8)),
          hX = LX / cX,
          PX = !(Math.abs(dX) >= .001 || Math.abs(hX) >= .001);
        return this.clampToBand(iX, PX ? -(cX || 1) : LX)
      }
      projectDirectionToScreenPos(XX) {
        if (!this.hasView) return;
        const RX = this.cameraPosition,
          CX = this.along;
        for (let fX = 0; fX < 3; fX++) CX[fX] = RX[fX] + 10 * XX[fX];
        return this.projectWorldPosToScreenPos(CX)
      }
      projectWorldPosToViewport(XX) {
        this.clip(XX);
        const {
          clipX: RX,
          clipY: CX,
          clipW: fX
        } = this;
        return fX > 0 ? {
          x: 50 + RX / fX * 50,
          y: 50 - CX / fX * 50
        } : null
      }
      clip(XX) {
        const RX = this.api.apiView,
          CX = XX[0] - GX.v.origin(RX, 0, 0),
          fX = XX[1] - GX.v.origin(RX, 0, 1),
          aX = XX[2] - GX.v.origin(RX, 0, 2),
          nX = GX.v.viewProj;
        this.clipX = nX(RX, 0, 0) * CX + nX(RX, 0, 4) * fX + nX(RX, 0, 8) * aX + nX(RX, 0, 12), this.clipY = nX(RX, 0, 1) * CX + nX(RX, 0, 5) * fX + nX(RX, 0, 9) * aX + nX(RX, 0, 13), this.clipW = nX(RX, 0, 3) * CX + nX(RX, 0, 7) * fX + nX(RX, 0, 11) * aX + nX(RX, 0, 15)
      }
      clampToBand(XX, RX) {
        return (0, oX.g)(XX, RX, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Yf = CX(5548);
    const Df = new TextEncoder,
      If = new Uint8Array(GX.P * GX.M);
    class wf {
      constructor() {
        this.buttons = [], this.ii = !0
      }
      set(XX) {
        this.buttons = XX, this.ii = !1
      }
      attached() {
        this.ii = 0 === this.buttons.length
      }
      write(XX) {
        if (this.ii) return;
        const RX = new Uint8Array(GX.P),
          CX = new Uint8Array(GX.P);
        let fX = 0,
          aX = 0;
        for (const {
            id: nX,
            keycode: AX
          }
          of this.buttons) {
          if (fX === GX.P) break;
          const {
            read: XX,
            written: oX
          } = Df.encodeInto(nX, If.subarray(aX, aX + GX.M));
          if (XX < nX.length) continue;
          const iX = Yf.l[AX];
          RX[fX] = "number" === typeof iX ? iX : 0, CX[fX] = oX, fX++, aX += oX
        }
        this.ii = (0, GX.re)(XX, 0, fX, RX, CX, If.subarray(0, aX))
      }
    }

    function Hf(XX, RX, CX) {
      const fX = Df.encode(RX);
      return fX.length <= GX.M && function(XX, RX, CX, fX) {
        return (0, aC.c)(), (0, GX.Af)(XX, RX, CX, fX)
      }(XX, 0, CX ? 1 : 0, fX)
    }
    var sf = CX(40874);
    const Of = new TextDecoder,
      gf = new TextEncoder,
      Ef = new Uint8Array(0),
      tf = [0, 0, 0],
      rf = {
        off: GX.Nd.Off,
        key: GX.Nd.Key,
        touch: GX.Nd.Touch
      };
    class Xa {
      constructor(XX) {
        var RX;
        this.options = XX, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new wf, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = JX.p.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new qf, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Wd = XX => {
          if ((0, PX.f)(XX)) throw XX;
          this.onError(XX)
        }, this.api = XX.api, this.tables = XX.tables, this.onError = null !== (RX = XX.onError) && void 0 !== RX ? RX : XX => {
          console.error("Error in client game callback", XX)
        }, this.renderFrame = new lf(this.api, XX.screenBandY), this.live = new Ff(this.api), this.chunks = new cR(this.api.memory, (() => this.api.apiView)), this.items = new UC({
          api: this.api,
          tables: XX.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: XX.beforeOp
        });
        const CX = () => this.stopped() ? null : this.cmd,
          fX = () => this.sessionLive;
        this.entityInfoWatch = new nf({
          cmd: CX,
          onError: this.onError
        }), this.entityInfo = new Af({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: fX
        }), this.particles = new OC({
          cmd: CX,
          isSessionLive: fX,
          onError: this.onError
        }), this.clientApi = new SC({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: XX.tables,
          cmd: CX,
          sendCmd: () => this.sendCmd(),
          isSessionLive: fX,
          beforeWrite: () => {
            var RX;
            if (this.stopped()) return !1;
            const CX = this.generation;
            return !1 !== (null === (RX = XX.beforeWrite) || void 0 === RX ? void 0 : RX.call(XX)) && CX === this.generation
          },
          playerDbId: () => {
            const XX = this.session;
            if (null === XX) throw new Error("No game session has started, so the local player has no DB id");
            return XX.playerDbId
          },
          playSound: XX.playSound,
          preloadSounds: XX.preloadSounds,
          setLocalOptions: XX.setLocalOptions,
          hasPackModel: XX.hasPackModel,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new sX({
          api: this.api,
          reportError: RX => {
            var CX;
            this.Wd(RX), null === (CX = XX.reportCameraFault) || void 0 === CX || CX.call(XX, RX)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: XX.cameraScreen,
          showFacing: XX.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Bf(this.items, this.tables, (() => this.localPlayerAlive()), this.Wd), this.itemSources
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
      clickCodeBlock(XX) {
        const RX = this.sessionLive ? this.sendCmd() : null;
        return null !== RX && (CX = RX, fX = 0, aX = XX[0], nX = XX[1], AX = XX[2], (0, aC.c)(), (0, GX.ve)(CX, fX, aX, nX, AX));
        var CX, fX, aX, nX, AX
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(XX) {
        const RX = this.liveCmd();
        return null === RX ? (this.pendingZoom = XX, !1) : (this.pendingZoom = null, (0, GX.kg)(RX, 0, XX, 1))
      }
      tV(XX) {
        const RX = this.stopped() ? null : this.cmd;
        return null !== RX && (0, GX.dg)(RX, 0, XX ? 1 : 0)
      }
      respawn() {
        const XX = this.sessionLive ? this.sendCmd() : null;
        return null !== XX && (RX = XX, CX = 0, (0, aC.c)(), (0, GX.Nf)(RX, CX));
        var RX, CX
      }
      bindCustomButtonKeys(XX) {
        this.customButtons.set(XX)
      }
      pressCustomButton(XX, RX) {
        const CX = this.sessionLive ? this.sendCmd() : null;
        return null !== CX && Hf(CX, XX, RX)
      }
      padMove(XX, RX, CX, fX, aX, nX) {
        const AX = this.liveCmd();
        return null !== AX && (0, GX.gf)(AX, 0, XX, RX, CX, fX, aX, nX)
      }
      thirdPersonFor(XX) {
        const RX = this.liveCmd();
        return null !== RX && (0, GX.qg)(RX, 0, null !== XX && void 0 !== XX ? XX : 1 / 0)
      }
      send(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fX = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== fX && nC(fX, CX ? hX.ud : 0, XX, (0, KX.i)(RX))
      }
      socketAttached(XX) {
        this.openSocket = XX, this.socketLeftSinceAttach = !1
      }
      socketDetached(XX) {
        this.openSocket === XX && (this.openSocket = 0)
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
      attach(XX) {
        const RX = () => XX.isStopped;
        this.stopped = RX, this.cmd = XX.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const CX = this.api.apiView;
        this.overflowGen = GX.v.eventOverflowGen(CX, 0), this.resyncOwed = 0 !== GX.v.eventOverflowMask(CX, 0), XX.setGameHost(this), XX.setEventWalker((XX => {
          this.api.walk(XX, this, RX)
        }))
      }
      watchPromptPick(XX) {
        this.promptWatch = XX, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Ra(GX.v.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? GX.zc.None : GX.v.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : GX.v.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === XX || XX >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, XX, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(XX) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(XX)
      }
      netEvent(XX) {
        "connection" === XX.type ? XX.phase === hX.G.Activated && XX.conn !== this.activeConn && XX.conn > this.closedThrough ? (this.endSession(), this.activeConn = XX.conn, this.endGameGrants(), this.dropGameCamera()) : XX.phase !== hX.G.Left && XX.phase !== hX.G.Closed || XX.conn !== this.activeConn ? XX.phase === hX.G.Resumed && 0 !== this.activeConn && XX.conn > this.closedThrough && (this.activeConn = XX.conn) : this.closeGame() : XX.conn === this.activeConn && 0 !== XX.conn && (XX.bA === yf.p ? this.gunHit(XX.payload) : XX.bA === of.sc.EditItemCraftingRecipes || XX.bA === yf.S ? this.items.touch() : (this.serverOptions(XX), this.gameMessage(XX)));
        const RX = this.options.onNetEvent;
        RX && this.guard((() => {
          RX(XX)
        }))
      }
      serverOptions(XX) {
        const RX = this.options.serverOptions,
          CX = RX ? this.decoded(Lf, XX) : null;
        if (RX && CX) {
          this.guard((() => {
            RX.applyNewClientOptions(CX)
          }));
          const XX = CX.holdThirdPerson;
          void 0 !== XX && (this.thirdPersonWanted = XX, this.writeOwedThirdPerson())
        }
      }
      gameMessage(XX) {
        let RX = null;
        try {
          RX = function(XX) {
            if ("message" !== XX.type || XX.bA !== of.sc.GameCodeMessage || XX.payloadKind !== hX.fc.Msgpack) return null;
            const RX = (0, KX.e)(XX.payload);
            if (null === RX || "object" !== typeof RX || "string" !== typeof RX.messageType) throw new Error("GameCodeMessage without a messageType");
            return RX
          }(XX)
        } catch (CX) {
          this.sessionLive && this.onError(CX)
        }
        if (RX) {
          const {
            messageType: XX,
            data: CX
          } = RX;
          if ((0, MX.d)(XX)) return void this.guard((() => {
            (0, MX.b)(XX, CX)
          }));
          "freeCamPerms" === XX && this.freeCam.setGame(CX) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (RX => {
            RX.onReceivedMessageFromServer(XX, CX)
          }))
        }
      }
      decoded(XX, RX) {
        try {
          return XX(RX)
        } catch (CX) {
          return this.onError(CX), null
        }
      }
      setClientFreeCameraGrant(XX, RX) {
        this.freeCam.setClient(XX, RX), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(XX) {
        this.freeCam.setMovesFly(XX), this.writeFreeCam()
      }
      setBlockHighlight(XX) {
        this.highlight = XX, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const XX = this.thirdPersonWanted;
        XX !== this.thirdPersonHeld && this.thirdPersonFor(XX ? void 0 : 0) && (this.thirdPersonHeld = XX)
      }
      writeOwedHighlight() {
        const XX = this.liveCmd();
        if (null === XX || !this.highlightOwed) return;
        const RX = this.highlight;
        this.highlightOwed = null === RX ? !(0, GX.Oe)(XX, 0, tf, tf, 0) : !(0, GX.Oe)(XX, 0, RX.pos, RX.normal, 1)
      }
      localPlayerBound(XX) {
        var RX, CX;
        if (0 === this.activeConn || this.sessionLive && XX === this.boundId) return;
        const fX = this.sessionLive;
        let aX, nX, AX, oX;
        this.endSession(), fX && this.restartGameCamera();
        try {
          var iX;
          this.session = null;
          const XX = this.options.sessionInfo(this.activeConn);
          if (this.session = XX, !XX) return;
          aX = XX.gameNameWithVariation, nX = null !== (iX = (0, pX.hc)(aX)) && void 0 !== iX ? iX : void 0, AX = (0, BX.s)(XX.lobbyName), oX = (0, BX.E)(XX.lobbyName)
        } catch (QX) {
          return void this.onError(QX)
        }
        const LX = {
          localPlayerId: String(XX)
        };
        let cX = {},
          dX = [];
        try {
          var hX, PX;
          cX = null !== (hX = null === (PX = this.options.gameFactory((0, pX.jc)(aX))) || void 0 === PX ? void 0 : PX(oX, AX, nX, LX)) && void 0 !== hX ? hX : {}
        } catch (QX) {
          this.Wd(QX)
        }
        try {
          var GX, NX;
          dX = (0, VX.d)(null === (GX = (NX = this.options).defaultPlugins) || void 0 === GX ? void 0 : GX.call(NX, oX, AX, nX, LX), cX.plugins)
        } catch (QX) {
          this.Wd(QX)
        }
        const eX = [cX, ...dX];
        this.owners = eX, this.tickers = eX.filter((XX => void 0 !== XX.Id)), this.renderers = eX.filter((XX => void 0 !== XX.onAfterRender)), this.receivers = eX.filter((XX => void 0 !== XX.onReceivedMessageFromServer)), this.writeAltVeto(eX), this.writeHooks(eX), this.writePublicLobby(oX), this.writeLocalDbId(null !== (RX = null === (CX = this.session) || void 0 === CX ? void 0 : CX.playerDbId) && void 0 !== RX ? RX : null), this.boundId = XX, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(eX, (XX => {
          var RX;
          null === (RX = XX.onCreate) || void 0 === RX || RX.call(XX, this.clientApi)
        }));
        const bX = this.generation;
        setTimeout((() => {
          bX === this.generation && !0 === this.tables.getClientOption("creative") && pf(this.tables)
        }), 0)
      }
      chunkSlot(XX, RX, CX, fX, aX, nX) {
        this.chunks.apply(XX, RX, CX, fX, aX, nX)
      }
      entityAdded(XX) {
        var RX;
        this.entityInfo.stale(XX), null === (RX = this.options.replayEntities) || void 0 === RX || RX.entityAdded(XX)
      }
      entityInfoChanged(XX) {
        var RX;
        this.entityInfo.stale(XX), null === (RX = this.options.replayEntities) || void 0 === RX || RX.entityInfoChanged(XX)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const XX = performance.now();
          this.round(this.tickers, Ca), (0, Tf.e)(performance.now() - XX)
        }
      }
      afterWalk(XX) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const RX = this.options.replayEntities;
        RX && this.guard((() => {
          this.entityInfoWatch.want(af, RX.wantsWatch), RX.flush(this.entityInfoWatch.on)
        }));
        const CX = this.api.apiView,
          fX = GX.v.frameMs(CX, 0);
        kf.k.frame(fX, GX.v.heading(CX, 0), GX.v.pitch(CX, 0), kf.i[XX]);
        const aX = (0, Tf.k)(XX, fX);
        if (null !== aX) {
          const XX = this.renderFrame;
          this.guard((() => {
            (0, hf.c)().turnDamageIndicators(XX.cameraHeading), (0, hf.c)().turnSoundCues(XX.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(aX)
          })), this.round(this.renderers, (RX => {
            RX.onAfterRender(aX, XX)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== aX)
        } catch (AX) {
          this.Wd(AX)
        }
        this.showZoom(), this.items.flush(this.Wd), this.writePromptWatch(), this.writeCustomButtons();
        const nX = this.ticks;
        this.ticks = 0, (0, Tf.h)(nX, XX, aX, this.Wd)
      }
      entityRemoved(XX) {
        this.live.despawned(XX), this.entityInfo.removed(XX)
      }
      ackEventOverflow() {
        const XX = this.api.apiView,
          RX = GX.v.eventOverflowGen(XX, 0),
          CX = RX - this.overflowGen >>> 0;
        if (0 === CX && !this.resyncOwed) return;
        this.overflowGen = RX;
        const fX = GX.v.eventOverflowMask(XX, 0),
          aX = this.cmd;
        0 === fX || null === aX || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, GX.ye)(aX, 0, fX);
        const nX = this.options.onEventOverflow;
        0 !== CX && nX && this.guard((() => {
          nX(fX, CX)
        }))
      }
      gameCall(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        if (XX === GX.hc.Director) try {
          return this.scriptedCamera.call(RX, CX, fX, aX, nX, AX)
        } catch (LX) {
          return this.Wd(LX), GX.qb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return XX === GX.hc.AltVeto ? GX.m.Allow : 0;
        try {
          return this.callGames(XX, RX, CX, fX, aX, nX, AX, oX)
        } catch (LX) {
          throw (0, PX.f)(LX) && (this.fault = LX), LX
        }
      }
      takeFault() {
        const XX = this.fault;
        return this.fault = void 0, XX
      }
      callGames(XX, RX, CX, fX, aX, nX, AX, oX) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: iX
        } = this.options, LX = String(this.boundId);
        switch (XX) {
          case GX.hc.AltVeto:
          case GX.hc.AltAction: {
            const oX = 0 !== AX,
              [cX, dX, hX] = oX ? [RX, CX, fX] : [void 0, void 0, void 0],
              PX = oX ? iX.nameOfId(aX) : "Air",
              NX = Ra(nX);
            if (XX === GX.hc.AltAction) return this.first((XX => {
              var RX;
              return null === (RX = XX.onPlayerAltAction) || void 0 === RX ? void 0 : RX.call(XX, LX, cX, dX, hX, PX, NX)
            })), 0;
            const eX = this.first((XX => {
              var RX;
              return null === (RX = XX.onPlayerAttemptAltAction) || void 0 === RX ? void 0 : RX.call(XX, LX, cX, dX, hX, PX, NX)
            }));
            return "preventAction" === eX ? GX.m.Prevent : "preventPlacement" === eX ? GX.m.PreventPlacement : GX.m.Allow
          }
          case GX.hc.Click: {
            const XX = oX,
              cX = 0 !== (XX & GX.U.Alt),
              dX = 0 !== (XX & GX.U.HasPos),
              hX = dX ? iX.nameOfId(aX) : "Air",
              [PX, NX, eX] = dX ? [RX, CX, fX] : [null, null, null],
              bX = Ra(nX),
              QX = 0 !== (XX & GX.U.Up),
              TX = Ra(AX);
            if (0 === (XX & GX.U.AttackOnly) && this.first((XX => {
                var RX, CX;
                return QX ? null === (RX = XX.onPlayerClickUp) || void 0 === RX ? void 0 : RX.call(XX, LX, cX, PX, NX, eX, hX, bX) : null === (CX = XX.onPlayerClick) || void 0 === CX ? void 0 : CX.call(XX, LX, cX, PX, NX, eX, hX, bX)
              })), !QX && !cX && null !== TX) {
              const XX = this.clientApi.getPositionView(TX),
                RX = XX ? [XX[0], XX[1], XX[2]] : [0, 0, 0];
              this.first((XX => {
                var CX;
                return null === (CX = XX.onPlayerAttackEntity) || void 0 === CX ? void 0 : CX.call(XX, LX, TX, RX)
              }))
            }
            return 0
          }
          case GX.hc.ChangeBlock: {
            const XX = iX.nameOfId(aX),
              AX = iX.nameOfId(nX);
            return this.first((aX => {
              var nX;
              return null === (nX = aX.onPlayerChangeBlock) || void 0 === nX ? void 0 : nX.call(aX, LX, RX, CX, fX, XX, AX)
            })), 0
          }
          case GX.hc.DropItem: {
            const XX = iX.nameOfId(RX);
            return this.first((RX => {
              var aX;
              return null === (aX = RX.onPlayerDropItem) || void 0 === aX ? void 0 : aX.call(RX, LX, XX, CX, fX)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${XX}`)), 0
        }
      }
      changeBlockFail(XX, RX, CX, fX, aX, nX, AX) {
        const oX = aX === GX.Xc ? null : Of.decode(this.api.eventBytes(nX, Math.min(aX, AX)));
        this.failures.push({
          cR: [XX, RX, CX],
          dR: fX,
          hR: oX
        })
      }
      changeBlockFailEnd() {
        const XX = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (RX => {
          var CX;
          null === (CX = RX.onChangeBlockFail) || void 0 === CX || CX.call(RX, XX)
        })), this.ed("blockChangeRefused", null), this.ed("EditBoard", {
          pos: null
        }), this.ed("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(XX, RX, CX, fX, aX, nX) {
        XX === GX.Cc.ChestOpened ? this.items.chestOpened(CX, fX, aX) : XX !== GX.Cc.Synced && XX !== GX.Cc.ChestClosed && XX !== GX.Cc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(XX, RX, CX, fX) {
            switch (XX) {
              case GX.Cc.Synced:
                AX.j.ed("syncedInvenFromServer");
                break;
              case GX.Cc.ChestOpened:
              case GX.Cc.ChestClosed:
                AX.j.ed("chestToggleFromServer", XX === GX.Cc.ChestOpened, !0);
                break;
              case GX.Cc.ChestRefreshed:
                AX.j.ed("chestRefreshedFromServer");
                break;
              case GX.Cc.EnchantingTable:
                AX.j.ed("enchantingTable", {
                  eo: fX,
                  position: CX
                });
                break;
              case GX.Cc.HotbarRequest:
                AX.j.ed("setSelectedInventorySlotI", RX, !0);
                break;
              case GX.Cc.Scrolled:
                AX.j.ed("ScrollInventorySlot", RX);
                break;
              case GX.Cc.NumberKey:
                AX.j.ed("numkeyPressed", RX + 1);
                break;
              case GX.Cc.DropRequested:
                AX.j.ed("DropInvenItem", 0 !== RX);
                break;
              default:
                throw new PX.b(`InventoryEvent of no kind: what ${XX}`)
            }
          }(XX, RX, [CX, fX, aX], nX)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(XX, RX, CX, fX) {
        this.ed("shotPlayer", {
          playerId: String(XX),
          damage: RX,
          wasCrit: 0 !== fX,
          distance: CX
        })
      }
      localHurt(XX, RX) {
        this.ed("closeShopOnDamaged", null), this.guard((() => {
          AX.j.ed("damagedByOtherPlayer", {
            ja: null,
            direction: Number.isNaN(RX) ? null : RX,
            ka: XX
          })
        }))
      }
      attackHit(XX, RX, CX, fX, aX) {
        this.guard((() => {
          AX.j.ed("yourAttackHit", {
            MR: fX,
            screenPos: this.renderFrame.projectDirectionToScreenPos([XX, RX, CX]),
            hitSelf: aX
          })
        }))
      }
      physicsType(XX) {
        this.localPhysicsType = XX, this.ed("PlayerPhysicsTypeUpdate", XX)
      }
      vehicleEffect(XX, RX, CX, fX, aX) {
        this.guard((() => {
          XX === hX.Gd.UPDATE ? (0, FX.j)(RX, {
            icon: CX,
            level: fX,
            displayName: null,
            durationMs: aX
          }) : UX.b.remove(RX)
        }))
      }
      zoomChanged(XX) {
        this.zoom = XX, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.ed("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.ed("showBottomMessage", sf.e)
      }
      showZoom() {
        const XX = this.scriptedCamera.holdsView();
        !this.zoomUnshown || XX && this.zoomHeld || (this.zoomUnshown = !1, this.ed("cameraZoomSet", this.zoom)), this.zoomHeld = XX
      }
      gunHit(XX) {
        this.guard((() => {
          const {
            ja: RX,
            Sa: CX
          } = (0, xf.b)(yf.p, XX);
          AX.j.ed("damagedByOtherPlayer", {
            ja: RX,
            direction: CX
          })
        }))
      }
      uiEvent(XX, RX, CX, fX, aX, nX, AX, oX) {
        this.guard((() => {
          Pf(XX, RX, [CX, fX, aX], nX, this.items, this.options.tables, (() => Of.decode(this.api.eventBytes(AX, oX))))
        }))
      }
      writeAltVeto(XX) {
        const RX = this.cmd;
        if (!RX) return;
        let CX;
        try {
          CX = function(XX, RX) {
            const CX = new Set;
            let fX = !1;
            for (const aX of XX)
              if (aX.onPlayerAttemptAltAction) {
                if (fX = !0, !aX.altVetoBlocks) return {
                  mode: GX.le.All,
                  roots: []
                };
                for (const XX of aX.altVetoBlocks) CX.add(RX.getMetaInfo(XX).rootId)
              } return fX ? CX.size > GX.Oc ? {
              mode: GX.le.All,
              roots: []
            } : {
              mode: GX.le.Filter,
              roots: [...CX]
            } : {
              mode: GX.le.Off,
              roots: []
            }
          }(XX, this.options.tables)
        } catch (aX) {
          this.onError(aX), CX = {
            mode: GX.le.All,
            roots: []
          }
        }
        if (CX.mode === GX.le.Off && !this.vetoSet) return;
        const fX = new Uint8Array(new Uint32Array(CX.roots).buffer);
        (0, GX.Uf)(RX, 0, CX.mode, CX.roots.length, fX) ? this.vetoSet = CX.mode !== GX.le.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(XX) {
        const RX = this.cmd;
        if (!RX) return;
        const CX = function(XX) {
          let RX = 0;
          for (const CX of XX) CX.onPlayerAltAction && (RX |= 1 << GX.hc.AltAction), (CX.onPlayerClick || CX.onPlayerClickUp || CX.onPlayerAttackEntity) && (RX |= 1 << GX.hc.Click), CX.onPlayerChangeBlock && (RX |= 1 << GX.hc.ChangeBlock), CX.onPlayerDropItem && (RX |= 1 << GX.hc.DropItem);
          return RX
        }(XX);
        (0 !== CX || this.hooksSet) && ((0, GX.ag)(RX, 0, CX) ? this.hooksSet = 0 !== CX : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const XX = this.cmd;
        XX && !this.stopped() && this.customButtons.write(XX)
      }
      writePromptWatch() {
        const XX = this.cmd,
          RX = this.promptWatch;
        RX !== this.promptWatchSent && XX && !this.stopped() && (0, GX.yg)(XX, 0, rf[RX]) && (this.promptWatchSent = RX)
      }
      writePublicLobby(XX) {
        const RX = this.cmd;
        RX && XX !== this.writtenPublicLobby && ((0, GX.gg)(RX, 0, XX ? 1 : 0) ? this.writtenPublicLobby = XX : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(XX) {
        const RX = this.cmd;
        RX && ((0, GX.bg)(RX, 0, null === XX ? 0 : 1, null === XX ? Ef : gf.encode(XX)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(XX) {
        const RX = this.generation;
        for (const fX of this.owners) {
          if (RX !== this.generation) break;
          try {
            const RX = XX(fX);
            if (void 0 !== RX) return RX
          } catch (CX) {
            this.Wd(CX)
          }
        }
      }
      ed(XX, RX) {
        this.guard((() => {
          AX.j.ed(XX, RX)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (XX) {
          this.Wd(XX)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (XX) {
          this.Wd(XX)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = JX.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const XX = this.owners;
        let RX;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (fX) {
          RX = fX
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (fX) {
          RX ??= fX
        }
        this.round(XX, fa, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (fX) {
          RX ??= fX
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (fX) {
          RX ??= fX
        }
        const CX = this.options.onSessionEnd;
        if (CX) try {
          CX()
        } catch (fX) {
          this.onError(fX)
        }
        void 0 !== RX && this.Wd(RX)
      }
      round(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fX = this.generation;
        for (const nX of XX) {
          if (fX !== this.generation) break;
          try {
            RX(nX)
          } catch (aX) {
            CX ? this.onError(aX) : this.Wd(aX)
          }
        }
      }
      guard(XX) {
        try {
          XX()
        } catch (RX) {
          this.Wd(RX)
        }
      }
    }

    function Ra(XX) {
      return XX === GX.Zc ? null : String(XX)
    }

    function Ca(XX) {
      XX.Id(hX.zd)
    }

    function fa(XX) {
      var RX;
      null === (RX = XX.onClose) || void 0 === RX || RX.call(XX)
    }

    function aa(XX, RX) {
      XX.watch((() => {
        const CX = function(XX) {
          const RX = [],
            CX = Math.min(uf, XX.length);
          for (let aX = 0; aX < CX; aX++) {
            var fX;
            const CX = null === (fX = XX.slot(aX)) || void 0 === fX ? void 0 : fX.typeObj,
              nX = CX ? (0, Qf.gunTypeOf)(CX.id) : void 0;
            void 0 !== nX && RX.push(zR[nX])
          }
          return RX
        }(XX);
        CX.length > 0 && (RX.preload(CX.flatMap((XX => mR(XX)))), RX.preload(mR(WR)))
      }))
    }
    var na = CX(37849),
      Aa = CX(5599),
      oa = CX(37839),
      ia = CX(37877);

    function La(XX) {
      const RX = (0, na.countDecodesAs)(new Aa.Howl({
          src: [...(0, oa.u)(XX).src],
          pool: 15,
          preload: !1
        }), "sound"),
        CX = RX.load.bind(RX);
      return RX.load = () => (RX._preload = !0, (0, ia.e)(XX), CX()), RX
    }

    function ca(XX, RX, CX) {
      const fX = XX.listener;
      if (fX.positionX) da(fX.positionX, RX, CX, 0), da(fX.positionY, RX, CX, 1), da(fX.positionZ, RX, CX, 2), da(fX.forwardX, RX, CX, 3), da(fX.forwardY, RX, CX, 4), da(fX.forwardZ, RX, CX, 5), da(fX.upX, RX, CX, 6), da(fX.upY, RX, CX, 7), da(fX.upZ, RX, CX, 8);
      else {
        let XX = !1;
        for (let fX = 0; fX < 9; fX++) XX ||= RX[fX] !== CX[fX];
        XX && (fX.setPosition(RX[0], RX[1], RX[2]), fX.setOrientation(RX[3], RX[4], RX[5], RX[6], RX[7], RX[8]), CX.set(RX))
      }
    }

    function da(XX, RX, CX, fX) {
      RX[fX] !== CX[fX] && (XX.value = RX[fX], CX[fX] = RX[fX])
    }
    class ha {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(XX) {
        this.pose.set(XX);
        const RX = Aa.Howler.ctx;
        return !!RX && (RX !== this.watchedCtx && (this.watchedCtx = RX, this.written.fill(Number.NaN), RX.addEventListener("statechange", (() => {
          "running" === RX.state && ca(RX, this.pose, this.written)
        }))), "running" === RX.state && ca(RX, XX, this.written), !0)
      }
    }
    var Pa = CX(38104),
      Ga = CX(40858);
    let Na = null,
      ea = null;

    function ba() {
      return null === Na && (Na = document.createElement("div"), Na.className = "WasmCameraLayer", Na.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(Na)), Na
    }

    function Qa() {
      return ea ??= new Ga.e(new Pa.h(ba)), ea
    }

    function Ta() {
      var XX;
      null === (XX = ea) || void 0 === XX || XX.clear(), ua(null)
    }

    function ua(XX) {
      fX.d.get("scriptedCameraFacing") !== XX && fX.d.set({
        scriptedCameraFacing: XX
      })
    }
    var ja = CX(5786),
      Sa = CX(5745),
      za = CX(40894),
      Wa = CX(43047),
      Za = CX(4511);
    const Ja = Object.entries(GX.fc).reduce(((XX, RX) => {
      let [CX, fX] = RX;
      return XX[fX] = CX, XX
    }), []);

    function pa(XX, RX) {
      var CX;
      return 0 !== ((null !== (CX = XX.itemFlags[RX]) && void 0 !== CX ? CX : 0) & GX.Fc.Stackable)
    }
    const Ba = /^(0|[1-9][0-9]*)$/,
      Va = {
        displayName: (XX, RX) => (0, Qf.displayNameOf)(RX),
        description: (XX, RX) => (0, Qf.descriptionOf)(RX),
        type: (XX, RX) => (0, Qf.itemTypeOf)(RX),
        clipSize: (XX, RX) => (0, Qf.clipSizeOf)(RX),
        armourReduction: (XX, RX) => (0, Qf.armourReductionOf)(RX),
        scopeType: (XX, RX) => (0, Qf.scopeTypeOf)(RX),
        stackable: pa,
        harvestType: (XX, RX) => Ja[XX.blockHarvestTypes[RX]],
        harvestLevel: (XX, RX) => {
          const CX = XX.blockHarvestLevels[RX];
          return CX === GX.Jc ? void 0 : CX
        },
        harvests: (XX, RX) => {
          var CX;
          const fX = null !== (CX = XX.itemHarvests[RX]) && void 0 !== CX ? CX : 0;
          return 0 !== fX ? Ja[fX] : void 0 === (0, Qf.harvestsNullLevelOf)(RX) ? void 0 : null
        },
        level: (XX, RX) => {
          var CX, fX;
          const aX = null !== (CX = XX.itemLevels[RX]) && void 0 !== CX ? CX : GX.Jc;
          return aX !== GX.Jc ? aX : null !== (fX = (0, Qf.harvestsNullLevelOf)(RX)) && void 0 !== fX ? fX : void 0
        }
      };

    function Ma(XX, RX, CX) {
      return Fa(new Uint8Array(Math.floor(XX.length / RX)), XX, RX, CX)
    }

    function Ua(XX, RX, CX) {
      return Fa(new Uint16Array(Math.floor(XX.length / RX)), XX, RX, CX)
    }

    function Fa(XX, RX, CX, fX) {
      const aX = new DataView(RX.buffer, RX.byteOffset, RX.byteLength);
      for (let nX = 0; nX < XX.length; nX++) XX[nX] = fX(aX, nX * CX);
      return XX
    }
    class xa {
      constructor(XX, RX) {
        this.options = RX, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = XX => {
          const RX = this.idOf(XX);
          if (void 0 === RX) throw new Error(`No item is named ${XX}, an item's root`);
          return RX
        };
        const CX = RX => {
            const CX = RX();
            return new Uint8Array(XX.memory().buffer, XX.scratch(), CX).slice()
          },
          fX = (new TextDecoder).decode(CX((() => XX.queries.itemNames()))).split("\n"),
          aX = CX((() => XX.queries.blockProps())),
          nX = CX((() => XX.queries.itemProps()));
        this.props = {
          blockFlags: Ma(aX, GX.G.BYTES, GX.G.flags),
          blockHarvestTypes: Ma(aX, GX.G.BYTES, GX.G.harvestType),
          blockHarvestLevels: Ma(aX, GX.G.BYTES, GX.G.harvestLevel),
          blockAttachedTops: Ua(aX, GX.G.BYTES, GX.G.attachedTop),
          itemFlags: Ma(nX, GX.Ic.BYTES, GX.Ic.flags),
          itemHarvests: Ma(nX, GX.Ic.BYTES, GX.Ic.harvests),
          itemLevels: Ma(nX, GX.Ic.BYTES, GX.Ic.level)
        }, (0, Za.m)(Object.freeze(fX)), (0, Wa.f)()
      }
      idOf(XX) {
        if ("number" === typeof XX) return void 0 === (0, Za.h)(XX) ? void 0 : XX;
        const RX = (0, Za.e)(XX);
        return void 0 === RX && Ba.test(XX) ? void 0 === (0, Za.h)(+XX) ? void 0 : +XX : RX
      }
      getMetaInfo(XX) {
        if (!XX || XX === ja.d) return ja.e;
        const RX = this.idOf(XX);
        if (void 0 === RX) throw new Error(`Item ${XX} not found in registry`);
        return this.metaOf(RX)
      }
      blockRootId(XX) {
        return 0 !== XX && void 0 !== (0, Za.h)(XX) ? this.metaOf(XX).rootId : XX
      }
      metaOf(XX) {
        return this.metas[XX] ??= (0, Sa.k)((0, Za.h)(XX), XX, this.rootIdOf, (0, Qf.rootMetaDescOf)(XX))
      }
      getItemId(XX) {
        if (!XX || XX === ja.d) return 0;
        const RX = this.idOf(XX);
        if (void 0 === RX) throw new Error(`Invalid block name. You sent ${XX}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return RX
      }
      getItemName(XX) {
        if (!XX || XX === ja.d) return ja.d;
        const RX = this.idOf(XX);
        if (void 0 === RX) throw new Error(`Item ${XX} not found in registry`);
        return (0, Za.h)(RX)
      }
      blockNameToBlockId(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (XX === ja.d) return 0;
        let CX = this.idOf(XX);
        if (void 0 === CX || !this.isBlockId(CX)) {
          const RX = XX.indexOf("|"),
            fX = RX > 0 ? (0, Za.e)(XX.slice(0, RX)) : void 0;
          CX = void 0 !== fX && this.isBlockId(fX) && (0, Qf.rootMetaDescOf)(fX) === XX ? fX : void 0
        }
        if (void 0 !== CX) return CX;
        if (!RX) throw new Error(`Invalid block name. You sent ${XX}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(XX) {
        return XX > 0 && XX < this.props.blockFlags.length
      }
      nameOfId(XX) {
        return 0 !== XX && (0, Za.h)(XX) || ja.d
      }
      itemType(XX) {
        const RX = XX ? this.idOf(XX) : void 0;
        if (!RX) return null;
        let CX = this.types.get(RX);
        return void 0 === CX && (CX = Object.freeze({
          id: RX,
          name: (0, Za.h)(RX),
          meta: this.getMetaInfo(RX),
          stackable: pa(this.props, RX),
          type: (0, Qf.itemTypeNameOf)(RX),
          clipSize: (0, Qf.clipSizeOf)(RX),
          scopeType: (0, Qf.scopeTypeOf)(RX),
          showsAimingUi: (0, Qf.showsAimingUi)(RX)
        }), this.types.set(RX, CX)), CX
      }
      getItemStat(XX, RX) {
        if (za.c.has(RX)) {
          const CX = "minChargeStateToUse" === RX ? this.getMetaInfo(XX).rootName : this.getItemName(XX),
            fX = this.options.get((0, za.g)(CX, RX));
          if (null !== fX && void 0 !== fX) return fX
        }
        return this.defaultStat(XX, RX, this.statOf(RX))
      }
      getDisplayName(XX) {
        return this.getItemStat(XX, "displayName")
      }
      getDefaultItemStat(XX, RX) {
        return this.defaultStat(XX, RX, this.statOf(RX))
      }
      statOf(XX) {
        const RX = Va[XX];
        return void 0 === RX && function(XX, RX) {
          throw new Error(`ClientApi.${XX} is not available yet in the wasm client (${RX})`)
        }(`getItemStat("${XX}")`, `a table of the stat: the wasm client answers ${Object.keys(Va).join(", ")}`), RX
      }
      defaultStat(XX, RX, CX) {
        const fX = this.idOf(XX),
          aX = void 0 === fX ? void 0 : CX(this.props, fX);
        return null !== aX && void 0 !== aX || "displayName" !== RX ? aX : this.getItemName(XX)
      }
      getClientOption(XX) {
        return this.options.get(XX)
      }
      getGunStats(XX) {
        return this.getClientOption(`${XX}GunStats`)
      }
      watchClientOption(XX, RX) {
        return this.options.subscribe(XX, RX)
      }
      isSolidBlockId(XX) {
        var RX;
        return 0 !== ((null !== (RX = this.props.blockFlags[XX]) && void 0 !== RX ? RX : 0) & GX.D.Solid)
      }
      isStackableId(XX) {
        return pa(this.props, XX)
      }
      isFluidBlockId(XX) {
        var RX;
        return 0 !== ((null !== (RX = this.props.blockFlags[XX]) && void 0 !== RX ? RX : 0) & GX.D.Fluid)
      }
      canPlaceOverBlockId(XX) {
        var RX;
        return 0 !== ((null !== (RX = this.props.blockFlags[XX]) && void 0 !== RX ? RX : 0) & GX.D.PlaceOver)
      }
      attachedTopOf(XX) {
        var RX;
        return null !== (RX = this.props.blockAttachedTops[XX]) && void 0 !== RX ? RX : 0
      }
      isDroplessBlockId(XX) {
        return (0, Qf.dropsNothing)(XX)
      }
    }

    function ya(XX, RX) {
      const CX = new Map;
      return (fX, aX) => {
        const nX = RX.idOf(fX),
          AX = void 0 === nX ? null : (fX => {
            let aX = CX.get(fX);
            if (void 0 === aX) {
              const nX = XX.queries.salvageRecipe(fX),
                AX = new DataView(XX.memory().buffer, XX.scratch(), nX),
                oX = [];
              for (let XX = 0; XX + GX.Xd.BYTES <= nX; XX += GX.Xd.BYTES) oX.push(Object.freeze({
                item: RX.nameOfId(GX.Xd.item(AX, XX)),
                amt: GX.Xd.amount(AX, XX)
              }));
              aX = 0 === oX.length ? null : Object.freeze(oX), CX.set(fX, aX)
            }
            return aX
          })(nX);
        if (null === AX || void 0 === aX) return AX;
        const oX = aX <= 0 ? 1 : aX;
        return AX.map((XX => {
          let {
            item: RX,
            amt: CX
          } = XX;
          return {
            item: RX,
            amt: CX * oX
          }
        }))
      }
    }
    var ka = CX(42766),
      ma = CX(38419),
      va = CX(38402),
      Ka = CX(38409),
      qa = CX(38018),
      la = CX(42870),
      Ya = CX(54978);
    const Da = -1,
      Ia = new Uint8Array(0),
      wa = new TextEncoder;

    function Ha(XX) {
      if (null === XX) return null;
      const RX = wa.encode(XX);
      return RX.byteLength < hX.Ec ? RX : RX.subarray(0, hX.Ec - 1)
    }
    class sa {
      constructor(XX) {
        this.deps = XX, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Da, this.keyframesSettled = !1, this.reloadFrom = Da
      }
      reloadKeyframes() {
        var XX, RX;
        this.keyframesVersion = Da, this.reloadFrom = null !== (XX = null === (RX = this.view()) || void 0 === RX ? void 0 : RX.version) && void 0 !== XX ? XX : Da
      }
      setPlayback(XX) {
        const RX = 1 === this.deps.core.SnX(XX);
        return RX && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Da, this.reloadFrom = Da), RX
      }
      async open(XX, RX) {
        const CX = await this.deps.replay.open(XX, RX);
        return "opening" === CX && (this.reloadKeyframes(), this.deps.recorder.prefetch()), CX
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(XX)), RX)
      }
      setSpeed(XX) {
        this.deps.replay.setSpeed(XX)
      }
      setCameraMode(XX) {
        this.deps.replay.setCameraMode(Ya.c.indexOf(XX))
      }
      view() {
        var XX;
        const RX = GX.v.replayViewPtr(this.deps.apiView(), 0);
        if (0 === RX) return this.lastView = null, null;
        const CX = new DataView(this.deps.buffer(), RX, GX.Pd.BYTES),
          fX = GX.Pd.version(CX, 0),
          aX = this.lastView;
        if (null !== aX && aX.version === fX) return aX;
        const nX = GX.Pd.markIn(CX, 0),
          AX = {
            version: fX,
            state: GX.Pd.state(CX, 0),
            cameraMode: null !== (XX = Ya.c[GX.Pd.cameraMode(CX, 0)]) && void 0 !== XX ? XX : "recording",
            Id: GX.Pd.Id(CX, 0),
            totalTicks: GX.Pd.totalTicks(CX, 0),
            speed: GX.Pd.speed(CX, 0),
            mark: nX === GX.Od ? null : {
              inTick: nX,
              outTick: GX.Pd.markOut(CX, 0)
            },
            editVersion: GX.Pd.editVersion(CX, 0)
          };
        return this.lastView = AX, AX
      }
      keyframes() {
        const XX = this.view();
        if (null === XX) return [];
        XX.version !== this.reloadFrom && (this.reloadFrom = Da);
        const RX = this.reloadFrom === Da && XX.state !== hX.od.Cropping && XX.state !== hX.od.None,
          CX = RX ? XX.editVersion : XX.version;
        if (CX === this.keyframesVersion && RX === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: fX
        } = this.deps, aX = fX.znX(), nX = fX.ob(), AX = [];
        if (0 !== nX && aX > 0) {
          const XX = new DataView(this.deps.buffer(), nX, aX * hX.oc);
          for (let RX = 0; RX < aX; RX++) {
            const CX = RX * hX.oc,
              fX = RX => XX.getFloat64(CX + RX, !0);
            AX.push({
              Id: XX.getUint32(CX + hX.Ac, !0),
              position: [fX(hX.zc), fX(hX.zc + 8), fX(hX.zc + 16)],
              direction: [fX(hX.rc), fX(hX.rc + 8), fX(hX.rc + 16)],
              easing: [fX(hX.vc), fX(hX.vc + 8), fX(hX.vc + 16), fX(hX.vc + 24)]
            })
          }
        }
        return this.keyframesVersion = CX, this.keyframesSettled = RX, this.lastKeyframes = AX, AX
      }
      addKeyframe() {
        const XX = this.deps.apiView(),
          RX = [GX.v.eye(XX, 0, 0), GX.v.eye(XX, 0, 1), GX.v.eye(XX, 0, 2)];
        return this.deps.replay.addKeyframe(RX, function(XX, RX) {
          const CX = Math.cos(RX);
          return [CX * Math.sin(XX), -Math.sin(RX), CX * Math.cos(XX)]
        }(GX.v.heading(XX, 0), GX.v.pitch(XX, 0)))
      }
      setKeyframe(XX) {
        return this.deps.replay.setKeyframe(XX.Id, Float64Array.from([...XX.position, ...XX.direction, ...XX.easing]))
      }
      moveKeyframe(XX, RX) {
        return this.deps.replay.moveKeyframe(XX, RX)
      }
      deleteKeyframes(XX, RX) {
        return this.deps.replay.deleteKeyframes(XX, RX)
      }
      setMark(XX) {
        var RX, CX;
        return this.deps.replay.setMark(null !== (RX = null === XX || void 0 === XX ? void 0 : XX.inTick) && void 0 !== RX ? RX : -1, null !== (CX = null === XX || void 0 === XX ? void 0 : XX.outTick) && void 0 !== CX ? CX : -1)
      }
      crop(XX, RX) {
        const CX = this.deps.replay.crop(XX, RX);
        return CX && this.reloadKeyframes(), CX
      }
      save(XX) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(XX)
      }
      recorderControl(XX) {
        this.deps.recorder.control(XX)
      }
      recorderPrefs(XX, RX) {
        this.deps.recorder.prefs(XX, RX)
      }
      recorderOption(XX, RX) {
        const CX = this.deps.cmd();
        return null !== CX && (0, GX.If)(CX, 0, XX, null === RX ? Ia : wa.encode(RX))
      }
      recordFlyingText(XX, RX, CX, fX) {
        const aX = this.deps.cmd(),
          nX = Math.max(0, Math.min(4294967295, Math.round(fX)));
        return null !== aX && (0, GX.Ef)(aX, 0, RX, CX, nX, wa.encode(XX))
      }
      recordPlayerKilled(XX, RX, CX, fX) {
        const aX = this.deps.cmd();
        return null !== aX && (0, GX.Mf)(aX, 0, XX, RX, Math.max(0, CX), wa.encode(fX))
      }
      recordKillfeed(XX, RX, CX) {
        var fX, aX;
        const nX = this.deps.cmd(),
          AX = function(XX) {
            const RX = XX.reduce(((XX, RX) => {
                var CX;
                return XX + of.Eb + (null !== (CX = null === RX || void 0 === RX ? void 0 : RX.byteLength) && void 0 !== CX ? CX : 0)
              }), 0),
              CX = new Uint8Array(RX),
              fX = new DataView(CX.buffer);
            let aX = 0;
            for (const AX of XX) {
              var nX;
              fX.setUint16(aX, null !== (nX = null === AX || void 0 === AX ? void 0 : AX.byteLength) && void 0 !== nX ? nX : hX.Ec, !0), aX += of.Eb, null !== AX && (CX.set(AX, aX), aX += AX.byteLength)
            }
            return CX
          }([Ha(XX.name), Ha(XX.colour), Ha(RX.name), Ha(RX.colour), Ha(CX)]);
        return null !== nX && (0, GX.Gf)(nX, 0, null !== (fX = XX.id) && void 0 !== fX ? fX : GX._c, null !== (aX = RX.id) && void 0 !== aX ? aX : GX._c, AX)
      }
      recorderSession(XX, RX) {
        this.deps.recorder.session({
          session: RX,
          lobbyType: XX.lobbyType,
          game: XX.gameNameWithVariation,
          lobby: XX.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.WnX()
      }
      filePartDone(XX, RX) {
        this.deps.recorder.filePartDone(XX, RX)
      }
      fileDone(XX) {
        this.deps.recorder.fileDone(XX)
      }
    }
    const Oa = -2147483648;
    class ga {
      constructor(XX) {
        var RX;
        this.deps = XX, this.state = bf.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (RX = XX.now) && void 0 !== RX ? RX : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var XX, RX, CX;
        return null === (XX = null === (RX = (CX = this.deps).live) || void 0 === RX ? void 0 : RX.call(CX)) || void 0 === XX || XX
      }
      activated(XX) {
        var RX, CX;
        this.live && (this.viewerShown(!0 === (null === (RX = (CX = this.deps).viewerOpen) || void 0 === RX ? void 0 : RX.call(CX))), this.deps.client.recorderSession(XX, (0, Ya.f)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var XX, RX;
        this.live && (this.state.recording || !0 !== (null === (XX = (RX = this.deps).viewerOpen) || void 0 === XX ? void 0 : XX.call(RX))) ? (this.releaseOptions(), this.deps.client.recorderControl(hX.Vc.ToggleRecording)) : this.deps.notify(Ka.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.client.recorderControl(hX.Vc.SaveClip) : this.deps.notify(Ka.b.clippingNotOn)
      }
      viewerShown(XX) {
        this.live && this.deps.client.recorderControl(XX ? hX.Vc.ViewerOpened : hX.Vc.ViewerClosed)
      }
      setPrefs(XX, RX) {
        this.live && (XX && this.releaseOptions(), this.deps.client.recorderPrefs(XX, RX))
      }
      setAllOptions(XX) {
        var RX;
        this.live && (null === (RX = this.heldOptions) || void 0 === RX || RX.clear(), XX.forEach(((XX, RX) => {
          this.sendOption(RX, XX)
        })))
      }
      setOption(XX, RX) {
        this.live && (this.heldOptions ? this.heldOptions.set(XX, RX) : this.sendOption(XX, RX))
      }
      releaseOptions() {
        const XX = this.heldOptions;
        if (XX) {
          this.heldOptions = null;
          for (const [RX, CX] of XX) this.sendOption(RX, CX)
        }
      }
      sendOption(XX, RX) {
        var CX;
        this.deps.client.recorderOption(XX, void 0 === RX || null === RX ? null : null !== (CX = JSON.stringify(RX)) && void 0 !== CX ? CX : null)
      }
      recordFlyingText(XX, RX, CX, fX) {
        this.live && this.deps.client.recordFlyingText(XX, RX, CX, fX)
      }
      recordPlayerKilled(XX, RX, CX, fX) {
        this.live && this.deps.client.recordPlayerKilled(XX, RX, CX, fX)
      }
      recordKillfeed(XX, RX, CX) {
        this.live && this.deps.client.recordKillfeed(XX, RX, CX)
      }
      Id() {
        let XX = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, XX = {
            ...XX,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const RX = Math.floor((this.now() - this.recordingSince) / 1e3);
          RX !== XX.seconds && (XX = {
            ...XX,
            seconds: RX
          })
        }
        this.set(XX)
      }
      onEvent(XX) {
        var RX, CX;
        const {
          notify: fX
        } = this.deps, aX = Ka.b;
        switch (XX.what) {
          case hX.Rc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), fX(aX.recordingStarted);
            break;
          case hX.Rc.RecordingStopped:
            this.stopRecording(), fX(aX.recordingStopped), this.saveState(hX.gd.Recording, "saving");
            break;
          case hX.Rc.RecordingDiscarded:
            this.stopRecording(), fX(aX.recordingDiscarded);
            break;
          case hX.Rc.RecordingTurnedOff:
            this.stopRecording(), fX(aX.recordingTurnedOff);
            break;
          case hX.Rc.LimitReached:
            fX(aX.limitReached);
            break;
          case hX.Rc.ClipSaved:
            this.saveState(hX.gd.Clip, "saving");
            break;
          case hX.Rc.ClipEmpty:
            fX(aX.clipEmpty);
            break;
          case hX.Rc.ClippingNotOn:
            fX(aX.clippingNotOn);
            break;
          case hX.Rc.Disallowed:
            fX(aX.disallowed);
            break;
          case hX.Rc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case hX.Rc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case hX.Rc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case hX.Rc.SaveBusy:
            null === (RX = (CX = this.deps).onSaveState) || void 0 === RX || RX.call(CX, XX.kind, "busy"), fX(aX.saveBusy);
            break;
          case hX.Rc.CloseViewerFirst:
            fX(aX.closeViewerFirst)
        }
      }
      fileReady(XX, RX) {
        this.deps.download(RX), this.saveState(XX, "done"), this.deps.notify(XX === hX.gd.Clip ? Ka.b.clipSaved : Ka.b.recordingSaved)
      }
      failed(XX) {
        this.saveState(XX, "failed"), this.deps.notify(XX === hX.gd.Clip ? Ka.b.clipFailed : Ka.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(bf.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(XX, RX) {
        var CX, fX;
        null === (CX = (fX = this.deps).onSaveState) || void 0 === CX || CX.call(fX, XX, RX)
      }
      set(XX) {
        XX !== this.state && (this.state = XX, this.deps.onState(XX))
      }
    }
    const Ea = new TextDecoder;

    function ta(XX, RX, CX, fX) {
      const aX = [];
      for (let nX = 0; nX < fX; nX++) {
        if (RX + of.Eb > CX) return null;
        const fX = XX.getUint16(RX, !0);
        if (RX += of.Eb, fX !== hX.Ec) {
          if (RX + fX > CX) return null;
          aX.push(Ea.decode(new Uint8Array(XX.buffer, XX.byteOffset + RX, fX))), RX += fX
        } else aX.push(null)
      }
      return RX === CX ? aX : null
    }

    function ra(XX, RX) {
      let CX = new DataView(new ArrayBuffer(0)),
        fX = !0;
      const aX = {
        replayFailed: (RX, CX, fX) => {
          XX.replayFailed({
            reason: RX,
            code: CX,
            version: fX
          })
        },
        replayOption: (RX, aX, nX, AX) => {
          const oX = function(XX, RX, CX, fX) {
            switch (RX) {
              case hX.id.Cleared:
                return 0 === fX ? null : void 0;
              case hX.id.Text:
                return Ea.decode(new Uint8Array(XX.buffer, XX.byteOffset + CX, fX));
              case hX.id.Int:
                return fX === Int32Array.BYTES_PER_ELEMENT ? XX.getInt32(CX, !0) : void 0;
              case hX.id.Double:
                return fX === Float64Array.BYTES_PER_ELEMENT ? XX.getFloat64(CX, !0) : void 0;
              default:
                return
            }
          }(CX, aX, nX, AX);
          void 0 !== oX ? XX.replayOption({
            key: RX,
            value: oX
          }) : fX = !1
        },
        replayUiEvent: (RX, aX, nX, AX, oX, iX) => {
          const LX = function(XX, RX, CX, fX, aX, nX, AX) {
            const oX = nX + AX;
            switch (RX) {
              case hX.md.FlyingText: {
                const AX = ta(XX, nX, oX, 1);
                return null !== AX && null !== AX[0] ? {
                  what: RX,
                  XA: CX,
                  rn: fX,
                  angle: aX,
                  contentJson: AX[0]
                } : null
              }
              case hX.md.PlayerKilled: {
                const fX = ta(XX, nX, oX, 3);
                return fX ? {
                  what: RX,
                  killstreak: CX,
                  dead: fX[0],
                  killer: fX[1],
                  withItem: fX[2]
                } : null
              }
              case hX.md.Killfeed: {
                const CX = ta(XX, nX, oX, 7);
                return CX ? {
                  what: RX,
                  killerId: CX[0],
                  killerName: CX[1],
                  killerColour: CX[2],
                  victimId: CX[3],
                  victimName: CX[4],
                  victimColour: CX[5],
                  withItem: CX[6]
                } : null
              }
              default:
                return null
            }
          }(CX, RX, aX, nX, AX, oX, iX);
          null !== LX ? XX.replayUiEvent(LX) : fX = !1
        },
        replayFilePart: (CX, aX, nX, AX) => {
          const oX = RX();
          nX + AX > oX.byteLength ? fX = !1 : XX.filePart(CX, aX, new Uint8Array(oX, nX, AX).slice())
        },
        replayFileReady: (RX, CX, fX, aX) => {
          XX.fileReady({
            save: RX,
            kind: CX,
            parts: fX,
            bytes: aX
          })
        },
        recorderEvent: (RX, CX, fX) => {
          XX.recorderEvent({
            what: RX,
            kind: CX,
            save: fX
          })
        },
        replayOpened: (RX, fX, aX) => {
          XX.replayOpened(Ea.decode(new Uint8Array(CX.buffer, CX.byteOffset + fX, aX)))
        }
      };
      return (XX, RX, nX, AX) => !(XX < hX.bb.ReplayFailed || XX > hX.bb.RecorderEvent) && (CX = RX, fX = !0, (0, GX.oe)(XX, RX, nX, AX, aX) && fX)
    }

    function Xn(XX) {
      let RX = null;
      const CX = ra(XX, (() => {
        if (null === RX) throw new Error("a recorder event read outside recorderEventReader's call");
        return RX.buffer
      }));
      return (XX, fX) => {
        RX = fX;
        try {
          ! function(XX, RX) {
            const CX = XX.slice(),
              fX = new DataView(CX.buffer);
            for (let aX = 0; aX < CX.byteLength;) {
              if (aX + hX.ab > CX.byteLength) throw new Error(`the recorder module's events end mid-head at ${aX}`);
              const XX = fX.getUint32(aX, !0),
                nX = 65535 & XX,
                AX = XX >>> 16,
                oX = aX + hX.ab;
              if (oX + AX > CX.byteLength || !RX(nX, fX, oX, AX)) throw new Error(`the recorder module wrote a malformed event ${nX} (${AX} bytes) at ${aX}`);
              aX = oX + (0, hX.pe)(AX)
            }
          }(XX, CX)
        } finally {
          RX = null
        }
      }
    }
    class Rn {
      constructor(XX, RX) {
        this.acks = XX, this.handlers = RX, this.parts = new Map
      }
      onPart(XX, RX, CX) {
        let fX = this.parts.get(XX);
        fX || (fX = [], this.parts.set(XX, fX)), fX[RX] = CX, this.acks.filePartDone(XX, RX)
      }
      onReady(XX) {
        var RX;
        const CX = null !== (RX = this.parts.get(XX.save)) && void 0 !== RX ? RX : [];
        this.parts.delete(XX.save);
        const fX = function(XX, RX, CX) {
          if (XX.length !== RX) return null;
          let fX = 0;
          for (let AX = 0; AX < RX; AX++) {
            if (void 0 === XX[AX]) return null;
            fX += XX[AX].byteLength
          }
          if (fX !== CX) return null;
          if (1 === RX) return XX[0];
          const aX = new Uint8Array(CX);
          let nX = 0;
          for (const AX of XX) aX.set(AX, nX), nX += AX.byteLength;
          return aX
        }(CX, XX.parts, XX.bytes);
        this.acks.fileDone(XX.save), null === fX ? this.handlers.fileIncomplete(XX.save, XX.kind) : this.handlers.fileReady(XX.save, XX.kind, fX)
      }
      onDiscarded(XX) {
        this.parts.delete(XX)
      }
    }

    function Cn() {
      return CX.e(73).then((() => CX(64754)))
    }
    class fn {
      constructor(XX) {
        this.deps = XX, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: RX
        } = XX;
        this.recorder = new ga({
          client: RX,
          live: () => {
            var XX;
            return !0 !== (null === (XX = this.viewer) || void 0 === XX ? void 0 : XX.inPlayback)
          },
          viewerOpen: XX.viewerOpen,
          notify: XX.notify,
          download: RX => {
            var CX;
            null === (CX = XX.download) || void 0 === CX || CX.call(XX, RX)
          },
          onState: XX.onRecorderState,
          onSaveState: XX.onSaveState
        }), this.parts = new Rn(RX, {
          fileReady: (XX, RX, CX) => {
            var fX;
            RX === hX.gd.Edited ? null === (fX = this.viewer) || void 0 === fX || fX.saveDone(CX) : this.recorder.fileReady(RX, CX)
          },
          fileIncomplete: (XX, RX) => {
            this.saveFailed(RX)
          }
        });
        const CX = {
          replayFailed: XX => {
            var RX;
            null === (RX = this.viewer) || void 0 === RX || RX.onFailed(XX)
          },
          replayOption: RX => {
            var CX;
            null === (CX = XX.onReplayOption) || void 0 === CX || CX.call(XX, RX)
          },
          replayUiEvent: RX => {
            var CX;
            null === (CX = XX.onReplayUiEvent) || void 0 === CX || CX.call(XX, RX)
          },
          filePart: (XX, RX, CX) => {
            this.parts.onPart(XX, RX, CX)
          },
          fileReady: XX => {
            this.parts.onReady(XX)
          },
          replayOpened: RX => {
            var CX;
            null === (CX = XX.onReplayOpened) || void 0 === CX || CX.call(XX, RX)
          },
          recorderEvent: XX => {
            var RX;
            switch (XX.what) {
              case hX.Rc.FileDiscarded:
                this.parts.onDiscarded(XX.save);
                break;
              case hX.Rc.SaveFailed:
                this.saveFailed(XX.kind);
                break;
              case hX.Rc.SaveBusy:
                if (null !== (RX = this.viewer) && void 0 !== RX && RX.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(XX);
                break;
              default:
                this.recorder.onEvent(XX)
            }
          }
        };
        this.sink = function(XX, RX) {
          return {
            onReplayEvent: ra(XX, RX)
          }
        }(CX, XX.buffer), this.recorderEvents = Xn(CX)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var XX;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (XX = this.deps.loadViewer) && void 0 !== XX ? XX : Cn)().catch((XX => {
          throw this.viewerChunk = null, XX
        })), this.viewerChunk.then((XX => (this.viewer ??= new XX.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var XX, RX;
            null === (XX = (RX = this.deps).onViewerChange) || void 0 === XX || XX.call(RX)
          }
        }), this.viewer))))
      }
      activated(XX) {
        this.recorder.activated(XX)
      }
      afterFrame(XX) {
        try {
          XX > 0 && this.recorder.Id()
        } finally {
          var RX;
          null === (RX = this.viewer) || void 0 === RX || RX.afterFrame()
        }
      }
      end() {
        var XX;
        null === (XX = this.viewer) || void 0 === XX || XX.end()
      }
      saveFailed(XX) {
        var RX;
        XX === hX.gd.Edited ? null === (RX = this.viewer) || void 0 === RX || RX.saveFailed(!1) : this.recorder.failed(XX)
      }
    }
    var an = CX(42601),
      nn = CX(42611),
      An = CX(5542),
      Ln = CX(42950);
    class cn {
      constructor(XX) {
        this.deps = XX, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(XX, RX) {
        if (!this.deps.live() || 0 === XX && 0 === RX) return;
        const CX = (0, qX.r)(0, performance.now()),
          fX = this.deps.dragScale();
        (0, Ln.k)((() => {
          (0, qX.z)(hX.vb.MouseDown, 0, 0, 0, CX), (0, qX.z)(hX.vb.MouseMove, 0, XX * fX, RX * fX, 0), (0, qX.z)(hX.vb.MouseUp, 0, 0, 0, CX)
        }))
      }
      move(XX) {
        var RX, CX;
        this.analogue[0] = null !== (RX = null === XX || void 0 === XX ? void 0 : XX.x) && void 0 !== RX ? RX : 0, this.analogue[1] = null !== (CX = null === XX || void 0 === XX ? void 0 : XX.y) && void 0 !== CX ? CX : 0, this.send()
      }
      holdVertical(XX, RX) {
        const CX = "freeCamUp" === XX ? GX.$b.Up : GX.$b.Down;
        this.keys = RX ? this.keys | CX : this.keys & ~CX, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const XX = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== XX && !(0, GX.Fe)(XX, 0, this.analogue, this.keys)
      }
    }
    var dn = CX(4800),
      hn = CX(823),
      Pn = CX(305),
      Gn = CX(104),
      Nn = CX(35414),
      en = CX(798),
      bn = CX(10063);

    function Qn() {
      const XX = fX.d.get("clientEscMenuOptions"),
        RX = (0, hn.v)(XX);
      return {
        mouse: (0, Gn.isMobile)() ? RX : XX.mouseSensitivity,
        touch: RX,
        fovPercent: XX.cameraFOV
      }
    }

    function Tn() {
      const XX = fX.d.get("clientEscMenuOptions"),
        RX = fX.d.get("isTouchScreen") ? (0, hn.v)(XX) : XX.mouseSensitivity,
        CX = Qn().mouse;
      return CX > 0 ? RX / CX : 1
    }

    function un(XX) {
      const RX = () => {
        XX.setSoundPrefs(fX.d.get("soundVolume"), fX.d.get("soundOnFromAd"))
      };
      let CX = null;
      const aX = () => {
        const {
          showFog: RX,
          enableLighting: aX,
          fogChunkDistance: nX,
          chunkFadeIn: AX
        } = fX.d.get("clientEscMenuOptions"), oX = {
          showFog: RX,
          lighting: aX,
          fogChunks: nX,
          chunkFade: AX,
          cellLight: (0, dn.k)("cellLight") ? (0, dn.k)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        CX && (0, hX.be)(CX) === (0, hX.be)(oX) && CX.fogChunks === nX || (CX = oX, XX.setEnvPrefs(CX))
      };
      let nX = null;
      const oX = () => {
        const RX = function() {
          const XX = fX.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: fX.d.get("areNametagsHidden"),
            crouchToggle: XX.crouchIsToggle,
            bhopDisabled: XX.disableBunnyHopping,
            disableBobbing: XX.disableBobbing,
            ezTowering: XX.ezTowering ? (0, Pn.g)() : null,
            ezBridging: XX.ezBridging,
            showChunkBorders: XX.showChunkBorders,
            touchWalk: !(0, bn.g)(),
            edgeGuard: XX.touchEdgeGuard,
            edgeGuardLong: (0, en.e)(),
            nametagCutDistance: (0, Nn.e)()
          }
        }();
        (0, pX.Me)(nX, RX) || (nX = RX, XX.setUiPrefs(RX))
      };
      let iX = null;
      const LX = () => {
        const RX = Qn();
        (0, pX.Me)(iX, RX) || (iX = RX, XX.setLookPrefs(RX))
      };
      RX(), aX(), oX(), LX();
      const cX = [(0, AX.m)("appManagerUpdated|soundVolume", RX), (0, AX.m)("appManagerUpdated|soundOnFromAd", RX), (0, AX.m)("appManagerUpdated|clientEscMenuOptions", (() => {
        aX(), oX(), LX()
      })), (0, AX.m)(bn.e, oX), (0, AX.m)("appManagerUpdated|enabledDebugFeatures", aX), (0, AX.m)("appManagerUpdated|areNametagsHidden", oX), (0, AX.m)("appManagerUpdated|showDistantNametags", oX)];
      return () => {
        for (const XX of cX) XX()
      }
    }
    var jn = CX(42922),
      Sn = CX(42931);
    var zn = (0, Sn.b)("lend"),
      Wn = (0, Sn.b)("starting"),
      Zn = (0, Sn.b)("generation"),
      Jn = (0, Sn.b)("end");
    class pn {
      constructor(XX) {
        this.deps = XX, Object.defineProperty(this, Jn, {
          value: Bn
        }), Object.defineProperty(this, zn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Wn, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Zn, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, jn.d)(this, zn)[zn] || (0, jn.d)(this, Wn)[Wn]
      }
      async start(XX) {
        if (this.active) return "busy";
        const RX = (0, jn.d)(this, Zn)[Zn];
        (0, jn.d)(this, Wn)[Wn] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, jn.d)(this, Wn)[Wn] = !1
        }
        if (RX !== (0, jn.d)(this, Zn)[Zn]) return "refused";
        const CX = this.deps.beginSave();
        if (!CX) return "refused";
        const fX = Number(BigInt.asUintN(32, XX)),
          aX = Number(BigInt.asUintN(32, XX >> 32n));
        let nX = "refused";
        return this.deps.recorderCall(((XX, RX) => {
          const AX = CX.editState,
            oX = XX.stage(AX.length);
          0 !== oX ? (new Uint8Array(RX.buffer, oX, AX.length).set(AX), XX.ZnX(CX.headLen, fX, aX) && (nX = "sealing")) : nX = "tooLarge"
        }), !0), "sealing" !== nX ? (CX.end(), nX) : ((0, jn.d)(this, zn)[zn] = CX, "sealing")
      }
      beforeRecorderStep() {
        const XX = (0, jn.d)(this, zn)[zn];
        if (!XX) return null;
        let RX = -1,
          CX = 0;
        if (!this.deps.recorderCall((XX => {
            RX = XX.JnX(), RX > 0 && (CX = XX.pnX())
          }))) return (0, jn.d)(this, Jn)[Jn](XX, "stopped");
        if (RX < 0) return (0, jn.d)(this, Jn)[Jn](XX, "read");
        if (0 === RX) return null;
        const fX = XX.head(CX, RX);
        let aX = !1;
        if (fX && this.deps.recorderCall(((XX, CX) => {
            const nX = XX.stage(RX);
            0 !== nX && (new Uint8Array(CX.buffer, nX, RX).set(fX), aX = !0)
          }), !0), aX) return null;
        const nX = XX.givenUp();
        this.deps.recorderCall((XX => {
          XX.BnX()
        }));
        const AX = (0, jn.d)(this, Jn)[Jn](XX, nX ? "givenUp" : "stopped");
        return nX && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), AX
      }
      stop() {
        (0, jn.d)(this, Zn)[Zn]++;
        const XX = (0, jn.d)(this, zn)[zn];
        XX && (this.deps.recorderCall((XX => {
          XX.BnX()
        })), (0, jn.d)(this, Jn)[Jn](XX, "stopped"))
      }
    }

    function Bn(XX, RX) {
      return (0, jn.d)(this, zn)[zn] = null, XX.end(), RX
    }

    function Vn(XX, RX) {
      const CX = new Uint8Array(4),
        fX = new DataView(CX.buffer);
      return fX.setUint8(0, XX ? 1 : 0), fX.setUint16(2, Math.max(0, Math.min(65535, Math.round(RX))), !0), CX
    }

    function Mn(XX, RX) {
      return XX > function(XX) {
        return 16777216 + 314572.8 * Math.max(0, XX)
      }(RX) + 33554432
    }
    let Un = null;

    function Fn(XX) {
      return Un ??= async function(XX) {
        const RX = XX.loadInFlight();
        RX && await RX.catch((() => {}));
        if (XX.trapped()) return "trapped";
        if (XX.busy() || !Mn(XX.memoryBytes(), XX.clipSeconds())) return "Td";
        XX.unload();
        let CX = !1;
        try {
          CX = await XX.load()
        } catch {
          CX = !1
        }
        if (!CX) return XX.trapped() ? "trapped" : XX.vG() ? "vG" : "failed";
        return "recycled"
      }(XX).finally((() => {
        Un = null
      })), Un
    }
    const xn = "Replay recording couldn't load, so try again.",
      yn = "Replay recording stopped working, so reload the page to record replays again.",
      kn = new Set([hX.Vc.ToggleRecording, hX.Vc.SaveClip]);
    var mn = (0, Sn.b)("bindings"),
      vn = (0, Sn.b)("module"),
      Kn = (0, Sn.b)("memory"),
      qn = (0, Sn.b)("trapped"),
      Yn = (0, Sn.b)("vG"),
      Dn = (0, Sn.b)("recycleDue"),
      In = (0, Sn.b)("loading"),
      wn = (0, Sn.b)("generation"),
      Hn = (0, Sn.b)("viewDrawn"),
      sn = (0, Sn.b)("clip"),
      On = (0, Sn.b)("session"),
      gn = (0, Sn.b)("control"),
      En = (0, Sn.b)("deferred"),
      tn = (0, Sn.b)("coreU8"),
      rn = (0, Sn.b)("coreU32"),
      XA = (0, Sn.b)("moduleU8"),
      RA = (0, Sn.b)("edited"),
      CA = (0, Sn.b)("sendSession"),
      fA = (0, Sn.b)("checkNotInEvents"),
      aA = (0, Sn.b)("clipping"),
      nA = (0, Sn.b)("busy"),
      AA = (0, Sn.b)("use"),
      oA = (0, Sn.b)("ensureLoaded"),
      iA = (0, Sn.b)("loadOnce"),
      LA = (0, Sn.b)("recycleAfterStep"),
      cA = (0, Sn.b)("settleRecycle"),
      dA = (0, Sn.b)("load"),
      hA = (0, Sn.b)("attach"),
      PA = (0, Sn.b)("resendHeld"),
      GA = (0, Sn.b)("recycle"),
      NA = (0, Sn.b)("send"),
      eA = (0, Sn.b)("unload"),
      bA = (0, Sn.b)("dropModule"),
      QA = (0, Sn.b)("coreBytes"),
      TA = (0, Sn.b)("coreWords"),
      uA = (0, Sn.b)("moduleBytes"),
      jA = (0, Sn.b)("loadFailed"),
      SA = (0, Sn.b)("call"),
      zA = (0, Sn.b)("guard"),
      WA = (0, Sn.b)("trapOn");
    class ZA {
      constructor(XX) {
        this.deps = XX, Object.defineProperty(this, WA, {
          value: gA
        }), Object.defineProperty(this, zA, {
          value: OA
        }), Object.defineProperty(this, SA, {
          value: sA
        }), Object.defineProperty(this, jA, {
          value: HA
        }), Object.defineProperty(this, uA, {
          value: wA
        }), Object.defineProperty(this, TA, {
          value: IA
        }), Object.defineProperty(this, QA, {
          value: DA
        }), Object.defineProperty(this, bA, {
          value: YA
        }), Object.defineProperty(this, eA, {
          value: lA
        }), Object.defineProperty(this, NA, {
          value: qA
        }), Object.defineProperty(this, GA, {
          value: KA
        }), Object.defineProperty(this, PA, {
          value: vA
        }), Object.defineProperty(this, hA, {
          value: mA
        }), Object.defineProperty(this, dA, {
          value: kA
        }), Object.defineProperty(this, cA, {
          value: yA
        }), Object.defineProperty(this, LA, {
          value: xA
        }), Object.defineProperty(this, iA, {
          value: FA
        }), Object.defineProperty(this, oA, {
          value: UA
        }), Object.defineProperty(this, AA, {
          value: MA
        }), Object.defineProperty(this, nA, {
          value: VA
        }), Object.defineProperty(this, aA, {
          value: BA
        }), Object.defineProperty(this, fA, {
          value: pA
        }), Object.defineProperty(this, CA, {
          value: JA
        }), Object.defineProperty(this, mn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Kn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, qn, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Yn, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Dn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, In, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wn, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Hn, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, sn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, On, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, En, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, XA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, RA, {
          writable: !0,
          value: void 0
        }), (0, jn.d)(this, RA)[RA] = new pn({
          ensureLoaded: () => (0, jn.d)(this, oA)[oA](),
          recorderCall: (XX, RX) => {
            RX && (0, jn.d)(this, fA)[fA]("an edited save's stage");
            const CX = (0, jn.d)(this, SA)[SA](((RX, CX) => (XX(RX, CX), !0)));
            return null !== CX && void 0 !== CX && CX
          },
          beginSave: XX.beginSave,
          givenUp: XX.givenUp
        })
      }
      get active() {
        return null !== (0, jn.d)(this, vn)[vn]
      }
      get trapped() {
        return (0, jn.d)(this, qn)[qn]
      }
      get loading() {
        return null !== (0, jn.d)(this, In)[In]
      }
      prefetch() {
        (0, jn.d)(this, Yn)[Yn] || (0, jn.d)(this, qn)[qn] || (0, jn.d)(this, vn)[vn] || (0, jn.d)(this, In)[In] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, jn.d)(this, Hn)[Hn] = !0, (0, jn.d)(this, aA)[aA]() && (0, jn.d)(this, AA)[AA]()
      }
      prefs(XX, RX) {
        (0, jn.d)(this, sn)[sn] = {
          on: XX,
          seconds: RX
        }, (0, jn.d)(this, NA)[NA](hX.Nc.Prefs, Vn(XX, RX)), XX && (0, jn.d)(this, Hn)[Hn] && (0, jn.d)(this, AA)[AA]()
      }
      control(XX) {
        const RX = function(XX) {
          return new Uint8Array([XX, 0, 0, 0])
        }(XX);
        if (kn.has(XX)) {
          if (!(0, jn.d)(this, qn)[qn]) return (0, jn.d)(this, vn)[vn] ? void(0, jn.d)(this, NA)[NA](hX.Nc.Control, RX) : ((0, jn.d)(this, gn)[gn] = RX, void(0, jn.d)(this, AA)[AA]());
          this.deps.failed(yn)
        } else(0, jn.d)(this, Yn)[Yn] || this.deps.coreCommand(hX.Nc.Control, RX)
      }
      session(XX) {
        (0, jn.d)(this, On)[On] = XX, (0, jn.d)(this, CA)[CA](XX)
      }
      filePartDone(XX, RX) {
        (0, jn.d)(this, NA)[NA](hX.Nc.FilePartDone, function(XX, RX) {
          const CX = new Uint8Array(8),
            fX = new DataView(CX.buffer);
          return fX.setUint32(0, XX, !0), fX.setUint32(4, RX, !0), CX
        }(XX, RX))
      }
      fileDone(XX) {
        return (0, jn.d)(this, NA)[NA](hX.Nc.FileDone, function(XX) {
          const RX = new Uint8Array(4);
          return new DataView(RX.buffer).setUint32(0, XX, !0), RX
        }(XX)), (0, jn.d)(this, LA)[LA]()
      }
      saveEdited(XX) {
        return (0, jn.d)(this, fA)[fA]("saveEdited"), (0, jn.d)(this, RA)[RA].start(XX)
      }
      afterFrame() {
        if (!(0, jn.d)(this, vn)[vn]) return;
        "read" === (0, jn.d)(this, RA)[RA].beforeRecorderStep() && (0, jn.d)(this, LA)[LA]();
        const XX = (0, jn.d)(this, Dn)[Dn];
        (0, jn.d)(this, Dn)[Dn] = null;
        const RX = (0, jn.d)(this, vn)[vn],
          CX = (0, jn.d)(this, Kn)[Kn];
        if (!RX || !CX) return void(null === XX || void 0 === XX || XX.resolve((0, jn.d)(this, qn)[qn] ? "trapped" : "Td"));
        const {
          core: fX
        } = this.deps, aX = fX.UnX(2);
        let nX, AX, oX, iX, LX = 0,
          cX = 0;
        if (0 !== aX) {
          var dX, hX;
          const XX = (0, jn.d)(this, TA)[TA]();
          LX = null !== (dX = XX[aX >>> 2]) && void 0 !== dX ? dX : 0, cX = null !== (hX = XX[1 + (aX >>> 2)]) && void 0 !== hX ? hX : 0
        }
        try {
          if (cX > 0) {
            const XX = RX.feed(cX);
            0 !== XX && (0, jn.d)(this, uA)[uA](CX).set((0, jn.d)(this, QA)[QA]().subarray(LX, LX + cX), XX)
          }
          nX = RX.step(), AX = RX.FnX(), oX = RX.xnX(), iX = RX.ynX()
        } catch (PX) {
          if (!(0, jn.d)(this, WA)[WA](PX)) throw null === XX || void 0 === XX || XX.resolve("Td"), PX;
          return void(null === XX || void 0 === XX || XX.resolve("trapped"))
        }
        if (nX > 0) {
          const XX = fX.knX(2, nX);
          0 !== XX && (0, jn.d)(this, QA)[QA]().set((0, jn.d)(this, uA)[uA](CX).subarray(AX, AX + nX), XX)
        }
        if (oX > 0) {
          (0, jn.d)(this, En)[En] = [];
          try {
            this.deps.events(new Uint8Array(CX.buffer, iX, oX), CX)
          } catch (PX) {
            throw null === XX || void 0 === XX || XX.resolve("Td"), PX
          } finally {
            const XX = (0, jn.d)(this, En)[En];
            (0, jn.d)(this, En)[En] = null;
            for (const [RX, CX] of XX)(0, jn.d)(this, NA)[NA](RX, CX)
          }
        }
        if (!(0, jn.d)(this, aA)[aA]() && !(0, jn.d)(this, nA)[nA]()) return (0, jn.d)(this, eA)[eA](), void(null === XX || void 0 === XX || XX.resolve("Td"));
        null === XX || void 0 === XX || XX.resolve((0, jn.d)(this, GA)[GA]())
      }
      dispose() {
        (0, jn.d)(this, Yn)[Yn] = !0, (0, jn.d)(this, eA)[eA]()
      }
    }

    function JA(XX) {
      (0, jn.d)(this, NA)[NA](hX.Nc.Session, function(XX) {
        const RX = new TextEncoder,
          CX = RX.encode(XX.game).subarray(0, 65535),
          fX = RX.encode(XX.lobby).subarray(0, 65535),
          aX = new Uint8Array(22 + CX.length + 2 + fX.length),
          nX = new DataView(aX.buffer);
        nX.setFloat64(0, XX.unixMs, !0), nX.setBigUint64(8, BigInt.asUintN(64, XX.session), !0), nX.setUint8(16, XX.lobbyType);
        let AX = 20;
        for (const oX of [CX, fX]) nX.setUint16(AX, oX.length, !0), aX.set(oX, AX + 2), AX += 2 + oX.length;
        return aX
      }({
        ...XX,
        unixMs: this.deps.unixNow()
      }))
    }

    function pA(XX) {
      false
    }

    function BA() {
      var XX, RX;
      return null !== (XX = null === (RX = (0, jn.d)(this, sn)[sn]) || void 0 === RX ? void 0 : RX.on) && void 0 !== XX && XX
    }

    function VA() {
      const XX = (0, jn.d)(this, vn)[vn];
      let RX = !0;
      if (XX) try {
        RX = XX.busy()
      } catch (CX) {
        if (!(0, jn.d)(this, WA)[WA](CX)) throw CX
      }
      return RX || (0, jn.d)(this, RA)[RA].active
    }
    async function MA() {
      !(0, jn.d)(this, Yn)[Yn] && this.deps.allowed() ? await (0, jn.d)(this, oA)[oA]() : (0, jn.d)(this, gn)[gn] = null
    }

    function UA() {
      return (0, jn.d)(this, qn)[qn] || (0, jn.d)(this, Yn)[Yn] ? Promise.resolve(!1) : (0, jn.d)(this, vn)[vn] ? Promise.resolve(!0) : ((0, jn.d)(this, In)[In] ??= (0, jn.d)(this, iA)[iA](), (0, jn.d)(this, In)[In])
    }
    async function FA() {
      let XX = !1;
      try {
        return XX = await (0, jn.d)(this, dA)[dA](), XX
      } finally {
        XX || ((0, jn.d)(this, gn)[gn] = null), (0, jn.d)(this, In)[In] = null
      }
    }

    function xA() {
      if (!(0, jn.d)(this, vn)[vn]) return Promise.resolve((0, jn.d)(this, qn)[qn] ? "trapped" : "Td");
      if (!(0, jn.d)(this, Dn)[Dn]) {
        let XX = () => {};
        const RX = new Promise((RX => {
          XX = RX
        }));
        (0, jn.d)(this, Dn)[Dn] = {
          promise: RX,
          resolve: XX
        }
      }
      return (0, jn.d)(this, Dn)[Dn].promise
    }

    function yA(XX) {
      const RX = (0, jn.d)(this, Dn)[Dn];
      (0, jn.d)(this, Dn)[Dn] = null, null === RX || void 0 === RX || RX.resolve(XX)
    }
    async function kA() {
      let XX = (0, jn.d)(this, mn)[mn];
      if (!XX) {
        const RX = (0, jn.d)(this, wn)[wn];
        try {
          XX = await this.deps.load()
        } catch (CX) {
          return RX === (0, jn.d)(this, wn)[wn] && await (0, jn.d)(this, jA)[jA](CX), !1
        }
        if (RX !== (0, jn.d)(this, wn)[wn]) return this.deps.unload(), !1;
        const fX = XX,
          aX = (0, jn.d)(this, zA)[zA]((() => fX.mnX()));
        if (void 0 === aX) return !1;
        const nX = this.deps.core.vnX();
        if (aX !== nX) return await (0, jn.d)(this, jA)[jA](new Error(`recorder port version ${aX}, the core's ${nX}`)), !1;
        (0, jn.d)(this, mn)[mn] = XX
      }
      const RX = XX;
      try {
        if (!(0, jn.d)(this, zA)[zA]((() => ((0, jn.d)(this, vn)[vn] = new RX.KnX, (0, jn.d)(this, Kn)[Kn] = RX.VnX(), !0)))) return !1;
        (0, jn.d)(this, PA)[PA]();
        const XX = (0, jn.d)(this, gn)[gn];
        return (0, jn.d)(this, gn)[gn] = null, XX && (0, jn.d)(this, NA)[NA](hX.Nc.Control, XX), (0, jn.d)(this, hA)[hA]()
      } catch (CX) {
        return (0, jn.d)(this, eA)[eA](), await (0, jn.d)(this, jA)[jA](CX), !1
      }
    }

    function mA() {
      return this.deps.core.qnX(0), 1 === this.deps.core.qnX(1) || ((0, jn.d)(this, eA)[eA](), this.deps.failed(xn), !1)
    }

    function vA() {
      (0, jn.d)(this, sn)[sn] && (0, jn.d)(this, NA)[NA](hX.Nc.Prefs, Vn((0, jn.d)(this, sn)[sn].on, (0, jn.d)(this, sn)[sn].seconds)), (0, jn.d)(this, On)[On] && (0, jn.d)(this, CA)[CA]((0, jn.d)(this, On)[On])
    }

    function KA() {
      return Fn({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var XX, RX;
          return null !== (XX = null === (RX = (0, jn.d)(this, sn)[sn]) || void 0 === RX ? void 0 : RX.seconds) && void 0 !== XX ? XX : 0
        },
        trapped: () => (0, jn.d)(this, qn)[qn],
        busy: () => (0, jn.d)(this, nA)[nA](),
        loadInFlight: () => (0, jn.d)(this, In)[In],
        vG: () => (0, jn.d)(this, Yn)[Yn],
        unload: () => {
          (0, jn.d)(this, eA)[eA]()
        },
        load: () => (0, jn.d)(this, oA)[oA]()
      })
    }

    function qA(XX, RX) {
      (0, jn.d)(this, En)[En] ? (0, jn.d)(this, En)[En].push([XX, RX]): (0, jn.d)(this, SA)[SA](((CX, fX) => {
        const aX = CX.MnX(RX.length);
        0 !== aX && (new Uint8Array(fX.buffer, aX, RX.length).set(RX), CX.command(XX, RX.length))
      }))
    }

    function lA() {
      (0, jn.d)(this, wn)[wn]++, (0, jn.d)(this, cA)[cA]("Td"), (0, jn.d)(this, RA)[RA].stop(), this.deps.core.qnX(0), (0, jn.d)(this, bA)[bA](), (0, jn.d)(this, qn)[qn] || ((0, jn.d)(this, mn)[mn] = null, this.deps.unload())
    }

    function YA() {
      (0, jn.d)(this, SA)[SA]((XX => {
        XX.free()
      })), (0, jn.d)(this, vn)[vn] = null, (0, jn.d)(this, Kn)[Kn] = null, (0, jn.d)(this, XA)[XA] = null
    }

    function DA() {
      var XX;
      const RX = this.deps.coreBuffer();
      return (null === (XX = (0, jn.d)(this, tn)[tn]) || void 0 === XX ? void 0 : XX.buffer) !== RX && ((0, jn.d)(this, tn)[tn] = new Uint8Array(RX)), (0, jn.d)(this, tn)[tn]
    }

    function IA() {
      var XX;
      const RX = this.deps.coreBuffer();
      return (null === (XX = (0, jn.d)(this, rn)[rn]) || void 0 === XX ? void 0 : XX.buffer) !== RX && ((0, jn.d)(this, rn)[rn] = new Uint32Array(RX, 0, RX.byteLength >>> 2)), (0, jn.d)(this, rn)[rn]
    }

    function wA(XX) {
      var RX;
      const CX = XX.buffer;
      return (null === (RX = (0, jn.d)(this, XA)[XA]) || void 0 === RX ? void 0 : RX.buffer) !== CX && ((0, jn.d)(this, XA)[XA] = new Uint8Array(CX)), (0, jn.d)(this, XA)[XA]
    }
    async function HA(XX) {
      await this.deps.staleOr(XX, (() => {
        this.deps.failed(xn)
      }))
    }

    function sA(XX) {
      const RX = (0, jn.d)(this, vn)[vn],
        CX = (0, jn.d)(this, Kn)[Kn];
      if (RX && CX) return (0, jn.d)(this, zA)[zA]((() => XX(RX, CX)))
    }

    function OA(XX) {
      if (!(0, jn.d)(this, qn)[qn]) try {
        return XX()
      } catch (RX) {
        if (!(0, jn.d)(this, WA)[WA](RX)) throw RX;
        return
      }
    }

    function gA(XX) {
      return XX instanceof WebAssembly.RuntimeError && ((0, jn.d)(this, qn)[qn] = !0, (0, jn.d)(this, vn)[vn] = null, (0, jn.d)(this, Kn)[Kn] = null, (0, jn.d)(this, XA)[XA] = null, (0, jn.d)(this, mn)[mn] = null, (0, jn.d)(this, gn)[gn] = null, (0, jn.d)(this, cA)[cA]("trapped"), this.deps.core.qnX(0), (0, jn.d)(this, RA)[RA].stop(), this.deps.crash(this.deps.markTrapped(XX)), this.deps.failed(yn), !0)
    }
    var EA = CX(40259);
    const tA = new Map([
      ["skyblock", () => CX.e(60).then((() => CX(40251)))]
    ]);

    function rA(XX) {
      const RX = tA.get(XX);
      return RX ? RX().then((() => {
        const RX = (0, EA.d)(XX);
        if (!RX) throw new Error(`${XX}'s replay hook module registered no hook`);
        return RX
      })) : null
    }
    class Xo {
      constructor(XX) {
        this.deps = XX, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(XX) {
        if (this.pending.clear(), XX === this.game && null !== this.hook) return void(this.all = !0);
        const RX = ++this.generation;
        this.game = XX, this.hook = null, this.all = !1;
        const CX = this.deps.loadHook(XX);
        null === CX || void 0 === CX || CX.then((XX => {
          RX === this.generation && (this.hook = XX, this.all = !0)
        }), (XX => {
          RX === this.generation && this.deps.onError(XX)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(XX) {
        null === this.hook || this.all || this.pending.set(XX, !0)
      }
      entityInfoChanged(XX) {
        null === this.hook || this.all || this.pending.has(XX) || this.pending.set(XX, !1)
      }
      flush(XX) {
        const {
          hook: RX
        } = this;
        if (null === RX || !XX || !this.all && 0 === this.pending.size) return;
        const CX = this.deps.cmd();
        if (null === CX) return;
        const {
          api: fX
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: XX,
            count: RX
          } = rC(fX, this.ids);
          this.ids = XX;
          for (let CX = 0; CX < RX; CX++) this.pending.set(XX[CX], !0)
        }
        const aX = this.ids = Xf(this.ids, this.pending.size);
        let nX = 0;
        for (const LX of this.pending.keys()) aX[nX++] = LX;
        const AX = [],
          oX = Rf(fX, aX, nX, ((XX, RX) => {
            null !== RX && AX.push({
              serverId: XX,
              info: RX,
              spawned: !0 === this.pending.get(XX)
            })
          }));
        if (oX) {
          this.pending.clear();
          for (const {
              serverId: XX,
              info: fX,
              spawned: aX
            }
            of AX) try {
            RX(fX, {
              setFacingTolerance: RX => {
                null === RX && aX || jC(CX, XX, RX) || this.pending.set(XX, aX)
              }
            })
          } catch (iX) {
            this.deps.onError(iX)
          }
        }
      }
    }
    var Ro = (0, Sn.b)("bindings"),
      Co = (0, Sn.b)("module"),
      fo = (0, Sn.b)("memory"),
      ao = (0, Sn.b)("trapped"),
      no = (0, Sn.b)("generation"),
      Ao = (0, Sn.b)("loading"),
      oo = (0, Sn.b)("lend"),
      io = (0, Sn.b)("givenUp"),
      Lo = (0, Sn.b)("afterSave"),
      co = (0, Sn.b)("opens"),
      ho = (0, Sn.b)("saveAskedAt"),
      Po = (0, Sn.b)("unload"),
      Go = (0, Sn.b)("dropModule"),
      No = (0, Sn.b)("loadFailed"),
      eo = (0, Sn.b)("saveReadsBody"),
      bo = (0, Sn.b)("command"),
      Qo = (0, Sn.b)("call"),
      To = (0, Sn.b)("guard"),
      uo = (0, Sn.b)("trapOn");
    class jo {
      constructor(XX) {
        this.deps = XX, Object.defineProperty(this, uo, {
          value: Vo
        }), Object.defineProperty(this, To, {
          value: Bo
        }), Object.defineProperty(this, Qo, {
          value: po
        }), Object.defineProperty(this, bo, {
          value: Jo
        }), Object.defineProperty(this, eo, {
          get: Zo,
          set: void 0
        }), Object.defineProperty(this, No, {
          value: Wo
        }), Object.defineProperty(this, Go, {
          value: zo
        }), Object.defineProperty(this, Po, {
          value: So
        }), Object.defineProperty(this, Ro, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Co, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fo, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ao, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, no, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Ao, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, oo, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, io, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Lo, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, co, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, ho, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, jn.d)(this, Co)[Co] && null === (0, jn.d)(this, Lo)[Lo]
      }
      async open(XX, RX) {
        if ((0, jn.d)(this, ao)[ao]) return hX.cd.ModuleTrap;
        let CX = (0, jn.d)(this, Ro)[Ro];
        if (!CX) {
          const XX = (0, jn.d)(this, no)[no];
          (0, jn.d)(this, Ao)[Ao]++;
          try {
            CX = await this.deps.load()
          } catch (aX) {
            return (0, jn.d)(this, Ao)[Ao]--, XX !== (0, jn.d)(this, no)[no] ? "stopped" : (0, jn.d)(this, No)[No](aX, RX)
          }
          if ((0, jn.d)(this, Ao)[Ao]--, XX !== (0, jn.d)(this, no)[no]) return (0, jn.d)(this, Ro)[Ro] || 0 !== (0, jn.d)(this, Ao)[Ao] || (0, jn.d)(this, ao)[ao] || this.deps.unload(), "stopped";
          if ((0, jn.d)(this, ao)[ao]) return hX.cd.ModuleTrap;
          const fX = CX.mnX(),
            nX = this.deps.core.vnX();
          if (fX !== nX) return (0, jn.d)(this, No)[No](new Error(`replay port version ${fX}, the core's ${nX}`), RX);
          (0, jn.d)(this, Ro)[Ro] = CX
        }
        if (!(0, jn.d)(this, Co)[Co]) {
          const XX = CX;
          if (!(0, jn.d)(this, To)[To]((() => {
              (0, jn.d)(this, Co)[Co] = new XX.lnX, (0, jn.d)(this, fo)[fo] = XX.YnX()
            }))) return hX.cd.ModuleTrap
        }
        let fX = !1;
        return (0, jn.d)(this, Qo)[Qo](((RX, CX) => {
          null !== (0, jn.d)(this, Lo)[Lo] && RX.step(0, 0);
          const aX = RX.stage(XX.length);
          0 !== aX && (new Uint8Array(CX.buffer, aX, XX.length).set(XX), RX.open(), (0, jn.d)(this, io)[io] = (0, jn.d)(this, oo)[oo], (0, jn.d)(this, Lo)[Lo] = null, (0, jn.d)(this, co)[co]++, fX = !0)
        })) ? fX ? "opening" : hX.cd.TooLarge : hX.cd.ModuleTrap
      }
      beforeFrame(XX) {
        const RX = (0, jn.d)(this, Co)[Co],
          CX = (0, jn.d)(this, fo)[fo];
        if (!RX || !CX || null !== (0, jn.d)(this, Lo)[Lo]) return;
        const {
          core: fX
        } = this.deps, aX = fX.DnX(XX);
        if (aX < 0) return;
        const nX = Math.floor(aX);
        let AX, oX;
        try {
          AX = RX.step(nX, aX - nX), oX = RX.FnX()
        } catch (LX) {
          return void(0, jn.d)(this, uo)[uo](LX)
        }
        const iX = fX.knX(1, AX);
        if (0 === iX) {
          const XX = (0, jn.d)(this, Qo)[Qo]((XX => {
            XX.close()
          }));
          if (!XX) return;
          return (0, jn.d)(this, eo)[eo] ? (0, jn.d)(this, Lo)[Lo] = "drop" : (0, jn.d)(this, Go)[Go](), void fX.InX(hX.cd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), iX, AX).set(new Uint8Array(CX.buffer, oX, AX))
      }
      play() {
        (0, jn.d)(this, bo)[bo]((XX => {
          XX.play()
        }))
      }
      pause() {
        (0, jn.d)(this, bo)[bo]((XX => {
          XX.pause()
        }))
      }
      seek(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, jn.d)(this, bo)[bo]((CX => {
          CX.seek(XX, RX)
        }))
      }
      setMark(XX, RX) {
        return (0, jn.d)(this, bo)[bo]((CX => {
          CX.wnX(XX, RX)
        }))
      }
      addKeyframe(XX, RX) {
        return (0, jn.d)(this, bo)[bo]((CX => {
          CX.HnX(XX[0], XX[1], XX[2], RX[0], RX[1], RX[2])
        }))
      }
      setKeyframe(XX, RX) {
        return (0, jn.d)(this, bo)[bo]((CX => {
          CX.snX(XX, RX)
        }))
      }
      moveKeyframe(XX, RX) {
        return (0, jn.d)(this, bo)[bo]((CX => {
          CX.OnX(XX, RX)
        }))
      }
      deleteKeyframes(XX, RX) {
        return (0, jn.d)(this, bo)[bo]((CX => {
          CX.gnX(XX, RX)
        }))
      }
      crop(XX, RX) {
        return null === (0, jn.d)(this, oo)[oo] && (0, jn.d)(this, bo)[bo]((CX => {
          CX.crop(XX, RX)
        }))
      }
      beginSave() {
        const XX = (0, jn.d)(this, ho)[ho];
        if ((0, jn.d)(this, ho)[ho] = null, null !== XX && XX !== (0, jn.d)(this, co)[co]) return null;
        let RX = 0,
          CX = null;
        if ((0, jn.d)(this, Qo)[Qo](((XX, fX) => {
            RX = XX.save(), 0 !== RX && (CX = new Uint8Array(fX.buffer, XX.EnX(), XX.tnX()).slice())
          })), 0 === RX || !CX) return null;
        const fX = {
          headLen: RX,
          editState: CX,
          givenUp: () => (0, jn.d)(this, io)[io] === fX,
          head: (XX, RX) => {
            if ((0, jn.d)(this, oo)[oo] !== fX || !(0, jn.d)(this, eo)[eo]) return null;
            let CX = null;
            return (0, jn.d)(this, Qo)[Qo](((fX, aX) => {
              const nX = fX.rnX();
              0 !== nX && XX >= 0 && RX >= 0 && XX + RX <= nX && (CX = new Uint8Array(aX.buffer, fX.XAX() + XX, RX))
            })), CX
          },
          end: () => {
            if ((0, jn.d)(this, oo)[oo] !== fX) return;
            (0, jn.d)(this, oo)[oo] = null, (0, jn.d)(this, io)[io] = null, (0, jn.d)(this, Qo)[Qo]((XX => {
              XX.RAX()
            }));
            const XX = (0, jn.d)(this, Lo)[Lo];
            (0, jn.d)(this, Lo)[Lo] = null, "unload" === XX ? (0, jn.d)(this, Po)[Po]() : "drop" === XX && (0, jn.d)(this, Go)[Go]()
          }
        };
        return (0, jn.d)(this, oo)[oo] = fX, fX
      }
      askSave() {
        (0, jn.d)(this, ho)[ho] = (0, jn.d)(this, co)[co]
      }
      setSpeed(XX) {
        (0, jn.d)(this, bo)[bo]((RX => {
          RX.CAX(XX)
        }))
      }
      setCameraMode(XX) {
        (0, jn.d)(this, bo)[bo]((RX => {
          RX.fAX(XX)
        }))
      }
      close() {
        (0, jn.d)(this, bo)[bo]((XX => {
          XX.close()
        }))
      }
      stop() {
        (0, jn.d)(this, no)[no]++, (0, jn.d)(this, eo)[eo] && ((0, jn.d)(this, Qo)[Qo]((XX => {
          XX.close()
        })), (0, jn.d)(this, Co)[Co]) ? (0, jn.d)(this, Lo)[Lo] = "unload" : (0, jn.d)(this, Po)[Po]()
      }
    }

    function So() {
      (0, jn.d)(this, Go)[Go](), (0, jn.d)(this, ao)[ao] || ((0, jn.d)(this, Ro)[Ro] = null, this.deps.unload())
    }

    function zo() {
      (0, jn.d)(this, Qo)[Qo]((XX => {
        XX.free()
      })), (0, jn.d)(this, Co)[Co] = null, (0, jn.d)(this, fo)[fo] = null
    }
    async function Wo(XX, RX) {
      return await this.deps.staleOr(XX, (() => {}), {
        beforeReload: RX
      }) ? "reloading" : hX.cd.ModuleLoad
    }

    function Zo() {
      return null !== (0, jn.d)(this, oo)[oo] && (0, jn.d)(this, io)[io] !== (0, jn.d)(this, oo)[oo]
    }

    function Jo(XX) {
      return null === (0, jn.d)(this, Lo)[Lo] && (0, jn.d)(this, Qo)[Qo](XX)
    }

    function po(XX) {
      const RX = (0, jn.d)(this, Co)[Co],
        CX = (0, jn.d)(this, fo)[fo];
      return !(!RX || !CX) && (0, jn.d)(this, To)[To]((() => {
        XX(RX, CX)
      }))
    }

    function Bo(XX) {
      if ((0, jn.d)(this, ao)[ao]) return !1;
      try {
        return XX(), !0
      } catch (RX) {
        return (0, jn.d)(this, uo)[uo](RX), !1
      }
    }

    function Vo(XX) {
      if (!(XX instanceof WebAssembly.RuntimeError)) throw XX;
      (0, jn.d)(this, ao)[ao] = !0, (0, jn.d)(this, Co)[Co] = null, (0, jn.d)(this, fo)[fo] = null, (0, jn.d)(this, Ro)[Ro] = null, this.deps.crash(this.deps.markTrapped(XX)), this.deps.core.InX(hX.cd.ModuleTrap)
    }
    var Mo = CX(7406),
      Uo = CX(43036);
    const Fo = "[bloxd-wasm-client]";
    const xo = String(Oa);

    function yo(XX) {
      return null === XX || XX === xo ? void 0 : XX
    }

    function ko(XX) {
      var RX, CX, fX, aX, nX, oX, iX;
      switch (XX.what) {
        case hX.md.FlyingText: {
          let RX;
          try {
            RX = JSON.parse(XX.contentJson)
          } catch (LX) {
            return void console.warn(`${Fo} a replay's flying text isn't JSON`, LX)
          }
          AX.j.ed("forceFlyingMiddleMessage", {
            content: RX,
            rn: XX.rn,
            angle: XX.angle,
            XA: XX.XA
          });
          break
        }
        case hX.md.PlayerKilled:
          (0, Uo.f)({
            kind: "killed",
            body: {
              deadEId: null !== (RX = yo(XX.dead)) && void 0 !== RX ? RX : "",
              killerEId: yo(XX.killer),
              withItem: null !== (CX = XX.withItem) && void 0 !== CX ? CX : "",
              killstreak: XX.killstreak
            }
          });
          break;
        case hX.md.Killfeed:
          (0, Uo.f)({
            kind: "custom",
            body: {
              killer: {
                eId: yo(XX.killerId),
                name: null !== (fX = XX.killerName) && void 0 !== fX ? fX : void 0,
                colour: null !== (aX = XX.killerColour) && void 0 !== aX ? aX : void 0
              },
              victim: {
                eId: yo(XX.victimId),
                name: null !== (nX = XX.victimName) && void 0 !== nX ? nX : void 0,
                colour: null !== (oX = XX.victimColour) && void 0 !== oX ? oX : void 0
              },
              withItem: null !== (iX = XX.withItem) && void 0 !== iX ? iX : ""
            }
          })
      }
    }
    const mo = "[bloxd-wasm-client]";

    function vo(XX) {
      if (void 0 === XX || null === XX || "" === XX) return null;
      const RX = Number(XX);
      return Number.isInteger(RX) && RX > Oa && RX <= 2147483647 ? RX : null
    }

    function Ko(XX) {
      return {
        id: vo(XX.eId),
        name: "string" === typeof XX.name ? XX.name : null,
        colour: "string" === typeof XX.colour ? XX.colour : null
      }
    }

    function qo(XX) {
      const RX = (0, nn.n)(of.sc.PlayerKilled, (RX => {
          var CX, fX;
          const aX = (0, an.i)(RX);
          if (!(0, an.b)(aX)) return;
          const {
            deadEId: nX,
            killerEId: AX,
            withItem: oX,
            killstreak: iX
          } = aX;
          XX.recordPlayerKilled(null !== (CX = vo(nX)) && void 0 !== CX ? CX : Oa, null !== (fX = vo(AX)) && void 0 !== fX ? fX : Oa, "number" === typeof iX ? iX : 0, "string" === typeof oX ? oX : "")
        })),
        CX = (0, nn.n)(of.sc.CustomKillfeed, (RX => {
          const CX = (0, an.i)(RX);
          if (!(0, an.b)(CX) || !(0, an.b)(CX.killer) || !(0, an.b)(CX.victim)) return;
          const {
            killer: fX,
            victim: aX,
            withItem: nX
          } = CX;
          XX.recordKillfeed(Ko(fX), Ko(aX), "string" === typeof nX ? nX : null)
        }));
      return () => {
        RX(), CX()
      }
    }

    function Yo(XX) {
      let RX = null;
      const CX = () => {
        const {
          enableClipping: CX,
          clipDurationSeconds: aX
        } = fX.d.get("clientEscMenuOptions"), nX = `${CX}:${aX}`;
        nX !== RX && (RX = nX, XX.recorder.setPrefs(CX, aX))
      };
      return CX(), (0, AX.m)("appManagerUpdated|clientEscMenuOptions", CX)
    }
    const Do = "replayModule",
      Io = "recorderModule";

    function wo(XX, RX, CX) {
      return function() {
        return XX.isStopped ? CX : RX(...arguments)
      }
    }
    const Ho = {
      open: () => Promise.reject(new Error(Ka.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function so() {
      return CX.e(77).then((() => CX(64990)))
    }

    function Oo(XX) {
      (0, Ka.e)({
        text: XX,
        type: "Error"
      })
    }
    class go {
      constructor(XX) {
        this.deps = XX, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: RX,
          api: fX,
          core: aX
        } = XX, nX = () => XX.memory().buffer, AX = () => RX.isStopped ? null : RX.rings.cmd, oX = wo(RX, ((XX, RX) => aX.knX(XX, RX)), 0), iX = () => aX.vnX();
        let LX = null;
        this.replay = new jo({
          core: {
            DnX: wo(RX, (XX => aX.DnX(XX)), -1),
            knX: oX,
            vnX: iX,
            InX: wo(RX, (XX => {
              aX.InX(XX)
            }), void 0)
          },
          coreBuffer: nX,
          load: async () => (LX = await CX.e(78).then((() => CX(65001))), LX.loadReplayModule()),
          unload: () => {
            var XX;
            null === (XX = LX) || void 0 === XX || XX.unloadReplayModule()
          },
          markTrapped: XX => LX ? LX.markReplayTrapped(XX) : new Error(String(XX)),
          staleOr: (RX, CX, fX) => XX.staleOr(Do, RX, CX, fX),
          crash: RX => {
            XX.reportFault(Do, RX)
          }
        });
        let cX = null;
        this.recorder = new ZA({
          core: {
            qnX: wo(RX, (XX => aX.qnX(XX)), 0),
            UnX: wo(RX, (XX => aX.UnX(XX)), 0),
            knX: oX,
            vnX: iX
          },
          coreCommand: (XX, RX) => {
            var CX, fX;
            return null !== (CX = null === (fX = AX()) || void 0 === fX ? void 0 : fX.writeCmd(XX, 0, RX)) && void 0 !== CX && CX
          },
          coreBuffer: nX,
          load: async () => (cX = await so(), cX.loadRecorderModule()),
          prefetch: () => {
            so().then((XX => XX.prefetchRecorderModule())).catch((XX => {
              console.warn(`${mo} the recorder module didn't prefetch, so a save loads it:`, XX)
            }))
          },
          unload: () => {
            var XX;
            null === (XX = cX) || void 0 === XX || XX.unloadRecorderModule()
          },
          markTrapped: XX => cX ? cX.markRecorderTrapped(XX) : new Error(String(XX)),
          memoryBytes: () => {
            var XX, RX;
            return null !== (XX = null === (RX = cX) || void 0 === RX ? void 0 : RX.recorderMemoryBytes()) && void 0 !== XX ? XX : 0
          },
          staleOr: (RX, CX) => XX.staleOr(Io, RX, CX),
          crash: RX => {
            XX.reportFault(Io, RX)
          },
          allowed: () => !0 === XX.options.get("canRecordReplays"),
          failed: XX => {
            this.runtime.recorder.stopped(), Oo(XX)
          },
          events: (XX, RX) => {
            this.runtime.recorderEvents(XX, RX)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: Oo,
          unixNow: () => Date.now()
        });
        const dX = new sa({
          core: {
            SnX: wo(RX, (XX => aX.SnX(XX)), 0),
            WnX: wo(RX, (() => {
              aX.WnX()
            }), void 0),
            ob: wo(RX, (() => aX.ob()), 0),
            znX: wo(RX, (() => aX.znX()), 0)
          },
          buffer: nX,
          apiView: () => fX.apiView,
          cmd: AX,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new Xo({
          api: fX,
          cmd: AX,
          loadHook: rA,
          onError: XX => {
            console.warn(`${mo} the recorded game's replay hooks:`, XX)
          }
        });
        const hX = new fn({
          client: dX,
          buffer: nX,
          setHoldDraws: XX => {
            RX.setHoldDraws(XX)
          },
          notify: Ka.e,
          onRecorderState: () => {
            var XX;
            null === (XX = (0, la.h)()) || void 0 === XX || XX.recorderChanged()
          },
          onViewerChange: () => {
            var XX;
            null === (XX = (0, la.h)()) || void 0 === XX || XX.viewerChanged()
          },
          onReplayOption: RX => {
            ! function(XX, RX) {
              var CX, fX;
              const aX = of.Bb[RX.key];
              if (void 0 === aX) return;
              let nX = null !== (CX = RX.value) && void 0 !== CX ? CX : JSON.parse(JSON.stringify(null !== (fX = Mo.d[aX]) && void 0 !== fX ? fX : null));
              if (null !== RX.value && RX.key < of.$b.Environment && "string" === typeof nX) try {
                nX = JSON.parse(nX)
              } catch (AX) {
                return void console.warn(`${Fo} a replay's ${aX} isn't JSON`, AX)
              }
              XX.applyNewClientOptions({
                [aX]: nX
              })
            }(XX.options, RX)
          },
          onReplayUiEvent: ko,
          onReplayOpened: RX => {
            this.entityHooks.opened((0, pX.jc)(RX)), XX.replayShaderPack(RX)
          },
          meshPending: () => {
            var XX, CX;
            return null !== (XX = null === (CX = RX.lastHeader) || void 0 === CX ? void 0 : CX.renderPending) && void 0 !== XX ? XX : 0
          },
          viewerOpen: qa.d,
          download: XX => {
            (0, ma.g)(XX)
          }
        });
        this.runtime = hX, fX.replay = hX.sink, (0, la.r)(hX);
        const PX = new cn({
          live: () => {
            var XX;
            return !RX.isStopped && !0 === (null === (XX = hX.currentViewer) || void 0 === XX ? void 0 : XX.inPlayback)
          },
          cmd: AX,
          dragScale: Tn
        });
        this.freecam = PX, (0, la.p)(PX), this.recordedOptions = function(XX, RX) {
          const CX = of.Bb,
            fX = CX.map(((CX, fX) => RX.subscribe(CX, (RX => {
              XX.setOption(fX, RX)
            }))));
          return {
            sendAll() {
              XX.setAllOptions(CX.map((XX => RX.get(XX))))
            },
            stop() {
              for (const XX of fX) XX()
            }
          }
        }(hX.recorder, XX.options), this.stops = [(0, Tf.l)((XX => {
          PX.flush();
          try {
            this.replay.beforeFrame(XX)
          } catch (RX) {
            this.deps.reportFault("replayFrame", RX)
          }
        })), (0, Tf.x)(((XX, RX) => {
          try {
            this.recorder.afterFrame(), RX && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (CX) {
            this.deps.reportFault("recorderFrame", CX)
          }
          try {
            hX.afterFrame(XX)
          } catch (CX) {
            this.deps.reportFault("replayRuntime", CX)
          }
        })), Yo(hX), () => {
          this.recordedOptions.stop()
        }, qo(hX.recorder), (0, An.k)((XX => {
          let {
            action: RX,
            down: CX
          } = XX;
          var fX;
          CX && (null === (fX = (0, la.h)()) || void 0 === fX || fX.keyDown(RX))
        }))];
        const GX = () => {
          const XX = hX.currentViewer;
          return !0 === (null === XX || void 0 === XX ? void 0 : XX.isOpen) ? XX : null
        };
        (0, va.f)({
          open: (XX, RX) => this.open(XX, RX),
          replayKey: () => {
            var XX, RX;
            return null !== (XX = null === (RX = GX()) || void 0 === RX ? void 0 : RX.id) && void 0 !== XX ? XX : null
          },
          saveRefusal: () => {
            var XX, RX;
            return null !== (XX = null === (RX = GX()) || void 0 === RX ? void 0 : RX.saveRefusal) && void 0 !== XX ? XX : null
          },
          encode: () => {
            var XX, RX;
            return null !== (XX = null === (RX = GX()) || void 0 === RX ? void 0 : RX.save()) && void 0 !== XX ? XX : Promise.resolve(null)
          },
          fileHandle: () => {
            var XX, RX;
            return null !== (XX = null === (RX = hX.currentViewer) || void 0 === RX ? void 0 : RX.fileHandle) && void 0 !== XX ? XX : null
          },
          markSaved: (XX, RX) => {
            var CX;
            null === (CX = hX.currentViewer) || void 0 === CX || CX.markSaved(XX, RX)
          }
        })
      }
      netEvent(XX) {
        if ("connection" === XX.type)
          if (XX.phase === hX.G.Activated) {
            this.activeConn = XX.conn;
            const RX = this.deps.sessionInfo(XX.conn);
            null !== RX && (this.runtime.activated({
              lobbyType: (0, BX.s)(RX.lobbyName),
              gameNameWithVariation: RX.gameNameWithVariation,
              lobbyName: RX.lobbyName
            }), this.recordedOptions.sendAll())
          } else XX.phase !== hX.G.Left && XX.phase !== hX.G.Closed || XX.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const XX of this.stops) XX();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, la.l)() === this.runtime && (0, la.r)(null), (0, la.j)() === this.freecam && (0, la.p)(null), (0, va.f)(Ho), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(XX, RX) {
        const {
          running: CX
        } = this.deps;
        if (CX.isStopped) throw new Error(Ka.b.coreStopped.text);
        if (XX.byteLength > 67108864) throw new Error(Ka.b.cantOpen.text);
        let fX;
        try {
          fX = await async function(XX) {
            const RX = await XX.loadViewer();
            return RX.inPlayback || (0, Tf.D)().leaveGame(null), RX
          }(this.runtime)
        } catch (aX) {
          throw console.warn(`${mo} the replay viewer didn't load`, aX), new Error(Ka.b.viewerLoadFailed.text)
        }
        if (CX.isStopped) throw new Error(Ka.b.coreStopped.text);
        await fX.open(XX, RX)
      }
    }
    var Eo = CX(2165);

    function to(XX, RX) {
      const {
        aux: CX,
        payload: fX
      } = function(XX) {
        return {
          aux: XX.reset ? hX.ac.ResetFirst : 0,
          payload: Xi(XX.changes)
        }
      }(RX);
      XX.queueOptions(CX, fX) && (RX.reset && Eo.d.reset(), Eo.d.apply(RX.changes))
    }
    const ro = new TextEncoder;

    function Xi(XX) {
      const RX = new Ri;
      return fi(RX, XX), RX.bytes()
    }
    class Ri {
      constructor() {
        this.buf = new Uint8Array(256), this.view = new DataView(this.buf.buffer), this.len = 0
      }
      room(XX) {
        if (this.len + XX <= this.buf.length) return;
        const RX = new Uint8Array(Math.max(2 * this.buf.length, this.len + XX));
        RX.set(this.buf.subarray(0, this.len)), this.buf = RX, this.view = new DataView(RX.buffer)
      }
      u8(XX) {
        this.room(1), this.buf[this.len++] = XX
      }
      tagged(XX, RX, CX) {
        this.room(1 + RX), this.buf[this.len++] = XX, 1 === RX ? this.view.setUint8(this.len, CX) : 2 === RX ? this.view.setUint16(this.len, CX) : this.view.setUint32(this.len, CX), this.len += RX
      }
      signed(XX, RX, CX) {
        this.room(1 + RX), this.buf[this.len++] = XX, 1 === RX ? this.view.setInt8(this.len, CX) : 2 === RX ? this.view.setInt16(this.len, CX) : this.view.setInt32(this.len, CX), this.len += RX
      }
      f64(XX) {
        this.room(9), this.buf[this.len++] = 203, this.view.setFloat64(this.len, XX), this.len += 8
      }
      raw(XX) {
        this.room(XX.length), this.buf.set(XX, this.len), this.len += XX.length
      }
      bytes() {
        return this.buf.slice(0, this.len)
      }
    }

    function Ci(XX, RX, CX, fX, aX, nX, AX) {
      RX < fX ? XX.u8(CX | RX) : null !== aX && RX < 256 ? XX.tagged(aX, 1, RX) : RX < 65536 ? XX.tagged(nX, 2, RX) : XX.tagged(AX, 4, RX)
    }

    function fi(XX, RX) {
      switch (typeof RX) {
        case "undefined":
          return void XX.raw(ai);
        case "boolean":
          return void XX.u8(RX ? 195 : 194);
        case "number":
          return void
          function(XX, RX) {
            RX >>> 0 === RX ? RX < 128 ? XX.u8(RX) : RX < 256 ? XX.tagged(204, 1, RX) : RX < 65536 ? XX.tagged(205, 2, RX) : XX.tagged(206, 4, RX) : (RX | 0) === RX ? RX >= -32 ? XX.u8(255 & RX) : RX >= -128 ? XX.signed(208, 1, RX) : RX >= -32768 ? XX.signed(209, 2, RX) : XX.signed(210, 4, RX) : XX.f64(RX)
          }(XX, RX);
        case "string": {
          const CX = ro.encode(RX);
          return Ci(XX, CX.length, 160, 32, 217, 218, 219), void XX.raw(CX)
        }
        case "object":
          break;
        default:
          return void XX.u8(192)
      }
      if (null === RX) XX.u8(192);
      else if (Array.isArray(RX)) {
        Ci(XX, RX.length, 144, 16, null, 220, 221);
        for (const CX of RX) fi(XX, CX)
      } else if (RX instanceof Uint8Array) Ci(XX, RX.length, 0, 0, 196, 197, 198), XX.raw(RX);
      else {
        const CX = Object.keys(RX);
        Ci(XX, CX.length, 128, 0, null, 222, 223);
        for (const fX of CX) fi(XX, fX), fi(XX, RX[fX])
      }
    }
    const ai = new Uint8Array([212, 0, 0]);
    var ni = CX(37628),
      Ai = CX(37726),
      oi = CX(42974),
      ii = CX(43001),
      Li = CX(2480);
    const ci = [1e3, 3e3, 9e3];
    class di {
      constructor(XX) {
        this.host = XX, this.sets = new Map, this.table = [], this.generation = 0, this.vG = !1
      }
      onEvent(XX) {
        const RX = function(XX) {
          if (XX.byteLength !== hX.wd) return null;
          const RX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength);
          return {
            want: RX.getUint16(0, !0),
            release: RX.getUint16(2, !0)
          }
        }(XX);
        RX && !this.vG && (RX.release !== hX.xd && this.release(RX.release), RX.want !== hX.xd && this.want(RX.want))
      }
      reset(XX) {
        if (!this.vG) {
          for (const [XX, RX] of this.sets) "ready" === RX.state && this.releaseAll(RX.distinct), this.sets.delete(XX);
          this.table = XX, this.generation++
        }
      }
      dispose() {
        if (this.vG) return;
        this.vG = !0, this.generation++, this.table = [];
        const XX = [...this.sets.values()];
        this.sets.clear();
        let RX = null;
        for (const fX of XX)
          for (const XX of "ready" === fX.state ? fX.distinct : []) try {
            this.host.OfX(XX)
          } catch (CX) {
            RX ??= {
              error: CX
            }
          }
        if (RX) throw RX.error
      }
      isReady(XX) {
        var RX;
        return "ready" === (null === (RX = this.sets.get(XX)) || void 0 === RX ? void 0 : RX.state)
      }
      want(XX) {
        const RX = this.sets.get(XX);
        if ("loading" === (null === RX || void 0 === RX ? void 0 : RX.state)) return RX.wanted = !0, void this.capAnswer(XX, RX);
        if ("ready" === (null === RX || void 0 === RX ? void 0 : RX.state)) return void this.host.sendReady(Gi(XX, RX.images, RX.size));
        const CX = this.table[XX];
        if (!CX || 1 !== CX.urls.length && CX.urls.length !== of.pc.CubeFaces) return this.host.sendReady(Ni(XX)), void this.host.onLoadFailed(XX, "", new Error(`no image set ${XX}`));
        const fX = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(XX, fX), this.load(XX, CX, fX, this.generation, 0), this.capAnswer(XX, fX)
      }
      capAnswer(XX, RX) {
        this.host.wait(4e3, (() => {
          this.sets.get(XX) === RX && RX.wanted && this.host.sendReady(Ni(XX))
        }))
      }
      load(XX, RX, CX, fX, aX) {
        const nX = [...new Set(RX.urls)];
        Promise.allSettled(nX.map((XX => this.host.loadImage(XX, RX.orientation)))).then((AX => {
          const oX = AX.flatMap((XX => "fulfilled" === XX.status ? [XX.value] : [])),
            iX = fX === this.generation && this.sets.get(XX) === CX,
            LX = AX.findIndex((XX => "rejected" === XX.status));
          if (!iX || !CX.wanted) return this.vG ? void this.releaseAfterDispose(oX.map(Pi)) : (this.releaseAll(oX.map(Pi)), void(iX && this.sets.delete(XX)));
          LX < 0 ? this.loaded(XX, RX, nX, oX) : (this.releaseAll(oX.map(Pi)), this.host.sendReady(Ni(XX)), aX < ci.length ? this.host.wait(ci[aX], (() => {
            fX === this.generation && this.sets.get(XX) === CX && (CX.wanted ? this.load(XX, RX, CX, fX, aX + 1) : this.sets.delete(XX))
          })) : (this.sets.delete(XX), this.host.onLoadFailed(XX, nX[LX], AX[LX].reason)))
        }))
      }
      loaded(XX, RX, CX, fX) {
        const [aX] = fX, nX = [aX.width, aX.height], AX = fX.every((XX => XX.width === nX[0] && XX.height === nX[1])), oX = RX.urls.length === of.pc.CubeFaces;
        if (!AX || nX[0] <= 0 || nX[1] <= 0 || nX[0] > 65535 || nX[1] > 65535 || oX && nX[0] !== nX[1]) {
          this.releaseAll(fX.map(Pi)), this.sets.delete(XX), this.host.sendReady(Ni(XX));
          const CX = fX.map((XX => `${XX.width}x${XX.height}`));
          return void this.host.onLoadFailed(XX, RX.urls[0], new Error(`set ${XX}'s images can't make its texture: ${CX.join(", ")}`))
        }
        const iX = RX.urls.map((XX => fX[CX.indexOf(XX)].id)),
          LX = fX.map(Pi);
        this.sets.set(XX, {
          state: "ready",
          images: iX,
          distinct: LX,
          size: nX
        }), this.host.sendReady(Gi(XX, iX, nX))
      }
      release(XX) {
        const RX = this.sets.get(XX);
        "loading" === (null === RX || void 0 === RX ? void 0 : RX.state) ? RX.wanted = !1: "ready" === (null === RX || void 0 === RX ? void 0 : RX.state) && (this.releaseAll(RX.distinct), this.sets.delete(XX))
      }
      releaseAll(XX) {
        for (const RX of XX) this.host.OfX(RX)
      }
      releaseAfterDispose(XX) {
        for (const RX of XX) try {
          this.host.OfX(RX)
        } catch {}
      }
    }

    function Pi(XX) {
      return XX.id
    }

    function Gi(XX, RX, CX) {
      const fX = new Uint8Array(of.pc.SkyImagesReadyBytes),
        aX = new DataView(fX.buffer);
      return aX.setUint16(0, XX, !0), aX.setUint16(2, RX.length, !0), aX.setUint16(4, CX[0], !0), aX.setUint16(6, CX[1], !0), RX.slice(0, of.pc.CubeFaces).forEach(((XX, RX) => {
        aX.setUint32(8 + 4 * RX, XX, !0)
      })), fX
    }

    function Ni(XX) {
      const RX = new Uint8Array(of.pc.SkyImagesReadyBytes),
        CX = new DataView(RX.buffer);
      return CX.setUint16(0, XX, !0), CX.setUint16(2, of.pc.Failed, !0), RX
    }
    let ei = Promise.resolve();
    async function bi(XX, RX) {
      let CX;
      try {
        CX = await (0, Li.H)(XX)
      } catch (nX) {
        throw new oi.b("fetch", XX, {
          cause: nX
        })
      }
      const fX = ei.then((() => async function(XX, RX) {
        const CX = new Blob([XX.slice()]);
        let fX = await createImageBitmap(CX, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: RX
        });
        const aX = 1024 / Math.max(fX.width, fX.height);
        if (aX < 1) {
          const XX = fX;
          try {
            fX = await createImageBitmap(XX, {
              resizeWidth: Math.max(1, Math.round(XX.width * aX)),
              resizeHeight: Math.max(1, Math.round(XX.height * aX)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            XX.close()
          }
        }
        return fX
      }(CX, RX)));
      let aX;
      ei = fX.catch((() => {}));
      try {
        aX = await fX
      } catch (nX) {
        throw new oi.b("decode", XX, {
          cause: nX
        })
      }
      return {
        id: (0, oi.n)(aX),
        width: aX.width,
        height: aX.height
      }
    }
    var Qi = CX(2385),
      Ti = CX(35304),
      ui = CX(40867);
    const ji = Qi.g.length,
      Si = new Set([...Qi.g, "earth"]);

    function zi(XX) {
      const RX = [],
        CX = [],
        fX = (XX, fX) => {
          if ("custom" === fX.type) {
            CX.push({
              id: XX,
              kind: of.pc.KindCustom,
              set: RX.length,
              earth: null
            });
            const aX = [fX.px, fX.py, fX.pz, fX.nx, fX.ny, fX.nz];
            RX.push({
              urls: (0, ui.e)(aX),
              orientation: "none"
            })
          } else CX.push({
            id: XX,
            kind: of.pc.KindEarth,
            set: 0,
            earth: fX
          })
        };
      Qi.g.forEach(((RX, CX) => {
        var aX;
        fX(CX, null !== (aX = Wi(XX[RX])) && void 0 !== aX ? aX : Ti.o[RX])
      }));
      const aX = Wi(XX.earth);
      "earth" === (null === aX || void 0 === aX ? void 0 : aX.type) && fX(ji, aX);
      const nX = new TextEncoder,
        AX = [],
        oX = [];
      for (const [PX, GX] of Object.entries(XX)) {
        const XX = Si.has(PX) ? null : Wi(GX);
        if (null === XX) continue;
        const RX = nX.encode(PX);
        RX.length > 255 ? oX.push(`Ignoring texture pack skybox ${PX}, whose name is over 255 bytes`) : AX.length === of.pc.MaxAdded ? oX.push(`Ignoring texture pack skybox ${PX}, past the ${of.pc.MaxAdded} skies a pack can add`) : (AX.push(RX), fX(of.pc.AddedId, XX))
      }
      const iX = RX.length;
      RX.push({
        urls: Ti.h.map((XX => Ti.l + XX)),
        orientation: "none"
      }), RX.push({
        urls: [Ti.n],
        orientation: "flipY"
      }), RX.push({
        urls: [Ti.d],
        orientation: "flipY"
      });
      const LX = of.pc.SkyTableHeaderBytes + CX.length * of.pc.SkyTableEntryBytes,
        cX = new Uint8Array(LX + AX.reduce(((XX, RX) => XX + 1 + RX.length), 0)),
        dX = new DataView(cX.buffer);
      dX.setUint16(0, iX, !0), dX.setUint16(2, iX + 1, !0), dX.setUint16(4, iX + 2, !0), dX.setUint16(6, CX.length, !0), CX.forEach(((XX, RX) => {
        const CX = of.pc.SkyTableHeaderBytes + RX * of.pc.SkyTableEntryBytes;
        dX.setUint16(CX, XX.id, !0), dX.setUint8(CX + 2, XX.kind);
        const fX = CX + 4;
        XX.earth ? function(XX, RX, CX) {
          const fX = XX;
          let aX = 0,
            nX = 0;
          for (const [AX, oX] of Zi) {
            const XX = fX[AX];
            "number" === typeof XX && Number.isFinite(XX) && (RX.setFloat32(CX + 4 * oX, XX, !0), aX |= 1 << oX)
          }
          for (const [AX, oX, iX] of Ji) {
            const XX = fX[AX];
            Array.isArray(XX) && 3 === XX.length && XX.every((XX => "number" === typeof XX && Number.isFinite(XX))) && (XX.forEach(((XX, fX) => {
              RX.setFloat32(CX + iX + 4 * fX, XX, !0)
            })), aX |= oX)
          }
          Bi.forEach(((XX, nX) => {
            let [AX, oX] = XX;
            const iX = fX[AX];
            "number" === typeof iX && Number.isFinite(iX) && (RX.setFloat32(CX + of.x.CameraOffsetAt + 4 * nX, iX, !0), aX |= oX)
          }));
          for (const [AX, oX] of Vi) {
            const XX = fX[AX];
            null !== XX && void 0 !== XX && (aX |= oX, XX && (nX |= oX >>> 14))
          }
          RX.setUint32(CX + of.x.PresentAt, aX, !0), RX.setUint8(CX + of.x.FlagsAt, nX)
        }(XX.earth, dX, fX) : dX.setUint16(fX, XX.set, !0)
      }));
      let hX = LX;
      for (const PX of AX) cX[hX] = PX.length, cX.set(PX, hX + 1), hX += 1 + PX.length;
      return {
        payload: cX,
        sets: RX,
        leftOut: oX
      }
    }

    function Wi(XX) {
      if ("object" !== typeof XX || null === XX) return null;
      const RX = XX;
      if ("earth" === RX.type) return XX;
      return "custom" === RX.type && ["px", "py", "pz", "nx", "ny", "nz"].every((XX => {
        const CX = RX[XX];
        return "string" === typeof CX && CX.length > 0
      })) ? XX : null
    }
    const Zi = [
        ["inclination", of.x.Inclination],
        ["turbidity", of.x.Turbidity],
        ["luminance", of.x.Luminance],
        ["rayleigh", of.x.Rayleigh],
        ["mieCoefficient", of.x.MieCoefficient],
        ["mieDirectionalG", of.x.MieDirectionalG],
        ["distance", of.x.Distance],
        ["azimuth", of.x.Azimuth]
      ],
      Ji = [
        ["sunPosition", of.x.SunPosition, of.x.SunPositionAt],
        ["up", of.x.Up, of.x.UpAt],
        ["vertexTint", of.x.VertexTint, of.x.VertexTintAt]
      ],
      Bi = [
        ["xCameraOffset", of.x.CameraOffsetX],
        ["yCameraOffset", of.x.CameraOffsetY],
        ["zCameraOffset", of.x.CameraOffsetZ]
      ],
      Vi = [
        ["useSunPosition", of.x.UseSunPosition],
        ["dithering", of.x.Dithering],
        ["infiniteDistance", of.x.InfiniteDistance]
      ];

    function Mi(XX, RX, CX) {
      const fX = new Fi({
        writeCmd: XX,
        warn: RX,
        followPack: Ui(CX, RX)
      });
      return fX.start(), fX
    }

    function Ui(XX, RX) {
      return CX => {
        let fX = () => {};
        const aX = XX((XX => {
          fX(), fX = () => {}, null !== XX ? fX = XX.subscribe((XX => {
            CX(function(XX, RX, CX) {
              if ("object" !== typeof XX || null === XX) return null;
              const fX = XX.skyBoxes;
              if ("object" !== typeof fX || null === fX) return null;
              if ("player" === RX) return fX;
              return Object.fromEntries(Object.entries(fX).filter((XX => {
                let [RX, fX] = XX;
                return !! function(XX) {
                  if ("object" !== typeof XX || null === XX) return !1;
                  return "earth" === XX.type || Object.entries(XX).every((XX => {
                    let [RX, CX] = XX;
                    return "type" === RX || ("" === (fX = CX) || null !== function(XX) {
                      var RX, CX, fX;
                      return "string" !== typeof XX ? null : null !== (RX = null === (CX = xi.exec(XX)) || void 0 === CX || null === (fX = CX.groups) || void 0 === fX ? void 0 : fX.base64) && void 0 !== RX ? RX : null
                    }(fX));
                    var fX
                  }))
                }(fX) || (CX(`Ignoring texture pack skybox ${RX}, whose faces are not all data URLs`, null), !1)
              })))
            }(XX.pack, null === XX.gameSource ? "player" : "customGame", RX))
          })) : CX(null)
        }));
        return () => {
          aX(), fX()
        }
      }
    }
    class Fi {
      constructor(XX) {
        var RX, CX, fX;
        this.host = XX, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.vG = !1, this.wait = null !== (RX = XX.wait) && void 0 !== RX ? RX : (XX, RX) => {
          setTimeout(RX, XX)
        }, this.loader = new di({
          loadImage: null !== (CX = XX.loadImage) && void 0 !== CX ? CX : bi,
          OfX: null !== (fX = XX.OfX) && void 0 !== fX ? fX : oi.p,
          sendReady: XX => {
            this.queue.push({
              kind: of.pc.SkyImagesReady,
              payload: XX
            })
          },
          onLoadFailed: (RX, CX, fX) => {
            XX.warn(`sky image set ${RX} (${CX}) didn't load: the last sky stays`, fX)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(ii.c, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((XX => {
          this.write(null !== XX && void 0 !== XX ? XX : {})
        }))
      }
      onEvent(XX) {
        this.loader.onEvent(XX)
      }
      drain() {
        if (0 === this.queue.length) return;
        let XX = 0;
        for (; XX < this.queue.length && this.host.writeCmd(this.queue[XX].kind, 0, this.queue[XX].payload);) XX++;
        XX > 0 && this.queue.splice(0, XX)
      }
      dispose() {
        this.vG = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(XX) {
        if (this.vG) return;
        const RX = zi(XX);
        if (!(this.written && (CX = this.written, fX = RX, CX.payload.length === fX.payload.length && CX.payload.every(((XX, RX) => XX === fX.payload[RX])) && CX.sets.length === fX.sets.length && CX.sets.every(((XX, RX) => {
            const CX = fX.sets[RX];
            return XX.orientation === CX.orientation && XX.urls.length === CX.urls.length && XX.urls.every(((XX, RX) => XX === CX.urls[RX]))
          }))))) {
          var CX, fX;
          for (const XX of RX.leftOut) this.host.warn(XX, null);
          this.written = RX, this.loader.reset(RX.sets), this.queue = this.queue.filter((XX => XX.kind !== of.pc.SkyImagesReady)), this.queue.push({
            kind: of.pc.SkyTable,
            payload: RX.payload
          })
        }
      }
    }
    const xi = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var yi = CX(3020),
      ki = CX(3012),
      mi = CX(317),
      vi = CX(197),
      Ki = CX(3926),
      qi = CX(3935),
      li = CX(281),
      Yi = CX(289),
      Di = CX(4018),
      Ii = CX(4047),
      wi = CX(4055),
      Hi = CX(123),
      si = CX(4122),
      Oi = CX(4114),
      gi = CX(369),
      Ei = CX(42857);
    class ti {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, nn.n)(yf.I, (XX => {
          this.onReply((0, an.f)(yf.I, XX), performance.now())
        }))
      }
      onFrame(XX, RX) {
        null === this.id ? this.id = XX : XX !== this.id && (this.id = XX, this.sentMs = document.hidden ? null : RX)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(XX, RX) {
        XX === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(RX - this.sentMs), this.sentMs = null)
      }
      take() {
        const XX = this.roundTripMs;
        return this.roundTripMs = null, XX
      }
      stop() {
        this.stopReplies()
      }
    }
    class ri {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(XX, RX, CX, fX) {
        const aX = XX - this.sampled >>> 0,
          nX = RX - this.timed >>> 0,
          AX = CX - this.frameUs >>> 0,
          oX = this.primed;
        return this.sampled = XX, this.timed = RX, this.frameUs = CX, this.primed = !0, !(!oX || aX > 64 || nX > 64) && (fX && AX <= 1e6 * nX && (this.windowTimed += nX, this.windowUs += AX), fX && aX > 0)
      }
      reset() {}
      snapshotAndReset() {
        const XX = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: XX,
          submitToDoneMs: null
        }
      }
    }
    const XL = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class RL {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(XX, RX) {
        const CX = Math.min(4096, this.count + RX);
        this.samples.fill(XX, this.count, CX), this.count = CX
      }
      clear() {
        this.count = 0
      }
      take() {
        const XX = this.count;
        if (this.count = 0, XX < 30) return XL;
        const RX = this.samples.subarray(0, XX).sort(),
          CX = CX => RX[Math.min(XX - 1, Math.floor(CX * XX))];
        return {
          lagP50Ms: CX(.5),
          lagP90Ms: CX(.9)
        }
      }
    }
    class CL {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new RL
      }
      onFrame(XX, RX) {
        const CX = XX.headerWord(of.M.Pacing),
          fX = XX.headerWord(of.M.PacingLagUs),
          aX = (CX >>> of.gb.LagsShift) - (this.word >>> of.gb.LagsShift) & of.gb.CountMask,
          nX = aX > 0 ? (fX - this.lagUs >>> 0) / aX / 1e3 : 0,
          AX = this.primed && aX <= 64 && nX <= 6e4;
        this.word = CX, this.lagUs = fX, this.primed = !0, AX && RX && aX > 0 && 0 !== (CX & of.gb.Defaulted) && this.lags.add(nX, aX)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(XX) {
        return XX ? this.lags.take() : (this.lags.clear(), XL)
      }
    }
    var fL = CX(4013),
      aL = CX(35429),
      nL = CX(4025),
      AL = CX(42906),
      oL = CX(35421),
      iL = CX(3939),
      LL = CX(4027);
    const cL = {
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

    function dL(XX) {
      return new hL(XX)
    }
    class hL {
      constructor(XX) {
        this.shell = XX, this.tracker = new qi.c, this.gpu = new ri, this.pacing = new CL, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new ti, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new fL.e(this.tracker, ((XX, RX, CX, fX) => {
          this.shell.mainStalled(XX, RX, CX, fX)
        }), (XX => this.shell.HV(XX))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, aL.e)(XX.backend, XX.canvas, XX.adapterVendor), this.tracker.start((() => !XX.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, iL.d)("wasm", (() => {
          const {
            n: RX,
            sampleCount: CX
          } = (0, AL.d)();
          return `${XX.backend}, quality steps aim at up to ${LL.d.target.maxFps} fps, pixel n ${RX}, msaa ${CX}`
        }), (RX => {
          RX.setLoadCounts(XX.readLoadCounts), this.frameDebug = RX
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(XX) {
        var RX;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(XX), null === (RX = this.frameDebug) || void 0 === RX || RX.animationFrame()
      }
      sendsWent(XX, RX, CX) {
        this.ping.onFrame(XX.headerWord(of.M.PingSent), RX), this.sendsStartMs = RX, this.sendsEndMs = CX
      }
      frameRan(XX, RX, CX, fX) {
        var aX;
        this.ping.onFrame(XX.headerWord(of.M.PingSent), CX);
        const nX = this.tracker;
        this.pacing.onFrame(XX, nX.isSampling());
        const AX = XX.headerWord(of.M.TickUs) / 1e3 + (0, Tf.F)();
        var oX;
        (nX.fW(AX), null === (aX = this.frameDebug) || void 0 === aX || aX.wasmFrame(XX, RX, CX, fX, nX.isSampling(), AX), null !== this.game) && (null === (oX = this.frameDebug) || void 0 === oX || oX.inGame());
        const iX = this.sendsStartMs >= RX ? this.sendsEndMs - this.sendsStartMs : 0,
          LX = Math.max(0, CX - RX - AX - iX);
        if ("drawn" !== fX) return void("paced" === fX ? (this.pacedCpuMs += LX, this.mainStall.paced()) : "skipped" === fX && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(RX), nX.onFrameStart(RX);
        this.gpu.onFrame(XX.headerWord(of.M.GpuSampled), XX.headerWord(of.M.GpuTimed), XX.headerWord(of.M.GpuFrameUs), nX.isSampling()) && nX.onGpuSampleStarted(), nX.onFrameCpu(LX + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(RX)
      }
      framePaced() {
        var XX;
        this.mainStall.paced(), null === (XX = this.frameDebug) || void 0 === XX || XX.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const XX of this.timers) clearInterval(XX);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const XX = this.shell.joinedGame();
        if (XX !== this.game) {
          var RX;
          if (this.game = XX, null !== XX) null === (RX = this.frameDebug) || void 0 === RX || RX.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, this.mainStall.reset()
        }
        return null !== XX
      }
      countFpsFrame(XX) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = XX
        }
        this.fpsFrames++;
        const RX = XX - this.fpsSpanStartMs;
        if (!(RX < wi.b)) {
          if (!document.hidden) {
            const XX = 1e3 * this.fpsFrames / RX;
            this.firstSpanFps ??= XX, this.initialFps = this.firstSpanFps, this.fpsOverTime = XX
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = XX
        }
      }
      flush() {
        const XX = this.followGame(),
          {
            cpuFrameMs: RX,
            refreshHz: CX,
            cpuBottleneck: aX,
            frameIntervalCv: nX,
            ...AX
          } = this.tracker.snapshotAndReset(),
          oX = this.shell.inGame(),
          iX = oX && this.inGameAtLastFlush,
          LX = iX ? AX : (0, Ki.f)(AX),
          cX = this.pacing.snapshotAndReset(iX);
        if (this.inGameAtLastFlush = oX, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !XX || !this.shell.canSend()) return;
        const dX = performance.now(),
          PX = (0, Ii.A)((0, Ii.x)(dX), this.unsentPage),
          NX = function(XX, RX, CX, aX, nX, AX, oX, iX) {
            var LX, cX, dX, hX, PX;
            const GX = {},
              {
                canvas: NX
              } = XX,
              eX = (0, Di.f)({
                refreshHz: RX.refreshHz,
                msaa: XX.msaa(),
                autoMsaaOff: (0, oL.b)()
              });
            for (const bX of (0, ki.f)()) {
              const QX = bX.name;
              let TX;
              if ((0, mi.I)(QX)) TX = (0, Ii.e)(QX);
              else if ((0, Ii.k)(QX)) TX = iX[QX];
              else if ((0, Di.g)(QX)) TX = eX[QX];
              else switch (QX) {
                case "fps":
                  TX = aX;
                  break;
                case "Si":
                  TX = nX;
                  break;
                case "Bi":
                  TX = (0, nL.B)((0, AL.d)().n);
                  break;
                case "Vi":
                  TX = Math.max(NX.width, NX.height);
                  break;
                case "Mi":
                  TX = Math.min(NX.width, NX.height);
                  break;
                case "Ui":
                  TX = navigator.hardwareConcurrency || null;
                  break;
                case "Fi":
                  TX = (0, Gn.getWebGpuSupported)();
                  break;
                case "xi":
                  TX = null === XX.fallbackReason ? null : cL[XX.fallbackReason];
                  break;
                case "yi":
                  TX = RX.cpuFrameMs;
                  break;
                case "ki":
                  TX = RX.refreshHz;
                  break;
                case "mi":
                  TX = RX.cpuBottleneck;
                  break;
                case "Ki":
                  TX = RX.frameIntervalCv;
                  break;
                case "qi":
                  TX = RX.frameMs;
                  break;
                case "li":
                  TX = RX.tickMs;
                  break;
                case "si":
                  TX = RX.mainBusyShare;
                  break;
                case "Oi":
                  TX = RX.mainProbeDelayMs;
                  break;
                case "Yi":
                  TX = RX.longAnimationFramesPerMin;
                  break;
                case "Di":
                  TX = RX.longAnimationFrameTimeShare;
                  break;
                case "Ii":
                  TX = RX.longAnimationFrameScriptShare;
                  break;
                case "wi":
                  TX = RX.framesOver50msPerMin;
                  break;
                case "Hi":
                  TX = RX.framesOver100msPerMin;
                  break;
                case "gi":
                  TX = RX.gpuPassMs;
                  break;
                case "Ei":
                  TX = RX.gpuSubmitToDoneMs;
                  break;
                case "ti":
                  TX = CX.lagP50Ms;
                  break;
                case "ri":
                  TX = CX.lagP90Ms;
                  break;
                case "dL":
                  TX = (0, yi.e)(AX);
                  break;
                case "Ji":
                  TX = oX;
                  break;
                case "XL":
                case "RL":
                case "CL":
                case "fL":
                case "aL":
                case "nL":
                case "AL":
                case "oL":
                case "iL":
                case "LL":
                case "cL":
                case "hL":
                case "PL":
                case "GL":
                case "NL":
                  TX = null;
                  break;
                case "ML":
                  TX = (0, Gn.getPlatformType)();
                  break;
                case "UL":
                  TX = (0, Gn.getGpuVendor)();
                  break;
                case "FL":
                  TX = Ei.c[XX.backend];
                  break;
                case "xL":
                  TX = (0, Hi.c)();
                  break;
                case "yL":
                  TX = (0, Gn.getOperatingSystem)();
                  break;
                case "kL":
                  TX = (0, Gn.getTrafficSource)();
                  break;
                case "mL":
                  TX = null !== (LX = fX.d.get("gameEntrySource")) && void 0 !== LX ? LX : vi.d;
                  break;
                case "vL":
                  TX = null !== (cX = RX.frameLimiter) && void 0 !== cX ? cX : vi.d;
                  break;
                case "KL":
                  TX = (0, li.h)();
                  break;
                case "qL":
                  TX = null !== (dX = (0, Yi.b)()) && void 0 !== dX ? dX : vi.d;
                  break;
                case "lL":
                  TX = (0, li.c)(NX.width, NX.height);
                  break;
                case "YL":
                  TX = (0, ki.h)(-(new Date).getTimezoneOffset());
                  break;
                case "OL":
                  TX = null !== (hX = XX.fallbackReason) && void 0 !== hX ? hX : vi.d;
                  break;
                case "tL":
                  TX = "ready";
                  break;
                case "rL":
                  TX = (0, Gn.getSoftwareRenderer)();
                  break;
                case "IL":
                  TX = (0, si.c)();
                  break;
                case "wL":
                  TX = (0, Oi.f)().replayState;
                  break;
                case "HL":
                  TX = (0, Oi.f)().replaySelection;
                  break;
                case "sL":
                  TX = null !== XX.shaderPackReach() ? "true" : "false";
                  break;
                case "Xc":
                  TX = null !== (PX = XX.shaderPackReach()) && void 0 !== PX && PX.sceneDepth ? "true" : "false";
                  break;
                case "Rc": {
                  const RX = XX.shaderPackReach();
                  TX = null !== RX && void 0 !== RX && RX.sunShadow ? "all" : null !== RX && void 0 !== RX && RX.airShadow ? "air" : "none";
                  break
                }
                case "Cc":
                  TX = gi.y;
                  break;
                case "hc":
                  TX = (0, Ii.n)();
                  break;
                case "DL": {
                  const RX = XX.EN();
                  TX = null === RX ? vi.d : String(RX);
                  break
                }
                case "gL":
                case "EL":
                  TX = vi.d;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${QX}`)
              }
              if (void 0 === TX) throw new Error(`Metric ${QX} has no value`);
              GX[QX] = TX
            }
            return GX
          }(this.shell, {
            cpuFrameMs: RX,
            refreshHz: CX,
            cpuBottleneck: aX,
            frameIntervalCv: nX,
            ...LX
          }, cX, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), PX);
        if (! function(XX, RX, CX) {
            return (0, aC.c)(), XX(GX.q.Send, RX, CX)
          }(this.shell.writeCmd, hX.ud, function(XX) {
            const RX = (0, KX.i)((0, oC.f)(XX)),
              CX = new Uint8Array(GX.$d.BYTES + RX.length);
            return new DataView(CX.buffer).setUint16(0, oC.e.AnalyticsUpdate, !0), CX.set(RX, GX.$d.BYTES), CX
          }(NX))) return this.unsentPage = PX, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, yi.d), (0, Ii.t)(NX, "wasm", dX)
      }
    }
    var PL = CX(41370);

    function GL(XX, RX, CX) {
      const fX = new Map;
      return (0, PL.b)(((XX, CX, fX) => RX.eo(XX, CX, fX)), ((RX, CX, aX) => {
        const nX = `${RX},${CX},${aX}`;
        return fX.has(nX) || fX.set(nX, (0, sR.b)(XX, RX, CX, aX)), fX.get(nX)
      }), CX)
    }
    var NL = CX(41379),
      eL = CX(42897);

    function bL(XX) {
      const RX = null !== XX && 0 !== (GX.v.playerFlags(XX.api.apiView, 0) & GX.Kd.CursorAim);
      RX !== (0, eL.n)() && (0, eL.L)(RX, null !== XX)
    }

    function QL(XX) {
      return (0, xf.b)(yf.C, XX)
    }
    var TL = CX(43041);
    const uL = new nX.g((XX => CX(54983)(`./${XX}/${XX}Client`)));
    let jL = null,
      SL = null;
    async function zL(XX) {
      jL ??= CX.e(33).then((() => CX(40778))).then((XX => {
        SL = XX.createDefaultClientPlugins
      }), (XX => {
        throw jL = null, XX
      })), await Promise.all([uL.load(XX), jL])
    }

    function WL(XX) {
      XX.load(new IR(La, new ha))
    }
    let ZL = !1;
    const JL = new WeakMap;

    function pL(XX) {
      try {
        XX()
      } catch (RX) {
        console.error("[bloxd-wasm-client] a session-end step failed", RX)
      }
    }

    function BL(XX, RX) {
      ! function() {
        var XX, RX;
        Aa.Howler.volume();
        const CX = Aa.Howler;
        null === (XX = CX._autoResume) || void 0 === XX || XX.call(CX), null === (RX = CX._autoSuspend) || void 0 === RX || RX.call(CX)
      }();
      const CX = new uX(RX.core, RX.memory, RX.audio);
      let nX;
      try {
        nX = new xa(CX, RX.options)
      } catch (hX) {
        return XX.crash(ka.D, hX), null
      }(0, iX.f)(ya(CX, nX));
      const cX = new go({
        running: XX,
        api: CX,
        core: RX.core,
        memory: RX.memory,
        staleOr: RX.staleOr,
        reportFault: RX.reportReplayFault,
        options: RX.options,
        sessionInfo: RX.sessionInfo,
        replayShaderPack: RX.replayShaderPack
      });
      (0, Tf.y)();
      const dX = new Xa({
        api: CX,
        tables: nX,
        sessionInfo: RX.sessionInfo,
        gameFactory: XX => uL.loadedFactory(XX),
        defaultPlugins: (XX, RX, CX, fX) => {
          if (null === SL) throw new Error("The default plugins started before they loaded");
          return SL(XX, RX, CX, fX)
        },
        serverOptions: RX.options,
        onNetEvent: XX => {
          cX.netEvent(XX), RX.onNetEvent(XX)
        },
        setLocalOptions: RX => {
          to(XX, {
            changes: RX,
            reset: !1
          })
        },
        playSound: (XX, CX, fX, aX, nX, AX, oX) => RX.audio.playGame(XX, CX, fX, aX, nX, AX, oX),
        preloadSounds: XX => {
          RX.audio.preload(function(XX) {
            const RX = [];
            for (const CX of XX) {
              const XX = xR(CX);
              if (null !== XX)
                for (let CX = XX[0]; CX < XX[0] + XX[1]; CX++) RX.push(CX)
            }
            return RX
          }(XX))
        },
        onSessionEnd: () => {
          pL(aX.k), pL(Ta), pL((() => {
            fX.d.set({
              openInGameMenuName: null
            })
          })), pL((() => {
            RX.audio.endSession()
          }))
        },
        beforeWrite: RX.beforeWrite,
        beforeOp: RX.beforeOp,
        cameraScreen: Qa,
        showCameraFacing: ua,
        reportCameraFault: RX.reportCameraFault,
        onEventOverflow: RX.onEventOverflow,
        screenBandY: oX.n,
        replayEntities: cX.entityHooks,
        hasPackModel: RX.hasPackModel
      });
      return dX.attach(XX), JL.set(dX, cX), aa(dX.items, RX.audio),
        function(XX) {
          XX.setClientFreeCameraGrant("isDev", !1);
          const RX = RX => {
            XX.setClientFreeCameraGrant("hasDeveloperRank", RX.playerHasRank("developer"))
          };
          (0, AX.m)("userContextUpdated", RX)
        }(dX), ZL || (ZL = !0, (0, AX.m)("appManagerUpdated|openInGameMenuName", (XX => {
          !XX && (0, LX.m)().includes(LX.c) && (0, LX.o)(LX.c)
        }))), dX
    }

    function VL(XX) {
      try {
        XX.closeGame()
      } finally {
        var RX;
        null === (RX = JL.get(XX)) || void 0 === RX || RX.stop(), JL.delete(XX)
      }
    }
  },
  42906: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => SX,
      d: () => hX,
      h: () => TX,
      j: () => jX,
      n: () => uX,
      q: () => zX
    });
    var fX = CX(195),
      aX = CX(23),
      nX = CX(27),
      AX = CX(4025),
      oX = CX(1400),
      iX = CX(35421),
      LX = CX(331),
      cX = CX(104),
      dX = CX(188);

    function hX() {
      var XX;
      const RX = (0, AX.K)(),
        CX = function(XX, RX) {
          return {
            sampleCount: XX.antiAliasing ? 4 : 1,
            n: (0, AX.y)(XX.pixelScale, RX),
            pixelated: (0, AX.w)(XX.pixelSmoothing)
          }
        }(aX.d.get("clientEscMenuOptions"), RX);
      return CX.sampleCount > 1 && (0, iX.b)() && (CX.sampleCount = 1), CX.n = null !== (XX = (0, iX.n)()) && void 0 !== XX ? XX : CX.n, fX.f.includes((0, cX.getSoftwareRenderer)()) && (CX.sampleCount = 1, CX.n = Math.max(CX.n, (0, AX.y)(dX.r.pixelScale, RX))), CX
    }
    let PX = null,
      GX = null;
    const NX = new Set;
    let eX = null;

    function bX() {
      for (const XX of NX) XX()
    }

    function QX() {
      if (null === PX) {
        const XX = document.createElement("div");
        XX.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", XX.setAttribute("aria-hidden", "true"), document.body.append(XX), GX = XX, PX = new AX.c(XX, bX)
      }
      return PX
    }

    function TX(XX) {
      const RX = (0, AX.n)(),
        [CX, fX] = QX().size(RX);
      return (0, AX.i)(CX, fX, RX, XX.n)
    }

    function uX(XX) {
      var RX, CX, fX, aX;
      const nX = (0, AX.n)(),
        [iX, LX] = QX().size(nX);
      if (iX <= 0 || LX <= 0) return null;
      const cX = (0, AX.i)(iX, LX, nX, hX().n);
      return (0, AX.g)(XX, cX), XX.style.left = `${null!==(RX=null===(CX=eX)||void 0===CX?void 0:CX.rect.left)&&void 0!==RX?RX:0}px`, XX.style.top = `${null!==(fX=null===(aX=eX)||void 0===aX?void 0:aX.rect.top)&&void 0!==fX?fX:0}px`, (0, oX.Z)(XX.style, eX), cX
    }

    function jX(XX) {
      eX = XX, QX(), (0, oX.P)(GX.style, XX, ""), bX()
    }

    function SX(XX, RX) {
      XX.style.imageRendering = (0, AX.M)(RX.pixelated)
    }

    function zX(XX, RX) {
      const CX = (0, nX.m)("appManagerUpdated|clientEscMenuOptions", (() => {
          SX(XX, hX()), RX()
        })),
        fX = (0, iX.C)(RX),
        aX = (0, LX.p)(RX);
      return QX(), NX.add(RX), () => {
        CX(), fX(), aX(), NX.delete(RX)
      }
    }
  },
  42974: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      d: () => NX,
      h: () => iX,
      k: () => uX,
      n: () => TX,
      p: () => jX
    });
    var fX = CX(2480);
    const aX = 8388608,
      nX = 1e3,
      AX = 3e4;
    class oX extends Error {
      constructor(XX, RX, CX) {
        super(`${"fetch"===XX?"fetching":"decoding"} ${RX} failed`, CX), this.stage = XX, this.source = RX, this.name = "ShellImageError"
      }
    }
    async function iX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fX.H,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return cX(await LX(XX, RX), "string" === typeof XX ? XX : null, CX)
    }
    async function LX(XX, RX) {
      if ("string" !== typeof XX) return XX;
      try {
        return await RX(XX)
      } catch (CX) {
        throw new oX("fetch", XX, {
          cause: CX
        })
      }
    }
    async function cX(XX, RX, CX) {
      try {
        const RX = new Blob([XX.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(RX, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: CX
        })
      } catch (fX) {
        throw new oX("decode", null !== RX && void 0 !== RX ? RX : `${XX.byteLength} bytes`, {
          cause: fX
        })
      }
    }
    let dX = null;
    const hX = new Map;
    let PX = 1;
    const GX = new Map;

    function NX(XX) {
      var RX;
      if (dX = XX, null !== XX) {
        null === (RX = XX.tfX) || void 0 === RX || RX.call(XX, QX);
        for (const [RX, CX] of hX) eX(XX, RX, CX);
        hX.clear()
      }
    }

    function eX(XX, RX, CX) {
      GX.has(RX) && void 0 !== XX.EfX ? XX.EfX(RX, CX) : XX.sfX(RX, CX)
    }

    function bX(XX, RX) {
      dX ? eX(dX, XX, RX) : hX.set(XX, RX)
    }

    function QX(XX) {
      const RX = GX.get(XX);
      void 0 === RX || RX.decoding || (RX.decoding = !0, cX(RX.bytes, RX.url, RX.orientation).then((CX => {
        RX.decoding = !1, GX.get(XX) === RX ? (RX.failures = 0, bX(XX, CX)) : CX.close()
      }), (CX => {
        RX.decoding = !1, RX.failures++, 1 === RX.failures && console.warn(`shellImages: decoding image ${XX} again failed; trying again until it decodes`, CX), setTimeout((() => {
          QX(XX)
        }), Math.min(nX * 2 ** (RX.failures - 1), AX))
      })))
    }

    function TX(XX) {
      const RX = PX++;
      return bX(RX, XX), RX
    }
    async function uX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fX.H,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        nX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const AX = "string" === typeof XX ? XX : null,
        oX = await LX(XX, RX),
        iX = await cX(oX, AX, CX),
        {
          width: dX,
          height: hX
        } = iX,
        NX = PX++;
      return nX && dX * hX * 4 >= aX && GX.set(NX, {
        bytes: oX.slice(),
        url: AX,
        orientation: CX,
        decoding: !1,
        failures: 0
      }), bX(NX, iX), {
        id: NX,
        width: dX,
        height: hX
      }
    }

    function jX(XX) {
      var RX;
      GX.delete(XX);
      const CX = hX.get(XX);
      if (CX) return CX.close(), void hX.delete(XX);
      null === (RX = dX) || void 0 === RX || RX.OfX(XX)
    }
  },
  37566: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      h: () => LX,
      i: () => AX,
      m: () => dX
    });
    var fX = CX(37550),
      aX = CX(15);
    const nX = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function AX(XX) {
      if (XX instanceof WebAssembly.RuntimeError) return !0;
      const RX = XX instanceof Error ? XX.stack : void 0;
      return "string" === typeof RX && nX.test(RX)
    }

    function oX(XX, RX, CX) {
      var aX;
      const AX = XX instanceof Error ? XX.name : "thrown",
        oX = (XX instanceof Error && null !== (aX = XX.stack) && void 0 !== aX ? aX : "").split("\n").filter((XX => nX.test(XX))).slice(0, 8).map((XX => XX.trim())),
        iX = null === RX ? "wasm memory unknown" : `wasm memory ${Math.round(RX/2**20)} MB`,
        LX = null === CX.panic ? "" : `, panic: ${(0,fX.g)(CX.panic)}`,
        cX = `${AX}: ${XX instanceof Error?XX.message:String(XX)}`;
      return `${(0,fX.m)(CX.kind,CX.refusedBytes)} ${cX} (${iX})${LX}${oX.length>0?` | ${oX.join(" < ")}`:""}`
    }
    const iX = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function LX(XX) {
      var RX;
      let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(XX instanceof Error) || !iX.test(XX.message)) return {};
      if (!("detached" in CX)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, aX.T)(null === (RX = (0, aX.O)(CX, "detached")) || void 0 === RX ? void 0 : RX.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const cX = 500;

    function dX(XX) {
      let RX = "[object Object]";
      try {
        RX = String(XX)
      } catch {}
      if ("[object Object]" !== RX) return RX;
      try {
        var CX, fX;
        return null !== (CX = null === (fX = JSON.stringify(XX)) || void 0 === fX ? void 0 : fX.slice(0, cX)) && void 0 !== CX ? CX : RX
      } catch {
        return RX
      }
    }
  },
  54983: (XX, RX, CX) => {
    var fX = {
      "./bedwars/bedwarsClient": [40917, 9],
      "./bridgeBattle/bridgeBattleClient": [40920, 10],
      "./buildAFactory2/buildAFactory2Client": [40001, 89, 86, 87, 258, 275, 11],
      "./classic/classicClient": [40922, 12],
      "./classic/smp2/smp2Client": [40926, 13],
      "./clutch/clutchClient": [40946, 14],
      "./containmentBreach/containmentBreachClient": [40952, 15],
      "./cooking/cookingClient": [41088, 16],
      "./defusal/defusalClient": [41092, 17],
      "./frontline/frontlineClient": [41100, 89, 86, 87, 18],
      "./goalRush/goalRushClient": [41133, 19],
      "./greenville/greenvilleClient": [41141, 181, 226, 20],
      "./hideseek/hideseekClient": [41177, 21],
      "./luckyBedwars/luckyBedwarsClient": [41180, 22],
      "./murderMystery/murderMysteryClient": [41184, 23],
      "./ninetyNineNights/ninetyNineNightsClient": [41192, 24],
      "./oneBlock/oneBlockClient": [41199, 25],
      "./plots/plotsClient": [41214, 26],
      "./pvpCiv/pvpCivClient": [41295, 27],
      "./secretSanta/secretSantaClient": [41304, 28],
      "./shooting/shootingClient": [41312, 282, 29],
      "./skyIslands/skyIslandsClient": [41314, 30],
      "./skyblock/skyblockClient": [40056, 89, 267, 258, 181, 249, 31],
      "./tsunami/tsunamiClient": [41317, 32]
    };

    function aX(XX) {
      if (!CX.o(fX, XX)) return Promise.resolve().then((() => {
        var RX = new Error("Cannot find module '" + XX + "'");
        throw RX.code = "MODULE_NOT_FOUND", RX
      }));
      var RX = fX[XX],
        aX = RX[0];
      return Promise.all(RX.slice(1).map(CX.e)).then((() => CX(aX)))
    }
    aX.keys = () => Object.keys(fX), aX.id = 54983, XX.exports = aX
  },
  37550: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX,
      f: () => nX,
      g: () => iX,
      k: () => AX,
      m: () => aX
    });
    const fX = /^alloc_failed (\d+) bytes$/;

    function aX(XX, RX) {
      return nX(XX, RX) ? `trap=alloc_failed ${RX} bytes` : `trap=${XX}`
    }

    function nX(XX, RX) {
      return "unreachable" === XX && RX > 0
    }

    function AX(XX, RX, CX) {
      const fX = function(XX) {
        return XX instanceof WebAssembly.RuntimeError ? /unreachable/i.test(XX.message) ? "unreachable" : /out of bounds/i.test(XX.message) ? "out_of_bounds" : "runtime_error" : (XX instanceof RangeError || XX instanceof Error && "InternalError" === XX.name) && /call stack|recursion/i.test(XX.message) ? "stack_overflow" : "js_error"
      }(XX);
      if ("unreachable" !== fX) return {
        kind: fX,
        panic: null,
        refusedBytes: 0
      };
      const aX = RX(),
        nX = CX();
      return {
        kind: fX,
        panic: nX > 0 ? null : aX,
        refusedBytes: nX
      }
    }
    const oX = 300;

    function iX(XX) {
      return XX.replace(/\s*\n\s*/g, " / ").slice(0, oX)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);