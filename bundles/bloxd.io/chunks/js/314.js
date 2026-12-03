export const id = 314;
export const ids = [314];
export const modules = {
  43903: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      g: () => LU,
      j: () => dU,
      n: () => NU
    });
    var tU = FU(43700),
      aU = FU(42047),
      gU = FU(43825),
      pU = FU(43744);
    class nU {
      get uZ() {
        return this._isDisposed
      }
      constructor(UU, uU, FU) {
        let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          gU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          nU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          NU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          dU = arguments.length > 7 ? arguments[7] : void 0,
          AU = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, pU.c)(), UU && UU.vY ? this._engine = UU.vY().uL() : this._engine = UU, this._updatable = FU, this._instanced = nU, this._divisor = dU || 1, this._label = AU, uU instanceof tU.c ? (this._data = null, this._buffer = uU) : (this._data = uU, this._buffer = null), this.byteStride = NU ? aU : aU * Float32Array.BYTES_PER_ELEMENT, gU || this.create()
      }
      createVertexBuffer(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          pU = arguments.length > 6 ? arguments[6] : void 0;
        const nU = gU ? uU : uU * Float32Array.BYTES_PER_ELEMENT,
          dU = tU ? gU ? tU : tU * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new NU(this._engine, this, UU, this._updatable, !0, dU, void 0 === aU ? this._instanced : aU, nU, FU, void 0, void 0, !0, this._divisor || pU)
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
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !UU && this._buffer || (UU = UU || this._data, UU && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, UU), this._data = UU) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(UU, this._label), this._data = UU) : this._buffer = this._engine.createVertexBuffer(UU, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
          aU.c.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(UU) {
        this.create(UU)
      }
      updateDirectly(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, UU, tU ? uU : uU * Float32Array.BYTES_PER_ELEMENT, FU ? FU * this.byteStride : void 0), this._data = 0 === uU && void 0 === FU ? UU : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class NU {
      get uZ() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(UU) {
        const uU = 0 != UU;
        this._instanceDivisor = UU, uU !== this._instanced && (this._instanced = uU, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const UU = this.getData();
        return UU ? Array.isArray(UU) ? UU.length / (this.byteStride / 4) - this.byteOffset / 4 : (UU.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(UU, uU, FU, tU, aU, pU, oU, WU, KU, xU) {
        let LU, eU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          bU = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          qU = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          CU = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = UU, "object" === typeof tU && null !== tU ? (LU = tU.updatable ?? !1, aU = tU.postponeInternalCreation, pU = tU.stride, oU = tU.instanced, WU = tU.offset, KU = tU.size, xU = tU.type, eU = tU.normalized ?? !1, bU = tU.useBytes ?? !1, qU = tU.divisor ?? 1, CU = tU.takeBufferOwnership ?? !1, this._label = tU.label) : LU = !!tU, uU instanceof nU ? (this._buffer = uU, this._ownsBuffer = CU) : (this._buffer = new nU(UU, uU, LU, pU, aU, oU, bU, qU, this._label), this._ownsBuffer = !0), this.uniqueId = NU._Counter++, this._kind = FU, void 0 === xU) {
          const UU = this.getData();
          this.type = UU ? AU(UU) : NU.FLOAT
        } else this.type = xU;
        const vU = (0, gU.t)(this.type);
        bU ? (this._size = KU || (pU ? pU / vU : dU(FU)), this.byteStride = pU || this._buffer.byteStride || this._size * vU, this.byteOffset = WU || 0) : (this._size = KU || pU || dU(FU), this.byteStride = pU ? pU * vU : this._buffer.byteStride || this._size * vU, this.byteOffset = (WU || 0) * vU), this.normalized = eU, this._instanced = void 0 !== oU && oU, this._instanceDivisor = oU ? qU : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(UU) {
        switch (UU) {
          case NU.BYTE:
            return 0;
          case NU.UNSIGNED_BYTE:
            return 1;
          case NU.SHORT:
            return 2;
          case NU.UNSIGNED_SHORT:
            return 3;
          case NU.INT:
            return 4;
          case NU.UNSIGNED_INT:
            return 5;
          case NU.FLOAT:
            return 6;
          case NU.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${UU}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (NU._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(UU, uU) {
        const FU = this.getData();
        return FU ? (0, gU.p)(FU, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, UU, uU) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, gU.t)(this.type)
      }
      ggU() {
        return this.byteOffset / (0, gU.t)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, gU.t)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(UU) {
        this._buffer.create(UU), this._alignBuffer()
      }
      update(UU) {
        this._buffer.update(UU), this._alignBuffer()
      }
      updateDirectly(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(UU, uU, void 0, FU), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(UU, uU) {
        (0, gU.k)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, UU, this.normalized, ((UU, FU) => {
          for (let tU = 0; tU < this._size; tU++) uU(UU[tU], FU + tU)
        }))
      }
      _alignBuffer() {}
    }

    function dU(UU) {
      switch (UU) {
        case NU.UVKind:
        case NU.UV2Kind:
        case NU.UV3Kind:
        case NU.UV4Kind:
        case NU.UV5Kind:
        case NU.UV6Kind:
          return 2;
        case NU.NormalKind:
        case NU.PositionKind:
          return 3;
        case NU.ColorKind:
        case NU.ColorInstanceKind:
        case NU.MatricesIndicesKind:
        case NU.MatricesIndicesExtraKind:
        case NU.MatricesWeightsKind:
        case NU.MatricesWeightsExtraKind:
        case NU.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + UU + "'")
      }
    }

    function AU(UU) {
      return UU instanceof Int8Array ? NU.BYTE : UU instanceof Uint8Array ? NU.UNSIGNED_BYTE : UU instanceof Int16Array ? NU.SHORT : UU instanceof Uint16Array ? NU.UNSIGNED_SHORT : UU instanceof Int32Array ? NU.INT : UU instanceof Uint32Array ? NU.UNSIGNED_INT : NU.FLOAT
    }

    function oU(UU) {
      return (0, gU.t)(UU)
    }

    function WU(UU, uU, FU, tU, aU, pU, nU, NU) {
      (0, gU.k)(UU, uU, FU, tU, aU, pU, nU, ((UU, uU) => {
        for (let FU = 0; FU < tU; FU++) NU(UU[FU], uU + FU)
      }))
    }

    function KU(UU, uU, FU, tU, aU, pU, nU, NU) {
      return (0, gU.p)(UU, uU, FU, tU, aU, pU, nU, NU)
    }
    NU._Counter = 0, NU.BYTE = 5120, NU.UNSIGNED_BYTE = 5121, NU.SHORT = 5122, NU.UNSIGNED_SHORT = 5123, NU.INT = 5124, NU.UNSIGNED_INT = 5125, NU.FLOAT = 5126, NU.HALF_FLOAT = 5131, NU.PositionKind = "position", NU.NormalKind = "normal", NU.TangentKind = "tangent", NU.UVKind = "uv", NU.UV2Kind = "uv2", NU.UV3Kind = "uv3", NU.UV4Kind = "uv4", NU.UV5Kind = "uv5", NU.UV6Kind = "uv6", NU.ColorKind = "color", NU.ColorInstanceKind = "instanceColor", NU.MatricesIndicesKind = "matricesIndices", NU.MatricesWeightsKind = "matricesWeights", NU.MatricesIndicesExtraKind = "matricesIndicesExtra", NU.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let xU = !1;

    function LU() {
      xU || (xU = !0, NU.DeduceStride = dU, NU.GetDataType = AU, NU.GetTypeByteLength = oU, NU.ForEach = WU, NU.GetFloatData = KU)
    }
  },
  43700: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    class tU {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = tU._Counter++
      }
    }
    tU._Counter = 0
  },
  43899: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU
    });
    var tU = FU(40401),
      aU = FU(43903);
    class gU {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || uU && !this.pickedMesh.isVerticesDataPresent(aU.n.NormalKind)) return null;
        let FU, gU = this.pickedMesh.WpU();
        0 === gU?.length && (gU = null);
        const pU = tU.m.tL[0],
          nU = tU.m.tL[1],
          NU = tU.m.tL[2];
        if (uU) {
          const UU = this.pickedMesh.getVerticesData(aU.n.NormalKind);
          let uU = gU ? tU.p.FromArrayToRef(UU, 3 * gU[3 * this.faceId], pU) : pU.lFU(UU[3 * this.faceId * 3], UU[3 * this.faceId * 3 + 1], UU[3 * this.faceId * 3 + 2]),
            dU = gU ? tU.p.FromArrayToRef(UU, 3 * gU[3 * this.faceId + 1], nU) : nU.lFU(UU[3 * (3 * this.faceId + 1)], UU[3 * (3 * this.faceId + 1) + 1], UU[3 * (3 * this.faceId + 1) + 2]),
            AU = gU ? tU.p.FromArrayToRef(UU, 3 * gU[3 * this.faceId + 2], NU) : NU.lFU(UU[3 * (3 * this.faceId + 2)], UU[3 * (3 * this.faceId + 2) + 1], UU[3 * (3 * this.faceId + 2) + 2]);
          uU = uU.scale(this.bu), dU = dU.scale(this.bv), AU = AU.scale(1 - this.bu - this.bv), FU = new tU.p(uU.x + dU.x + AU.x, uU.y + dU.y + AU.y, uU.z + dU.z + AU.z)
        } else {
          const UU = this.pickedMesh.getVerticesData(aU.n.PositionKind),
            uU = gU ? tU.p.FromArrayToRef(UU, 3 * gU[3 * this.faceId], pU) : pU.lFU(UU[3 * this.faceId * 3], UU[3 * this.faceId * 3 + 1], UU[3 * this.faceId * 3 + 2]),
            dU = gU ? tU.p.FromArrayToRef(UU, 3 * gU[3 * this.faceId + 1], nU) : nU.lFU(UU[3 * (3 * this.faceId + 1)], UU[3 * (3 * this.faceId + 1) + 1], UU[3 * (3 * this.faceId + 1) + 2]),
            AU = gU ? tU.p.FromArrayToRef(UU, 3 * gU[3 * this.faceId + 2], NU) : NU.lFU(UU[3 * (3 * this.faceId + 2)], UU[3 * (3 * this.faceId + 2) + 1], UU[3 * (3 * this.faceId + 2) + 2]),
            oU = uU.subtract(dU),
            WU = AU.subtract(dU);
          FU = tU.p.Cross(oU, WU)
        }
        const dU = (UU, uU) => {
          if (-1 !== this.thinInstanceIndex) {
            const FU = UU._thinInstanceDataStorage.matrixData,
              aU = this.thinInstanceIndex << 4;
            if (FU && FU.length > aU) {
              const UU = tU.m.Matrix[0];
              tU.e.FromArrayToRef(FU, aU, UU), tU.p.TransformNormalToRef(uU, UU, uU)
            }
          }
          let FU = UU.getWorldMatrix();
          UU.nonUniformScaling && (tU.m.Matrix[0].XM(FU), FU = tU.m.Matrix[0], FU.setTranslationFromFloats(0, 0, 0), FU.invert(), FU.transposeToRef(tU.m.Matrix[1]), FU = tU.m.Matrix[1]), tU.p.TransformNormalToRef(uU, FU, uU)
        };
        if (UU && dU(this.pickedMesh, FU), this.ray) {
          const uU = tU.m.tL[0].XM(FU);
          UU || dU(this.pickedMesh, uU), tU.p.Dot(uU, this.ray.direction) > 0 && FU.negateInPlace()
        }
        return FU.normalize(), FU
      }
      getTextureCoordinates() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aU.n.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(UU)) return null;
        const uU = this.pickedMesh.WpU();
        if (!uU) return null;
        const FU = this.pickedMesh.getVerticesData(UU);
        if (!FU) return null;
        let gU = tU.n.FromArray(FU, 2 * uU[3 * this.faceId]),
          pU = tU.n.FromArray(FU, 2 * uU[3 * this.faceId + 1]),
          nU = tU.n.FromArray(FU, 2 * uU[3 * this.faceId + 2]);
        return gU = gU.scale(this.bu), pU = pU.scale(this.bv), nU = nU.scale(1 - this.bu - this.bv), new tU.n(gU.x + pU.x + nU.x, gU.y + pU.y + nU.y)
      }
    }
  },
  43744: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU
    });
    var tU = FU(43626);
    let aU = !1;

    function gU() {
      aU || (aU = !0, tU.ThinEngine.prototype.updateDynamicIndexBuffer = function(UU, uU) {
        let FU;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(UU), FU = UU.is32Bits ? uU instanceof Uint32Array ? uU : new Uint32Array(uU) : uU instanceof Uint16Array ? uU : new Uint16Array(uU), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, FU, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, tU.ThinEngine.prototype.updateDynamicVertexBuffer = function(UU, uU, FU, tU) {
        this.bindArrayBuffer(UU), void 0 === FU && (FU = 0);
        const aU = uU.byteLength || uU.length;
        void 0 === tU || tU >= aU && 0 === FU ? uU instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, FU, new Float32Array(uU)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, FU, uU) : uU instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, FU, new Float32Array(uU).subarray(0, tU / 4)) : (uU = ArrayBuffer.isView(uU) ? new Uint8Array(uU.buffer, uU.byteOffset, tU) : new Uint8Array(uU, 0, tU), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, FU, uU)), this._resetVertexBufferBinding()
      })
    }
  },
  43708: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    class tU {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          uU = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = uU, !UU && (UU = uU.createTexture(), !UU)) throw new Error("Unable to create webGL texture");
        this.set(UU)
      }
      setUsage() {}
      set(UU) {
        this._webGLTexture = UU
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(UU) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(UU)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const UU of this._MSAARenderBuffers) this._context.deleteRenderbuffer(UU);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[UU] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  43673: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => qU
    });
    var tU = FU(40427),
      aU = FU(43629),
      gU = FU(40425),
      pU = FU(42047),
      nU = FU(40420),
      NU = FU(43681);
    class dU {
      constructor() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, UU && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(UU) {
        this._zOffset !== UU && (this._zOffset = UU, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(UU) {
        this._zOffsetUnits !== UU && (this._zOffsetUnits = UU, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(UU) {
        this._cullFace !== UU && (this._cullFace = UU, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(UU) {
        this._cull !== UU && (this._cull = UU, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(UU) {
        this._depthFunc !== UU && (this._depthFunc = UU, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(UU) {
        this._depthMask !== UU && (this._depthMask = UU, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(UU) {
        this._depthTest !== UU && (this._depthTest = UU, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(UU) {
        this._frontFace !== UU && (this._frontFace = UU, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(UU) {
        this.isDirty && (this._isCullDirty && (this.cull ? UU.enable(UU.CULL_FACE) : UU.disable(UU.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (UU.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (UU.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? UU.enable(UU.DEPTH_TEST) : UU.disable(UU.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (UU.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (UU.enable(UU.POLYGON_OFFSET_FILL), UU.polygonOffset(this.zOffset, this.zOffsetUnits)) : UU.disable(UU.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (UU.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class AU {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(UU) {
        this._func !== UU && (this._func = UU, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(UU) {
        this._backFunc !== UU && (this._backFunc = UU, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(UU) {
        this._funcRef !== UU && (this._funcRef = UU, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(UU) {
        this._funcMask !== UU && (this._funcMask = UU, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(UU) {
        this._opStencilFail !== UU && (this._opStencilFail = UU, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(UU) {
        this._opDepthFail !== UU && (this._opDepthFail = UU, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(UU) {
        this._opStencilDepthPass !== UU && (this._opStencilDepthPass = UU, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(UU) {
        this._backOpStencilFail !== UU && (this._backOpStencilFail = UU, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(UU) {
        this._backOpDepthFail !== UU && (this._backOpDepthFail = UU, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(UU) {
        this._backOpStencilDepthPass !== UU && (this._backOpStencilDepthPass = UU, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(UU) {
        this._mask !== UU && (this._mask = UU, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(UU) {
        this._enabled !== UU && (this._enabled = UU, this._isStencilTestDirty = !0)
      }
      constructor() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, UU && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(UU) {
        if (!UU) return;
        const uU = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = uU ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = uU ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = uU ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = uU ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = uU ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = uU ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = uU ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = uU ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = uU ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = uU ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = uU ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = uU ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? UU.enable(UU.STENCIL_TEST) : UU.disable(UU.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (UU.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (UU.stencilFuncSeparate(UU.FRONT, this.func, this.funcRef, this.funcMask), UU.stencilFuncSeparate(UU.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (UU.stencilOpSeparate(UU.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), UU.stencilOpSeparate(UU.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class oU {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = oU.ALWAYS, this.opStencilFail = oU.KEEP, this.opDepthFail = oU.KEEP, this.opStencilDepthPass = oU.REPLACE, this.backFunc = oU.ALWAYS, this.backOpStencilFail = oU.KEEP, this.backOpDepthFail = oU.KEEP, this.backOpStencilDepthPass = oU.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(UU) {
        this.func = UU
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(UU) {
        this.backFunc = UU
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(UU) {
        this.funcRef = UU
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(UU) {
        this.funcMask = UU
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(UU) {
        this.opStencilFail = UU
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(UU) {
        this.opDepthFail = UU
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(UU) {
        this.opStencilDepthPass = UU
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(UU) {
        this.backOpStencilFail = UU
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(UU) {
        this.backOpDepthFail = UU
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(UU) {
        this.backOpStencilDepthPass = UU
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(UU) {
        this.mask = UU
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(UU) {
        this.enabled = UU
      }
    }
    oU.ALWAYS = 519, oU.KEEP = 7680, oU.REPLACE = 7681;
    var WU = FU(43684),
      KU = FU(43658),
      xU = FU(43616),
      LU = FU(43644),
      eU = FU(43654);

    function bU(UU, uU) {
      if (uU) {
        const {
          requestAnimationFrame: FU
        } = uU;
        if ("function" === typeof FU) return FU(UU)
      }
      if ((0, LU.l)()) {
        const {
          requestAnimationFrame: FU
        } = uU || window;
        if ("function" === typeof FU) return FU(UU)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(UU);
      return setTimeout(UU, 16)
    }
    class qU {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(UU) {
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
      get NpU() {
        return this._useReverseDepthBuffer
      }
      set NpU(UU) {
        UU !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = UU, this._depthCullingState.depthFunc = UU ? 518 : 515)
      }
      setColorWrite(UU) {
        UU !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = UU)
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
      _getGlobalDefines(UU) {
        if (UU) return this.isNDCHalfZRange ? UU.IS_NDC_HALF_ZRANGE = "" : delete UU.IS_NDC_HALF_ZRANGE, this.NpU ? UU.USE_REVERSE_DEPTHBUFFER = "" : delete UU.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? UU.USE_EXACT_SRGB_CONVERSIONS = "" : delete UU.USE_EXACT_SRGB_CONVERSIONS);
        {
          let UU = "";
          return this.isNDCHalfZRange && (UU += "#define IS_NDC_HALF_ZRANGE"), this.NpU && (UU && (UU += "\n"), UU += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (UU && (UU += "\n"), UU += "#define USE_EXACT_SRGB_CONVERSIONS"), UU
        }
      }
      _rebuildInternalTextures() {
        const UU = this._internalTexturesCache.slice();
        for (const uU of UU) uU._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const UU = this._renderTargetWrapperCache.slice();
        for (const uU of UU) uU.textures?.some((UU => 15 === UU.source)) || uU._rebuild()
      }
      _rebuildEffects() {
        for (const UU in this._compiledEffects) {
          const uU = this._compiledEffects[UU];
          uU._pipelineContext = null, uU._prepareEffect()
        }
        aU.b.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        pU.c.Warn(this.name + " context successfully restored."), this.UL.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(UU) {
        setTimeout((() => {
          this._clearEmptyResources();
          const uU = this._depthCullingState.depthTest,
            FU = this._depthCullingState.depthFunc,
            tU = this._depthCullingState.depthMask,
            aU = this._stencilState.stencilTest;
          UU(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = uU, this._depthCullingState.depthFunc = FU, this._depthCullingState.depthMask = tU, this._stencilState.stencilTest = aU, this._flagContextRestored()
        }), 0)
      }
      get uZ() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(UU) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(UU) {}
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
          const UU = new Uint8Array(4),
            uU = [UU, UU, UU, UU, UU, UU];
          this._emptyCubeTexture = this.createRawCubeTexture(uU, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(UU) {
        this._framebufferDimensionsObject = UU
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(UU) {
        if (!UU) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const uU = this._activeRenderLoops.indexOf(UU);
        uU >= 0 && (this._activeRenderLoops.splice(uU, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: UU
            } = this.customAnimationFrameRequester;
            UU && UU(this.customAnimationFrameRequester.aL), delete this.customAnimationFrameRequester.aL
          }
        } else if (0 !== this._frameHandler) {
          const UU = this._frameHandler;
          if (this._frameHandler = 0, (0, LU.l)()) {
            const {
              cancelAnimationFrame: uU
            } = this.getHostWindow() || window;
            if ("function" === typeof uU) return uU(UU)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(UU);
          return clearTimeout(UU)
        }
      }
      gJ() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      jo() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(UU) {
        this._maxFPS = UU, void 0 !== UU && (this._minFrameTime = UU <= 0 ? Number.MAX_VALUE : 1e3 / UU)
      }
      _isOverFrameTime(UU) {
        if (!UU || void 0 === this._maxFPS) return !1;
        const uU = UU - this._lastFrameTime;
        return this._lastFrameTime = UU, this._renderAccumulator += uU, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(UU) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(UU)) {
          let UU = !0;
          (this.uZ || !this.renderEvenInBackground && this._windowIsBackground) && (UU = !1), UU && (this.gJ(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.jo())
        }
      }
      _renderLoop(UU) {
        this._processFrame(UU), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let UU = 0; UU < this._activeRenderLoops.length; UU++) {
          (0, this._activeRenderLoops[UU])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(UU, uU) {
        return bU(UU, uU)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.aL = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.aL) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(UU) {
        -1 === this._activeRenderLoops.indexOf(UU) && (this._activeRenderLoops.push(UU), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(UU) {
        this._depthCullingState.depthTest = UU
      }
      setZOffset(UU) {
        this._depthCullingState.zOffset = this.NpU ? -UU : UU
      }
      getZOffset() {
        const UU = this._depthCullingState.zOffset;
        return this.NpU ? -UU : UU
      }
      setZOffsetUnits(UU) {
        this._depthCullingState.zOffsetUnits = this.NpU ? -UU : UU
      }
      getZOffsetUnits() {
        const UU = this._depthCullingState.zOffsetUnits;
        return this.NpU ? -UU : UU
      }
      getHostWindow() {
        return (0, LU.l)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(UU) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const UU of this.scenes) UU._rebuildTextures();
        for (const UU of this._virtualScenes) UU._rebuildTextures()
      }
      _releaseRenderTargetWrapper(UU) {
        const uU = this._renderTargetWrapperCache.indexOf(UU); - 1 !== uU && this._renderTargetWrapperCache.splice(uU, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(UU, uU, FU) {
        const tU = uU || this.getRenderWidth(),
          aU = FU || this.getRenderHeight(),
          gU = UU.x || 0,
          pU = UU.y || 0;
        this._cachedViewport = UU, this._viewport(gU * tU, pU * aU, tU * UU.width, aU * UU.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(UU) {
        return new Path2D(UU)
      }
      get description() {
        let UU = this.name + this.version;
        return this._caps.parallelShaderCompile && (UU += " - Parallel shader compilation"), UU
      }
      _createTextureBase(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          nU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          NU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          dU = arguments.length > 7 ? arguments[7] : void 0,
          AU = arguments.length > 8 ? arguments[8] : void 0,
          oU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          WU = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          KU = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          LU = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          eU = arguments.length > 13 ? arguments[13] : void 0,
          bU = arguments.length > 14 ? arguments[14] : void 0,
          CU = arguments.length > 15 ? arguments[15] : void 0;
        const vU = "data:" === (UU = UU || "").substring(0, 5),
          iU = "blob:" === UU.substring(0, 5),
          sU = vU && -1 !== UU.indexOf(";base64,"),
          GU = WU || new xU.b(this, 1);
        GU !== WU && (GU.label = UU.substring(0, 60));
        const PU = UU;
        !this._transformTextureUrl || sU || WU || oU || (UU = this._transformTextureUrl(UU)), PU !== UU && (GU._originalUrl = PU);
        const hU = UU.lastIndexOf(".");
        let EU = LU || (hU > -1 ? UU.substring(hU).toLowerCase() : "");
        EU.indexOf("?") > -1 && (EU = EU.split("?")[0]);
        const yU = qU.GetCompatibleTextureLoader(EU, eU);
        tU && tU.addPendingData(GU), GU.url = UU, GU.generateMipMaps = !uU, GU.samplingMode = aU, GU.invertY = FU, GU._useSRGBBuffer = this._getUseSRGBBuffer(!!CU, uU), this._doNotHandleContextLost || (GU._buffer = oU);
        let cU = null;
        nU && !WU && (cU = GU.onLoadedObservable.add(nU)), WU || this._internalTexturesCache.push(GU);
        const zU = (FU, WU) => {
          tU && tU.removePendingData(GU), UU === PU ? (cU && GU.onLoadedObservable.remove(cU), gU.e.UseFallbackTexture && UU !== gU.e.FallbackTexture && this._createTextureBase(gU.e.FallbackTexture, uU, GU.invertY, tU, aU, null, NU, dU, AU, oU, GU), FU = (FU || "Unknown error") + (gU.e.UseFallbackTexture ? " - Fallback texture was used" : ""), GU.onErrorObservable.notifyObservers({
            message: FU,
            exception: WU
          }), NU && NU(FU, WU)) : (pU.c.Warn(`Failed to load ${UU}, falling back to ${PU}`), this._createTextureBase(PU, uU, GU.invertY, tU, aU, nU, NU, dU, AU, oU, GU, KU, LU, eU, bU, CU))
        };
        if (yU) {
          const uU = async UU => {
            (await yU).loadData(UU, GU, ((UU, uU, FU, gU, pU, nU) => {
              nU ? zU("TextureLoader failed to load data") : dU(GU, EU, tU, {
                width: UU,
                height: uU
              }, GU.invertY, !FU, gU, (() => (pU(), !1)), aU)
            }), bU)
          };
          if (oU) {
            const UU = async UU => {
              try {
                await uU(UU)
              } catch (FU) {
                zU("Failed to parse texture data", FU)
              }
            };
            oU instanceof ArrayBuffer ? UU(new Uint8Array(oU)) : ArrayBuffer.isView(oU) ? UU(oU) : NU && NU("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(UU, (async UU => {
            try {
              await uU(new Uint8Array(UU))
            } catch (FU) {
              zU("Failed to parse texture data", FU)
            }
          }), void 0, tU ? tU.offlineProvider : void 0, !0, ((UU, uU) => {
            zU("Unable to load " + (UU && UU.responseURL, uU))
          }))
        } else {
          const FU = UU => {
            iU && !this._doNotHandleContextLost && (GU._buffer = UU), dU(GU, EU, tU, UU, GU.invertY, uU, !1, AU, aU)
          };
          !vU || sU ? oU && ("string" === typeof oU.decoding || oU.close) ? FU(oU) : qU._FileToolsLoadImage(UU || "", FU, zU, tU ? tU.offlineProvider : null, eU, GU.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof oU || oU instanceof ArrayBuffer || ArrayBuffer.isView(oU) || oU instanceof Blob ? qU._FileToolsLoadImage(oU, FU, zU, tU ? tU.offlineProvider : null, eU, GU.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : oU && FU(oU)
        }
        return GU
      }
      _rebuildBuffers() {
        for (const UU of this._uniformBuffers) UU._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, LU.f)() ? document : null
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
        for (const UU in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, UU) && (this._boundTexturesCache[UU] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(UU) {
        this._name = UU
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
      setHardwareScalingLevel(UU) {
        this._hardwareScalingLevel = UU, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(UU) {
        this._doNotHandleContextLost = UU
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(UU, uU, FU) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new dU, this._stencilStateComposer = new AU, this._stencilState = new oU, this._alphaState = new WU.c(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new tU.c, this.onCanvasFocusObservable = new tU.c, this.onNewSceneAddedObservable = new tU.c, this.onResizeObservable = new tU.c, this.onCanvasPointerOutObservable = new tU.c, this.onEffectErrorObservable = new tU.c, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new tU.c, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = UU => this._renderLoop(UU), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new tU.c, this.onAfterShaderCompilationObservable = new tU.c, this.onBeginFrameObservable = new tU.c, this.onEndFrameObservable = new tU.c, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new tU.c, this.UL = new tU.c, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.EY = new tU.c, this.onReleaseEffectsObservable = new tU.c, gU.e.Instances.push(this), this.startTime = NU.b.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, nU.e.SetMatrixPrecision(!!uU.useLargeWorldRendering || !!uU.useHighPrecisionMatrix), (0, LU.j)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), uU.antialias = UU ?? uU.antialias, uU.deterministicLockstep = uU.deterministicLockstep ?? !1, uU.lockstepMaxSteps = uU.lockstepMaxSteps ?? 4, uU.timeStep = uU.timeStep ?? 1 / 60, uU.stencil = uU.stencil ?? !0, this._audioContext = uU.audioEngineOptions?.audioContext ?? null, this._audioDestination = uU.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = uU.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!uU.doNotHandleContextLost, this._isStencilEnable = !!uU.stencil, this.useExactSrgbConversions = uU.useExactSrgbConversions ?? !1, this.canvasTabIndex = uU.canvasTabIndex ?? this.canvasTabIndex;
        const aU = (0, LU.l)() && window.devicePixelRatio || 1,
          pU = uU.limitDeviceRatio || aU;
        FU = FU || uU.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = FU, this._hardwareScalingLevel = FU ? 1 / Math.min(pU, aU) : 1, this._lastDevicePixelRatio = aU, this._creationOptions = uU
      }
      resize() {
        let UU, uU, FU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const UU = (0, LU.l)() && window.devicePixelRatio || 1,
            uU = this._lastDevicePixelRatio / UU;
          this._lastDevicePixelRatio = UU, this._hardwareScalingLevel *= uU
        }
        if ((0, LU.l)() && (0, LU.f)())
          if (this._renderingCanvas) {
            const FU = this._renderingCanvas.getBoundingClientRect?.();
            UU = this._renderingCanvas.clientWidth || FU?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, uU = this._renderingCanvas.clientHeight || FU?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else UU = window.innerWidth, uU = window.innerHeight;
        else UU = this._renderingCanvas ? this._renderingCanvas.width : 100, uU = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(UU / this._hardwareScalingLevel, uU / this._hardwareScalingLevel, FU)
      }
      setSize(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (UU |= 0, uU |= 0, !FU && this._renderingCanvas.width === UU && this._renderingCanvas.height === uU) return !1;
        if (this._renderingCanvas.width = UU, this._renderingCanvas.height = uU, this.scenes) {
          for (let UU = 0; UU < this.scenes.length; UU++) {
            const uU = this.scenes[UU];
            for (let UU = 0; UU < uU.cameras.length; UU++) {
              uU.cameras[UU]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU, oU) {
        throw (0, KU.i)("engine.rawTexture")
      }
      createRawCubeTexture(UU, uU, FU, tU, aU, gU, pU, nU) {
        throw (0, KU.i)("engine.rawTexture")
      }
      createRawTexture3D(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
        throw (0, KU.i)("engine.rawTexture")
      }
      createRawTexture2DArray(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU, oU) {
        throw (0, KU.i)("engine.rawTexture")
      }
      _sharedInit(UU) {
        this._renderingCanvas = UU
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const UU = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== UU.indexOf("Mobile") || -1 !== UU.indexOf("Mac") && (0, LU.f)() && "ontouchend" in document
        }, this._checkForMobile(), (0, LU.l)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(UU) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(UU, !1)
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
      _createImageBitmapFromSource(UU, uU) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(UU, uU) {
        return createImageBitmap(UU, uU)
      }
      resizeImageBitmap(UU, uU, FU) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(UU) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(UU, uU) {
        if ("undefined" === typeof document) return new OffscreenCanvas(UU, uU);
        const FU = document.createElement("canvas");
        return FU.width = UU, FU.height = uU, FU
      }
      createCanvas(UU, uU) {
        return qU._CreateCanvas(UU, uU)
      }
      static _FileToolsLoadImage(UU, uU, FU, tU, aU, gU, pU) {
        if (!eU.c.loadImage) throw (0, KU.i)("FileTools");
        return eU.c.loadImage(UU, uU, FU, tU, aU, gU, pU)
      }
      _loadFile(UU, uU, FU, tU, aU, gU) {
        const pU = (0, eU.m)(UU, uU, FU, tU, aU, gU);
        return this._activeRequests.push(pU), pU.onCompleteObservable.add((() => {
          const UU = this._activeRequests.indexOf(pU); - 1 !== UU && this._activeRequests.splice(UU, 1)
        })), pU
      }
      static _FileToolsLoadFile(UU, uU, FU, tU, aU, gU) {
        if (eU.c.loadFile) return eU.c.loadFile(UU, uU, FU, tU, aU, gU);
        throw (0, KU.i)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), aU.b.ResetCache();
        for (const uU of this._activeRequests) uU.abort();
        this._boundRenderFunction = null, this.EY.notifyObservers(this), this.EY.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, LU.l)() && window.removeEventListener("resize", this._checkForMobile);
        const UU = gU.e.Instances.indexOf(this);
        UU >= 0 && gU.e.Instances.splice(UU, 1), gU.e.Instances.length || (gU.e.OnEnginesDisposedObservable.notifyObservers(this), gU.e.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(UU) {
        throw (0, KU.i)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(UU, uU) {
        for (let FU = 0; FU < gU.e.Instances.length; FU++) {
          const tU = gU.e.Instances[FU];
          for (let FU = 0; FU < tU.scenes.length; FU++) tU.scenes[FU].markAllMaterialsAsDirty(UU, uU)
        }
      }
      static GetCompatibleTextureLoader(UU, uU) {
        return null
      }
    }
    qU._RenderPassIdCounter = 0, qU._RescalePostProcessFactory = null, qU.CollisionsEpsilon = .001, qU.QueueNewFrame = bU
  },
  43635: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    class tU {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tU.ShadersRepository : tU.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tU.ShadersStore : tU.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tU.IncludesShadersStore : tU.IncludesShadersStoreWGSL
      }
    }
    tU.ShadersRepository = "src/Shaders/", tU.ShadersStore = {}, tU.IncludesShadersStore = {}, tU.ShadersRepositoryWGSL = "src/ShadersWGSL/", tU.ShadersStoreWGSL = {}, tU.IncludesShadersStoreWGSL = {}
  },
  43650: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU,
      f: () => CU,
      j: () => xU,
      n: () => KU,
      p: () => LU,
      s: () => qU,
      t: () => oU,
      x: () => dU,
      A: () => AU,
      B: () => NU,
      F: () => nU
    });
    class tU {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(UU) {
        UU && this.program && UU(this.program)
      }
      setEngine(UU) {
        this.engine = UU
      }
      _fillEffectInformation(UU, uU, FU, tU, aU, gU, pU, nU) {
        const NU = this.engine;
        if (NU.supportsUniformBuffers)
          for (const AU in uU) UU.bindUniformBlock(AU, uU[AU]);
        let dU;
        for (this.engine.getUniforms(this, FU).forEach(((UU, uU) => {
            tU[FU[uU]] = UU
          })), this._uniforms = tU, dU = 0; dU < aU.length; dU++) {
          null == UU.getUniform(aU[dU]) && (aU.splice(dU, 1), dU--)
        }
        aU.forEach(((UU, uU) => {
          gU[UU] = uU
        }));
        for (const AU of NU.getAttributes(this, pU)) nU.push(AU)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(UU, uU) {
        const FU = this._valueCache[UU],
          tU = uU.updateFlag;
        if (void 0 !== FU && FU === tU) return !1;
        const aU = uU.opU();
        let gU = this._matrixValueCache[UU];
        if (void 0 !== FU && null !== FU && void 0 !== gU) {
          let uU = !0;
          for (let UU = 15; UU >= 0; UU--)
            if (gU[UU] !== aU[UU]) {
              uU = !1;
              break
            } if (uU) return this._valueCache[UU] = tU, !1
        }
        return void 0 === gU && (gU = this._matrixValueCache[UU] = new Float32Array(16)), gU.set(aU), this._valueCache[UU] = tU, !0
      }
      _cacheFloat2(UU, uU, FU) {
        let tU = this._valueCache[UU];
        if (!tU || 2 !== tU.length) return tU = [uU, FU], this._valueCache[UU] = tU, !0;
        let aU = !1;
        return tU[0] !== uU && (tU[0] = uU, aU = !0), tU[1] !== FU && (tU[1] = FU, aU = !0), aU
      }
      _cacheFloat3(UU, uU, FU, tU) {
        let aU = this._valueCache[UU];
        if (!aU || 3 !== aU.length) return aU = [uU, FU, tU], this._valueCache[UU] = aU, !0;
        let gU = !1;
        return aU[0] !== uU && (aU[0] = uU, gU = !0), aU[1] !== FU && (aU[1] = FU, gU = !0), aU[2] !== tU && (aU[2] = tU, gU = !0), gU
      }
      _cacheFloat4(UU, uU, FU, tU, aU) {
        let gU = this._valueCache[UU];
        if (!gU || 4 !== gU.length) return gU = [uU, FU, tU, aU], this._valueCache[UU] = gU, !0;
        let pU = !1;
        return gU[0] !== uU && (gU[0] = uU, pU = !0), gU[1] !== FU && (gU[1] = FU, pU = !0), gU[2] !== tU && (gU[2] = tU, pU = !0), gU[3] !== aU && (gU[3] = aU, pU = !0), pU
      }
      setInt(UU, uU) {
        const FU = this._valueCache[UU];
        void 0 !== FU && FU === uU || this.engine.setInt(this._uniforms[UU], uU) && (this._valueCache[UU] = uU)
      }
      setInt2(UU, uU, FU) {
        this._cacheFloat2(UU, uU, FU) && (this.engine.setInt2(this._uniforms[UU], uU, FU) || (this._valueCache[UU] = null))
      }
      setInt3(UU, uU, FU, tU) {
        this._cacheFloat3(UU, uU, FU, tU) && (this.engine.setInt3(this._uniforms[UU], uU, FU, tU) || (this._valueCache[UU] = null))
      }
      setInt4(UU, uU, FU, tU, aU) {
        this._cacheFloat4(UU, uU, FU, tU, aU) && (this.engine.setInt4(this._uniforms[UU], uU, FU, tU, aU) || (this._valueCache[UU] = null))
      }
      setIntArray(UU, uU) {
        this._valueCache[UU] = null, this.engine.setIntArray(this._uniforms[UU], uU)
      }
      setIntArray2(UU, uU) {
        this._valueCache[UU] = null, this.engine.setIntArray2(this._uniforms[UU], uU)
      }
      setIntArray3(UU, uU) {
        this._valueCache[UU] = null, this.engine.setIntArray3(this._uniforms[UU], uU)
      }
      setIntArray4(UU, uU) {
        this._valueCache[UU] = null, this.engine.setIntArray4(this._uniforms[UU], uU)
      }
      setUInt(UU, uU) {
        const FU = this._valueCache[UU];
        void 0 !== FU && FU === uU || this.engine.setUInt(this._uniforms[UU], uU) && (this._valueCache[UU] = uU)
      }
      setUInt2(UU, uU, FU) {
        this._cacheFloat2(UU, uU, FU) && (this.engine.setUInt2(this._uniforms[UU], uU, FU) || (this._valueCache[UU] = null))
      }
      setUInt3(UU, uU, FU, tU) {
        this._cacheFloat3(UU, uU, FU, tU) && (this.engine.setUInt3(this._uniforms[UU], uU, FU, tU) || (this._valueCache[UU] = null))
      }
      setUInt4(UU, uU, FU, tU, aU) {
        this._cacheFloat4(UU, uU, FU, tU, aU) && (this.engine.setUInt4(this._uniforms[UU], uU, FU, tU, aU) || (this._valueCache[UU] = null))
      }
      setUIntArray(UU, uU) {
        this._valueCache[UU] = null, this.engine.setUIntArray(this._uniforms[UU], uU)
      }
      setUIntArray2(UU, uU) {
        this._valueCache[UU] = null, this.engine.setUIntArray2(this._uniforms[UU], uU)
      }
      setUIntArray3(UU, uU) {
        this._valueCache[UU] = null, this.engine.setUIntArray3(this._uniforms[UU], uU)
      }
      setUIntArray4(UU, uU) {
        this._valueCache[UU] = null, this.engine.setUIntArray4(this._uniforms[UU], uU)
      }
      setArray(UU, uU) {
        this._valueCache[UU] = null, this.engine.setArray(this._uniforms[UU], uU)
      }
      setArray2(UU, uU) {
        this._valueCache[UU] = null, this.engine.setArray2(this._uniforms[UU], uU)
      }
      setArray3(UU, uU) {
        this._valueCache[UU] = null, this.engine.setArray3(this._uniforms[UU], uU)
      }
      setArray4(UU, uU) {
        this._valueCache[UU] = null, this.engine.setArray4(this._uniforms[UU], uU)
      }
      setMatrices(UU, uU) {
        uU && (this._valueCache[UU] = null, this.engine.setMatrices(this._uniforms[UU], uU))
      }
      setMatrix(UU, uU) {
        this._cacheMatrix(UU, uU) && (this.engine.setMatrices(this._uniforms[UU], uU.opU()) || (this._valueCache[UU] = null))
      }
      setMatrix3x3(UU, uU) {
        this._valueCache[UU] = null, this.engine.setMatrix3x3(this._uniforms[UU], uU)
      }
      setMatrix2x2(UU, uU) {
        this._valueCache[UU] = null, this.engine.setMatrix2x2(this._uniforms[UU], uU)
      }
      setFloat(UU, uU) {
        const FU = this._valueCache[UU];
        void 0 !== FU && FU === uU || this.engine.setFloat(this._uniforms[UU], uU) && (this._valueCache[UU] = uU)
      }
      setVector2(UU, uU) {
        this._cacheFloat2(UU, uU.x, uU.y) && (this.engine.setFloat2(this._uniforms[UU], uU.x, uU.y) || (this._valueCache[UU] = null))
      }
      setFloat2(UU, uU, FU) {
        this._cacheFloat2(UU, uU, FU) && (this.engine.setFloat2(this._uniforms[UU], uU, FU) || (this._valueCache[UU] = null))
      }
      setVector3(UU, uU) {
        this._cacheFloat3(UU, uU.x, uU.y, uU.z) && (this.engine.setFloat3(this._uniforms[UU], uU.x, uU.y, uU.z) || (this._valueCache[UU] = null))
      }
      setFloat3(UU, uU, FU, tU) {
        this._cacheFloat3(UU, uU, FU, tU) && (this.engine.setFloat3(this._uniforms[UU], uU, FU, tU) || (this._valueCache[UU] = null))
      }
      setVector4(UU, uU) {
        this._cacheFloat4(UU, uU.x, uU.y, uU.z, uU.w) && (this.engine.setFloat4(this._uniforms[UU], uU.x, uU.y, uU.z, uU.w) || (this._valueCache[UU] = null))
      }
      setQuaternion(UU, uU) {
        this._cacheFloat4(UU, uU.x, uU.y, uU.z, uU.w) && (this.engine.setFloat4(this._uniforms[UU], uU.x, uU.y, uU.z, uU.w) || (this._valueCache[UU] = null))
      }
      setFloat4(UU, uU, FU, tU, aU) {
        this._cacheFloat4(UU, uU, FU, tU, aU) && (this.engine.setFloat4(this._uniforms[UU], uU, FU, tU, aU) || (this._valueCache[UU] = null))
      }
      setColor3(UU, uU) {
        this._cacheFloat3(UU, uU.r, uU.g, uU.b) && (this.engine.setFloat3(this._uniforms[UU], uU.r, uU.g, uU.b) || (this._valueCache[UU] = null))
      }
      setColor4(UU, uU, FU) {
        this._cacheFloat4(UU, uU.r, uU.g, uU.b, FU) && (this.engine.setFloat4(this._uniforms[UU], uU.r, uU.g, uU.b, FU) || (this._valueCache[UU] = null))
      }
      setDirectColor4(UU, uU) {
        this._cacheFloat4(UU, uU.r, uU.g, uU.b, uU.a) && (this.engine.setFloat4(this._uniforms[UU], uU.r, uU.g, uU.b, uU.a) || (this._valueCache[UU] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var aU = FU(43654);
    const gU = new WeakMap,
      pU = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function nU(UU) {
      let uU = gU.get(UU);
      if (!uU) {
        if (!UU) return pU;
        uU = {
          _webGLVersion: UU.TEXTURE_BINDING_3D ? 2 : 1,
          _context: UU,
          parallelShaderCompile: UU.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, gU.set(UU, uU)
      }
      return uU
    }

    function NU(UU) {
      gU.delete(UU)
    }

    function dU(UU, uU, FU, tU, aU, gU) {
      const pU = nU(tU);
      gU || (gU = pU._createShaderProgramInjection ?? WU);
      return gU(UU, bU(uU, "vertex", tU, pU._contextWasLost), bU(FU, "fragment", tU, pU._contextWasLost), tU, aU, pU.validateShaderPrograms)
    }

    function AU(UU, uU, FU, tU, aU) {
      let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        pU = arguments.length > 6 ? arguments[6] : void 0;
      const NU = nU(aU);
      pU || (pU = NU._createShaderProgramInjection ?? WU);
      const dU = NU._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return pU(UU, eU(uU, "vertex", tU, dU, aU, NU._contextWasLost), eU(FU, "fragment", tU, dU, aU, NU._contextWasLost), aU, gU, NU.validateShaderPrograms)
    }

    function oU(UU, uU) {
      const FU = new tU,
        aU = nU(UU);
      return aU.parallelShaderCompile && !aU.disableParallelShaderCompile && (FU.isParallelCompiled = !0), FU.context = aU._context, FU
    }

    function WU(UU, uU, FU, tU) {
      let aU = arguments.length > 5 ? arguments[5] : void 0;
      const gU = tU.createProgram();
      if (UU.program = gU, !gU) throw new Error("Unable to create program");
      return tU.attachShader(gU, uU), tU.attachShader(gU, FU), tU.linkProgram(gU), UU.context = tU, UU.vertexShader = uU, UU.fragmentShader = FU, UU.isParallelCompiled || xU(UU, tU, aU), gU
    }

    function KU(UU, uU, FU) {
      const tU = UU;
      if (tU._isDisposed) return !1;
      const aU = nU(uU);
      return !!(aU && aU.parallelShaderCompile && aU.parallelShaderCompile.COMPLETION_STATUS_KHR && tU.program && uU.getProgramParameter(tU.program, aU.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (xU(tU, uU, FU), !0)
    }

    function xU(UU, uU, FU) {
      const tU = UU.context,
        aU = UU.vertexShader,
        gU = UU.fragmentShader,
        pU = UU.program;
      if (!tU.getProgramParameter(pU, tU.LINK_STATUS)) {
        if (!uU.getShaderParameter(aU, uU.COMPILE_STATUS)) {
          const FU = uU.getShaderInfoLog(aU);
          if (FU) throw UU.vertexCompilationError = FU, new Error("VERTEX SHADER " + FU)
        }
        if (!uU.getShaderParameter(gU, uU.COMPILE_STATUS)) {
          const FU = uU.getShaderInfoLog(gU);
          if (FU) throw UU.fragmentCompilationError = FU, new Error("FRAGMENT SHADER " + FU)
        }
        const FU = tU.getProgramInfoLog(pU);
        if (FU) throw UU.programLinkError = FU, new Error(FU)
      }
      if (FU) {
        tU.validateProgram(pU);
        if (!tU.getProgramParameter(pU, tU.VALIDATE_STATUS)) {
          const uU = tU.getProgramInfoLog(pU);
          if (uU) throw UU.programValidationError = uU, new Error(uU)
        }
      }
      tU.deleteShader(aU), tU.deleteShader(gU), UU.vertexShader = void 0, UU.fragmentShader = void 0, UU.onCompiled && (UU.onCompiled(), UU.onCompiled = void 0)
    }

    function LU(UU, uU, FU, tU, aU, gU, pU, NU, oU) {
      let WU = arguments.length > 10 ? arguments[10] : void 0,
        KU = arguments.length > 11 ? arguments[11] : void 0,
        xU = arguments.length > 12 ? arguments[12] : void 0;
      const LU = nU(UU.context);
      KU || (KU = LU.createRawShaderProgramInjection ?? dU), xU || (xU = LU.createShaderProgramInjection ?? AU);
      const eU = UU;
      eU.program = tU ? KU(eU, uU, FU, eU.context, oU) : xU(eU, uU, FU, NU, eU.context, oU), eU.program.__SPECTOR_rebuildProgram = pU, WU()
    }

    function eU(UU, uU, FU, tU, gU, pU) {
      return bU((0, aU.g)(UU, FU, tU), uU, gU, pU)
    }

    function bU(UU, uU, FU, tU) {
      const aU = FU.createShader("vertex" === uU ? FU.VERTEX_SHADER : FU.FRAGMENT_SHADER);
      if (!aU) {
        let UU, aU = FU.NO_ERROR;
        for (;
          (UU = FU.getError()) !== FU.NO_ERROR;) aU = UU;
        throw new Error(`Something went wrong while creating a gl ${uU} shader object. gl error=${aU}, gl isContextLost=${FU.isContextLost()}, _contextWasLost=${tU}`)
      }
      return FU.shaderSource(aU, UU), FU.compileShader(aU), aU
    }

    function qU(UU, uU) {
      uU.useProgram(UU)
    }

    function CU(UU, uU) {
      const FU = UU;
      if (!FU.isParallelCompiled) return void uU(UU);
      const tU = FU.onCompiled;
      FU.onCompiled = () => {
        tU?.(), uU(UU)
      }
    }
  },
  43626: (UU, uU, FU) => {
    FU.d(uU, {
      ThinEngine: () => iU
    });
    var tU = FU(43629),
      aU = FU(43650),
      gU = FU(43673),
      pU = FU(43692),
      nU = FU(42047),
      NU = FU(43644);
    class dU {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(UU, uU, FU, tU, aU) {
        if (aU.drawBuffersExtensionDisabled) {
          const uU = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          UU = UU.replace(uU, "")
        }
        return UU
      }
    }
    const AU = /(flat\s)?\s*varying\s*.*/;
    class oU {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(UU) {
        return UU.replace("attribute", "in")
      }
      varyingCheck(UU, uU) {
        return AU.test(UU)
      }
      varyingProcessor(UU, uU) {
        return UU.replace("varying", uU ? "in" : "out")
      }
      postProcessor(UU, uU, FU) {
        const tU = -1 !== UU.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (UU = (UU = UU.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), FU) {
          const FU = -1 !== UU.search(/layout *\(location *= *0\) *out/g),
            aU = -1 !== uU.indexOf("#define DUAL_SOURCE_BLENDING"),
            gU = aU ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          aU && (UU = "#extension GL_EXT_blend_func_extended : require\n" + UU), UU = (UU = (UU = (UU = (UU = (UU = (UU = UU.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (tU || FU ? "" : gU) + "void main(")
        } else {
          uU.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (UU = "invariant gl_Position;\n" + UU);
          if (-1 !== uU.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + UU
        }
        return UU
      }
    }
    var WU = FU(43698),
      KU = FU(43705),
      xU = FU(43708),
      LU = FU(43616),
      eU = FU(43654),
      bU = FU(43641),
      qU = FU(43714),
      CU = FU(43684);
    class vU {}
    class iU extends gU.b {
      get name() {
        return this._name
      }
      set name(UU) {
        this._name = UU
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return tU.b.ShadersRepository
      }
      static set ShadersRepository(UU) {
        tU.b.ShadersRepository = UU
      }
      get supportsUniformBuffers() {
        return this.zL > 1 && !this.disableUniformBuffers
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
      constructor(UU, uU, FU, tU) {
        if (FU = FU || {}, super(uU ?? FU.antialias, FU, tU), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !UU) return;
        let gU;
        if (UU.getContext) {
          if (gU = UU, void 0 === FU.preserveDrawingBuffer && (FU.preserveDrawingBuffer = !1), void 0 === FU.xrCompatible && (FU.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const UU = navigator.userAgent;
            for (const uU of iU.ExceptionList) {
              const tU = uU.key,
                aU = uU.targets;
              if (new RegExp(tU).test(UU)) {
                if (uU.capture && uU.captureConstraint) {
                  const FU = uU.capture,
                    tU = uU.captureConstraint,
                    aU = new RegExp(FU).exec(UU);
                  if (aU && aU.length > 0) {
                    if (parseInt(aU[aU.length - 1]) >= tU) continue
                  }
                }
                for (const UU of aU) switch (UU) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    FU.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, aU.B)(this._gl)
            } : (this._onContextLost = UU => {
              UU.preventDefault(), this._contextWasLost = !0, (0, aU.B)(this._gl), nU.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, gU.addEventListener("webglcontextrestored", this._onContextRestored, !1), FU.powerPreference = FU.powerPreference || "high-performance"), gU.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (FU.xrCompatible = !1), !FU.disableWebGL2Support) try {
            this._gl = gU.getContext("webgl2", FU) || gU.getContext("experimental-webgl2", FU), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (AU) {}
          if (!this._gl) {
            if (!gU) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = gU.getContext("webgl", FU) || gU.getContext("experimental-webgl", FU)
            } catch (AU) {
              throw new Error("WebGL not supported", {
                cause: AU
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = UU, gU = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const uU = this._gl.getContextAttributes();
          uU && (FU.stencil = uU.stencil)
        }
        this._sharedInit(gU), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== FU.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = FU.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let aU = 0; aU < this._caps.maxVertexAttribs; aU++) this._currentBufferPointers[aU] = new vU;
        this._shaderProcessor = this.zL > 1 ? new oU : new dU;
        const pU = `Babylon.js v${iU.Version}`;
        nU.c.Log(pU + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", pU);
        const NU = (0, aU.F)(this._gl);
        NU.validateShaderPrograms = this.validateShaderPrograms, NU.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(UU) {
        return null
      }
      areAllEffectsReady() {
        for (const UU in this._compiledEffects) {
          if (!this._compiledEffects[UU].isReady()) return !1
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
        const UU = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != UU && (this._glRenderer = this._gl.getParameter(UU.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(UU.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const uU = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!uU, this._alphaState = new CU.c(this._caps.blendParametersPerTarget), uU && (this._gl.blendEquationSeparateIndexed = uU.blendEquationSeparateiOES.bind(uU), this._gl.blendEquationIndexed = uU.blendEquationiOES.bind(uU), this._gl.blendFuncSeparateIndexed = uU.blendFuncSeparateiOES.bind(uU), this._gl.blendFuncIndexed = uU.blendFunciOES.bind(uU), this._gl.colorMaskIndexed = uU.colorMaskiOES.bind(uU), this._gl.disableIndexed = uU.disableiOES.bind(uU), this._gl.enableIndexed = uU.enableiOES.bind(uU)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const UU = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== UU) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = UU.drawBuffersWEBGL.bind(UU), this._caps.maxDrawBuffers = this._gl.getParameter(UU.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let uU = 0; uU < 16; uU++) this._gl["COLOR_ATTACHMENT" + uU + "_WEBGL"] = UU["COLOR_ATTACHMENT" + uU + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const UU = this._gl.getExtension("WEBGL_depth_texture");
          null != UU && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = UU.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const UU = this._gl.getExtension("OES_vertex_array_object");
          null != UU && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = UU.createVertexArrayOES.bind(UU), this._gl.bindVertexArray = UU.bindVertexArrayOES.bind(UU), this._gl.deleteVertexArray = UU.deleteVertexArrayOES.bind(UU))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const UU = this._gl.getExtension("ANGLE_instanced_arrays");
          null != UU ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = UU.drawArraysInstancedANGLE.bind(UU), this._gl.drawElementsInstanced = UU.drawElementsInstancedANGLE.bind(UU), this._gl.vertexAttribDivisor = UU.vertexAttribDivisorANGLE.bind(UU)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const UU = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            uU = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (UU && uU && (this._caps.highPrecisionShaderSupported = 0 !== UU.precision && 0 !== uU.precision, this._caps.shaderFloatPrecision = Math.min(UU.precision, uU.precision)), !this._shouldUseHighPrecisionShader) {
            const UU = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              uU = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            UU && uU && (this._caps.shaderFloatPrecision = Math.min(UU.precision, uU.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const UU = this._gl.getExtension("EXT_blend_minmax");
          null != UU && (this._caps.blendMinMax = !0, this._gl.MAX = UU.MAX_EXT, this._gl.MIN = UU.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const UU = this._gl.getExtension("EXT_sRGB");
            null != UU && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: UU.SRGB_EXT,
              SRGB8: UU.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: UU.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const UU = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== UU && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && UU)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let FU = 0; FU < this._maxSimultaneousTextures; FU++) this._nextFreeTextureSlots.push(FU);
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
      get zL() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const UU = this._workingCanvas.getContext("2d");
        UU && (this._workingContext = UU)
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
        const UU = this.getGlInfo();
        return UU && UU.renderer ? UU.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const gU = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = gU;
        let pU = 0;
        if (uU && UU) {
          let uU = !0;
          if (this._currentRenderTarget) {
            const FU = this._currentRenderTarget.texture?.format;
            if (void 0 !== FU && (0, qU.j)(FU)) {
              const FU = this._currentRenderTarget.texture?.type;
              void 0 !== FU && (0, qU.n)(FU) ? (iU._TempClearColorUint32[0] = 255 * UU.r, iU._TempClearColorUint32[1] = 255 * UU.g, iU._TempClearColorUint32[2] = 255 * UU.b, iU._TempClearColorUint32[3] = 255 * UU.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, iU._TempClearColorUint32), uU = !1) : (iU._TempClearColorInt32[0] = 255 * UU.r, iU._TempClearColorInt32[1] = 255 * UU.g, iU._TempClearColorInt32[2] = 255 * UU.b, iU._TempClearColorInt32[3] = 255 * UU.a, this._gl.clearBufferiv(this._gl.COLOR, 0, iU._TempClearColorInt32), uU = !1)
            }
          }
          uU && (this._gl.clearColor(UU.r, UU.g, UU.b, void 0 !== UU.a ? UU.a : 1), pU |= this._gl.COLOR_BUFFER_BIT)
        }
        FU && (this.NpU ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), pU |= this._gl.DEPTH_BUFFER_BIT), tU && (this._gl.clearStencil(aU), pU |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(pU)
      }
      _clearColorAttachment(UU, uU, FU, tU) {
        if ((0, qU.j)(FU)) {
          const FU = (0, qU.n)(tU),
            aU = FU ? iU._TempClearColorUint32 : iU._TempClearColorInt32;
          return aU[0] = uU.r, aU[1] = uU.g, aU[2] = uU.b, aU[3] = uU.a, void(FU ? this._gl.clearBufferuiv(this._gl.COLOR, UU, aU) : this._gl.clearBufferiv(this._gl.COLOR, UU, aU))
        }
        iU._TempClearColorFloat32[0] = uU.r, iU._TempClearColorFloat32[1] = uU.g, iU._TempClearColorFloat32[2] = uU.b, iU._TempClearColorFloat32[3] = uU.a, this._gl.clearBufferfv(this._gl.COLOR, UU, iU._TempClearColorFloat32)
      }
      _viewport(UU, uU, FU, tU) {
        UU === this._viewportCached.x && uU === this._viewportCached.y && FU === this._viewportCached.z && tU === this._viewportCached.w || (this._viewportCached.x = UU, this._viewportCached.y = uU, this._viewportCached.z = FU, this._viewportCached.w = tU, this._gl.viewport(UU, uU, FU, tU))
      }
      jo() {
        super.jo(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = arguments.length > 3 ? arguments[3] : void 0,
          aU = arguments.length > 4 ? arguments[4] : void 0,
          gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const NU = UU;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = UU, this._integerMRTAttachmentsMask = !UU.isMulti && UU.texture && (0, qU.j)(UU.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(NU._framebuffer);
        const dU = this._gl;
        UU.isMulti || (UU.is2DArray || UU.is3D ? (dU.framebufferTextureLayer(dU.FRAMEBUFFER, dU.COLOR_ATTACHMENT0, UU.texture._hardwareTexture?.underlyingResource, gU, pU), NU._currentLOD = gU) : UU.isCube ? dU.framebufferTexture2D(dU.FRAMEBUFFER, dU.COLOR_ATTACHMENT0, dU.TEXTURE_CUBE_MAP_POSITIVE_X + uU, UU.texture._hardwareTexture?.underlyingResource, gU) : NU._currentLOD !== gU && (dU.framebufferTexture2D(dU.FRAMEBUFFER, dU.COLOR_ATTACHMENT0, dU.TEXTURE_2D, UU.texture._hardwareTexture?.underlyingResource, gU), NU._currentLOD = gU));
        const AU = UU._depthStencilTexture;
        if (AU) {
          UU.is3D && (UU.texture.width === AU.width && UU.texture.height === AU.height && UU.texture.depth === AU.depth || nU.c.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const FU = UU._depthStencilTextureWithStencil ? dU.DEPTH_STENCIL_ATTACHMENT : dU.DEPTH_ATTACHMENT;
          UU.is2DArray || UU.is3D ? dU.framebufferTextureLayer(dU.FRAMEBUFFER, FU, AU._hardwareTexture?.underlyingResource, gU, pU) : UU.isCube ? dU.framebufferTexture2D(dU.FRAMEBUFFER, FU, dU.TEXTURE_CUBE_MAP_POSITIVE_X + uU, AU._hardwareTexture?.underlyingResource, gU) : dU.framebufferTexture2D(dU.FRAMEBUFFER, FU, dU.TEXTURE_2D, AU._hardwareTexture?.underlyingResource, gU)
        }
        NU._MSAAFramebuffer && this._bindUnboundFramebuffer(NU._MSAAFramebuffer), this._cachedViewport && !aU ? this.setViewport(this._cachedViewport, FU, tU) : (FU || (FU = UU.width, gU && (FU /= Math.pow(2, gU))), tU || (tU = UU.height, gU && (tU /= Math.pow(2, gU))), this._viewport(0, 0, FU, tU)), this.wipeCaches()
      }
      setStateCullFaceType(UU, uU) {
        const FU = this.cullBackFaces ?? UU ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== FU || uU) && (this._depthCullingState.cullFace = FU)
      }
      setState(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aU = arguments.length > 4 ? arguments[4] : void 0,
          gU = arguments.length > 5 ? arguments[5] : void 0,
          pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== UU || FU) && (this._depthCullingState.cull = UU), this.setStateCullFaceType(aU, FU), this.setZOffset(uU), this.setZOffsetUnits(pU);
        const nU = tU ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== nU || FU) && (this._depthCullingState.frontFace = nU), this._stencilStateComposer.stencilMaterial = gU
      }
      _resolveAndGenerateMipMapsFramebuffer(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        UU.disableAutomaticMSAAResolve || (UU.isMulti ? this.resolveMultiFramebuffer(UU) : this.resolveFramebuffer(UU)), uU || (UU.isMulti ? this.generateMipMapsMultiFramebuffer(UU) : this.generateMipMapsFramebuffer(UU))
      }
      _bindUnboundFramebuffer(UU) {
        this._currentFramebuffer !== UU && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, UU), this._currentFramebuffer = UU)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(UU) {
        const uU = this._getTextureTarget(UU);
        this._bindTextureDirectly(uU, UU, !0), this._gl.generateMipmap(uU), this._bindTextureDirectly(uU, null)
      }
      unBindFramebuffer(UU, uU, FU) {
        const tU = UU;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(UU, uU), FU && (tU._MSAAFramebuffer && this._bindUnboundFramebuffer(tU._framebuffer), FU()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(UU) {
        UU.isMulti || !UU.texture?.generateMipMaps || UU.isCube || this.generateMipmaps(UU.texture)
      }
      resolveFramebuffer(UU) {
        const uU = UU,
          FU = this._gl;
        if (!uU._MSAAFramebuffer || uU.isMulti) return;
        let tU = uU.resolveMSAAColors ? FU.COLOR_BUFFER_BIT : 0;
        tU |= uU._generateDepthBuffer && uU.resolveMSAADepth ? FU.DEPTH_BUFFER_BIT : 0, tU |= uU._generateStencilBuffer && uU.resolveMSAAStencil ? FU.STENCIL_BUFFER_BIT : 0, FU.bindFramebuffer(FU.READ_FRAMEBUFFER, uU._MSAAFramebuffer), FU.bindFramebuffer(FU.DRAW_FRAMEBUFFER, uU._framebuffer), FU.blitFramebuffer(0, 0, UU.width, UU.height, 0, 0, UU.width, UU.height, tU, FU.NEAREST)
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
      createVertexBuffer(UU, uU, FU) {
        return this._createVertexBuffer(UU, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(UU, uU) {
        const FU = this._gl.createBuffer();
        if (!FU) throw new Error("Unable to create vertex buffer");
        const tU = new WU.d(FU);
        return this.bindArrayBuffer(tU), "number" !== typeof UU ? UU instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(UU), uU), tU.capacity = 4 * UU.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, UU, uU), tU.capacity = UU.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(UU), uU), tU.capacity = UU), this._resetVertexBufferBinding(), tU.references = 1, tU
      }
      createDynamicVertexBuffer(UU, uU) {
        return this._createVertexBuffer(UU, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(UU, uU, FU) {
        const tU = this._gl.createBuffer(),
          aU = new WU.d(tU);
        if (!tU) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(aU);
        const gU = this._normalizeIndexData(UU);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, gU, uU ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), aU.references = 1, aU.is32Bits = 4 === gU.BYTES_PER_ELEMENT, aU
      }
      _normalizeIndexData(UU) {
        if (2 === UU.BYTES_PER_ELEMENT) return UU;
        if (this._caps.uintIndices) {
          if (UU instanceof Uint32Array) return UU;
          for (let uU = 0; uU < UU.length; uU++)
            if (UU[uU] >= 65535) return new Uint32Array(UU);
          return new Uint16Array(UU)
        }
        return new Uint16Array(UU)
      }
      bindArrayBuffer(UU) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(UU, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(UU, uU, FU) {
        const tU = UU.program,
          aU = this._gl.getUniformBlockIndex(tU, uU);
        this._gl.uniformBlockBinding(tU, aU, FU)
      }
      bindIndexBuffer(UU) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(UU, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(UU, uU) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[uU] !== UU) && (this._gl.bindBuffer(uU, UU ? UU.underlyingResource : null), this._currentBoundBuffer[uU] = UU)
      }
      updateArrayBuffer(UU) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, UU)
      }
      _vertexAttribPointer(UU, uU, FU, tU, aU, gU, pU) {
        const nU = this._currentBufferPointers[uU];
        if (!nU) return;
        let NU = !1;
        nU.active ? (nU.buffer !== UU && (nU.buffer = UU, NU = !0), nU.size !== FU && (nU.size = FU, NU = !0), nU.type !== tU && (nU.type = tU, NU = !0), nU.normalized !== aU && (nU.normalized = aU, NU = !0), nU.stride !== gU && (nU.stride = gU, NU = !0), nU.offset !== pU && (nU.offset = pU, NU = !0)) : (NU = !0, nU.active = !0, nU.index = uU, nU.size = FU, nU.type = tU, nU.normalized = aU, nU.stride = gU, nU.offset = pU, nU.buffer = UU), (NU || this._vaoRecordInProgress) && (this.bindArrayBuffer(UU), tU === this._gl.UNSIGNED_INT || tU === this._gl.INT ? this._gl.vertexAttribIPointer(uU, FU, tU, gU, pU) : this._gl.vertexAttribPointer(uU, FU, tU, aU, gU, pU))
      }
      _bindIndexBufferWithCache(UU) {
        null != UU && this._cachedIndexBuffer !== UU && (this._cachedIndexBuffer = UU, this.bindIndexBuffer(UU), this._uintIndicesCurrentlySet = UU.is32Bits)
      }
      _bindVertexBuffersAttributes(UU, uU, FU) {
        const tU = uU.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let aU = 0; aU < tU.length; aU++) {
          const gU = uU.getAttributeLocation(aU);
          if (gU >= 0) {
            const uU = tU[aU];
            let pU = null;
            if (FU && (pU = FU[uU]), pU || (pU = UU[uU]), !pU) continue;
            this._gl.enableVertexAttribArray(gU), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[gU] = !0);
            const nU = pU.getBuffer();
            nU && (this._vertexAttribPointer(nU, gU, pU.getSize(), pU.type, pU.normalized, pU.byteStride, pU.byteOffset), pU.getIsInstanced() && (this._gl.vertexAttribDivisor(gU, pU.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(gU), this._currentInstanceBuffers.push(nU))))
          }
        }
      }
      recordVertexArrayObject(UU, uU, FU, tU) {
        const aU = this._gl.createVertexArray();
        if (!aU) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(aU), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(UU, FU, tU), this.bindIndexBuffer(uU), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), aU
      }
      bindVertexArrayObject(UU, uU) {
        this._cachedVertexArrayObject !== UU && (this._cachedVertexArrayObject = UU, this._gl.bindVertexArray(UU), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != uU && uU.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(UU, uU, FU, tU, aU) {
        if (this._cachedVertexBuffers !== UU || this._cachedEffectForVertexBuffers !== aU) {
          this._cachedVertexBuffers = UU, this._cachedEffectForVertexBuffers = aU;
          const uU = aU.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let gU = 0;
          for (let pU = 0; pU < uU; pU++)
            if (pU < FU.length) {
              const uU = aU.getAttributeLocation(pU);
              uU >= 0 && (this._gl.enableVertexAttribArray(uU), this._vertexAttribArraysEnabled[uU] = !0, this._vertexAttribPointer(UU, uU, FU[pU], this._gl.FLOAT, !1, tU, gU)), gU += 4 * FU[pU]
            }
        }
        this._bindIndexBufferWithCache(uU)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(UU, uU, FU, tU) {
        this._cachedVertexBuffers === UU && this._cachedEffectForVertexBuffers === FU || (this._cachedVertexBuffers = UU, this._cachedEffectForVertexBuffers = FU, this._bindVertexBuffersAttributes(UU, FU, tU)), this._bindIndexBufferWithCache(uU)
      }
      unbindInstanceAttributes() {
        let UU;
        for (let uU = 0, FU = this._currentInstanceLocations.length; uU < FU; uU++) {
          const FU = this._currentInstanceBuffers[uU];
          UU != FU && FU.references && (UU = FU, this.bindArrayBuffer(FU));
          const tU = this._currentInstanceLocations[uU];
          this._gl.vertexAttribDivisor(tU, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(UU) {
        this._gl.deleteVertexArray(UU)
      }
      _releaseBuffer(UU) {
        return UU.references--, 0 === UU.references && (this._deleteBuffer(UU), !0)
      }
      _deleteBuffer(UU) {
        this._gl.deleteBuffer(UU.underlyingResource)
      }
      updateAndBindInstancesBuffer(UU, uU, FU) {
        if (this.bindArrayBuffer(UU), uU && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, uU), void 0 !== FU[0].index) this.bindInstancesBuffer(UU, FU, !0);
        else
          for (let tU = 0; tU < 4; tU++) {
            const uU = FU[tU];
            this._vertexAttribArraysEnabled[uU] || (this._gl.enableVertexAttribArray(uU), this._vertexAttribArraysEnabled[uU] = !0), this._vertexAttribPointer(UU, uU, 4, this._gl.FLOAT, !1, 64, 16 * tU), this._gl.vertexAttribDivisor(uU, 1), this._currentInstanceLocations.push(uU), this._currentInstanceBuffers.push(UU)
          }
      }
      bindInstancesBuffer(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(UU);
        let tU = 0;
        if (FU)
          for (let aU = 0; aU < uU.length; aU++) {
            tU += 4 * uU[aU].attributeSize
          }
        for (let aU = 0; aU < uU.length; aU++) {
          const FU = uU[aU];
          void 0 === FU.index && (FU.index = this._currentEffect.getAttributeLocationByName(FU.attributeName)), FU.index < 0 || (this._vertexAttribArraysEnabled[FU.index] || (this._gl.enableVertexAttribArray(FU.index), this._vertexAttribArraysEnabled[FU.index] = !0), this._vertexAttribPointer(UU, FU.index, FU.attributeSize, FU.attributeType || this._gl.FLOAT, FU.normalized || !1, tU, FU.offset), this._gl.vertexAttribDivisor(FU.index, void 0 === FU.divisor ? 1 : FU.divisor), this._currentInstanceLocations.push(FU.index), this._currentInstanceBuffers.push(UU))
        }
      }
      disableInstanceAttributeByName(UU) {
        if (!this._currentEffect) return;
        const uU = this._currentEffect.getAttributeLocationByName(UU);
        this.disableInstanceAttribute(uU)
      }
      disableInstanceAttribute(UU) {
        let uU, FU = !1;
        for (; - 1 !== (uU = this._currentInstanceLocations.indexOf(UU));) this._currentInstanceLocations.splice(uU, 1), this._currentInstanceBuffers.splice(uU, 1), FU = !0;
        FU && (this._gl.vertexAttribDivisor(UU, 0), this.disableAttributeByIndex(UU))
      }
      disableAttributeByIndex(UU) {
        this._gl.disableVertexAttribArray(UU), this._vertexAttribArraysEnabled[UU] = !1, this._currentBufferPointers[UU].active = !1
      }
      draw(UU, uU, FU, tU) {
        this.drawElementsType(UU ? 0 : 1, uU, FU, tU)
      }
      drawPointClouds(UU, uU, FU) {
        this.drawArraysType(2, UU, uU, FU)
      }
      drawUnIndexed(UU, uU, FU, tU) {
        this.drawArraysType(UU ? 0 : 1, uU, FU, tU)
      }
      drawElementsType(UU, uU, FU, tU) {
        this.applyStates(), this._reportDrawCall();
        const aU = this._drawMode(UU),
          gU = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          pU = this._uintIndicesCurrentlySet ? 4 : 2;
        tU ? this._gl.drawElementsInstanced(aU, FU, gU, uU * pU, tU) : this._gl.drawElements(aU, FU, gU, uU * pU)
      }
      drawArraysType(UU, uU, FU, tU) {
        this.applyStates(), this._reportDrawCall();
        const aU = this._drawMode(UU);
        tU ? this._gl.drawArraysInstanced(aU, uU, FU, tU) : this._gl.drawArrays(aU, uU, FU)
      }
      _drawMode(UU) {
        switch (UU) {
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
      _releaseEffect(UU) {
        this._compiledEffects[UU._key] && delete this._compiledEffects[UU._key];
        const uU = UU.getPipelineContext();
        uU && this._deletePipelineContext(uU)
      }
      _deletePipelineContext(UU) {
        const uU = UU;
        uU && uU.program && (uU.program.__SPECTOR_rebuildProgram = null, (0, bU.m)(uU), this._gl && (this._currentProgram === uU.program && this._setProgram(null), this._gl.deleteProgram(uU.program)))
      }
      _getGlobalDefines(UU) {
        return (0, eU.k)(UU, this.isNDCHalfZRange, this.NpU, this.useExactSrgbConversions)
      }
      createEffect(UU, uU, FU, gU, pU, nU, NU, dU, AU) {
        let oU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          WU = arguments.length > 10 ? arguments[10] : void 0;
        const KU = "string" === typeof UU ? UU : UU.vertexToken || UU.vertexSource || UU.vertexElement || UU.vertex,
          xU = "string" === typeof UU ? UU : UU.fragmentToken || UU.fragmentSource || UU.fragmentElement || UU.fragment,
          LU = this._getGlobalDefines(),
          eU = void 0 !== uU.attributes;
        let bU = pU ?? uU.defines ?? "";
        LU && (bU += LU);
        const qU = KU + "+" + xU + "@" + bU;
        if (this._compiledEffects[qU]) {
          const UU = this._compiledEffects[qU];
          return NU && UU.isReady() && NU(UU), UU._refCount++, UU
        }
        this._gl && (0, aU.F)(this._gl);
        const CU = new tU.b(UU, uU, eU ? this : FU, gU, this, pU, nU, NU, dU, AU, qU, uU.shaderLanguage ?? oU, uU.extraInitializationsAsync ?? WU);
        return this._compiledEffects[qU] = CU, CU
      }
      _getShaderSource(UU) {
        return this._gl.getShaderSource(UU)
      }
      createRawShaderProgram(UU, uU, FU, tU) {
        let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const pU = (0, aU.F)(this._gl);
        return pU._contextWasLost = this._contextWasLost, pU.validateShaderPrograms = this.validateShaderPrograms, (0, aU.x)(UU, uU, FU, tU || this._gl, gU)
      }
      createShaderProgram(UU, uU, FU, tU, gU) {
        let pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const nU = (0, aU.F)(this._gl);
        return nU._contextWasLost = this._contextWasLost, nU.validateShaderPrograms = this.validateShaderPrograms, (0, aU.A)(UU, uU, FU, tU, gU || this._gl, pU)
      }
      inlineShaderCode(UU) {
        return UU
      }
      createPipelineContext(UU) {
        if (this._gl) {
          (0, aU.F)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const uU = (0, aU.t)(this._gl, UU);
        return uU.engine = this, uU
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(UU) {
        return (0, aU.j)(UU, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(UU, uU, FU, tU, gU, pU, nU, NU, dU, AU, oU) {
        const WU = (0, aU.F)(this._gl);
        return WU._contextWasLost = this._contextWasLost, WU.validateShaderPrograms = this.validateShaderPrograms, WU._createShaderProgramInjection = this._createShaderProgram.bind(this), WU.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), WU.createShaderProgramInjection = this.createShaderProgram.bind(this), WU.loadFileInjection = this._loadFile.bind(this), (0, aU.p)(UU, uU, FU, tU, gU, pU, nU, NU, dU, AU, oU)
      }
      _createShaderProgram(UU, uU, FU, tU) {
        let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, aU.b)(UU, uU, FU, tU, gU)
      }
      _isRenderingStateCompiled(UU) {
        return !this._isDisposed && (0, aU.n)(UU, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(UU, uU) {
        (0, aU.f)(UU, uU)
      }
      getUniforms(UU, uU) {
        const FU = new Array,
          tU = UU;
        for (let aU = 0; aU < uU.length; aU++) FU.push(this._gl.getUniformLocation(tU.program, uU[aU]));
        return FU
      }
      getAttributes(UU, uU) {
        const FU = [],
          tU = UU;
        for (let gU = 0; gU < uU.length; gU++) try {
          FU.push(this._gl.getAttribLocation(tU.program, uU[gU]))
        } catch (aU) {
          FU.push(-1)
        }
        return FU
      }
      enableEffect(UU) {
        (UU = null !== UU && (0, pU.c)(UU) ? UU.effect : UU) && UU !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(UU), this._currentEffect = UU, UU.onBind && UU.onBind(UU), UU._onBindObservable && UU._onBindObservable.notifyObservers(UU))
      }
      setInt(UU, uU) {
        return !!UU && (this._gl.uniform1i(UU, uU), !0)
      }
      setInt2(UU, uU, FU) {
        return !!UU && (this._gl.uniform2i(UU, uU, FU), !0)
      }
      setInt3(UU, uU, FU, tU) {
        return !!UU && (this._gl.uniform3i(UU, uU, FU, tU), !0)
      }
      setInt4(UU, uU, FU, tU, aU) {
        return !!UU && (this._gl.uniform4i(UU, uU, FU, tU, aU), !0)
      }
      setIntArray(UU, uU) {
        return !!UU && (this._gl.uniform1iv(UU, uU), !0)
      }
      setIntArray2(UU, uU) {
        return !(!UU || uU.length % 2 !== 0) && (this._gl.uniform2iv(UU, uU), !0)
      }
      setIntArray3(UU, uU) {
        return !(!UU || uU.length % 3 !== 0) && (this._gl.uniform3iv(UU, uU), !0)
      }
      setIntArray4(UU, uU) {
        return !(!UU || uU.length % 4 !== 0) && (this._gl.uniform4iv(UU, uU), !0)
      }
      setUInt(UU, uU) {
        return !!UU && (this._gl.uniform1ui(UU, uU), !0)
      }
      setUInt2(UU, uU, FU) {
        return !!UU && (this._gl.uniform2ui(UU, uU, FU), !0)
      }
      setUInt3(UU, uU, FU, tU) {
        return !!UU && (this._gl.uniform3ui(UU, uU, FU, tU), !0)
      }
      setUInt4(UU, uU, FU, tU, aU) {
        return !!UU && (this._gl.uniform4ui(UU, uU, FU, tU, aU), !0)
      }
      setUIntArray(UU, uU) {
        return !!UU && (this._gl.uniform1uiv(UU, uU), !0)
      }
      setUIntArray2(UU, uU) {
        return !(!UU || uU.length % 2 !== 0) && (this._gl.uniform2uiv(UU, uU), !0)
      }
      setUIntArray3(UU, uU) {
        return !(!UU || uU.length % 3 !== 0) && (this._gl.uniform3uiv(UU, uU), !0)
      }
      setUIntArray4(UU, uU) {
        return !(!UU || uU.length % 4 !== 0) && (this._gl.uniform4uiv(UU, uU), !0)
      }
      setArray(UU, uU) {
        return !!UU && (!(uU.length < 1) && (this._gl.uniform1fv(UU, uU), !0))
      }
      setArray2(UU, uU) {
        return !(!UU || uU.length % 2 !== 0) && (this._gl.uniform2fv(UU, uU), !0)
      }
      setArray3(UU, uU) {
        return !(!UU || uU.length % 3 !== 0) && (this._gl.uniform3fv(UU, uU), !0)
      }
      setArray4(UU, uU) {
        return !(!UU || uU.length % 4 !== 0) && (this._gl.uniform4fv(UU, uU), !0)
      }
      setMatrices(UU, uU) {
        return !!UU && (this._gl.uniformMatrix4fv(UU, !1, uU), !0)
      }
      setMatrix3x3(UU, uU) {
        return !!UU && (this._gl.uniformMatrix3fv(UU, !1, uU), !0)
      }
      setMatrix2x2(UU, uU) {
        return !!UU && (this._gl.uniformMatrix2fv(UU, !1, uU), !0)
      }
      setFloat(UU, uU) {
        return !!UU && (this._gl.uniform1f(UU, uU), !0)
      }
      setFloat2(UU, uU, FU) {
        return !!UU && (this._gl.uniform2f(UU, uU, FU), !0)
      }
      setFloat3(UU, uU, FU, tU) {
        return !!UU && (this._gl.uniform3f(UU, uU, FU, tU), !0)
      }
      setFloat4(UU, uU, FU, tU, aU) {
        return !!UU && (this._gl.uniform4f(UU, uU, FU, tU, aU), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const UU = this._colorWrite;
          this._gl.colorMask(UU, UU, UU, UU)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(UU) {
        this.preventCacheWipeBetweenFrames && !UU || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), UU && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(UU, uU) {
        const FU = this._gl;
        let tU = FU.NEAREST,
          aU = FU.NEAREST,
          gU = !1;
        switch (UU) {
          case 11:
            tU = FU.LINEAR, aU = uU ? FU.LINEAR_MIPMAP_NEAREST : FU.LINEAR;
            break;
          case 3:
            tU = FU.LINEAR, gU = !0, aU = uU ? FU.LINEAR_MIPMAP_LINEAR : FU.LINEAR;
            break;
          case 8:
            gU = !0, tU = FU.NEAREST, aU = uU ? FU.NEAREST_MIPMAP_LINEAR : FU.NEAREST;
            break;
          case 4:
            tU = FU.NEAREST, aU = uU ? FU.NEAREST_MIPMAP_NEAREST : FU.NEAREST;
            break;
          case 5:
            tU = FU.NEAREST, aU = uU ? FU.LINEAR_MIPMAP_NEAREST : FU.LINEAR;
            break;
          case 6:
            gU = !0, tU = FU.NEAREST, aU = uU ? FU.LINEAR_MIPMAP_LINEAR : FU.LINEAR;
            break;
          case 7:
            tU = FU.NEAREST, aU = FU.LINEAR;
            break;
          case 1:
            tU = FU.NEAREST, aU = FU.NEAREST;
            break;
          case 9:
            tU = FU.LINEAR, aU = uU ? FU.NEAREST_MIPMAP_NEAREST : FU.NEAREST;
            break;
          case 10:
            gU = !0, tU = FU.LINEAR, aU = uU ? FU.NEAREST_MIPMAP_LINEAR : FU.NEAREST;
            break;
          case 2:
            tU = FU.LINEAR, aU = FU.LINEAR;
            break;
          case 12:
            tU = FU.LINEAR, aU = FU.NEAREST
        }
        return {
          min: aU,
          mag: tU,
          hasMipMaps: gU
        }
      }
      _createTexture() {
        const UU = this._gl.createTexture();
        if (!UU) throw new Error("Unable to create texture");
        return UU
      }
      _createHardwareTexture() {
        return new xU.e(this._createTexture(), this._gl)
      }
      _createInternalTexture(UU, uU) {
        let FU, tU, aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          gU = !1,
          pU = 0,
          NU = 3,
          dU = 5,
          AU = !1,
          oU = 1,
          WU = !1,
          KU = 0,
          xU = !1;
        void 0 !== uU && "object" === typeof uU ? (FU = !!uU.generateMipMaps, gU = !!uU.createMipMaps, pU = void 0 === uU.type ? 0 : uU.type, NU = void 0 === uU.samplingMode ? 3 : uU.samplingMode, dU = void 0 === uU.format ? 5 : uU.format, AU = void 0 !== uU.useSRGBBuffer && uU.useSRGBBuffer, oU = uU.samples ?? 1, tU = uU.label, WU = !!uU.createMSAATexture, KU = uU.comparisonFunction || 0, xU = !!uU.isCube) : FU = !!uU, AU && (AU = this._caps.supportSRGBBuffers && (this.zL > 1 || this.isWebGPU)), (1 !== pU || this._caps.textureFloatLinearFiltering) && (2 !== pU || this._caps.textureHalfFloatLinearFiltering) || (NU = 1), 1 !== pU || this._caps.textureFloat || (pU = 0, nU.c.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const eU = (0, qU.f)(dU),
          bU = (0, qU.d)(dU),
          CU = this._gl,
          vU = new LU.b(this, aU),
          iU = UU.width || UU,
          sU = UU.height || UU,
          GU = UU.depth || 0,
          PU = UU.layers || 0,
          hU = this._getSamplingParameters(NU, (FU || gU) && !eU),
          EU = 0 !== PU ? CU.TEXTURE_2D_ARRAY : 0 !== GU ? CU.TEXTURE_3D : xU ? CU.TEXTURE_CUBE_MAP : CU.TEXTURE_2D,
          yU = eU ? this._getInternalFormatFromDepthTextureFormat(dU, !0, bU) : this._getRGBABufferInternalSizedFormat(pU, dU, AU),
          cU = eU ? bU ? CU.DEPTH_STENCIL : CU.DEPTH_COMPONENT : this._getInternalFormat(dU),
          zU = eU ? this._getWebGLTextureTypeFromDepthTextureFormat(dU) : this._getWebGLTextureType(pU);
        if (this._bindTextureDirectly(EU, vU), 0 !== PU) vU.is2DArray = !0, CU.texImage3D(EU, 0, yU, iU, sU, PU, 0, cU, zU, null);
        else if (0 !== GU) vU.is3D = !0, CU.texImage3D(EU, 0, yU, iU, sU, GU, 0, cU, zU, null);
        else if (xU) {
          vU.isCube = !0;
          for (let UU = 0; UU < 6; UU++) CU.texImage2D(CU.TEXTURE_CUBE_MAP_POSITIVE_X + UU, 0, yU, iU, sU, 0, cU, zU, null)
        } else CU.texImage2D(EU, 0, yU, iU, sU, 0, cU, zU, null);
        if (CU.texParameteri(EU, CU.TEXTURE_MAG_FILTER, hU.mag), CU.texParameteri(EU, CU.TEXTURE_MIN_FILTER, hU.min), CU.texParameteri(EU, CU.TEXTURE_WRAP_S, CU.CLAMP_TO_EDGE), CU.texParameteri(EU, CU.TEXTURE_WRAP_T, CU.CLAMP_TO_EDGE), eU && this.zL > 1 && (0 === KU ? (CU.texParameteri(EU, CU.TEXTURE_COMPARE_FUNC, 515), CU.texParameteri(EU, CU.TEXTURE_COMPARE_MODE, CU.NONE)) : (CU.texParameteri(EU, CU.TEXTURE_COMPARE_FUNC, KU), CU.texParameteri(EU, CU.TEXTURE_COMPARE_MODE, CU.COMPARE_REF_TO_TEXTURE))), (FU || gU) && this._gl.generateMipmap(EU), this._bindTextureDirectly(EU, null), vU._useSRGBBuffer = AU, vU.baseWidth = iU, vU.baseHeight = sU, vU.width = iU, vU.height = sU, vU.depth = PU || GU, vU.isReady = !0, vU.samples = oU, vU.generateMipMaps = FU, vU.samplingMode = NU, vU.type = pU, vU.format = dU, vU.label = tU, vU.comparisonFunction = KU, this._internalTexturesCache.push(vU), WU) {
          let UU;
          if (UU = (0, qU.f)(vU.format) ? this._setupFramebufferDepthAttachments((0, qU.d)(vU.format), 19 !== vU.format, vU.width, vU.height, oU, vU.format, !0) : this._createRenderBuffer(vU.width, vU.height, oU, -1, this._getRGBABufferInternalSizedFormat(vU.type, vU.format, vU._useSRGBBuffer), -1), !UU) throw new Error("Unable to create render buffer");
          vU._autoMSAAManagement = !0;
          let uU = vU._hardwareTexture;
          uU || (uU = vU._hardwareTexture = this._createHardwareTexture()), uU.addMSAARenderBuffer(UU)
        }
        return vU
      }
      _getUseSRGBBuffer(UU, uU) {
        return UU && this._caps.supportSRGBBuffers && (this.zL > 1 || uU)
      }
      createTexture(UU, uU, FU, tU) {
        var aU = this;
        let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          nU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          NU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          dU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          AU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          oU = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          WU = arguments.length > 11 ? arguments[11] : void 0,
          KU = arguments.length > 12 ? arguments[12] : void 0,
          xU = arguments.length > 13 ? arguments[13] : void 0,
          eU = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(UU, uU, FU, tU, gU, pU, nU, (function() {
          for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
          return aU._prepareWebGLTexture(...uU, AU)
        }), ((UU, uU, FU, aU, gU, pU) => {
          const nU = this._gl,
            NU = FU.width === UU && FU.height === uU;
          gU._creationFlags = xU ?? 0;
          const dU = this._getTexImageParametersForCreateTexture(gU.format, gU._useSRGBBuffer);
          if (NU) return nU.texImage2D(nU.TEXTURE_2D, 0, dU.internalFormat, dU.format, dU.type, FU), !1;
          const AU = this._caps.maxTextureSize;
          if (FU.width > AU || FU.height > AU || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = UU, this._workingCanvas.height = uU, this._workingContext.drawImage(FU, 0, 0, FU.width, FU.height, 0, 0, UU, uU), nU.texImage2D(nU.TEXTURE_2D, 0, dU.internalFormat, dU.format, dU.type, this._workingCanvas), gU.width = UU, gU.height = uU, !1);
          {
            const UU = new LU.b(this, 2);
            this._bindTextureDirectly(nU.TEXTURE_2D, UU, !0), nU.texImage2D(nU.TEXTURE_2D, 0, dU.internalFormat, dU.format, dU.type, FU), this._rescaleTexture(UU, gU, tU, dU.format, (() => {
              this._releaseTexture(UU), this._bindTextureDirectly(nU.TEXTURE_2D, gU, !0), pU()
            }))
          }
          return !0
        }), NU, dU, AU, oU, WU, KU, eU)
      }
      _getTexImageParametersForCreateTexture(UU, uU) {
        let FU, tU;
        return 1 === this.zL ? (FU = this._getInternalFormat(UU, uU), tU = FU) : (FU = this._getInternalFormat(UU, !1), tU = this._getRGBABufferInternalSizedFormat(0, UU, uU)), {
          internalFormat: tU,
          format: FU,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(UU, uU, FU, tU, aU) {}
      _unpackFlipY(UU) {
        this._unpackFlipYCached !== UU && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, UU ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = UU))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(UU) {
        return UU.isCube ? this._gl.TEXTURE_CUBE_MAP : UU.is3D ? this._gl.TEXTURE_3D : UU.is2DArray || UU.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tU = this._getTextureTarget(uU),
          aU = this._getSamplingParameters(UU, uU.useMipMaps || FU);
        this._setTextureParameterInteger(tU, this._gl.TEXTURE_MAG_FILTER, aU.mag, uU), this._setTextureParameterInteger(tU, this._gl.TEXTURE_MIN_FILTER, aU.min), FU && aU.hasMipMaps && (uU.generateMipMaps = !0, this._gl.generateMipmap(tU)), this._bindTextureDirectly(tU, null), uU.samplingMode = UU
      }
      updateTextureDimensions(UU, uU, FU) {}
      updateTextureWrappingMode(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const aU = this._getTextureTarget(UU);
        null !== uU && (this._setTextureParameterInteger(aU, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(uU), UU), UU._cachedWrapU = uU), null !== FU && (this._setTextureParameterInteger(aU, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(FU), UU), UU._cachedWrapV = FU), (UU.is2DArray || UU.is3D) && null !== tU && (this._setTextureParameterInteger(aU, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(tU), UU), UU._cachedWrapR = tU), this._bindTextureDirectly(aU, null)
      }
      _uploadCompressedDataToTextureDirectly(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const nU = this._gl;
        let NU = nU.TEXTURE_2D;
        if (UU.isCube && (NU = nU.TEXTURE_CUBE_MAP_POSITIVE_X + gU), UU._useSRGBBuffer) switch (uU) {
          case 37492:
          case 36196:
            this._caps.etc2 ? uU = nU.COMPRESSED_SRGB8_ETC2 : UU._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? uU = nU.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : UU._useSRGBBuffer = !1;
            break;
          case 36492:
            uU = nU.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            uU = nU.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            uU = nU.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            uU = nU.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            uU = nU.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            uU = nU.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            uU = nU.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            uU = nU.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            uU = nU.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            uU = nU.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            uU = nU.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            uU = nU.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            uU = nU.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            uU = nU.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            uU = nU.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? uU = nU.COMPRESSED_SRGB_S3TC_DXT1_EXT : UU._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? uU = nU.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : UU._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? uU = nU.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : UU._useSRGBBuffer = !1;
            break;
          default:
            UU._useSRGBBuffer = !1
        }
        if (UU.generateMipMaps) {
          const gU = UU._hardwareTexture;
          gU.memoryAllocated || (nU.texStorage2D(UU.isCube ? nU.TEXTURE_CUBE_MAP : nU.TEXTURE_2D, Math.floor(Math.log2(Math.max(FU, tU))) + 1, uU, UU.width, UU.height), gU.memoryAllocated = !0), this._gl.compressedTexSubImage2D(NU, pU, 0, 0, FU, tU, uU, aU)
        } else this._gl.compressedTexImage2D(NU, pU, uU, FU, tU, 0, aU)
      }
      _uploadDataToTextureDirectly(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aU = arguments.length > 4 ? arguments[4] : void 0,
          gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const pU = this._gl,
          nU = this._getWebGLTextureType(UU.type),
          NU = this._getInternalFormat(UU.format),
          dU = void 0 === aU ? this._getRGBABufferInternalSizedFormat(UU.type, UU.format, UU._useSRGBBuffer) : this._getInternalFormat(aU, UU._useSRGBBuffer);
        this._unpackFlipY(UU.invertY);
        let AU = pU.TEXTURE_2D;
        UU.isCube && (AU = pU.TEXTURE_CUBE_MAP_POSITIVE_X + FU);
        const oU = Math.round(Math.log(UU.width) * Math.LOG2E),
          WU = Math.round(Math.log(UU.height) * Math.LOG2E),
          KU = gU ? UU.width : Math.pow(2, Math.max(oU - tU, 0)),
          xU = gU ? UU.height : Math.pow(2, Math.max(WU - tU, 0));
        pU.texImage2D(AU, tU, dU, KU, xU, 0, NU, nU, uU)
      }
      updateTextureData(UU, uU, FU, tU, aU, gU) {
        let pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          NU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const dU = this._gl,
          AU = this._getWebGLTextureType(UU.type),
          oU = this._getInternalFormat(UU.format);
        this._unpackFlipY(UU.invertY);
        let WU = dU.TEXTURE_2D,
          KU = dU.TEXTURE_2D;
        UU.isCube && (KU = dU.TEXTURE_CUBE_MAP_POSITIVE_X + pU, WU = dU.TEXTURE_CUBE_MAP), this._bindTextureDirectly(WU, UU, !0), dU.texSubImage2D(KU, nU, FU, tU, aU, gU, oU, AU, uU), NU && this._gl.generateMipmap(KU), this._bindTextureDirectly(WU, null)
      }
      _uploadArrayBufferViewToTexture(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aU = this._gl,
          gU = UU.isCube ? aU.TEXTURE_CUBE_MAP : aU.TEXTURE_2D;
        this._bindTextureDirectly(gU, UU, !0), this._uploadDataToTextureDirectly(UU, uU, FU, tU), this._bindTextureDirectly(gU, null, !0)
      }
      _prepareWebGLTextureContinuation(UU, uU, FU, tU, aU) {
        const gU = this._gl;
        if (!gU) return;
        const pU = this._getSamplingParameters(aU, !FU);
        gU.texParameteri(gU.TEXTURE_2D, gU.TEXTURE_MAG_FILTER, pU.mag), gU.texParameteri(gU.TEXTURE_2D, gU.TEXTURE_MIN_FILTER, pU.min), FU || tU || gU.generateMipmap(gU.TEXTURE_2D), this._bindTextureDirectly(gU.TEXTURE_2D, null), uU && uU.removePendingData(UU), UU.onLoadedObservable.notifyObservers(UU), UU.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
        const AU = this.getCaps().maxTextureSize,
          oU = Math.min(AU, this.needPOTTextures ? (0, KU.c)(tU.width, AU) : tU.width),
          WU = Math.min(AU, this.needPOTTextures ? (0, KU.c)(tU.height, AU) : tU.height),
          xU = this._gl;
        xU && (UU._hardwareTexture ? (this._bindTextureDirectly(xU.TEXTURE_2D, UU, !0), this._unpackFlipY(void 0 === aU || !!aU), UU.baseWidth = tU.width, UU.baseHeight = tU.height, UU.width = oU, UU.height = WU, UU.isReady = !0, UU.type = -1 !== UU.type ? UU.type : 0, UU.format = -1 !== UU.format ? UU.format : dU ?? (".jpg" !== uU || UU._useSRGBBuffer ? 5 : 4), nU(oU, WU, tU, uU, UU, (() => {
          this._prepareWebGLTextureContinuation(UU, FU, gU, pU, NU)
        })) || this._prepareWebGLTextureContinuation(UU, FU, gU, pU, NU)) : FU && FU.removePendingData(UU))
      }
      _getInternalFormatFromDepthTextureFormat(UU, uU, FU) {
        const tU = this._gl;
        if (!uU) return tU.STENCIL_INDEX8;
        let aU = FU ? tU.DEPTH_STENCIL : tU.DEPTH_COMPONENT;
        return this.zL > 1 ? 15 === UU ? aU = tU.DEPTH_COMPONENT16 : 16 === UU ? aU = tU.DEPTH_COMPONENT24 : 17 === UU || 13 === UU ? aU = FU ? tU.DEPTH24_STENCIL8 : tU.DEPTH_COMPONENT24 : 14 === UU ? aU = tU.DEPTH_COMPONENT32F : 18 === UU && (aU = FU ? tU.DEPTH32F_STENCIL8 : tU.DEPTH_COMPONENT32F) : aU = tU.DEPTH_COMPONENT16, aU
      }
      _getWebGLTextureTypeFromDepthTextureFormat(UU) {
        const uU = this._gl;
        let FU = uU.UNSIGNED_INT;
        return 15 === UU ? FU = uU.UNSIGNED_SHORT : 17 === UU || 13 === UU ? FU = uU.UNSIGNED_INT_24_8 : 14 === UU ? FU = uU.FLOAT : 18 === UU ? FU = uU.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === UU && (FU = uU.UNSIGNED_BYTE), FU
      }
      _setupFramebufferDepthAttachments(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          gU = arguments.length > 5 ? arguments[5] : void 0,
          pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const nU = this._gl;
        gU = gU ?? (UU ? 13 : 14);
        const NU = this._getInternalFormatFromDepthTextureFormat(gU, uU, UU);
        return UU && uU ? this._createRenderBuffer(FU, tU, aU, nU.DEPTH_STENCIL, NU, pU ? -1 : nU.DEPTH_STENCIL_ATTACHMENT) : uU ? this._createRenderBuffer(FU, tU, aU, NU, NU, pU ? -1 : nU.DEPTH_ATTACHMENT) : UU ? this._createRenderBuffer(FU, tU, aU, NU, NU, pU ? -1 : nU.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(UU, uU, FU, tU, aU, gU) {
        let pU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const nU = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(nU, UU, uU, FU, tU, aU, gU, pU)
      }
      _updateRenderBuffer(UU, uU, FU, tU, aU, gU, pU) {
        let nU = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const NU = this._gl;
        return NU.bindRenderbuffer(NU.RENDERBUFFER, UU), tU > 1 && NU.renderbufferStorageMultisample ? NU.renderbufferStorageMultisample(NU.RENDERBUFFER, tU, gU, uU, FU) : NU.renderbufferStorage(NU.RENDERBUFFER, aU, uU, FU), -1 !== pU && NU.framebufferRenderbuffer(NU.FRAMEBUFFER, pU, NU.RENDERBUFFER, UU), nU && NU.bindRenderbuffer(NU.RENDERBUFFER, null), UU
      }
      _releaseTexture(UU) {
        this._deleteTexture(UU._hardwareTexture), this.unbindAllTextures();
        const uU = this._internalTexturesCache.indexOf(UU); - 1 !== uU && this._internalTexturesCache.splice(uU, 1), UU._lodTextureHigh && UU._lodTextureHigh.dispose(), UU._lodTextureMid && UU._lodTextureMid.dispose(), UU._lodTextureLow && UU._lodTextureLow.dispose(), UU._irradianceTexture && UU._irradianceTexture.dispose()
      }
      _deleteTexture(UU) {
        UU?.release()
      }
      _setProgram(UU) {
        this._currentProgram !== UU && ((0, aU.s)(UU, this._gl), this._currentProgram = UU)
      }
      bindSamplers(UU) {
        const uU = UU.getPipelineContext();
        this._setProgram(uU.program);
        const FU = UU.getSamplers();
        for (let tU = 0; tU < FU.length; tU++) {
          const uU = UU.getUniform(FU[tU]);
          uU && (this._boundUniforms[tU] = uU)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aU = !1;
        const gU = uU && uU._associatedChannel > -1;
        FU && gU && (this._activeChannel = uU._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== uU || tU) {
          if (this._activateCurrentTexture(), uU && uU.isMultiview) throw nU.c.Error(["_bindTextureDirectly called with a multiview texture!", UU, uU]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(UU, uU?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = uU, uU && (uU._associatedChannel = this._activeChannel)
        } else FU && (aU = !0, this._activateCurrentTexture());
        return gU && !FU && this._bindSamplerUniformToChannel(uU._associatedChannel, this._activeChannel), aU
      }
      _bindTexture(UU, uU, FU) {
        if (void 0 === UU) return;
        uU && (uU._associatedChannel = UU), this._activeChannel = UU;
        const tU = uU ? this._getTextureTarget(uU) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(tU, uU)
      }
      unbindAllTextures() {
        for (let UU = 0; UU < this._maxSimultaneousTextures; UU++) this._activeChannel = UU, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.zL > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(UU, uU, FU, tU) {
        void 0 !== UU && (uU && (this._boundUniforms[UU] = uU), this._setTexture(UU, FU))
      }
      _bindSamplerUniformToChannel(UU, uU) {
        const FU = this._boundUniforms[UU];
        FU && FU._currentState !== uU && (this._gl.uniform1i(FU, uU), FU._currentState = uU)
      }
      _getTextureWrapMode(UU) {
        switch (UU) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(UU, uU) {
        let FU, tU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          aU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!uU) return null != this._boundTexturesCache[UU] && (this._activeChannel = UU, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.zL > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (uU.video) {
          this._activeChannel = UU;
          const FU = uU.getInternalTexture();
          FU && (FU._associatedChannel = UU), uU.update()
        } else if (4 === uU.delayLoadState) return uU.delayLoad(), !1;
        FU = aU ? uU.depthStencilTexture : uU.isReady() ? uU.getInternalTexture() : uU.isCube ? this.emptyCubeTexture : uU.is3D ? this.emptyTexture3D : uU.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !tU && FU && (FU._associatedChannel = UU);
        let gU = !0;
        this._boundTexturesCache[UU] === FU && (tU || this._bindSamplerUniformToChannel(FU._associatedChannel, UU), gU = !1), this._activeChannel = UU;
        const pU = this._getTextureTarget(FU);
        if (gU && this._bindTextureDirectly(pU, FU, tU), FU && !FU.isMultiview) {
          if (FU.isCube && FU._cachedCoordinatesMode !== uU.coordinatesMode) {
            FU._cachedCoordinatesMode = uU.coordinatesMode;
            const UU = 3 !== uU.coordinatesMode && 5 !== uU.coordinatesMode ? 1 : 0;
            uU.wrapU = UU, uU.wrapV = UU
          }
          FU._cachedWrapU !== uU.wrapU && (FU._cachedWrapU = uU.wrapU, this._setTextureParameterInteger(pU, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(uU.wrapU), FU)), FU._cachedWrapV !== uU.wrapV && (FU._cachedWrapV = uU.wrapV, this._setTextureParameterInteger(pU, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(uU.wrapV), FU)), FU.is3D && FU._cachedWrapR !== uU.wrapR && (FU._cachedWrapR = uU.wrapR, this._setTextureParameterInteger(pU, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(uU.wrapR), FU)), this._setAnisotropicLevel(pU, FU, uU.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(UU, uU, FU, tU) {
        if (void 0 !== UU && uU) {
          this._textureUnits && this._textureUnits.length === FU.length || (this._textureUnits = new Int32Array(FU.length));
          for (let uU = 0; uU < FU.length; uU++) {
            const tU = FU[uU].getInternalTexture();
            tU ? (this._textureUnits[uU] = UU + uU, tU._associatedChannel = UU + uU) : this._textureUnits[uU] = -1
          }
          this._gl.uniform1iv(uU, this._textureUnits);
          for (let UU = 0; UU < FU.length; UU++) this._setTexture(this._textureUnits[UU], FU[UU], !0)
        }
      }
      _setAnisotropicLevel(UU, uU, FU) {
        const tU = this._caps.textureAnisotropicFilterExtension;
        11 !== uU.samplingMode && 3 !== uU.samplingMode && 2 !== uU.samplingMode && (FU = 1), tU && uU._cachedAnisotropicFilteringLevel !== FU && (this._setTextureParameterFloat(UU, tU.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(FU, this._caps.maxAnisotropy), uU), uU._cachedAnisotropicFilteringLevel = FU)
      }
      _setTextureParameterFloat(UU, uU, FU, tU) {
        this._bindTextureDirectly(UU, tU, !0, !0), this._gl.texParameterf(UU, uU, FU)
      }
      _setTextureParameterInteger(UU, uU, FU, tU) {
        tU && this._bindTextureDirectly(UU, tU, !0, !0), this._gl.texParameteri(UU, uU, FU)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let UU = 0; UU < this._caps.maxVertexAttribs; UU++) this.disableAttributeByIndex(UU)
        } else
          for (let UU = 0, uU = this._vertexAttribArraysEnabled.length; UU < uU; UU++) UU >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[UU] || this.disableAttributeByIndex(UU)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, NU.l)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, aU.B)(this._gl)
      }
      attachContextLostEvent(UU) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", UU, !1)
      }
      attachContextRestoredEvent(UU) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", UU, !1)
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
      _canRenderToFramebuffer(UU) {
        const uU = this._gl;
        for (; uU.getError() !== uU.NO_ERROR;);
        let FU = !0;
        const tU = uU.createTexture();
        uU.bindTexture(uU.TEXTURE_2D, tU), uU.texImage2D(uU.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(UU), 1, 1, 0, uU.RGBA, this._getWebGLTextureType(UU), null), uU.texParameteri(uU.TEXTURE_2D, uU.TEXTURE_MIN_FILTER, uU.NEAREST), uU.texParameteri(uU.TEXTURE_2D, uU.TEXTURE_MAG_FILTER, uU.NEAREST);
        const aU = uU.createFramebuffer();
        uU.bindFramebuffer(uU.FRAMEBUFFER, aU), uU.framebufferTexture2D(uU.FRAMEBUFFER, uU.COLOR_ATTACHMENT0, uU.TEXTURE_2D, tU, 0);
        const gU = uU.checkFramebufferStatus(uU.FRAMEBUFFER);
        if (FU = FU && gU === uU.FRAMEBUFFER_COMPLETE, FU = FU && uU.getError() === uU.NO_ERROR, FU && (uU.clear(uU.COLOR_BUFFER_BIT), FU = FU && uU.getError() === uU.NO_ERROR), FU) {
          uU.bindFramebuffer(uU.FRAMEBUFFER, null);
          const UU = uU.RGBA,
            tU = uU.UNSIGNED_BYTE,
            aU = new Uint8Array(4);
          uU.readPixels(0, 0, 1, 1, UU, tU, aU), FU = FU && uU.getError() === uU.NO_ERROR
        }
        for (uU.deleteTexture(tU), uU.deleteFramebuffer(aU), uU.bindFramebuffer(uU.FRAMEBUFFER, null); !FU && uU.getError() !== uU.NO_ERROR;);
        return FU
      }
      _getWebGLTextureType(UU) {
        if (1 === this._webGLVersion) {
          switch (UU) {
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
        switch (UU) {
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
      _getInternalFormat(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = uU ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (UU) {
          case 0:
            FU = this._gl.ALPHA;
            break;
          case 1:
            FU = this._gl.LUMINANCE;
            break;
          case 2:
            FU = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            FU = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            FU = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            FU = uU ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            FU = uU ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (UU) {
          case 8:
            FU = this._gl.RED_INTEGER;
            break;
          case 9:
            FU = this._gl.RG_INTEGER;
            break;
          case 10:
            FU = this._gl.RGB_INTEGER;
            break;
          case 11:
            FU = this._gl.RGBA_INTEGER
        }
        return FU
      }
      _getRGBABufferInternalSizedFormat(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== uU) switch (uU) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return FU ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (UU) {
          case 3:
            switch (uU) {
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
            switch (uU) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return FU ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return FU ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (uU) {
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
            switch (uU) {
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
            switch (uU) {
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
            switch (uU) {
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
            switch (uU) {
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
            switch (uU) {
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
            switch (uU) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return FU ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(UU, uU, FU, tU) {
        let aU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          gU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const NU = aU ? 4 : 3,
          dU = aU ? this._gl.RGBA : this._gl.RGB,
          AU = FU * tU * NU;
        if (pU) {
          if (pU.length < AU) return nU.c.Error(`Data buffer is too small to store the read pixels (${pU.length} should be more than ${AU})`), Promise.resolve(pU)
        } else pU = new Uint8Array(AU);
        return gU && this.flushFramebuffer(), this._gl.readPixels(UU, uU, FU, tU, dU, this._gl.UNSIGNED_BYTE, pU), Promise.resolve(pU)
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
          const UU = gU.b._CreateCanvas(1, 1),
            uU = UU.getContext("webgl") || UU.getContext("experimental-webgl");
          this._IsSupported = null != uU && !!globalThis.WebGLRenderingContext
        } catch (UU) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const UU = gU.b._CreateCanvas(1, 1),
            uU = UU.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || UU.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !uU
        } catch (UU) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    iU._TempClearColorUint32 = new Uint32Array(4), iU._TempClearColorInt32 = new Int32Array(4), iU._TempClearColorFloat32 = new Float32Array(4), iU.ExceptionList = [{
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
    }], iU._ConcatenateShader = eU.g, iU._IsSupported = null, iU._HasMajorPerformanceCaveat = null
  },
  43945: (UU, uU, FU) => {
    var tU;
    FU.d(uU, {
        e: () => aU
      }),
      function(UU) {
        UU[UU.PointerMove = 0] = "PointerMove", UU[UU.PointerDown = 1] = "PointerDown", UU[UU.PointerUp = 2] = "PointerUp"
      }(tU || (tU = {}));
    class aU {}
    aU.DOM_DELTA_PIXEL = 0, aU.DOM_DELTA_LINE = 1, aU.DOM_DELTA_PAGE = 2
  },
  43943: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU,
      f: () => gU,
      j: () => aU
    });
    class tU {}
    tU.KEYDOWN = 1, tU.KEYUP = 2;
    class aU {
      constructor(UU, uU) {
        this.type = UU, this.event = uU
      }
    }
    class gU extends aU {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(UU) {
        this.skipOnKeyboardObservable = UU
      }
      constructor(UU, uU) {
        super(UU, uU), this.type = UU, this.event = uU, this.skipOnKeyboardObservable = !1
      }
    }
  },
  43936: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      g: () => pU,
      i: () => nU
    });
    var tU = FU(40401);
    class aU {}
    aU.POINTERDOWN = 1, aU.POINTERUP = 2, aU.POINTERMOVE = 4, aU.POINTERWHEEL = 8, aU.POINTERPICK = 16, aU.POINTERTAP = 32, aU.POINTERDOUBLETAP = 64;
    class gU {
      constructor(UU, uU) {
        this.type = UU, this.event = uU
      }
    }
    class pU extends gU {
      constructor(UU, uU, FU, aU) {
        super(UU, uU), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new tU.n(FU, aU)
      }
    }
    class nU extends gU {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(UU, uU), this._pickInfo = FU, this._inputManager = tU
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  43961: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    class tU {
      static CompareLightsPriority(UU, uU) {
        return UU.shadowEnabled !== uU.shadowEnabled ? (uU.shadowEnabled ? 1 : 0) - (UU.shadowEnabled ? 1 : 0) : uU.renderPriority - UU.renderPriority
      }
    }
    tU.FALLOFF_DEFAULT = 0, tU.FALLOFF_PHYSICAL = 1, tU.FALLOFF_GLTF = 2, tU.FALLOFF_STANDARD = 3, tU.LIGHTMAP_DEFAULT = 0, tU.LIGHTMAP_SPECULAR = 1, tU.LIGHTMAP_SHADOWSONLY = 2, tU.INTENSITYMODE_AUTOMATIC = 0, tU.INTENSITYMODE_LUMINOUSPOWER = 1, tU.INTENSITYMODE_LUMINOUSINTENSITY = 2, tU.INTENSITYMODE_ILLUMINANCE = 3, tU.INTENSITYMODE_LUMINANCE = 4, tU.LIGHTTYPEID_POINTLIGHT = 0, tU.LIGHTTYPEID_DIRECTIONALLIGHT = 1, tU.LIGHTTYPEID_SPOTLIGHT = 2, tU.LIGHTTYPEID_HEMISPHERICLIGHT = 3, tU.LIGHTTYPEID_RECT_AREALIGHT = 4, tU.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  43616: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU, aU = FU(40427),
      gU = FU(43622);
    ! function(UU) {
      UU[UU.Unknown = 0] = "Unknown", UU[UU.Url = 1] = "Url", UU[UU.Temp = 2] = "Temp", UU[UU.Raw = 3] = "Raw", UU[UU.Dynamic = 4] = "Dynamic", UU[UU.RenderTarget = 5] = "RenderTarget", UU[UU.MultiRenderTarget = 6] = "MultiRenderTarget", UU[UU.Cube = 7] = "Cube", UU[UU.CubeRaw = 8] = "CubeRaw", UU[UU.CubePrefiltered = 9] = "CubePrefiltered", UU[UU.Raw3D = 10] = "Raw3D", UU[UU.Raw2DArray = 11] = "Raw2DArray", UU[UU.DepthStencil = 12] = "DepthStencil", UU[UU.CubeRawRGBD = 13] = "CubeRawRGBD", UU[UU.Depth = 14] = "Depth", UU[UU.External = 15] = "External"
    }(tU || (tU = {}));
    class pU extends gU.b {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(UU) {
        this._useMipMaps = UU
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(UU) {
        this._uniqueId = UU
      }
      uL() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new aU.c, this.onErrorObservable = new aU.c, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = UU, this._source = uU, this._uniqueId = pU._Counter++, FU || (this._hardwareTexture = UU._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, UU, uU, FU), this.width = UU, this.height = uU, this.depth = FU, this.baseWidth = UU, this.baseHeight = uU, this.baseDepth = FU, this._size = UU * uU * FU
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const UU = this.onRebuildCallback(this),
            uU = uU => {
              uU._swapAndDie(this, !1), this.isReady = UU.isReady
            };
          return void(UU.isAsync ? UU.proxy.then(uU) : uU(UU.proxy))
        }
        let UU;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(UU = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (UU => {
              UU._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (UU = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), UU._swapAndDie(this, !1), this._bufferViewArray)
              for (let UU = 0; UU < this._bufferViewArray.length; UU++) {
                const uU = this._bufferViewArray[UU];
                uU && this._engine.updateRawTexture(this, uU, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, UU)
              }
            this.isReady = !0;
            break;
          case 10:
            UU = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), UU._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (UU = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), UU._swapAndDie(this, !1), this._bufferViewArray)
              for (let UU = 0; UU < this._bufferViewArray.length; UU++) {
                const uU = this._bufferViewArray[UU];
                uU && this._engine.updateRawTexture2DArray(this, uU, this.format, this.invertY, this._compression, this.type, UU)
              }
            this.isReady = !0;
            break;
          case 4:
            UU = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), UU._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(UU = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              UU._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            UU = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), UU._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return UU = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (UU => {
              UU && UU._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(UU._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(UU._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), UU._hardwareTexture = this._hardwareTexture, UU._setUniqueId(pU._Counter++), uU && (UU._isRGBD = this._isRGBD), this._lodTextureHigh && (UU._lodTextureHigh && UU._lodTextureHigh.dispose(), UU._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (UU._lodTextureMid && UU._lodTextureMid.dispose(), UU._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (UU._lodTextureLow && UU._lodTextureLow.dispose(), UU._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (UU._irradianceTexture && UU._irradianceTexture.dispose(), UU._irradianceTexture = this._irradianceTexture);
        const FU = this._engine.getLoadedTexturesCache();
        let tU = FU.indexOf(this); - 1 !== tU && FU.splice(tU, 1), tU = FU.indexOf(UU), -1 === tU && FU.push(UU)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    pU._Counter = 0
  },
  43714: (UU, uU, FU) => {
    function tU(UU) {
      return 13 === UU || 14 === UU || 15 === UU || 16 === UU || 17 === UU || 18 === UU || 19 === UU
    }

    function aU(UU) {
      return 8 === UU || 9 === UU || 10 === UU || 11 === UU
    }

    function gU(UU) {
      return 0 === UU || 5 === UU || 7 === UU || 11 === UU
    }

    function pU(UU) {
      return 13 === UU || 17 === UU || 18 === UU || 19 === UU
    }
    FU.d(uU, {
      d: () => pU,
      f: () => tU,
      j: () => aU,
      n: () => gU
    })
  },
  43622: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    class tU {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(UU) {
        this._cachedWrapU = UU
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(UU) {
        this._cachedWrapV = UU
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(UU) {
        this._cachedWrapR = UU
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(UU) {
        this._cachedAnisotropicFilteringLevel = UU
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(UU) {
        this._comparisonFunction = UU
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(UU) {
        this._useMipMaps = UU
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = UU, this._cachedWrapV = uU, this._cachedWrapR = FU, this._cachedAnisotropicFilteringLevel = tU, this.samplingMode = aU, this._comparisonFunction = gU, this
      }
      compareSampler(UU) {
        return this._cachedWrapU === UU._cachedWrapU && this._cachedWrapV === UU._cachedWrapV && this._cachedWrapR === UU._cachedWrapR && this._cachedAnisotropicFilteringLevel === UU._cachedAnisotropicFilteringLevel && this.samplingMode === UU.samplingMode && this._comparisonFunction === UU._comparisonFunction && this._useMipMaps === UU._useMipMaps
      }
    }
  },
  43880: (UU, uU, FU) => {
    function tU(UU) {
      UU.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    FU.d(uU, {
      d: () => tU
    })
  },
  43692: (UU, uU, FU) => {
    function tU(UU) {
      return void 0 === UU.getPipelineContext
    }
    FU.d(uU, {
      c: () => tU
    })
  },
  44090: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(43664);
    class aU {
      static GetEffect(UU) {
        return void 0 === UU.getPipelineContext ? UU.effect : UU
      }
      constructor(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = UU.createDrawContext(), uU && (this.materialContext = UU.createMaterialContext())
      }
      setEffect(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        FU || this.effect === UU || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = UU, void 0 !== uU && (this.defines = uU), FU && this.drawContext?.reset()
      }
      dispose() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const uU = this.effect;
          UU ? uU.dispose() : tU.b.SetImmediate((() => {
            uU.uL().onEndFrameObservable.addOnce((() => {
              uU.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  43641: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => oU,
      f: () => KU,
      i: () => dU,
      m: () => AU
    });
    var tU = FU(43644),
      aU = FU(43650),
      gU = FU(43635),
      pU = FU(42047),
      nU = FU(43662),
      NU = FU(43654);

    function dU(UU, uU) {
      return (0, aU.F)(uU).cachedPipelines[UU]
    }

    function AU(UU) {
      const uU = UU._name,
        FU = UU.context;
      if (uU && FU) {
        const UU = (0, aU.F)(FU),
          tU = UU.cachedPipelines[uU];
        tU?.dispose(), delete UU.cachedPipelines[uU]
      }
    }

    function oU(UU, uU, FU, aU, gU, pU, NU) {
      let dU, AU;
      const oU = (0, tU.l)() ? pU?.getHostDocument() : null;
      dU = "string" === typeof uU ? uU : "string" === typeof uU.vertexSource ? "source:" + uU.vertexSource : "string" === typeof uU.vertexElement ? oU?.getElementById(uU.vertexElement) || uU.vertexElement : uU.vertex || uU, AU = "string" === typeof uU ? uU : "string" === typeof uU.fragmentSource ? "source:" + uU.fragmentSource : "string" === typeof uU.fragmentElement ? oU?.getElementById(uU.fragmentElement) || uU.fragmentElement : uU.fragment || uU;
      const KU = [void 0, void 0],
        xU = () => {
          if (KU[0] && KU[1]) {
            const [tU, dU] = KU;
            (0, nU.h)(UU), (0, nU.m)(tU, UU, ((tU, AU) => {
              NU && (NU._vertexSourceCodeBeforeMigration = AU), FU && (tU = FU("vertex", tU)), UU.isFragment = !0, (0, nU.m)(dU, UU, ((pU, dU) => {
                NU && (NU._fragmentSourceCodeBeforeMigration = dU), FU && (pU = FU("fragment", pU));
                const AU = (0, nU.d)(tU, pU, UU);
                UU = null;
                const oU = function(UU, uU, FU, tU) {
                  if (FU) {
                    return {
                      vertexSourceCode: (1 === tU ? "//" : "") + "#define SHADER_NAME vertex:" + (FU.vertexElement || FU.vertex || FU.spectorName || FU) + "\n" + UU,
                      fragmentSourceCode: (1 === tU ? "//" : "") + "#define SHADER_NAME fragment:" + (FU.fragmentElement || FU.fragment || FU.spectorName || FU) + "\n" + uU
                    }
                  }
                  return {
                    vertexSourceCode: UU,
                    fragmentSourceCode: uU
                  }
                }(AU.vertexCode, AU.fragmentCode, uU, gU);
                aU?.(oU.vertexSourceCode, oU.fragmentSourceCode)
              }), pU)
            }), pU)
          }
        };
      WU(dU, "Vertex", "", (UU => {
        NU && (NU._rawVertexSourceCode = UU), KU[0] = UU, xU()
      }), gU), WU(AU, "Fragment", "Pixel", (UU => {
        NU && (NU._rawFragmentSourceCode = UU), KU[1] = UU, xU()
      }), gU)
    }

    function WU(UU, uU, FU, aU, pU, nU) {
      if ("undefined" !== typeof HTMLElement && UU instanceof HTMLElement) {
        return void aU((0, tU.e)(UU))
      }
      if ("source:" === UU.substring(0, 7)) return void aU(UU.substring(7));
      if ("base64:" === UU.substring(0, 7)) {
        return void aU(window.atob(UU.substring(7)))
      }
      const dU = gU.b.GetShadersStore(pU);
      if (dU[UU + uU + "Shader"]) return void aU(dU[UU + uU + "Shader"]);
      if (FU && dU[UU + FU + "Shader"]) return void aU(dU[UU + FU + "Shader"]);
      let AU;
      if (AU = "." === UU[0] || "/" === UU[0] || UU.indexOf("http") > -1 ? UU : gU.b.GetShadersRepository(pU) + UU, !(nU = nU || NU.m)) throw new Error("loadFileInjection is not defined");
      nU(AU + "." + uU.toLowerCase() + ".fx", aU)
    }
    const KU = (UU, uU, FU, tU) => {
      try {
        const gU = UU.context ? (0, aU.F)(UU.context) : null;
        gU && (gU.disableParallelShaderCompile = UU.disableParallelCompilation);
        const pU = UU.existingPipelineContext || uU(UU.shaderProcessingContext);
        return pU._name = UU.name, UU.name && gU && (gU.cachedPipelines[UU.name] = pU), FU(pU, UU.vertex, UU.fragment, !!UU.createAsRaw, "", "", UU.rebuildRebind, UU.defines, UU.transformFeedbackVaryings, "", (() => {
          tU(pU, (() => {
            UU.onRenderingStateCompiled?.(pU)
          }))
        })), pU
      } catch (gU) {
        throw pU.c.Error("Error compiling effect"), gU
      }
    }
  },
  43629: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => NU
    });
    var tU = FU(40427),
      aU = FU(42047),
      gU = FU(43635),
      pU = FU(43641),
      nU = FU(43664);
    class NU {
      static get ShadersRepository() {
        return gU.b.ShadersRepository
      }
      static set ShadersRepository(UU) {
        gU.b.ShadersRepository = UU
      }
      get uZ() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new tU.c), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(UU, uU, FU) {
        let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          gU = arguments.length > 4 ? arguments[4] : void 0,
          nU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          dU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          AU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          oU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          WU = arguments.length > 9 ? arguments[9] : void 0,
          KU = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          xU = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          LU = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new tU.c, this.onErrorObservable = new tU.c, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = UU, this._key = KU;
        const eU = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let bU;
        if (uU.attributes) {
          const UU = uU;
          if (this._engine = FU, this._attributesNames = UU.attributes, this._uniformsNames = UU.uniformsNames.concat(UU.samplers), this._samplerList = UU.samplers.slice(), this.defines = UU.defines, this.onError = UU.onError, this.onCompiled = UU.onCompiled, this._fallbacks = UU.fallbacks, this._indexParameters = UU.indexParameters, this._transformFeedbackVaryings = UU.transformFeedbackVaryings || null, this._multiTarget = !!UU.multiTarget, this._shaderLanguage = UU.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!UU.disableParallelShaderCompilation, UU.uniformBuffersNames) {
            this._uniformBuffersNamesList = UU.uniformBuffersNames.slice();
            for (let uU = 0; uU < UU.uniformBuffersNames.length; uU++) this._uniformBuffersNames[UU.uniformBuffersNames[uU]] = uU
          }
          this._processFinalCode = UU.processFinalCode ?? null, this._processCodeAfterIncludes = UU.processCodeAfterIncludes ?? void 0, LU = UU.extraInitializationsAsync, bU = UU.existingPipelineContext
        } else this._engine = gU, this.defines = null == nU ? "" : nU, this._uniformsNames = FU.concat(aU), this._samplerList = aU ? aU.slice() : [], this._attributesNames = uU, this._uniformBuffersNamesList = [], this._shaderLanguage = xU, this.onError = oU, this.onCompiled = AU, this._indexParameters = WU, this._fallbacks = dU;
        "WEBGL2" === this._engine.shaderPlatformName && (bU = (0, pU.i)(eU, this._engine._gl) ?? bU), this._attributeLocationByName = {}, this.uniqueId = NU._UniqueIdSeed++, bU ? (this._pipelineContext = bU, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, LU).catch((UU => {
          const uU = UU?.message ?? String(UU),
            FU = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${uU}`);
          UU && "string" === typeof UU.stack && (FU.stack = `${FU.message}\nCaused by: ${UU.stack}`), this._processCompilationErrors(FU)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.uZ || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tU = arguments.length > 3 ? arguments[3] : void 0;
        tU && await tU(), this._processingContext = FU || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const aU = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: UU ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: gU.b.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: gU.b.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          NpU: this._engine.NpU,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, pU.c)(aU, this.name, this._processFinalCode, ((UU, FU) => {
          this._vertexSourceCode = UU, this._fragmentSourceCode = FU, this._prepareEffect(uU)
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
        return !!this._engine.uZ || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      uL() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(UU) {
        return this._attributes[UU]
      }
      getAttributeLocationByName(UU) {
        return this._attributeLocationByName[UU]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(UU) {
        return this._uniformsNames.indexOf(UU)
      }
      getUniform(UU) {
        return this._uniforms[UU]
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
        return await new Promise((UU => {
          this.executeWhenCompiled(UU)
        }))
      }
      executeWhenCompiled(UU) {
        this.isReady() ? UU(this) : (this.onCompileObservable.add((uU => {
          UU(uU)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(UU) {
        (0, nU.c)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (uU => {
          this._processCompilationErrors(uU, UU)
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
            NpU: this._engine.NpU,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(UU, uU, FU, tU) {
        this._isReady = !1, this._vertexSourceCodeOverride = UU, this._fragmentSourceCodeOverride = uU, this.onError = (UU, uU) => {
          tU && tU(uU)
        }, this.onCompiled = () => {
          const UU = this.uL().scenes;
          if (UU)
            for (let uU = 0; uU < UU.length; uU++) UU[uU].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(FU)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(UU) {
        if (this._pipelineContext = UU, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let uU = 0; uU < this._attributesNames.length; uU++) {
            const UU = this._attributesNames[uU];
            this._attributeLocationByName[UU] = this._attributes[uU]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), NU.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = this._pipelineContext;
        this._isReady = !1;
        try {
          const FU = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            tU = FU ? null : this.defines,
            aU = FU ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            gU = FU ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            nU = this._engine;
          this._pipelineContext = (0, pU.f)({
            existingPipelineContext: UU ? uU : null,
            vertex: aU,
            fragment: gU,
            context: "WEBGL2" === nU.shaderPlatformName || "WEBGL1" === nU.shaderPlatformName ? nU._gl : void 0,
            rebuildRebind: (UU, uU, FU, tU) => this._rebuildProgram(UU, uU, FU, tU),
            defines: tU,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: FU,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: FU => {
              uU && !UU && this._engine._deletePipelineContext(uU), FU && this._onRenderingStateCompiled(FU)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(uU)
        } catch (FU) {
          this._processCompilationErrors(FU, uU)
        }
      }
      _getShaderCodeAndErrorLine(UU, uU, FU) {
        const tU = FU ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let aU = null;
        if (uU && UU) {
          const gU = uU.match(tU);
          if (gU && 2 === gU.length) {
            const uU = parseInt(gU[1]),
              tU = UU.split("\n", -1);
            tU.length >= uU && (aU = `Offending line [${uU}] in ${FU?"fragment":"vertex"} code: ${tU[uU-1]}`)
          }
        }
        return [UU, aU]
      }
      _processCompilationErrors(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof UU?.stack ? UU.stack : UU?.message ?? String(UU);
        const FU = this._attributesNames,
          tU = this._fallbacks;
        if (aU.c.Error("Unable to compile effect:"), aU.c.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), aU.c.Error(`Attributes: ${FU.join(" ")}`), aU.c.Error("Defines:\n" + this.defines), NU.LogShaderCodeOnCompilationError) {
          let UU, uU = null,
            FU = null;
          this._pipelineContext?._getVertexShaderCode() && ([UU, uU] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), UU && (aU.c.Error("Vertex code:"), aU.c.Error(UU))), this._pipelineContext?._getFragmentShaderCode() && ([UU, FU] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), UU && (aU.c.Error("Fragment code:"), aU.c.Error(UU))), uU && aU.c.Error(uU), FU && aU.c.Error(FU)
        }
        aU.c.Error("Error: " + this._compilationError);
        const gU = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        uU && (this._pipelineContext = uU, this._isReady = !0, gU()), tU ? (this._pipelineContext = null, tU.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, aU.c.Error("Trying next fallback."), this.defines = tU.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, gU(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, uU || gU())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(UU, uU) {
        this._engine._bindTexture(this._samplers[UU], uU, UU)
      }
      setTexture(UU, uU) {
        this._engine.setTexture(this._samplers[UU], this._uniforms[UU], uU, UU)
      }
      setTextureArray(UU, uU) {
        const FU = UU + "Ex";
        if (-1 === this._samplerList.indexOf(FU + "0")) {
          const tU = this._samplerList.indexOf(UU);
          for (let UU = 1; UU < uU.length; UU++) {
            const uU = FU + (UU - 1).toString();
            this._samplerList.splice(tU + UU, 0, uU)
          }
          let aU = 0;
          for (const UU of this._samplerList) this._samplers[UU] = aU, aU += 1
        }
        this._engine.setTextureArray(this._samplers[UU], this._uniforms[UU], uU, UU)
      }
      bindUniformBuffer(UU, uU) {
        const FU = this._uniformBuffersNames[uU];
        void 0 === FU || NU._BaseCache[FU] === UU && this._engine._features.useUBOBindingCache || (NU._BaseCache[FU] = UU, this._engine.bindUniformBufferBase(UU, FU, uU))
      }
      bindUniformBlock(UU, uU) {
        this._engine.bindUniformBlock(this._pipelineContext, UU, uU)
      }
      setInt(UU, uU) {
        return this._pipelineContext.setInt(UU, uU), this
      }
      setInt2(UU, uU, FU) {
        return this._pipelineContext.setInt2(UU, uU, FU), this
      }
      setInt3(UU, uU, FU, tU) {
        return this._pipelineContext.setInt3(UU, uU, FU, tU), this
      }
      setInt4(UU, uU, FU, tU, aU) {
        return this._pipelineContext.setInt4(UU, uU, FU, tU, aU), this
      }
      setIntArray(UU, uU) {
        return this._pipelineContext.setIntArray(UU, uU), this
      }
      setIntArray2(UU, uU) {
        return this._pipelineContext.setIntArray2(UU, uU), this
      }
      setIntArray3(UU, uU) {
        return this._pipelineContext.setIntArray3(UU, uU), this
      }
      setIntArray4(UU, uU) {
        return this._pipelineContext.setIntArray4(UU, uU), this
      }
      setUInt(UU, uU) {
        return this._pipelineContext.setUInt(UU, uU), this
      }
      setUInt2(UU, uU, FU) {
        return this._pipelineContext.setUInt2(UU, uU, FU), this
      }
      setUInt3(UU, uU, FU, tU) {
        return this._pipelineContext.setUInt3(UU, uU, FU, tU), this
      }
      setUInt4(UU, uU, FU, tU, aU) {
        return this._pipelineContext.setUInt4(UU, uU, FU, tU, aU), this
      }
      setUIntArray(UU, uU) {
        return this._pipelineContext.setUIntArray(UU, uU), this
      }
      setUIntArray2(UU, uU) {
        return this._pipelineContext.setUIntArray2(UU, uU), this
      }
      setUIntArray3(UU, uU) {
        return this._pipelineContext.setUIntArray3(UU, uU), this
      }
      setUIntArray4(UU, uU) {
        return this._pipelineContext.setUIntArray4(UU, uU), this
      }
      setFloatArray(UU, uU) {
        return this._pipelineContext.setArray(UU, uU), this
      }
      setFloatArray2(UU, uU) {
        return this._pipelineContext.setArray2(UU, uU), this
      }
      setFloatArray3(UU, uU) {
        return this._pipelineContext.setArray3(UU, uU), this
      }
      setFloatArray4(UU, uU) {
        return this._pipelineContext.setArray4(UU, uU), this
      }
      setArray(UU, uU) {
        return this._pipelineContext.setArray(UU, uU), this
      }
      setArray2(UU, uU) {
        return this._pipelineContext.setArray2(UU, uU), this
      }
      setArray3(UU, uU) {
        return this._pipelineContext.setArray3(UU, uU), this
      }
      setArray4(UU, uU) {
        return this._pipelineContext.setArray4(UU, uU), this
      }
      setMatrices(UU, uU) {
        return this._pipelineContext.setMatrices(UU, uU), this
      }
      setMatrix(UU, uU) {
        return this._pipelineContext.setMatrix(UU, uU), this
      }
      setMatrix3x3(UU, uU) {
        return this._pipelineContext.setMatrix3x3(UU, uU), this
      }
      setMatrix2x2(UU, uU) {
        return this._pipelineContext.setMatrix2x2(UU, uU), this
      }
      setFloat(UU, uU) {
        return this._pipelineContext.setFloat(UU, uU), this
      }
      setBool(UU, uU) {
        return this._pipelineContext.setInt(UU, uU ? 1 : 0), this
      }
      setVector2(UU, uU) {
        return this._pipelineContext.setVector2(UU, uU), this
      }
      setFloat2(UU, uU, FU) {
        return this._pipelineContext.setFloat2(UU, uU, FU), this
      }
      setVector3(UU, uU) {
        return this._pipelineContext.setVector3(UU, uU), this
      }
      setFloat3(UU, uU, FU, tU) {
        return this._pipelineContext.setFloat3(UU, uU, FU, tU), this
      }
      setVector4(UU, uU) {
        return this._pipelineContext.setVector4(UU, uU), this
      }
      setQuaternion(UU, uU) {
        return this._pipelineContext.setQuaternion(UU, uU), this
      }
      setFloat4(UU, uU, FU, tU, aU) {
        return this._pipelineContext.setFloat4(UU, uU, FU, tU, aU), this
      }
      setColor3(UU, uU) {
        return this._pipelineContext.setColor3(UU, uU), this
      }
      setColor4(UU, uU, FU) {
        return this._pipelineContext.setColor4(UU, uU, FU), this
      }
      setDirectColor4(UU, uU) {
        return this._pipelineContext.setDirectColor4(UU, uU), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (NU.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, pU.m)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        uU && (gU.b.GetShadersStore(tU)[`${UU}PixelShader`] = uU), FU && (gU.b.GetShadersStore(tU)[`${UU}VertexShader`] = FU)
      }
      static ResetCache() {
        NU._BaseCache = {}
      }
    }
    NU.LogShaderCodeOnCompilationError = !0, NU.PersistentMode = !1, NU.AutomaticallyClearCodeCache = !1, NU._UniqueIdSeed = 0, NU._BaseCache = {}, NU.ShadersStore = gU.b.ShadersStore, NU.IncludesShadersStore = gU.b.IncludesShadersStore
  },
  43910: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      f: () => GU,
      g: () => sU
    });
    var tU = FU(43629),
      aU = FU(40401),
      gU = FU(40432),
      pU = FU(43897);
    const nU = new aU.e,
      NU = new aU.e,
      dU = new aU.e,
      AU = {
        vY: () => {},
        eyeAtCamera: !0
      };

    function oU(UU, uU, FU) {
      const tU = FU.opU(),
        aU = uU.opU();
      for (let gU = 0; gU < 16; gU++) tU[gU] = aU[gU];
      return tU[12] -= UU.x, tU[13] -= UU.y, tU[14] -= UU.z, FU.markAsUpdated(), FU
    }

    function WU(UU, uU, FU) {
      return (0, gU.e)(uU, NU), oU(UU, NU, dU), (0, gU.e)(dU, FU), FU
    }

    function KU(UU, uU, FU) {
      if (!AU.eyeAtCamera) return WU(UU, uU, FU);
      const tU = FU.opU(),
        aU = uU.opU();
      for (let gU = 0; gU < 16; gU++) tU[gU] = aU[gU];
      return tU[12] = 0, tU[13] = 0, tU[14] = 0, FU.markAsUpdated(), FU
    }

    function xU(UU, uU, FU, tU) {
      return (0, gU.m)(KU(UU, uU, tU), FU, tU), tU
    }

    function LU(UU, uU, FU, tU) {
      return (0, gU.e)(FU, NU), (0, gU.m)(uU, NU, dU), oU(UU, dU, NU), KU(UU, FU, dU), (0, gU.m)(NU, dU, tU), tU
    }

    function eU(UU, uU, FU, tU, aU, pU) {
      return (0, gU.e)(FU, NU), (0, gU.m)(uU, NU, dU), oU(UU, dU, NU), xU(UU, tU, aU, dU), (0, gU.m)(NU, dU, pU), pU
    }

    function bU(UU, uU) {
      const FU = AU.vY();
      if (!FU || nU === uU) return uU;
      nU.updateFlag = uU.updateFlag;
      const tU = FU.floatingOriginOffset;
      switch (UU) {
        case "world":
          return oU(tU, uU, nU);
        case "view":
          return KU(tU, uU, nU);
        case "worldView":
          return LU(tU, uU, FU.getViewMatrix(), nU);
        case "viewProjection":
          return xU(tU, FU.getViewMatrix(), FU.getProjectionMatrix(), nU);
        case "worldViewProjection":
          return eU(tU, uU, FU.getTransformMatrix(), FU.getViewMatrix(), FU.getProjectionMatrix(), nU);
        default:
          if (UU.startsWith("u_")) {
            const aU = UU.toLowerCase();
            if (aU.startsWith("u_worldviewprojection")) return eU(tU, uU, FU.getTransformMatrix(), FU.getViewMatrix(), FU.getProjectionMatrix(), nU);
            if (aU.startsWith("u_viewprojection")) return xU(tU, FU.getViewMatrix(), FU.getProjectionMatrix(), nU);
            if (aU.startsWith("u_worldview")) return LU(tU, uU, FU.getViewMatrix(), nU);
            if (aU.startsWith("u_world")) return oU(tU, uU, nU);
            if (aU.startsWith("u_view")) return KU(tU, uU, nU)
          }
          return uU
      }
    }
    const qU = pU.b,
      CU = tU.b,
      vU = qU.prototype._updateMatrixForUniform,
      iU = tU.b.prototype.setMatrix;

    function sU() {
      tU.b.prototype.setMatrix = iU, CU._setMatrixOverride = void 0, qU.prototype._updateMatrixForUniform = vU, qU.prototype._updateMatrixForUniformOverride = void 0
    }

    function GU() {
      CU.prototype._setMatrixOverride = iU, CU.prototype.setMatrix = function(UU, uU) {
        return this._setMatrixOverride(UU, bU(UU, uU)), this
      }, qU.prototype._updateMatrixForUniformOverride = vU, qU.prototype._updateMatrixForUniform = function(UU, uU) {
        this._updateMatrixForUniformOverride(UU, bU(UU, uU))
      }
    }
  },
  43889: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      f: () => aU
    });
    var tU = FU(43880);

    function aU(UU, uU) {
      uU.WHITEBALANCE && UU.push("whiteBalanceMatrix"), uU.EXPOSURE && UU.push("exposureLinear"), uU.CONTRAST && UU.push("contrast"), uU.COLORGRADING && UU.push("colorTransformSettings"), (uU.VIGNETTE || uU.DITHER) && UU.push("vInverseScreenSize"), uU.VIGNETTE && (UU.push("vignetteSettings1"), UU.push("vignetteSettings2")), uU.COLORCURVES && (0, tU.d)(UU), uU.DITHER && UU.push("ditherIntensity")
    }

    function gU(UU, uU) {
      uU.COLORGRADING && UU.push("txColorTransform")
    }
  },
  43875: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => cU,
      i: () => SU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(40427),
      pU = FU(40516),
      nU = FU(40429),
      NU = FU(40401);
    const dU = [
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
      AU = 1e6 / dU[dU.length - 1][0],
      oU = 150;

    function WU(UU, uU) {
      const FU = Number.isNaN(UU) ? AU : Math.max(UU, AU),
        tU = (0, nU.Clamp)(1e6 / FU, dU[0][0], dU[dU.length - 1][0]);
      let aU = 0,
        gU = dU.length - 1;
      for (; gU - aU > 1;) {
        const UU = aU + gU >> 1;
        dU[UU][0] <= tU ? aU = UU : gU = UU
      }
      const pU = aU,
        [WU, KU, xU, LU] = dU[pU],
        [eU, bU, qU, CU] = dU[pU + 1],
        vU = (tU - WU) / (eU - WU),
        iU = NU.n.Lerp(new NU.n(KU, xU), new NU.n(bU, qU), vU),
        sU = NU.n.Normalize(new NU.n(1, LU)),
        GU = NU.n.Normalize(new NU.n(1, CU)),
        PU = NU.n.Normalize(NU.n.Lerp(sU, GU, vU)),
        hU = (0, nU.Clamp)(uU, -150, oU);
      iU.ddU(PU.scale(hU / 3e3));
      const EU = 2 * iU.x - 8 * iU.y + 4,
        yU = 3 * iU.x / EU,
        cU = 2 * iU.y / EU;
      return new NU.p(yU / cU, 1, (1 - yU - cU) / cU)
    }
    const KU = NU.e.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      xU = NU.e.Invert(KU);

    function LU(UU, uU) {
      const FU = uU > 0 ? UU / uU : 10;
      return (0, nU.Clamp)(FU, .1, 10)
    }

    function eU(UU, uU) {
      const FU = NU.p.TransformNormal(UU, KU),
        tU = NU.p.TransformNormal(uU, KU),
        aU = NU.e.FromArray([LU(tU.x, FU.x), 0, 0, 0, 0, LU(tU.y, FU.y), 0, 0, 0, 0, LU(tU.z, FU.z), 0, 0, 0, 0, 1]);
      return KU.multiply(aU).multiply(xU)
    }
    const bU = new NU.p(.95047, 1, 1.08883),
      qU = NU.e.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(eU(bU, WU(6500, 0))),
      CU = NU.e.Invert(qU),
      vU = NU.p.TransformNormal(new NU.p(1, 1, 1), qU);
    var iU = FU(43795),
      sU = FU(43880);
    let GU = (() => {
      var UU;
      let uU, FU, gU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU = [],
        bU = [],
        qU = [],
        CU = [],
        vU = [],
        GU = [],
        PU = [],
        hU = [],
        EU = [],
        yU = [],
        cU = [],
        zU = [],
        JU = [],
        SU = [],
        ZU = [],
        jU = [],
        QU = [],
        rU = [],
        IU = [],
        kU = [],
        BU = [],
        MU = [],
        XU = [],
        RU = [];
      return UU = class {
        constructor() {
          this._dirty = !0, this._tempColor = new pU.e(0, 0, 0, 0), this._globalCurve = new pU.e(0, 0, 0, 0), this._highlightsCurve = new pU.e(0, 0, 0, 0), this._midtonesCurve = new pU.e(0, 0, 0, 0), this._shadowsCurve = new pU.e(0, 0, 0, 0), this._positiveCurve = new pU.e(0, 0, 0, 0), this._negativeCurve = new pU.e(0, 0, 0, 0), this._globalHue = (0, tU.l)(this, eU, 30), this._globalDensity = ((0, tU.l)(this, bU), (0, tU.l)(this, qU, 0)), this._globalSaturation = ((0, tU.l)(this, CU), (0, tU.l)(this, vU, 0)), this._globalExposure = ((0, tU.l)(this, GU), (0, tU.l)(this, PU, 0)), this._highlightsHue = ((0, tU.l)(this, hU), (0, tU.l)(this, EU, 30)), this._highlightsDensity = ((0, tU.l)(this, yU), (0, tU.l)(this, cU, 0)), this._highlightsSaturation = ((0, tU.l)(this, zU), (0, tU.l)(this, JU, 0)), this._highlightsExposure = ((0, tU.l)(this, SU), (0, tU.l)(this, ZU, 0)), this._midtonesHue = ((0, tU.l)(this, jU), (0, tU.l)(this, QU, 30)), this._midtonesDensity = ((0, tU.l)(this, rU), (0, tU.l)(this, IU, 0)), this._midtonesSaturation = ((0, tU.l)(this, kU), (0, tU.l)(this, BU, 0)), this._midtonesExposure = ((0, tU.l)(this, MU), (0, tU.l)(this, XU, 0)), this._shadowsHue = ((0, tU.l)(this, RU), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(UU) {
          this._globalHue = UU, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(UU) {
          this._globalDensity = UU, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(UU) {
          this._globalSaturation = UU, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(UU) {
          this._globalExposure = UU, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(UU) {
          this._highlightsHue = UU, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(UU) {
          this._highlightsDensity = UU, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(UU) {
          this._highlightsSaturation = UU, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(UU) {
          this._highlightsExposure = UU, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(UU) {
          this._midtonesHue = UU, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(UU) {
          this._midtonesDensity = UU, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(UU) {
          this._midtonesSaturation = UU, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(UU) {
          this._midtonesExposure = UU, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(UU) {
          this._shadowsHue = UU, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(UU) {
          this._shadowsDensity = UU, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(UU) {
          this._shadowsSaturation = UU, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(UU) {
          this._shadowsExposure = UU, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(uU, FU, tU, aU, gU) {
          null != uU && (uU = UU._Clamp(uU, 0, 360), FU = UU._Clamp(FU, -100, 100), tU = UU._Clamp(tU, -100, 100), aU = UU._Clamp(aU, -100, 100), FU = UU._ApplyColorGradingSliderNonlinear(FU), FU *= .5, aU = UU._ApplyColorGradingSliderNonlinear(aU), FU < 0 && (FU *= -1, uU = (uU + 180) % 360), UU._FromHSBToRef(uU, FU, 50 + .25 * aU, gU), gU.scaleToRef(2, gU), gU.a = 1 + .01 * tU)
        }
        static _ApplyColorGradingSliderNonlinear(UU) {
          UU /= 100;
          let uU = Math.abs(UU);
          return uU = Math.pow(uU, 2), UU < 0 && (uU *= -1), uU *= 100, uU
        }
        static _FromHSBToRef(uU, FU, tU, aU) {
          let gU = UU._Clamp(uU, 0, 360);
          const pU = UU._Clamp(FU / 100, 0, 1),
            nU = UU._Clamp(tU / 100, 0, 1);
          if (0 === pU) aU.r = nU, aU.g = nU, aU.b = nU;
          else {
            gU /= 60;
            const UU = Math.floor(gU),
              uU = gU - UU,
              FU = nU * (1 - pU),
              tU = nU * (1 - pU * uU),
              NU = nU * (1 - pU * (1 - uU));
            switch (UU) {
              case 0:
                aU.r = nU, aU.g = NU, aU.b = FU;
                break;
              case 1:
                aU.r = tU, aU.g = nU, aU.b = FU;
                break;
              case 2:
                aU.r = FU, aU.g = nU, aU.b = NU;
                break;
              case 3:
                aU.r = FU, aU.g = tU, aU.b = nU;
                break;
              case 4:
                aU.r = NU, aU.g = FU, aU.b = nU;
                break;
              default:
                aU.r = nU, aU.g = FU, aU.b = tU
            }
          }
          aU.a = 1
        }
        static _Clamp(UU, uU, FU) {
          return Math.min(Math.max(UU, uU), FU)
        }
        clone() {
          return iU.b.Clone((() => new UU), this)
        }
        serialize() {
          return iU.b.Serialize(this)
        }
        _bind(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), UU && (UU.setFloat4(uU, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), UU.setFloat4(FU, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), UU.setFloat4(tU, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const pU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        uU = [(0, aU.K)()], FU = [(0, aU.K)()], gU = [(0, aU.K)()], nU = [(0, aU.K)()], NU = [(0, aU.K)()], dU = [(0, aU.K)()], AU = [(0, aU.K)()], oU = [(0, aU.K)()], WU = [(0, aU.K)()], KU = [(0, aU.K)()], xU = [(0, aU.K)()], LU = [(0, aU.K)()], (0, tU.j)(null, null, uU, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: UU => "_globalHue" in UU,
            get: UU => UU._globalHue,
            set: (UU, uU) => {
              UU._globalHue = uU
            }
          },
          metadata: pU
        }, eU, bU), (0, tU.j)(null, null, FU, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: UU => "_globalDensity" in UU,
            get: UU => UU._globalDensity,
            set: (UU, uU) => {
              UU._globalDensity = uU
            }
          },
          metadata: pU
        }, qU, CU), (0, tU.j)(null, null, gU, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: UU => "_globalSaturation" in UU,
            get: UU => UU._globalSaturation,
            set: (UU, uU) => {
              UU._globalSaturation = uU
            }
          },
          metadata: pU
        }, vU, GU), (0, tU.j)(null, null, nU, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: UU => "_globalExposure" in UU,
            get: UU => UU._globalExposure,
            set: (UU, uU) => {
              UU._globalExposure = uU
            }
          },
          metadata: pU
        }, PU, hU), (0, tU.j)(null, null, NU, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: UU => "_highlightsHue" in UU,
            get: UU => UU._highlightsHue,
            set: (UU, uU) => {
              UU._highlightsHue = uU
            }
          },
          metadata: pU
        }, EU, yU), (0, tU.j)(null, null, dU, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: UU => "_highlightsDensity" in UU,
            get: UU => UU._highlightsDensity,
            set: (UU, uU) => {
              UU._highlightsDensity = uU
            }
          },
          metadata: pU
        }, cU, zU), (0, tU.j)(null, null, AU, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: UU => "_highlightsSaturation" in UU,
            get: UU => UU._highlightsSaturation,
            set: (UU, uU) => {
              UU._highlightsSaturation = uU
            }
          },
          metadata: pU
        }, JU, SU), (0, tU.j)(null, null, oU, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: UU => "_highlightsExposure" in UU,
            get: UU => UU._highlightsExposure,
            set: (UU, uU) => {
              UU._highlightsExposure = uU
            }
          },
          metadata: pU
        }, ZU, jU), (0, tU.j)(null, null, WU, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: UU => "_midtonesHue" in UU,
            get: UU => UU._midtonesHue,
            set: (UU, uU) => {
              UU._midtonesHue = uU
            }
          },
          metadata: pU
        }, QU, rU), (0, tU.j)(null, null, KU, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: UU => "_midtonesDensity" in UU,
            get: UU => UU._midtonesDensity,
            set: (UU, uU) => {
              UU._midtonesDensity = uU
            }
          },
          metadata: pU
        }, IU, kU), (0, tU.j)(null, null, xU, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: UU => "_midtonesSaturation" in UU,
            get: UU => UU._midtonesSaturation,
            set: (UU, uU) => {
              UU._midtonesSaturation = uU
            }
          },
          metadata: pU
        }, BU, MU), (0, tU.j)(null, null, LU, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: UU => "_midtonesExposure" in UU,
            get: UU => UU._midtonesExposure,
            set: (UU, uU) => {
              UU._midtonesExposure = uU
            }
          },
          metadata: pU
        }, XU, RU), pU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pU
        })
      })(), UU.PrepareUniforms = sU.d, UU
    })();

    function PU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      UU._bind(uU, FU, tU, aU)
    }
    var hU = FU(43705),
      EU = FU(43889),
      yU = FU(40440);
    let cU = (() => {
        var UU;
        let uU, FU, dU, KU, xU, LU, bU, sU, yU, cU, zU, JU, SU, ZU, jU, QU, rU, IU, kU, BU, MU, XU, RU, fU, lU, OU, TU, HU, mU = [],
          wU = [],
          YU = [],
          VU = [],
          DU = [],
          Uu = [],
          uu = [],
          Fu = [],
          tu = [],
          au = [],
          gu = [],
          pu = [],
          nu = [],
          Nu = [],
          du = [],
          Au = [],
          ou = [],
          Wu = [],
          Ku = [],
          xu = [],
          Lu = [],
          eu = [],
          bu = [],
          qu = [],
          Cu = [],
          vu = [],
          iu = [],
          su = [],
          Gu = [],
          Pu = [],
          hu = [],
          Eu = [],
          yu = [],
          cu = [],
          zu = [],
          Ju = [],
          Su = [],
          Zu = [],
          ju = [],
          Qu = [],
          ru = [],
          Iu = [],
          ku = [],
          Bu = [],
          Mu = [],
          Xu = [],
          Ru = [],
          fu = [],
          lu = [],
          Ou = [],
          Tu = [],
          Hu = [],
          mu = [],
          wu = [],
          Yu = [],
          Vu = [];
        return UU = class {
          constructor() {
            this.colorCurves = (0, tU.l)(this, mU, new GU), this._colorCurvesEnabled = ((0, tU.l)(this, wU), (0, tU.l)(this, YU, !1)), this._colorGradingTexture = ((0, tU.l)(this, VU), (0, tU.l)(this, DU, void 0)), this._colorGradingEnabled = ((0, tU.l)(this, Uu), (0, tU.l)(this, uu, !1)), this._colorGradingWithGreenDepth = ((0, tU.l)(this, Fu), (0, tU.l)(this, tu, !0)), this._colorGradingBGR = ((0, tU.l)(this, au), (0, tU.l)(this, gu, !0)), this._exposure = ((0, tU.l)(this, pu), (0, tU.l)(this, nu, 1)), this._toneMappingEnabled = ((0, tU.l)(this, Nu), (0, tU.l)(this, du, !1)), this._toneMappingType = ((0, tU.l)(this, Au), (0, tU.l)(this, ou, UU.TONEMAPPING_STANDARD)), this._contrast = ((0, tU.l)(this, Wu), (0, tU.l)(this, Ku, 1)), this._whiteBalanceEnabled = ((0, tU.l)(this, xu), (0, tU.l)(this, Lu, !1)), this._temperature = ((0, tU.l)(this, eu), (0, tU.l)(this, bu, 6500)), this._tint = ((0, tU.l)(this, qu), (0, tU.l)(this, Cu, 0)), this._whiteBalanceMatrix = ((0, tU.l)(this, vu), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, tU.l)(this, iu, 0), this.vignetteCenterX = ((0, tU.l)(this, su), (0, tU.l)(this, Gu, 0)), this.vignetteCenterY = ((0, tU.l)(this, Pu), (0, tU.l)(this, hu, 0)), this.vignetteWeight = ((0, tU.l)(this, Eu), (0, tU.l)(this, yu, 1.5)), this.vignetteColor = ((0, tU.l)(this, cu), (0, tU.l)(this, zu, new pU.e(0, 0, 0, 0))), this.vignetteCameraFov = ((0, tU.l)(this, Ju), (0, tU.l)(this, Su, .5)), this._vignetteBlendMode = ((0, tU.l)(this, Zu), (0, tU.l)(this, ju, UU.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, tU.l)(this, Qu), (0, tU.l)(this, ru, !1)), this._ditheringEnabled = ((0, tU.l)(this, Iu), (0, tU.l)(this, ku, !1)), this._ditheringIntensity = ((0, tU.l)(this, Bu), (0, tU.l)(this, Mu, 1 / 255)), this._skipFinalColorClamp = ((0, tU.l)(this, Xu), (0, tU.l)(this, Ru, !1)), this._applyByPostProcess = ((0, tU.l)(this, fu), (0, tU.l)(this, lu, !1)), this._isEnabled = ((0, tU.l)(this, Ou), (0, tU.l)(this, Tu, !0)), this.outputTextureWidth = ((0, tU.l)(this, Hu), (0, tU.l)(this, mu, 0)), this.outputTextureHeight = ((0, tU.l)(this, wu), (0, tU.l)(this, Yu, 0)), this.onUpdateParameters = ((0, tU.l)(this, Vu), new gU.c)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(UU) {
            this._colorCurvesEnabled !== UU && (this._colorCurvesEnabled = UU, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(UU) {
            this._colorGradingTexture !== UU && (this._colorGradingTexture = UU, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(UU) {
            this._colorGradingEnabled !== UU && (this._colorGradingEnabled = UU, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(UU) {
            this._colorGradingWithGreenDepth !== UU && (this._colorGradingWithGreenDepth = UU, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(UU) {
            this._colorGradingBGR !== UU && (this._colorGradingBGR = UU, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(UU) {
            this._exposure !== UU && (this._exposure = UU, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(UU) {
            this._toneMappingEnabled !== UU && (this._toneMappingEnabled = UU, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(UU) {
            this._toneMappingType !== UU && (this._toneMappingType = UU, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(UU) {
            this._contrast !== UU && (this._contrast = UU, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(UU) {
            this._whiteBalanceEnabled !== UU && (this._whiteBalanceEnabled = UU, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(UU) {
            UU = Number.isNaN(UU) ? AU : Math.max(UU, AU), this._temperature !== UU && (this._temperature = UU, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(UU) {
            UU = (0, nU.Clamp)(UU, -150, oU), this._tint !== UU && (this._tint = UU, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(UU, uU) {
              const FU = eU(WU(UU, uU), vU),
                tU = qU.multiply(FU).multiply(CU);
              return NU.e.GetAsMatrix3x3(tU)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(UU) {
            this.vignetteCenterY = UU
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(UU) {
            this.vignetteCenterX = UU
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(UU) {
            this._vignetteBlendMode !== UU && (this._vignetteBlendMode = UU, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(UU) {
            this._vignetteEnabled !== UU && (this._vignetteEnabled = UU, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(UU) {
            this._ditheringEnabled !== UU && (this._ditheringEnabled = UU, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(UU) {
            this._ditheringIntensity !== UU && (this._ditheringIntensity = UU, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(UU) {
            this._skipFinalColorClamp !== UU && (this._skipFinalColorClamp = UU, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(UU) {
            this._applyByPostProcess !== UU && (this._applyByPostProcess = UU, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(UU) {
            this._isEnabled !== UU && (this._isEnabled = UU, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(uU) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return uU.WHITEBALANCE = !1, uU.VIGNETTE = !1, uU.TONEMAPPING = 0, uU.CONTRAST = !1, uU.EXPOSURE = !1, uU.COLORCURVES = !1, uU.COLORGRADING = !1, uU.COLORGRADING3D = !1, uU.DITHER = !1, uU.IMAGEPROCESSING = !1, uU.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(uU.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (uU.WHITEBALANCE = this._whiteBalanceEnabled, uU.VIGNETTE = this.vignetteEnabled, uU.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === UU._VIGNETTEMODE_MULTIPLY, uU.VIGNETTEBLENDMODEOPAQUE = !uU.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case UU.TONEMAPPING_KHR_PBR_NEUTRAL:
                uU.TONEMAPPING = 3;
                break;
              case UU.TONEMAPPING_ACES:
                uU.TONEMAPPING = 2;
                break;
              default:
                uU.TONEMAPPING = 1
            } else uU.TONEMAPPING = 0;
            uU.CONTRAST = 1 !== this.contrast, uU.EXPOSURE = 1 !== this.exposure, uU.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, uU.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, uU.COLORGRADING ? uU.COLORGRADING3D = this.colorGradingTexture.is3D : uU.COLORGRADING3D = !1, uU.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, uU.SAMPLER3DBGRMAP = this.colorGradingBGR, uU.DITHER = this._ditheringEnabled, uU.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, uU.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, uU.IMAGEPROCESSING = uU.WHITEBALANCE || uU.VIGNETTE || !!uU.TONEMAPPING || uU.CONTRAST || uU.EXPOSURE || uU.COLORCURVES || uU.COLORGRADING || uU.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(UU, uU) {
            if (this._whiteBalanceEnabled && UU.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && PU(this.colorCurves, UU), this._vignetteEnabled || this._ditheringEnabled) {
              const FU = 1 / (this.outputTextureWidth || UU.uL().getRenderWidth()),
                tU = 1 / (this.outputTextureHeight || UU.uL().getRenderHeight());
              if (UU.setFloat2("vInverseScreenSize", FU, tU), this._ditheringEnabled && UU.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const aU = null != uU ? uU : tU / FU;
                let gU = Math.tan(.5 * this.vignetteCameraFov),
                  pU = gU * aU;
                const nU = Math.sqrt(pU * gU);
                pU = (0, hU.j)(pU, nU, this.vignetteStretch), gU = (0, hU.j)(gU, nU, this.vignetteStretch), UU.setFloat4("vignetteSettings1", pU, gU, -pU * this.vignetteCenterX, -gU * this.vignetteCenterY);
                const NU = -2 * this.vignetteWeight;
                UU.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, NU)
              }
            }
            if (UU.setFloat("exposureLinear", this.exposure), UU.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              UU.setTexture("txColorTransform", this.colorGradingTexture);
              const uU = this.colorGradingTexture.getSize().height;
              UU.setFloat4("colorTransformSettings", (uU - 1) / uU, .5 / uU, uU, this.colorGradingTexture.level)
            }
          }
          clone() {
            return iU.b.Clone((() => new UU), this)
          }
          serialize() {
            return iU.b.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          uU = [(0, aU.j)()], FU = [(0, aU.K)()], dU = [(0, aU.D)("colorGradingTexture")], KU = [(0, aU.K)()], xU = [(0, aU.K)()], LU = [(0, aU.K)()], bU = [(0, aU.K)()], sU = [(0, aU.K)()], yU = [(0, aU.K)()], cU = [(0, aU.K)()], zU = [(0, aU.K)()], JU = [(0, aU.K)()], SU = [(0, aU.K)()], ZU = [(0, aU.K)()], jU = [(0, aU.K)()], QU = [(0, aU.K)()], rU = [(0, aU.K)()], IU = [(0, aU.n)()], kU = [(0, aU.K)()], BU = [(0, aU.K)()], MU = [(0, aU.K)()], XU = [(0, aU.K)()], RU = [(0, aU.K)()], fU = [(0, aU.K)()], lU = [(0, aU.K)()], OU = [(0, aU.K)()], TU = [(0, aU.K)()], HU = [(0, aU.K)()], (0, tU.j)(null, null, uU, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: UU => "colorCurves" in UU,
              get: UU => UU.colorCurves,
              set: (UU, uU) => {
                UU.colorCurves = uU
              }
            },
            metadata: gU
          }, mU, wU), (0, tU.j)(null, null, FU, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: UU => "_colorCurvesEnabled" in UU,
              get: UU => UU._colorCurvesEnabled,
              set: (UU, uU) => {
                UU._colorCurvesEnabled = uU
              }
            },
            metadata: gU
          }, YU, VU), (0, tU.j)(null, null, dU, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "_colorGradingTexture" in UU,
              get: UU => UU._colorGradingTexture,
              set: (UU, uU) => {
                UU._colorGradingTexture = uU
              }
            },
            metadata: gU
          }, DU, Uu), (0, tU.j)(null, null, KU, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: UU => "_colorGradingEnabled" in UU,
              get: UU => UU._colorGradingEnabled,
              set: (UU, uU) => {
                UU._colorGradingEnabled = uU
              }
            },
            metadata: gU
          }, uu, Fu), (0, tU.j)(null, null, xU, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: UU => "_colorGradingWithGreenDepth" in UU,
              get: UU => UU._colorGradingWithGreenDepth,
              set: (UU, uU) => {
                UU._colorGradingWithGreenDepth = uU
              }
            },
            metadata: gU
          }, tu, au), (0, tU.j)(null, null, LU, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: UU => "_colorGradingBGR" in UU,
              get: UU => UU._colorGradingBGR,
              set: (UU, uU) => {
                UU._colorGradingBGR = uU
              }
            },
            metadata: gU
          }, gu, pu), (0, tU.j)(null, null, bU, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: UU => "_exposure" in UU,
              get: UU => UU._exposure,
              set: (UU, uU) => {
                UU._exposure = uU
              }
            },
            metadata: gU
          }, nu, Nu), (0, tU.j)(null, null, sU, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: UU => "_toneMappingEnabled" in UU,
              get: UU => UU._toneMappingEnabled,
              set: (UU, uU) => {
                UU._toneMappingEnabled = uU
              }
            },
            metadata: gU
          }, du, Au), (0, tU.j)(null, null, yU, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: UU => "_toneMappingType" in UU,
              get: UU => UU._toneMappingType,
              set: (UU, uU) => {
                UU._toneMappingType = uU
              }
            },
            metadata: gU
          }, ou, Wu), (0, tU.j)(null, null, cU, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: UU => "_contrast" in UU,
              get: UU => UU._contrast,
              set: (UU, uU) => {
                UU._contrast = uU
              }
            },
            metadata: gU
          }, Ku, xu), (0, tU.j)(null, null, zU, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: UU => "_whiteBalanceEnabled" in UU,
              get: UU => UU._whiteBalanceEnabled,
              set: (UU, uU) => {
                UU._whiteBalanceEnabled = uU
              }
            },
            metadata: gU
          }, Lu, eu), (0, tU.j)(null, null, JU, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: UU => "_temperature" in UU,
              get: UU => UU._temperature,
              set: (UU, uU) => {
                UU._temperature = uU
              }
            },
            metadata: gU
          }, bu, qu), (0, tU.j)(null, null, SU, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: UU => "_tint" in UU,
              get: UU => UU._tint,
              set: (UU, uU) => {
                UU._tint = uU
              }
            },
            metadata: gU
          }, Cu, vu), (0, tU.j)(null, null, ZU, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: UU => "vignetteStretch" in UU,
              get: UU => UU.vignetteStretch,
              set: (UU, uU) => {
                UU.vignetteStretch = uU
              }
            },
            metadata: gU
          }, iu, su), (0, tU.j)(null, null, jU, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: UU => "vignetteCenterX" in UU,
              get: UU => UU.vignetteCenterX,
              set: (UU, uU) => {
                UU.vignetteCenterX = uU
              }
            },
            metadata: gU
          }, Gu, Pu), (0, tU.j)(null, null, QU, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: UU => "vignetteCenterY" in UU,
              get: UU => UU.vignetteCenterY,
              set: (UU, uU) => {
                UU.vignetteCenterY = uU
              }
            },
            metadata: gU
          }, hu, Eu), (0, tU.j)(null, null, rU, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: UU => "vignetteWeight" in UU,
              get: UU => UU.vignetteWeight,
              set: (UU, uU) => {
                UU.vignetteWeight = uU
              }
            },
            metadata: gU
          }, yu, cu), (0, tU.j)(null, null, IU, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "vignetteColor" in UU,
              get: UU => UU.vignetteColor,
              set: (UU, uU) => {
                UU.vignetteColor = uU
              }
            },
            metadata: gU
          }, zu, Ju), (0, tU.j)(null, null, kU, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: UU => "vignetteCameraFov" in UU,
              get: UU => UU.vignetteCameraFov,
              set: (UU, uU) => {
                UU.vignetteCameraFov = uU
              }
            },
            metadata: gU
          }, Su, Zu), (0, tU.j)(null, null, BU, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "_vignetteBlendMode" in UU,
              get: UU => UU._vignetteBlendMode,
              set: (UU, uU) => {
                UU._vignetteBlendMode = uU
              }
            },
            metadata: gU
          }, ju, Qu), (0, tU.j)(null, null, MU, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: UU => "_vignetteEnabled" in UU,
              get: UU => UU._vignetteEnabled,
              set: (UU, uU) => {
                UU._vignetteEnabled = uU
              }
            },
            metadata: gU
          }, ru, Iu), (0, tU.j)(null, null, XU, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: UU => "_ditheringEnabled" in UU,
              get: UU => UU._ditheringEnabled,
              set: (UU, uU) => {
                UU._ditheringEnabled = uU
              }
            },
            metadata: gU
          }, ku, Bu), (0, tU.j)(null, null, RU, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: UU => "_ditheringIntensity" in UU,
              get: UU => UU._ditheringIntensity,
              set: (UU, uU) => {
                UU._ditheringIntensity = uU
              }
            },
            metadata: gU
          }, Mu, Xu), (0, tU.j)(null, null, fU, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: UU => "_skipFinalColorClamp" in UU,
              get: UU => UU._skipFinalColorClamp,
              set: (UU, uU) => {
                UU._skipFinalColorClamp = uU
              }
            },
            metadata: gU
          }, Ru, fu), (0, tU.j)(null, null, lU, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: UU => "_applyByPostProcess" in UU,
              get: UU => UU._applyByPostProcess,
              set: (UU, uU) => {
                UU._applyByPostProcess = uU
              }
            },
            metadata: gU
          }, lu, Ou), (0, tU.j)(null, null, OU, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: UU => "_isEnabled" in UU,
              get: UU => UU._isEnabled,
              set: (UU, uU) => {
                UU._isEnabled = uU
              }
            },
            metadata: gU
          }, Tu, Hu), (0, tU.j)(null, null, TU, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: UU => "outputTextureWidth" in UU,
              get: UU => UU.outputTextureWidth,
              set: (UU, uU) => {
                UU.outputTextureWidth = uU
              }
            },
            metadata: gU
          }, mu, wu), (0, tU.j)(null, null, HU, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: UU => "outputTextureHeight" in UU,
              get: UU => UU.outputTextureHeight,
              set: (UU, uU) => {
                UU.outputTextureHeight = uU
              }
            },
            metadata: gU
          }, Yu, Vu), gU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gU
          })
        })(), UU.TONEMAPPING_STANDARD = 0, UU.TONEMAPPING_ACES = 1, UU.TONEMAPPING_KHR_PBR_NEUTRAL = 2, UU.PrepareUniforms = EU.f, UU.PrepareSamplers = EU.d, UU._VIGNETTEMODE_MULTIPLY = 0, UU._VIGNETTEMODE_OPAQUE = 1, UU
      })(),
      zU = !1;

    function JU(UU) {
      const uU = iU.b.Parse((() => new cU), UU, null, null);
      return void 0 !== UU.vignetteCentreX && (uU.vignetteCenterX = UU.vignetteCentreX), void 0 !== UU.vignetteCentreY && (uU.vignetteCenterY = UU.vignetteCentreY), uU
    }

    function SU() {
      zU || (zU = !0, cU.Parse = JU, iU.b._ImageProcessingConfigurationParser = JU, (0, yU.f)("BABYLON.ImageProcessingConfiguration", cU))
    }
  },
  43897: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU
    });
    var tU = FU(42047),
      aU = FU(43859);
    class gU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 ? arguments[3] : void 0,
          aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          gU = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = UU, this._noUBO = !UU.supportsUniformBuffers || aU, this._dynamic = FU, this._name = tU ?? "no-name", this._data = uU || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === gU && this._engine._features.trackUbosInFrame || !0 === gU) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.cFU = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.cFU = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(UU) {
        let uU;
        if (uU = UU <= 2 ? UU : 4, this._uniformLocationPointer % uU !== 0) {
          const UU = this._uniformLocationPointer;
          this._uniformLocationPointer += uU - this._uniformLocationPointer % uU;
          const FU = this._uniformLocationPointer - UU;
          for (let uU = 0; uU < FU; uU++) this._data.push(0)
        }
      }
      addUniform(UU, uU) {
        let FU, tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (tU > 0 && "number" === typeof uU && (this._uniformArraySizes[UU] = {
            strideSize: uU,
            arraySize: tU
          }), void 0 === this._uniformLocations[UU] && (this._uniformNames.push(UU), !this._noUBO)) {
          if (tU > 0) {
            if (uU instanceof Array) throw "addUniform should not be use with Array in UBO: " + UU;
            if (this._fillAlignment(4), 16 == uU) uU *= tU;
            else {
              uU = uU * tU + (4 - uU) * tU
            }
            FU = [];
            for (let UU = 0; UU < uU; UU++) FU.push(0)
          } else {
            if (uU instanceof Array) FU = uU, uU = FU.length;
            else {
              FU = [];
              for (let UU = 0; UU < uU; UU++) FU.push(0)
            }
            this._fillAlignment(uU)
          }
          this._uniformSizes[UU] = uU, this._uniformLocations[UU] = this._uniformLocationPointer, this._uniformLocationPointer += uU;
          for (let UU = 0; UU < uU; UU++) this._data.push(FU[UU]);
          this._needSync = !0
        }
      }
      addMatrix(UU, uU) {
        this.addUniform(UU, Array.prototype.slice.call(uU.opU()))
      }
      addFloat2(UU, uU, FU) {
        const tU = [uU, FU];
        this.addUniform(UU, tU)
      }
      addFloat3(UU, uU, FU, tU) {
        const aU = [uU, FU, tU];
        this.addUniform(UU, aU)
      }
      addColor3(UU, uU) {
        const FU = [uU.r, uU.g, uU.b];
        this.addUniform(UU, FU)
      }
      addColor4(UU, uU, FU) {
        const tU = [uU.r, uU.g, uU.b, FU];
        this.addUniform(UU, tU)
      }
      addVector3(UU, uU) {
        const FU = [uU.x, uU.y, uU.z];
        this.addUniform(UU, FU)
      }
      addMatrix3x3(UU) {
        this.addUniform(UU, 12)
      }
      addMatrix2x2(UU) {
        this.addUniform(UU, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const UU = [];
        let uU = 0;
        for (const FU in this._uniformLocations)
          if (UU.push(FU), 10 === ++uU) break;
        return UU.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const UU of this._ownerListsBySlot.values()) this._removeOwnerBacklink(UU);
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
      set name(UU) {
        this._name = UU
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(UU, uU) {
        for (let FU = 0; FU < UU.length; ++FU)
          if (UU[FU] !== uU[FU]) return !1;
        return !0
      }
      _copyBuffer(UU, uU) {
        for (let FU = 0; FU < UU.length; ++FU) uU[FU] = UU[FU]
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
      _updateOwnerKeyed(UU) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let uU = this._slotByOwner.get(UU);
        if (void 0 === uU && (uU = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(UU, uU), this._ownerCount++, UU._uniformBuffersWithOwnedSlot || (UU._uniformBuffersWithOwnedSlot = []), UU._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(uU, UU._uniformBuffersWithOwnedSlot)), this._slotGeneration[uU] === this._dataGeneration) return this._bufferIndex = uU, this._buffer = this._buffers[uU][0], this.bindUniformBuffer(), this._slotFrameId[uU] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const FU = this._buffers[uU][1];
        this._slotFrameId[uU] === this._currentFrameId && FU && !this._buffersEqual(this._bufferData, FU) && (uU = this._takeFreeSlot(!1)), this._bufferIndex = uU, this._buffer = this._buffers[uU][0], this.bindUniformBuffer();
        const tU = this._buffers[uU][1];
        tU && this._buffersEqual(this._bufferData, tU) || (tU && this._copyBuffer(this._bufferData, tU), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[uU] = this._currentFrameId, this._slotGeneration[uU] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(UU) {
        for (let FU = 0; FU < this._freeSlots.length; ++FU) {
          const uU = this._freeSlots[FU];
          if (this._slotFrameId[uU] !== this._currentFrameId) return UU && (this._freeSlots[FU] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), uU
        }
        this._rebuild();
        const uU = this._buffers.length - 1;
        return UU || this._freeSlots.push(uU), uU
      }
      _releaseOwnerSlot(UU) {
        const uU = this._slotByOwner?.get(UU);
        if (void 0 === uU) return;
        this._slotByOwner.delete(UU);
        const FU = this._ownerListsBySlot.get(uU);
        FU && (this._removeOwnerBacklink(FU), this._ownerListsBySlot.delete(uU)), this._ownerCount--, this._freeSlots.push(uU)
      }
      _removeOwnerBacklink(UU) {
        const uU = UU.indexOf(this); - 1 !== uU && (UU[uU] = UU[UU.length - 1], UU.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(UU, uU, FU) {
        this._checkNewFrame();
        let aU = this._uniformLocations[UU];
        if (void 0 === aU) {
          if (this._buffer) return void tU.c.Error("Cannot add an uniform after UBO has been created. uniformName=" + UU);
          this.addUniform(UU, FU), aU = this._uniformLocations[UU]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let UU = 0; UU < FU; UU++) this._bufferData[aU + UU] = uU[UU];
          this._dataGeneration++
        } else {
          let UU = !1;
          for (let tU = 0; tU < FU; tU++)(16 === FU && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[aU + tU] !== Math.fround(uU[tU])) && (UU = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[aU + tU] = uU[tU]);
          this._needSync = this._needSync || UU, UU && this._dataGeneration++
        }
      }
      updateUniformArray(UU, uU, FU) {
        this._checkNewFrame();
        const gU = this._uniformLocations[UU];
        if (void 0 === gU) return void tU.c.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const pU = this._uniformArraySizes[UU];
        if (this._dynamic) {
          for (let UU = 0; UU < FU; UU++) this._bufferData[gU + UU] = uU[UU];
          this._dataGeneration++
        } else {
          let UU = !1,
            tU = 0,
            nU = 0;
          for (let NU = 0; NU < FU; NU++)
            if (this._bufferData[gU + 4 * nU + tU] !== aU.i.FloatRound(uU[NU]) && (UU = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[gU + 4 * nU + tU] = uU[NU]), tU++, tU === pU.strideSize) {
              for (; tU < 4; tU++) this._bufferData[gU + 4 * nU + tU] = 0;
              tU = 0, nU++
            } this._needSync = this._needSync || UU, UU && this._dataGeneration++
        }
      }
      _cacheMatrix(UU, uU) {
        this._checkNewFrame();
        const FU = this._valueCache[UU],
          tU = uU.updateFlag;
        return (void 0 === FU || FU !== tU) && (this._valueCache[UU] = tU, !0)
      }
      _updateMatrix3x3ForUniform(UU, uU) {
        for (let FU = 0; FU < 3; FU++) gU._TempBuffer[4 * FU] = uU[3 * FU], gU._TempBuffer[4 * FU + 1] = uU[3 * FU + 1], gU._TempBuffer[4 * FU + 2] = uU[3 * FU + 2], gU._TempBuffer[4 * FU + 3] = 0;
        this.updateUniform(UU, gU._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(UU, uU) {
        this._currentEffect.setMatrix3x3(UU, uU)
      }
      _updateMatrix2x2ForEffect(UU, uU) {
        this._currentEffect.setMatrix2x2(UU, uU)
      }
      _updateMatrix2x2ForUniform(UU, uU) {
        for (let FU = 0; FU < 2; FU++) gU._TempBuffer[4 * FU] = uU[2 * FU], gU._TempBuffer[4 * FU + 1] = uU[2 * FU + 1], gU._TempBuffer[4 * FU + 2] = 0, gU._TempBuffer[4 * FU + 3] = 0;
        this.updateUniform(UU, gU._TempBuffer, 8)
      }
      _updateFloatForEffect(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(UU + FU, uU)
      }
      _updateFloatForUniform(UU, uU) {
        gU._TempBuffer[0] = uU, this.updateUniform(UU, gU._TempBuffer, 1)
      }
      _updateFloat2ForEffect(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(UU + tU, uU, FU)
      }
      _updateFloat2ForUniform(UU, uU, FU) {
        gU._TempBuffer[0] = uU, gU._TempBuffer[1] = FU, this.updateUniform(UU, gU._TempBuffer, 2)
      }
      _updateFloat3ForEffect(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(UU + aU, uU, FU, tU)
      }
      _updateFloat3ForUniform(UU, uU, FU, tU) {
        gU._TempBuffer[0] = uU, gU._TempBuffer[1] = FU, gU._TempBuffer[2] = tU, this.updateUniform(UU, gU._TempBuffer, 3)
      }
      _updateFloat4ForEffect(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(UU + gU, uU, FU, tU, aU)
      }
      _updateFloat4ForUniform(UU, uU, FU, tU, aU) {
        gU._TempBuffer[0] = uU, gU._TempBuffer[1] = FU, gU._TempBuffer[2] = tU, gU._TempBuffer[3] = aU, this.updateUniform(UU, gU._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[UU]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(UU + FU, uU);
            break;
          case 3:
            this._currentEffect.setFloatArray3(UU + FU, uU);
            break;
          case 4:
            this._currentEffect.setFloatArray4(UU + FU, uU);
            break;
          default:
            this._currentEffect.setFloatArray(UU + FU, uU)
        }
      }
      _updateFloatArrayForUniform(UU, uU) {
        this.updateUniformArray(UU, uU, uU.length)
      }
      _updateArrayForEffect(UU, uU) {
        this._currentEffect.setArray(UU, uU)
      }
      _updateArrayForUniform(UU, uU) {
        this.updateUniformArray(UU, uU, uU.length)
      }
      _updateIntArrayForEffect(UU, uU) {
        this._currentEffect.setIntArray(UU, uU)
      }
      _updateIntArrayForUniform(UU, uU) {
        gU._TempBufferInt32View.set(uU), this.updateUniformArray(UU, gU._TempBuffer, uU.length)
      }
      _updateUIntArrayForEffect(UU, uU) {
        this._currentEffect.setUIntArray(UU, uU)
      }
      _updateUIntArrayForUniform(UU, uU) {
        gU._TempBufferUInt32View.set(uU), this.updateUniformArray(UU, gU._TempBuffer, uU.length)
      }
      _updateMatrixForEffect(UU, uU) {
        this._currentEffect.setMatrix(UU, uU)
      }
      _updateMatrixForUniform(UU, uU) {
        this._cacheMatrix(UU, uU) && this.updateUniform(UU, uU.opU(), 16)
      }
      _updateMatricesForEffect(UU, uU) {
        this._currentEffect.setMatrices(UU, uU)
      }
      _updateMatricesForUniform(UU, uU) {
        this.updateUniform(UU, uU, uU.length)
      }
      _updateVector3ForEffect(UU, uU) {
        this._currentEffect.setVector3(UU, uU)
      }
      _updateVector3ForUniform(UU, uU) {
        gU._TempBuffer[0] = uU.x, gU._TempBuffer[1] = uU.y, gU._TempBuffer[2] = uU.z, this.updateUniform(UU, gU._TempBuffer, 3)
      }
      _updateVector4ForEffect(UU, uU) {
        this._currentEffect.setVector4(UU, uU)
      }
      _updateVector4ForUniform(UU, uU) {
        gU._TempBuffer[0] = uU.x, gU._TempBuffer[1] = uU.y, gU._TempBuffer[2] = uU.z, gU._TempBuffer[3] = uU.w, this.updateUniform(UU, gU._TempBuffer, 4)
      }
      _updateColor3ForEffect(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(UU + FU, uU)
      }
      _updateColor3ForUniform(UU, uU) {
        gU._TempBuffer[0] = uU.r, gU._TempBuffer[1] = uU.g, gU._TempBuffer[2] = uU.b, this.updateUniform(UU, gU._TempBuffer, 3)
      }
      _updateColor4ForEffect(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(UU + tU, uU, FU)
      }
      _updateDirectColor4ForEffect(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(UU + FU, uU)
      }
      _updateColor4ForUniform(UU, uU, FU) {
        gU._TempBuffer[0] = uU.r, gU._TempBuffer[1] = uU.g, gU._TempBuffer[2] = uU.b, gU._TempBuffer[3] = FU, this.updateUniform(UU, gU._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(UU, uU) {
        gU._TempBuffer[0] = uU.r, gU._TempBuffer[1] = uU.g, gU._TempBuffer[2] = uU.b, gU._TempBuffer[3] = uU.a, this.updateUniform(UU, gU._TempBuffer, 4)
      }
      _updateIntForEffect(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(UU + FU, uU)
      }
      _updateIntForUniform(UU, uU) {
        gU._TempBufferInt32View[0] = uU, this.updateUniform(UU, gU._TempBuffer, 1)
      }
      _updateInt2ForEffect(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(UU + tU, uU, FU)
      }
      _updateInt2ForUniform(UU, uU, FU) {
        gU._TempBufferInt32View[0] = uU, gU._TempBufferInt32View[1] = FU, this.updateUniform(UU, gU._TempBuffer, 2)
      }
      _updateInt3ForEffect(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(UU + aU, uU, FU, tU)
      }
      _updateInt3ForUniform(UU, uU, FU, tU) {
        gU._TempBufferInt32View[0] = uU, gU._TempBufferInt32View[1] = FU, gU._TempBufferInt32View[2] = tU, this.updateUniform(UU, gU._TempBuffer, 3)
      }
      _updateInt4ForEffect(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(UU + gU, uU, FU, tU, aU)
      }
      _updateInt4ForUniform(UU, uU, FU, tU, aU) {
        gU._TempBufferInt32View[0] = uU, gU._TempBufferInt32View[1] = FU, gU._TempBufferInt32View[2] = tU, gU._TempBufferInt32View[3] = aU, this.updateUniform(UU, gU._TempBuffer, 4)
      }
      _updateUIntForEffect(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(UU + FU, uU)
      }
      _updateUIntForUniform(UU, uU) {
        gU._TempBufferUInt32View[0] = uU, this.updateUniform(UU, gU._TempBuffer, 1)
      }
      _updateUInt2ForEffect(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(UU + tU, uU, FU)
      }
      _updateUInt2ForUniform(UU, uU, FU) {
        gU._TempBufferUInt32View[0] = uU, gU._TempBufferUInt32View[1] = FU, this.updateUniform(UU, gU._TempBuffer, 2)
      }
      _updateUInt3ForEffect(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(UU + aU, uU, FU, tU)
      }
      _updateUInt3ForUniform(UU, uU, FU, tU) {
        gU._TempBufferUInt32View[0] = uU, gU._TempBufferUInt32View[1] = FU, gU._TempBufferUInt32View[2] = tU, this.updateUniform(UU, gU._TempBuffer, 3)
      }
      _updateUInt4ForEffect(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(UU + gU, uU, FU, tU, aU)
      }
      _updateUInt4ForUniform(UU, uU, FU, tU, aU) {
        gU._TempBufferUInt32View[0] = uU, gU._TempBufferUInt32View[1] = FU, gU._TempBufferUInt32View[2] = tU, gU._TempBufferUInt32View[3] = aU, this.updateUniform(UU, gU._TempBuffer, 4)
      }
      setTexture(UU, uU) {
        this._currentEffect.setTexture(UU, uU)
      }
      setTextureArray(UU, uU) {
        this._currentEffect.setTextureArray(UU, uU)
      }
      bindTexture(UU, uU) {
        this._currentEffect._bindTexture(UU, uU)
      }
      updateUniformDirectly(UU, uU) {
        this.updateUniform(UU, uU, uU.length), this.update()
      }
      bindToEffect(UU, uU) {
        this._currentEffect = UU, this._currentEffectName = uU
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(UU) {
        if (!this._buffers) return this._buffer === UU;
        for (let uU = 0; uU < this._buffers.length; ++uU) {
          if (this._buffers[uU][0] === UU) return this._bufferIndex = uU, this._buffer = UU, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[uU][1] && (this._bufferData.set(this._buffers[uU][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(UU) {
        return void 0 !== this._uniformLocations[UU]
      }
      dispose() {
        if (this._noUBO) return;
        const UU = this._engine._uniformBuffers,
          uU = UU.indexOf(this);
        if (-1 !== uU && (UU[uU] = UU[UU.length - 1], UU.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let UU = 0; UU < this._buffers.length; ++UU) {
            const uU = this._buffers[UU][0];
            this._engine._releaseBuffer(uU)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    gU._MAX_UNIFORM_SIZE = 256, gU._TempBuffer = new Float32Array(gU._MAX_UNIFORM_SIZE), gU._TempBufferInt32View = new Int32Array(gU._TempBuffer.buffer), gU._TempBufferUInt32View = new Uint32Array(gU._TempBuffer.buffer)
  },
  43698: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    var tU = FU(43700);
    class aU extends tU.c {
      constructor(UU) {
        super(), this._buffer = UU
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  43782: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      f: () => dU
    });
    const tU = "__bjs_serializable__",
      aU = new WeakMap;

    function gU(UU, uU) {
      return Object.prototype.hasOwnProperty.call(UU, uU)
    }
    const pU = function() {
      let UU = Symbol.metadata;
      return UU || (UU = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: UU
      })), UU
    }();

    function nU(UU) {
      return "function" === typeof UU ? UU : UU?.constructor
    }

    function NU(UU) {
      if (!UU) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(pU)}) polyfill must run before decorated classes are evaluated.`);
      return gU(UU, tU) || (UU[tU] = {}), UU[tU]
    }

    function dU(UU) {
      const uU = nU(UU),
        FU = uU ? uU[pU] : void 0;
      if (!FU) return {};
      const NU = aU.get(FU);
      if (NU) return NU;
      const dU = {},
        AU = [];
      let oU = FU;
      for (; oU;) AU.push(oU), oU = Object.getPrototypeOf(oU);
      for (const aU of AU)
        if (gU(aU, tU)) {
          const UU = aU[tU];
          for (const uU in UU) dU[uU] = UU[uU]
        } return aU.set(FU, dU), dU
    }
  },
  43775: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => LU,
      D: () => nU,
      F: () => AU,
      I: () => oU,
      K: () => pU,
      b: () => CU,
      e: () => gU,
      i: () => qU,
      j: () => KU,
      m: () => NU,
      n: () => xU,
      q: () => dU,
      u: () => eU,
      x: () => WU
    });
    var tU = FU(43782);

    function aU(UU, uU) {
      return (FU, aU) => {
        if (!aU.metadata) return;
        const gU = String(aU.name),
          pU = (0, tU.d)(aU.metadata);
        pU[gU] || (pU[gU] = {
          type: UU,
          sourceName: uU
        })
      }
    }

    function gU(UU) {
      return function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (FU, tU) => {
          const aU = uU || "_" + String(tU.name);
          return {
            init(UU) {
              return void 0 === UU && aU in this || (this[aU] = UU), UU
            },
            get() {
              return this[aU]
            },
            set(uU) {
              "function" === typeof this[aU]?.equals && this[aU].equals(uU) || this[aU] !== uU && (this[aU] = uU, this[UU]())
            }
          }
        }
      }(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function pU(UU) {
      return aU(0, UU)
    }

    function nU(UU) {
      return aU(1, UU)
    }

    function NU(UU) {
      return aU(2, UU)
    }

    function dU(UU) {
      return aU(3, UU)
    }

    function AU(UU) {
      return aU(4, UU)
    }

    function oU(UU) {
      return aU(5, UU)
    }

    function WU(UU) {
      return aU(6, UU)
    }

    function KU(UU) {
      return aU(7, UU)
    }

    function xU(UU) {
      return aU(8, UU)
    }

    function LU(UU) {
      return aU(10, UU)
    }

    function eU(UU) {
      return aU(12, UU)
    }

    function bU(UU, uU, FU) {
      const tU = String(uU.name);
      let aU = null;
      const gU = function() {
        if (null === aU) {
          aU = UU, "undefined" !== typeof _native && _native[tU] && (aU = FU(_native[tU], UU));
          const pU = this && (uU.static ? this : Object.getPrototypeOf(this));
          pU?.[tU] === gU && (pU[tU] = aU)
        }
        for (var pU = arguments.length, nU = new Array(pU), NU = 0; NU < pU; NU++) nU[NU] = arguments[NU];
        return aU.apply(this, nU)
      };
      return gU
    }

    function qU(UU, uU) {
      return bU(UU, uU, (UU => UU))
    }

    function CU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (FU, tU) => {
        const aU = uU || "_" + String(tU.name);
        return {
          get() {
            return this[aU]?.value
          },
          set(uU) {
            "function" === typeof this[aU]?.value?.equals && this[aU].value.equals(uU) || this[aU].value !== uU && (this[aU].value = uU, this[UU]())
          }
        }
      }
    }
    qU.filter = function(UU) {
      return (uU, FU) => bU(uU, FU, ((uU, FU) => function() {
        for (var tU = arguments.length, aU = new Array(tU), gU = 0; gU < tU; gU++) aU[gU] = arguments[gU];
        return UU(...aU) ? uU(...aU) : FU.apply(this, aU)
      }))
    }
  },
  43795: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => dU
    });
    var tU = FU(43658),
      aU = FU(43797),
      gU = FU(40516),
      pU = FU(40401),
      nU = FU(43782);
    const NU = function(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const gU = UU();
      aU.d && aU.d.HasTags(uU) && aU.d.AddTagsTo(gU, aU.d.GetTags(uU, !0));
      const pU = (0, nU.f)(gU),
        NU = {};
      for (const aU in pU) {
        const UU = pU[aU],
          nU = uU[aU],
          AU = UU.type;
        if (void 0 !== nU && null !== nU && ("uniqueId" !== aU || dU.AllowLoadingUniqueId)) switch (AU) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof nU.slice ? gU[aU] = nU.slice() : gU[aU] = nU;
            break;
          case 1:
            tU.cloneTexturesOnlyOnce && NU[nU.uniqueId] ? gU[aU] = NU[nU.uniqueId] : (gU[aU] = FU || nU.isRenderTarget ? nU : nU.clone(), NU[nU.uniqueId] = gU[aU]);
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
            gU[aU] = FU ? nU : nU.clone()
        }
      }
      return gU
    };
    class dU {
      static AppendSerializedAnimations(UU, uU) {
        if (UU.animations) {
          uU.animations = [];
          for (let FU = 0; FU < UU.animations.length; FU++) {
            const tU = UU.animations[FU];
            uU.animations.push(tU.serialize())
          }
        }
      }
      static Serialize(UU, uU) {
        uU || (uU = {}), aU.d && (uU.tags = aU.d.GetTags(UU));
        const FU = (0, nU.f)(UU);
        for (const tU in FU) {
          const aU = FU[tU],
            gU = aU.sourceName || tU,
            pU = aU.type,
            nU = UU[tU];
          if (void 0 !== nU && null !== nU && ("uniqueId" !== tU || dU.AllowLoadingUniqueId)) switch (pU) {
            case 0:
              Array.isArray(nU) ? uU[gU] = nU.slice() : uU[gU] = nU;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              uU[gU] = nU.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              uU[gU] = nU.opU();
              break;
            case 6:
            case 11:
              uU[gU] = nU.id
          }
        }
        return uU
      }
      static ParseProperties(UU, uU, FU, tU) {
        tU || (tU = "");
        const aU = (0, nU.f)(uU);
        for (const nU in aU) {
          const NU = aU[nU],
            AU = UU[NU.sourceName || nU],
            oU = NU.type;
          if (void 0 !== AU && null !== AU && ("uniqueId" !== nU || dU.AllowLoadingUniqueId)) {
            const UU = uU;
            switch (oU) {
              case 0:
                UU[nU] = AU;
                break;
              case 1:
                FU && (UU[nU] = dU._TextureParser(AU, FU, tU));
                break;
              case 2:
                UU[nU] = gU.c.FromArray(AU);
                break;
              case 3:
                UU[nU] = dU._FresnelParametersParser(AU);
                break;
              case 4:
                UU[nU] = pU.n.FromArray(AU);
                break;
              case 5:
                UU[nU] = pU.p.FromArray(AU);
                break;
              case 6:
                FU && (UU[nU] = FU.getLastMeshById(AU));
                break;
              case 7:
                UU[nU] = dU._ColorCurvesParser(AU);
                break;
              case 8:
                UU[nU] = gU.e.FromArray(AU);
                break;
              case 9:
                UU[nU] = dU._ImageProcessingConfigurationParser(AU);
                break;
              case 10:
                UU[nU] = pU.h.FromArray(AU);
                break;
              case 11:
                FU && (UU[nU] = FU.getCameraById(AU));
                break;
              case 12:
                UU[nU] = pU.e.FromArray(AU);
                break;
              case 13:
                UU[nU] = pU.s.FromArray(AU)
            }
          }
        }
      }
      static Parse(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const gU = UU();
        return aU.d && aU.d.AddTagsTo(gU, uU.tags), dU.ParseProperties(uU, gU, FU, tU), gU
      }
      static Clone(UU, uU) {
        return NU(UU, uU, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(UU, uU) {
        return NU(UU, uU, !0)
      }
    }
    dU.AllowLoadingUniqueId = !1, dU._ImageProcessingConfigurationParser = UU => {
      throw (0, tU.i)("ImageProcessingConfiguration")
    }, dU._FresnelParametersParser = UU => {
      throw (0, tU.i)("FresnelParameters")
    }, dU._ColorCurvesParser = UU => {
      throw (0, tU.i)("ColorCurves")
    }, dU._TextureParser = (UU, uU, FU) => {
      throw (0, tU.i)("Texture")
    }
  },
  43721: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    var tU = FU(43681);
    class aU {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = aU.Enabled, this._lastSecValueCount++
      }
      addCount(UU, uU) {
        aU.Enabled && (this._current += UU, this._hasCurrentValue = !0, uU && this._fetchResult())
      }
      beginMonitoring() {
        aU.Enabled && (this._startMonitoringTime = tU.b.Now)
      }
      endMonitoring() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!aU.Enabled) return;
        UU && this.fetchNewFrame();
        const uU = tU.b.Now;
        this._current = uU - this._startMonitoringTime, this._hasCurrentValue = !0, UU && this._fetchResult()
      }
      jo() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const UU = tU.b.Now;
        UU - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = UU, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    aU.Enabled = !0
  },
  43867: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      g: () => tU
    });
    class tU {
      constructor(UU) {
        this.length = 0, this.data = new Array(UU), this._id = tU._GlobalId++
      }
      push(UU) {
        this.data[this.length++] = UU, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(UU) {
        for (let uU = 0; uU < this.length; uU++) UU(this.data[uU])
      }
      sort(UU) {
        this.data.sort(UU)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(UU) {
        if (0 !== UU.length) {
          this.length + UU.length > this.data.length && (this.data.length = 2 * (this.length + UU.length));
          for (let uU = 0; uU < UU.length; uU++) this.data[this.length++] = (UU.data || UU)[uU]
        }
      }
      indexOf(UU) {
        const uU = this.data.indexOf(UU);
        return uU >= this.length ? -1 : uU
      }
      contains(UU) {
        return -1 !== this.indexOf(UU)
      }
    }
    tU._GlobalId = 0;
    class aU extends tU {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(UU) {
        super.push(UU), UU.__smartArrayFlags || (UU.__smartArrayFlags = {}), UU.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(UU) {
        return (!UU.__smartArrayFlags || UU.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(UU), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(UU) {
        if (0 !== UU.length) {
          this.length + UU.length > this.data.length && (this.data.length = 2 * (this.length + UU.length));
          for (let uU = 0; uU < UU.length; uU++) {
            const FU = (UU.data || UU)[uU];
            this.pushNoDuplicate(FU)
          }
        }
      }
    }
  },
  43797: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    class tU {
      static Eval(UU, uU) {
        return "true" === (UU = UU.match(/\([^()]*\)/g) ? UU.replace(/\([^()]*\)/g, (UU => (UU = UU.slice(1, UU.length - 1), tU._HandleParenthesisContent(UU, uU)))) : tU._HandleParenthesisContent(UU, uU)) || "false" !== UU && tU.Eval(UU, uU)
      }
      static _HandleParenthesisContent(UU, uU) {
        let FU;
        uU = uU || (UU => "true" === UU);
        const aU = UU.split("||");
        for (const gU in aU)
          if (Object.prototype.hasOwnProperty.call(aU, gU)) {
            let UU = tU._SimplifyNegation(aU[gU].trim());
            const pU = UU.split("&&");
            if (pU.length > 1)
              for (let aU = 0; aU < pU.length; ++aU) {
                const gU = tU._SimplifyNegation(pU[aU].trim());
                if (FU = "true" !== gU && "false" !== gU ? "!" === gU[0] ? !uU(gU.substring(1)) : uU(gU) : "true" === gU, !FU) {
                  UU = "false";
                  break
                }
              }
            if (FU || "true" === UU) {
              FU = !0;
              break
            }
            FU = "true" !== UU && "false" !== UU ? "!" === UU[0] ? !uU(UU.substring(1)) : uU(UU) : "true" === UU
          } return FU ? "true" : "false"
      }
      static _SimplifyNegation(UU) {
        return "!true" === (UU = (UU = UU.replace(/^[\s!]+/, (UU => (UU = UU.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? UU = "false" : "!false" === UU && (UU = "true"), UU
      }
    }
    class aU {
      static EnableFor(UU) {
        UU._tags = UU._tags || {}, UU.hasTags = () => aU.HasTags(UU), UU.addTags = uU => aU.AddTagsTo(UU, uU), UU.removeTags = uU => aU.RemoveTagsFrom(UU, uU), UU.matchesTagsQuery = uU => aU.MatchesQuery(UU, uU)
      }
      static DisableFor(UU) {
        delete UU._tags, delete UU.hasTags, delete UU.addTags, delete UU.removeTags, delete UU.matchesTagsQuery
      }
      static HasTags(UU) {
        if (!UU._tags) return !1;
        const uU = UU._tags;
        for (const FU in uU)
          if (Object.prototype.hasOwnProperty.call(uU, FU)) return !0;
        return !1
      }
      static GetTags(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!UU._tags) return null;
        if (uU) {
          const uU = [];
          for (const FU in UU._tags) Object.prototype.hasOwnProperty.call(UU._tags, FU) && !0 === UU._tags[FU] && uU.push(FU);
          return uU.join(" ")
        }
        return UU._tags
      }
      static AddTagsTo(UU, uU) {
        if (!uU) return;
        if ("string" !== typeof uU) return;
        const FU = uU.split(" ");
        for (const tU of FU) aU._AddTagTo(UU, tU)
      }
      static _AddTagTo(UU, uU) {
        "" !== (uU = uU.trim()) && "true" !== uU && "false" !== uU && (uU.match(/[\s]/) || uU.match(/^([!]|([|]|[&]){2})/) || (aU.EnableFor(UU), UU._tags[uU] = !0))
      }
      static RemoveTagsFrom(UU, uU) {
        if (!aU.HasTags(UU)) return;
        const FU = uU.split(" ");
        for (const tU in FU) aU._RemoveTagFrom(UU, FU[tU])
      }
      static _RemoveTagFrom(UU, uU) {
        delete UU._tags[uU]
      }
      static MatchesQuery(UU, uU) {
        return void 0 === uU || ("" === uU ? aU.HasTags(UU) : tU.Eval(uU, (uU => aU.HasTags(UU) && UU._tags[uU])))
      }
    }
  },
  43908: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(43903),
      aU = FU(40427);
    class gU {
      constructor(UU) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new aU.c, this._scene = UU
      }
      _prepareBuffers() {
        if (this._vertexBuffers[tU.n.PositionKind]) return;
        const UU = [];
        UU.push(1, 1), UU.push(-1, 1), UU.push(-1, -1), UU.push(1, -1), this._vertexBuffers[tU.n.PositionKind] = new tU.n(this._scene.uL(), UU, tU.n.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const UU = [];
        UU.push(0), UU.push(1), UU.push(2), UU.push(0), UU.push(2), UU.push(3), this._indexBuffer = this._scene.uL().createIndexBuffer(UU)
      }
      _getActivePostProcesses(UU) {
        const uU = this._activePostProcesses;
        uU.length = 0;
        for (let FU = 0; FU < UU.length; FU++) {
          const tU = UU[FU];
          tU && uU.push(tU)
        }
        return uU
      }
      _rebuild() {
        const UU = this._vertexBuffers[tU.n.PositionKind];
        UU && (UU._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FU = this._scene.activeCamera;
        return !!FU && (uU = uU || this._getActivePostProcesses(FU._postProcesses), !(!uU || 0 === uU.length || !this._scene.postProcessesEnabled) && (uU[0].activate(FU, UU, null !== uU && void 0 !== uU), !0))
      }
      directRender(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : UU.length;
        const nU = this._scene.uL();
        for (let NU = 0; NU < pU; NU++) {
          NU < UU.length - 1 ? UU[NU + 1].activate(this._scene.activeCamera || this._scene, uU?.texture) : (uU ? nU.bindFramebuffer(uU, tU, void 0, void 0, FU, aU) : gU || nU.restoreDefaultFramebuffer(), nU._debugInsertMarker?.(`post process ${UU[NU].name} output`));
          const pU = UU[NU],
            dU = pU.apply();
          dU && (pU.onBeforeRenderObservable.notifyObservers(dU), this._prepareBuffers(), nU.bindBuffers(this._vertexBuffers, this._indexBuffer, dU), nU.drawElementsType(0, 0, 6), pU.onAfterRenderObservable.notifyObservers(dU))
        }
        nU.setDepthBuffer(!0), nU.setDepthWrite(!0)
      }
      _finalizeFrame(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const gU = this._scene.activeCamera;
        if (!gU) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (tU = tU || this._getActivePostProcesses(gU._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const pU = this._scene.uL();
        for (let nU = 0, NU = tU.length; nU < NU; nU++) {
          const dU = tU[nU];
          if (nU < NU - 1 ? dU._outputTexture = tU[nU + 1].activate(gU, uU?.texture) : (uU ? (pU.bindFramebuffer(uU, FU, void 0, void 0, aU), dU._outputTexture = uU) : (pU.restoreDefaultFramebuffer(), dU._outputTexture = null), pU._debugInsertMarker?.(`post process ${tU[nU].name} output`)), UU) break;
          const AU = dU.apply();
          AU && (dU.onBeforeRenderObservable.notifyObservers(AU), this._prepareBuffers(), pU.bindBuffers(this._vertexBuffers, this._indexBuffer, AU), pU.drawElementsType(0, 0, 6), dU.onAfterRenderObservable.notifyObservers(AU))
        }
        pU.setDepthBuffer(!0), pU.setDepthWrite(!0), pU.setAlphaMode(0)
      }
      dispose() {
        const UU = this._vertexBuffers[tU.n.PositionKind];
        UU && (UU.dispose(), this._vertexBuffers[tU.n.PositionKind] = null), this._indexBuffer && (this._scene.uL()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  43922: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU
    });
    var tU = FU(43867),
      aU = FU(40401);
    const gU = [],
      pU = [];
    let nU = !1;

    function NU(UU, uU) {
      for (; UU.length < uU;) UU.push(void 0)
    }
    class dU {
      set opaqueSortCompareFn(UU) {
        this._opaqueSortCompareFn = UU || dU.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(UU) {
        this._alphaTestSortCompareFn = UU || dU.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(UU) {
        this._transparentSortCompareFn = UU || dU.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = UU, this._opaqueSubMeshes = new tU.g(256), this._transparentSubMeshes = new tU.g(256), this._alphaTestSubMeshes = new tU.g(256), this._depthOnlySubMeshes = new tU.g(256), this._particleSystems = new tU.g(256), this._spriteManagers = new tU.g(256), this._empty = !0, this._edgesRenderers = new tU.e(16), this.disableDepthPrePass = !1, this._scene = uU, this.opaqueSortCompareFn = FU, this.alphaTestSortCompareFn = aU, this.transparentSortCompareFn = gU
      }
      render(UU, uU, FU, tU) {
        let aU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          gU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          pU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          nU = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          NU = arguments.length > 8 ? arguments[8] : void 0;
        if (UU) return void UU(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const dU = this._scene.uL();
        aU && 0 !== this._depthOnlySubMeshes.length && (dU.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), dU.setColorWrite(!0)), gU && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), pU && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const AU = dU.getStencilBuffer();
        if (dU.setStencilBuffer(!1), uU && this._renderSprites(), FU && this._renderParticles(tU), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), nU && (NU || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (dU.setStencilBuffer(AU), NU) NU(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const UU = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            UU.length && this._renderTransparent(UU)
          } else this._renderTransparent(this._transparentSubMeshes);
          dU.setAlphaMode(0)
        }
        if (dU.setStencilBuffer(!1), gU && this._edgesRenderers.length) {
          for (let UU = 0; UU < this._edgesRenderers.length; UU++) this._edgesRenderers.data[UU].render();
          dU.setAlphaMode(0)
        }
        dU.setStencilBuffer(AU)
      }
      _renderOpaqueSorted(UU) {
        dU._RenderSorted(UU, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(UU) {
        dU._RenderSorted(UU, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(UU) {
        dU._RenderSorted(UU, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(UU, uU, FU, tU, gU) {
        let AU, oU = 0;
        const WU = FU ? FU.globalPosition : dU._ZeroVector;
        if (tU && uU !== dU.PainterSortCompare)
          for (; oU < UU.length; oU++) AU = UU.data[oU], AU._alphaIndex = AU.getMesh().alphaIndex, AU._distanceToCamera = aU.p.Distance(AU.nD().KdU.centerWorld, WU);
        const KU = UU.length;
        let xU = UU.data;
        const LU = KU !== xU.length && !nU;
        if (LU) {
          for (nU = !0, NU(pU, KU), oU = 0; oU < KU; oU++) pU[oU] = xU[oU];
          xU = pU
        } else KU !== xU.length && (xU = xU.slice(0, KU));
        try {
          uU && dU._StableSort(xU, KU, uU), dU._DrawSorted(xU, KU, tU, gU)
        } finally {
          LU && (pU.fill(void 0, 0, KU), nU = !1)
        }
      }
      static _DrawSorted(UU, uU, FU, tU) {
        let aU;
        const gU = UU[0].getMesh().vY();
        for (let pU = 0; pU < uU; pU++) {
          if (aU = UU[pU], gU._activeMeshesFrozenButKeepClipping && !aU.isInFrustum(gU._frustumPlanes)) continue;
          let uU = !1;
          if (FU) {
            const UU = aU.pL();
            if (UU && UU.needDepthPrePass && !tU) {
              uU = !0;
              const FU = UU.vY().uL();
              FU.setColorWrite(!1), FU.setAlphaMode(0), aU.render(!1), FU.setColorWrite(!0)
            }
          }
          const nU = aU._renderingMesh;
          !uU && nU._renderRunFollower(aU, FU) || aU.render(FU)
        }
      }
      static _StableSort(UU, uU, FU) {
        for (let tU = 0; tU < uU; tU += 16) {
          const aU = Math.min(tU + 16, uU);
          for (let uU = tU + 1; uU < aU; uU++) {
            const aU = UU[uU];
            let gU = tU,
              pU = uU;
            for (; gU < pU;) {
              const uU = gU + pU >>> 1;
              FU(aU, UU[uU]) < 0 ? pU = uU : gU = uU + 1
            }
            for (let FU = uU; FU > gU; FU--) UU[FU] = UU[FU - 1];
            UU[gU] = aU
          }
        }
        if (!(uU <= 16)) {
          NU(gU, uU);
          try {
            let tU = UU,
              aU = gU;
            for (let UU = 16; UU < uU; UU *= 2) {
              for (let pU = 0; pU < uU; pU += 2 * UU) {
                const gU = Math.min(pU + UU, uU),
                  nU = Math.min(pU + 2 * UU, uU);
                let NU = pU,
                  dU = gU,
                  AU = pU;
                if (gU < nU && FU(tU[gU], tU[gU - 1]) < 0)
                  for (; NU < gU && dU < nU;) aU[AU++] = FU(tU[dU], tU[NU]) < 0 ? tU[dU++] : tU[NU++];
                for (; NU < gU;) aU[AU++] = tU[NU++];
                for (; dU < nU;) aU[AU++] = tU[dU++]
              }
              const gU = aU;
              aU = tU, tU = gU
            }
            if (tU !== UU)
              for (let FU = 0; FU < uU; FU++) UU[FU] = tU[FU]
          } finally {
            gU.fill(void 0, 0, uU)
          }
        }
      }
      static defaultTransparentSortCompare(UU, uU) {
        return UU._alphaIndex > uU._alphaIndex ? 1 : UU._alphaIndex < uU._alphaIndex ? -1 : dU.backToFrontSortCompare(UU, uU)
      }
      static backToFrontSortCompare(UU, uU) {
        return UU._distanceToCamera < uU._distanceToCamera ? 1 : UU._distanceToCamera > uU._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(UU, uU) {
        return UU._distanceToCamera < uU._distanceToCamera ? -1 : UU._distanceToCamera > uU._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(UU, uU) {
        const FU = UU.getMesh(),
          tU = uU.getMesh();
        return FU.material && tU.material ? FU.material.uniqueId - tU.material.uniqueId : FU.uniqueId - tU.uniqueId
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
      dispatch(UU, uU, FU) {
        void 0 === uU && (uU = UU.getMesh()), void 0 === FU && (FU = UU.pL()), null !== FU && void 0 !== FU && (FU.needAlphaBlendingForMesh(uU) ? this._transparentSubMeshes.push(UU) : FU.needAlphaTestingForMesh(uU) ? (FU.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(UU), this._alphaTestSubMeshes.push(UU)) : (FU.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(UU), this._opaqueSubMeshes.push(UU)), uU._renderingGroup = this, uU._edgesRenderer && uU.isEnabled() && uU.isVisible && uU._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(uU._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(UU) {
        this._spriteManagers.push(UU), this._empty = !1
      }
      dispatchParticles(UU) {
        this._particleSystems.push(UU), this._empty = !1
      }
      _renderParticles(UU) {
        if (0 === this._particleSystems.length) return;
        const uU = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let FU = 0; FU < this._particleSystems.length; FU++) {
          const tU = this._particleSystems.data[FU];
          if (0 === (uU && uU.layerMask & tU.layerMask)) continue;
          const aU = tU.emitter;
          aU.position && UU && -1 === UU.indexOf(aU) || this._scene._activeParticles.addCount(tU.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const UU = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let uU = 0; uU < this._spriteManagers.length; uU++) {
          const FU = this._spriteManagers.data[uU];
          0 !== (UU && UU.layerMask & FU.layerMask) && FU.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    dU._ZeroVector = aU.p.Zero()
  },
  43918: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU
    });
    var tU = FU(43922);
    class aU {}
    class gU {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(UU) {
        this._disableDepthPrePass = UU;
        for (const uU of this._renderingGroups) uU.disableDepthPrePass = UU
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(UU) {
        UU !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = UU, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const UU of this._scene.meshes)
          if (UU.LJ)
            for (const uU of UU.LJ) uU._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const UU of this._scene.spriteManagers) UU._wasDispatched = !1;
        for (const UU of this._scene.bJ) UU._wasDispatched = !1
      }
      constructor(UU) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new aU, this._maintainStateBetweenFrames = !1, this._scene = UU;
        for (let uU = gU.MIN_RENDERINGGROUPS; uU < gU.MAX_RENDERINGGROUPS; uU++) this._autoClearDepthStencil[uU] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(UU) {
        const uU = UU || 0;
        return this._prepareRenderingGroup(uU), this._renderingGroups[uU]
      }
      _clearDepthStencilBuffer() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.uL().clear(null, !1, UU, uU), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(UU, uU, FU, tU) {
        let aU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          pU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          nU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          NU = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          dU = arguments.length > 8 ? arguments[8] : void 0,
          AU = arguments.length > 9 ? arguments[9] : void 0;
        const oU = this._renderingGroupInfo;
        oU.de = this._scene, oU.camera = this._scene.activeCamera, oU.renderingManager = this;
        const WU = AU ?? this._scene.spriteManagers;
        if (WU && tU)
          for (let gU = 0; gU < WU.length; gU++) {
            const UU = WU[gU];
            this.dispatchSprites(UU)
          }
        for (let KU = gU.MIN_RENDERINGGROUPS; KU < gU.MAX_RENDERINGGROUPS; KU++) {
          this._depthStencilBufferAlreadyCleaned = KU === gU.MIN_RENDERINGGROUPS;
          const AU = this._renderingGroups[KU];
          if (!AU || AU._empty) continue;
          const WU = 1 << KU;
          if (oU.renderingGroupId = KU, this._scene.onBeforeRenderingGroupObservable.notifyObservers(oU, WU), gU.AUTOCLEAR) {
            const UU = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(KU) : this._autoClearDepthStencil[KU];
            UU && UU.autoClear && this._clearDepthStencilBuffer(UU.depth, UU.stencil)
          }
          for (let UU = 0, uU = this._scene._beforeRenderingGroupDrawStage; UU < uU.length; UU++) {
            uU[UU].action(KU)
          }
          AU.render(UU, tU, FU, uU, aU, pU, nU, NU, dU);
          for (let UU = 0, uU = this._scene._afterRenderingGroupDrawStage; UU < uU.length; UU++) {
            uU[UU].action(KU)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(oU, WU)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let UU = gU.MIN_RENDERINGGROUPS; UU < gU.MAX_RENDERINGGROUPS; UU++) {
            const uU = this._renderingGroups[UU];
            uU && uU.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let UU = gU.MIN_RENDERINGGROUPS; UU < gU.MAX_RENDERINGGROUPS; UU++) {
            const uU = this._renderingGroups[UU];
            uU && uU.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let UU = gU.MIN_RENDERINGGROUPS; UU < gU.MAX_RENDERINGGROUPS; UU++) {
          const uU = this._renderingGroups[UU];
          uU && uU.dispose()
        }
      }
      _prepareRenderingGroup(UU) {
        void 0 === this._renderingGroups[UU] && (this._renderingGroups[UU] = new tU.e(UU, this._scene, this._customOpaqueSortCompareFn[UU], this._customAlphaTestSortCompareFn[UU], this._customTransparentSortCompareFn[UU]), this._renderingGroups[UU].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(UU) {
        this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(UU.renderingGroupId).dispatchSprites(UU))
      }
      dispatchParticles(UU) {
        this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(UU.renderingGroupId).dispatchParticles(UU))
      }
      dispatch(UU, uU, FU) {
        void 0 === uU && (uU = UU.getMesh()), this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(uU.renderingGroupId).dispatch(UU, uU, FU))
      }
      setRenderingOrder(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[UU] = uU, this._customAlphaTestSortCompareFn[UU] = FU, this._customTransparentSortCompareFn[UU] = tU, this._renderingGroups[UU]) {
          const uU = this._renderingGroups[UU];
          uU.opaqueSortCompareFn = this._customOpaqueSortCompareFn[UU], uU.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[UU], uU.transparentSortCompareFn = this._customTransparentSortCompareFn[UU]
        }
      }
      setRenderingAutoClearDepthStencil(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[UU] = {
          autoClear: uU,
          depth: FU,
          stencil: tU
        }
      }
      getAutoClearDepthStencilSetup(UU) {
        return this._autoClearDepthStencil[UU]
      }
    }
    gU.MAX_RENDERINGGROUPS = 4, gU.MIN_RENDERINGGROUPS = 0, gU.AUTOCLEAR = !0
  },
  43684: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    class tU {
      constructor(UU) {
        this._supportBlendParametersPerTarget = UU, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(UU) {
        this.setAlphaBlend(UU)
      }
      setAlphaBlend(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[uU] !== UU && (UU ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[uU] = UU, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(UU, uU, FU, tU) {
        this._blendConstants[0] === UU && this._blendConstants[1] === uU && this._blendConstants[2] === FU && this._blendConstants[3] === tU || (this._blendConstants[0] = UU, this._blendConstants[1] = uU, this._blendConstants[2] = FU, this._blendConstants[3] = tU, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(UU, uU, FU, tU) {
        const aU = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[aU + 0] === UU && this._blendFunctionParameters[aU + 1] === uU && this._blendFunctionParameters[aU + 2] === FU && this._blendFunctionParameters[aU + 3] === tU || (this._blendFunctionParameters[aU + 0] = UU, this._blendFunctionParameters[aU + 1] = uU, this._blendFunctionParameters[aU + 2] = FU, this._blendFunctionParameters[aU + 3] = tU, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(UU, uU) {
        const FU = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[FU + 0] === UU && this._blendEquationParameters[FU + 1] === uU || (this._blendEquationParameters[FU + 0] = UU, this._blendEquationParameters[FU + 1] = uU, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== uU && (this._numTargets = uU, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== FU && (this._blendDisabledTargetsMask = FU, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (UU.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === uU || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (uU > 1 && 0 !== FU && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & FU) ? UU.enable(UU.BLEND) : UU.disable(UU.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (UU.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (UU.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const tU = UU;
        if (this._isAlphaBlendDirty) {
          for (let aU = 0; aU < uU; aU++) {
            const uU = aU < this._numTargetEnabled ? aU : 0;
            this._alphaBlend[uU] && 0 === (FU & 1 << aU) ? tU.enableIndexed(UU.BLEND, aU) : tU.disableIndexed(UU.BLEND, aU)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let UU = 0; UU < uU; UU++) {
            const uU = UU < this._numTargetEnabled ? 4 * UU : 0;
            tU.blendFuncSeparateIndexed(UU, this._blendFunctionParameters[uU + 0], this._blendFunctionParameters[uU + 1], this._blendFunctionParameters[uU + 2], this._blendFunctionParameters[uU + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let UU = 0; UU < uU; UU++) {
            const uU = UU < this._numTargetEnabled ? 2 * UU : 0;
            tU.blendEquationSeparateIndexed(UU, this._blendEquationParameters[uU + 0], this._blendEquationParameters[uU + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(UU, uU) {
        let FU = 32774;
        switch (UU) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, uU);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, uU);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, uU);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, uU);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, uU);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, uU);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, uU);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, uU);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, uU);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, uU);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, uU);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, uU);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, uU);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, uU);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, uU);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, uU);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, uU), FU = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, uU), FU = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, uU);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, uU)
        }
        this.setAlphaEquationParameters(FU, FU, uU)
      }
    }
  },
  43952: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    class tU {}
    tU._IsPickingAvailable = !1
  },
  43850: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nF,
      g: () => gF
    });
    var tU = FU(43859),
      aU = FU(43664),
      gU = FU(43681),
      pU = FU(40427),
      nU = FU(43867);
    class NU {
      constructor() {
        this._count = 0, this._data = {}
      }
      XM(UU) {
        this.clear(), UU.forEach(((UU, uU) => this.add(UU, uU)))
      }
      get(UU) {
        const uU = this._data[UU];
        if (void 0 !== uU) return uU
      }
      getOrAddWithFactory(UU, uU) {
        let FU = this.get(UU);
        return void 0 !== FU || (FU = uU(UU), FU && this.add(UU, FU)), FU
      }
      getOrAdd(UU, uU) {
        const FU = this.get(UU);
        return void 0 !== FU ? FU : (this.add(UU, uU), uU)
      }
      contains(UU) {
        return void 0 !== this._data[UU]
      }
      add(UU, uU) {
        return void 0 === this._data[UU] && (this._data[UU] = uU, ++this._count, !0)
      }
      set(UU, uU) {
        return void 0 !== this._data[UU] && (this._data[UU] = uU, !0)
      }
      getAndRemove(UU) {
        const uU = this.get(UU);
        return void 0 !== uU ? (delete this._data[UU], --this._count, uU) : null
      }
      remove(UU) {
        return !!this.contains(UU) && (delete this._data[UU], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(UU) {
        for (const uU in this._data) {
          UU(uU, this._data[uU])
        }
      }
      first(UU) {
        for (const uU in this._data) {
          const FU = UU(uU, this._data[uU]);
          if (FU) return FU
        }
        return null
      }
    }
    var dU = FU(43797),
      AU = FU(40401),
      oU = FU(43875),
      WU = FU(43897),
      KU = FU(43899);
    class xU {
      constructor(UU, uU, FU, tU, aU, gU) {
        this.source = UU, this.pointerX = uU, this.pointerY = FU, this.meshUnderPointer = tU, this.sourceEvent = aU, this.additionalData = gU
      }
      static CreateNew(UU, uU, FU) {
        const tU = UU.vY();
        return new xU(UU, tU.pointerX, tU.pointerY, tU.meshUnderPointer || UU, uU, FU)
      }
      static CreateNewFromSprite(UU, uU, FU, tU) {
        return new xU(UU, uU.pointerX, uU.pointerY, uU.meshUnderPointer, FU, tU)
      }
      static CreateNewFromScene(UU, uU) {
        return new xU(null, UU.pointerX, UU.pointerY, UU.meshUnderPointer, uU)
      }
      static CreateNewFromPrimitive(UU, uU, FU, tU) {
        return new xU(UU, uU.x, uU.y, null, FU, tU)
      }
    }
    var LU = FU(43908),
      eU = FU(43910),
      bU = FU(43918),
      qU = FU(43929),
      CU = FU(43644),
      vU = FU(40425),
      iU = FU(43658),
      sU = FU(43936);
    class GU {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const UU in GU.Triggers)
          if (Object.prototype.hasOwnProperty.call(GU.Triggers, UU)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const UU in GU.Triggers)
          if (Object.prototype.hasOwnProperty.call(GU.Triggers, UU)) {
            const uU = parseInt(UU);
            if (uU >= 1 && uU <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(UU) {
        for (const uU in GU.Triggers)
          if (Object.prototype.hasOwnProperty.call(GU.Triggers, uU)) {
            if (parseInt(uU) === UU) return !0
          } return !1
      }
    }
    GU.Triggers = {};
    var PU, hU, EU, yU, cU, zU, JU, SU = FU(43943);
    ! function(UU) {
      UU[UU.Generic = 0] = "Generic", UU[UU.Keyboard = 1] = "Keyboard", UU[UU.Mouse = 2] = "Mouse", UU[UU.Touch = 3] = "Touch", UU[UU.DualShock = 4] = "DualShock", UU[UU.Xbox = 5] = "Xbox", UU[UU.Switch = 6] = "Switch", UU[UU.DualSense = 7] = "DualSense"
    }(PU || (PU = {})),
    function(UU) {
      UU[UU.Horizontal = 0] = "Horizontal", UU[UU.Vertical = 1] = "Vertical", UU[UU.LeftClick = 2] = "LeftClick", UU[UU.MiddleClick = 3] = "MiddleClick", UU[UU.RightClick = 4] = "RightClick", UU[UU.BrowserBack = 5] = "BrowserBack", UU[UU.BrowserForward = 6] = "BrowserForward", UU[UU.MouseWheelX = 7] = "MouseWheelX", UU[UU.MouseWheelY = 8] = "MouseWheelY", UU[UU.MouseWheelZ = 9] = "MouseWheelZ", UU[UU.Move = 12] = "Move"
    }(hU || (hU = {})),
    function(UU) {
      UU[UU.Horizontal = 0] = "Horizontal", UU[UU.Vertical = 1] = "Vertical", UU[UU.LeftClick = 2] = "LeftClick", UU[UU.MiddleClick = 3] = "MiddleClick", UU[UU.RightClick = 4] = "RightClick", UU[UU.BrowserBack = 5] = "BrowserBack", UU[UU.BrowserForward = 6] = "BrowserForward", UU[UU.MouseWheelX = 7] = "MouseWheelX", UU[UU.MouseWheelY = 8] = "MouseWheelY", UU[UU.MouseWheelZ = 9] = "MouseWheelZ", UU[UU.DeltaHorizontal = 10] = "DeltaHorizontal", UU[UU.DeltaVertical = 11] = "DeltaVertical"
    }(EU || (EU = {})),
    function(UU) {
      UU[UU.Cross = 0] = "Cross", UU[UU.Circle = 1] = "Circle", UU[UU.Square = 2] = "Square", UU[UU.Triangle = 3] = "Triangle", UU[UU.L1 = 4] = "L1", UU[UU.R1 = 5] = "R1", UU[UU.L2 = 6] = "L2", UU[UU.R2 = 7] = "R2", UU[UU.Share = 8] = "Share", UU[UU.Options = 9] = "Options", UU[UU.L3 = 10] = "L3", UU[UU.R3 = 11] = "R3", UU[UU.DPadUp = 12] = "DPadUp", UU[UU.DPadDown = 13] = "DPadDown", UU[UU.DPadLeft = 14] = "DPadLeft", UU[UU.DPadRight = 15] = "DPadRight", UU[UU.Home = 16] = "Home", UU[UU.TouchPad = 17] = "TouchPad", UU[UU.LStickXAxis = 18] = "LStickXAxis", UU[UU.LStickYAxis = 19] = "LStickYAxis", UU[UU.RStickXAxis = 20] = "RStickXAxis", UU[UU.RStickYAxis = 21] = "RStickYAxis"
    }(yU || (yU = {})),
    function(UU) {
      UU[UU.Cross = 0] = "Cross", UU[UU.Circle = 1] = "Circle", UU[UU.Square = 2] = "Square", UU[UU.Triangle = 3] = "Triangle", UU[UU.L1 = 4] = "L1", UU[UU.R1 = 5] = "R1", UU[UU.L2 = 6] = "L2", UU[UU.R2 = 7] = "R2", UU[UU.Create = 8] = "Create", UU[UU.Options = 9] = "Options", UU[UU.L3 = 10] = "L3", UU[UU.R3 = 11] = "R3", UU[UU.DPadUp = 12] = "DPadUp", UU[UU.DPadDown = 13] = "DPadDown", UU[UU.DPadLeft = 14] = "DPadLeft", UU[UU.DPadRight = 15] = "DPadRight", UU[UU.Home = 16] = "Home", UU[UU.TouchPad = 17] = "TouchPad", UU[UU.LStickXAxis = 18] = "LStickXAxis", UU[UU.LStickYAxis = 19] = "LStickYAxis", UU[UU.RStickXAxis = 20] = "RStickXAxis", UU[UU.RStickYAxis = 21] = "RStickYAxis"
    }(cU || (cU = {})),
    function(UU) {
      UU[UU.A = 0] = "A", UU[UU.B = 1] = "B", UU[UU.X = 2] = "X", UU[UU.Y = 3] = "Y", UU[UU.LB = 4] = "LB", UU[UU.RB = 5] = "RB", UU[UU.LT = 6] = "LT", UU[UU.RT = 7] = "RT", UU[UU.Back = 8] = "Back", UU[UU.Start = 9] = "Start", UU[UU.LS = 10] = "LS", UU[UU.RS = 11] = "RS", UU[UU.DPadUp = 12] = "DPadUp", UU[UU.DPadDown = 13] = "DPadDown", UU[UU.DPadLeft = 14] = "DPadLeft", UU[UU.DPadRight = 15] = "DPadRight", UU[UU.Home = 16] = "Home", UU[UU.LStickXAxis = 17] = "LStickXAxis", UU[UU.LStickYAxis = 18] = "LStickYAxis", UU[UU.RStickXAxis = 19] = "RStickXAxis", UU[UU.RStickYAxis = 20] = "RStickYAxis"
    }(zU || (zU = {})),
    function(UU) {
      UU[UU.B = 0] = "B", UU[UU.A = 1] = "A", UU[UU.Y = 2] = "Y", UU[UU.X = 3] = "X", UU[UU.L = 4] = "L", UU[UU.R = 5] = "R", UU[UU.ZL = 6] = "ZL", UU[UU.ZR = 7] = "ZR", UU[UU.Minus = 8] = "Minus", UU[UU.Plus = 9] = "Plus", UU[UU.LS = 10] = "LS", UU[UU.RS = 11] = "RS", UU[UU.DPadUp = 12] = "DPadUp", UU[UU.DPadDown = 13] = "DPadDown", UU[UU.DPadLeft = 14] = "DPadLeft", UU[UU.DPadRight = 15] = "DPadRight", UU[UU.Home = 16] = "Home", UU[UU.Capture = 17] = "Capture", UU[UU.LStickXAxis = 18] = "LStickXAxis", UU[UU.LStickYAxis = 19] = "LStickYAxis", UU[UU.RStickXAxis = 20] = "RStickXAxis", UU[UU.RStickYAxis = 21] = "RStickYAxis"
    }(JU || (JU = {}));
    var ZU = FU(43945);
    class jU {
      static CreateDeviceEvent(UU, uU, FU, tU, aU, gU, pU) {
        switch (UU) {
          case PU.Keyboard:
            return this._CreateKeyboardEvent(FU, tU, aU, gU);
          case PU.Mouse:
            if (FU === hU.MouseWheelX || FU === hU.MouseWheelY || FU === hU.MouseWheelZ) return this._CreateWheelEvent(UU, uU, FU, tU, aU, gU);
          case PU.Touch:
            return this._CreatePointerEvent(UU, uU, FU, tU, aU, gU, pU);
          default:
            throw `Unable to generate event for device ${PU[UU]}`
        }
      }
      static _CreatePointerEvent(UU, uU, FU, tU, aU, gU, pU) {
        const nU = this._CreateMouseEvent(UU, uU, FU, tU, aU, gU);
        UU === PU.Mouse ? (nU.deviceType = PU.Mouse, nU.pointerId = 1, nU.pointerType = "mouse") : (nU.deviceType = PU.Touch, nU.pointerId = pU ?? uU, nU.pointerType = "touch");
        let NU = 0;
        return NU += aU.pollInput(UU, uU, hU.LeftClick), NU += 2 * aU.pollInput(UU, uU, hU.RightClick), NU += 4 * aU.pollInput(UU, uU, hU.MiddleClick), nU.buttons = NU, FU === hU.Move ? nU.type = "pointermove" : FU >= hU.LeftClick && FU <= hU.RightClick && (nU.type = 1 === tU ? "pointerdown" : "pointerup", nU.button = FU - 2), nU
      }
      static _CreateWheelEvent(UU, uU, FU, tU, aU, gU) {
        const pU = this._CreateMouseEvent(UU, uU, FU, tU, aU, gU);
        switch (pU.pointerId = 1, pU.type = "wheel", pU.deltaMode = ZU.e.DOM_DELTA_PIXEL, pU.deltaX = 0, pU.deltaY = 0, pU.deltaZ = 0, FU) {
          case hU.MouseWheelX:
            pU.deltaX = tU;
            break;
          case hU.MouseWheelY:
            pU.deltaY = tU;
            break;
          case hU.MouseWheelZ:
            pU.deltaZ = tU
        }
        return pU
      }
      static _CreateMouseEvent(UU, uU, FU, tU, aU, gU) {
        const pU = this._CreateEvent(gU),
          nU = aU.pollInput(UU, uU, hU.Horizontal),
          NU = aU.pollInput(UU, uU, hU.Vertical);
        return gU ? (pU.movementX = 0, pU.movementY = 0, pU.offsetX = pU.movementX - gU.getBoundingClientRect().x, pU.offsetY = pU.movementY - gU.getBoundingClientRect().y) : (pU.movementX = aU.pollInput(UU, uU, 10), pU.movementY = aU.pollInput(UU, uU, 11), pU.offsetX = 0, pU.offsetY = 0), this._CheckNonCharacterKeys(pU, aU), pU.clientX = nU, pU.clientY = NU, pU.x = nU, pU.y = NU, pU.deviceType = UU, pU.deviceSlot = uU, pU.inputIndex = FU, pU
      }
      static _CreateKeyboardEvent(UU, uU, FU, tU) {
        const aU = this._CreateEvent(tU);
        return this._CheckNonCharacterKeys(aU, FU), aU.deviceType = PU.Keyboard, aU.deviceSlot = 0, aU.inputIndex = UU, aU.type = 1 === uU ? "keydown" : "keyup", aU.key = String.fromCharCode(UU), aU.keyCode = UU, aU
      }
      static _CheckNonCharacterKeys(UU, uU) {
        const FU = uU.isDeviceAvailable(PU.Keyboard),
          tU = FU && 1 === uU.pollInput(PU.Keyboard, 0, 18),
          aU = FU && 1 === uU.pollInput(PU.Keyboard, 0, 17),
          gU = FU && (1 === uU.pollInput(PU.Keyboard, 0, 91) || 1 === uU.pollInput(PU.Keyboard, 0, 92) || 1 === uU.pollInput(PU.Keyboard, 0, 93)),
          pU = FU && 1 === uU.pollInput(PU.Keyboard, 0, 16);
        UU.altKey = tU, UU.ctrlKey = aU, UU.metaKey = gU, UU.shiftKey = pU
      }
      static _CreateEvent(UU) {
        const uU = {
          preventDefault: () => {}
        };
        return uU.target = UU, uU
      }
    }
    class QU {
      constructor(UU, uU, FU) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(UU, uU, ((UU, uU, tU, aU) => {
          const gU = jU.CreateDeviceEvent(UU, uU, tU, aU, this);
          FU(UU, uU, gU)
        })) : this._createDummyNativeInput()
      }
      pollInput(UU, uU, FU) {
        return this._nativeInput.pollInput(UU, uU, FU)
      }
      isDeviceAvailable(UU) {
        return UU === PU.Mouse || UU === PU.Touch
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
    const rU = Object.keys(hU).length / 2;
    class IU {
      constructor(UU, uU, FU, aU) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = tU.i.IsSafari(), this._usingMacOs = (0, CU.j)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = UU => {}, this._keyboardUpEvent = UU => {}, this._keyboardBlurEvent = UU => {}, this._pointerMoveEvent = UU => {}, this._pointerDownEvent = UU => {}, this._pointerUpEvent = UU => {}, this._pointerCancelEvent = UU => {}, this._pointerCancelTouch = UU => {}, this._pointerLeaveEvent = UU => {}, this._pointerWheelEvent = UU => {}, this._pointerBlurEvent = UU => {}, this._pointerMacOsChromeOutEvent = UU => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, CU.j)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, CU.j)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = UU => {}, this._gamepadDisconnectedEvent = UU => {}, this._eventPrefix = tU.i.GetPointerPrefix(UU), this._engine = UU, this._onDeviceConnected = uU, this._onDeviceDisconnected = FU, this._onInputChanged = aU, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(UU, uU, FU) {
        const aU = this._inputs[UU][uU];
        if (!aU) throw `Unable to find device ${PU[UU]}`;
        UU >= PU.DualShock && UU <= PU.DualSense && this._updateDevice(UU, uU, FU);
        const gU = aU[FU];
        if (void 0 === gU) throw `Unable to find input ${FU} for device ${PU[UU]} in slot ${uU}`;
        return FU === hU.Move && tU.i.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), gU
      }
      isDeviceAvailable(UU) {
        return void 0 !== this._inputs[UU]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const UU = this?._engine.getInputElement();
        if (UU && (!this._eventsAttached || this._elementToAttachTo !== UU)) {
          if (this._disableEvents(), this._inputs)
            for (const UU of this._inputs)
              if (UU)
                for (const uU in UU) {
                  const FU = UU[+uU];
                  if (FU)
                    for (let UU = 0; UU < FU.length; UU++) FU[UU] = 0
                }
          this._elementToAttachTo = UU, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const UU = navigator.getGamepads();
          for (const uU of UU) uU && this._addGamePad(uU)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(PU.Mouse, 0, 0, 0)
      }
      _addGamePad(UU) {
        const uU = this._getGamepadDeviceType(UU.id),
          FU = UU.index;
        this._gamepads = this._gamepads || new Array(UU.index + 1), this._registerDevice(uU, FU, UU.buttons.length + UU.axes.length), this._gamepads[FU] = uU
      }
      _addPointerDevice(UU, uU, FU, tU) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(UU, uU, rU);
        const aU = this._inputs[UU][uU];
        aU[0] = FU, aU[1] = tU
      }
      _registerDevice(UU, uU, FU) {
        if (void 0 === uU) throw `Unable to register device ${PU[UU]} to undefined slot.`;
        if (this._inputs[UU] || (this._inputs[UU] = {}), !this._inputs[UU][uU]) {
          const tU = new Array(FU);
          tU.fill(0), this._inputs[UU][uU] = tU, this._onDeviceConnected(UU, uU)
        }
      }
      _unregisterDevice(UU, uU) {
        this._inputs[UU][uU] && (delete this._inputs[UU][uU], this._onDeviceDisconnected(UU, uU))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = UU => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(PU.Keyboard, 0, 255));
          const uU = this._inputs[PU.Keyboard][0];
          if (uU) {
            uU[UU.keyCode] = 1;
            const FU = UU;
            FU.inputIndex = UU.keyCode, this._usingMacOs && UU.metaKey && "Meta" !== UU.key && (this._metaKeys.includes(UU.keyCode) || this._metaKeys.push(UU.keyCode)), this._onInputChanged(PU.Keyboard, 0, FU)
          }
        }, this._keyboardUpEvent = UU => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(PU.Keyboard, 0, 255));
          const uU = this._inputs[PU.Keyboard][0];
          if (uU) {
            uU[UU.keyCode] = 0;
            const FU = UU;
            if (FU.inputIndex = UU.keyCode, this._usingMacOs && "Meta" === UU.key && this._metaKeys.length > 0) {
              for (const UU of this._metaKeys) {
                const FU = jU.CreateDeviceEvent(PU.Keyboard, 0, UU, 0, this, this._elementToAttachTo);
                uU[UU] = 0, this._onInputChanged(PU.Keyboard, 0, FU)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(PU.Keyboard, 0, FU)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const UU = this._inputs[PU.Keyboard][0];
            for (let uU = 0; uU < UU.length; uU++)
              if (0 !== UU[uU]) {
                UU[uU] = 0;
                const FU = jU.CreateDeviceEvent(PU.Keyboard, 0, uU, 0, this, this._elementToAttachTo);
                this._onInputChanged(PU.Keyboard, 0, FU)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, CU.j)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let tU = 0; tU < this._maxTouchPoints; tU++) this._activeTouchIds[tU] = -1;
        this._pointerMoveEvent = UU => {
          const uU = this._getPointerType(UU);
          let FU = uU === PU.Mouse ? 0 : this._activeTouchIds.indexOf(UU.pointerId);
          if (uU === PU.Touch && -1 === FU) {
            if (0 === UU.buttons) return;
            const aU = this._activeTouchIds.indexOf(-1);
            if (!(aU >= 0)) return void tU.i.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            FU = aU, this._activeTouchIds[aU] = UU.pointerId, this._onDeviceConnected(uU, FU)
          }
          this._inputs[uU] || (this._inputs[uU] = {}), this._inputs[uU][FU] || this._addPointerDevice(uU, FU, UU.clientX, UU.clientY);
          const aU = this._inputs[uU][FU];
          if (aU) {
            const tU = UU;
            tU.inputIndex = hU.Move, aU[hU.Horizontal] = UU.clientX, aU[hU.Vertical] = UU.clientY, uU === PU.Touch && 0 === aU[hU.LeftClick] && (aU[hU.LeftClick] = 1), void 0 === UU.pointerId && (UU.pointerId = this._mouseId), this._onInputChanged(uU, FU, tU), this._usingSafari || -1 === UU.button || (tU.inputIndex = UU.button + 2, aU[UU.button + 2] = aU[UU.button + 2] ? 0 : 1, this._onInputChanged(uU, FU, tU))
          }
        }, this._pointerDownEvent = UU => {
          const uU = this._getPointerType(UU);
          let FU = uU === PU.Mouse ? 0 : UU.pointerId;
          if (uU === PU.Touch) {
            let uU = this._activeTouchIds.indexOf(UU.pointerId);
            if (-1 === uU && (uU = this._activeTouchIds.indexOf(-1)), !(uU >= 0)) return void tU.i.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            FU = uU, this._activeTouchIds[uU] = UU.pointerId
          }
          this._inputs[uU] || (this._inputs[uU] = {}), this._inputs[uU][FU] ? uU === PU.Touch && this._onDeviceConnected(uU, FU) : this._addPointerDevice(uU, FU, UU.clientX, UU.clientY);
          const aU = this._inputs[uU][FU];
          if (aU) {
            const tU = aU[hU.Horizontal],
              pU = aU[hU.Vertical];
            if (uU === PU.Mouse) {
              if (void 0 === UU.pointerId && (UU.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (gU) {}
            } else if (UU.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(UU.pointerId)
            } catch (gU) {}
            aU[hU.Horizontal] = UU.clientX, aU[hU.Vertical] = UU.clientY, aU[UU.button + 2] = 1;
            const nU = UU;
            nU.inputIndex = UU.button + 2, this._onInputChanged(uU, FU, nU), tU === UU.clientX && pU === UU.clientY || (nU.inputIndex = hU.Move, this._onInputChanged(uU, FU, nU))
          }
        }, this._pointerUpEvent = UU => {
          const uU = this._getPointerType(UU),
            FU = uU === PU.Mouse ? 0 : this._activeTouchIds.indexOf(UU.pointerId);
          if (uU === PU.Touch) {
            if (-1 === FU) return;
            this._activeTouchIds[FU] = -1
          }
          const tU = this._inputs[uU]?.[FU];
          let aU = UU.button,
            gU = tU && 0 !== tU[aU + 2];
          if (!gU && this._isUsingFirefox && this._usingMacOs && tU && (aU = 2 === aU ? 0 : 2, gU = 0 !== tU[aU + 2]), gU) {
            const gU = tU[hU.Horizontal],
              pU = tU[hU.Vertical];
            tU[hU.Horizontal] = UU.clientX, tU[hU.Vertical] = UU.clientY, tU[aU + 2] = 0;
            const nU = UU;
            void 0 === UU.pointerId && (UU.pointerId = this._mouseId), gU === UU.clientX && pU === UU.clientY || (nU.inputIndex = hU.Move, this._onInputChanged(uU, FU, nU)), nU.inputIndex = aU + 2, uU === PU.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : UU.pointerId && this._elementToAttachTo.hasPointerCapture?.(UU.pointerId) && this._elementToAttachTo.releasePointerCapture(UU.pointerId), this._onInputChanged(uU, FU, nU), uU === PU.Touch && this._onDeviceDisconnected(uU, FU)
          }
        }, this._pointerCancelTouch = UU => {
          const uU = this._activeTouchIds.indexOf(UU);
          if (-1 === uU) return;
          this._elementToAttachTo.hasPointerCapture?.(UU) && this._elementToAttachTo.releasePointerCapture(UU), this._inputs[PU.Touch][uU][hU.LeftClick] = 0;
          const FU = jU.CreateDeviceEvent(PU.Touch, uU, hU.LeftClick, 0, this, this._elementToAttachTo, UU);
          this._onInputChanged(PU.Touch, uU, FU), this._activeTouchIds[uU] = -1, this._onDeviceDisconnected(PU.Touch, uU)
        }, this._pointerCancelEvent = UU => {
          if ("mouse" === UU.pointerType) {
            const UU = this._inputs[PU.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let uU = hU.LeftClick; uU <= hU.BrowserForward; uU++)
              if (1 === UU[uU]) {
                UU[uU] = 0;
                const FU = jU.CreateDeviceEvent(PU.Mouse, 0, uU, 0, this, this._elementToAttachTo);
                this._onInputChanged(PU.Mouse, 0, FU)
              }
          } else this._pointerCancelTouch(UU.pointerId)
        }, this._pointerLeaveEvent = UU => {
          "pen" === UU.pointerType && this._pointerCancelTouch(UU.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let UU = !1;
        const uU = function() {};
        try {
          const FU = Object.defineProperty({}, "passive", {
            get: function() {
              UU = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", uU, FU), this._elementToAttachTo.removeEventListener("test", uU, FU)
        } catch (FU) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(PU.Mouse)) {
            const UU = this._inputs[PU.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let uU = hU.LeftClick; uU <= hU.BrowserForward; uU++)
              if (1 === UU[uU]) {
                UU[uU] = 0;
                const FU = jU.CreateDeviceEvent(PU.Mouse, 0, uU, 0, this, this._elementToAttachTo);
                this._onInputChanged(PU.Mouse, 0, FU)
              }
          }
          if (this.isDeviceAvailable(PU.Touch)) {
            const UU = this._inputs[PU.Touch];
            for (let uU = 0; uU < this._activeTouchIds.length; uU++) {
              const FU = this._activeTouchIds[uU];
              if (this._elementToAttachTo.hasPointerCapture?.(FU) && this._elementToAttachTo.releasePointerCapture(FU), -1 !== FU && 1 === UU[uU]?.[hU.LeftClick]) {
                UU[uU][hU.LeftClick] = 0;
                const tU = jU.CreateDeviceEvent(PU.Touch, uU, hU.LeftClick, 0, this, this._elementToAttachTo, FU);
                this._onInputChanged(PU.Touch, uU, tU), this._activeTouchIds[uU] = -1, this._onDeviceDisconnected(PU.Touch, uU)
              }
            }
          }
        }, this._pointerWheelEvent = UU => {
          const uU = PU.Mouse;
          this._inputs[uU] || (this._inputs[uU] = []), this._inputs[uU][0] || (this._pointerActive = !0, this._registerDevice(uU, 0, rU));
          const FU = this._inputs[uU][0];
          if (FU) {
            FU[hU.MouseWheelX] = UU.deltaX || 0, FU[hU.MouseWheelY] = UU.deltaY || UU.wheelDelta || 0, FU[hU.MouseWheelZ] = UU.deltaZ || 0;
            const tU = UU;
            void 0 === UU.pointerId && (UU.pointerId = this._mouseId), 0 !== FU[hU.MouseWheelX] && (tU.inputIndex = hU.MouseWheelX, this._onInputChanged(uU, 0, tU)), 0 !== FU[hU.MouseWheelY] && (tU.inputIndex = hU.MouseWheelY, this._onInputChanged(uU, 0, tU)), 0 !== FU[hU.MouseWheelZ] && (tU.inputIndex = hU.MouseWheelZ, this._onInputChanged(uU, 0, tU))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = UU => {
          UU.buttons > 1 && this._pointerCancelEvent(UU)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!UU && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(PU.Mouse)) {
            const UU = this._inputs[PU.Mouse][0];
            UU[hU.MouseWheelX] = 0, UU[hU.MouseWheelY] = 0, UU[hU.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = UU => {
          this._addGamePad(UU.gamepad)
        }, this._gamepadDisconnectedEvent = UU => {
          if (this._gamepads) {
            const uU = this._getGamepadDeviceType(UU.gamepad.id),
              FU = UU.gamepad.index;
            this._unregisterDevice(uU, FU), delete this._gamepads[FU]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(UU, uU, FU) {
        const tU = navigator.getGamepads()[uU];
        if (tU && UU === this._gamepads[uU]) {
          const aU = this._inputs[UU][uU];
          FU >= tU.buttons.length ? aU[FU] = tU.axes[FU - tU.buttons.length].valueOf() : aU[FU] = tU.buttons[FU].value
        }
      }
      _getGamepadDeviceType(UU) {
        return -1 !== UU.indexOf("054c") ? -1 !== UU.indexOf("0ce6") ? PU.DualSense : PU.DualShock : -1 !== UU.indexOf("Xbox One") || -1 !== UU.search("Xbox 360") || -1 !== UU.search("xinput") || -1 !== UU.indexOf("045e") && -1 === UU.indexOf("Surface Dock") ? PU.Xbox : -1 !== UU.indexOf("057e") ? PU.Switch : PU.Generic
      }
      _getPointerType(UU) {
        let uU = PU.Mouse;
        return ("touch" === UU.pointerType || "pen" === UU.pointerType || UU.touches) && (uU = PU.Touch), uU
      }
    }
    class kU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = uU, this.deviceSlot = FU, this.onInputChangedObservable = new pU.c, this._deviceInputSystem = UU
      }
      getInput(UU) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, UU)
      }
    }
    class BU {
      constructor(UU) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = UU => {
          for (let uU = 0; uU < this._devices.length; uU++) {
            const FU = this._devices[uU];
            for (const tU in FU) {
              const FU = +tU;
              UU._addDevice(new kU(this._deviceInputSystem, uU, FU))
            }
          }
          this._registeredManagers.push(UU)
        }, this.unregisterManager = UU => {
          const uU = this._registeredManagers.indexOf(UU);
          uU > -1 && this._registeredManagers.splice(uU, 1)
        };
        const uU = Object.keys(PU).length / 2;
        this._devices = new Array(uU);
        const FU = (UU, uU) => {
            this._devices[UU] || (this._devices[UU] = new Array), this._devices[UU][uU] || (this._devices[UU][uU] = uU);
            for (const FU of this._registeredManagers) {
              const tU = new kU(this._deviceInputSystem, UU, uU);
              FU._addDevice(tU)
            }
          },
          tU = (UU, uU) => {
            this._devices[UU]?.[uU] && delete this._devices[UU][uU];
            for (const FU of this._registeredManagers) FU._removeDevice(UU, uU)
          },
          aU = (UU, uU, FU) => {
            if (FU)
              for (const tU of this._registeredManagers) tU._onInputChanged(UU, uU, FU)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new QU(FU, tU, aU) : this._deviceInputSystem = new IU(UU, FU, tU, aU)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class MU {
      getDeviceSource(UU, uU) {
        if (void 0 === uU) {
          if (void 0 === this._firstDevice[UU]) return null;
          uU = this._firstDevice[UU]
        }
        return this._devices[UU] && void 0 !== this._devices[UU][uU] ? this._devices[UU][uU] : null
      }
      getDeviceSources(UU) {
        return this._devices[UU] ? this._devices[UU].filter((UU => !!UU)) : []
      }
      constructor(UU) {
        const uU = Object.keys(PU).length / 2;
        this._devices = new Array(uU), this._firstDevice = new Array(uU), this._engine = UU, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new BU(UU)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new pU.c((UU => {
          for (const uU of this._devices)
            if (uU)
              for (const FU of uU) FU && this.onDeviceConnectedObservable.notifyObserver(UU, FU)
        })), this.onDeviceDisconnectedObservable = new pU.c, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = UU.EY.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.EY.remove(this._onDisposeObserver)
      }
      _addDevice(UU) {
        this._devices[UU.deviceType] || (this._devices[UU.deviceType] = []), this._devices[UU.deviceType][UU.deviceSlot] || (this._devices[UU.deviceType][UU.deviceSlot] = UU, this._updateFirstDevices(UU.deviceType)), this.onDeviceConnectedObservable.notifyObservers(UU)
      }
      _removeDevice(UU, uU) {
        const FU = this._devices[UU]?.[uU];
        this.onDeviceDisconnectedObservable.notifyObservers(FU), this._devices[UU]?.[uU] && delete this._devices[UU][uU], this._updateFirstDevices(UU)
      }
      _onInputChanged(UU, uU, FU) {
        this._devices[UU]?.[uU]?.onInputChangedObservable.notifyObservers(FU)
      }
      _updateFirstDevices(UU) {
        switch (UU) {
          case PU.Keyboard:
          case PU.Mouse:
            this._firstDevice[UU] = 0;
            break;
          case PU.Touch:
          case PU.DualSense:
          case PU.DualShock:
          case PU.Xbox:
          case PU.Switch:
          case PU.Generic: {
            delete this._firstDevice[UU];
            const uU = this._devices[UU];
            if (uU)
              for (let FU = 0; FU < uU.length; FU++)
                if (uU[FU]) {
                  this._firstDevice[UU] = FU;
                  break
                } break
          }
        }
      }
    }
    var XU = FU(43952);
    class RU {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get Id() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(UU) {
        this._singleClick = UU
      }
      set Id(UU) {
        this._doubleClick = UU
      }
      set hasSwiped(UU) {
        this._hasSwiped = UU
      }
      set ignore(UU) {
        this._ignore = UU
      }
    }
    class fU {
      constructor(UU) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new AU.n(0, 0), this._previousStartingPointerPosition = new AU.n(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = UU || vU.e.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(UU) {
        return this._meshUnderPointerId[UU] || null
      }
      get unTranslatedPointer() {
        return new AU.n(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(UU) {
        this._pointerX = UU
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(UU) {
        this._pointerY = UU
      }
      _updatePointerPosition(UU) {
        const uU = this._scene.uL().getInputElementClientRect();
        uU && (this._pointerX = UU.clientX - uU.left, this._pointerY = UU.clientY - uU.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(UU, uU) {
        const FU = this._scene,
          tU = FU.uL(),
          aU = tU.getInputElement();
        aU && (aU.tabIndex = tU.canvasTabIndex, FU.doNotHandleCursors || (aU.style.cursor = FU.defaultCursor)), this._setCursorAndPointerOverMesh(UU, uU, FU);
        for (const nU of FU._pointerMoveStage) {
          UU = UU || this._pickMove(uU);
          const FU = !!UU?.pickedMesh;
          UU = nU.action(this._unTranslatedPointerX, this._unTranslatedPointerY, UU, FU, aU)
        }
        const gU = uU.inputIndex >= hU.MouseWheelX && uU.inputIndex <= hU.MouseWheelZ ? sU.d.POINTERWHEEL : sU.d.POINTERMOVE;
        let pU;
        FU.onPointerMove && (UU = UU || this._pickMove(uU), FU.onPointerMove(uU, UU, gU)), UU ? (pU = new sU.i(gU, uU, UU), this._setRayOnPointerInfo(UU, uU)) : (pU = new sU.i(gU, uU, null, this), this._movePointerInfo = pU), FU.onPointerObservable.hasObservers() && FU.onPointerObservable.notifyObservers(pU, gU)
      }
      _setRayOnPointerInfo(UU, uU) {
        const FU = this._scene;
        UU && XU.e._IsPickingAvailable && (UU.ray || (UU.ray = FU.createPickingRay(uU.offsetX, uU.offsetY, AU.e.Identity(), FU.activeCamera)))
      }
      _addCameraPointerObserver(UU, uU) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(UU, uU)
      }
      _removeCameraPointerObserver(UU) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(UU)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(UU, uU, FU) {
        const tU = this._scene,
          aU = new sU.g(FU, uU, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return UU && (aU.originalPickingInfo = UU, aU.ray = UU.ray, "xr-near" === uU.pointerType && UU.originMesh && (aU.nearInteractionPickingInfo = UU)), tU.onPrePointerObservable.notifyObservers(aU, FU), !!aU.skipOnPointerObservable
      }
      _pickMove(UU) {
        const uU = this._scene,
          FU = uU.hK(this._unTranslatedPointerX, this._unTranslatedPointerY, uU.pointerMovePredicate, uU.pointerMoveFastCheck, uU.cameraToUseForPointers, uU.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(FU, UU, uU), FU
      }
      _updateMeshUnderPointer() {
        const UU = this._scene;
        if (!UU.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || UU.skipPointerMovePicking || !UU.cameraToUseForPointers && !UU.activeCamera) return;
        this._ensurePointerMovePredicate();
        const uU = this._pointerX,
          FU = this._pointerY,
          tU = this._unTranslatedPointerX,
          aU = this._unTranslatedPointerY;
        for (const gU of this._latestPointerMoveEvents.values()) this._pointerX = gU.pointerX, this._pointerY = gU.pointerY, this._unTranslatedPointerX = gU.unTranslatedPointerX, this._unTranslatedPointerY = gU.unTranslatedPointerY, this._pickMove(gU.event);
        this._pointerX = uU, this._pointerY = FU, this._unTranslatedPointerX = tU, this._unTranslatedPointerY = aU
      }
      _ensurePointerMovePredicate() {
        const UU = this._scene;
        UU.pointerMovePredicate || (UU.pointerMovePredicate = uU => (uU._isPointerMovePickable ?? uU.oe) && uU.isVisible && uU.isReady() && uU.isEnabled() && (uU.enablePointerMoveEvents || UU.constantlyUpdateMeshUnderPointer || null !== uU._getActionManagerForTrigger()) && (!UU.cameraToUseForPointers || 0 !== (UU.cameraToUseForPointers.layerMask & uU.layerMask)))
      }
      _setCursorAndPointerOverMesh(UU, uU, FU) {
        const tU = FU.uL().getInputElement();
        if (UU?.pickedMesh) {
          if (this.setPointerOverMesh(UU.pickedMesh, uU.pointerId, UU, uU), !FU.doNotHandleCursors && tU && this._pointerOverMesh) {
            const UU = this._pointerOverMesh._getActionManagerForTrigger();
            UU && UU.hasPointerTriggers && (tU.style.cursor = UU.hoverCursor || FU.hoverCursor)
          }
        } else this.setPointerOverMesh(null, uU.pointerId, UU, uU)
      }
      simulatePointerMove(UU, uU) {
        const FU = new PointerEvent("pointermove", uU);
        FU.inputIndex = hU.Move, this._checkPrePointerObservable(UU, FU, sU.d.POINTERMOVE) || this._processPointerMove(UU, FU)
      }
      simulatePointerDown(UU, uU) {
        const FU = new PointerEvent("pointerdown", uU);
        FU.inputIndex = FU.button + 2, this._checkPrePointerObservable(UU, FU, sU.d.POINTERDOWN) || this._processPointerDown(UU, FU)
      }
      _processPointerDown(UU, uU) {
        const FU = this._scene;
        if (UU?.pickedMesh) {
          this._pickedDownMesh = UU.pickedMesh;
          const tU = UU.pickedMesh._getActionManagerForTrigger();
          if (tU) {
            if (tU.hasPickTriggers) switch (tU.processTrigger(5, new xU(UU.pickedMesh, FU.pointerX, FU.pointerY, UU.pickedMesh, uU, UU)), uU.button) {
              case 0:
                tU.processTrigger(2, new xU(UU.pickedMesh, FU.pointerX, FU.pointerY, UU.pickedMesh, uU, UU));
                break;
              case 1:
                tU.processTrigger(4, new xU(UU.pickedMesh, FU.pointerX, FU.pointerY, UU.pickedMesh, uU, UU));
                break;
              case 2:
                tU.processTrigger(3, new xU(UU.pickedMesh, FU.pointerX, FU.pointerY, UU.pickedMesh, uU, UU))
            }
            tU.hasSpecificTrigger(8) && window.setTimeout((() => {
              const UU = FU.hK(this._unTranslatedPointerX, this._unTranslatedPointerY, (UU => UU.oe && UU.isVisible && UU.isReady() && UU.actionManager && UU.actionManager.hasSpecificTrigger(8) && UU === this._pickedDownMesh), !1, FU.cameraToUseForPointers);
              UU?.pickedMesh && tU && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > fU.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, tU.processTrigger(8, xU.CreateNew(UU.pickedMesh, uU)))
            }), fU.LongPressDelay)
          }
        } else
          for (const gU of FU._pointerDownStage) UU = gU.action(this._unTranslatedPointerX, this._unTranslatedPointerY, UU, uU, !1);
        let tU;
        const aU = sU.d.POINTERDOWN;
        UU ? (FU.onPointerDown && FU.onPointerDown(uU, UU, aU), tU = new sU.i(aU, uU, UU), this._setRayOnPointerInfo(UU, uU)) : tU = new sU.i(aU, uU, null, this), FU.onPointerObservable.hasObservers() && FU.onPointerObservable.notifyObservers(tU, aU)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(UU, uU, FU) {
        const tU = new PointerEvent("pointerup", uU);
        tU.inputIndex = hU.Move;
        const aU = new RU;
        FU ? aU.Id = !0 : aU.singleClick = !0, this._checkPrePointerObservable(UU, tU, sU.d.POINTERUP) || this._processPointerUp(UU, tU, aU)
      }
      _processPointerUp(UU, uU, FU) {
        const tU = this._scene;
        if (UU?.pickedMesh) {
          if (this._pickedUpMesh = UU.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (tU.onPointerPick && tU.onPointerPick(uU, UU), FU.singleClick && !FU.ignore && tU.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const FU = sU.d.POINTERPICK,
              aU = new sU.i(FU, uU, UU);
            this._setRayOnPointerInfo(UU, uU), tU.onPointerObservable.notifyObservers(aU, FU)
          }
          const aU = UU.pickedMesh._getActionManagerForTrigger();
          if (aU && !FU.ignore) {
            aU.processTrigger(7, xU.CreateNew(UU.pickedMesh, uU, UU)), !FU.hasSwiped && FU.singleClick && aU.processTrigger(1, xU.CreateNew(UU.pickedMesh, uU, UU));
            const tU = UU.pickedMesh._getActionManagerForTrigger(6);
            FU.Id && tU && tU.processTrigger(6, xU.CreateNew(UU.pickedMesh, uU, UU))
          }
        } else if (!FU.ignore)
          for (const aU of tU._pointerUpStage) UU = aU.action(this._unTranslatedPointerX, this._unTranslatedPointerY, UU, uU, FU.Id);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const UU = this._pickedDownMesh._getActionManagerForTrigger(16);
          UU && UU.processTrigger(16, xU.CreateNew(this._pickedDownMesh, uU))
        }
        if (!FU.ignore) {
          const aU = new sU.i(sU.d.POINTERUP, uU, UU);
          if (this._setRayOnPointerInfo(UU, uU), tU.onPointerObservable.notifyObservers(aU, sU.d.POINTERUP), tU.onPointerUp && tU.onPointerUp(uU, UU, sU.d.POINTERUP), !FU.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let aU = 0;
            if (FU.singleClick ? aU = sU.d.POINTERTAP : FU.Id && (aU = sU.d.POINTERDOUBLETAP), aU) {
              const FU = new sU.i(aU, uU, UU);
              tU.onPointerObservable.hasObservers() && tU.onPointerObservable.hasSpecificMask(aU) && tU.onPointerObservable.notifyObservers(FU, aU)
            }
          }
        }
      }
      isPointerCaptured() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[UU]
      }
      attachControl() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const aU = this._scene,
          gU = aU.uL();
        tU || (tU = gU.getInputElement()), this._alreadyAttached && this.detachControl(), tU && (this._alreadyAttachedTo = tU), this._deviceSourceManager = new MU(gU), this._initActionManager = UU => {
          if (!this._meshPickProceed) {
            const uU = aU.skipPointerUpPicking || 0 === aU._registeredActions && !this._checkForPicking() && !aU.onPointerUp ? null : aU.hK(this._unTranslatedPointerX, this._unTranslatedPointerY, aU.pointerUpPredicate, aU.pointerUpFastCheck, aU.cameraToUseForPointers, aU.pointerUpTrianglePredicate);
            this._currentPickResult = uU, uU && (UU = uU.hit && uU.pickedMesh ? uU.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return UU
        }, this._delayedSimpleClick = (UU, uU, FU) => {
          if ((Date.now() - this._previousStartingPointerTime > fU.DoubleClickDelay && !this._doubleClickOccured || UU !== this._previousButtonPressed) && (this._doubleClickOccured = !1, uU.singleClick = !0, uU.ignore = !1, this._delayedClicks[UU])) {
            const uU = this._delayedClicks[UU].evt,
              FU = sU.d.POINTERTAP,
              tU = new sU.i(FU, uU, this._currentPickResult);
            aU.onPointerObservable.hasObservers() && aU.onPointerObservable.hasSpecificMask(FU) && aU.onPointerObservable.notifyObservers(tU, FU), this._delayedClicks[UU] = null
          }
        }, this._initClickEvent = (UU, uU, FU, tU) => {
          const aU = new RU;
          this._currentPickResult = null;
          let gU = null,
            pU = UU.hasSpecificMask(sU.d.POINTERPICK) || uU.hasSpecificMask(sU.d.POINTERPICK) || UU.hasSpecificMask(sU.d.POINTERTAP) || uU.hasSpecificMask(sU.d.POINTERTAP) || UU.hasSpecificMask(sU.d.POINTERDOUBLETAP) || uU.hasSpecificMask(sU.d.POINTERDOUBLETAP);
          !pU && GU && (gU = this._initActionManager(gU, aU), gU && (pU = gU.hasPickTriggers));
          let nU = !1;
          if (pU = pU && !this._isMultiTouchGesture, pU) {
            const pU = FU.button;
            if (aU.hasSwiped = this._isPointerSwiping(), !aU.hasSwiped) {
              let NU = !fU.ExclusiveDoubleClickMode;
              if (NU || (NU = !UU.hasSpecificMask(sU.d.POINTERDOUBLETAP) && !uU.hasSpecificMask(sU.d.POINTERDOUBLETAP), NU && !GU.HasSpecificTrigger(6) && (gU = this._initActionManager(gU, aU), gU && (NU = !gU.hasSpecificTrigger(6)))), NU)(Date.now() - this._previousStartingPointerTime > fU.DoubleClickDelay || pU !== this._previousButtonPressed) && (aU.singleClick = !0, tU(aU, this._currentPickResult), nU = !0);
              else {
                const UU = {
                  evt: FU,
                  clickInfo: aU,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, pU, aU, tU), fU.DoubleClickDelay)
                };
                this._delayedClicks[pU] = UU
              }
              let dU = UU.hasSpecificMask(sU.d.POINTERDOUBLETAP) || uU.hasSpecificMask(sU.d.POINTERDOUBLETAP);
              !dU && GU.HasSpecificTrigger(6) && (gU = this._initActionManager(gU, aU), gU && (dU = gU.hasSpecificTrigger(6))), dU && (pU === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < fU.DoubleClickDelay && !this._doubleClickOccured ? (aU.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = pU, fU.ExclusiveDoubleClickMode ? (this._delayedClicks[pU] && (clearTimeout(this._delayedClicks[pU]?.timeoutId), this._delayedClicks[pU] = null), tU(aU, this._previousPickResult)) : tU(aU, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, aU.Id = !0, aU.ignore = !1, fU.ExclusiveDoubleClickMode && this._delayedClicks[pU] && (clearTimeout(this._delayedClicks[pU]?.timeoutId), this._delayedClicks[pU] = null), tU(aU, this._currentPickResult)), nU = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = pU))
            }
          }
          nU || tU(aU, this._currentPickResult)
        }, this._onPointerMove = UU => {
          if (this._updatePointerPosition(UU), this._latestPointerMoveEvents.set(UU.pointerId, {
              event: UU,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > fU.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > fU.DragMovementThreshold), gU.isPointerLock && gU._verifyPointerLock(), this._checkPrePointerObservable(null, UU, UU.inputIndex >= hU.MouseWheelX && UU.inputIndex <= hU.MouseWheelZ ? sU.d.POINTERWHEEL : sU.d.POINTERMOVE)) return;
          if (!aU.cameraToUseForPointers && !aU.activeCamera) return;
          if (aU.skipPointerMovePicking) return void this._processPointerMove(new KU.b, UU);
          this._ensurePointerMovePredicate();
          const uU = aU._registeredActions > 0 || aU.constantlyUpdateMeshUnderPointer ? this._pickMove(UU) : null;
          this._processPointerMove(uU, UU)
        }, this._onPointerDown = UU => {
          const uU = this._activePointerIds.indexOf(-1);
          if (-1 === uU ? this._activePointerIds.push(UU.pointerId) : this._activePointerIds[uU] = UU.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, fU.ExclusiveDoubleClickMode)
            for (let tU = 0; tU < this._delayedClicks.length; tU++)
              if (this._delayedClicks[tU])
                if (UU.button === tU) clearTimeout(this._delayedClicks[tU]?.timeoutId);
                else {
                  const UU = this._delayedClicks[tU].clickInfo;
                  this._doubleClickOccured = !1, UU.singleClick = !0, UU.ignore = !1;
                  const uU = this._delayedClicks[tU].evt,
                    FU = sU.d.POINTERTAP,
                    gU = new sU.i(FU, uU, this._currentPickResult);
                  aU.onPointerObservable.hasObservers() && aU.onPointerObservable.hasSpecificMask(FU) && aU.onPointerObservable.notifyObservers(gU, FU), this._delayedClicks[tU] = null
                } if (this._updatePointerPosition(UU), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = UU.button), aU.preventDefaultOnPointerDown && tU && (UU.preventDefault(), tU.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, UU, sU.d.POINTERDOWN)) return;
          if (!aU.cameraToUseForPointers && !aU.activeCamera) return;
          let FU;
          this._pointerCaptures[UU.pointerId] = !0, aU.pointerDownPredicate || (aU.pointerDownPredicate = UU => UU.oe && UU.isVisible && UU.isReady() && UU.isEnabled() && (!aU.cameraToUseForPointers || 0 !== (aU.cameraToUseForPointers.layerMask & UU.layerMask))), this._pickedDownMesh = null, FU = aU.skipPointerDownPicking || 0 === aU._registeredActions && !this._checkForPicking() && !aU.onPointerDown ? new KU.b : aU.hK(this._unTranslatedPointerX, this._unTranslatedPointerY, aU.pointerDownPredicate, aU.pointerDownFastCheck, aU.cameraToUseForPointers, aU.pointerDownTrianglePredicate), this._processPointerDown(FU, UU)
        }, this._onPointerUp = UU => {
          const uU = this._activePointerIds.indexOf(UU.pointerId); - 1 !== uU && (this._activePointerIds[uU] = -1, this._activePointerIdsCount--, "touch" === UU.pointerType && this._latestPointerMoveEvents.delete(UU.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(UU), aU.preventDefaultOnPointerUp && tU && (UU.preventDefault(), tU.focus()), this._initClickEvent(aU.onPrePointerObservable, aU.onPointerObservable, UU, ((uU, FU) => {
            if (aU.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !uU.ignore)) {
              if (this._checkPrePointerObservable(null, UU, sU.d.POINTERUP)) return this._swipeButtonPressed === UU.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === UU.buttons && (this._pointerCaptures[UU.pointerId] = !1));
              uU.hasSwiped || (uU.singleClick && aU.onPrePointerObservable.hasSpecificMask(sU.d.POINTERTAP) && this._checkPrePointerObservable(null, UU, sU.d.POINTERTAP) && (this._skipPointerTap = !0), uU.Id && aU.onPrePointerObservable.hasSpecificMask(sU.d.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, UU, sU.d.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[UU.pointerId] ? (0 === UU.buttons && (this._pointerCaptures[UU.pointerId] = !1), (aU.cameraToUseForPointers || aU.activeCamera) && (aU.pointerUpPredicate || (aU.pointerUpPredicate = UU => UU.oe && UU.isVisible && UU.isReady() && UU.isEnabled() && (!aU.cameraToUseForPointers || 0 !== (aU.cameraToUseForPointers.layerMask & UU.layerMask))), !this._meshPickProceed && (GU && GU.HasTriggers || this._checkForPicking() || aU.onPointerUp) && this._initActionManager(null, uU), FU || (FU = this._currentPickResult), this._processPointerUp(FU, UU, uU), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === UU.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === UU.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = UU => {
          const uU = SU.c.KEYDOWN;
          if (aU.onPreKeyboardObservable.hasObservers()) {
            const FU = new SU.f(uU, UU);
            if (aU.onPreKeyboardObservable.notifyObservers(FU, uU), FU.skipOnKeyboardObservable) return
          }
          if (aU.onKeyboardObservable.hasObservers()) {
            const FU = new SU.j(uU, UU);
            aU.onKeyboardObservable.notifyObservers(FU, uU)
          }
          aU.actionManager && aU.actionManager.processTrigger(14, xU.CreateNewFromScene(aU, UU))
        }, this._onKeyUp = UU => {
          const uU = SU.c.KEYUP;
          if (aU.onPreKeyboardObservable.hasObservers()) {
            const FU = new SU.f(uU, UU);
            if (aU.onPreKeyboardObservable.notifyObservers(FU, uU), FU.skipOnKeyboardObservable) return
          }
          if (aU.onKeyboardObservable.hasObservers()) {
            const FU = new SU.j(uU, UU);
            aU.onKeyboardObservable.notifyObservers(FU, uU)
          }
          aU.actionManager && aU.actionManager.processTrigger(15, xU.CreateNewFromScene(aU, UU))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((tU => {
          tU.deviceType === PU.Mouse ? tU.onInputChangedObservable.add((aU => {
            this._originMouseEvent = aU, aU.inputIndex === hU.LeftClick || aU.inputIndex === hU.MiddleClick || aU.inputIndex === hU.RightClick || aU.inputIndex === hU.BrowserBack || aU.inputIndex === hU.BrowserForward ? uU && 1 === tU.getInput(aU.inputIndex) ? this._onPointerDown(aU) : UU && 0 === tU.getInput(aU.inputIndex) && this._onPointerUp(aU) : FU && (aU.inputIndex === hU.Move ? this._onPointerMove(aU) : aU.inputIndex !== hU.MouseWheelX && aU.inputIndex !== hU.MouseWheelY && aU.inputIndex !== hU.MouseWheelZ || this._onPointerMove(aU))
          })) : tU.deviceType === PU.Touch ? tU.onInputChangedObservable.add((aU => {
            aU.inputIndex === hU.LeftClick && (uU && 1 === tU.getInput(aU.inputIndex) ? (this._onPointerDown(aU), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : UU && 0 === tU.getInput(aU.inputIndex) && (this._onPointerUp(aU), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), FU && aU.inputIndex === hU.Move && this._onPointerMove(aU)
          })) : tU.deviceType === PU.Keyboard && tU.onInputChangedObservable.add((UU => {
            "keydown" === UU.type ? this._onKeyDown(UU) : "keyup" === UU.type && this._onKeyUp(UU)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[uU] === UU && (!UU || !UU._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const aU = this._meshUnderPointerId[uU];
        let gU;
        aU && (gU = aU._getActionManagerForTrigger(10), gU && gU.processTrigger(10, new xU(aU, this._pointerX, this._pointerY, UU, tU, {
          pointerId: uU
        }))), UU ? (this._meshUnderPointerId[uU] = UU, this._pointerOverMesh = UU, gU = UU._getActionManagerForTrigger(9), gU && gU.processTrigger(9, new xU(UU, this._pointerX, this._pointerY, UU, tU, {
          pointerId: uU,
          pickResult: FU
        }))) : (delete this._meshUnderPointerId[uU], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: UU,
          pointerId: uU
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(UU) {
        this._pointerOverMesh === UU && (this._pointerOverMesh = null), this._pickedDownMesh === UU && (this._pickedDownMesh = null), this._pickedUpMesh === UU && (this._pickedUpMesh = null);
        for (const uU in this._meshUnderPointerId) this._meshUnderPointerId[uU] === UU && delete this._meshUnderPointerId[uU]
      }
    }
    fU.DragMovementThreshold = 10, fU.LongPressDelay = 500, fU.DoubleClickDelay = 300, fU.ExclusiveDoubleClickMode = !1;
    var lU = FU(43721),
      OU = FU(40516),
      TU = FU(41077);
    class HU {
      static get UniqueId() {
        const UU = this._UniqueIdCounter;
        return this._UniqueIdCounter++, UU
      }
    }
    HU._UniqueIdCounter = 1;
    var mU = FU(43811),
      wU = FU(43961),
      YU = FU(40417);
    class VU {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var DU, Uu, uu, Fu, tu, au, gu, pu, nu, Nu, du, Au, ou, Wu, Ku, xu, Lu, eu, bu, qu, Cu, vu, iu, su, Gu, Pu, hu, Eu, yu, cu, zu, Ju, Su, Zu, ju, Qu, ru, Iu, ku, Bu, Mu, Xu, Ru, fu, lu, Ou, Tu, Hu, mu, wu, Yu, Vu, Du, UF = FU(42047),
      uF = FU(40440);
    const FF = new AU.s,
      tF = new AU.s;
    var aF;
    ! function(UU) {
      UU[UU.BackwardCompatible = 0] = "BackwardCompatible", UU[UU.Intermediate = 1] = "Intermediate", UU[UU.Aggressive = 2] = "Aggressive"
    }(aF || (aF = {}));
    class gF {
      static DefaultMaterialFactory(UU) {
        throw (0, iU.i)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, iU.i)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(UU) {
        UU !== this._clearColor && (this._clearColor = UU, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(UU) {
        if (UU !== this._performancePriority) {
          switch (this._performancePriority = UU, UU) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(UU)
        }
      }
      set forceWireframe(UU) {
        this._forceWireframe !== UU && (this._forceWireframe = UU, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(UU) {
        this._skipFrustumClipping !== UU && (this._skipFrustumClipping = UU)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(UU) {
        this._forcePointsCloud !== UU && (this._forcePointsCloud = UU, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(UU) {
        this._environmentTexture !== UU && (this._environmentTexture = UU, this.onEnvironmentTextureChangedObservable.notifyObservers(UU), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let UU = [];
        UU = UU.concat(this.meshes), UU = UU.concat(this.lights), UU = UU.concat(this.cameras), UU = UU.concat(this.transformNodes);
        for (const uU of this.skeletons) UU = UU.concat(uU.bones);
        return UU
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(UU) {
        this._animationPropertiesOverride = UU
      }
      set onDispose(UU) {
        this._onDisposeObserver && this.EY.remove(this._onDisposeObserver), this._onDisposeObserver = this.EY.add(UU)
      }
      set beforeRender(UU) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), UU && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(UU))
      }
      set afterRender(UU) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), UU && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(UU))
      }
      set beforeCameraRender(UU) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(UU)
      }
      set afterCameraRender(UU) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(UU)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(UU) {
        this._pointerPickingConfiguration.pointerDownPredicate = UU
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(UU) {
        this._pointerPickingConfiguration.pointerUpPredicate = UU
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(UU) {
        this._pointerPickingConfiguration.pointerMovePredicate = UU
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(UU) {
        this._pointerPickingConfiguration.pointerDownFastCheck = UU
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(UU) {
        this._pointerPickingConfiguration.pointerUpFastCheck = UU
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(UU) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = UU
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(UU) {
        this._pointerPickingConfiguration.skipPointerMovePicking = UU
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(UU) {
        this._pointerPickingConfiguration.skipPointerDownPicking = UU
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(UU) {
        this._pointerPickingConfiguration.skipPointerUpPicking = UU
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return fU.DragMovementThreshold
      }
      static set DragMovementThreshold(UU) {
        fU.DragMovementThreshold = UU
      }
      static get LongPressDelay() {
        return fU.LongPressDelay
      }
      static set LongPressDelay(UU) {
        fU.LongPressDelay = UU
      }
      static get DoubleClickDelay() {
        return fU.DoubleClickDelay
      }
      static set DoubleClickDelay(UU) {
        fU.DoubleClickDelay = UU
      }
      static get ExclusiveDoubleClickMode() {
        return fU.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(UU) {
        fU.ExclusiveDoubleClickMode = UU
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? AU.p.ZeroReadOnly
      }
      bindEyePosition(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tU = this._eyePosition,
          aU = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          gU = this.floatingOriginOffset,
          pU = FF.set(tU.x, tU.y, tU.z, aU ? -1 : 1),
          nU = pU.subtractFromFloatsToRef(gU.x, gU.y, gU.z, 0, tF);
        return UU && (FU ? UU.setFloat3(uU, nU.x, nU.y, nU.z) : UU.setVector4(uU, nU)), pU
      }
      finalizeSceneUbo() {
        const UU = this.getSceneUniformBuffer(),
          uU = this.bindEyePosition(null),
          FU = this.floatingOriginOffset;
        return UU.updateFloat4("vEyePosition", uU.x - FU.x, uU.y - FU.y, uU.z - FU.z, uU.w), UU.update(), UU
      }
      set useRightHandedSystem(UU) {
        this._useRightHandedSystem !== UU && (this._useRightHandedSystem = UU, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(UU) {
        this._currentStepId = UU
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(UU) {
        this._fogEnabled !== UU && (this._fogEnabled = UU, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(UU) {
        this._fogMode !== UU && (this._fogMode = UU, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(UU) {
        this._shadowsEnabled !== UU && (this._shadowsEnabled = UU, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(UU) {
        this._lightsEnabled !== UU && (this._lightsEnabled = UU, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(UU) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), UU && (this._unObserveActiveCameras = (0, YU.g)(UU, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = UU
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(UU) {
        UU !== this._activeCamera && (this._activeCamera = UU, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return gF.DefaultMaterialFactory !== gF._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = gF.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(UU) {
        this._defaultMaterial = UU
      }
      set texturesEnabled(UU) {
        this._texturesEnabled !== UU && (this._texturesEnabled = UU, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(UU) {
        if (this._frameGraph) return this._frameGraph = UU, void(UU || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = UU, UU && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(UU) {
        this._skeletonsEnabled !== UU && (this._skeletonsEnabled = UU, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = gF.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const UU of this._transientComponents) UU.register();
          this._transientComponents.length = 0
        }
      }
      XgU(UU) {
        this._components.push(UU), this._transientComponents.push(UU);
        const uU = UU;
        uU.addFromContainer && uU.serialize && this._serializableComponents.push(uU)
      }
      _getComponent(UU) {
        for (const uU of this._components)
          if (uU.name === UU) return uU;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(UU, uU) {
        this._inputManager = new fU(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new OU.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new pU.c, this.ambientColor = new OU.c(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new pU.c, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.bJ = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.EY = new pU.c, this._onDisposeObserver = null, this.onBeforeRenderObservable = new pU.c, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new pU.c, this.onAfterRenderCameraObservable = new pU.c, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new pU.c, this.onAfterAnimationsObservable = new pU.c, this.onBeforeDrawPhaseObservable = new pU.c, this.onAfterDrawPhaseObservable = new pU.c, this.onReadyObservable = new pU.c, this.onBeforeCameraRenderObservable = new pU.c, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new pU.c, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new pU.c, this.onAfterActiveMeshesEvaluationObservable = new pU.c, this.onBeforeParticlesRenderingObservable = new pU.c, this.onAfterParticlesRenderingObservable = new pU.c, this.onDataLoadedObservable = new pU.c, this.onNewCameraAddedObservable = new pU.c, this.onCameraRemovedObservable = new pU.c, this.onNewLightAddedObservable = new pU.c, this.onLightRemovedObservable = new pU.c, this.onNewGeometryAddedObservable = new pU.c, this.onGeometryRemovedObservable = new pU.c, this.onNewTransformNodeAddedObservable = new pU.c, this.onTransformNodeRemovedObservable = new pU.c, this.onNewMeshAddedObservable = new pU.c, this.onMeshRemovedObservable = new pU.c, this.onNewSkeletonAddedObservable = new pU.c, this.onSkeletonRemovedObservable = new pU.c, this.onNewParticleSystemAddedObservable = new pU.c, this.onParticleSystemRemovedObservable = new pU.c, this.onNewAnimationGroupAddedObservable = new pU.c, this.onAnimationGroupRemovedObservable = new pU.c, this.onNewMaterialAddedObservable = new pU.c, this.onNewMultiMaterialAddedObservable = new pU.c, this.onMaterialRemovedObservable = new pU.c, this.onMultiMaterialRemovedObservable = new pU.c, this.onNewTextureAddedObservable = new pU.c, this.onTextureRemovedObservable = new pU.c, this.onNewFrameGraphAddedObservable = new pU.c, this.onFrameGraphRemovedObservable = new pU.c, this.onNewObjectRendererAddedObservable = new pU.c, this.onObjectRendererRemovedObservable = new pU.c, this.onNewPostProcessAddedObservable = new pU.c, this.onPostProcessRemovedObservable = new pU.c, this.onNewEffectLayerAddedObservable = new pU.c, this.onEffectLayerRemovedObservable = new pU.c, this.onBeforeRenderTargetsRenderObservable = new pU.c, this.onAfterRenderTargetsRenderObservable = new pU.c, this.onBeforeStepObservable = new pU.c, this.onAfterStepObservable = new pU.c, this.onActiveCameraChanged = new pU.c, this.onActiveCamerasChanged = new pU.c, this.onBeforeRenderingGroupObservable = new pU.c, this.onAfterRenderingGroupObservable = new pU.c, this.onMeshImportedObservable = new pU.c, this.onAnimationFileImportedObservable = new pU.c, this.onEnvironmentTextureChangedObservable = new pU.c, this.onMeshUnderPointerUpdatedObservable = new pU.c, this._registeredForLateAnimationBindings = new nU.e(256), this._pointerPickingConfiguration = new VU, this.onPrePointerObservable = new pU.c, this.onPointerObservable = new pU.c, this.onPreKeyboardObservable = new pU.c, this.onKeyboardObservable = new pU.c, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = gF.FOGMODE_NONE, this.fogColor = new OU.c(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.B_ = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new AU.p(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new nU.e(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new lU.d, this._activeIndices = new lU.d, this._activeParticles = new lU.d, this._activeBones = new lU.d, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new nU.g(256), this._processedMaterials = new nU.g(256), this._renderTargets = new nU.e(256), this._materialsRenderTargets = new nU.e(256), this._activeParticleSystems = new nU.g(256), this._activeSkeletons = new nU.e(32), this._softwareSkinnedMeshes = new nU.e(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = AU.e.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = qU.f.Create(), this._beforeClearStage = qU.f.Create(), this._beforeRenderTargetClearStage = qU.f.Create(), this._gatherRenderTargetsStage = qU.f.Create(), this._gatherActiveCameraRenderTargetsStage = qU.f.Create(), this._isReadyForMeshStage = qU.f.Create(), this._beforeEvaluateActiveMeshStage = qU.f.Create(), this._evaluateSubMeshStage = qU.f.Create(), this._preActiveMeshStage = qU.f.Create(), this._cameraDrawRenderTargetStage = qU.f.Create(), this._beforeCameraDrawStage = qU.f.Create(), this._beforeRenderTargetDrawStage = qU.f.Create(), this._beforeRenderingGroupDrawStage = qU.f.Create(), this._beforeRenderingMeshStage = qU.f.Create(), this._afterRenderingMeshStage = qU.f.Create(), this._afterRenderingGroupDrawStage = qU.f.Create(), this._afterCameraDrawStage = qU.f.Create(), this._afterCameraPostProcessStage = qU.f.Create(), this._afterRenderTargetDrawStage = qU.f.Create(), this._afterRenderTargetPostProcessStage = qU.f.Create(), this._afterRenderStage = qU.f.Create(), this._pointerMoveStage = qU.f.Create(), this._pointerDownStage = qU.f.Create(), this._pointerUpStage = qU.f.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new pU.c, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const FU = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...uU
        };
        this.defaultCameraLayerMask = FU.defaultCameraLayerMask, this.defaultRenderableLayerMask = FU.defaultRenderableLayerMask, UU = this._engine = UU || vU.e.LastCreatedEngine, FU.virtual ? UU._virtualScenes.push(this) : (vU.e._LastCreatedScene = this, UU.scenes.push(this)), (UU.getCreationOptions().useLargeWorldRendering || uU?.useFloatingOrigin) && ((0, eU.f)(), this._floatingOriginScene = this, eU.c.vY = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new bU.c(this), LU.e && (this.postProcessManager = new LU.e(this)), (0, CU.l)() && this.attachControl(), this._createUbo(), oU.e && (this._imageProcessingConfiguration = new oU.e), this.setDefaultCandidateProviders(), FU.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = FU.useMaterialMeshMap, this.useClonedMeshMap = FU.useClonedMeshMap, uU && uU.virtual || UU.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(UU) {
        return this._defaultSubMeshCandidates.data = UU.LJ, this._defaultSubMeshCandidates.length = UU.LJ.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = UU => this._getDefaultSubMeshCandidates(UU), this.getIntersectingSubMeshCandidates = (UU, uU) => this._getDefaultSubMeshCandidates(UU), this.getCollidingSubMeshCandidates = (UU, uU) => this._getDefaultSubMeshCandidates(UU)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(UU) {
        this._inputManager.pointerX = UU
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(UU) {
        this._inputManager.pointerY = UU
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
      isCachedMaterialInvalid(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== uU || this._cachedMaterial !== UU || this._cachedVisibility !== FU
      }
      uL() {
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
      simulatePointerMove(UU, uU) {
        return this._inputManager.simulatePointerMove(UU, uU), this
      }
      simulatePointerDown(UU, uU) {
        return this._inputManager.simulatePointerDown(UU, uU), this
      }
      simulatePointerUp(UU, uU, FU) {
        return this._inputManager.simulatePointerUp(UU, uU, FU), this
      }
      isPointerCaptured() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(UU)
      }
      attachControl() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(UU, uU, FU)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let UU, uU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const FU = this.uL(),
          tU = FU.currentRenderPassId;
        FU.currentRenderPassId = this.activeCamera?.renderPassId ?? tU;
        let aU = !0;
        for (this._pendingData.length > 0 && (aU = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && aU && (aU = this.depthPeelingRenderer.isReady()), uU && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), UU = 0; UU < this.meshes.length; UU++) {
          const tU = this.meshes[UU];
          if (!tU.LJ || 0 === tU.LJ.length) continue;
          if (!tU.isReady(!0)) {
            aU = !1;
            continue
          }
          const gU = tU.hasThinInstances || "InstancedMesh" === tU.getClassName() || "InstancedLinesMesh" === tU.getClassName() || FU.getCaps().instancedArrays && tU.instances.length > 0;
          for (let UU = 0, uU = this._isReadyForMeshStage; UU < uU.length; UU++) {
            uU[UU].action(tU, gU) || (aU = !1)
          }
          if (!uU) continue;
          const pU = tU.material || this.defaultMaterial;
          if (pU)
            if (pU._storeEffectOnSubMeshes)
              for (const UU of tU.LJ) {
                const uU = UU.pL();
                uU && uU.hasRenderTargetTextures && null != uU.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(uU) && (this._processedMaterials.push(uU), this._materialsRenderTargets.concatWithNoDuplicate(uU.getRenderTargetTextures()))
              } else pU.hasRenderTargetTextures && null != pU.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(pU) && (this._processedMaterials.push(pU), this._materialsRenderTargets.concatWithNoDuplicate(pU.getRenderTargetTextures()))
        }
        if (uU) {
          for (UU = 0; UU < this._materialsRenderTargets.length; ++UU) {
            this._materialsRenderTargets.data[UU].isReadyForRendering() || (aU = !1)
          }
          for (UU = 0; UU < this.customRenderTargets.length; ++UU) {
            this.customRenderTargets[UU].isReadyForRendering() || (aU = !1)
          }
        }
        for (UU = 0; UU < this.geometries.length; UU++) {
          2 === this.geometries[UU].delayLoadState && (aU = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const gU of this.activeCameras) gU.isReady(!0) || (aU = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (aU = !1));
        for (const gU of this.bJ) gU.isReady() || (aU = !1);
        if (this.proceduralTexturesEnabled)
          for (const gU of this.proceduralTextures) gU.isReady() || (aU = !1);
        if (this.layers)
          for (const gU of this.layers) gU.isReady() || (aU = !1);
        if (this.effectLayers)
          for (const gU of this.effectLayers) gU.isLayerReady() || (aU = !1);
        for (const gU of this._isReadyChecks) gU.isReady() || (aU = !1);
        return FU.areAllEffectsReady() || (aU = !1), FU.currentRenderPassId = tU, aU
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(UU) {
        this.onBeforeRenderObservable.add(UU)
      }
      unregisterBeforeRender(UU) {
        this.onBeforeRenderObservable.removeCallback(UU)
      }
      registerAfterRender(UU) {
        this.onAfterRenderObservable.add(UU)
      }
      unregisterAfterRender(UU) {
        this.onAfterRenderObservable.removeCallback(UU)
      }
      _executeOnceBeforeRender(UU) {
        const uU = () => {
          UU(), setTimeout((() => {
            this.unregisterBeforeRender(uU)
          }))
        };
        this.registerBeforeRender(uU)
      }
      executeOnceBeforeRender(UU, uU) {
        void 0 !== uU ? setTimeout((() => {
          this._executeOnceBeforeRender(UU)
        }), uU) : this._executeOnceBeforeRender(UU)
      }
      addPendingData(UU) {
        this._pendingData.push(UU)
      }
      removePendingData(UU) {
        const uU = this.isLoading,
          FU = this._pendingData.indexOf(UU); - 1 !== FU && this._pendingData.splice(FU, 1), uU && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(UU) {
        -1 === this._isReadyChecks.indexOf(UU) && this._isReadyChecks.push(UU)
      }
      removeIsReadyCheck(UU) {
        const uU = this._isReadyChecks.indexOf(UU); - 1 !== uU && this._isReadyChecks.splice(uU, 1)
      }
      executeWhenReady(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(UU), null === this._executeWhenReadyTimeoutId && this._checkIsReady(uU)
      }
      async whenReadyAsync() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((uU => {
          this.executeWhenReady((() => {
            uU()
          }), UU)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = gU.b.Now;
        else if (this.onReadyTimeoutDuration > 0 && gU.b.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(UU)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(UU)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = gU.b.Now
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
      setTransformMatrix(UU, uU, FU, tU) {
        this._multiviewSceneUboIsActive = !!(FU && tU && this._multiviewSceneUbo), this._viewUpdateFlag === UU.updateFlag && this._projectionUpdateFlag === uU.updateFlag || (this._viewUpdateFlag = UU.updateFlag, this._projectionUpdateFlag = uU.updateFlag, this._viewMatrix = UU, this._projectionMatrix = uU, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new AU.e), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? TU.b.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = TU.b.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(FU, tU) : this._sceneUbo.useUbo && (this._sceneUbo.cFU("viewProjection", this._transformMatrix), this._sceneUbo.cFU("view", this._viewMatrix), this._sceneUbo.cFU("projection", this._projectionMatrix), this._sceneUbo.cFU("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(UU, uU) {
        const FU = "boolean" === typeof uU ? uU : uU?.trackUBOsInFrame,
          tU = new WU.b(this._engine, void 0, !1, UU ?? "de", void 0, FU);
        return tU.addUniform("viewProjection", 16), tU.addUniform("view", 16), tU.addUniform("projection", 16), tU.addUniform("vEyePosition", 4), tU.addUniform("inverseProjection", 16), tU
      }
      setSceneUniformBuffer(UU) {
        this._sceneUbo = UU, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : AU.p.ZeroReadOnly
      }
      getUniqueId() {
        return HU.UniqueId
      }
      npU(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(UU), UU._resyncLightSources(), UU.parent || UU._addToSceneRootNodes(), aU.b.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(UU)
          })), uU)) {
          const uU = UU.getChildMeshes();
          for (const UU of uU) this.npU(UU)
        }
      }
      VY(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FU = this.meshes.indexOf(UU);
        if (-1 !== FU && (this.meshes.splice(FU, 1), UU.parent || UU._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(UU), this.onMeshRemovedObservable.notifyObservers(UU), uU) {
          const uU = UU.getChildMeshes();
          for (const UU of uU) this.VY(UU)
        }
        return FU
      }
      addTransformNode(UU) {
        this._blockEntityCollection || UU.vY() === this && -1 !== UU._indexInSceneTransformNodesArray || (UU._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(UU), UU.parent || UU._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(UU))
      }
      removeTransformNode(UU) {
        const uU = UU._indexInSceneTransformNodesArray;
        if (-1 !== uU) {
          if (uU !== this.transformNodes.length - 1) {
            const UU = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[uU] = UU, UU._indexInSceneTransformNodesArray = uU
          }
          UU._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), UU.parent || UU._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(UU), uU
      }
      removeSkeleton(UU) {
        const uU = this.skeletons.indexOf(UU);
        return -1 !== uU && (this.skeletons.splice(uU, 1), this.onSkeletonRemovedObservable.notifyObservers(UU), this._executeActiveContainerCleanup(this._activeSkeletons)), uU
      }
      removeMorphTargetManager(UU) {
        const uU = this.morphTargetManagers.indexOf(UU);
        return -1 !== uU && this.morphTargetManagers.splice(uU, 1), uU
      }
      removeLight(UU) {
        const uU = this.lights.indexOf(UU);
        if (-1 !== uU) {
          for (const uU of this.meshes) uU._removeLightSource(UU, !1);
          this.lights.splice(uU, 1), this.sortLightsByPriority(), UU.parent || UU._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(UU)
        }
        return uU
      }
      removeCamera(UU) {
        const uU = this.cameras.indexOf(UU);
        if (-1 !== uU && (this.cameras.splice(uU, 1), UU.parent || UU._removeFromSceneRootNodes()), this.activeCameras) {
          const uU = this.activeCameras.indexOf(UU); - 1 !== uU && this.activeCameras.splice(uU, 1)
        }
        return this.activeCamera === UU && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(UU), uU
      }
      removeParticleSystem(UU) {
        const uU = this.bJ.indexOf(UU);
        return -1 !== uU && (this.bJ.splice(uU, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(UU), uU
      }
      removeAnimation(UU) {
        const uU = this.animations.indexOf(UU);
        return -1 !== uU && this.animations.splice(uU, 1), uU
      }
      stopAnimation(UU, uU, FU) {}
      removeAnimationGroup(UU) {
        const uU = this.animationGroups.indexOf(UU);
        return -1 !== uU && this.animationGroups.splice(uU, 1), this.onAnimationGroupRemovedObservable.notifyObservers(UU), uU
      }
      removeMultiMaterial(UU) {
        const uU = this.multiMaterials.indexOf(UU);
        return -1 !== uU && this.multiMaterials.splice(uU, 1), this.onMultiMaterialRemovedObservable.notifyObservers(UU), uU
      }
      removeMaterial(UU) {
        const uU = UU._indexInSceneMaterialArray;
        if (-1 !== uU && uU < this.materials.length) {
          if (uU !== this.materials.length - 1) {
            const UU = this.materials[this.materials.length - 1];
            this.materials[uU] = UU, UU._indexInSceneMaterialArray = uU
          }
          UU._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(UU), uU
      }
      removeActionManager(UU) {
        const uU = this.actionManagers.indexOf(UU);
        return -1 !== uU && this.actionManagers.splice(uU, 1), uU
      }
      removeTexture(UU) {
        const uU = this.textures.indexOf(UU);
        return -1 !== uU && this.textures.splice(uU, 1), this.onTextureRemovedObservable.notifyObservers(UU), uU
      }
      removeFrameGraph(UU) {
        const uU = this.frameGraphs.indexOf(UU);
        return -1 !== uU && this.frameGraphs.splice(uU, 1), this.onFrameGraphRemovedObservable.notifyObservers(UU), uU
      }
      removeObjectRenderer(UU) {
        const uU = this.objectRenderers.indexOf(UU);
        return -1 !== uU && this.objectRenderers.splice(uU, 1), this.onObjectRendererRemovedObservable.notifyObservers(UU), uU
      }
      removePostProcess(UU) {
        const uU = this.postProcesses.indexOf(UU);
        return -1 !== uU && this.postProcesses.splice(uU, 1), this.onPostProcessRemovedObservable.notifyObservers(UU), uU
      }
      removeEffectLayer(UU) {
        const uU = this.effectLayers.indexOf(UU);
        return -1 !== uU && this.effectLayers.splice(uU, 1), this.onEffectLayerRemovedObservable.notifyObservers(UU), uU
      }
      addLight(UU) {
        if (!this._blockEntityCollection) {
          this.lights.push(UU), this.sortLightsByPriority(), UU.parent || UU._addToSceneRootNodes();
          for (const uU of this.meshes) - 1 === uU.lightSources.indexOf(UU) && (uU.lightSources.push(UU), uU._resyncLightSources());
          aU.b.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(UU)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(wU.b.CompareLightsPriority)
      }
      addCamera(UU) {
        this._blockEntityCollection || (this.cameras.push(UU), aU.b.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(UU)
        })), UU.parent || UU._addToSceneRootNodes())
      }
      addSkeleton(UU) {
        this._blockEntityCollection || (this.skeletons.push(UU), aU.b.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(UU)
        })))
      }
      addParticleSystem(UU) {
        this._blockEntityCollection || (this.bJ.push(UU), aU.b.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(UU)
        })))
      }
      addAnimation(UU) {
        this._blockEntityCollection || this.animations.push(UU)
      }
      addAnimationGroup(UU) {
        this._blockEntityCollection || (this.animationGroups.push(UU), aU.b.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(UU)
        })))
      }
      addMultiMaterial(UU) {
        this._blockEntityCollection || (this.multiMaterials.push(UU), aU.b.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(UU)
        })))
      }
      addMaterial(UU) {
        this._blockEntityCollection || UU.vY() === this && -1 !== UU._indexInSceneMaterialArray || (UU._indexInSceneMaterialArray = this.materials.length, this.materials.push(UU), aU.b.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(UU)
        })))
      }
      addMorphTargetManager(UU) {
        this._blockEntityCollection || this.morphTargetManagers.push(UU)
      }
      addGeometry(UU) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[UU.uniqueId] = this.geometries.length), this.geometries.push(UU))
      }
      addActionManager(UU) {
        this.actionManagers.push(UU)
      }
      addTexture(UU) {
        this._blockEntityCollection || (this.textures.push(UU), this.onNewTextureAddedObservable.notifyObservers(UU))
      }
      addFrameGraph(UU) {
        this.frameGraphs.push(UU), aU.b.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(UU)
        }))
      }
      addObjectRenderer(UU) {
        this.objectRenderers.push(UU), aU.b.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(UU)
        }))
      }
      addPostProcess(UU) {
        this._blockEntityCollection || (this.postProcesses.push(UU), aU.b.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(UU)
        })))
      }
      addEffectLayer(UU) {
        this._blockEntityCollection || (this.effectLayers.push(UU), aU.b.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(UU)
        })))
      }
      switchActiveCamera(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = UU, uU && UU.attachControl())
      }
      setActiveCameraById(UU) {
        const uU = this.getCameraById(UU);
        return uU ? (this.activeCamera = uU, uU) : null
      }
      setActiveCameraByName(UU) {
        const uU = this.getCameraByName(UU);
        return uU ? (this.activeCamera = uU, uU) : null
      }
      getAnimationGroupByName(UU) {
        for (let uU = 0; uU < this.animationGroups.length; uU++)
          if (this.animationGroups[uU].name === UU) return this.animationGroups[uU];
        return null
      }
      _getMaterial(UU, uU) {
        for (let FU = 0; FU < this.materials.length; FU++) {
          const UU = this.materials[FU];
          if (uU(UU)) return UU
        }
        if (UU)
          for (let FU = 0; FU < this.multiMaterials.length; FU++) {
            const UU = this.multiMaterials[FU];
            if (uU(UU)) return UU
          }
        return null
      }
      getMaterialByUniqueID(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(UU, uU)
      }
      getMaterialByUniqueId(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(uU, (uU => uU.uniqueId === UU))
      }
      getMaterialById(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(uU, (uU => uU.id === UU))
      }
      getMaterialByName(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(uU, (uU => uU.name === UU))
      }
      getLastMaterialById(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let FU = this.materials.length - 1; FU >= 0; FU--)
          if (this.materials[FU].id === UU) return this.materials[FU];
        if (uU)
          for (let FU = this.multiMaterials.length - 1; FU >= 0; FU--)
            if (this.multiMaterials[FU].id === UU) return this.multiMaterials[FU];
        return null
      }
      getTextureByUniqueId(UU) {
        for (let uU = 0; uU < this.textures.length; uU++)
          if (this.textures[uU].uniqueId === UU) return this.textures[uU];
        return null
      }
      getTextureByName(UU) {
        for (let uU = 0; uU < this.textures.length; uU++)
          if (this.textures[uU].name === UU) return this.textures[uU];
        return null
      }
      getCameraById(UU) {
        for (let uU = 0; uU < this.cameras.length; uU++)
          if (this.cameras[uU].id === UU) return this.cameras[uU];
        return null
      }
      getCameraByUniqueId(UU) {
        for (let uU = 0; uU < this.cameras.length; uU++)
          if (this.cameras[uU].uniqueId === UU) return this.cameras[uU];
        return null
      }
      getCameraByName(UU) {
        for (let uU = 0; uU < this.cameras.length; uU++)
          if (this.cameras[uU].name === UU) return this.cameras[uU];
        return null
      }
      getBoneById(UU) {
        for (let uU = 0; uU < this.skeletons.length; uU++) {
          const FU = this.skeletons[uU];
          for (let uU = 0; uU < FU.bones.length; uU++)
            if (FU.bones[uU].id === UU) return FU.bones[uU]
        }
        return null
      }
      getBoneByName(UU) {
        for (let uU = 0; uU < this.skeletons.length; uU++) {
          const FU = this.skeletons[uU];
          for (let uU = 0; uU < FU.bones.length; uU++)
            if (FU.bones[uU].name === UU) return FU.bones[uU]
        }
        return null
      }
      getLightByName(UU) {
        for (let uU = 0; uU < this.lights.length; uU++)
          if (this.lights[uU].name === UU) return this.lights[uU];
        return null
      }
      getLightById(UU) {
        for (let uU = 0; uU < this.lights.length; uU++)
          if (this.lights[uU].id === UU) return this.lights[uU];
        return null
      }
      getLightByUniqueId(UU) {
        for (let uU = 0; uU < this.lights.length; uU++)
          if (this.lights[uU].uniqueId === UU) return this.lights[uU];
        return null
      }
      getParticleSystemById(UU) {
        for (let uU = 0; uU < this.bJ.length; uU++)
          if (this.bJ[uU].id === UU) return this.bJ[uU];
        return null
      }
      getGeometryById(UU) {
        for (let uU = 0; uU < this.geometries.length; uU++)
          if (this.geometries[uU].id === UU) return this.geometries[uU];
        return null
      }
      _getGeometryByUniqueId(UU) {
        if (this._geometriesByUniqueId) {
          const uU = this._geometriesByUniqueId[UU];
          if (void 0 !== uU) return this.geometries[uU]
        } else
          for (let uU = 0; uU < this.geometries.length; uU++)
            if (this.geometries[uU].uniqueId === UU) return this.geometries[uU];
        return null
      }
      getFrameGraphByName(UU) {
        for (let uU = 0; uU < this.frameGraphs.length; uU++)
          if (this.frameGraphs[uU].name === UU) return this.frameGraphs[uU];
        return null
      }
      pushGeometry(UU, uU) {
        return !(!uU && this._getGeometryByUniqueId(UU.uniqueId)) && (this.addGeometry(UU), aU.b.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(UU)
        })), !0)
      }
      removeGeometry(UU) {
        let uU;
        if (this._geometriesByUniqueId) {
          if (uU = this._geometriesByUniqueId[UU.uniqueId], void 0 === uU) return !1
        } else if (uU = this.geometries.indexOf(UU), uU < 0) return !1;
        if (uU !== this.geometries.length - 1) {
          const UU = this.geometries[this.geometries.length - 1];
          UU && (this.geometries[uU] = UU, this._geometriesByUniqueId && (this._geometriesByUniqueId[UU.uniqueId] = uU))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[UU.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(UU), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(UU) {
        for (let uU = 0; uU < this.meshes.length; uU++)
          if (this.meshes[uU].id === UU) return this.meshes[uU];
        return null
      }
      getMeshesById(UU) {
        return this.meshes.filter((function(uU) {
          return uU.id === UU
        }))
      }
      getTransformNodeById(UU) {
        for (let uU = 0; uU < this.transformNodes.length; uU++)
          if (this.transformNodes[uU].id === UU) return this.transformNodes[uU];
        return null
      }
      getTransformNodeByUniqueId(UU) {
        for (let uU = 0; uU < this.transformNodes.length; uU++)
          if (this.transformNodes[uU].uniqueId === UU) return this.transformNodes[uU];
        return null
      }
      getTransformNodesById(UU) {
        return this.transformNodes.filter((function(uU) {
          return uU.id === UU
        }))
      }
      getMeshByUniqueId(UU) {
        for (let uU = 0; uU < this.meshes.length; uU++)
          if (this.meshes[uU].uniqueId === UU) return this.meshes[uU];
        return null
      }
      getLastMeshById(UU) {
        for (let uU = this.meshes.length - 1; uU >= 0; uU--)
          if (this.meshes[uU].id === UU) return this.meshes[uU];
        return null
      }
      getLastTransformNodeById(UU) {
        for (let uU = this.transformNodes.length - 1; uU >= 0; uU--)
          if (this.transformNodes[uU].id === UU) return this.transformNodes[uU];
        return null
      }
      getLastEntryById(UU) {
        let uU;
        for (uU = this.meshes.length - 1; uU >= 0; uU--)
          if (this.meshes[uU].id === UU) return this.meshes[uU];
        for (uU = this.transformNodes.length - 1; uU >= 0; uU--)
          if (this.transformNodes[uU].id === UU) return this.transformNodes[uU];
        for (uU = this.cameras.length - 1; uU >= 0; uU--)
          if (this.cameras[uU].id === UU) return this.cameras[uU];
        for (uU = this.lights.length - 1; uU >= 0; uU--)
          if (this.lights[uU].id === UU) return this.lights[uU];
        for (uU = this.skeletons.length - 1; uU >= 0; uU--) {
          const FU = this.skeletons[uU];
          for (let uU = FU.bones.length - 1; uU >= 0; uU--)
            if (FU.bones[uU].id === UU) return FU.bones[uU]
        }
        return null
      }
      getNodeById(UU) {
        const uU = this.getMeshById(UU);
        if (uU) return uU;
        const FU = this.getTransformNodeById(UU);
        if (FU) return FU;
        const tU = this.getLightById(UU);
        if (tU) return tU;
        const aU = this.getCameraById(UU);
        if (aU) return aU;
        const gU = this.getBoneById(UU);
        return gU || null
      }
      getNodeByName(UU) {
        const uU = this.getMeshByName(UU);
        if (uU) return uU;
        const FU = this.getTransformNodeByName(UU);
        if (FU) return FU;
        const tU = this.getLightByName(UU);
        if (tU) return tU;
        const aU = this.getCameraByName(UU);
        if (aU) return aU;
        const gU = this.getBoneByName(UU);
        return gU || null
      }
      getMeshByName(UU) {
        for (let uU = 0; uU < this.meshes.length; uU++)
          if (this.meshes[uU].name === UU) return this.meshes[uU];
        return null
      }
      getTransformNodeByName(UU) {
        for (let uU = 0; uU < this.transformNodes.length; uU++)
          if (this.transformNodes[uU].name === UU) return this.transformNodes[uU];
        return null
      }
      getLastSkeletonById(UU) {
        for (let uU = this.skeletons.length - 1; uU >= 0; uU--)
          if (this.skeletons[uU].id === UU) return this.skeletons[uU];
        return null
      }
      getSkeletonByUniqueId(UU) {
        for (let uU = 0; uU < this.skeletons.length; uU++)
          if (this.skeletons[uU].uniqueId === UU) return this.skeletons[uU];
        return null
      }
      getSkeletonById(UU) {
        for (let uU = 0; uU < this.skeletons.length; uU++)
          if (this.skeletons[uU].id === UU) return this.skeletons[uU];
        return null
      }
      getSkeletonByName(UU) {
        for (let uU = 0; uU < this.skeletons.length; uU++)
          if (this.skeletons[uU].name === UU) return this.skeletons[uU];
        return null
      }
      getMorphTargetManagerById(UU) {
        for (let uU = 0; uU < this.morphTargetManagers.length; uU++)
          if (this.morphTargetManagers[uU].uniqueId === UU) return this.morphTargetManagers[uU];
        return null
      }
      getMorphTargetById(UU) {
        for (let uU = 0; uU < this.morphTargetManagers.length; ++uU) {
          const FU = this.morphTargetManagers[uU];
          for (let uU = 0; uU < FU.numTargets; ++uU) {
            const tU = FU.getTarget(uU);
            if (tU.id === UU) return tU
          }
        }
        return null
      }
      getMorphTargetByName(UU) {
        for (let uU = 0; uU < this.morphTargetManagers.length; ++uU) {
          const FU = this.morphTargetManagers[uU];
          for (let uU = 0; uU < FU.numTargets; ++uU) {
            const tU = FU.getTarget(uU);
            if (tU.name === UU) return tU
          }
        }
        return null
      }
      getPostProcessByName(UU) {
        for (let uU = 0; uU < this.postProcesses.length; ++uU) {
          const FU = this.postProcesses[uU];
          if (FU.name === UU) return FU
        }
        return null
      }
      isActiveMesh(UU) {
        return -1 !== this._activeMeshes.indexOf(UU)
      }
      get uid() {
        return this._uid || (this._uid = tU.i.RandomId()), this._uid
      }
      addExternalData(UU, uU) {
        return this._externalData || (this._externalData = new NU), this._externalData.add(UU, uU)
      }
      getExternalData(UU) {
        return this._externalData ? this._externalData.get(UU) : null
      }
      getOrAddExternalDataWithFactory(UU, uU) {
        return this._externalData || (this._externalData = new NU), this._externalData.getOrAddWithFactory(UU, uU)
      }
      removeExternalData(UU) {
        return this._externalData.remove(UU)
      }
      _evaluateSubMesh(UU, uU, FU, tU) {
        if (tU || UU.isInFrustum(this._frustumPlanes)) {
          for (let tU = 0, aU = this._evaluateSubMeshStage; tU < aU.length; tU++) {
            aU[tU].action(uU, UU)
          }
          const FU = UU.pL();
          null !== FU && void 0 !== FU && (FU.hasRenderTargetTextures && null != FU.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(FU) && (this._processedMaterials.push(FU), this._materialsRenderTargets.concatWithNoDuplicate(FU.getRenderTargetTextures())), this._renderingManager.dispatch(UU, uU, FU))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(UU) {
        this._preventFreeActiveMeshesAndRenderingGroups !== UU && (UU && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = UU)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let UU = 0; UU < this.activeCameras.length; UU++) {
            const uU = this.activeCameras[UU];
            uU && uU._activeMeshes && uU._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let UU = 0; UU < this.textures.length; UU++) {
            const uU = this.textures[UU];
            uU && uU.renderList && uU.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          gU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const pU = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const UU of pU) UU.objectRenderer._freezeActiveMeshes(tU);
          return this._freezeActiveMeshesCancel = (0, aU.c)((() => {
            let UU = !0,
              uU = !0;
            for (const FU of pU) UU && (UU = FU.objectRenderer._isFrozen), uU && (uU = null !== FU.objectRenderer._freezeActiveMeshesCancel);
            if (UU) return !0;
            if (!uU) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = gU, this._skipEvaluateActiveMeshesCompletely = UU, uU?.()
          }), ((UU, uU) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), uU) {
              const uU = "Scene: Timeout while waiting for meshes to be frozen.";
              FU ? FU(uU) : (UF.c.Error(uU), UU && UF.c.Error(UU))
            } else {
              const uU = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              FU ? FU(uU) : (UF.c.Error(uU), UU && (UF.c.Error(UU), UU.stack && UF.c.Error(UU.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = gU, this._skipEvaluateActiveMeshesCompletely = UU, tU)
              for (let UU = 0; UU < this._activeMeshes.length; UU++) this._activeMeshes.data[UU]._freeze();
            uU && uU()
          } else FU && FU("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let UU = 0; UU < this.meshes.length; UU++) {
          const uU = this.meshes[UU];
          uU._internalAbstractMeshDataInfo && (uU._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const UU = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const uU of UU) uU.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let UU = 0; UU < this._activeMeshes.length; UU++) this._activeMeshes.data[UU]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(UU) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => UU.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const UU = this._activeMeshes.length;
            for (let uU = 0; uU < UU; uU++) {
              this._activeMeshes.data[uU].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const UU = this._activeParticleSystems.length;
            for (let uU = 0; uU < UU; uU++) this._activeParticleSystems.data[uU].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let aU = 0, gU = this._beforeEvaluateActiveMeshStage; aU < gU.length; aU++) {
          gU[aU].action()
        }
        const UU = this.getActiveMeshCandidates(),
          uU = UU.length,
          FU = lU.d.Enabled,
          tU = this.customLODSelector;
        for (let aU = 0; aU < uU; aU++) {
          const uU = UU.data[aU],
            gU = !tU && !uU.JY && !uU._internalMeshDataInfo?._LODLevels.length;
          let pU, nU;
          if ((gU || (pU = uU._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), pU ? pU[1] = -1 : (pU = [uU, -1], uU._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, pU))), !uU.isBlocked) && (FU && this._totalVertices.addCount(uU.getTotalVertices(), !1), uU.isReady() && uU.isEnabled() && !uU.Qo.hasAZeroComponent)) {
            if (uU.computeWorldMatrix(), uU.actionManager && uU.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(uU), gU) nU = uU;
            else if (nU = tU ? tU(uU, this.activeCamera) : uU.getLOD(this.activeCamera), pU[0] = nU, pU[1] = this._frameId, void 0 === nU || null === nU) continue;
            if (nU !== uU && 0 !== nU.billboardMode && nU.computeWorldMatrix(), uU._preActivate(), uU.isVisible && uU.visibility > 0 && 0 !== (uU.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || uU.FL || uU.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(uU), this.activeCamera._activeMeshes.push(uU), nU !== uU && nU._activate(this._renderId, !1);
              for (let UU = 0, FU = this._preActiveMeshStage; UU < FU.length; UU++) {
                FU[UU].action(uU)
              }
              uU._activate(this._renderId, !1) && (uU.JY ? uU._internalAbstractMeshDataInfo._actAsRegularMesh && (nU = uU) : nU._internalAbstractMeshDataInfo._onlyForInstances = !1, nU._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(uU, nU)), uU._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let UU = 0; UU < this.bJ.length; UU++) {
            const uU = this.bJ[UU];
            if (!uU.isStarted() || !uU.emitter) continue;
            const FU = uU.emitter;
            FU.position && !FU.isEnabled() || (this._activeParticleSystems.push(uU), uU.animate(), this._renderingManager.dispatchParticles(uU))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(UU) {
        this._skeletonsEnabled && UU.skeleton && (this._activeSkeletons.pushNoDuplicate(UU.skeleton) && (UU.skeleton.prepare(), this._activeBones.addCount(UU.skeleton.bones.length, !1)), UU.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(UU) && this.frameGraph && UU.applySkeleton(UU.skeleton))
      }
      _activeMesh(UU, uU) {
        this._prepareSkeleton(uU);
        let FU = UU.QdU || UU.JY || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || uU.FL;
        if (uU && uU.LJ && uU.LJ.length > 0) {
          const tU = this.getActiveSubMeshCandidates(uU),
            aU = tU.length;
          FU = FU || 1 === aU;
          for (let gU = 0; gU < aU; gU++) {
            const aU = tU.data[gU];
            this._evaluateSubMesh(aU, uU, UU, FU)
          }
        }
      }
      updateTransformMatrix(UU) {
        const uU = this.activeCamera;
        if (uU)
          if (uU._renderingMultiview) {
            const FU = uU._rigCameras[0],
              tU = uU._rigCameras[1];
            this.setTransformMatrix(FU.getViewMatrix(), FU.getProjectionMatrix(UU), tU.getViewMatrix(), tU.getProjectionMatrix(UU))
          } else this.setTransformMatrix(uU.getViewMatrix(), uU.getProjectionMatrix(UU))
      }
      _bindFrameBuffer(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (UU && UU._multiviewTexture ? UU._multiviewTexture._bindFrameBuffer() : UU && UU.outputRenderTarget ? UU.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), uU && this._clearFrameBuffer(UU)
      }
      _clearFrameBuffer(UU) {
        if (UU && UU._multiviewTexture);
        else if (UU && UU.outputRenderTarget && !UU._renderingMultiview) {
          const uU = UU.outputRenderTarget;
          uU.onClearObservable.hasObservers() ? uU.onClearObservable.notifyObservers(this._engine) : uU.skipInitialClear || UU.isRightCamera || (this.autoClear && this._engine.clear(uU.clearColor || this._clearColor, !uU._cleared, !0, !0), uU._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (UU && UU._skipRendering) return;
        const aU = this._engine;
        if (this._activeCamera = UU, !this.activeCamera) throw new Error("Active camera not set");
        if (aU.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && FU) {
          let uU = !0;
          UU._renderingMultiview && UU.outputRenderTarget && (uU = UU.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, UU.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), UU._renderingMultiview && UU.outputRenderTarget && (UU.outputRenderTarget.skipInitialClear = uU)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = UU.outputRenderTarget?.renderPassId ?? UU.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let tU = 0; tU < this._softwareSkinnedMeshes.length; tU++) {
          const UU = this._softwareSkinnedMeshes.data[tU];
          UU.applySkeleton(UU.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), UU.customRenderTargets && UU.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(UU.customRenderTargets), uU && uU.customRenderTargets && uU.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(uU.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let tU = 0, nU = this._gatherActiveCameraRenderTargetsStage; tU < nU.length; tU++) {
          nU[tU].action(this._renderTargets)
        }
        let gU = !1;
        if (this.renderTargetsEnabled) {
          let UU;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            tU.i.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const uU = this.getBoundingBoxRenderer?.();
            for (let FU = 0; FU < this._renderTargets.length; FU++) {
              const tU = this._renderTargets.data[FU];
              if (tU._shouldRender()) {
                this._renderId++;
                const FU = tU.activeCamera && tU.activeCamera !== this.activeCamera;
                uU && !UU && (UU = uU.renderList.length > 0 ? uU.renderList.data.slice() : [], UU.length = uU.renderList.length), tU.render(FU, this.dumpNextRenderTargets), gU = !0
              }
            }
            uU && UU && (uU.renderList.data = UU, uU.renderList.length = UU.length), tU.i.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const uU = this.getBoundingBoxRenderer?.();
            uU && !UU && (UU = uU.renderList.length > 0 ? uU.renderList.data.slice() : [], UU.length = uU.renderList.length);
            for (let UU = 0, FU = this._cameraDrawRenderTargetStage; UU < FU.length; UU++) {
              gU = FU[UU].action(this.activeCamera) || gU
            }
            uU && UU && (uU.renderList.data = UU, uU.renderList.length = UU.length)
          }
          this._intermediateRendering = !1
        }
        gU && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || UU._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let tU = 0, nU = this._beforeCameraDrawStage; tU < nU.length; tU++) {
          nU[tU].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const pU = aU.snapshotRendering && 1 === aU.snapshotRenderingMode;
        pU && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !pU), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let tU = 0, nU = this._afterCameraDrawStage; tU < nU.length; tU++) {
          nU[tU].action(this.activeCamera)
        }
        if (this.postProcessManager && !UU._multiviewTexture) {
          const uU = UU.outputRenderTarget ? UU.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(UU.isIntermediate, uU)
        }
        for (let tU = 0, nU = this._afterCameraPostProcessStage; tU < nU.length; tU++) {
          nU[tU].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === UU.cameraRigMode || UU._renderingMultiview) return UU._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(UU, void 0, uU), void this.onAfterRenderCameraObservable.notifyObservers(UU);
        if (UU._useMultiviewToSingleView) this._renderMultiviewToSingleView(UU);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(UU);
          for (let uU = 0; uU < UU._rigCameras.length; uU++) this._renderForCamera(UU._rigCameras[uU], UU)
        }
        this._activeCamera = UU, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(UU)
      }
      _checkIntersections() {
        for (let UU = 0; UU < this._meshesForIntersections.length; UU++) {
          const uU = this._meshesForIntersections.data[UU];
          if (uU.actionManager)
            for (let UU = 0; uU.actionManager && UU < uU.actionManager.actions.length; UU++) {
              const FU = uU.actionManager.actions[UU];
              if (12 === FU.trigger || 13 === FU.trigger) {
                const UU = FU.getTriggerParameter(),
                  tU = UU.mesh ? UU.mesh : UU,
                  aU = tU.JdU(uU, UU.usePreciseIntersection),
                  gU = uU._intersectionsInProgress.indexOf(tU);
                aU && -1 === gU ? 12 === FU.trigger ? (FU._executeCurrent(xU.CreateNew(uU, void 0, tU)), uU._intersectionsInProgress.push(tU)) : 13 === FU.trigger && uU._intersectionsInProgress.push(tU) : !aU && gU > -1 && (13 === FU.trigger && FU._executeCurrent(xU.CreateNew(uU, void 0, tU)), uU.actionManager.hasSpecificTrigger(13, (UU => {
                  const uU = UU.mesh ? UU.mesh : UU;
                  return tU === uU
                })) && 13 !== FU.trigger || uU._intersectionsInProgress.splice(gU, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(UU) {}
      _animate(UU) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let UU = Math.max(gF.MinDeltaTime, Math.min(this._engine.getDeltaTime(), gF.MaxDeltaTime)) + this._timeAccumulator;
          const uU = this._engine.getTimeStep(),
            FU = 1e3 / uU / 1e3;
          let tU = 0;
          const aU = this._engine.getLockstepMaxSteps();
          let gU = Math.floor(UU / uU);
          for (gU = Math.min(gU, aU); UU > 0 && tU < gU;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = uU * FU, this._animate(uU), this.onAfterAnimationsObservable.notifyObservers(this), this.B_ && this._advancePhysicsEngineStep(uU), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, tU++, UU -= uU;
          this._timeAccumulator = UU < 0 ? 0 : UU
        } else {
          const UU = this.useConstantAnimationDeltaTime ? 16 : Math.max(gF.MinDeltaTime, Math.min(this._engine.getDeltaTime(), gF.MaxDeltaTime));
          this._animationRatio = .06 * UU, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.B_ && this._advancePhysicsEngineStep(UU)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(UU) {
        if (UU?.outputRenderTarget && !UU?.isRigCamera && (UU.outputRenderTarget._cleared = !1), UU?.rigCameras?.length)
          for (let uU = 0; uU < UU.rigCameras.length; ++uU) {
            const FU = UU.rigCameras[uU].outputRenderTarget;
            FU && (FU._cleared = !1)
          }
      }
      resetDrawCache(UU) {
        if (this.meshes)
          for (const uU of this.meshes) uU.resetDrawCache(UU)
      }
      _renderWithFrameGraph() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          uU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, UU)
          for (const FU of this.cameras)
            if (FU.update(), 0 !== FU.cameraRigMode)
              for (let UU = 0; UU < FU._rigCameras.length; UU++) FU._rigCameras[UU].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(uU)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(UU) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const uU = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), tU.i.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let UU = 0; UU < this._renderTargets.length; UU++) {
            const FU = this._renderTargets.data[UU],
              tU = FU.activeCamera || uU;
            this._renderRenderTarget(FU, tU, !0, this.dumpNextRenderTargets)
          }
          tU.i.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let FU = 0, tU = this._beforeClearStage; FU < tU.length; FU++) {
          tU[FU].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const uU = this.getActiveMeshCandidates(),
            FU = uU.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let UU = 0; UU < FU; UU++) {
                const FU = uU.data[UU];
                FU._internalAbstractMeshDataInfo._wasActiveLastFrame && FU.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const UU = this._activeParticleSystems.length;
              for (let uU = 0; uU < UU; uU++) this._activeParticleSystems.data[uU].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let tU = 0; tU < FU; tU++) {
              const FU = uU.data[tU];
              FU._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, FU.isBlocked || (this._totalVertices.addCount(FU.getTotalVertices(), !1), FU.isReady() && FU.isEnabled() && !FU.Qo.hasAZeroComponent && (FU.computeWorldMatrix(UU), FU.actionManager && FU.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(FU)))
            }
            if (this.particlesEnabled)
              for (let UU = 0; UU < this.bJ.length; UU++) {
                const uU = this.bJ[UU];
                if (!uU.isStarted() || !uU.emitter) continue;
                const FU = uU.emitter;
                FU.position && !FU.isEnabled() || (this._activeParticleSystems.push(uU), uU.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, UU._shouldRender()) {
          if (this._renderId++, this.activeCamera = uU, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), UU.render(FU, tU)
        }
        this._intermediateRendering = !1
      }
      render() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.uZ) return;
        const FU = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(UU, uU)
        } finally {
          this._renderingMeshEvaluationDepth = FU
        }
      }
      _renderFrame(UU, uU) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), eU.c.vY = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const FU of this.activeCameras) this._checkCameraRenderTarget(FU);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), uU || this.animate();
        for (let FU = 0, tU = this._beforeCameraUpdateStage; FU < tU.length; FU++) {
          tU[FU].action()
        }
        if (UU)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let FU = 0; FU < this.activeCameras.length; FU++) {
              const UU = this.activeCameras[FU];
              if (UU.update(), 0 !== UU.cameraRigMode)
                for (let uU = 0; uU < UU._rigCameras.length; uU++) UU._rigCameras[uU].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let FU = 0; FU < this.activeCamera._rigCameras.length; FU++) this.activeCamera._rigCameras[FU].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(UU, uU);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const UU = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            tU.i.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let uU = 0; uU < this.customRenderTargets.length; uU++) {
              const FU = this.customRenderTargets[uU],
                tU = FU.activeCamera || this.activeCamera;
              this._renderRenderTarget(FU, tU, UU !== tU, this.dumpNextRenderTargets)
            }
            tU.i.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = UU?.renderPassId ?? 0, this.activeCamera = UU, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let uU = 0, FU = this._beforeClearStage; uU < FU.length; uU++) {
            FU[uU].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let uU = 0, FU = this._gatherRenderTargetsStage; uU < FU.length; uU++) {
            FU[uU].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let uU = 0; uU < this.activeCameras.length; uU++) this._processSubCameras(this.activeCameras[uU], uU > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let FU = 0, tU = this._afterRenderStage; FU < tU.length; FU++) {
          tU[FU].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let UU = 0; UU < this._toBeDisposed.length; UU++) {
            const uU = this._toBeDisposed[UU];
            uU && uU.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let UU = 0; UU < this.materials.length; UU++) this.materials[UU].freeze()
      }
      unfreezeMaterials() {
        for (let UU = 0; UU < this.materials.length; UU++) this.materials[UU].unfreeze()
      }
      dispose() {
        if (this.uZ) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, iU.b)(this.stopAllAnimations)) {
          for (const UU of this._activeAnimatables) UU.onAnimationEndObservable.clear(), UU.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const UU = this._activeRequests.slice();
        for (const gU of UU) gU.abort();
        this._activeRequests.length = 0;
        try {
          this.EY.notifyObservers(this)
        } catch (aU) {
          UF.c.Error("An error occurred while calling onDisposeObservable!", aU)
        }
        this.detachControl();
        const uU = this._engine.getInputElement?.();
        if (uU)
          for (let gU = 0; gU < this.cameras.length; gU++) this.cameras[gU].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (UU => UU.dispose(!0))), this._disposeList(this.transformNodes, (UU => UU.dispose(!0)));
        const FU = this.cameras;
        this._disposeList(FU), this._disposeList(this.bJ), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let tU = this._engine.scenes.indexOf(this);
        if (tU > -1 && this._engine.scenes.splice(tU, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, eU.g)(), vU.e._LastCreatedScene === this) {
          vU.e._LastCreatedScene = null;
          let UU = vU.e.Instances.length - 1;
          for (; UU >= 0;) {
            const uU = vU.e.Instances[UU];
            if (uU.scenes.length > 0) {
              vU.e._LastCreatedScene = uU.scenes[this._engine.scenes.length - 1];
              break
            }
            UU--
          }
        }
        tU = this._engine._virtualScenes.indexOf(this), tU > -1 && this._engine._virtualScenes.splice(tU, 1), this._engine.wipeCaches(!0), this.EY.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(UU, uU) {
        const FU = UU.slice(0);
        uU = uU ?? (UU => UU.dispose());
        for (const tU of FU) uU(tU);
        UU.length = 0
      }
      get uZ() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let UU = 0; UU < this.meshes.length; UU++) {
          const uU = this.meshes[UU].geometry;
          uU && uU.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const UU of this.textures) {
          UU._buffer && (UU._buffer = null)
        }
      }
      getWorldExtends(UU) {
        const uU = new AU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          FU = new AU.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        UU = UU || (() => !0);
        const tU = this.meshes.filter(UU);
        for (const aU of tU) {
          if (aU.computeWorldMatrix(!0), !aU.LJ || 0 === aU.LJ.length || aU.infiniteDistance) continue;
          const UU = aU.nD(),
            tU = UU.boundingBox.minimumWorld,
            gU = UU.boundingBox.maximumWorld;
          AU.p.CheckExtends(tU, uU, FU), AU.p.CheckExtends(gU, uU, FU)
        }
        return uU.x === Number.MAX_VALUE ? {
          min: AU.p.Zero(),
          max: AU.p.Zero()
        } : {
          min: uU,
          max: FU
        }
      }
      createPickingRay(UU, uU, FU, tU) {
        throw (0, iU.i)("Ray")
      }
      createPickingRayToRef(UU, uU, FU, tU, aU) {
        throw (0, iU.i)("Ray")
      }
      createPickingRayInCameraSpace(UU, uU, FU) {
        throw (0, iU.i)("Ray")
      }
      createPickingRayInCameraSpaceToRef(UU, uU, FU, tU) {
        throw (0, iU.i)("Ray")
      }
      hK(UU, uU, FU, tU, aU, gU) {
        const pU = (0, iU.i)("Ray", !0);
        return pU && UF.c.Warn(pU), new KU.b
      }
      pickWithBoundingInfo(UU, uU, FU, tU, aU) {
        const gU = (0, iU.i)("Ray", !0);
        return gU && UF.c.Warn(gU), new KU.b
      }
      pickWithRay(UU, uU, FU, tU) {
        throw (0, iU.i)("Ray")
      }
      multiPick(UU, uU, FU, tU, aU) {
        throw (0, iU.i)("Ray")
      }
      multiPickWithRay(UU, uU, FU) {
        throw (0, iU.i)("Ray")
      }
      setPointerOverMesh(UU, uU, FU) {
        this._inputManager.setPointerOverMesh(UU, uU, FU)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const UU of this.geometries) UU._rebuild();
        for (const UU of this.meshes) UU._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const UU of this._components) UU.rebuild();
        for (const UU of this.bJ) UU.rebuild();
        if (this.spriteManagers)
          for (const UU of this.spriteManagers) UU.rebuild()
      }
      _rebuildTextures() {
        for (const UU of this.textures) UU._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(UU, uU, FU) {
        if (void 0 === uU) return UU;
        const tU = [];
        for (const aU in UU) {
          const gU = UU[aU];
          dU.d && dU.d.MatchesQuery(gU, uU) && (!FU || FU(gU)) && tU.push(gU)
        }
        return tU
      }
      getMeshesByTags(UU, uU) {
        return this._getByTags(this.meshes, UU, uU)
      }
      getCamerasByTags(UU, uU) {
        return this._getByTags(this.cameras, UU, uU)
      }
      getLightsByTags(UU, uU) {
        return this._getByTags(this.lights, UU, uU)
      }
      getMaterialByTags(UU, uU) {
        return this._getByTags(this.materials, UU, uU).concat(this._getByTags(this.multiMaterials, UU, uU))
      }
      getTransformNodesByTags(UU, uU) {
        return this._getByTags(this.transformNodes, UU, uU)
      }
      setRenderingOrder(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(UU, uU, FU, tU)
      }
      setRenderingAutoClearDepthStencil(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(UU, uU, FU, tU)
      }
      getAutoClearDepthStencilSetup(UU) {
        return this._renderingManager.getAutoClearDepthStencilSetup(UU)
      }
      _forceBlockMaterialDirtyMechanism(UU) {
        this._blockMaterialDirtyMechanism = UU
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(UU) {
        this._blockMaterialDirtyMechanism !== UU && (this._blockMaterialDirtyMechanism = UU, UU || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(UU, uU) {
        if (!this._blockMaterialDirtyMechanism)
          for (const FU of this.materials) uU && !uU(FU) || FU.SaU(UU)
      }
      _loadFile(UU, uU, FU, tU, aU, gU, pU) {
        const nU = (0, mU.k)(UU, uU, FU, tU ? this.offlineProvider : void 0, aU, gU, pU);
        return this._activeRequests.push(nU), nU.onCompleteObservable.add((UU => {
          this._activeRequests.splice(this._activeRequests.indexOf(UU), 1)
        })), nU
      }
      async _loadFileAsync(UU, uU, FU, tU, aU) {
        return await new Promise(((gU, pU) => {
          this._loadFile(UU, (UU => {
            gU(UU)
          }), uU, FU, tU, ((UU, uU) => {
            pU(uU)
          }), aU)
        }))
      }
      async _loadDelayedFileAsync(UU, uU, FU) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const tU = `${UU}|${uU?"binary":"string"}`;
        let aU = this._delayedFileRequests.get(tU);
        if (!aU) {
          aU = uU ? this._loadFileAsync(UU, void 0, FU, !0) : this._loadFileAsync(UU, void 0, FU, !1);
          const gU = aU;
          (async () => {
            try {
              await gU
            } catch {}
            this._delayedFileRequests?.delete(tU)
          })(), this._delayedFileRequests.set(tU, aU)
        }
        return await aU
      }
      _requestFile(UU, uU, FU, tU, aU, gU, pU) {
        const nU = (0, mU.x)(UU, uU, FU, tU ? this.offlineProvider : void 0, aU, gU, pU);
        return this._activeRequests.push(nU), nU.onCompleteObservable.add((UU => {
          this._activeRequests.splice(this._activeRequests.indexOf(UU), 1)
        })), nU
      }
      async _requestFileAsync(UU, uU, FU, tU, aU) {
        return await new Promise(((gU, pU) => {
          this._requestFile(UU, (UU => {
            gU(UU)
          }), uU, FU, tU, (UU => {
            pU(UU)
          }), aU)
        }))
      }
      _readFile(UU, uU, FU, tU, aU) {
        const gU = (0, mU.q)(UU, uU, FU, tU, aU);
        return this._activeRequests.push(gU), gU.onCompleteObservable.add((UU => {
          this._activeRequests.splice(this._activeRequests.indexOf(UU), 1)
        })), gU
      }
      async _readFileAsync(UU, uU, FU) {
        return await new Promise(((tU, aU) => {
          this._readFile(UU, (UU => {
            tU(UU)
          }), uU, FU, (UU => {
            aU(UU)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, iU.i)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(UU) {
        return this.setActiveCameraById(UU)
      }
      getMaterialByID(UU) {
        return this.getMaterialById(UU)
      }
      getLastMaterialByID(UU) {
        return this.getLastMaterialById(UU)
      }
      getTextureByUniqueID(UU) {
        return this.getTextureByUniqueId(UU)
      }
      getCameraByID(UU) {
        return this.getCameraById(UU)
      }
      getCameraByUniqueID(UU) {
        return this.getCameraByUniqueId(UU)
      }
      getBoneByID(UU) {
        return this.getBoneById(UU)
      }
      getLightByID(UU) {
        return this.getLightById(UU)
      }
      getLightByUniqueID(UU) {
        return this.getLightByUniqueId(UU)
      }
      getParticleSystemByID(UU) {
        return this.getParticleSystemById(UU)
      }
      getGeometryByID(UU) {
        return this.getGeometryById(UU)
      }
      getMeshByID(UU) {
        return this.getMeshById(UU)
      }
      getMeshByUniqueID(UU) {
        return this.getMeshByUniqueId(UU)
      }
      getLastMeshByID(UU) {
        return this.getLastMeshById(UU)
      }
      getMeshesByID(UU) {
        return this.getMeshesById(UU)
      }
      getTransformNodeByID(UU) {
        return this.getTransformNodeById(UU)
      }
      getTransformNodeByUniqueID(UU) {
        return this.getTransformNodeByUniqueId(UU)
      }
      getTransformNodesByID(UU) {
        return this.getTransformNodesById(UU)
      }
      getNodeByID(UU) {
        return this.getNodeById(UU)
      }
      getLastEntryByID(UU) {
        return this.getLastEntryById(UU)
      }
      getLastSkeletonByID(UU) {
        return this.getLastSkeletonById(UU)
      }
    }
    gF.FOGMODE_NONE = 0, gF.FOGMODE_EXP = 1, gF.FOGMODE_EXP2 = 2, gF.FOGMODE_LINEAR = 3, gF.MinDeltaTime = 1, gF.MaxDeltaTime = 1e3, gF._OriginalDefaultMaterialFactory = gF.DefaultMaterialFactory;
    let pF = !1;

    function nF() {
      pF || (pF = !0, (0, uF.f)("BABYLON.Scene", gF))
    }(DU = gF.prototype).sortActiveAnimatables ?? (DU.sortActiveAnimatables = (0, iU.g)("Scene", "sortActiveAnimatables")), (Uu = gF.prototype).beginWeightedAnimation ?? (Uu.beginWeightedAnimation = (0, iU.g)("Scene", "beginWeightedAnimation")), (uu = gF.prototype).beginAnimation ?? (uu.beginAnimation = (0, iU.g)("Scene", "beginAnimation")), (Fu = gF.prototype).beginHierarchyAnimation ?? (Fu.beginHierarchyAnimation = (0, iU.g)("Scene", "beginHierarchyAnimation")), (tu = gF.prototype).beginDirectAnimation ?? (tu.beginDirectAnimation = (0, iU.g)("Scene", "beginDirectAnimation")), (au = gF.prototype).beginDirectHierarchyAnimation ?? (au.beginDirectHierarchyAnimation = (0, iU.g)("Scene", "beginDirectHierarchyAnimation")), (gu = gF.prototype).getAnimatableByTarget ?? (gu.getAnimatableByTarget = (0, iU.g)("Scene", "getAnimatableByTarget")), (pu = gF.prototype).getAllAnimatablesByTarget ?? (pu.getAllAnimatablesByTarget = (0, iU.g)("Scene", "getAllAnimatablesByTarget")), (nu = gF.prototype).stopAllAnimations ?? (nu.stopAllAnimations = (0, iU.g)("Scene", "stopAllAnimations")), (Nu = gF.prototype).getSoundByName ?? (Nu.getSoundByName = (0, iU.g)("Scene", "getSoundByName")), (du = gF.prototype).createOrUpdateSelectionOctree ?? (du.createOrUpdateSelectionOctree = (0, iU.g)("Scene", "createOrUpdateSelectionOctree")), (Au = gF.prototype).createDefaultLight ?? (Au.createDefaultLight = (0, iU.g)("Scene", "createDefaultLight")), (ou = gF.prototype).createDefaultCamera ?? (ou.createDefaultCamera = (0, iU.g)("Scene", "createDefaultCamera")), (Wu = gF.prototype).createDefaultCameraOrLight ?? (Wu.createDefaultCameraOrLight = (0, iU.g)("Scene", "createDefaultCameraOrLight")), (Ku = gF.prototype).createDefaultSkybox ?? (Ku.createDefaultSkybox = (0, iU.g)("Scene", "createDefaultSkybox")), (xu = gF.prototype).createDefaultEnvironment ?? (xu.createDefaultEnvironment = (0, iU.g)("Scene", "createDefaultEnvironment")), (Lu = gF.prototype).createDefaultVRExperience ?? (Lu.createDefaultVRExperience = (0, iU.g)("Scene", "createDefaultVRExperience")), (eu = gF.prototype).createDefaultXRExperienceAsync ?? (eu.createDefaultXRExperienceAsync = (0, iU.g)("Scene", "createDefaultXRExperienceAsync")), (bu = gF.prototype).getGlowLayerByName ?? (bu.getGlowLayerByName = (0, iU.g)("Scene", "getGlowLayerByName")), (qu = gF.prototype).getHighlightLayerByName ?? (qu.getHighlightLayerByName = (0, iU.g)("Scene", "getHighlightLayerByName")), (Cu = gF.prototype).getSelectionOutlineLayerByName ?? (Cu.getSelectionOutlineLayerByName = (0, iU.g)("Scene", "getSelectionOutlineLayerByName")), (vu = gF.prototype).removeLensFlareSystem ?? (vu.removeLensFlareSystem = (0, iU.g)("Scene", "removeLensFlareSystem")), (iu = gF.prototype).addLensFlareSystem ?? (iu.addLensFlareSystem = (0, iU.g)("Scene", "addLensFlareSystem")), (su = gF.prototype).getLensFlareSystemByName ?? (su.getLensFlareSystemByName = (0, iU.g)("Scene", "getLensFlareSystemByName")), (Gu = gF.prototype).getLensFlareSystemByID ?? (Gu.getLensFlareSystemByID = (0, iU.g)("Scene", "getLensFlareSystemByID")), (Pu = gF.prototype).getLensFlareSystemById ?? (Pu.getLensFlareSystemById = (0, iU.g)("Scene", "getLensFlareSystemById")), (hu = gF.prototype).getPhysicsEngine ?? (hu.getPhysicsEngine = (0, iU.g)("Scene", "getPhysicsEngine")), (Eu = gF.prototype).enablePhysics ?? (Eu.enablePhysics = (0, iU.g)("Scene", "enablePhysics")), (yu = gF.prototype).disablePhysicsEngine ?? (yu.disablePhysicsEngine = (0, iU.g)("Scene", "disablePhysicsEngine")), (cu = gF.prototype).isPhysicsEnabled ?? (cu.isPhysicsEnabled = (0, iU.g)("Scene", "isPhysicsEnabled")), (zu = gF.prototype).deleteCompoundImpostor ?? (zu.deleteCompoundImpostor = (0, iU.g)("Scene", "deleteCompoundImpostor")), (Ju = gF.prototype).removeReflectionProbe ?? (Ju.removeReflectionProbe = (0, iU.g)("Scene", "removeReflectionProbe")), (Su = gF.prototype).addReflectionProbe ?? (Su.addReflectionProbe = (0, iU.g)("Scene", "addReflectionProbe")), (Zu = gF.prototype).getBoundingBoxRenderer ?? (Zu.getBoundingBoxRenderer = (0, iU.g)("Scene", "getBoundingBoxRenderer")), (ju = gF.prototype).enableDepthRenderer ?? (ju.enableDepthRenderer = (0, iU.g)("Scene", "enableDepthRenderer")), (Qu = gF.prototype).disableDepthRenderer ?? (Qu.disableDepthRenderer = (0, iU.g)("Scene", "disableDepthRenderer")), (ru = gF.prototype).enableFluidRenderer ?? (ru.enableFluidRenderer = (0, iU.g)("Scene", "enableFluidRenderer")), (Iu = gF.prototype).disableFluidRenderer ?? (Iu.disableFluidRenderer = (0, iU.g)("Scene", "disableFluidRenderer")), (ku = gF.prototype).enableGeometryBufferRenderer ?? (ku.enableGeometryBufferRenderer = (0, iU.g)("Scene", "enableGeometryBufferRenderer")), (Bu = gF.prototype).disableGeometryBufferRenderer ?? (Bu.disableGeometryBufferRenderer = (0, iU.g)("Scene", "disableGeometryBufferRenderer")), (Mu = gF.prototype).enableIblCdfGenerator ?? (Mu.enableIblCdfGenerator = (0, iU.g)("Scene", "enableIblCdfGenerator")), (Xu = gF.prototype).disableIblCdfGenerator ?? (Xu.disableIblCdfGenerator = (0, iU.g)("Scene", "disableIblCdfGenerator")), (Ru = gF.prototype).getOutlineRenderer ?? (Ru.getOutlineRenderer = (0, iU.g)("Scene", "getOutlineRenderer")), (fu = gF.prototype).enablePrePassRenderer ?? (fu.enablePrePassRenderer = (0, iU.g)("Scene", "enablePrePassRenderer")), (lu = gF.prototype).disablePrePassRenderer ?? (lu.disablePrePassRenderer = (0, iU.g)("Scene", "disablePrePassRenderer")), (Ou = gF.prototype).enableSubSurfaceForPrePass ?? (Ou.enableSubSurfaceForPrePass = (0, iU.g)("Scene", "enableSubSurfaceForPrePass")), (Tu = gF.prototype).disableSubSurfaceForPrePass ?? (Tu.disableSubSurfaceForPrePass = (0, iU.g)("Scene", "disableSubSurfaceForPrePass")), (Hu = gF.prototype).pickSprite ?? (Hu.pickSprite = (0, iU.g)("Scene", "pickSprite")), (mu = gF.prototype).pickSpriteWithRay ?? (mu.pickSpriteWithRay = (0, iU.g)("Scene", "pickSpriteWithRay")), (wu = gF.prototype).multiPickSprite ?? (wu.multiPickSprite = (0, iU.g)("Scene", "multiPickSprite")), (Yu = gF.prototype).multiPickSpriteWithRay ?? (Yu.multiPickSpriteWithRay = (0, iU.g)("Scene", "multiPickSpriteWithRay")), (Vu = gF.prototype).setPointerOverSprite ?? (Vu.setPointerOverSprite = (0, iU.g)("Scene", "setPointerOverSprite")), (Du = gF.prototype).getPointerOverSprite ?? (Du.getPointerOverSprite = (0, iU.g)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(gF.prototype, "mainSoundTrack") || Object.defineProperty(gF.prototype, "mainSoundTrack", (0, iU.c)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(gF.prototype, "soundTracks") || Object.defineProperty(gF.prototype, "soundTracks", (0, iU.c)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(gF.prototype, "audioEnabled") || Object.defineProperty(gF.prototype, "audioEnabled", (0, iU.c)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(gF.prototype, "headphone") || Object.defineProperty(gF.prototype, "headphone", (0, iU.c)("Scene", "headphone")), Object.getOwnPropertyDescriptor(gF.prototype, "audioListenerPositionProvider") || Object.defineProperty(gF.prototype, "audioListenerPositionProvider", (0, iU.c)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(gF.prototype, "audioListenerRotationProvider") || Object.defineProperty(gF.prototype, "audioListenerRotationProvider", (0, iU.c)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(gF.prototype, "audioPositioningRefreshRate") || Object.defineProperty(gF.prototype, "audioPositioningRefreshRate", (0, iU.c)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(gF.prototype, "selectionOctree") || Object.defineProperty(gF.prototype, "selectionOctree", (0, iU.c)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(gF.prototype, "debugLayer") || Object.defineProperty(gF.prototype, "debugLayer", (0, iU.c)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(gF.prototype, "gamepadManager") || Object.defineProperty(gF.prototype, "gamepadManager", (0, iU.c)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(gF.prototype, "simplificationQueue") || Object.defineProperty(gF.prototype, "simplificationQueue", (0, iU.c)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(gF.prototype, "onBeforePhysicsObservable") || Object.defineProperty(gF.prototype, "onBeforePhysicsObservable", (0, iU.c)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(gF.prototype, "onAfterPhysicsObservable") || Object.defineProperty(gF.prototype, "onAfterPhysicsObservable", (0, iU.c)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(gF.prototype, "reflectionProbes") || Object.defineProperty(gF.prototype, "reflectionProbes", (0, iU.c)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(gF.prototype, "forceShowBoundingBoxes") || Object.defineProperty(gF.prototype, "forceShowBoundingBoxes", (0, iU.c)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(gF.prototype, "depthPeelingRenderer") || Object.defineProperty(gF.prototype, "depthPeelingRenderer", (0, iU.c)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(gF.prototype, "useOrderIndependentTransparency") || Object.defineProperty(gF.prototype, "useOrderIndependentTransparency", (0, iU.c)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(gF.prototype, "fluidRenderer") || Object.defineProperty(gF.prototype, "fluidRenderer", (0, iU.c)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(gF.prototype, "geometryBufferRenderer") || Object.defineProperty(gF.prototype, "geometryBufferRenderer", (0, iU.c)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(gF.prototype, "iblCdfGenerator") || Object.defineProperty(gF.prototype, "iblCdfGenerator", (0, iU.c)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(gF.prototype, "prePassRenderer") || Object.defineProperty(gF.prototype, "prePassRenderer", (0, iU.c)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(gF.prototype, "subSurfaceConfiguration") || Object.defineProperty(gF.prototype, "subSurfaceConfiguration", (0, iU.c)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(gF.prototype, "spriteManagers") || Object.defineProperty(gF.prototype, "spriteManagers", (0, iU.c)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(gF.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(gF.prototype, "onBeforeSpritesRenderingObservable", (0, iU.c)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(gF.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(gF.prototype, "onAfterSpritesRenderingObservable", (0, iU.c)("Scene", "onAfterSpritesRenderingObservable"))
  },
  43929: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      f: () => aU
    });
    class tU {}
    tU.NAME_EFFECTLAYER = "EffectLayer", tU.NAME_LAYER = "Layer", tU.NAME_LENSFLARESYSTEM = "LensFlareSystem", tU.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", tU.NAME_PARTICLESYSTEM = "ParticleSystem", tU.NAME_GAMEPAD = "Gamepad", tU.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", tU.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", tU.NAME_PREPASSRENDERER = "PrePassRenderer", tU.NAME_DEPTHRENDERER = "DepthRenderer", tU.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", tU.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", tU.NAME_SPRITE = "Sprite", tU.NAME_SUBSURFACE = "SubSurface", tU.NAME_OUTLINERENDERER = "Outline", tU.NAME_PROCEDURALTEXTURE = "ProceduralTexture", tU.NAME_SHADOWGENERATOR = "ShadowGenerator", tU.NAME_OCTREE = "UdU", tU.NAME_PHYSICSENGINE = "PhysicsEngine", tU.NAME_AUDIO = "Audio", tU.NAME_FLUIDRENDERER = "FluidRenderer", tU.NAME_IBLCDFGENERATOR = "iblCDFGenerator", tU.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", tU.STEP_ISREADYFORMESH_EFFECTLAYER = 0, tU.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, tU.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, tU.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, tU.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, tU.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, tU.STEP_BEFORECAMERADRAW_PREPASS = 0, tU.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, tU.STEP_BEFORECAMERADRAW_LAYER = 2, tU.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, tU.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, tU.STEP_BEFORERENDERINGMESH_PREPASS = 0, tU.STEP_BEFORERENDERINGMESH_OUTLINE = 1, tU.STEP_AFTERRENDERINGMESH_PREPASS = 0, tU.STEP_AFTERRENDERINGMESH_OUTLINE = 1, tU.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, tU.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, tU.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, tU.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, tU.STEP_BEFORECLEAR_PREPASS = 1, tU.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, tU.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, tU.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, tU.STEP_AFTERCAMERADRAW_PREPASS = 0, tU.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, tU.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, tU.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, tU.STEP_AFTERCAMERADRAW_LAYER = 4, tU.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, tU.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, tU.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, tU.STEP_AFTERRENDER_AUDIO = 0, tU.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, tU.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, tU.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, tU.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, tU.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, tU.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, tU.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, tU.STEP_POINTERMOVE_SPRITE = 0, tU.STEP_POINTERDOWN_SPRITE = 0, tU.STEP_POINTERUP_SPRITE = 0;
    class aU extends Array {
      constructor(UU) {
        super(...UU)
      }
      static Create() {
        return Object.create(aU.prototype)
      }
      registerStep(UU, uU, FU) {
        let tU, aU = 0;
        for (; aU < this.length; aU++) {
          if (tU = this[aU].index, UU < tU) break
        }
        this.splice(aU, 0, {
          index: UU,
          component: uU,
          action: FU.bind(uU)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  43768: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      g: () => nU,
      j: () => tU,
      l: () => aU,
      n: () => gU
    });

    function tU(UU, uU, FU, tU, aU, gU) {
      function pU(UU) {
        if (void 0 !== UU && "function" !== typeof UU) throw new TypeError("Function expected");
        return UU
      }
      for (var nU, NU = tU.kind, dU = "getter" === NU ? "get" : "setter" === NU ? "set" : "value", AU = !uU && UU ? tU.static ? UU : UU.prototype : null, oU = uU || (AU ? Object.getOwnPropertyDescriptor(AU, tU.name) : {}), WU = !1, KU = FU.length - 1; KU >= 0; KU--) {
        var xU = {};
        for (var LU in tU) xU[LU] = "access" === LU ? {} : tU[LU];
        for (var LU in tU.access) xU.access[LU] = tU.access[LU];
        xU.addInitializer = function(UU) {
          if (WU) throw new TypeError("Cannot add initializers after decoration has completed");
          gU.push(pU(UU || null))
        };
        var eU = (0, FU[KU])("accessor" === NU ? {
          get: oU.get,
          set: oU.set
        } : oU[dU], xU);
        if ("accessor" === NU) {
          if (void 0 === eU) continue;
          if (null === eU || "object" !== typeof eU) throw new TypeError("Object expected");
          (nU = pU(eU.get)) && (oU.get = nU), (nU = pU(eU.set)) && (oU.set = nU), (nU = pU(eU.init)) && aU.unshift(nU)
        } else(nU = pU(eU)) && ("field" === NU ? aU.unshift(nU) : oU[dU] = nU)
      }
      AU && Object.defineProperty(AU, tU.name, oU), WU = !0
    }

    function aU(UU, uU, FU) {
      for (var tU = arguments.length > 2, aU = 0; aU < uU.length; aU++) FU = tU ? uU[aU].call(UU, FU) : uU[aU].call(UU);
      return tU ? FU : void 0
    }

    function gU(UU, uU, FU) {
      return "symbol" === typeof uU && (uU = uU.description ? "[".concat(uU.description, "]") : ""), Object.defineProperty(UU, "name", {
        configurable: !0,
        value: FU ? "".concat(FU, " ", uU) : uU
      })
    }
    Object.create;
    Object.create;

    function pU(UU, uU, FU, tU) {
      if ("a" === FU && !tU) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof uU ? UU !== uU || !tU : !uU.has(UU)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === FU ? tU : "a" === FU ? tU.call(UU) : tU ? tU.value : uU.get(UU)
    }

    function nU(UU, uU, FU, tU, aU) {
      if ("m" === tU) throw new TypeError("Private method is not writable");
      if ("a" === tU && !aU) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof uU ? UU !== uU || !aU : !uU.has(UU)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === tU ? aU.call(UU, FU) : aU ? aU.value = FU : uU.set(UU, FU), FU
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);