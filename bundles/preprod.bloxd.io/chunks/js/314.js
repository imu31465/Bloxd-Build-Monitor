export const id = 314;
export const ids = [314];
export const modules = {
  43774: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      d: () => qI,
      f: () => OI,
      i: () => MI
    });
    var WI = sI(43552),
      QI = sI(41907),
      TI = sI(43690),
      eI = sI(43590);
    class gI {
      get rC() {
        return this._isDisposed
      }
      constructor(II, RI, sI) {
        let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          TI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          gI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          MI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          OI = arguments.length > 7 ? arguments[7] : void 0,
          lI = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, eI.d)(), II && II.rU ? this._engine = II.rU().iJ() : this._engine = II, this._updatable = sI, this._instanced = gI, this._divisor = OI || 1, this._label = lI, RI instanceof WI.b ? (this._data = null, this._buffer = RI) : (this._data = RI, this._buffer = null), this.byteStride = MI ? QI : QI * Float32Array.BYTES_PER_ELEMENT, TI || this.create()
      }
      createVertexBuffer(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          eI = arguments.length > 6 ? arguments[6] : void 0;
        const gI = TI ? RI : RI * Float32Array.BYTES_PER_ELEMENT,
          OI = WI ? TI ? WI : WI * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new MI(this._engine, this, II, this._updatable, !0, OI, void 0 === QI ? this._instanced : QI, gI, sI, void 0, void 0, !0, this._divisor || eI)
      }
      isUpdatable() {
        return this._updatable
      }
      getData() {
        return this._data
      }
      getBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / Float32Array.BYTES_PER_ELEMENT
      }
      create() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !II && this._buffer || (II = II || this._data, II && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, II), this._data = II) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(II, this._label), this._data = II) : this._buffer = this._engine.createVertexBuffer(II, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
          QI.c.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(II) {
        this.create(II)
      }
      updateDirectly(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, II, WI ? RI : RI * Float32Array.BYTES_PER_ELEMENT, sI ? sI * this.byteStride : void 0), this._data = 0 === RI && void 0 === sI ? II : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class MI {
      get rC() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(II) {
        const RI = 0 != II;
        this._instanceDivisor = II, RI !== this._instanced && (this._instanced = RI, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const II = this.getData();
        return II ? Array.isArray(II) ? II.length / (this.byteStride / 4) - this.byteOffset / 4 : (II.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(II, RI, sI, WI, QI, eI, AI, cI, zI, JI) {
        let qI, XI = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          wI = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          EI = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          kI = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = II, "object" === typeof WI && null !== WI ? (qI = WI.updatable ?? !1, QI = WI.postponeInternalCreation, eI = WI.stride, AI = WI.instanced, cI = WI.offset, zI = WI.size, JI = WI.type, XI = WI.normalized ?? !1, wI = WI.useBytes ?? !1, EI = WI.divisor ?? 1, kI = WI.takeBufferOwnership ?? !1, this._label = WI.label) : qI = !!WI, RI instanceof gI ? (this._buffer = RI, this._ownsBuffer = kI) : (this._buffer = new gI(II, RI, qI, eI, QI, AI, wI, EI, this._label), this._ownsBuffer = !0), this.uniqueId = MI._Counter++, this._kind = sI, void 0 === JI) {
          const II = this.getData();
          this.type = II ? lI(II) : MI.FLOAT
        } else this.type = JI;
        const bI = (0, TI.m)(this.type);
        wI ? (this._size = zI || (eI ? eI / bI : OI(sI)), this.byteStride = eI || this._buffer.byteStride || this._size * bI, this.byteOffset = cI || 0) : (this._size = zI || eI || OI(sI), this.byteStride = eI ? eI * bI : this._buffer.byteStride || this._size * bI, this.byteOffset = (cI || 0) * bI), this.normalized = XI, this._instanced = void 0 !== AI && AI, this._instanceDivisor = AI ? EI : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(II) {
        switch (II) {
          case MI.BYTE:
            return 0;
          case MI.UNSIGNED_BYTE:
            return 1;
          case MI.SHORT:
            return 2;
          case MI.UNSIGNED_SHORT:
            return 3;
          case MI.INT:
            return 4;
          case MI.UNSIGNED_INT:
            return 5;
          case MI.FLOAT:
            return 6;
          case MI.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${II}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (MI._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
      }
      _rebuild() {
        this._buffer?._rebuild()
      }
      getKind() {
        return this._kind
      }
      isUpdatable() {
        return this._buffer.isUpdatable()
      }
      getData() {
        return this._buffer.getData()
      }
      getFloatData(II, RI) {
        const sI = this.getData();
        return sI ? (0, TI.k)(sI, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, II, RI) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, TI.m)(this.type)
      }
      TTI() {
        return this.byteOffset / (0, TI.m)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, TI.m)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(II) {
        this._buffer.create(II), this._alignBuffer()
      }
      update(II) {
        this._buffer.update(II), this._alignBuffer()
      }
      updateDirectly(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(II, RI, void 0, sI), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(II, RI) {
        (0, TI.g)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, II, this.normalized, ((II, sI) => {
          for (let WI = 0; WI < this._size; WI++) RI(II[WI], sI + WI)
        }))
      }
      _alignBuffer() {}
    }

    function OI(II) {
      switch (II) {
        case MI.UVKind:
        case MI.UV2Kind:
        case MI.UV3Kind:
        case MI.UV4Kind:
        case MI.UV5Kind:
        case MI.UV6Kind:
          return 2;
        case MI.NormalKind:
        case MI.PositionKind:
          return 3;
        case MI.ColorKind:
        case MI.ColorInstanceKind:
        case MI.MatricesIndicesKind:
        case MI.MatricesIndicesExtraKind:
        case MI.MatricesWeightsKind:
        case MI.MatricesWeightsExtraKind:
        case MI.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + II + "'")
      }
    }

    function lI(II) {
      return II instanceof Int8Array ? MI.BYTE : II instanceof Uint8Array ? MI.UNSIGNED_BYTE : II instanceof Int16Array ? MI.SHORT : II instanceof Uint16Array ? MI.UNSIGNED_SHORT : II instanceof Int32Array ? MI.INT : II instanceof Uint32Array ? MI.UNSIGNED_INT : MI.FLOAT
    }

    function AI(II) {
      return (0, TI.m)(II)
    }

    function cI(II, RI, sI, WI, QI, eI, gI, MI) {
      (0, TI.g)(II, RI, sI, WI, QI, eI, gI, ((II, RI) => {
        for (let sI = 0; sI < WI; sI++) MI(II[sI], RI + sI)
      }))
    }

    function zI(II, RI, sI, WI, QI, eI, gI, MI) {
      return (0, TI.k)(II, RI, sI, WI, QI, eI, gI, MI)
    }
    MI._Counter = 0, MI.BYTE = 5120, MI.UNSIGNED_BYTE = 5121, MI.SHORT = 5122, MI.UNSIGNED_SHORT = 5123, MI.INT = 5124, MI.UNSIGNED_INT = 5125, MI.FLOAT = 5126, MI.HALF_FLOAT = 5131, MI.PositionKind = "position", MI.NormalKind = "normal", MI.TangentKind = "tangent", MI.UVKind = "uv", MI.UV2Kind = "uv2", MI.UV3Kind = "uv3", MI.UV4Kind = "uv4", MI.UV5Kind = "uv5", MI.UV6Kind = "uv6", MI.ColorKind = "color", MI.ColorInstanceKind = "instanceColor", MI.MatricesIndicesKind = "matricesIndices", MI.MatricesWeightsKind = "matricesWeights", MI.MatricesIndicesExtraKind = "matricesIndicesExtra", MI.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let JI = !1;

    function qI() {
      JI || (JI = !0, MI.DeduceStride = OI, MI.GetDataType = lI, MI.GetTypeByteLength = AI, MI.ForEach = cI, MI.GetFloatData = zI)
    }
  },
  43552: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    class WI {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = WI._Counter++
      }
    }
    WI._Counter = 0
  },
  43769: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI
    });
    var WI = sI(40244),
      QI = sI(43774);
    class TI {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || RI && !this.pickedMesh.isVerticesDataPresent(QI.i.NormalKind)) return null;
        let sI, TI = this.pickedMesh.ceI();
        0 === TI?.length && (TI = null);
        const eI = WI.i.VJ[0],
          gI = WI.i.VJ[1],
          MI = WI.i.VJ[2];
        if (RI) {
          const II = this.pickedMesh.getVerticesData(QI.i.NormalKind);
          let RI = TI ? WI.n.FromArrayToRef(II, 3 * TI[3 * this.faceId], eI) : eI.GsI(II[3 * this.faceId * 3], II[3 * this.faceId * 3 + 1], II[3 * this.faceId * 3 + 2]),
            OI = TI ? WI.n.FromArrayToRef(II, 3 * TI[3 * this.faceId + 1], gI) : gI.GsI(II[3 * (3 * this.faceId + 1)], II[3 * (3 * this.faceId + 1) + 1], II[3 * (3 * this.faceId + 1) + 2]),
            lI = TI ? WI.n.FromArrayToRef(II, 3 * TI[3 * this.faceId + 2], MI) : MI.GsI(II[3 * (3 * this.faceId + 2)], II[3 * (3 * this.faceId + 2) + 1], II[3 * (3 * this.faceId + 2) + 2]);
          RI = RI.scale(this.bu), OI = OI.scale(this.bv), lI = lI.scale(1 - this.bu - this.bv), sI = new WI.n(RI.x + OI.x + lI.x, RI.y + OI.y + lI.y, RI.z + OI.z + lI.z)
        } else {
          const II = this.pickedMesh.getVerticesData(QI.i.PositionKind),
            RI = TI ? WI.n.FromArrayToRef(II, 3 * TI[3 * this.faceId], eI) : eI.GsI(II[3 * this.faceId * 3], II[3 * this.faceId * 3 + 1], II[3 * this.faceId * 3 + 2]),
            OI = TI ? WI.n.FromArrayToRef(II, 3 * TI[3 * this.faceId + 1], gI) : gI.GsI(II[3 * (3 * this.faceId + 1)], II[3 * (3 * this.faceId + 1) + 1], II[3 * (3 * this.faceId + 1) + 2]),
            lI = TI ? WI.n.FromArrayToRef(II, 3 * TI[3 * this.faceId + 2], MI) : MI.GsI(II[3 * (3 * this.faceId + 2)], II[3 * (3 * this.faceId + 2) + 1], II[3 * (3 * this.faceId + 2) + 2]),
            AI = RI.subtract(OI),
            cI = lI.subtract(OI);
          sI = WI.n.Cross(AI, cI)
        }
        const OI = (II, RI) => {
          if (-1 !== this.thinInstanceIndex) {
            const sI = II._thinInstanceDataStorage.matrixData,
              QI = this.thinInstanceIndex << 4;
            if (sI && sI.length > QI) {
              const II = WI.i.Matrix[0];
              WI.c.FromArrayToRef(sI, QI, II), WI.n.TransformNormalToRef(RI, II, RI)
            }
          }
          let sI = II.getWorldMatrix();
          II.nonUniformScaling && (WI.i.Matrix[0].VV(sI), sI = WI.i.Matrix[0], sI.setTranslationFromFloats(0, 0, 0), sI.invert(), sI.transposeToRef(WI.i.Matrix[1]), sI = WI.i.Matrix[1]), WI.n.TransformNormalToRef(RI, sI, RI)
        };
        if (II && OI(this.pickedMesh, sI), this.ray) {
          const RI = WI.i.VJ[0].VV(sI);
          II || OI(this.pickedMesh, RI), WI.n.Dot(RI, this.ray.direction) > 0 && sI.negateInPlace()
        }
        return sI.normalize(), sI
      }
      getTextureCoordinates() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : QI.i.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(II)) return null;
        const RI = this.pickedMesh.ceI();
        if (!RI) return null;
        const sI = this.pickedMesh.getVerticesData(II);
        if (!sI) return null;
        let TI = WI.j.FromArray(sI, 2 * RI[3 * this.faceId]),
          eI = WI.j.FromArray(sI, 2 * RI[3 * this.faceId + 1]),
          gI = WI.j.FromArray(sI, 2 * RI[3 * this.faceId + 2]);
        return TI = TI.scale(this.bu), eI = eI.scale(this.bv), gI = gI.scale(1 - this.bu - this.bv), new WI.j(TI.x + eI.x + gI.x, TI.y + eI.y + gI.y)
      }
    }
  },
  43590: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = sI(43469);
    let QI = !1;

    function TI() {
      QI || (QI = !0, WI.ThinEngine.prototype.updateDynamicIndexBuffer = function(II, RI) {
        let sI;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(II), sI = II.is32Bits ? RI instanceof Uint32Array ? RI : new Uint32Array(RI) : RI instanceof Uint16Array ? RI : new Uint16Array(RI), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, sI, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, WI.ThinEngine.prototype.updateDynamicVertexBuffer = function(II, RI, sI, WI) {
        this.bindArrayBuffer(II), void 0 === sI && (sI = 0);
        const QI = RI.byteLength || RI.length;
        void 0 === WI || WI >= QI && 0 === sI ? RI instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, sI, new Float32Array(RI)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, sI, RI) : RI instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, sI, new Float32Array(RI).subarray(0, WI / 4)) : (RI = ArrayBuffer.isView(RI) ? new Uint8Array(RI.buffer, RI.byteOffset, WI) : new Uint8Array(RI, 0, WI), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, sI, RI)), this._resetVertexBufferBinding()
      })
    }
  },
  43559: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    class WI {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RI = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = RI, !II && (II = RI.createTexture(), !II)) throw new Error("Unable to create webGL texture");
        this.set(II)
      }
      setUsage() {}
      set(II) {
        this._webGLTexture = II
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(II) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(II)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const II of this._MSAARenderBuffers) this._context.deleteRenderbuffer(II);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[II] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  43527: (II, RI, sI) => {
    sI.d(RI, {
      e: () => EI
    });
    var WI = sI(40266),
      QI = sI(43475),
      TI = sI(40261),
      eI = sI(41907),
      gI = sI(40255),
      MI = sI(43529);
    class OI {
      constructor() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, II && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(II) {
        this._zOffset !== II && (this._zOffset = II, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(II) {
        this._zOffsetUnits !== II && (this._zOffsetUnits = II, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(II) {
        this._cullFace !== II && (this._cullFace = II, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(II) {
        this._cull !== II && (this._cull = II, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(II) {
        this._depthFunc !== II && (this._depthFunc = II, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(II) {
        this._depthMask !== II && (this._depthMask = II, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(II) {
        this._depthTest !== II && (this._depthTest = II, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(II) {
        this._frontFace !== II && (this._frontFace = II, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(II) {
        this.isDirty && (this._isCullDirty && (this.cull ? II.enable(II.CULL_FACE) : II.disable(II.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (II.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (II.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? II.enable(II.DEPTH_TEST) : II.disable(II.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (II.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (II.enable(II.POLYGON_OFFSET_FILL), II.polygonOffset(this.zOffset, this.zOffsetUnits)) : II.disable(II.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (II.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class lI {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(II) {
        this._func !== II && (this._func = II, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(II) {
        this._backFunc !== II && (this._backFunc = II, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(II) {
        this._funcRef !== II && (this._funcRef = II, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(II) {
        this._funcMask !== II && (this._funcMask = II, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(II) {
        this._opStencilFail !== II && (this._opStencilFail = II, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(II) {
        this._opDepthFail !== II && (this._opDepthFail = II, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(II) {
        this._opStencilDepthPass !== II && (this._opStencilDepthPass = II, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(II) {
        this._backOpStencilFail !== II && (this._backOpStencilFail = II, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(II) {
        this._backOpDepthFail !== II && (this._backOpDepthFail = II, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(II) {
        this._backOpStencilDepthPass !== II && (this._backOpStencilDepthPass = II, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(II) {
        this._mask !== II && (this._mask = II, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(II) {
        this._enabled !== II && (this._enabled = II, this._isStencilTestDirty = !0)
      }
      constructor() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, II && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(II) {
        if (!II) return;
        const RI = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = RI ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = RI ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = RI ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = RI ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = RI ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = RI ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = RI ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = RI ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = RI ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = RI ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = RI ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = RI ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? II.enable(II.STENCIL_TEST) : II.disable(II.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (II.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (II.stencilFuncSeparate(II.FRONT, this.func, this.funcRef, this.funcMask), II.stencilFuncSeparate(II.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (II.stencilOpSeparate(II.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), II.stencilOpSeparate(II.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class AI {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = AI.ALWAYS, this.opStencilFail = AI.KEEP, this.opDepthFail = AI.KEEP, this.opStencilDepthPass = AI.REPLACE, this.backFunc = AI.ALWAYS, this.backOpStencilFail = AI.KEEP, this.backOpDepthFail = AI.KEEP, this.backOpStencilDepthPass = AI.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(II) {
        this.func = II
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(II) {
        this.backFunc = II
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(II) {
        this.funcRef = II
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(II) {
        this.funcMask = II
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(II) {
        this.opStencilFail = II
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(II) {
        this.opDepthFail = II
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(II) {
        this.opStencilDepthPass = II
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(II) {
        this.backOpStencilFail = II
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(II) {
        this.backOpDepthFail = II
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(II) {
        this.backOpStencilDepthPass = II
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(II) {
        this.mask = II
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(II) {
        this.enabled = II
      }
    }
    AI.ALWAYS = 519, AI.KEEP = 7680, AI.REPLACE = 7681;
    var cI = sI(43538),
      zI = sI(43516),
      JI = sI(43459),
      qI = sI(43499),
      XI = sI(43512);

    function wI(II, RI) {
      if (RI) {
        const {
          requestAnimationFrame: sI
        } = RI;
        if ("function" === typeof sI) return sI(II)
      }
      if ((0, qI.l)()) {
        const {
          requestAnimationFrame: sI
        } = RI || window;
        if ("function" === typeof sI) return sI(II)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(II);
      return setTimeout(II, 16)
    }
    class EI {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(II) {
        return this._shaderProcessor
      }
      _resetAlphaMode() {
        this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
      }
      get shaderPlatformName() {
        return this._shaderPlatformName
      }
      _clearEmptyResources() {
        this._emptyTexture = null, this._emptyCubeTexture = null, this._emptyTexture3D = null, this._emptyTexture2DArray = null
      }
      get OeI() {
        return this._useReverseDepthBuffer
      }
      set OeI(II) {
        II !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = II, this._depthCullingState.depthFunc = II ? 518 : 515)
      }
      setColorWrite(II) {
        II !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = II)
      }
      getColorWrite() {
        return this._colorWrite
      }
      get depthCullingState() {
        return this._depthCullingState
      }
      get alphaState() {
        return this._alphaState
      }
      get stencilState() {
        return this._stencilState
      }
      get stencilStateComposer() {
        return this._stencilStateComposer
      }
      _getGlobalDefines(II) {
        if (II) return this.isNDCHalfZRange ? II.IS_NDC_HALF_ZRANGE = "" : delete II.IS_NDC_HALF_ZRANGE, this.OeI ? II.USE_REVERSE_DEPTHBUFFER = "" : delete II.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? II.USE_EXACT_SRGB_CONVERSIONS = "" : delete II.USE_EXACT_SRGB_CONVERSIONS);
        {
          let II = "";
          return this.isNDCHalfZRange && (II += "#define IS_NDC_HALF_ZRANGE"), this.OeI && (II && (II += "\n"), II += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (II && (II += "\n"), II += "#define USE_EXACT_SRGB_CONVERSIONS"), II
        }
      }
      _rebuildInternalTextures() {
        const II = this._internalTexturesCache.slice();
        for (const RI of II) RI._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const II = this._renderTargetWrapperCache.slice();
        for (const RI of II) RI.textures?.some((II => 15 === II.source)) || RI._rebuild()
      }
      _rebuildEffects() {
        for (const II in this._compiledEffects) {
          const RI = this._compiledEffects[II];
          RI._pipelineContext = null, RI._prepareEffect()
        }
        QI.b.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        eI.c.Warn(this.name + " context successfully restored."), this.FJ.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(II) {
        setTimeout((() => {
          this._clearEmptyResources();
          const RI = this._depthCullingState.depthTest,
            sI = this._depthCullingState.depthFunc,
            WI = this._depthCullingState.depthMask,
            QI = this._stencilState.stencilTest;
          II(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = RI, this._depthCullingState.depthFunc = sI, this._depthCullingState.depthMask = WI, this._stencilState.stencilTest = QI, this._flagContextRestored()
        }), 0)
      }
      get rC() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(II) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(II) {}
      getClassName() {
        return "AbstractEngine"
      }
      get emptyTexture() {
        return this._emptyTexture || (this._emptyTexture = this.createRawTexture(new Uint8Array(4), 1, 1, 5, !1, !1, 1)), this._emptyTexture
      }
      get emptyTexture3D() {
        return this._emptyTexture3D || (this._emptyTexture3D = this.createRawTexture3D(new Uint8Array(4), 1, 1, 1, 5, !1, !1, 1)), this._emptyTexture3D
      }
      get emptyTexture2DArray() {
        return this._emptyTexture2DArray || (this._emptyTexture2DArray = this.createRawTexture2DArray(new Uint8Array(4), 1, 1, 1, 5, !1, !1, 1)), this._emptyTexture2DArray
      }
      get emptyCubeTexture() {
        if (!this._emptyCubeTexture) {
          const II = new Uint8Array(4),
            RI = [II, II, II, II, II, II];
          this._emptyCubeTexture = this.createRawCubeTexture(RI, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(II) {
        this._framebufferDimensionsObject = II
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(II) {
        if (!II) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const RI = this._activeRenderLoops.indexOf(II);
        RI >= 0 && (this._activeRenderLoops.splice(RI, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: II
            } = this.customAnimationFrameRequester;
            II && II(this.customAnimationFrameRequester.DJ), delete this.customAnimationFrameRequester.DJ
          }
        } else if (0 !== this._frameHandler) {
          const II = this._frameHandler;
          if (this._frameHandler = 0, (0, qI.l)()) {
            const {
              cancelAnimationFrame: RI
            } = this.getHostWindow() || window;
            if ("function" === typeof RI) return RI(II)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(II);
          return clearTimeout(II)
        }
      }
      iK() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      vA() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(II) {
        this._maxFPS = II, void 0 !== II && (this._minFrameTime = II <= 0 ? Number.MAX_VALUE : 1e3 / II)
      }
      _isOverFrameTime(II) {
        if (!II || void 0 === this._maxFPS) return !1;
        const RI = II - this._lastFrameTime;
        return this._lastFrameTime = II, this._renderAccumulator += RI, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(II) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(II)) {
          let II = !0;
          (this.rC || !this.renderEvenInBackground && this._windowIsBackground) && (II = !1), II && (this.iK(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.vA())
        }
      }
      _renderLoop(II) {
        this._processFrame(II), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let II = 0; II < this._activeRenderLoops.length; II++) {
          (0, this._activeRenderLoops[II])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(II, RI) {
        return wI(II, RI)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.DJ = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.DJ) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(II) {
        -1 === this._activeRenderLoops.indexOf(II) && (this._activeRenderLoops.push(II), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(II) {
        this._depthCullingState.depthTest = II
      }
      setZOffset(II) {
        this._depthCullingState.zOffset = this.OeI ? -II : II
      }
      getZOffset() {
        const II = this._depthCullingState.zOffset;
        return this.OeI ? -II : II
      }
      setZOffsetUnits(II) {
        this._depthCullingState.zOffsetUnits = this.OeI ? -II : II
      }
      getZOffsetUnits() {
        const II = this._depthCullingState.zOffsetUnits;
        return this.OeI ? -II : II
      }
      getHostWindow() {
        return (0, qI.l)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(II) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const II of this.scenes) II._rebuildTextures();
        for (const II of this._virtualScenes) II._rebuildTextures()
      }
      _releaseRenderTargetWrapper(II) {
        const RI = this._renderTargetWrapperCache.indexOf(II); - 1 !== RI && this._renderTargetWrapperCache.splice(RI, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(II, RI, sI) {
        const WI = RI || this.getRenderWidth(),
          QI = sI || this.getRenderHeight(),
          TI = II.x || 0,
          eI = II.y || 0;
        this._cachedViewport = II, this._viewport(TI * WI, eI * QI, WI * II.width, QI * II.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(II) {
        return new Path2D(II)
      }
      get description() {
        let II = this.name + this.version;
        return this._caps.parallelShaderCompile && (II += " - Parallel shader compilation"), II
      }
      _createTextureBase(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          gI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          MI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          OI = arguments.length > 7 ? arguments[7] : void 0,
          lI = arguments.length > 8 ? arguments[8] : void 0,
          AI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          cI = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          zI = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          qI = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          XI = arguments.length > 13 ? arguments[13] : void 0,
          wI = arguments.length > 14 ? arguments[14] : void 0,
          kI = arguments.length > 15 ? arguments[15] : void 0;
        const bI = "data:" === (II = II || "").substring(0, 5),
          xI = "blob:" === II.substring(0, 5),
          SI = bI && -1 !== II.indexOf(";base64,"),
          HI = cI || new JI.c(this, 1);
        HI !== cI && (HI.label = II.substring(0, 60));
        const pI = II;
        !this._transformTextureUrl || SI || cI || AI || (II = this._transformTextureUrl(II)), pI !== II && (HI._originalUrl = pI);
        const vI = II.lastIndexOf(".");
        let KI = qI || (vI > -1 ? II.substring(vI).toLowerCase() : "");
        KI.indexOf("?") > -1 && (KI = KI.split("?")[0]);
        const rI = EI.GetCompatibleTextureLoader(KI, XI);
        WI && WI.addPendingData(HI), HI.url = II, HI.generateMipMaps = !RI, HI.samplingMode = QI, HI.invertY = sI, HI._useSRGBBuffer = this._getUseSRGBBuffer(!!kI, RI), this._doNotHandleContextLost || (HI._buffer = AI);
        let dI = null;
        gI && !cI && (dI = HI.onLoadedObservable.add(gI)), cI || this._internalTexturesCache.push(HI);
        const jI = (sI, cI) => {
          WI && WI.removePendingData(HI), II === pI ? (dI && HI.onLoadedObservable.remove(dI), TI.e.UseFallbackTexture && II !== TI.e.FallbackTexture && this._createTextureBase(TI.e.FallbackTexture, RI, HI.invertY, WI, QI, null, MI, OI, lI, AI, HI), sI = (sI || "Unknown error") + (TI.e.UseFallbackTexture ? " - Fallback texture was used" : ""), HI.onErrorObservable.notifyObservers({
            message: sI,
            exception: cI
          }), MI && MI(sI, cI)) : (eI.c.Warn(`Failed to load ${II}, falling back to ${pI}`), this._createTextureBase(pI, RI, HI.invertY, WI, QI, gI, MI, OI, lI, AI, HI, zI, qI, XI, wI, kI))
        };
        if (rI) {
          const RI = async II => {
            (await rI).loadData(II, HI, ((II, RI, sI, TI, eI, gI) => {
              gI ? jI("TextureLoader failed to load data") : OI(HI, KI, WI, {
                width: II,
                height: RI
              }, HI.invertY, !sI, TI, (() => (eI(), !1)), QI)
            }), wI)
          };
          if (AI) {
            const II = async II => {
              try {
                await RI(II)
              } catch (sI) {
                jI("Failed to parse texture data", sI)
              }
            };
            AI instanceof ArrayBuffer ? II(new Uint8Array(AI)) : ArrayBuffer.isView(AI) ? II(AI) : MI && MI("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(II, (async II => {
            try {
              await RI(new Uint8Array(II))
            } catch (sI) {
              jI("Failed to parse texture data", sI)
            }
          }), void 0, WI ? WI.offlineProvider : void 0, !0, ((II, RI) => {
            jI("Unable to load " + (II && II.responseURL, RI))
          }))
        } else {
          const sI = II => {
            xI && !this._doNotHandleContextLost && (HI._buffer = II), OI(HI, KI, WI, II, HI.invertY, RI, !1, lI, QI)
          };
          !bI || SI ? AI && ("string" === typeof AI.decoding || AI.close) ? sI(AI) : EI._FileToolsLoadImage(II || "", sI, jI, WI ? WI.offlineProvider : null, XI, HI.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof AI || AI instanceof ArrayBuffer || ArrayBuffer.isView(AI) || AI instanceof Blob ? EI._FileToolsLoadImage(AI, sI, jI, WI ? WI.offlineProvider : null, XI, HI.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : AI && sI(AI)
        }
        return HI
      }
      _rebuildBuffers() {
        for (const II of this._uniformBuffers) II._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, qI.e)() ? document : null
      }
      getLoadedTexturesCache() {
        return this._internalTexturesCache
      }
      clearInternalTexturesCache() {
        this._internalTexturesCache.length = 0
      }
      getCaps() {
        return this._caps
      }
      resetTextureCache() {
        for (const II in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, II) && (this._boundTexturesCache[II] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(II) {
        this._name = II
      }
      static get NpmPackage() {
        return "babylonjs@9.28.0"
      }
      static get Version() {
        return "9.28.0"
      }
      getRenderingCanvas() {
        return this._renderingCanvas
      }
      getAudioContext() {
        return this._audioContext
      }
      getAudioDestination() {
        return this._audioDestination
      }
      setHardwareScalingLevel(II) {
        this._hardwareScalingLevel = II, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(II) {
        this._doNotHandleContextLost = II
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(II, RI, sI) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new OI, this._stencilStateComposer = new lI, this._stencilState = new AI, this._alphaState = new cI.b(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new WI.d, this.onCanvasFocusObservable = new WI.d, this.onNewSceneAddedObservable = new WI.d, this.onResizeObservable = new WI.d, this.onCanvasPointerOutObservable = new WI.d, this.onEffectErrorObservable = new WI.d, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new WI.d, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = II => this._renderLoop(II), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new WI.d, this.onAfterShaderCompilationObservable = new WI.d, this.onBeginFrameObservable = new WI.d, this.onEndFrameObservable = new WI.d, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new WI.d, this.FJ = new WI.d, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.aU = new WI.d, this.onReleaseEffectsObservable = new WI.d, TI.e.Instances.push(this), this.startTime = MI.d.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, gI.d.SetMatrixPrecision(!!RI.useLargeWorldRendering || !!RI.useHighPrecisionMatrix), (0, qI.i)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), RI.antialias = II ?? RI.antialias, RI.deterministicLockstep = RI.deterministicLockstep ?? !1, RI.lockstepMaxSteps = RI.lockstepMaxSteps ?? 4, RI.timeStep = RI.timeStep ?? 1 / 60, RI.stencil = RI.stencil ?? !0, this._audioContext = RI.audioEngineOptions?.audioContext ?? null, this._audioDestination = RI.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = RI.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!RI.doNotHandleContextLost, this._isStencilEnable = !!RI.stencil, this.useExactSrgbConversions = RI.useExactSrgbConversions ?? !1, this.canvasTabIndex = RI.canvasTabIndex ?? this.canvasTabIndex;
        const QI = (0, qI.l)() && window.devicePixelRatio || 1,
          eI = RI.limitDeviceRatio || QI;
        sI = sI || RI.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = sI, this._hardwareScalingLevel = sI ? 1 / Math.min(eI, QI) : 1, this._lastDevicePixelRatio = QI, this._creationOptions = RI
      }
      resize() {
        let II, RI, sI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const II = (0, qI.l)() && window.devicePixelRatio || 1,
            RI = this._lastDevicePixelRatio / II;
          this._lastDevicePixelRatio = II, this._hardwareScalingLevel *= RI
        }
        if ((0, qI.l)() && (0, qI.e)())
          if (this._renderingCanvas) {
            const sI = this._renderingCanvas.getBoundingClientRect?.();
            II = this._renderingCanvas.clientWidth || sI?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, RI = this._renderingCanvas.clientHeight || sI?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else II = window.innerWidth, RI = window.innerHeight;
        else II = this._renderingCanvas ? this._renderingCanvas.width : 100, RI = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(II / this._hardwareScalingLevel, RI / this._hardwareScalingLevel, sI)
      }
      setSize(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (II |= 0, RI |= 0, !sI && this._renderingCanvas.width === II && this._renderingCanvas.height === RI) return !1;
        if (this._renderingCanvas.width = II, this._renderingCanvas.height = RI, this.scenes) {
          for (let II = 0; II < this.scenes.length; II++) {
            const RI = this.scenes[II];
            for (let II = 0; II < RI.cameras.length; II++) {
              RI.cameras[II]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI, AI) {
        throw (0, zI.l)("engine.rawTexture")
      }
      createRawCubeTexture(II, RI, sI, WI, QI, TI, eI, gI) {
        throw (0, zI.l)("engine.rawTexture")
      }
      createRawTexture3D(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI) {
        throw (0, zI.l)("engine.rawTexture")
      }
      createRawTexture2DArray(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI, AI) {
        throw (0, zI.l)("engine.rawTexture")
      }
      _sharedInit(II) {
        this._renderingCanvas = II
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const II = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== II.indexOf("Mobile") || -1 !== II.indexOf("Mac") && (0, qI.e)() && "ontouchend" in document
        }, this._checkForMobile(), (0, qI.l)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(II) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(II, !1)
      }
      getFps() {
        return this._fps
      }
      getDeltaTime() {
        return this._deltaTime
      }
      isDeterministicLockStep() {
        return this._deterministicLockstep
      }
      getLockstepMaxSteps() {
        return this._lockstepMaxSteps
      }
      getTimeStep() {
        return 1e3 * this._timeStep
      }
      _createImageBitmapFromSource(II, RI) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(II, RI) {
        return createImageBitmap(II, RI)
      }
      resizeImageBitmap(II, RI, sI) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(II) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(II, RI) {
        if ("undefined" === typeof document) return new OffscreenCanvas(II, RI);
        const sI = document.createElement("canvas");
        return sI.width = II, sI.height = RI, sI
      }
      createCanvas(II, RI) {
        return EI._CreateCanvas(II, RI)
      }
      static _FileToolsLoadImage(II, RI, sI, WI, QI, TI, eI) {
        if (!XI.b.loadImage) throw (0, zI.l)("FileTools");
        return XI.b.loadImage(II, RI, sI, WI, QI, TI, eI)
      }
      _loadFile(II, RI, sI, WI, QI, TI) {
        const eI = (0, XI.g)(II, RI, sI, WI, QI, TI);
        return this._activeRequests.push(eI), eI.onCompleteObservable.add((() => {
          const II = this._activeRequests.indexOf(eI); - 1 !== II && this._activeRequests.splice(II, 1)
        })), eI
      }
      static _FileToolsLoadFile(II, RI, sI, WI, QI, TI) {
        if (XI.b.loadFile) return XI.b.loadFile(II, RI, sI, WI, QI, TI);
        throw (0, zI.l)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), QI.b.ResetCache();
        for (const RI of this._activeRequests) RI.abort();
        this._boundRenderFunction = null, this.aU.notifyObservers(this), this.aU.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, qI.l)() && window.removeEventListener("resize", this._checkForMobile);
        const II = TI.e.Instances.indexOf(this);
        II >= 0 && TI.e.Instances.splice(II, 1), TI.e.Instances.length || (TI.e.OnEnginesDisposedObservable.notifyObservers(this), TI.e.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(II) {
        throw (0, zI.l)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(II, RI) {
        for (let sI = 0; sI < TI.e.Instances.length; sI++) {
          const WI = TI.e.Instances[sI];
          for (let sI = 0; sI < WI.scenes.length; sI++) WI.scenes[sI].markAllMaterialsAsDirty(II, RI)
        }
      }
      static GetCompatibleTextureLoader(II, RI) {
        return null
      }
    }
    EI._RenderPassIdCounter = 0, EI._RescalePostProcessFactory = null, EI.CollisionsEpsilon = .001, EI.QueueNewFrame = wI
  },
  43483: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI
    });
    class WI {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? WI.ShadersRepository : WI.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? WI.ShadersStore : WI.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? WI.IncludesShadersStore : WI.IncludesShadersStoreWGSL
      }
    }
    WI.ShadersRepository = "src/Shaders/", WI.ShadersStore = {}, WI.IncludesShadersStore = {}, WI.ShadersRepositoryWGSL = "src/ShadersWGSL/", WI.ShadersStoreWGSL = {}, WI.IncludesShadersStoreWGSL = {}
  },
  43504: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI,
      g: () => kI,
      i: () => JI,
      m: () => zI,
      o: () => qI,
      p: () => EI,
      q: () => AI,
      u: () => OI,
      x: () => lI,
      z: () => MI,
      B: () => gI
    });
    class WI {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(II) {
        II && this.program && II(this.program)
      }
      setEngine(II) {
        this.engine = II
      }
      _fillEffectInformation(II, RI, sI, WI, QI, TI, eI, gI) {
        const MI = this.engine;
        if (MI.supportsUniformBuffers)
          for (const lI in RI) II.bindUniformBlock(lI, RI[lI]);
        let OI;
        for (this.engine.getUniforms(this, sI).forEach(((II, RI) => {
            WI[sI[RI]] = II
          })), this._uniforms = WI, OI = 0; OI < QI.length; OI++) {
          null == II.getUniform(QI[OI]) && (QI.splice(OI, 1), OI--)
        }
        QI.forEach(((II, RI) => {
          TI[II] = RI
        }));
        for (const lI of MI.getAttributes(this, eI)) gI.push(lI)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(II, RI) {
        const sI = this._valueCache[II],
          WI = RI.updateFlag;
        if (void 0 !== sI && sI === WI) return !1;
        const QI = RI.AeI();
        let TI = this._matrixValueCache[II];
        if (void 0 !== sI && null !== sI && void 0 !== TI) {
          let RI = !0;
          for (let II = 15; II >= 0; II--)
            if (TI[II] !== QI[II]) {
              RI = !1;
              break
            } if (RI) return this._valueCache[II] = WI, !1
        }
        return void 0 === TI && (TI = this._matrixValueCache[II] = new Float32Array(16)), TI.set(QI), this._valueCache[II] = WI, !0
      }
      _cacheFloat2(II, RI, sI) {
        let WI = this._valueCache[II];
        if (!WI || 2 !== WI.length) return WI = [RI, sI], this._valueCache[II] = WI, !0;
        let QI = !1;
        return WI[0] !== RI && (WI[0] = RI, QI = !0), WI[1] !== sI && (WI[1] = sI, QI = !0), QI
      }
      _cacheFloat3(II, RI, sI, WI) {
        let QI = this._valueCache[II];
        if (!QI || 3 !== QI.length) return QI = [RI, sI, WI], this._valueCache[II] = QI, !0;
        let TI = !1;
        return QI[0] !== RI && (QI[0] = RI, TI = !0), QI[1] !== sI && (QI[1] = sI, TI = !0), QI[2] !== WI && (QI[2] = WI, TI = !0), TI
      }
      _cacheFloat4(II, RI, sI, WI, QI) {
        let TI = this._valueCache[II];
        if (!TI || 4 !== TI.length) return TI = [RI, sI, WI, QI], this._valueCache[II] = TI, !0;
        let eI = !1;
        return TI[0] !== RI && (TI[0] = RI, eI = !0), TI[1] !== sI && (TI[1] = sI, eI = !0), TI[2] !== WI && (TI[2] = WI, eI = !0), TI[3] !== QI && (TI[3] = QI, eI = !0), eI
      }
      setInt(II, RI) {
        const sI = this._valueCache[II];
        void 0 !== sI && sI === RI || this.engine.setInt(this._uniforms[II], RI) && (this._valueCache[II] = RI)
      }
      setInt2(II, RI, sI) {
        this._cacheFloat2(II, RI, sI) && (this.engine.setInt2(this._uniforms[II], RI, sI) || (this._valueCache[II] = null))
      }
      setInt3(II, RI, sI, WI) {
        this._cacheFloat3(II, RI, sI, WI) && (this.engine.setInt3(this._uniforms[II], RI, sI, WI) || (this._valueCache[II] = null))
      }
      setInt4(II, RI, sI, WI, QI) {
        this._cacheFloat4(II, RI, sI, WI, QI) && (this.engine.setInt4(this._uniforms[II], RI, sI, WI, QI) || (this._valueCache[II] = null))
      }
      setIntArray(II, RI) {
        this._valueCache[II] = null, this.engine.setIntArray(this._uniforms[II], RI)
      }
      setIntArray2(II, RI) {
        this._valueCache[II] = null, this.engine.setIntArray2(this._uniforms[II], RI)
      }
      setIntArray3(II, RI) {
        this._valueCache[II] = null, this.engine.setIntArray3(this._uniforms[II], RI)
      }
      setIntArray4(II, RI) {
        this._valueCache[II] = null, this.engine.setIntArray4(this._uniforms[II], RI)
      }
      setUInt(II, RI) {
        const sI = this._valueCache[II];
        void 0 !== sI && sI === RI || this.engine.setUInt(this._uniforms[II], RI) && (this._valueCache[II] = RI)
      }
      setUInt2(II, RI, sI) {
        this._cacheFloat2(II, RI, sI) && (this.engine.setUInt2(this._uniforms[II], RI, sI) || (this._valueCache[II] = null))
      }
      setUInt3(II, RI, sI, WI) {
        this._cacheFloat3(II, RI, sI, WI) && (this.engine.setUInt3(this._uniforms[II], RI, sI, WI) || (this._valueCache[II] = null))
      }
      setUInt4(II, RI, sI, WI, QI) {
        this._cacheFloat4(II, RI, sI, WI, QI) && (this.engine.setUInt4(this._uniforms[II], RI, sI, WI, QI) || (this._valueCache[II] = null))
      }
      setUIntArray(II, RI) {
        this._valueCache[II] = null, this.engine.setUIntArray(this._uniforms[II], RI)
      }
      setUIntArray2(II, RI) {
        this._valueCache[II] = null, this.engine.setUIntArray2(this._uniforms[II], RI)
      }
      setUIntArray3(II, RI) {
        this._valueCache[II] = null, this.engine.setUIntArray3(this._uniforms[II], RI)
      }
      setUIntArray4(II, RI) {
        this._valueCache[II] = null, this.engine.setUIntArray4(this._uniforms[II], RI)
      }
      setArray(II, RI) {
        this._valueCache[II] = null, this.engine.setArray(this._uniforms[II], RI)
      }
      setArray2(II, RI) {
        this._valueCache[II] = null, this.engine.setArray2(this._uniforms[II], RI)
      }
      setArray3(II, RI) {
        this._valueCache[II] = null, this.engine.setArray3(this._uniforms[II], RI)
      }
      setArray4(II, RI) {
        this._valueCache[II] = null, this.engine.setArray4(this._uniforms[II], RI)
      }
      setMatrices(II, RI) {
        RI && (this._valueCache[II] = null, this.engine.setMatrices(this._uniforms[II], RI))
      }
      setMatrix(II, RI) {
        this._cacheMatrix(II, RI) && (this.engine.setMatrices(this._uniforms[II], RI.AeI()) || (this._valueCache[II] = null))
      }
      setMatrix3x3(II, RI) {
        this._valueCache[II] = null, this.engine.setMatrix3x3(this._uniforms[II], RI)
      }
      setMatrix2x2(II, RI) {
        this._valueCache[II] = null, this.engine.setMatrix2x2(this._uniforms[II], RI)
      }
      setFloat(II, RI) {
        const sI = this._valueCache[II];
        void 0 !== sI && sI === RI || this.engine.setFloat(this._uniforms[II], RI) && (this._valueCache[II] = RI)
      }
      setVector2(II, RI) {
        this._cacheFloat2(II, RI.x, RI.y) && (this.engine.setFloat2(this._uniforms[II], RI.x, RI.y) || (this._valueCache[II] = null))
      }
      setFloat2(II, RI, sI) {
        this._cacheFloat2(II, RI, sI) && (this.engine.setFloat2(this._uniforms[II], RI, sI) || (this._valueCache[II] = null))
      }
      setVector3(II, RI) {
        this._cacheFloat3(II, RI.x, RI.y, RI.z) && (this.engine.setFloat3(this._uniforms[II], RI.x, RI.y, RI.z) || (this._valueCache[II] = null))
      }
      setFloat3(II, RI, sI, WI) {
        this._cacheFloat3(II, RI, sI, WI) && (this.engine.setFloat3(this._uniforms[II], RI, sI, WI) || (this._valueCache[II] = null))
      }
      setVector4(II, RI) {
        this._cacheFloat4(II, RI.x, RI.y, RI.z, RI.w) && (this.engine.setFloat4(this._uniforms[II], RI.x, RI.y, RI.z, RI.w) || (this._valueCache[II] = null))
      }
      setQuaternion(II, RI) {
        this._cacheFloat4(II, RI.x, RI.y, RI.z, RI.w) && (this.engine.setFloat4(this._uniforms[II], RI.x, RI.y, RI.z, RI.w) || (this._valueCache[II] = null))
      }
      setFloat4(II, RI, sI, WI, QI) {
        this._cacheFloat4(II, RI, sI, WI, QI) && (this.engine.setFloat4(this._uniforms[II], RI, sI, WI, QI) || (this._valueCache[II] = null))
      }
      setColor3(II, RI) {
        this._cacheFloat3(II, RI.r, RI.g, RI.b) && (this.engine.setFloat3(this._uniforms[II], RI.r, RI.g, RI.b) || (this._valueCache[II] = null))
      }
      setColor4(II, RI, sI) {
        this._cacheFloat4(II, RI.r, RI.g, RI.b, sI) && (this.engine.setFloat4(this._uniforms[II], RI.r, RI.g, RI.b, sI) || (this._valueCache[II] = null))
      }
      setDirectColor4(II, RI) {
        this._cacheFloat4(II, RI.r, RI.g, RI.b, RI.a) && (this.engine.setFloat4(this._uniforms[II], RI.r, RI.g, RI.b, RI.a) || (this._valueCache[II] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var QI = sI(43512);
    const TI = new WeakMap,
      eI = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function gI(II) {
      let RI = TI.get(II);
      if (!RI) {
        if (!II) return eI;
        RI = {
          _webGLVersion: II.TEXTURE_BINDING_3D ? 2 : 1,
          _context: II,
          parallelShaderCompile: II.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, TI.set(II, RI)
      }
      return RI
    }

    function MI(II) {
      TI.delete(II)
    }

    function OI(II, RI, sI, WI, QI, TI) {
      const eI = gI(WI);
      TI || (TI = eI._createShaderProgramInjection ?? cI);
      return TI(II, wI(RI, "vertex", WI, eI._contextWasLost), wI(sI, "fragment", WI, eI._contextWasLost), WI, QI, eI.validateShaderPrograms)
    }

    function lI(II, RI, sI, WI, QI) {
      let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        eI = arguments.length > 6 ? arguments[6] : void 0;
      const MI = gI(QI);
      eI || (eI = MI._createShaderProgramInjection ?? cI);
      const OI = MI._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return eI(II, XI(RI, "vertex", WI, OI, QI, MI._contextWasLost), XI(sI, "fragment", WI, OI, QI, MI._contextWasLost), QI, TI, MI.validateShaderPrograms)
    }

    function AI(II, RI) {
      const sI = new WI,
        QI = gI(II);
      return QI.parallelShaderCompile && !QI.disableParallelShaderCompile && (sI.isParallelCompiled = !0), sI.context = QI._context, sI
    }

    function cI(II, RI, sI, WI) {
      let QI = arguments.length > 5 ? arguments[5] : void 0;
      const TI = WI.createProgram();
      if (II.program = TI, !TI) throw new Error("Unable to create program");
      return WI.attachShader(TI, RI), WI.attachShader(TI, sI), WI.linkProgram(TI), II.context = WI, II.vertexShader = RI, II.fragmentShader = sI, II.isParallelCompiled || JI(II, WI, QI), TI
    }

    function zI(II, RI, sI) {
      const WI = II;
      if (WI._isDisposed) return !1;
      const QI = gI(RI);
      return !!(QI && QI.parallelShaderCompile && QI.parallelShaderCompile.COMPLETION_STATUS_KHR && WI.program && RI.getProgramParameter(WI.program, QI.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (JI(WI, RI, sI), !0)
    }

    function JI(II, RI, sI) {
      const WI = II.context,
        QI = II.vertexShader,
        TI = II.fragmentShader,
        eI = II.program;
      if (!WI.getProgramParameter(eI, WI.LINK_STATUS)) {
        if (!RI.getShaderParameter(QI, RI.COMPILE_STATUS)) {
          const sI = RI.getShaderInfoLog(QI);
          if (sI) throw II.vertexCompilationError = sI, new Error("VERTEX SHADER " + sI)
        }
        if (!RI.getShaderParameter(TI, RI.COMPILE_STATUS)) {
          const sI = RI.getShaderInfoLog(TI);
          if (sI) throw II.fragmentCompilationError = sI, new Error("FRAGMENT SHADER " + sI)
        }
        const sI = WI.getProgramInfoLog(eI);
        if (sI) throw II.programLinkError = sI, new Error(sI)
      }
      if (sI) {
        WI.validateProgram(eI);
        if (!WI.getProgramParameter(eI, WI.VALIDATE_STATUS)) {
          const RI = WI.getProgramInfoLog(eI);
          if (RI) throw II.programValidationError = RI, new Error(RI)
        }
      }
      WI.deleteShader(QI), WI.deleteShader(TI), II.vertexShader = void 0, II.fragmentShader = void 0, II.onCompiled && (II.onCompiled(), II.onCompiled = void 0)
    }

    function qI(II, RI, sI, WI, QI, TI, eI, MI, AI) {
      let cI = arguments.length > 10 ? arguments[10] : void 0,
        zI = arguments.length > 11 ? arguments[11] : void 0,
        JI = arguments.length > 12 ? arguments[12] : void 0;
      const qI = gI(II.context);
      zI || (zI = qI.createRawShaderProgramInjection ?? OI), JI || (JI = qI.createShaderProgramInjection ?? lI);
      const XI = II;
      XI.program = WI ? zI(XI, RI, sI, XI.context, AI) : JI(XI, RI, sI, MI, XI.context, AI), XI.program.__SPECTOR_rebuildProgram = eI, cI()
    }

    function XI(II, RI, sI, WI, TI, eI) {
      return wI((0, QI.c)(II, sI, WI), RI, TI, eI)
    }

    function wI(II, RI, sI, WI) {
      const QI = sI.createShader("vertex" === RI ? sI.VERTEX_SHADER : sI.FRAGMENT_SHADER);
      if (!QI) {
        let II, QI = sI.NO_ERROR;
        for (;
          (II = sI.getError()) !== sI.NO_ERROR;) QI = II;
        throw new Error(`Something went wrong while creating a gl ${RI} shader object. gl error=${QI}, gl isContextLost=${sI.isContextLost()}, _contextWasLost=${WI}`)
      }
      return sI.shaderSource(QI, II), sI.compileShader(QI), QI
    }

    function EI(II, RI) {
      RI.useProgram(II)
    }

    function kI(II, RI) {
      const sI = II;
      if (!sI.isParallelCompiled) return void RI(II);
      const WI = sI.onCompiled;
      sI.onCompiled = () => {
        WI?.(), RI(II)
      }
    }
  },
  43469: (II, RI, sI) => {
    sI.d(RI, {
      ThinEngine: () => xI
    });
    var WI = sI(43475),
      QI = sI(43504),
      TI = sI(43527),
      eI = sI(43544),
      gI = sI(41907),
      MI = sI(43499);
    class OI {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(II, RI, sI, WI, QI) {
        if (QI.drawBuffersExtensionDisabled) {
          const RI = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          II = II.replace(RI, "")
        }
        return II
      }
    }
    const lI = /(flat\s)?\s*varying\s*.*/;
    class AI {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(II) {
        return II.replace("attribute", "in")
      }
      varyingCheck(II, RI) {
        return lI.test(II)
      }
      varyingProcessor(II, RI) {
        return II.replace("varying", RI ? "in" : "out")
      }
      postProcessor(II, RI, sI) {
        const WI = -1 !== II.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (II = (II = II.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), sI) {
          const sI = -1 !== II.search(/layout *\(location *= *0\) *out/g),
            QI = -1 !== RI.indexOf("#define DUAL_SOURCE_BLENDING"),
            TI = QI ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          QI && (II = "#extension GL_EXT_blend_func_extended : require\n" + II), II = (II = (II = (II = (II = (II = (II = II.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (WI || sI ? "" : TI) + "void main(")
        } else {
          RI.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (II = "invariant gl_Position;\n" + II);
          if (-1 !== RI.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + II
        }
        return II
      }
    }
    var cI = sI(43547),
      zI = sI(43554),
      JI = sI(43559),
      qI = sI(43459),
      XI = sI(43512),
      wI = sI(43492),
      EI = sI(43567),
      kI = sI(43538);
    class bI {}
    class xI extends TI.e {
      get name() {
        return this._name
      }
      set name(II) {
        this._name = II
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return WI.b.ShadersRepository
      }
      static set ShadersRepository(II) {
        WI.b.ShadersRepository = II
      }
      get supportsUniformBuffers() {
        return this.cq > 1 && !this.disableUniformBuffers
      }
      get needPOTTextures() {
        return this._webGLVersion < 2 || this.forcePOTTextures
      }
      get _supportsHardwareTextureRescaling() {
        return !1
      }
      snapshotRenderingReset() {
        this.snapshotRendering = !1
      }
      constructor(II, RI, sI, WI) {
        if (sI = sI || {}, super(RI ?? sI.antialias, sI, WI), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !II) return;
        let TI;
        if (II.getContext) {
          if (TI = II, void 0 === sI.preserveDrawingBuffer && (sI.preserveDrawingBuffer = !1), void 0 === sI.xrCompatible && (sI.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const II = navigator.userAgent;
            for (const RI of xI.ExceptionList) {
              const WI = RI.key,
                QI = RI.targets;
              if (new RegExp(WI).test(II)) {
                if (RI.capture && RI.captureConstraint) {
                  const sI = RI.capture,
                    WI = RI.captureConstraint,
                    QI = new RegExp(sI).exec(II);
                  if (QI && QI.length > 0) {
                    if (parseInt(QI[QI.length - 1]) >= WI) continue
                  }
                }
                for (const II of QI) switch (II) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    sI.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, QI.z)(this._gl)
            } : (this._onContextLost = II => {
              II.preventDefault(), this._contextWasLost = !0, (0, QI.z)(this._gl), gI.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, TI.addEventListener("webglcontextrestored", this._onContextRestored, !1), sI.powerPreference = sI.powerPreference || "high-performance"), TI.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (sI.xrCompatible = !1), !sI.disableWebGL2Support) try {
            this._gl = TI.getContext("webgl2", sI) || TI.getContext("experimental-webgl2", sI), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (lI) {}
          if (!this._gl) {
            if (!TI) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = TI.getContext("webgl", sI) || TI.getContext("experimental-webgl", sI)
            } catch (lI) {
              throw new Error("WebGL not supported", {
                cause: lI
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = II, TI = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const RI = this._gl.getContextAttributes();
          RI && (sI.stencil = RI.stencil)
        }
        this._sharedInit(TI), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== sI.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = sI.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let QI = 0; QI < this._caps.maxVertexAttribs; QI++) this._currentBufferPointers[QI] = new bI;
        this._shaderProcessor = this.cq > 1 ? new AI : new OI;
        const eI = `Babylon.js v${xI.Version}`;
        gI.c.Log(eI + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", eI);
        const MI = (0, QI.B)(this._gl);
        MI.validateShaderPrograms = this.validateShaderPrograms, MI.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(II) {
        return null
      }
      areAllEffectsReady() {
        for (const II in this._compiledEffects) {
          if (!this._compiledEffects[II].isReady()) return !1
        }
        return !0
      }
      _initGLContext() {
        this._caps = {
          maxTexturesImageUnits: this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),
          maxCombinedTexturesImageUnits: this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
          maxVertexTextureImageUnits: this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
          maxTextureSize: this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),
          maxSamples: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_SAMPLES) : 1,
          maxCubemapTextureSize: this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),
          maxRenderTextureSize: this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),
          maxVertexAttribs: this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),
          maxVaryingVectors: this._gl.getParameter(this._gl.MAX_VARYING_VECTORS),
          maxFragmentUniformVectors: this._gl.getParameter(this._gl.MAX_FRAGMENT_UNIFORM_VECTORS),
          maxVertexUniformVectors: this._gl.getParameter(this._gl.MAX_VERTEX_UNIFORM_VECTORS),
          shaderFloatPrecision: 0,
          parallelShaderCompile: this._gl.getExtension("KHR_parallel_shader_compile") || void 0,
          standardDerivatives: this._webGLVersion > 1 || null !== this._gl.getExtension("OES_standard_derivatives"),
          maxAnisotropy: 1,
          astc: this._gl.getExtension("WEBGL_compressed_texture_astc") || this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_astc"),
          bptc: this._gl.getExtension("EXT_texture_compression_bptc") || this._gl.getExtension("WEBKIT_EXT_texture_compression_bptc"),
          s3tc: this._gl.getExtension("WEBGL_compressed_texture_s3tc") || this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc"),
          s3tc_srgb: this._gl.getExtension("WEBGL_compressed_texture_s3tc_srgb") || this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc_srgb"),
          pvrtc: this._gl.getExtension("WEBGL_compressed_texture_pvrtc") || this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),
          etc1: this._gl.getExtension("WEBGL_compressed_texture_etc1") || this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_etc1"),
          etc2: this._gl.getExtension("WEBGL_compressed_texture_etc") || this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_etc") || this._gl.getExtension("WEBGL_compressed_texture_es3_0"),
          textureAnisotropicFilterExtension: this._gl.getExtension("EXT_texture_filter_anisotropic") || this._gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic") || this._gl.getExtension("MOZ_EXT_texture_filter_anisotropic"),
          uintIndices: this._webGLVersion > 1 || null !== this._gl.getExtension("OES_element_index_uint"),
          fragmentDepthSupported: this._webGLVersion > 1 || null !== this._gl.getExtension("EXT_frag_depth"),
          highPrecisionShaderSupported: !1,
          timerQuery: this._gl.getExtension("EXT_disjoint_timer_query_webgl2") || this._gl.getExtension("EXT_disjoint_timer_query"),
          supportOcclusionQuery: this._webGLVersion > 1,
          canUseTimestampForTimerQuery: !1,
          drawBuffersExtension: !1,
          maxMSAASamples: 1,
          colorBufferFloat: !!(this._webGLVersion > 1 && this._gl.getExtension("EXT_color_buffer_float")),
          blendFloat: null !== this._gl.getExtension("EXT_float_blend"),
          supportFloatTexturesResolve: !1,
          rg11b10ufColorRenderable: !1,
          colorBufferHalfFloat: !!(this._webGLVersion > 1 && this._gl.getExtension("EXT_color_buffer_half_float")),
          textureFloat: !!(this._webGLVersion > 1 || this._gl.getExtension("OES_texture_float")),
          textureHalfFloat: !!(this._webGLVersion > 1 || this._gl.getExtension("OES_texture_half_float")),
          textureHalfFloatRender: !1,
          textureFloatLinearFiltering: !1,
          textureFloatRender: !1,
          textureHalfFloatLinearFiltering: !1,
          vertexArrayObject: !1,
          instancedArrays: !1,
          textureLOD: !!(this._webGLVersion > 1 || this._gl.getExtension("EXT_shader_texture_lod")),
          texelFetch: 1 !== this._webGLVersion,
          blendMinMax: !1,
          multiview: this._gl.getExtension("OVR_multiview2"),
          oculusMultiview: this._gl.getExtension("OCULUS_multiview"),
          depthTextureExtension: !1,
          canUseGLInstanceID: this._webGLVersion > 1,
          canUseGLVertexID: this._webGLVersion > 1,
          supportComputeShaders: !1,
          supportSRGBBuffers: !1,
          supportTransformFeedbacks: this._webGLVersion > 1,
          textureMaxLevel: this._webGLVersion > 1,
          texture2DArrayMaxLayerCount: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_ARRAY_TEXTURE_LAYERS) : 128,
          disableMorphTargetTexture: !1,
          textureNorm16: !!this._gl.getExtension("EXT_texture_norm16"),
          blendParametersPerTarget: !1,
          dualSourceBlending: !1,
          supportReadWriteStorageTextures: !1
        }, this._caps.supportFloatTexturesResolve = this._caps.colorBufferFloat, this._caps.rg11b10ufColorRenderable = this._caps.colorBufferFloat, this._glVersion = this._gl.getParameter(this._gl.VERSION);
        const II = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != II && (this._glRenderer = this._gl.getParameter(II.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(II.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const RI = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!RI, this._alphaState = new kI.b(this._caps.blendParametersPerTarget), RI && (this._gl.blendEquationSeparateIndexed = RI.blendEquationSeparateiOES.bind(RI), this._gl.blendEquationIndexed = RI.blendEquationiOES.bind(RI), this._gl.blendFuncSeparateIndexed = RI.blendFuncSeparateiOES.bind(RI), this._gl.blendFuncIndexed = RI.blendFunciOES.bind(RI), this._gl.colorMaskIndexed = RI.colorMaskiOES.bind(RI), this._gl.disableIndexed = RI.disableiOES.bind(RI), this._gl.enableIndexed = RI.enableiOES.bind(RI)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const II = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== II) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = II.drawBuffersWEBGL.bind(II), this._caps.maxDrawBuffers = this._gl.getParameter(II.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let RI = 0; RI < 16; RI++) this._gl["COLOR_ATTACHMENT" + RI + "_WEBGL"] = II["COLOR_ATTACHMENT" + RI + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const II = this._gl.getExtension("WEBGL_depth_texture");
          null != II && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = II.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const II = this._gl.getExtension("OES_vertex_array_object");
          null != II && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = II.createVertexArrayOES.bind(II), this._gl.bindVertexArray = II.bindVertexArrayOES.bind(II), this._gl.deleteVertexArray = II.deleteVertexArrayOES.bind(II))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const II = this._gl.getExtension("ANGLE_instanced_arrays");
          null != II ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = II.drawArraysInstancedANGLE.bind(II), this._gl.drawElementsInstanced = II.drawElementsInstancedANGLE.bind(II), this._gl.vertexAttribDivisor = II.vertexAttribDivisorANGLE.bind(II)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const II = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            RI = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (II && RI && (this._caps.highPrecisionShaderSupported = 0 !== II.precision && 0 !== RI.precision, this._caps.shaderFloatPrecision = Math.min(II.precision, RI.precision)), !this._shouldUseHighPrecisionShader) {
            const II = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              RI = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            II && RI && (this._caps.shaderFloatPrecision = Math.min(II.precision, RI.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const II = this._gl.getExtension("EXT_blend_minmax");
          null != II && (this._caps.blendMinMax = !0, this._gl.MAX = II.MAX_EXT, this._gl.MIN = II.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const II = this._gl.getExtension("EXT_sRGB");
            null != II && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: II.SRGB_EXT,
              SRGB8: II.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: II.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const II = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== II && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && II)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let sI = 0; sI < this._maxSimultaneousTextures; sI++) this._nextFreeTextureSlots.push(sI);
        "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
      }
      _initFeatures() {
        this._features = {
          forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
          supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
          supportDepthStencilTexture: 1 !== this._webGLVersion,
          supportShadowSamplers: 1 !== this._webGLVersion,
          uniformBufferHardCheckMatrix: !1,
          allowTexturePrefiltering: 1 !== this._webGLVersion,
          trackUbosInFrame: !1,
          checkUbosContentBeforeUpload: !1,
          supportCSM: 1 !== this._webGLVersion,
          basisNeedsPOT: 1 === this._webGLVersion,
          support3DTextures: 1 !== this._webGLVersion,
          needTypeSuffixInShaderConstants: 1 !== this._webGLVersion,
          supportMSAA: 1 !== this._webGLVersion,
          supportSSAO2: 1 !== this._webGLVersion,
          supportIBLShadows: 1 !== this._webGLVersion,
          supportExtendedTextureFormats: 1 !== this._webGLVersion,
          supportSwitchCaseInShader: 1 !== this._webGLVersion,
          supportSyncTextureRead: !0,
          needsInvertingBitmap: !0,
          useUBOBindingCache: !0,
          needShaderCodeInlining: !1,
          needToAlwaysBindUniformBuffers: !1,
          supportRenderPasses: !1,
          supportSpriteInstancing: !0,
          forceVertexBufferStrideAndOffsetMultiple4Bytes: !1,
          _checkNonFloatVertexBuffersDontRecreatePipelineContext: !1
        }
      }
      get cq() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const II = this._workingCanvas.getContext("2d");
        II && (this._workingContext = II)
      }
      getInfo() {
        return this.getGlInfo()
      }
      getGlInfo() {
        return {
          vendor: this._glVendor,
          renderer: this._glRenderer,
          version: this._glVersion
        }
      }
      extractDriverInfo() {
        const II = this.getGlInfo();
        return II && II.renderer ? II.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const TI = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = TI;
        let eI = 0;
        if (RI && II) {
          let RI = !0;
          if (this._currentRenderTarget) {
            const sI = this._currentRenderTarget.texture?.format;
            if (void 0 !== sI && (0, EI.g)(sI)) {
              const sI = this._currentRenderTarget.texture?.type;
              void 0 !== sI && (0, EI.k)(sI) ? (xI._TempClearColorUint32[0] = 255 * II.r, xI._TempClearColorUint32[1] = 255 * II.g, xI._TempClearColorUint32[2] = 255 * II.b, xI._TempClearColorUint32[3] = 255 * II.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, xI._TempClearColorUint32), RI = !1) : (xI._TempClearColorInt32[0] = 255 * II.r, xI._TempClearColorInt32[1] = 255 * II.g, xI._TempClearColorInt32[2] = 255 * II.b, xI._TempClearColorInt32[3] = 255 * II.a, this._gl.clearBufferiv(this._gl.COLOR, 0, xI._TempClearColorInt32), RI = !1)
            }
          }
          RI && (this._gl.clearColor(II.r, II.g, II.b, void 0 !== II.a ? II.a : 1), eI |= this._gl.COLOR_BUFFER_BIT)
        }
        sI && (this.OeI ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), eI |= this._gl.DEPTH_BUFFER_BIT), WI && (this._gl.clearStencil(QI), eI |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(eI)
      }
      _clearColorAttachment(II, RI, sI, WI) {
        if ((0, EI.g)(sI)) {
          const sI = (0, EI.k)(WI),
            QI = sI ? xI._TempClearColorUint32 : xI._TempClearColorInt32;
          return QI[0] = RI.r, QI[1] = RI.g, QI[2] = RI.b, QI[3] = RI.a, void(sI ? this._gl.clearBufferuiv(this._gl.COLOR, II, QI) : this._gl.clearBufferiv(this._gl.COLOR, II, QI))
        }
        xI._TempClearColorFloat32[0] = RI.r, xI._TempClearColorFloat32[1] = RI.g, xI._TempClearColorFloat32[2] = RI.b, xI._TempClearColorFloat32[3] = RI.a, this._gl.clearBufferfv(this._gl.COLOR, II, xI._TempClearColorFloat32)
      }
      _viewport(II, RI, sI, WI) {
        II === this._viewportCached.x && RI === this._viewportCached.y && sI === this._viewportCached.z && WI === this._viewportCached.w || (this._viewportCached.x = II, this._viewportCached.y = RI, this._viewportCached.z = sI, this._viewportCached.w = WI, this._gl.viewport(II, RI, sI, WI))
      }
      vA() {
        super.vA(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = arguments.length > 3 ? arguments[3] : void 0,
          QI = arguments.length > 4 ? arguments[4] : void 0,
          TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          eI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const MI = II;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = II, this._integerMRTAttachmentsMask = !II.isMulti && II.texture && (0, EI.g)(II.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(MI._framebuffer);
        const OI = this._gl;
        II.isMulti || (II.is2DArray || II.is3D ? (OI.framebufferTextureLayer(OI.FRAMEBUFFER, OI.COLOR_ATTACHMENT0, II.texture._hardwareTexture?.underlyingResource, TI, eI), MI._currentLOD = TI) : II.isCube ? OI.framebufferTexture2D(OI.FRAMEBUFFER, OI.COLOR_ATTACHMENT0, OI.TEXTURE_CUBE_MAP_POSITIVE_X + RI, II.texture._hardwareTexture?.underlyingResource, TI) : MI._currentLOD !== TI && (OI.framebufferTexture2D(OI.FRAMEBUFFER, OI.COLOR_ATTACHMENT0, OI.TEXTURE_2D, II.texture._hardwareTexture?.underlyingResource, TI), MI._currentLOD = TI));
        const lI = II._depthStencilTexture;
        if (lI) {
          II.is3D && (II.texture.width === lI.width && II.texture.height === lI.height && II.texture.depth === lI.depth || gI.c.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const sI = II._depthStencilTextureWithStencil ? OI.DEPTH_STENCIL_ATTACHMENT : OI.DEPTH_ATTACHMENT;
          II.is2DArray || II.is3D ? OI.framebufferTextureLayer(OI.FRAMEBUFFER, sI, lI._hardwareTexture?.underlyingResource, TI, eI) : II.isCube ? OI.framebufferTexture2D(OI.FRAMEBUFFER, sI, OI.TEXTURE_CUBE_MAP_POSITIVE_X + RI, lI._hardwareTexture?.underlyingResource, TI) : OI.framebufferTexture2D(OI.FRAMEBUFFER, sI, OI.TEXTURE_2D, lI._hardwareTexture?.underlyingResource, TI)
        }
        MI._MSAAFramebuffer && this._bindUnboundFramebuffer(MI._MSAAFramebuffer), this._cachedViewport && !QI ? this.setViewport(this._cachedViewport, sI, WI) : (sI || (sI = II.width, TI && (sI /= Math.pow(2, TI))), WI || (WI = II.height, TI && (WI /= Math.pow(2, TI))), this._viewport(0, 0, sI, WI)), this.wipeCaches()
      }
      setStateCullFaceType(II, RI) {
        const sI = this.cullBackFaces ?? II ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== sI || RI) && (this._depthCullingState.cullFace = sI)
      }
      setState(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          QI = arguments.length > 4 ? arguments[4] : void 0,
          TI = arguments.length > 5 ? arguments[5] : void 0,
          eI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== II || sI) && (this._depthCullingState.cull = II), this.setStateCullFaceType(QI, sI), this.setZOffset(RI), this.setZOffsetUnits(eI);
        const gI = WI ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== gI || sI) && (this._depthCullingState.frontFace = gI), this._stencilStateComposer.stencilMaterial = TI
      }
      _resolveAndGenerateMipMapsFramebuffer(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        II.disableAutomaticMSAAResolve || (II.isMulti ? this.resolveMultiFramebuffer(II) : this.resolveFramebuffer(II)), RI || (II.isMulti ? this.generateMipMapsMultiFramebuffer(II) : this.generateMipMapsFramebuffer(II))
      }
      _bindUnboundFramebuffer(II) {
        this._currentFramebuffer !== II && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, II), this._currentFramebuffer = II)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(II) {
        const RI = this._getTextureTarget(II);
        this._bindTextureDirectly(RI, II, !0), this._gl.generateMipmap(RI), this._bindTextureDirectly(RI, null)
      }
      unBindFramebuffer(II, RI, sI) {
        const WI = II;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(II, RI), sI && (WI._MSAAFramebuffer && this._bindUnboundFramebuffer(WI._framebuffer), sI()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(II) {
        II.isMulti || !II.texture?.generateMipMaps || II.isCube || this.generateMipmaps(II.texture)
      }
      resolveFramebuffer(II) {
        const RI = II,
          sI = this._gl;
        if (!RI._MSAAFramebuffer || RI.isMulti) return;
        let WI = RI.resolveMSAAColors ? sI.COLOR_BUFFER_BIT : 0;
        WI |= RI._generateDepthBuffer && RI.resolveMSAADepth ? sI.DEPTH_BUFFER_BIT : 0, WI |= RI._generateStencilBuffer && RI.resolveMSAAStencil ? sI.STENCIL_BUFFER_BIT : 0, sI.bindFramebuffer(sI.READ_FRAMEBUFFER, RI._MSAAFramebuffer), sI.bindFramebuffer(sI.DRAW_FRAMEBUFFER, RI._framebuffer), sI.blitFramebuffer(0, 0, II.width, II.height, 0, 0, II.width, II.height, WI, sI.NEAREST)
      }
      flushFramebuffer() {
        this._gl.flush()
      }
      restoreDefaultFramebuffer() {
        this._currentRenderTarget ? this.unBindFramebuffer(this._currentRenderTarget) : this._bindUnboundFramebuffer(null), this._cachedViewport && this.setViewport(this._cachedViewport), this.wipeCaches()
      }
      _resetVertexBufferBinding() {
        this.bindArrayBuffer(null), this._cachedVertexBuffers = null
      }
      createVertexBuffer(II, RI, sI) {
        return this._createVertexBuffer(II, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(II, RI) {
        const sI = this._gl.createBuffer();
        if (!sI) throw new Error("Unable to create vertex buffer");
        const WI = new cI.e(sI);
        return this.bindArrayBuffer(WI), "number" !== typeof II ? II instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(II), RI), WI.capacity = 4 * II.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, II, RI), WI.capacity = II.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(II), RI), WI.capacity = II), this._resetVertexBufferBinding(), WI.references = 1, WI
      }
      createDynamicVertexBuffer(II, RI) {
        return this._createVertexBuffer(II, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(II, RI, sI) {
        const WI = this._gl.createBuffer(),
          QI = new cI.e(WI);
        if (!WI) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(QI);
        const TI = this._normalizeIndexData(II);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, TI, RI ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), QI.references = 1, QI.is32Bits = 4 === TI.BYTES_PER_ELEMENT, QI
      }
      _normalizeIndexData(II) {
        if (2 === II.BYTES_PER_ELEMENT) return II;
        if (this._caps.uintIndices) {
          if (II instanceof Uint32Array) return II;
          for (let RI = 0; RI < II.length; RI++)
            if (II[RI] >= 65535) return new Uint32Array(II);
          return new Uint16Array(II)
        }
        return new Uint16Array(II)
      }
      bindArrayBuffer(II) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(II, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(II, RI, sI) {
        const WI = II.program,
          QI = this._gl.getUniformBlockIndex(WI, RI);
        this._gl.uniformBlockBinding(WI, QI, sI)
      }
      bindIndexBuffer(II) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(II, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(II, RI) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[RI] !== II) && (this._gl.bindBuffer(RI, II ? II.underlyingResource : null), this._currentBoundBuffer[RI] = II)
      }
      updateArrayBuffer(II) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, II)
      }
      _vertexAttribPointer(II, RI, sI, WI, QI, TI, eI) {
        const gI = this._currentBufferPointers[RI];
        if (!gI) return;
        let MI = !1;
        gI.active ? (gI.buffer !== II && (gI.buffer = II, MI = !0), gI.size !== sI && (gI.size = sI, MI = !0), gI.type !== WI && (gI.type = WI, MI = !0), gI.normalized !== QI && (gI.normalized = QI, MI = !0), gI.stride !== TI && (gI.stride = TI, MI = !0), gI.offset !== eI && (gI.offset = eI, MI = !0)) : (MI = !0, gI.active = !0, gI.index = RI, gI.size = sI, gI.type = WI, gI.normalized = QI, gI.stride = TI, gI.offset = eI, gI.buffer = II), (MI || this._vaoRecordInProgress) && (this.bindArrayBuffer(II), WI === this._gl.UNSIGNED_INT || WI === this._gl.INT ? this._gl.vertexAttribIPointer(RI, sI, WI, TI, eI) : this._gl.vertexAttribPointer(RI, sI, WI, QI, TI, eI))
      }
      _bindIndexBufferWithCache(II) {
        null != II && this._cachedIndexBuffer !== II && (this._cachedIndexBuffer = II, this.bindIndexBuffer(II), this._uintIndicesCurrentlySet = II.is32Bits)
      }
      _bindVertexBuffersAttributes(II, RI, sI) {
        const WI = RI.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let QI = 0; QI < WI.length; QI++) {
          const TI = RI.getAttributeLocation(QI);
          if (TI >= 0) {
            const RI = WI[QI];
            let eI = null;
            if (sI && (eI = sI[RI]), eI || (eI = II[RI]), !eI) continue;
            this._gl.enableVertexAttribArray(TI), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[TI] = !0);
            const gI = eI.getBuffer();
            gI && (this._vertexAttribPointer(gI, TI, eI.getSize(), eI.type, eI.normalized, eI.byteStride, eI.byteOffset), eI.getIsInstanced() && (this._gl.vertexAttribDivisor(TI, eI.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(TI), this._currentInstanceBuffers.push(gI))))
          }
        }
      }
      recordVertexArrayObject(II, RI, sI, WI) {
        const QI = this._gl.createVertexArray();
        if (!QI) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(QI), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(II, sI, WI), this.bindIndexBuffer(RI), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), QI
      }
      bindVertexArrayObject(II, RI) {
        this._cachedVertexArrayObject !== II && (this._cachedVertexArrayObject = II, this._gl.bindVertexArray(II), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != RI && RI.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(II, RI, sI, WI, QI) {
        if (this._cachedVertexBuffers !== II || this._cachedEffectForVertexBuffers !== QI) {
          this._cachedVertexBuffers = II, this._cachedEffectForVertexBuffers = QI;
          const RI = QI.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let TI = 0;
          for (let eI = 0; eI < RI; eI++)
            if (eI < sI.length) {
              const RI = QI.getAttributeLocation(eI);
              RI >= 0 && (this._gl.enableVertexAttribArray(RI), this._vertexAttribArraysEnabled[RI] = !0, this._vertexAttribPointer(II, RI, sI[eI], this._gl.FLOAT, !1, WI, TI)), TI += 4 * sI[eI]
            }
        }
        this._bindIndexBufferWithCache(RI)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(II, RI, sI, WI) {
        this._cachedVertexBuffers === II && this._cachedEffectForVertexBuffers === sI || (this._cachedVertexBuffers = II, this._cachedEffectForVertexBuffers = sI, this._bindVertexBuffersAttributes(II, sI, WI)), this._bindIndexBufferWithCache(RI)
      }
      unbindInstanceAttributes() {
        let II;
        for (let RI = 0, sI = this._currentInstanceLocations.length; RI < sI; RI++) {
          const sI = this._currentInstanceBuffers[RI];
          II != sI && sI.references && (II = sI, this.bindArrayBuffer(sI));
          const WI = this._currentInstanceLocations[RI];
          this._gl.vertexAttribDivisor(WI, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(II) {
        this._gl.deleteVertexArray(II)
      }
      _releaseBuffer(II) {
        return II.references--, 0 === II.references && (this._deleteBuffer(II), !0)
      }
      _deleteBuffer(II) {
        this._gl.deleteBuffer(II.underlyingResource)
      }
      updateAndBindInstancesBuffer(II, RI, sI) {
        if (this.bindArrayBuffer(II), RI && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, RI), void 0 !== sI[0].index) this.bindInstancesBuffer(II, sI, !0);
        else
          for (let WI = 0; WI < 4; WI++) {
            const RI = sI[WI];
            this._vertexAttribArraysEnabled[RI] || (this._gl.enableVertexAttribArray(RI), this._vertexAttribArraysEnabled[RI] = !0), this._vertexAttribPointer(II, RI, 4, this._gl.FLOAT, !1, 64, 16 * WI), this._gl.vertexAttribDivisor(RI, 1), this._currentInstanceLocations.push(RI), this._currentInstanceBuffers.push(II)
          }
      }
      bindInstancesBuffer(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(II);
        let WI = 0;
        if (sI)
          for (let QI = 0; QI < RI.length; QI++) {
            WI += 4 * RI[QI].attributeSize
          }
        for (let QI = 0; QI < RI.length; QI++) {
          const sI = RI[QI];
          void 0 === sI.index && (sI.index = this._currentEffect.getAttributeLocationByName(sI.attributeName)), sI.index < 0 || (this._vertexAttribArraysEnabled[sI.index] || (this._gl.enableVertexAttribArray(sI.index), this._vertexAttribArraysEnabled[sI.index] = !0), this._vertexAttribPointer(II, sI.index, sI.attributeSize, sI.attributeType || this._gl.FLOAT, sI.normalized || !1, WI, sI.offset), this._gl.vertexAttribDivisor(sI.index, void 0 === sI.divisor ? 1 : sI.divisor), this._currentInstanceLocations.push(sI.index), this._currentInstanceBuffers.push(II))
        }
      }
      disableInstanceAttributeByName(II) {
        if (!this._currentEffect) return;
        const RI = this._currentEffect.getAttributeLocationByName(II);
        this.disableInstanceAttribute(RI)
      }
      disableInstanceAttribute(II) {
        let RI, sI = !1;
        for (; - 1 !== (RI = this._currentInstanceLocations.indexOf(II));) this._currentInstanceLocations.splice(RI, 1), this._currentInstanceBuffers.splice(RI, 1), sI = !0;
        sI && (this._gl.vertexAttribDivisor(II, 0), this.disableAttributeByIndex(II))
      }
      disableAttributeByIndex(II) {
        this._gl.disableVertexAttribArray(II), this._vertexAttribArraysEnabled[II] = !1, this._currentBufferPointers[II].active = !1
      }
      draw(II, RI, sI, WI) {
        this.drawElementsType(II ? 0 : 1, RI, sI, WI)
      }
      drawPointClouds(II, RI, sI) {
        this.drawArraysType(2, II, RI, sI)
      }
      drawUnIndexed(II, RI, sI, WI) {
        this.drawArraysType(II ? 0 : 1, RI, sI, WI)
      }
      drawElementsType(II, RI, sI, WI) {
        this.applyStates(), this._reportDrawCall();
        const QI = this._drawMode(II),
          TI = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          eI = this._uintIndicesCurrentlySet ? 4 : 2;
        WI ? this._gl.drawElementsInstanced(QI, sI, TI, RI * eI, WI) : this._gl.drawElements(QI, sI, TI, RI * eI)
      }
      drawArraysType(II, RI, sI, WI) {
        this.applyStates(), this._reportDrawCall();
        const QI = this._drawMode(II);
        WI ? this._gl.drawArraysInstanced(QI, RI, sI, WI) : this._gl.drawArrays(QI, RI, sI)
      }
      _drawMode(II) {
        switch (II) {
          case 0:
          default:
            return this._gl.TRIANGLES;
          case 2:
          case 3:
            return this._gl.POINTS;
          case 1:
          case 4:
            return this._gl.LINES;
          case 5:
            return this._gl.LINE_LOOP;
          case 6:
            return this._gl.LINE_STRIP;
          case 7:
            return this._gl.TRIANGLE_STRIP;
          case 8:
            return this._gl.TRIANGLE_FAN
        }
      }
      _releaseEffect(II) {
        this._compiledEffects[II._key] && delete this._compiledEffects[II._key];
        const RI = II.getPipelineContext();
        RI && this._deletePipelineContext(RI)
      }
      _deletePipelineContext(II) {
        const RI = II;
        RI && RI.program && (RI.program.__SPECTOR_rebuildProgram = null, (0, wI.i)(RI), this._gl && (this._currentProgram === RI.program && this._setProgram(null), this._gl.deleteProgram(RI.program)))
      }
      _getGlobalDefines(II) {
        return (0, XI.e)(II, this.isNDCHalfZRange, this.OeI, this.useExactSrgbConversions)
      }
      createEffect(II, RI, sI, TI, eI, gI, MI, OI, lI) {
        let AI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          cI = arguments.length > 10 ? arguments[10] : void 0;
        const zI = "string" === typeof II ? II : II.vertexToken || II.vertexSource || II.vertexElement || II.vertex,
          JI = "string" === typeof II ? II : II.fragmentToken || II.fragmentSource || II.fragmentElement || II.fragment,
          qI = this._getGlobalDefines(),
          XI = void 0 !== RI.attributes;
        let wI = eI ?? RI.defines ?? "";
        qI && (wI += qI);
        const EI = zI + "+" + JI + "@" + wI;
        if (this._compiledEffects[EI]) {
          const II = this._compiledEffects[EI];
          return MI && II.isReady() && MI(II), II._refCount++, II
        }
        this._gl && (0, QI.B)(this._gl);
        const kI = new WI.b(II, RI, XI ? this : sI, TI, this, eI, gI, MI, OI, lI, EI, RI.shaderLanguage ?? AI, RI.extraInitializationsAsync ?? cI);
        return this._compiledEffects[EI] = kI, kI
      }
      _getShaderSource(II) {
        return this._gl.getShaderSource(II)
      }
      createRawShaderProgram(II, RI, sI, WI) {
        let TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const eI = (0, QI.B)(this._gl);
        return eI._contextWasLost = this._contextWasLost, eI.validateShaderPrograms = this.validateShaderPrograms, (0, QI.u)(II, RI, sI, WI || this._gl, TI)
      }
      createShaderProgram(II, RI, sI, WI, TI) {
        let eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const gI = (0, QI.B)(this._gl);
        return gI._contextWasLost = this._contextWasLost, gI.validateShaderPrograms = this.validateShaderPrograms, (0, QI.x)(II, RI, sI, WI, TI || this._gl, eI)
      }
      inlineShaderCode(II) {
        return II
      }
      createPipelineContext(II) {
        if (this._gl) {
          (0, QI.B)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const RI = (0, QI.q)(this._gl, II);
        return RI.engine = this, RI
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(II) {
        return (0, QI.i)(II, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(II, RI, sI, WI, TI, eI, gI, MI, OI, lI, AI) {
        const cI = (0, QI.B)(this._gl);
        return cI._contextWasLost = this._contextWasLost, cI.validateShaderPrograms = this.validateShaderPrograms, cI._createShaderProgramInjection = this._createShaderProgram.bind(this), cI.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), cI.createShaderProgramInjection = this.createShaderProgram.bind(this), cI.loadFileInjection = this._loadFile.bind(this), (0, QI.o)(II, RI, sI, WI, TI, eI, gI, MI, OI, lI, AI)
      }
      _createShaderProgram(II, RI, sI, WI) {
        let TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, QI.e)(II, RI, sI, WI, TI)
      }
      _isRenderingStateCompiled(II) {
        return !this._isDisposed && (0, QI.m)(II, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(II, RI) {
        (0, QI.g)(II, RI)
      }
      getUniforms(II, RI) {
        const sI = new Array,
          WI = II;
        for (let QI = 0; QI < RI.length; QI++) sI.push(this._gl.getUniformLocation(WI.program, RI[QI]));
        return sI
      }
      getAttributes(II, RI) {
        const sI = [],
          WI = II;
        for (let TI = 0; TI < RI.length; TI++) try {
          sI.push(this._gl.getAttribLocation(WI.program, RI[TI]))
        } catch (QI) {
          sI.push(-1)
        }
        return sI
      }
      enableEffect(II) {
        (II = null !== II && (0, eI.d)(II) ? II.effect : II) && II !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(II), this._currentEffect = II, II.onBind && II.onBind(II), II._onBindObservable && II._onBindObservable.notifyObservers(II))
      }
      setInt(II, RI) {
        return !!II && (this._gl.uniform1i(II, RI), !0)
      }
      setInt2(II, RI, sI) {
        return !!II && (this._gl.uniform2i(II, RI, sI), !0)
      }
      setInt3(II, RI, sI, WI) {
        return !!II && (this._gl.uniform3i(II, RI, sI, WI), !0)
      }
      setInt4(II, RI, sI, WI, QI) {
        return !!II && (this._gl.uniform4i(II, RI, sI, WI, QI), !0)
      }
      setIntArray(II, RI) {
        return !!II && (this._gl.uniform1iv(II, RI), !0)
      }
      setIntArray2(II, RI) {
        return !(!II || RI.length % 2 !== 0) && (this._gl.uniform2iv(II, RI), !0)
      }
      setIntArray3(II, RI) {
        return !(!II || RI.length % 3 !== 0) && (this._gl.uniform3iv(II, RI), !0)
      }
      setIntArray4(II, RI) {
        return !(!II || RI.length % 4 !== 0) && (this._gl.uniform4iv(II, RI), !0)
      }
      setUInt(II, RI) {
        return !!II && (this._gl.uniform1ui(II, RI), !0)
      }
      setUInt2(II, RI, sI) {
        return !!II && (this._gl.uniform2ui(II, RI, sI), !0)
      }
      setUInt3(II, RI, sI, WI) {
        return !!II && (this._gl.uniform3ui(II, RI, sI, WI), !0)
      }
      setUInt4(II, RI, sI, WI, QI) {
        return !!II && (this._gl.uniform4ui(II, RI, sI, WI, QI), !0)
      }
      setUIntArray(II, RI) {
        return !!II && (this._gl.uniform1uiv(II, RI), !0)
      }
      setUIntArray2(II, RI) {
        return !(!II || RI.length % 2 !== 0) && (this._gl.uniform2uiv(II, RI), !0)
      }
      setUIntArray3(II, RI) {
        return !(!II || RI.length % 3 !== 0) && (this._gl.uniform3uiv(II, RI), !0)
      }
      setUIntArray4(II, RI) {
        return !(!II || RI.length % 4 !== 0) && (this._gl.uniform4uiv(II, RI), !0)
      }
      setArray(II, RI) {
        return !!II && (!(RI.length < 1) && (this._gl.uniform1fv(II, RI), !0))
      }
      setArray2(II, RI) {
        return !(!II || RI.length % 2 !== 0) && (this._gl.uniform2fv(II, RI), !0)
      }
      setArray3(II, RI) {
        return !(!II || RI.length % 3 !== 0) && (this._gl.uniform3fv(II, RI), !0)
      }
      setArray4(II, RI) {
        return !(!II || RI.length % 4 !== 0) && (this._gl.uniform4fv(II, RI), !0)
      }
      setMatrices(II, RI) {
        return !!II && (this._gl.uniformMatrix4fv(II, !1, RI), !0)
      }
      setMatrix3x3(II, RI) {
        return !!II && (this._gl.uniformMatrix3fv(II, !1, RI), !0)
      }
      setMatrix2x2(II, RI) {
        return !!II && (this._gl.uniformMatrix2fv(II, !1, RI), !0)
      }
      setFloat(II, RI) {
        return !!II && (this._gl.uniform1f(II, RI), !0)
      }
      setFloat2(II, RI, sI) {
        return !!II && (this._gl.uniform2f(II, RI, sI), !0)
      }
      setFloat3(II, RI, sI, WI) {
        return !!II && (this._gl.uniform3f(II, RI, sI, WI), !0)
      }
      setFloat4(II, RI, sI, WI, QI) {
        return !!II && (this._gl.uniform4f(II, RI, sI, WI, QI), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const II = this._colorWrite;
          this._gl.colorMask(II, II, II, II)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(II) {
        this.preventCacheWipeBetweenFrames && !II || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), II && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(II, RI) {
        const sI = this._gl;
        let WI = sI.NEAREST,
          QI = sI.NEAREST,
          TI = !1;
        switch (II) {
          case 11:
            WI = sI.LINEAR, QI = RI ? sI.LINEAR_MIPMAP_NEAREST : sI.LINEAR;
            break;
          case 3:
            WI = sI.LINEAR, TI = !0, QI = RI ? sI.LINEAR_MIPMAP_LINEAR : sI.LINEAR;
            break;
          case 8:
            TI = !0, WI = sI.NEAREST, QI = RI ? sI.NEAREST_MIPMAP_LINEAR : sI.NEAREST;
            break;
          case 4:
            WI = sI.NEAREST, QI = RI ? sI.NEAREST_MIPMAP_NEAREST : sI.NEAREST;
            break;
          case 5:
            WI = sI.NEAREST, QI = RI ? sI.LINEAR_MIPMAP_NEAREST : sI.LINEAR;
            break;
          case 6:
            TI = !0, WI = sI.NEAREST, QI = RI ? sI.LINEAR_MIPMAP_LINEAR : sI.LINEAR;
            break;
          case 7:
            WI = sI.NEAREST, QI = sI.LINEAR;
            break;
          case 1:
            WI = sI.NEAREST, QI = sI.NEAREST;
            break;
          case 9:
            WI = sI.LINEAR, QI = RI ? sI.NEAREST_MIPMAP_NEAREST : sI.NEAREST;
            break;
          case 10:
            TI = !0, WI = sI.LINEAR, QI = RI ? sI.NEAREST_MIPMAP_LINEAR : sI.NEAREST;
            break;
          case 2:
            WI = sI.LINEAR, QI = sI.LINEAR;
            break;
          case 12:
            WI = sI.LINEAR, QI = sI.NEAREST
        }
        return {
          min: QI,
          mag: WI,
          hasMipMaps: TI
        }
      }
      _createTexture() {
        const II = this._gl.createTexture();
        if (!II) throw new Error("Unable to create texture");
        return II
      }
      _createHardwareTexture() {
        return new JI.c(this._createTexture(), this._gl)
      }
      _createInternalTexture(II, RI) {
        let sI, WI, QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          TI = !1,
          eI = 0,
          MI = 3,
          OI = 5,
          lI = !1,
          AI = 1,
          cI = !1,
          zI = 0,
          JI = !1;
        void 0 !== RI && "object" === typeof RI ? (sI = !!RI.generateMipMaps, TI = !!RI.createMipMaps, eI = void 0 === RI.type ? 0 : RI.type, MI = void 0 === RI.samplingMode ? 3 : RI.samplingMode, OI = void 0 === RI.format ? 5 : RI.format, lI = void 0 !== RI.useSRGBBuffer && RI.useSRGBBuffer, AI = RI.samples ?? 1, WI = RI.label, cI = !!RI.createMSAATexture, zI = RI.comparisonFunction || 0, JI = !!RI.isCube) : sI = !!RI, lI && (lI = this._caps.supportSRGBBuffers && (this.cq > 1 || this.isWebGPU)), (1 !== eI || this._caps.textureFloatLinearFiltering) && (2 !== eI || this._caps.textureHalfFloatLinearFiltering) || (MI = 1), 1 !== eI || this._caps.textureFloat || (eI = 0, gI.c.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const XI = (0, EI.d)(OI),
          wI = (0, EI.b)(OI),
          kI = this._gl,
          bI = new qI.c(this, QI),
          xI = II.width || II,
          SI = II.height || II,
          HI = II.depth || 0,
          pI = II.layers || 0,
          vI = this._getSamplingParameters(MI, (sI || TI) && !XI),
          KI = 0 !== pI ? kI.TEXTURE_2D_ARRAY : 0 !== HI ? kI.TEXTURE_3D : JI ? kI.TEXTURE_CUBE_MAP : kI.TEXTURE_2D,
          rI = XI ? this._getInternalFormatFromDepthTextureFormat(OI, !0, wI) : this._getRGBABufferInternalSizedFormat(eI, OI, lI),
          dI = XI ? wI ? kI.DEPTH_STENCIL : kI.DEPTH_COMPONENT : this._getInternalFormat(OI),
          jI = XI ? this._getWebGLTextureTypeFromDepthTextureFormat(OI) : this._getWebGLTextureType(eI);
        if (this._bindTextureDirectly(KI, bI), 0 !== pI) bI.is2DArray = !0, kI.texImage3D(KI, 0, rI, xI, SI, pI, 0, dI, jI, null);
        else if (0 !== HI) bI.is3D = !0, kI.texImage3D(KI, 0, rI, xI, SI, HI, 0, dI, jI, null);
        else if (JI) {
          bI.isCube = !0;
          for (let II = 0; II < 6; II++) kI.texImage2D(kI.TEXTURE_CUBE_MAP_POSITIVE_X + II, 0, rI, xI, SI, 0, dI, jI, null)
        } else kI.texImage2D(KI, 0, rI, xI, SI, 0, dI, jI, null);
        if (kI.texParameteri(KI, kI.TEXTURE_MAG_FILTER, vI.mag), kI.texParameteri(KI, kI.TEXTURE_MIN_FILTER, vI.min), kI.texParameteri(KI, kI.TEXTURE_WRAP_S, kI.CLAMP_TO_EDGE), kI.texParameteri(KI, kI.TEXTURE_WRAP_T, kI.CLAMP_TO_EDGE), XI && this.cq > 1 && (0 === zI ? (kI.texParameteri(KI, kI.TEXTURE_COMPARE_FUNC, 515), kI.texParameteri(KI, kI.TEXTURE_COMPARE_MODE, kI.NONE)) : (kI.texParameteri(KI, kI.TEXTURE_COMPARE_FUNC, zI), kI.texParameteri(KI, kI.TEXTURE_COMPARE_MODE, kI.COMPARE_REF_TO_TEXTURE))), (sI || TI) && this._gl.generateMipmap(KI), this._bindTextureDirectly(KI, null), bI._useSRGBBuffer = lI, bI.baseWidth = xI, bI.baseHeight = SI, bI.width = xI, bI.height = SI, bI.depth = pI || HI, bI.isReady = !0, bI.samples = AI, bI.generateMipMaps = sI, bI.samplingMode = MI, bI.type = eI, bI.format = OI, bI.label = WI, bI.comparisonFunction = zI, this._internalTexturesCache.push(bI), cI) {
          let II;
          if (II = (0, EI.d)(bI.format) ? this._setupFramebufferDepthAttachments((0, EI.b)(bI.format), 19 !== bI.format, bI.width, bI.height, AI, bI.format, !0) : this._createRenderBuffer(bI.width, bI.height, AI, -1, this._getRGBABufferInternalSizedFormat(bI.type, bI.format, bI._useSRGBBuffer), -1), !II) throw new Error("Unable to create render buffer");
          bI._autoMSAAManagement = !0;
          let RI = bI._hardwareTexture;
          RI || (RI = bI._hardwareTexture = this._createHardwareTexture()), RI.addMSAARenderBuffer(II)
        }
        return bI
      }
      _getUseSRGBBuffer(II, RI) {
        return II && this._caps.supportSRGBBuffers && (this.cq > 1 || RI)
      }
      createTexture(II, RI, sI, WI) {
        var QI = this;
        let TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          MI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          OI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          lI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          AI = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          cI = arguments.length > 11 ? arguments[11] : void 0,
          zI = arguments.length > 12 ? arguments[12] : void 0,
          JI = arguments.length > 13 ? arguments[13] : void 0,
          XI = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(II, RI, sI, WI, TI, eI, gI, (function() {
          for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
          return QI._prepareWebGLTexture(...RI, lI)
        }), ((II, RI, sI, QI, TI, eI) => {
          const gI = this._gl,
            MI = sI.width === II && sI.height === RI;
          TI._creationFlags = JI ?? 0;
          const OI = this._getTexImageParametersForCreateTexture(TI.format, TI._useSRGBBuffer);
          if (MI) return gI.texImage2D(gI.TEXTURE_2D, 0, OI.internalFormat, OI.format, OI.type, sI), !1;
          const lI = this._caps.maxTextureSize;
          if (sI.width > lI || sI.height > lI || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = II, this._workingCanvas.height = RI, this._workingContext.drawImage(sI, 0, 0, sI.width, sI.height, 0, 0, II, RI), gI.texImage2D(gI.TEXTURE_2D, 0, OI.internalFormat, OI.format, OI.type, this._workingCanvas), TI.width = II, TI.height = RI, !1);
          {
            const II = new qI.c(this, 2);
            this._bindTextureDirectly(gI.TEXTURE_2D, II, !0), gI.texImage2D(gI.TEXTURE_2D, 0, OI.internalFormat, OI.format, OI.type, sI), this._rescaleTexture(II, TI, WI, OI.format, (() => {
              this._releaseTexture(II), this._bindTextureDirectly(gI.TEXTURE_2D, TI, !0), eI()
            }))
          }
          return !0
        }), MI, OI, lI, AI, cI, zI, XI)
      }
      _getTexImageParametersForCreateTexture(II, RI) {
        let sI, WI;
        return 1 === this.cq ? (sI = this._getInternalFormat(II, RI), WI = sI) : (sI = this._getInternalFormat(II, !1), WI = this._getRGBABufferInternalSizedFormat(0, II, RI)), {
          internalFormat: WI,
          format: sI,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(II, RI, sI, WI, QI) {}
      _unpackFlipY(II) {
        this._unpackFlipYCached !== II && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, II ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = II))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(II) {
        return II.isCube ? this._gl.TEXTURE_CUBE_MAP : II.is3D ? this._gl.TEXTURE_3D : II.is2DArray || II.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const WI = this._getTextureTarget(RI),
          QI = this._getSamplingParameters(II, RI.useMipMaps || sI);
        this._setTextureParameterInteger(WI, this._gl.TEXTURE_MAG_FILTER, QI.mag, RI), this._setTextureParameterInteger(WI, this._gl.TEXTURE_MIN_FILTER, QI.min), sI && QI.hasMipMaps && (RI.generateMipMaps = !0, this._gl.generateMipmap(WI)), this._bindTextureDirectly(WI, null), RI.samplingMode = II
      }
      updateTextureDimensions(II, RI, sI) {}
      updateTextureWrappingMode(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const QI = this._getTextureTarget(II);
        null !== RI && (this._setTextureParameterInteger(QI, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(RI), II), II._cachedWrapU = RI), null !== sI && (this._setTextureParameterInteger(QI, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(sI), II), II._cachedWrapV = sI), (II.is2DArray || II.is3D) && null !== WI && (this._setTextureParameterInteger(QI, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(WI), II), II._cachedWrapR = WI), this._bindTextureDirectly(QI, null)
      }
      _uploadCompressedDataToTextureDirectly(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          eI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const gI = this._gl;
        let MI = gI.TEXTURE_2D;
        if (II.isCube && (MI = gI.TEXTURE_CUBE_MAP_POSITIVE_X + TI), II._useSRGBBuffer) switch (RI) {
          case 37492:
          case 36196:
            this._caps.etc2 ? RI = gI.COMPRESSED_SRGB8_ETC2 : II._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? RI = gI.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : II._useSRGBBuffer = !1;
            break;
          case 36492:
            RI = gI.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            RI = gI.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            RI = gI.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            RI = gI.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            RI = gI.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            RI = gI.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            RI = gI.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            RI = gI.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            RI = gI.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            RI = gI.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            RI = gI.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            RI = gI.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            RI = gI.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            RI = gI.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            RI = gI.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? RI = gI.COMPRESSED_SRGB_S3TC_DXT1_EXT : II._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? RI = gI.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : II._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? RI = gI.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : II._useSRGBBuffer = !1;
            break;
          default:
            II._useSRGBBuffer = !1
        }
        if (II.generateMipMaps) {
          const TI = II._hardwareTexture;
          TI.memoryAllocated || (gI.texStorage2D(II.isCube ? gI.TEXTURE_CUBE_MAP : gI.TEXTURE_2D, Math.floor(Math.log2(Math.max(sI, WI))) + 1, RI, II.width, II.height), TI.memoryAllocated = !0), this._gl.compressedTexSubImage2D(MI, eI, 0, 0, sI, WI, RI, QI)
        } else this._gl.compressedTexImage2D(MI, eI, RI, sI, WI, 0, QI)
      }
      _uploadDataToTextureDirectly(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          QI = arguments.length > 4 ? arguments[4] : void 0,
          TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const eI = this._gl,
          gI = this._getWebGLTextureType(II.type),
          MI = this._getInternalFormat(II.format),
          OI = void 0 === QI ? this._getRGBABufferInternalSizedFormat(II.type, II.format, II._useSRGBBuffer) : this._getInternalFormat(QI, II._useSRGBBuffer);
        this._unpackFlipY(II.invertY);
        let lI = eI.TEXTURE_2D;
        II.isCube && (lI = eI.TEXTURE_CUBE_MAP_POSITIVE_X + sI);
        const AI = Math.round(Math.log(II.width) * Math.LOG2E),
          cI = Math.round(Math.log(II.height) * Math.LOG2E),
          zI = TI ? II.width : Math.pow(2, Math.max(AI - WI, 0)),
          JI = TI ? II.height : Math.pow(2, Math.max(cI - WI, 0));
        eI.texImage2D(lI, WI, OI, zI, JI, 0, MI, gI, RI)
      }
      updateTextureData(II, RI, sI, WI, QI, TI) {
        let eI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          MI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const OI = this._gl,
          lI = this._getWebGLTextureType(II.type),
          AI = this._getInternalFormat(II.format);
        this._unpackFlipY(II.invertY);
        let cI = OI.TEXTURE_2D,
          zI = OI.TEXTURE_2D;
        II.isCube && (zI = OI.TEXTURE_CUBE_MAP_POSITIVE_X + eI, cI = OI.TEXTURE_CUBE_MAP), this._bindTextureDirectly(cI, II, !0), OI.texSubImage2D(zI, gI, sI, WI, QI, TI, AI, lI, RI), MI && this._gl.generateMipmap(zI), this._bindTextureDirectly(cI, null)
      }
      _uploadArrayBufferViewToTexture(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const QI = this._gl,
          TI = II.isCube ? QI.TEXTURE_CUBE_MAP : QI.TEXTURE_2D;
        this._bindTextureDirectly(TI, II, !0), this._uploadDataToTextureDirectly(II, RI, sI, WI), this._bindTextureDirectly(TI, null, !0)
      }
      _prepareWebGLTextureContinuation(II, RI, sI, WI, QI) {
        const TI = this._gl;
        if (!TI) return;
        const eI = this._getSamplingParameters(QI, !sI);
        TI.texParameteri(TI.TEXTURE_2D, TI.TEXTURE_MAG_FILTER, eI.mag), TI.texParameteri(TI.TEXTURE_2D, TI.TEXTURE_MIN_FILTER, eI.min), sI || WI || TI.generateMipmap(TI.TEXTURE_2D), this._bindTextureDirectly(TI.TEXTURE_2D, null), RI && RI.removePendingData(II), II.onLoadedObservable.notifyObservers(II), II.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(II, RI, sI, WI, QI, TI, eI, gI, MI, OI) {
        const lI = this.getCaps().maxTextureSize,
          AI = Math.min(lI, this.needPOTTextures ? (0, zI.c)(WI.width, lI) : WI.width),
          cI = Math.min(lI, this.needPOTTextures ? (0, zI.c)(WI.height, lI) : WI.height),
          JI = this._gl;
        JI && (II._hardwareTexture ? (this._bindTextureDirectly(JI.TEXTURE_2D, II, !0), this._unpackFlipY(void 0 === QI || !!QI), II.baseWidth = WI.width, II.baseHeight = WI.height, II.width = AI, II.height = cI, II.isReady = !0, II.type = -1 !== II.type ? II.type : 0, II.format = -1 !== II.format ? II.format : OI ?? (".jpg" !== RI || II._useSRGBBuffer ? 5 : 4), gI(AI, cI, WI, RI, II, (() => {
          this._prepareWebGLTextureContinuation(II, sI, TI, eI, MI)
        })) || this._prepareWebGLTextureContinuation(II, sI, TI, eI, MI)) : sI && sI.removePendingData(II))
      }
      _getInternalFormatFromDepthTextureFormat(II, RI, sI) {
        const WI = this._gl;
        if (!RI) return WI.STENCIL_INDEX8;
        let QI = sI ? WI.DEPTH_STENCIL : WI.DEPTH_COMPONENT;
        return this.cq > 1 ? 15 === II ? QI = WI.DEPTH_COMPONENT16 : 16 === II ? QI = WI.DEPTH_COMPONENT24 : 17 === II || 13 === II ? QI = sI ? WI.DEPTH24_STENCIL8 : WI.DEPTH_COMPONENT24 : 14 === II ? QI = WI.DEPTH_COMPONENT32F : 18 === II && (QI = sI ? WI.DEPTH32F_STENCIL8 : WI.DEPTH_COMPONENT32F) : QI = WI.DEPTH_COMPONENT16, QI
      }
      _getWebGLTextureTypeFromDepthTextureFormat(II) {
        const RI = this._gl;
        let sI = RI.UNSIGNED_INT;
        return 15 === II ? sI = RI.UNSIGNED_SHORT : 17 === II || 13 === II ? sI = RI.UNSIGNED_INT_24_8 : 14 === II ? sI = RI.FLOAT : 18 === II ? sI = RI.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === II && (sI = RI.UNSIGNED_BYTE), sI
      }
      _setupFramebufferDepthAttachments(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          TI = arguments.length > 5 ? arguments[5] : void 0,
          eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const gI = this._gl;
        TI = TI ?? (II ? 13 : 14);
        const MI = this._getInternalFormatFromDepthTextureFormat(TI, RI, II);
        return II && RI ? this._createRenderBuffer(sI, WI, QI, gI.DEPTH_STENCIL, MI, eI ? -1 : gI.DEPTH_STENCIL_ATTACHMENT) : RI ? this._createRenderBuffer(sI, WI, QI, MI, MI, eI ? -1 : gI.DEPTH_ATTACHMENT) : II ? this._createRenderBuffer(sI, WI, QI, MI, MI, eI ? -1 : gI.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(II, RI, sI, WI, QI, TI) {
        let eI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const gI = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(gI, II, RI, sI, WI, QI, TI, eI)
      }
      _updateRenderBuffer(II, RI, sI, WI, QI, TI, eI) {
        let gI = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const MI = this._gl;
        return MI.bindRenderbuffer(MI.RENDERBUFFER, II), WI > 1 && MI.renderbufferStorageMultisample ? MI.renderbufferStorageMultisample(MI.RENDERBUFFER, WI, TI, RI, sI) : MI.renderbufferStorage(MI.RENDERBUFFER, QI, RI, sI), -1 !== eI && MI.framebufferRenderbuffer(MI.FRAMEBUFFER, eI, MI.RENDERBUFFER, II), gI && MI.bindRenderbuffer(MI.RENDERBUFFER, null), II
      }
      _releaseTexture(II) {
        this._deleteTexture(II._hardwareTexture), this.unbindAllTextures();
        const RI = this._internalTexturesCache.indexOf(II); - 1 !== RI && this._internalTexturesCache.splice(RI, 1), II._lodTextureHigh && II._lodTextureHigh.dispose(), II._lodTextureMid && II._lodTextureMid.dispose(), II._lodTextureLow && II._lodTextureLow.dispose(), II._irradianceTexture && II._irradianceTexture.dispose()
      }
      _deleteTexture(II) {
        II?.release()
      }
      _setProgram(II) {
        this._currentProgram !== II && ((0, QI.p)(II, this._gl), this._currentProgram = II)
      }
      bindSamplers(II) {
        const RI = II.getPipelineContext();
        this._setProgram(RI.program);
        const sI = II.getSamplers();
        for (let WI = 0; WI < sI.length; WI++) {
          const RI = II.getUniform(sI[WI]);
          RI && (this._boundUniforms[WI] = RI)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          QI = !1;
        const TI = RI && RI._associatedChannel > -1;
        sI && TI && (this._activeChannel = RI._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== RI || WI) {
          if (this._activateCurrentTexture(), RI && RI.isMultiview) throw gI.c.Error(["_bindTextureDirectly called with a multiview texture!", II, RI]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(II, RI?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = RI, RI && (RI._associatedChannel = this._activeChannel)
        } else sI && (QI = !0, this._activateCurrentTexture());
        return TI && !sI && this._bindSamplerUniformToChannel(RI._associatedChannel, this._activeChannel), QI
      }
      _bindTexture(II, RI, sI) {
        if (void 0 === II) return;
        RI && (RI._associatedChannel = II), this._activeChannel = II;
        const WI = RI ? this._getTextureTarget(RI) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(WI, RI)
      }
      unbindAllTextures() {
        for (let II = 0; II < this._maxSimultaneousTextures; II++) this._activeChannel = II, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.cq > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(II, RI, sI, WI) {
        void 0 !== II && (RI && (this._boundUniforms[II] = RI), this._setTexture(II, sI))
      }
      _bindSamplerUniformToChannel(II, RI) {
        const sI = this._boundUniforms[II];
        sI && sI._currentState !== RI && (this._gl.uniform1i(sI, RI), sI._currentState = RI)
      }
      _getTextureWrapMode(II) {
        switch (II) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(II, RI) {
        let sI, WI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          QI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!RI) return null != this._boundTexturesCache[II] && (this._activeChannel = II, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.cq > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (RI.video) {
          this._activeChannel = II;
          const sI = RI.getInternalTexture();
          sI && (sI._associatedChannel = II), RI.update()
        } else if (4 === RI.delayLoadState) return RI.delayLoad(), !1;
        sI = QI ? RI.depthStencilTexture : RI.isReady() ? RI.getInternalTexture() : RI.isCube ? this.emptyCubeTexture : RI.is3D ? this.emptyTexture3D : RI.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !WI && sI && (sI._associatedChannel = II);
        let TI = !0;
        this._boundTexturesCache[II] === sI && (WI || this._bindSamplerUniformToChannel(sI._associatedChannel, II), TI = !1), this._activeChannel = II;
        const eI = this._getTextureTarget(sI);
        if (TI && this._bindTextureDirectly(eI, sI, WI), sI && !sI.isMultiview) {
          if (sI.isCube && sI._cachedCoordinatesMode !== RI.coordinatesMode) {
            sI._cachedCoordinatesMode = RI.coordinatesMode;
            const II = 3 !== RI.coordinatesMode && 5 !== RI.coordinatesMode ? 1 : 0;
            RI.wrapU = II, RI.wrapV = II
          }
          sI._cachedWrapU !== RI.wrapU && (sI._cachedWrapU = RI.wrapU, this._setTextureParameterInteger(eI, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(RI.wrapU), sI)), sI._cachedWrapV !== RI.wrapV && (sI._cachedWrapV = RI.wrapV, this._setTextureParameterInteger(eI, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(RI.wrapV), sI)), sI.is3D && sI._cachedWrapR !== RI.wrapR && (sI._cachedWrapR = RI.wrapR, this._setTextureParameterInteger(eI, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(RI.wrapR), sI)), this._setAnisotropicLevel(eI, sI, RI.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(II, RI, sI, WI) {
        if (void 0 !== II && RI) {
          this._textureUnits && this._textureUnits.length === sI.length || (this._textureUnits = new Int32Array(sI.length));
          for (let RI = 0; RI < sI.length; RI++) {
            const WI = sI[RI].getInternalTexture();
            WI ? (this._textureUnits[RI] = II + RI, WI._associatedChannel = II + RI) : this._textureUnits[RI] = -1
          }
          this._gl.uniform1iv(RI, this._textureUnits);
          for (let II = 0; II < sI.length; II++) this._setTexture(this._textureUnits[II], sI[II], !0)
        }
      }
      _setAnisotropicLevel(II, RI, sI) {
        const WI = this._caps.textureAnisotropicFilterExtension;
        11 !== RI.samplingMode && 3 !== RI.samplingMode && 2 !== RI.samplingMode && (sI = 1), WI && RI._cachedAnisotropicFilteringLevel !== sI && (this._setTextureParameterFloat(II, WI.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(sI, this._caps.maxAnisotropy), RI), RI._cachedAnisotropicFilteringLevel = sI)
      }
      _setTextureParameterFloat(II, RI, sI, WI) {
        this._bindTextureDirectly(II, WI, !0, !0), this._gl.texParameterf(II, RI, sI)
      }
      _setTextureParameterInteger(II, RI, sI, WI) {
        WI && this._bindTextureDirectly(II, WI, !0, !0), this._gl.texParameteri(II, RI, sI)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let II = 0; II < this._caps.maxVertexAttribs; II++) this.disableAttributeByIndex(II)
        } else
          for (let II = 0, RI = this._vertexAttribArraysEnabled.length; II < RI; II++) II >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[II] || this.disableAttributeByIndex(II)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, MI.l)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, QI.z)(this._gl)
      }
      attachContextLostEvent(II) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", II, !1)
      }
      attachContextRestoredEvent(II) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", II, !1)
      }
      getError() {
        return this._gl.getError()
      }
      _canRenderToFloatFramebuffer() {
        return this._webGLVersion > 1 ? this._caps.colorBufferFloat : this._canRenderToFramebuffer(1)
      }
      _canRenderToHalfFloatFramebuffer() {
        return this._webGLVersion > 1 ? this._caps.colorBufferFloat : this._canRenderToFramebuffer(2)
      }
      _canRenderToFramebuffer(II) {
        const RI = this._gl;
        for (; RI.getError() !== RI.NO_ERROR;);
        let sI = !0;
        const WI = RI.createTexture();
        RI.bindTexture(RI.TEXTURE_2D, WI), RI.texImage2D(RI.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(II), 1, 1, 0, RI.RGBA, this._getWebGLTextureType(II), null), RI.texParameteri(RI.TEXTURE_2D, RI.TEXTURE_MIN_FILTER, RI.NEAREST), RI.texParameteri(RI.TEXTURE_2D, RI.TEXTURE_MAG_FILTER, RI.NEAREST);
        const QI = RI.createFramebuffer();
        RI.bindFramebuffer(RI.FRAMEBUFFER, QI), RI.framebufferTexture2D(RI.FRAMEBUFFER, RI.COLOR_ATTACHMENT0, RI.TEXTURE_2D, WI, 0);
        const TI = RI.checkFramebufferStatus(RI.FRAMEBUFFER);
        if (sI = sI && TI === RI.FRAMEBUFFER_COMPLETE, sI = sI && RI.getError() === RI.NO_ERROR, sI && (RI.clear(RI.COLOR_BUFFER_BIT), sI = sI && RI.getError() === RI.NO_ERROR), sI) {
          RI.bindFramebuffer(RI.FRAMEBUFFER, null);
          const II = RI.RGBA,
            WI = RI.UNSIGNED_BYTE,
            QI = new Uint8Array(4);
          RI.readPixels(0, 0, 1, 1, II, WI, QI), sI = sI && RI.getError() === RI.NO_ERROR
        }
        for (RI.deleteTexture(WI), RI.deleteFramebuffer(QI), RI.bindFramebuffer(RI.FRAMEBUFFER, null); !sI && RI.getError() !== RI.NO_ERROR;);
        return sI
      }
      _getWebGLTextureType(II) {
        if (1 === this._webGLVersion) {
          switch (II) {
            case 1:
              return this._gl.FLOAT;
            case 2:
              return this._gl.HALF_FLOAT_OES;
            case 0:
              return this._gl.UNSIGNED_BYTE;
            case 8:
              return this._gl.UNSIGNED_SHORT_4_4_4_4;
            case 9:
              return this._gl.UNSIGNED_SHORT_5_5_5_1;
            case 10:
              return this._gl.UNSIGNED_SHORT_5_6_5
          }
          return this._gl.UNSIGNED_BYTE
        }
        switch (II) {
          case 3:
            return this._gl.BYTE;
          case 0:
            return this._gl.UNSIGNED_BYTE;
          case 4:
            return this._gl.SHORT;
          case 5:
            return this._gl.UNSIGNED_SHORT;
          case 6:
            return this._gl.INT;
          case 7:
            return this._gl.UNSIGNED_INT;
          case 1:
            return this._gl.FLOAT;
          case 2:
            return this._gl.HALF_FLOAT;
          case 8:
            return this._gl.UNSIGNED_SHORT_4_4_4_4;
          case 9:
            return this._gl.UNSIGNED_SHORT_5_5_5_1;
          case 10:
            return this._gl.UNSIGNED_SHORT_5_6_5;
          case 11:
            return this._gl.UNSIGNED_INT_2_10_10_10_REV;
          case 12:
            return this._gl.UNSIGNED_INT_24_8;
          case 13:
            return this._gl.UNSIGNED_INT_10F_11F_11F_REV;
          case 14:
            return this._gl.UNSIGNED_INT_5_9_9_9_REV;
          case 15:
            return this._gl.FLOAT_32_UNSIGNED_INT_24_8_REV
        }
        return this._gl.UNSIGNED_BYTE
      }
      _getInternalFormat(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = RI ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (II) {
          case 0:
            sI = this._gl.ALPHA;
            break;
          case 1:
            sI = this._gl.LUMINANCE;
            break;
          case 2:
            sI = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            sI = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            sI = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            sI = RI ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            sI = RI ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (II) {
          case 8:
            sI = this._gl.RED_INTEGER;
            break;
          case 9:
            sI = this._gl.RG_INTEGER;
            break;
          case 10:
            sI = this._gl.RGB_INTEGER;
            break;
          case 11:
            sI = this._gl.RGBA_INTEGER
        }
        return sI
      }
      _getRGBABufferInternalSizedFormat(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== RI) switch (RI) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return sI ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (II) {
          case 3:
            switch (RI) {
              case 6:
                return this._gl.R8_SNORM;
              case 7:
                return this._gl.RG8_SNORM;
              case 4:
                return this._gl.RGB8_SNORM;
              case 8:
                return this._gl.R8I;
              case 9:
                return this._gl.RG8I;
              case 10:
                return this._gl.RGB8I;
              case 11:
                return this._gl.RGBA8I;
              default:
                return this._gl.RGBA8_SNORM
            }
          case 0:
            switch (RI) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return sI ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return sI ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
              case 8:
                return this._gl.R8UI;
              case 9:
                return this._gl.RG8UI;
              case 10:
                return this._gl.RGB8UI;
              case 11:
                return this._gl.RGBA8UI;
              case 0:
                return this._gl.ALPHA;
              case 1:
                return this._gl.LUMINANCE;
              case 2:
                return this._gl.LUMINANCE_ALPHA;
              default:
                return this._gl.RGBA8
            }
          case 4:
            switch (RI) {
              case 8:
                return this._gl.R16I;
              case 36760:
                return this._gl.R16_SNORM_EXT;
              case 36761:
                return this._gl.RG16_SNORM_EXT;
              case 36762:
                return this._gl.RGB16_SNORM_EXT;
              case 36763:
                return this._gl.RGBA16_SNORM_EXT;
              case 9:
                return this._gl.RG16I;
              case 10:
                return this._gl.RGB16I;
              default:
                return this._gl.RGBA16I
            }
          case 5:
            switch (RI) {
              case 8:
                return this._gl.R16UI;
              case 33322:
                return this._gl.R16_EXT;
              case 33324:
                return this._gl.RG16_EXT;
              case 32852:
                return this._gl.RGB16_EXT;
              case 32859:
                return this._gl.RGBA16_EXT;
              case 9:
                return this._gl.RG16UI;
              case 10:
                return this._gl.RGB16UI;
              default:
                return this._gl.RGBA16UI
            }
          case 6:
            switch (RI) {
              case 8:
                return this._gl.R32I;
              case 9:
                return this._gl.RG32I;
              case 10:
                return this._gl.RGB32I;
              default:
                return this._gl.RGBA32I
            }
          case 7:
            switch (RI) {
              case 8:
                return this._gl.R32UI;
              case 9:
                return this._gl.RG32UI;
              case 10:
                return this._gl.RGB32UI;
              default:
                return this._gl.RGBA32UI
            }
          case 1:
            switch (RI) {
              case 6:
                return this._gl.R32F;
              case 7:
                return this._gl.RG32F;
              case 4:
                return this._gl.RGB32F;
              default:
                return this._gl.RGBA32F
            }
          case 2:
            switch (RI) {
              case 6:
                return this._gl.R16F;
              case 7:
                return this._gl.RG16F;
              case 4:
                return this._gl.RGB16F;
              default:
                return this._gl.RGBA16F
            }
          case 10:
            return this._gl.RGB565;
          case 13:
            return this._gl.R11F_G11F_B10F;
          case 14:
            return this._gl.RGB9_E5;
          case 8:
            return this._gl.RGBA4;
          case 9:
            return this._gl.RGB5_A1;
          case 11:
            switch (RI) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return sI ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(II, RI, sI, WI) {
        let QI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          TI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          eI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const MI = QI ? 4 : 3,
          OI = QI ? this._gl.RGBA : this._gl.RGB,
          lI = sI * WI * MI;
        if (eI) {
          if (eI.length < lI) return gI.c.Error(`Data buffer is too small to store the read pixels (${eI.length} should be more than ${lI})`), Promise.resolve(eI)
        } else eI = new Uint8Array(lI);
        return TI && this.flushFramebuffer(), this._gl.readPixels(II, RI, sI, WI, OI, this._gl.UNSIGNED_BYTE, eI), Promise.resolve(eI)
      }
      static get IsSupportedAsync() {
        return Promise.resolve(this.isSupported())
      }
      static get IsSupported() {
        return this.isSupported()
      }
      static isSupported() {
        if (null !== this._HasMajorPerformanceCaveat) return !this._HasMajorPerformanceCaveat;
        if (null === this._IsSupported) try {
          const II = TI.e._CreateCanvas(1, 1),
            RI = II.getContext("webgl") || II.getContext("experimental-webgl");
          this._IsSupported = null != RI && !!globalThis.WebGLRenderingContext
        } catch (II) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const II = TI.e._CreateCanvas(1, 1),
            RI = II.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || II.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !RI
        } catch (II) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    xI._TempClearColorUint32 = new Uint32Array(4), xI._TempClearColorInt32 = new Int32Array(4), xI._TempClearColorFloat32 = new Float32Array(4), xI.ExceptionList = [{
      key: "Chrome/63.0",
      capture: "63\\.0\\.3239\\.(\\d+)",
      captureConstraint: 108,
      targets: ["uniformBuffer"]
    }, {
      key: "Firefox/58",
      capture: null,
      captureConstraint: null,
      targets: ["uniformBuffer"]
    }, {
      key: "Firefox/59",
      capture: null,
      captureConstraint: null,
      targets: ["uniformBuffer"]
    }, {
      key: "Chrome/72.+?Mobile",
      capture: null,
      captureConstraint: null,
      targets: ["vao"]
    }, {
      key: "Chrome/73.+?Mobile",
      capture: null,
      captureConstraint: null,
      targets: ["vao"]
    }, {
      key: "Chrome/74.+?Mobile",
      capture: null,
      captureConstraint: null,
      targets: ["vao"]
    }, {
      key: "Mac OS.+Chrome/71",
      capture: null,
      captureConstraint: null,
      targets: ["vao"]
    }, {
      key: "Mac OS.+Chrome/72",
      capture: null,
      captureConstraint: null,
      targets: ["vao"]
    }, {
      key: "Mac OS.+Chrome",
      capture: null,
      captureConstraint: null,
      targets: ["uniformBuffer"]
    }, {
      key: "Chrome/12\\d\\..+?Mobile",
      capture: null,
      captureConstraint: null,
      targets: ["uniformBuffer"]
    }, {
      key: ".*AppleWebKit.*(15.4).*Safari",
      capture: null,
      captureConstraint: null,
      targets: ["antialias", "maxMSAASamples"]
    }, {
      key: ".*(15.4).*AppleWebKit.*Safari",
      capture: null,
      captureConstraint: null,
      targets: ["antialias", "maxMSAASamples"]
    }], xI._ConcatenateShader = XI.c, xI._IsSupported = null, xI._HasMajorPerformanceCaveat = null
  },
  43821: (II, RI, sI) => {
    var WI;
    sI.d(RI, {
        d: () => QI
      }),
      function(II) {
        II[II.PointerMove = 0] = "PointerMove", II[II.PointerDown = 1] = "PointerDown", II[II.PointerUp = 2] = "PointerUp"
      }(WI || (WI = {}));
    class QI {}
    QI.DOM_DELTA_PIXEL = 0, QI.DOM_DELTA_LINE = 1, QI.DOM_DELTA_PAGE = 2
  },
  43818: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      g: () => TI,
      k: () => QI
    });
    class WI {}
    WI.KEYDOWN = 1, WI.KEYUP = 2;
    class QI {
      constructor(II, RI) {
        this.type = II, this.event = RI
      }
    }
    class TI extends QI {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(II) {
        this.skipOnKeyboardObservable = II
      }
      constructor(II, RI) {
        super(II, RI), this.type = II, this.event = RI, this.skipOnKeyboardObservable = !1
      }
    }
  },
  43811: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      c: () => eI,
      d: () => gI
    });
    var WI = sI(40244);
    class QI {}
    QI.POINTERDOWN = 1, QI.POINTERUP = 2, QI.POINTERMOVE = 4, QI.POINTERWHEEL = 8, QI.POINTERPICK = 16, QI.POINTERTAP = 32, QI.POINTERDOUBLETAP = 64;
    class TI {
      constructor(II, RI) {
        this.type = II, this.event = RI
      }
    }
    class eI extends TI {
      constructor(II, RI, sI, QI) {
        super(II, RI), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new WI.j(sI, QI)
      }
    }
    class gI extends TI {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(II, RI), this._pickInfo = sI, this._inputManager = WI
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  43833: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI
    });
    class WI {
      static CompareLightsPriority(II, RI) {
        return II.shadowEnabled !== RI.shadowEnabled ? (RI.shadowEnabled ? 1 : 0) - (II.shadowEnabled ? 1 : 0) : RI.renderPriority - II.renderPriority
      }
    }
    WI.FALLOFF_DEFAULT = 0, WI.FALLOFF_PHYSICAL = 1, WI.FALLOFF_GLTF = 2, WI.FALLOFF_STANDARD = 3, WI.LIGHTMAP_DEFAULT = 0, WI.LIGHTMAP_SPECULAR = 1, WI.LIGHTMAP_SHADOWSONLY = 2, WI.INTENSITYMODE_AUTOMATIC = 0, WI.INTENSITYMODE_LUMINOUSPOWER = 1, WI.INTENSITYMODE_LUMINOUSINTENSITY = 2, WI.INTENSITYMODE_ILLUMINANCE = 3, WI.INTENSITYMODE_LUMINANCE = 4, WI.LIGHTTYPEID_POINTLIGHT = 0, WI.LIGHTTYPEID_DIRECTIONALLIGHT = 1, WI.LIGHTTYPEID_SPOTLIGHT = 2, WI.LIGHTTYPEID_HEMISPHERICLIGHT = 3, WI.LIGHTTYPEID_RECT_AREALIGHT = 4, WI.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  43459: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI
    });
    var WI, QI = sI(40266),
      TI = sI(43465);
    ! function(II) {
      II[II.Unknown = 0] = "Unknown", II[II.Url = 1] = "Url", II[II.Temp = 2] = "Temp", II[II.Raw = 3] = "Raw", II[II.Dynamic = 4] = "Dynamic", II[II.RenderTarget = 5] = "RenderTarget", II[II.MultiRenderTarget = 6] = "MultiRenderTarget", II[II.Cube = 7] = "Cube", II[II.CubeRaw = 8] = "CubeRaw", II[II.CubePrefiltered = 9] = "CubePrefiltered", II[II.Raw3D = 10] = "Raw3D", II[II.Raw2DArray = 11] = "Raw2DArray", II[II.DepthStencil = 12] = "DepthStencil", II[II.CubeRawRGBD = 13] = "CubeRawRGBD", II[II.Depth = 14] = "Depth", II[II.External = 15] = "External"
    }(WI || (WI = {}));
    class eI extends TI.c {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(II) {
        this._useMipMaps = II
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(II) {
        this._uniqueId = II
      }
      iJ() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new QI.d, this.onErrorObservable = new QI.d, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = II, this._source = RI, this._uniqueId = eI._Counter++, sI || (this._hardwareTexture = II._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, II, RI, sI), this.width = II, this.height = RI, this.depth = sI, this.baseWidth = II, this.baseHeight = RI, this.baseDepth = sI, this._size = II * RI * sI
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const II = this.onRebuildCallback(this),
            RI = RI => {
              RI._swapAndDie(this, !1), this.isReady = II.isReady
            };
          return void(II.isAsync ? II.proxy.then(RI) : RI(II.proxy))
        }
        let II;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(II = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (II => {
              II._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (II = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), II._swapAndDie(this, !1), this._bufferViewArray)
              for (let II = 0; II < this._bufferViewArray.length; II++) {
                const RI = this._bufferViewArray[II];
                RI && this._engine.updateRawTexture(this, RI, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, II)
              }
            this.isReady = !0;
            break;
          case 10:
            II = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), II._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (II = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), II._swapAndDie(this, !1), this._bufferViewArray)
              for (let II = 0; II < this._bufferViewArray.length; II++) {
                const RI = this._bufferViewArray[II];
                RI && this._engine.updateRawTexture2DArray(this, RI, this.format, this.invertY, this._compression, this.type, II)
              }
            this.isReady = !0;
            break;
          case 4:
            II = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), II._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(II = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              II._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            II = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), II._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return II = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (II => {
              II && II._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(II._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(II._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), II._hardwareTexture = this._hardwareTexture, II._setUniqueId(eI._Counter++), RI && (II._isRGBD = this._isRGBD), this._lodTextureHigh && (II._lodTextureHigh && II._lodTextureHigh.dispose(), II._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (II._lodTextureMid && II._lodTextureMid.dispose(), II._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (II._lodTextureLow && II._lodTextureLow.dispose(), II._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (II._irradianceTexture && II._irradianceTexture.dispose(), II._irradianceTexture = this._irradianceTexture);
        const sI = this._engine.getLoadedTexturesCache();
        let WI = sI.indexOf(this); - 1 !== WI && sI.splice(WI, 1), WI = sI.indexOf(II), -1 === WI && sI.push(II)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    eI._Counter = 0
  },
  43567: (II, RI, sI) => {
    function WI(II) {
      return 13 === II || 14 === II || 15 === II || 16 === II || 17 === II || 18 === II || 19 === II
    }

    function QI(II) {
      return 8 === II || 9 === II || 10 === II || 11 === II
    }

    function TI(II) {
      return 0 === II || 5 === II || 7 === II || 11 === II
    }

    function eI(II) {
      return 13 === II || 17 === II || 18 === II || 19 === II
    }
    sI.d(RI, {
      b: () => eI,
      d: () => WI,
      g: () => QI,
      k: () => TI
    })
  },
  43465: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    class WI {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(II) {
        this._cachedWrapU = II
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(II) {
        this._cachedWrapV = II
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(II) {
        this._cachedWrapR = II
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(II) {
        this._cachedAnisotropicFilteringLevel = II
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(II) {
        this._comparisonFunction = II
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(II) {
        this._useMipMaps = II
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = II, this._cachedWrapV = RI, this._cachedWrapR = sI, this._cachedAnisotropicFilteringLevel = WI, this.samplingMode = QI, this._comparisonFunction = TI, this
      }
      compareSampler(II) {
        return this._cachedWrapU === II._cachedWrapU && this._cachedWrapV === II._cachedWrapV && this._cachedWrapR === II._cachedWrapR && this._cachedAnisotropicFilteringLevel === II._cachedAnisotropicFilteringLevel && this.samplingMode === II.samplingMode && this._comparisonFunction === II._comparisonFunction && this._useMipMaps === II._useMipMaps
      }
    }
  },
  43755: (II, RI, sI) => {
    function WI(II) {
      II.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    sI.d(RI, {
      d: () => WI
    })
  },
  43544: (II, RI, sI) => {
    function WI(II) {
      return void 0 === II.getPipelineContext
    }
    sI.d(RI, {
      d: () => WI
    })
  },
  43965: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI
    });
    var WI = sI(43521);
    class QI {
      static GetEffect(II) {
        return void 0 === II.getPipelineContext ? II.effect : II
      }
      constructor(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = II.createDrawContext(), RI && (this.materialContext = II.createMaterialContext())
      }
      setEffect(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        sI || this.effect === II || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = II, void 0 !== RI && (this.defines = RI), sI && this.drawContext?.reset()
      }
      dispose() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const RI = this.effect;
          II ? RI.dispose() : WI.d.SetImmediate((() => {
            RI.iJ().onEndFrameObservable.addOnce((() => {
              RI.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  43492: (II, RI, sI) => {
    sI.d(RI, {
      c: () => AI,
      f: () => zI,
      g: () => OI,
      i: () => lI
    });
    var WI = sI(43499),
      QI = sI(43504),
      TI = sI(43483),
      eI = sI(41907),
      gI = sI(43518),
      MI = sI(43512);

    function OI(II, RI) {
      return (0, QI.B)(RI).cachedPipelines[II]
    }

    function lI(II) {
      const RI = II._name,
        sI = II.context;
      if (RI && sI) {
        const II = (0, QI.B)(sI),
          WI = II.cachedPipelines[RI];
        WI?.dispose(), delete II.cachedPipelines[RI]
      }
    }

    function AI(II, RI, sI, QI, TI, eI, MI) {
      let OI, lI;
      const AI = (0, WI.l)() ? eI?.getHostDocument() : null;
      OI = "string" === typeof RI ? RI : "string" === typeof RI.vertexSource ? "source:" + RI.vertexSource : "string" === typeof RI.vertexElement ? AI?.getElementById(RI.vertexElement) || RI.vertexElement : RI.vertex || RI, lI = "string" === typeof RI ? RI : "string" === typeof RI.fragmentSource ? "source:" + RI.fragmentSource : "string" === typeof RI.fragmentElement ? AI?.getElementById(RI.fragmentElement) || RI.fragmentElement : RI.fragment || RI;
      const zI = [void 0, void 0],
        JI = () => {
          if (zI[0] && zI[1]) {
            const [WI, OI] = zI;
            (0, gI.f)(II), (0, gI.l)(WI, II, ((WI, lI) => {
              MI && (MI._vertexSourceCodeBeforeMigration = lI), sI && (WI = sI("vertex", WI)), II.isFragment = !0, (0, gI.l)(OI, II, ((eI, OI) => {
                MI && (MI._fragmentSourceCodeBeforeMigration = OI), sI && (eI = sI("fragment", eI));
                const lI = (0, gI.b)(WI, eI, II);
                II = null;
                const AI = function(II, RI, sI, WI) {
                  if (sI) {
                    return {
                      vertexSourceCode: (1 === WI ? "//" : "") + "#define SHADER_NAME vertex:" + (sI.vertexElement || sI.vertex || sI.spectorName || sI) + "\n" + II,
                      fragmentSourceCode: (1 === WI ? "//" : "") + "#define SHADER_NAME fragment:" + (sI.fragmentElement || sI.fragment || sI.spectorName || sI) + "\n" + RI
                    }
                  }
                  return {
                    vertexSourceCode: II,
                    fragmentSourceCode: RI
                  }
                }(lI.vertexCode, lI.fragmentCode, RI, TI);
                QI?.(AI.vertexSourceCode, AI.fragmentSourceCode)
              }), eI)
            }), eI)
          }
        };
      cI(OI, "Vertex", "", (II => {
        MI && (MI._rawVertexSourceCode = II), zI[0] = II, JI()
      }), TI), cI(lI, "Fragment", "Pixel", (II => {
        MI && (MI._rawFragmentSourceCode = II), zI[1] = II, JI()
      }), TI)
    }

    function cI(II, RI, sI, QI, eI, gI) {
      if ("undefined" !== typeof HTMLElement && II instanceof HTMLElement) {
        return void QI((0, WI.b)(II))
      }
      if ("source:" === II.substring(0, 7)) return void QI(II.substring(7));
      if ("base64:" === II.substring(0, 7)) {
        return void QI(window.atob(II.substring(7)))
      }
      const OI = TI.d.GetShadersStore(eI);
      if (OI[II + RI + "Shader"]) return void QI(OI[II + RI + "Shader"]);
      if (sI && OI[II + sI + "Shader"]) return void QI(OI[II + sI + "Shader"]);
      let lI;
      if (lI = "." === II[0] || "/" === II[0] || II.indexOf("http") > -1 ? II : TI.d.GetShadersRepository(eI) + II, !(gI = gI || MI.g)) throw new Error("loadFileInjection is not defined");
      gI(lI + "." + RI.toLowerCase() + ".fx", QI)
    }
    const zI = (II, RI, sI, WI) => {
      try {
        const TI = II.context ? (0, QI.B)(II.context) : null;
        TI && (TI.disableParallelShaderCompile = II.disableParallelCompilation);
        const eI = II.existingPipelineContext || RI(II.shaderProcessingContext);
        return eI._name = II.name, II.name && TI && (TI.cachedPipelines[II.name] = eI), sI(eI, II.vertex, II.fragment, !!II.createAsRaw, "", "", II.rebuildRebind, II.defines, II.transformFeedbackVaryings, "", (() => {
          WI(eI, (() => {
            II.onRenderingStateCompiled?.(eI)
          }))
        })), eI
      } catch (TI) {
        throw eI.c.Error("Error compiling effect"), TI
      }
    }
  },
  43475: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI
    });
    var WI = sI(40266),
      QI = sI(41907),
      TI = sI(43483),
      eI = sI(43492),
      gI = sI(43521);
    class MI {
      static get ShadersRepository() {
        return TI.d.ShadersRepository
      }
      static set ShadersRepository(II) {
        TI.d.ShadersRepository = II
      }
      get rC() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new WI.d), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(II, RI, sI) {
        let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          TI = arguments.length > 4 ? arguments[4] : void 0,
          gI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          OI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          lI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          AI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          cI = arguments.length > 9 ? arguments[9] : void 0,
          zI = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          JI = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          qI = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new WI.d, this.onErrorObservable = new WI.d, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = II, this._key = zI;
        const XI = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let wI;
        if (RI.attributes) {
          const II = RI;
          if (this._engine = sI, this._attributesNames = II.attributes, this._uniformsNames = II.uniformsNames.concat(II.samplers), this._samplerList = II.samplers.slice(), this.defines = II.defines, this.onError = II.onError, this.onCompiled = II.onCompiled, this._fallbacks = II.fallbacks, this._indexParameters = II.indexParameters, this._transformFeedbackVaryings = II.transformFeedbackVaryings || null, this._multiTarget = !!II.multiTarget, this._shaderLanguage = II.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!II.disableParallelShaderCompilation, II.uniformBuffersNames) {
            this._uniformBuffersNamesList = II.uniformBuffersNames.slice();
            for (let RI = 0; RI < II.uniformBuffersNames.length; RI++) this._uniformBuffersNames[II.uniformBuffersNames[RI]] = RI
          }
          this._processFinalCode = II.processFinalCode ?? null, this._processCodeAfterIncludes = II.processCodeAfterIncludes ?? void 0, qI = II.extraInitializationsAsync, wI = II.existingPipelineContext
        } else this._engine = TI, this.defines = null == gI ? "" : gI, this._uniformsNames = sI.concat(QI), this._samplerList = QI ? QI.slice() : [], this._attributesNames = RI, this._uniformBuffersNamesList = [], this._shaderLanguage = JI, this.onError = AI, this.onCompiled = lI, this._indexParameters = cI, this._fallbacks = OI;
        "WEBGL2" === this._engine.shaderPlatformName && (wI = (0, eI.g)(XI, this._engine._gl) ?? wI), this._attributeLocationByName = {}, this.uniqueId = MI._UniqueIdSeed++, wI ? (this._pipelineContext = wI, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, qI).catch((II => {
          const RI = II?.message ?? String(II),
            sI = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${RI}`);
          II && "string" === typeof II.stack && (sI.stack = `${sI.message}\nCaused by: ${II.stack}`), this._processCompilationErrors(sI)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.rC || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          WI = arguments.length > 3 ? arguments[3] : void 0;
        WI && await WI(), this._processingContext = sI || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const QI = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: II ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: TI.d.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: TI.d.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          OeI: this._engine.OeI,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, eI.c)(QI, this.name, this._processFinalCode, ((II, sI) => {
          this._vertexSourceCode = II, this._fragmentSourceCode = sI, this._prepareEffect(RI)
        }), this._shaderLanguage, this._engine, this)
      }
      get key() {
        return this._key
      }
      isReady() {
        try {
          return this._isReadyInternal()
        } catch {
          return !1
        }
      }
      _isReadyInternal() {
        return !!this._engine.rC || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      iJ() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(II) {
        return this._attributes[II]
      }
      getAttributeLocationByName(II) {
        return this._attributeLocationByName[II]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(II) {
        return this._uniformsNames.indexOf(II)
      }
      getUniform(II) {
        return this._uniforms[II]
      }
      getSamplers() {
        return this._samplerList
      }
      getUniformNames() {
        return this._uniformsNames
      }
      getUniformBuffersNames() {
        return this._uniformBuffersNamesList
      }
      getIndexParameters() {
        return this._indexParameters
      }
      getCompilationError() {
        return this._compilationError
      }
      allFallbacksProcessed() {
        return this._allFallbacksProcessed
      }
      async whenCompiledAsync() {
        return await new Promise((II => {
          this.executeWhenCompiled(II)
        }))
      }
      executeWhenCompiled(II) {
        this.isReady() ? II(this) : (this.onCompileObservable.add((RI => {
          II(RI)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(II) {
        (0, gI.e)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (RI => {
          this._processCompilationErrors(RI, II)
        }), 16, 12e4, !0, ` - Effect: ${"string"===typeof this.name?this.name:this.key}`)
      }
      get vertexSourceCode() {
        return this._vertexSourceCodeOverride && this._fragmentSourceCodeOverride ? this._vertexSourceCodeOverride : this._pipelineContext?._getVertexShaderCode() ?? this._vertexSourceCode
      }
      get fragmentSourceCode() {
        return this._vertexSourceCodeOverride && this._fragmentSourceCodeOverride ? this._fragmentSourceCodeOverride : this._pipelineContext?._getFragmentShaderCode() ?? this._fragmentSourceCode
      }
      get vertexSourceCodeBeforeMigration() {
        return this._vertexSourceCodeBeforeMigration
      }
      get fragmentSourceCodeBeforeMigration() {
        return this._fragmentSourceCodeBeforeMigration
      }
      get rawVertexSourceCode() {
        return this._rawVertexSourceCode
      }
      get rawFragmentSourceCode() {
        return this._rawFragmentSourceCode
      }
      getPipelineGenerationOptions() {
        return {
          platformName: this._engine.shaderPlatformName,
          shaderLanguage: this._shaderLanguage,
          shaderNameOrContent: this.name,
          key: this._key,
          defines: this.defines.split("\n"),
          addGlobalDefines: !1,
          extendedProcessingOptions: {
            indexParameters: this._indexParameters,
            isNDCHalfZRange: this._engine.isNDCHalfZRange,
            OeI: this._engine.OeI,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(II, RI, sI, WI) {
        this._isReady = !1, this._vertexSourceCodeOverride = II, this._fragmentSourceCodeOverride = RI, this.onError = (II, RI) => {
          WI && WI(RI)
        }, this.onCompiled = () => {
          const II = this.iJ().scenes;
          if (II)
            for (let RI = 0; RI < II.length; RI++) II[RI].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(sI)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(II) {
        if (this._pipelineContext = II, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let RI = 0; RI < this._attributesNames.length; RI++) {
            const II = this._attributesNames[RI];
            this._attributeLocationByName[II] = this._attributes[RI]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), MI.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = this._pipelineContext;
        this._isReady = !1;
        try {
          const sI = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            WI = sI ? null : this.defines,
            QI = sI ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            TI = sI ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            gI = this._engine;
          this._pipelineContext = (0, eI.f)({
            existingPipelineContext: II ? RI : null,
            vertex: QI,
            fragment: TI,
            context: "WEBGL2" === gI.shaderPlatformName || "WEBGL1" === gI.shaderPlatformName ? gI._gl : void 0,
            rebuildRebind: (II, RI, sI, WI) => this._rebuildProgram(II, RI, sI, WI),
            defines: WI,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: sI,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: sI => {
              RI && !II && this._engine._deletePipelineContext(RI), sI && this._onRenderingStateCompiled(sI)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(RI)
        } catch (sI) {
          this._processCompilationErrors(sI, RI)
        }
      }
      _getShaderCodeAndErrorLine(II, RI, sI) {
        const WI = sI ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let QI = null;
        if (RI && II) {
          const TI = RI.match(WI);
          if (TI && 2 === TI.length) {
            const RI = parseInt(TI[1]),
              WI = II.split("\n", -1);
            WI.length >= RI && (QI = `Offending line [${RI}] in ${sI?"fragment":"vertex"} code: ${WI[RI-1]}`)
          }
        }
        return [II, QI]
      }
      _processCompilationErrors(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof II?.stack ? II.stack : II?.message ?? String(II);
        const sI = this._attributesNames,
          WI = this._fallbacks;
        if (QI.c.Error("Unable to compile effect:"), QI.c.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), QI.c.Error(`Attributes: ${sI.join(" ")}`), QI.c.Error("Defines:\n" + this.defines), MI.LogShaderCodeOnCompilationError) {
          let II, RI = null,
            sI = null;
          this._pipelineContext?._getVertexShaderCode() && ([II, RI] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), II && (QI.c.Error("Vertex code:"), QI.c.Error(II))), this._pipelineContext?._getFragmentShaderCode() && ([II, sI] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), II && (QI.c.Error("Fragment code:"), QI.c.Error(II))), RI && QI.c.Error(RI), sI && QI.c.Error(sI)
        }
        QI.c.Error("Error: " + this._compilationError);
        const TI = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        RI && (this._pipelineContext = RI, this._isReady = !0, TI()), WI ? (this._pipelineContext = null, WI.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, QI.c.Error("Trying next fallback."), this.defines = WI.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, TI(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, RI || TI())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(II, RI) {
        this._engine._bindTexture(this._samplers[II], RI, II)
      }
      setTexture(II, RI) {
        this._engine.setTexture(this._samplers[II], this._uniforms[II], RI, II)
      }
      setTextureArray(II, RI) {
        const sI = II + "Ex";
        if (-1 === this._samplerList.indexOf(sI + "0")) {
          const WI = this._samplerList.indexOf(II);
          for (let II = 1; II < RI.length; II++) {
            const RI = sI + (II - 1).toString();
            this._samplerList.splice(WI + II, 0, RI)
          }
          let QI = 0;
          for (const II of this._samplerList) this._samplers[II] = QI, QI += 1
        }
        this._engine.setTextureArray(this._samplers[II], this._uniforms[II], RI, II)
      }
      bindUniformBuffer(II, RI) {
        const sI = this._uniformBuffersNames[RI];
        void 0 === sI || MI._BaseCache[sI] === II && this._engine._features.useUBOBindingCache || (MI._BaseCache[sI] = II, this._engine.bindUniformBufferBase(II, sI, RI))
      }
      bindUniformBlock(II, RI) {
        this._engine.bindUniformBlock(this._pipelineContext, II, RI)
      }
      setInt(II, RI) {
        return this._pipelineContext.setInt(II, RI), this
      }
      setInt2(II, RI, sI) {
        return this._pipelineContext.setInt2(II, RI, sI), this
      }
      setInt3(II, RI, sI, WI) {
        return this._pipelineContext.setInt3(II, RI, sI, WI), this
      }
      setInt4(II, RI, sI, WI, QI) {
        return this._pipelineContext.setInt4(II, RI, sI, WI, QI), this
      }
      setIntArray(II, RI) {
        return this._pipelineContext.setIntArray(II, RI), this
      }
      setIntArray2(II, RI) {
        return this._pipelineContext.setIntArray2(II, RI), this
      }
      setIntArray3(II, RI) {
        return this._pipelineContext.setIntArray3(II, RI), this
      }
      setIntArray4(II, RI) {
        return this._pipelineContext.setIntArray4(II, RI), this
      }
      setUInt(II, RI) {
        return this._pipelineContext.setUInt(II, RI), this
      }
      setUInt2(II, RI, sI) {
        return this._pipelineContext.setUInt2(II, RI, sI), this
      }
      setUInt3(II, RI, sI, WI) {
        return this._pipelineContext.setUInt3(II, RI, sI, WI), this
      }
      setUInt4(II, RI, sI, WI, QI) {
        return this._pipelineContext.setUInt4(II, RI, sI, WI, QI), this
      }
      setUIntArray(II, RI) {
        return this._pipelineContext.setUIntArray(II, RI), this
      }
      setUIntArray2(II, RI) {
        return this._pipelineContext.setUIntArray2(II, RI), this
      }
      setUIntArray3(II, RI) {
        return this._pipelineContext.setUIntArray3(II, RI), this
      }
      setUIntArray4(II, RI) {
        return this._pipelineContext.setUIntArray4(II, RI), this
      }
      setFloatArray(II, RI) {
        return this._pipelineContext.setArray(II, RI), this
      }
      setFloatArray2(II, RI) {
        return this._pipelineContext.setArray2(II, RI), this
      }
      setFloatArray3(II, RI) {
        return this._pipelineContext.setArray3(II, RI), this
      }
      setFloatArray4(II, RI) {
        return this._pipelineContext.setArray4(II, RI), this
      }
      setArray(II, RI) {
        return this._pipelineContext.setArray(II, RI), this
      }
      setArray2(II, RI) {
        return this._pipelineContext.setArray2(II, RI), this
      }
      setArray3(II, RI) {
        return this._pipelineContext.setArray3(II, RI), this
      }
      setArray4(II, RI) {
        return this._pipelineContext.setArray4(II, RI), this
      }
      setMatrices(II, RI) {
        return this._pipelineContext.setMatrices(II, RI), this
      }
      setMatrix(II, RI) {
        return this._pipelineContext.setMatrix(II, RI), this
      }
      setMatrix3x3(II, RI) {
        return this._pipelineContext.setMatrix3x3(II, RI), this
      }
      setMatrix2x2(II, RI) {
        return this._pipelineContext.setMatrix2x2(II, RI), this
      }
      setFloat(II, RI) {
        return this._pipelineContext.setFloat(II, RI), this
      }
      setBool(II, RI) {
        return this._pipelineContext.setInt(II, RI ? 1 : 0), this
      }
      setVector2(II, RI) {
        return this._pipelineContext.setVector2(II, RI), this
      }
      setFloat2(II, RI, sI) {
        return this._pipelineContext.setFloat2(II, RI, sI), this
      }
      setVector3(II, RI) {
        return this._pipelineContext.setVector3(II, RI), this
      }
      setFloat3(II, RI, sI, WI) {
        return this._pipelineContext.setFloat3(II, RI, sI, WI), this
      }
      setVector4(II, RI) {
        return this._pipelineContext.setVector4(II, RI), this
      }
      setQuaternion(II, RI) {
        return this._pipelineContext.setQuaternion(II, RI), this
      }
      setFloat4(II, RI, sI, WI, QI) {
        return this._pipelineContext.setFloat4(II, RI, sI, WI, QI), this
      }
      setColor3(II, RI) {
        return this._pipelineContext.setColor3(II, RI), this
      }
      setColor4(II, RI, sI) {
        return this._pipelineContext.setColor4(II, RI, sI), this
      }
      setDirectColor4(II, RI) {
        return this._pipelineContext.setDirectColor4(II, RI), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (MI.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, eI.i)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        RI && (TI.d.GetShadersStore(WI)[`${II}PixelShader`] = RI), sI && (TI.d.GetShadersStore(WI)[`${II}VertexShader`] = sI)
      }
      static ResetCache() {
        MI._BaseCache = {}
      }
    }
    MI.LogShaderCodeOnCompilationError = !0, MI.PersistentMode = !1, MI.AutomaticallyClearCodeCache = !1, MI._UniqueIdSeed = 0, MI._BaseCache = {}, MI.ShadersStore = TI.d.ShadersStore, MI.IncludesShadersStore = TI.d.IncludesShadersStore
  },
  43785: (II, RI, sI) => {
    sI.d(RI, {
      d: () => lI,
      f: () => HI,
      j: () => SI
    });
    var WI = sI(43475),
      QI = sI(40244),
      TI = sI(40274),
      eI = sI(43763);
    const gI = new QI.c,
      MI = new QI.c,
      OI = new QI.c,
      lI = {
        rU: () => {},
        eyeAtCamera: !0
      };

    function AI(II, RI, sI) {
      const WI = sI.AeI(),
        QI = RI.AeI();
      for (let TI = 0; TI < 16; TI++) WI[TI] = QI[TI];
      return WI[12] -= II.x, WI[13] -= II.y, WI[14] -= II.z, sI.markAsUpdated(), sI
    }

    function cI(II, RI, sI) {
      return (0, TI.j)(RI, MI), AI(II, MI, OI), (0, TI.j)(OI, sI), sI
    }

    function zI(II, RI, sI) {
      if (!lI.eyeAtCamera) return cI(II, RI, sI);
      const WI = sI.AeI(),
        QI = RI.AeI();
      for (let TI = 0; TI < 16; TI++) WI[TI] = QI[TI];
      return WI[12] = 0, WI[13] = 0, WI[14] = 0, sI.markAsUpdated(), sI
    }

    function JI(II, RI, sI, WI) {
      return (0, TI.r)(zI(II, RI, WI), sI, WI), WI
    }

    function qI(II, RI, sI, WI) {
      return (0, TI.j)(sI, MI), (0, TI.r)(RI, MI, OI), AI(II, OI, MI), zI(II, sI, OI), (0, TI.r)(MI, OI, WI), WI
    }

    function XI(II, RI, sI, WI, QI, eI) {
      return (0, TI.j)(sI, MI), (0, TI.r)(RI, MI, OI), AI(II, OI, MI), JI(II, WI, QI, OI), (0, TI.r)(MI, OI, eI), eI
    }

    function wI(II, RI) {
      const sI = lI.rU();
      if (!sI || gI === RI) return RI;
      gI.updateFlag = RI.updateFlag;
      const WI = sI.floatingOriginOffset;
      switch (II) {
        case "world":
          return AI(WI, RI, gI);
        case "view":
          return zI(WI, RI, gI);
        case "worldView":
          return qI(WI, RI, sI.getViewMatrix(), gI);
        case "viewProjection":
          return JI(WI, sI.getViewMatrix(), sI.getProjectionMatrix(), gI);
        case "worldViewProjection":
          return XI(WI, RI, sI.getTransformMatrix(), sI.getViewMatrix(), sI.getProjectionMatrix(), gI);
        default:
          if (II.startsWith("u_")) {
            const QI = II.toLowerCase();
            if (QI.startsWith("u_worldviewprojection")) return XI(WI, RI, sI.getTransformMatrix(), sI.getViewMatrix(), sI.getProjectionMatrix(), gI);
            if (QI.startsWith("u_viewprojection")) return JI(WI, sI.getViewMatrix(), sI.getProjectionMatrix(), gI);
            if (QI.startsWith("u_worldview")) return qI(WI, RI, sI.getViewMatrix(), gI);
            if (QI.startsWith("u_world")) return AI(WI, RI, gI);
            if (QI.startsWith("u_view")) return zI(WI, RI, gI)
          }
          return RI
      }
    }
    const EI = eI.b,
      kI = WI.b,
      bI = EI.prototype._updateMatrixForUniform,
      xI = WI.b.prototype.setMatrix;

    function SI() {
      WI.b.prototype.setMatrix = xI, kI._setMatrixOverride = void 0, EI.prototype._updateMatrixForUniform = bI, EI.prototype._updateMatrixForUniformOverride = void 0
    }

    function HI() {
      kI.prototype._setMatrixOverride = xI, kI.prototype.setMatrix = function(II, RI) {
        return this._setMatrixOverride(II, wI(II, RI)), this
      }, EI.prototype._updateMatrixForUniformOverride = bI, EI.prototype._updateMatrixForUniform = function(II, RI) {
        this._updateMatrixForUniformOverride(II, wI(II, RI))
      }
    }
  },
  43761: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      d: () => QI
    });
    var WI = sI(43755);

    function QI(II, RI) {
      RI.WHITEBALANCE && II.push("whiteBalanceMatrix"), RI.EXPOSURE && II.push("exposureLinear"), RI.CONTRAST && II.push("contrast"), RI.COLORGRADING && II.push("colorTransformSettings"), (RI.VIGNETTE || RI.DITHER) && II.push("vInverseScreenSize"), RI.VIGNETTE && (II.push("vignetteSettings1"), II.push("vignetteSettings2")), RI.COLORCURVES && (0, WI.d)(II), RI.DITHER && II.push("ditherIntensity")
    }

    function TI(II, RI) {
      RI.COLORGRADING && II.push("txColorTransform")
    }
  },
  43746: (II, RI, sI) => {
    sI.d(RI, {
      e: () => dI,
      h: () => ZI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(40266),
      eI = sI(40354),
      gI = sI(40271),
      MI = sI(40244);
    const OI = [
        [0, .18006, .26352, -.24341],
        [10, .18066, .26589, -.25479],
        [20, .18133, .26846, -.26876],
        [30, .18208, .27119, -.28539],
        [40, .18293, .27407, -.3047],
        [50, .18388, .27709, -.32675],
        [60, .18494, .28021, -.35156],
        [70, .18611, .28342, -.37915],
        [80, .1874, .28668, -.40955],
        [90, .1888, .28997, -.44278],
        [100, .19032, .29326, -.47888],
        [125, .19462, .30141, -.58204],
        [150, .19962, .30921, -.70471],
        [175, .20525, .31647, -.84901],
        [200, .21142, .32312, -1.0182],
        [225, .21807, .32909, -1.2168],
        [250, .22511, .33439, -1.4512],
        [275, .23247, .33904, -1.7298],
        [300, .2401, .34308, -2.0637],
        [325, .24792, .34655, -2.4681],
        [350, .25591, .34951, -2.9641],
        [375, .264, .352, -3.5814],
        [400, .27218, .35407, -4.3633],
        [425, .28039, .35577, -5.3762],
        [450, .28863, .35714, -6.7262],
        [475, .29685, .35823, -8.5955],
        [500, .30505, .35907, -11.324],
        [525, .3132, .35968, -15.628],
        [550, .32129, .36011, -23.325],
        [575, .32931, .36038, -40.77],
        [600, .33724, .36051, -116.45]
      ],
      lI = 1e6 / OI[OI.length - 1][0],
      AI = 150;

    function cI(II, RI) {
      const sI = Number.isNaN(II) ? lI : Math.max(II, lI),
        WI = (0, gI.Clamp)(1e6 / sI, OI[0][0], OI[OI.length - 1][0]);
      let QI = 0,
        TI = OI.length - 1;
      for (; TI - QI > 1;) {
        const II = QI + TI >> 1;
        OI[II][0] <= WI ? QI = II : TI = II
      }
      const eI = QI,
        [cI, zI, JI, qI] = OI[eI],
        [XI, wI, EI, kI] = OI[eI + 1],
        bI = (WI - cI) / (XI - cI),
        xI = MI.j.Lerp(new MI.j(zI, JI), new MI.j(wI, EI), bI),
        SI = MI.j.Normalize(new MI.j(1, qI)),
        HI = MI.j.Normalize(new MI.j(1, kI)),
        pI = MI.j.Normalize(MI.j.Lerp(SI, HI, bI)),
        vI = (0, gI.Clamp)(RI, -150, AI);
      xI.MOI(pI.scale(vI / 3e3));
      const KI = 2 * xI.x - 8 * xI.y + 4,
        rI = 3 * xI.x / KI,
        dI = 2 * xI.y / KI;
      return new MI.n(rI / dI, 1, (1 - rI - dI) / dI)
    }
    const zI = MI.c.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      JI = MI.c.Invert(zI);

    function qI(II, RI) {
      const sI = RI > 0 ? II / RI : 10;
      return (0, gI.Clamp)(sI, .1, 10)
    }

    function XI(II, RI) {
      const sI = MI.n.TransformNormal(II, zI),
        WI = MI.n.TransformNormal(RI, zI),
        QI = MI.c.FromArray([qI(WI.x, sI.x), 0, 0, 0, 0, qI(WI.y, sI.y), 0, 0, 0, 0, qI(WI.z, sI.z), 0, 0, 0, 0, 1]);
      return zI.multiply(QI).multiply(JI)
    }
    const wI = new MI.n(.95047, 1, 1.08883),
      EI = MI.c.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(XI(wI, cI(6500, 0))),
      kI = MI.c.Invert(EI),
      bI = MI.n.TransformNormal(new MI.n(1, 1, 1), EI);
    var xI = sI(43645),
      SI = sI(43755);
    let HI = (() => {
      var II;
      let RI, sI, TI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI = [],
        wI = [],
        EI = [],
        kI = [],
        bI = [],
        HI = [],
        pI = [],
        vI = [],
        KI = [],
        rI = [],
        dI = [],
        jI = [],
        nI = [],
        ZI = [],
        LI = [],
        CI = [],
        FI = [],
        iI = [],
        mI = [],
        VI = [],
        DI = [],
        BI = [],
        tI = [],
        fI = [];
      return II = class {
        constructor() {
          this._dirty = !0, this._tempColor = new eI.f(0, 0, 0, 0), this._globalCurve = new eI.f(0, 0, 0, 0), this._highlightsCurve = new eI.f(0, 0, 0, 0), this._midtonesCurve = new eI.f(0, 0, 0, 0), this._shadowsCurve = new eI.f(0, 0, 0, 0), this._positiveCurve = new eI.f(0, 0, 0, 0), this._negativeCurve = new eI.f(0, 0, 0, 0), this._globalHue = (0, WI.l)(this, XI, 30), this._globalDensity = ((0, WI.l)(this, wI), (0, WI.l)(this, EI, 0)), this._globalSaturation = ((0, WI.l)(this, kI), (0, WI.l)(this, bI, 0)), this._globalExposure = ((0, WI.l)(this, HI), (0, WI.l)(this, pI, 0)), this._highlightsHue = ((0, WI.l)(this, vI), (0, WI.l)(this, KI, 30)), this._highlightsDensity = ((0, WI.l)(this, rI), (0, WI.l)(this, dI, 0)), this._highlightsSaturation = ((0, WI.l)(this, jI), (0, WI.l)(this, nI, 0)), this._highlightsExposure = ((0, WI.l)(this, ZI), (0, WI.l)(this, LI, 0)), this._midtonesHue = ((0, WI.l)(this, CI), (0, WI.l)(this, FI, 30)), this._midtonesDensity = ((0, WI.l)(this, iI), (0, WI.l)(this, mI, 0)), this._midtonesSaturation = ((0, WI.l)(this, VI), (0, WI.l)(this, DI, 0)), this._midtonesExposure = ((0, WI.l)(this, BI), (0, WI.l)(this, tI, 0)), this._shadowsHue = ((0, WI.l)(this, fI), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(II) {
          this._globalHue = II, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(II) {
          this._globalDensity = II, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(II) {
          this._globalSaturation = II, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(II) {
          this._globalExposure = II, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(II) {
          this._highlightsHue = II, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(II) {
          this._highlightsDensity = II, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(II) {
          this._highlightsSaturation = II, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(II) {
          this._highlightsExposure = II, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(II) {
          this._midtonesHue = II, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(II) {
          this._midtonesDensity = II, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(II) {
          this._midtonesSaturation = II, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(II) {
          this._midtonesExposure = II, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(II) {
          this._shadowsHue = II, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(II) {
          this._shadowsDensity = II, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(II) {
          this._shadowsSaturation = II, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(II) {
          this._shadowsExposure = II, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(RI, sI, WI, QI, TI) {
          null != RI && (RI = II._Clamp(RI, 0, 360), sI = II._Clamp(sI, -100, 100), WI = II._Clamp(WI, -100, 100), QI = II._Clamp(QI, -100, 100), sI = II._ApplyColorGradingSliderNonlinear(sI), sI *= .5, QI = II._ApplyColorGradingSliderNonlinear(QI), sI < 0 && (sI *= -1, RI = (RI + 180) % 360), II._FromHSBToRef(RI, sI, 50 + .25 * QI, TI), TI.scaleToRef(2, TI), TI.a = 1 + .01 * WI)
        }
        static _ApplyColorGradingSliderNonlinear(II) {
          II /= 100;
          let RI = Math.abs(II);
          return RI = Math.pow(RI, 2), II < 0 && (RI *= -1), RI *= 100, RI
        }
        static _FromHSBToRef(RI, sI, WI, QI) {
          let TI = II._Clamp(RI, 0, 360);
          const eI = II._Clamp(sI / 100, 0, 1),
            gI = II._Clamp(WI / 100, 0, 1);
          if (0 === eI) QI.r = gI, QI.g = gI, QI.b = gI;
          else {
            TI /= 60;
            const II = Math.floor(TI),
              RI = TI - II,
              sI = gI * (1 - eI),
              WI = gI * (1 - eI * RI),
              MI = gI * (1 - eI * (1 - RI));
            switch (II) {
              case 0:
                QI.r = gI, QI.g = MI, QI.b = sI;
                break;
              case 1:
                QI.r = WI, QI.g = gI, QI.b = sI;
                break;
              case 2:
                QI.r = sI, QI.g = gI, QI.b = MI;
                break;
              case 3:
                QI.r = sI, QI.g = WI, QI.b = gI;
                break;
              case 4:
                QI.r = MI, QI.g = sI, QI.b = gI;
                break;
              default:
                QI.r = gI, QI.g = sI, QI.b = WI
            }
          }
          QI.a = 1
        }
        static _Clamp(II, RI, sI) {
          return Math.min(Math.max(II, RI), sI)
        }
        clone() {
          return xI.c.Clone((() => new II), this)
        }
        serialize() {
          return xI.c.Serialize(this)
        }
        _bind(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), II && (II.setFloat4(RI, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), II.setFloat4(sI, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), II.setFloat4(WI, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const eI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RI = [(0, QI.D)()], sI = [(0, QI.D)()], TI = [(0, QI.D)()], gI = [(0, QI.D)()], MI = [(0, QI.D)()], OI = [(0, QI.D)()], lI = [(0, QI.D)()], AI = [(0, QI.D)()], cI = [(0, QI.D)()], zI = [(0, QI.D)()], JI = [(0, QI.D)()], qI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: II => "_globalHue" in II,
            get: II => II._globalHue,
            set: (II, RI) => {
              II._globalHue = RI
            }
          },
          metadata: eI
        }, XI, wI), (0, WI.k)(null, null, sI, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: II => "_globalDensity" in II,
            get: II => II._globalDensity,
            set: (II, RI) => {
              II._globalDensity = RI
            }
          },
          metadata: eI
        }, EI, kI), (0, WI.k)(null, null, TI, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: II => "_globalSaturation" in II,
            get: II => II._globalSaturation,
            set: (II, RI) => {
              II._globalSaturation = RI
            }
          },
          metadata: eI
        }, bI, HI), (0, WI.k)(null, null, gI, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: II => "_globalExposure" in II,
            get: II => II._globalExposure,
            set: (II, RI) => {
              II._globalExposure = RI
            }
          },
          metadata: eI
        }, pI, vI), (0, WI.k)(null, null, MI, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: II => "_highlightsHue" in II,
            get: II => II._highlightsHue,
            set: (II, RI) => {
              II._highlightsHue = RI
            }
          },
          metadata: eI
        }, KI, rI), (0, WI.k)(null, null, OI, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: II => "_highlightsDensity" in II,
            get: II => II._highlightsDensity,
            set: (II, RI) => {
              II._highlightsDensity = RI
            }
          },
          metadata: eI
        }, dI, jI), (0, WI.k)(null, null, lI, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: II => "_highlightsSaturation" in II,
            get: II => II._highlightsSaturation,
            set: (II, RI) => {
              II._highlightsSaturation = RI
            }
          },
          metadata: eI
        }, nI, ZI), (0, WI.k)(null, null, AI, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: II => "_highlightsExposure" in II,
            get: II => II._highlightsExposure,
            set: (II, RI) => {
              II._highlightsExposure = RI
            }
          },
          metadata: eI
        }, LI, CI), (0, WI.k)(null, null, cI, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: II => "_midtonesHue" in II,
            get: II => II._midtonesHue,
            set: (II, RI) => {
              II._midtonesHue = RI
            }
          },
          metadata: eI
        }, FI, iI), (0, WI.k)(null, null, zI, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: II => "_midtonesDensity" in II,
            get: II => II._midtonesDensity,
            set: (II, RI) => {
              II._midtonesDensity = RI
            }
          },
          metadata: eI
        }, mI, VI), (0, WI.k)(null, null, JI, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: II => "_midtonesSaturation" in II,
            get: II => II._midtonesSaturation,
            set: (II, RI) => {
              II._midtonesSaturation = RI
            }
          },
          metadata: eI
        }, DI, BI), (0, WI.k)(null, null, qI, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: II => "_midtonesExposure" in II,
            get: II => II._midtonesExposure,
            set: (II, RI) => {
              II._midtonesExposure = RI
            }
          },
          metadata: eI
        }, tI, fI), eI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: eI
        })
      })(), II.PrepareUniforms = SI.d, II
    })();

    function pI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      II._bind(RI, sI, WI, QI)
    }
    var vI = sI(43554),
      KI = sI(43761),
      rI = sI(40277);
    let dI = (() => {
        var II;
        let RI, sI, OI, zI, JI, qI, wI, SI, rI, dI, jI, nI, ZI, LI, CI, FI, iI, mI, VI, DI, BI, tI, fI, YI, UI, GI, uI, NI, aI = [],
          oI = [],
          PI = [],
          yI = [],
          hI = [],
          IR = [],
          RR = [],
          sR = [],
          WR = [],
          QR = [],
          TR = [],
          eR = [],
          gR = [],
          MR = [],
          OR = [],
          lR = [],
          AR = [],
          cR = [],
          zR = [],
          JR = [],
          qR = [],
          XR = [],
          wR = [],
          ER = [],
          kR = [],
          bR = [],
          xR = [],
          SR = [],
          HR = [],
          pR = [],
          vR = [],
          KR = [],
          rR = [],
          dR = [],
          jR = [],
          nR = [],
          ZR = [],
          LR = [],
          CR = [],
          FR = [],
          iR = [],
          mR = [],
          VR = [],
          DR = [],
          BR = [],
          tR = [],
          fR = [],
          YR = [],
          UR = [],
          GR = [],
          uR = [],
          NR = [],
          aR = [],
          oR = [],
          PR = [],
          yR = [];
        return II = class {
          constructor() {
            this.colorCurves = (0, WI.l)(this, aI, new HI), this._colorCurvesEnabled = ((0, WI.l)(this, oI), (0, WI.l)(this, PI, !1)), this._colorGradingTexture = ((0, WI.l)(this, yI), (0, WI.l)(this, hI, void 0)), this._colorGradingEnabled = ((0, WI.l)(this, IR), (0, WI.l)(this, RR, !1)), this._colorGradingWithGreenDepth = ((0, WI.l)(this, sR), (0, WI.l)(this, WR, !0)), this._colorGradingBGR = ((0, WI.l)(this, QR), (0, WI.l)(this, TR, !0)), this._exposure = ((0, WI.l)(this, eR), (0, WI.l)(this, gR, 1)), this._toneMappingEnabled = ((0, WI.l)(this, MR), (0, WI.l)(this, OR, !1)), this._toneMappingType = ((0, WI.l)(this, lR), (0, WI.l)(this, AR, II.TONEMAPPING_STANDARD)), this._contrast = ((0, WI.l)(this, cR), (0, WI.l)(this, zR, 1)), this._whiteBalanceEnabled = ((0, WI.l)(this, JR), (0, WI.l)(this, qR, !1)), this._temperature = ((0, WI.l)(this, XR), (0, WI.l)(this, wR, 6500)), this._tint = ((0, WI.l)(this, ER), (0, WI.l)(this, kR, 0)), this._whiteBalanceMatrix = ((0, WI.l)(this, bR), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, WI.l)(this, xR, 0), this.vignetteCenterX = ((0, WI.l)(this, SR), (0, WI.l)(this, HR, 0)), this.vignetteCenterY = ((0, WI.l)(this, pR), (0, WI.l)(this, vR, 0)), this.vignetteWeight = ((0, WI.l)(this, KR), (0, WI.l)(this, rR, 1.5)), this.vignetteColor = ((0, WI.l)(this, dR), (0, WI.l)(this, jR, new eI.f(0, 0, 0, 0))), this.vignetteCameraFov = ((0, WI.l)(this, nR), (0, WI.l)(this, ZR, .5)), this._vignetteBlendMode = ((0, WI.l)(this, LR), (0, WI.l)(this, CR, II.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, WI.l)(this, FR), (0, WI.l)(this, iR, !1)), this._ditheringEnabled = ((0, WI.l)(this, mR), (0, WI.l)(this, VR, !1)), this._ditheringIntensity = ((0, WI.l)(this, DR), (0, WI.l)(this, BR, 1 / 255)), this._skipFinalColorClamp = ((0, WI.l)(this, tR), (0, WI.l)(this, fR, !1)), this._applyByPostProcess = ((0, WI.l)(this, YR), (0, WI.l)(this, UR, !1)), this._isEnabled = ((0, WI.l)(this, GR), (0, WI.l)(this, uR, !0)), this.outputTextureWidth = ((0, WI.l)(this, NR), (0, WI.l)(this, aR, 0)), this.outputTextureHeight = ((0, WI.l)(this, oR), (0, WI.l)(this, PR, 0)), this.onUpdateParameters = ((0, WI.l)(this, yR), new TI.d)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(II) {
            this._colorCurvesEnabled !== II && (this._colorCurvesEnabled = II, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(II) {
            this._colorGradingTexture !== II && (this._colorGradingTexture = II, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(II) {
            this._colorGradingEnabled !== II && (this._colorGradingEnabled = II, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(II) {
            this._colorGradingWithGreenDepth !== II && (this._colorGradingWithGreenDepth = II, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(II) {
            this._colorGradingBGR !== II && (this._colorGradingBGR = II, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(II) {
            this._exposure !== II && (this._exposure = II, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(II) {
            this._toneMappingEnabled !== II && (this._toneMappingEnabled = II, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(II) {
            this._toneMappingType !== II && (this._toneMappingType = II, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(II) {
            this._contrast !== II && (this._contrast = II, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(II) {
            this._whiteBalanceEnabled !== II && (this._whiteBalanceEnabled = II, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(II) {
            II = Number.isNaN(II) ? lI : Math.max(II, lI), this._temperature !== II && (this._temperature = II, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(II) {
            II = (0, gI.Clamp)(II, -150, AI), this._tint !== II && (this._tint = II, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(II, RI) {
              const sI = XI(cI(II, RI), bI),
                WI = EI.multiply(sI).multiply(kI);
              return MI.c.GetAsMatrix3x3(WI)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(II) {
            this.vignetteCenterY = II
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(II) {
            this.vignetteCenterX = II
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(II) {
            this._vignetteBlendMode !== II && (this._vignetteBlendMode = II, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(II) {
            this._vignetteEnabled !== II && (this._vignetteEnabled = II, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(II) {
            this._ditheringEnabled !== II && (this._ditheringEnabled = II, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(II) {
            this._ditheringIntensity !== II && (this._ditheringIntensity = II, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(II) {
            this._skipFinalColorClamp !== II && (this._skipFinalColorClamp = II, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(II) {
            this._applyByPostProcess !== II && (this._applyByPostProcess = II, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(II) {
            this._isEnabled !== II && (this._isEnabled = II, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(RI) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return RI.WHITEBALANCE = !1, RI.VIGNETTE = !1, RI.TONEMAPPING = 0, RI.CONTRAST = !1, RI.EXPOSURE = !1, RI.COLORCURVES = !1, RI.COLORGRADING = !1, RI.COLORGRADING3D = !1, RI.DITHER = !1, RI.IMAGEPROCESSING = !1, RI.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(RI.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (RI.WHITEBALANCE = this._whiteBalanceEnabled, RI.VIGNETTE = this.vignetteEnabled, RI.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === II._VIGNETTEMODE_MULTIPLY, RI.VIGNETTEBLENDMODEOPAQUE = !RI.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case II.TONEMAPPING_KHR_PBR_NEUTRAL:
                RI.TONEMAPPING = 3;
                break;
              case II.TONEMAPPING_ACES:
                RI.TONEMAPPING = 2;
                break;
              default:
                RI.TONEMAPPING = 1
            } else RI.TONEMAPPING = 0;
            RI.CONTRAST = 1 !== this.contrast, RI.EXPOSURE = 1 !== this.exposure, RI.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, RI.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, RI.COLORGRADING ? RI.COLORGRADING3D = this.colorGradingTexture.is3D : RI.COLORGRADING3D = !1, RI.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, RI.SAMPLER3DBGRMAP = this.colorGradingBGR, RI.DITHER = this._ditheringEnabled, RI.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, RI.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, RI.IMAGEPROCESSING = RI.WHITEBALANCE || RI.VIGNETTE || !!RI.TONEMAPPING || RI.CONTRAST || RI.EXPOSURE || RI.COLORCURVES || RI.COLORGRADING || RI.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(II, RI) {
            if (this._whiteBalanceEnabled && II.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && pI(this.colorCurves, II), this._vignetteEnabled || this._ditheringEnabled) {
              const sI = 1 / (this.outputTextureWidth || II.iJ().getRenderWidth()),
                WI = 1 / (this.outputTextureHeight || II.iJ().getRenderHeight());
              if (II.setFloat2("vInverseScreenSize", sI, WI), this._ditheringEnabled && II.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const QI = null != RI ? RI : WI / sI;
                let TI = Math.tan(.5 * this.vignetteCameraFov),
                  eI = TI * QI;
                const gI = Math.sqrt(eI * TI);
                eI = (0, vI.h)(eI, gI, this.vignetteStretch), TI = (0, vI.h)(TI, gI, this.vignetteStretch), II.setFloat4("vignetteSettings1", eI, TI, -eI * this.vignetteCenterX, -TI * this.vignetteCenterY);
                const MI = -2 * this.vignetteWeight;
                II.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, MI)
              }
            }
            if (II.setFloat("exposureLinear", this.exposure), II.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              II.setTexture("txColorTransform", this.colorGradingTexture);
              const RI = this.colorGradingTexture.getSize().height;
              II.setFloat4("colorTransformSettings", (RI - 1) / RI, .5 / RI, RI, this.colorGradingTexture.level)
            }
          }
          clone() {
            return xI.c.Clone((() => new II), this)
          }
          serialize() {
            return xI.c.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RI = [(0, QI.g)()], sI = [(0, QI.D)()], OI = [(0, QI.s)("colorGradingTexture")], zI = [(0, QI.D)()], JI = [(0, QI.D)()], qI = [(0, QI.D)()], wI = [(0, QI.D)()], SI = [(0, QI.D)()], rI = [(0, QI.D)()], dI = [(0, QI.D)()], jI = [(0, QI.D)()], nI = [(0, QI.D)()], ZI = [(0, QI.D)()], LI = [(0, QI.D)()], CI = [(0, QI.D)()], FI = [(0, QI.D)()], iI = [(0, QI.D)()], mI = [(0, QI.k)()], VI = [(0, QI.D)()], DI = [(0, QI.D)()], BI = [(0, QI.D)()], tI = [(0, QI.D)()], fI = [(0, QI.D)()], YI = [(0, QI.D)()], UI = [(0, QI.D)()], GI = [(0, QI.D)()], uI = [(0, QI.D)()], NI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: II => "colorCurves" in II,
              get: II => II.colorCurves,
              set: (II, RI) => {
                II.colorCurves = RI
              }
            },
            metadata: TI
          }, aI, oI), (0, WI.k)(null, null, sI, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: II => "_colorCurvesEnabled" in II,
              get: II => II._colorCurvesEnabled,
              set: (II, RI) => {
                II._colorCurvesEnabled = RI
              }
            },
            metadata: TI
          }, PI, yI), (0, WI.k)(null, null, OI, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "_colorGradingTexture" in II,
              get: II => II._colorGradingTexture,
              set: (II, RI) => {
                II._colorGradingTexture = RI
              }
            },
            metadata: TI
          }, hI, IR), (0, WI.k)(null, null, zI, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: II => "_colorGradingEnabled" in II,
              get: II => II._colorGradingEnabled,
              set: (II, RI) => {
                II._colorGradingEnabled = RI
              }
            },
            metadata: TI
          }, RR, sR), (0, WI.k)(null, null, JI, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: II => "_colorGradingWithGreenDepth" in II,
              get: II => II._colorGradingWithGreenDepth,
              set: (II, RI) => {
                II._colorGradingWithGreenDepth = RI
              }
            },
            metadata: TI
          }, WR, QR), (0, WI.k)(null, null, qI, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: II => "_colorGradingBGR" in II,
              get: II => II._colorGradingBGR,
              set: (II, RI) => {
                II._colorGradingBGR = RI
              }
            },
            metadata: TI
          }, TR, eR), (0, WI.k)(null, null, wI, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: II => "_exposure" in II,
              get: II => II._exposure,
              set: (II, RI) => {
                II._exposure = RI
              }
            },
            metadata: TI
          }, gR, MR), (0, WI.k)(null, null, SI, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: II => "_toneMappingEnabled" in II,
              get: II => II._toneMappingEnabled,
              set: (II, RI) => {
                II._toneMappingEnabled = RI
              }
            },
            metadata: TI
          }, OR, lR), (0, WI.k)(null, null, rI, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: II => "_toneMappingType" in II,
              get: II => II._toneMappingType,
              set: (II, RI) => {
                II._toneMappingType = RI
              }
            },
            metadata: TI
          }, AR, cR), (0, WI.k)(null, null, dI, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: II => "_contrast" in II,
              get: II => II._contrast,
              set: (II, RI) => {
                II._contrast = RI
              }
            },
            metadata: TI
          }, zR, JR), (0, WI.k)(null, null, jI, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: II => "_whiteBalanceEnabled" in II,
              get: II => II._whiteBalanceEnabled,
              set: (II, RI) => {
                II._whiteBalanceEnabled = RI
              }
            },
            metadata: TI
          }, qR, XR), (0, WI.k)(null, null, nI, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: II => "_temperature" in II,
              get: II => II._temperature,
              set: (II, RI) => {
                II._temperature = RI
              }
            },
            metadata: TI
          }, wR, ER), (0, WI.k)(null, null, ZI, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: II => "_tint" in II,
              get: II => II._tint,
              set: (II, RI) => {
                II._tint = RI
              }
            },
            metadata: TI
          }, kR, bR), (0, WI.k)(null, null, LI, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: II => "vignetteStretch" in II,
              get: II => II.vignetteStretch,
              set: (II, RI) => {
                II.vignetteStretch = RI
              }
            },
            metadata: TI
          }, xR, SR), (0, WI.k)(null, null, CI, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: II => "vignetteCenterX" in II,
              get: II => II.vignetteCenterX,
              set: (II, RI) => {
                II.vignetteCenterX = RI
              }
            },
            metadata: TI
          }, HR, pR), (0, WI.k)(null, null, FI, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: II => "vignetteCenterY" in II,
              get: II => II.vignetteCenterY,
              set: (II, RI) => {
                II.vignetteCenterY = RI
              }
            },
            metadata: TI
          }, vR, KR), (0, WI.k)(null, null, iI, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: II => "vignetteWeight" in II,
              get: II => II.vignetteWeight,
              set: (II, RI) => {
                II.vignetteWeight = RI
              }
            },
            metadata: TI
          }, rR, dR), (0, WI.k)(null, null, mI, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: II => "vignetteColor" in II,
              get: II => II.vignetteColor,
              set: (II, RI) => {
                II.vignetteColor = RI
              }
            },
            metadata: TI
          }, jR, nR), (0, WI.k)(null, null, VI, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: II => "vignetteCameraFov" in II,
              get: II => II.vignetteCameraFov,
              set: (II, RI) => {
                II.vignetteCameraFov = RI
              }
            },
            metadata: TI
          }, ZR, LR), (0, WI.k)(null, null, DI, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: II => "_vignetteBlendMode" in II,
              get: II => II._vignetteBlendMode,
              set: (II, RI) => {
                II._vignetteBlendMode = RI
              }
            },
            metadata: TI
          }, CR, FR), (0, WI.k)(null, null, BI, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: II => "_vignetteEnabled" in II,
              get: II => II._vignetteEnabled,
              set: (II, RI) => {
                II._vignetteEnabled = RI
              }
            },
            metadata: TI
          }, iR, mR), (0, WI.k)(null, null, tI, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: II => "_ditheringEnabled" in II,
              get: II => II._ditheringEnabled,
              set: (II, RI) => {
                II._ditheringEnabled = RI
              }
            },
            metadata: TI
          }, VR, DR), (0, WI.k)(null, null, fI, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: II => "_ditheringIntensity" in II,
              get: II => II._ditheringIntensity,
              set: (II, RI) => {
                II._ditheringIntensity = RI
              }
            },
            metadata: TI
          }, BR, tR), (0, WI.k)(null, null, YI, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: II => "_skipFinalColorClamp" in II,
              get: II => II._skipFinalColorClamp,
              set: (II, RI) => {
                II._skipFinalColorClamp = RI
              }
            },
            metadata: TI
          }, fR, YR), (0, WI.k)(null, null, UI, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: II => "_applyByPostProcess" in II,
              get: II => II._applyByPostProcess,
              set: (II, RI) => {
                II._applyByPostProcess = RI
              }
            },
            metadata: TI
          }, UR, GR), (0, WI.k)(null, null, GI, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: II => "_isEnabled" in II,
              get: II => II._isEnabled,
              set: (II, RI) => {
                II._isEnabled = RI
              }
            },
            metadata: TI
          }, uR, NR), (0, WI.k)(null, null, uI, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: II => "outputTextureWidth" in II,
              get: II => II.outputTextureWidth,
              set: (II, RI) => {
                II.outputTextureWidth = RI
              }
            },
            metadata: TI
          }, aR, oR), (0, WI.k)(null, null, NI, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: II => "outputTextureHeight" in II,
              get: II => II.outputTextureHeight,
              set: (II, RI) => {
                II.outputTextureHeight = RI
              }
            },
            metadata: TI
          }, PR, yR), TI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: TI
          })
        })(), II.TONEMAPPING_STANDARD = 0, II.TONEMAPPING_ACES = 1, II.TONEMAPPING_KHR_PBR_NEUTRAL = 2, II.PrepareUniforms = KI.d, II.PrepareSamplers = KI.b, II._VIGNETTEMODE_MULTIPLY = 0, II._VIGNETTEMODE_OPAQUE = 1, II
      })(),
      jI = !1;

    function nI(II) {
      const RI = xI.c.Parse((() => new dI), II, null, null);
      return void 0 !== II.vignetteCentreX && (RI.vignetteCenterX = II.vignetteCentreX), void 0 !== II.vignetteCentreY && (RI.vignetteCenterY = II.vignetteCentreY), RI
    }

    function ZI() {
      jI || (jI = !0, dI.Parse = nI, xI.c._ImageProcessingConfigurationParser = nI, (0, rI.e)("BABYLON.ImageProcessingConfiguration", dI))
    }
  },
  43763: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(41907),
      QI = sI(43721);
    class TI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 ? arguments[3] : void 0,
          QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          TI = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = II, this._noUBO = !II.supportsUniformBuffers || QI, this._dynamic = sI, this._name = WI ?? "no-name", this._data = RI || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === TI && this._engine._features.trackUbosInFrame || !0 === TI) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.nsI = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.nsI = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
      }
      get useUbo() {
        return !this._noUBO
      }
      get isSync() {
        return !this._needSync
      }
      isDynamic() {
        return this._dynamic
      }
      getData() {
        return this._bufferData
      }
      getBuffer() {
        return this._buffer
      }
      getUniformNames() {
        return this._uniformNames
      }
      _fillAlignment(II) {
        let RI;
        if (RI = II <= 2 ? II : 4, this._uniformLocationPointer % RI !== 0) {
          const II = this._uniformLocationPointer;
          this._uniformLocationPointer += RI - this._uniformLocationPointer % RI;
          const sI = this._uniformLocationPointer - II;
          for (let RI = 0; RI < sI; RI++) this._data.push(0)
        }
      }
      addUniform(II, RI) {
        let sI, WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (WI > 0 && "number" === typeof RI && (this._uniformArraySizes[II] = {
            strideSize: RI,
            arraySize: WI
          }), void 0 === this._uniformLocations[II] && (this._uniformNames.push(II), !this._noUBO)) {
          if (WI > 0) {
            if (RI instanceof Array) throw "addUniform should not be use with Array in UBO: " + II;
            if (this._fillAlignment(4), 16 == RI) RI *= WI;
            else {
              RI = RI * WI + (4 - RI) * WI
            }
            sI = [];
            for (let II = 0; II < RI; II++) sI.push(0)
          } else {
            if (RI instanceof Array) sI = RI, RI = sI.length;
            else {
              sI = [];
              for (let II = 0; II < RI; II++) sI.push(0)
            }
            this._fillAlignment(RI)
          }
          this._uniformSizes[II] = RI, this._uniformLocations[II] = this._uniformLocationPointer, this._uniformLocationPointer += RI;
          for (let II = 0; II < RI; II++) this._data.push(sI[II]);
          this._needSync = !0
        }
      }
      addMatrix(II, RI) {
        this.addUniform(II, Array.prototype.slice.call(RI.AeI()))
      }
      addFloat2(II, RI, sI) {
        const WI = [RI, sI];
        this.addUniform(II, WI)
      }
      addFloat3(II, RI, sI, WI) {
        const QI = [RI, sI, WI];
        this.addUniform(II, QI)
      }
      addColor3(II, RI) {
        const sI = [RI.r, RI.g, RI.b];
        this.addUniform(II, sI)
      }
      addColor4(II, RI, sI) {
        const WI = [RI.r, RI.g, RI.b, sI];
        this.addUniform(II, WI)
      }
      addVector3(II, RI) {
        const sI = [RI.x, RI.y, RI.z];
        this.addUniform(II, sI)
      }
      addMatrix3x3(II) {
        this.addUniform(II, 12)
      }
      addMatrix2x2(II) {
        this.addUniform(II, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const II = [];
        let RI = 0;
        for (const sI in this._uniformLocations)
          if (II.push(sI), 10 === ++RI) break;
        return II.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const II of this._ownerListsBySlot.values()) this._removeOwnerBacklink(II);
        this._ownerListsBySlot = new Map, this._slotByOwner = new WeakMap, this._slotFrameId = [], this._ownerCount = 0, this._freeSlots = [], this._slotGeneration = []
      }
      get _numBuffers() {
        return this._buffers.length
      }
      get _indexBuffer() {
        return this._bufferIndex
      }
      get name() {
        return this._name
      }
      set name(II) {
        this._name = II
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(II, RI) {
        for (let sI = 0; sI < II.length; ++sI)
          if (II[sI] !== RI[sI]) return !1;
        return !0
      }
      _copyBuffer(II, RI) {
        for (let sI = 0; sI < II.length; ++sI) RI[sI] = II[sI]
      }
      update() {
        if (!this._noUBO)
          if (this.bindUniformBuffer(), this._buffer)
            if (this._dynamic || this._needSync) {
              if (this._buffers && this._buffers.length > 1 && this._buffers[this._bufferIndex][1]) {
                if (this._buffersEqual(this._bufferData, this._buffers[this._bufferIndex][1])) return this._needSync = !1, void(this._createBufferOnWrite = this._trackUBOsInFrame);
                this._copyBuffer(this._bufferData, this._buffers[this._bufferIndex][1])
              }
              this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData), this._needSync = !1, this._createBufferOnWrite = this._trackUBOsInFrame
            } else this._createBufferOnWrite = this._trackUBOsInFrame;
        else this.create()
      }
      _updateOwnerKeyed(II) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let RI = this._slotByOwner.get(II);
        if (void 0 === RI && (RI = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(II, RI), this._ownerCount++, II._uniformBuffersWithOwnedSlot || (II._uniformBuffersWithOwnedSlot = []), II._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(RI, II._uniformBuffersWithOwnedSlot)), this._slotGeneration[RI] === this._dataGeneration) return this._bufferIndex = RI, this._buffer = this._buffers[RI][0], this.bindUniformBuffer(), this._slotFrameId[RI] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const sI = this._buffers[RI][1];
        this._slotFrameId[RI] === this._currentFrameId && sI && !this._buffersEqual(this._bufferData, sI) && (RI = this._takeFreeSlot(!1)), this._bufferIndex = RI, this._buffer = this._buffers[RI][0], this.bindUniformBuffer();
        const WI = this._buffers[RI][1];
        WI && this._buffersEqual(this._bufferData, WI) || (WI && this._copyBuffer(this._bufferData, WI), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[RI] = this._currentFrameId, this._slotGeneration[RI] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(II) {
        for (let sI = 0; sI < this._freeSlots.length; ++sI) {
          const RI = this._freeSlots[sI];
          if (this._slotFrameId[RI] !== this._currentFrameId) return II && (this._freeSlots[sI] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), RI
        }
        this._rebuild();
        const RI = this._buffers.length - 1;
        return II || this._freeSlots.push(RI), RI
      }
      _releaseOwnerSlot(II) {
        const RI = this._slotByOwner?.get(II);
        if (void 0 === RI) return;
        this._slotByOwner.delete(II);
        const sI = this._ownerListsBySlot.get(RI);
        sI && (this._removeOwnerBacklink(sI), this._ownerListsBySlot.delete(RI)), this._ownerCount--, this._freeSlots.push(RI)
      }
      _removeOwnerBacklink(II) {
        const RI = II.indexOf(this); - 1 !== RI && (II[RI] = II[II.length - 1], II.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(II, RI, sI) {
        this._checkNewFrame();
        let QI = this._uniformLocations[II];
        if (void 0 === QI) {
          if (this._buffer) return void WI.c.Error("Cannot add an uniform after UBO has been created. uniformName=" + II);
          this.addUniform(II, sI), QI = this._uniformLocations[II]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let II = 0; II < sI; II++) this._bufferData[QI + II] = RI[II];
          this._dataGeneration++
        } else {
          let II = !1;
          for (let WI = 0; WI < sI; WI++)(16 === sI && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[QI + WI] !== Math.fround(RI[WI])) && (II = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[QI + WI] = RI[WI]);
          this._needSync = this._needSync || II, II && this._dataGeneration++
        }
      }
      updateUniformArray(II, RI, sI) {
        this._checkNewFrame();
        const TI = this._uniformLocations[II];
        if (void 0 === TI) return void WI.c.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const eI = this._uniformArraySizes[II];
        if (this._dynamic) {
          for (let II = 0; II < sI; II++) this._bufferData[TI + II] = RI[II];
          this._dataGeneration++
        } else {
          let II = !1,
            WI = 0,
            gI = 0;
          for (let MI = 0; MI < sI; MI++)
            if (this._bufferData[TI + 4 * gI + WI] !== QI.j.FloatRound(RI[MI]) && (II = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[TI + 4 * gI + WI] = RI[MI]), WI++, WI === eI.strideSize) {
              for (; WI < 4; WI++) this._bufferData[TI + 4 * gI + WI] = 0;
              WI = 0, gI++
            } this._needSync = this._needSync || II, II && this._dataGeneration++
        }
      }
      _cacheMatrix(II, RI) {
        this._checkNewFrame();
        const sI = this._valueCache[II],
          WI = RI.updateFlag;
        return (void 0 === sI || sI !== WI) && (this._valueCache[II] = WI, !0)
      }
      _updateMatrix3x3ForUniform(II, RI) {
        for (let sI = 0; sI < 3; sI++) TI._TempBuffer[4 * sI] = RI[3 * sI], TI._TempBuffer[4 * sI + 1] = RI[3 * sI + 1], TI._TempBuffer[4 * sI + 2] = RI[3 * sI + 2], TI._TempBuffer[4 * sI + 3] = 0;
        this.updateUniform(II, TI._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(II, RI) {
        this._currentEffect.setMatrix3x3(II, RI)
      }
      _updateMatrix2x2ForEffect(II, RI) {
        this._currentEffect.setMatrix2x2(II, RI)
      }
      _updateMatrix2x2ForUniform(II, RI) {
        for (let sI = 0; sI < 2; sI++) TI._TempBuffer[4 * sI] = RI[2 * sI], TI._TempBuffer[4 * sI + 1] = RI[2 * sI + 1], TI._TempBuffer[4 * sI + 2] = 0, TI._TempBuffer[4 * sI + 3] = 0;
        this.updateUniform(II, TI._TempBuffer, 8)
      }
      _updateFloatForEffect(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(II + sI, RI)
      }
      _updateFloatForUniform(II, RI) {
        TI._TempBuffer[0] = RI, this.updateUniform(II, TI._TempBuffer, 1)
      }
      _updateFloat2ForEffect(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(II + WI, RI, sI)
      }
      _updateFloat2ForUniform(II, RI, sI) {
        TI._TempBuffer[0] = RI, TI._TempBuffer[1] = sI, this.updateUniform(II, TI._TempBuffer, 2)
      }
      _updateFloat3ForEffect(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(II + QI, RI, sI, WI)
      }
      _updateFloat3ForUniform(II, RI, sI, WI) {
        TI._TempBuffer[0] = RI, TI._TempBuffer[1] = sI, TI._TempBuffer[2] = WI, this.updateUniform(II, TI._TempBuffer, 3)
      }
      _updateFloat4ForEffect(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(II + TI, RI, sI, WI, QI)
      }
      _updateFloat4ForUniform(II, RI, sI, WI, QI) {
        TI._TempBuffer[0] = RI, TI._TempBuffer[1] = sI, TI._TempBuffer[2] = WI, TI._TempBuffer[3] = QI, this.updateUniform(II, TI._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[II]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(II + sI, RI);
            break;
          case 3:
            this._currentEffect.setFloatArray3(II + sI, RI);
            break;
          case 4:
            this._currentEffect.setFloatArray4(II + sI, RI);
            break;
          default:
            this._currentEffect.setFloatArray(II + sI, RI)
        }
      }
      _updateFloatArrayForUniform(II, RI) {
        this.updateUniformArray(II, RI, RI.length)
      }
      _updateArrayForEffect(II, RI) {
        this._currentEffect.setArray(II, RI)
      }
      _updateArrayForUniform(II, RI) {
        this.updateUniformArray(II, RI, RI.length)
      }
      _updateIntArrayForEffect(II, RI) {
        this._currentEffect.setIntArray(II, RI)
      }
      _updateIntArrayForUniform(II, RI) {
        TI._TempBufferInt32View.set(RI), this.updateUniformArray(II, TI._TempBuffer, RI.length)
      }
      _updateUIntArrayForEffect(II, RI) {
        this._currentEffect.setUIntArray(II, RI)
      }
      _updateUIntArrayForUniform(II, RI) {
        TI._TempBufferUInt32View.set(RI), this.updateUniformArray(II, TI._TempBuffer, RI.length)
      }
      _updateMatrixForEffect(II, RI) {
        this._currentEffect.setMatrix(II, RI)
      }
      _updateMatrixForUniform(II, RI) {
        this._cacheMatrix(II, RI) && this.updateUniform(II, RI.AeI(), 16)
      }
      _updateMatricesForEffect(II, RI) {
        this._currentEffect.setMatrices(II, RI)
      }
      _updateMatricesForUniform(II, RI) {
        this.updateUniform(II, RI, RI.length)
      }
      _updateVector3ForEffect(II, RI) {
        this._currentEffect.setVector3(II, RI)
      }
      _updateVector3ForUniform(II, RI) {
        TI._TempBuffer[0] = RI.x, TI._TempBuffer[1] = RI.y, TI._TempBuffer[2] = RI.z, this.updateUniform(II, TI._TempBuffer, 3)
      }
      _updateVector4ForEffect(II, RI) {
        this._currentEffect.setVector4(II, RI)
      }
      _updateVector4ForUniform(II, RI) {
        TI._TempBuffer[0] = RI.x, TI._TempBuffer[1] = RI.y, TI._TempBuffer[2] = RI.z, TI._TempBuffer[3] = RI.w, this.updateUniform(II, TI._TempBuffer, 4)
      }
      _updateColor3ForEffect(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(II + sI, RI)
      }
      _updateColor3ForUniform(II, RI) {
        TI._TempBuffer[0] = RI.r, TI._TempBuffer[1] = RI.g, TI._TempBuffer[2] = RI.b, this.updateUniform(II, TI._TempBuffer, 3)
      }
      _updateColor4ForEffect(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(II + WI, RI, sI)
      }
      _updateDirectColor4ForEffect(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(II + sI, RI)
      }
      _updateColor4ForUniform(II, RI, sI) {
        TI._TempBuffer[0] = RI.r, TI._TempBuffer[1] = RI.g, TI._TempBuffer[2] = RI.b, TI._TempBuffer[3] = sI, this.updateUniform(II, TI._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(II, RI) {
        TI._TempBuffer[0] = RI.r, TI._TempBuffer[1] = RI.g, TI._TempBuffer[2] = RI.b, TI._TempBuffer[3] = RI.a, this.updateUniform(II, TI._TempBuffer, 4)
      }
      _updateIntForEffect(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(II + sI, RI)
      }
      _updateIntForUniform(II, RI) {
        TI._TempBufferInt32View[0] = RI, this.updateUniform(II, TI._TempBuffer, 1)
      }
      _updateInt2ForEffect(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(II + WI, RI, sI)
      }
      _updateInt2ForUniform(II, RI, sI) {
        TI._TempBufferInt32View[0] = RI, TI._TempBufferInt32View[1] = sI, this.updateUniform(II, TI._TempBuffer, 2)
      }
      _updateInt3ForEffect(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(II + QI, RI, sI, WI)
      }
      _updateInt3ForUniform(II, RI, sI, WI) {
        TI._TempBufferInt32View[0] = RI, TI._TempBufferInt32View[1] = sI, TI._TempBufferInt32View[2] = WI, this.updateUniform(II, TI._TempBuffer, 3)
      }
      _updateInt4ForEffect(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(II + TI, RI, sI, WI, QI)
      }
      _updateInt4ForUniform(II, RI, sI, WI, QI) {
        TI._TempBufferInt32View[0] = RI, TI._TempBufferInt32View[1] = sI, TI._TempBufferInt32View[2] = WI, TI._TempBufferInt32View[3] = QI, this.updateUniform(II, TI._TempBuffer, 4)
      }
      _updateUIntForEffect(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(II + sI, RI)
      }
      _updateUIntForUniform(II, RI) {
        TI._TempBufferUInt32View[0] = RI, this.updateUniform(II, TI._TempBuffer, 1)
      }
      _updateUInt2ForEffect(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(II + WI, RI, sI)
      }
      _updateUInt2ForUniform(II, RI, sI) {
        TI._TempBufferUInt32View[0] = RI, TI._TempBufferUInt32View[1] = sI, this.updateUniform(II, TI._TempBuffer, 2)
      }
      _updateUInt3ForEffect(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(II + QI, RI, sI, WI)
      }
      _updateUInt3ForUniform(II, RI, sI, WI) {
        TI._TempBufferUInt32View[0] = RI, TI._TempBufferUInt32View[1] = sI, TI._TempBufferUInt32View[2] = WI, this.updateUniform(II, TI._TempBuffer, 3)
      }
      _updateUInt4ForEffect(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(II + TI, RI, sI, WI, QI)
      }
      _updateUInt4ForUniform(II, RI, sI, WI, QI) {
        TI._TempBufferUInt32View[0] = RI, TI._TempBufferUInt32View[1] = sI, TI._TempBufferUInt32View[2] = WI, TI._TempBufferUInt32View[3] = QI, this.updateUniform(II, TI._TempBuffer, 4)
      }
      setTexture(II, RI) {
        this._currentEffect.setTexture(II, RI)
      }
      setTextureArray(II, RI) {
        this._currentEffect.setTextureArray(II, RI)
      }
      bindTexture(II, RI) {
        this._currentEffect._bindTexture(II, RI)
      }
      updateUniformDirectly(II, RI) {
        this.updateUniform(II, RI, RI.length), this.update()
      }
      bindToEffect(II, RI) {
        this._currentEffect = II, this._currentEffectName = RI
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(II) {
        if (!this._buffers) return this._buffer === II;
        for (let RI = 0; RI < this._buffers.length; ++RI) {
          if (this._buffers[RI][0] === II) return this._bufferIndex = RI, this._buffer = II, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[RI][1] && (this._bufferData.set(this._buffers[RI][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(II) {
        return void 0 !== this._uniformLocations[II]
      }
      dispose() {
        if (this._noUBO) return;
        const II = this._engine._uniformBuffers,
          RI = II.indexOf(this);
        if (-1 !== RI && (II[RI] = II[II.length - 1], II.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let II = 0; II < this._buffers.length; ++II) {
            const RI = this._buffers[II][0];
            this._engine._releaseBuffer(RI)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    TI._MAX_UNIFORM_SIZE = 256, TI._TempBuffer = new Float32Array(TI._MAX_UNIFORM_SIZE), TI._TempBufferInt32View = new Int32Array(TI._TempBuffer.buffer), TI._TempBufferUInt32View = new Uint32Array(TI._TempBuffer.buffer)
  },
  43547: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI
    });
    var WI = sI(43552);
    class QI extends WI.b {
      constructor(II) {
        super(), this._buffer = II
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  43635: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI,
      e: () => OI
    });
    const WI = "__bjs_serializable__",
      QI = new WeakMap;

    function TI(II, RI) {
      return Object.prototype.hasOwnProperty.call(II, RI)
    }
    const eI = function() {
      let II = Symbol.metadata;
      return II || (II = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: II
      })), II
    }();

    function gI(II) {
      return "function" === typeof II ? II : II?.constructor
    }

    function MI(II) {
      if (!II) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(eI)}) polyfill must run before decorated classes are evaluated.`);
      return TI(II, WI) || (II[WI] = {}), II[WI]
    }

    function OI(II) {
      const RI = gI(II),
        sI = RI ? RI[eI] : void 0;
      if (!sI) return {};
      const MI = QI.get(sI);
      if (MI) return MI;
      const OI = {},
        lI = [];
      let AI = sI;
      for (; AI;) lI.push(AI), AI = Object.getPrototypeOf(AI);
      for (const QI of lI)
        if (TI(QI, WI)) {
          const II = QI[WI];
          for (const RI in II) OI[RI] = II[RI]
        } return QI.set(sI, OI), OI
    }
  },
  43626: (II, RI, sI) => {
    sI.d(RI, {
      D: () => eI,
      b: () => kI,
      c: () => TI,
      f: () => EI,
      g: () => zI,
      h: () => MI,
      k: () => JI,
      l: () => OI,
      n: () => XI,
      q: () => cI,
      r: () => qI,
      s: () => gI,
      w: () => lI,
      z: () => AI
    });
    var WI = sI(43635);

    function QI(II, RI) {
      return (sI, QI) => {
        if (!QI.metadata) return;
        const TI = String(QI.name),
          eI = (0, WI.c)(QI.metadata);
        eI[TI] || (eI[TI] = {
          type: II,
          sourceName: RI
        })
      }
    }

    function TI(II) {
      return function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (sI, WI) => {
          const QI = RI || "_" + String(WI.name);
          return {
            init(II) {
              return void 0 === II && QI in this || (this[QI] = II), II
            },
            get() {
              return this[QI]
            },
            set(RI) {
              "function" === typeof this[QI]?.equals && this[QI].equals(RI) || this[QI] !== RI && (this[QI] = RI, this[II]())
            }
          }
        }
      }(II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function eI(II) {
      return QI(0, II)
    }

    function gI(II) {
      return QI(1, II)
    }

    function MI(II) {
      return QI(2, II)
    }

    function OI(II) {
      return QI(3, II)
    }

    function lI(II) {
      return QI(4, II)
    }

    function AI(II) {
      return QI(5, II)
    }

    function cI(II) {
      return QI(6, II)
    }

    function zI(II) {
      return QI(7, II)
    }

    function JI(II) {
      return QI(8, II)
    }

    function qI(II) {
      return QI(10, II)
    }

    function XI(II) {
      return QI(12, II)
    }

    function wI(II, RI, sI) {
      const WI = String(RI.name);
      let QI = null;
      const TI = function() {
        if (null === QI) {
          QI = II, "undefined" !== typeof _native && _native[WI] && (QI = sI(_native[WI], II));
          const eI = this && (RI.static ? this : Object.getPrototypeOf(this));
          eI?.[WI] === TI && (eI[WI] = QI)
        }
        for (var eI = arguments.length, gI = new Array(eI), MI = 0; MI < eI; MI++) gI[MI] = arguments[MI];
        return QI.apply(this, gI)
      };
      return TI
    }

    function EI(II, RI) {
      return wI(II, RI, (II => II))
    }

    function kI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (sI, WI) => {
        const QI = RI || "_" + String(WI.name);
        return {
          get() {
            return this[QI]?.value
          },
          set(RI) {
            "function" === typeof this[QI]?.value?.equals && this[QI].value.equals(RI) || this[QI].value !== RI && (this[QI].value = RI, this[II]())
          }
        }
      }
    }
    EI.filter = function(II) {
      return (RI, sI) => wI(RI, sI, ((RI, sI) => function() {
        for (var WI = arguments.length, QI = new Array(WI), TI = 0; TI < WI; TI++) QI[TI] = arguments[TI];
        return II(...QI) ? RI(...QI) : sI.apply(this, QI)
      }))
    }
  },
  43645: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI
    });
    var WI = sI(43516),
      QI = sI(43652),
      TI = sI(40354),
      eI = sI(40244),
      gI = sI(43635);
    const MI = function(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const TI = II();
      QI.b && QI.b.HasTags(RI) && QI.b.AddTagsTo(TI, QI.b.GetTags(RI, !0));
      const eI = (0, gI.e)(TI),
        MI = {};
      for (const QI in eI) {
        const II = eI[QI],
          gI = RI[QI],
          lI = II.type;
        if (void 0 !== gI && null !== gI && ("uniqueId" !== QI || OI.AllowLoadingUniqueId)) switch (lI) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof gI.slice ? TI[QI] = gI.slice() : TI[QI] = gI;
            break;
          case 1:
            WI.cloneTexturesOnlyOnce && MI[gI.uniqueId] ? TI[QI] = MI[gI.uniqueId] : (TI[QI] = sI || gI.isRenderTarget ? gI : gI.clone(), MI[gI.uniqueId] = TI[QI]);
            break;
          case 2:
          case 3:
          case 4:
          case 5:
          case 7:
          case 8:
          case 10:
          case 12:
          case 13:
            TI[QI] = sI ? gI : gI.clone()
        }
      }
      return TI
    };
    class OI {
      static AppendSerializedAnimations(II, RI) {
        if (II.animations) {
          RI.animations = [];
          for (let sI = 0; sI < II.animations.length; sI++) {
            const WI = II.animations[sI];
            RI.animations.push(WI.serialize())
          }
        }
      }
      static Serialize(II, RI) {
        RI || (RI = {}), QI.b && (RI.tags = QI.b.GetTags(II));
        const sI = (0, gI.e)(II);
        for (const WI in sI) {
          const QI = sI[WI],
            TI = QI.sourceName || WI,
            eI = QI.type,
            gI = II[WI];
          if (void 0 !== gI && null !== gI && ("uniqueId" !== WI || OI.AllowLoadingUniqueId)) switch (eI) {
            case 0:
              Array.isArray(gI) ? RI[TI] = gI.slice() : RI[TI] = gI;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              RI[TI] = gI.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              RI[TI] = gI.AeI();
              break;
            case 6:
            case 11:
              RI[TI] = gI.id
          }
        }
        return RI
      }
      static ParseProperties(II, RI, sI, WI) {
        WI || (WI = "");
        const QI = (0, gI.e)(RI);
        for (const gI in QI) {
          const MI = QI[gI],
            lI = II[MI.sourceName || gI],
            AI = MI.type;
          if (void 0 !== lI && null !== lI && ("uniqueId" !== gI || OI.AllowLoadingUniqueId)) {
            const II = RI;
            switch (AI) {
              case 0:
                II[gI] = lI;
                break;
              case 1:
                sI && (II[gI] = OI._TextureParser(lI, sI, WI));
                break;
              case 2:
                II[gI] = TI.e.FromArray(lI);
                break;
              case 3:
                II[gI] = OI._FresnelParametersParser(lI);
                break;
              case 4:
                II[gI] = eI.j.FromArray(lI);
                break;
              case 5:
                II[gI] = eI.n.FromArray(lI);
                break;
              case 6:
                sI && (II[gI] = sI.getLastMeshById(lI));
                break;
              case 7:
                II[gI] = OI._ColorCurvesParser(lI);
                break;
              case 8:
                II[gI] = TI.f.FromArray(lI);
                break;
              case 9:
                II[gI] = OI._ImageProcessingConfigurationParser(lI);
                break;
              case 10:
                II[gI] = eI.d.FromArray(lI);
                break;
              case 11:
                sI && (II[gI] = sI.getCameraById(lI));
                break;
              case 12:
                II[gI] = eI.c.FromArray(lI);
                break;
              case 13:
                II[gI] = eI.r.FromArray(lI)
            }
          }
        }
      }
      static Parse(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const TI = II();
        return QI.b && QI.b.AddTagsTo(TI, RI.tags), OI.ParseProperties(RI, TI, sI, WI), TI
      }
      static Clone(II, RI) {
        return MI(II, RI, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(II, RI) {
        return MI(II, RI, !0)
      }
    }
    OI.AllowLoadingUniqueId = !1, OI._ImageProcessingConfigurationParser = II => {
      throw (0, WI.l)("ImageProcessingConfiguration")
    }, OI._FresnelParametersParser = II => {
      throw (0, WI.l)("FresnelParameters")
    }, OI._ColorCurvesParser = II => {
      throw (0, WI.l)("ColorCurves")
    }, OI._TextureParser = (II, RI, sI) => {
      throw (0, WI.l)("Texture")
    }
  },
  43569: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI
    });
    var WI = sI(43529);
    class QI {
      get min() {
        return this._min
      }
      get max() {
        return this._max
      }
      get average() {
        return this._average
      }
      get lastSecAverage() {
        return this._lastSecAverage
      }
      get current() {
        return this._current
      }
      get total() {
        return this._totalAccumulated
      }
      get count() {
        return this._totalValueCount
      }
      constructor() {
        this._startMonitoringTime = 0, this._min = 0, this._max = 0, this._hasResult = !1, this._hasCurrentValue = !1, this._average = 0, this._lastSecAverage = 0, this._current = 0, this._totalValueCount = 0, this._totalAccumulated = 0, this._lastSecAccumulated = 0, this._lastSecTime = 0, this._lastSecValueCount = 0
      }
      fetchNewFrame() {
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = QI.Enabled, this._lastSecValueCount++
      }
      addCount(II, RI) {
        QI.Enabled && (this._current += II, this._hasCurrentValue = !0, RI && this._fetchResult())
      }
      beginMonitoring() {
        QI.Enabled && (this._startMonitoringTime = WI.d.Now)
      }
      endMonitoring() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!QI.Enabled) return;
        II && this.fetchNewFrame();
        const RI = WI.d.Now;
        this._current = RI - this._startMonitoringTime, this._hasCurrentValue = !0, II && this._fetchResult()
      }
      vA() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const II = WI.d.Now;
        II - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = II, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    QI.Enabled = !0
  },
  43738: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      g: () => WI
    });
    class WI {
      constructor(II) {
        this.length = 0, this.data = new Array(II), this._id = WI._GlobalId++
      }
      push(II) {
        this.data[this.length++] = II, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(II) {
        for (let RI = 0; RI < this.length; RI++) II(this.data[RI])
      }
      sort(II) {
        this.data.sort(II)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(II) {
        if (0 !== II.length) {
          this.length + II.length > this.data.length && (this.data.length = 2 * (this.length + II.length));
          for (let RI = 0; RI < II.length; RI++) this.data[this.length++] = (II.data || II)[RI]
        }
      }
      indexOf(II) {
        const RI = this.data.indexOf(II);
        return RI >= this.length ? -1 : RI
      }
      contains(II) {
        return -1 !== this.indexOf(II)
      }
    }
    WI._GlobalId = 0;
    class QI extends WI {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(II) {
        super.push(II), II.__smartArrayFlags || (II.__smartArrayFlags = {}), II.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(II) {
        return (!II.__smartArrayFlags || II.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(II), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(II) {
        if (0 !== II.length) {
          this.length + II.length > this.data.length && (this.data.length = 2 * (this.length + II.length));
          for (let RI = 0; RI < II.length; RI++) {
            const sI = (II.data || II)[RI];
            this.pushNoDuplicate(sI)
          }
        }
      }
    }
  },
  43652: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    class WI {
      static Eval(II, RI) {
        return "true" === (II = II.match(/\([^()]*\)/g) ? II.replace(/\([^()]*\)/g, (II => (II = II.slice(1, II.length - 1), WI._HandleParenthesisContent(II, RI)))) : WI._HandleParenthesisContent(II, RI)) || "false" !== II && WI.Eval(II, RI)
      }
      static _HandleParenthesisContent(II, RI) {
        let sI;
        RI = RI || (II => "true" === II);
        const QI = II.split("||");
        for (const TI in QI)
          if (Object.prototype.hasOwnProperty.call(QI, TI)) {
            let II = WI._SimplifyNegation(QI[TI].trim());
            const eI = II.split("&&");
            if (eI.length > 1)
              for (let QI = 0; QI < eI.length; ++QI) {
                const TI = WI._SimplifyNegation(eI[QI].trim());
                if (sI = "true" !== TI && "false" !== TI ? "!" === TI[0] ? !RI(TI.substring(1)) : RI(TI) : "true" === TI, !sI) {
                  II = "false";
                  break
                }
              }
            if (sI || "true" === II) {
              sI = !0;
              break
            }
            sI = "true" !== II && "false" !== II ? "!" === II[0] ? !RI(II.substring(1)) : RI(II) : "true" === II
          } return sI ? "true" : "false"
      }
      static _SimplifyNegation(II) {
        return "!true" === (II = (II = II.replace(/^[\s!]+/, (II => (II = II.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? II = "false" : "!false" === II && (II = "true"), II
      }
    }
    class QI {
      static EnableFor(II) {
        II._tags = II._tags || {}, II.hasTags = () => QI.HasTags(II), II.addTags = RI => QI.AddTagsTo(II, RI), II.removeTags = RI => QI.RemoveTagsFrom(II, RI), II.matchesTagsQuery = RI => QI.MatchesQuery(II, RI)
      }
      static DisableFor(II) {
        delete II._tags, delete II.hasTags, delete II.addTags, delete II.removeTags, delete II.matchesTagsQuery
      }
      static HasTags(II) {
        if (!II._tags) return !1;
        const RI = II._tags;
        for (const sI in RI)
          if (Object.prototype.hasOwnProperty.call(RI, sI)) return !0;
        return !1
      }
      static GetTags(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!II._tags) return null;
        if (RI) {
          const RI = [];
          for (const sI in II._tags) Object.prototype.hasOwnProperty.call(II._tags, sI) && !0 === II._tags[sI] && RI.push(sI);
          return RI.join(" ")
        }
        return II._tags
      }
      static AddTagsTo(II, RI) {
        if (!RI) return;
        if ("string" !== typeof RI) return;
        const sI = RI.split(" ");
        for (const WI of sI) QI._AddTagTo(II, WI)
      }
      static _AddTagTo(II, RI) {
        "" !== (RI = RI.trim()) && "true" !== RI && "false" !== RI && (RI.match(/[\s]/) || RI.match(/^([!]|([|]|[&]){2})/) || (QI.EnableFor(II), II._tags[RI] = !0))
      }
      static RemoveTagsFrom(II, RI) {
        if (!QI.HasTags(II)) return;
        const sI = RI.split(" ");
        for (const WI in sI) QI._RemoveTagFrom(II, sI[WI])
      }
      static _RemoveTagFrom(II, RI) {
        delete II._tags[RI]
      }
      static MatchesQuery(II, RI) {
        return void 0 === RI || ("" === RI ? QI.HasTags(II) : WI.Eval(RI, (RI => QI.HasTags(II) && II._tags[RI])))
      }
    }
  },
  43777: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI
    });
    var WI = sI(43774),
      QI = sI(40266);
    class TI {
      constructor(II) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new QI.d, this._scene = II
      }
      _prepareBuffers() {
        if (this._vertexBuffers[WI.i.PositionKind]) return;
        const II = [];
        II.push(1, 1), II.push(-1, 1), II.push(-1, -1), II.push(1, -1), this._vertexBuffers[WI.i.PositionKind] = new WI.i(this._scene.iJ(), II, WI.i.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const II = [];
        II.push(0), II.push(1), II.push(2), II.push(0), II.push(2), II.push(3), this._indexBuffer = this._scene.iJ().createIndexBuffer(II)
      }
      _getActivePostProcesses(II) {
        const RI = this._activePostProcesses;
        RI.length = 0;
        for (let sI = 0; sI < II.length; sI++) {
          const WI = II[sI];
          WI && RI.push(WI)
        }
        return RI
      }
      _rebuild() {
        const II = this._vertexBuffers[WI.i.PositionKind];
        II && (II._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const sI = this._scene.activeCamera;
        return !!sI && (RI = RI || this._getActivePostProcesses(sI._postProcesses), !(!RI || 0 === RI.length || !this._scene.postProcessesEnabled) && (RI[0].activate(sI, II, null !== RI && void 0 !== RI), !0))
      }
      directRender(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          eI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : II.length;
        const gI = this._scene.iJ();
        for (let MI = 0; MI < eI; MI++) {
          MI < II.length - 1 ? II[MI + 1].activate(this._scene.activeCamera || this._scene, RI?.texture) : (RI ? gI.bindFramebuffer(RI, WI, void 0, void 0, sI, QI) : TI || gI.restoreDefaultFramebuffer(), gI._debugInsertMarker?.(`post process ${II[MI].name} output`));
          const eI = II[MI],
            OI = eI.apply();
          OI && (eI.onBeforeRenderObservable.notifyObservers(OI), this._prepareBuffers(), gI.bindBuffers(this._vertexBuffers, this._indexBuffer, OI), gI.drawElementsType(0, 0, 6), eI.onAfterRenderObservable.notifyObservers(OI))
        }
        gI.setDepthBuffer(!0), gI.setDepthWrite(!0)
      }
      _finalizeFrame(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const TI = this._scene.activeCamera;
        if (!TI) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (WI = WI || this._getActivePostProcesses(TI._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const eI = this._scene.iJ();
        for (let gI = 0, MI = WI.length; gI < MI; gI++) {
          const OI = WI[gI];
          if (gI < MI - 1 ? OI._outputTexture = WI[gI + 1].activate(TI, RI?.texture) : (RI ? (eI.bindFramebuffer(RI, sI, void 0, void 0, QI), OI._outputTexture = RI) : (eI.restoreDefaultFramebuffer(), OI._outputTexture = null), eI._debugInsertMarker?.(`post process ${WI[gI].name} output`)), II) break;
          const lI = OI.apply();
          lI && (OI.onBeforeRenderObservable.notifyObservers(lI), this._prepareBuffers(), eI.bindBuffers(this._vertexBuffers, this._indexBuffer, lI), eI.drawElementsType(0, 0, 6), OI.onAfterRenderObservable.notifyObservers(lI))
        }
        eI.setDepthBuffer(!0), eI.setDepthWrite(!0), eI.setAlphaMode(0)
      }
      dispose() {
        const II = this._vertexBuffers[WI.i.PositionKind];
        II && (II.dispose(), this._vertexBuffers[WI.i.PositionKind] = null), this._indexBuffer && (this._scene.iJ()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  43798: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI
    });
    var WI = sI(43738),
      QI = sI(40244);
    const TI = [],
      eI = [];
    let gI = !1;

    function MI(II, RI) {
      for (; II.length < RI;) II.push(void 0)
    }
    class OI {
      set opaqueSortCompareFn(II) {
        this._opaqueSortCompareFn = II || OI.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(II) {
        this._alphaTestSortCompareFn = II || OI.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(II) {
        this._transparentSortCompareFn = II || OI.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = II, this._opaqueSubMeshes = new WI.g(256), this._transparentSubMeshes = new WI.g(256), this._alphaTestSubMeshes = new WI.g(256), this._depthOnlySubMeshes = new WI.g(256), this._particleSystems = new WI.g(256), this._spriteManagers = new WI.g(256), this._empty = !0, this._edgesRenderers = new WI.d(16), this.disableDepthPrePass = !1, this._scene = RI, this.opaqueSortCompareFn = sI, this.alphaTestSortCompareFn = QI, this.transparentSortCompareFn = TI
      }
      render(II, RI, sI, WI) {
        let QI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          TI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          eI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          gI = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          MI = arguments.length > 8 ? arguments[8] : void 0;
        if (II) return void II(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const OI = this._scene.iJ();
        QI && 0 !== this._depthOnlySubMeshes.length && (OI.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), OI.setColorWrite(!0)), TI && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), eI && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const lI = OI.getStencilBuffer();
        if (OI.setStencilBuffer(!1), RI && this._renderSprites(), sI && this._renderParticles(WI), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), gI && (MI || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (OI.setStencilBuffer(lI), MI) MI(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const II = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            II.length && this._renderTransparent(II)
          } else this._renderTransparent(this._transparentSubMeshes);
          OI.setAlphaMode(0)
        }
        if (OI.setStencilBuffer(!1), TI && this._edgesRenderers.length) {
          for (let II = 0; II < this._edgesRenderers.length; II++) this._edgesRenderers.data[II].render();
          OI.setAlphaMode(0)
        }
        OI.setStencilBuffer(lI)
      }
      _renderOpaqueSorted(II) {
        OI._RenderSorted(II, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(II) {
        OI._RenderSorted(II, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(II) {
        OI._RenderSorted(II, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(II, RI, sI, WI, TI) {
        let lI, AI = 0;
        const cI = sI ? sI.globalPosition : OI._ZeroVector;
        if (WI && RI !== OI.PainterSortCompare)
          for (; AI < II.length; AI++) lI = II.data[AI], lI._alphaIndex = lI.getMesh().alphaIndex, lI._distanceToCamera = QI.n.Distance(lI.kN().zOI.centerWorld, cI);
        const zI = II.length;
        let JI = II.data;
        const qI = zI !== JI.length && !gI;
        if (qI) {
          for (gI = !0, MI(eI, zI), AI = 0; AI < zI; AI++) eI[AI] = JI[AI];
          JI = eI
        } else zI !== JI.length && (JI = JI.slice(0, zI));
        try {
          RI && OI._StableSort(JI, zI, RI), OI._DrawSorted(JI, zI, WI, TI)
        } finally {
          qI && (eI.fill(void 0, 0, zI), gI = !1)
        }
      }
      static _DrawSorted(II, RI, sI, WI) {
        let QI;
        const TI = II[0].getMesh().rU();
        for (let eI = 0; eI < RI; eI++) {
          if (QI = II[eI], TI._activeMeshesFrozenButKeepClipping && !QI.isInFrustum(TI._frustumPlanes)) continue;
          let RI = !1;
          if (sI) {
            const II = QI.tJ();
            if (II && II.needDepthPrePass && !WI) {
              RI = !0;
              const sI = II.rU().iJ();
              sI.setColorWrite(!1), sI.setAlphaMode(0), QI.render(!1), sI.setColorWrite(!0)
            }
          }
          const gI = QI._renderingMesh;
          !RI && gI._renderRunFollower(QI, sI) || QI.render(sI)
        }
      }
      static _StableSort(II, RI, sI) {
        for (let WI = 0; WI < RI; WI += 16) {
          const QI = Math.min(WI + 16, RI);
          for (let RI = WI + 1; RI < QI; RI++) {
            const QI = II[RI];
            let TI = WI,
              eI = RI;
            for (; TI < eI;) {
              const RI = TI + eI >>> 1;
              sI(QI, II[RI]) < 0 ? eI = RI : TI = RI + 1
            }
            for (let sI = RI; sI > TI; sI--) II[sI] = II[sI - 1];
            II[TI] = QI
          }
        }
        if (!(RI <= 16)) {
          MI(TI, RI);
          try {
            let WI = II,
              QI = TI;
            for (let II = 16; II < RI; II *= 2) {
              for (let eI = 0; eI < RI; eI += 2 * II) {
                const TI = Math.min(eI + II, RI),
                  gI = Math.min(eI + 2 * II, RI);
                let MI = eI,
                  OI = TI,
                  lI = eI;
                if (TI < gI && sI(WI[TI], WI[TI - 1]) < 0)
                  for (; MI < TI && OI < gI;) QI[lI++] = sI(WI[OI], WI[MI]) < 0 ? WI[OI++] : WI[MI++];
                for (; MI < TI;) QI[lI++] = WI[MI++];
                for (; OI < gI;) QI[lI++] = WI[OI++]
              }
              const TI = QI;
              QI = WI, WI = TI
            }
            if (WI !== II)
              for (let sI = 0; sI < RI; sI++) II[sI] = WI[sI]
          } finally {
            TI.fill(void 0, 0, RI)
          }
        }
      }
      static defaultTransparentSortCompare(II, RI) {
        return II._alphaIndex > RI._alphaIndex ? 1 : II._alphaIndex < RI._alphaIndex ? -1 : OI.backToFrontSortCompare(II, RI)
      }
      static backToFrontSortCompare(II, RI) {
        return II._distanceToCamera < RI._distanceToCamera ? 1 : II._distanceToCamera > RI._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(II, RI) {
        return II._distanceToCamera < RI._distanceToCamera ? -1 : II._distanceToCamera > RI._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(II, RI) {
        const sI = II.getMesh(),
          WI = RI.getMesh();
        return sI.material && WI.material ? sI.material.uniqueId - WI.material.uniqueId : sI.uniqueId - WI.uniqueId
      }
      prepare() {
        this._opaqueSubMeshes.reset(), this._transparentSubMeshes.reset(), this._alphaTestSubMeshes.reset(), this._depthOnlySubMeshes.reset(), this._particleSystems.reset(), this.prepareSprites(), this._edgesRenderers.reset(), this._empty = !0
      }
      prepareSprites() {
        this._spriteManagers.reset()
      }
      dispose() {
        this._opaqueSubMeshes.dispose(), this._transparentSubMeshes.dispose(), this._alphaTestSubMeshes.dispose(), this._depthOnlySubMeshes.dispose(), this._particleSystems.dispose(), this._spriteManagers.dispose(), this._edgesRenderers.dispose()
      }
      dispatch(II, RI, sI) {
        void 0 === RI && (RI = II.getMesh()), void 0 === sI && (sI = II.tJ()), null !== sI && void 0 !== sI && (sI.needAlphaBlendingForMesh(RI) ? this._transparentSubMeshes.push(II) : sI.needAlphaTestingForMesh(RI) ? (sI.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(II), this._alphaTestSubMeshes.push(II)) : (sI.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(II), this._opaqueSubMeshes.push(II)), RI._renderingGroup = this, RI._edgesRenderer && RI.isEnabled() && RI.isVisible && RI._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(RI._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(II) {
        this._spriteManagers.push(II), this._empty = !1
      }
      dispatchParticles(II) {
        this._particleSystems.push(II), this._empty = !1
      }
      _renderParticles(II) {
        if (0 === this._particleSystems.length) return;
        const RI = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let sI = 0; sI < this._particleSystems.length; sI++) {
          const WI = this._particleSystems.data[sI];
          if (0 === (RI && RI.layerMask & WI.layerMask)) continue;
          const QI = WI.emitter;
          QI.position && II && -1 === II.indexOf(QI) || this._scene._activeParticles.addCount(WI.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const II = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let RI = 0; RI < this._spriteManagers.length; RI++) {
          const sI = this._spriteManagers.data[RI];
          0 !== (II && II.layerMask & sI.layerMask) && sI.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    OI._ZeroVector = QI.n.Zero()
  },
  43791: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(43798);
    class QI {}
    class TI {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(II) {
        this._disableDepthPrePass = II;
        for (const RI of this._renderingGroups) RI.disableDepthPrePass = II
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(II) {
        II !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = II, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const II of this._scene.meshes)
          if (II.HZ)
            for (const RI of II.HZ) RI._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const II of this._scene.spriteManagers) II._wasDispatched = !1;
        for (const II of this._scene.uZ) II._wasDispatched = !1
      }
      constructor(II) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new QI, this._maintainStateBetweenFrames = !1, this._scene = II;
        for (let RI = TI.MIN_RENDERINGGROUPS; RI < TI.MAX_RENDERINGGROUPS; RI++) this._autoClearDepthStencil[RI] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(II) {
        const RI = II || 0;
        return this._prepareRenderingGroup(RI), this._renderingGroups[RI]
      }
      _clearDepthStencilBuffer() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.iJ().clear(null, !1, II, RI), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(II, RI, sI, WI) {
        let QI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          eI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          gI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          MI = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          OI = arguments.length > 8 ? arguments[8] : void 0,
          lI = arguments.length > 9 ? arguments[9] : void 0;
        const AI = this._renderingGroupInfo;
        AI.Uq = this._scene, AI.camera = this._scene.activeCamera, AI.renderingManager = this;
        const cI = lI ?? this._scene.spriteManagers;
        if (cI && WI)
          for (let TI = 0; TI < cI.length; TI++) {
            const II = cI[TI];
            this.dispatchSprites(II)
          }
        for (let zI = TI.MIN_RENDERINGGROUPS; zI < TI.MAX_RENDERINGGROUPS; zI++) {
          this._depthStencilBufferAlreadyCleaned = zI === TI.MIN_RENDERINGGROUPS;
          const lI = this._renderingGroups[zI];
          if (!lI || lI._empty) continue;
          const cI = 1 << zI;
          if (AI.renderingGroupId = zI, this._scene.onBeforeRenderingGroupObservable.notifyObservers(AI, cI), TI.AUTOCLEAR) {
            const II = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(zI) : this._autoClearDepthStencil[zI];
            II && II.autoClear && this._clearDepthStencilBuffer(II.depth, II.stencil)
          }
          for (let II = 0, RI = this._scene._beforeRenderingGroupDrawStage; II < RI.length; II++) {
            RI[II].action(zI)
          }
          lI.render(II, WI, sI, RI, QI, eI, gI, MI, OI);
          for (let II = 0, RI = this._scene._afterRenderingGroupDrawStage; II < RI.length; II++) {
            RI[II].action(zI)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(AI, cI)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let II = TI.MIN_RENDERINGGROUPS; II < TI.MAX_RENDERINGGROUPS; II++) {
            const RI = this._renderingGroups[II];
            RI && RI.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let II = TI.MIN_RENDERINGGROUPS; II < TI.MAX_RENDERINGGROUPS; II++) {
            const RI = this._renderingGroups[II];
            RI && RI.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let II = TI.MIN_RENDERINGGROUPS; II < TI.MAX_RENDERINGGROUPS; II++) {
          const RI = this._renderingGroups[II];
          RI && RI.dispose()
        }
      }
      _prepareRenderingGroup(II) {
        void 0 === this._renderingGroups[II] && (this._renderingGroups[II] = new WI.c(II, this._scene, this._customOpaqueSortCompareFn[II], this._customAlphaTestSortCompareFn[II], this._customTransparentSortCompareFn[II]), this._renderingGroups[II].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(II) {
        this.maintainStateBetweenFrames && II._wasDispatched || (II._wasDispatched = !0, this.getRenderingGroup(II.renderingGroupId).dispatchSprites(II))
      }
      dispatchParticles(II) {
        this.maintainStateBetweenFrames && II._wasDispatched || (II._wasDispatched = !0, this.getRenderingGroup(II.renderingGroupId).dispatchParticles(II))
      }
      dispatch(II, RI, sI) {
        void 0 === RI && (RI = II.getMesh()), this.maintainStateBetweenFrames && II._wasDispatched || (II._wasDispatched = !0, this.getRenderingGroup(RI.renderingGroupId).dispatch(II, RI, sI))
      }
      setRenderingOrder(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[II] = RI, this._customAlphaTestSortCompareFn[II] = sI, this._customTransparentSortCompareFn[II] = WI, this._renderingGroups[II]) {
          const RI = this._renderingGroups[II];
          RI.opaqueSortCompareFn = this._customOpaqueSortCompareFn[II], RI.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[II], RI.transparentSortCompareFn = this._customTransparentSortCompareFn[II]
        }
      }
      setRenderingAutoClearDepthStencil(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[II] = {
          autoClear: RI,
          depth: sI,
          stencil: WI
        }
      }
      getAutoClearDepthStencilSetup(II) {
        return this._autoClearDepthStencil[II]
      }
    }
    TI.MAX_RENDERINGGROUPS = 4, TI.MIN_RENDERINGGROUPS = 0, TI.AUTOCLEAR = !0
  },
  43538: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    class WI {
      constructor(II) {
        this._supportBlendParametersPerTarget = II, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(II) {
        this.setAlphaBlend(II)
      }
      setAlphaBlend(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[RI] !== II && (II ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[RI] = II, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(II, RI, sI, WI) {
        this._blendConstants[0] === II && this._blendConstants[1] === RI && this._blendConstants[2] === sI && this._blendConstants[3] === WI || (this._blendConstants[0] = II, this._blendConstants[1] = RI, this._blendConstants[2] = sI, this._blendConstants[3] = WI, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(II, RI, sI, WI) {
        const QI = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[QI + 0] === II && this._blendFunctionParameters[QI + 1] === RI && this._blendFunctionParameters[QI + 2] === sI && this._blendFunctionParameters[QI + 3] === WI || (this._blendFunctionParameters[QI + 0] = II, this._blendFunctionParameters[QI + 1] = RI, this._blendFunctionParameters[QI + 2] = sI, this._blendFunctionParameters[QI + 3] = WI, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(II, RI) {
        const sI = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[sI + 0] === II && this._blendEquationParameters[sI + 1] === RI || (this._blendEquationParameters[sI + 0] = II, this._blendEquationParameters[sI + 1] = RI, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== RI && (this._numTargets = RI, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== sI && (this._blendDisabledTargetsMask = sI, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (II.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === RI || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (RI > 1 && 0 !== sI && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & sI) ? II.enable(II.BLEND) : II.disable(II.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (II.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (II.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const WI = II;
        if (this._isAlphaBlendDirty) {
          for (let QI = 0; QI < RI; QI++) {
            const RI = QI < this._numTargetEnabled ? QI : 0;
            this._alphaBlend[RI] && 0 === (sI & 1 << QI) ? WI.enableIndexed(II.BLEND, QI) : WI.disableIndexed(II.BLEND, QI)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let II = 0; II < RI; II++) {
            const RI = II < this._numTargetEnabled ? 4 * II : 0;
            WI.blendFuncSeparateIndexed(II, this._blendFunctionParameters[RI + 0], this._blendFunctionParameters[RI + 1], this._blendFunctionParameters[RI + 2], this._blendFunctionParameters[RI + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let II = 0; II < RI; II++) {
            const RI = II < this._numTargetEnabled ? 2 * II : 0;
            WI.blendEquationSeparateIndexed(II, this._blendEquationParameters[RI + 0], this._blendEquationParameters[RI + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(II, RI) {
        let sI = 32774;
        switch (II) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, RI);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, RI);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, RI);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, RI);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, RI);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, RI);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, RI);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, RI);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, RI);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, RI);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, RI);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, RI);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, RI);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, RI);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, RI);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, RI);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, RI), sI = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, RI), sI = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, RI);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, RI)
        }
        this.setAlphaEquationParameters(sI, sI, RI)
      }
    }
  },
  43828: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI
    });
    class WI {}
    WI._IsPickingAvailable = !1
  },
  43714: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gs,
      g: () => Ts
    });
    var WI = sI(43721),
      QI = sI(43521),
      TI = sI(43529),
      eI = sI(40266),
      gI = sI(43738);
    class MI {
      constructor() {
        this._count = 0, this._data = {}
      }
      VV(II) {
        this.clear(), II.forEach(((II, RI) => this.add(II, RI)))
      }
      get(II) {
        const RI = this._data[II];
        if (void 0 !== RI) return RI
      }
      getOrAddWithFactory(II, RI) {
        let sI = this.get(II);
        return void 0 !== sI || (sI = RI(II), sI && this.add(II, sI)), sI
      }
      getOrAdd(II, RI) {
        const sI = this.get(II);
        return void 0 !== sI ? sI : (this.add(II, RI), RI)
      }
      contains(II) {
        return void 0 !== this._data[II]
      }
      add(II, RI) {
        return void 0 === this._data[II] && (this._data[II] = RI, ++this._count, !0)
      }
      set(II, RI) {
        return void 0 !== this._data[II] && (this._data[II] = RI, !0)
      }
      getAndRemove(II) {
        const RI = this.get(II);
        return void 0 !== RI ? (delete this._data[II], --this._count, RI) : null
      }
      remove(II) {
        return !!this.contains(II) && (delete this._data[II], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(II) {
        for (const RI in this._data) {
          II(RI, this._data[RI])
        }
      }
      first(II) {
        for (const RI in this._data) {
          const sI = II(RI, this._data[RI]);
          if (sI) return sI
        }
        return null
      }
    }
    var OI = sI(43652),
      lI = sI(40244),
      AI = sI(43746),
      cI = sI(43763),
      zI = sI(43769);
    class JI {
      constructor(II, RI, sI, WI, QI, TI) {
        this.source = II, this.pointerX = RI, this.pointerY = sI, this.meshUnderPointer = WI, this.sourceEvent = QI, this.additionalData = TI
      }
      static CreateNew(II, RI, sI) {
        const WI = II.rU();
        return new JI(II, WI.pointerX, WI.pointerY, WI.meshUnderPointer || II, RI, sI)
      }
      static CreateNewFromSprite(II, RI, sI, WI) {
        return new JI(II, RI.pointerX, RI.pointerY, RI.meshUnderPointer, sI, WI)
      }
      static CreateNewFromScene(II, RI) {
        return new JI(null, II.pointerX, II.pointerY, II.meshUnderPointer, RI)
      }
      static CreateNewFromPrimitive(II, RI, sI, WI) {
        return new JI(II, RI.x, RI.y, null, sI, WI)
      }
    }
    var qI = sI(43777),
      XI = sI(43785),
      wI = sI(43791),
      EI = sI(43805),
      kI = sI(43499),
      bI = sI(40261),
      xI = sI(43516),
      SI = sI(43811);
    class HI {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const II in HI.Triggers)
          if (Object.prototype.hasOwnProperty.call(HI.Triggers, II)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const II in HI.Triggers)
          if (Object.prototype.hasOwnProperty.call(HI.Triggers, II)) {
            const RI = parseInt(II);
            if (RI >= 1 && RI <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(II) {
        for (const RI in HI.Triggers)
          if (Object.prototype.hasOwnProperty.call(HI.Triggers, RI)) {
            if (parseInt(RI) === II) return !0
          } return !1
      }
    }
    HI.Triggers = {};
    var pI, vI, KI, rI, dI, jI, nI, ZI = sI(43818);
    ! function(II) {
      II[II.Generic = 0] = "Generic", II[II.Keyboard = 1] = "Keyboard", II[II.Mouse = 2] = "Mouse", II[II.Touch = 3] = "Touch", II[II.DualShock = 4] = "DualShock", II[II.Xbox = 5] = "Xbox", II[II.Switch = 6] = "Switch", II[II.DualSense = 7] = "DualSense"
    }(pI || (pI = {})),
    function(II) {
      II[II.Horizontal = 0] = "Horizontal", II[II.Vertical = 1] = "Vertical", II[II.LeftClick = 2] = "LeftClick", II[II.MiddleClick = 3] = "MiddleClick", II[II.RightClick = 4] = "RightClick", II[II.BrowserBack = 5] = "BrowserBack", II[II.BrowserForward = 6] = "BrowserForward", II[II.MouseWheelX = 7] = "MouseWheelX", II[II.MouseWheelY = 8] = "MouseWheelY", II[II.MouseWheelZ = 9] = "MouseWheelZ", II[II.Move = 12] = "Move"
    }(vI || (vI = {})),
    function(II) {
      II[II.Horizontal = 0] = "Horizontal", II[II.Vertical = 1] = "Vertical", II[II.LeftClick = 2] = "LeftClick", II[II.MiddleClick = 3] = "MiddleClick", II[II.RightClick = 4] = "RightClick", II[II.BrowserBack = 5] = "BrowserBack", II[II.BrowserForward = 6] = "BrowserForward", II[II.MouseWheelX = 7] = "MouseWheelX", II[II.MouseWheelY = 8] = "MouseWheelY", II[II.MouseWheelZ = 9] = "MouseWheelZ", II[II.DeltaHorizontal = 10] = "DeltaHorizontal", II[II.DeltaVertical = 11] = "DeltaVertical"
    }(KI || (KI = {})),
    function(II) {
      II[II.Cross = 0] = "Cross", II[II.Circle = 1] = "Circle", II[II.Square = 2] = "Square", II[II.Triangle = 3] = "Triangle", II[II.L1 = 4] = "L1", II[II.R1 = 5] = "R1", II[II.L2 = 6] = "L2", II[II.R2 = 7] = "R2", II[II.Share = 8] = "Share", II[II.Options = 9] = "Options", II[II.L3 = 10] = "L3", II[II.R3 = 11] = "R3", II[II.DPadUp = 12] = "DPadUp", II[II.DPadDown = 13] = "DPadDown", II[II.DPadLeft = 14] = "DPadLeft", II[II.DPadRight = 15] = "DPadRight", II[II.Home = 16] = "Home", II[II.TouchPad = 17] = "TouchPad", II[II.LStickXAxis = 18] = "LStickXAxis", II[II.LStickYAxis = 19] = "LStickYAxis", II[II.RStickXAxis = 20] = "RStickXAxis", II[II.RStickYAxis = 21] = "RStickYAxis"
    }(rI || (rI = {})),
    function(II) {
      II[II.Cross = 0] = "Cross", II[II.Circle = 1] = "Circle", II[II.Square = 2] = "Square", II[II.Triangle = 3] = "Triangle", II[II.L1 = 4] = "L1", II[II.R1 = 5] = "R1", II[II.L2 = 6] = "L2", II[II.R2 = 7] = "R2", II[II.Create = 8] = "Create", II[II.Options = 9] = "Options", II[II.L3 = 10] = "L3", II[II.R3 = 11] = "R3", II[II.DPadUp = 12] = "DPadUp", II[II.DPadDown = 13] = "DPadDown", II[II.DPadLeft = 14] = "DPadLeft", II[II.DPadRight = 15] = "DPadRight", II[II.Home = 16] = "Home", II[II.TouchPad = 17] = "TouchPad", II[II.LStickXAxis = 18] = "LStickXAxis", II[II.LStickYAxis = 19] = "LStickYAxis", II[II.RStickXAxis = 20] = "RStickXAxis", II[II.RStickYAxis = 21] = "RStickYAxis"
    }(dI || (dI = {})),
    function(II) {
      II[II.A = 0] = "A", II[II.B = 1] = "B", II[II.X = 2] = "X", II[II.Y = 3] = "Y", II[II.LB = 4] = "LB", II[II.RB = 5] = "RB", II[II.LT = 6] = "LT", II[II.RT = 7] = "RT", II[II.Back = 8] = "Back", II[II.Start = 9] = "Start", II[II.LS = 10] = "LS", II[II.RS = 11] = "RS", II[II.DPadUp = 12] = "DPadUp", II[II.DPadDown = 13] = "DPadDown", II[II.DPadLeft = 14] = "DPadLeft", II[II.DPadRight = 15] = "DPadRight", II[II.Home = 16] = "Home", II[II.LStickXAxis = 17] = "LStickXAxis", II[II.LStickYAxis = 18] = "LStickYAxis", II[II.RStickXAxis = 19] = "RStickXAxis", II[II.RStickYAxis = 20] = "RStickYAxis"
    }(jI || (jI = {})),
    function(II) {
      II[II.B = 0] = "B", II[II.A = 1] = "A", II[II.Y = 2] = "Y", II[II.X = 3] = "X", II[II.L = 4] = "L", II[II.R = 5] = "R", II[II.ZL = 6] = "ZL", II[II.ZR = 7] = "ZR", II[II.Minus = 8] = "Minus", II[II.Plus = 9] = "Plus", II[II.LS = 10] = "LS", II[II.RS = 11] = "RS", II[II.DPadUp = 12] = "DPadUp", II[II.DPadDown = 13] = "DPadDown", II[II.DPadLeft = 14] = "DPadLeft", II[II.DPadRight = 15] = "DPadRight", II[II.Home = 16] = "Home", II[II.Capture = 17] = "Capture", II[II.LStickXAxis = 18] = "LStickXAxis", II[II.LStickYAxis = 19] = "LStickYAxis", II[II.RStickXAxis = 20] = "RStickXAxis", II[II.RStickYAxis = 21] = "RStickYAxis"
    }(nI || (nI = {}));
    var LI = sI(43821);
    class CI {
      static CreateDeviceEvent(II, RI, sI, WI, QI, TI, eI) {
        switch (II) {
          case pI.Keyboard:
            return this._CreateKeyboardEvent(sI, WI, QI, TI);
          case pI.Mouse:
            if (sI === vI.MouseWheelX || sI === vI.MouseWheelY || sI === vI.MouseWheelZ) return this._CreateWheelEvent(II, RI, sI, WI, QI, TI);
          case pI.Touch:
            return this._CreatePointerEvent(II, RI, sI, WI, QI, TI, eI);
          default:
            throw `Unable to generate event for device ${pI[II]}`
        }
      }
      static _CreatePointerEvent(II, RI, sI, WI, QI, TI, eI) {
        const gI = this._CreateMouseEvent(II, RI, sI, WI, QI, TI);
        II === pI.Mouse ? (gI.deviceType = pI.Mouse, gI.pointerId = 1, gI.pointerType = "mouse") : (gI.deviceType = pI.Touch, gI.pointerId = eI ?? RI, gI.pointerType = "touch");
        let MI = 0;
        return MI += QI.pollInput(II, RI, vI.LeftClick), MI += 2 * QI.pollInput(II, RI, vI.RightClick), MI += 4 * QI.pollInput(II, RI, vI.MiddleClick), gI.buttons = MI, sI === vI.Move ? gI.type = "pointermove" : sI >= vI.LeftClick && sI <= vI.RightClick && (gI.type = 1 === WI ? "pointerdown" : "pointerup", gI.button = sI - 2), gI
      }
      static _CreateWheelEvent(II, RI, sI, WI, QI, TI) {
        const eI = this._CreateMouseEvent(II, RI, sI, WI, QI, TI);
        switch (eI.pointerId = 1, eI.type = "wheel", eI.deltaMode = LI.d.DOM_DELTA_PIXEL, eI.deltaX = 0, eI.deltaY = 0, eI.deltaZ = 0, sI) {
          case vI.MouseWheelX:
            eI.deltaX = WI;
            break;
          case vI.MouseWheelY:
            eI.deltaY = WI;
            break;
          case vI.MouseWheelZ:
            eI.deltaZ = WI
        }
        return eI
      }
      static _CreateMouseEvent(II, RI, sI, WI, QI, TI) {
        const eI = this._CreateEvent(TI),
          gI = QI.pollInput(II, RI, vI.Horizontal),
          MI = QI.pollInput(II, RI, vI.Vertical);
        return TI ? (eI.movementX = 0, eI.movementY = 0, eI.offsetX = eI.movementX - TI.getBoundingClientRect().x, eI.offsetY = eI.movementY - TI.getBoundingClientRect().y) : (eI.movementX = QI.pollInput(II, RI, 10), eI.movementY = QI.pollInput(II, RI, 11), eI.offsetX = 0, eI.offsetY = 0), this._CheckNonCharacterKeys(eI, QI), eI.clientX = gI, eI.clientY = MI, eI.x = gI, eI.y = MI, eI.deviceType = II, eI.deviceSlot = RI, eI.inputIndex = sI, eI
      }
      static _CreateKeyboardEvent(II, RI, sI, WI) {
        const QI = this._CreateEvent(WI);
        return this._CheckNonCharacterKeys(QI, sI), QI.deviceType = pI.Keyboard, QI.deviceSlot = 0, QI.inputIndex = II, QI.type = 1 === RI ? "keydown" : "keyup", QI.key = String.fromCharCode(II), QI.keyCode = II, QI
      }
      static _CheckNonCharacterKeys(II, RI) {
        const sI = RI.isDeviceAvailable(pI.Keyboard),
          WI = sI && 1 === RI.pollInput(pI.Keyboard, 0, 18),
          QI = sI && 1 === RI.pollInput(pI.Keyboard, 0, 17),
          TI = sI && (1 === RI.pollInput(pI.Keyboard, 0, 91) || 1 === RI.pollInput(pI.Keyboard, 0, 92) || 1 === RI.pollInput(pI.Keyboard, 0, 93)),
          eI = sI && 1 === RI.pollInput(pI.Keyboard, 0, 16);
        II.altKey = WI, II.ctrlKey = QI, II.metaKey = TI, II.shiftKey = eI
      }
      static _CreateEvent(II) {
        const RI = {
          preventDefault: () => {}
        };
        return RI.target = II, RI
      }
    }
    class FI {
      constructor(II, RI, sI) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(II, RI, ((II, RI, WI, QI) => {
          const TI = CI.CreateDeviceEvent(II, RI, WI, QI, this);
          sI(II, RI, TI)
        })) : this._createDummyNativeInput()
      }
      pollInput(II, RI, sI) {
        return this._nativeInput.pollInput(II, RI, sI)
      }
      isDeviceAvailable(II) {
        return II === pI.Mouse || II === pI.Touch
      }
      dispose() {
        this._nativeInput.dispose()
      }
      _createDummyNativeInput() {
        return {
          pollInput: () => 0,
          isDeviceAvailable: () => !1,
          dispose: () => {}
        }
      }
    }
    const iI = Object.keys(vI).length / 2;
    class mI {
      constructor(II, RI, sI, QI) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = WI.j.IsSafari(), this._usingMacOs = (0, kI.i)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = II => {}, this._keyboardUpEvent = II => {}, this._keyboardBlurEvent = II => {}, this._pointerMoveEvent = II => {}, this._pointerDownEvent = II => {}, this._pointerUpEvent = II => {}, this._pointerCancelEvent = II => {}, this._pointerCancelTouch = II => {}, this._pointerLeaveEvent = II => {}, this._pointerWheelEvent = II => {}, this._pointerBlurEvent = II => {}, this._pointerMacOsChromeOutEvent = II => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, kI.i)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, kI.i)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = II => {}, this._gamepadDisconnectedEvent = II => {}, this._eventPrefix = WI.j.GetPointerPrefix(II), this._engine = II, this._onDeviceConnected = RI, this._onDeviceDisconnected = sI, this._onInputChanged = QI, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(II, RI, sI) {
        const QI = this._inputs[II][RI];
        if (!QI) throw `Unable to find device ${pI[II]}`;
        II >= pI.DualShock && II <= pI.DualSense && this._updateDevice(II, RI, sI);
        const TI = QI[sI];
        if (void 0 === TI) throw `Unable to find input ${sI} for device ${pI[II]} in slot ${RI}`;
        return sI === vI.Move && WI.j.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), TI
      }
      isDeviceAvailable(II) {
        return void 0 !== this._inputs[II]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const II = this?._engine.getInputElement();
        if (II && (!this._eventsAttached || this._elementToAttachTo !== II)) {
          if (this._disableEvents(), this._inputs)
            for (const II of this._inputs)
              if (II)
                for (const RI in II) {
                  const sI = II[+RI];
                  if (sI)
                    for (let II = 0; II < sI.length; II++) sI[II] = 0
                }
          this._elementToAttachTo = II, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const II = navigator.getGamepads();
          for (const RI of II) RI && this._addGamePad(RI)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(pI.Mouse, 0, 0, 0)
      }
      _addGamePad(II) {
        const RI = this._getGamepadDeviceType(II.id),
          sI = II.index;
        this._gamepads = this._gamepads || new Array(II.index + 1), this._registerDevice(RI, sI, II.buttons.length + II.axes.length), this._gamepads[sI] = RI
      }
      _addPointerDevice(II, RI, sI, WI) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(II, RI, iI);
        const QI = this._inputs[II][RI];
        QI[0] = sI, QI[1] = WI
      }
      _registerDevice(II, RI, sI) {
        if (void 0 === RI) throw `Unable to register device ${pI[II]} to undefined slot.`;
        if (this._inputs[II] || (this._inputs[II] = {}), !this._inputs[II][RI]) {
          const WI = new Array(sI);
          WI.fill(0), this._inputs[II][RI] = WI, this._onDeviceConnected(II, RI)
        }
      }
      _unregisterDevice(II, RI) {
        this._inputs[II][RI] && (delete this._inputs[II][RI], this._onDeviceDisconnected(II, RI))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = II => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(pI.Keyboard, 0, 255));
          const RI = this._inputs[pI.Keyboard][0];
          if (RI) {
            RI[II.keyCode] = 1;
            const sI = II;
            sI.inputIndex = II.keyCode, this._usingMacOs && II.metaKey && "Meta" !== II.key && (this._metaKeys.includes(II.keyCode) || this._metaKeys.push(II.keyCode)), this._onInputChanged(pI.Keyboard, 0, sI)
          }
        }, this._keyboardUpEvent = II => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(pI.Keyboard, 0, 255));
          const RI = this._inputs[pI.Keyboard][0];
          if (RI) {
            RI[II.keyCode] = 0;
            const sI = II;
            if (sI.inputIndex = II.keyCode, this._usingMacOs && "Meta" === II.key && this._metaKeys.length > 0) {
              for (const II of this._metaKeys) {
                const sI = CI.CreateDeviceEvent(pI.Keyboard, 0, II, 0, this, this._elementToAttachTo);
                RI[II] = 0, this._onInputChanged(pI.Keyboard, 0, sI)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(pI.Keyboard, 0, sI)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const II = this._inputs[pI.Keyboard][0];
            for (let RI = 0; RI < II.length; RI++)
              if (0 !== II[RI]) {
                II[RI] = 0;
                const sI = CI.CreateDeviceEvent(pI.Keyboard, 0, RI, 0, this, this._elementToAttachTo);
                this._onInputChanged(pI.Keyboard, 0, sI)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, kI.i)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let WI = 0; WI < this._maxTouchPoints; WI++) this._activeTouchIds[WI] = -1;
        this._pointerMoveEvent = II => {
          const RI = this._getPointerType(II);
          let sI = RI === pI.Mouse ? 0 : this._activeTouchIds.indexOf(II.pointerId);
          if (RI === pI.Touch && -1 === sI) {
            if (0 === II.buttons) return;
            const QI = this._activeTouchIds.indexOf(-1);
            if (!(QI >= 0)) return void WI.j.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            sI = QI, this._activeTouchIds[QI] = II.pointerId, this._onDeviceConnected(RI, sI)
          }
          this._inputs[RI] || (this._inputs[RI] = {}), this._inputs[RI][sI] || this._addPointerDevice(RI, sI, II.clientX, II.clientY);
          const QI = this._inputs[RI][sI];
          if (QI) {
            const WI = II;
            WI.inputIndex = vI.Move, QI[vI.Horizontal] = II.clientX, QI[vI.Vertical] = II.clientY, RI === pI.Touch && 0 === QI[vI.LeftClick] && (QI[vI.LeftClick] = 1), void 0 === II.pointerId && (II.pointerId = this._mouseId), this._onInputChanged(RI, sI, WI), this._usingSafari || -1 === II.button || (WI.inputIndex = II.button + 2, QI[II.button + 2] = QI[II.button + 2] ? 0 : 1, this._onInputChanged(RI, sI, WI))
          }
        }, this._pointerDownEvent = II => {
          const RI = this._getPointerType(II);
          let sI = RI === pI.Mouse ? 0 : II.pointerId;
          if (RI === pI.Touch) {
            let RI = this._activeTouchIds.indexOf(II.pointerId);
            if (-1 === RI && (RI = this._activeTouchIds.indexOf(-1)), !(RI >= 0)) return void WI.j.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            sI = RI, this._activeTouchIds[RI] = II.pointerId
          }
          this._inputs[RI] || (this._inputs[RI] = {}), this._inputs[RI][sI] ? RI === pI.Touch && this._onDeviceConnected(RI, sI) : this._addPointerDevice(RI, sI, II.clientX, II.clientY);
          const QI = this._inputs[RI][sI];
          if (QI) {
            const WI = QI[vI.Horizontal],
              eI = QI[vI.Vertical];
            if (RI === pI.Mouse) {
              if (void 0 === II.pointerId && (II.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (TI) {}
            } else if (II.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(II.pointerId)
            } catch (TI) {}
            QI[vI.Horizontal] = II.clientX, QI[vI.Vertical] = II.clientY, QI[II.button + 2] = 1;
            const gI = II;
            gI.inputIndex = II.button + 2, this._onInputChanged(RI, sI, gI), WI === II.clientX && eI === II.clientY || (gI.inputIndex = vI.Move, this._onInputChanged(RI, sI, gI))
          }
        }, this._pointerUpEvent = II => {
          const RI = this._getPointerType(II),
            sI = RI === pI.Mouse ? 0 : this._activeTouchIds.indexOf(II.pointerId);
          if (RI === pI.Touch) {
            if (-1 === sI) return;
            this._activeTouchIds[sI] = -1
          }
          const WI = this._inputs[RI]?.[sI];
          let QI = II.button,
            TI = WI && 0 !== WI[QI + 2];
          if (!TI && this._isUsingFirefox && this._usingMacOs && WI && (QI = 2 === QI ? 0 : 2, TI = 0 !== WI[QI + 2]), TI) {
            const TI = WI[vI.Horizontal],
              eI = WI[vI.Vertical];
            WI[vI.Horizontal] = II.clientX, WI[vI.Vertical] = II.clientY, WI[QI + 2] = 0;
            const gI = II;
            void 0 === II.pointerId && (II.pointerId = this._mouseId), TI === II.clientX && eI === II.clientY || (gI.inputIndex = vI.Move, this._onInputChanged(RI, sI, gI)), gI.inputIndex = QI + 2, RI === pI.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : II.pointerId && this._elementToAttachTo.hasPointerCapture?.(II.pointerId) && this._elementToAttachTo.releasePointerCapture(II.pointerId), this._onInputChanged(RI, sI, gI), RI === pI.Touch && this._onDeviceDisconnected(RI, sI)
          }
        }, this._pointerCancelTouch = II => {
          const RI = this._activeTouchIds.indexOf(II);
          if (-1 === RI) return;
          this._elementToAttachTo.hasPointerCapture?.(II) && this._elementToAttachTo.releasePointerCapture(II), this._inputs[pI.Touch][RI][vI.LeftClick] = 0;
          const sI = CI.CreateDeviceEvent(pI.Touch, RI, vI.LeftClick, 0, this, this._elementToAttachTo, II);
          this._onInputChanged(pI.Touch, RI, sI), this._activeTouchIds[RI] = -1, this._onDeviceDisconnected(pI.Touch, RI)
        }, this._pointerCancelEvent = II => {
          if ("mouse" === II.pointerType) {
            const II = this._inputs[pI.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let RI = vI.LeftClick; RI <= vI.BrowserForward; RI++)
              if (1 === II[RI]) {
                II[RI] = 0;
                const sI = CI.CreateDeviceEvent(pI.Mouse, 0, RI, 0, this, this._elementToAttachTo);
                this._onInputChanged(pI.Mouse, 0, sI)
              }
          } else this._pointerCancelTouch(II.pointerId)
        }, this._pointerLeaveEvent = II => {
          "pen" === II.pointerType && this._pointerCancelTouch(II.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let II = !1;
        const RI = function() {};
        try {
          const sI = Object.defineProperty({}, "passive", {
            get: function() {
              II = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", RI, sI), this._elementToAttachTo.removeEventListener("test", RI, sI)
        } catch (sI) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(pI.Mouse)) {
            const II = this._inputs[pI.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let RI = vI.LeftClick; RI <= vI.BrowserForward; RI++)
              if (1 === II[RI]) {
                II[RI] = 0;
                const sI = CI.CreateDeviceEvent(pI.Mouse, 0, RI, 0, this, this._elementToAttachTo);
                this._onInputChanged(pI.Mouse, 0, sI)
              }
          }
          if (this.isDeviceAvailable(pI.Touch)) {
            const II = this._inputs[pI.Touch];
            for (let RI = 0; RI < this._activeTouchIds.length; RI++) {
              const sI = this._activeTouchIds[RI];
              if (this._elementToAttachTo.hasPointerCapture?.(sI) && this._elementToAttachTo.releasePointerCapture(sI), -1 !== sI && 1 === II[RI]?.[vI.LeftClick]) {
                II[RI][vI.LeftClick] = 0;
                const WI = CI.CreateDeviceEvent(pI.Touch, RI, vI.LeftClick, 0, this, this._elementToAttachTo, sI);
                this._onInputChanged(pI.Touch, RI, WI), this._activeTouchIds[RI] = -1, this._onDeviceDisconnected(pI.Touch, RI)
              }
            }
          }
        }, this._pointerWheelEvent = II => {
          const RI = pI.Mouse;
          this._inputs[RI] || (this._inputs[RI] = []), this._inputs[RI][0] || (this._pointerActive = !0, this._registerDevice(RI, 0, iI));
          const sI = this._inputs[RI][0];
          if (sI) {
            sI[vI.MouseWheelX] = II.deltaX || 0, sI[vI.MouseWheelY] = II.deltaY || II.wheelDelta || 0, sI[vI.MouseWheelZ] = II.deltaZ || 0;
            const WI = II;
            void 0 === II.pointerId && (II.pointerId = this._mouseId), 0 !== sI[vI.MouseWheelX] && (WI.inputIndex = vI.MouseWheelX, this._onInputChanged(RI, 0, WI)), 0 !== sI[vI.MouseWheelY] && (WI.inputIndex = vI.MouseWheelY, this._onInputChanged(RI, 0, WI)), 0 !== sI[vI.MouseWheelZ] && (WI.inputIndex = vI.MouseWheelZ, this._onInputChanged(RI, 0, WI))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = II => {
          II.buttons > 1 && this._pointerCancelEvent(II)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!II && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(pI.Mouse)) {
            const II = this._inputs[pI.Mouse][0];
            II[vI.MouseWheelX] = 0, II[vI.MouseWheelY] = 0, II[vI.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = II => {
          this._addGamePad(II.gamepad)
        }, this._gamepadDisconnectedEvent = II => {
          if (this._gamepads) {
            const RI = this._getGamepadDeviceType(II.gamepad.id),
              sI = II.gamepad.index;
            this._unregisterDevice(RI, sI), delete this._gamepads[sI]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(II, RI, sI) {
        const WI = navigator.getGamepads()[RI];
        if (WI && II === this._gamepads[RI]) {
          const QI = this._inputs[II][RI];
          sI >= WI.buttons.length ? QI[sI] = WI.axes[sI - WI.buttons.length].valueOf() : QI[sI] = WI.buttons[sI].value
        }
      }
      _getGamepadDeviceType(II) {
        return -1 !== II.indexOf("054c") ? -1 !== II.indexOf("0ce6") ? pI.DualSense : pI.DualShock : -1 !== II.indexOf("Xbox One") || -1 !== II.search("Xbox 360") || -1 !== II.search("xinput") || -1 !== II.indexOf("045e") && -1 === II.indexOf("Surface Dock") ? pI.Xbox : -1 !== II.indexOf("057e") ? pI.Switch : pI.Generic
      }
      _getPointerType(II) {
        let RI = pI.Mouse;
        return ("touch" === II.pointerType || "pen" === II.pointerType || II.touches) && (RI = pI.Touch), RI
      }
    }
    class VI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = RI, this.deviceSlot = sI, this.onInputChangedObservable = new eI.d, this._deviceInputSystem = II
      }
      getInput(II) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, II)
      }
    }
    class DI {
      constructor(II) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = II => {
          for (let RI = 0; RI < this._devices.length; RI++) {
            const sI = this._devices[RI];
            for (const WI in sI) {
              const sI = +WI;
              II._addDevice(new VI(this._deviceInputSystem, RI, sI))
            }
          }
          this._registeredManagers.push(II)
        }, this.unregisterManager = II => {
          const RI = this._registeredManagers.indexOf(II);
          RI > -1 && this._registeredManagers.splice(RI, 1)
        };
        const RI = Object.keys(pI).length / 2;
        this._devices = new Array(RI);
        const sI = (II, RI) => {
            this._devices[II] || (this._devices[II] = new Array), this._devices[II][RI] || (this._devices[II][RI] = RI);
            for (const sI of this._registeredManagers) {
              const WI = new VI(this._deviceInputSystem, II, RI);
              sI._addDevice(WI)
            }
          },
          WI = (II, RI) => {
            this._devices[II]?.[RI] && delete this._devices[II][RI];
            for (const sI of this._registeredManagers) sI._removeDevice(II, RI)
          },
          QI = (II, RI, sI) => {
            if (sI)
              for (const WI of this._registeredManagers) WI._onInputChanged(II, RI, sI)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new FI(sI, WI, QI) : this._deviceInputSystem = new mI(II, sI, WI, QI)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class BI {
      getDeviceSource(II, RI) {
        if (void 0 === RI) {
          if (void 0 === this._firstDevice[II]) return null;
          RI = this._firstDevice[II]
        }
        return this._devices[II] && void 0 !== this._devices[II][RI] ? this._devices[II][RI] : null
      }
      getDeviceSources(II) {
        return this._devices[II] ? this._devices[II].filter((II => !!II)) : []
      }
      constructor(II) {
        const RI = Object.keys(pI).length / 2;
        this._devices = new Array(RI), this._firstDevice = new Array(RI), this._engine = II, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new DI(II)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new eI.d((II => {
          for (const RI of this._devices)
            if (RI)
              for (const sI of RI) sI && this.onDeviceConnectedObservable.notifyObserver(II, sI)
        })), this.onDeviceDisconnectedObservable = new eI.d, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = II.aU.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.aU.remove(this._onDisposeObserver)
      }
      _addDevice(II) {
        this._devices[II.deviceType] || (this._devices[II.deviceType] = []), this._devices[II.deviceType][II.deviceSlot] || (this._devices[II.deviceType][II.deviceSlot] = II, this._updateFirstDevices(II.deviceType)), this.onDeviceConnectedObservable.notifyObservers(II)
      }
      _removeDevice(II, RI) {
        const sI = this._devices[II]?.[RI];
        this.onDeviceDisconnectedObservable.notifyObservers(sI), this._devices[II]?.[RI] && delete this._devices[II][RI], this._updateFirstDevices(II)
      }
      _onInputChanged(II, RI, sI) {
        this._devices[II]?.[RI]?.onInputChangedObservable.notifyObservers(sI)
      }
      _updateFirstDevices(II) {
        switch (II) {
          case pI.Keyboard:
          case pI.Mouse:
            this._firstDevice[II] = 0;
            break;
          case pI.Touch:
          case pI.DualSense:
          case pI.DualShock:
          case pI.Xbox:
          case pI.Switch:
          case pI.Generic: {
            delete this._firstDevice[II];
            const RI = this._devices[II];
            if (RI)
              for (let sI = 0; sI < RI.length; sI++)
                if (RI[sI]) {
                  this._firstDevice[II] = sI;
                  break
                } break
          }
        }
      }
    }
    var tI = sI(43828);
    class fI {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get VO() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(II) {
        this._singleClick = II
      }
      set VO(II) {
        this._doubleClick = II
      }
      set hasSwiped(II) {
        this._hasSwiped = II
      }
      set ignore(II) {
        this._ignore = II
      }
    }
    class YI {
      constructor(II) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new lI.j(0, 0), this._previousStartingPointerPosition = new lI.j(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = II || bI.e.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(II) {
        return this._meshUnderPointerId[II] || null
      }
      get unTranslatedPointer() {
        return new lI.j(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(II) {
        this._pointerX = II
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(II) {
        this._pointerY = II
      }
      _updatePointerPosition(II) {
        const RI = this._scene.iJ().getInputElementClientRect();
        RI && (this._pointerX = II.clientX - RI.left, this._pointerY = II.clientY - RI.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(II, RI) {
        const sI = this._scene,
          WI = sI.iJ(),
          QI = WI.getInputElement();
        QI && (QI.tabIndex = WI.canvasTabIndex, sI.doNotHandleCursors || (QI.style.cursor = sI.defaultCursor)), this._setCursorAndPointerOverMesh(II, RI, sI);
        for (const gI of sI._pointerMoveStage) {
          II = II || this._pickMove(RI);
          const sI = !!II?.pickedMesh;
          II = gI.action(this._unTranslatedPointerX, this._unTranslatedPointerY, II, sI, QI)
        }
        const TI = RI.inputIndex >= vI.MouseWheelX && RI.inputIndex <= vI.MouseWheelZ ? SI.b.POINTERWHEEL : SI.b.POINTERMOVE;
        let eI;
        sI.onPointerMove && (II = II || this._pickMove(RI), sI.onPointerMove(RI, II, TI)), II ? (eI = new SI.d(TI, RI, II), this._setRayOnPointerInfo(II, RI)) : (eI = new SI.d(TI, RI, null, this), this._movePointerInfo = eI), sI.onPointerObservable.hasObservers() && sI.onPointerObservable.notifyObservers(eI, TI)
      }
      _setRayOnPointerInfo(II, RI) {
        const sI = this._scene;
        II && tI.d._IsPickingAvailable && (II.ray || (II.ray = sI.createPickingRay(RI.offsetX, RI.offsetY, lI.c.Identity(), sI.activeCamera)))
      }
      _addCameraPointerObserver(II, RI) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(II, RI)
      }
      _removeCameraPointerObserver(II) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(II)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(II, RI, sI) {
        const WI = this._scene,
          QI = new SI.c(sI, RI, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return II && (QI.originalPickingInfo = II, QI.ray = II.ray, "xr-near" === RI.pointerType && II.originMesh && (QI.nearInteractionPickingInfo = II)), WI.onPrePointerObservable.notifyObservers(QI, sI), !!QI.skipOnPointerObservable
      }
      _pickMove(II) {
        const RI = this._scene,
          sI = RI.qz(this._unTranslatedPointerX, this._unTranslatedPointerY, RI.pointerMovePredicate, RI.pointerMoveFastCheck, RI.cameraToUseForPointers, RI.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(sI, II, RI), sI
      }
      _updateMeshUnderPointer() {
        const II = this._scene;
        if (!II.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || II.skipPointerMovePicking || !II.cameraToUseForPointers && !II.activeCamera) return;
        this._ensurePointerMovePredicate();
        const RI = this._pointerX,
          sI = this._pointerY,
          WI = this._unTranslatedPointerX,
          QI = this._unTranslatedPointerY;
        for (const TI of this._latestPointerMoveEvents.values()) this._pointerX = TI.pointerX, this._pointerY = TI.pointerY, this._unTranslatedPointerX = TI.unTranslatedPointerX, this._unTranslatedPointerY = TI.unTranslatedPointerY, this._pickMove(TI.event);
        this._pointerX = RI, this._pointerY = sI, this._unTranslatedPointerX = WI, this._unTranslatedPointerY = QI
      }
      _ensurePointerMovePredicate() {
        const II = this._scene;
        II.pointerMovePredicate || (II.pointerMovePredicate = RI => (RI._isPointerMovePickable ?? RI.uq) && RI.isVisible && RI.isReady() && RI.isEnabled() && (RI.enablePointerMoveEvents || II.constantlyUpdateMeshUnderPointer || null !== RI._getActionManagerForTrigger()) && (!II.cameraToUseForPointers || 0 !== (II.cameraToUseForPointers.layerMask & RI.layerMask)))
      }
      _setCursorAndPointerOverMesh(II, RI, sI) {
        const WI = sI.iJ().getInputElement();
        if (II?.pickedMesh) {
          if (this.setPointerOverMesh(II.pickedMesh, RI.pointerId, II, RI), !sI.doNotHandleCursors && WI && this._pointerOverMesh) {
            const II = this._pointerOverMesh._getActionManagerForTrigger();
            II && II.hasPointerTriggers && (WI.style.cursor = II.hoverCursor || sI.hoverCursor)
          }
        } else this.setPointerOverMesh(null, RI.pointerId, II, RI)
      }
      simulatePointerMove(II, RI) {
        const sI = new PointerEvent("pointermove", RI);
        sI.inputIndex = vI.Move, this._checkPrePointerObservable(II, sI, SI.b.POINTERMOVE) || this._processPointerMove(II, sI)
      }
      simulatePointerDown(II, RI) {
        const sI = new PointerEvent("pointerdown", RI);
        sI.inputIndex = sI.button + 2, this._checkPrePointerObservable(II, sI, SI.b.POINTERDOWN) || this._processPointerDown(II, sI)
      }
      _processPointerDown(II, RI) {
        const sI = this._scene;
        if (II?.pickedMesh) {
          this._pickedDownMesh = II.pickedMesh;
          const WI = II.pickedMesh._getActionManagerForTrigger();
          if (WI) {
            if (WI.hasPickTriggers) switch (WI.processTrigger(5, new JI(II.pickedMesh, sI.pointerX, sI.pointerY, II.pickedMesh, RI, II)), RI.button) {
              case 0:
                WI.processTrigger(2, new JI(II.pickedMesh, sI.pointerX, sI.pointerY, II.pickedMesh, RI, II));
                break;
              case 1:
                WI.processTrigger(4, new JI(II.pickedMesh, sI.pointerX, sI.pointerY, II.pickedMesh, RI, II));
                break;
              case 2:
                WI.processTrigger(3, new JI(II.pickedMesh, sI.pointerX, sI.pointerY, II.pickedMesh, RI, II))
            }
            WI.hasSpecificTrigger(8) && window.setTimeout((() => {
              const II = sI.qz(this._unTranslatedPointerX, this._unTranslatedPointerY, (II => II.uq && II.isVisible && II.isReady() && II.actionManager && II.actionManager.hasSpecificTrigger(8) && II === this._pickedDownMesh), !1, sI.cameraToUseForPointers);
              II?.pickedMesh && WI && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > YI.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, WI.processTrigger(8, JI.CreateNew(II.pickedMesh, RI)))
            }), YI.LongPressDelay)
          }
        } else
          for (const TI of sI._pointerDownStage) II = TI.action(this._unTranslatedPointerX, this._unTranslatedPointerY, II, RI, !1);
        let WI;
        const QI = SI.b.POINTERDOWN;
        II ? (sI.onPointerDown && sI.onPointerDown(RI, II, QI), WI = new SI.d(QI, RI, II), this._setRayOnPointerInfo(II, RI)) : WI = new SI.d(QI, RI, null, this), sI.onPointerObservable.hasObservers() && sI.onPointerObservable.notifyObservers(WI, QI)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(II, RI, sI) {
        const WI = new PointerEvent("pointerup", RI);
        WI.inputIndex = vI.Move;
        const QI = new fI;
        sI ? QI.VO = !0 : QI.singleClick = !0, this._checkPrePointerObservable(II, WI, SI.b.POINTERUP) || this._processPointerUp(II, WI, QI)
      }
      _processPointerUp(II, RI, sI) {
        const WI = this._scene;
        if (II?.pickedMesh) {
          if (this._pickedUpMesh = II.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (WI.onPointerPick && WI.onPointerPick(RI, II), sI.singleClick && !sI.ignore && WI.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const sI = SI.b.POINTERPICK,
              QI = new SI.d(sI, RI, II);
            this._setRayOnPointerInfo(II, RI), WI.onPointerObservable.notifyObservers(QI, sI)
          }
          const QI = II.pickedMesh._getActionManagerForTrigger();
          if (QI && !sI.ignore) {
            QI.processTrigger(7, JI.CreateNew(II.pickedMesh, RI, II)), !sI.hasSwiped && sI.singleClick && QI.processTrigger(1, JI.CreateNew(II.pickedMesh, RI, II));
            const WI = II.pickedMesh._getActionManagerForTrigger(6);
            sI.VO && WI && WI.processTrigger(6, JI.CreateNew(II.pickedMesh, RI, II))
          }
        } else if (!sI.ignore)
          for (const QI of WI._pointerUpStage) II = QI.action(this._unTranslatedPointerX, this._unTranslatedPointerY, II, RI, sI.VO);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const II = this._pickedDownMesh._getActionManagerForTrigger(16);
          II && II.processTrigger(16, JI.CreateNew(this._pickedDownMesh, RI))
        }
        if (!sI.ignore) {
          const QI = new SI.d(SI.b.POINTERUP, RI, II);
          if (this._setRayOnPointerInfo(II, RI), WI.onPointerObservable.notifyObservers(QI, SI.b.POINTERUP), WI.onPointerUp && WI.onPointerUp(RI, II, SI.b.POINTERUP), !sI.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let QI = 0;
            if (sI.singleClick ? QI = SI.b.POINTERTAP : sI.VO && (QI = SI.b.POINTERDOUBLETAP), QI) {
              const sI = new SI.d(QI, RI, II);
              WI.onPointerObservable.hasObservers() && WI.onPointerObservable.hasSpecificMask(QI) && WI.onPointerObservable.notifyObservers(sI, QI)
            }
          }
        }
      }
      isPointerCaptured() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[II]
      }
      attachControl() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const QI = this._scene,
          TI = QI.iJ();
        WI || (WI = TI.getInputElement()), this._alreadyAttached && this.detachControl(), WI && (this._alreadyAttachedTo = WI), this._deviceSourceManager = new BI(TI), this._initActionManager = II => {
          if (!this._meshPickProceed) {
            const RI = QI.skipPointerUpPicking || 0 === QI._registeredActions && !this._checkForPicking() && !QI.onPointerUp ? null : QI.qz(this._unTranslatedPointerX, this._unTranslatedPointerY, QI.pointerUpPredicate, QI.pointerUpFastCheck, QI.cameraToUseForPointers, QI.pointerUpTrianglePredicate);
            this._currentPickResult = RI, RI && (II = RI.hit && RI.pickedMesh ? RI.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return II
        }, this._delayedSimpleClick = (II, RI, sI) => {
          if ((Date.now() - this._previousStartingPointerTime > YI.DoubleClickDelay && !this._doubleClickOccured || II !== this._previousButtonPressed) && (this._doubleClickOccured = !1, RI.singleClick = !0, RI.ignore = !1, this._delayedClicks[II])) {
            const RI = this._delayedClicks[II].evt,
              sI = SI.b.POINTERTAP,
              WI = new SI.d(sI, RI, this._currentPickResult);
            QI.onPointerObservable.hasObservers() && QI.onPointerObservable.hasSpecificMask(sI) && QI.onPointerObservable.notifyObservers(WI, sI), this._delayedClicks[II] = null
          }
        }, this._initClickEvent = (II, RI, sI, WI) => {
          const QI = new fI;
          this._currentPickResult = null;
          let TI = null,
            eI = II.hasSpecificMask(SI.b.POINTERPICK) || RI.hasSpecificMask(SI.b.POINTERPICK) || II.hasSpecificMask(SI.b.POINTERTAP) || RI.hasSpecificMask(SI.b.POINTERTAP) || II.hasSpecificMask(SI.b.POINTERDOUBLETAP) || RI.hasSpecificMask(SI.b.POINTERDOUBLETAP);
          !eI && HI && (TI = this._initActionManager(TI, QI), TI && (eI = TI.hasPickTriggers));
          let gI = !1;
          if (eI = eI && !this._isMultiTouchGesture, eI) {
            const eI = sI.button;
            if (QI.hasSwiped = this._isPointerSwiping(), !QI.hasSwiped) {
              let MI = !YI.ExclusiveDoubleClickMode;
              if (MI || (MI = !II.hasSpecificMask(SI.b.POINTERDOUBLETAP) && !RI.hasSpecificMask(SI.b.POINTERDOUBLETAP), MI && !HI.HasSpecificTrigger(6) && (TI = this._initActionManager(TI, QI), TI && (MI = !TI.hasSpecificTrigger(6)))), MI)(Date.now() - this._previousStartingPointerTime > YI.DoubleClickDelay || eI !== this._previousButtonPressed) && (QI.singleClick = !0, WI(QI, this._currentPickResult), gI = !0);
              else {
                const II = {
                  evt: sI,
                  clickInfo: QI,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, eI, QI, WI), YI.DoubleClickDelay)
                };
                this._delayedClicks[eI] = II
              }
              let OI = II.hasSpecificMask(SI.b.POINTERDOUBLETAP) || RI.hasSpecificMask(SI.b.POINTERDOUBLETAP);
              !OI && HI.HasSpecificTrigger(6) && (TI = this._initActionManager(TI, QI), TI && (OI = TI.hasSpecificTrigger(6))), OI && (eI === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < YI.DoubleClickDelay && !this._doubleClickOccured ? (QI.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = eI, YI.ExclusiveDoubleClickMode ? (this._delayedClicks[eI] && (clearTimeout(this._delayedClicks[eI]?.timeoutId), this._delayedClicks[eI] = null), WI(QI, this._previousPickResult)) : WI(QI, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, QI.VO = !0, QI.ignore = !1, YI.ExclusiveDoubleClickMode && this._delayedClicks[eI] && (clearTimeout(this._delayedClicks[eI]?.timeoutId), this._delayedClicks[eI] = null), WI(QI, this._currentPickResult)), gI = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = eI))
            }
          }
          gI || WI(QI, this._currentPickResult)
        }, this._onPointerMove = II => {
          if (this._updatePointerPosition(II), this._latestPointerMoveEvents.set(II.pointerId, {
              event: II,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > YI.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > YI.DragMovementThreshold), TI.isPointerLock && TI._verifyPointerLock(), this._checkPrePointerObservable(null, II, II.inputIndex >= vI.MouseWheelX && II.inputIndex <= vI.MouseWheelZ ? SI.b.POINTERWHEEL : SI.b.POINTERMOVE)) return;
          if (!QI.cameraToUseForPointers && !QI.activeCamera) return;
          if (QI.skipPointerMovePicking) return void this._processPointerMove(new zI.c, II);
          this._ensurePointerMovePredicate();
          const RI = QI._registeredActions > 0 || QI.constantlyUpdateMeshUnderPointer ? this._pickMove(II) : null;
          this._processPointerMove(RI, II)
        }, this._onPointerDown = II => {
          const RI = this._activePointerIds.indexOf(-1);
          if (-1 === RI ? this._activePointerIds.push(II.pointerId) : this._activePointerIds[RI] = II.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, YI.ExclusiveDoubleClickMode)
            for (let WI = 0; WI < this._delayedClicks.length; WI++)
              if (this._delayedClicks[WI])
                if (II.button === WI) clearTimeout(this._delayedClicks[WI]?.timeoutId);
                else {
                  const II = this._delayedClicks[WI].clickInfo;
                  this._doubleClickOccured = !1, II.singleClick = !0, II.ignore = !1;
                  const RI = this._delayedClicks[WI].evt,
                    sI = SI.b.POINTERTAP,
                    TI = new SI.d(sI, RI, this._currentPickResult);
                  QI.onPointerObservable.hasObservers() && QI.onPointerObservable.hasSpecificMask(sI) && QI.onPointerObservable.notifyObservers(TI, sI), this._delayedClicks[WI] = null
                } if (this._updatePointerPosition(II), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = II.button), QI.preventDefaultOnPointerDown && WI && (II.preventDefault(), WI.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, II, SI.b.POINTERDOWN)) return;
          if (!QI.cameraToUseForPointers && !QI.activeCamera) return;
          let sI;
          this._pointerCaptures[II.pointerId] = !0, QI.pointerDownPredicate || (QI.pointerDownPredicate = II => II.uq && II.isVisible && II.isReady() && II.isEnabled() && (!QI.cameraToUseForPointers || 0 !== (QI.cameraToUseForPointers.layerMask & II.layerMask))), this._pickedDownMesh = null, sI = QI.skipPointerDownPicking || 0 === QI._registeredActions && !this._checkForPicking() && !QI.onPointerDown ? new zI.c : QI.qz(this._unTranslatedPointerX, this._unTranslatedPointerY, QI.pointerDownPredicate, QI.pointerDownFastCheck, QI.cameraToUseForPointers, QI.pointerDownTrianglePredicate), this._processPointerDown(sI, II)
        }, this._onPointerUp = II => {
          const RI = this._activePointerIds.indexOf(II.pointerId); - 1 !== RI && (this._activePointerIds[RI] = -1, this._activePointerIdsCount--, "touch" === II.pointerType && this._latestPointerMoveEvents.delete(II.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(II), QI.preventDefaultOnPointerUp && WI && (II.preventDefault(), WI.focus()), this._initClickEvent(QI.onPrePointerObservable, QI.onPointerObservable, II, ((RI, sI) => {
            if (QI.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !RI.ignore)) {
              if (this._checkPrePointerObservable(null, II, SI.b.POINTERUP)) return this._swipeButtonPressed === II.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === II.buttons && (this._pointerCaptures[II.pointerId] = !1));
              RI.hasSwiped || (RI.singleClick && QI.onPrePointerObservable.hasSpecificMask(SI.b.POINTERTAP) && this._checkPrePointerObservable(null, II, SI.b.POINTERTAP) && (this._skipPointerTap = !0), RI.VO && QI.onPrePointerObservable.hasSpecificMask(SI.b.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, II, SI.b.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[II.pointerId] ? (0 === II.buttons && (this._pointerCaptures[II.pointerId] = !1), (QI.cameraToUseForPointers || QI.activeCamera) && (QI.pointerUpPredicate || (QI.pointerUpPredicate = II => II.uq && II.isVisible && II.isReady() && II.isEnabled() && (!QI.cameraToUseForPointers || 0 !== (QI.cameraToUseForPointers.layerMask & II.layerMask))), !this._meshPickProceed && (HI && HI.HasTriggers || this._checkForPicking() || QI.onPointerUp) && this._initActionManager(null, RI), sI || (sI = this._currentPickResult), this._processPointerUp(sI, II, RI), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === II.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === II.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = II => {
          const RI = ZI.c.KEYDOWN;
          if (QI.onPreKeyboardObservable.hasObservers()) {
            const sI = new ZI.g(RI, II);
            if (QI.onPreKeyboardObservable.notifyObservers(sI, RI), sI.skipOnKeyboardObservable) return
          }
          if (QI.onKeyboardObservable.hasObservers()) {
            const sI = new ZI.k(RI, II);
            QI.onKeyboardObservable.notifyObservers(sI, RI)
          }
          QI.actionManager && QI.actionManager.processTrigger(14, JI.CreateNewFromScene(QI, II))
        }, this._onKeyUp = II => {
          const RI = ZI.c.KEYUP;
          if (QI.onPreKeyboardObservable.hasObservers()) {
            const sI = new ZI.g(RI, II);
            if (QI.onPreKeyboardObservable.notifyObservers(sI, RI), sI.skipOnKeyboardObservable) return
          }
          if (QI.onKeyboardObservable.hasObservers()) {
            const sI = new ZI.k(RI, II);
            QI.onKeyboardObservable.notifyObservers(sI, RI)
          }
          QI.actionManager && QI.actionManager.processTrigger(15, JI.CreateNewFromScene(QI, II))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((WI => {
          WI.deviceType === pI.Mouse ? WI.onInputChangedObservable.add((QI => {
            this._originMouseEvent = QI, QI.inputIndex === vI.LeftClick || QI.inputIndex === vI.MiddleClick || QI.inputIndex === vI.RightClick || QI.inputIndex === vI.BrowserBack || QI.inputIndex === vI.BrowserForward ? RI && 1 === WI.getInput(QI.inputIndex) ? this._onPointerDown(QI) : II && 0 === WI.getInput(QI.inputIndex) && this._onPointerUp(QI) : sI && (QI.inputIndex === vI.Move ? this._onPointerMove(QI) : QI.inputIndex !== vI.MouseWheelX && QI.inputIndex !== vI.MouseWheelY && QI.inputIndex !== vI.MouseWheelZ || this._onPointerMove(QI))
          })) : WI.deviceType === pI.Touch ? WI.onInputChangedObservable.add((QI => {
            QI.inputIndex === vI.LeftClick && (RI && 1 === WI.getInput(QI.inputIndex) ? (this._onPointerDown(QI), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : II && 0 === WI.getInput(QI.inputIndex) && (this._onPointerUp(QI), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), sI && QI.inputIndex === vI.Move && this._onPointerMove(QI)
          })) : WI.deviceType === pI.Keyboard && WI.onInputChangedObservable.add((II => {
            "keydown" === II.type ? this._onKeyDown(II) : "keyup" === II.type && this._onKeyUp(II)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[RI] === II && (!II || !II._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const QI = this._meshUnderPointerId[RI];
        let TI;
        QI && (TI = QI._getActionManagerForTrigger(10), TI && TI.processTrigger(10, new JI(QI, this._pointerX, this._pointerY, II, WI, {
          pointerId: RI
        }))), II ? (this._meshUnderPointerId[RI] = II, this._pointerOverMesh = II, TI = II._getActionManagerForTrigger(9), TI && TI.processTrigger(9, new JI(II, this._pointerX, this._pointerY, II, WI, {
          pointerId: RI,
          pickResult: sI
        }))) : (delete this._meshUnderPointerId[RI], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: II,
          pointerId: RI
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(II) {
        this._pointerOverMesh === II && (this._pointerOverMesh = null), this._pickedDownMesh === II && (this._pickedDownMesh = null), this._pickedUpMesh === II && (this._pickedUpMesh = null);
        for (const RI in this._meshUnderPointerId) this._meshUnderPointerId[RI] === II && delete this._meshUnderPointerId[RI]
      }
    }
    YI.DragMovementThreshold = 10, YI.LongPressDelay = 500, YI.DoubleClickDelay = 300, YI.ExclusiveDoubleClickMode = !1;
    var UI = sI(43569),
      GI = sI(40354),
      uI = sI(40930);
    class NI {
      static get UniqueId() {
        const II = this._UniqueIdCounter;
        return this._UniqueIdCounter++, II
      }
    }
    NI._UniqueIdCounter = 1;
    var aI = sI(43673),
      oI = sI(43833),
      PI = sI(40251);
    class yI {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var hI, IR, RR, sR, WR, QR, TR, eR, gR, MR, OR, lR, AR, cR, zR, JR, qR, XR, wR, ER, kR, bR, xR, SR, HR, pR, vR, KR, rR, dR, jR, nR, ZR, LR, CR, FR, iR, mR, VR, DR, BR, tR, fR, YR, UR, GR, uR, NR, aR, oR, PR, yR, hR, Is = sI(41907),
      Rs = sI(40277);
    const ss = new lI.r,
      Ws = new lI.r;
    var Qs;
    ! function(II) {
      II[II.BackwardCompatible = 0] = "BackwardCompatible", II[II.Intermediate = 1] = "Intermediate", II[II.Aggressive = 2] = "Aggressive"
    }(Qs || (Qs = {}));
    class Ts {
      static DefaultMaterialFactory(II) {
        throw (0, xI.l)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, xI.l)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(II) {
        II !== this._clearColor && (this._clearColor = II, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(II) {
        if (II !== this._performancePriority) {
          switch (this._performancePriority = II, II) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(II)
        }
      }
      set forceWireframe(II) {
        this._forceWireframe !== II && (this._forceWireframe = II, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(II) {
        this._skipFrustumClipping !== II && (this._skipFrustumClipping = II)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(II) {
        this._forcePointsCloud !== II && (this._forcePointsCloud = II, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(II) {
        this._environmentTexture !== II && (this._environmentTexture = II, this.onEnvironmentTextureChangedObservable.notifyObservers(II), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let II = [];
        II = II.concat(this.meshes), II = II.concat(this.lights), II = II.concat(this.cameras), II = II.concat(this.transformNodes);
        for (const RI of this.skeletons) II = II.concat(RI.bones);
        return II
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(II) {
        this._animationPropertiesOverride = II
      }
      set onDispose(II) {
        this._onDisposeObserver && this.aU.remove(this._onDisposeObserver), this._onDisposeObserver = this.aU.add(II)
      }
      set beforeRender(II) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), II && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(II))
      }
      set afterRender(II) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), II && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(II))
      }
      set beforeCameraRender(II) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(II)
      }
      set afterCameraRender(II) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(II)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(II) {
        this._pointerPickingConfiguration.pointerDownPredicate = II
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(II) {
        this._pointerPickingConfiguration.pointerUpPredicate = II
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(II) {
        this._pointerPickingConfiguration.pointerMovePredicate = II
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(II) {
        this._pointerPickingConfiguration.pointerDownFastCheck = II
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(II) {
        this._pointerPickingConfiguration.pointerUpFastCheck = II
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(II) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = II
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(II) {
        this._pointerPickingConfiguration.skipPointerMovePicking = II
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(II) {
        this._pointerPickingConfiguration.skipPointerDownPicking = II
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(II) {
        this._pointerPickingConfiguration.skipPointerUpPicking = II
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return YI.DragMovementThreshold
      }
      static set DragMovementThreshold(II) {
        YI.DragMovementThreshold = II
      }
      static get LongPressDelay() {
        return YI.LongPressDelay
      }
      static set LongPressDelay(II) {
        YI.LongPressDelay = II
      }
      static get DoubleClickDelay() {
        return YI.DoubleClickDelay
      }
      static set DoubleClickDelay(II) {
        YI.DoubleClickDelay = II
      }
      static get ExclusiveDoubleClickMode() {
        return YI.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(II) {
        YI.ExclusiveDoubleClickMode = II
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? lI.n.ZeroReadOnly
      }
      bindEyePosition(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const WI = this._eyePosition,
          QI = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          TI = this.floatingOriginOffset,
          eI = ss.set(WI.x, WI.y, WI.z, QI ? -1 : 1),
          gI = eI.subtractFromFloatsToRef(TI.x, TI.y, TI.z, 0, Ws);
        return II && (sI ? II.setFloat3(RI, gI.x, gI.y, gI.z) : II.setVector4(RI, gI)), eI
      }
      finalizeSceneUbo() {
        const II = this.getSceneUniformBuffer(),
          RI = this.bindEyePosition(null),
          sI = this.floatingOriginOffset;
        return II.updateFloat4("vEyePosition", RI.x - sI.x, RI.y - sI.y, RI.z - sI.z, RI.w), II.update(), II
      }
      set useRightHandedSystem(II) {
        this._useRightHandedSystem !== II && (this._useRightHandedSystem = II, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(II) {
        this._currentStepId = II
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(II) {
        this._fogEnabled !== II && (this._fogEnabled = II, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(II) {
        this._fogMode !== II && (this._fogMode = II, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(II) {
        this._shadowsEnabled !== II && (this._shadowsEnabled = II, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(II) {
        this._lightsEnabled !== II && (this._lightsEnabled = II, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(II) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), II && (this._unObserveActiveCameras = (0, PI.h)(II, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = II
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(II) {
        II !== this._activeCamera && (this._activeCamera = II, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return Ts.DefaultMaterialFactory !== Ts._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = Ts.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(II) {
        this._defaultMaterial = II
      }
      set texturesEnabled(II) {
        this._texturesEnabled !== II && (this._texturesEnabled = II, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(II) {
        if (this._frameGraph) return this._frameGraph = II, void(II || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = II, II && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(II) {
        this._skeletonsEnabled !== II && (this._skeletonsEnabled = II, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = Ts.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const II of this._transientComponents) II.register();
          this._transientComponents.length = 0
        }
      }
      fTI(II) {
        this._components.push(II), this._transientComponents.push(II);
        const RI = II;
        RI.addFromContainer && RI.serialize && this._serializableComponents.push(RI)
      }
      _getComponent(II) {
        for (const RI of this._components)
          if (RI.name === II) return RI;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(II, RI) {
        this._inputManager = new YI(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new GI.f(.2, .2, .3, 1), this.onClearColorChangedObservable = new eI.d, this.ambientColor = new GI.e(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new eI.d, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.uZ = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.aU = new eI.d, this._onDisposeObserver = null, this.onBeforeRenderObservable = new eI.d, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new eI.d, this.onAfterRenderCameraObservable = new eI.d, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new eI.d, this.onAfterAnimationsObservable = new eI.d, this.onBeforeDrawPhaseObservable = new eI.d, this.onAfterDrawPhaseObservable = new eI.d, this.onReadyObservable = new eI.d, this.onBeforeCameraRenderObservable = new eI.d, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new eI.d, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new eI.d, this.onAfterActiveMeshesEvaluationObservable = new eI.d, this.onBeforeParticlesRenderingObservable = new eI.d, this.onAfterParticlesRenderingObservable = new eI.d, this.onDataLoadedObservable = new eI.d, this.onNewCameraAddedObservable = new eI.d, this.onCameraRemovedObservable = new eI.d, this.onNewLightAddedObservable = new eI.d, this.onLightRemovedObservable = new eI.d, this.onNewGeometryAddedObservable = new eI.d, this.onGeometryRemovedObservable = new eI.d, this.onNewTransformNodeAddedObservable = new eI.d, this.onTransformNodeRemovedObservable = new eI.d, this.onNewMeshAddedObservable = new eI.d, this.onMeshRemovedObservable = new eI.d, this.onNewSkeletonAddedObservable = new eI.d, this.onSkeletonRemovedObservable = new eI.d, this.onNewParticleSystemAddedObservable = new eI.d, this.onParticleSystemRemovedObservable = new eI.d, this.onNewAnimationGroupAddedObservable = new eI.d, this.onAnimationGroupRemovedObservable = new eI.d, this.onNewMaterialAddedObservable = new eI.d, this.onNewMultiMaterialAddedObservable = new eI.d, this.onMaterialRemovedObservable = new eI.d, this.onMultiMaterialRemovedObservable = new eI.d, this.onNewTextureAddedObservable = new eI.d, this.onTextureRemovedObservable = new eI.d, this.onNewFrameGraphAddedObservable = new eI.d, this.onFrameGraphRemovedObservable = new eI.d, this.onNewObjectRendererAddedObservable = new eI.d, this.onObjectRendererRemovedObservable = new eI.d, this.onNewPostProcessAddedObservable = new eI.d, this.onPostProcessRemovedObservable = new eI.d, this.onNewEffectLayerAddedObservable = new eI.d, this.onEffectLayerRemovedObservable = new eI.d, this.onBeforeRenderTargetsRenderObservable = new eI.d, this.onAfterRenderTargetsRenderObservable = new eI.d, this.onBeforeStepObservable = new eI.d, this.onAfterStepObservable = new eI.d, this.onActiveCameraChanged = new eI.d, this.onActiveCamerasChanged = new eI.d, this.onBeforeRenderingGroupObservable = new eI.d, this.onAfterRenderingGroupObservable = new eI.d, this.onMeshImportedObservable = new eI.d, this.onAnimationFileImportedObservable = new eI.d, this.onEnvironmentTextureChangedObservable = new eI.d, this.onMeshUnderPointerUpdatedObservable = new eI.d, this._registeredForLateAnimationBindings = new gI.d(256), this._pointerPickingConfiguration = new yI, this.onPrePointerObservable = new eI.d, this.onPointerObservable = new eI.d, this.onPreKeyboardObservable = new eI.d, this.onKeyboardObservable = new eI.d, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = Ts.FOGMODE_NONE, this.fogColor = new GI.e(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.n_ = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new lI.n(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new gI.d(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new UI.d, this._activeIndices = new UI.d, this._activeParticles = new UI.d, this._activeBones = new UI.d, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new gI.g(256), this._processedMaterials = new gI.g(256), this._renderTargets = new gI.d(256), this._materialsRenderTargets = new gI.d(256), this._activeParticleSystems = new gI.g(256), this._activeSkeletons = new gI.d(32), this._softwareSkinnedMeshes = new gI.d(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = lI.c.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = EI.i.Create(), this._beforeClearStage = EI.i.Create(), this._beforeRenderTargetClearStage = EI.i.Create(), this._gatherRenderTargetsStage = EI.i.Create(), this._gatherActiveCameraRenderTargetsStage = EI.i.Create(), this._isReadyForMeshStage = EI.i.Create(), this._beforeEvaluateActiveMeshStage = EI.i.Create(), this._evaluateSubMeshStage = EI.i.Create(), this._preActiveMeshStage = EI.i.Create(), this._cameraDrawRenderTargetStage = EI.i.Create(), this._beforeCameraDrawStage = EI.i.Create(), this._beforeRenderTargetDrawStage = EI.i.Create(), this._beforeRenderingGroupDrawStage = EI.i.Create(), this._beforeRenderingMeshStage = EI.i.Create(), this._afterRenderingMeshStage = EI.i.Create(), this._afterRenderingGroupDrawStage = EI.i.Create(), this._afterCameraDrawStage = EI.i.Create(), this._afterCameraPostProcessStage = EI.i.Create(), this._afterRenderTargetDrawStage = EI.i.Create(), this._afterRenderTargetPostProcessStage = EI.i.Create(), this._afterRenderStage = EI.i.Create(), this._pointerMoveStage = EI.i.Create(), this._pointerDownStage = EI.i.Create(), this._pointerUpStage = EI.i.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new eI.d, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const sI = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...RI
        };
        this.defaultCameraLayerMask = sI.defaultCameraLayerMask, this.defaultRenderableLayerMask = sI.defaultRenderableLayerMask, II = this._engine = II || bI.e.LastCreatedEngine, sI.virtual ? II._virtualScenes.push(this) : (bI.e._LastCreatedScene = this, II.scenes.push(this)), (II.getCreationOptions().useLargeWorldRendering || RI?.useFloatingOrigin) && ((0, XI.f)(), this._floatingOriginScene = this, XI.d.rU = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new wI.b(this), qI.e && (this.postProcessManager = new qI.e(this)), (0, kI.l)() && this.attachControl(), this._createUbo(), AI.e && (this._imageProcessingConfiguration = new AI.e), this.setDefaultCandidateProviders(), sI.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = sI.useMaterialMeshMap, this.useClonedMeshMap = sI.useClonedMeshMap, RI && RI.virtual || II.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(II) {
        return this._defaultSubMeshCandidates.data = II.HZ, this._defaultSubMeshCandidates.length = II.HZ.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = II => this._getDefaultSubMeshCandidates(II), this.getIntersectingSubMeshCandidates = (II, RI) => this._getDefaultSubMeshCandidates(II), this.getCollidingSubMeshCandidates = (II, RI) => this._getDefaultSubMeshCandidates(II)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(II) {
        this._inputManager.pointerX = II
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(II) {
        this._inputManager.pointerY = II
      }
      getCachedMaterial() {
        return this._cachedMaterial
      }
      getCachedEffect() {
        return this._cachedEffect
      }
      getCachedVisibility() {
        return this._cachedVisibility
      }
      isCachedMaterialInvalid(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== RI || this._cachedMaterial !== II || this._cachedVisibility !== sI
      }
      iJ() {
        return this._engine
      }
      getTotalVertices() {
        return this._totalVertices.current
      }
      get totalVerticesPerfCounter() {
        return this._totalVertices
      }
      getActiveIndices() {
        return this._activeIndices.current
      }
      get totalActiveIndicesPerfCounter() {
        return this._activeIndices
      }
      getActiveParticles() {
        return this._activeParticles.current
      }
      get activeParticlesPerfCounter() {
        return this._activeParticles
      }
      getActiveBones() {
        return this._activeBones.current
      }
      get activeBonesPerfCounter() {
        return this._activeBones
      }
      getActiveMeshes() {
        return this._activeMeshes
      }
      getAnimationRatio() {
        return void 0 !== this._animationRatio ? this._animationRatio : 1
      }
      getRenderId() {
        return this._renderId
      }
      getFrameId() {
        return this._frameId
      }
      incrementRenderId() {
        this._renderId++
      }
      _createUbo() {
        this.setSceneUniformBuffer(this.createSceneUniformBuffer())
      }
      simulatePointerMove(II, RI) {
        return this._inputManager.simulatePointerMove(II, RI), this
      }
      simulatePointerDown(II, RI) {
        return this._inputManager.simulatePointerDown(II, RI), this
      }
      simulatePointerUp(II, RI, sI) {
        return this._inputManager.simulatePointerUp(II, RI, sI), this
      }
      isPointerCaptured() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(II)
      }
      attachControl() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(II, RI, sI)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let II, RI = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const sI = this.iJ(),
          WI = sI.currentRenderPassId;
        sI.currentRenderPassId = this.activeCamera?.renderPassId ?? WI;
        let QI = !0;
        for (this._pendingData.length > 0 && (QI = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && QI && (QI = this.depthPeelingRenderer.isReady()), RI && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), II = 0; II < this.meshes.length; II++) {
          const WI = this.meshes[II];
          if (!WI.HZ || 0 === WI.HZ.length) continue;
          if (!WI.isReady(!0)) {
            QI = !1;
            continue
          }
          const TI = WI.hasThinInstances || "InstancedMesh" === WI.getClassName() || "InstancedLinesMesh" === WI.getClassName() || sI.getCaps().instancedArrays && WI.instances.length > 0;
          for (let II = 0, RI = this._isReadyForMeshStage; II < RI.length; II++) {
            RI[II].action(WI, TI) || (QI = !1)
          }
          if (!RI) continue;
          const eI = WI.material || this.defaultMaterial;
          if (eI)
            if (eI._storeEffectOnSubMeshes)
              for (const II of WI.HZ) {
                const RI = II.tJ();
                RI && RI.hasRenderTargetTextures && null != RI.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(RI) && (this._processedMaterials.push(RI), this._materialsRenderTargets.concatWithNoDuplicate(RI.getRenderTargetTextures()))
              } else eI.hasRenderTargetTextures && null != eI.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(eI) && (this._processedMaterials.push(eI), this._materialsRenderTargets.concatWithNoDuplicate(eI.getRenderTargetTextures()))
        }
        if (RI) {
          for (II = 0; II < this._materialsRenderTargets.length; ++II) {
            this._materialsRenderTargets.data[II].isReadyForRendering() || (QI = !1)
          }
          for (II = 0; II < this.customRenderTargets.length; ++II) {
            this.customRenderTargets[II].isReadyForRendering() || (QI = !1)
          }
        }
        for (II = 0; II < this.geometries.length; II++) {
          2 === this.geometries[II].delayLoadState && (QI = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const TI of this.activeCameras) TI.isReady(!0) || (QI = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (QI = !1));
        for (const TI of this.uZ) TI.isReady() || (QI = !1);
        if (this.proceduralTexturesEnabled)
          for (const TI of this.proceduralTextures) TI.isReady() || (QI = !1);
        if (this.layers)
          for (const TI of this.layers) TI.isReady() || (QI = !1);
        if (this.effectLayers)
          for (const TI of this.effectLayers) TI.isLayerReady() || (QI = !1);
        for (const TI of this._isReadyChecks) TI.isReady() || (QI = !1);
        return sI.areAllEffectsReady() || (QI = !1), sI.currentRenderPassId = WI, QI
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(II) {
        this.onBeforeRenderObservable.add(II)
      }
      unregisterBeforeRender(II) {
        this.onBeforeRenderObservable.removeCallback(II)
      }
      registerAfterRender(II) {
        this.onAfterRenderObservable.add(II)
      }
      unregisterAfterRender(II) {
        this.onAfterRenderObservable.removeCallback(II)
      }
      _executeOnceBeforeRender(II) {
        const RI = () => {
          II(), setTimeout((() => {
            this.unregisterBeforeRender(RI)
          }))
        };
        this.registerBeforeRender(RI)
      }
      executeOnceBeforeRender(II, RI) {
        void 0 !== RI ? setTimeout((() => {
          this._executeOnceBeforeRender(II)
        }), RI) : this._executeOnceBeforeRender(II)
      }
      addPendingData(II) {
        this._pendingData.push(II)
      }
      removePendingData(II) {
        const RI = this.isLoading,
          sI = this._pendingData.indexOf(II); - 1 !== sI && this._pendingData.splice(sI, 1), RI && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(II) {
        -1 === this._isReadyChecks.indexOf(II) && this._isReadyChecks.push(II)
      }
      removeIsReadyCheck(II) {
        const RI = this._isReadyChecks.indexOf(II); - 1 !== RI && this._isReadyChecks.splice(RI, 1)
      }
      executeWhenReady(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(II), null === this._executeWhenReadyTimeoutId && this._checkIsReady(RI)
      }
      async whenReadyAsync() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((RI => {
          this.executeWhenReady((() => {
            RI()
          }), II)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = TI.d.Now;
        else if (this.onReadyTimeoutDuration > 0 && TI.d.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(II)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(II)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = TI.d.Now
      }
      getViewMatrix() {
        return this._viewMatrix
      }
      getProjectionMatrix() {
        return this._projectionMatrix
      }
      getInverseProjectionMatrix() {
        return this._inverseProjectionMatrix
      }
      getTransformMatrix() {
        return this._transformMatrix
      }
      setTransformMatrix(II, RI, sI, WI) {
        this._multiviewSceneUboIsActive = !!(sI && WI && this._multiviewSceneUbo), this._viewUpdateFlag === II.updateFlag && this._projectionUpdateFlag === RI.updateFlag || (this._viewUpdateFlag = II.updateFlag, this._projectionUpdateFlag = RI.updateFlag, this._viewMatrix = II, this._projectionMatrix = RI, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new lI.c), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? uI.b.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = uI.b.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(sI, WI) : this._sceneUbo.useUbo && (this._sceneUbo.nsI("viewProjection", this._transformMatrix), this._sceneUbo.nsI("view", this._viewMatrix), this._sceneUbo.nsI("projection", this._projectionMatrix), this._sceneUbo.nsI("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(II, RI) {
        const sI = "boolean" === typeof RI ? RI : RI?.trackUBOsInFrame,
          WI = new cI.b(this._engine, void 0, !1, II ?? "Uq", void 0, sI);
        return WI.addUniform("viewProjection", 16), WI.addUniform("view", 16), WI.addUniform("projection", 16), WI.addUniform("vEyePosition", 4), WI.addUniform("inverseProjection", 16), WI
      }
      setSceneUniformBuffer(II) {
        this._sceneUbo = II, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : lI.n.ZeroReadOnly
      }
      getUniqueId() {
        return NI.UniqueId
      }
      MeI(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(II), II._resyncLightSources(), II.parent || II._addToSceneRootNodes(), QI.d.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(II)
          })), RI)) {
          const RI = II.getChildMeshes();
          for (const II of RI) this.MeI(II)
        }
      }
      lG(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const sI = this.meshes.indexOf(II);
        if (-1 !== sI && (this.meshes.splice(sI, 1), II.parent || II._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(II), this.onMeshRemovedObservable.notifyObservers(II), RI) {
          const RI = II.getChildMeshes();
          for (const II of RI) this.lG(II)
        }
        return sI
      }
      addTransformNode(II) {
        this._blockEntityCollection || II.rU() === this && -1 !== II._indexInSceneTransformNodesArray || (II._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(II), II.parent || II._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(II))
      }
      removeTransformNode(II) {
        const RI = II._indexInSceneTransformNodesArray;
        if (-1 !== RI) {
          if (RI !== this.transformNodes.length - 1) {
            const II = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[RI] = II, II._indexInSceneTransformNodesArray = RI
          }
          II._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), II.parent || II._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(II), RI
      }
      removeSkeleton(II) {
        const RI = this.skeletons.indexOf(II);
        return -1 !== RI && (this.skeletons.splice(RI, 1), this.onSkeletonRemovedObservable.notifyObservers(II), this._executeActiveContainerCleanup(this._activeSkeletons)), RI
      }
      removeMorphTargetManager(II) {
        const RI = this.morphTargetManagers.indexOf(II);
        return -1 !== RI && this.morphTargetManagers.splice(RI, 1), RI
      }
      removeLight(II) {
        const RI = this.lights.indexOf(II);
        if (-1 !== RI) {
          for (const RI of this.meshes) RI._removeLightSource(II, !1);
          this.lights.splice(RI, 1), this.sortLightsByPriority(), II.parent || II._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(II)
        }
        return RI
      }
      removeCamera(II) {
        const RI = this.cameras.indexOf(II);
        if (-1 !== RI && (this.cameras.splice(RI, 1), II.parent || II._removeFromSceneRootNodes()), this.activeCameras) {
          const RI = this.activeCameras.indexOf(II); - 1 !== RI && this.activeCameras.splice(RI, 1)
        }
        return this.activeCamera === II && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(II), RI
      }
      removeParticleSystem(II) {
        const RI = this.uZ.indexOf(II);
        return -1 !== RI && (this.uZ.splice(RI, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(II), RI
      }
      removeAnimation(II) {
        const RI = this.animations.indexOf(II);
        return -1 !== RI && this.animations.splice(RI, 1), RI
      }
      stopAnimation(II, RI, sI) {}
      removeAnimationGroup(II) {
        const RI = this.animationGroups.indexOf(II);
        return -1 !== RI && this.animationGroups.splice(RI, 1), this.onAnimationGroupRemovedObservable.notifyObservers(II), RI
      }
      removeMultiMaterial(II) {
        const RI = this.multiMaterials.indexOf(II);
        return -1 !== RI && this.multiMaterials.splice(RI, 1), this.onMultiMaterialRemovedObservable.notifyObservers(II), RI
      }
      removeMaterial(II) {
        const RI = II._indexInSceneMaterialArray;
        if (-1 !== RI && RI < this.materials.length) {
          if (RI !== this.materials.length - 1) {
            const II = this.materials[this.materials.length - 1];
            this.materials[RI] = II, II._indexInSceneMaterialArray = RI
          }
          II._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(II), RI
      }
      removeActionManager(II) {
        const RI = this.actionManagers.indexOf(II);
        return -1 !== RI && this.actionManagers.splice(RI, 1), RI
      }
      removeTexture(II) {
        const RI = this.textures.indexOf(II);
        return -1 !== RI && this.textures.splice(RI, 1), this.onTextureRemovedObservable.notifyObservers(II), RI
      }
      removeFrameGraph(II) {
        const RI = this.frameGraphs.indexOf(II);
        return -1 !== RI && this.frameGraphs.splice(RI, 1), this.onFrameGraphRemovedObservable.notifyObservers(II), RI
      }
      removeObjectRenderer(II) {
        const RI = this.objectRenderers.indexOf(II);
        return -1 !== RI && this.objectRenderers.splice(RI, 1), this.onObjectRendererRemovedObservable.notifyObservers(II), RI
      }
      removePostProcess(II) {
        const RI = this.postProcesses.indexOf(II);
        return -1 !== RI && this.postProcesses.splice(RI, 1), this.onPostProcessRemovedObservable.notifyObservers(II), RI
      }
      removeEffectLayer(II) {
        const RI = this.effectLayers.indexOf(II);
        return -1 !== RI && this.effectLayers.splice(RI, 1), this.onEffectLayerRemovedObservable.notifyObservers(II), RI
      }
      addLight(II) {
        if (!this._blockEntityCollection) {
          this.lights.push(II), this.sortLightsByPriority(), II.parent || II._addToSceneRootNodes();
          for (const RI of this.meshes) - 1 === RI.lightSources.indexOf(II) && (RI.lightSources.push(II), RI._resyncLightSources());
          QI.d.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(II)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(oI.e.CompareLightsPriority)
      }
      addCamera(II) {
        this._blockEntityCollection || (this.cameras.push(II), QI.d.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(II)
        })), II.parent || II._addToSceneRootNodes())
      }
      addSkeleton(II) {
        this._blockEntityCollection || (this.skeletons.push(II), QI.d.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(II)
        })))
      }
      addParticleSystem(II) {
        this._blockEntityCollection || (this.uZ.push(II), QI.d.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(II)
        })))
      }
      addAnimation(II) {
        this._blockEntityCollection || this.animations.push(II)
      }
      addAnimationGroup(II) {
        this._blockEntityCollection || (this.animationGroups.push(II), QI.d.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(II)
        })))
      }
      addMultiMaterial(II) {
        this._blockEntityCollection || (this.multiMaterials.push(II), QI.d.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(II)
        })))
      }
      addMaterial(II) {
        this._blockEntityCollection || II.rU() === this && -1 !== II._indexInSceneMaterialArray || (II._indexInSceneMaterialArray = this.materials.length, this.materials.push(II), QI.d.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(II)
        })))
      }
      addMorphTargetManager(II) {
        this._blockEntityCollection || this.morphTargetManagers.push(II)
      }
      addGeometry(II) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[II.uniqueId] = this.geometries.length), this.geometries.push(II))
      }
      addActionManager(II) {
        this.actionManagers.push(II)
      }
      addTexture(II) {
        this._blockEntityCollection || (this.textures.push(II), this.onNewTextureAddedObservable.notifyObservers(II))
      }
      addFrameGraph(II) {
        this.frameGraphs.push(II), QI.d.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(II)
        }))
      }
      addObjectRenderer(II) {
        this.objectRenderers.push(II), QI.d.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(II)
        }))
      }
      addPostProcess(II) {
        this._blockEntityCollection || (this.postProcesses.push(II), QI.d.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(II)
        })))
      }
      addEffectLayer(II) {
        this._blockEntityCollection || (this.effectLayers.push(II), QI.d.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(II)
        })))
      }
      switchActiveCamera(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = II, RI && II.attachControl())
      }
      setActiveCameraById(II) {
        const RI = this.getCameraById(II);
        return RI ? (this.activeCamera = RI, RI) : null
      }
      setActiveCameraByName(II) {
        const RI = this.getCameraByName(II);
        return RI ? (this.activeCamera = RI, RI) : null
      }
      getAnimationGroupByName(II) {
        for (let RI = 0; RI < this.animationGroups.length; RI++)
          if (this.animationGroups[RI].name === II) return this.animationGroups[RI];
        return null
      }
      _getMaterial(II, RI) {
        for (let sI = 0; sI < this.materials.length; sI++) {
          const II = this.materials[sI];
          if (RI(II)) return II
        }
        if (II)
          for (let sI = 0; sI < this.multiMaterials.length; sI++) {
            const II = this.multiMaterials[sI];
            if (RI(II)) return II
          }
        return null
      }
      getMaterialByUniqueID(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(II, RI)
      }
      getMaterialByUniqueId(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(RI, (RI => RI.uniqueId === II))
      }
      getMaterialById(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(RI, (RI => RI.id === II))
      }
      getMaterialByName(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(RI, (RI => RI.name === II))
      }
      getLastMaterialById(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let sI = this.materials.length - 1; sI >= 0; sI--)
          if (this.materials[sI].id === II) return this.materials[sI];
        if (RI)
          for (let sI = this.multiMaterials.length - 1; sI >= 0; sI--)
            if (this.multiMaterials[sI].id === II) return this.multiMaterials[sI];
        return null
      }
      getTextureByUniqueId(II) {
        for (let RI = 0; RI < this.textures.length; RI++)
          if (this.textures[RI].uniqueId === II) return this.textures[RI];
        return null
      }
      getTextureByName(II) {
        for (let RI = 0; RI < this.textures.length; RI++)
          if (this.textures[RI].name === II) return this.textures[RI];
        return null
      }
      getCameraById(II) {
        for (let RI = 0; RI < this.cameras.length; RI++)
          if (this.cameras[RI].id === II) return this.cameras[RI];
        return null
      }
      getCameraByUniqueId(II) {
        for (let RI = 0; RI < this.cameras.length; RI++)
          if (this.cameras[RI].uniqueId === II) return this.cameras[RI];
        return null
      }
      getCameraByName(II) {
        for (let RI = 0; RI < this.cameras.length; RI++)
          if (this.cameras[RI].name === II) return this.cameras[RI];
        return null
      }
      getBoneById(II) {
        for (let RI = 0; RI < this.skeletons.length; RI++) {
          const sI = this.skeletons[RI];
          for (let RI = 0; RI < sI.bones.length; RI++)
            if (sI.bones[RI].id === II) return sI.bones[RI]
        }
        return null
      }
      getBoneByName(II) {
        for (let RI = 0; RI < this.skeletons.length; RI++) {
          const sI = this.skeletons[RI];
          for (let RI = 0; RI < sI.bones.length; RI++)
            if (sI.bones[RI].name === II) return sI.bones[RI]
        }
        return null
      }
      getLightByName(II) {
        for (let RI = 0; RI < this.lights.length; RI++)
          if (this.lights[RI].name === II) return this.lights[RI];
        return null
      }
      getLightById(II) {
        for (let RI = 0; RI < this.lights.length; RI++)
          if (this.lights[RI].id === II) return this.lights[RI];
        return null
      }
      getLightByUniqueId(II) {
        for (let RI = 0; RI < this.lights.length; RI++)
          if (this.lights[RI].uniqueId === II) return this.lights[RI];
        return null
      }
      getParticleSystemById(II) {
        for (let RI = 0; RI < this.uZ.length; RI++)
          if (this.uZ[RI].id === II) return this.uZ[RI];
        return null
      }
      getGeometryById(II) {
        for (let RI = 0; RI < this.geometries.length; RI++)
          if (this.geometries[RI].id === II) return this.geometries[RI];
        return null
      }
      _getGeometryByUniqueId(II) {
        if (this._geometriesByUniqueId) {
          const RI = this._geometriesByUniqueId[II];
          if (void 0 !== RI) return this.geometries[RI]
        } else
          for (let RI = 0; RI < this.geometries.length; RI++)
            if (this.geometries[RI].uniqueId === II) return this.geometries[RI];
        return null
      }
      getFrameGraphByName(II) {
        for (let RI = 0; RI < this.frameGraphs.length; RI++)
          if (this.frameGraphs[RI].name === II) return this.frameGraphs[RI];
        return null
      }
      pushGeometry(II, RI) {
        return !(!RI && this._getGeometryByUniqueId(II.uniqueId)) && (this.addGeometry(II), QI.d.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(II)
        })), !0)
      }
      removeGeometry(II) {
        let RI;
        if (this._geometriesByUniqueId) {
          if (RI = this._geometriesByUniqueId[II.uniqueId], void 0 === RI) return !1
        } else if (RI = this.geometries.indexOf(II), RI < 0) return !1;
        if (RI !== this.geometries.length - 1) {
          const II = this.geometries[this.geometries.length - 1];
          II && (this.geometries[RI] = II, this._geometriesByUniqueId && (this._geometriesByUniqueId[II.uniqueId] = RI))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[II.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(II), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(II) {
        for (let RI = 0; RI < this.meshes.length; RI++)
          if (this.meshes[RI].id === II) return this.meshes[RI];
        return null
      }
      getMeshesById(II) {
        return this.meshes.filter((function(RI) {
          return RI.id === II
        }))
      }
      getTransformNodeById(II) {
        for (let RI = 0; RI < this.transformNodes.length; RI++)
          if (this.transformNodes[RI].id === II) return this.transformNodes[RI];
        return null
      }
      getTransformNodeByUniqueId(II) {
        for (let RI = 0; RI < this.transformNodes.length; RI++)
          if (this.transformNodes[RI].uniqueId === II) return this.transformNodes[RI];
        return null
      }
      getTransformNodesById(II) {
        return this.transformNodes.filter((function(RI) {
          return RI.id === II
        }))
      }
      getMeshByUniqueId(II) {
        for (let RI = 0; RI < this.meshes.length; RI++)
          if (this.meshes[RI].uniqueId === II) return this.meshes[RI];
        return null
      }
      getLastMeshById(II) {
        for (let RI = this.meshes.length - 1; RI >= 0; RI--)
          if (this.meshes[RI].id === II) return this.meshes[RI];
        return null
      }
      getLastTransformNodeById(II) {
        for (let RI = this.transformNodes.length - 1; RI >= 0; RI--)
          if (this.transformNodes[RI].id === II) return this.transformNodes[RI];
        return null
      }
      getLastEntryById(II) {
        let RI;
        for (RI = this.meshes.length - 1; RI >= 0; RI--)
          if (this.meshes[RI].id === II) return this.meshes[RI];
        for (RI = this.transformNodes.length - 1; RI >= 0; RI--)
          if (this.transformNodes[RI].id === II) return this.transformNodes[RI];
        for (RI = this.cameras.length - 1; RI >= 0; RI--)
          if (this.cameras[RI].id === II) return this.cameras[RI];
        for (RI = this.lights.length - 1; RI >= 0; RI--)
          if (this.lights[RI].id === II) return this.lights[RI];
        for (RI = this.skeletons.length - 1; RI >= 0; RI--) {
          const sI = this.skeletons[RI];
          for (let RI = sI.bones.length - 1; RI >= 0; RI--)
            if (sI.bones[RI].id === II) return sI.bones[RI]
        }
        return null
      }
      getNodeById(II) {
        const RI = this.getMeshById(II);
        if (RI) return RI;
        const sI = this.getTransformNodeById(II);
        if (sI) return sI;
        const WI = this.getLightById(II);
        if (WI) return WI;
        const QI = this.getCameraById(II);
        if (QI) return QI;
        const TI = this.getBoneById(II);
        return TI || null
      }
      getNodeByName(II) {
        const RI = this.getMeshByName(II);
        if (RI) return RI;
        const sI = this.getTransformNodeByName(II);
        if (sI) return sI;
        const WI = this.getLightByName(II);
        if (WI) return WI;
        const QI = this.getCameraByName(II);
        if (QI) return QI;
        const TI = this.getBoneByName(II);
        return TI || null
      }
      getMeshByName(II) {
        for (let RI = 0; RI < this.meshes.length; RI++)
          if (this.meshes[RI].name === II) return this.meshes[RI];
        return null
      }
      getTransformNodeByName(II) {
        for (let RI = 0; RI < this.transformNodes.length; RI++)
          if (this.transformNodes[RI].name === II) return this.transformNodes[RI];
        return null
      }
      getLastSkeletonById(II) {
        for (let RI = this.skeletons.length - 1; RI >= 0; RI--)
          if (this.skeletons[RI].id === II) return this.skeletons[RI];
        return null
      }
      getSkeletonByUniqueId(II) {
        for (let RI = 0; RI < this.skeletons.length; RI++)
          if (this.skeletons[RI].uniqueId === II) return this.skeletons[RI];
        return null
      }
      getSkeletonById(II) {
        for (let RI = 0; RI < this.skeletons.length; RI++)
          if (this.skeletons[RI].id === II) return this.skeletons[RI];
        return null
      }
      getSkeletonByName(II) {
        for (let RI = 0; RI < this.skeletons.length; RI++)
          if (this.skeletons[RI].name === II) return this.skeletons[RI];
        return null
      }
      getMorphTargetManagerById(II) {
        for (let RI = 0; RI < this.morphTargetManagers.length; RI++)
          if (this.morphTargetManagers[RI].uniqueId === II) return this.morphTargetManagers[RI];
        return null
      }
      getMorphTargetById(II) {
        for (let RI = 0; RI < this.morphTargetManagers.length; ++RI) {
          const sI = this.morphTargetManagers[RI];
          for (let RI = 0; RI < sI.numTargets; ++RI) {
            const WI = sI.getTarget(RI);
            if (WI.id === II) return WI
          }
        }
        return null
      }
      getMorphTargetByName(II) {
        for (let RI = 0; RI < this.morphTargetManagers.length; ++RI) {
          const sI = this.morphTargetManagers[RI];
          for (let RI = 0; RI < sI.numTargets; ++RI) {
            const WI = sI.getTarget(RI);
            if (WI.name === II) return WI
          }
        }
        return null
      }
      getPostProcessByName(II) {
        for (let RI = 0; RI < this.postProcesses.length; ++RI) {
          const sI = this.postProcesses[RI];
          if (sI.name === II) return sI
        }
        return null
      }
      isActiveMesh(II) {
        return -1 !== this._activeMeshes.indexOf(II)
      }
      get uid() {
        return this._uid || (this._uid = WI.j.RandomId()), this._uid
      }
      addExternalData(II, RI) {
        return this._externalData || (this._externalData = new MI), this._externalData.add(II, RI)
      }
      getExternalData(II) {
        return this._externalData ? this._externalData.get(II) : null
      }
      getOrAddExternalDataWithFactory(II, RI) {
        return this._externalData || (this._externalData = new MI), this._externalData.getOrAddWithFactory(II, RI)
      }
      removeExternalData(II) {
        return this._externalData.remove(II)
      }
      _evaluateSubMesh(II, RI, sI, WI) {
        if (WI || II.isInFrustum(this._frustumPlanes)) {
          for (let WI = 0, QI = this._evaluateSubMeshStage; WI < QI.length; WI++) {
            QI[WI].action(RI, II)
          }
          const sI = II.tJ();
          null !== sI && void 0 !== sI && (sI.hasRenderTargetTextures && null != sI.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(sI) && (this._processedMaterials.push(sI), this._materialsRenderTargets.concatWithNoDuplicate(sI.getRenderTargetTextures())), this._renderingManager.dispatch(II, RI, sI))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(II) {
        this._preventFreeActiveMeshesAndRenderingGroups !== II && (II && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = II)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let II = 0; II < this.activeCameras.length; II++) {
            const RI = this.activeCameras[II];
            RI && RI._activeMeshes && RI._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let II = 0; II < this.textures.length; II++) {
            const RI = this.textures[II];
            RI && RI.renderList && RI.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          TI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const eI = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const II of eI) II.objectRenderer._freezeActiveMeshes(WI);
          return this._freezeActiveMeshesCancel = (0, QI.e)((() => {
            let II = !0,
              RI = !0;
            for (const sI of eI) II && (II = sI.objectRenderer._isFrozen), RI && (RI = null !== sI.objectRenderer._freezeActiveMeshesCancel);
            if (II) return !0;
            if (!RI) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = TI, this._skipEvaluateActiveMeshesCompletely = II, RI?.()
          }), ((II, RI) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), RI) {
              const RI = "Scene: Timeout while waiting for meshes to be frozen.";
              sI ? sI(RI) : (Is.c.Error(RI), II && Is.c.Error(II))
            } else {
              const RI = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              sI ? sI(RI) : (Is.c.Error(RI), II && (Is.c.Error(II), II.stack && Is.c.Error(II.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = TI, this._skipEvaluateActiveMeshesCompletely = II, WI)
              for (let II = 0; II < this._activeMeshes.length; II++) this._activeMeshes.data[II]._freeze();
            RI && RI()
          } else sI && sI("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let II = 0; II < this.meshes.length; II++) {
          const RI = this.meshes[II];
          RI._internalAbstractMeshDataInfo && (RI._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const II = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const RI of II) RI.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let II = 0; II < this._activeMeshes.length; II++) this._activeMeshes.data[II]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(II) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => II.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const II = this._activeMeshes.length;
            for (let RI = 0; RI < II; RI++) {
              this._activeMeshes.data[RI].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const II = this._activeParticleSystems.length;
            for (let RI = 0; RI < II; RI++) this._activeParticleSystems.data[RI].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let QI = 0, TI = this._beforeEvaluateActiveMeshStage; QI < TI.length; QI++) {
          TI[QI].action()
        }
        const II = this.getActiveMeshCandidates(),
          RI = II.length,
          sI = UI.d.Enabled,
          WI = this.customLODSelector;
        for (let QI = 0; QI < RI; QI++) {
          const RI = II.data[QI],
            TI = !WI && !RI.PU && !RI._internalMeshDataInfo?._LODLevels.length;
          let eI, gI;
          if ((TI || (eI = RI._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), eI ? eI[1] = -1 : (eI = [RI, -1], RI._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, eI))), !RI.isBlocked) && (sI && this._totalVertices.addCount(RI.getTotalVertices(), !1), RI.isReady() && RI.isEnabled() && !RI.KA.hasAZeroComponent)) {
            if (RI.computeWorldMatrix(), RI.actionManager && RI.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(RI), TI) gI = RI;
            else if (gI = WI ? WI(RI, this.activeCamera) : RI.getLOD(this.activeCamera), eI[0] = gI, eI[1] = this._frameId, void 0 === gI || null === gI) continue;
            if (gI !== RI && 0 !== gI.billboardMode && gI.computeWorldMatrix(), RI._preActivate(), RI.isVisible && RI.visibility > 0 && 0 !== (RI.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || RI.mJ || RI.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(RI), this.activeCamera._activeMeshes.push(RI), gI !== RI && gI._activate(this._renderId, !1);
              for (let II = 0, sI = this._preActiveMeshStage; II < sI.length; II++) {
                sI[II].action(RI)
              }
              RI._activate(this._renderId, !1) && (RI.PU ? RI._internalAbstractMeshDataInfo._actAsRegularMesh && (gI = RI) : gI._internalAbstractMeshDataInfo._onlyForInstances = !1, gI._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(RI, gI)), RI._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let II = 0; II < this.uZ.length; II++) {
            const RI = this.uZ[II];
            if (!RI.isStarted() || !RI.emitter) continue;
            const sI = RI.emitter;
            sI.position && !sI.isEnabled() || (this._activeParticleSystems.push(RI), RI.animate(), this._renderingManager.dispatchParticles(RI))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(II) {
        this._skeletonsEnabled && II.skeleton && (this._activeSkeletons.pushNoDuplicate(II.skeleton) && (II.skeleton.prepare(), this._activeBones.addCount(II.skeleton.bones.length, !1)), II.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(II) && this.frameGraph && II.applySkeleton(II.skeleton))
      }
      _activeMesh(II, RI) {
        this._prepareSkeleton(RI);
        let sI = II.COI || II.PU || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || RI.mJ;
        if (RI && RI.HZ && RI.HZ.length > 0) {
          const WI = this.getActiveSubMeshCandidates(RI),
            QI = WI.length;
          sI = sI || 1 === QI;
          for (let TI = 0; TI < QI; TI++) {
            const QI = WI.data[TI];
            this._evaluateSubMesh(QI, RI, II, sI)
          }
        }
      }
      updateTransformMatrix(II) {
        const RI = this.activeCamera;
        if (RI)
          if (RI._renderingMultiview) {
            const sI = RI._rigCameras[0],
              WI = RI._rigCameras[1];
            this.setTransformMatrix(sI.getViewMatrix(), sI.getProjectionMatrix(II), WI.getViewMatrix(), WI.getProjectionMatrix(II))
          } else this.setTransformMatrix(RI.getViewMatrix(), RI.getProjectionMatrix(II))
      }
      _bindFrameBuffer(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (II && II._multiviewTexture ? II._multiviewTexture._bindFrameBuffer() : II && II.outputRenderTarget ? II.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), RI && this._clearFrameBuffer(II)
      }
      _clearFrameBuffer(II) {
        if (II && II._multiviewTexture);
        else if (II && II.outputRenderTarget && !II._renderingMultiview) {
          const RI = II.outputRenderTarget;
          RI.onClearObservable.hasObservers() ? RI.onClearObservable.notifyObservers(this._engine) : RI.skipInitialClear || II.isRightCamera || (this.autoClear && this._engine.clear(RI.clearColor || this._clearColor, !RI._cleared, !0, !0), RI._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (II && II._skipRendering) return;
        const QI = this._engine;
        if (this._activeCamera = II, !this.activeCamera) throw new Error("Active camera not set");
        if (QI.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && sI) {
          let RI = !0;
          II._renderingMultiview && II.outputRenderTarget && (RI = II.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, II.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), II._renderingMultiview && II.outputRenderTarget && (II.outputRenderTarget.skipInitialClear = RI)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = II.outputRenderTarget?.renderPassId ?? II.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let WI = 0; WI < this._softwareSkinnedMeshes.length; WI++) {
          const II = this._softwareSkinnedMeshes.data[WI];
          II.applySkeleton(II.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), II.customRenderTargets && II.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(II.customRenderTargets), RI && RI.customRenderTargets && RI.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(RI.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let WI = 0, gI = this._gatherActiveCameraRenderTargetsStage; WI < gI.length; WI++) {
          gI[WI].action(this._renderTargets)
        }
        let TI = !1;
        if (this.renderTargetsEnabled) {
          let II;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            WI.j.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const RI = this.getBoundingBoxRenderer?.();
            for (let sI = 0; sI < this._renderTargets.length; sI++) {
              const WI = this._renderTargets.data[sI];
              if (WI._shouldRender()) {
                this._renderId++;
                const sI = WI.activeCamera && WI.activeCamera !== this.activeCamera;
                RI && !II && (II = RI.renderList.length > 0 ? RI.renderList.data.slice() : [], II.length = RI.renderList.length), WI.render(sI, this.dumpNextRenderTargets), TI = !0
              }
            }
            RI && II && (RI.renderList.data = II, RI.renderList.length = II.length), WI.j.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const RI = this.getBoundingBoxRenderer?.();
            RI && !II && (II = RI.renderList.length > 0 ? RI.renderList.data.slice() : [], II.length = RI.renderList.length);
            for (let II = 0, sI = this._cameraDrawRenderTargetStage; II < sI.length; II++) {
              TI = sI[II].action(this.activeCamera) || TI
            }
            RI && II && (RI.renderList.data = II, RI.renderList.length = II.length)
          }
          this._intermediateRendering = !1
        }
        TI && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || II._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let WI = 0, gI = this._beforeCameraDrawStage; WI < gI.length; WI++) {
          gI[WI].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const eI = QI.snapshotRendering && 1 === QI.snapshotRenderingMode;
        eI && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !eI), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let WI = 0, gI = this._afterCameraDrawStage; WI < gI.length; WI++) {
          gI[WI].action(this.activeCamera)
        }
        if (this.postProcessManager && !II._multiviewTexture) {
          const RI = II.outputRenderTarget ? II.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(II.isIntermediate, RI)
        }
        for (let WI = 0, gI = this._afterCameraPostProcessStage; WI < gI.length; WI++) {
          gI[WI].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === II.cameraRigMode || II._renderingMultiview) return II._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(II, void 0, RI), void this.onAfterRenderCameraObservable.notifyObservers(II);
        if (II._useMultiviewToSingleView) this._renderMultiviewToSingleView(II);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(II);
          for (let RI = 0; RI < II._rigCameras.length; RI++) this._renderForCamera(II._rigCameras[RI], II)
        }
        this._activeCamera = II, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(II)
      }
      _checkIntersections() {
        for (let II = 0; II < this._meshesForIntersections.length; II++) {
          const RI = this._meshesForIntersections.data[II];
          if (RI.actionManager)
            for (let II = 0; RI.actionManager && II < RI.actionManager.actions.length; II++) {
              const sI = RI.actionManager.actions[II];
              if (12 === sI.trigger || 13 === sI.trigger) {
                const II = sI.getTriggerParameter(),
                  WI = II.mesh ? II.mesh : II,
                  QI = WI.jOI(RI, II.usePreciseIntersection),
                  TI = RI._intersectionsInProgress.indexOf(WI);
                QI && -1 === TI ? 12 === sI.trigger ? (sI._executeCurrent(JI.CreateNew(RI, void 0, WI)), RI._intersectionsInProgress.push(WI)) : 13 === sI.trigger && RI._intersectionsInProgress.push(WI) : !QI && TI > -1 && (13 === sI.trigger && sI._executeCurrent(JI.CreateNew(RI, void 0, WI)), RI.actionManager.hasSpecificTrigger(13, (II => {
                  const RI = II.mesh ? II.mesh : II;
                  return WI === RI
                })) && 13 !== sI.trigger || RI._intersectionsInProgress.splice(TI, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(II) {}
      _animate(II) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let II = Math.max(Ts.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Ts.MaxDeltaTime)) + this._timeAccumulator;
          const RI = this._engine.getTimeStep(),
            sI = 1e3 / RI / 1e3;
          let WI = 0;
          const QI = this._engine.getLockstepMaxSteps();
          let TI = Math.floor(II / RI);
          for (TI = Math.min(TI, QI); II > 0 && WI < TI;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = RI * sI, this._animate(RI), this.onAfterAnimationsObservable.notifyObservers(this), this.n_ && this._advancePhysicsEngineStep(RI), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, WI++, II -= RI;
          this._timeAccumulator = II < 0 ? 0 : II
        } else {
          const II = this.useConstantAnimationDeltaTime ? 16 : Math.max(Ts.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Ts.MaxDeltaTime));
          this._animationRatio = .06 * II, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.n_ && this._advancePhysicsEngineStep(II)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(II) {
        if (II?.outputRenderTarget && !II?.isRigCamera && (II.outputRenderTarget._cleared = !1), II?.rigCameras?.length)
          for (let RI = 0; RI < II.rigCameras.length; ++RI) {
            const sI = II.rigCameras[RI].outputRenderTarget;
            sI && (sI._cleared = !1)
          }
      }
      resetDrawCache(II) {
        if (this.meshes)
          for (const RI of this.meshes) RI.resetDrawCache(II)
      }
      _renderWithFrameGraph() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          RI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, II)
          for (const sI of this.cameras)
            if (sI.update(), 0 !== sI.cameraRigMode)
              for (let II = 0; II < sI._rigCameras.length; II++) sI._rigCameras[II].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(RI)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(II) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const RI = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), WI.j.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let II = 0; II < this._renderTargets.length; II++) {
            const sI = this._renderTargets.data[II],
              WI = sI.activeCamera || RI;
            this._renderRenderTarget(sI, WI, !0, this.dumpNextRenderTargets)
          }
          WI.j.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let sI = 0, WI = this._beforeClearStage; sI < WI.length; sI++) {
          WI[sI].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const RI = this.getActiveMeshCandidates(),
            sI = RI.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let II = 0; II < sI; II++) {
                const sI = RI.data[II];
                sI._internalAbstractMeshDataInfo._wasActiveLastFrame && sI.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const II = this._activeParticleSystems.length;
              for (let RI = 0; RI < II; RI++) this._activeParticleSystems.data[RI].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let WI = 0; WI < sI; WI++) {
              const sI = RI.data[WI];
              sI._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, sI.isBlocked || (this._totalVertices.addCount(sI.getTotalVertices(), !1), sI.isReady() && sI.isEnabled() && !sI.KA.hasAZeroComponent && (sI.computeWorldMatrix(II), sI.actionManager && sI.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(sI)))
            }
            if (this.particlesEnabled)
              for (let II = 0; II < this.uZ.length; II++) {
                const RI = this.uZ[II];
                if (!RI.isStarted() || !RI.emitter) continue;
                const sI = RI.emitter;
                sI.position && !sI.isEnabled() || (this._activeParticleSystems.push(RI), RI.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, II._shouldRender()) {
          if (this._renderId++, this.activeCamera = RI, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), II.render(sI, WI)
        }
        this._intermediateRendering = !1
      }
      render() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.rC) return;
        const sI = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(II, RI)
        } finally {
          this._renderingMeshEvaluationDepth = sI
        }
      }
      _renderFrame(II, RI) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), XI.d.rU = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const sI of this.activeCameras) this._checkCameraRenderTarget(sI);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), RI || this.animate();
        for (let sI = 0, WI = this._beforeCameraUpdateStage; sI < WI.length; sI++) {
          WI[sI].action()
        }
        if (II)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let sI = 0; sI < this.activeCameras.length; sI++) {
              const II = this.activeCameras[sI];
              if (II.update(), 0 !== II.cameraRigMode)
                for (let RI = 0; RI < II._rigCameras.length; RI++) II._rigCameras[RI].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let sI = 0; sI < this.activeCamera._rigCameras.length; sI++) this.activeCamera._rigCameras[sI].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(II, RI);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const II = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            WI.j.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let RI = 0; RI < this.customRenderTargets.length; RI++) {
              const sI = this.customRenderTargets[RI],
                WI = sI.activeCamera || this.activeCamera;
              this._renderRenderTarget(sI, WI, II !== WI, this.dumpNextRenderTargets)
            }
            WI.j.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = II?.renderPassId ?? 0, this.activeCamera = II, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let RI = 0, sI = this._beforeClearStage; RI < sI.length; RI++) {
            sI[RI].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let RI = 0, sI = this._gatherRenderTargetsStage; RI < sI.length; RI++) {
            sI[RI].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let RI = 0; RI < this.activeCameras.length; RI++) this._processSubCameras(this.activeCameras[RI], RI > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let sI = 0, WI = this._afterRenderStage; sI < WI.length; sI++) {
          WI[sI].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let II = 0; II < this._toBeDisposed.length; II++) {
            const RI = this._toBeDisposed[II];
            RI && RI.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let II = 0; II < this.materials.length; II++) this.materials[II].freeze()
      }
      unfreezeMaterials() {
        for (let II = 0; II < this.materials.length; II++) this.materials[II].unfreeze()
      }
      dispose() {
        if (this.rC) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, xI.c)(this.stopAllAnimations)) {
          for (const II of this._activeAnimatables) II.onAnimationEndObservable.clear(), II.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const II = this._activeRequests.slice();
        for (const TI of II) TI.abort();
        this._activeRequests.length = 0;
        try {
          this.aU.notifyObservers(this)
        } catch (QI) {
          Is.c.Error("An error occurred while calling onDisposeObservable!", QI)
        }
        this.detachControl();
        const RI = this._engine.getInputElement?.();
        if (RI)
          for (let TI = 0; TI < this.cameras.length; TI++) this.cameras[TI].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (II => II.dispose(!0))), this._disposeList(this.transformNodes, (II => II.dispose(!0)));
        const sI = this.cameras;
        this._disposeList(sI), this._disposeList(this.uZ), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let WI = this._engine.scenes.indexOf(this);
        if (WI > -1 && this._engine.scenes.splice(WI, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, XI.j)(), bI.e._LastCreatedScene === this) {
          bI.e._LastCreatedScene = null;
          let II = bI.e.Instances.length - 1;
          for (; II >= 0;) {
            const RI = bI.e.Instances[II];
            if (RI.scenes.length > 0) {
              bI.e._LastCreatedScene = RI.scenes[this._engine.scenes.length - 1];
              break
            }
            II--
          }
        }
        WI = this._engine._virtualScenes.indexOf(this), WI > -1 && this._engine._virtualScenes.splice(WI, 1), this._engine.wipeCaches(!0), this.aU.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(II, RI) {
        const sI = II.slice(0);
        RI = RI ?? (II => II.dispose());
        for (const WI of sI) RI(WI);
        II.length = 0
      }
      get rC() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let II = 0; II < this.meshes.length; II++) {
          const RI = this.meshes[II].geometry;
          RI && RI.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const II of this.textures) {
          II._buffer && (II._buffer = null)
        }
      }
      getWorldExtends(II) {
        const RI = new lI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          sI = new lI.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        II = II || (() => !0);
        const WI = this.meshes.filter(II);
        for (const QI of WI) {
          if (QI.computeWorldMatrix(!0), !QI.HZ || 0 === QI.HZ.length || QI.infiniteDistance) continue;
          const II = QI.kN(),
            WI = II.boundingBox.minimumWorld,
            TI = II.boundingBox.maximumWorld;
          lI.n.CheckExtends(WI, RI, sI), lI.n.CheckExtends(TI, RI, sI)
        }
        return RI.x === Number.MAX_VALUE ? {
          min: lI.n.Zero(),
          max: lI.n.Zero()
        } : {
          min: RI,
          max: sI
        }
      }
      createPickingRay(II, RI, sI, WI) {
        throw (0, xI.l)("Ray")
      }
      createPickingRayToRef(II, RI, sI, WI, QI) {
        throw (0, xI.l)("Ray")
      }
      createPickingRayInCameraSpace(II, RI, sI) {
        throw (0, xI.l)("Ray")
      }
      createPickingRayInCameraSpaceToRef(II, RI, sI, WI) {
        throw (0, xI.l)("Ray")
      }
      qz(II, RI, sI, WI, QI, TI) {
        const eI = (0, xI.l)("Ray", !0);
        return eI && Is.c.Warn(eI), new zI.c
      }
      pickWithBoundingInfo(II, RI, sI, WI, QI) {
        const TI = (0, xI.l)("Ray", !0);
        return TI && Is.c.Warn(TI), new zI.c
      }
      pickWithRay(II, RI, sI, WI) {
        throw (0, xI.l)("Ray")
      }
      multiPick(II, RI, sI, WI, QI) {
        throw (0, xI.l)("Ray")
      }
      multiPickWithRay(II, RI, sI) {
        throw (0, xI.l)("Ray")
      }
      setPointerOverMesh(II, RI, sI) {
        this._inputManager.setPointerOverMesh(II, RI, sI)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const II of this.geometries) II._rebuild();
        for (const II of this.meshes) II._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const II of this._components) II.rebuild();
        for (const II of this.uZ) II.rebuild();
        if (this.spriteManagers)
          for (const II of this.spriteManagers) II.rebuild()
      }
      _rebuildTextures() {
        for (const II of this.textures) II._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(II, RI, sI) {
        if (void 0 === RI) return II;
        const WI = [];
        for (const QI in II) {
          const TI = II[QI];
          OI.b && OI.b.MatchesQuery(TI, RI) && (!sI || sI(TI)) && WI.push(TI)
        }
        return WI
      }
      getMeshesByTags(II, RI) {
        return this._getByTags(this.meshes, II, RI)
      }
      getCamerasByTags(II, RI) {
        return this._getByTags(this.cameras, II, RI)
      }
      getLightsByTags(II, RI) {
        return this._getByTags(this.lights, II, RI)
      }
      getMaterialByTags(II, RI) {
        return this._getByTags(this.materials, II, RI).concat(this._getByTags(this.multiMaterials, II, RI))
      }
      getTransformNodesByTags(II, RI) {
        return this._getByTags(this.transformNodes, II, RI)
      }
      setRenderingOrder(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(II, RI, sI, WI)
      }
      setRenderingAutoClearDepthStencil(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(II, RI, sI, WI)
      }
      getAutoClearDepthStencilSetup(II) {
        return this._renderingManager.getAutoClearDepthStencilSetup(II)
      }
      _forceBlockMaterialDirtyMechanism(II) {
        this._blockMaterialDirtyMechanism = II
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(II) {
        this._blockMaterialDirtyMechanism !== II && (this._blockMaterialDirtyMechanism = II, II || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(II, RI) {
        if (!this._blockMaterialDirtyMechanism)
          for (const sI of this.materials) RI && !RI(sI) || sI.ZQI(II)
      }
      _loadFile(II, RI, sI, WI, QI, TI, eI) {
        const gI = (0, aI.k)(II, RI, sI, WI ? this.offlineProvider : void 0, QI, TI, eI);
        return this._activeRequests.push(gI), gI.onCompleteObservable.add((II => {
          this._activeRequests.splice(this._activeRequests.indexOf(II), 1)
        })), gI
      }
      async _loadFileAsync(II, RI, sI, WI, QI) {
        return await new Promise(((TI, eI) => {
          this._loadFile(II, (II => {
            TI(II)
          }), RI, sI, WI, ((II, RI) => {
            eI(RI)
          }), QI)
        }))
      }
      async _loadDelayedFileAsync(II, RI, sI) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const WI = `${II}|${RI?"binary":"string"}`;
        let QI = this._delayedFileRequests.get(WI);
        if (!QI) {
          QI = RI ? this._loadFileAsync(II, void 0, sI, !0) : this._loadFileAsync(II, void 0, sI, !1);
          const TI = QI;
          (async () => {
            try {
              await TI
            } catch {}
            this._delayedFileRequests?.delete(WI)
          })(), this._delayedFileRequests.set(WI, QI)
        }
        return await QI
      }
      _requestFile(II, RI, sI, WI, QI, TI, eI) {
        const gI = (0, aI.v)(II, RI, sI, WI ? this.offlineProvider : void 0, QI, TI, eI);
        return this._activeRequests.push(gI), gI.onCompleteObservable.add((II => {
          this._activeRequests.splice(this._activeRequests.indexOf(II), 1)
        })), gI
      }
      async _requestFileAsync(II, RI, sI, WI, QI) {
        return await new Promise(((TI, eI) => {
          this._requestFile(II, (II => {
            TI(II)
          }), RI, sI, WI, (II => {
            eI(II)
          }), QI)
        }))
      }
      _readFile(II, RI, sI, WI, QI) {
        const TI = (0, aI.n)(II, RI, sI, WI, QI);
        return this._activeRequests.push(TI), TI.onCompleteObservable.add((II => {
          this._activeRequests.splice(this._activeRequests.indexOf(II), 1)
        })), TI
      }
      async _readFileAsync(II, RI, sI) {
        return await new Promise(((WI, QI) => {
          this._readFile(II, (II => {
            WI(II)
          }), RI, sI, (II => {
            QI(II)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, xI.l)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(II) {
        return this.setActiveCameraById(II)
      }
      getMaterialByID(II) {
        return this.getMaterialById(II)
      }
      getLastMaterialByID(II) {
        return this.getLastMaterialById(II)
      }
      getTextureByUniqueID(II) {
        return this.getTextureByUniqueId(II)
      }
      getCameraByID(II) {
        return this.getCameraById(II)
      }
      getCameraByUniqueID(II) {
        return this.getCameraByUniqueId(II)
      }
      getBoneByID(II) {
        return this.getBoneById(II)
      }
      getLightByID(II) {
        return this.getLightById(II)
      }
      getLightByUniqueID(II) {
        return this.getLightByUniqueId(II)
      }
      getParticleSystemByID(II) {
        return this.getParticleSystemById(II)
      }
      getGeometryByID(II) {
        return this.getGeometryById(II)
      }
      getMeshByID(II) {
        return this.getMeshById(II)
      }
      getMeshByUniqueID(II) {
        return this.getMeshByUniqueId(II)
      }
      getLastMeshByID(II) {
        return this.getLastMeshById(II)
      }
      getMeshesByID(II) {
        return this.getMeshesById(II)
      }
      getTransformNodeByID(II) {
        return this.getTransformNodeById(II)
      }
      getTransformNodeByUniqueID(II) {
        return this.getTransformNodeByUniqueId(II)
      }
      getTransformNodesByID(II) {
        return this.getTransformNodesById(II)
      }
      getNodeByID(II) {
        return this.getNodeById(II)
      }
      getLastEntryByID(II) {
        return this.getLastEntryById(II)
      }
      getLastSkeletonByID(II) {
        return this.getLastSkeletonById(II)
      }
    }
    Ts.FOGMODE_NONE = 0, Ts.FOGMODE_EXP = 1, Ts.FOGMODE_EXP2 = 2, Ts.FOGMODE_LINEAR = 3, Ts.MinDeltaTime = 1, Ts.MaxDeltaTime = 1e3, Ts._OriginalDefaultMaterialFactory = Ts.DefaultMaterialFactory;
    let es = !1;

    function gs() {
      es || (es = !0, (0, Rs.e)("BABYLON.Scene", Ts))
    }(hI = Ts.prototype).sortActiveAnimatables ?? (hI.sortActiveAnimatables = (0, xI.h)("Scene", "sortActiveAnimatables")), (IR = Ts.prototype).beginWeightedAnimation ?? (IR.beginWeightedAnimation = (0, xI.h)("Scene", "beginWeightedAnimation")), (RR = Ts.prototype).beginAnimation ?? (RR.beginAnimation = (0, xI.h)("Scene", "beginAnimation")), (sR = Ts.prototype).beginHierarchyAnimation ?? (sR.beginHierarchyAnimation = (0, xI.h)("Scene", "beginHierarchyAnimation")), (WR = Ts.prototype).beginDirectAnimation ?? (WR.beginDirectAnimation = (0, xI.h)("Scene", "beginDirectAnimation")), (QR = Ts.prototype).beginDirectHierarchyAnimation ?? (QR.beginDirectHierarchyAnimation = (0, xI.h)("Scene", "beginDirectHierarchyAnimation")), (TR = Ts.prototype).getAnimatableByTarget ?? (TR.getAnimatableByTarget = (0, xI.h)("Scene", "getAnimatableByTarget")), (eR = Ts.prototype).getAllAnimatablesByTarget ?? (eR.getAllAnimatablesByTarget = (0, xI.h)("Scene", "getAllAnimatablesByTarget")), (gR = Ts.prototype).stopAllAnimations ?? (gR.stopAllAnimations = (0, xI.h)("Scene", "stopAllAnimations")), (MR = Ts.prototype).getSoundByName ?? (MR.getSoundByName = (0, xI.h)("Scene", "getSoundByName")), (OR = Ts.prototype).createOrUpdateSelectionOctree ?? (OR.createOrUpdateSelectionOctree = (0, xI.h)("Scene", "createOrUpdateSelectionOctree")), (lR = Ts.prototype).createDefaultLight ?? (lR.createDefaultLight = (0, xI.h)("Scene", "createDefaultLight")), (AR = Ts.prototype).createDefaultCamera ?? (AR.createDefaultCamera = (0, xI.h)("Scene", "createDefaultCamera")), (cR = Ts.prototype).createDefaultCameraOrLight ?? (cR.createDefaultCameraOrLight = (0, xI.h)("Scene", "createDefaultCameraOrLight")), (zR = Ts.prototype).createDefaultSkybox ?? (zR.createDefaultSkybox = (0, xI.h)("Scene", "createDefaultSkybox")), (JR = Ts.prototype).createDefaultEnvironment ?? (JR.createDefaultEnvironment = (0, xI.h)("Scene", "createDefaultEnvironment")), (qR = Ts.prototype).createDefaultVRExperience ?? (qR.createDefaultVRExperience = (0, xI.h)("Scene", "createDefaultVRExperience")), (XR = Ts.prototype).createDefaultXRExperienceAsync ?? (XR.createDefaultXRExperienceAsync = (0, xI.h)("Scene", "createDefaultXRExperienceAsync")), (wR = Ts.prototype).getGlowLayerByName ?? (wR.getGlowLayerByName = (0, xI.h)("Scene", "getGlowLayerByName")), (ER = Ts.prototype).getHighlightLayerByName ?? (ER.getHighlightLayerByName = (0, xI.h)("Scene", "getHighlightLayerByName")), (kR = Ts.prototype).getSelectionOutlineLayerByName ?? (kR.getSelectionOutlineLayerByName = (0, xI.h)("Scene", "getSelectionOutlineLayerByName")), (bR = Ts.prototype).removeLensFlareSystem ?? (bR.removeLensFlareSystem = (0, xI.h)("Scene", "removeLensFlareSystem")), (xR = Ts.prototype).addLensFlareSystem ?? (xR.addLensFlareSystem = (0, xI.h)("Scene", "addLensFlareSystem")), (SR = Ts.prototype).getLensFlareSystemByName ?? (SR.getLensFlareSystemByName = (0, xI.h)("Scene", "getLensFlareSystemByName")), (HR = Ts.prototype).getLensFlareSystemByID ?? (HR.getLensFlareSystemByID = (0, xI.h)("Scene", "getLensFlareSystemByID")), (pR = Ts.prototype).getLensFlareSystemById ?? (pR.getLensFlareSystemById = (0, xI.h)("Scene", "getLensFlareSystemById")), (vR = Ts.prototype).getPhysicsEngine ?? (vR.getPhysicsEngine = (0, xI.h)("Scene", "getPhysicsEngine")), (KR = Ts.prototype).enablePhysics ?? (KR.enablePhysics = (0, xI.h)("Scene", "enablePhysics")), (rR = Ts.prototype).disablePhysicsEngine ?? (rR.disablePhysicsEngine = (0, xI.h)("Scene", "disablePhysicsEngine")), (dR = Ts.prototype).isPhysicsEnabled ?? (dR.isPhysicsEnabled = (0, xI.h)("Scene", "isPhysicsEnabled")), (jR = Ts.prototype).deleteCompoundImpostor ?? (jR.deleteCompoundImpostor = (0, xI.h)("Scene", "deleteCompoundImpostor")), (nR = Ts.prototype).removeReflectionProbe ?? (nR.removeReflectionProbe = (0, xI.h)("Scene", "removeReflectionProbe")), (ZR = Ts.prototype).addReflectionProbe ?? (ZR.addReflectionProbe = (0, xI.h)("Scene", "addReflectionProbe")), (LR = Ts.prototype).getBoundingBoxRenderer ?? (LR.getBoundingBoxRenderer = (0, xI.h)("Scene", "getBoundingBoxRenderer")), (CR = Ts.prototype).enableDepthRenderer ?? (CR.enableDepthRenderer = (0, xI.h)("Scene", "enableDepthRenderer")), (FR = Ts.prototype).disableDepthRenderer ?? (FR.disableDepthRenderer = (0, xI.h)("Scene", "disableDepthRenderer")), (iR = Ts.prototype).enableFluidRenderer ?? (iR.enableFluidRenderer = (0, xI.h)("Scene", "enableFluidRenderer")), (mR = Ts.prototype).disableFluidRenderer ?? (mR.disableFluidRenderer = (0, xI.h)("Scene", "disableFluidRenderer")), (VR = Ts.prototype).enableGeometryBufferRenderer ?? (VR.enableGeometryBufferRenderer = (0, xI.h)("Scene", "enableGeometryBufferRenderer")), (DR = Ts.prototype).disableGeometryBufferRenderer ?? (DR.disableGeometryBufferRenderer = (0, xI.h)("Scene", "disableGeometryBufferRenderer")), (BR = Ts.prototype).enableIblCdfGenerator ?? (BR.enableIblCdfGenerator = (0, xI.h)("Scene", "enableIblCdfGenerator")), (tR = Ts.prototype).disableIblCdfGenerator ?? (tR.disableIblCdfGenerator = (0, xI.h)("Scene", "disableIblCdfGenerator")), (fR = Ts.prototype).getOutlineRenderer ?? (fR.getOutlineRenderer = (0, xI.h)("Scene", "getOutlineRenderer")), (YR = Ts.prototype).enablePrePassRenderer ?? (YR.enablePrePassRenderer = (0, xI.h)("Scene", "enablePrePassRenderer")), (UR = Ts.prototype).disablePrePassRenderer ?? (UR.disablePrePassRenderer = (0, xI.h)("Scene", "disablePrePassRenderer")), (GR = Ts.prototype).enableSubSurfaceForPrePass ?? (GR.enableSubSurfaceForPrePass = (0, xI.h)("Scene", "enableSubSurfaceForPrePass")), (uR = Ts.prototype).disableSubSurfaceForPrePass ?? (uR.disableSubSurfaceForPrePass = (0, xI.h)("Scene", "disableSubSurfaceForPrePass")), (NR = Ts.prototype).pickSprite ?? (NR.pickSprite = (0, xI.h)("Scene", "pickSprite")), (aR = Ts.prototype).pickSpriteWithRay ?? (aR.pickSpriteWithRay = (0, xI.h)("Scene", "pickSpriteWithRay")), (oR = Ts.prototype).multiPickSprite ?? (oR.multiPickSprite = (0, xI.h)("Scene", "multiPickSprite")), (PR = Ts.prototype).multiPickSpriteWithRay ?? (PR.multiPickSpriteWithRay = (0, xI.h)("Scene", "multiPickSpriteWithRay")), (yR = Ts.prototype).setPointerOverSprite ?? (yR.setPointerOverSprite = (0, xI.h)("Scene", "setPointerOverSprite")), (hR = Ts.prototype).getPointerOverSprite ?? (hR.getPointerOverSprite = (0, xI.h)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(Ts.prototype, "mainSoundTrack") || Object.defineProperty(Ts.prototype, "mainSoundTrack", (0, xI.g)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(Ts.prototype, "soundTracks") || Object.defineProperty(Ts.prototype, "soundTracks", (0, xI.g)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(Ts.prototype, "audioEnabled") || Object.defineProperty(Ts.prototype, "audioEnabled", (0, xI.g)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(Ts.prototype, "headphone") || Object.defineProperty(Ts.prototype, "headphone", (0, xI.g)("Scene", "headphone")), Object.getOwnPropertyDescriptor(Ts.prototype, "audioListenerPositionProvider") || Object.defineProperty(Ts.prototype, "audioListenerPositionProvider", (0, xI.g)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(Ts.prototype, "audioListenerRotationProvider") || Object.defineProperty(Ts.prototype, "audioListenerRotationProvider", (0, xI.g)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(Ts.prototype, "audioPositioningRefreshRate") || Object.defineProperty(Ts.prototype, "audioPositioningRefreshRate", (0, xI.g)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(Ts.prototype, "selectionOctree") || Object.defineProperty(Ts.prototype, "selectionOctree", (0, xI.g)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(Ts.prototype, "debugLayer") || Object.defineProperty(Ts.prototype, "debugLayer", (0, xI.g)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(Ts.prototype, "gamepadManager") || Object.defineProperty(Ts.prototype, "gamepadManager", (0, xI.g)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(Ts.prototype, "simplificationQueue") || Object.defineProperty(Ts.prototype, "simplificationQueue", (0, xI.g)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(Ts.prototype, "onBeforePhysicsObservable") || Object.defineProperty(Ts.prototype, "onBeforePhysicsObservable", (0, xI.g)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(Ts.prototype, "onAfterPhysicsObservable") || Object.defineProperty(Ts.prototype, "onAfterPhysicsObservable", (0, xI.g)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(Ts.prototype, "reflectionProbes") || Object.defineProperty(Ts.prototype, "reflectionProbes", (0, xI.g)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(Ts.prototype, "forceShowBoundingBoxes") || Object.defineProperty(Ts.prototype, "forceShowBoundingBoxes", (0, xI.g)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(Ts.prototype, "depthPeelingRenderer") || Object.defineProperty(Ts.prototype, "depthPeelingRenderer", (0, xI.g)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(Ts.prototype, "useOrderIndependentTransparency") || Object.defineProperty(Ts.prototype, "useOrderIndependentTransparency", (0, xI.g)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(Ts.prototype, "fluidRenderer") || Object.defineProperty(Ts.prototype, "fluidRenderer", (0, xI.g)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(Ts.prototype, "geometryBufferRenderer") || Object.defineProperty(Ts.prototype, "geometryBufferRenderer", (0, xI.g)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(Ts.prototype, "iblCdfGenerator") || Object.defineProperty(Ts.prototype, "iblCdfGenerator", (0, xI.g)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(Ts.prototype, "prePassRenderer") || Object.defineProperty(Ts.prototype, "prePassRenderer", (0, xI.g)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(Ts.prototype, "subSurfaceConfiguration") || Object.defineProperty(Ts.prototype, "subSurfaceConfiguration", (0, xI.g)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(Ts.prototype, "spriteManagers") || Object.defineProperty(Ts.prototype, "spriteManagers", (0, xI.g)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(Ts.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(Ts.prototype, "onBeforeSpritesRenderingObservable", (0, xI.g)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(Ts.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(Ts.prototype, "onAfterSpritesRenderingObservable", (0, xI.g)("Scene", "onAfterSpritesRenderingObservable"))
  },
  43805: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI,
      i: () => QI
    });
    class WI {}
    WI.NAME_EFFECTLAYER = "EffectLayer", WI.NAME_LAYER = "Layer", WI.NAME_LENSFLARESYSTEM = "LensFlareSystem", WI.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", WI.NAME_PARTICLESYSTEM = "ParticleSystem", WI.NAME_GAMEPAD = "Gamepad", WI.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", WI.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", WI.NAME_PREPASSRENDERER = "PrePassRenderer", WI.NAME_DEPTHRENDERER = "DepthRenderer", WI.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", WI.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", WI.NAME_SPRITE = "Sprite", WI.NAME_SUBSURFACE = "SubSurface", WI.NAME_OUTLINERENDERER = "Outline", WI.NAME_PROCEDURALTEXTURE = "ProceduralTexture", WI.NAME_SHADOWGENERATOR = "ShadowGenerator", WI.NAME_OCTREE = "yMI", WI.NAME_PHYSICSENGINE = "PhysicsEngine", WI.NAME_AUDIO = "Audio", WI.NAME_FLUIDRENDERER = "FluidRenderer", WI.NAME_IBLCDFGENERATOR = "iblCDFGenerator", WI.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", WI.STEP_ISREADYFORMESH_EFFECTLAYER = 0, WI.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, WI.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, WI.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, WI.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, WI.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, WI.STEP_BEFORECAMERADRAW_PREPASS = 0, WI.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, WI.STEP_BEFORECAMERADRAW_LAYER = 2, WI.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, WI.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, WI.STEP_BEFORERENDERINGMESH_PREPASS = 0, WI.STEP_BEFORERENDERINGMESH_OUTLINE = 1, WI.STEP_AFTERRENDERINGMESH_PREPASS = 0, WI.STEP_AFTERRENDERINGMESH_OUTLINE = 1, WI.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, WI.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, WI.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, WI.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, WI.STEP_BEFORECLEAR_PREPASS = 1, WI.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, WI.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, WI.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, WI.STEP_AFTERCAMERADRAW_PREPASS = 0, WI.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, WI.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, WI.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, WI.STEP_AFTERCAMERADRAW_LAYER = 4, WI.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, WI.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, WI.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, WI.STEP_AFTERRENDER_AUDIO = 0, WI.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, WI.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, WI.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, WI.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, WI.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, WI.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, WI.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, WI.STEP_POINTERMOVE_SPRITE = 0, WI.STEP_POINTERDOWN_SPRITE = 0, WI.STEP_POINTERUP_SPRITE = 0;
    class QI extends Array {
      constructor(II) {
        super(...II)
      }
      static Create() {
        return Object.create(QI.prototype)
      }
      registerStep(II, RI, sI) {
        let WI, QI = 0;
        for (; QI < this.length; QI++) {
          if (WI = this[QI].index, II < WI) break
        }
        this.splice(QI, 0, {
          index: II,
          component: RI,
          action: sI.bind(RI)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  43623: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      h: () => gI,
      k: () => WI,
      l: () => QI,
      n: () => TI
    });

    function WI(II, RI, sI, WI, QI, TI) {
      function eI(II) {
        if (void 0 !== II && "function" !== typeof II) throw new TypeError("Function expected");
        return II
      }
      for (var gI, MI = WI.kind, OI = "getter" === MI ? "get" : "setter" === MI ? "set" : "value", lI = !RI && II ? WI.static ? II : II.prototype : null, AI = RI || (lI ? Object.getOwnPropertyDescriptor(lI, WI.name) : {}), cI = !1, zI = sI.length - 1; zI >= 0; zI--) {
        var JI = {};
        for (var qI in WI) JI[qI] = "access" === qI ? {} : WI[qI];
        for (var qI in WI.access) JI.access[qI] = WI.access[qI];
        JI.addInitializer = function(II) {
          if (cI) throw new TypeError("Cannot add initializers after decoration has completed");
          TI.push(eI(II || null))
        };
        var XI = (0, sI[zI])("accessor" === MI ? {
          get: AI.get,
          set: AI.set
        } : AI[OI], JI);
        if ("accessor" === MI) {
          if (void 0 === XI) continue;
          if (null === XI || "object" !== typeof XI) throw new TypeError("Object expected");
          (gI = eI(XI.get)) && (AI.get = gI), (gI = eI(XI.set)) && (AI.set = gI), (gI = eI(XI.init)) && QI.unshift(gI)
        } else(gI = eI(XI)) && ("field" === MI ? QI.unshift(gI) : AI[OI] = gI)
      }
      lI && Object.defineProperty(lI, WI.name, AI), cI = !0
    }

    function QI(II, RI, sI) {
      for (var WI = arguments.length > 2, QI = 0; QI < RI.length; QI++) sI = WI ? RI[QI].call(II, sI) : RI[QI].call(II);
      return WI ? sI : void 0
    }

    function TI(II, RI, sI) {
      return "symbol" === typeof RI && (RI = RI.description ? "[".concat(RI.description, "]") : ""), Object.defineProperty(II, "name", {
        configurable: !0,
        value: sI ? "".concat(sI, " ", RI) : RI
      })
    }
    Object.create;
    Object.create;

    function eI(II, RI, sI, WI) {
      if ("a" === sI && !WI) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof RI ? II !== RI || !WI : !RI.has(II)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === sI ? WI : "a" === sI ? WI.call(II) : WI ? WI.value : RI.get(II)
    }

    function gI(II, RI, sI, WI, QI) {
      if ("m" === WI) throw new TypeError("Private method is not writable");
      if ("a" === WI && !QI) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof RI ? II !== RI || !QI : !RI.has(II)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === WI ? QI.call(II, sI) : QI ? QI.value = sI : RI.set(II, sI), sI
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);