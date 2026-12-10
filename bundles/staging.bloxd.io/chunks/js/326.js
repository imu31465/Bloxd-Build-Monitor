export const id = 326;
export const ids = [326];
export const modules = {
  44917: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      e: () => jN,
      g: () => FN,
      i: () => HN
    });
    var tN = eN(44706),
      ON = eN(42991),
      VN = eN(44833),
      uN = eN(44753);
    class KN {
      get pC() {
        return this._isDisposed
      }
      constructor(NN, nN, eN) {
        let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          VN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          KN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          HN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          FN = arguments.length > 7 ? arguments[7] : void 0,
          fN = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, uN.d)(), NN && NN.UW ? this._engine = NN.UW().zB() : this._engine = NN, this._updatable = eN, this._instanced = KN, this._divisor = FN || 1, this._label = fN, nN instanceof tN.c ? (this._data = null, this._buffer = nN) : (this._data = nN, this._buffer = null), this.byteStride = HN ? ON : ON * Float32Array.BYTES_PER_ELEMENT, VN || this.create()
      }
      createVertexBuffer(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          uN = arguments.length > 6 ? arguments[6] : void 0;
        const KN = VN ? nN : nN * Float32Array.BYTES_PER_ELEMENT,
          FN = tN ? VN ? tN : tN * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new HN(this._engine, this, NN, this._updatable, !0, FN, void 0 === ON ? this._instanced : ON, KN, eN, void 0, void 0, !0, this._divisor || uN)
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
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !NN && this._buffer || (NN = NN || this._data, NN && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, NN), this._data = NN) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(NN, this._label), this._data = NN) : this._buffer = this._engine.createVertexBuffer(NN, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
          ON.c.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(NN) {
        this.create(NN)
      }
      updateDirectly(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, NN, tN ? nN : nN * Float32Array.BYTES_PER_ELEMENT, eN ? eN * this.byteStride : void 0), this._data = 0 === nN && void 0 === eN ? NN : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class HN {
      get pC() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(NN) {
        const nN = 0 != NN;
        this._instanceDivisor = NN, nN !== this._instanced && (this._instanced = nN, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const NN = this.getData();
        return NN ? Array.isArray(NN) ? NN.length / (this.byteStride / 4) - this.byteOffset / 4 : (NN.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(NN, nN, eN, tN, ON, uN, rN, dN, LN, BN) {
        let jN, TN = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          hN = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          RN = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          XN = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = NN, "object" === typeof tN && null !== tN ? (jN = tN.updatable ?? !1, ON = tN.postponeInternalCreation, uN = tN.stride, rN = tN.instanced, dN = tN.offset, LN = tN.size, BN = tN.type, TN = tN.normalized ?? !1, hN = tN.useBytes ?? !1, RN = tN.divisor ?? 1, XN = tN.takeBufferOwnership ?? !1, this._label = tN.label) : jN = !!tN, nN instanceof KN ? (this._buffer = nN, this._ownsBuffer = XN) : (this._buffer = new KN(NN, nN, jN, uN, ON, rN, hN, RN, this._label), this._ownsBuffer = !0), this.uniqueId = HN._Counter++, this._kind = eN, void 0 === BN) {
          const NN = this.getData();
          this.type = NN ? fN(NN) : HN.FLOAT
        } else this.type = BN;
        const YN = (0, VN.r)(this.type);
        hN ? (this._size = LN || (uN ? uN / YN : FN(eN)), this.byteStride = uN || this._buffer.byteStride || this._size * YN, this.byteOffset = dN || 0) : (this._size = LN || uN || FN(eN), this.byteStride = uN ? uN * YN : this._buffer.byteStride || this._size * YN, this.byteOffset = (dN || 0) * YN), this.normalized = TN, this._instanced = void 0 !== rN && rN, this._instanceDivisor = rN ? RN : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(NN) {
        switch (NN) {
          case HN.BYTE:
            return 0;
          case HN.UNSIGNED_BYTE:
            return 1;
          case HN.SHORT:
            return 2;
          case HN.UNSIGNED_SHORT:
            return 3;
          case HN.INT:
            return 4;
          case HN.UNSIGNED_INT:
            return 5;
          case HN.FLOAT:
            return 6;
          case HN.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${NN}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (HN._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(NN, nN) {
        const eN = this.getData();
        return eN ? (0, VN.o)(eN, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, NN, nN) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, VN.r)(this.type)
      }
      pVN() {
        return this.byteOffset / (0, VN.r)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, VN.r)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(NN) {
        this._buffer.create(NN), this._alignBuffer()
      }
      update(NN) {
        this._buffer.update(NN), this._alignBuffer()
      }
      updateDirectly(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(NN, nN, void 0, eN), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(NN, nN) {
        (0, VN.k)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, NN, this.normalized, ((NN, eN) => {
          for (let tN = 0; tN < this._size; tN++) nN(NN[tN], eN + tN)
        }))
      }
      _alignBuffer() {}
    }

    function FN(NN) {
      switch (NN) {
        case HN.UVKind:
        case HN.UV2Kind:
        case HN.UV3Kind:
        case HN.UV4Kind:
        case HN.UV5Kind:
        case HN.UV6Kind:
          return 2;
        case HN.NormalKind:
        case HN.PositionKind:
          return 3;
        case HN.ColorKind:
        case HN.ColorInstanceKind:
        case HN.MatricesIndicesKind:
        case HN.MatricesIndicesExtraKind:
        case HN.MatricesWeightsKind:
        case HN.MatricesWeightsExtraKind:
        case HN.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + NN + "'")
      }
    }

    function fN(NN) {
      return NN instanceof Int8Array ? HN.BYTE : NN instanceof Uint8Array ? HN.UNSIGNED_BYTE : NN instanceof Int16Array ? HN.SHORT : NN instanceof Uint16Array ? HN.UNSIGNED_SHORT : NN instanceof Int32Array ? HN.INT : NN instanceof Uint32Array ? HN.UNSIGNED_INT : HN.FLOAT
    }

    function rN(NN) {
      return (0, VN.r)(NN)
    }

    function dN(NN, nN, eN, tN, ON, uN, KN, HN) {
      (0, VN.k)(NN, nN, eN, tN, ON, uN, KN, ((NN, nN) => {
        for (let eN = 0; eN < tN; eN++) HN(NN[eN], nN + eN)
      }))
    }

    function LN(NN, nN, eN, tN, ON, uN, KN, HN) {
      return (0, VN.o)(NN, nN, eN, tN, ON, uN, KN, HN)
    }
    HN._Counter = 0, HN.BYTE = 5120, HN.UNSIGNED_BYTE = 5121, HN.SHORT = 5122, HN.UNSIGNED_SHORT = 5123, HN.INT = 5124, HN.UNSIGNED_INT = 5125, HN.FLOAT = 5126, HN.HALF_FLOAT = 5131, HN.PositionKind = "position", HN.NormalKind = "normal", HN.TangentKind = "tangent", HN.UVKind = "uv", HN.UV2Kind = "uv2", HN.UV3Kind = "uv3", HN.UV4Kind = "uv4", HN.UV5Kind = "uv5", HN.UV6Kind = "uv6", HN.ColorKind = "color", HN.ColorInstanceKind = "instanceColor", HN.MatricesIndicesKind = "matricesIndices", HN.MatricesWeightsKind = "matricesWeights", HN.MatricesIndicesExtraKind = "matricesIndicesExtra", HN.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let BN = !1;

    function jN() {
      BN || (BN = !0, HN.DeduceStride = FN, HN.GetDataType = fN, HN.GetTypeByteLength = rN, HN.ForEach = dN, HN.GetFloatData = LN)
    }
  },
  44706: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = tN._Counter++
      }
    }
    tN._Counter = 0
  },
  44909: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(41256),
      ON = eN(44917);
    class VN {
      constructor() {
        this.hit = !1, this.fL = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || nN && !this.pickedMesh.isVerticesDataPresent(ON.i.NormalKind)) return null;
        let eN, VN = this.pickedMesh.WuN();
        0 === VN?.length && (VN = null);
        const uN = tN.m.AB[0],
          KN = tN.m.AB[1],
          HN = tN.m.AB[2];
        if (nN) {
          const NN = this.pickedMesh.getVerticesData(ON.i.NormalKind);
          let nN = VN ? tN.q.FromArrayToRef(NN, 3 * VN[3 * this.faceId], uN) : uN.RtN(NN[3 * this.faceId * 3], NN[3 * this.faceId * 3 + 1], NN[3 * this.faceId * 3 + 2]),
            FN = VN ? tN.q.FromArrayToRef(NN, 3 * VN[3 * this.faceId + 1], KN) : KN.RtN(NN[3 * (3 * this.faceId + 1)], NN[3 * (3 * this.faceId + 1) + 1], NN[3 * (3 * this.faceId + 1) + 2]),
            fN = VN ? tN.q.FromArrayToRef(NN, 3 * VN[3 * this.faceId + 2], HN) : HN.RtN(NN[3 * (3 * this.faceId + 2)], NN[3 * (3 * this.faceId + 2) + 1], NN[3 * (3 * this.faceId + 2) + 2]);
          nN = nN.scale(this.bu), FN = FN.scale(this.bv), fN = fN.scale(1 - this.bu - this.bv), eN = new tN.q(nN.x + FN.x + fN.x, nN.y + FN.y + fN.y, nN.z + FN.z + fN.z)
        } else {
          const NN = this.pickedMesh.getVerticesData(ON.i.PositionKind),
            nN = VN ? tN.q.FromArrayToRef(NN, 3 * VN[3 * this.faceId], uN) : uN.RtN(NN[3 * this.faceId * 3], NN[3 * this.faceId * 3 + 1], NN[3 * this.faceId * 3 + 2]),
            FN = VN ? tN.q.FromArrayToRef(NN, 3 * VN[3 * this.faceId + 1], KN) : KN.RtN(NN[3 * (3 * this.faceId + 1)], NN[3 * (3 * this.faceId + 1) + 1], NN[3 * (3 * this.faceId + 1) + 2]),
            fN = VN ? tN.q.FromArrayToRef(NN, 3 * VN[3 * this.faceId + 2], HN) : HN.RtN(NN[3 * (3 * this.faceId + 2)], NN[3 * (3 * this.faceId + 2) + 1], NN[3 * (3 * this.faceId + 2) + 2]),
            rN = nN.subtract(FN),
            dN = fN.subtract(FN);
          eN = tN.q.Cross(rN, dN)
        }
        const FN = (NN, nN) => {
          if (-1 !== this.thinInstanceIndex) {
            const eN = NN._thinInstanceDataStorage.matrixData,
              ON = this.thinInstanceIndex << 4;
            if (eN && eN.length > ON) {
              const NN = tN.m.Matrix[0];
              tN.d.FromArrayToRef(eN, ON, NN), tN.q.TransformNormalToRef(nN, NN, nN)
            }
          }
          let eN = NN.getWorldMatrix();
          NN.nonUniformScaling && (tN.m.Matrix[0].bS(eN), eN = tN.m.Matrix[0], eN.setTranslationFromFloats(0, 0, 0), eN.invert(), eN.transposeToRef(tN.m.Matrix[1]), eN = tN.m.Matrix[1]), tN.q.TransformNormalToRef(nN, eN, nN)
        };
        if (NN && FN(this.pickedMesh, eN), this.ray) {
          const nN = tN.m.AB[0].bS(eN);
          NN || FN(this.pickedMesh, nN), tN.q.Dot(nN, this.ray.direction) > 0 && eN.negateInPlace()
        }
        return eN.normalize(), eN
      }
      getTextureCoordinates() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ON.i.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(NN)) return null;
        const nN = this.pickedMesh.WuN();
        if (!nN) return null;
        const eN = this.pickedMesh.getVerticesData(NN);
        if (!eN) return null;
        let VN = tN.p.FromArray(eN, 2 * nN[3 * this.faceId]),
          uN = tN.p.FromArray(eN, 2 * nN[3 * this.faceId + 1]),
          KN = tN.p.FromArray(eN, 2 * nN[3 * this.faceId + 2]);
        return VN = VN.scale(this.bu), uN = uN.scale(this.bv), KN = KN.scale(1 - this.bu - this.bv), new tN.p(VN.x + uN.x + KN.x, VN.y + uN.y + KN.y)
      }
    }
  },
  44753: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(44623);
    let ON = !1;

    function VN() {
      ON || (ON = !0, tN.ThinEngine.prototype.updateDynamicIndexBuffer = function(NN, nN) {
        let eN;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(NN), eN = NN.is32Bits ? nN instanceof Uint32Array ? nN : new Uint32Array(nN) : nN instanceof Uint16Array ? nN : new Uint16Array(nN), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, eN, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, tN.ThinEngine.prototype.updateDynamicVertexBuffer = function(NN, nN, eN, tN) {
        this.bindArrayBuffer(NN), void 0 === eN && (eN = 0);
        const ON = nN.byteLength || nN.length;
        void 0 === tN || tN >= ON && 0 === eN ? nN instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, eN, new Float32Array(nN)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, eN, nN) : nN instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, eN, new Float32Array(nN).subarray(0, tN / 4)) : (nN = ArrayBuffer.isView(nN) ? new Uint8Array(nN.buffer, nN.byteOffset, tN) : new Uint8Array(nN, 0, tN), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, eN, nN)), this._resetVertexBufferBinding()
      })
    }
  },
  44721: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    class tN {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          nN = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = nN, !NN && (NN = nN.createTexture(), !NN)) throw new Error("Unable to create webGL texture");
        this.set(NN)
      }
      setUsage() {}
      set(NN) {
        this._webGLTexture = NN
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(NN) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(NN)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const NN of this._MSAARenderBuffers) this._context.deleteRenderbuffer(NN);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[NN] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  44672: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => RN
    });
    var tN = eN(41280),
      ON = eN(44626),
      VN = eN(41274),
      uN = eN(42991),
      KN = eN(41269),
      HN = eN(44681);
    class FN {
      constructor() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, NN && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(NN) {
        this._zOffset !== NN && (this._zOffset = NN, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(NN) {
        this._zOffsetUnits !== NN && (this._zOffsetUnits = NN, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(NN) {
        this._cullFace !== NN && (this._cullFace = NN, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(NN) {
        this._cull !== NN && (this._cull = NN, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(NN) {
        this._depthFunc !== NN && (this._depthFunc = NN, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(NN) {
        this._depthMask !== NN && (this._depthMask = NN, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(NN) {
        this._depthTest !== NN && (this._depthTest = NN, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(NN) {
        this._frontFace !== NN && (this._frontFace = NN, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(NN) {
        this.isDirty && (this._isCullDirty && (this.cull ? NN.enable(NN.CULL_FACE) : NN.disable(NN.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (NN.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (NN.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? NN.enable(NN.DEPTH_TEST) : NN.disable(NN.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (NN.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (NN.enable(NN.POLYGON_OFFSET_FILL), NN.polygonOffset(this.zOffset, this.zOffsetUnits)) : NN.disable(NN.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (NN.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class fN {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(NN) {
        this._func !== NN && (this._func = NN, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(NN) {
        this._backFunc !== NN && (this._backFunc = NN, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(NN) {
        this._funcRef !== NN && (this._funcRef = NN, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(NN) {
        this._funcMask !== NN && (this._funcMask = NN, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(NN) {
        this._opStencilFail !== NN && (this._opStencilFail = NN, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(NN) {
        this._opDepthFail !== NN && (this._opDepthFail = NN, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(NN) {
        this._opStencilDepthPass !== NN && (this._opStencilDepthPass = NN, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(NN) {
        this._backOpStencilFail !== NN && (this._backOpStencilFail = NN, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(NN) {
        this._backOpDepthFail !== NN && (this._backOpDepthFail = NN, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(NN) {
        this._backOpStencilDepthPass !== NN && (this._backOpStencilDepthPass = NN, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(NN) {
        this._mask !== NN && (this._mask = NN, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(NN) {
        this._enabled !== NN && (this._enabled = NN, this._isStencilTestDirty = !0)
      }
      constructor() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, NN && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(NN) {
        if (!NN) return;
        const nN = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = nN ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = nN ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = nN ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = nN ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = nN ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = nN ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = nN ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = nN ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = nN ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = nN ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = nN ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = nN ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? NN.enable(NN.STENCIL_TEST) : NN.disable(NN.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (NN.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (NN.stencilFuncSeparate(NN.FRONT, this.func, this.funcRef, this.funcMask), NN.stencilFuncSeparate(NN.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (NN.stencilOpSeparate(NN.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), NN.stencilOpSeparate(NN.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class rN {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = rN.ALWAYS, this.opStencilFail = rN.KEEP, this.opDepthFail = rN.KEEP, this.opStencilDepthPass = rN.REPLACE, this.backFunc = rN.ALWAYS, this.backOpStencilFail = rN.KEEP, this.backOpDepthFail = rN.KEEP, this.backOpStencilDepthPass = rN.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(NN) {
        this.func = NN
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(NN) {
        this.backFunc = NN
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(NN) {
        this.funcRef = NN
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(NN) {
        this.funcMask = NN
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(NN) {
        this.opStencilFail = NN
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(NN) {
        this.opDepthFail = NN
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(NN) {
        this.opStencilDepthPass = NN
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(NN) {
        this.backOpStencilFail = NN
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(NN) {
        this.backOpDepthFail = NN
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(NN) {
        this.backOpStencilDepthPass = NN
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(NN) {
        this.mask = NN
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(NN) {
        this.enabled = NN
      }
    }
    rN.ALWAYS = 519, rN.KEEP = 7680, rN.REPLACE = 7681;
    var dN = eN(44686),
      LN = eN(44658),
      BN = eN(44616),
      jN = eN(44648),
      TN = eN(44656);

    function hN(NN, nN) {
      if (nN) {
        const {
          requestAnimationFrame: eN
        } = nN;
        if ("function" === typeof eN) return eN(NN)
      }
      if ((0, jN.i)()) {
        const {
          requestAnimationFrame: eN
        } = nN || window;
        if ("function" === typeof eN) return eN(NN)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(NN);
      return setTimeout(NN, 16)
    }
    class RN {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(NN) {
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
      get PuN() {
        return this._useReverseDepthBuffer
      }
      set PuN(NN) {
        NN !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = NN, this._depthCullingState.depthFunc = NN ? 518 : 515)
      }
      setColorWrite(NN) {
        NN !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = NN)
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
      _getGlobalDefines(NN) {
        if (NN) return this.isNDCHalfZRange ? NN.IS_NDC_HALF_ZRANGE = "" : delete NN.IS_NDC_HALF_ZRANGE, this.PuN ? NN.USE_REVERSE_DEPTHBUFFER = "" : delete NN.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? NN.USE_EXACT_SRGB_CONVERSIONS = "" : delete NN.USE_EXACT_SRGB_CONVERSIONS);
        {
          let NN = "";
          return this.isNDCHalfZRange && (NN += "#define IS_NDC_HALF_ZRANGE"), this.PuN && (NN && (NN += "\n"), NN += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (NN && (NN += "\n"), NN += "#define USE_EXACT_SRGB_CONVERSIONS"), NN
        }
      }
      _rebuildInternalTextures() {
        const NN = this._internalTexturesCache.slice();
        for (const nN of NN) nN._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const NN = this._renderTargetWrapperCache.slice();
        for (const nN of NN) nN.textures?.some((NN => 15 === NN.source)) || nN._rebuild()
      }
      _rebuildEffects() {
        for (const NN in this._compiledEffects) {
          const nN = this._compiledEffects[NN];
          nN._pipelineContext = null, nN._prepareEffect()
        }
        ON.d.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        uN.c.Warn(this.name + " context successfully restored."), this.WB.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(NN) {
        setTimeout((() => {
          this._clearEmptyResources();
          const nN = this._depthCullingState.depthTest,
            eN = this._depthCullingState.depthFunc,
            tN = this._depthCullingState.depthMask,
            ON = this._stencilState.stencilTest;
          NN(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = nN, this._depthCullingState.depthFunc = eN, this._depthCullingState.depthMask = tN, this._stencilState.stencilTest = ON, this._flagContextRestored()
        }), 0)
      }
      get pC() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(NN) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(NN) {}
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
          const NN = new Uint8Array(4),
            nN = [NN, NN, NN, NN, NN, NN];
          this._emptyCubeTexture = this.createRawCubeTexture(nN, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(NN) {
        this._framebufferDimensionsObject = NN
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(NN) {
        if (!NN) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const nN = this._activeRenderLoops.indexOf(NN);
        nN >= 0 && (this._activeRenderLoops.splice(nN, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: NN
            } = this.customAnimationFrameRequester;
            NN && NN(this.customAnimationFrameRequester.Nj), delete this.customAnimationFrameRequester.Nj
          }
        } else if (0 !== this._frameHandler) {
          const NN = this._frameHandler;
          if (this._frameHandler = 0, (0, jN.i)()) {
            const {
              cancelAnimationFrame: nN
            } = this.getHostWindow() || window;
            if ("function" === typeof nN) return nN(NN)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(NN);
          return clearTimeout(NN)
        }
      }
      QG() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      Dr() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(NN) {
        this._maxFPS = NN, void 0 !== NN && (this._minFrameTime = NN <= 0 ? Number.MAX_VALUE : 1e3 / NN)
      }
      _isOverFrameTime(NN) {
        if (!NN || void 0 === this._maxFPS) return !1;
        const nN = NN - this._lastFrameTime;
        return this._lastFrameTime = NN, this._renderAccumulator += nN, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(NN) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(NN)) {
          let NN = !0;
          (this.pC || !this.renderEvenInBackground && this._windowIsBackground) && (NN = !1), NN && (this.QG(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.Dr())
        }
      }
      _renderLoop(NN) {
        this._processFrame(NN), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let NN = 0; NN < this._activeRenderLoops.length; NN++) {
          (0, this._activeRenderLoops[NN])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(NN, nN) {
        return hN(NN, nN)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.Nj = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.Nj) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(NN) {
        -1 === this._activeRenderLoops.indexOf(NN) && (this._activeRenderLoops.push(NN), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(NN) {
        this._depthCullingState.depthTest = NN
      }
      setZOffset(NN) {
        this._depthCullingState.zOffset = this.PuN ? -NN : NN
      }
      getZOffset() {
        const NN = this._depthCullingState.zOffset;
        return this.PuN ? -NN : NN
      }
      setZOffsetUnits(NN) {
        this._depthCullingState.zOffsetUnits = this.PuN ? -NN : NN
      }
      getZOffsetUnits() {
        const NN = this._depthCullingState.zOffsetUnits;
        return this.PuN ? -NN : NN
      }
      getHostWindow() {
        return (0, jN.i)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(NN) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const NN of this.scenes) NN._rebuildTextures();
        for (const NN of this._virtualScenes) NN._rebuildTextures()
      }
      _releaseRenderTargetWrapper(NN) {
        const nN = this._renderTargetWrapperCache.indexOf(NN); - 1 !== nN && this._renderTargetWrapperCache.splice(nN, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(NN, nN, eN) {
        const tN = nN || this.getRenderWidth(),
          ON = eN || this.getRenderHeight(),
          VN = NN.x || 0,
          uN = NN.y || 0;
        this._cachedViewport = NN, this._viewport(VN * tN, uN * ON, tN * NN.width, ON * NN.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(NN) {
        return new Path2D(NN)
      }
      get description() {
        let NN = this.name + this.version;
        return this._caps.parallelShaderCompile && (NN += " - Parallel shader compilation"), NN
      }
      _createTextureBase(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          KN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          HN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          FN = arguments.length > 7 ? arguments[7] : void 0,
          fN = arguments.length > 8 ? arguments[8] : void 0,
          rN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          dN = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          LN = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          jN = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          TN = arguments.length > 13 ? arguments[13] : void 0,
          hN = arguments.length > 14 ? arguments[14] : void 0,
          XN = arguments.length > 15 ? arguments[15] : void 0;
        const YN = "data:" === (NN = NN || "").substring(0, 5),
          gN = "blob:" === NN.substring(0, 5),
          JN = YN && -1 !== NN.indexOf(";base64,"),
          iN = dN || new BN.c(this, 1);
        iN !== dN && (iN.label = NN.substring(0, 60));
        const wN = NN;
        !this._transformTextureUrl || JN || dN || rN || (NN = this._transformTextureUrl(NN)), wN !== NN && (iN._originalUrl = wN);
        const ZN = NN.lastIndexOf(".");
        let bN = jN || (ZN > -1 ? NN.substring(ZN).toLowerCase() : "");
        bN.indexOf("?") > -1 && (bN = bN.split("?")[0]);
        const GN = RN.GetCompatibleTextureLoader(bN, TN);
        tN && tN.addPendingData(iN), iN.url = NN, iN.generateMipMaps = !nN, iN.samplingMode = ON, iN.invertY = eN, iN._useSRGBBuffer = this._getUseSRGBBuffer(!!XN, nN), this._doNotHandleContextLost || (iN._buffer = rN);
        let sN = null;
        KN && !dN && (sN = iN.onLoadedObservable.add(KN)), dN || this._internalTexturesCache.push(iN);
        const cN = (eN, dN) => {
          tN && tN.removePendingData(iN), NN === wN ? (sN && iN.onLoadedObservable.remove(sN), VN.e.UseFallbackTexture && NN !== VN.e.FallbackTexture && this._createTextureBase(VN.e.FallbackTexture, nN, iN.invertY, tN, ON, null, HN, FN, fN, rN, iN), eN = (eN || "Unknown error") + (VN.e.UseFallbackTexture ? " - Fallback texture was used" : ""), iN.onErrorObservable.notifyObservers({
            message: eN,
            exception: dN
          }), HN && HN(eN, dN)) : (uN.c.Warn(`Failed to load ${NN}, falling back to ${wN}`), this._createTextureBase(wN, nN, iN.invertY, tN, ON, KN, HN, FN, fN, rN, iN, LN, jN, TN, hN, XN))
        };
        if (GN) {
          const nN = async NN => {
            (await GN).loadData(NN, iN, ((NN, nN, eN, VN, uN, KN) => {
              KN ? cN("TextureLoader failed to load data") : FN(iN, bN, tN, {
                width: NN,
                height: nN
              }, iN.invertY, !eN, VN, (() => (uN(), !1)), ON)
            }), hN)
          };
          if (rN) {
            const NN = async NN => {
              try {
                await nN(NN)
              } catch (eN) {
                cN("Failed to parse texture data", eN)
              }
            };
            rN instanceof ArrayBuffer ? NN(new Uint8Array(rN)) : ArrayBuffer.isView(rN) ? NN(rN) : HN && HN("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(NN, (async NN => {
            try {
              await nN(new Uint8Array(NN))
            } catch (eN) {
              cN("Failed to parse texture data", eN)
            }
          }), void 0, tN ? tN.offlineProvider : void 0, !0, ((NN, nN) => {
            cN("Unable to load " + (NN && NN.responseURL, nN))
          }))
        } else {
          const eN = NN => {
            gN && !this._doNotHandleContextLost && (iN._buffer = NN), FN(iN, bN, tN, NN, iN.invertY, nN, !1, fN, ON)
          };
          !YN || JN ? rN && ("string" === typeof rN.decoding || rN.close) ? eN(rN) : RN._FileToolsLoadImage(NN || "", eN, cN, tN ? tN.offlineProvider : null, TN, iN.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof rN || rN instanceof ArrayBuffer || ArrayBuffer.isView(rN) || rN instanceof Blob ? RN._FileToolsLoadImage(rN, eN, cN, tN ? tN.offlineProvider : null, TN, iN.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : rN && eN(rN)
        }
        return iN
      }
      _rebuildBuffers() {
        for (const NN of this._uniformBuffers) NN._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, jN.d)() ? document : null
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
        for (const NN in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, NN) && (this._boundTexturesCache[NN] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(NN) {
        this._name = NN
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
      setHardwareScalingLevel(NN) {
        this._hardwareScalingLevel = NN, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(NN) {
        this._doNotHandleContextLost = NN
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(NN, nN, eN) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new FN, this._stencilStateComposer = new fN, this._stencilState = new rN, this._alphaState = new dN.c(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new tN.c, this.onCanvasFocusObservable = new tN.c, this.onNewSceneAddedObservable = new tN.c, this.onResizeObservable = new tN.c, this.onCanvasPointerOutObservable = new tN.c, this.onEffectErrorObservable = new tN.c, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new tN.c, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = NN => this._renderLoop(NN), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new tN.c, this.onAfterShaderCompilationObservable = new tN.c, this.onBeginFrameObservable = new tN.c, this.onEndFrameObservable = new tN.c, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new tN.c, this.WB = new tN.c, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.xW = new tN.c, this.onReleaseEffectsObservable = new tN.c, VN.e.Instances.push(this), this.startTime = HN.b.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, KN.e.SetMatrixPrecision(!!nN.useLargeWorldRendering || !!nN.useHighPrecisionMatrix), (0, jN.h)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), nN.antialias = NN ?? nN.antialias, nN.deterministicLockstep = nN.deterministicLockstep ?? !1, nN.lockstepMaxSteps = nN.lockstepMaxSteps ?? 4, nN.timeStep = nN.timeStep ?? 1 / 60, nN.stencil = nN.stencil ?? !0, this._audioContext = nN.audioEngineOptions?.audioContext ?? null, this._audioDestination = nN.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = nN.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!nN.doNotHandleContextLost, this._isStencilEnable = !!nN.stencil, this.useExactSrgbConversions = nN.useExactSrgbConversions ?? !1, this.canvasTabIndex = nN.canvasTabIndex ?? this.canvasTabIndex;
        const ON = (0, jN.i)() && window.devicePixelRatio || 1,
          uN = nN.limitDeviceRatio || ON;
        eN = eN || nN.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = eN, this._hardwareScalingLevel = eN ? 1 / Math.min(uN, ON) : 1, this._lastDevicePixelRatio = ON, this._creationOptions = nN
      }
      resize() {
        let NN, nN, eN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const NN = (0, jN.i)() && window.devicePixelRatio || 1,
            nN = this._lastDevicePixelRatio / NN;
          this._lastDevicePixelRatio = NN, this._hardwareScalingLevel *= nN
        }
        if ((0, jN.i)() && (0, jN.d)())
          if (this._renderingCanvas) {
            const eN = this._renderingCanvas.getBoundingClientRect?.();
            NN = this._renderingCanvas.clientWidth || eN?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, nN = this._renderingCanvas.clientHeight || eN?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else NN = window.innerWidth, nN = window.innerHeight;
        else NN = this._renderingCanvas ? this._renderingCanvas.width : 100, nN = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(NN / this._hardwareScalingLevel, nN / this._hardwareScalingLevel, eN)
      }
      setSize(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (NN |= 0, nN |= 0, !eN && this._renderingCanvas.width === NN && this._renderingCanvas.height === nN) return !1;
        if (this._renderingCanvas.width = NN, this._renderingCanvas.height = nN, this.scenes) {
          for (let NN = 0; NN < this.scenes.length; NN++) {
            const nN = this.scenes[NN];
            for (let NN = 0; NN < nN.cameras.length; NN++) {
              nN.cameras[NN]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN) {
        throw (0, LN.k)("engine.rawTexture")
      }
      createRawCubeTexture(NN, nN, eN, tN, ON, VN, uN, KN) {
        throw (0, LN.k)("engine.rawTexture")
      }
      createRawTexture3D(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN) {
        throw (0, LN.k)("engine.rawTexture")
      }
      createRawTexture2DArray(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN) {
        throw (0, LN.k)("engine.rawTexture")
      }
      _sharedInit(NN) {
        this._renderingCanvas = NN
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const NN = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== NN.indexOf("Mobile") || -1 !== NN.indexOf("Mac") && (0, jN.d)() && "ontouchend" in document
        }, this._checkForMobile(), (0, jN.i)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(NN) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(NN, !1)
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
      _createImageBitmapFromSource(NN, nN) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(NN, nN) {
        return createImageBitmap(NN, nN)
      }
      resizeImageBitmap(NN, nN, eN) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(NN) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(NN, nN) {
        if ("undefined" === typeof document) return new OffscreenCanvas(NN, nN);
        const eN = document.createElement("canvas");
        return eN.width = NN, eN.height = nN, eN
      }
      createCanvas(NN, nN) {
        return RN._CreateCanvas(NN, nN)
      }
      static _FileToolsLoadImage(NN, nN, eN, tN, ON, VN, uN) {
        if (!TN.c.loadImage) throw (0, LN.k)("FileTools");
        return TN.c.loadImage(NN, nN, eN, tN, ON, VN, uN)
      }
      _loadFile(NN, nN, eN, tN, ON, VN) {
        const uN = (0, TN.o)(NN, nN, eN, tN, ON, VN);
        return this._activeRequests.push(uN), uN.onCompleteObservable.add((() => {
          const NN = this._activeRequests.indexOf(uN); - 1 !== NN && this._activeRequests.splice(NN, 1)
        })), uN
      }
      static _FileToolsLoadFile(NN, nN, eN, tN, ON, VN) {
        if (TN.c.loadFile) return TN.c.loadFile(NN, nN, eN, tN, ON, VN);
        throw (0, LN.k)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), ON.d.ResetCache();
        for (const nN of this._activeRequests) nN.abort();
        this._boundRenderFunction = null, this.xW.notifyObservers(this), this.xW.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, jN.i)() && window.removeEventListener("resize", this._checkForMobile);
        const NN = VN.e.Instances.indexOf(this);
        NN >= 0 && VN.e.Instances.splice(NN, 1), VN.e.Instances.length || (VN.e.OnEnginesDisposedObservable.notifyObservers(this), VN.e.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(NN) {
        throw (0, LN.k)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(NN, nN) {
        for (let eN = 0; eN < VN.e.Instances.length; eN++) {
          const tN = VN.e.Instances[eN];
          for (let eN = 0; eN < tN.scenes.length; eN++) tN.scenes[eN].markAllMaterialsAsDirty(NN, nN)
        }
      }
      static GetCompatibleTextureLoader(NN, nN) {
        return null
      }
    }
    RN._RenderPassIdCounter = 0, RN._RescalePostProcessFactory = null, RN.CollisionsEpsilon = .001, RN.QueueNewFrame = hN
  },
  44633: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    class tN {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tN.ShadersRepository : tN.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tN.ShadersStore : tN.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tN.IncludesShadersStore : tN.IncludesShadersStoreWGSL
      }
    }
    tN.ShadersRepository = "src/Shaders/", tN.ShadersStore = {}, tN.IncludesShadersStore = {}, tN.ShadersRepositoryWGSL = "src/ShadersWGSL/", tN.ShadersStoreWGSL = {}, tN.IncludesShadersStoreWGSL = {}
  },
  44652: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => dN,
      g: () => XN,
      h: () => BN,
      i: () => LN,
      l: () => jN,
      n: () => RN,
      p: () => rN,
      q: () => FN,
      t: () => fN,
      x: () => HN,
      A: () => KN
    });
    class tN {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(NN) {
        NN && this.program && NN(this.program)
      }
      setEngine(NN) {
        this.engine = NN
      }
      _fillEffectInformation(NN, nN, eN, tN, ON, VN, uN, KN) {
        const HN = this.engine;
        if (HN.supportsUniformBuffers)
          for (const fN in nN) NN.bindUniformBlock(fN, nN[fN]);
        let FN;
        for (this.engine.getUniforms(this, eN).forEach(((NN, nN) => {
            tN[eN[nN]] = NN
          })), this._uniforms = tN, FN = 0; FN < ON.length; FN++) {
          null == NN.getUniform(ON[FN]) && (ON.splice(FN, 1), FN--)
        }
        ON.forEach(((NN, nN) => {
          VN[NN] = nN
        }));
        for (const fN of HN.getAttributes(this, uN)) KN.push(fN)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(NN, nN) {
        const eN = this._valueCache[NN],
          tN = nN.updateFlag;
        if (void 0 !== eN && eN === tN) return !1;
        const ON = nN.muN();
        let VN = this._matrixValueCache[NN];
        if (void 0 !== eN && null !== eN && void 0 !== VN) {
          let nN = !0;
          for (let NN = 15; NN >= 0; NN--)
            if (VN[NN] !== ON[NN]) {
              nN = !1;
              break
            } if (nN) return this._valueCache[NN] = tN, !1
        }
        return void 0 === VN && (VN = this._matrixValueCache[NN] = new Float32Array(16)), VN.set(ON), this._valueCache[NN] = tN, !0
      }
      _cacheFloat2(NN, nN, eN) {
        let tN = this._valueCache[NN];
        if (!tN || 2 !== tN.length) return tN = [nN, eN], this._valueCache[NN] = tN, !0;
        let ON = !1;
        return tN[0] !== nN && (tN[0] = nN, ON = !0), tN[1] !== eN && (tN[1] = eN, ON = !0), ON
      }
      _cacheFloat3(NN, nN, eN, tN) {
        let ON = this._valueCache[NN];
        if (!ON || 3 !== ON.length) return ON = [nN, eN, tN], this._valueCache[NN] = ON, !0;
        let VN = !1;
        return ON[0] !== nN && (ON[0] = nN, VN = !0), ON[1] !== eN && (ON[1] = eN, VN = !0), ON[2] !== tN && (ON[2] = tN, VN = !0), VN
      }
      _cacheFloat4(NN, nN, eN, tN, ON) {
        let VN = this._valueCache[NN];
        if (!VN || 4 !== VN.length) return VN = [nN, eN, tN, ON], this._valueCache[NN] = VN, !0;
        let uN = !1;
        return VN[0] !== nN && (VN[0] = nN, uN = !0), VN[1] !== eN && (VN[1] = eN, uN = !0), VN[2] !== tN && (VN[2] = tN, uN = !0), VN[3] !== ON && (VN[3] = ON, uN = !0), uN
      }
      setInt(NN, nN) {
        const eN = this._valueCache[NN];
        void 0 !== eN && eN === nN || this.engine.setInt(this._uniforms[NN], nN) && (this._valueCache[NN] = nN)
      }
      setInt2(NN, nN, eN) {
        this._cacheFloat2(NN, nN, eN) && (this.engine.setInt2(this._uniforms[NN], nN, eN) || (this._valueCache[NN] = null))
      }
      setInt3(NN, nN, eN, tN) {
        this._cacheFloat3(NN, nN, eN, tN) && (this.engine.setInt3(this._uniforms[NN], nN, eN, tN) || (this._valueCache[NN] = null))
      }
      setInt4(NN, nN, eN, tN, ON) {
        this._cacheFloat4(NN, nN, eN, tN, ON) && (this.engine.setInt4(this._uniforms[NN], nN, eN, tN, ON) || (this._valueCache[NN] = null))
      }
      setIntArray(NN, nN) {
        this._valueCache[NN] = null, this.engine.setIntArray(this._uniforms[NN], nN)
      }
      setIntArray2(NN, nN) {
        this._valueCache[NN] = null, this.engine.setIntArray2(this._uniforms[NN], nN)
      }
      setIntArray3(NN, nN) {
        this._valueCache[NN] = null, this.engine.setIntArray3(this._uniforms[NN], nN)
      }
      setIntArray4(NN, nN) {
        this._valueCache[NN] = null, this.engine.setIntArray4(this._uniforms[NN], nN)
      }
      setUInt(NN, nN) {
        const eN = this._valueCache[NN];
        void 0 !== eN && eN === nN || this.engine.setUInt(this._uniforms[NN], nN) && (this._valueCache[NN] = nN)
      }
      setUInt2(NN, nN, eN) {
        this._cacheFloat2(NN, nN, eN) && (this.engine.setUInt2(this._uniforms[NN], nN, eN) || (this._valueCache[NN] = null))
      }
      setUInt3(NN, nN, eN, tN) {
        this._cacheFloat3(NN, nN, eN, tN) && (this.engine.setUInt3(this._uniforms[NN], nN, eN, tN) || (this._valueCache[NN] = null))
      }
      setUInt4(NN, nN, eN, tN, ON) {
        this._cacheFloat4(NN, nN, eN, tN, ON) && (this.engine.setUInt4(this._uniforms[NN], nN, eN, tN, ON) || (this._valueCache[NN] = null))
      }
      setUIntArray(NN, nN) {
        this._valueCache[NN] = null, this.engine.setUIntArray(this._uniforms[NN], nN)
      }
      setUIntArray2(NN, nN) {
        this._valueCache[NN] = null, this.engine.setUIntArray2(this._uniforms[NN], nN)
      }
      setUIntArray3(NN, nN) {
        this._valueCache[NN] = null, this.engine.setUIntArray3(this._uniforms[NN], nN)
      }
      setUIntArray4(NN, nN) {
        this._valueCache[NN] = null, this.engine.setUIntArray4(this._uniforms[NN], nN)
      }
      setArray(NN, nN) {
        this._valueCache[NN] = null, this.engine.setArray(this._uniforms[NN], nN)
      }
      setArray2(NN, nN) {
        this._valueCache[NN] = null, this.engine.setArray2(this._uniforms[NN], nN)
      }
      setArray3(NN, nN) {
        this._valueCache[NN] = null, this.engine.setArray3(this._uniforms[NN], nN)
      }
      setArray4(NN, nN) {
        this._valueCache[NN] = null, this.engine.setArray4(this._uniforms[NN], nN)
      }
      setMatrices(NN, nN) {
        nN && (this._valueCache[NN] = null, this.engine.setMatrices(this._uniforms[NN], nN))
      }
      setMatrix(NN, nN) {
        this._cacheMatrix(NN, nN) && (this.engine.setMatrices(this._uniforms[NN], nN.muN()) || (this._valueCache[NN] = null))
      }
      setMatrix3x3(NN, nN) {
        this._valueCache[NN] = null, this.engine.setMatrix3x3(this._uniforms[NN], nN)
      }
      setMatrix2x2(NN, nN) {
        this._valueCache[NN] = null, this.engine.setMatrix2x2(this._uniforms[NN], nN)
      }
      setFloat(NN, nN) {
        const eN = this._valueCache[NN];
        void 0 !== eN && eN === nN || this.engine.setFloat(this._uniforms[NN], nN) && (this._valueCache[NN] = nN)
      }
      setVector2(NN, nN) {
        this._cacheFloat2(NN, nN.x, nN.y) && (this.engine.setFloat2(this._uniforms[NN], nN.x, nN.y) || (this._valueCache[NN] = null))
      }
      setFloat2(NN, nN, eN) {
        this._cacheFloat2(NN, nN, eN) && (this.engine.setFloat2(this._uniforms[NN], nN, eN) || (this._valueCache[NN] = null))
      }
      setVector3(NN, nN) {
        this._cacheFloat3(NN, nN.x, nN.y, nN.z) && (this.engine.setFloat3(this._uniforms[NN], nN.x, nN.y, nN.z) || (this._valueCache[NN] = null))
      }
      setFloat3(NN, nN, eN, tN) {
        this._cacheFloat3(NN, nN, eN, tN) && (this.engine.setFloat3(this._uniforms[NN], nN, eN, tN) || (this._valueCache[NN] = null))
      }
      setVector4(NN, nN) {
        this._cacheFloat4(NN, nN.x, nN.y, nN.z, nN.w) && (this.engine.setFloat4(this._uniforms[NN], nN.x, nN.y, nN.z, nN.w) || (this._valueCache[NN] = null))
      }
      setQuaternion(NN, nN) {
        this._cacheFloat4(NN, nN.x, nN.y, nN.z, nN.w) && (this.engine.setFloat4(this._uniforms[NN], nN.x, nN.y, nN.z, nN.w) || (this._valueCache[NN] = null))
      }
      setFloat4(NN, nN, eN, tN, ON) {
        this._cacheFloat4(NN, nN, eN, tN, ON) && (this.engine.setFloat4(this._uniforms[NN], nN, eN, tN, ON) || (this._valueCache[NN] = null))
      }
      setColor3(NN, nN) {
        this._cacheFloat3(NN, nN.r, nN.g, nN.b) && (this.engine.setFloat3(this._uniforms[NN], nN.r, nN.g, nN.b) || (this._valueCache[NN] = null))
      }
      setColor4(NN, nN, eN) {
        this._cacheFloat4(NN, nN.r, nN.g, nN.b, eN) && (this.engine.setFloat4(this._uniforms[NN], nN.r, nN.g, nN.b, eN) || (this._valueCache[NN] = null))
      }
      setDirectColor4(NN, nN) {
        this._cacheFloat4(NN, nN.r, nN.g, nN.b, nN.a) && (this.engine.setFloat4(this._uniforms[NN], nN.r, nN.g, nN.b, nN.a) || (this._valueCache[NN] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var ON = eN(44656);
    const VN = new WeakMap,
      uN = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function KN(NN) {
      let nN = VN.get(NN);
      if (!nN) {
        if (!NN) return uN;
        nN = {
          _webGLVersion: NN.TEXTURE_BINDING_3D ? 2 : 1,
          _context: NN,
          parallelShaderCompile: NN.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, VN.set(NN, nN)
      }
      return nN
    }

    function HN(NN) {
      VN.delete(NN)
    }

    function FN(NN, nN, eN, tN, ON, VN) {
      const uN = KN(tN);
      VN || (VN = uN._createShaderProgramInjection ?? dN);
      return VN(NN, hN(nN, "vertex", tN, uN._contextWasLost), hN(eN, "fragment", tN, uN._contextWasLost), tN, ON, uN.validateShaderPrograms)
    }

    function fN(NN, nN, eN, tN, ON) {
      let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        uN = arguments.length > 6 ? arguments[6] : void 0;
      const HN = KN(ON);
      uN || (uN = HN._createShaderProgramInjection ?? dN);
      const FN = HN._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return uN(NN, TN(nN, "vertex", tN, FN, ON, HN._contextWasLost), TN(eN, "fragment", tN, FN, ON, HN._contextWasLost), ON, VN, HN.validateShaderPrograms)
    }

    function rN(NN, nN) {
      const eN = new tN,
        ON = KN(NN);
      return ON.parallelShaderCompile && !ON.disableParallelShaderCompile && (eN.isParallelCompiled = !0), eN.context = ON._context, eN
    }

    function dN(NN, nN, eN, tN) {
      let ON = arguments.length > 5 ? arguments[5] : void 0;
      const VN = tN.createProgram();
      if (NN.program = VN, !VN) throw new Error("Unable to create program");
      return tN.attachShader(VN, nN), tN.attachShader(VN, eN), tN.linkProgram(VN), NN.context = tN, NN.vertexShader = nN, NN.fragmentShader = eN, NN.isParallelCompiled || BN(NN, tN, ON), VN
    }

    function LN(NN, nN, eN) {
      const tN = NN;
      if (tN._isDisposed) return !1;
      const ON = KN(nN);
      return !!(ON && ON.parallelShaderCompile && ON.parallelShaderCompile.COMPLETION_STATUS_KHR && tN.program && nN.getProgramParameter(tN.program, ON.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (BN(tN, nN, eN), !0)
    }

    function BN(NN, nN, eN) {
      const tN = NN.context,
        ON = NN.vertexShader,
        VN = NN.fragmentShader,
        uN = NN.program;
      if (!tN.getProgramParameter(uN, tN.LINK_STATUS)) {
        if (!nN.getShaderParameter(ON, nN.COMPILE_STATUS)) {
          const eN = nN.getShaderInfoLog(ON);
          if (eN) throw NN.vertexCompilationError = eN, new Error("VERTEX SHADER " + eN)
        }
        if (!nN.getShaderParameter(VN, nN.COMPILE_STATUS)) {
          const eN = nN.getShaderInfoLog(VN);
          if (eN) throw NN.fragmentCompilationError = eN, new Error("FRAGMENT SHADER " + eN)
        }
        const eN = tN.getProgramInfoLog(uN);
        if (eN) throw NN.programLinkError = eN, new Error(eN)
      }
      if (eN) {
        tN.validateProgram(uN);
        if (!tN.getProgramParameter(uN, tN.VALIDATE_STATUS)) {
          const nN = tN.getProgramInfoLog(uN);
          if (nN) throw NN.programValidationError = nN, new Error(nN)
        }
      }
      tN.deleteShader(ON), tN.deleteShader(VN), NN.vertexShader = void 0, NN.fragmentShader = void 0, NN.onCompiled && (NN.onCompiled(), NN.onCompiled = void 0)
    }

    function jN(NN, nN, eN, tN, ON, VN, uN, HN, rN) {
      let dN = arguments.length > 10 ? arguments[10] : void 0,
        LN = arguments.length > 11 ? arguments[11] : void 0,
        BN = arguments.length > 12 ? arguments[12] : void 0;
      const jN = KN(NN.context);
      LN || (LN = jN.createRawShaderProgramInjection ?? FN), BN || (BN = jN.createShaderProgramInjection ?? fN);
      const TN = NN;
      TN.program = tN ? LN(TN, nN, eN, TN.context, rN) : BN(TN, nN, eN, HN, TN.context, rN), TN.program.__SPECTOR_rebuildProgram = uN, dN()
    }

    function TN(NN, nN, eN, tN, VN, uN) {
      return hN((0, ON.g)(NN, eN, tN), nN, VN, uN)
    }

    function hN(NN, nN, eN, tN) {
      const ON = eN.createShader("vertex" === nN ? eN.VERTEX_SHADER : eN.FRAGMENT_SHADER);
      if (!ON) {
        let NN, ON = eN.NO_ERROR;
        for (;
          (NN = eN.getError()) !== eN.NO_ERROR;) ON = NN;
        throw new Error(`Something went wrong while creating a gl ${nN} shader object. gl error=${ON}, gl isContextLost=${eN.isContextLost()}, _contextWasLost=${tN}`)
      }
      return eN.shaderSource(ON, NN), eN.compileShader(ON), ON
    }

    function RN(NN, nN) {
      nN.useProgram(NN)
    }

    function XN(NN, nN) {
      const eN = NN;
      if (!eN.isParallelCompiled) return void nN(NN);
      const tN = eN.onCompiled;
      eN.onCompiled = () => {
        tN?.(), nN(NN)
      }
    }
  },
  44623: (NN, nN, eN) => {
    eN.d(nN, {
      ThinEngine: () => gN
    });
    var tN = eN(44626),
      ON = eN(44652),
      VN = eN(44672),
      uN = eN(44689),
      KN = eN(42991),
      HN = eN(44648);
    class FN {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(NN, nN, eN, tN, ON) {
        if (ON.drawBuffersExtensionDisabled) {
          const nN = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          NN = NN.replace(nN, "")
        }
        return NN
      }
    }
    const fN = /(flat\s)?\s*varying\s*.*/;
    class rN {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(NN) {
        return NN.replace("attribute", "in")
      }
      varyingCheck(NN, nN) {
        return fN.test(NN)
      }
      varyingProcessor(NN, nN) {
        return NN.replace("varying", nN ? "in" : "out")
      }
      postProcessor(NN, nN, eN) {
        const tN = -1 !== NN.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (NN = (NN = NN.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), eN) {
          const eN = -1 !== NN.search(/layout *\(location *= *0\) *out/g),
            ON = -1 !== nN.indexOf("#define DUAL_SOURCE_BLENDING"),
            VN = ON ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          ON && (NN = "#extension GL_EXT_blend_func_extended : require\n" + NN), NN = (NN = (NN = (NN = (NN = (NN = (NN = NN.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (tN || eN ? "" : VN) + "void main(")
        } else {
          nN.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (NN = "invariant gl_Position;\n" + NN);
          if (-1 !== nN.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + NN
        }
        return NN
      }
    }
    var dN = eN(44697),
      LN = eN(44715),
      BN = eN(44721),
      jN = eN(44616),
      TN = eN(44656),
      hN = eN(44641),
      RN = eN(44724),
      XN = eN(44686);
    class YN {}
    class gN extends VN.d {
      get name() {
        return this._name
      }
      set name(NN) {
        this._name = NN
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return tN.d.ShadersRepository
      }
      static set ShadersRepository(NN) {
        tN.d.ShadersRepository = NN
      }
      get supportsUniformBuffers() {
        return this.Zj > 1 && !this.disableUniformBuffers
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
      constructor(NN, nN, eN, tN) {
        if (eN = eN || {}, super(nN ?? eN.antialias, eN, tN), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !NN) return;
        let VN;
        if (NN.getContext) {
          if (VN = NN, void 0 === eN.preserveDrawingBuffer && (eN.preserveDrawingBuffer = !1), void 0 === eN.xrCompatible && (eN.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const NN = navigator.userAgent;
            for (const nN of gN.ExceptionList) {
              const tN = nN.key,
                ON = nN.targets;
              if (new RegExp(tN).test(NN)) {
                if (nN.capture && nN.captureConstraint) {
                  const eN = nN.capture,
                    tN = nN.captureConstraint,
                    ON = new RegExp(eN).exec(NN);
                  if (ON && ON.length > 0) {
                    if (parseInt(ON[ON.length - 1]) >= tN) continue
                  }
                }
                for (const NN of ON) switch (NN) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    eN.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, ON.x)(this._gl)
            } : (this._onContextLost = NN => {
              NN.preventDefault(), this._contextWasLost = !0, (0, ON.x)(this._gl), KN.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, VN.addEventListener("webglcontextrestored", this._onContextRestored, !1), eN.powerPreference = eN.powerPreference || "high-performance"), VN.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (eN.xrCompatible = !1), !eN.disableWebGL2Support) try {
            this._gl = VN.getContext("webgl2", eN) || VN.getContext("experimental-webgl2", eN), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (fN) {}
          if (!this._gl) {
            if (!VN) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = VN.getContext("webgl", eN) || VN.getContext("experimental-webgl", eN)
            } catch (fN) {
              throw new Error("WebGL not supported", {
                cause: fN
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = NN, VN = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const nN = this._gl.getContextAttributes();
          nN && (eN.stencil = nN.stencil)
        }
        this._sharedInit(VN), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== eN.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = eN.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let ON = 0; ON < this._caps.maxVertexAttribs; ON++) this._currentBufferPointers[ON] = new YN;
        this._shaderProcessor = this.Zj > 1 ? new rN : new FN;
        const uN = `Babylon.js v${gN.Version}`;
        KN.c.Log(uN + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", uN);
        const HN = (0, ON.A)(this._gl);
        HN.validateShaderPrograms = this.validateShaderPrograms, HN.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(NN) {
        return null
      }
      areAllEffectsReady() {
        for (const NN in this._compiledEffects) {
          if (!this._compiledEffects[NN].isReady()) return !1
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
        const NN = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != NN && (this._glRenderer = this._gl.getParameter(NN.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(NN.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const nN = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!nN, this._alphaState = new XN.c(this._caps.blendParametersPerTarget), nN && (this._gl.blendEquationSeparateIndexed = nN.blendEquationSeparateiOES.bind(nN), this._gl.blendEquationIndexed = nN.blendEquationiOES.bind(nN), this._gl.blendFuncSeparateIndexed = nN.blendFuncSeparateiOES.bind(nN), this._gl.blendFuncIndexed = nN.blendFunciOES.bind(nN), this._gl.colorMaskIndexed = nN.colorMaskiOES.bind(nN), this._gl.disableIndexed = nN.disableiOES.bind(nN), this._gl.enableIndexed = nN.enableiOES.bind(nN)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const NN = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== NN) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = NN.drawBuffersWEBGL.bind(NN), this._caps.maxDrawBuffers = this._gl.getParameter(NN.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let nN = 0; nN < 16; nN++) this._gl["COLOR_ATTACHMENT" + nN + "_WEBGL"] = NN["COLOR_ATTACHMENT" + nN + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const NN = this._gl.getExtension("WEBGL_depth_texture");
          null != NN && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = NN.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const NN = this._gl.getExtension("OES_vertex_array_object");
          null != NN && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = NN.createVertexArrayOES.bind(NN), this._gl.bindVertexArray = NN.bindVertexArrayOES.bind(NN), this._gl.deleteVertexArray = NN.deleteVertexArrayOES.bind(NN))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const NN = this._gl.getExtension("ANGLE_instanced_arrays");
          null != NN ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = NN.drawArraysInstancedANGLE.bind(NN), this._gl.drawElementsInstanced = NN.drawElementsInstancedANGLE.bind(NN), this._gl.vertexAttribDivisor = NN.vertexAttribDivisorANGLE.bind(NN)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const NN = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            nN = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (NN && nN && (this._caps.highPrecisionShaderSupported = 0 !== NN.precision && 0 !== nN.precision, this._caps.shaderFloatPrecision = Math.min(NN.precision, nN.precision)), !this._shouldUseHighPrecisionShader) {
            const NN = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              nN = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            NN && nN && (this._caps.shaderFloatPrecision = Math.min(NN.precision, nN.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const NN = this._gl.getExtension("EXT_blend_minmax");
          null != NN && (this._caps.blendMinMax = !0, this._gl.MAX = NN.MAX_EXT, this._gl.MIN = NN.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const NN = this._gl.getExtension("EXT_sRGB");
            null != NN && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: NN.SRGB_EXT,
              SRGB8: NN.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: NN.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const NN = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== NN && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && NN)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let eN = 0; eN < this._maxSimultaneousTextures; eN++) this._nextFreeTextureSlots.push(eN);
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
      get Zj() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const NN = this._workingCanvas.getContext("2d");
        NN && (this._workingContext = NN)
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
        const NN = this.getGlInfo();
        return NN && NN.renderer ? NN.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const VN = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = VN;
        let uN = 0;
        if (nN && NN) {
          let nN = !0;
          if (this._currentRenderTarget) {
            const eN = this._currentRenderTarget.texture?.format;
            if (void 0 !== eN && (0, RN.d)(eN)) {
              const eN = this._currentRenderTarget.texture?.type;
              void 0 !== eN && (0, RN.h)(eN) ? (gN._TempClearColorUint32[0] = 255 * NN.r, gN._TempClearColorUint32[1] = 255 * NN.g, gN._TempClearColorUint32[2] = 255 * NN.b, gN._TempClearColorUint32[3] = 255 * NN.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, gN._TempClearColorUint32), nN = !1) : (gN._TempClearColorInt32[0] = 255 * NN.r, gN._TempClearColorInt32[1] = 255 * NN.g, gN._TempClearColorInt32[2] = 255 * NN.b, gN._TempClearColorInt32[3] = 255 * NN.a, this._gl.clearBufferiv(this._gl.COLOR, 0, gN._TempClearColorInt32), nN = !1)
            }
          }
          nN && (this._gl.clearColor(NN.r, NN.g, NN.b, void 0 !== NN.a ? NN.a : 1), uN |= this._gl.COLOR_BUFFER_BIT)
        }
        eN && (this.PuN ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), uN |= this._gl.DEPTH_BUFFER_BIT), tN && (this._gl.clearStencil(ON), uN |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(uN)
      }
      _clearColorAttachment(NN, nN, eN, tN) {
        if ((0, RN.d)(eN)) {
          const eN = (0, RN.h)(tN),
            ON = eN ? gN._TempClearColorUint32 : gN._TempClearColorInt32;
          return ON[0] = nN.r, ON[1] = nN.g, ON[2] = nN.b, ON[3] = nN.a, void(eN ? this._gl.clearBufferuiv(this._gl.COLOR, NN, ON) : this._gl.clearBufferiv(this._gl.COLOR, NN, ON))
        }
        gN._TempClearColorFloat32[0] = nN.r, gN._TempClearColorFloat32[1] = nN.g, gN._TempClearColorFloat32[2] = nN.b, gN._TempClearColorFloat32[3] = nN.a, this._gl.clearBufferfv(this._gl.COLOR, NN, gN._TempClearColorFloat32)
      }
      _viewport(NN, nN, eN, tN) {
        NN === this._viewportCached.x && nN === this._viewportCached.y && eN === this._viewportCached.z && tN === this._viewportCached.w || (this._viewportCached.x = NN, this._viewportCached.y = nN, this._viewportCached.z = eN, this._viewportCached.w = tN, this._gl.viewport(NN, nN, eN, tN))
      }
      Dr() {
        super.Dr(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = arguments.length > 3 ? arguments[3] : void 0,
          ON = arguments.length > 4 ? arguments[4] : void 0,
          VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          uN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const HN = NN;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = NN, this._integerMRTAttachmentsMask = !NN.isMulti && NN.texture && (0, RN.d)(NN.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(HN._framebuffer);
        const FN = this._gl;
        NN.isMulti || (NN.is2DArray || NN.is3D ? (FN.framebufferTextureLayer(FN.FRAMEBUFFER, FN.COLOR_ATTACHMENT0, NN.texture._hardwareTexture?.underlyingResource, VN, uN), HN._currentLOD = VN) : NN.isCube ? FN.framebufferTexture2D(FN.FRAMEBUFFER, FN.COLOR_ATTACHMENT0, FN.TEXTURE_CUBE_MAP_POSITIVE_X + nN, NN.texture._hardwareTexture?.underlyingResource, VN) : HN._currentLOD !== VN && (FN.framebufferTexture2D(FN.FRAMEBUFFER, FN.COLOR_ATTACHMENT0, FN.TEXTURE_2D, NN.texture._hardwareTexture?.underlyingResource, VN), HN._currentLOD = VN));
        const fN = NN._depthStencilTexture;
        if (fN) {
          NN.is3D && (NN.texture.width === fN.width && NN.texture.height === fN.height && NN.texture.depth === fN.depth || KN.c.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const eN = NN._depthStencilTextureWithStencil ? FN.DEPTH_STENCIL_ATTACHMENT : FN.DEPTH_ATTACHMENT;
          NN.is2DArray || NN.is3D ? FN.framebufferTextureLayer(FN.FRAMEBUFFER, eN, fN._hardwareTexture?.underlyingResource, VN, uN) : NN.isCube ? FN.framebufferTexture2D(FN.FRAMEBUFFER, eN, FN.TEXTURE_CUBE_MAP_POSITIVE_X + nN, fN._hardwareTexture?.underlyingResource, VN) : FN.framebufferTexture2D(FN.FRAMEBUFFER, eN, FN.TEXTURE_2D, fN._hardwareTexture?.underlyingResource, VN)
        }
        HN._MSAAFramebuffer && this._bindUnboundFramebuffer(HN._MSAAFramebuffer), this._cachedViewport && !ON ? this.setViewport(this._cachedViewport, eN, tN) : (eN || (eN = NN.width, VN && (eN /= Math.pow(2, VN))), tN || (tN = NN.height, VN && (tN /= Math.pow(2, VN))), this._viewport(0, 0, eN, tN)), this.wipeCaches()
      }
      setStateCullFaceType(NN, nN) {
        const eN = this.cullBackFaces ?? NN ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== eN || nN) && (this._depthCullingState.cullFace = eN)
      }
      setState(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ON = arguments.length > 4 ? arguments[4] : void 0,
          VN = arguments.length > 5 ? arguments[5] : void 0,
          uN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== NN || eN) && (this._depthCullingState.cull = NN), this.setStateCullFaceType(ON, eN), this.setZOffset(nN), this.setZOffsetUnits(uN);
        const KN = tN ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== KN || eN) && (this._depthCullingState.frontFace = KN), this._stencilStateComposer.stencilMaterial = VN
      }
      _resolveAndGenerateMipMapsFramebuffer(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        NN.disableAutomaticMSAAResolve || (NN.isMulti ? this.resolveMultiFramebuffer(NN) : this.resolveFramebuffer(NN)), nN || (NN.isMulti ? this.generateMipMapsMultiFramebuffer(NN) : this.generateMipMapsFramebuffer(NN))
      }
      _bindUnboundFramebuffer(NN) {
        this._currentFramebuffer !== NN && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, NN), this._currentFramebuffer = NN)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(NN) {
        const nN = this._getTextureTarget(NN);
        this._bindTextureDirectly(nN, NN, !0), this._gl.generateMipmap(nN), this._bindTextureDirectly(nN, null)
      }
      unBindFramebuffer(NN, nN, eN) {
        const tN = NN;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(NN, nN), eN && (tN._MSAAFramebuffer && this._bindUnboundFramebuffer(tN._framebuffer), eN()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(NN) {
        NN.isMulti || !NN.texture?.generateMipMaps || NN.isCube || this.generateMipmaps(NN.texture)
      }
      resolveFramebuffer(NN) {
        const nN = NN,
          eN = this._gl;
        if (!nN._MSAAFramebuffer || nN.isMulti) return;
        let tN = nN.resolveMSAAColors ? eN.COLOR_BUFFER_BIT : 0;
        tN |= nN._generateDepthBuffer && nN.resolveMSAADepth ? eN.DEPTH_BUFFER_BIT : 0, tN |= nN._generateStencilBuffer && nN.resolveMSAAStencil ? eN.STENCIL_BUFFER_BIT : 0, eN.bindFramebuffer(eN.READ_FRAMEBUFFER, nN._MSAAFramebuffer), eN.bindFramebuffer(eN.DRAW_FRAMEBUFFER, nN._framebuffer), eN.blitFramebuffer(0, 0, NN.width, NN.height, 0, 0, NN.width, NN.height, tN, eN.NEAREST)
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
      createVertexBuffer(NN, nN, eN) {
        return this._createVertexBuffer(NN, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(NN, nN) {
        const eN = this._gl.createBuffer();
        if (!eN) throw new Error("Unable to create vertex buffer");
        const tN = new dN.b(eN);
        return this.bindArrayBuffer(tN), "number" !== typeof NN ? NN instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(NN), nN), tN.capacity = 4 * NN.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, NN, nN), tN.capacity = NN.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(NN), nN), tN.capacity = NN), this._resetVertexBufferBinding(), tN.references = 1, tN
      }
      createDynamicVertexBuffer(NN, nN) {
        return this._createVertexBuffer(NN, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(NN, nN, eN) {
        const tN = this._gl.createBuffer(),
          ON = new dN.b(tN);
        if (!tN) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(ON);
        const VN = this._normalizeIndexData(NN);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, VN, nN ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), ON.references = 1, ON.is32Bits = 4 === VN.BYTES_PER_ELEMENT, ON
      }
      _normalizeIndexData(NN) {
        if (2 === NN.BYTES_PER_ELEMENT) return NN;
        if (this._caps.uintIndices) {
          if (NN instanceof Uint32Array) return NN;
          for (let nN = 0; nN < NN.length; nN++)
            if (NN[nN] >= 65535) return new Uint32Array(NN);
          return new Uint16Array(NN)
        }
        return new Uint16Array(NN)
      }
      bindArrayBuffer(NN) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(NN, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(NN, nN, eN) {
        const tN = NN.program,
          ON = this._gl.getUniformBlockIndex(tN, nN);
        this._gl.uniformBlockBinding(tN, ON, eN)
      }
      bindIndexBuffer(NN) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(NN, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(NN, nN) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[nN] !== NN) && (this._gl.bindBuffer(nN, NN ? NN.underlyingResource : null), this._currentBoundBuffer[nN] = NN)
      }
      updateArrayBuffer(NN) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, NN)
      }
      _vertexAttribPointer(NN, nN, eN, tN, ON, VN, uN) {
        const KN = this._currentBufferPointers[nN];
        if (!KN) return;
        let HN = !1;
        KN.active ? (KN.buffer !== NN && (KN.buffer = NN, HN = !0), KN.size !== eN && (KN.size = eN, HN = !0), KN.type !== tN && (KN.type = tN, HN = !0), KN.normalized !== ON && (KN.normalized = ON, HN = !0), KN.stride !== VN && (KN.stride = VN, HN = !0), KN.offset !== uN && (KN.offset = uN, HN = !0)) : (HN = !0, KN.active = !0, KN.index = nN, KN.size = eN, KN.type = tN, KN.normalized = ON, KN.stride = VN, KN.offset = uN, KN.buffer = NN), (HN || this._vaoRecordInProgress) && (this.bindArrayBuffer(NN), tN === this._gl.UNSIGNED_INT || tN === this._gl.INT ? this._gl.vertexAttribIPointer(nN, eN, tN, VN, uN) : this._gl.vertexAttribPointer(nN, eN, tN, ON, VN, uN))
      }
      _bindIndexBufferWithCache(NN) {
        null != NN && this._cachedIndexBuffer !== NN && (this._cachedIndexBuffer = NN, this.bindIndexBuffer(NN), this._uintIndicesCurrentlySet = NN.is32Bits)
      }
      _bindVertexBuffersAttributes(NN, nN, eN) {
        const tN = nN.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let ON = 0; ON < tN.length; ON++) {
          const VN = nN.getAttributeLocation(ON);
          if (VN >= 0) {
            const nN = tN[ON];
            let uN = null;
            if (eN && (uN = eN[nN]), uN || (uN = NN[nN]), !uN) continue;
            this._gl.enableVertexAttribArray(VN), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[VN] = !0);
            const KN = uN.getBuffer();
            KN && (this._vertexAttribPointer(KN, VN, uN.getSize(), uN.type, uN.normalized, uN.byteStride, uN.byteOffset), uN.getIsInstanced() && (this._gl.vertexAttribDivisor(VN, uN.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(VN), this._currentInstanceBuffers.push(KN))))
          }
        }
      }
      recordVertexArrayObject(NN, nN, eN, tN) {
        const ON = this._gl.createVertexArray();
        if (!ON) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(ON), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(NN, eN, tN), this.bindIndexBuffer(nN), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), ON
      }
      bindVertexArrayObject(NN, nN) {
        this._cachedVertexArrayObject !== NN && (this._cachedVertexArrayObject = NN, this._gl.bindVertexArray(NN), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != nN && nN.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(NN, nN, eN, tN, ON) {
        if (this._cachedVertexBuffers !== NN || this._cachedEffectForVertexBuffers !== ON) {
          this._cachedVertexBuffers = NN, this._cachedEffectForVertexBuffers = ON;
          const nN = ON.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let VN = 0;
          for (let uN = 0; uN < nN; uN++)
            if (uN < eN.length) {
              const nN = ON.getAttributeLocation(uN);
              nN >= 0 && (this._gl.enableVertexAttribArray(nN), this._vertexAttribArraysEnabled[nN] = !0, this._vertexAttribPointer(NN, nN, eN[uN], this._gl.FLOAT, !1, tN, VN)), VN += 4 * eN[uN]
            }
        }
        this._bindIndexBufferWithCache(nN)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(NN, nN, eN, tN) {
        this._cachedVertexBuffers === NN && this._cachedEffectForVertexBuffers === eN || (this._cachedVertexBuffers = NN, this._cachedEffectForVertexBuffers = eN, this._bindVertexBuffersAttributes(NN, eN, tN)), this._bindIndexBufferWithCache(nN)
      }
      unbindInstanceAttributes() {
        let NN;
        for (let nN = 0, eN = this._currentInstanceLocations.length; nN < eN; nN++) {
          const eN = this._currentInstanceBuffers[nN];
          NN != eN && eN.references && (NN = eN, this.bindArrayBuffer(eN));
          const tN = this._currentInstanceLocations[nN];
          this._gl.vertexAttribDivisor(tN, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(NN) {
        this._gl.deleteVertexArray(NN)
      }
      _releaseBuffer(NN) {
        return NN.references--, 0 === NN.references && (this._deleteBuffer(NN), !0)
      }
      _deleteBuffer(NN) {
        this._gl.deleteBuffer(NN.underlyingResource)
      }
      updateAndBindInstancesBuffer(NN, nN, eN) {
        if (this.bindArrayBuffer(NN), nN && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, nN), void 0 !== eN[0].index) this.bindInstancesBuffer(NN, eN, !0);
        else
          for (let tN = 0; tN < 4; tN++) {
            const nN = eN[tN];
            this._vertexAttribArraysEnabled[nN] || (this._gl.enableVertexAttribArray(nN), this._vertexAttribArraysEnabled[nN] = !0), this._vertexAttribPointer(NN, nN, 4, this._gl.FLOAT, !1, 64, 16 * tN), this._gl.vertexAttribDivisor(nN, 1), this._currentInstanceLocations.push(nN), this._currentInstanceBuffers.push(NN)
          }
      }
      bindInstancesBuffer(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(NN);
        let tN = 0;
        if (eN)
          for (let ON = 0; ON < nN.length; ON++) {
            tN += 4 * nN[ON].attributeSize
          }
        for (let ON = 0; ON < nN.length; ON++) {
          const eN = nN[ON];
          void 0 === eN.index && (eN.index = this._currentEffect.getAttributeLocationByName(eN.attributeName)), eN.index < 0 || (this._vertexAttribArraysEnabled[eN.index] || (this._gl.enableVertexAttribArray(eN.index), this._vertexAttribArraysEnabled[eN.index] = !0), this._vertexAttribPointer(NN, eN.index, eN.attributeSize, eN.attributeType || this._gl.FLOAT, eN.normalized || !1, tN, eN.offset), this._gl.vertexAttribDivisor(eN.index, void 0 === eN.divisor ? 1 : eN.divisor), this._currentInstanceLocations.push(eN.index), this._currentInstanceBuffers.push(NN))
        }
      }
      disableInstanceAttributeByName(NN) {
        if (!this._currentEffect) return;
        const nN = this._currentEffect.getAttributeLocationByName(NN);
        this.disableInstanceAttribute(nN)
      }
      disableInstanceAttribute(NN) {
        let nN, eN = !1;
        for (; - 1 !== (nN = this._currentInstanceLocations.indexOf(NN));) this._currentInstanceLocations.splice(nN, 1), this._currentInstanceBuffers.splice(nN, 1), eN = !0;
        eN && (this._gl.vertexAttribDivisor(NN, 0), this.disableAttributeByIndex(NN))
      }
      disableAttributeByIndex(NN) {
        this._gl.disableVertexAttribArray(NN), this._vertexAttribArraysEnabled[NN] = !1, this._currentBufferPointers[NN].active = !1
      }
      draw(NN, nN, eN, tN) {
        this.drawElementsType(NN ? 0 : 1, nN, eN, tN)
      }
      drawPointClouds(NN, nN, eN) {
        this.drawArraysType(2, NN, nN, eN)
      }
      drawUnIndexed(NN, nN, eN, tN) {
        this.drawArraysType(NN ? 0 : 1, nN, eN, tN)
      }
      drawElementsType(NN, nN, eN, tN) {
        this.applyStates(), this._reportDrawCall();
        const ON = this._drawMode(NN),
          VN = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          uN = this._uintIndicesCurrentlySet ? 4 : 2;
        tN ? this._gl.drawElementsInstanced(ON, eN, VN, nN * uN, tN) : this._gl.drawElements(ON, eN, VN, nN * uN)
      }
      drawArraysType(NN, nN, eN, tN) {
        this.applyStates(), this._reportDrawCall();
        const ON = this._drawMode(NN);
        tN ? this._gl.drawArraysInstanced(ON, nN, eN, tN) : this._gl.drawArrays(ON, nN, eN)
      }
      _drawMode(NN) {
        switch (NN) {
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
      _releaseEffect(NN) {
        this._compiledEffects[NN._key] && delete this._compiledEffects[NN._key];
        const nN = NN.getPipelineContext();
        nN && this._deletePipelineContext(nN)
      }
      _deletePipelineContext(NN) {
        const nN = NN;
        nN && nN.program && (nN.program.__SPECTOR_rebuildProgram = null, (0, hN.k)(nN), this._gl && (this._currentProgram === nN.program && this._setProgram(null), this._gl.deleteProgram(nN.program)))
      }
      _getGlobalDefines(NN) {
        return (0, TN.k)(NN, this.isNDCHalfZRange, this.PuN, this.useExactSrgbConversions)
      }
      createEffect(NN, nN, eN, VN, uN, KN, HN, FN, fN) {
        let rN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          dN = arguments.length > 10 ? arguments[10] : void 0;
        const LN = "string" === typeof NN ? NN : NN.vertexToken || NN.vertexSource || NN.vertexElement || NN.vertex,
          BN = "string" === typeof NN ? NN : NN.fragmentToken || NN.fragmentSource || NN.fragmentElement || NN.fragment,
          jN = this._getGlobalDefines(),
          TN = void 0 !== nN.attributes;
        let hN = uN ?? nN.defines ?? "";
        jN && (hN += jN);
        const RN = LN + "+" + BN + "@" + hN;
        if (this._compiledEffects[RN]) {
          const NN = this._compiledEffects[RN];
          return HN && NN.isReady() && HN(NN), NN._refCount++, NN
        }
        this._gl && (0, ON.A)(this._gl);
        const XN = new tN.d(NN, nN, TN ? this : eN, VN, this, uN, KN, HN, FN, fN, RN, nN.shaderLanguage ?? rN, nN.extraInitializationsAsync ?? dN);
        return this._compiledEffects[RN] = XN, XN
      }
      _getShaderSource(NN) {
        return this._gl.getShaderSource(NN)
      }
      createRawShaderProgram(NN, nN, eN, tN) {
        let VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const uN = (0, ON.A)(this._gl);
        return uN._contextWasLost = this._contextWasLost, uN.validateShaderPrograms = this.validateShaderPrograms, (0, ON.q)(NN, nN, eN, tN || this._gl, VN)
      }
      createShaderProgram(NN, nN, eN, tN, VN) {
        let uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const KN = (0, ON.A)(this._gl);
        return KN._contextWasLost = this._contextWasLost, KN.validateShaderPrograms = this.validateShaderPrograms, (0, ON.t)(NN, nN, eN, tN, VN || this._gl, uN)
      }
      inlineShaderCode(NN) {
        return NN
      }
      createPipelineContext(NN) {
        if (this._gl) {
          (0, ON.A)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const nN = (0, ON.p)(this._gl, NN);
        return nN.engine = this, nN
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(NN) {
        return (0, ON.h)(NN, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(NN, nN, eN, tN, VN, uN, KN, HN, FN, fN, rN) {
        const dN = (0, ON.A)(this._gl);
        return dN._contextWasLost = this._contextWasLost, dN.validateShaderPrograms = this.validateShaderPrograms, dN._createShaderProgramInjection = this._createShaderProgram.bind(this), dN.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), dN.createShaderProgramInjection = this.createShaderProgram.bind(this), dN.loadFileInjection = this._loadFile.bind(this), (0, ON.l)(NN, nN, eN, tN, VN, uN, KN, HN, FN, fN, rN)
      }
      _createShaderProgram(NN, nN, eN, tN) {
        let VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, ON.c)(NN, nN, eN, tN, VN)
      }
      _isRenderingStateCompiled(NN) {
        return !this._isDisposed && (0, ON.i)(NN, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(NN, nN) {
        (0, ON.g)(NN, nN)
      }
      getUniforms(NN, nN) {
        const eN = new Array,
          tN = NN;
        for (let ON = 0; ON < nN.length; ON++) eN.push(this._gl.getUniformLocation(tN.program, nN[ON]));
        return eN
      }
      getAttributes(NN, nN) {
        const eN = [],
          tN = NN;
        for (let VN = 0; VN < nN.length; VN++) try {
          eN.push(this._gl.getAttribLocation(tN.program, nN[VN]))
        } catch (ON) {
          eN.push(-1)
        }
        return eN
      }
      enableEffect(NN) {
        (NN = null !== NN && (0, uN.d)(NN) ? NN.effect : NN) && NN !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(NN), this._currentEffect = NN, NN.onBind && NN.onBind(NN), NN._onBindObservable && NN._onBindObservable.notifyObservers(NN))
      }
      setInt(NN, nN) {
        return !!NN && (this._gl.uniform1i(NN, nN), !0)
      }
      setInt2(NN, nN, eN) {
        return !!NN && (this._gl.uniform2i(NN, nN, eN), !0)
      }
      setInt3(NN, nN, eN, tN) {
        return !!NN && (this._gl.uniform3i(NN, nN, eN, tN), !0)
      }
      setInt4(NN, nN, eN, tN, ON) {
        return !!NN && (this._gl.uniform4i(NN, nN, eN, tN, ON), !0)
      }
      setIntArray(NN, nN) {
        return !!NN && (this._gl.uniform1iv(NN, nN), !0)
      }
      setIntArray2(NN, nN) {
        return !(!NN || nN.length % 2 !== 0) && (this._gl.uniform2iv(NN, nN), !0)
      }
      setIntArray3(NN, nN) {
        return !(!NN || nN.length % 3 !== 0) && (this._gl.uniform3iv(NN, nN), !0)
      }
      setIntArray4(NN, nN) {
        return !(!NN || nN.length % 4 !== 0) && (this._gl.uniform4iv(NN, nN), !0)
      }
      setUInt(NN, nN) {
        return !!NN && (this._gl.uniform1ui(NN, nN), !0)
      }
      setUInt2(NN, nN, eN) {
        return !!NN && (this._gl.uniform2ui(NN, nN, eN), !0)
      }
      setUInt3(NN, nN, eN, tN) {
        return !!NN && (this._gl.uniform3ui(NN, nN, eN, tN), !0)
      }
      setUInt4(NN, nN, eN, tN, ON) {
        return !!NN && (this._gl.uniform4ui(NN, nN, eN, tN, ON), !0)
      }
      setUIntArray(NN, nN) {
        return !!NN && (this._gl.uniform1uiv(NN, nN), !0)
      }
      setUIntArray2(NN, nN) {
        return !(!NN || nN.length % 2 !== 0) && (this._gl.uniform2uiv(NN, nN), !0)
      }
      setUIntArray3(NN, nN) {
        return !(!NN || nN.length % 3 !== 0) && (this._gl.uniform3uiv(NN, nN), !0)
      }
      setUIntArray4(NN, nN) {
        return !(!NN || nN.length % 4 !== 0) && (this._gl.uniform4uiv(NN, nN), !0)
      }
      setArray(NN, nN) {
        return !!NN && (!(nN.length < 1) && (this._gl.uniform1fv(NN, nN), !0))
      }
      setArray2(NN, nN) {
        return !(!NN || nN.length % 2 !== 0) && (this._gl.uniform2fv(NN, nN), !0)
      }
      setArray3(NN, nN) {
        return !(!NN || nN.length % 3 !== 0) && (this._gl.uniform3fv(NN, nN), !0)
      }
      setArray4(NN, nN) {
        return !(!NN || nN.length % 4 !== 0) && (this._gl.uniform4fv(NN, nN), !0)
      }
      setMatrices(NN, nN) {
        return !!NN && (this._gl.uniformMatrix4fv(NN, !1, nN), !0)
      }
      setMatrix3x3(NN, nN) {
        return !!NN && (this._gl.uniformMatrix3fv(NN, !1, nN), !0)
      }
      setMatrix2x2(NN, nN) {
        return !!NN && (this._gl.uniformMatrix2fv(NN, !1, nN), !0)
      }
      setFloat(NN, nN) {
        return !!NN && (this._gl.uniform1f(NN, nN), !0)
      }
      setFloat2(NN, nN, eN) {
        return !!NN && (this._gl.uniform2f(NN, nN, eN), !0)
      }
      setFloat3(NN, nN, eN, tN) {
        return !!NN && (this._gl.uniform3f(NN, nN, eN, tN), !0)
      }
      setFloat4(NN, nN, eN, tN, ON) {
        return !!NN && (this._gl.uniform4f(NN, nN, eN, tN, ON), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const NN = this._colorWrite;
          this._gl.colorMask(NN, NN, NN, NN)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(NN) {
        this.preventCacheWipeBetweenFrames && !NN || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), NN && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(NN, nN) {
        const eN = this._gl;
        let tN = eN.NEAREST,
          ON = eN.NEAREST,
          VN = !1;
        switch (NN) {
          case 11:
            tN = eN.LINEAR, ON = nN ? eN.LINEAR_MIPMAP_NEAREST : eN.LINEAR;
            break;
          case 3:
            tN = eN.LINEAR, VN = !0, ON = nN ? eN.LINEAR_MIPMAP_LINEAR : eN.LINEAR;
            break;
          case 8:
            VN = !0, tN = eN.NEAREST, ON = nN ? eN.NEAREST_MIPMAP_LINEAR : eN.NEAREST;
            break;
          case 4:
            tN = eN.NEAREST, ON = nN ? eN.NEAREST_MIPMAP_NEAREST : eN.NEAREST;
            break;
          case 5:
            tN = eN.NEAREST, ON = nN ? eN.LINEAR_MIPMAP_NEAREST : eN.LINEAR;
            break;
          case 6:
            VN = !0, tN = eN.NEAREST, ON = nN ? eN.LINEAR_MIPMAP_LINEAR : eN.LINEAR;
            break;
          case 7:
            tN = eN.NEAREST, ON = eN.LINEAR;
            break;
          case 1:
            tN = eN.NEAREST, ON = eN.NEAREST;
            break;
          case 9:
            tN = eN.LINEAR, ON = nN ? eN.NEAREST_MIPMAP_NEAREST : eN.NEAREST;
            break;
          case 10:
            VN = !0, tN = eN.LINEAR, ON = nN ? eN.NEAREST_MIPMAP_LINEAR : eN.NEAREST;
            break;
          case 2:
            tN = eN.LINEAR, ON = eN.LINEAR;
            break;
          case 12:
            tN = eN.LINEAR, ON = eN.NEAREST
        }
        return {
          min: ON,
          mag: tN,
          hasMipMaps: VN
        }
      }
      _createTexture() {
        const NN = this._gl.createTexture();
        if (!NN) throw new Error("Unable to create texture");
        return NN
      }
      _createHardwareTexture() {
        return new BN.b(this._createTexture(), this._gl)
      }
      _createInternalTexture(NN, nN) {
        let eN, tN, ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          VN = !1,
          uN = 0,
          HN = 3,
          FN = 5,
          fN = !1,
          rN = 1,
          dN = !1,
          LN = 0,
          BN = !1;
        void 0 !== nN && "object" === typeof nN ? (eN = !!nN.generateMipMaps, VN = !!nN.createMipMaps, uN = void 0 === nN.type ? 0 : nN.type, HN = void 0 === nN.samplingMode ? 3 : nN.samplingMode, FN = void 0 === nN.format ? 5 : nN.format, fN = void 0 !== nN.useSRGBBuffer && nN.useSRGBBuffer, rN = nN.samples ?? 1, tN = nN.label, dN = !!nN.createMSAATexture, LN = nN.comparisonFunction || 0, BN = !!nN.isCube) : eN = !!nN, fN && (fN = this._caps.supportSRGBBuffers && (this.Zj > 1 || this.isWebGPU)), (1 !== uN || this._caps.textureFloatLinearFiltering) && (2 !== uN || this._caps.textureHalfFloatLinearFiltering) || (HN = 1), 1 !== uN || this._caps.textureFloat || (uN = 0, KN.c.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const TN = (0, RN.c)(FN),
          hN = (0, RN.b)(FN),
          XN = this._gl,
          YN = new jN.c(this, ON),
          gN = NN.width || NN,
          JN = NN.height || NN,
          iN = NN.depth || 0,
          wN = NN.layers || 0,
          ZN = this._getSamplingParameters(HN, (eN || VN) && !TN),
          bN = 0 !== wN ? XN.TEXTURE_2D_ARRAY : 0 !== iN ? XN.TEXTURE_3D : BN ? XN.TEXTURE_CUBE_MAP : XN.TEXTURE_2D,
          GN = TN ? this._getInternalFormatFromDepthTextureFormat(FN, !0, hN) : this._getRGBABufferInternalSizedFormat(uN, FN, fN),
          sN = TN ? hN ? XN.DEPTH_STENCIL : XN.DEPTH_COMPONENT : this._getInternalFormat(FN),
          cN = TN ? this._getWebGLTextureTypeFromDepthTextureFormat(FN) : this._getWebGLTextureType(uN);
        if (this._bindTextureDirectly(bN, YN), 0 !== wN) YN.is2DArray = !0, XN.texImage3D(bN, 0, GN, gN, JN, wN, 0, sN, cN, null);
        else if (0 !== iN) YN.is3D = !0, XN.texImage3D(bN, 0, GN, gN, JN, iN, 0, sN, cN, null);
        else if (BN) {
          YN.isCube = !0;
          for (let NN = 0; NN < 6; NN++) XN.texImage2D(XN.TEXTURE_CUBE_MAP_POSITIVE_X + NN, 0, GN, gN, JN, 0, sN, cN, null)
        } else XN.texImage2D(bN, 0, GN, gN, JN, 0, sN, cN, null);
        if (XN.texParameteri(bN, XN.TEXTURE_MAG_FILTER, ZN.mag), XN.texParameteri(bN, XN.TEXTURE_MIN_FILTER, ZN.min), XN.texParameteri(bN, XN.TEXTURE_WRAP_S, XN.CLAMP_TO_EDGE), XN.texParameteri(bN, XN.TEXTURE_WRAP_T, XN.CLAMP_TO_EDGE), TN && this.Zj > 1 && (0 === LN ? (XN.texParameteri(bN, XN.TEXTURE_COMPARE_FUNC, 515), XN.texParameteri(bN, XN.TEXTURE_COMPARE_MODE, XN.NONE)) : (XN.texParameteri(bN, XN.TEXTURE_COMPARE_FUNC, LN), XN.texParameteri(bN, XN.TEXTURE_COMPARE_MODE, XN.COMPARE_REF_TO_TEXTURE))), (eN || VN) && this._gl.generateMipmap(bN), this._bindTextureDirectly(bN, null), YN._useSRGBBuffer = fN, YN.baseWidth = gN, YN.baseHeight = JN, YN.width = gN, YN.height = JN, YN.depth = wN || iN, YN.isReady = !0, YN.samples = rN, YN.generateMipMaps = eN, YN.samplingMode = HN, YN.type = uN, YN.format = FN, YN.label = tN, YN.comparisonFunction = LN, this._internalTexturesCache.push(YN), dN) {
          let NN;
          if (NN = (0, RN.c)(YN.format) ? this._setupFramebufferDepthAttachments((0, RN.b)(YN.format), 19 !== YN.format, YN.width, YN.height, rN, YN.format, !0) : this._createRenderBuffer(YN.width, YN.height, rN, -1, this._getRGBABufferInternalSizedFormat(YN.type, YN.format, YN._useSRGBBuffer), -1), !NN) throw new Error("Unable to create render buffer");
          YN._autoMSAAManagement = !0;
          let nN = YN._hardwareTexture;
          nN || (nN = YN._hardwareTexture = this._createHardwareTexture()), nN.addMSAARenderBuffer(NN)
        }
        return YN
      }
      _getUseSRGBBuffer(NN, nN) {
        return NN && this._caps.supportSRGBBuffers && (this.Zj > 1 || nN)
      }
      createTexture(NN, nN, eN, tN) {
        var ON = this;
        let VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          KN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          HN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          FN = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          fN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          rN = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          dN = arguments.length > 11 ? arguments[11] : void 0,
          LN = arguments.length > 12 ? arguments[12] : void 0,
          BN = arguments.length > 13 ? arguments[13] : void 0,
          TN = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(NN, nN, eN, tN, VN, uN, KN, (function() {
          for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
          return ON._prepareWebGLTexture(...nN, fN)
        }), ((NN, nN, eN, ON, VN, uN) => {
          const KN = this._gl,
            HN = eN.width === NN && eN.height === nN;
          VN._creationFlags = BN ?? 0;
          const FN = this._getTexImageParametersForCreateTexture(VN.format, VN._useSRGBBuffer);
          if (HN) return KN.texImage2D(KN.TEXTURE_2D, 0, FN.internalFormat, FN.format, FN.type, eN), !1;
          const fN = this._caps.maxTextureSize;
          if (eN.width > fN || eN.height > fN || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = NN, this._workingCanvas.height = nN, this._workingContext.drawImage(eN, 0, 0, eN.width, eN.height, 0, 0, NN, nN), KN.texImage2D(KN.TEXTURE_2D, 0, FN.internalFormat, FN.format, FN.type, this._workingCanvas), VN.width = NN, VN.height = nN, !1);
          {
            const NN = new jN.c(this, 2);
            this._bindTextureDirectly(KN.TEXTURE_2D, NN, !0), KN.texImage2D(KN.TEXTURE_2D, 0, FN.internalFormat, FN.format, FN.type, eN), this._rescaleTexture(NN, VN, tN, FN.format, (() => {
              this._releaseTexture(NN), this._bindTextureDirectly(KN.TEXTURE_2D, VN, !0), uN()
            }))
          }
          return !0
        }), HN, FN, fN, rN, dN, LN, TN)
      }
      _getTexImageParametersForCreateTexture(NN, nN) {
        let eN, tN;
        return 1 === this.Zj ? (eN = this._getInternalFormat(NN, nN), tN = eN) : (eN = this._getInternalFormat(NN, !1), tN = this._getRGBABufferInternalSizedFormat(0, NN, nN)), {
          internalFormat: tN,
          format: eN,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(NN, nN, eN, tN, ON) {}
      _unpackFlipY(NN) {
        this._unpackFlipYCached !== NN && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, NN ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = NN))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(NN) {
        return NN.isCube ? this._gl.TEXTURE_CUBE_MAP : NN.is3D ? this._gl.TEXTURE_3D : NN.is2DArray || NN.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tN = this._getTextureTarget(nN),
          ON = this._getSamplingParameters(NN, nN.useMipMaps || eN);
        this._setTextureParameterInteger(tN, this._gl.TEXTURE_MAG_FILTER, ON.mag, nN), this._setTextureParameterInteger(tN, this._gl.TEXTURE_MIN_FILTER, ON.min), eN && ON.hasMipMaps && (nN.generateMipMaps = !0, this._gl.generateMipmap(tN)), this._bindTextureDirectly(tN, null), nN.samplingMode = NN
      }
      updateTextureDimensions(NN, nN, eN) {}
      updateTextureWrappingMode(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const ON = this._getTextureTarget(NN);
        null !== nN && (this._setTextureParameterInteger(ON, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(nN), NN), NN._cachedWrapU = nN), null !== eN && (this._setTextureParameterInteger(ON, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(eN), NN), NN._cachedWrapV = eN), (NN.is2DArray || NN.is3D) && null !== tN && (this._setTextureParameterInteger(ON, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(tN), NN), NN._cachedWrapR = tN), this._bindTextureDirectly(ON, null)
      }
      _uploadCompressedDataToTextureDirectly(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          uN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const KN = this._gl;
        let HN = KN.TEXTURE_2D;
        if (NN.isCube && (HN = KN.TEXTURE_CUBE_MAP_POSITIVE_X + VN), NN._useSRGBBuffer) switch (nN) {
          case 37492:
          case 36196:
            this._caps.etc2 ? nN = KN.COMPRESSED_SRGB8_ETC2 : NN._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? nN = KN.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : NN._useSRGBBuffer = !1;
            break;
          case 36492:
            nN = KN.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            nN = KN.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            nN = KN.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            nN = KN.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            nN = KN.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            nN = KN.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            nN = KN.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            nN = KN.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            nN = KN.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            nN = KN.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            nN = KN.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            nN = KN.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            nN = KN.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            nN = KN.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            nN = KN.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? nN = KN.COMPRESSED_SRGB_S3TC_DXT1_EXT : NN._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? nN = KN.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : NN._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? nN = KN.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : NN._useSRGBBuffer = !1;
            break;
          default:
            NN._useSRGBBuffer = !1
        }
        if (NN.generateMipMaps) {
          const VN = NN._hardwareTexture;
          VN.memoryAllocated || (KN.texStorage2D(NN.isCube ? KN.TEXTURE_CUBE_MAP : KN.TEXTURE_2D, Math.floor(Math.log2(Math.max(eN, tN))) + 1, nN, NN.width, NN.height), VN.memoryAllocated = !0), this._gl.compressedTexSubImage2D(HN, uN, 0, 0, eN, tN, nN, ON)
        } else this._gl.compressedTexImage2D(HN, uN, nN, eN, tN, 0, ON)
      }
      _uploadDataToTextureDirectly(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ON = arguments.length > 4 ? arguments[4] : void 0,
          VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const uN = this._gl,
          KN = this._getWebGLTextureType(NN.type),
          HN = this._getInternalFormat(NN.format),
          FN = void 0 === ON ? this._getRGBABufferInternalSizedFormat(NN.type, NN.format, NN._useSRGBBuffer) : this._getInternalFormat(ON, NN._useSRGBBuffer);
        this._unpackFlipY(NN.invertY);
        let fN = uN.TEXTURE_2D;
        NN.isCube && (fN = uN.TEXTURE_CUBE_MAP_POSITIVE_X + eN);
        const rN = Math.round(Math.log(NN.width) * Math.LOG2E),
          dN = Math.round(Math.log(NN.height) * Math.LOG2E),
          LN = VN ? NN.width : Math.pow(2, Math.max(rN - tN, 0)),
          BN = VN ? NN.height : Math.pow(2, Math.max(dN - tN, 0));
        uN.texImage2D(fN, tN, FN, LN, BN, 0, HN, KN, nN)
      }
      updateTextureData(NN, nN, eN, tN, ON, VN) {
        let uN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          HN = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const FN = this._gl,
          fN = this._getWebGLTextureType(NN.type),
          rN = this._getInternalFormat(NN.format);
        this._unpackFlipY(NN.invertY);
        let dN = FN.TEXTURE_2D,
          LN = FN.TEXTURE_2D;
        NN.isCube && (LN = FN.TEXTURE_CUBE_MAP_POSITIVE_X + uN, dN = FN.TEXTURE_CUBE_MAP), this._bindTextureDirectly(dN, NN, !0), FN.texSubImage2D(LN, KN, eN, tN, ON, VN, rN, fN, nN), HN && this._gl.generateMipmap(LN), this._bindTextureDirectly(dN, null)
      }
      _uploadArrayBufferViewToTexture(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const ON = this._gl,
          VN = NN.isCube ? ON.TEXTURE_CUBE_MAP : ON.TEXTURE_2D;
        this._bindTextureDirectly(VN, NN, !0), this._uploadDataToTextureDirectly(NN, nN, eN, tN), this._bindTextureDirectly(VN, null, !0)
      }
      _prepareWebGLTextureContinuation(NN, nN, eN, tN, ON) {
        const VN = this._gl;
        if (!VN) return;
        const uN = this._getSamplingParameters(ON, !eN);
        VN.texParameteri(VN.TEXTURE_2D, VN.TEXTURE_MAG_FILTER, uN.mag), VN.texParameteri(VN.TEXTURE_2D, VN.TEXTURE_MIN_FILTER, uN.min), eN || tN || VN.generateMipmap(VN.TEXTURE_2D), this._bindTextureDirectly(VN.TEXTURE_2D, null), nN && nN.removePendingData(NN), NN.onLoadedObservable.notifyObservers(NN), NN.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN) {
        const fN = this.getCaps().maxTextureSize,
          rN = Math.min(fN, this.needPOTTextures ? (0, LN.f)(tN.width, fN) : tN.width),
          dN = Math.min(fN, this.needPOTTextures ? (0, LN.f)(tN.height, fN) : tN.height),
          BN = this._gl;
        BN && (NN._hardwareTexture ? (this._bindTextureDirectly(BN.TEXTURE_2D, NN, !0), this._unpackFlipY(void 0 === ON || !!ON), NN.baseWidth = tN.width, NN.baseHeight = tN.height, NN.width = rN, NN.height = dN, NN.isReady = !0, NN.type = -1 !== NN.type ? NN.type : 0, NN.format = -1 !== NN.format ? NN.format : FN ?? (".jpg" !== nN || NN._useSRGBBuffer ? 5 : 4), KN(rN, dN, tN, nN, NN, (() => {
          this._prepareWebGLTextureContinuation(NN, eN, VN, uN, HN)
        })) || this._prepareWebGLTextureContinuation(NN, eN, VN, uN, HN)) : eN && eN.removePendingData(NN))
      }
      _getInternalFormatFromDepthTextureFormat(NN, nN, eN) {
        const tN = this._gl;
        if (!nN) return tN.STENCIL_INDEX8;
        let ON = eN ? tN.DEPTH_STENCIL : tN.DEPTH_COMPONENT;
        return this.Zj > 1 ? 15 === NN ? ON = tN.DEPTH_COMPONENT16 : 16 === NN ? ON = tN.DEPTH_COMPONENT24 : 17 === NN || 13 === NN ? ON = eN ? tN.DEPTH24_STENCIL8 : tN.DEPTH_COMPONENT24 : 14 === NN ? ON = tN.DEPTH_COMPONENT32F : 18 === NN && (ON = eN ? tN.DEPTH32F_STENCIL8 : tN.DEPTH_COMPONENT32F) : ON = tN.DEPTH_COMPONENT16, ON
      }
      _getWebGLTextureTypeFromDepthTextureFormat(NN) {
        const nN = this._gl;
        let eN = nN.UNSIGNED_INT;
        return 15 === NN ? eN = nN.UNSIGNED_SHORT : 17 === NN || 13 === NN ? eN = nN.UNSIGNED_INT_24_8 : 14 === NN ? eN = nN.FLOAT : 18 === NN ? eN = nN.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === NN && (eN = nN.UNSIGNED_BYTE), eN
      }
      _setupFramebufferDepthAttachments(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          VN = arguments.length > 5 ? arguments[5] : void 0,
          uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const KN = this._gl;
        VN = VN ?? (NN ? 13 : 14);
        const HN = this._getInternalFormatFromDepthTextureFormat(VN, nN, NN);
        return NN && nN ? this._createRenderBuffer(eN, tN, ON, KN.DEPTH_STENCIL, HN, uN ? -1 : KN.DEPTH_STENCIL_ATTACHMENT) : nN ? this._createRenderBuffer(eN, tN, ON, HN, HN, uN ? -1 : KN.DEPTH_ATTACHMENT) : NN ? this._createRenderBuffer(eN, tN, ON, HN, HN, uN ? -1 : KN.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(NN, nN, eN, tN, ON, VN) {
        let uN = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const KN = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(KN, NN, nN, eN, tN, ON, VN, uN)
      }
      _updateRenderBuffer(NN, nN, eN, tN, ON, VN, uN) {
        let KN = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const HN = this._gl;
        return HN.bindRenderbuffer(HN.RENDERBUFFER, NN), tN > 1 && HN.renderbufferStorageMultisample ? HN.renderbufferStorageMultisample(HN.RENDERBUFFER, tN, VN, nN, eN) : HN.renderbufferStorage(HN.RENDERBUFFER, ON, nN, eN), -1 !== uN && HN.framebufferRenderbuffer(HN.FRAMEBUFFER, uN, HN.RENDERBUFFER, NN), KN && HN.bindRenderbuffer(HN.RENDERBUFFER, null), NN
      }
      _releaseTexture(NN) {
        this._deleteTexture(NN._hardwareTexture), this.unbindAllTextures();
        const nN = this._internalTexturesCache.indexOf(NN); - 1 !== nN && this._internalTexturesCache.splice(nN, 1), NN._lodTextureHigh && NN._lodTextureHigh.dispose(), NN._lodTextureMid && NN._lodTextureMid.dispose(), NN._lodTextureLow && NN._lodTextureLow.dispose(), NN._irradianceTexture && NN._irradianceTexture.dispose()
      }
      _deleteTexture(NN) {
        NN?.release()
      }
      _setProgram(NN) {
        this._currentProgram !== NN && ((0, ON.n)(NN, this._gl), this._currentProgram = NN)
      }
      bindSamplers(NN) {
        const nN = NN.getPipelineContext();
        this._setProgram(nN.program);
        const eN = NN.getSamplers();
        for (let tN = 0; tN < eN.length; tN++) {
          const nN = NN.getUniform(eN[tN]);
          nN && (this._boundUniforms[tN] = nN)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ON = !1;
        const VN = nN && nN._associatedChannel > -1;
        eN && VN && (this._activeChannel = nN._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== nN || tN) {
          if (this._activateCurrentTexture(), nN && nN.isMultiview) throw KN.c.Error(["_bindTextureDirectly called with a multiview texture!", NN, nN]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(NN, nN?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = nN, nN && (nN._associatedChannel = this._activeChannel)
        } else eN && (ON = !0, this._activateCurrentTexture());
        return VN && !eN && this._bindSamplerUniformToChannel(nN._associatedChannel, this._activeChannel), ON
      }
      _bindTexture(NN, nN, eN) {
        if (void 0 === NN) return;
        nN && (nN._associatedChannel = NN), this._activeChannel = NN;
        const tN = nN ? this._getTextureTarget(nN) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(tN, nN)
      }
      unbindAllTextures() {
        for (let NN = 0; NN < this._maxSimultaneousTextures; NN++) this._activeChannel = NN, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Zj > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(NN, nN, eN, tN) {
        void 0 !== NN && (nN && (this._boundUniforms[NN] = nN), this._setTexture(NN, eN))
      }
      _bindSamplerUniformToChannel(NN, nN) {
        const eN = this._boundUniforms[NN];
        eN && eN._currentState !== nN && (this._gl.uniform1i(eN, nN), eN._currentState = nN)
      }
      _getTextureWrapMode(NN) {
        switch (NN) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(NN, nN) {
        let eN, tN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!nN) return null != this._boundTexturesCache[NN] && (this._activeChannel = NN, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Zj > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (nN.video) {
          this._activeChannel = NN;
          const eN = nN.getInternalTexture();
          eN && (eN._associatedChannel = NN), nN.update()
        } else if (4 === nN.delayLoadState) return nN.delayLoad(), !1;
        eN = ON ? nN.depthStencilTexture : nN.isReady() ? nN.getInternalTexture() : nN.isCube ? this.emptyCubeTexture : nN.is3D ? this.emptyTexture3D : nN.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !tN && eN && (eN._associatedChannel = NN);
        let VN = !0;
        this._boundTexturesCache[NN] === eN && (tN || this._bindSamplerUniformToChannel(eN._associatedChannel, NN), VN = !1), this._activeChannel = NN;
        const uN = this._getTextureTarget(eN);
        if (VN && this._bindTextureDirectly(uN, eN, tN), eN && !eN.isMultiview) {
          if (eN.isCube && eN._cachedCoordinatesMode !== nN.coordinatesMode) {
            eN._cachedCoordinatesMode = nN.coordinatesMode;
            const NN = 3 !== nN.coordinatesMode && 5 !== nN.coordinatesMode ? 1 : 0;
            nN.wrapU = NN, nN.wrapV = NN
          }
          eN._cachedWrapU !== nN.wrapU && (eN._cachedWrapU = nN.wrapU, this._setTextureParameterInteger(uN, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(nN.wrapU), eN)), eN._cachedWrapV !== nN.wrapV && (eN._cachedWrapV = nN.wrapV, this._setTextureParameterInteger(uN, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(nN.wrapV), eN)), eN.is3D && eN._cachedWrapR !== nN.wrapR && (eN._cachedWrapR = nN.wrapR, this._setTextureParameterInteger(uN, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(nN.wrapR), eN)), this._setAnisotropicLevel(uN, eN, nN.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(NN, nN, eN, tN) {
        if (void 0 !== NN && nN) {
          this._textureUnits && this._textureUnits.length === eN.length || (this._textureUnits = new Int32Array(eN.length));
          for (let nN = 0; nN < eN.length; nN++) {
            const tN = eN[nN].getInternalTexture();
            tN ? (this._textureUnits[nN] = NN + nN, tN._associatedChannel = NN + nN) : this._textureUnits[nN] = -1
          }
          this._gl.uniform1iv(nN, this._textureUnits);
          for (let NN = 0; NN < eN.length; NN++) this._setTexture(this._textureUnits[NN], eN[NN], !0)
        }
      }
      _setAnisotropicLevel(NN, nN, eN) {
        const tN = this._caps.textureAnisotropicFilterExtension;
        11 !== nN.samplingMode && 3 !== nN.samplingMode && 2 !== nN.samplingMode && (eN = 1), tN && nN._cachedAnisotropicFilteringLevel !== eN && (this._setTextureParameterFloat(NN, tN.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(eN, this._caps.maxAnisotropy), nN), nN._cachedAnisotropicFilteringLevel = eN)
      }
      _setTextureParameterFloat(NN, nN, eN, tN) {
        this._bindTextureDirectly(NN, tN, !0, !0), this._gl.texParameterf(NN, nN, eN)
      }
      _setTextureParameterInteger(NN, nN, eN, tN) {
        tN && this._bindTextureDirectly(NN, tN, !0, !0), this._gl.texParameteri(NN, nN, eN)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let NN = 0; NN < this._caps.maxVertexAttribs; NN++) this.disableAttributeByIndex(NN)
        } else
          for (let NN = 0, nN = this._vertexAttribArraysEnabled.length; NN < nN; NN++) NN >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[NN] || this.disableAttributeByIndex(NN)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, HN.i)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, ON.x)(this._gl)
      }
      attachContextLostEvent(NN) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", NN, !1)
      }
      attachContextRestoredEvent(NN) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", NN, !1)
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
      _canRenderToFramebuffer(NN) {
        const nN = this._gl;
        for (; nN.getError() !== nN.NO_ERROR;);
        let eN = !0;
        const tN = nN.createTexture();
        nN.bindTexture(nN.TEXTURE_2D, tN), nN.texImage2D(nN.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(NN), 1, 1, 0, nN.RGBA, this._getWebGLTextureType(NN), null), nN.texParameteri(nN.TEXTURE_2D, nN.TEXTURE_MIN_FILTER, nN.NEAREST), nN.texParameteri(nN.TEXTURE_2D, nN.TEXTURE_MAG_FILTER, nN.NEAREST);
        const ON = nN.createFramebuffer();
        nN.bindFramebuffer(nN.FRAMEBUFFER, ON), nN.framebufferTexture2D(nN.FRAMEBUFFER, nN.COLOR_ATTACHMENT0, nN.TEXTURE_2D, tN, 0);
        const VN = nN.checkFramebufferStatus(nN.FRAMEBUFFER);
        if (eN = eN && VN === nN.FRAMEBUFFER_COMPLETE, eN = eN && nN.getError() === nN.NO_ERROR, eN && (nN.clear(nN.COLOR_BUFFER_BIT), eN = eN && nN.getError() === nN.NO_ERROR), eN) {
          nN.bindFramebuffer(nN.FRAMEBUFFER, null);
          const NN = nN.RGBA,
            tN = nN.UNSIGNED_BYTE,
            ON = new Uint8Array(4);
          nN.readPixels(0, 0, 1, 1, NN, tN, ON), eN = eN && nN.getError() === nN.NO_ERROR
        }
        for (nN.deleteTexture(tN), nN.deleteFramebuffer(ON), nN.bindFramebuffer(nN.FRAMEBUFFER, null); !eN && nN.getError() !== nN.NO_ERROR;);
        return eN
      }
      _getWebGLTextureType(NN) {
        if (1 === this._webGLVersion) {
          switch (NN) {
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
        switch (NN) {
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
      _getInternalFormat(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = nN ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (NN) {
          case 0:
            eN = this._gl.ALPHA;
            break;
          case 1:
            eN = this._gl.LUMINANCE;
            break;
          case 2:
            eN = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            eN = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            eN = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            eN = nN ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            eN = nN ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (NN) {
          case 8:
            eN = this._gl.RED_INTEGER;
            break;
          case 9:
            eN = this._gl.RG_INTEGER;
            break;
          case 10:
            eN = this._gl.RGB_INTEGER;
            break;
          case 11:
            eN = this._gl.RGBA_INTEGER
        }
        return eN
      }
      _getRGBABufferInternalSizedFormat(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== nN) switch (nN) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return eN ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (NN) {
          case 3:
            switch (nN) {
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
            switch (nN) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return eN ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return eN ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (nN) {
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
            switch (nN) {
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
            switch (nN) {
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
            switch (nN) {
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
            switch (nN) {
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
            switch (nN) {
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
            switch (nN) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return eN ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(NN, nN, eN, tN) {
        let ON = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          VN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const HN = ON ? 4 : 3,
          FN = ON ? this._gl.RGBA : this._gl.RGB,
          fN = eN * tN * HN;
        if (uN) {
          if (uN.length < fN) return KN.c.Error(`Data buffer is too small to store the read pixels (${uN.length} should be more than ${fN})`), Promise.resolve(uN)
        } else uN = new Uint8Array(fN);
        return VN && this.flushFramebuffer(), this._gl.readPixels(NN, nN, eN, tN, FN, this._gl.UNSIGNED_BYTE, uN), Promise.resolve(uN)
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
          const NN = VN.d._CreateCanvas(1, 1),
            nN = NN.getContext("webgl") || NN.getContext("experimental-webgl");
          this._IsSupported = null != nN && !!globalThis.WebGLRenderingContext
        } catch (NN) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const NN = VN.d._CreateCanvas(1, 1),
            nN = NN.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || NN.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !nN
        } catch (NN) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    gN._TempClearColorUint32 = new Uint32Array(4), gN._TempClearColorInt32 = new Int32Array(4), gN._TempClearColorFloat32 = new Float32Array(4), gN.ExceptionList = [{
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
    }], gN._ConcatenateShader = TN.g, gN._IsSupported = null, gN._HasMajorPerformanceCaveat = null
  },
  44959: (NN, nN, eN) => {
    var tN;
    eN.d(nN, {
        b: () => ON
      }),
      function(NN) {
        NN[NN.PointerMove = 0] = "PointerMove", NN[NN.PointerDown = 1] = "PointerDown", NN[NN.PointerUp = 2] = "PointerUp"
      }(tN || (tN = {}));
    class ON {}
    ON.DOM_DELTA_PIXEL = 0, ON.DOM_DELTA_LINE = 1, ON.DOM_DELTA_PAGE = 2
  },
  44952: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN,
      f: () => VN,
      j: () => ON
    });
    class tN {}
    tN.KEYDOWN = 1, tN.KEYUP = 2;
    class ON {
      constructor(NN, nN) {
        this.type = NN, this.event = nN
      }
    }
    class VN extends ON {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(NN) {
        this.skipOnKeyboardObservable = NN
      }
      constructor(NN, nN) {
        super(NN, nN), this.type = NN, this.event = nN, this.skipOnKeyboardObservable = !1
      }
    }
  },
  44947: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      d: () => uN,
      e: () => KN
    });
    var tN = eN(41256);
    class ON {}
    ON.POINTERDOWN = 1, ON.POINTERUP = 2, ON.POINTERMOVE = 4, ON.POINTERWHEEL = 8, ON.POINTERPICK = 16, ON.POINTERTAP = 32, ON.POINTERDOUBLETAP = 64;
    class VN {
      constructor(NN, nN) {
        this.type = NN, this.event = nN
      }
    }
    class uN extends VN {
      constructor(NN, nN, eN, ON) {
        super(NN, nN), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new tN.p(eN, ON)
      }
    }
    class KN extends VN {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(NN, nN), this._pickInfo = eN, this._inputManager = tN
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  44970: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      static CompareLightsPriority(NN, nN) {
        return NN.shadowEnabled !== nN.shadowEnabled ? (nN.shadowEnabled ? 1 : 0) - (NN.shadowEnabled ? 1 : 0) : nN.renderPriority - NN.renderPriority
      }
    }
    tN.FALLOFF_DEFAULT = 0, tN.FALLOFF_PHYSICAL = 1, tN.FALLOFF_GLTF = 2, tN.FALLOFF_STANDARD = 3, tN.LIGHTMAP_DEFAULT = 0, tN.LIGHTMAP_SPECULAR = 1, tN.LIGHTMAP_SHADOWSONLY = 2, tN.INTENSITYMODE_AUTOMATIC = 0, tN.INTENSITYMODE_LUMINOUSPOWER = 1, tN.INTENSITYMODE_LUMINOUSINTENSITY = 2, tN.INTENSITYMODE_ILLUMINANCE = 3, tN.INTENSITYMODE_LUMINANCE = 4, tN.LIGHTTYPEID_POINTLIGHT = 0, tN.LIGHTTYPEID_DIRECTIONALLIGHT = 1, tN.LIGHTTYPEID_SPOTLIGHT = 2, tN.LIGHTTYPEID_HEMISPHERICLIGHT = 3, tN.LIGHTTYPEID_RECT_AREALIGHT = 4, tN.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  44616: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN, ON = eN(41280),
      VN = eN(44621);
    ! function(NN) {
      NN[NN.Unknown = 0] = "Unknown", NN[NN.Url = 1] = "Url", NN[NN.Temp = 2] = "Temp", NN[NN.Raw = 3] = "Raw", NN[NN.Dynamic = 4] = "Dynamic", NN[NN.RenderTarget = 5] = "RenderTarget", NN[NN.MultiRenderTarget = 6] = "MultiRenderTarget", NN[NN.Cube = 7] = "Cube", NN[NN.CubeRaw = 8] = "CubeRaw", NN[NN.CubePrefiltered = 9] = "CubePrefiltered", NN[NN.Raw3D = 10] = "Raw3D", NN[NN.Raw2DArray = 11] = "Raw2DArray", NN[NN.DepthStencil = 12] = "DepthStencil", NN[NN.CubeRawRGBD = 13] = "CubeRawRGBD", NN[NN.Depth = 14] = "Depth", NN[NN.External = 15] = "External"
    }(tN || (tN = {}));
    class uN extends VN.b {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(NN) {
        this._useMipMaps = NN
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(NN) {
        this._uniqueId = NN
      }
      zB() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new ON.c, this.onErrorObservable = new ON.c, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = NN, this._source = nN, this._uniqueId = uN._Counter++, eN || (this._hardwareTexture = NN._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, NN, nN, eN), this.width = NN, this.height = nN, this.depth = eN, this.baseWidth = NN, this.baseHeight = nN, this.baseDepth = eN, this._size = NN * nN * eN
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const NN = this.onRebuildCallback(this),
            nN = nN => {
              nN._swapAndDie(this, !1), this.isReady = NN.isReady
            };
          return void(NN.isAsync ? NN.proxy.then(nN) : nN(NN.proxy))
        }
        let NN;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(NN = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (NN => {
              NN._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (NN = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), NN._swapAndDie(this, !1), this._bufferViewArray)
              for (let NN = 0; NN < this._bufferViewArray.length; NN++) {
                const nN = this._bufferViewArray[NN];
                nN && this._engine.updateRawTexture(this, nN, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, NN)
              }
            this.isReady = !0;
            break;
          case 10:
            NN = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), NN._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (NN = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), NN._swapAndDie(this, !1), this._bufferViewArray)
              for (let NN = 0; NN < this._bufferViewArray.length; NN++) {
                const nN = this._bufferViewArray[NN];
                nN && this._engine.updateRawTexture2DArray(this, nN, this.format, this.invertY, this._compression, this.type, NN)
              }
            this.isReady = !0;
            break;
          case 4:
            NN = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), NN._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(NN = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              NN._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            NN = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), NN._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return NN = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (NN => {
              NN && NN._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(NN._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(NN._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), NN._hardwareTexture = this._hardwareTexture, NN._setUniqueId(uN._Counter++), nN && (NN._isRGBD = this._isRGBD), this._lodTextureHigh && (NN._lodTextureHigh && NN._lodTextureHigh.dispose(), NN._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (NN._lodTextureMid && NN._lodTextureMid.dispose(), NN._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (NN._lodTextureLow && NN._lodTextureLow.dispose(), NN._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (NN._irradianceTexture && NN._irradianceTexture.dispose(), NN._irradianceTexture = this._irradianceTexture);
        const eN = this._engine.getLoadedTexturesCache();
        let tN = eN.indexOf(this); - 1 !== tN && eN.splice(tN, 1), tN = eN.indexOf(NN), -1 === tN && eN.push(NN)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    uN._Counter = 0
  },
  44724: (NN, nN, eN) => {
    function tN(NN) {
      return 13 === NN || 14 === NN || 15 === NN || 16 === NN || 17 === NN || 18 === NN || 19 === NN
    }

    function ON(NN) {
      return 8 === NN || 9 === NN || 10 === NN || 11 === NN
    }

    function VN(NN) {
      return 0 === NN || 5 === NN || 7 === NN || 11 === NN
    }

    function uN(NN) {
      return 13 === NN || 17 === NN || 18 === NN || 19 === NN
    }
    eN.d(nN, {
      b: () => uN,
      c: () => tN,
      d: () => ON,
      h: () => VN
    })
  },
  44621: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    class tN {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(NN) {
        this._cachedWrapU = NN
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(NN) {
        this._cachedWrapV = NN
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(NN) {
        this._cachedWrapR = NN
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(NN) {
        this._cachedAnisotropicFilteringLevel = NN
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(NN) {
        this._comparisonFunction = NN
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(NN) {
        this._useMipMaps = NN
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = NN, this._cachedWrapV = nN, this._cachedWrapR = eN, this._cachedAnisotropicFilteringLevel = tN, this.samplingMode = ON, this._comparisonFunction = VN, this
      }
      compareSampler(NN) {
        return this._cachedWrapU === NN._cachedWrapU && this._cachedWrapV === NN._cachedWrapV && this._cachedWrapR === NN._cachedWrapR && this._cachedAnisotropicFilteringLevel === NN._cachedAnisotropicFilteringLevel && this.samplingMode === NN.samplingMode && this._comparisonFunction === NN._comparisonFunction && this._useMipMaps === NN._useMipMaps
      }
    }
  },
  44886: (NN, nN, eN) => {
    function tN(NN) {
      NN.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    eN.d(nN, {
      b: () => tN
    })
  },
  44689: (NN, nN, eN) => {
    function tN(NN) {
      return void 0 === NN.getPipelineContext
    }
    eN.d(nN, {
      d: () => tN
    })
  },
  45098: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON
    });
    var tN = eN(44668);
    class ON {
      static GetEffect(NN) {
        return void 0 === NN.getPipelineContext ? NN.effect : NN
      }
      constructor(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = NN.createDrawContext(), nN && (this.materialContext = NN.createMaterialContext())
      }
      setEffect(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        eN || this.effect === NN || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = NN, void 0 !== nN && (this.defines = nN), eN && this.drawContext?.reset()
      }
      dispose() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const nN = this.effect;
          NN ? nN.dispose() : tN.e.SetImmediate((() => {
            nN.zB().onEndFrameObservable.addOnce((() => {
              nN.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  44641: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => rN,
      h: () => LN,
      j: () => FN,
      k: () => fN
    });
    var tN = eN(44648),
      ON = eN(44652),
      VN = eN(44633),
      uN = eN(42991),
      KN = eN(44661),
      HN = eN(44656);

    function FN(NN, nN) {
      return (0, ON.A)(nN).cachedPipelines[NN]
    }

    function fN(NN) {
      const nN = NN._name,
        eN = NN.context;
      if (nN && eN) {
        const NN = (0, ON.A)(eN),
          tN = NN.cachedPipelines[nN];
        tN?.dispose(), delete NN.cachedPipelines[nN]
      }
    }

    function rN(NN, nN, eN, ON, VN, uN, HN) {
      let FN, fN;
      const rN = (0, tN.i)() ? uN?.getHostDocument() : null;
      FN = "string" === typeof nN ? nN : "string" === typeof nN.vertexSource ? "source:" + nN.vertexSource : "string" === typeof nN.vertexElement ? rN?.getElementById(nN.vertexElement) || nN.vertexElement : nN.vertex || nN, fN = "string" === typeof nN ? nN : "string" === typeof nN.fragmentSource ? "source:" + nN.fragmentSource : "string" === typeof nN.fragmentElement ? rN?.getElementById(nN.fragmentElement) || nN.fragmentElement : nN.fragment || nN;
      const LN = [void 0, void 0],
        BN = () => {
          if (LN[0] && LN[1]) {
            const [tN, FN] = LN;
            (0, KN.d)(NN), (0, KN.h)(tN, NN, ((tN, fN) => {
              HN && (HN._vertexSourceCodeBeforeMigration = fN), eN && (tN = eN("vertex", tN)), NN.isFragment = !0, (0, KN.h)(FN, NN, ((uN, FN) => {
                HN && (HN._fragmentSourceCodeBeforeMigration = FN), eN && (uN = eN("fragment", uN));
                const fN = (0, KN.b)(tN, uN, NN);
                NN = null;
                const rN = function(NN, nN, eN, tN) {
                  if (eN) {
                    return {
                      vertexSourceCode: (1 === tN ? "//" : "") + "#define SHADER_NAME vertex:" + (eN.vertexElement || eN.vertex || eN.spectorName || eN) + "\n" + NN,
                      fragmentSourceCode: (1 === tN ? "//" : "") + "#define SHADER_NAME fragment:" + (eN.fragmentElement || eN.fragment || eN.spectorName || eN) + "\n" + nN
                    }
                  }
                  return {
                    vertexSourceCode: NN,
                    fragmentSourceCode: nN
                  }
                }(fN.vertexCode, fN.fragmentCode, nN, VN);
                ON?.(rN.vertexSourceCode, rN.fragmentSourceCode)
              }), uN)
            }), uN)
          }
        };
      dN(FN, "Vertex", "", (NN => {
        HN && (HN._rawVertexSourceCode = NN), LN[0] = NN, BN()
      }), VN), dN(fN, "Fragment", "Pixel", (NN => {
        HN && (HN._rawFragmentSourceCode = NN), LN[1] = NN, BN()
      }), VN)
    }

    function dN(NN, nN, eN, ON, uN, KN) {
      if ("undefined" !== typeof HTMLElement && NN instanceof HTMLElement) {
        return void ON((0, tN.b)(NN))
      }
      if ("source:" === NN.substring(0, 7)) return void ON(NN.substring(7));
      if ("base64:" === NN.substring(0, 7)) {
        return void ON(window.atob(NN.substring(7)))
      }
      const FN = VN.d.GetShadersStore(uN);
      if (FN[NN + nN + "Shader"]) return void ON(FN[NN + nN + "Shader"]);
      if (eN && FN[NN + eN + "Shader"]) return void ON(FN[NN + eN + "Shader"]);
      let fN;
      if (fN = "." === NN[0] || "/" === NN[0] || NN.indexOf("http") > -1 ? NN : VN.d.GetShadersRepository(uN) + NN, !(KN = KN || HN.o)) throw new Error("loadFileInjection is not defined");
      KN(fN + "." + nN.toLowerCase() + ".fx", ON)
    }
    const LN = (NN, nN, eN, tN) => {
      try {
        const VN = NN.context ? (0, ON.A)(NN.context) : null;
        VN && (VN.disableParallelShaderCompile = NN.disableParallelCompilation);
        const uN = NN.existingPipelineContext || nN(NN.shaderProcessingContext);
        return uN._name = NN.name, NN.name && VN && (VN.cachedPipelines[NN.name] = uN), eN(uN, NN.vertex, NN.fragment, !!NN.createAsRaw, "", "", NN.rebuildRebind, NN.defines, NN.transformFeedbackVaryings, "", (() => {
          tN(uN, (() => {
            NN.onRenderingStateCompiled?.(uN)
          }))
        })), uN
      } catch (VN) {
        throw uN.c.Error("Error compiling effect"), VN
      }
    }
  },
  44626: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN
    });
    var tN = eN(41280),
      ON = eN(42991),
      VN = eN(44633),
      uN = eN(44641),
      KN = eN(44668);
    class HN {
      static get ShadersRepository() {
        return VN.d.ShadersRepository
      }
      static set ShadersRepository(NN) {
        VN.d.ShadersRepository = NN
      }
      get pC() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new tN.c), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(NN, nN, eN) {
        let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          VN = arguments.length > 4 ? arguments[4] : void 0,
          KN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          FN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          fN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          rN = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          dN = arguments.length > 9 ? arguments[9] : void 0,
          LN = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          BN = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          jN = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new tN.c, this.onErrorObservable = new tN.c, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = NN, this._key = LN;
        const TN = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let hN;
        if (nN.attributes) {
          const NN = nN;
          if (this._engine = eN, this._attributesNames = NN.attributes, this._uniformsNames = NN.uniformsNames.concat(NN.samplers), this._samplerList = NN.samplers.slice(), this.defines = NN.defines, this.onError = NN.onError, this.onCompiled = NN.onCompiled, this._fallbacks = NN.fallbacks, this._indexParameters = NN.indexParameters, this._transformFeedbackVaryings = NN.transformFeedbackVaryings || null, this._multiTarget = !!NN.multiTarget, this._shaderLanguage = NN.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!NN.disableParallelShaderCompilation, NN.uniformBuffersNames) {
            this._uniformBuffersNamesList = NN.uniformBuffersNames.slice();
            for (let nN = 0; nN < NN.uniformBuffersNames.length; nN++) this._uniformBuffersNames[NN.uniformBuffersNames[nN]] = nN
          }
          this._processFinalCode = NN.processFinalCode ?? null, this._processCodeAfterIncludes = NN.processCodeAfterIncludes ?? void 0, jN = NN.extraInitializationsAsync, hN = NN.existingPipelineContext
        } else this._engine = VN, this.defines = null == KN ? "" : KN, this._uniformsNames = eN.concat(ON), this._samplerList = ON ? ON.slice() : [], this._attributesNames = nN, this._uniformBuffersNamesList = [], this._shaderLanguage = BN, this.onError = rN, this.onCompiled = fN, this._indexParameters = dN, this._fallbacks = FN;
        "WEBGL2" === this._engine.shaderPlatformName && (hN = (0, uN.j)(TN, this._engine._gl) ?? hN), this._attributeLocationByName = {}, this.uniqueId = HN._UniqueIdSeed++, hN ? (this._pipelineContext = hN, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, jN).catch((NN => {
          const nN = NN?.message ?? String(NN),
            eN = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${nN}`);
          NN && "string" === typeof NN.stack && (eN.stack = `${eN.message}\nCaused by: ${NN.stack}`), this._processCompilationErrors(eN)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.pC || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tN = arguments.length > 3 ? arguments[3] : void 0;
        tN && await tN(), this._processingContext = eN || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const ON = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: NN ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: VN.d.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: VN.d.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          PuN: this._engine.PuN,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, uN.e)(ON, this.name, this._processFinalCode, ((NN, eN) => {
          this._vertexSourceCode = NN, this._fragmentSourceCode = eN, this._prepareEffect(nN)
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
        return !!this._engine.pC || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      zB() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(NN) {
        return this._attributes[NN]
      }
      getAttributeLocationByName(NN) {
        return this._attributeLocationByName[NN]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(NN) {
        return this._uniformsNames.indexOf(NN)
      }
      getUniform(NN) {
        return this._uniforms[NN]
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
        return await new Promise((NN => {
          this.executeWhenCompiled(NN)
        }))
      }
      executeWhenCompiled(NN) {
        this.isReady() ? NN(this) : (this.onCompileObservable.add((nN => {
          NN(nN)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(NN) {
        (0, KN.f)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (nN => {
          this._processCompilationErrors(nN, NN)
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
            PuN: this._engine.PuN,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(NN, nN, eN, tN) {
        this._isReady = !1, this._vertexSourceCodeOverride = NN, this._fragmentSourceCodeOverride = nN, this.onError = (NN, nN) => {
          tN && tN(nN)
        }, this.onCompiled = () => {
          const NN = this.zB().scenes;
          if (NN)
            for (let nN = 0; nN < NN.length; nN++) NN[nN].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(eN)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(NN) {
        if (this._pipelineContext = NN, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let nN = 0; nN < this._attributesNames.length; nN++) {
            const NN = this._attributesNames[nN];
            this._attributeLocationByName[NN] = this._attributes[nN]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), HN.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = this._pipelineContext;
        this._isReady = !1;
        try {
          const eN = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            tN = eN ? null : this.defines,
            ON = eN ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            VN = eN ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            KN = this._engine;
          this._pipelineContext = (0, uN.h)({
            existingPipelineContext: NN ? nN : null,
            vertex: ON,
            fragment: VN,
            context: "WEBGL2" === KN.shaderPlatformName || "WEBGL1" === KN.shaderPlatformName ? KN._gl : void 0,
            rebuildRebind: (NN, nN, eN, tN) => this._rebuildProgram(NN, nN, eN, tN),
            defines: tN,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: eN,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: eN => {
              nN && !NN && this._engine._deletePipelineContext(nN), eN && this._onRenderingStateCompiled(eN)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(nN)
        } catch (eN) {
          this._processCompilationErrors(eN, nN)
        }
      }
      _getShaderCodeAndErrorLine(NN, nN, eN) {
        const tN = eN ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let ON = null;
        if (nN && NN) {
          const VN = nN.match(tN);
          if (VN && 2 === VN.length) {
            const nN = parseInt(VN[1]),
              tN = NN.split("\n", -1);
            tN.length >= nN && (ON = `Offending line [${nN}] in ${eN?"fragment":"vertex"} code: ${tN[nN-1]}`)
          }
        }
        return [NN, ON]
      }
      _processCompilationErrors(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof NN?.stack ? NN.stack : NN?.message ?? String(NN);
        const eN = this._attributesNames,
          tN = this._fallbacks;
        if (ON.c.Error("Unable to compile effect:"), ON.c.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), ON.c.Error(`Attributes: ${eN.join(" ")}`), ON.c.Error("Defines:\n" + this.defines), HN.LogShaderCodeOnCompilationError) {
          let NN, nN = null,
            eN = null;
          this._pipelineContext?._getVertexShaderCode() && ([NN, nN] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), NN && (ON.c.Error("Vertex code:"), ON.c.Error(NN))), this._pipelineContext?._getFragmentShaderCode() && ([NN, eN] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), NN && (ON.c.Error("Fragment code:"), ON.c.Error(NN))), nN && ON.c.Error(nN), eN && ON.c.Error(eN)
        }
        ON.c.Error("Error: " + this._compilationError);
        const VN = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        nN && (this._pipelineContext = nN, this._isReady = !0, VN()), tN ? (this._pipelineContext = null, tN.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, ON.c.Error("Trying next fallback."), this.defines = tN.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, VN(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, nN || VN())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(NN, nN) {
        this._engine._bindTexture(this._samplers[NN], nN, NN)
      }
      setTexture(NN, nN) {
        this._engine.setTexture(this._samplers[NN], this._uniforms[NN], nN, NN)
      }
      setTextureArray(NN, nN) {
        const eN = NN + "Ex";
        if (-1 === this._samplerList.indexOf(eN + "0")) {
          const tN = this._samplerList.indexOf(NN);
          for (let NN = 1; NN < nN.length; NN++) {
            const nN = eN + (NN - 1).toString();
            this._samplerList.splice(tN + NN, 0, nN)
          }
          let ON = 0;
          for (const NN of this._samplerList) this._samplers[NN] = ON, ON += 1
        }
        this._engine.setTextureArray(this._samplers[NN], this._uniforms[NN], nN, NN)
      }
      bindUniformBuffer(NN, nN) {
        const eN = this._uniformBuffersNames[nN];
        void 0 === eN || HN._BaseCache[eN] === NN && this._engine._features.useUBOBindingCache || (HN._BaseCache[eN] = NN, this._engine.bindUniformBufferBase(NN, eN, nN))
      }
      bindUniformBlock(NN, nN) {
        this._engine.bindUniformBlock(this._pipelineContext, NN, nN)
      }
      setInt(NN, nN) {
        return this._pipelineContext.setInt(NN, nN), this
      }
      setInt2(NN, nN, eN) {
        return this._pipelineContext.setInt2(NN, nN, eN), this
      }
      setInt3(NN, nN, eN, tN) {
        return this._pipelineContext.setInt3(NN, nN, eN, tN), this
      }
      setInt4(NN, nN, eN, tN, ON) {
        return this._pipelineContext.setInt4(NN, nN, eN, tN, ON), this
      }
      setIntArray(NN, nN) {
        return this._pipelineContext.setIntArray(NN, nN), this
      }
      setIntArray2(NN, nN) {
        return this._pipelineContext.setIntArray2(NN, nN), this
      }
      setIntArray3(NN, nN) {
        return this._pipelineContext.setIntArray3(NN, nN), this
      }
      setIntArray4(NN, nN) {
        return this._pipelineContext.setIntArray4(NN, nN), this
      }
      setUInt(NN, nN) {
        return this._pipelineContext.setUInt(NN, nN), this
      }
      setUInt2(NN, nN, eN) {
        return this._pipelineContext.setUInt2(NN, nN, eN), this
      }
      setUInt3(NN, nN, eN, tN) {
        return this._pipelineContext.setUInt3(NN, nN, eN, tN), this
      }
      setUInt4(NN, nN, eN, tN, ON) {
        return this._pipelineContext.setUInt4(NN, nN, eN, tN, ON), this
      }
      setUIntArray(NN, nN) {
        return this._pipelineContext.setUIntArray(NN, nN), this
      }
      setUIntArray2(NN, nN) {
        return this._pipelineContext.setUIntArray2(NN, nN), this
      }
      setUIntArray3(NN, nN) {
        return this._pipelineContext.setUIntArray3(NN, nN), this
      }
      setUIntArray4(NN, nN) {
        return this._pipelineContext.setUIntArray4(NN, nN), this
      }
      setFloatArray(NN, nN) {
        return this._pipelineContext.setArray(NN, nN), this
      }
      setFloatArray2(NN, nN) {
        return this._pipelineContext.setArray2(NN, nN), this
      }
      setFloatArray3(NN, nN) {
        return this._pipelineContext.setArray3(NN, nN), this
      }
      setFloatArray4(NN, nN) {
        return this._pipelineContext.setArray4(NN, nN), this
      }
      setArray(NN, nN) {
        return this._pipelineContext.setArray(NN, nN), this
      }
      setArray2(NN, nN) {
        return this._pipelineContext.setArray2(NN, nN), this
      }
      setArray3(NN, nN) {
        return this._pipelineContext.setArray3(NN, nN), this
      }
      setArray4(NN, nN) {
        return this._pipelineContext.setArray4(NN, nN), this
      }
      setMatrices(NN, nN) {
        return this._pipelineContext.setMatrices(NN, nN), this
      }
      setMatrix(NN, nN) {
        return this._pipelineContext.setMatrix(NN, nN), this
      }
      setMatrix3x3(NN, nN) {
        return this._pipelineContext.setMatrix3x3(NN, nN), this
      }
      setMatrix2x2(NN, nN) {
        return this._pipelineContext.setMatrix2x2(NN, nN), this
      }
      setFloat(NN, nN) {
        return this._pipelineContext.setFloat(NN, nN), this
      }
      setBool(NN, nN) {
        return this._pipelineContext.setInt(NN, nN ? 1 : 0), this
      }
      setVector2(NN, nN) {
        return this._pipelineContext.setVector2(NN, nN), this
      }
      setFloat2(NN, nN, eN) {
        return this._pipelineContext.setFloat2(NN, nN, eN), this
      }
      setVector3(NN, nN) {
        return this._pipelineContext.setVector3(NN, nN), this
      }
      setFloat3(NN, nN, eN, tN) {
        return this._pipelineContext.setFloat3(NN, nN, eN, tN), this
      }
      setVector4(NN, nN) {
        return this._pipelineContext.setVector4(NN, nN), this
      }
      setQuaternion(NN, nN) {
        return this._pipelineContext.setQuaternion(NN, nN), this
      }
      setFloat4(NN, nN, eN, tN, ON) {
        return this._pipelineContext.setFloat4(NN, nN, eN, tN, ON), this
      }
      setColor3(NN, nN) {
        return this._pipelineContext.setColor3(NN, nN), this
      }
      setColor4(NN, nN, eN) {
        return this._pipelineContext.setColor4(NN, nN, eN), this
      }
      setDirectColor4(NN, nN) {
        return this._pipelineContext.setDirectColor4(NN, nN), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (HN.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, uN.k)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        nN && (VN.d.GetShadersStore(tN)[`${NN}PixelShader`] = nN), eN && (VN.d.GetShadersStore(tN)[`${NN}VertexShader`] = eN)
      }
      static ResetCache() {
        HN._BaseCache = {}
      }
    }
    HN.LogShaderCodeOnCompilationError = !0, HN.PersistentMode = !1, HN.AutomaticallyClearCodeCache = !1, HN._UniqueIdSeed = 0, HN._BaseCache = {}, HN.ShadersStore = VN.d.ShadersStore, HN.IncludesShadersStore = VN.d.IncludesShadersStore
  },
  44923: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => fN,
      d: () => iN,
      g: () => JN
    });
    var tN = eN(44626),
      ON = eN(41256),
      VN = eN(41297),
      uN = eN(44901);
    const KN = new ON.d,
      HN = new ON.d,
      FN = new ON.d,
      fN = {
        UW: () => {},
        eyeAtCamera: !0
      };

    function rN(NN, nN, eN) {
      const tN = eN.muN(),
        ON = nN.muN();
      for (let VN = 0; VN < 16; VN++) tN[VN] = ON[VN];
      return tN[12] -= NN.x, tN[13] -= NN.y, tN[14] -= NN.z, eN.markAsUpdated(), eN
    }

    function dN(NN, nN, eN) {
      return (0, VN.j)(nN, HN), rN(NN, HN, FN), (0, VN.j)(FN, eN), eN
    }

    function LN(NN, nN, eN) {
      if (!fN.eyeAtCamera) return dN(NN, nN, eN);
      const tN = eN.muN(),
        ON = nN.muN();
      for (let VN = 0; VN < 16; VN++) tN[VN] = ON[VN];
      return tN[12] = 0, tN[13] = 0, tN[14] = 0, eN.markAsUpdated(), eN
    }

    function BN(NN, nN, eN, tN) {
      return (0, VN.q)(LN(NN, nN, tN), eN, tN), tN
    }

    function jN(NN, nN, eN, tN) {
      return (0, VN.j)(eN, HN), (0, VN.q)(nN, HN, FN), rN(NN, FN, HN), LN(NN, eN, FN), (0, VN.q)(HN, FN, tN), tN
    }

    function TN(NN, nN, eN, tN, ON, uN) {
      return (0, VN.j)(eN, HN), (0, VN.q)(nN, HN, FN), rN(NN, FN, HN), BN(NN, tN, ON, FN), (0, VN.q)(HN, FN, uN), uN
    }

    function hN(NN, nN) {
      const eN = fN.UW();
      if (!eN || KN === nN) return nN;
      KN.updateFlag = nN.updateFlag;
      const tN = eN.floatingOriginOffset;
      switch (NN) {
        case "world":
          return rN(tN, nN, KN);
        case "view":
          return LN(tN, nN, KN);
        case "worldView":
          return jN(tN, nN, eN.getViewMatrix(), KN);
        case "viewProjection":
          return BN(tN, eN.getViewMatrix(), eN.getProjectionMatrix(), KN);
        case "worldViewProjection":
          return TN(tN, nN, eN.getTransformMatrix(), eN.getViewMatrix(), eN.getProjectionMatrix(), KN);
        default:
          if (NN.startsWith("u_")) {
            const ON = NN.toLowerCase();
            if (ON.startsWith("u_worldviewprojection")) return TN(tN, nN, eN.getTransformMatrix(), eN.getViewMatrix(), eN.getProjectionMatrix(), KN);
            if (ON.startsWith("u_viewprojection")) return BN(tN, eN.getViewMatrix(), eN.getProjectionMatrix(), KN);
            if (ON.startsWith("u_worldview")) return jN(tN, nN, eN.getViewMatrix(), KN);
            if (ON.startsWith("u_world")) return rN(tN, nN, KN);
            if (ON.startsWith("u_view")) return LN(tN, nN, KN)
          }
          return nN
      }
    }
    const RN = uN.c,
      XN = tN.d,
      YN = RN.prototype._updateMatrixForUniform,
      gN = tN.d.prototype.setMatrix;

    function JN() {
      tN.d.prototype.setMatrix = gN, XN._setMatrixOverride = void 0, RN.prototype._updateMatrixForUniform = YN, RN.prototype._updateMatrixForUniformOverride = void 0
    }

    function iN() {
      XN.prototype._setMatrixOverride = gN, XN.prototype.setMatrix = function(NN, nN) {
        return this._setMatrixOverride(NN, hN(NN, nN)), this
      }, RN.prototype._updateMatrixForUniformOverride = YN, RN.prototype._updateMatrixForUniform = function(NN, nN) {
        this._updateMatrixForUniformOverride(NN, hN(NN, nN))
      }
    }
  },
  44894: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      f: () => ON
    });
    var tN = eN(44886);

    function ON(NN, nN) {
      nN.WHITEBALANCE && NN.push("whiteBalanceMatrix"), nN.EXPOSURE && NN.push("exposureLinear"), nN.CONTRAST && NN.push("contrast"), nN.COLORGRADING && NN.push("colorTransformSettings"), (nN.VIGNETTE || nN.DITHER) && NN.push("vInverseScreenSize"), nN.VIGNETTE && (NN.push("vignetteSettings1"), NN.push("vignetteSettings2")), nN.COLORCURVES && (0, tN.b)(NN), nN.DITHER && NN.push("ditherIntensity")
    }

    function VN(NN, nN) {
      nN.COLORGRADING && NN.push("txColorTransform")
    }
  },
  44883: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => sN,
      f: () => yN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(41280),
      uN = eN(41365),
      KN = eN(41289),
      HN = eN(41256);
    const FN = [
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
      fN = 1e6 / FN[FN.length - 1][0],
      rN = 150;

    function dN(NN, nN) {
      const eN = Number.isNaN(NN) ? fN : Math.max(NN, fN),
        tN = (0, KN.Clamp)(1e6 / eN, FN[0][0], FN[FN.length - 1][0]);
      let ON = 0,
        VN = FN.length - 1;
      for (; VN - ON > 1;) {
        const NN = ON + VN >> 1;
        FN[NN][0] <= tN ? ON = NN : VN = NN
      }
      const uN = ON,
        [dN, LN, BN, jN] = FN[uN],
        [TN, hN, RN, XN] = FN[uN + 1],
        YN = (tN - dN) / (TN - dN),
        gN = HN.p.Lerp(new HN.p(LN, BN), new HN.p(hN, RN), YN),
        JN = HN.p.Normalize(new HN.p(1, jN)),
        iN = HN.p.Normalize(new HN.p(1, XN)),
        wN = HN.p.Normalize(HN.p.Lerp(JN, iN, YN)),
        ZN = (0, KN.Clamp)(nN, -150, rN);
      gN.IFN(wN.scale(ZN / 3e3));
      const bN = 2 * gN.x - 8 * gN.y + 4,
        GN = 3 * gN.x / bN,
        sN = 2 * gN.y / bN;
      return new HN.q(GN / sN, 1, (1 - GN - sN) / sN)
    }
    const LN = HN.d.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      BN = HN.d.Invert(LN);

    function jN(NN, nN) {
      const eN = nN > 0 ? NN / nN : 10;
      return (0, KN.Clamp)(eN, .1, 10)
    }

    function TN(NN, nN) {
      const eN = HN.q.TransformNormal(NN, LN),
        tN = HN.q.TransformNormal(nN, LN),
        ON = HN.d.FromArray([jN(tN.x, eN.x), 0, 0, 0, 0, jN(tN.y, eN.y), 0, 0, 0, 0, jN(tN.z, eN.z), 0, 0, 0, 0, 1]);
      return LN.multiply(ON).multiply(BN)
    }
    const hN = new HN.q(.95047, 1, 1.08883),
      RN = HN.d.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(TN(hN, dN(6500, 0))),
      XN = HN.d.Invert(RN),
      YN = HN.q.TransformNormal(new HN.q(1, 1, 1), RN);
    var gN = eN(44795),
      JN = eN(44886);
    let iN = (() => {
      var NN;
      let nN, eN, VN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN = [],
        hN = [],
        RN = [],
        XN = [],
        YN = [],
        iN = [],
        wN = [],
        ZN = [],
        bN = [],
        GN = [],
        sN = [],
        cN = [],
        oN = [],
        yN = [],
        CN = [],
        MN = [],
        DN = [],
        pN = [],
        vN = [],
        IN = [],
        SN = [],
        kN = [],
        UN = [],
        QN = [];
      return NN = class {
        constructor() {
          this._dirty = !0, this._tempColor = new uN.f(0, 0, 0, 0), this._globalCurve = new uN.f(0, 0, 0, 0), this._highlightsCurve = new uN.f(0, 0, 0, 0), this._midtonesCurve = new uN.f(0, 0, 0, 0), this._shadowsCurve = new uN.f(0, 0, 0, 0), this._positiveCurve = new uN.f(0, 0, 0, 0), this._negativeCurve = new uN.f(0, 0, 0, 0), this._globalHue = (0, tN.m)(this, TN, 30), this._globalDensity = ((0, tN.m)(this, hN), (0, tN.m)(this, RN, 0)), this._globalSaturation = ((0, tN.m)(this, XN), (0, tN.m)(this, YN, 0)), this._globalExposure = ((0, tN.m)(this, iN), (0, tN.m)(this, wN, 0)), this._highlightsHue = ((0, tN.m)(this, ZN), (0, tN.m)(this, bN, 30)), this._highlightsDensity = ((0, tN.m)(this, GN), (0, tN.m)(this, sN, 0)), this._highlightsSaturation = ((0, tN.m)(this, cN), (0, tN.m)(this, oN, 0)), this._highlightsExposure = ((0, tN.m)(this, yN), (0, tN.m)(this, CN, 0)), this._midtonesHue = ((0, tN.m)(this, MN), (0, tN.m)(this, DN, 30)), this._midtonesDensity = ((0, tN.m)(this, pN), (0, tN.m)(this, vN, 0)), this._midtonesSaturation = ((0, tN.m)(this, IN), (0, tN.m)(this, SN, 0)), this._midtonesExposure = ((0, tN.m)(this, kN), (0, tN.m)(this, UN, 0)), this._shadowsHue = ((0, tN.m)(this, QN), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(NN) {
          this._globalHue = NN, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(NN) {
          this._globalDensity = NN, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(NN) {
          this._globalSaturation = NN, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(NN) {
          this._globalExposure = NN, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(NN) {
          this._highlightsHue = NN, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(NN) {
          this._highlightsDensity = NN, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(NN) {
          this._highlightsSaturation = NN, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(NN) {
          this._highlightsExposure = NN, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(NN) {
          this._midtonesHue = NN, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(NN) {
          this._midtonesDensity = NN, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(NN) {
          this._midtonesSaturation = NN, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(NN) {
          this._midtonesExposure = NN, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(NN) {
          this._shadowsHue = NN, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(NN) {
          this._shadowsDensity = NN, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(NN) {
          this._shadowsSaturation = NN, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(NN) {
          this._shadowsExposure = NN, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(nN, eN, tN, ON, VN) {
          null != nN && (nN = NN._Clamp(nN, 0, 360), eN = NN._Clamp(eN, -100, 100), tN = NN._Clamp(tN, -100, 100), ON = NN._Clamp(ON, -100, 100), eN = NN._ApplyColorGradingSliderNonlinear(eN), eN *= .5, ON = NN._ApplyColorGradingSliderNonlinear(ON), eN < 0 && (eN *= -1, nN = (nN + 180) % 360), NN._FromHSBToRef(nN, eN, 50 + .25 * ON, VN), VN.scaleToRef(2, VN), VN.a = 1 + .01 * tN)
        }
        static _ApplyColorGradingSliderNonlinear(NN) {
          NN /= 100;
          let nN = Math.abs(NN);
          return nN = Math.pow(nN, 2), NN < 0 && (nN *= -1), nN *= 100, nN
        }
        static _FromHSBToRef(nN, eN, tN, ON) {
          let VN = NN._Clamp(nN, 0, 360);
          const uN = NN._Clamp(eN / 100, 0, 1),
            KN = NN._Clamp(tN / 100, 0, 1);
          if (0 === uN) ON.r = KN, ON.g = KN, ON.b = KN;
          else {
            VN /= 60;
            const NN = Math.floor(VN),
              nN = VN - NN,
              eN = KN * (1 - uN),
              tN = KN * (1 - uN * nN),
              HN = KN * (1 - uN * (1 - nN));
            switch (NN) {
              case 0:
                ON.r = KN, ON.g = HN, ON.b = eN;
                break;
              case 1:
                ON.r = tN, ON.g = KN, ON.b = eN;
                break;
              case 2:
                ON.r = eN, ON.g = KN, ON.b = HN;
                break;
              case 3:
                ON.r = eN, ON.g = tN, ON.b = KN;
                break;
              case 4:
                ON.r = HN, ON.g = eN, ON.b = KN;
                break;
              default:
                ON.r = KN, ON.g = eN, ON.b = tN
            }
          }
          ON.a = 1
        }
        static _Clamp(NN, nN, eN) {
          return Math.min(Math.max(NN, nN), eN)
        }
        clone() {
          return gN.b.Clone((() => new NN), this)
        }
        serialize() {
          return gN.b.Serialize(this)
        }
        _bind(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), NN && (NN.setFloat4(nN, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), NN.setFloat4(eN, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), NN.setFloat4(tN, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const uN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        nN = [(0, ON.A)()], eN = [(0, ON.A)()], VN = [(0, ON.A)()], KN = [(0, ON.A)()], HN = [(0, ON.A)()], FN = [(0, ON.A)()], fN = [(0, ON.A)()], rN = [(0, ON.A)()], dN = [(0, ON.A)()], LN = [(0, ON.A)()], BN = [(0, ON.A)()], jN = [(0, ON.A)()], (0, tN.i)(null, null, nN, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: NN => "_globalHue" in NN,
            get: NN => NN._globalHue,
            set: (NN, nN) => {
              NN._globalHue = nN
            }
          },
          metadata: uN
        }, TN, hN), (0, tN.i)(null, null, eN, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: NN => "_globalDensity" in NN,
            get: NN => NN._globalDensity,
            set: (NN, nN) => {
              NN._globalDensity = nN
            }
          },
          metadata: uN
        }, RN, XN), (0, tN.i)(null, null, VN, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: NN => "_globalSaturation" in NN,
            get: NN => NN._globalSaturation,
            set: (NN, nN) => {
              NN._globalSaturation = nN
            }
          },
          metadata: uN
        }, YN, iN), (0, tN.i)(null, null, KN, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: NN => "_globalExposure" in NN,
            get: NN => NN._globalExposure,
            set: (NN, nN) => {
              NN._globalExposure = nN
            }
          },
          metadata: uN
        }, wN, ZN), (0, tN.i)(null, null, HN, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: NN => "_highlightsHue" in NN,
            get: NN => NN._highlightsHue,
            set: (NN, nN) => {
              NN._highlightsHue = nN
            }
          },
          metadata: uN
        }, bN, GN), (0, tN.i)(null, null, FN, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: NN => "_highlightsDensity" in NN,
            get: NN => NN._highlightsDensity,
            set: (NN, nN) => {
              NN._highlightsDensity = nN
            }
          },
          metadata: uN
        }, sN, cN), (0, tN.i)(null, null, fN, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: NN => "_highlightsSaturation" in NN,
            get: NN => NN._highlightsSaturation,
            set: (NN, nN) => {
              NN._highlightsSaturation = nN
            }
          },
          metadata: uN
        }, oN, yN), (0, tN.i)(null, null, rN, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: NN => "_highlightsExposure" in NN,
            get: NN => NN._highlightsExposure,
            set: (NN, nN) => {
              NN._highlightsExposure = nN
            }
          },
          metadata: uN
        }, CN, MN), (0, tN.i)(null, null, dN, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: NN => "_midtonesHue" in NN,
            get: NN => NN._midtonesHue,
            set: (NN, nN) => {
              NN._midtonesHue = nN
            }
          },
          metadata: uN
        }, DN, pN), (0, tN.i)(null, null, LN, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: NN => "_midtonesDensity" in NN,
            get: NN => NN._midtonesDensity,
            set: (NN, nN) => {
              NN._midtonesDensity = nN
            }
          },
          metadata: uN
        }, vN, IN), (0, tN.i)(null, null, BN, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: NN => "_midtonesSaturation" in NN,
            get: NN => NN._midtonesSaturation,
            set: (NN, nN) => {
              NN._midtonesSaturation = nN
            }
          },
          metadata: uN
        }, SN, kN), (0, tN.i)(null, null, jN, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: NN => "_midtonesExposure" in NN,
            get: NN => NN._midtonesExposure,
            set: (NN, nN) => {
              NN._midtonesExposure = nN
            }
          },
          metadata: uN
        }, UN, QN), uN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uN
        })
      })(), NN.PrepareUniforms = JN.b, NN
    })();

    function wN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      NN._bind(nN, eN, tN, ON)
    }
    var ZN = eN(44715),
      bN = eN(44894),
      GN = eN(41304);
    let sN = (() => {
        var NN;
        let nN, eN, FN, LN, BN, jN, hN, JN, GN, sN, cN, oN, yN, CN, MN, DN, pN, vN, IN, SN, kN, UN, QN, lN, xN, aN, PN, EN, mN = [],
          WN = [],
          zN = [],
          qN = [],
          AN = [],
          Nn = [],
          nn = [],
          en = [],
          tn = [],
          On = [],
          Vn = [],
          un = [],
          Kn = [],
          Hn = [],
          Fn = [],
          fn = [],
          rn = [],
          dn = [],
          Ln = [],
          Bn = [],
          jn = [],
          Tn = [],
          hn = [],
          Rn = [],
          Xn = [],
          Yn = [],
          gn = [],
          Jn = [],
          wn = [],
          Zn = [],
          bn = [],
          Gn = [],
          sn = [],
          cn = [],
          yn = [],
          Cn = [],
          Mn = [],
          Dn = [],
          pn = [],
          vn = [],
          In = [],
          Sn = [],
          kn = [],
          Un = [],
          Qn = [],
          xn = [],
          an = [],
          Pn = [],
          En = [],
          mn = [],
          Wn = [],
          zn = [],
          qn = [],
          An = [],
          Ne = [],
          ne = [];
        return NN = class {
          constructor() {
            this.colorCurves = (0, tN.m)(this, mN, new iN), this._colorCurvesEnabled = ((0, tN.m)(this, WN), (0, tN.m)(this, zN, !1)), this._colorGradingTexture = ((0, tN.m)(this, qN), (0, tN.m)(this, AN, void 0)), this._colorGradingEnabled = ((0, tN.m)(this, Nn), (0, tN.m)(this, nn, !1)), this._colorGradingWithGreenDepth = ((0, tN.m)(this, en), (0, tN.m)(this, tn, !0)), this._colorGradingBGR = ((0, tN.m)(this, On), (0, tN.m)(this, Vn, !0)), this._exposure = ((0, tN.m)(this, un), (0, tN.m)(this, Kn, 1)), this._toneMappingEnabled = ((0, tN.m)(this, Hn), (0, tN.m)(this, Fn, !1)), this._toneMappingType = ((0, tN.m)(this, fn), (0, tN.m)(this, rn, NN.TONEMAPPING_STANDARD)), this._contrast = ((0, tN.m)(this, dn), (0, tN.m)(this, Ln, 1)), this._whiteBalanceEnabled = ((0, tN.m)(this, Bn), (0, tN.m)(this, jn, !1)), this._temperature = ((0, tN.m)(this, Tn), (0, tN.m)(this, hn, 6500)), this._tint = ((0, tN.m)(this, Rn), (0, tN.m)(this, Xn, 0)), this._whiteBalanceMatrix = ((0, tN.m)(this, Yn), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, tN.m)(this, gn, 0), this.vignetteCenterX = ((0, tN.m)(this, Jn), (0, tN.m)(this, wn, 0)), this.vignetteCenterY = ((0, tN.m)(this, Zn), (0, tN.m)(this, bn, 0)), this.vignetteWeight = ((0, tN.m)(this, Gn), (0, tN.m)(this, sn, 1.5)), this.vignetteColor = ((0, tN.m)(this, cn), (0, tN.m)(this, yn, new uN.f(0, 0, 0, 0))), this.vignetteCameraFov = ((0, tN.m)(this, Cn), (0, tN.m)(this, Mn, .5)), this._vignetteBlendMode = ((0, tN.m)(this, Dn), (0, tN.m)(this, pn, NN.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, tN.m)(this, vn), (0, tN.m)(this, In, !1)), this._ditheringEnabled = ((0, tN.m)(this, Sn), (0, tN.m)(this, kn, !1)), this._ditheringIntensity = ((0, tN.m)(this, Un), (0, tN.m)(this, Qn, 1 / 255)), this._skipFinalColorClamp = ((0, tN.m)(this, xn), (0, tN.m)(this, an, !1)), this._applyByPostProcess = ((0, tN.m)(this, Pn), (0, tN.m)(this, En, !1)), this._isEnabled = ((0, tN.m)(this, mn), (0, tN.m)(this, Wn, !0)), this.outputTextureWidth = ((0, tN.m)(this, zn), (0, tN.m)(this, qn, 0)), this.outputTextureHeight = ((0, tN.m)(this, An), (0, tN.m)(this, Ne, 0)), this.onUpdateParameters = ((0, tN.m)(this, ne), new VN.c)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(NN) {
            this._colorCurvesEnabled !== NN && (this._colorCurvesEnabled = NN, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(NN) {
            this._colorGradingTexture !== NN && (this._colorGradingTexture = NN, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(NN) {
            this._colorGradingEnabled !== NN && (this._colorGradingEnabled = NN, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(NN) {
            this._colorGradingWithGreenDepth !== NN && (this._colorGradingWithGreenDepth = NN, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(NN) {
            this._colorGradingBGR !== NN && (this._colorGradingBGR = NN, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(NN) {
            this._exposure !== NN && (this._exposure = NN, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(NN) {
            this._toneMappingEnabled !== NN && (this._toneMappingEnabled = NN, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(NN) {
            this._toneMappingType !== NN && (this._toneMappingType = NN, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(NN) {
            this._contrast !== NN && (this._contrast = NN, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(NN) {
            this._whiteBalanceEnabled !== NN && (this._whiteBalanceEnabled = NN, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(NN) {
            NN = Number.isNaN(NN) ? fN : Math.max(NN, fN), this._temperature !== NN && (this._temperature = NN, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(NN) {
            NN = (0, KN.Clamp)(NN, -150, rN), this._tint !== NN && (this._tint = NN, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(NN, nN) {
              const eN = TN(dN(NN, nN), YN),
                tN = RN.multiply(eN).multiply(XN);
              return HN.d.GetAsMatrix3x3(tN)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(NN) {
            this.vignetteCenterY = NN
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(NN) {
            this.vignetteCenterX = NN
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(NN) {
            this._vignetteBlendMode !== NN && (this._vignetteBlendMode = NN, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(NN) {
            this._vignetteEnabled !== NN && (this._vignetteEnabled = NN, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(NN) {
            this._ditheringEnabled !== NN && (this._ditheringEnabled = NN, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(NN) {
            this._ditheringIntensity !== NN && (this._ditheringIntensity = NN, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(NN) {
            this._skipFinalColorClamp !== NN && (this._skipFinalColorClamp = NN, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(NN) {
            this._applyByPostProcess !== NN && (this._applyByPostProcess = NN, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(NN) {
            this._isEnabled !== NN && (this._isEnabled = NN, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(nN) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return nN.WHITEBALANCE = !1, nN.VIGNETTE = !1, nN.TONEMAPPING = 0, nN.CONTRAST = !1, nN.EXPOSURE = !1, nN.COLORCURVES = !1, nN.COLORGRADING = !1, nN.COLORGRADING3D = !1, nN.DITHER = !1, nN.IMAGEPROCESSING = !1, nN.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(nN.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (nN.WHITEBALANCE = this._whiteBalanceEnabled, nN.VIGNETTE = this.vignetteEnabled, nN.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === NN._VIGNETTEMODE_MULTIPLY, nN.VIGNETTEBLENDMODEOPAQUE = !nN.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case NN.TONEMAPPING_KHR_PBR_NEUTRAL:
                nN.TONEMAPPING = 3;
                break;
              case NN.TONEMAPPING_ACES:
                nN.TONEMAPPING = 2;
                break;
              default:
                nN.TONEMAPPING = 1
            } else nN.TONEMAPPING = 0;
            nN.CONTRAST = 1 !== this.contrast, nN.EXPOSURE = 1 !== this.exposure, nN.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, nN.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, nN.COLORGRADING ? nN.COLORGRADING3D = this.colorGradingTexture.is3D : nN.COLORGRADING3D = !1, nN.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, nN.SAMPLER3DBGRMAP = this.colorGradingBGR, nN.DITHER = this._ditheringEnabled, nN.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, nN.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, nN.IMAGEPROCESSING = nN.WHITEBALANCE || nN.VIGNETTE || !!nN.TONEMAPPING || nN.CONTRAST || nN.EXPOSURE || nN.COLORCURVES || nN.COLORGRADING || nN.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(NN, nN) {
            if (this._whiteBalanceEnabled && NN.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && wN(this.colorCurves, NN), this._vignetteEnabled || this._ditheringEnabled) {
              const eN = 1 / (this.outputTextureWidth || NN.zB().getRenderWidth()),
                tN = 1 / (this.outputTextureHeight || NN.zB().getRenderHeight());
              if (NN.setFloat2("vInverseScreenSize", eN, tN), this._ditheringEnabled && NN.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const ON = null != nN ? nN : tN / eN;
                let VN = Math.tan(.5 * this.vignetteCameraFov),
                  uN = VN * ON;
                const KN = Math.sqrt(uN * VN);
                uN = (0, ZN.m)(uN, KN, this.vignetteStretch), VN = (0, ZN.m)(VN, KN, this.vignetteStretch), NN.setFloat4("vignetteSettings1", uN, VN, -uN * this.vignetteCenterX, -VN * this.vignetteCenterY);
                const HN = -2 * this.vignetteWeight;
                NN.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, HN)
              }
            }
            if (NN.setFloat("exposureLinear", this.exposure), NN.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              NN.setTexture("txColorTransform", this.colorGradingTexture);
              const nN = this.colorGradingTexture.getSize().height;
              NN.setFloat4("colorTransformSettings", (nN - 1) / nN, .5 / nN, nN, this.colorGradingTexture.level)
            }
          }
          clone() {
            return gN.b.Clone((() => new NN), this)
          }
          serialize() {
            return gN.b.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          nN = [(0, ON.g)()], eN = [(0, ON.A)()], FN = [(0, ON.u)("colorGradingTexture")], LN = [(0, ON.A)()], BN = [(0, ON.A)()], jN = [(0, ON.A)()], hN = [(0, ON.A)()], JN = [(0, ON.A)()], GN = [(0, ON.A)()], sN = [(0, ON.A)()], cN = [(0, ON.A)()], oN = [(0, ON.A)()], yN = [(0, ON.A)()], CN = [(0, ON.A)()], MN = [(0, ON.A)()], DN = [(0, ON.A)()], pN = [(0, ON.A)()], vN = [(0, ON.j)()], IN = [(0, ON.A)()], SN = [(0, ON.A)()], kN = [(0, ON.A)()], UN = [(0, ON.A)()], QN = [(0, ON.A)()], lN = [(0, ON.A)()], xN = [(0, ON.A)()], aN = [(0, ON.A)()], PN = [(0, ON.A)()], EN = [(0, ON.A)()], (0, tN.i)(null, null, nN, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: NN => "colorCurves" in NN,
              get: NN => NN.colorCurves,
              set: (NN, nN) => {
                NN.colorCurves = nN
              }
            },
            metadata: VN
          }, mN, WN), (0, tN.i)(null, null, eN, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: NN => "_colorCurvesEnabled" in NN,
              get: NN => NN._colorCurvesEnabled,
              set: (NN, nN) => {
                NN._colorCurvesEnabled = nN
              }
            },
            metadata: VN
          }, zN, qN), (0, tN.i)(null, null, FN, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "_colorGradingTexture" in NN,
              get: NN => NN._colorGradingTexture,
              set: (NN, nN) => {
                NN._colorGradingTexture = nN
              }
            },
            metadata: VN
          }, AN, Nn), (0, tN.i)(null, null, LN, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: NN => "_colorGradingEnabled" in NN,
              get: NN => NN._colorGradingEnabled,
              set: (NN, nN) => {
                NN._colorGradingEnabled = nN
              }
            },
            metadata: VN
          }, nn, en), (0, tN.i)(null, null, BN, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: NN => "_colorGradingWithGreenDepth" in NN,
              get: NN => NN._colorGradingWithGreenDepth,
              set: (NN, nN) => {
                NN._colorGradingWithGreenDepth = nN
              }
            },
            metadata: VN
          }, tn, On), (0, tN.i)(null, null, jN, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: NN => "_colorGradingBGR" in NN,
              get: NN => NN._colorGradingBGR,
              set: (NN, nN) => {
                NN._colorGradingBGR = nN
              }
            },
            metadata: VN
          }, Vn, un), (0, tN.i)(null, null, hN, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: NN => "_exposure" in NN,
              get: NN => NN._exposure,
              set: (NN, nN) => {
                NN._exposure = nN
              }
            },
            metadata: VN
          }, Kn, Hn), (0, tN.i)(null, null, JN, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: NN => "_toneMappingEnabled" in NN,
              get: NN => NN._toneMappingEnabled,
              set: (NN, nN) => {
                NN._toneMappingEnabled = nN
              }
            },
            metadata: VN
          }, Fn, fn), (0, tN.i)(null, null, GN, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: NN => "_toneMappingType" in NN,
              get: NN => NN._toneMappingType,
              set: (NN, nN) => {
                NN._toneMappingType = nN
              }
            },
            metadata: VN
          }, rn, dn), (0, tN.i)(null, null, sN, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: NN => "_contrast" in NN,
              get: NN => NN._contrast,
              set: (NN, nN) => {
                NN._contrast = nN
              }
            },
            metadata: VN
          }, Ln, Bn), (0, tN.i)(null, null, cN, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: NN => "_whiteBalanceEnabled" in NN,
              get: NN => NN._whiteBalanceEnabled,
              set: (NN, nN) => {
                NN._whiteBalanceEnabled = nN
              }
            },
            metadata: VN
          }, jn, Tn), (0, tN.i)(null, null, oN, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: NN => "_temperature" in NN,
              get: NN => NN._temperature,
              set: (NN, nN) => {
                NN._temperature = nN
              }
            },
            metadata: VN
          }, hn, Rn), (0, tN.i)(null, null, yN, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: NN => "_tint" in NN,
              get: NN => NN._tint,
              set: (NN, nN) => {
                NN._tint = nN
              }
            },
            metadata: VN
          }, Xn, Yn), (0, tN.i)(null, null, CN, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: NN => "vignetteStretch" in NN,
              get: NN => NN.vignetteStretch,
              set: (NN, nN) => {
                NN.vignetteStretch = nN
              }
            },
            metadata: VN
          }, gn, Jn), (0, tN.i)(null, null, MN, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: NN => "vignetteCenterX" in NN,
              get: NN => NN.vignetteCenterX,
              set: (NN, nN) => {
                NN.vignetteCenterX = nN
              }
            },
            metadata: VN
          }, wn, Zn), (0, tN.i)(null, null, DN, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: NN => "vignetteCenterY" in NN,
              get: NN => NN.vignetteCenterY,
              set: (NN, nN) => {
                NN.vignetteCenterY = nN
              }
            },
            metadata: VN
          }, bn, Gn), (0, tN.i)(null, null, pN, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: NN => "vignetteWeight" in NN,
              get: NN => NN.vignetteWeight,
              set: (NN, nN) => {
                NN.vignetteWeight = nN
              }
            },
            metadata: VN
          }, sn, cn), (0, tN.i)(null, null, vN, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "vignetteColor" in NN,
              get: NN => NN.vignetteColor,
              set: (NN, nN) => {
                NN.vignetteColor = nN
              }
            },
            metadata: VN
          }, yn, Cn), (0, tN.i)(null, null, IN, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: NN => "vignetteCameraFov" in NN,
              get: NN => NN.vignetteCameraFov,
              set: (NN, nN) => {
                NN.vignetteCameraFov = nN
              }
            },
            metadata: VN
          }, Mn, Dn), (0, tN.i)(null, null, SN, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: NN => "_vignetteBlendMode" in NN,
              get: NN => NN._vignetteBlendMode,
              set: (NN, nN) => {
                NN._vignetteBlendMode = nN
              }
            },
            metadata: VN
          }, pn, vn), (0, tN.i)(null, null, kN, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: NN => "_vignetteEnabled" in NN,
              get: NN => NN._vignetteEnabled,
              set: (NN, nN) => {
                NN._vignetteEnabled = nN
              }
            },
            metadata: VN
          }, In, Sn), (0, tN.i)(null, null, UN, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: NN => "_ditheringEnabled" in NN,
              get: NN => NN._ditheringEnabled,
              set: (NN, nN) => {
                NN._ditheringEnabled = nN
              }
            },
            metadata: VN
          }, kn, Un), (0, tN.i)(null, null, QN, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: NN => "_ditheringIntensity" in NN,
              get: NN => NN._ditheringIntensity,
              set: (NN, nN) => {
                NN._ditheringIntensity = nN
              }
            },
            metadata: VN
          }, Qn, xn), (0, tN.i)(null, null, lN, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: NN => "_skipFinalColorClamp" in NN,
              get: NN => NN._skipFinalColorClamp,
              set: (NN, nN) => {
                NN._skipFinalColorClamp = nN
              }
            },
            metadata: VN
          }, an, Pn), (0, tN.i)(null, null, xN, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: NN => "_applyByPostProcess" in NN,
              get: NN => NN._applyByPostProcess,
              set: (NN, nN) => {
                NN._applyByPostProcess = nN
              }
            },
            metadata: VN
          }, En, mn), (0, tN.i)(null, null, aN, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: NN => "_isEnabled" in NN,
              get: NN => NN._isEnabled,
              set: (NN, nN) => {
                NN._isEnabled = nN
              }
            },
            metadata: VN
          }, Wn, zn), (0, tN.i)(null, null, PN, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: NN => "outputTextureWidth" in NN,
              get: NN => NN.outputTextureWidth,
              set: (NN, nN) => {
                NN.outputTextureWidth = nN
              }
            },
            metadata: VN
          }, qn, An), (0, tN.i)(null, null, EN, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: NN => "outputTextureHeight" in NN,
              get: NN => NN.outputTextureHeight,
              set: (NN, nN) => {
                NN.outputTextureHeight = nN
              }
            },
            metadata: VN
          }, Ne, ne), VN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: VN
          })
        })(), NN.TONEMAPPING_STANDARD = 0, NN.TONEMAPPING_ACES = 1, NN.TONEMAPPING_KHR_PBR_NEUTRAL = 2, NN.PrepareUniforms = bN.f, NN.PrepareSamplers = bN.d, NN._VIGNETTEMODE_MULTIPLY = 0, NN._VIGNETTEMODE_OPAQUE = 1, NN
      })(),
      cN = !1;

    function oN(NN) {
      const nN = gN.b.Parse((() => new sN), NN, null, null);
      return void 0 !== NN.vignetteCentreX && (nN.vignetteCenterX = NN.vignetteCentreX), void 0 !== NN.vignetteCentreY && (nN.vignetteCenterY = NN.vignetteCentreY), nN
    }

    function yN() {
      cN || (cN = !0, sN.Parse = oN, gN.b._ImageProcessingConfigurationParser = oN, (0, GN.e)("BABYLON.ImageProcessingConfiguration", sN))
    }
  },
  44901: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(42991),
      ON = eN(44874);
    class VN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 ? arguments[3] : void 0,
          ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          VN = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = NN, this._noUBO = !NN.supportsUniformBuffers || ON, this._dynamic = eN, this._name = tN ?? "no-name", this._data = nN || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === VN && this._engine._features.trackUbosInFrame || !0 === VN) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.OtN = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.OtN = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(NN) {
        let nN;
        if (nN = NN <= 2 ? NN : 4, this._uniformLocationPointer % nN !== 0) {
          const NN = this._uniformLocationPointer;
          this._uniformLocationPointer += nN - this._uniformLocationPointer % nN;
          const eN = this._uniformLocationPointer - NN;
          for (let nN = 0; nN < eN; nN++) this._data.push(0)
        }
      }
      addUniform(NN, nN) {
        let eN, tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (tN > 0 && "number" === typeof nN && (this._uniformArraySizes[NN] = {
            strideSize: nN,
            arraySize: tN
          }), void 0 === this._uniformLocations[NN] && (this._uniformNames.push(NN), !this._noUBO)) {
          if (tN > 0) {
            if (nN instanceof Array) throw "addUniform should not be use with Array in UBO: " + NN;
            if (this._fillAlignment(4), 16 == nN) nN *= tN;
            else {
              nN = nN * tN + (4 - nN) * tN
            }
            eN = [];
            for (let NN = 0; NN < nN; NN++) eN.push(0)
          } else {
            if (nN instanceof Array) eN = nN, nN = eN.length;
            else {
              eN = [];
              for (let NN = 0; NN < nN; NN++) eN.push(0)
            }
            this._fillAlignment(nN)
          }
          this._uniformSizes[NN] = nN, this._uniformLocations[NN] = this._uniformLocationPointer, this._uniformLocationPointer += nN;
          for (let NN = 0; NN < nN; NN++) this._data.push(eN[NN]);
          this._needSync = !0
        }
      }
      addMatrix(NN, nN) {
        this.addUniform(NN, Array.prototype.slice.call(nN.muN()))
      }
      addFloat2(NN, nN, eN) {
        const tN = [nN, eN];
        this.addUniform(NN, tN)
      }
      addFloat3(NN, nN, eN, tN) {
        const ON = [nN, eN, tN];
        this.addUniform(NN, ON)
      }
      addColor3(NN, nN) {
        const eN = [nN.r, nN.g, nN.b];
        this.addUniform(NN, eN)
      }
      addColor4(NN, nN, eN) {
        const tN = [nN.r, nN.g, nN.b, eN];
        this.addUniform(NN, tN)
      }
      addVector3(NN, nN) {
        const eN = [nN.x, nN.y, nN.z];
        this.addUniform(NN, eN)
      }
      addMatrix3x3(NN) {
        this.addUniform(NN, 12)
      }
      addMatrix2x2(NN) {
        this.addUniform(NN, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const NN = [];
        let nN = 0;
        for (const eN in this._uniformLocations)
          if (NN.push(eN), 10 === ++nN) break;
        return NN.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const NN of this._ownerListsBySlot.values()) this._removeOwnerBacklink(NN);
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
      set name(NN) {
        this._name = NN
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(NN, nN) {
        for (let eN = 0; eN < NN.length; ++eN)
          if (NN[eN] !== nN[eN]) return !1;
        return !0
      }
      _copyBuffer(NN, nN) {
        for (let eN = 0; eN < NN.length; ++eN) nN[eN] = NN[eN]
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
      _updateOwnerKeyed(NN) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let nN = this._slotByOwner.get(NN);
        if (void 0 === nN && (nN = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(NN, nN), this._ownerCount++, NN._uniformBuffersWithOwnedSlot || (NN._uniformBuffersWithOwnedSlot = []), NN._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(nN, NN._uniformBuffersWithOwnedSlot)), this._slotGeneration[nN] === this._dataGeneration) return this._bufferIndex = nN, this._buffer = this._buffers[nN][0], this.bindUniformBuffer(), this._slotFrameId[nN] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const eN = this._buffers[nN][1];
        this._slotFrameId[nN] === this._currentFrameId && eN && !this._buffersEqual(this._bufferData, eN) && (nN = this._takeFreeSlot(!1)), this._bufferIndex = nN, this._buffer = this._buffers[nN][0], this.bindUniformBuffer();
        const tN = this._buffers[nN][1];
        tN && this._buffersEqual(this._bufferData, tN) || (tN && this._copyBuffer(this._bufferData, tN), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[nN] = this._currentFrameId, this._slotGeneration[nN] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(NN) {
        for (let eN = 0; eN < this._freeSlots.length; ++eN) {
          const nN = this._freeSlots[eN];
          if (this._slotFrameId[nN] !== this._currentFrameId) return NN && (this._freeSlots[eN] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), nN
        }
        this._rebuild();
        const nN = this._buffers.length - 1;
        return NN || this._freeSlots.push(nN), nN
      }
      _releaseOwnerSlot(NN) {
        const nN = this._slotByOwner?.get(NN);
        if (void 0 === nN) return;
        this._slotByOwner.delete(NN);
        const eN = this._ownerListsBySlot.get(nN);
        eN && (this._removeOwnerBacklink(eN), this._ownerListsBySlot.delete(nN)), this._ownerCount--, this._freeSlots.push(nN)
      }
      _removeOwnerBacklink(NN) {
        const nN = NN.indexOf(this); - 1 !== nN && (NN[nN] = NN[NN.length - 1], NN.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(NN, nN, eN) {
        this._checkNewFrame();
        let ON = this._uniformLocations[NN];
        if (void 0 === ON) {
          if (this._buffer) return void tN.c.Error("Cannot add an uniform after UBO has been created. uniformName=" + NN);
          this.addUniform(NN, eN), ON = this._uniformLocations[NN]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let NN = 0; NN < eN; NN++) this._bufferData[ON + NN] = nN[NN];
          this._dataGeneration++
        } else {
          let NN = !1;
          for (let tN = 0; tN < eN; tN++)(16 === eN && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[ON + tN] !== Math.fround(nN[tN])) && (NN = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[ON + tN] = nN[tN]);
          this._needSync = this._needSync || NN, NN && this._dataGeneration++
        }
      }
      updateUniformArray(NN, nN, eN) {
        this._checkNewFrame();
        const VN = this._uniformLocations[NN];
        if (void 0 === VN) return void tN.c.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const uN = this._uniformArraySizes[NN];
        if (this._dynamic) {
          for (let NN = 0; NN < eN; NN++) this._bufferData[VN + NN] = nN[NN];
          this._dataGeneration++
        } else {
          let NN = !1,
            tN = 0,
            KN = 0;
          for (let HN = 0; HN < eN; HN++)
            if (this._bufferData[VN + 4 * KN + tN] !== ON.l.FloatRound(nN[HN]) && (NN = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[VN + 4 * KN + tN] = nN[HN]), tN++, tN === uN.strideSize) {
              for (; tN < 4; tN++) this._bufferData[VN + 4 * KN + tN] = 0;
              tN = 0, KN++
            } this._needSync = this._needSync || NN, NN && this._dataGeneration++
        }
      }
      _cacheMatrix(NN, nN) {
        this._checkNewFrame();
        const eN = this._valueCache[NN],
          tN = nN.updateFlag;
        return (void 0 === eN || eN !== tN) && (this._valueCache[NN] = tN, !0)
      }
      _updateMatrix3x3ForUniform(NN, nN) {
        for (let eN = 0; eN < 3; eN++) VN._TempBuffer[4 * eN] = nN[3 * eN], VN._TempBuffer[4 * eN + 1] = nN[3 * eN + 1], VN._TempBuffer[4 * eN + 2] = nN[3 * eN + 2], VN._TempBuffer[4 * eN + 3] = 0;
        this.updateUniform(NN, VN._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(NN, nN) {
        this._currentEffect.setMatrix3x3(NN, nN)
      }
      _updateMatrix2x2ForEffect(NN, nN) {
        this._currentEffect.setMatrix2x2(NN, nN)
      }
      _updateMatrix2x2ForUniform(NN, nN) {
        for (let eN = 0; eN < 2; eN++) VN._TempBuffer[4 * eN] = nN[2 * eN], VN._TempBuffer[4 * eN + 1] = nN[2 * eN + 1], VN._TempBuffer[4 * eN + 2] = 0, VN._TempBuffer[4 * eN + 3] = 0;
        this.updateUniform(NN, VN._TempBuffer, 8)
      }
      _updateFloatForEffect(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(NN + eN, nN)
      }
      _updateFloatForUniform(NN, nN) {
        VN._TempBuffer[0] = nN, this.updateUniform(NN, VN._TempBuffer, 1)
      }
      _updateFloat2ForEffect(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(NN + tN, nN, eN)
      }
      _updateFloat2ForUniform(NN, nN, eN) {
        VN._TempBuffer[0] = nN, VN._TempBuffer[1] = eN, this.updateUniform(NN, VN._TempBuffer, 2)
      }
      _updateFloat3ForEffect(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(NN + ON, nN, eN, tN)
      }
      _updateFloat3ForUniform(NN, nN, eN, tN) {
        VN._TempBuffer[0] = nN, VN._TempBuffer[1] = eN, VN._TempBuffer[2] = tN, this.updateUniform(NN, VN._TempBuffer, 3)
      }
      _updateFloat4ForEffect(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(NN + VN, nN, eN, tN, ON)
      }
      _updateFloat4ForUniform(NN, nN, eN, tN, ON) {
        VN._TempBuffer[0] = nN, VN._TempBuffer[1] = eN, VN._TempBuffer[2] = tN, VN._TempBuffer[3] = ON, this.updateUniform(NN, VN._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[NN]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(NN + eN, nN);
            break;
          case 3:
            this._currentEffect.setFloatArray3(NN + eN, nN);
            break;
          case 4:
            this._currentEffect.setFloatArray4(NN + eN, nN);
            break;
          default:
            this._currentEffect.setFloatArray(NN + eN, nN)
        }
      }
      _updateFloatArrayForUniform(NN, nN) {
        this.updateUniformArray(NN, nN, nN.length)
      }
      _updateArrayForEffect(NN, nN) {
        this._currentEffect.setArray(NN, nN)
      }
      _updateArrayForUniform(NN, nN) {
        this.updateUniformArray(NN, nN, nN.length)
      }
      _updateIntArrayForEffect(NN, nN) {
        this._currentEffect.setIntArray(NN, nN)
      }
      _updateIntArrayForUniform(NN, nN) {
        VN._TempBufferInt32View.set(nN), this.updateUniformArray(NN, VN._TempBuffer, nN.length)
      }
      _updateUIntArrayForEffect(NN, nN) {
        this._currentEffect.setUIntArray(NN, nN)
      }
      _updateUIntArrayForUniform(NN, nN) {
        VN._TempBufferUInt32View.set(nN), this.updateUniformArray(NN, VN._TempBuffer, nN.length)
      }
      _updateMatrixForEffect(NN, nN) {
        this._currentEffect.setMatrix(NN, nN)
      }
      _updateMatrixForUniform(NN, nN) {
        this._cacheMatrix(NN, nN) && this.updateUniform(NN, nN.muN(), 16)
      }
      _updateMatricesForEffect(NN, nN) {
        this._currentEffect.setMatrices(NN, nN)
      }
      _updateMatricesForUniform(NN, nN) {
        this.updateUniform(NN, nN, nN.length)
      }
      _updateVector3ForEffect(NN, nN) {
        this._currentEffect.setVector3(NN, nN)
      }
      _updateVector3ForUniform(NN, nN) {
        VN._TempBuffer[0] = nN.x, VN._TempBuffer[1] = nN.y, VN._TempBuffer[2] = nN.z, this.updateUniform(NN, VN._TempBuffer, 3)
      }
      _updateVector4ForEffect(NN, nN) {
        this._currentEffect.setVector4(NN, nN)
      }
      _updateVector4ForUniform(NN, nN) {
        VN._TempBuffer[0] = nN.x, VN._TempBuffer[1] = nN.y, VN._TempBuffer[2] = nN.z, VN._TempBuffer[3] = nN.w, this.updateUniform(NN, VN._TempBuffer, 4)
      }
      _updateColor3ForEffect(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(NN + eN, nN)
      }
      _updateColor3ForUniform(NN, nN) {
        VN._TempBuffer[0] = nN.r, VN._TempBuffer[1] = nN.g, VN._TempBuffer[2] = nN.b, this.updateUniform(NN, VN._TempBuffer, 3)
      }
      _updateColor4ForEffect(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(NN + tN, nN, eN)
      }
      _updateDirectColor4ForEffect(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(NN + eN, nN)
      }
      _updateColor4ForUniform(NN, nN, eN) {
        VN._TempBuffer[0] = nN.r, VN._TempBuffer[1] = nN.g, VN._TempBuffer[2] = nN.b, VN._TempBuffer[3] = eN, this.updateUniform(NN, VN._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(NN, nN) {
        VN._TempBuffer[0] = nN.r, VN._TempBuffer[1] = nN.g, VN._TempBuffer[2] = nN.b, VN._TempBuffer[3] = nN.a, this.updateUniform(NN, VN._TempBuffer, 4)
      }
      _updateIntForEffect(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(NN + eN, nN)
      }
      _updateIntForUniform(NN, nN) {
        VN._TempBufferInt32View[0] = nN, this.updateUniform(NN, VN._TempBuffer, 1)
      }
      _updateInt2ForEffect(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(NN + tN, nN, eN)
      }
      _updateInt2ForUniform(NN, nN, eN) {
        VN._TempBufferInt32View[0] = nN, VN._TempBufferInt32View[1] = eN, this.updateUniform(NN, VN._TempBuffer, 2)
      }
      _updateInt3ForEffect(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(NN + ON, nN, eN, tN)
      }
      _updateInt3ForUniform(NN, nN, eN, tN) {
        VN._TempBufferInt32View[0] = nN, VN._TempBufferInt32View[1] = eN, VN._TempBufferInt32View[2] = tN, this.updateUniform(NN, VN._TempBuffer, 3)
      }
      _updateInt4ForEffect(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(NN + VN, nN, eN, tN, ON)
      }
      _updateInt4ForUniform(NN, nN, eN, tN, ON) {
        VN._TempBufferInt32View[0] = nN, VN._TempBufferInt32View[1] = eN, VN._TempBufferInt32View[2] = tN, VN._TempBufferInt32View[3] = ON, this.updateUniform(NN, VN._TempBuffer, 4)
      }
      _updateUIntForEffect(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(NN + eN, nN)
      }
      _updateUIntForUniform(NN, nN) {
        VN._TempBufferUInt32View[0] = nN, this.updateUniform(NN, VN._TempBuffer, 1)
      }
      _updateUInt2ForEffect(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(NN + tN, nN, eN)
      }
      _updateUInt2ForUniform(NN, nN, eN) {
        VN._TempBufferUInt32View[0] = nN, VN._TempBufferUInt32View[1] = eN, this.updateUniform(NN, VN._TempBuffer, 2)
      }
      _updateUInt3ForEffect(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(NN + ON, nN, eN, tN)
      }
      _updateUInt3ForUniform(NN, nN, eN, tN) {
        VN._TempBufferUInt32View[0] = nN, VN._TempBufferUInt32View[1] = eN, VN._TempBufferUInt32View[2] = tN, this.updateUniform(NN, VN._TempBuffer, 3)
      }
      _updateUInt4ForEffect(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(NN + VN, nN, eN, tN, ON)
      }
      _updateUInt4ForUniform(NN, nN, eN, tN, ON) {
        VN._TempBufferUInt32View[0] = nN, VN._TempBufferUInt32View[1] = eN, VN._TempBufferUInt32View[2] = tN, VN._TempBufferUInt32View[3] = ON, this.updateUniform(NN, VN._TempBuffer, 4)
      }
      setTexture(NN, nN) {
        this._currentEffect.setTexture(NN, nN)
      }
      setTextureArray(NN, nN) {
        this._currentEffect.setTextureArray(NN, nN)
      }
      bindTexture(NN, nN) {
        this._currentEffect._bindTexture(NN, nN)
      }
      updateUniformDirectly(NN, nN) {
        this.updateUniform(NN, nN, nN.length), this.update()
      }
      bindToEffect(NN, nN) {
        this._currentEffect = NN, this._currentEffectName = nN
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(NN) {
        if (!this._buffers) return this._buffer === NN;
        for (let nN = 0; nN < this._buffers.length; ++nN) {
          if (this._buffers[nN][0] === NN) return this._bufferIndex = nN, this._buffer = NN, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[nN][1] && (this._bufferData.set(this._buffers[nN][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(NN) {
        return void 0 !== this._uniformLocations[NN]
      }
      dispose() {
        if (this._noUBO) return;
        const NN = this._engine._uniformBuffers,
          nN = NN.indexOf(this);
        if (-1 !== nN && (NN[nN] = NN[NN.length - 1], NN.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let NN = 0; NN < this._buffers.length; ++NN) {
            const nN = this._buffers[NN][0];
            this._engine._releaseBuffer(nN)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    VN._MAX_UNIFORM_SIZE = 256, VN._TempBuffer = new Float32Array(VN._MAX_UNIFORM_SIZE), VN._TempBufferInt32View = new Int32Array(VN._TempBuffer.buffer), VN._TempBufferUInt32View = new Uint32Array(VN._TempBuffer.buffer)
  },
  44697: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    var tN = eN(44706);
    class ON extends tN.c {
      constructor(NN) {
        super(), this._buffer = NN
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  44787: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      c: () => FN
    });
    const tN = "__bjs_serializable__",
      ON = new WeakMap;

    function VN(NN, nN) {
      return Object.prototype.hasOwnProperty.call(NN, nN)
    }
    const uN = function() {
      let NN = Symbol.metadata;
      return NN || (NN = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: NN
      })), NN
    }();

    function KN(NN) {
      return "function" === typeof NN ? NN : NN?.constructor
    }

    function HN(NN) {
      if (!NN) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(uN)}) polyfill must run before decorated classes are evaluated.`);
      return VN(NN, tN) || (NN[tN] = {}), NN[tN]
    }

    function FN(NN) {
      const nN = KN(NN),
        eN = nN ? nN[uN] : void 0;
      if (!eN) return {};
      const HN = ON.get(eN);
      if (HN) return HN;
      const FN = {},
        fN = [];
      let rN = eN;
      for (; rN;) fN.push(rN), rN = Object.getPrototypeOf(rN);
      for (const ON of fN)
        if (VN(ON, tN)) {
          const NN = ON[tN];
          for (const nN in NN) FN[nN] = NN[nN]
        } return ON.set(eN, FN), FN
    }
  },
  44785: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => uN,
      b: () => XN,
      c: () => VN,
      f: () => RN,
      g: () => LN,
      h: () => HN,
      j: () => BN,
      k: () => FN,
      m: () => TN,
      n: () => dN,
      r: () => jN,
      u: () => KN,
      v: () => fN,
      w: () => rN
    });
    var tN = eN(44787);

    function ON(NN, nN) {
      return (eN, ON) => {
        if (!ON.metadata) return;
        const VN = String(ON.name),
          uN = (0, tN.b)(ON.metadata);
        uN[VN] || (uN[VN] = {
          type: NN,
          sourceName: nN
        })
      }
    }

    function VN(NN) {
      return function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (eN, tN) => {
          const ON = nN || "_" + String(tN.name);
          return {
            init(NN) {
              return void 0 === NN && ON in this || (this[ON] = NN), NN
            },
            get() {
              return this[ON]
            },
            set(nN) {
              "function" === typeof this[ON]?.equals && this[ON].equals(nN) || this[ON] !== nN && (this[ON] = nN, this[NN]())
            }
          }
        }
      }(NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function uN(NN) {
      return ON(0, NN)
    }

    function KN(NN) {
      return ON(1, NN)
    }

    function HN(NN) {
      return ON(2, NN)
    }

    function FN(NN) {
      return ON(3, NN)
    }

    function fN(NN) {
      return ON(4, NN)
    }

    function rN(NN) {
      return ON(5, NN)
    }

    function dN(NN) {
      return ON(6, NN)
    }

    function LN(NN) {
      return ON(7, NN)
    }

    function BN(NN) {
      return ON(8, NN)
    }

    function jN(NN) {
      return ON(10, NN)
    }

    function TN(NN) {
      return ON(12, NN)
    }

    function hN(NN, nN, eN) {
      const tN = String(nN.name);
      let ON = null;
      const VN = function() {
        if (null === ON) {
          ON = NN, "undefined" !== typeof _native && _native[tN] && (ON = eN(_native[tN], NN));
          const uN = this && (nN.static ? this : Object.getPrototypeOf(this));
          uN?.[tN] === VN && (uN[tN] = ON)
        }
        for (var uN = arguments.length, KN = new Array(uN), HN = 0; HN < uN; HN++) KN[HN] = arguments[HN];
        return ON.apply(this, KN)
      };
      return VN
    }

    function RN(NN, nN) {
      return hN(NN, nN, (NN => NN))
    }

    function XN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (eN, tN) => {
        const ON = nN || "_" + String(tN.name);
        return {
          get() {
            return this[ON]?.value
          },
          set(nN) {
            "function" === typeof this[ON]?.value?.equals && this[ON].value.equals(nN) || this[ON].value !== nN && (this[ON].value = nN, this[NN]())
          }
        }
      }
    }
    RN.filter = function(NN) {
      return (nN, eN) => hN(nN, eN, ((nN, eN) => function() {
        for (var tN = arguments.length, ON = new Array(tN), VN = 0; VN < tN; VN++) ON[VN] = arguments[VN];
        return NN(...ON) ? nN(...ON) : eN.apply(this, ON)
      }))
    }
  },
  44795: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN
    });
    var tN = eN(44658),
      ON = eN(44797),
      VN = eN(41365),
      uN = eN(41256),
      KN = eN(44787);
    const HN = function(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const VN = NN();
      ON.c && ON.c.HasTags(nN) && ON.c.AddTagsTo(VN, ON.c.GetTags(nN, !0));
      const uN = (0, KN.c)(VN),
        HN = {};
      for (const ON in uN) {
        const NN = uN[ON],
          KN = nN[ON],
          fN = NN.type;
        if (void 0 !== KN && null !== KN && ("uniqueId" !== ON || FN.AllowLoadingUniqueId)) switch (fN) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof KN.slice ? VN[ON] = KN.slice() : VN[ON] = KN;
            break;
          case 1:
            tN.cloneTexturesOnlyOnce && HN[KN.uniqueId] ? VN[ON] = HN[KN.uniqueId] : (VN[ON] = eN || KN.isRenderTarget ? KN : KN.clone(), HN[KN.uniqueId] = VN[ON]);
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
            VN[ON] = eN ? KN : KN.clone()
        }
      }
      return VN
    };
    class FN {
      static AppendSerializedAnimations(NN, nN) {
        if (NN.animations) {
          nN.animations = [];
          for (let eN = 0; eN < NN.animations.length; eN++) {
            const tN = NN.animations[eN];
            nN.animations.push(tN.serialize())
          }
        }
      }
      static Serialize(NN, nN) {
        nN || (nN = {}), ON.c && (nN.tags = ON.c.GetTags(NN));
        const eN = (0, KN.c)(NN);
        for (const tN in eN) {
          const ON = eN[tN],
            VN = ON.sourceName || tN,
            uN = ON.type,
            KN = NN[tN];
          if (void 0 !== KN && null !== KN && ("uniqueId" !== tN || FN.AllowLoadingUniqueId)) switch (uN) {
            case 0:
              Array.isArray(KN) ? nN[VN] = KN.slice() : nN[VN] = KN;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              nN[VN] = KN.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              nN[VN] = KN.muN();
              break;
            case 6:
            case 11:
              nN[VN] = KN.id
          }
        }
        return nN
      }
      static ParseProperties(NN, nN, eN, tN) {
        tN || (tN = "");
        const ON = (0, KN.c)(nN);
        for (const KN in ON) {
          const HN = ON[KN],
            fN = NN[HN.sourceName || KN],
            rN = HN.type;
          if (void 0 !== fN && null !== fN && ("uniqueId" !== KN || FN.AllowLoadingUniqueId)) {
            const NN = nN;
            switch (rN) {
              case 0:
                NN[KN] = fN;
                break;
              case 1:
                eN && (NN[KN] = FN._TextureParser(fN, eN, tN));
                break;
              case 2:
                NN[KN] = VN.d.FromArray(fN);
                break;
              case 3:
                NN[KN] = FN._FresnelParametersParser(fN);
                break;
              case 4:
                NN[KN] = uN.p.FromArray(fN);
                break;
              case 5:
                NN[KN] = uN.q.FromArray(fN);
                break;
              case 6:
                eN && (NN[KN] = eN.getLastMeshById(fN));
                break;
              case 7:
                NN[KN] = FN._ColorCurvesParser(fN);
                break;
              case 8:
                NN[KN] = VN.f.FromArray(fN);
                break;
              case 9:
                NN[KN] = FN._ImageProcessingConfigurationParser(fN);
                break;
              case 10:
                NN[KN] = uN.f.FromArray(fN);
                break;
              case 11:
                eN && (NN[KN] = eN.getCameraById(fN));
                break;
              case 12:
                NN[KN] = uN.d.FromArray(fN);
                break;
              case 13:
                NN[KN] = uN.s.FromArray(fN)
            }
          }
        }
      }
      static Parse(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const VN = NN();
        return ON.c && ON.c.AddTagsTo(VN, nN.tags), FN.ParseProperties(nN, VN, eN, tN), VN
      }
      static Clone(NN, nN) {
        return HN(NN, nN, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(NN, nN) {
        return HN(NN, nN, !0)
      }
    }
    FN.AllowLoadingUniqueId = !1, FN._ImageProcessingConfigurationParser = NN => {
      throw (0, tN.k)("ImageProcessingConfiguration")
    }, FN._FresnelParametersParser = NN => {
      throw (0, tN.k)("FresnelParameters")
    }, FN._ColorCurvesParser = NN => {
      throw (0, tN.k)("ColorCurves")
    }, FN._TextureParser = (NN, nN, eN) => {
      throw (0, tN.k)("Texture")
    }
  },
  44732: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(44681);
    class ON {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = ON.Enabled, this._lastSecValueCount++
      }
      addCount(NN, nN) {
        ON.Enabled && (this._current += NN, this._hasCurrentValue = !0, nN && this._fetchResult())
      }
      beginMonitoring() {
        ON.Enabled && (this._startMonitoringTime = tN.b.Now)
      }
      endMonitoring() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!ON.Enabled) return;
        NN && this.fetchNewFrame();
        const nN = tN.b.Now;
        this._current = nN - this._startMonitoringTime, this._hasCurrentValue = !0, NN && this._fetchResult()
      }
      Dr() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const NN = tN.b.Now;
        NN - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = NN, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    ON.Enabled = !0
  },
  44880: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      e: () => tN
    });
    class tN {
      constructor(NN) {
        this.length = 0, this.data = new Array(NN), this._id = tN._GlobalId++
      }
      push(NN) {
        this.data[this.length++] = NN, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(NN) {
        for (let nN = 0; nN < this.length; nN++) NN(this.data[nN])
      }
      sort(NN) {
        this.data.sort(NN)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(NN) {
        if (0 !== NN.length) {
          this.length + NN.length > this.data.length && (this.data.length = 2 * (this.length + NN.length));
          for (let nN = 0; nN < NN.length; nN++) this.data[this.length++] = (NN.data || NN)[nN]
        }
      }
      indexOf(NN) {
        const nN = this.data.indexOf(NN);
        return nN >= this.length ? -1 : nN
      }
      contains(NN) {
        return -1 !== this.indexOf(NN)
      }
    }
    tN._GlobalId = 0;
    class ON extends tN {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(NN) {
        super.push(NN), NN.__smartArrayFlags || (NN.__smartArrayFlags = {}), NN.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(NN) {
        return (!NN.__smartArrayFlags || NN.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(NN), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(NN) {
        if (0 !== NN.length) {
          this.length + NN.length > this.data.length && (this.data.length = 2 * (this.length + NN.length));
          for (let nN = 0; nN < NN.length; nN++) {
            const eN = (NN.data || NN)[nN];
            this.pushNoDuplicate(eN)
          }
        }
      }
    }
  },
  44797: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON
    });
    class tN {
      static Eval(NN, nN) {
        return "true" === (NN = NN.match(/\([^()]*\)/g) ? NN.replace(/\([^()]*\)/g, (NN => (NN = NN.slice(1, NN.length - 1), tN._HandleParenthesisContent(NN, nN)))) : tN._HandleParenthesisContent(NN, nN)) || "false" !== NN && tN.Eval(NN, nN)
      }
      static _HandleParenthesisContent(NN, nN) {
        let eN;
        nN = nN || (NN => "true" === NN);
        const ON = NN.split("||");
        for (const VN in ON)
          if (Object.prototype.hasOwnProperty.call(ON, VN)) {
            let NN = tN._SimplifyNegation(ON[VN].trim());
            const uN = NN.split("&&");
            if (uN.length > 1)
              for (let ON = 0; ON < uN.length; ++ON) {
                const VN = tN._SimplifyNegation(uN[ON].trim());
                if (eN = "true" !== VN && "false" !== VN ? "!" === VN[0] ? !nN(VN.substring(1)) : nN(VN) : "true" === VN, !eN) {
                  NN = "false";
                  break
                }
              }
            if (eN || "true" === NN) {
              eN = !0;
              break
            }
            eN = "true" !== NN && "false" !== NN ? "!" === NN[0] ? !nN(NN.substring(1)) : nN(NN) : "true" === NN
          } return eN ? "true" : "false"
      }
      static _SimplifyNegation(NN) {
        return "!true" === (NN = (NN = NN.replace(/^[\s!]+/, (NN => (NN = NN.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? NN = "false" : "!false" === NN && (NN = "true"), NN
      }
    }
    class ON {
      static EnableFor(NN) {
        NN._tags = NN._tags || {}, NN.hasTags = () => ON.HasTags(NN), NN.addTags = nN => ON.AddTagsTo(NN, nN), NN.removeTags = nN => ON.RemoveTagsFrom(NN, nN), NN.matchesTagsQuery = nN => ON.MatchesQuery(NN, nN)
      }
      static DisableFor(NN) {
        delete NN._tags, delete NN.hasTags, delete NN.addTags, delete NN.removeTags, delete NN.matchesTagsQuery
      }
      static HasTags(NN) {
        if (!NN._tags) return !1;
        const nN = NN._tags;
        for (const eN in nN)
          if (Object.prototype.hasOwnProperty.call(nN, eN)) return !0;
        return !1
      }
      static GetTags(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!NN._tags) return null;
        if (nN) {
          const nN = [];
          for (const eN in NN._tags) Object.prototype.hasOwnProperty.call(NN._tags, eN) && !0 === NN._tags[eN] && nN.push(eN);
          return nN.join(" ")
        }
        return NN._tags
      }
      static AddTagsTo(NN, nN) {
        if (!nN) return;
        if ("string" !== typeof nN) return;
        const eN = nN.split(" ");
        for (const tN of eN) ON._AddTagTo(NN, tN)
      }
      static _AddTagTo(NN, nN) {
        "" !== (nN = nN.trim()) && "true" !== nN && "false" !== nN && (nN.match(/[\s]/) || nN.match(/^([!]|([|]|[&]){2})/) || (ON.EnableFor(NN), NN._tags[nN] = !0))
      }
      static RemoveTagsFrom(NN, nN) {
        if (!ON.HasTags(NN)) return;
        const eN = nN.split(" ");
        for (const tN in eN) ON._RemoveTagFrom(NN, eN[tN])
      }
      static _RemoveTagFrom(NN, nN) {
        delete NN._tags[nN]
      }
      static MatchesQuery(NN, nN) {
        return void 0 === nN || ("" === nN ? ON.HasTags(NN) : tN.Eval(nN, (nN => ON.HasTags(NN) && NN._tags[nN])))
      }
    }
  },
  44920: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN
    });
    var tN = eN(44917),
      ON = eN(41280);
    class VN {
      constructor(NN) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new ON.c, this._scene = NN
      }
      _prepareBuffers() {
        if (this._vertexBuffers[tN.i.PositionKind]) return;
        const NN = [];
        NN.push(1, 1), NN.push(-1, 1), NN.push(-1, -1), NN.push(1, -1), this._vertexBuffers[tN.i.PositionKind] = new tN.i(this._scene.zB(), NN, tN.i.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const NN = [];
        NN.push(0), NN.push(1), NN.push(2), NN.push(0), NN.push(2), NN.push(3), this._indexBuffer = this._scene.zB().createIndexBuffer(NN)
      }
      _getActivePostProcesses(NN) {
        const nN = this._activePostProcesses;
        nN.length = 0;
        for (let eN = 0; eN < NN.length; eN++) {
          const tN = NN[eN];
          tN && nN.push(tN)
        }
        return nN
      }
      _rebuild() {
        const NN = this._vertexBuffers[tN.i.PositionKind];
        NN && (NN._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eN = this._scene.activeCamera;
        return !!eN && (nN = nN || this._getActivePostProcesses(eN._postProcesses), !(!nN || 0 === nN.length || !this._scene.postProcessesEnabled) && (nN[0].activate(eN, NN, null !== nN && void 0 !== nN), !0))
      }
      directRender(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          uN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : NN.length;
        const KN = this._scene.zB();
        for (let HN = 0; HN < uN; HN++) {
          HN < NN.length - 1 ? NN[HN + 1].activate(this._scene.activeCamera || this._scene, nN?.texture) : (nN ? KN.bindFramebuffer(nN, tN, void 0, void 0, eN, ON) : VN || KN.restoreDefaultFramebuffer(), KN._debugInsertMarker?.(`post process ${NN[HN].name} output`));
          const uN = NN[HN],
            FN = uN.apply();
          FN && (uN.onBeforeRenderObservable.notifyObservers(FN), this._prepareBuffers(), KN.bindBuffers(this._vertexBuffers, this._indexBuffer, FN), KN.drawElementsType(0, 0, 6), uN.onAfterRenderObservable.notifyObservers(FN))
        }
        KN.setDepthBuffer(!0), KN.setDepthWrite(!0)
      }
      _finalizeFrame(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const VN = this._scene.activeCamera;
        if (!VN) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (tN = tN || this._getActivePostProcesses(VN._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const uN = this._scene.zB();
        for (let KN = 0, HN = tN.length; KN < HN; KN++) {
          const FN = tN[KN];
          if (KN < HN - 1 ? FN._outputTexture = tN[KN + 1].activate(VN, nN?.texture) : (nN ? (uN.bindFramebuffer(nN, eN, void 0, void 0, ON), FN._outputTexture = nN) : (uN.restoreDefaultFramebuffer(), FN._outputTexture = null), uN._debugInsertMarker?.(`post process ${tN[KN].name} output`)), NN) break;
          const fN = FN.apply();
          fN && (FN.onBeforeRenderObservable.notifyObservers(fN), this._prepareBuffers(), uN.bindBuffers(this._vertexBuffers, this._indexBuffer, fN), uN.drawElementsType(0, 0, 6), FN.onAfterRenderObservable.notifyObservers(fN))
        }
        uN.setDepthBuffer(!0), uN.setDepthWrite(!0), uN.setAlphaMode(0)
      }
      dispose() {
        const NN = this._vertexBuffers[tN.i.PositionKind];
        NN && (NN.dispose(), this._vertexBuffers[tN.i.PositionKind] = null), this._indexBuffer && (this._scene.zB()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  44935: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => FN
    });
    var tN = eN(44880),
      ON = eN(41256);
    const VN = [],
      uN = [];
    let KN = !1;

    function HN(NN, nN) {
      for (; NN.length < nN;) NN.push(void 0)
    }
    class FN {
      set opaqueSortCompareFn(NN) {
        this._opaqueSortCompareFn = NN || FN.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(NN) {
        this._alphaTestSortCompareFn = NN || FN.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(NN) {
        this._transparentSortCompareFn = NN || FN.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = NN, this._opaqueSubMeshes = new tN.e(256), this._transparentSubMeshes = new tN.e(256), this._alphaTestSubMeshes = new tN.e(256), this._depthOnlySubMeshes = new tN.e(256), this._particleSystems = new tN.e(256), this._spriteManagers = new tN.e(256), this._empty = !0, this._edgesRenderers = new tN.d(16), this.disableDepthPrePass = !1, this._scene = nN, this.opaqueSortCompareFn = eN, this.alphaTestSortCompareFn = ON, this.transparentSortCompareFn = VN
      }
      render(NN, nN, eN, tN) {
        let ON = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          VN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uN = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          KN = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          HN = arguments.length > 8 ? arguments[8] : void 0;
        if (NN) return void NN(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const FN = this._scene.zB();
        ON && 0 !== this._depthOnlySubMeshes.length && (FN.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), FN.setColorWrite(!0)), VN && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), uN && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const fN = FN.getStencilBuffer();
        if (FN.setStencilBuffer(!1), nN && this._renderSprites(), eN && this._renderParticles(tN), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), KN && (HN || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (FN.setStencilBuffer(fN), HN) HN(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const NN = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            NN.length && this._renderTransparent(NN)
          } else this._renderTransparent(this._transparentSubMeshes);
          FN.setAlphaMode(0)
        }
        if (FN.setStencilBuffer(!1), VN && this._edgesRenderers.length) {
          for (let NN = 0; NN < this._edgesRenderers.length; NN++) this._edgesRenderers.data[NN].render();
          FN.setAlphaMode(0)
        }
        FN.setStencilBuffer(fN)
      }
      _renderOpaqueSorted(NN) {
        FN._RenderSorted(NN, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(NN) {
        FN._RenderSorted(NN, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(NN) {
        FN._RenderSorted(NN, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(NN, nN, eN, tN, VN) {
        let fN, rN = 0;
        const dN = eN ? eN.globalPosition : FN._ZeroVector;
        if (tN && nN !== FN.PainterSortCompare)
          for (; rN < NN.length; rN++) fN = NN.data[rN], fN._alphaIndex = fN.getMesh().alphaIndex, fN._distanceToCamera = ON.q.Distance(fN.L_().xFN.centerWorld, dN);
        const LN = NN.length;
        let BN = NN.data;
        const jN = LN !== BN.length && !KN;
        if (jN) {
          for (KN = !0, HN(uN, LN), rN = 0; rN < LN; rN++) uN[rN] = BN[rN];
          BN = uN
        } else LN !== BN.length && (BN = BN.slice(0, LN));
        try {
          nN && FN._StableSort(BN, LN, nN), FN._DrawSorted(BN, LN, tN, VN)
        } finally {
          jN && (uN.fill(void 0, 0, LN), KN = !1)
        }
      }
      static _DrawSorted(NN, nN, eN, tN) {
        let ON;
        const VN = NN[0].getMesh().UW();
        for (let uN = 0; uN < nN; uN++) {
          if (ON = NN[uN], VN._activeMeshesFrozenButKeepClipping && !ON.isInFrustum(VN._frustumPlanes)) continue;
          let nN = !1;
          if (eN) {
            const NN = ON.ej();
            if (NN && NN.needDepthPrePass && !tN) {
              nN = !0;
              const eN = NN.UW().zB();
              eN.setColorWrite(!1), eN.setAlphaMode(0), ON.render(!1), eN.setColorWrite(!0)
            }
          }
          const KN = ON._renderingMesh;
          !nN && KN._renderRunFollower(ON, eN) || ON.render(eN)
        }
      }
      static _StableSort(NN, nN, eN) {
        for (let tN = 0; tN < nN; tN += 16) {
          const ON = Math.min(tN + 16, nN);
          for (let nN = tN + 1; nN < ON; nN++) {
            const ON = NN[nN];
            let VN = tN,
              uN = nN;
            for (; VN < uN;) {
              const nN = VN + uN >>> 1;
              eN(ON, NN[nN]) < 0 ? uN = nN : VN = nN + 1
            }
            for (let eN = nN; eN > VN; eN--) NN[eN] = NN[eN - 1];
            NN[VN] = ON
          }
        }
        if (!(nN <= 16)) {
          HN(VN, nN);
          try {
            let tN = NN,
              ON = VN;
            for (let NN = 16; NN < nN; NN *= 2) {
              for (let uN = 0; uN < nN; uN += 2 * NN) {
                const VN = Math.min(uN + NN, nN),
                  KN = Math.min(uN + 2 * NN, nN);
                let HN = uN,
                  FN = VN,
                  fN = uN;
                if (VN < KN && eN(tN[VN], tN[VN - 1]) < 0)
                  for (; HN < VN && FN < KN;) ON[fN++] = eN(tN[FN], tN[HN]) < 0 ? tN[FN++] : tN[HN++];
                for (; HN < VN;) ON[fN++] = tN[HN++];
                for (; FN < KN;) ON[fN++] = tN[FN++]
              }
              const VN = ON;
              ON = tN, tN = VN
            }
            if (tN !== NN)
              for (let eN = 0; eN < nN; eN++) NN[eN] = tN[eN]
          } finally {
            VN.fill(void 0, 0, nN)
          }
        }
      }
      static defaultTransparentSortCompare(NN, nN) {
        return NN._alphaIndex > nN._alphaIndex ? 1 : NN._alphaIndex < nN._alphaIndex ? -1 : FN.backToFrontSortCompare(NN, nN)
      }
      static backToFrontSortCompare(NN, nN) {
        return NN._distanceToCamera < nN._distanceToCamera ? 1 : NN._distanceToCamera > nN._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(NN, nN) {
        return NN._distanceToCamera < nN._distanceToCamera ? -1 : NN._distanceToCamera > nN._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(NN, nN) {
        const eN = NN.getMesh(),
          tN = nN.getMesh();
        return eN.material && tN.material ? eN.material.uniqueId - tN.material.uniqueId : eN.uniqueId - tN.uniqueId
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
      dispatch(NN, nN, eN) {
        void 0 === nN && (nN = NN.getMesh()), void 0 === eN && (eN = NN.ej()), null !== eN && void 0 !== eN && (eN.needAlphaBlendingForMesh(nN) ? this._transparentSubMeshes.push(NN) : eN.needAlphaTestingForMesh(nN) ? (eN.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(NN), this._alphaTestSubMeshes.push(NN)) : (eN.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(NN), this._opaqueSubMeshes.push(NN)), nN._renderingGroup = this, nN._edgesRenderer && nN.isEnabled() && nN.isVisible && nN._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(nN._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(NN) {
        this._spriteManagers.push(NN), this._empty = !1
      }
      dispatchParticles(NN) {
        this._particleSystems.push(NN), this._empty = !1
      }
      _renderParticles(NN) {
        if (0 === this._particleSystems.length) return;
        const nN = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let eN = 0; eN < this._particleSystems.length; eN++) {
          const tN = this._particleSystems.data[eN];
          if (0 === (nN && nN.layerMask & tN.layerMask)) continue;
          const ON = tN.emitter;
          ON.position && NN && -1 === NN.indexOf(ON) || this._scene._activeParticles.addCount(tN.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const NN = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let nN = 0; nN < this._spriteManagers.length; nN++) {
          const eN = this._spriteManagers.data[nN];
          0 !== (NN && NN.layerMask & eN.layerMask) && eN.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    FN._ZeroVector = ON.q.Zero()
  },
  44930: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(44935);
    class ON {}
    class VN {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(NN) {
        this._disableDepthPrePass = NN;
        for (const nN of this._renderingGroups) nN.disableDepthPrePass = NN
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(NN) {
        NN !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = NN, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const NN of this._scene.meshes)
          if (NN.vy)
            for (const nN of NN.vy) nN._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const NN of this._scene.spriteManagers) NN._wasDispatched = !1;
        for (const NN of this._scene.Sy) NN._wasDispatched = !1
      }
      constructor(NN) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new ON, this._maintainStateBetweenFrames = !1, this._scene = NN;
        for (let nN = VN.MIN_RENDERINGGROUPS; nN < VN.MAX_RENDERINGGROUPS; nN++) this._autoClearDepthStencil[nN] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(NN) {
        const nN = NN || 0;
        return this._prepareRenderingGroup(nN), this._renderingGroups[nN]
      }
      _clearDepthStencilBuffer() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.zB().clear(null, !1, NN, nN), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(NN, nN, eN, tN) {
        let ON = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          uN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          KN = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          HN = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          FN = arguments.length > 8 ? arguments[8] : void 0,
          fN = arguments.length > 9 ? arguments[9] : void 0;
        const rN = this._renderingGroupInfo;
        rN.VT = this._scene, rN.camera = this._scene.activeCamera, rN.renderingManager = this;
        const dN = fN ?? this._scene.spriteManagers;
        if (dN && tN)
          for (let VN = 0; VN < dN.length; VN++) {
            const NN = dN[VN];
            this.dispatchSprites(NN)
          }
        for (let LN = VN.MIN_RENDERINGGROUPS; LN < VN.MAX_RENDERINGGROUPS; LN++) {
          this._depthStencilBufferAlreadyCleaned = LN === VN.MIN_RENDERINGGROUPS;
          const fN = this._renderingGroups[LN];
          if (!fN || fN._empty) continue;
          const dN = 1 << LN;
          if (rN.renderingGroupId = LN, this._scene.onBeforeRenderingGroupObservable.notifyObservers(rN, dN), VN.AUTOCLEAR) {
            const NN = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(LN) : this._autoClearDepthStencil[LN];
            NN && NN.autoClear && this._clearDepthStencilBuffer(NN.depth, NN.stencil)
          }
          for (let NN = 0, nN = this._scene._beforeRenderingGroupDrawStage; NN < nN.length; NN++) {
            nN[NN].action(LN)
          }
          fN.render(NN, tN, eN, nN, ON, uN, KN, HN, FN);
          for (let NN = 0, nN = this._scene._afterRenderingGroupDrawStage; NN < nN.length; NN++) {
            nN[NN].action(LN)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(rN, dN)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let NN = VN.MIN_RENDERINGGROUPS; NN < VN.MAX_RENDERINGGROUPS; NN++) {
            const nN = this._renderingGroups[NN];
            nN && nN.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let NN = VN.MIN_RENDERINGGROUPS; NN < VN.MAX_RENDERINGGROUPS; NN++) {
            const nN = this._renderingGroups[NN];
            nN && nN.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let NN = VN.MIN_RENDERINGGROUPS; NN < VN.MAX_RENDERINGGROUPS; NN++) {
          const nN = this._renderingGroups[NN];
          nN && nN.dispose()
        }
      }
      _prepareRenderingGroup(NN) {
        void 0 === this._renderingGroups[NN] && (this._renderingGroups[NN] = new tN.d(NN, this._scene, this._customOpaqueSortCompareFn[NN], this._customAlphaTestSortCompareFn[NN], this._customTransparentSortCompareFn[NN]), this._renderingGroups[NN].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(NN) {
        this.maintainStateBetweenFrames && NN._wasDispatched || (NN._wasDispatched = !0, this.getRenderingGroup(NN.renderingGroupId).dispatchSprites(NN))
      }
      dispatchParticles(NN) {
        this.maintainStateBetweenFrames && NN._wasDispatched || (NN._wasDispatched = !0, this.getRenderingGroup(NN.renderingGroupId).dispatchParticles(NN))
      }
      dispatch(NN, nN, eN) {
        void 0 === nN && (nN = NN.getMesh()), this.maintainStateBetweenFrames && NN._wasDispatched || (NN._wasDispatched = !0, this.getRenderingGroup(nN.renderingGroupId).dispatch(NN, nN, eN))
      }
      setRenderingOrder(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[NN] = nN, this._customAlphaTestSortCompareFn[NN] = eN, this._customTransparentSortCompareFn[NN] = tN, this._renderingGroups[NN]) {
          const nN = this._renderingGroups[NN];
          nN.opaqueSortCompareFn = this._customOpaqueSortCompareFn[NN], nN.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[NN], nN.transparentSortCompareFn = this._customTransparentSortCompareFn[NN]
        }
      }
      setRenderingAutoClearDepthStencil(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[NN] = {
          autoClear: nN,
          depth: eN,
          stencil: tN
        }
      }
      getAutoClearDepthStencilSetup(NN) {
        return this._autoClearDepthStencil[NN]
      }
    }
    VN.MAX_RENDERINGGROUPS = 4, VN.MIN_RENDERINGGROUPS = 0, VN.AUTOCLEAR = !0
  },
  44686: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      constructor(NN) {
        this._supportBlendParametersPerTarget = NN, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(NN) {
        this.setAlphaBlend(NN)
      }
      setAlphaBlend(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[nN] !== NN && (NN ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[nN] = NN, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(NN, nN, eN, tN) {
        this._blendConstants[0] === NN && this._blendConstants[1] === nN && this._blendConstants[2] === eN && this._blendConstants[3] === tN || (this._blendConstants[0] = NN, this._blendConstants[1] = nN, this._blendConstants[2] = eN, this._blendConstants[3] = tN, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(NN, nN, eN, tN) {
        const ON = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[ON + 0] === NN && this._blendFunctionParameters[ON + 1] === nN && this._blendFunctionParameters[ON + 2] === eN && this._blendFunctionParameters[ON + 3] === tN || (this._blendFunctionParameters[ON + 0] = NN, this._blendFunctionParameters[ON + 1] = nN, this._blendFunctionParameters[ON + 2] = eN, this._blendFunctionParameters[ON + 3] = tN, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(NN, nN) {
        const eN = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[eN + 0] === NN && this._blendEquationParameters[eN + 1] === nN || (this._blendEquationParameters[eN + 0] = NN, this._blendEquationParameters[eN + 1] = nN, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== nN && (this._numTargets = nN, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== eN && (this._blendDisabledTargetsMask = eN, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (NN.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === nN || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (nN > 1 && 0 !== eN && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & eN) ? NN.enable(NN.BLEND) : NN.disable(NN.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (NN.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (NN.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const tN = NN;
        if (this._isAlphaBlendDirty) {
          for (let ON = 0; ON < nN; ON++) {
            const nN = ON < this._numTargetEnabled ? ON : 0;
            this._alphaBlend[nN] && 0 === (eN & 1 << ON) ? tN.enableIndexed(NN.BLEND, ON) : tN.disableIndexed(NN.BLEND, ON)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let NN = 0; NN < nN; NN++) {
            const nN = NN < this._numTargetEnabled ? 4 * NN : 0;
            tN.blendFuncSeparateIndexed(NN, this._blendFunctionParameters[nN + 0], this._blendFunctionParameters[nN + 1], this._blendFunctionParameters[nN + 2], this._blendFunctionParameters[nN + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let NN = 0; NN < nN; NN++) {
            const nN = NN < this._numTargetEnabled ? 2 * NN : 0;
            tN.blendEquationSeparateIndexed(NN, this._blendEquationParameters[nN + 0], this._blendEquationParameters[nN + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(NN, nN) {
        let eN = 32774;
        switch (NN) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, nN);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, nN);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, nN);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, nN);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, nN);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, nN);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, nN);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, nN);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, nN);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, nN);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, nN);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, nN);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, nN);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, nN);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, nN);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, nN);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, nN), eN = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, nN), eN = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, nN);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, nN)
        }
        this.setAlphaEquationParameters(eN, eN, nN)
      }
    }
  },
  44965: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    class tN {}
    tN._IsPickingAvailable = !1
  },
  44867: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fe,
      h: () => He
    });
    var tN = eN(44874),
      ON = eN(44668),
      VN = eN(44681),
      uN = eN(41280),
      KN = eN(44880);
    class HN {
      constructor() {
        this._count = 0, this._data = {}
      }
      bS(NN) {
        this.clear(), NN.forEach(((NN, nN) => this.add(NN, nN)))
      }
      get(NN) {
        const nN = this._data[NN];
        if (void 0 !== nN) return nN
      }
      getOrAddWithFactory(NN, nN) {
        let eN = this.get(NN);
        return void 0 !== eN || (eN = nN(NN), eN && this.add(NN, eN)), eN
      }
      getOrAdd(NN, nN) {
        const eN = this.get(NN);
        return void 0 !== eN ? eN : (this.add(NN, nN), nN)
      }
      contains(NN) {
        return void 0 !== this._data[NN]
      }
      add(NN, nN) {
        return void 0 === this._data[NN] && (this._data[NN] = nN, ++this._count, !0)
      }
      set(NN, nN) {
        return void 0 !== this._data[NN] && (this._data[NN] = nN, !0)
      }
      getAndRemove(NN) {
        const nN = this.get(NN);
        return void 0 !== nN ? (delete this._data[NN], --this._count, nN) : null
      }
      remove(NN) {
        return !!this.contains(NN) && (delete this._data[NN], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(NN) {
        for (const nN in this._data) {
          NN(nN, this._data[nN])
        }
      }
      first(NN) {
        for (const nN in this._data) {
          const eN = NN(nN, this._data[nN]);
          if (eN) return eN
        }
        return null
      }
    }
    var FN = eN(44797),
      fN = eN(41256),
      rN = eN(44883),
      dN = eN(44901),
      LN = eN(44909);
    class BN {
      constructor(NN, nN, eN, tN, ON, VN) {
        this.source = NN, this.pointerX = nN, this.pointerY = eN, this.meshUnderPointer = tN, this.sourceEvent = ON, this.additionalData = VN
      }
      static CreateNew(NN, nN, eN) {
        const tN = NN.UW();
        return new BN(NN, tN.pointerX, tN.pointerY, tN.meshUnderPointer || NN, nN, eN)
      }
      static CreateNewFromSprite(NN, nN, eN, tN) {
        return new BN(NN, nN.pointerX, nN.pointerY, nN.meshUnderPointer, eN, tN)
      }
      static CreateNewFromScene(NN, nN) {
        return new BN(null, NN.pointerX, NN.pointerY, NN.meshUnderPointer, nN)
      }
      static CreateNewFromPrimitive(NN, nN, eN, tN) {
        return new BN(NN, nN.x, nN.y, null, eN, tN)
      }
    }
    var jN = eN(44920),
      TN = eN(44923),
      hN = eN(44930),
      RN = eN(44943),
      XN = eN(44648),
      YN = eN(41274),
      gN = eN(44658),
      JN = eN(44947);
    class iN {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const NN in iN.Triggers)
          if (Object.prototype.hasOwnProperty.call(iN.Triggers, NN)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const NN in iN.Triggers)
          if (Object.prototype.hasOwnProperty.call(iN.Triggers, NN)) {
            const nN = parseInt(NN);
            if (nN >= 1 && nN <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(NN) {
        for (const nN in iN.Triggers)
          if (Object.prototype.hasOwnProperty.call(iN.Triggers, nN)) {
            if (parseInt(nN) === NN) return !0
          } return !1
      }
    }
    iN.Triggers = {};
    var wN, ZN, bN, GN, sN, cN, oN, yN = eN(44952);
    ! function(NN) {
      NN[NN.Generic = 0] = "Generic", NN[NN.Keyboard = 1] = "Keyboard", NN[NN.Mouse = 2] = "Mouse", NN[NN.Touch = 3] = "Touch", NN[NN.DualShock = 4] = "DualShock", NN[NN.Xbox = 5] = "Xbox", NN[NN.Switch = 6] = "Switch", NN[NN.DualSense = 7] = "DualSense"
    }(wN || (wN = {})),
    function(NN) {
      NN[NN.Horizontal = 0] = "Horizontal", NN[NN.Vertical = 1] = "Vertical", NN[NN.LeftClick = 2] = "LeftClick", NN[NN.MiddleClick = 3] = "MiddleClick", NN[NN.RightClick = 4] = "RightClick", NN[NN.BrowserBack = 5] = "BrowserBack", NN[NN.BrowserForward = 6] = "BrowserForward", NN[NN.MouseWheelX = 7] = "MouseWheelX", NN[NN.MouseWheelY = 8] = "MouseWheelY", NN[NN.MouseWheelZ = 9] = "MouseWheelZ", NN[NN.Move = 12] = "Move"
    }(ZN || (ZN = {})),
    function(NN) {
      NN[NN.Horizontal = 0] = "Horizontal", NN[NN.Vertical = 1] = "Vertical", NN[NN.LeftClick = 2] = "LeftClick", NN[NN.MiddleClick = 3] = "MiddleClick", NN[NN.RightClick = 4] = "RightClick", NN[NN.BrowserBack = 5] = "BrowserBack", NN[NN.BrowserForward = 6] = "BrowserForward", NN[NN.MouseWheelX = 7] = "MouseWheelX", NN[NN.MouseWheelY = 8] = "MouseWheelY", NN[NN.MouseWheelZ = 9] = "MouseWheelZ", NN[NN.DeltaHorizontal = 10] = "DeltaHorizontal", NN[NN.DeltaVertical = 11] = "DeltaVertical"
    }(bN || (bN = {})),
    function(NN) {
      NN[NN.Cross = 0] = "Cross", NN[NN.Circle = 1] = "Circle", NN[NN.Square = 2] = "Square", NN[NN.Triangle = 3] = "Triangle", NN[NN.L1 = 4] = "L1", NN[NN.R1 = 5] = "R1", NN[NN.L2 = 6] = "L2", NN[NN.R2 = 7] = "R2", NN[NN.Share = 8] = "Share", NN[NN.Options = 9] = "Options", NN[NN.L3 = 10] = "L3", NN[NN.R3 = 11] = "R3", NN[NN.DPadUp = 12] = "DPadUp", NN[NN.DPadDown = 13] = "DPadDown", NN[NN.DPadLeft = 14] = "DPadLeft", NN[NN.DPadRight = 15] = "DPadRight", NN[NN.Home = 16] = "Home", NN[NN.TouchPad = 17] = "TouchPad", NN[NN.LStickXAxis = 18] = "LStickXAxis", NN[NN.LStickYAxis = 19] = "LStickYAxis", NN[NN.RStickXAxis = 20] = "RStickXAxis", NN[NN.RStickYAxis = 21] = "RStickYAxis"
    }(GN || (GN = {})),
    function(NN) {
      NN[NN.Cross = 0] = "Cross", NN[NN.Circle = 1] = "Circle", NN[NN.Square = 2] = "Square", NN[NN.Triangle = 3] = "Triangle", NN[NN.L1 = 4] = "L1", NN[NN.R1 = 5] = "R1", NN[NN.L2 = 6] = "L2", NN[NN.R2 = 7] = "R2", NN[NN.Create = 8] = "Create", NN[NN.Options = 9] = "Options", NN[NN.L3 = 10] = "L3", NN[NN.R3 = 11] = "R3", NN[NN.DPadUp = 12] = "DPadUp", NN[NN.DPadDown = 13] = "DPadDown", NN[NN.DPadLeft = 14] = "DPadLeft", NN[NN.DPadRight = 15] = "DPadRight", NN[NN.Home = 16] = "Home", NN[NN.TouchPad = 17] = "TouchPad", NN[NN.LStickXAxis = 18] = "LStickXAxis", NN[NN.LStickYAxis = 19] = "LStickYAxis", NN[NN.RStickXAxis = 20] = "RStickXAxis", NN[NN.RStickYAxis = 21] = "RStickYAxis"
    }(sN || (sN = {})),
    function(NN) {
      NN[NN.A = 0] = "A", NN[NN.B = 1] = "B", NN[NN.X = 2] = "X", NN[NN.Y = 3] = "Y", NN[NN.LB = 4] = "LB", NN[NN.RB = 5] = "RB", NN[NN.LT = 6] = "LT", NN[NN.RT = 7] = "RT", NN[NN.Back = 8] = "Back", NN[NN.Start = 9] = "Start", NN[NN.LS = 10] = "LS", NN[NN.RS = 11] = "RS", NN[NN.DPadUp = 12] = "DPadUp", NN[NN.DPadDown = 13] = "DPadDown", NN[NN.DPadLeft = 14] = "DPadLeft", NN[NN.DPadRight = 15] = "DPadRight", NN[NN.Home = 16] = "Home", NN[NN.LStickXAxis = 17] = "LStickXAxis", NN[NN.LStickYAxis = 18] = "LStickYAxis", NN[NN.RStickXAxis = 19] = "RStickXAxis", NN[NN.RStickYAxis = 20] = "RStickYAxis"
    }(cN || (cN = {})),
    function(NN) {
      NN[NN.B = 0] = "B", NN[NN.A = 1] = "A", NN[NN.Y = 2] = "Y", NN[NN.X = 3] = "X", NN[NN.L = 4] = "L", NN[NN.R = 5] = "R", NN[NN.ZL = 6] = "ZL", NN[NN.ZR = 7] = "ZR", NN[NN.Minus = 8] = "Minus", NN[NN.Plus = 9] = "Plus", NN[NN.LS = 10] = "LS", NN[NN.RS = 11] = "RS", NN[NN.DPadUp = 12] = "DPadUp", NN[NN.DPadDown = 13] = "DPadDown", NN[NN.DPadLeft = 14] = "DPadLeft", NN[NN.DPadRight = 15] = "DPadRight", NN[NN.Home = 16] = "Home", NN[NN.Capture = 17] = "Capture", NN[NN.LStickXAxis = 18] = "LStickXAxis", NN[NN.LStickYAxis = 19] = "LStickYAxis", NN[NN.RStickXAxis = 20] = "RStickXAxis", NN[NN.RStickYAxis = 21] = "RStickYAxis"
    }(oN || (oN = {}));
    var CN = eN(44959);
    class MN {
      static CreateDeviceEvent(NN, nN, eN, tN, ON, VN, uN) {
        switch (NN) {
          case wN.Keyboard:
            return this._CreateKeyboardEvent(eN, tN, ON, VN);
          case wN.Mouse:
            if (eN === ZN.MouseWheelX || eN === ZN.MouseWheelY || eN === ZN.MouseWheelZ) return this._CreateWheelEvent(NN, nN, eN, tN, ON, VN);
          case wN.Touch:
            return this._CreatePointerEvent(NN, nN, eN, tN, ON, VN, uN);
          default:
            throw `Unable to generate event for device ${wN[NN]}`
        }
      }
      static _CreatePointerEvent(NN, nN, eN, tN, ON, VN, uN) {
        const KN = this._CreateMouseEvent(NN, nN, eN, tN, ON, VN);
        NN === wN.Mouse ? (KN.deviceType = wN.Mouse, KN.pointerId = 1, KN.pointerType = "mouse") : (KN.deviceType = wN.Touch, KN.pointerId = uN ?? nN, KN.pointerType = "touch");
        let HN = 0;
        return HN += ON.pollInput(NN, nN, ZN.LeftClick), HN += 2 * ON.pollInput(NN, nN, ZN.RightClick), HN += 4 * ON.pollInput(NN, nN, ZN.MiddleClick), KN.buttons = HN, eN === ZN.Move ? KN.type = "pointermove" : eN >= ZN.LeftClick && eN <= ZN.RightClick && (KN.type = 1 === tN ? "pointerdown" : "pointerup", KN.button = eN - 2), KN
      }
      static _CreateWheelEvent(NN, nN, eN, tN, ON, VN) {
        const uN = this._CreateMouseEvent(NN, nN, eN, tN, ON, VN);
        switch (uN.pointerId = 1, uN.type = "wheel", uN.deltaMode = CN.b.DOM_DELTA_PIXEL, uN.deltaX = 0, uN.deltaY = 0, uN.deltaZ = 0, eN) {
          case ZN.MouseWheelX:
            uN.deltaX = tN;
            break;
          case ZN.MouseWheelY:
            uN.deltaY = tN;
            break;
          case ZN.MouseWheelZ:
            uN.deltaZ = tN
        }
        return uN
      }
      static _CreateMouseEvent(NN, nN, eN, tN, ON, VN) {
        const uN = this._CreateEvent(VN),
          KN = ON.pollInput(NN, nN, ZN.Horizontal),
          HN = ON.pollInput(NN, nN, ZN.Vertical);
        return VN ? (uN.movementX = 0, uN.movementY = 0, uN.offsetX = uN.movementX - VN.getBoundingClientRect().x, uN.offsetY = uN.movementY - VN.getBoundingClientRect().y) : (uN.movementX = ON.pollInput(NN, nN, 10), uN.movementY = ON.pollInput(NN, nN, 11), uN.offsetX = 0, uN.offsetY = 0), this._CheckNonCharacterKeys(uN, ON), uN.clientX = KN, uN.clientY = HN, uN.x = KN, uN.y = HN, uN.deviceType = NN, uN.deviceSlot = nN, uN.inputIndex = eN, uN
      }
      static _CreateKeyboardEvent(NN, nN, eN, tN) {
        const ON = this._CreateEvent(tN);
        return this._CheckNonCharacterKeys(ON, eN), ON.deviceType = wN.Keyboard, ON.deviceSlot = 0, ON.inputIndex = NN, ON.type = 1 === nN ? "keydown" : "keyup", ON.key = String.fromCharCode(NN), ON.keyCode = NN, ON
      }
      static _CheckNonCharacterKeys(NN, nN) {
        const eN = nN.isDeviceAvailable(wN.Keyboard),
          tN = eN && 1 === nN.pollInput(wN.Keyboard, 0, 18),
          ON = eN && 1 === nN.pollInput(wN.Keyboard, 0, 17),
          VN = eN && (1 === nN.pollInput(wN.Keyboard, 0, 91) || 1 === nN.pollInput(wN.Keyboard, 0, 92) || 1 === nN.pollInput(wN.Keyboard, 0, 93)),
          uN = eN && 1 === nN.pollInput(wN.Keyboard, 0, 16);
        NN.altKey = tN, NN.ctrlKey = ON, NN.metaKey = VN, NN.shiftKey = uN
      }
      static _CreateEvent(NN) {
        const nN = {
          preventDefault: () => {}
        };
        return nN.target = NN, nN
      }
    }
    class DN {
      constructor(NN, nN, eN) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(NN, nN, ((NN, nN, tN, ON) => {
          const VN = MN.CreateDeviceEvent(NN, nN, tN, ON, this);
          eN(NN, nN, VN)
        })) : this._createDummyNativeInput()
      }
      pollInput(NN, nN, eN) {
        return this._nativeInput.pollInput(NN, nN, eN)
      }
      isDeviceAvailable(NN) {
        return NN === wN.Mouse || NN === wN.Touch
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
    const pN = Object.keys(ZN).length / 2;
    class vN {
      constructor(NN, nN, eN, ON) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = tN.l.IsSafari(), this._usingMacOs = (0, XN.h)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = NN => {}, this._keyboardUpEvent = NN => {}, this._keyboardBlurEvent = NN => {}, this._pointerMoveEvent = NN => {}, this._pointerDownEvent = NN => {}, this._pointerUpEvent = NN => {}, this._pointerCancelEvent = NN => {}, this._pointerCancelTouch = NN => {}, this._pointerLeaveEvent = NN => {}, this._pointerWheelEvent = NN => {}, this._pointerBlurEvent = NN => {}, this._pointerMacOsChromeOutEvent = NN => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, XN.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, XN.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = NN => {}, this._gamepadDisconnectedEvent = NN => {}, this._eventPrefix = tN.l.GetPointerPrefix(NN), this._engine = NN, this._onDeviceConnected = nN, this._onDeviceDisconnected = eN, this._onInputChanged = ON, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(NN, nN, eN) {
        const ON = this._inputs[NN][nN];
        if (!ON) throw `Unable to find device ${wN[NN]}`;
        NN >= wN.DualShock && NN <= wN.DualSense && this._updateDevice(NN, nN, eN);
        const VN = ON[eN];
        if (void 0 === VN) throw `Unable to find input ${eN} for device ${wN[NN]} in slot ${nN}`;
        return eN === ZN.Move && tN.l.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), VN
      }
      isDeviceAvailable(NN) {
        return void 0 !== this._inputs[NN]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const NN = this?._engine.getInputElement();
        if (NN && (!this._eventsAttached || this._elementToAttachTo !== NN)) {
          if (this._disableEvents(), this._inputs)
            for (const NN of this._inputs)
              if (NN)
                for (const nN in NN) {
                  const eN = NN[+nN];
                  if (eN)
                    for (let NN = 0; NN < eN.length; NN++) eN[NN] = 0
                }
          this._elementToAttachTo = NN, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const NN = navigator.getGamepads();
          for (const nN of NN) nN && this._addGamePad(nN)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(wN.Mouse, 0, 0, 0)
      }
      _addGamePad(NN) {
        const nN = this._getGamepadDeviceType(NN.id),
          eN = NN.index;
        this._gamepads = this._gamepads || new Array(NN.index + 1), this._registerDevice(nN, eN, NN.buttons.length + NN.axes.length), this._gamepads[eN] = nN
      }
      _addPointerDevice(NN, nN, eN, tN) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(NN, nN, pN);
        const ON = this._inputs[NN][nN];
        ON[0] = eN, ON[1] = tN
      }
      _registerDevice(NN, nN, eN) {
        if (void 0 === nN) throw `Unable to register device ${wN[NN]} to undefined slot.`;
        if (this._inputs[NN] || (this._inputs[NN] = {}), !this._inputs[NN][nN]) {
          const tN = new Array(eN);
          tN.fill(0), this._inputs[NN][nN] = tN, this._onDeviceConnected(NN, nN)
        }
      }
      _unregisterDevice(NN, nN) {
        this._inputs[NN][nN] && (delete this._inputs[NN][nN], this._onDeviceDisconnected(NN, nN))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = NN => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(wN.Keyboard, 0, 255));
          const nN = this._inputs[wN.Keyboard][0];
          if (nN) {
            nN[NN.keyCode] = 1;
            const eN = NN;
            eN.inputIndex = NN.keyCode, this._usingMacOs && NN.metaKey && "Meta" !== NN.key && (this._metaKeys.includes(NN.keyCode) || this._metaKeys.push(NN.keyCode)), this._onInputChanged(wN.Keyboard, 0, eN)
          }
        }, this._keyboardUpEvent = NN => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(wN.Keyboard, 0, 255));
          const nN = this._inputs[wN.Keyboard][0];
          if (nN) {
            nN[NN.keyCode] = 0;
            const eN = NN;
            if (eN.inputIndex = NN.keyCode, this._usingMacOs && "Meta" === NN.key && this._metaKeys.length > 0) {
              for (const NN of this._metaKeys) {
                const eN = MN.CreateDeviceEvent(wN.Keyboard, 0, NN, 0, this, this._elementToAttachTo);
                nN[NN] = 0, this._onInputChanged(wN.Keyboard, 0, eN)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(wN.Keyboard, 0, eN)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const NN = this._inputs[wN.Keyboard][0];
            for (let nN = 0; nN < NN.length; nN++)
              if (0 !== NN[nN]) {
                NN[nN] = 0;
                const eN = MN.CreateDeviceEvent(wN.Keyboard, 0, nN, 0, this, this._elementToAttachTo);
                this._onInputChanged(wN.Keyboard, 0, eN)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, XN.h)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let tN = 0; tN < this._maxTouchPoints; tN++) this._activeTouchIds[tN] = -1;
        this._pointerMoveEvent = NN => {
          const nN = this._getPointerType(NN);
          let eN = nN === wN.Mouse ? 0 : this._activeTouchIds.indexOf(NN.pointerId);
          if (nN === wN.Touch && -1 === eN) {
            if (0 === NN.buttons) return;
            const ON = this._activeTouchIds.indexOf(-1);
            if (!(ON >= 0)) return void tN.l.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            eN = ON, this._activeTouchIds[ON] = NN.pointerId, this._onDeviceConnected(nN, eN)
          }
          this._inputs[nN] || (this._inputs[nN] = {}), this._inputs[nN][eN] || this._addPointerDevice(nN, eN, NN.clientX, NN.clientY);
          const ON = this._inputs[nN][eN];
          if (ON) {
            const tN = NN;
            tN.inputIndex = ZN.Move, ON[ZN.Horizontal] = NN.clientX, ON[ZN.Vertical] = NN.clientY, nN === wN.Touch && 0 === ON[ZN.LeftClick] && (ON[ZN.LeftClick] = 1), void 0 === NN.pointerId && (NN.pointerId = this._mouseId), this._onInputChanged(nN, eN, tN), this._usingSafari || -1 === NN.button || (tN.inputIndex = NN.button + 2, ON[NN.button + 2] = ON[NN.button + 2] ? 0 : 1, this._onInputChanged(nN, eN, tN))
          }
        }, this._pointerDownEvent = NN => {
          const nN = this._getPointerType(NN);
          let eN = nN === wN.Mouse ? 0 : NN.pointerId;
          if (nN === wN.Touch) {
            let nN = this._activeTouchIds.indexOf(NN.pointerId);
            if (-1 === nN && (nN = this._activeTouchIds.indexOf(-1)), !(nN >= 0)) return void tN.l.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            eN = nN, this._activeTouchIds[nN] = NN.pointerId
          }
          this._inputs[nN] || (this._inputs[nN] = {}), this._inputs[nN][eN] ? nN === wN.Touch && this._onDeviceConnected(nN, eN) : this._addPointerDevice(nN, eN, NN.clientX, NN.clientY);
          const ON = this._inputs[nN][eN];
          if (ON) {
            const tN = ON[ZN.Horizontal],
              uN = ON[ZN.Vertical];
            if (nN === wN.Mouse) {
              if (void 0 === NN.pointerId && (NN.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (VN) {}
            } else if (NN.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(NN.pointerId)
            } catch (VN) {}
            ON[ZN.Horizontal] = NN.clientX, ON[ZN.Vertical] = NN.clientY, ON[NN.button + 2] = 1;
            const KN = NN;
            KN.inputIndex = NN.button + 2, this._onInputChanged(nN, eN, KN), tN === NN.clientX && uN === NN.clientY || (KN.inputIndex = ZN.Move, this._onInputChanged(nN, eN, KN))
          }
        }, this._pointerUpEvent = NN => {
          const nN = this._getPointerType(NN),
            eN = nN === wN.Mouse ? 0 : this._activeTouchIds.indexOf(NN.pointerId);
          if (nN === wN.Touch) {
            if (-1 === eN) return;
            this._activeTouchIds[eN] = -1
          }
          const tN = this._inputs[nN]?.[eN];
          let ON = NN.button,
            VN = tN && 0 !== tN[ON + 2];
          if (!VN && this._isUsingFirefox && this._usingMacOs && tN && (ON = 2 === ON ? 0 : 2, VN = 0 !== tN[ON + 2]), VN) {
            const VN = tN[ZN.Horizontal],
              uN = tN[ZN.Vertical];
            tN[ZN.Horizontal] = NN.clientX, tN[ZN.Vertical] = NN.clientY, tN[ON + 2] = 0;
            const KN = NN;
            void 0 === NN.pointerId && (NN.pointerId = this._mouseId), VN === NN.clientX && uN === NN.clientY || (KN.inputIndex = ZN.Move, this._onInputChanged(nN, eN, KN)), KN.inputIndex = ON + 2, nN === wN.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : NN.pointerId && this._elementToAttachTo.hasPointerCapture?.(NN.pointerId) && this._elementToAttachTo.releasePointerCapture(NN.pointerId), this._onInputChanged(nN, eN, KN), nN === wN.Touch && this._onDeviceDisconnected(nN, eN)
          }
        }, this._pointerCancelTouch = NN => {
          const nN = this._activeTouchIds.indexOf(NN);
          if (-1 === nN) return;
          this._elementToAttachTo.hasPointerCapture?.(NN) && this._elementToAttachTo.releasePointerCapture(NN), this._inputs[wN.Touch][nN][ZN.LeftClick] = 0;
          const eN = MN.CreateDeviceEvent(wN.Touch, nN, ZN.LeftClick, 0, this, this._elementToAttachTo, NN);
          this._onInputChanged(wN.Touch, nN, eN), this._activeTouchIds[nN] = -1, this._onDeviceDisconnected(wN.Touch, nN)
        }, this._pointerCancelEvent = NN => {
          if ("mouse" === NN.pointerType) {
            const NN = this._inputs[wN.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let nN = ZN.LeftClick; nN <= ZN.BrowserForward; nN++)
              if (1 === NN[nN]) {
                NN[nN] = 0;
                const eN = MN.CreateDeviceEvent(wN.Mouse, 0, nN, 0, this, this._elementToAttachTo);
                this._onInputChanged(wN.Mouse, 0, eN)
              }
          } else this._pointerCancelTouch(NN.pointerId)
        }, this._pointerLeaveEvent = NN => {
          "pen" === NN.pointerType && this._pointerCancelTouch(NN.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let NN = !1;
        const nN = function() {};
        try {
          const eN = Object.defineProperty({}, "passive", {
            get: function() {
              NN = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", nN, eN), this._elementToAttachTo.removeEventListener("test", nN, eN)
        } catch (eN) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(wN.Mouse)) {
            const NN = this._inputs[wN.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let nN = ZN.LeftClick; nN <= ZN.BrowserForward; nN++)
              if (1 === NN[nN]) {
                NN[nN] = 0;
                const eN = MN.CreateDeviceEvent(wN.Mouse, 0, nN, 0, this, this._elementToAttachTo);
                this._onInputChanged(wN.Mouse, 0, eN)
              }
          }
          if (this.isDeviceAvailable(wN.Touch)) {
            const NN = this._inputs[wN.Touch];
            for (let nN = 0; nN < this._activeTouchIds.length; nN++) {
              const eN = this._activeTouchIds[nN];
              if (this._elementToAttachTo.hasPointerCapture?.(eN) && this._elementToAttachTo.releasePointerCapture(eN), -1 !== eN && 1 === NN[nN]?.[ZN.LeftClick]) {
                NN[nN][ZN.LeftClick] = 0;
                const tN = MN.CreateDeviceEvent(wN.Touch, nN, ZN.LeftClick, 0, this, this._elementToAttachTo, eN);
                this._onInputChanged(wN.Touch, nN, tN), this._activeTouchIds[nN] = -1, this._onDeviceDisconnected(wN.Touch, nN)
              }
            }
          }
        }, this._pointerWheelEvent = NN => {
          const nN = wN.Mouse;
          this._inputs[nN] || (this._inputs[nN] = []), this._inputs[nN][0] || (this._pointerActive = !0, this._registerDevice(nN, 0, pN));
          const eN = this._inputs[nN][0];
          if (eN) {
            eN[ZN.MouseWheelX] = NN.deltaX || 0, eN[ZN.MouseWheelY] = NN.deltaY || NN.wheelDelta || 0, eN[ZN.MouseWheelZ] = NN.deltaZ || 0;
            const tN = NN;
            void 0 === NN.pointerId && (NN.pointerId = this._mouseId), 0 !== eN[ZN.MouseWheelX] && (tN.inputIndex = ZN.MouseWheelX, this._onInputChanged(nN, 0, tN)), 0 !== eN[ZN.MouseWheelY] && (tN.inputIndex = ZN.MouseWheelY, this._onInputChanged(nN, 0, tN)), 0 !== eN[ZN.MouseWheelZ] && (tN.inputIndex = ZN.MouseWheelZ, this._onInputChanged(nN, 0, tN))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = NN => {
          NN.buttons > 1 && this._pointerCancelEvent(NN)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!NN && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(wN.Mouse)) {
            const NN = this._inputs[wN.Mouse][0];
            NN[ZN.MouseWheelX] = 0, NN[ZN.MouseWheelY] = 0, NN[ZN.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = NN => {
          this._addGamePad(NN.gamepad)
        }, this._gamepadDisconnectedEvent = NN => {
          if (this._gamepads) {
            const nN = this._getGamepadDeviceType(NN.gamepad.id),
              eN = NN.gamepad.index;
            this._unregisterDevice(nN, eN), delete this._gamepads[eN]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(NN, nN, eN) {
        const tN = navigator.getGamepads()[nN];
        if (tN && NN === this._gamepads[nN]) {
          const ON = this._inputs[NN][nN];
          eN >= tN.buttons.length ? ON[eN] = tN.axes[eN - tN.buttons.length].valueOf() : ON[eN] = tN.buttons[eN].value
        }
      }
      _getGamepadDeviceType(NN) {
        return -1 !== NN.indexOf("054c") ? -1 !== NN.indexOf("0ce6") ? wN.DualSense : wN.DualShock : -1 !== NN.indexOf("Xbox One") || -1 !== NN.search("Xbox 360") || -1 !== NN.search("xinput") || -1 !== NN.indexOf("045e") && -1 === NN.indexOf("Surface Dock") ? wN.Xbox : -1 !== NN.indexOf("057e") ? wN.Switch : wN.Generic
      }
      _getPointerType(NN) {
        let nN = wN.Mouse;
        return ("touch" === NN.pointerType || "pen" === NN.pointerType || NN.touches) && (nN = wN.Touch), nN
      }
    }
    class IN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = nN, this.deviceSlot = eN, this.onInputChangedObservable = new uN.c, this._deviceInputSystem = NN
      }
      getInput(NN) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, NN)
      }
    }
    class SN {
      constructor(NN) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = NN => {
          for (let nN = 0; nN < this._devices.length; nN++) {
            const eN = this._devices[nN];
            for (const tN in eN) {
              const eN = +tN;
              NN._addDevice(new IN(this._deviceInputSystem, nN, eN))
            }
          }
          this._registeredManagers.push(NN)
        }, this.unregisterManager = NN => {
          const nN = this._registeredManagers.indexOf(NN);
          nN > -1 && this._registeredManagers.splice(nN, 1)
        };
        const nN = Object.keys(wN).length / 2;
        this._devices = new Array(nN);
        const eN = (NN, nN) => {
            this._devices[NN] || (this._devices[NN] = new Array), this._devices[NN][nN] || (this._devices[NN][nN] = nN);
            for (const eN of this._registeredManagers) {
              const tN = new IN(this._deviceInputSystem, NN, nN);
              eN._addDevice(tN)
            }
          },
          tN = (NN, nN) => {
            this._devices[NN]?.[nN] && delete this._devices[NN][nN];
            for (const eN of this._registeredManagers) eN._removeDevice(NN, nN)
          },
          ON = (NN, nN, eN) => {
            if (eN)
              for (const tN of this._registeredManagers) tN._onInputChanged(NN, nN, eN)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new DN(eN, tN, ON) : this._deviceInputSystem = new vN(NN, eN, tN, ON)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class kN {
      getDeviceSource(NN, nN) {
        if (void 0 === nN) {
          if (void 0 === this._firstDevice[NN]) return null;
          nN = this._firstDevice[NN]
        }
        return this._devices[NN] && void 0 !== this._devices[NN][nN] ? this._devices[NN][nN] : null
      }
      getDeviceSources(NN) {
        return this._devices[NN] ? this._devices[NN].filter((NN => !!NN)) : []
      }
      constructor(NN) {
        const nN = Object.keys(wN).length / 2;
        this._devices = new Array(nN), this._firstDevice = new Array(nN), this._engine = NN, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new SN(NN)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new uN.c((NN => {
          for (const nN of this._devices)
            if (nN)
              for (const eN of nN) eN && this.onDeviceConnectedObservable.notifyObserver(NN, eN)
        })), this.onDeviceDisconnectedObservable = new uN.c, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = NN.xW.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.xW.remove(this._onDisposeObserver)
      }
      _addDevice(NN) {
        this._devices[NN.deviceType] || (this._devices[NN.deviceType] = []), this._devices[NN.deviceType][NN.deviceSlot] || (this._devices[NN.deviceType][NN.deviceSlot] = NN, this._updateFirstDevices(NN.deviceType)), this.onDeviceConnectedObservable.notifyObservers(NN)
      }
      _removeDevice(NN, nN) {
        const eN = this._devices[NN]?.[nN];
        this.onDeviceDisconnectedObservable.notifyObservers(eN), this._devices[NN]?.[nN] && delete this._devices[NN][nN], this._updateFirstDevices(NN)
      }
      _onInputChanged(NN, nN, eN) {
        this._devices[NN]?.[nN]?.onInputChangedObservable.notifyObservers(eN)
      }
      _updateFirstDevices(NN) {
        switch (NN) {
          case wN.Keyboard:
          case wN.Mouse:
            this._firstDevice[NN] = 0;
            break;
          case wN.Touch:
          case wN.DualSense:
          case wN.DualShock:
          case wN.Xbox:
          case wN.Switch:
          case wN.Generic: {
            delete this._firstDevice[NN];
            const nN = this._devices[NN];
            if (nN)
              for (let eN = 0; eN < nN.length; eN++)
                if (nN[eN]) {
                  this._firstDevice[NN] = eN;
                  break
                } break
          }
        }
      }
    }
    var UN = eN(44965);
    class QN {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get wu() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(NN) {
        this._singleClick = NN
      }
      set wu(NN) {
        this._doubleClick = NN
      }
      set hasSwiped(NN) {
        this._hasSwiped = NN
      }
      set ignore(NN) {
        this._ignore = NN
      }
    }
    class lN {
      constructor(NN) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new fN.p(0, 0), this._previousStartingPointerPosition = new fN.p(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = NN || YN.e.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(NN) {
        return this._meshUnderPointerId[NN] || null
      }
      get unTranslatedPointer() {
        return new fN.p(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(NN) {
        this._pointerX = NN
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(NN) {
        this._pointerY = NN
      }
      _updatePointerPosition(NN) {
        const nN = this._scene.zB().getInputElementClientRect();
        nN && (this._pointerX = NN.clientX - nN.left, this._pointerY = NN.clientY - nN.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(NN, nN) {
        const eN = this._scene,
          tN = eN.zB(),
          ON = tN.getInputElement();
        ON && (ON.tabIndex = tN.canvasTabIndex, eN.doNotHandleCursors || (ON.style.cursor = eN.defaultCursor)), this._setCursorAndPointerOverMesh(NN, nN, eN);
        for (const KN of eN._pointerMoveStage) {
          NN = NN || this._pickMove(nN);
          const eN = !!NN?.pickedMesh;
          NN = KN.action(this._unTranslatedPointerX, this._unTranslatedPointerY, NN, eN, ON)
        }
        const VN = nN.inputIndex >= ZN.MouseWheelX && nN.inputIndex <= ZN.MouseWheelZ ? JN.c.POINTERWHEEL : JN.c.POINTERMOVE;
        let uN;
        eN.onPointerMove && (NN = NN || this._pickMove(nN), eN.onPointerMove(nN, NN, VN)), NN ? (uN = new JN.e(VN, nN, NN), this._setRayOnPointerInfo(NN, nN)) : (uN = new JN.e(VN, nN, null, this), this._movePointerInfo = uN), eN.onPointerObservable.hasObservers() && eN.onPointerObservable.notifyObservers(uN, VN)
      }
      _setRayOnPointerInfo(NN, nN) {
        const eN = this._scene;
        NN && UN.b._IsPickingAvailable && (NN.ray || (NN.ray = eN.createPickingRay(nN.offsetX, nN.offsetY, fN.d.Identity(), eN.activeCamera)))
      }
      _addCameraPointerObserver(NN, nN) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(NN, nN)
      }
      _removeCameraPointerObserver(NN) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(NN)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(NN, nN, eN) {
        const tN = this._scene,
          ON = new JN.d(eN, nN, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return NN && (ON.originalPickingInfo = NN, ON.ray = NN.ray, "xr-near" === nN.pointerType && NN.originMesh && (ON.nearInteractionPickingInfo = NN)), tN.onPrePointerObservable.notifyObservers(ON, eN), !!ON.skipOnPointerObservable
      }
      _pickMove(NN) {
        const nN = this._scene,
          eN = nN.oL(this._unTranslatedPointerX, this._unTranslatedPointerY, nN.pointerMovePredicate, nN.pointerMoveFastCheck, nN.cameraToUseForPointers, nN.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(eN, NN, nN), eN
      }
      _updateMeshUnderPointer() {
        const NN = this._scene;
        if (!NN.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || NN.skipPointerMovePicking || !NN.cameraToUseForPointers && !NN.activeCamera) return;
        this._ensurePointerMovePredicate();
        const nN = this._pointerX,
          eN = this._pointerY,
          tN = this._unTranslatedPointerX,
          ON = this._unTranslatedPointerY;
        for (const VN of this._latestPointerMoveEvents.values()) this._pointerX = VN.pointerX, this._pointerY = VN.pointerY, this._unTranslatedPointerX = VN.unTranslatedPointerX, this._unTranslatedPointerY = VN.unTranslatedPointerY, this._pickMove(VN.event);
        this._pointerX = nN, this._pointerY = eN, this._unTranslatedPointerX = tN, this._unTranslatedPointerY = ON
      }
      _ensurePointerMovePredicate() {
        const NN = this._scene;
        NN.pointerMovePredicate || (NN.pointerMovePredicate = nN => (nN._isPointerMovePickable ?? nN.KT) && nN.isVisible && nN.isReady() && nN.isEnabled() && (nN.enablePointerMoveEvents || NN.constantlyUpdateMeshUnderPointer || null !== nN._getActionManagerForTrigger()) && (!NN.cameraToUseForPointers || 0 !== (NN.cameraToUseForPointers.layerMask & nN.layerMask)))
      }
      _setCursorAndPointerOverMesh(NN, nN, eN) {
        const tN = eN.zB().getInputElement();
        if (NN?.pickedMesh) {
          if (this.setPointerOverMesh(NN.pickedMesh, nN.pointerId, NN, nN), !eN.doNotHandleCursors && tN && this._pointerOverMesh) {
            const NN = this._pointerOverMesh._getActionManagerForTrigger();
            NN && NN.hasPointerTriggers && (tN.style.cursor = NN.hoverCursor || eN.hoverCursor)
          }
        } else this.setPointerOverMesh(null, nN.pointerId, NN, nN)
      }
      simulatePointerMove(NN, nN) {
        const eN = new PointerEvent("pointermove", nN);
        eN.inputIndex = ZN.Move, this._checkPrePointerObservable(NN, eN, JN.c.POINTERMOVE) || this._processPointerMove(NN, eN)
      }
      simulatePointerDown(NN, nN) {
        const eN = new PointerEvent("pointerdown", nN);
        eN.inputIndex = eN.button + 2, this._checkPrePointerObservable(NN, eN, JN.c.POINTERDOWN) || this._processPointerDown(NN, eN)
      }
      _processPointerDown(NN, nN) {
        const eN = this._scene;
        if (NN?.pickedMesh) {
          this._pickedDownMesh = NN.pickedMesh;
          const tN = NN.pickedMesh._getActionManagerForTrigger();
          if (tN) {
            if (tN.hasPickTriggers) switch (tN.processTrigger(5, new BN(NN.pickedMesh, eN.pointerX, eN.pointerY, NN.pickedMesh, nN, NN)), nN.button) {
              case 0:
                tN.processTrigger(2, new BN(NN.pickedMesh, eN.pointerX, eN.pointerY, NN.pickedMesh, nN, NN));
                break;
              case 1:
                tN.processTrigger(4, new BN(NN.pickedMesh, eN.pointerX, eN.pointerY, NN.pickedMesh, nN, NN));
                break;
              case 2:
                tN.processTrigger(3, new BN(NN.pickedMesh, eN.pointerX, eN.pointerY, NN.pickedMesh, nN, NN))
            }
            tN.hasSpecificTrigger(8) && window.setTimeout((() => {
              const NN = eN.oL(this._unTranslatedPointerX, this._unTranslatedPointerY, (NN => NN.KT && NN.isVisible && NN.isReady() && NN.actionManager && NN.actionManager.hasSpecificTrigger(8) && NN === this._pickedDownMesh), !1, eN.cameraToUseForPointers);
              NN?.pickedMesh && tN && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > lN.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, tN.processTrigger(8, BN.CreateNew(NN.pickedMesh, nN)))
            }), lN.LongPressDelay)
          }
        } else
          for (const VN of eN._pointerDownStage) NN = VN.action(this._unTranslatedPointerX, this._unTranslatedPointerY, NN, nN, !1);
        let tN;
        const ON = JN.c.POINTERDOWN;
        NN ? (eN.onPointerDown && eN.onPointerDown(nN, NN, ON), tN = new JN.e(ON, nN, NN), this._setRayOnPointerInfo(NN, nN)) : tN = new JN.e(ON, nN, null, this), eN.onPointerObservable.hasObservers() && eN.onPointerObservable.notifyObservers(tN, ON)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(NN, nN, eN) {
        const tN = new PointerEvent("pointerup", nN);
        tN.inputIndex = ZN.Move;
        const ON = new QN;
        eN ? ON.wu = !0 : ON.singleClick = !0, this._checkPrePointerObservable(NN, tN, JN.c.POINTERUP) || this._processPointerUp(NN, tN, ON)
      }
      _processPointerUp(NN, nN, eN) {
        const tN = this._scene;
        if (NN?.pickedMesh) {
          if (this._pickedUpMesh = NN.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (tN.onPointerPick && tN.onPointerPick(nN, NN), eN.singleClick && !eN.ignore && tN.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const eN = JN.c.POINTERPICK,
              ON = new JN.e(eN, nN, NN);
            this._setRayOnPointerInfo(NN, nN), tN.onPointerObservable.notifyObservers(ON, eN)
          }
          const ON = NN.pickedMesh._getActionManagerForTrigger();
          if (ON && !eN.ignore) {
            ON.processTrigger(7, BN.CreateNew(NN.pickedMesh, nN, NN)), !eN.hasSwiped && eN.singleClick && ON.processTrigger(1, BN.CreateNew(NN.pickedMesh, nN, NN));
            const tN = NN.pickedMesh._getActionManagerForTrigger(6);
            eN.wu && tN && tN.processTrigger(6, BN.CreateNew(NN.pickedMesh, nN, NN))
          }
        } else if (!eN.ignore)
          for (const ON of tN._pointerUpStage) NN = ON.action(this._unTranslatedPointerX, this._unTranslatedPointerY, NN, nN, eN.wu);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const NN = this._pickedDownMesh._getActionManagerForTrigger(16);
          NN && NN.processTrigger(16, BN.CreateNew(this._pickedDownMesh, nN))
        }
        if (!eN.ignore) {
          const ON = new JN.e(JN.c.POINTERUP, nN, NN);
          if (this._setRayOnPointerInfo(NN, nN), tN.onPointerObservable.notifyObservers(ON, JN.c.POINTERUP), tN.onPointerUp && tN.onPointerUp(nN, NN, JN.c.POINTERUP), !eN.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let ON = 0;
            if (eN.singleClick ? ON = JN.c.POINTERTAP : eN.wu && (ON = JN.c.POINTERDOUBLETAP), ON) {
              const eN = new JN.e(ON, nN, NN);
              tN.onPointerObservable.hasObservers() && tN.onPointerObservable.hasSpecificMask(ON) && tN.onPointerObservable.notifyObservers(eN, ON)
            }
          }
        }
      }
      isPointerCaptured() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[NN]
      }
      attachControl() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const ON = this._scene,
          VN = ON.zB();
        tN || (tN = VN.getInputElement()), this._alreadyAttached && this.detachControl(), tN && (this._alreadyAttachedTo = tN), this._deviceSourceManager = new kN(VN), this._initActionManager = NN => {
          if (!this._meshPickProceed) {
            const nN = ON.skipPointerUpPicking || 0 === ON._registeredActions && !this._checkForPicking() && !ON.onPointerUp ? null : ON.oL(this._unTranslatedPointerX, this._unTranslatedPointerY, ON.pointerUpPredicate, ON.pointerUpFastCheck, ON.cameraToUseForPointers, ON.pointerUpTrianglePredicate);
            this._currentPickResult = nN, nN && (NN = nN.hit && nN.pickedMesh ? nN.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return NN
        }, this._delayedSimpleClick = (NN, nN, eN) => {
          if ((Date.now() - this._previousStartingPointerTime > lN.DoubleClickDelay && !this._doubleClickOccured || NN !== this._previousButtonPressed) && (this._doubleClickOccured = !1, nN.singleClick = !0, nN.ignore = !1, this._delayedClicks[NN])) {
            const nN = this._delayedClicks[NN].evt,
              eN = JN.c.POINTERTAP,
              tN = new JN.e(eN, nN, this._currentPickResult);
            ON.onPointerObservable.hasObservers() && ON.onPointerObservable.hasSpecificMask(eN) && ON.onPointerObservable.notifyObservers(tN, eN), this._delayedClicks[NN] = null
          }
        }, this._initClickEvent = (NN, nN, eN, tN) => {
          const ON = new QN;
          this._currentPickResult = null;
          let VN = null,
            uN = NN.hasSpecificMask(JN.c.POINTERPICK) || nN.hasSpecificMask(JN.c.POINTERPICK) || NN.hasSpecificMask(JN.c.POINTERTAP) || nN.hasSpecificMask(JN.c.POINTERTAP) || NN.hasSpecificMask(JN.c.POINTERDOUBLETAP) || nN.hasSpecificMask(JN.c.POINTERDOUBLETAP);
          !uN && iN && (VN = this._initActionManager(VN, ON), VN && (uN = VN.hasPickTriggers));
          let KN = !1;
          if (uN = uN && !this._isMultiTouchGesture, uN) {
            const uN = eN.button;
            if (ON.hasSwiped = this._isPointerSwiping(), !ON.hasSwiped) {
              let HN = !lN.ExclusiveDoubleClickMode;
              if (HN || (HN = !NN.hasSpecificMask(JN.c.POINTERDOUBLETAP) && !nN.hasSpecificMask(JN.c.POINTERDOUBLETAP), HN && !iN.HasSpecificTrigger(6) && (VN = this._initActionManager(VN, ON), VN && (HN = !VN.hasSpecificTrigger(6)))), HN)(Date.now() - this._previousStartingPointerTime > lN.DoubleClickDelay || uN !== this._previousButtonPressed) && (ON.singleClick = !0, tN(ON, this._currentPickResult), KN = !0);
              else {
                const NN = {
                  evt: eN,
                  clickInfo: ON,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, uN, ON, tN), lN.DoubleClickDelay)
                };
                this._delayedClicks[uN] = NN
              }
              let FN = NN.hasSpecificMask(JN.c.POINTERDOUBLETAP) || nN.hasSpecificMask(JN.c.POINTERDOUBLETAP);
              !FN && iN.HasSpecificTrigger(6) && (VN = this._initActionManager(VN, ON), VN && (FN = VN.hasSpecificTrigger(6))), FN && (uN === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < lN.DoubleClickDelay && !this._doubleClickOccured ? (ON.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = uN, lN.ExclusiveDoubleClickMode ? (this._delayedClicks[uN] && (clearTimeout(this._delayedClicks[uN]?.timeoutId), this._delayedClicks[uN] = null), tN(ON, this._previousPickResult)) : tN(ON, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, ON.wu = !0, ON.ignore = !1, lN.ExclusiveDoubleClickMode && this._delayedClicks[uN] && (clearTimeout(this._delayedClicks[uN]?.timeoutId), this._delayedClicks[uN] = null), tN(ON, this._currentPickResult)), KN = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = uN))
            }
          }
          KN || tN(ON, this._currentPickResult)
        }, this._onPointerMove = NN => {
          if (this._updatePointerPosition(NN), this._latestPointerMoveEvents.set(NN.pointerId, {
              event: NN,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > lN.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > lN.DragMovementThreshold), VN.isPointerLock && VN._verifyPointerLock(), this._checkPrePointerObservable(null, NN, NN.inputIndex >= ZN.MouseWheelX && NN.inputIndex <= ZN.MouseWheelZ ? JN.c.POINTERWHEEL : JN.c.POINTERMOVE)) return;
          if (!ON.cameraToUseForPointers && !ON.activeCamera) return;
          if (ON.skipPointerMovePicking) return void this._processPointerMove(new LN.d, NN);
          this._ensurePointerMovePredicate();
          const nN = ON._registeredActions > 0 || ON.constantlyUpdateMeshUnderPointer ? this._pickMove(NN) : null;
          this._processPointerMove(nN, NN)
        }, this._onPointerDown = NN => {
          const nN = this._activePointerIds.indexOf(-1);
          if (-1 === nN ? this._activePointerIds.push(NN.pointerId) : this._activePointerIds[nN] = NN.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, lN.ExclusiveDoubleClickMode)
            for (let tN = 0; tN < this._delayedClicks.length; tN++)
              if (this._delayedClicks[tN])
                if (NN.button === tN) clearTimeout(this._delayedClicks[tN]?.timeoutId);
                else {
                  const NN = this._delayedClicks[tN].clickInfo;
                  this._doubleClickOccured = !1, NN.singleClick = !0, NN.ignore = !1;
                  const nN = this._delayedClicks[tN].evt,
                    eN = JN.c.POINTERTAP,
                    VN = new JN.e(eN, nN, this._currentPickResult);
                  ON.onPointerObservable.hasObservers() && ON.onPointerObservable.hasSpecificMask(eN) && ON.onPointerObservable.notifyObservers(VN, eN), this._delayedClicks[tN] = null
                } if (this._updatePointerPosition(NN), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = NN.button), ON.preventDefaultOnPointerDown && tN && (NN.preventDefault(), tN.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, NN, JN.c.POINTERDOWN)) return;
          if (!ON.cameraToUseForPointers && !ON.activeCamera) return;
          let eN;
          this._pointerCaptures[NN.pointerId] = !0, ON.pointerDownPredicate || (ON.pointerDownPredicate = NN => NN.KT && NN.isVisible && NN.isReady() && NN.isEnabled() && (!ON.cameraToUseForPointers || 0 !== (ON.cameraToUseForPointers.layerMask & NN.layerMask))), this._pickedDownMesh = null, eN = ON.skipPointerDownPicking || 0 === ON._registeredActions && !this._checkForPicking() && !ON.onPointerDown ? new LN.d : ON.oL(this._unTranslatedPointerX, this._unTranslatedPointerY, ON.pointerDownPredicate, ON.pointerDownFastCheck, ON.cameraToUseForPointers, ON.pointerDownTrianglePredicate), this._processPointerDown(eN, NN)
        }, this._onPointerUp = NN => {
          const nN = this._activePointerIds.indexOf(NN.pointerId); - 1 !== nN && (this._activePointerIds[nN] = -1, this._activePointerIdsCount--, "touch" === NN.pointerType && this._latestPointerMoveEvents.delete(NN.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(NN), ON.preventDefaultOnPointerUp && tN && (NN.preventDefault(), tN.focus()), this._initClickEvent(ON.onPrePointerObservable, ON.onPointerObservable, NN, ((nN, eN) => {
            if (ON.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !nN.ignore)) {
              if (this._checkPrePointerObservable(null, NN, JN.c.POINTERUP)) return this._swipeButtonPressed === NN.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === NN.buttons && (this._pointerCaptures[NN.pointerId] = !1));
              nN.hasSwiped || (nN.singleClick && ON.onPrePointerObservable.hasSpecificMask(JN.c.POINTERTAP) && this._checkPrePointerObservable(null, NN, JN.c.POINTERTAP) && (this._skipPointerTap = !0), nN.wu && ON.onPrePointerObservable.hasSpecificMask(JN.c.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, NN, JN.c.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[NN.pointerId] ? (0 === NN.buttons && (this._pointerCaptures[NN.pointerId] = !1), (ON.cameraToUseForPointers || ON.activeCamera) && (ON.pointerUpPredicate || (ON.pointerUpPredicate = NN => NN.KT && NN.isVisible && NN.isReady() && NN.isEnabled() && (!ON.cameraToUseForPointers || 0 !== (ON.cameraToUseForPointers.layerMask & NN.layerMask))), !this._meshPickProceed && (iN && iN.HasTriggers || this._checkForPicking() || ON.onPointerUp) && this._initActionManager(null, nN), eN || (eN = this._currentPickResult), this._processPointerUp(eN, NN, nN), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === NN.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === NN.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = NN => {
          const nN = yN.e.KEYDOWN;
          if (ON.onPreKeyboardObservable.hasObservers()) {
            const eN = new yN.f(nN, NN);
            if (ON.onPreKeyboardObservable.notifyObservers(eN, nN), eN.skipOnKeyboardObservable) return
          }
          if (ON.onKeyboardObservable.hasObservers()) {
            const eN = new yN.j(nN, NN);
            ON.onKeyboardObservable.notifyObservers(eN, nN)
          }
          ON.actionManager && ON.actionManager.processTrigger(14, BN.CreateNewFromScene(ON, NN))
        }, this._onKeyUp = NN => {
          const nN = yN.e.KEYUP;
          if (ON.onPreKeyboardObservable.hasObservers()) {
            const eN = new yN.f(nN, NN);
            if (ON.onPreKeyboardObservable.notifyObservers(eN, nN), eN.skipOnKeyboardObservable) return
          }
          if (ON.onKeyboardObservable.hasObservers()) {
            const eN = new yN.j(nN, NN);
            ON.onKeyboardObservable.notifyObservers(eN, nN)
          }
          ON.actionManager && ON.actionManager.processTrigger(15, BN.CreateNewFromScene(ON, NN))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((tN => {
          tN.deviceType === wN.Mouse ? tN.onInputChangedObservable.add((ON => {
            this._originMouseEvent = ON, ON.inputIndex === ZN.LeftClick || ON.inputIndex === ZN.MiddleClick || ON.inputIndex === ZN.RightClick || ON.inputIndex === ZN.BrowserBack || ON.inputIndex === ZN.BrowserForward ? nN && 1 === tN.getInput(ON.inputIndex) ? this._onPointerDown(ON) : NN && 0 === tN.getInput(ON.inputIndex) && this._onPointerUp(ON) : eN && (ON.inputIndex === ZN.Move ? this._onPointerMove(ON) : ON.inputIndex !== ZN.MouseWheelX && ON.inputIndex !== ZN.MouseWheelY && ON.inputIndex !== ZN.MouseWheelZ || this._onPointerMove(ON))
          })) : tN.deviceType === wN.Touch ? tN.onInputChangedObservable.add((ON => {
            ON.inputIndex === ZN.LeftClick && (nN && 1 === tN.getInput(ON.inputIndex) ? (this._onPointerDown(ON), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : NN && 0 === tN.getInput(ON.inputIndex) && (this._onPointerUp(ON), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), eN && ON.inputIndex === ZN.Move && this._onPointerMove(ON)
          })) : tN.deviceType === wN.Keyboard && tN.onInputChangedObservable.add((NN => {
            "keydown" === NN.type ? this._onKeyDown(NN) : "keyup" === NN.type && this._onKeyUp(NN)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[nN] === NN && (!NN || !NN._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const ON = this._meshUnderPointerId[nN];
        let VN;
        ON && (VN = ON._getActionManagerForTrigger(10), VN && VN.processTrigger(10, new BN(ON, this._pointerX, this._pointerY, NN, tN, {
          pointerId: nN
        }))), NN ? (this._meshUnderPointerId[nN] = NN, this._pointerOverMesh = NN, VN = NN._getActionManagerForTrigger(9), VN && VN.processTrigger(9, new BN(NN, this._pointerX, this._pointerY, NN, tN, {
          pointerId: nN,
          pickResult: eN
        }))) : (delete this._meshUnderPointerId[nN], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: NN,
          pointerId: nN
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(NN) {
        this._pointerOverMesh === NN && (this._pointerOverMesh = null), this._pickedDownMesh === NN && (this._pickedDownMesh = null), this._pickedUpMesh === NN && (this._pickedUpMesh = null);
        for (const nN in this._meshUnderPointerId) this._meshUnderPointerId[nN] === NN && delete this._meshUnderPointerId[nN]
      }
    }
    lN.DragMovementThreshold = 10, lN.LongPressDelay = 500, lN.DoubleClickDelay = 300, lN.ExclusiveDoubleClickMode = !1;
    var xN = eN(44732),
      aN = eN(41365),
      PN = eN(41956);
    class EN {
      static get UniqueId() {
        const NN = this._UniqueIdCounter;
        return this._UniqueIdCounter++, NN
      }
    }
    EN._UniqueIdCounter = 1;
    var mN = eN(44810),
      WN = eN(44970),
      zN = eN(41267);
    class qN {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var AN, Nn, nn, en, tn, On, Vn, un, Kn, Hn, Fn, fn, rn, dn, Ln, Bn, jn, Tn, hn, Rn, Xn, Yn, gn, Jn, wn, Zn, bn, Gn, sn, cn, yn, Cn, Mn, Dn, pn, vn, In, Sn, kn, Un, Qn, xn, an, Pn, En, mn, Wn, zn, qn, An, Ne, ne, ee, te = eN(42991),
      Oe = eN(41304);
    const Ve = new fN.s,
      ue = new fN.s;
    var Ke;
    ! function(NN) {
      NN[NN.BackwardCompatible = 0] = "BackwardCompatible", NN[NN.Intermediate = 1] = "Intermediate", NN[NN.Aggressive = 2] = "Aggressive"
    }(Ke || (Ke = {}));
    class He {
      static DefaultMaterialFactory(NN) {
        throw (0, gN.k)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, gN.k)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(NN) {
        NN !== this._clearColor && (this._clearColor = NN, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(NN) {
        if (NN !== this._performancePriority) {
          switch (this._performancePriority = NN, NN) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(NN)
        }
      }
      set forceWireframe(NN) {
        this._forceWireframe !== NN && (this._forceWireframe = NN, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(NN) {
        this._skipFrustumClipping !== NN && (this._skipFrustumClipping = NN)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(NN) {
        this._forcePointsCloud !== NN && (this._forcePointsCloud = NN, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(NN) {
        this._environmentTexture !== NN && (this._environmentTexture = NN, this.onEnvironmentTextureChangedObservable.notifyObservers(NN), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let NN = [];
        NN = NN.concat(this.meshes), NN = NN.concat(this.lights), NN = NN.concat(this.cameras), NN = NN.concat(this.transformNodes);
        for (const nN of this.skeletons) NN = NN.concat(nN.bones);
        return NN
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(NN) {
        this._animationPropertiesOverride = NN
      }
      set onDispose(NN) {
        this._onDisposeObserver && this.xW.remove(this._onDisposeObserver), this._onDisposeObserver = this.xW.add(NN)
      }
      set beforeRender(NN) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), NN && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(NN))
      }
      set afterRender(NN) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), NN && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(NN))
      }
      set beforeCameraRender(NN) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(NN)
      }
      set afterCameraRender(NN) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(NN)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(NN) {
        this._pointerPickingConfiguration.pointerDownPredicate = NN
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(NN) {
        this._pointerPickingConfiguration.pointerUpPredicate = NN
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(NN) {
        this._pointerPickingConfiguration.pointerMovePredicate = NN
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(NN) {
        this._pointerPickingConfiguration.pointerDownFastCheck = NN
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(NN) {
        this._pointerPickingConfiguration.pointerUpFastCheck = NN
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(NN) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = NN
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(NN) {
        this._pointerPickingConfiguration.skipPointerMovePicking = NN
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(NN) {
        this._pointerPickingConfiguration.skipPointerDownPicking = NN
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(NN) {
        this._pointerPickingConfiguration.skipPointerUpPicking = NN
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return lN.DragMovementThreshold
      }
      static set DragMovementThreshold(NN) {
        lN.DragMovementThreshold = NN
      }
      static get LongPressDelay() {
        return lN.LongPressDelay
      }
      static set LongPressDelay(NN) {
        lN.LongPressDelay = NN
      }
      static get DoubleClickDelay() {
        return lN.DoubleClickDelay
      }
      static set DoubleClickDelay(NN) {
        lN.DoubleClickDelay = NN
      }
      static get ExclusiveDoubleClickMode() {
        return lN.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(NN) {
        lN.ExclusiveDoubleClickMode = NN
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? fN.q.ZeroReadOnly
      }
      bindEyePosition(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tN = this._eyePosition,
          ON = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          VN = this.floatingOriginOffset,
          uN = Ve.set(tN.x, tN.y, tN.z, ON ? -1 : 1),
          KN = uN.subtractFromFloatsToRef(VN.x, VN.y, VN.z, 0, ue);
        return NN && (eN ? NN.setFloat3(nN, KN.x, KN.y, KN.z) : NN.setVector4(nN, KN)), uN
      }
      finalizeSceneUbo() {
        const NN = this.getSceneUniformBuffer(),
          nN = this.bindEyePosition(null),
          eN = this.floatingOriginOffset;
        return NN.updateFloat4("vEyePosition", nN.x - eN.x, nN.y - eN.y, nN.z - eN.z, nN.w), NN.update(), NN
      }
      set useRightHandedSystem(NN) {
        this._useRightHandedSystem !== NN && (this._useRightHandedSystem = NN, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(NN) {
        this._currentStepId = NN
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(NN) {
        this._fogEnabled !== NN && (this._fogEnabled = NN, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(NN) {
        this._fogMode !== NN && (this._fogMode = NN, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(NN) {
        this._shadowsEnabled !== NN && (this._shadowsEnabled = NN, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(NN) {
        this._lightsEnabled !== NN && (this._lightsEnabled = NN, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(NN) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), NN && (this._unObserveActiveCameras = (0, zN.l)(NN, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = NN
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(NN) {
        NN !== this._activeCamera && (this._activeCamera = NN, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return He.DefaultMaterialFactory !== He._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = He.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(NN) {
        this._defaultMaterial = NN
      }
      set texturesEnabled(NN) {
        this._texturesEnabled !== NN && (this._texturesEnabled = NN, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(NN) {
        if (this._frameGraph) return this._frameGraph = NN, void(NN || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = NN, NN && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(NN) {
        this._skeletonsEnabled !== NN && (this._skeletonsEnabled = NN, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = He.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const NN of this._transientComponents) NN.register();
          this._transientComponents.length = 0
        }
      }
      YuN(NN) {
        this._components.push(NN), this._transientComponents.push(NN);
        const nN = NN;
        nN.addFromContainer && nN.serialize && this._serializableComponents.push(nN)
      }
      _getComponent(NN) {
        for (const nN of this._components)
          if (nN.name === NN) return nN;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(NN, nN) {
        this._inputManager = new lN(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new aN.f(.2, .2, .3, 1), this.onClearColorChangedObservable = new uN.c, this.ambientColor = new aN.d(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new uN.c, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.Sy = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.xW = new uN.c, this._onDisposeObserver = null, this.onBeforeRenderObservable = new uN.c, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new uN.c, this.onAfterRenderCameraObservable = new uN.c, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new uN.c, this.onAfterAnimationsObservable = new uN.c, this.onBeforeDrawPhaseObservable = new uN.c, this.onAfterDrawPhaseObservable = new uN.c, this.onReadyObservable = new uN.c, this.onBeforeCameraRenderObservable = new uN.c, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new uN.c, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new uN.c, this.onAfterActiveMeshesEvaluationObservable = new uN.c, this.onBeforeParticlesRenderingObservable = new uN.c, this.onAfterParticlesRenderingObservable = new uN.c, this.onDataLoadedObservable = new uN.c, this.onNewCameraAddedObservable = new uN.c, this.onCameraRemovedObservable = new uN.c, this.onNewLightAddedObservable = new uN.c, this.onLightRemovedObservable = new uN.c, this.onNewGeometryAddedObservable = new uN.c, this.onGeometryRemovedObservable = new uN.c, this.onNewTransformNodeAddedObservable = new uN.c, this.onTransformNodeRemovedObservable = new uN.c, this.onNewMeshAddedObservable = new uN.c, this.onMeshRemovedObservable = new uN.c, this.onNewSkeletonAddedObservable = new uN.c, this.onSkeletonRemovedObservable = new uN.c, this.onNewParticleSystemAddedObservable = new uN.c, this.onParticleSystemRemovedObservable = new uN.c, this.onNewAnimationGroupAddedObservable = new uN.c, this.onAnimationGroupRemovedObservable = new uN.c, this.onNewMaterialAddedObservable = new uN.c, this.onNewMultiMaterialAddedObservable = new uN.c, this.onMaterialRemovedObservable = new uN.c, this.onMultiMaterialRemovedObservable = new uN.c, this.onNewTextureAddedObservable = new uN.c, this.onTextureRemovedObservable = new uN.c, this.onNewFrameGraphAddedObservable = new uN.c, this.onFrameGraphRemovedObservable = new uN.c, this.onNewObjectRendererAddedObservable = new uN.c, this.onObjectRendererRemovedObservable = new uN.c, this.onNewPostProcessAddedObservable = new uN.c, this.onPostProcessRemovedObservable = new uN.c, this.onNewEffectLayerAddedObservable = new uN.c, this.onEffectLayerRemovedObservable = new uN.c, this.onBeforeRenderTargetsRenderObservable = new uN.c, this.onAfterRenderTargetsRenderObservable = new uN.c, this.onBeforeStepObservable = new uN.c, this.onAfterStepObservable = new uN.c, this.onActiveCameraChanged = new uN.c, this.onActiveCamerasChanged = new uN.c, this.onBeforeRenderingGroupObservable = new uN.c, this.onAfterRenderingGroupObservable = new uN.c, this.onMeshImportedObservable = new uN.c, this.onAnimationFileImportedObservable = new uN.c, this.onEnvironmentTextureChangedObservable = new uN.c, this.onMeshUnderPointerUpdatedObservable = new uN.c, this._registeredForLateAnimationBindings = new KN.d(256), this._pointerPickingConfiguration = new qN, this.onPrePointerObservable = new uN.c, this.onPointerObservable = new uN.c, this.onPreKeyboardObservable = new uN.c, this.onKeyboardObservable = new uN.c, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = He.FOGMODE_NONE, this.fogColor = new aN.d(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.R7 = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new fN.q(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new KN.d(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new xN.e, this._activeIndices = new xN.e, this._activeParticles = new xN.e, this._activeBones = new xN.e, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new KN.e(256), this._processedMaterials = new KN.e(256), this._renderTargets = new KN.d(256), this._materialsRenderTargets = new KN.d(256), this._activeParticleSystems = new KN.e(256), this._activeSkeletons = new KN.d(32), this._softwareSkinnedMeshes = new KN.d(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = fN.d.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = RN.d.Create(), this._beforeClearStage = RN.d.Create(), this._beforeRenderTargetClearStage = RN.d.Create(), this._gatherRenderTargetsStage = RN.d.Create(), this._gatherActiveCameraRenderTargetsStage = RN.d.Create(), this._isReadyForMeshStage = RN.d.Create(), this._beforeEvaluateActiveMeshStage = RN.d.Create(), this._evaluateSubMeshStage = RN.d.Create(), this._preActiveMeshStage = RN.d.Create(), this._cameraDrawRenderTargetStage = RN.d.Create(), this._beforeCameraDrawStage = RN.d.Create(), this._beforeRenderTargetDrawStage = RN.d.Create(), this._beforeRenderingGroupDrawStage = RN.d.Create(), this._beforeRenderingMeshStage = RN.d.Create(), this._afterRenderingMeshStage = RN.d.Create(), this._afterRenderingGroupDrawStage = RN.d.Create(), this._afterCameraDrawStage = RN.d.Create(), this._afterCameraPostProcessStage = RN.d.Create(), this._afterRenderTargetDrawStage = RN.d.Create(), this._afterRenderTargetPostProcessStage = RN.d.Create(), this._afterRenderStage = RN.d.Create(), this._pointerMoveStage = RN.d.Create(), this._pointerDownStage = RN.d.Create(), this._pointerUpStage = RN.d.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new uN.c, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const eN = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...nN
        };
        this.defaultCameraLayerMask = eN.defaultCameraLayerMask, this.defaultRenderableLayerMask = eN.defaultRenderableLayerMask, NN = this._engine = NN || YN.e.LastCreatedEngine, eN.virtual ? NN._virtualScenes.push(this) : (YN.e._LastCreatedScene = this, NN.scenes.push(this)), (NN.getCreationOptions().useLargeWorldRendering || nN?.useFloatingOrigin) && ((0, TN.d)(), this._floatingOriginScene = this, TN.c.UW = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new hN.e(this), jN.b && (this.postProcessManager = new jN.b(this)), (0, XN.i)() && this.attachControl(), this._createUbo(), rN.b && (this._imageProcessingConfiguration = new rN.b), this.setDefaultCandidateProviders(), eN.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = eN.useMaterialMeshMap, this.useClonedMeshMap = eN.useClonedMeshMap, nN && nN.virtual || NN.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(NN) {
        return this._defaultSubMeshCandidates.data = NN.vy, this._defaultSubMeshCandidates.length = NN.vy.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = NN => this._getDefaultSubMeshCandidates(NN), this.getIntersectingSubMeshCandidates = (NN, nN) => this._getDefaultSubMeshCandidates(NN), this.getCollidingSubMeshCandidates = (NN, nN) => this._getDefaultSubMeshCandidates(NN)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(NN) {
        this._inputManager.pointerX = NN
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(NN) {
        this._inputManager.pointerY = NN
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
      isCachedMaterialInvalid(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== nN || this._cachedMaterial !== NN || this._cachedVisibility !== eN
      }
      zB() {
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
      simulatePointerMove(NN, nN) {
        return this._inputManager.simulatePointerMove(NN, nN), this
      }
      simulatePointerDown(NN, nN) {
        return this._inputManager.simulatePointerDown(NN, nN), this
      }
      simulatePointerUp(NN, nN, eN) {
        return this._inputManager.simulatePointerUp(NN, nN, eN), this
      }
      isPointerCaptured() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(NN)
      }
      attachControl() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(NN, nN, eN)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let NN, nN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const eN = this.zB(),
          tN = eN.currentRenderPassId;
        eN.currentRenderPassId = this.activeCamera?.renderPassId ?? tN;
        let ON = !0;
        for (this._pendingData.length > 0 && (ON = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && ON && (ON = this.depthPeelingRenderer.isReady()), nN && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), NN = 0; NN < this.meshes.length; NN++) {
          const tN = this.meshes[NN];
          if (!tN.vy || 0 === tN.vy.length) continue;
          if (!tN.isReady(!0)) {
            ON = !1;
            continue
          }
          const VN = tN.hasThinInstances || "InstancedMesh" === tN.getClassName() || "InstancedLinesMesh" === tN.getClassName() || eN.getCaps().instancedArrays && tN.instances.length > 0;
          for (let NN = 0, nN = this._isReadyForMeshStage; NN < nN.length; NN++) {
            nN[NN].action(tN, VN) || (ON = !1)
          }
          if (!nN) continue;
          const uN = tN.material || this.defaultMaterial;
          if (uN)
            if (uN._storeEffectOnSubMeshes)
              for (const NN of tN.vy) {
                const nN = NN.ej();
                nN && nN.hasRenderTargetTextures && null != nN.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(nN) && (this._processedMaterials.push(nN), this._materialsRenderTargets.concatWithNoDuplicate(nN.getRenderTargetTextures()))
              } else uN.hasRenderTargetTextures && null != uN.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(uN) && (this._processedMaterials.push(uN), this._materialsRenderTargets.concatWithNoDuplicate(uN.getRenderTargetTextures()))
        }
        if (nN) {
          for (NN = 0; NN < this._materialsRenderTargets.length; ++NN) {
            this._materialsRenderTargets.data[NN].isReadyForRendering() || (ON = !1)
          }
          for (NN = 0; NN < this.customRenderTargets.length; ++NN) {
            this.customRenderTargets[NN].isReadyForRendering() || (ON = !1)
          }
        }
        for (NN = 0; NN < this.geometries.length; NN++) {
          2 === this.geometries[NN].delayLoadState && (ON = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const VN of this.activeCameras) VN.isReady(!0) || (ON = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (ON = !1));
        for (const VN of this.Sy) VN.isReady() || (ON = !1);
        if (this.proceduralTexturesEnabled)
          for (const VN of this.proceduralTextures) VN.isReady() || (ON = !1);
        if (this.layers)
          for (const VN of this.layers) VN.isReady() || (ON = !1);
        if (this.effectLayers)
          for (const VN of this.effectLayers) VN.isLayerReady() || (ON = !1);
        for (const VN of this._isReadyChecks) VN.isReady() || (ON = !1);
        return eN.areAllEffectsReady() || (ON = !1), eN.currentRenderPassId = tN, ON
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(NN) {
        this.onBeforeRenderObservable.add(NN)
      }
      unregisterBeforeRender(NN) {
        this.onBeforeRenderObservable.removeCallback(NN)
      }
      registerAfterRender(NN) {
        this.onAfterRenderObservable.add(NN)
      }
      unregisterAfterRender(NN) {
        this.onAfterRenderObservable.removeCallback(NN)
      }
      _executeOnceBeforeRender(NN) {
        const nN = () => {
          NN(), setTimeout((() => {
            this.unregisterBeforeRender(nN)
          }))
        };
        this.registerBeforeRender(nN)
      }
      executeOnceBeforeRender(NN, nN) {
        void 0 !== nN ? setTimeout((() => {
          this._executeOnceBeforeRender(NN)
        }), nN) : this._executeOnceBeforeRender(NN)
      }
      addPendingData(NN) {
        this._pendingData.push(NN)
      }
      removePendingData(NN) {
        const nN = this.isLoading,
          eN = this._pendingData.indexOf(NN); - 1 !== eN && this._pendingData.splice(eN, 1), nN && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(NN) {
        -1 === this._isReadyChecks.indexOf(NN) && this._isReadyChecks.push(NN)
      }
      removeIsReadyCheck(NN) {
        const nN = this._isReadyChecks.indexOf(NN); - 1 !== nN && this._isReadyChecks.splice(nN, 1)
      }
      executeWhenReady(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(NN), null === this._executeWhenReadyTimeoutId && this._checkIsReady(nN)
      }
      async whenReadyAsync() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((nN => {
          this.executeWhenReady((() => {
            nN()
          }), NN)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = VN.b.Now;
        else if (this.onReadyTimeoutDuration > 0 && VN.b.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(NN)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(NN)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = VN.b.Now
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
      setTransformMatrix(NN, nN, eN, tN) {
        this._multiviewSceneUboIsActive = !!(eN && tN && this._multiviewSceneUbo), this._viewUpdateFlag === NN.updateFlag && this._projectionUpdateFlag === nN.updateFlag || (this._viewUpdateFlag = NN.updateFlag, this._projectionUpdateFlag = nN.updateFlag, this._viewMatrix = NN, this._projectionMatrix = nN, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new fN.d), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? PN.e.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = PN.e.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(eN, tN) : this._sceneUbo.useUbo && (this._sceneUbo.OtN("viewProjection", this._transformMatrix), this._sceneUbo.OtN("view", this._viewMatrix), this._sceneUbo.OtN("projection", this._projectionMatrix), this._sceneUbo.OtN("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(NN, nN) {
        const eN = "boolean" === typeof nN ? nN : nN?.trackUBOsInFrame,
          tN = new dN.c(this._engine, void 0, !1, NN ?? "VT", void 0, eN);
        return tN.addUniform("viewProjection", 16), tN.addUniform("view", 16), tN.addUniform("projection", 16), tN.addUniform("vEyePosition", 4), tN.addUniform("inverseProjection", 16), tN
      }
      setSceneUniformBuffer(NN) {
        this._sceneUbo = NN, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : fN.q.ZeroReadOnly
      }
      getUniqueId() {
        return EN.UniqueId
      }
      auN(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(NN), NN._resyncLightSources(), NN.parent || NN._addToSceneRootNodes(), ON.e.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(NN)
          })), nN)) {
          const nN = NN.getChildMeshes();
          for (const NN of nN) this.auN(NN)
        }
      }
      Qq(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eN = this.meshes.indexOf(NN);
        if (-1 !== eN && (this.meshes.splice(eN, 1), NN.parent || NN._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(NN), this.onMeshRemovedObservable.notifyObservers(NN), nN) {
          const nN = NN.getChildMeshes();
          for (const NN of nN) this.Qq(NN)
        }
        return eN
      }
      addTransformNode(NN) {
        this._blockEntityCollection || NN.UW() === this && -1 !== NN._indexInSceneTransformNodesArray || (NN._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(NN), NN.parent || NN._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(NN))
      }
      removeTransformNode(NN) {
        const nN = NN._indexInSceneTransformNodesArray;
        if (-1 !== nN) {
          if (nN !== this.transformNodes.length - 1) {
            const NN = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[nN] = NN, NN._indexInSceneTransformNodesArray = nN
          }
          NN._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), NN.parent || NN._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(NN), nN
      }
      removeSkeleton(NN) {
        const nN = this.skeletons.indexOf(NN);
        return -1 !== nN && (this.skeletons.splice(nN, 1), this.onSkeletonRemovedObservable.notifyObservers(NN), this._executeActiveContainerCleanup(this._activeSkeletons)), nN
      }
      removeMorphTargetManager(NN) {
        const nN = this.morphTargetManagers.indexOf(NN);
        return -1 !== nN && this.morphTargetManagers.splice(nN, 1), nN
      }
      removeLight(NN) {
        const nN = this.lights.indexOf(NN);
        if (-1 !== nN) {
          for (const nN of this.meshes) nN._removeLightSource(NN, !1);
          this.lights.splice(nN, 1), this.sortLightsByPriority(), NN.parent || NN._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(NN)
        }
        return nN
      }
      removeCamera(NN) {
        const nN = this.cameras.indexOf(NN);
        if (-1 !== nN && (this.cameras.splice(nN, 1), NN.parent || NN._removeFromSceneRootNodes()), this.activeCameras) {
          const nN = this.activeCameras.indexOf(NN); - 1 !== nN && this.activeCameras.splice(nN, 1)
        }
        return this.activeCamera === NN && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(NN), nN
      }
      removeParticleSystem(NN) {
        const nN = this.Sy.indexOf(NN);
        return -1 !== nN && (this.Sy.splice(nN, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(NN), nN
      }
      removeAnimation(NN) {
        const nN = this.animations.indexOf(NN);
        return -1 !== nN && this.animations.splice(nN, 1), nN
      }
      stopAnimation(NN, nN, eN) {}
      removeAnimationGroup(NN) {
        const nN = this.animationGroups.indexOf(NN);
        return -1 !== nN && this.animationGroups.splice(nN, 1), this.onAnimationGroupRemovedObservable.notifyObservers(NN), nN
      }
      removeMultiMaterial(NN) {
        const nN = this.multiMaterials.indexOf(NN);
        return -1 !== nN && this.multiMaterials.splice(nN, 1), this.onMultiMaterialRemovedObservable.notifyObservers(NN), nN
      }
      removeMaterial(NN) {
        const nN = NN._indexInSceneMaterialArray;
        if (-1 !== nN && nN < this.materials.length) {
          if (nN !== this.materials.length - 1) {
            const NN = this.materials[this.materials.length - 1];
            this.materials[nN] = NN, NN._indexInSceneMaterialArray = nN
          }
          NN._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(NN), nN
      }
      removeActionManager(NN) {
        const nN = this.actionManagers.indexOf(NN);
        return -1 !== nN && this.actionManagers.splice(nN, 1), nN
      }
      removeTexture(NN) {
        const nN = this.textures.indexOf(NN);
        return -1 !== nN && this.textures.splice(nN, 1), this.onTextureRemovedObservable.notifyObservers(NN), nN
      }
      removeFrameGraph(NN) {
        const nN = this.frameGraphs.indexOf(NN);
        return -1 !== nN && this.frameGraphs.splice(nN, 1), this.onFrameGraphRemovedObservable.notifyObservers(NN), nN
      }
      removeObjectRenderer(NN) {
        const nN = this.objectRenderers.indexOf(NN);
        return -1 !== nN && this.objectRenderers.splice(nN, 1), this.onObjectRendererRemovedObservable.notifyObservers(NN), nN
      }
      removePostProcess(NN) {
        const nN = this.postProcesses.indexOf(NN);
        return -1 !== nN && this.postProcesses.splice(nN, 1), this.onPostProcessRemovedObservable.notifyObservers(NN), nN
      }
      removeEffectLayer(NN) {
        const nN = this.effectLayers.indexOf(NN);
        return -1 !== nN && this.effectLayers.splice(nN, 1), this.onEffectLayerRemovedObservable.notifyObservers(NN), nN
      }
      addLight(NN) {
        if (!this._blockEntityCollection) {
          this.lights.push(NN), this.sortLightsByPriority(), NN.parent || NN._addToSceneRootNodes();
          for (const nN of this.meshes) - 1 === nN.lightSources.indexOf(NN) && (nN.lightSources.push(NN), nN._resyncLightSources());
          ON.e.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(NN)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(WN.c.CompareLightsPriority)
      }
      addCamera(NN) {
        this._blockEntityCollection || (this.cameras.push(NN), ON.e.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(NN)
        })), NN.parent || NN._addToSceneRootNodes())
      }
      addSkeleton(NN) {
        this._blockEntityCollection || (this.skeletons.push(NN), ON.e.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(NN)
        })))
      }
      addParticleSystem(NN) {
        this._blockEntityCollection || (this.Sy.push(NN), ON.e.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(NN)
        })))
      }
      addAnimation(NN) {
        this._blockEntityCollection || this.animations.push(NN)
      }
      addAnimationGroup(NN) {
        this._blockEntityCollection || (this.animationGroups.push(NN), ON.e.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(NN)
        })))
      }
      addMultiMaterial(NN) {
        this._blockEntityCollection || (this.multiMaterials.push(NN), ON.e.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(NN)
        })))
      }
      addMaterial(NN) {
        this._blockEntityCollection || NN.UW() === this && -1 !== NN._indexInSceneMaterialArray || (NN._indexInSceneMaterialArray = this.materials.length, this.materials.push(NN), ON.e.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(NN)
        })))
      }
      addMorphTargetManager(NN) {
        this._blockEntityCollection || this.morphTargetManagers.push(NN)
      }
      addGeometry(NN) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[NN.uniqueId] = this.geometries.length), this.geometries.push(NN))
      }
      addActionManager(NN) {
        this.actionManagers.push(NN)
      }
      addTexture(NN) {
        this._blockEntityCollection || (this.textures.push(NN), this.onNewTextureAddedObservable.notifyObservers(NN))
      }
      addFrameGraph(NN) {
        this.frameGraphs.push(NN), ON.e.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(NN)
        }))
      }
      addObjectRenderer(NN) {
        this.objectRenderers.push(NN), ON.e.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(NN)
        }))
      }
      addPostProcess(NN) {
        this._blockEntityCollection || (this.postProcesses.push(NN), ON.e.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(NN)
        })))
      }
      addEffectLayer(NN) {
        this._blockEntityCollection || (this.effectLayers.push(NN), ON.e.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(NN)
        })))
      }
      switchActiveCamera(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = NN, nN && NN.attachControl())
      }
      setActiveCameraById(NN) {
        const nN = this.getCameraById(NN);
        return nN ? (this.activeCamera = nN, nN) : null
      }
      setActiveCameraByName(NN) {
        const nN = this.getCameraByName(NN);
        return nN ? (this.activeCamera = nN, nN) : null
      }
      getAnimationGroupByName(NN) {
        for (let nN = 0; nN < this.animationGroups.length; nN++)
          if (this.animationGroups[nN].name === NN) return this.animationGroups[nN];
        return null
      }
      _getMaterial(NN, nN) {
        for (let eN = 0; eN < this.materials.length; eN++) {
          const NN = this.materials[eN];
          if (nN(NN)) return NN
        }
        if (NN)
          for (let eN = 0; eN < this.multiMaterials.length; eN++) {
            const NN = this.multiMaterials[eN];
            if (nN(NN)) return NN
          }
        return null
      }
      getMaterialByUniqueID(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(NN, nN)
      }
      getMaterialByUniqueId(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(nN, (nN => nN.uniqueId === NN))
      }
      getMaterialById(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(nN, (nN => nN.id === NN))
      }
      getMaterialByName(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(nN, (nN => nN.name === NN))
      }
      getLastMaterialById(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let eN = this.materials.length - 1; eN >= 0; eN--)
          if (this.materials[eN].id === NN) return this.materials[eN];
        if (nN)
          for (let eN = this.multiMaterials.length - 1; eN >= 0; eN--)
            if (this.multiMaterials[eN].id === NN) return this.multiMaterials[eN];
        return null
      }
      getTextureByUniqueId(NN) {
        for (let nN = 0; nN < this.textures.length; nN++)
          if (this.textures[nN].uniqueId === NN) return this.textures[nN];
        return null
      }
      getTextureByName(NN) {
        for (let nN = 0; nN < this.textures.length; nN++)
          if (this.textures[nN].name === NN) return this.textures[nN];
        return null
      }
      getCameraById(NN) {
        for (let nN = 0; nN < this.cameras.length; nN++)
          if (this.cameras[nN].id === NN) return this.cameras[nN];
        return null
      }
      getCameraByUniqueId(NN) {
        for (let nN = 0; nN < this.cameras.length; nN++)
          if (this.cameras[nN].uniqueId === NN) return this.cameras[nN];
        return null
      }
      getCameraByName(NN) {
        for (let nN = 0; nN < this.cameras.length; nN++)
          if (this.cameras[nN].name === NN) return this.cameras[nN];
        return null
      }
      getBoneById(NN) {
        for (let nN = 0; nN < this.skeletons.length; nN++) {
          const eN = this.skeletons[nN];
          for (let nN = 0; nN < eN.bones.length; nN++)
            if (eN.bones[nN].id === NN) return eN.bones[nN]
        }
        return null
      }
      getBoneByName(NN) {
        for (let nN = 0; nN < this.skeletons.length; nN++) {
          const eN = this.skeletons[nN];
          for (let nN = 0; nN < eN.bones.length; nN++)
            if (eN.bones[nN].name === NN) return eN.bones[nN]
        }
        return null
      }
      getLightByName(NN) {
        for (let nN = 0; nN < this.lights.length; nN++)
          if (this.lights[nN].name === NN) return this.lights[nN];
        return null
      }
      getLightById(NN) {
        for (let nN = 0; nN < this.lights.length; nN++)
          if (this.lights[nN].id === NN) return this.lights[nN];
        return null
      }
      getLightByUniqueId(NN) {
        for (let nN = 0; nN < this.lights.length; nN++)
          if (this.lights[nN].uniqueId === NN) return this.lights[nN];
        return null
      }
      getParticleSystemById(NN) {
        for (let nN = 0; nN < this.Sy.length; nN++)
          if (this.Sy[nN].id === NN) return this.Sy[nN];
        return null
      }
      getGeometryById(NN) {
        for (let nN = 0; nN < this.geometries.length; nN++)
          if (this.geometries[nN].id === NN) return this.geometries[nN];
        return null
      }
      _getGeometryByUniqueId(NN) {
        if (this._geometriesByUniqueId) {
          const nN = this._geometriesByUniqueId[NN];
          if (void 0 !== nN) return this.geometries[nN]
        } else
          for (let nN = 0; nN < this.geometries.length; nN++)
            if (this.geometries[nN].uniqueId === NN) return this.geometries[nN];
        return null
      }
      getFrameGraphByName(NN) {
        for (let nN = 0; nN < this.frameGraphs.length; nN++)
          if (this.frameGraphs[nN].name === NN) return this.frameGraphs[nN];
        return null
      }
      pushGeometry(NN, nN) {
        return !(!nN && this._getGeometryByUniqueId(NN.uniqueId)) && (this.addGeometry(NN), ON.e.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(NN)
        })), !0)
      }
      removeGeometry(NN) {
        let nN;
        if (this._geometriesByUniqueId) {
          if (nN = this._geometriesByUniqueId[NN.uniqueId], void 0 === nN) return !1
        } else if (nN = this.geometries.indexOf(NN), nN < 0) return !1;
        if (nN !== this.geometries.length - 1) {
          const NN = this.geometries[this.geometries.length - 1];
          NN && (this.geometries[nN] = NN, this._geometriesByUniqueId && (this._geometriesByUniqueId[NN.uniqueId] = nN))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[NN.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(NN), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(NN) {
        for (let nN = 0; nN < this.meshes.length; nN++)
          if (this.meshes[nN].id === NN) return this.meshes[nN];
        return null
      }
      getMeshesById(NN) {
        return this.meshes.filter((function(nN) {
          return nN.id === NN
        }))
      }
      getTransformNodeById(NN) {
        for (let nN = 0; nN < this.transformNodes.length; nN++)
          if (this.transformNodes[nN].id === NN) return this.transformNodes[nN];
        return null
      }
      getTransformNodeByUniqueId(NN) {
        for (let nN = 0; nN < this.transformNodes.length; nN++)
          if (this.transformNodes[nN].uniqueId === NN) return this.transformNodes[nN];
        return null
      }
      getTransformNodesById(NN) {
        return this.transformNodes.filter((function(nN) {
          return nN.id === NN
        }))
      }
      getMeshByUniqueId(NN) {
        for (let nN = 0; nN < this.meshes.length; nN++)
          if (this.meshes[nN].uniqueId === NN) return this.meshes[nN];
        return null
      }
      getLastMeshById(NN) {
        for (let nN = this.meshes.length - 1; nN >= 0; nN--)
          if (this.meshes[nN].id === NN) return this.meshes[nN];
        return null
      }
      getLastTransformNodeById(NN) {
        for (let nN = this.transformNodes.length - 1; nN >= 0; nN--)
          if (this.transformNodes[nN].id === NN) return this.transformNodes[nN];
        return null
      }
      getLastEntryById(NN) {
        let nN;
        for (nN = this.meshes.length - 1; nN >= 0; nN--)
          if (this.meshes[nN].id === NN) return this.meshes[nN];
        for (nN = this.transformNodes.length - 1; nN >= 0; nN--)
          if (this.transformNodes[nN].id === NN) return this.transformNodes[nN];
        for (nN = this.cameras.length - 1; nN >= 0; nN--)
          if (this.cameras[nN].id === NN) return this.cameras[nN];
        for (nN = this.lights.length - 1; nN >= 0; nN--)
          if (this.lights[nN].id === NN) return this.lights[nN];
        for (nN = this.skeletons.length - 1; nN >= 0; nN--) {
          const eN = this.skeletons[nN];
          for (let nN = eN.bones.length - 1; nN >= 0; nN--)
            if (eN.bones[nN].id === NN) return eN.bones[nN]
        }
        return null
      }
      getNodeById(NN) {
        const nN = this.getMeshById(NN);
        if (nN) return nN;
        const eN = this.getTransformNodeById(NN);
        if (eN) return eN;
        const tN = this.getLightById(NN);
        if (tN) return tN;
        const ON = this.getCameraById(NN);
        if (ON) return ON;
        const VN = this.getBoneById(NN);
        return VN || null
      }
      getNodeByName(NN) {
        const nN = this.getMeshByName(NN);
        if (nN) return nN;
        const eN = this.getTransformNodeByName(NN);
        if (eN) return eN;
        const tN = this.getLightByName(NN);
        if (tN) return tN;
        const ON = this.getCameraByName(NN);
        if (ON) return ON;
        const VN = this.getBoneByName(NN);
        return VN || null
      }
      getMeshByName(NN) {
        for (let nN = 0; nN < this.meshes.length; nN++)
          if (this.meshes[nN].name === NN) return this.meshes[nN];
        return null
      }
      getTransformNodeByName(NN) {
        for (let nN = 0; nN < this.transformNodes.length; nN++)
          if (this.transformNodes[nN].name === NN) return this.transformNodes[nN];
        return null
      }
      getLastSkeletonById(NN) {
        for (let nN = this.skeletons.length - 1; nN >= 0; nN--)
          if (this.skeletons[nN].id === NN) return this.skeletons[nN];
        return null
      }
      getSkeletonByUniqueId(NN) {
        for (let nN = 0; nN < this.skeletons.length; nN++)
          if (this.skeletons[nN].uniqueId === NN) return this.skeletons[nN];
        return null
      }
      getSkeletonById(NN) {
        for (let nN = 0; nN < this.skeletons.length; nN++)
          if (this.skeletons[nN].id === NN) return this.skeletons[nN];
        return null
      }
      getSkeletonByName(NN) {
        for (let nN = 0; nN < this.skeletons.length; nN++)
          if (this.skeletons[nN].name === NN) return this.skeletons[nN];
        return null
      }
      getMorphTargetManagerById(NN) {
        for (let nN = 0; nN < this.morphTargetManagers.length; nN++)
          if (this.morphTargetManagers[nN].uniqueId === NN) return this.morphTargetManagers[nN];
        return null
      }
      getMorphTargetById(NN) {
        for (let nN = 0; nN < this.morphTargetManagers.length; ++nN) {
          const eN = this.morphTargetManagers[nN];
          for (let nN = 0; nN < eN.numTargets; ++nN) {
            const tN = eN.getTarget(nN);
            if (tN.id === NN) return tN
          }
        }
        return null
      }
      getMorphTargetByName(NN) {
        for (let nN = 0; nN < this.morphTargetManagers.length; ++nN) {
          const eN = this.morphTargetManagers[nN];
          for (let nN = 0; nN < eN.numTargets; ++nN) {
            const tN = eN.getTarget(nN);
            if (tN.name === NN) return tN
          }
        }
        return null
      }
      getPostProcessByName(NN) {
        for (let nN = 0; nN < this.postProcesses.length; ++nN) {
          const eN = this.postProcesses[nN];
          if (eN.name === NN) return eN
        }
        return null
      }
      isActiveMesh(NN) {
        return -1 !== this._activeMeshes.indexOf(NN)
      }
      get uid() {
        return this._uid || (this._uid = tN.l.RandomId()), this._uid
      }
      addExternalData(NN, nN) {
        return this._externalData || (this._externalData = new HN), this._externalData.add(NN, nN)
      }
      getExternalData(NN) {
        return this._externalData ? this._externalData.get(NN) : null
      }
      getOrAddExternalDataWithFactory(NN, nN) {
        return this._externalData || (this._externalData = new HN), this._externalData.getOrAddWithFactory(NN, nN)
      }
      removeExternalData(NN) {
        return this._externalData.remove(NN)
      }
      _evaluateSubMesh(NN, nN, eN, tN) {
        if (tN || NN.isInFrustum(this._frustumPlanes)) {
          for (let tN = 0, ON = this._evaluateSubMeshStage; tN < ON.length; tN++) {
            ON[tN].action(nN, NN)
          }
          const eN = NN.ej();
          null !== eN && void 0 !== eN && (eN.hasRenderTargetTextures && null != eN.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(eN) && (this._processedMaterials.push(eN), this._materialsRenderTargets.concatWithNoDuplicate(eN.getRenderTargetTextures())), this._renderingManager.dispatch(NN, nN, eN))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(NN) {
        this._preventFreeActiveMeshesAndRenderingGroups !== NN && (NN && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = NN)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let NN = 0; NN < this.activeCameras.length; NN++) {
            const nN = this.activeCameras[NN];
            nN && nN._activeMeshes && nN._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let NN = 0; NN < this.textures.length; NN++) {
            const nN = this.textures[NN];
            nN && nN.renderList && nN.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          VN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const uN = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const NN of uN) NN.objectRenderer._freezeActiveMeshes(tN);
          return this._freezeActiveMeshesCancel = (0, ON.f)((() => {
            let NN = !0,
              nN = !0;
            for (const eN of uN) NN && (NN = eN.objectRenderer._isFrozen), nN && (nN = null !== eN.objectRenderer._freezeActiveMeshesCancel);
            if (NN) return !0;
            if (!nN) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = VN, this._skipEvaluateActiveMeshesCompletely = NN, nN?.()
          }), ((NN, nN) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), nN) {
              const nN = "Scene: Timeout while waiting for meshes to be frozen.";
              eN ? eN(nN) : (te.c.Error(nN), NN && te.c.Error(NN))
            } else {
              const nN = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              eN ? eN(nN) : (te.c.Error(nN), NN && (te.c.Error(NN), NN.stack && te.c.Error(NN.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = VN, this._skipEvaluateActiveMeshesCompletely = NN, tN)
              for (let NN = 0; NN < this._activeMeshes.length; NN++) this._activeMeshes.data[NN]._freeze();
            nN && nN()
          } else eN && eN("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let NN = 0; NN < this.meshes.length; NN++) {
          const nN = this.meshes[NN];
          nN._internalAbstractMeshDataInfo && (nN._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const NN = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const nN of NN) nN.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let NN = 0; NN < this._activeMeshes.length; NN++) this._activeMeshes.data[NN]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(NN) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => NN.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const NN = this._activeMeshes.length;
            for (let nN = 0; nN < NN; nN++) {
              this._activeMeshes.data[nN].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const NN = this._activeParticleSystems.length;
            for (let nN = 0; nN < NN; nN++) this._activeParticleSystems.data[nN].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let ON = 0, VN = this._beforeEvaluateActiveMeshStage; ON < VN.length; ON++) {
          VN[ON].action()
        }
        const NN = this.getActiveMeshCandidates(),
          nN = NN.length,
          eN = xN.e.Enabled,
          tN = this.customLODSelector;
        for (let ON = 0; ON < nN; ON++) {
          const nN = NN.data[ON],
            VN = !tN && !nN.zW && !nN._internalMeshDataInfo?._LODLevels.length;
          let uN, KN;
          if ((VN || (uN = nN._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), uN ? uN[1] = -1 : (uN = [nN, -1], nN._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, uN))), !nN.isBlocked) && (eN && this._totalVertices.addCount(nN.getTotalVertices(), !1), nN.isReady() && nN.isEnabled() && !nN.pr.hasAZeroComponent)) {
            if (nN.computeWorldMatrix(), nN.actionManager && nN.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(nN), VN) KN = nN;
            else if (KN = tN ? tN(nN, this.activeCamera) : nN.getLOD(this.activeCamera), uN[0] = KN, uN[1] = this._frameId, void 0 === KN || null === KN) continue;
            if (KN !== nN && 0 !== KN.billboardMode && KN.computeWorldMatrix(), nN._preActivate(), nN.isVisible && nN.visibility > 0 && 0 !== (nN.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || nN.qB || nN.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(nN), this.activeCamera._activeMeshes.push(nN), KN !== nN && KN._activate(this._renderId, !1);
              for (let NN = 0, eN = this._preActiveMeshStage; NN < eN.length; NN++) {
                eN[NN].action(nN)
              }
              nN._activate(this._renderId, !1) && (nN.zW ? nN._internalAbstractMeshDataInfo._actAsRegularMesh && (KN = nN) : KN._internalAbstractMeshDataInfo._onlyForInstances = !1, KN._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(nN, KN)), nN._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let NN = 0; NN < this.Sy.length; NN++) {
            const nN = this.Sy[NN];
            if (!nN.isStarted() || !nN.emitter) continue;
            const eN = nN.emitter;
            eN.position && !eN.isEnabled() || (this._activeParticleSystems.push(nN), nN.animate(), this._renderingManager.dispatchParticles(nN))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(NN) {
        this._skeletonsEnabled && NN.skeleton && (this._activeSkeletons.pushNoDuplicate(NN.skeleton) && (NN.skeleton.prepare(), this._activeBones.addCount(NN.skeleton.bones.length, !1)), NN.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(NN) && this.frameGraph && NN.applySkeleton(NN.skeleton))
      }
      _activeMesh(NN, nN) {
        this._prepareSkeleton(nN);
        let eN = NN.dfN || NN.zW || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || nN.qB;
        if (nN && nN.vy && nN.vy.length > 0) {
          const tN = this.getActiveSubMeshCandidates(nN),
            ON = tN.length;
          eN = eN || 1 === ON;
          for (let VN = 0; VN < ON; VN++) {
            const ON = tN.data[VN];
            this._evaluateSubMesh(ON, nN, NN, eN)
          }
        }
      }
      updateTransformMatrix(NN) {
        const nN = this.activeCamera;
        if (nN)
          if (nN._renderingMultiview) {
            const eN = nN._rigCameras[0],
              tN = nN._rigCameras[1];
            this.setTransformMatrix(eN.getViewMatrix(), eN.getProjectionMatrix(NN), tN.getViewMatrix(), tN.getProjectionMatrix(NN))
          } else this.setTransformMatrix(nN.getViewMatrix(), nN.getProjectionMatrix(NN))
      }
      _bindFrameBuffer(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (NN && NN._multiviewTexture ? NN._multiviewTexture._bindFrameBuffer() : NN && NN.outputRenderTarget ? NN.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), nN && this._clearFrameBuffer(NN)
      }
      _clearFrameBuffer(NN) {
        if (NN && NN._multiviewTexture);
        else if (NN && NN.outputRenderTarget && !NN._renderingMultiview) {
          const nN = NN.outputRenderTarget;
          nN.onClearObservable.hasObservers() ? nN.onClearObservable.notifyObservers(this._engine) : nN.skipInitialClear || NN.isRightCamera || (this.autoClear && this._engine.clear(nN.clearColor || this._clearColor, !nN._cleared, !0, !0), nN._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (NN && NN._skipRendering) return;
        const ON = this._engine;
        if (this._activeCamera = NN, !this.activeCamera) throw new Error("Active camera not set");
        if (ON.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && eN) {
          let nN = !0;
          NN._renderingMultiview && NN.outputRenderTarget && (nN = NN.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, NN.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), NN._renderingMultiview && NN.outputRenderTarget && (NN.outputRenderTarget.skipInitialClear = nN)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = NN.outputRenderTarget?.renderPassId ?? NN.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let tN = 0; tN < this._softwareSkinnedMeshes.length; tN++) {
          const NN = this._softwareSkinnedMeshes.data[tN];
          NN.applySkeleton(NN.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), NN.customRenderTargets && NN.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(NN.customRenderTargets), nN && nN.customRenderTargets && nN.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(nN.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let tN = 0, KN = this._gatherActiveCameraRenderTargetsStage; tN < KN.length; tN++) {
          KN[tN].action(this._renderTargets)
        }
        let VN = !1;
        if (this.renderTargetsEnabled) {
          let NN;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            tN.l.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const nN = this.getBoundingBoxRenderer?.();
            for (let eN = 0; eN < this._renderTargets.length; eN++) {
              const tN = this._renderTargets.data[eN];
              if (tN._shouldRender()) {
                this._renderId++;
                const eN = tN.activeCamera && tN.activeCamera !== this.activeCamera;
                nN && !NN && (NN = nN.renderList.length > 0 ? nN.renderList.data.slice() : [], NN.length = nN.renderList.length), tN.render(eN, this.dumpNextRenderTargets), VN = !0
              }
            }
            nN && NN && (nN.renderList.data = NN, nN.renderList.length = NN.length), tN.l.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const nN = this.getBoundingBoxRenderer?.();
            nN && !NN && (NN = nN.renderList.length > 0 ? nN.renderList.data.slice() : [], NN.length = nN.renderList.length);
            for (let NN = 0, eN = this._cameraDrawRenderTargetStage; NN < eN.length; NN++) {
              VN = eN[NN].action(this.activeCamera) || VN
            }
            nN && NN && (nN.renderList.data = NN, nN.renderList.length = NN.length)
          }
          this._intermediateRendering = !1
        }
        VN && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || NN._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let tN = 0, KN = this._beforeCameraDrawStage; tN < KN.length; tN++) {
          KN[tN].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const uN = ON.snapshotRendering && 1 === ON.snapshotRenderingMode;
        uN && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !uN), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let tN = 0, KN = this._afterCameraDrawStage; tN < KN.length; tN++) {
          KN[tN].action(this.activeCamera)
        }
        if (this.postProcessManager && !NN._multiviewTexture) {
          const nN = NN.outputRenderTarget ? NN.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(NN.isIntermediate, nN)
        }
        for (let tN = 0, KN = this._afterCameraPostProcessStage; tN < KN.length; tN++) {
          KN[tN].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === NN.cameraRigMode || NN._renderingMultiview) return NN._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(NN, void 0, nN), void this.onAfterRenderCameraObservable.notifyObservers(NN);
        if (NN._useMultiviewToSingleView) this._renderMultiviewToSingleView(NN);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(NN);
          for (let nN = 0; nN < NN._rigCameras.length; nN++) this._renderForCamera(NN._rigCameras[nN], NN)
        }
        this._activeCamera = NN, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(NN)
      }
      _checkIntersections() {
        for (let NN = 0; NN < this._meshesForIntersections.length; NN++) {
          const nN = this._meshesForIntersections.data[NN];
          if (nN.actionManager)
            for (let NN = 0; nN.actionManager && NN < nN.actionManager.actions.length; NN++) {
              const eN = nN.actionManager.actions[NN];
              if (12 === eN.trigger || 13 === eN.trigger) {
                const NN = eN.getTriggerParameter(),
                  tN = NN.mesh ? NN.mesh : NN,
                  ON = tN.KfN(nN, NN.usePreciseIntersection),
                  VN = nN._intersectionsInProgress.indexOf(tN);
                ON && -1 === VN ? 12 === eN.trigger ? (eN._executeCurrent(BN.CreateNew(nN, void 0, tN)), nN._intersectionsInProgress.push(tN)) : 13 === eN.trigger && nN._intersectionsInProgress.push(tN) : !ON && VN > -1 && (13 === eN.trigger && eN._executeCurrent(BN.CreateNew(nN, void 0, tN)), nN.actionManager.hasSpecificTrigger(13, (NN => {
                  const nN = NN.mesh ? NN.mesh : NN;
                  return tN === nN
                })) && 13 !== eN.trigger || nN._intersectionsInProgress.splice(VN, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(NN) {}
      _animate(NN) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let NN = Math.max(He.MinDeltaTime, Math.min(this._engine.getDeltaTime(), He.MaxDeltaTime)) + this._timeAccumulator;
          const nN = this._engine.getTimeStep(),
            eN = 1e3 / nN / 1e3;
          let tN = 0;
          const ON = this._engine.getLockstepMaxSteps();
          let VN = Math.floor(NN / nN);
          for (VN = Math.min(VN, ON); NN > 0 && tN < VN;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = nN * eN, this._animate(nN), this.onAfterAnimationsObservable.notifyObservers(this), this.R7 && this._advancePhysicsEngineStep(nN), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, tN++, NN -= nN;
          this._timeAccumulator = NN < 0 ? 0 : NN
        } else {
          const NN = this.useConstantAnimationDeltaTime ? 16 : Math.max(He.MinDeltaTime, Math.min(this._engine.getDeltaTime(), He.MaxDeltaTime));
          this._animationRatio = .06 * NN, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.R7 && this._advancePhysicsEngineStep(NN)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(NN) {
        if (NN?.outputRenderTarget && !NN?.isRigCamera && (NN.outputRenderTarget._cleared = !1), NN?.rigCameras?.length)
          for (let nN = 0; nN < NN.rigCameras.length; ++nN) {
            const eN = NN.rigCameras[nN].outputRenderTarget;
            eN && (eN._cleared = !1)
          }
      }
      resetDrawCache(NN) {
        if (this.meshes)
          for (const nN of this.meshes) nN.resetDrawCache(NN)
      }
      _renderWithFrameGraph() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          nN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, NN)
          for (const eN of this.cameras)
            if (eN.update(), 0 !== eN.cameraRigMode)
              for (let NN = 0; NN < eN._rigCameras.length; NN++) eN._rigCameras[NN].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(nN)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(NN) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const nN = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), tN.l.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let NN = 0; NN < this._renderTargets.length; NN++) {
            const eN = this._renderTargets.data[NN],
              tN = eN.activeCamera || nN;
            this._renderRenderTarget(eN, tN, !0, this.dumpNextRenderTargets)
          }
          tN.l.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let eN = 0, tN = this._beforeClearStage; eN < tN.length; eN++) {
          tN[eN].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const nN = this.getActiveMeshCandidates(),
            eN = nN.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let NN = 0; NN < eN; NN++) {
                const eN = nN.data[NN];
                eN._internalAbstractMeshDataInfo._wasActiveLastFrame && eN.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const NN = this._activeParticleSystems.length;
              for (let nN = 0; nN < NN; nN++) this._activeParticleSystems.data[nN].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let tN = 0; tN < eN; tN++) {
              const eN = nN.data[tN];
              eN._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, eN.isBlocked || (this._totalVertices.addCount(eN.getTotalVertices(), !1), eN.isReady() && eN.isEnabled() && !eN.pr.hasAZeroComponent && (eN.computeWorldMatrix(NN), eN.actionManager && eN.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(eN)))
            }
            if (this.particlesEnabled)
              for (let NN = 0; NN < this.Sy.length; NN++) {
                const nN = this.Sy[NN];
                if (!nN.isStarted() || !nN.emitter) continue;
                const eN = nN.emitter;
                eN.position && !eN.isEnabled() || (this._activeParticleSystems.push(nN), nN.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, NN._shouldRender()) {
          if (this._renderId++, this.activeCamera = nN, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), NN.render(eN, tN)
        }
        this._intermediateRendering = !1
      }
      render() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.pC) return;
        const eN = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(NN, nN)
        } finally {
          this._renderingMeshEvaluationDepth = eN
        }
      }
      _renderFrame(NN, nN) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), TN.c.UW = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const eN of this.activeCameras) this._checkCameraRenderTarget(eN);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), nN || this.animate();
        for (let eN = 0, tN = this._beforeCameraUpdateStage; eN < tN.length; eN++) {
          tN[eN].action()
        }
        if (NN)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let eN = 0; eN < this.activeCameras.length; eN++) {
              const NN = this.activeCameras[eN];
              if (NN.update(), 0 !== NN.cameraRigMode)
                for (let nN = 0; nN < NN._rigCameras.length; nN++) NN._rigCameras[nN].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let eN = 0; eN < this.activeCamera._rigCameras.length; eN++) this.activeCamera._rigCameras[eN].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(NN, nN);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const NN = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            tN.l.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let nN = 0; nN < this.customRenderTargets.length; nN++) {
              const eN = this.customRenderTargets[nN],
                tN = eN.activeCamera || this.activeCamera;
              this._renderRenderTarget(eN, tN, NN !== tN, this.dumpNextRenderTargets)
            }
            tN.l.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = NN?.renderPassId ?? 0, this.activeCamera = NN, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let nN = 0, eN = this._beforeClearStage; nN < eN.length; nN++) {
            eN[nN].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let nN = 0, eN = this._gatherRenderTargetsStage; nN < eN.length; nN++) {
            eN[nN].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let nN = 0; nN < this.activeCameras.length; nN++) this._processSubCameras(this.activeCameras[nN], nN > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let eN = 0, tN = this._afterRenderStage; eN < tN.length; eN++) {
          tN[eN].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let NN = 0; NN < this._toBeDisposed.length; NN++) {
            const nN = this._toBeDisposed[NN];
            nN && nN.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let NN = 0; NN < this.materials.length; NN++) this.materials[NN].freeze()
      }
      unfreezeMaterials() {
        for (let NN = 0; NN < this.materials.length; NN++) this.materials[NN].unfreeze()
      }
      dispose() {
        if (this.pC) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, gN.e)(this.stopAllAnimations)) {
          for (const NN of this._activeAnimatables) NN.onAnimationEndObservable.clear(), NN.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const NN = this._activeRequests.slice();
        for (const VN of NN) VN.abort();
        this._activeRequests.length = 0;
        try {
          this.xW.notifyObservers(this)
        } catch (ON) {
          te.c.Error("An error occurred while calling onDisposeObservable!", ON)
        }
        this.detachControl();
        const nN = this._engine.getInputElement?.();
        if (nN)
          for (let VN = 0; VN < this.cameras.length; VN++) this.cameras[VN].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (NN => NN.dispose(!0))), this._disposeList(this.transformNodes, (NN => NN.dispose(!0)));
        const eN = this.cameras;
        this._disposeList(eN), this._disposeList(this.Sy), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let tN = this._engine.scenes.indexOf(this);
        if (tN > -1 && this._engine.scenes.splice(tN, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, TN.g)(), YN.e._LastCreatedScene === this) {
          YN.e._LastCreatedScene = null;
          let NN = YN.e.Instances.length - 1;
          for (; NN >= 0;) {
            const nN = YN.e.Instances[NN];
            if (nN.scenes.length > 0) {
              YN.e._LastCreatedScene = nN.scenes[this._engine.scenes.length - 1];
              break
            }
            NN--
          }
        }
        tN = this._engine._virtualScenes.indexOf(this), tN > -1 && this._engine._virtualScenes.splice(tN, 1), this._engine.wipeCaches(!0), this.xW.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(NN, nN) {
        const eN = NN.slice(0);
        nN = nN ?? (NN => NN.dispose());
        for (const tN of eN) nN(tN);
        NN.length = 0
      }
      get pC() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let NN = 0; NN < this.meshes.length; NN++) {
          const nN = this.meshes[NN].geometry;
          nN && nN.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const NN of this.textures) {
          NN._buffer && (NN._buffer = null)
        }
      }
      getWorldExtends(NN) {
        const nN = new fN.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          eN = new fN.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        NN = NN || (() => !0);
        const tN = this.meshes.filter(NN);
        for (const ON of tN) {
          if (ON.computeWorldMatrix(!0), !ON.vy || 0 === ON.vy.length || ON.infiniteDistance) continue;
          const NN = ON.L_(),
            tN = NN.boundingBox.minimumWorld,
            VN = NN.boundingBox.maximumWorld;
          fN.q.CheckExtends(tN, nN, eN), fN.q.CheckExtends(VN, nN, eN)
        }
        return nN.x === Number.MAX_VALUE ? {
          min: fN.q.Zero(),
          max: fN.q.Zero()
        } : {
          min: nN,
          max: eN
        }
      }
      createPickingRay(NN, nN, eN, tN) {
        throw (0, gN.k)("Ray")
      }
      createPickingRayToRef(NN, nN, eN, tN, ON) {
        throw (0, gN.k)("Ray")
      }
      createPickingRayInCameraSpace(NN, nN, eN) {
        throw (0, gN.k)("Ray")
      }
      createPickingRayInCameraSpaceToRef(NN, nN, eN, tN) {
        throw (0, gN.k)("Ray")
      }
      oL(NN, nN, eN, tN, ON, VN) {
        const uN = (0, gN.k)("Ray", !0);
        return uN && te.c.Warn(uN), new LN.d
      }
      pickWithBoundingInfo(NN, nN, eN, tN, ON) {
        const VN = (0, gN.k)("Ray", !0);
        return VN && te.c.Warn(VN), new LN.d
      }
      pickWithRay(NN, nN, eN, tN) {
        throw (0, gN.k)("Ray")
      }
      multiPick(NN, nN, eN, tN, ON) {
        throw (0, gN.k)("Ray")
      }
      multiPickWithRay(NN, nN, eN) {
        throw (0, gN.k)("Ray")
      }
      setPointerOverMesh(NN, nN, eN) {
        this._inputManager.setPointerOverMesh(NN, nN, eN)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const NN of this.geometries) NN._rebuild();
        for (const NN of this.meshes) NN._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const NN of this._components) NN.rebuild();
        for (const NN of this.Sy) NN.rebuild();
        if (this.spriteManagers)
          for (const NN of this.spriteManagers) NN.rebuild()
      }
      _rebuildTextures() {
        for (const NN of this.textures) NN._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(NN, nN, eN) {
        if (void 0 === nN) return NN;
        const tN = [];
        for (const ON in NN) {
          const VN = NN[ON];
          FN.c && FN.c.MatchesQuery(VN, nN) && (!eN || eN(VN)) && tN.push(VN)
        }
        return tN
      }
      getMeshesByTags(NN, nN) {
        return this._getByTags(this.meshes, NN, nN)
      }
      getCamerasByTags(NN, nN) {
        return this._getByTags(this.cameras, NN, nN)
      }
      getLightsByTags(NN, nN) {
        return this._getByTags(this.lights, NN, nN)
      }
      getMaterialByTags(NN, nN) {
        return this._getByTags(this.materials, NN, nN).concat(this._getByTags(this.multiMaterials, NN, nN))
      }
      getTransformNodesByTags(NN, nN) {
        return this._getByTags(this.transformNodes, NN, nN)
      }
      setRenderingOrder(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(NN, nN, eN, tN)
      }
      setRenderingAutoClearDepthStencil(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(NN, nN, eN, tN)
      }
      getAutoClearDepthStencilSetup(NN) {
        return this._renderingManager.getAutoClearDepthStencilSetup(NN)
      }
      _forceBlockMaterialDirtyMechanism(NN) {
        this._blockMaterialDirtyMechanism = NN
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(NN) {
        this._blockMaterialDirtyMechanism !== NN && (this._blockMaterialDirtyMechanism = NN, NN || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(NN, nN) {
        if (!this._blockMaterialDirtyMechanism)
          for (const eN of this.materials) nN && !nN(eN) || eN.FVN(NN)
      }
      _loadFile(NN, nN, eN, tN, ON, VN, uN) {
        const KN = (0, mN.p)(NN, nN, eN, tN ? this.offlineProvider : void 0, ON, VN, uN);
        return this._activeRequests.push(KN), KN.onCompleteObservable.add((NN => {
          this._activeRequests.splice(this._activeRequests.indexOf(NN), 1)
        })), KN
      }
      async _loadFileAsync(NN, nN, eN, tN, ON) {
        return await new Promise(((VN, uN) => {
          this._loadFile(NN, (NN => {
            VN(NN)
          }), nN, eN, tN, ((NN, nN) => {
            uN(nN)
          }), ON)
        }))
      }
      async _loadDelayedFileAsync(NN, nN, eN) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const tN = `${NN}|${nN?"binary":"string"}`;
        let ON = this._delayedFileRequests.get(tN);
        if (!ON) {
          ON = nN ? this._loadFileAsync(NN, void 0, eN, !0) : this._loadFileAsync(NN, void 0, eN, !1);
          const VN = ON;
          (async () => {
            try {
              await VN
            } catch {}
            this._delayedFileRequests?.delete(tN)
          })(), this._delayedFileRequests.set(tN, ON)
        }
        return await ON
      }
      _requestFile(NN, nN, eN, tN, ON, VN, uN) {
        const KN = (0, mN.A)(NN, nN, eN, tN ? this.offlineProvider : void 0, ON, VN, uN);
        return this._activeRequests.push(KN), KN.onCompleteObservable.add((NN => {
          this._activeRequests.splice(this._activeRequests.indexOf(NN), 1)
        })), KN
      }
      async _requestFileAsync(NN, nN, eN, tN, ON) {
        return await new Promise(((VN, uN) => {
          this._requestFile(NN, (NN => {
            VN(NN)
          }), nN, eN, tN, (NN => {
            uN(NN)
          }), ON)
        }))
      }
      _readFile(NN, nN, eN, tN, ON) {
        const VN = (0, mN.v)(NN, nN, eN, tN, ON);
        return this._activeRequests.push(VN), VN.onCompleteObservable.add((NN => {
          this._activeRequests.splice(this._activeRequests.indexOf(NN), 1)
        })), VN
      }
      async _readFileAsync(NN, nN, eN) {
        return await new Promise(((tN, ON) => {
          this._readFile(NN, (NN => {
            tN(NN)
          }), nN, eN, (NN => {
            ON(NN)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, gN.k)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(NN) {
        return this.setActiveCameraById(NN)
      }
      getMaterialByID(NN) {
        return this.getMaterialById(NN)
      }
      getLastMaterialByID(NN) {
        return this.getLastMaterialById(NN)
      }
      getTextureByUniqueID(NN) {
        return this.getTextureByUniqueId(NN)
      }
      getCameraByID(NN) {
        return this.getCameraById(NN)
      }
      getCameraByUniqueID(NN) {
        return this.getCameraByUniqueId(NN)
      }
      getBoneByID(NN) {
        return this.getBoneById(NN)
      }
      getLightByID(NN) {
        return this.getLightById(NN)
      }
      getLightByUniqueID(NN) {
        return this.getLightByUniqueId(NN)
      }
      getParticleSystemByID(NN) {
        return this.getParticleSystemById(NN)
      }
      getGeometryByID(NN) {
        return this.getGeometryById(NN)
      }
      getMeshByID(NN) {
        return this.getMeshById(NN)
      }
      getMeshByUniqueID(NN) {
        return this.getMeshByUniqueId(NN)
      }
      getLastMeshByID(NN) {
        return this.getLastMeshById(NN)
      }
      getMeshesByID(NN) {
        return this.getMeshesById(NN)
      }
      getTransformNodeByID(NN) {
        return this.getTransformNodeById(NN)
      }
      getTransformNodeByUniqueID(NN) {
        return this.getTransformNodeByUniqueId(NN)
      }
      getTransformNodesByID(NN) {
        return this.getTransformNodesById(NN)
      }
      getNodeByID(NN) {
        return this.getNodeById(NN)
      }
      getLastEntryByID(NN) {
        return this.getLastEntryById(NN)
      }
      getLastSkeletonByID(NN) {
        return this.getLastSkeletonById(NN)
      }
    }
    He.FOGMODE_NONE = 0, He.FOGMODE_EXP = 1, He.FOGMODE_EXP2 = 2, He.FOGMODE_LINEAR = 3, He.MinDeltaTime = 1, He.MaxDeltaTime = 1e3, He._OriginalDefaultMaterialFactory = He.DefaultMaterialFactory;
    let Fe = !1;

    function fe() {
      Fe || (Fe = !0, (0, Oe.e)("BABYLON.Scene", He))
    }(AN = He.prototype).sortActiveAnimatables ?? (AN.sortActiveAnimatables = (0, gN.i)("Scene", "sortActiveAnimatables")), (Nn = He.prototype).beginWeightedAnimation ?? (Nn.beginWeightedAnimation = (0, gN.i)("Scene", "beginWeightedAnimation")), (nn = He.prototype).beginAnimation ?? (nn.beginAnimation = (0, gN.i)("Scene", "beginAnimation")), (en = He.prototype).beginHierarchyAnimation ?? (en.beginHierarchyAnimation = (0, gN.i)("Scene", "beginHierarchyAnimation")), (tn = He.prototype).beginDirectAnimation ?? (tn.beginDirectAnimation = (0, gN.i)("Scene", "beginDirectAnimation")), (On = He.prototype).beginDirectHierarchyAnimation ?? (On.beginDirectHierarchyAnimation = (0, gN.i)("Scene", "beginDirectHierarchyAnimation")), (Vn = He.prototype).getAnimatableByTarget ?? (Vn.getAnimatableByTarget = (0, gN.i)("Scene", "getAnimatableByTarget")), (un = He.prototype).getAllAnimatablesByTarget ?? (un.getAllAnimatablesByTarget = (0, gN.i)("Scene", "getAllAnimatablesByTarget")), (Kn = He.prototype).stopAllAnimations ?? (Kn.stopAllAnimations = (0, gN.i)("Scene", "stopAllAnimations")), (Hn = He.prototype).getSoundByName ?? (Hn.getSoundByName = (0, gN.i)("Scene", "getSoundByName")), (Fn = He.prototype).createOrUpdateSelectionOctree ?? (Fn.createOrUpdateSelectionOctree = (0, gN.i)("Scene", "createOrUpdateSelectionOctree")), (fn = He.prototype).createDefaultLight ?? (fn.createDefaultLight = (0, gN.i)("Scene", "createDefaultLight")), (rn = He.prototype).createDefaultCamera ?? (rn.createDefaultCamera = (0, gN.i)("Scene", "createDefaultCamera")), (dn = He.prototype).createDefaultCameraOrLight ?? (dn.createDefaultCameraOrLight = (0, gN.i)("Scene", "createDefaultCameraOrLight")), (Ln = He.prototype).createDefaultSkybox ?? (Ln.createDefaultSkybox = (0, gN.i)("Scene", "createDefaultSkybox")), (Bn = He.prototype).createDefaultEnvironment ?? (Bn.createDefaultEnvironment = (0, gN.i)("Scene", "createDefaultEnvironment")), (jn = He.prototype).createDefaultVRExperience ?? (jn.createDefaultVRExperience = (0, gN.i)("Scene", "createDefaultVRExperience")), (Tn = He.prototype).createDefaultXRExperienceAsync ?? (Tn.createDefaultXRExperienceAsync = (0, gN.i)("Scene", "createDefaultXRExperienceAsync")), (hn = He.prototype).getGlowLayerByName ?? (hn.getGlowLayerByName = (0, gN.i)("Scene", "getGlowLayerByName")), (Rn = He.prototype).getHighlightLayerByName ?? (Rn.getHighlightLayerByName = (0, gN.i)("Scene", "getHighlightLayerByName")), (Xn = He.prototype).getSelectionOutlineLayerByName ?? (Xn.getSelectionOutlineLayerByName = (0, gN.i)("Scene", "getSelectionOutlineLayerByName")), (Yn = He.prototype).removeLensFlareSystem ?? (Yn.removeLensFlareSystem = (0, gN.i)("Scene", "removeLensFlareSystem")), (gn = He.prototype).addLensFlareSystem ?? (gn.addLensFlareSystem = (0, gN.i)("Scene", "addLensFlareSystem")), (Jn = He.prototype).getLensFlareSystemByName ?? (Jn.getLensFlareSystemByName = (0, gN.i)("Scene", "getLensFlareSystemByName")), (wn = He.prototype).getLensFlareSystemByID ?? (wn.getLensFlareSystemByID = (0, gN.i)("Scene", "getLensFlareSystemByID")), (Zn = He.prototype).getLensFlareSystemById ?? (Zn.getLensFlareSystemById = (0, gN.i)("Scene", "getLensFlareSystemById")), (bn = He.prototype).getPhysicsEngine ?? (bn.getPhysicsEngine = (0, gN.i)("Scene", "getPhysicsEngine")), (Gn = He.prototype).enablePhysics ?? (Gn.enablePhysics = (0, gN.i)("Scene", "enablePhysics")), (sn = He.prototype).disablePhysicsEngine ?? (sn.disablePhysicsEngine = (0, gN.i)("Scene", "disablePhysicsEngine")), (cn = He.prototype).isPhysicsEnabled ?? (cn.isPhysicsEnabled = (0, gN.i)("Scene", "isPhysicsEnabled")), (yn = He.prototype).deleteCompoundImpostor ?? (yn.deleteCompoundImpostor = (0, gN.i)("Scene", "deleteCompoundImpostor")), (Cn = He.prototype).removeReflectionProbe ?? (Cn.removeReflectionProbe = (0, gN.i)("Scene", "removeReflectionProbe")), (Mn = He.prototype).addReflectionProbe ?? (Mn.addReflectionProbe = (0, gN.i)("Scene", "addReflectionProbe")), (Dn = He.prototype).getBoundingBoxRenderer ?? (Dn.getBoundingBoxRenderer = (0, gN.i)("Scene", "getBoundingBoxRenderer")), (pn = He.prototype).enableDepthRenderer ?? (pn.enableDepthRenderer = (0, gN.i)("Scene", "enableDepthRenderer")), (vn = He.prototype).disableDepthRenderer ?? (vn.disableDepthRenderer = (0, gN.i)("Scene", "disableDepthRenderer")), (In = He.prototype).enableFluidRenderer ?? (In.enableFluidRenderer = (0, gN.i)("Scene", "enableFluidRenderer")), (Sn = He.prototype).disableFluidRenderer ?? (Sn.disableFluidRenderer = (0, gN.i)("Scene", "disableFluidRenderer")), (kn = He.prototype).enableGeometryBufferRenderer ?? (kn.enableGeometryBufferRenderer = (0, gN.i)("Scene", "enableGeometryBufferRenderer")), (Un = He.prototype).disableGeometryBufferRenderer ?? (Un.disableGeometryBufferRenderer = (0, gN.i)("Scene", "disableGeometryBufferRenderer")), (Qn = He.prototype).enableIblCdfGenerator ?? (Qn.enableIblCdfGenerator = (0, gN.i)("Scene", "enableIblCdfGenerator")), (xn = He.prototype).disableIblCdfGenerator ?? (xn.disableIblCdfGenerator = (0, gN.i)("Scene", "disableIblCdfGenerator")), (an = He.prototype).getOutlineRenderer ?? (an.getOutlineRenderer = (0, gN.i)("Scene", "getOutlineRenderer")), (Pn = He.prototype).enablePrePassRenderer ?? (Pn.enablePrePassRenderer = (0, gN.i)("Scene", "enablePrePassRenderer")), (En = He.prototype).disablePrePassRenderer ?? (En.disablePrePassRenderer = (0, gN.i)("Scene", "disablePrePassRenderer")), (mn = He.prototype).enableSubSurfaceForPrePass ?? (mn.enableSubSurfaceForPrePass = (0, gN.i)("Scene", "enableSubSurfaceForPrePass")), (Wn = He.prototype).disableSubSurfaceForPrePass ?? (Wn.disableSubSurfaceForPrePass = (0, gN.i)("Scene", "disableSubSurfaceForPrePass")), (zn = He.prototype).pickSprite ?? (zn.pickSprite = (0, gN.i)("Scene", "pickSprite")), (qn = He.prototype).pickSpriteWithRay ?? (qn.pickSpriteWithRay = (0, gN.i)("Scene", "pickSpriteWithRay")), (An = He.prototype).multiPickSprite ?? (An.multiPickSprite = (0, gN.i)("Scene", "multiPickSprite")), (Ne = He.prototype).multiPickSpriteWithRay ?? (Ne.multiPickSpriteWithRay = (0, gN.i)("Scene", "multiPickSpriteWithRay")), (ne = He.prototype).setPointerOverSprite ?? (ne.setPointerOverSprite = (0, gN.i)("Scene", "setPointerOverSprite")), (ee = He.prototype).getPointerOverSprite ?? (ee.getPointerOverSprite = (0, gN.i)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(He.prototype, "mainSoundTrack") || Object.defineProperty(He.prototype, "mainSoundTrack", (0, gN.g)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(He.prototype, "soundTracks") || Object.defineProperty(He.prototype, "soundTracks", (0, gN.g)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(He.prototype, "audioEnabled") || Object.defineProperty(He.prototype, "audioEnabled", (0, gN.g)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(He.prototype, "headphone") || Object.defineProperty(He.prototype, "headphone", (0, gN.g)("Scene", "headphone")), Object.getOwnPropertyDescriptor(He.prototype, "audioListenerPositionProvider") || Object.defineProperty(He.prototype, "audioListenerPositionProvider", (0, gN.g)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(He.prototype, "audioListenerRotationProvider") || Object.defineProperty(He.prototype, "audioListenerRotationProvider", (0, gN.g)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(He.prototype, "audioPositioningRefreshRate") || Object.defineProperty(He.prototype, "audioPositioningRefreshRate", (0, gN.g)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(He.prototype, "selectionOctree") || Object.defineProperty(He.prototype, "selectionOctree", (0, gN.g)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(He.prototype, "debugLayer") || Object.defineProperty(He.prototype, "debugLayer", (0, gN.g)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(He.prototype, "gamepadManager") || Object.defineProperty(He.prototype, "gamepadManager", (0, gN.g)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(He.prototype, "simplificationQueue") || Object.defineProperty(He.prototype, "simplificationQueue", (0, gN.g)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(He.prototype, "onBeforePhysicsObservable") || Object.defineProperty(He.prototype, "onBeforePhysicsObservable", (0, gN.g)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(He.prototype, "onAfterPhysicsObservable") || Object.defineProperty(He.prototype, "onAfterPhysicsObservable", (0, gN.g)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(He.prototype, "reflectionProbes") || Object.defineProperty(He.prototype, "reflectionProbes", (0, gN.g)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(He.prototype, "forceShowBoundingBoxes") || Object.defineProperty(He.prototype, "forceShowBoundingBoxes", (0, gN.g)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(He.prototype, "depthPeelingRenderer") || Object.defineProperty(He.prototype, "depthPeelingRenderer", (0, gN.g)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(He.prototype, "useOrderIndependentTransparency") || Object.defineProperty(He.prototype, "useOrderIndependentTransparency", (0, gN.g)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(He.prototype, "fluidRenderer") || Object.defineProperty(He.prototype, "fluidRenderer", (0, gN.g)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(He.prototype, "geometryBufferRenderer") || Object.defineProperty(He.prototype, "geometryBufferRenderer", (0, gN.g)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(He.prototype, "iblCdfGenerator") || Object.defineProperty(He.prototype, "iblCdfGenerator", (0, gN.g)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(He.prototype, "prePassRenderer") || Object.defineProperty(He.prototype, "prePassRenderer", (0, gN.g)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(He.prototype, "subSurfaceConfiguration") || Object.defineProperty(He.prototype, "subSurfaceConfiguration", (0, gN.g)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(He.prototype, "spriteManagers") || Object.defineProperty(He.prototype, "spriteManagers", (0, gN.g)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(He.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(He.prototype, "onBeforeSpritesRenderingObservable", (0, gN.g)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(He.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(He.prototype, "onAfterSpritesRenderingObservable", (0, gN.g)("Scene", "onAfterSpritesRenderingObservable"))
  },
  44943: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN,
      d: () => ON
    });
    class tN {}
    tN.NAME_EFFECTLAYER = "EffectLayer", tN.NAME_LAYER = "Layer", tN.NAME_LENSFLARESYSTEM = "LensFlareSystem", tN.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", tN.NAME_PARTICLESYSTEM = "ParticleSystem", tN.NAME_GAMEPAD = "Gamepad", tN.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", tN.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", tN.NAME_PREPASSRENDERER = "PrePassRenderer", tN.NAME_DEPTHRENDERER = "DepthRenderer", tN.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", tN.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", tN.NAME_SPRITE = "Sprite", tN.NAME_SUBSURFACE = "SubSurface", tN.NAME_OUTLINERENDERER = "Outline", tN.NAME_PROCEDURALTEXTURE = "ProceduralTexture", tN.NAME_SHADOWGENERATOR = "ShadowGenerator", tN.NAME_OCTREE = "sFN", tN.NAME_PHYSICSENGINE = "PhysicsEngine", tN.NAME_AUDIO = "Audio", tN.NAME_FLUIDRENDERER = "FluidRenderer", tN.NAME_IBLCDFGENERATOR = "iblCDFGenerator", tN.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", tN.STEP_ISREADYFORMESH_EFFECTLAYER = 0, tN.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, tN.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, tN.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, tN.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, tN.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, tN.STEP_BEFORECAMERADRAW_PREPASS = 0, tN.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, tN.STEP_BEFORECAMERADRAW_LAYER = 2, tN.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, tN.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, tN.STEP_BEFORERENDERINGMESH_PREPASS = 0, tN.STEP_BEFORERENDERINGMESH_OUTLINE = 1, tN.STEP_AFTERRENDERINGMESH_PREPASS = 0, tN.STEP_AFTERRENDERINGMESH_OUTLINE = 1, tN.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, tN.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, tN.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, tN.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, tN.STEP_BEFORECLEAR_PREPASS = 1, tN.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, tN.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, tN.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, tN.STEP_AFTERCAMERADRAW_PREPASS = 0, tN.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, tN.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, tN.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, tN.STEP_AFTERCAMERADRAW_LAYER = 4, tN.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, tN.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, tN.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, tN.STEP_AFTERRENDER_AUDIO = 0, tN.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, tN.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, tN.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, tN.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, tN.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, tN.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, tN.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, tN.STEP_POINTERMOVE_SPRITE = 0, tN.STEP_POINTERDOWN_SPRITE = 0, tN.STEP_POINTERUP_SPRITE = 0;
    class ON extends Array {
      constructor(NN) {
        super(...NN)
      }
      static Create() {
        return Object.create(ON.prototype)
      }
      registerStep(NN, nN, eN) {
        let tN, ON = 0;
        for (; ON < this.length; ON++) {
          if (tN = this[ON].index, NN < tN) break
        }
        this.splice(ON, 0, {
          index: NN,
          component: nN,
          action: eN.bind(nN)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  44781: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      f: () => KN,
      i: () => tN,
      m: () => ON,
      o: () => VN
    });

    function tN(NN, nN, eN, tN, ON, VN) {
      function uN(NN) {
        if (void 0 !== NN && "function" !== typeof NN) throw new TypeError("Function expected");
        return NN
      }
      for (var KN, HN = tN.kind, FN = "getter" === HN ? "get" : "setter" === HN ? "set" : "value", fN = !nN && NN ? tN.static ? NN : NN.prototype : null, rN = nN || (fN ? Object.getOwnPropertyDescriptor(fN, tN.name) : {}), dN = !1, LN = eN.length - 1; LN >= 0; LN--) {
        var BN = {};
        for (var jN in tN) BN[jN] = "access" === jN ? {} : tN[jN];
        for (var jN in tN.access) BN.access[jN] = tN.access[jN];
        BN.addInitializer = function(NN) {
          if (dN) throw new TypeError("Cannot add initializers after decoration has completed");
          VN.push(uN(NN || null))
        };
        var TN = (0, eN[LN])("accessor" === HN ? {
          get: rN.get,
          set: rN.set
        } : rN[FN], BN);
        if ("accessor" === HN) {
          if (void 0 === TN) continue;
          if (null === TN || "object" !== typeof TN) throw new TypeError("Object expected");
          (KN = uN(TN.get)) && (rN.get = KN), (KN = uN(TN.set)) && (rN.set = KN), (KN = uN(TN.init)) && ON.unshift(KN)
        } else(KN = uN(TN)) && ("field" === HN ? ON.unshift(KN) : rN[FN] = KN)
      }
      fN && Object.defineProperty(fN, tN.name, rN), dN = !0
    }

    function ON(NN, nN, eN) {
      for (var tN = arguments.length > 2, ON = 0; ON < nN.length; ON++) eN = tN ? nN[ON].call(NN, eN) : nN[ON].call(NN);
      return tN ? eN : void 0
    }

    function VN(NN, nN, eN) {
      return "symbol" === typeof nN && (nN = nN.description ? "[".concat(nN.description, "]") : ""), Object.defineProperty(NN, "name", {
        configurable: !0,
        value: eN ? "".concat(eN, " ", nN) : nN
      })
    }
    Object.create;
    Object.create;

    function uN(NN, nN, eN, tN) {
      if ("a" === eN && !tN) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof nN ? NN !== nN || !tN : !nN.has(NN)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === eN ? tN : "a" === eN ? tN.call(NN) : tN ? tN.value : nN.get(NN)
    }

    function KN(NN, nN, eN, tN, ON) {
      if ("m" === tN) throw new TypeError("Private method is not writable");
      if ("a" === tN && !ON) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof nN ? NN !== nN || !ON : !nN.has(NN)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === tN ? ON.call(NN, eN) : ON ? ON.value = eN : nN.set(NN, eN), eN
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);