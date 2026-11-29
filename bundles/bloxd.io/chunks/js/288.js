export const id = 288;
export const ids = [288];
export const modules = {
  42111: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX,
      e: () => NX,
      f: () => LX,
      i: () => iX
    });
    var fX = CX(41907),
      aX = CX(40278),
      nX = CX(42042),
      AX = CX(41946);
    class oX {
      get mp() {
        return this._isDisposed
      }
      constructor(XX, RX, CX) {
        let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          nX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          oX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          iX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          LX = arguments.length > 7 ? arguments[7] : void 0,
          cX = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, AX.b)(), XX && XX.Bx ? this._engine = XX.Bx().gG() : this._engine = XX, this._updatable = CX, this._instanced = oX, this._divisor = LX || 1, this._label = cX, RX instanceof fX.b ? (this._data = null, this._buffer = RX) : (this._data = RX, this._buffer = null), this.byteStride = iX ? aX : aX * Float32Array.BYTES_PER_ELEMENT, nX || this.create()
      }
      createVertexBuffer(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          AX = arguments.length > 6 ? arguments[6] : void 0;
        const oX = nX ? RX : RX * Float32Array.BYTES_PER_ELEMENT,
          LX = fX ? nX ? fX : fX * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new iX(this._engine, this, XX, this._updatable, !0, LX, void 0 === aX ? this._instanced : aX, oX, CX, void 0, void 0, !0, this._divisor || AX)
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
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !XX && this._buffer || (XX = XX || this._data, XX && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, XX), this._data = XX) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(XX, this._label), this._data = XX) : this._buffer = this._engine.createVertexBuffer(XX, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.dh > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.dh, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.dh, void 0, this._label));
          aX.e.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(XX) {
        this.create(XX)
      }
      updateDirectly(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, XX, fX ? RX : RX * Float32Array.BYTES_PER_ELEMENT, CX ? CX * this.byteStride : void 0), this._data = 0 === RX && void 0 === CX ? XX : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class iX {
      get mp() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(XX) {
        const RX = 0 != XX;
        this._instanceDivisor = XX, RX !== this._instanced && (this._instanced = RX, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const XX = this.getData();
        return XX ? Array.isArray(XX) ? XX.length / (this.byteStride / 4) - this.byteOffset / 4 : (XX.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(XX, RX, CX, fX, aX, AX, dX, hX, PX, GX) {
        let NX, eX = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          bX = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          QX = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          TX = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = XX, "object" === typeof fX && null !== fX ? (NX = fX.updatable ?? !1, aX = fX.postponeInternalCreation, AX = fX.stride, dX = fX.instanced, hX = fX.offset, PX = fX.size, GX = fX.type, eX = fX.normalized ?? !1, bX = fX.useBytes ?? !1, QX = fX.divisor ?? 1, TX = fX.takeBufferOwnership ?? !1, this._label = fX.label) : NX = !!fX, RX instanceof oX ? (this._buffer = RX, this._ownsBuffer = TX) : (this._buffer = new oX(XX, RX, NX, AX, aX, dX, bX, QX, this._label), this._ownsBuffer = !0), this.uniqueId = iX._Counter++, this._kind = CX, void 0 === GX) {
          const XX = this.getData();
          this.type = XX ? cX(XX) : iX.FLOAT
        } else this.type = GX;
        const uX = (0, nX.q)(this.type);
        bX ? (this._size = PX || (AX ? AX / uX : LX(CX)), this.byteStride = AX || this._buffer.byteStride || this._size * uX, this.byteOffset = hX || 0) : (this._size = PX || AX || LX(CX), this.byteStride = AX ? AX * uX : this._buffer.byteStride || this._size * uX, this.byteOffset = (hX || 0) * uX), this.normalized = eX, this._instanced = void 0 !== dX && dX, this._instanceDivisor = dX ? QX : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(XX) {
        switch (XX) {
          case iX.BYTE:
            return 0;
          case iX.UNSIGNED_BYTE:
            return 1;
          case iX.SHORT:
            return 2;
          case iX.UNSIGNED_SHORT:
            return 3;
          case iX.INT:
            return 4;
          case iX.UNSIGNED_INT:
            return 5;
          case iX.FLOAT:
            return 6;
          case iX.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${XX}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (iX._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(XX, RX) {
        const CX = this.getData();
        return CX ? (0, nX.m)(CX, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, XX, RX) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, nX.q)(this.type)
      }
      WCX() {
        return this.byteOffset / (0, nX.q)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, nX.q)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(XX) {
        this._buffer.create(XX), this._alignBuffer()
      }
      update(XX) {
        this._buffer.update(XX), this._alignBuffer()
      }
      updateDirectly(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(XX, RX, void 0, CX), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(XX, RX) {
        (0, nX.h)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, XX, this.normalized, ((XX, CX) => {
          for (let fX = 0; fX < this._size; fX++) RX(XX[fX], CX + fX)
        }))
      }
      _alignBuffer() {}
    }

    function LX(XX) {
      switch (XX) {
        case iX.UVKind:
        case iX.UV2Kind:
        case iX.UV3Kind:
        case iX.UV4Kind:
        case iX.UV5Kind:
        case iX.UV6Kind:
          return 2;
        case iX.NormalKind:
        case iX.PositionKind:
          return 3;
        case iX.ColorKind:
        case iX.ColorInstanceKind:
        case iX.MatricesIndicesKind:
        case iX.MatricesIndicesExtraKind:
        case iX.MatricesWeightsKind:
        case iX.MatricesWeightsExtraKind:
        case iX.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + XX + "'")
      }
    }

    function cX(XX) {
      return XX instanceof Int8Array ? iX.BYTE : XX instanceof Uint8Array ? iX.UNSIGNED_BYTE : XX instanceof Int16Array ? iX.SHORT : XX instanceof Uint16Array ? iX.UNSIGNED_SHORT : XX instanceof Int32Array ? iX.INT : XX instanceof Uint32Array ? iX.UNSIGNED_INT : iX.FLOAT
    }

    function dX(XX) {
      return (0, nX.q)(XX)
    }

    function hX(XX, RX, CX, fX, aX, AX, oX, iX) {
      (0, nX.h)(XX, RX, CX, fX, aX, AX, oX, ((XX, RX) => {
        for (let CX = 0; CX < fX; CX++) iX(XX[CX], RX + CX)
      }))
    }

    function PX(XX, RX, CX, fX, aX, AX, oX, iX) {
      return (0, nX.m)(XX, RX, CX, fX, aX, AX, oX, iX)
    }
    iX._Counter = 0, iX.BYTE = 5120, iX.UNSIGNED_BYTE = 5121, iX.SHORT = 5122, iX.UNSIGNED_SHORT = 5123, iX.INT = 5124, iX.UNSIGNED_INT = 5125, iX.FLOAT = 5126, iX.HALF_FLOAT = 5131, iX.PositionKind = "position", iX.NormalKind = "normal", iX.TangentKind = "tangent", iX.UVKind = "uv", iX.UV2Kind = "uv2", iX.UV3Kind = "uv3", iX.UV4Kind = "uv4", iX.UV5Kind = "uv5", iX.UV6Kind = "uv6", iX.ColorKind = "color", iX.ColorInstanceKind = "instanceColor", iX.MatricesIndicesKind = "matricesIndices", iX.MatricesWeightsKind = "matricesWeights", iX.MatricesIndicesExtraKind = "matricesIndicesExtra", iX.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let GX = !1;

    function NX() {
      GX || (GX = !0, iX.DeduceStride = LX, iX.GetDataType = cX, iX.GetTypeByteLength = dX, iX.ForEach = hX, iX.GetFloatData = PX)
    }
  },
  41907: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    class fX {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.dh = 0, this.is32Bits = !1, this.uniqueId = fX._Counter++
      }
    }
    fX._Counter = 0
  },
  42108: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(38547),
      aX = CX(42111);
    class nX {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || RX && !this.pickedMesh.isVerticesDataPresent(aX.i.NormalKind)) return null;
        let CX, nX = this.pickedMesh.laX();
        0 === nX?.length && (nX = null);
        const AX = fX.m.tG[0],
          oX = fX.m.tG[1],
          iX = fX.m.tG[2];
        if (RX) {
          const XX = this.pickedMesh.getVerticesData(aX.i.NormalKind);
          let RX = nX ? fX.r.FromArrayToRef(XX, 3 * nX[3 * this.faceId], AX) : AX.LXX(XX[3 * this.faceId * 3], XX[3 * this.faceId * 3 + 1], XX[3 * this.faceId * 3 + 2]),
            LX = nX ? fX.r.FromArrayToRef(XX, 3 * nX[3 * this.faceId + 1], oX) : oX.LXX(XX[3 * (3 * this.faceId + 1)], XX[3 * (3 * this.faceId + 1) + 1], XX[3 * (3 * this.faceId + 1) + 2]),
            cX = nX ? fX.r.FromArrayToRef(XX, 3 * nX[3 * this.faceId + 2], iX) : iX.LXX(XX[3 * (3 * this.faceId + 2)], XX[3 * (3 * this.faceId + 2) + 1], XX[3 * (3 * this.faceId + 2) + 2]);
          RX = RX.scale(this.bu), LX = LX.scale(this.bv), cX = cX.scale(1 - this.bu - this.bv), CX = new fX.r(RX.x + LX.x + cX.x, RX.y + LX.y + cX.y, RX.z + LX.z + cX.z)
        } else {
          const XX = this.pickedMesh.getVerticesData(aX.i.PositionKind),
            RX = nX ? fX.r.FromArrayToRef(XX, 3 * nX[3 * this.faceId], AX) : AX.LXX(XX[3 * this.faceId * 3], XX[3 * this.faceId * 3 + 1], XX[3 * this.faceId * 3 + 2]),
            LX = nX ? fX.r.FromArrayToRef(XX, 3 * nX[3 * this.faceId + 1], oX) : oX.LXX(XX[3 * (3 * this.faceId + 1)], XX[3 * (3 * this.faceId + 1) + 1], XX[3 * (3 * this.faceId + 1) + 2]),
            cX = nX ? fX.r.FromArrayToRef(XX, 3 * nX[3 * this.faceId + 2], iX) : iX.LXX(XX[3 * (3 * this.faceId + 2)], XX[3 * (3 * this.faceId + 2) + 1], XX[3 * (3 * this.faceId + 2) + 2]),
            dX = RX.subtract(LX),
            hX = cX.subtract(LX);
          CX = fX.r.Cross(dX, hX)
        }
        const LX = (XX, RX) => {
          if (-1 !== this.thinInstanceIndex) {
            const CX = XX._thinInstanceDataStorage.matrixData,
              aX = this.thinInstanceIndex << 4;
            if (CX && CX.length > aX) {
              const XX = fX.m.Matrix[0];
              fX.b.FromArrayToRef(CX, aX, XX), fX.r.TransformNormalToRef(RX, XX, RX)
            }
          }
          let CX = XX.getWorldMatrix();
          XX.nonUniformScaling && (fX.m.Matrix[0].YV(CX), CX = fX.m.Matrix[0], CX.setTranslationFromFloats(0, 0, 0), CX.invert(), CX.transposeToRef(fX.m.Matrix[1]), CX = fX.m.Matrix[1]), fX.r.TransformNormalToRef(RX, CX, RX)
        };
        if (XX && LX(this.pickedMesh, CX), this.ray) {
          const RX = fX.m.tG[0].YV(CX);
          XX || LX(this.pickedMesh, RX), fX.r.Dot(RX, this.ray.direction) > 0 && CX.negateInPlace()
        }
        return CX.normalize(), CX
      }
      getTextureCoordinates() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aX.i.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(XX)) return null;
        const RX = this.pickedMesh.laX();
        if (!RX) return null;
        const CX = this.pickedMesh.getVerticesData(XX);
        if (!CX) return null;
        let nX = fX.n.FromArray(CX, 2 * RX[3 * this.faceId]),
          AX = fX.n.FromArray(CX, 2 * RX[3 * this.faceId + 1]),
          oX = fX.n.FromArray(CX, 2 * RX[3 * this.faceId + 2]);
        return nX = nX.scale(this.bu), AX = AX.scale(this.bv), oX = oX.scale(1 - this.bu - this.bv), new fX.n(nX.x + AX.x + oX.x, nX.y + AX.y + oX.y)
      }
    }
  },
  41946: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX
    });
    var fX = CX(41818);
    let aX = !1;

    function nX() {
      aX || (aX = !0, fX.ThinEngine.prototype.updateDynamicIndexBuffer = function(XX, RX) {
        let CX;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(XX), CX = XX.is32Bits ? RX instanceof Uint32Array ? RX : new Uint32Array(RX) : RX instanceof Uint16Array ? RX : new Uint16Array(RX), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, CX, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, fX.ThinEngine.prototype.updateDynamicVertexBuffer = function(XX, RX, CX, fX) {
        this.bindArrayBuffer(XX), void 0 === CX && (CX = 0);
        const aX = RX.byteLength || RX.length;
        void 0 === fX || fX >= aX && 0 === CX ? RX instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, CX, new Float32Array(RX)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, CX, RX) : RX instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, CX, new Float32Array(RX).subarray(0, fX / 4)) : (RX = ArrayBuffer.isView(RX) ? new Uint8Array(RX.buffer, RX.byteOffset, fX) : new Uint8Array(RX, 0, fX), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, CX, RX)), this._resetVertexBufferBinding()
      })
    }
  },
  41919: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    class fX {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RX = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = RX, !XX && (XX = RX.createTexture(), !XX)) throw new Error("Unable to create webGL texture");
        this.set(XX)
      }
      setUsage() {}
      set(XX) {
        this._webGLTexture = XX
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(XX) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(XX)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const XX of this._MSAARenderBuffers) this._context.deleteRenderbuffer(XX);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[XX] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  41880: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => QX
    });
    var fX = CX(38580),
      aX = CX(41821),
      nX = CX(38574),
      AX = CX(40278),
      oX = CX(38570),
      iX = CX(41882);
    class LX {
      constructor() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, XX && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(XX) {
        this._zOffset !== XX && (this._zOffset = XX, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(XX) {
        this._zOffsetUnits !== XX && (this._zOffsetUnits = XX, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(XX) {
        this._cullFace !== XX && (this._cullFace = XX, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(XX) {
        this._cull !== XX && (this._cull = XX, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(XX) {
        this._depthFunc !== XX && (this._depthFunc = XX, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(XX) {
        this._depthMask !== XX && (this._depthMask = XX, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(XX) {
        this._depthTest !== XX && (this._depthTest = XX, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(XX) {
        this._frontFace !== XX && (this._frontFace = XX, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(XX) {
        this.isDirty && (this._isCullDirty && (this.cull ? XX.enable(XX.CULL_FACE) : XX.disable(XX.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (XX.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (XX.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? XX.enable(XX.DEPTH_TEST) : XX.disable(XX.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (XX.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (XX.enable(XX.POLYGON_OFFSET_FILL), XX.polygonOffset(this.zOffset, this.zOffsetUnits)) : XX.disable(XX.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (XX.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class cX {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(XX) {
        this._func !== XX && (this._func = XX, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(XX) {
        this._backFunc !== XX && (this._backFunc = XX, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(XX) {
        this._funcRef !== XX && (this._funcRef = XX, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(XX) {
        this._funcMask !== XX && (this._funcMask = XX, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(XX) {
        this._opStencilFail !== XX && (this._opStencilFail = XX, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(XX) {
        this._opDepthFail !== XX && (this._opDepthFail = XX, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(XX) {
        this._opStencilDepthPass !== XX && (this._opStencilDepthPass = XX, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(XX) {
        this._backOpStencilFail !== XX && (this._backOpStencilFail = XX, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(XX) {
        this._backOpDepthFail !== XX && (this._backOpDepthFail = XX, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(XX) {
        this._backOpStencilDepthPass !== XX && (this._backOpStencilDepthPass = XX, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(XX) {
        this._mask !== XX && (this._mask = XX, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(XX) {
        this._enabled !== XX && (this._enabled = XX, this._isStencilTestDirty = !0)
      }
      constructor() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, XX && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(XX) {
        if (!XX) return;
        const RX = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = RX ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = RX ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = RX ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = RX ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = RX ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = RX ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = RX ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = RX ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = RX ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = RX ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = RX ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = RX ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? XX.enable(XX.STENCIL_TEST) : XX.disable(XX.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (XX.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (XX.stencilFuncSeparate(XX.FRONT, this.func, this.funcRef, this.funcMask), XX.stencilFuncSeparate(XX.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (XX.stencilOpSeparate(XX.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), XX.stencilOpSeparate(XX.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class dX {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = dX.ALWAYS, this.opStencilFail = dX.KEEP, this.opDepthFail = dX.KEEP, this.opStencilDepthPass = dX.REPLACE, this.backFunc = dX.ALWAYS, this.backOpStencilFail = dX.KEEP, this.backOpDepthFail = dX.KEEP, this.backOpStencilDepthPass = dX.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(XX) {
        this.func = XX
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(XX) {
        this.backFunc = XX
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(XX) {
        this.funcRef = XX
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(XX) {
        this.funcMask = XX
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(XX) {
        this.opStencilFail = XX
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(XX) {
        this.opDepthFail = XX
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(XX) {
        this.opStencilDepthPass = XX
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(XX) {
        this.backOpStencilFail = XX
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(XX) {
        this.backOpDepthFail = XX
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(XX) {
        this.backOpStencilDepthPass = XX
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(XX) {
        this.mask = XX
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(XX) {
        this.enabled = XX
      }
    }
    dX.ALWAYS = 519, dX.KEEP = 7680, dX.REPLACE = 7681;
    var hX = CX(41887),
      PX = CX(41861),
      GX = CX(41806),
      NX = CX(41840),
      eX = CX(41854);

    function bX(XX, RX) {
      if (RX) {
        const {
          requestAnimationFrame: CX
        } = RX;
        if ("function" === typeof CX) return CX(XX)
      }
      if ((0, NX.j)()) {
        const {
          requestAnimationFrame: CX
        } = RX || window;
        if ("function" === typeof CX) return CX(XX)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(XX);
      return setTimeout(XX, 16)
    }
    class QX {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(XX) {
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
      get bfX() {
        return this._useReverseDepthBuffer
      }
      set bfX(XX) {
        XX !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = XX, this._depthCullingState.depthFunc = XX ? 518 : 515)
      }
      setColorWrite(XX) {
        XX !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = XX)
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
      _getGlobalDefines(XX) {
        if (XX) return this.isNDCHalfZRange ? XX.IS_NDC_HALF_ZRANGE = "" : delete XX.IS_NDC_HALF_ZRANGE, this.bfX ? XX.USE_REVERSE_DEPTHBUFFER = "" : delete XX.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? XX.USE_EXACT_SRGB_CONVERSIONS = "" : delete XX.USE_EXACT_SRGB_CONVERSIONS);
        {
          let XX = "";
          return this.isNDCHalfZRange && (XX += "#define IS_NDC_HALF_ZRANGE"), this.bfX && (XX && (XX += "\n"), XX += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (XX && (XX += "\n"), XX += "#define USE_EXACT_SRGB_CONVERSIONS"), XX
        }
      }
      _rebuildInternalTextures() {
        const XX = this._internalTexturesCache.slice();
        for (const RX of XX) RX._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const XX = this._renderTargetWrapperCache.slice();
        for (const RX of XX) RX.textures?.some((XX => 15 === XX.source)) || RX._rebuild()
      }
      _rebuildEffects() {
        for (const XX in this._compiledEffects) {
          const RX = this._compiledEffects[XX];
          RX._pipelineContext = null, RX._prepareEffect()
        }
        aX.c.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        AX.e.Warn(this.name + " context successfully restored."), this.OG.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(XX) {
        setTimeout((() => {
          this._clearEmptyResources();
          const RX = this._depthCullingState.depthTest,
            CX = this._depthCullingState.depthFunc,
            fX = this._depthCullingState.depthMask,
            aX = this._stencilState.stencilTest;
          XX(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = RX, this._depthCullingState.depthFunc = CX, this._depthCullingState.depthMask = fX, this._stencilState.stencilTest = aX, this._flagContextRestored()
        }), 0)
      }
      get mp() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(XX) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(XX) {}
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
          const XX = new Uint8Array(4),
            RX = [XX, XX, XX, XX, XX, XX];
          this._emptyCubeTexture = this.createRawCubeTexture(RX, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(XX) {
        this._framebufferDimensionsObject = XX
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(XX) {
        if (!XX) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const RX = this._activeRenderLoops.indexOf(XX);
        RX >= 0 && (this._activeRenderLoops.splice(RX, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: XX
            } = this.customAnimationFrameRequester;
            XX && XX(this.customAnimationFrameRequester.rG), delete this.customAnimationFrameRequester.rG
          }
        } else if (0 !== this._frameHandler) {
          const XX = this._frameHandler;
          if (this._frameHandler = 0, (0, NX.j)()) {
            const {
              cancelAnimationFrame: RX
            } = this.getHostWindow() || window;
            if ("function" === typeof RX) return RX(XX)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(XX);
          return clearTimeout(XX)
        }
      }
      bJ() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      Kd() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(XX) {
        this._maxFPS = XX, void 0 !== XX && (this._minFrameTime = XX <= 0 ? Number.MAX_VALUE : 1e3 / XX)
      }
      _isOverFrameTime(XX) {
        if (!XX || void 0 === this._maxFPS) return !1;
        const RX = XX - this._lastFrameTime;
        return this._lastFrameTime = XX, this._renderAccumulator += RX, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(XX) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(XX)) {
          let XX = !0;
          (this.mp || !this.renderEvenInBackground && this._windowIsBackground) && (XX = !1), XX && (this.bJ(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.Kd())
        }
      }
      _renderLoop(XX) {
        this._processFrame(XX), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let XX = 0; XX < this._activeRenderLoops.length; XX++) {
          (0, this._activeRenderLoops[XX])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(XX, RX) {
        return bX(XX, RX)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.rG = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.rG) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(XX) {
        -1 === this._activeRenderLoops.indexOf(XX) && (this._activeRenderLoops.push(XX), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(XX) {
        this._depthCullingState.depthTest = XX
      }
      setZOffset(XX) {
        this._depthCullingState.zOffset = this.bfX ? -XX : XX
      }
      getZOffset() {
        const XX = this._depthCullingState.zOffset;
        return this.bfX ? -XX : XX
      }
      setZOffsetUnits(XX) {
        this._depthCullingState.zOffsetUnits = this.bfX ? -XX : XX
      }
      getZOffsetUnits() {
        const XX = this._depthCullingState.zOffsetUnits;
        return this.bfX ? -XX : XX
      }
      getHostWindow() {
        return (0, NX.j)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(XX) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const XX of this.scenes) XX._rebuildTextures();
        for (const XX of this._virtualScenes) XX._rebuildTextures()
      }
      _releaseRenderTargetWrapper(XX) {
        const RX = this._renderTargetWrapperCache.indexOf(XX); - 1 !== RX && this._renderTargetWrapperCache.splice(RX, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(XX, RX, CX) {
        const fX = RX || this.getRenderWidth(),
          aX = CX || this.getRenderHeight(),
          nX = XX.x || 0,
          AX = XX.y || 0;
        this._cachedViewport = XX, this._viewport(nX * fX, AX * aX, fX * XX.width, aX * XX.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(XX) {
        return new Path2D(XX)
      }
      get description() {
        let XX = this.name + this.version;
        return this._caps.parallelShaderCompile && (XX += " - Parallel shader compilation"), XX
      }
      _createTextureBase(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          oX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          iX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          LX = arguments.length > 7 ? arguments[7] : void 0,
          cX = arguments.length > 8 ? arguments[8] : void 0,
          dX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          hX = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          PX = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          NX = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          eX = arguments.length > 13 ? arguments[13] : void 0,
          bX = arguments.length > 14 ? arguments[14] : void 0,
          TX = arguments.length > 15 ? arguments[15] : void 0;
        const uX = "data:" === (XX = XX || "").substring(0, 5),
          jX = "blob:" === XX.substring(0, 5),
          SX = uX && -1 !== XX.indexOf(";base64,"),
          zX = hX || new GX.b(this, 1);
        zX !== hX && (zX.label = XX.substring(0, 60));
        const WX = XX;
        !this._transformTextureUrl || SX || hX || dX || (XX = this._transformTextureUrl(XX)), WX !== XX && (zX._originalUrl = WX);
        const ZX = XX.lastIndexOf(".");
        let JX = NX || (ZX > -1 ? XX.substring(ZX).toLowerCase() : "");
        JX.indexOf("?") > -1 && (JX = JX.split("?")[0]);
        const pX = QX.GetCompatibleTextureLoader(JX, eX);
        fX && fX.addPendingData(zX), zX.url = XX, zX.generateMipMaps = !RX, zX.samplingMode = aX, zX.invertY = CX, zX._useSRGBBuffer = this._getUseSRGBBuffer(!!TX, RX), this._doNotHandleContextLost || (zX._buffer = dX);
        let BX = null;
        oX && !hX && (BX = zX.onLoadedObservable.add(oX)), hX || this._internalTexturesCache.push(zX);
        const VX = (CX, hX) => {
          fX && fX.removePendingData(zX), XX === WX ? (BX && zX.onLoadedObservable.remove(BX), nX.b.UseFallbackTexture && XX !== nX.b.FallbackTexture && this._createTextureBase(nX.b.FallbackTexture, RX, zX.invertY, fX, aX, null, iX, LX, cX, dX, zX), CX = (CX || "Unknown error") + (nX.b.UseFallbackTexture ? " - Fallback texture was used" : ""), zX.onErrorObservable.notifyObservers({
            message: CX,
            exception: hX
          }), iX && iX(CX, hX)) : (AX.e.Warn(`Failed to load ${XX}, falling back to ${WX}`), this._createTextureBase(WX, RX, zX.invertY, fX, aX, oX, iX, LX, cX, dX, zX, PX, NX, eX, bX, TX))
        };
        if (pX) {
          const RX = async XX => {
            (await pX).loadData(XX, zX, ((XX, RX, CX, nX, AX, oX) => {
              oX ? VX("TextureLoader failed to load data") : LX(zX, JX, fX, {
                width: XX,
                height: RX
              }, zX.invertY, !CX, nX, (() => (AX(), !1)), aX)
            }), bX)
          };
          if (dX) {
            const XX = async XX => {
              try {
                await RX(XX)
              } catch (CX) {
                VX("Failed to parse texture data", CX)
              }
            };
            dX instanceof ArrayBuffer ? XX(new Uint8Array(dX)) : ArrayBuffer.isView(dX) ? XX(dX) : iX && iX("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(XX, (async XX => {
            try {
              await RX(new Uint8Array(XX))
            } catch (CX) {
              VX("Failed to parse texture data", CX)
            }
          }), void 0, fX ? fX.offlineProvider : void 0, !0, ((XX, RX) => {
            VX("Unable to load " + (XX && XX.responseURL, RX))
          }))
        } else {
          const CX = XX => {
            jX && !this._doNotHandleContextLost && (zX._buffer = XX), LX(zX, JX, fX, XX, zX.invertY, RX, !1, cX, aX)
          };
          !uX || SX ? dX && ("string" === typeof dX.decoding || dX.close) ? CX(dX) : QX._FileToolsLoadImage(XX || "", CX, VX, fX ? fX.offlineProvider : null, eX, zX.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof dX || dX instanceof ArrayBuffer || ArrayBuffer.isView(dX) || dX instanceof Blob ? QX._FileToolsLoadImage(dX, CX, VX, fX ? fX.offlineProvider : null, eX, zX.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : dX && CX(dX)
        }
        return zX
      }
      _rebuildBuffers() {
        for (const XX of this._uniformBuffers) XX._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, NX.g)() ? document : null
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
        for (const XX in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, XX) && (this._boundTexturesCache[XX] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(XX) {
        this._name = XX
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
      setHardwareScalingLevel(XX) {
        this._hardwareScalingLevel = XX, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(XX) {
        this._doNotHandleContextLost = XX
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(XX, RX, CX) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new LX, this._stencilStateComposer = new cX, this._stencilState = new dX, this._alphaState = new hX.b(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new fX.d, this.onCanvasFocusObservable = new fX.d, this.onNewSceneAddedObservable = new fX.d, this.onResizeObservable = new fX.d, this.onCanvasPointerOutObservable = new fX.d, this.onEffectErrorObservable = new fX.d, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new fX.d, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = XX => this._renderLoop(XX), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new fX.d, this.onAfterShaderCompilationObservable = new fX.d, this.onBeginFrameObservable = new fX.d, this.onEndFrameObservable = new fX.d, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new fX.d, this.OG = new fX.d, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.vx = new fX.d, this.onReleaseEffectsObservable = new fX.d, nX.b.Instances.push(this), this.startTime = iX.d.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, oX.b.SetMatrixPrecision(!!RX.useLargeWorldRendering || !!RX.useHighPrecisionMatrix), (0, NX.h)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), RX.antialias = XX ?? RX.antialias, RX.deterministicLockstep = RX.deterministicLockstep ?? !1, RX.lockstepMaxSteps = RX.lockstepMaxSteps ?? 4, RX.timeStep = RX.timeStep ?? 1 / 60, RX.stencil = RX.stencil ?? !0, this._audioContext = RX.audioEngineOptions?.audioContext ?? null, this._audioDestination = RX.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = RX.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!RX.doNotHandleContextLost, this._isStencilEnable = !!RX.stencil, this.useExactSrgbConversions = RX.useExactSrgbConversions ?? !1, this.canvasTabIndex = RX.canvasTabIndex ?? this.canvasTabIndex;
        const aX = (0, NX.j)() && window.devicePixelRatio || 1,
          AX = RX.limitDeviceRatio || aX;
        CX = CX || RX.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = CX, this._hardwareScalingLevel = CX ? 1 / Math.min(AX, aX) : 1, this._lastDevicePixelRatio = aX, this._creationOptions = RX
      }
      resize() {
        let XX, RX, CX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const XX = (0, NX.j)() && window.devicePixelRatio || 1,
            RX = this._lastDevicePixelRatio / XX;
          this._lastDevicePixelRatio = XX, this._hardwareScalingLevel *= RX
        }
        if ((0, NX.j)() && (0, NX.g)())
          if (this._renderingCanvas) {
            const CX = this._renderingCanvas.getBoundingClientRect?.();
            XX = this._renderingCanvas.clientWidth || CX?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, RX = this._renderingCanvas.clientHeight || CX?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else XX = window.innerWidth, RX = window.innerHeight;
        else XX = this._renderingCanvas ? this._renderingCanvas.width : 100, RX = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(XX / this._hardwareScalingLevel, RX / this._hardwareScalingLevel, CX)
      }
      setSize(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (XX |= 0, RX |= 0, !CX && this._renderingCanvas.width === XX && this._renderingCanvas.height === RX) return !1;
        if (this._renderingCanvas.width = XX, this._renderingCanvas.height = RX, this.scenes) {
          for (let XX = 0; XX < this.scenes.length; XX++) {
            const RX = this.scenes[XX];
            for (let XX = 0; XX < RX.cameras.length; XX++) {
              RX.cameras[XX]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX, dX) {
        throw (0, PX.j)("engine.rawTexture")
      }
      createRawCubeTexture(XX, RX, CX, fX, aX, nX, AX, oX) {
        throw (0, PX.j)("engine.rawTexture")
      }
      createRawTexture3D(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX) {
        throw (0, PX.j)("engine.rawTexture")
      }
      createRawTexture2DArray(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX, dX) {
        throw (0, PX.j)("engine.rawTexture")
      }
      _sharedInit(XX) {
        this._renderingCanvas = XX
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const XX = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== XX.indexOf("Mobile") || -1 !== XX.indexOf("Mac") && (0, NX.g)() && "ontouchend" in document
        }, this._checkForMobile(), (0, NX.j)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(XX) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(XX, !1)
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
      _createImageBitmapFromSource(XX, RX) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(XX, RX) {
        return createImageBitmap(XX, RX)
      }
      resizeImageBitmap(XX, RX, CX) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(XX) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(XX, RX) {
        if ("undefined" === typeof document) return new OffscreenCanvas(XX, RX);
        const CX = document.createElement("canvas");
        return CX.width = XX, CX.height = RX, CX
      }
      createCanvas(XX, RX) {
        return QX._CreateCanvas(XX, RX)
      }
      static _FileToolsLoadImage(XX, RX, CX, fX, aX, nX, AX) {
        if (!eX.c.loadImage) throw (0, PX.j)("FileTools");
        return eX.c.loadImage(XX, RX, CX, fX, aX, nX, AX)
      }
      _loadFile(XX, RX, CX, fX, aX, nX) {
        const AX = (0, eX.g)(XX, RX, CX, fX, aX, nX);
        return this._activeRequests.push(AX), AX.onCompleteObservable.add((() => {
          const XX = this._activeRequests.indexOf(AX); - 1 !== XX && this._activeRequests.splice(XX, 1)
        })), AX
      }
      static _FileToolsLoadFile(XX, RX, CX, fX, aX, nX) {
        if (eX.c.loadFile) return eX.c.loadFile(XX, RX, CX, fX, aX, nX);
        throw (0, PX.j)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), aX.c.ResetCache();
        for (const RX of this._activeRequests) RX.abort();
        this._boundRenderFunction = null, this.vx.notifyObservers(this), this.vx.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, NX.j)() && window.removeEventListener("resize", this._checkForMobile);
        const XX = nX.b.Instances.indexOf(this);
        XX >= 0 && nX.b.Instances.splice(XX, 1), nX.b.Instances.length || (nX.b.OnEnginesDisposedObservable.notifyObservers(this), nX.b.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(XX) {
        throw (0, PX.j)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(XX, RX) {
        for (let CX = 0; CX < nX.b.Instances.length; CX++) {
          const fX = nX.b.Instances[CX];
          for (let CX = 0; CX < fX.scenes.length; CX++) fX.scenes[CX].markAllMaterialsAsDirty(XX, RX)
        }
      }
      static GetCompatibleTextureLoader(XX, RX) {
        return null
      }
    }
    QX._RenderPassIdCounter = 0, QX._RescalePostProcessFactory = null, QX.CollisionsEpsilon = .001, QX.QueueNewFrame = bX
  },
  41826: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    class fX {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.ShadersRepository : fX.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.ShadersStore : fX.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.IncludesShadersStore : fX.IncludesShadersStoreWGSL
      }
    }
    fX.ShadersRepository = "src/Shaders/", fX.ShadersStore = {}, fX.IncludesShadersStore = {}, fX.ShadersRepositoryWGSL = "src/ShadersWGSL/", fX.ShadersStoreWGSL = {}, fX.IncludesShadersStoreWGSL = {}
  },
  41847: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => hX,
      g: () => TX,
      j: () => GX,
      m: () => PX,
      p: () => NX,
      r: () => QX,
      s: () => dX,
      u: () => LX,
      v: () => cX,
      z: () => iX,
      C: () => oX
    });
    class fX {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(XX) {
        XX && this.program && XX(this.program)
      }
      setEngine(XX) {
        this.engine = XX
      }
      _fillEffectInformation(XX, RX, CX, fX, aX, nX, AX, oX) {
        const iX = this.engine;
        if (iX.supportsUniformBuffers)
          for (const cX in RX) XX.bindUniformBlock(cX, RX[cX]);
        let LX;
        for (this.engine.getUniforms(this, CX).forEach(((XX, RX) => {
            fX[CX[RX]] = XX
          })), this._uniforms = fX, LX = 0; LX < aX.length; LX++) {
          null == XX.getUniform(aX[LX]) && (aX.splice(LX, 1), LX--)
        }
        aX.forEach(((XX, RX) => {
          nX[XX] = RX
        }));
        for (const cX of iX.getAttributes(this, AX)) oX.push(cX)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(XX, RX) {
        const CX = this._valueCache[XX],
          fX = RX.updateFlag;
        if (void 0 !== CX && CX === fX) return !1;
        const aX = RX.CaX();
        let nX = this._matrixValueCache[XX];
        if (void 0 !== CX && null !== CX && void 0 !== nX) {
          let RX = !0;
          for (let XX = 15; XX >= 0; XX--)
            if (nX[XX] !== aX[XX]) {
              RX = !1;
              break
            } if (RX) return this._valueCache[XX] = fX, !1
        }
        return void 0 === nX && (nX = this._matrixValueCache[XX] = new Float32Array(16)), nX.set(aX), this._valueCache[XX] = fX, !0
      }
      _cacheFloat2(XX, RX, CX) {
        let fX = this._valueCache[XX];
        if (!fX || 2 !== fX.length) return fX = [RX, CX], this._valueCache[XX] = fX, !0;
        let aX = !1;
        return fX[0] !== RX && (fX[0] = RX, aX = !0), fX[1] !== CX && (fX[1] = CX, aX = !0), aX
      }
      _cacheFloat3(XX, RX, CX, fX) {
        let aX = this._valueCache[XX];
        if (!aX || 3 !== aX.length) return aX = [RX, CX, fX], this._valueCache[XX] = aX, !0;
        let nX = !1;
        return aX[0] !== RX && (aX[0] = RX, nX = !0), aX[1] !== CX && (aX[1] = CX, nX = !0), aX[2] !== fX && (aX[2] = fX, nX = !0), nX
      }
      _cacheFloat4(XX, RX, CX, fX, aX) {
        let nX = this._valueCache[XX];
        if (!nX || 4 !== nX.length) return nX = [RX, CX, fX, aX], this._valueCache[XX] = nX, !0;
        let AX = !1;
        return nX[0] !== RX && (nX[0] = RX, AX = !0), nX[1] !== CX && (nX[1] = CX, AX = !0), nX[2] !== fX && (nX[2] = fX, AX = !0), nX[3] !== aX && (nX[3] = aX, AX = !0), AX
      }
      setInt(XX, RX) {
        const CX = this._valueCache[XX];
        void 0 !== CX && CX === RX || this.engine.setInt(this._uniforms[XX], RX) && (this._valueCache[XX] = RX)
      }
      setInt2(XX, RX, CX) {
        this._cacheFloat2(XX, RX, CX) && (this.engine.setInt2(this._uniforms[XX], RX, CX) || (this._valueCache[XX] = null))
      }
      setInt3(XX, RX, CX, fX) {
        this._cacheFloat3(XX, RX, CX, fX) && (this.engine.setInt3(this._uniforms[XX], RX, CX, fX) || (this._valueCache[XX] = null))
      }
      setInt4(XX, RX, CX, fX, aX) {
        this._cacheFloat4(XX, RX, CX, fX, aX) && (this.engine.setInt4(this._uniforms[XX], RX, CX, fX, aX) || (this._valueCache[XX] = null))
      }
      setIntArray(XX, RX) {
        this._valueCache[XX] = null, this.engine.setIntArray(this._uniforms[XX], RX)
      }
      setIntArray2(XX, RX) {
        this._valueCache[XX] = null, this.engine.setIntArray2(this._uniforms[XX], RX)
      }
      setIntArray3(XX, RX) {
        this._valueCache[XX] = null, this.engine.setIntArray3(this._uniforms[XX], RX)
      }
      setIntArray4(XX, RX) {
        this._valueCache[XX] = null, this.engine.setIntArray4(this._uniforms[XX], RX)
      }
      setUInt(XX, RX) {
        const CX = this._valueCache[XX];
        void 0 !== CX && CX === RX || this.engine.setUInt(this._uniforms[XX], RX) && (this._valueCache[XX] = RX)
      }
      setUInt2(XX, RX, CX) {
        this._cacheFloat2(XX, RX, CX) && (this.engine.setUInt2(this._uniforms[XX], RX, CX) || (this._valueCache[XX] = null))
      }
      setUInt3(XX, RX, CX, fX) {
        this._cacheFloat3(XX, RX, CX, fX) && (this.engine.setUInt3(this._uniforms[XX], RX, CX, fX) || (this._valueCache[XX] = null))
      }
      setUInt4(XX, RX, CX, fX, aX) {
        this._cacheFloat4(XX, RX, CX, fX, aX) && (this.engine.setUInt4(this._uniforms[XX], RX, CX, fX, aX) || (this._valueCache[XX] = null))
      }
      setUIntArray(XX, RX) {
        this._valueCache[XX] = null, this.engine.setUIntArray(this._uniforms[XX], RX)
      }
      setUIntArray2(XX, RX) {
        this._valueCache[XX] = null, this.engine.setUIntArray2(this._uniforms[XX], RX)
      }
      setUIntArray3(XX, RX) {
        this._valueCache[XX] = null, this.engine.setUIntArray3(this._uniforms[XX], RX)
      }
      setUIntArray4(XX, RX) {
        this._valueCache[XX] = null, this.engine.setUIntArray4(this._uniforms[XX], RX)
      }
      setArray(XX, RX) {
        this._valueCache[XX] = null, this.engine.setArray(this._uniforms[XX], RX)
      }
      setArray2(XX, RX) {
        this._valueCache[XX] = null, this.engine.setArray2(this._uniforms[XX], RX)
      }
      setArray3(XX, RX) {
        this._valueCache[XX] = null, this.engine.setArray3(this._uniforms[XX], RX)
      }
      setArray4(XX, RX) {
        this._valueCache[XX] = null, this.engine.setArray4(this._uniforms[XX], RX)
      }
      setMatrices(XX, RX) {
        RX && (this._valueCache[XX] = null, this.engine.setMatrices(this._uniforms[XX], RX))
      }
      setMatrix(XX, RX) {
        this._cacheMatrix(XX, RX) && (this.engine.setMatrices(this._uniforms[XX], RX.CaX()) || (this._valueCache[XX] = null))
      }
      setMatrix3x3(XX, RX) {
        this._valueCache[XX] = null, this.engine.setMatrix3x3(this._uniforms[XX], RX)
      }
      setMatrix2x2(XX, RX) {
        this._valueCache[XX] = null, this.engine.setMatrix2x2(this._uniforms[XX], RX)
      }
      setFloat(XX, RX) {
        const CX = this._valueCache[XX];
        void 0 !== CX && CX === RX || this.engine.setFloat(this._uniforms[XX], RX) && (this._valueCache[XX] = RX)
      }
      setVector2(XX, RX) {
        this._cacheFloat2(XX, RX.x, RX.y) && (this.engine.setFloat2(this._uniforms[XX], RX.x, RX.y) || (this._valueCache[XX] = null))
      }
      setFloat2(XX, RX, CX) {
        this._cacheFloat2(XX, RX, CX) && (this.engine.setFloat2(this._uniforms[XX], RX, CX) || (this._valueCache[XX] = null))
      }
      setVector3(XX, RX) {
        this._cacheFloat3(XX, RX.x, RX.y, RX.z) && (this.engine.setFloat3(this._uniforms[XX], RX.x, RX.y, RX.z) || (this._valueCache[XX] = null))
      }
      setFloat3(XX, RX, CX, fX) {
        this._cacheFloat3(XX, RX, CX, fX) && (this.engine.setFloat3(this._uniforms[XX], RX, CX, fX) || (this._valueCache[XX] = null))
      }
      setVector4(XX, RX) {
        this._cacheFloat4(XX, RX.x, RX.y, RX.z, RX.w) && (this.engine.setFloat4(this._uniforms[XX], RX.x, RX.y, RX.z, RX.w) || (this._valueCache[XX] = null))
      }
      setQuaternion(XX, RX) {
        this._cacheFloat4(XX, RX.x, RX.y, RX.z, RX.w) && (this.engine.setFloat4(this._uniforms[XX], RX.x, RX.y, RX.z, RX.w) || (this._valueCache[XX] = null))
      }
      setFloat4(XX, RX, CX, fX, aX) {
        this._cacheFloat4(XX, RX, CX, fX, aX) && (this.engine.setFloat4(this._uniforms[XX], RX, CX, fX, aX) || (this._valueCache[XX] = null))
      }
      setColor3(XX, RX) {
        this._cacheFloat3(XX, RX.r, RX.g, RX.b) && (this.engine.setFloat3(this._uniforms[XX], RX.r, RX.g, RX.b) || (this._valueCache[XX] = null))
      }
      setColor4(XX, RX, CX) {
        this._cacheFloat4(XX, RX.r, RX.g, RX.b, CX) && (this.engine.setFloat4(this._uniforms[XX], RX.r, RX.g, RX.b, CX) || (this._valueCache[XX] = null))
      }
      setDirectColor4(XX, RX) {
        this._cacheFloat4(XX, RX.r, RX.g, RX.b, RX.a) && (this.engine.setFloat4(this._uniforms[XX], RX.r, RX.g, RX.b, RX.a) || (this._valueCache[XX] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var aX = CX(41854);
    const nX = new WeakMap,
      AX = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function oX(XX) {
      let RX = nX.get(XX);
      if (!RX) {
        if (!XX) return AX;
        RX = {
          _webGLVersion: XX.TEXTURE_BINDING_3D ? 2 : 1,
          _context: XX,
          parallelShaderCompile: XX.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, nX.set(XX, RX)
      }
      return RX
    }

    function iX(XX) {
      nX.delete(XX)
    }

    function LX(XX, RX, CX, fX, aX, nX) {
      const AX = oX(fX);
      nX || (nX = AX._createShaderProgramInjection ?? hX);
      return nX(XX, bX(RX, "vertex", fX, AX._contextWasLost), bX(CX, "fragment", fX, AX._contextWasLost), fX, aX, AX.validateShaderPrograms)
    }

    function cX(XX, RX, CX, fX, aX) {
      let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        AX = arguments.length > 6 ? arguments[6] : void 0;
      const iX = oX(aX);
      AX || (AX = iX._createShaderProgramInjection ?? hX);
      const LX = iX._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return AX(XX, eX(RX, "vertex", fX, LX, aX, iX._contextWasLost), eX(CX, "fragment", fX, LX, aX, iX._contextWasLost), aX, nX, iX.validateShaderPrograms)
    }

    function dX(XX, RX) {
      const CX = new fX,
        aX = oX(XX);
      return aX.parallelShaderCompile && !aX.disableParallelShaderCompile && (CX.isParallelCompiled = !0), CX.context = aX._context, CX
    }

    function hX(XX, RX, CX, fX) {
      let aX = arguments.length > 5 ? arguments[5] : void 0;
      const nX = fX.createProgram();
      if (XX.program = nX, !nX) throw new Error("Unable to create program");
      return fX.attachShader(nX, RX), fX.attachShader(nX, CX), fX.linkProgram(nX), XX.context = fX, XX.vertexShader = RX, XX.fragmentShader = CX, XX.isParallelCompiled || GX(XX, fX, aX), nX
    }

    function PX(XX, RX, CX) {
      const fX = XX;
      if (fX._isDisposed) return !1;
      const aX = oX(RX);
      return !!(aX && aX.parallelShaderCompile && aX.parallelShaderCompile.COMPLETION_STATUS_KHR && fX.program && RX.getProgramParameter(fX.program, aX.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (GX(fX, RX, CX), !0)
    }

    function GX(XX, RX, CX) {
      const fX = XX.context,
        aX = XX.vertexShader,
        nX = XX.fragmentShader,
        AX = XX.program;
      if (!fX.getProgramParameter(AX, fX.LINK_STATUS)) {
        if (!RX.getShaderParameter(aX, RX.COMPILE_STATUS)) {
          const CX = RX.getShaderInfoLog(aX);
          if (CX) throw XX.vertexCompilationError = CX, new Error("VERTEX SHADER " + CX)
        }
        if (!RX.getShaderParameter(nX, RX.COMPILE_STATUS)) {
          const CX = RX.getShaderInfoLog(nX);
          if (CX) throw XX.fragmentCompilationError = CX, new Error("FRAGMENT SHADER " + CX)
        }
        const CX = fX.getProgramInfoLog(AX);
        if (CX) throw XX.programLinkError = CX, new Error(CX)
      }
      if (CX) {
        fX.validateProgram(AX);
        if (!fX.getProgramParameter(AX, fX.VALIDATE_STATUS)) {
          const RX = fX.getProgramInfoLog(AX);
          if (RX) throw XX.programValidationError = RX, new Error(RX)
        }
      }
      fX.deleteShader(aX), fX.deleteShader(nX), XX.vertexShader = void 0, XX.fragmentShader = void 0, XX.onCompiled && (XX.onCompiled(), XX.onCompiled = void 0)
    }

    function NX(XX, RX, CX, fX, aX, nX, AX, iX, dX) {
      let hX = arguments.length > 10 ? arguments[10] : void 0,
        PX = arguments.length > 11 ? arguments[11] : void 0,
        GX = arguments.length > 12 ? arguments[12] : void 0;
      const NX = oX(XX.context);
      PX || (PX = NX.createRawShaderProgramInjection ?? LX), GX || (GX = NX.createShaderProgramInjection ?? cX);
      const eX = XX;
      eX.program = fX ? PX(eX, RX, CX, eX.context, dX) : GX(eX, RX, CX, iX, eX.context, dX), eX.program.__SPECTOR_rebuildProgram = AX, hX()
    }

    function eX(XX, RX, CX, fX, nX, AX) {
      return bX((0, aX.d)(XX, CX, fX), RX, nX, AX)
    }

    function bX(XX, RX, CX, fX) {
      const aX = CX.createShader("vertex" === RX ? CX.VERTEX_SHADER : CX.FRAGMENT_SHADER);
      if (!aX) {
        let XX, aX = CX.NO_ERROR;
        for (;
          (XX = CX.getError()) !== CX.NO_ERROR;) aX = XX;
        throw new Error(`Something went wrong while creating a gl ${RX} shader object. gl error=${aX}, gl isContextLost=${CX.isContextLost()}, _contextWasLost=${fX}`)
      }
      return CX.shaderSource(aX, XX), CX.compileShader(aX), aX
    }

    function QX(XX, RX) {
      RX.useProgram(XX)
    }

    function TX(XX, RX) {
      const CX = XX;
      if (!CX.isParallelCompiled) return void RX(XX);
      const fX = CX.onCompiled;
      CX.onCompiled = () => {
        fX?.(), RX(XX)
      }
    }
  },
  41818: (XX, RX, CX) => {
    CX.d(RX, {
      ThinEngine: () => jX
    });
    var fX = CX(41821),
      aX = CX(41847),
      nX = CX(41880),
      AX = CX(41894),
      oX = CX(40278),
      iX = CX(41840);
    class LX {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(XX, RX, CX, fX, aX) {
        if (aX.drawBuffersExtensionDisabled) {
          const RX = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          XX = XX.replace(RX, "")
        }
        return XX
      }
    }
    const cX = /(flat\s)?\s*varying\s*.*/;
    class dX {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(XX) {
        return XX.replace("attribute", "in")
      }
      varyingCheck(XX, RX) {
        return cX.test(XX)
      }
      varyingProcessor(XX, RX) {
        return XX.replace("varying", RX ? "in" : "out")
      }
      postProcessor(XX, RX, CX) {
        const fX = -1 !== XX.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (XX = (XX = XX.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), CX) {
          const CX = -1 !== XX.search(/layout *\(location *= *0\) *out/g),
            aX = -1 !== RX.indexOf("#define DUAL_SOURCE_BLENDING"),
            nX = aX ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          aX && (XX = "#extension GL_EXT_blend_func_extended : require\n" + XX), XX = (XX = (XX = (XX = (XX = (XX = (XX = XX.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (fX || CX ? "" : nX) + "void main(")
        } else {
          RX.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (XX = "invariant gl_Position;\n" + XX);
          if (-1 !== RX.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + XX
        }
        return XX
      }
    }
    var hX = CX(41899),
      PX = CX(41911),
      GX = CX(41919),
      NX = CX(41806),
      eX = CX(41854),
      bX = CX(41831),
      QX = CX(41922),
      TX = CX(41887);
    class uX {}
    class jX extends nX.e {
      get name() {
        return this._name
      }
      set name(XX) {
        this._name = XX
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return fX.c.ShadersRepository
      }
      static set ShadersRepository(XX) {
        fX.c.ShadersRepository = XX
      }
      get supportsUniformBuffers() {
        return this.zN > 1 && !this.disableUniformBuffers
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
      constructor(XX, RX, CX, fX) {
        if (CX = CX || {}, super(RX ?? CX.antialias, CX, fX), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !XX) return;
        let nX;
        if (XX.getContext) {
          if (nX = XX, void 0 === CX.preserveDrawingBuffer && (CX.preserveDrawingBuffer = !1), void 0 === CX.xrCompatible && (CX.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const XX = navigator.userAgent;
            for (const RX of jX.ExceptionList) {
              const fX = RX.key,
                aX = RX.targets;
              if (new RegExp(fX).test(XX)) {
                if (RX.capture && RX.captureConstraint) {
                  const CX = RX.capture,
                    fX = RX.captureConstraint,
                    aX = new RegExp(CX).exec(XX);
                  if (aX && aX.length > 0) {
                    if (parseInt(aX[aX.length - 1]) >= fX) continue
                  }
                }
                for (const XX of aX) switch (XX) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    CX.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, aX.z)(this._gl)
            } : (this._onContextLost = XX => {
              XX.preventDefault(), this._contextWasLost = !0, (0, aX.z)(this._gl), oX.e.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, nX.addEventListener("webglcontextrestored", this._onContextRestored, !1), CX.powerPreference = CX.powerPreference || "high-performance"), nX.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (CX.xrCompatible = !1), !CX.disableWebGL2Support) try {
            this._gl = nX.getContext("webgl2", CX) || nX.getContext("experimental-webgl2", CX), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (cX) {}
          if (!this._gl) {
            if (!nX) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = nX.getContext("webgl", CX) || nX.getContext("experimental-webgl", CX)
            } catch (cX) {
              throw new Error("WebGL not supported", {
                cause: cX
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = XX, nX = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const RX = this._gl.getContextAttributes();
          RX && (CX.stencil = RX.stencil)
        }
        this._sharedInit(nX), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== CX.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = CX.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let aX = 0; aX < this._caps.maxVertexAttribs; aX++) this._currentBufferPointers[aX] = new uX;
        this._shaderProcessor = this.zN > 1 ? new dX : new LX;
        const AX = `Babylon.js v${jX.Version}`;
        oX.e.Log(AX + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", AX);
        const iX = (0, aX.C)(this._gl);
        iX.validateShaderPrograms = this.validateShaderPrograms, iX.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(XX) {
        return null
      }
      areAllEffectsReady() {
        for (const XX in this._compiledEffects) {
          if (!this._compiledEffects[XX].isReady()) return !1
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
        const XX = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != XX && (this._glRenderer = this._gl.getParameter(XX.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(XX.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const RX = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!RX, this._alphaState = new TX.b(this._caps.blendParametersPerTarget), RX && (this._gl.blendEquationSeparateIndexed = RX.blendEquationSeparateiOES.bind(RX), this._gl.blendEquationIndexed = RX.blendEquationiOES.bind(RX), this._gl.blendFuncSeparateIndexed = RX.blendFuncSeparateiOES.bind(RX), this._gl.blendFuncIndexed = RX.blendFunciOES.bind(RX), this._gl.colorMaskIndexed = RX.colorMaskiOES.bind(RX), this._gl.disableIndexed = RX.disableiOES.bind(RX), this._gl.enableIndexed = RX.enableiOES.bind(RX)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const XX = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== XX) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = XX.drawBuffersWEBGL.bind(XX), this._caps.maxDrawBuffers = this._gl.getParameter(XX.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let RX = 0; RX < 16; RX++) this._gl["COLOR_ATTACHMENT" + RX + "_WEBGL"] = XX["COLOR_ATTACHMENT" + RX + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const XX = this._gl.getExtension("WEBGL_depth_texture");
          null != XX && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = XX.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const XX = this._gl.getExtension("OES_vertex_array_object");
          null != XX && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = XX.createVertexArrayOES.bind(XX), this._gl.bindVertexArray = XX.bindVertexArrayOES.bind(XX), this._gl.deleteVertexArray = XX.deleteVertexArrayOES.bind(XX))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const XX = this._gl.getExtension("ANGLE_instanced_arrays");
          null != XX ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = XX.drawArraysInstancedANGLE.bind(XX), this._gl.drawElementsInstanced = XX.drawElementsInstancedANGLE.bind(XX), this._gl.vertexAttribDivisor = XX.vertexAttribDivisorANGLE.bind(XX)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const XX = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            RX = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (XX && RX && (this._caps.highPrecisionShaderSupported = 0 !== XX.precision && 0 !== RX.precision, this._caps.shaderFloatPrecision = Math.min(XX.precision, RX.precision)), !this._shouldUseHighPrecisionShader) {
            const XX = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              RX = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            XX && RX && (this._caps.shaderFloatPrecision = Math.min(XX.precision, RX.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const XX = this._gl.getExtension("EXT_blend_minmax");
          null != XX && (this._caps.blendMinMax = !0, this._gl.MAX = XX.MAX_EXT, this._gl.MIN = XX.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const XX = this._gl.getExtension("EXT_sRGB");
            null != XX && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: XX.SRGB_EXT,
              SRGB8: XX.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: XX.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const XX = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== XX && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && XX)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let CX = 0; CX < this._maxSimultaneousTextures; CX++) this._nextFreeTextureSlots.push(CX);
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
      get zN() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const XX = this._workingCanvas.getContext("2d");
        XX && (this._workingContext = XX)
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
        const XX = this.getGlInfo();
        return XX && XX.renderer ? XX.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const nX = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = nX;
        let AX = 0;
        if (RX && XX) {
          let RX = !0;
          if (this._currentRenderTarget) {
            const CX = this._currentRenderTarget.texture?.format;
            if (void 0 !== CX && (0, QX.j)(CX)) {
              const CX = this._currentRenderTarget.texture?.type;
              void 0 !== CX && (0, QX.n)(CX) ? (jX._TempClearColorUint32[0] = 255 * XX.r, jX._TempClearColorUint32[1] = 255 * XX.g, jX._TempClearColorUint32[2] = 255 * XX.b, jX._TempClearColorUint32[3] = 255 * XX.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, jX._TempClearColorUint32), RX = !1) : (jX._TempClearColorInt32[0] = 255 * XX.r, jX._TempClearColorInt32[1] = 255 * XX.g, jX._TempClearColorInt32[2] = 255 * XX.b, jX._TempClearColorInt32[3] = 255 * XX.a, this._gl.clearBufferiv(this._gl.COLOR, 0, jX._TempClearColorInt32), RX = !1)
            }
          }
          RX && (this._gl.clearColor(XX.r, XX.g, XX.b, void 0 !== XX.a ? XX.a : 1), AX |= this._gl.COLOR_BUFFER_BIT)
        }
        CX && (this.bfX ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), AX |= this._gl.DEPTH_BUFFER_BIT), fX && (this._gl.clearStencil(aX), AX |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(AX)
      }
      _clearColorAttachment(XX, RX, CX, fX) {
        if ((0, QX.j)(CX)) {
          const CX = (0, QX.n)(fX),
            aX = CX ? jX._TempClearColorUint32 : jX._TempClearColorInt32;
          return aX[0] = RX.r, aX[1] = RX.g, aX[2] = RX.b, aX[3] = RX.a, void(CX ? this._gl.clearBufferuiv(this._gl.COLOR, XX, aX) : this._gl.clearBufferiv(this._gl.COLOR, XX, aX))
        }
        jX._TempClearColorFloat32[0] = RX.r, jX._TempClearColorFloat32[1] = RX.g, jX._TempClearColorFloat32[2] = RX.b, jX._TempClearColorFloat32[3] = RX.a, this._gl.clearBufferfv(this._gl.COLOR, XX, jX._TempClearColorFloat32)
      }
      _viewport(XX, RX, CX, fX) {
        XX === this._viewportCached.x && RX === this._viewportCached.y && CX === this._viewportCached.z && fX === this._viewportCached.w || (this._viewportCached.x = XX, this._viewportCached.y = RX, this._viewportCached.z = CX, this._viewportCached.w = fX, this._gl.viewport(XX, RX, CX, fX))
      }
      Kd() {
        super.Kd(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = arguments.length > 3 ? arguments[3] : void 0,
          aX = arguments.length > 4 ? arguments[4] : void 0,
          nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const iX = XX;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = XX, this._integerMRTAttachmentsMask = !XX.isMulti && XX.texture && (0, QX.j)(XX.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(iX._framebuffer);
        const LX = this._gl;
        XX.isMulti || (XX.is2DArray || XX.is3D ? (LX.framebufferTextureLayer(LX.FRAMEBUFFER, LX.COLOR_ATTACHMENT0, XX.texture._hardwareTexture?.underlyingResource, nX, AX), iX._currentLOD = nX) : XX.isCube ? LX.framebufferTexture2D(LX.FRAMEBUFFER, LX.COLOR_ATTACHMENT0, LX.TEXTURE_CUBE_MAP_POSITIVE_X + RX, XX.texture._hardwareTexture?.underlyingResource, nX) : iX._currentLOD !== nX && (LX.framebufferTexture2D(LX.FRAMEBUFFER, LX.COLOR_ATTACHMENT0, LX.TEXTURE_2D, XX.texture._hardwareTexture?.underlyingResource, nX), iX._currentLOD = nX));
        const cX = XX._depthStencilTexture;
        if (cX) {
          XX.is3D && (XX.texture.width === cX.width && XX.texture.height === cX.height && XX.texture.depth === cX.depth || oX.e.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const CX = XX._depthStencilTextureWithStencil ? LX.DEPTH_STENCIL_ATTACHMENT : LX.DEPTH_ATTACHMENT;
          XX.is2DArray || XX.is3D ? LX.framebufferTextureLayer(LX.FRAMEBUFFER, CX, cX._hardwareTexture?.underlyingResource, nX, AX) : XX.isCube ? LX.framebufferTexture2D(LX.FRAMEBUFFER, CX, LX.TEXTURE_CUBE_MAP_POSITIVE_X + RX, cX._hardwareTexture?.underlyingResource, nX) : LX.framebufferTexture2D(LX.FRAMEBUFFER, CX, LX.TEXTURE_2D, cX._hardwareTexture?.underlyingResource, nX)
        }
        iX._MSAAFramebuffer && this._bindUnboundFramebuffer(iX._MSAAFramebuffer), this._cachedViewport && !aX ? this.setViewport(this._cachedViewport, CX, fX) : (CX || (CX = XX.width, nX && (CX /= Math.pow(2, nX))), fX || (fX = XX.height, nX && (fX /= Math.pow(2, nX))), this._viewport(0, 0, CX, fX)), this.wipeCaches()
      }
      setStateCullFaceType(XX, RX) {
        const CX = this.cullBackFaces ?? XX ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== CX || RX) && (this._depthCullingState.cullFace = CX)
      }
      setState(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aX = arguments.length > 4 ? arguments[4] : void 0,
          nX = arguments.length > 5 ? arguments[5] : void 0,
          AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== XX || CX) && (this._depthCullingState.cull = XX), this.setStateCullFaceType(aX, CX), this.setZOffset(RX), this.setZOffsetUnits(AX);
        const oX = fX ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== oX || CX) && (this._depthCullingState.frontFace = oX), this._stencilStateComposer.stencilMaterial = nX
      }
      _resolveAndGenerateMipMapsFramebuffer(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        XX.disableAutomaticMSAAResolve || (XX.isMulti ? this.resolveMultiFramebuffer(XX) : this.resolveFramebuffer(XX)), RX || (XX.isMulti ? this.generateMipMapsMultiFramebuffer(XX) : this.generateMipMapsFramebuffer(XX))
      }
      _bindUnboundFramebuffer(XX) {
        this._currentFramebuffer !== XX && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, XX), this._currentFramebuffer = XX)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(XX) {
        const RX = this._getTextureTarget(XX);
        this._bindTextureDirectly(RX, XX, !0), this._gl.generateMipmap(RX), this._bindTextureDirectly(RX, null)
      }
      unBindFramebuffer(XX, RX, CX) {
        const fX = XX;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(XX, RX), CX && (fX._MSAAFramebuffer && this._bindUnboundFramebuffer(fX._framebuffer), CX()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(XX) {
        XX.isMulti || !XX.texture?.generateMipMaps || XX.isCube || this.generateMipmaps(XX.texture)
      }
      resolveFramebuffer(XX) {
        const RX = XX,
          CX = this._gl;
        if (!RX._MSAAFramebuffer || RX.isMulti) return;
        let fX = RX.resolveMSAAColors ? CX.COLOR_BUFFER_BIT : 0;
        fX |= RX._generateDepthBuffer && RX.resolveMSAADepth ? CX.DEPTH_BUFFER_BIT : 0, fX |= RX._generateStencilBuffer && RX.resolveMSAAStencil ? CX.STENCIL_BUFFER_BIT : 0, CX.bindFramebuffer(CX.READ_FRAMEBUFFER, RX._MSAAFramebuffer), CX.bindFramebuffer(CX.DRAW_FRAMEBUFFER, RX._framebuffer), CX.blitFramebuffer(0, 0, XX.width, XX.height, 0, 0, XX.width, XX.height, fX, CX.NEAREST)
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
      createVertexBuffer(XX, RX, CX) {
        return this._createVertexBuffer(XX, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(XX, RX) {
        const CX = this._gl.createBuffer();
        if (!CX) throw new Error("Unable to create vertex buffer");
        const fX = new hX.b(CX);
        return this.bindArrayBuffer(fX), "number" !== typeof XX ? XX instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(XX), RX), fX.dh = 4 * XX.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, XX, RX), fX.dh = XX.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(XX), RX), fX.dh = XX), this._resetVertexBufferBinding(), fX.references = 1, fX
      }
      createDynamicVertexBuffer(XX, RX) {
        return this._createVertexBuffer(XX, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(XX, RX, CX) {
        const fX = this._gl.createBuffer(),
          aX = new hX.b(fX);
        if (!fX) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(aX);
        const nX = this._normalizeIndexData(XX);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, nX, RX ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), aX.references = 1, aX.is32Bits = 4 === nX.BYTES_PER_ELEMENT, aX
      }
      _normalizeIndexData(XX) {
        if (2 === XX.BYTES_PER_ELEMENT) return XX;
        if (this._caps.uintIndices) {
          if (XX instanceof Uint32Array) return XX;
          for (let RX = 0; RX < XX.length; RX++)
            if (XX[RX] >= 65535) return new Uint32Array(XX);
          return new Uint16Array(XX)
        }
        return new Uint16Array(XX)
      }
      bindArrayBuffer(XX) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(XX, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(XX, RX, CX) {
        const fX = XX.program,
          aX = this._gl.getUniformBlockIndex(fX, RX);
        this._gl.uniformBlockBinding(fX, aX, CX)
      }
      bindIndexBuffer(XX) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(XX, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(XX, RX) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[RX] !== XX) && (this._gl.bindBuffer(RX, XX ? XX.underlyingResource : null), this._currentBoundBuffer[RX] = XX)
      }
      updateArrayBuffer(XX) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, XX)
      }
      _vertexAttribPointer(XX, RX, CX, fX, aX, nX, AX) {
        const oX = this._currentBufferPointers[RX];
        if (!oX) return;
        let iX = !1;
        oX.active ? (oX.buffer !== XX && (oX.buffer = XX, iX = !0), oX.size !== CX && (oX.size = CX, iX = !0), oX.type !== fX && (oX.type = fX, iX = !0), oX.normalized !== aX && (oX.normalized = aX, iX = !0), oX.stride !== nX && (oX.stride = nX, iX = !0), oX.offset !== AX && (oX.offset = AX, iX = !0)) : (iX = !0, oX.active = !0, oX.index = RX, oX.size = CX, oX.type = fX, oX.normalized = aX, oX.stride = nX, oX.offset = AX, oX.buffer = XX), (iX || this._vaoRecordInProgress) && (this.bindArrayBuffer(XX), fX === this._gl.UNSIGNED_INT || fX === this._gl.INT ? this._gl.vertexAttribIPointer(RX, CX, fX, nX, AX) : this._gl.vertexAttribPointer(RX, CX, fX, aX, nX, AX))
      }
      _bindIndexBufferWithCache(XX) {
        null != XX && this._cachedIndexBuffer !== XX && (this._cachedIndexBuffer = XX, this.bindIndexBuffer(XX), this._uintIndicesCurrentlySet = XX.is32Bits)
      }
      _bindVertexBuffersAttributes(XX, RX, CX) {
        const fX = RX.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let aX = 0; aX < fX.length; aX++) {
          const nX = RX.getAttributeLocation(aX);
          if (nX >= 0) {
            const RX = fX[aX];
            let AX = null;
            if (CX && (AX = CX[RX]), AX || (AX = XX[RX]), !AX) continue;
            this._gl.enableVertexAttribArray(nX), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[nX] = !0);
            const oX = AX.getBuffer();
            oX && (this._vertexAttribPointer(oX, nX, AX.getSize(), AX.type, AX.normalized, AX.byteStride, AX.byteOffset), AX.getIsInstanced() && (this._gl.vertexAttribDivisor(nX, AX.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(nX), this._currentInstanceBuffers.push(oX))))
          }
        }
      }
      recordVertexArrayObject(XX, RX, CX, fX) {
        const aX = this._gl.createVertexArray();
        if (!aX) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(aX), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(XX, CX, fX), this.bindIndexBuffer(RX), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), aX
      }
      bindVertexArrayObject(XX, RX) {
        this._cachedVertexArrayObject !== XX && (this._cachedVertexArrayObject = XX, this._gl.bindVertexArray(XX), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != RX && RX.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(XX, RX, CX, fX, aX) {
        if (this._cachedVertexBuffers !== XX || this._cachedEffectForVertexBuffers !== aX) {
          this._cachedVertexBuffers = XX, this._cachedEffectForVertexBuffers = aX;
          const RX = aX.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let nX = 0;
          for (let AX = 0; AX < RX; AX++)
            if (AX < CX.length) {
              const RX = aX.getAttributeLocation(AX);
              RX >= 0 && (this._gl.enableVertexAttribArray(RX), this._vertexAttribArraysEnabled[RX] = !0, this._vertexAttribPointer(XX, RX, CX[AX], this._gl.FLOAT, !1, fX, nX)), nX += 4 * CX[AX]
            }
        }
        this._bindIndexBufferWithCache(RX)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(XX, RX, CX, fX) {
        this._cachedVertexBuffers === XX && this._cachedEffectForVertexBuffers === CX || (this._cachedVertexBuffers = XX, this._cachedEffectForVertexBuffers = CX, this._bindVertexBuffersAttributes(XX, CX, fX)), this._bindIndexBufferWithCache(RX)
      }
      unbindInstanceAttributes() {
        let XX;
        for (let RX = 0, CX = this._currentInstanceLocations.length; RX < CX; RX++) {
          const CX = this._currentInstanceBuffers[RX];
          XX != CX && CX.references && (XX = CX, this.bindArrayBuffer(CX));
          const fX = this._currentInstanceLocations[RX];
          this._gl.vertexAttribDivisor(fX, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(XX) {
        this._gl.deleteVertexArray(XX)
      }
      _releaseBuffer(XX) {
        return XX.references--, 0 === XX.references && (this._deleteBuffer(XX), !0)
      }
      _deleteBuffer(XX) {
        this._gl.deleteBuffer(XX.underlyingResource)
      }
      updateAndBindInstancesBuffer(XX, RX, CX) {
        if (this.bindArrayBuffer(XX), RX && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, RX), void 0 !== CX[0].index) this.bindInstancesBuffer(XX, CX, !0);
        else
          for (let fX = 0; fX < 4; fX++) {
            const RX = CX[fX];
            this._vertexAttribArraysEnabled[RX] || (this._gl.enableVertexAttribArray(RX), this._vertexAttribArraysEnabled[RX] = !0), this._vertexAttribPointer(XX, RX, 4, this._gl.FLOAT, !1, 64, 16 * fX), this._gl.vertexAttribDivisor(RX, 1), this._currentInstanceLocations.push(RX), this._currentInstanceBuffers.push(XX)
          }
      }
      bindInstancesBuffer(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(XX);
        let fX = 0;
        if (CX)
          for (let aX = 0; aX < RX.length; aX++) {
            fX += 4 * RX[aX].attributeSize
          }
        for (let aX = 0; aX < RX.length; aX++) {
          const CX = RX[aX];
          void 0 === CX.index && (CX.index = this._currentEffect.getAttributeLocationByName(CX.attributeName)), CX.index < 0 || (this._vertexAttribArraysEnabled[CX.index] || (this._gl.enableVertexAttribArray(CX.index), this._vertexAttribArraysEnabled[CX.index] = !0), this._vertexAttribPointer(XX, CX.index, CX.attributeSize, CX.attributeType || this._gl.FLOAT, CX.normalized || !1, fX, CX.offset), this._gl.vertexAttribDivisor(CX.index, void 0 === CX.divisor ? 1 : CX.divisor), this._currentInstanceLocations.push(CX.index), this._currentInstanceBuffers.push(XX))
        }
      }
      disableInstanceAttributeByName(XX) {
        if (!this._currentEffect) return;
        const RX = this._currentEffect.getAttributeLocationByName(XX);
        this.disableInstanceAttribute(RX)
      }
      disableInstanceAttribute(XX) {
        let RX, CX = !1;
        for (; - 1 !== (RX = this._currentInstanceLocations.indexOf(XX));) this._currentInstanceLocations.splice(RX, 1), this._currentInstanceBuffers.splice(RX, 1), CX = !0;
        CX && (this._gl.vertexAttribDivisor(XX, 0), this.disableAttributeByIndex(XX))
      }
      disableAttributeByIndex(XX) {
        this._gl.disableVertexAttribArray(XX), this._vertexAttribArraysEnabled[XX] = !1, this._currentBufferPointers[XX].active = !1
      }
      draw(XX, RX, CX, fX) {
        this.drawElementsType(XX ? 0 : 1, RX, CX, fX)
      }
      drawPointClouds(XX, RX, CX) {
        this.drawArraysType(2, XX, RX, CX)
      }
      drawUnIndexed(XX, RX, CX, fX) {
        this.drawArraysType(XX ? 0 : 1, RX, CX, fX)
      }
      drawElementsType(XX, RX, CX, fX) {
        this.applyStates(), this._reportDrawCall();
        const aX = this._drawMode(XX),
          nX = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          AX = this._uintIndicesCurrentlySet ? 4 : 2;
        fX ? this._gl.drawElementsInstanced(aX, CX, nX, RX * AX, fX) : this._gl.drawElements(aX, CX, nX, RX * AX)
      }
      drawArraysType(XX, RX, CX, fX) {
        this.applyStates(), this._reportDrawCall();
        const aX = this._drawMode(XX);
        fX ? this._gl.drawArraysInstanced(aX, RX, CX, fX) : this._gl.drawArrays(aX, RX, CX)
      }
      _drawMode(XX) {
        switch (XX) {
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
      _releaseEffect(XX) {
        this._compiledEffects[XX._key] && delete this._compiledEffects[XX._key];
        const RX = XX.getPipelineContext();
        RX && this._deletePipelineContext(RX)
      }
      _deletePipelineContext(XX) {
        const RX = XX;
        RX && RX.program && (RX.program.__SPECTOR_rebuildProgram = null, (0, bX.k)(RX), this._gl && (this._currentProgram === RX.program && this._setProgram(null), this._gl.deleteProgram(RX.program)))
      }
      _getGlobalDefines(XX) {
        return (0, eX.f)(XX, this.isNDCHalfZRange, this.bfX, this.useExactSrgbConversions)
      }
      createEffect(XX, RX, CX, nX, AX, oX, iX, LX, cX) {
        let dX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          hX = arguments.length > 10 ? arguments[10] : void 0;
        const PX = "string" === typeof XX ? XX : XX.vertexToken || XX.vertexSource || XX.vertexElement || XX.vertex,
          GX = "string" === typeof XX ? XX : XX.fragmentToken || XX.fragmentSource || XX.fragmentElement || XX.fragment,
          NX = this._getGlobalDefines(),
          eX = void 0 !== RX.attributes;
        let bX = AX ?? RX.defines ?? "";
        NX && (bX += NX);
        const QX = PX + "+" + GX + "@" + bX;
        if (this._compiledEffects[QX]) {
          const XX = this._compiledEffects[QX];
          return iX && XX.isReady() && iX(XX), XX._refCount++, XX
        }
        this._gl && (0, aX.C)(this._gl);
        const TX = new fX.c(XX, RX, eX ? this : CX, nX, this, AX, oX, iX, LX, cX, QX, RX.shaderLanguage ?? dX, RX.extraInitializationsAsync ?? hX);
        return this._compiledEffects[QX] = TX, TX
      }
      _getShaderSource(XX) {
        return this._gl.getShaderSource(XX)
      }
      createRawShaderProgram(XX, RX, CX, fX) {
        let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const AX = (0, aX.C)(this._gl);
        return AX._contextWasLost = this._contextWasLost, AX.validateShaderPrograms = this.validateShaderPrograms, (0, aX.u)(XX, RX, CX, fX || this._gl, nX)
      }
      createShaderProgram(XX, RX, CX, fX, nX) {
        let AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const oX = (0, aX.C)(this._gl);
        return oX._contextWasLost = this._contextWasLost, oX.validateShaderPrograms = this.validateShaderPrograms, (0, aX.v)(XX, RX, CX, fX, nX || this._gl, AX)
      }
      inlineShaderCode(XX) {
        return XX
      }
      createPipelineContext(XX) {
        if (this._gl) {
          (0, aX.C)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const RX = (0, aX.s)(this._gl, XX);
        return RX.engine = this, RX
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(XX) {
        return (0, aX.j)(XX, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(XX, RX, CX, fX, nX, AX, oX, iX, LX, cX, dX) {
        const hX = (0, aX.C)(this._gl);
        return hX._contextWasLost = this._contextWasLost, hX.validateShaderPrograms = this.validateShaderPrograms, hX._createShaderProgramInjection = this._createShaderProgram.bind(this), hX.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), hX.createShaderProgramInjection = this.createShaderProgram.bind(this), hX.loadFileInjection = this._loadFile.bind(this), (0, aX.p)(XX, RX, CX, fX, nX, AX, oX, iX, LX, cX, dX)
      }
      _createShaderProgram(XX, RX, CX, fX) {
        let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, aX.c)(XX, RX, CX, fX, nX)
      }
      _isRenderingStateCompiled(XX) {
        return !this._isDisposed && (0, aX.m)(XX, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(XX, RX) {
        (0, aX.g)(XX, RX)
      }
      getUniforms(XX, RX) {
        const CX = new Array,
          fX = XX;
        for (let aX = 0; aX < RX.length; aX++) CX.push(this._gl.getUniformLocation(fX.program, RX[aX]));
        return CX
      }
      getAttributes(XX, RX) {
        const CX = [],
          fX = XX;
        for (let nX = 0; nX < RX.length; nX++) try {
          CX.push(this._gl.getAttribLocation(fX.program, RX[nX]))
        } catch (aX) {
          CX.push(-1)
        }
        return CX
      }
      enableEffect(XX) {
        (XX = null !== XX && (0, AX.d)(XX) ? XX.effect : XX) && XX !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(XX), this._currentEffect = XX, XX.onBind && XX.onBind(XX), XX._onBindObservable && XX._onBindObservable.notifyObservers(XX))
      }
      setInt(XX, RX) {
        return !!XX && (this._gl.uniform1i(XX, RX), !0)
      }
      setInt2(XX, RX, CX) {
        return !!XX && (this._gl.uniform2i(XX, RX, CX), !0)
      }
      setInt3(XX, RX, CX, fX) {
        return !!XX && (this._gl.uniform3i(XX, RX, CX, fX), !0)
      }
      setInt4(XX, RX, CX, fX, aX) {
        return !!XX && (this._gl.uniform4i(XX, RX, CX, fX, aX), !0)
      }
      setIntArray(XX, RX) {
        return !!XX && (this._gl.uniform1iv(XX, RX), !0)
      }
      setIntArray2(XX, RX) {
        return !(!XX || RX.length % 2 !== 0) && (this._gl.uniform2iv(XX, RX), !0)
      }
      setIntArray3(XX, RX) {
        return !(!XX || RX.length % 3 !== 0) && (this._gl.uniform3iv(XX, RX), !0)
      }
      setIntArray4(XX, RX) {
        return !(!XX || RX.length % 4 !== 0) && (this._gl.uniform4iv(XX, RX), !0)
      }
      setUInt(XX, RX) {
        return !!XX && (this._gl.uniform1ui(XX, RX), !0)
      }
      setUInt2(XX, RX, CX) {
        return !!XX && (this._gl.uniform2ui(XX, RX, CX), !0)
      }
      setUInt3(XX, RX, CX, fX) {
        return !!XX && (this._gl.uniform3ui(XX, RX, CX, fX), !0)
      }
      setUInt4(XX, RX, CX, fX, aX) {
        return !!XX && (this._gl.uniform4ui(XX, RX, CX, fX, aX), !0)
      }
      setUIntArray(XX, RX) {
        return !!XX && (this._gl.uniform1uiv(XX, RX), !0)
      }
      setUIntArray2(XX, RX) {
        return !(!XX || RX.length % 2 !== 0) && (this._gl.uniform2uiv(XX, RX), !0)
      }
      setUIntArray3(XX, RX) {
        return !(!XX || RX.length % 3 !== 0) && (this._gl.uniform3uiv(XX, RX), !0)
      }
      setUIntArray4(XX, RX) {
        return !(!XX || RX.length % 4 !== 0) && (this._gl.uniform4uiv(XX, RX), !0)
      }
      setArray(XX, RX) {
        return !!XX && (!(RX.length < 1) && (this._gl.uniform1fv(XX, RX), !0))
      }
      setArray2(XX, RX) {
        return !(!XX || RX.length % 2 !== 0) && (this._gl.uniform2fv(XX, RX), !0)
      }
      setArray3(XX, RX) {
        return !(!XX || RX.length % 3 !== 0) && (this._gl.uniform3fv(XX, RX), !0)
      }
      setArray4(XX, RX) {
        return !(!XX || RX.length % 4 !== 0) && (this._gl.uniform4fv(XX, RX), !0)
      }
      setMatrices(XX, RX) {
        return !!XX && (this._gl.uniformMatrix4fv(XX, !1, RX), !0)
      }
      setMatrix3x3(XX, RX) {
        return !!XX && (this._gl.uniformMatrix3fv(XX, !1, RX), !0)
      }
      setMatrix2x2(XX, RX) {
        return !!XX && (this._gl.uniformMatrix2fv(XX, !1, RX), !0)
      }
      setFloat(XX, RX) {
        return !!XX && (this._gl.uniform1f(XX, RX), !0)
      }
      setFloat2(XX, RX, CX) {
        return !!XX && (this._gl.uniform2f(XX, RX, CX), !0)
      }
      setFloat3(XX, RX, CX, fX) {
        return !!XX && (this._gl.uniform3f(XX, RX, CX, fX), !0)
      }
      setFloat4(XX, RX, CX, fX, aX) {
        return !!XX && (this._gl.uniform4f(XX, RX, CX, fX, aX), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const XX = this._colorWrite;
          this._gl.colorMask(XX, XX, XX, XX)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(XX) {
        this.preventCacheWipeBetweenFrames && !XX || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), XX && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(XX, RX) {
        const CX = this._gl;
        let fX = CX.NEAREST,
          aX = CX.NEAREST,
          nX = !1;
        switch (XX) {
          case 11:
            fX = CX.LINEAR, aX = RX ? CX.LINEAR_MIPMAP_NEAREST : CX.LINEAR;
            break;
          case 3:
            fX = CX.LINEAR, nX = !0, aX = RX ? CX.LINEAR_MIPMAP_LINEAR : CX.LINEAR;
            break;
          case 8:
            nX = !0, fX = CX.NEAREST, aX = RX ? CX.NEAREST_MIPMAP_LINEAR : CX.NEAREST;
            break;
          case 4:
            fX = CX.NEAREST, aX = RX ? CX.NEAREST_MIPMAP_NEAREST : CX.NEAREST;
            break;
          case 5:
            fX = CX.NEAREST, aX = RX ? CX.LINEAR_MIPMAP_NEAREST : CX.LINEAR;
            break;
          case 6:
            nX = !0, fX = CX.NEAREST, aX = RX ? CX.LINEAR_MIPMAP_LINEAR : CX.LINEAR;
            break;
          case 7:
            fX = CX.NEAREST, aX = CX.LINEAR;
            break;
          case 1:
            fX = CX.NEAREST, aX = CX.NEAREST;
            break;
          case 9:
            fX = CX.LINEAR, aX = RX ? CX.NEAREST_MIPMAP_NEAREST : CX.NEAREST;
            break;
          case 10:
            nX = !0, fX = CX.LINEAR, aX = RX ? CX.NEAREST_MIPMAP_LINEAR : CX.NEAREST;
            break;
          case 2:
            fX = CX.LINEAR, aX = CX.LINEAR;
            break;
          case 12:
            fX = CX.LINEAR, aX = CX.NEAREST
        }
        return {
          min: aX,
          mag: fX,
          hasMipMaps: nX
        }
      }
      _createTexture() {
        const XX = this._gl.createTexture();
        if (!XX) throw new Error("Unable to create texture");
        return XX
      }
      _createHardwareTexture() {
        return new GX.c(this._createTexture(), this._gl)
      }
      _createInternalTexture(XX, RX) {
        let CX, fX, aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          nX = !1,
          AX = 0,
          iX = 3,
          LX = 5,
          cX = !1,
          dX = 1,
          hX = !1,
          PX = 0,
          GX = !1;
        void 0 !== RX && "object" === typeof RX ? (CX = !!RX.generateMipMaps, nX = !!RX.createMipMaps, AX = void 0 === RX.type ? 0 : RX.type, iX = void 0 === RX.samplingMode ? 3 : RX.samplingMode, LX = void 0 === RX.format ? 5 : RX.format, cX = void 0 !== RX.useSRGBBuffer && RX.useSRGBBuffer, dX = RX.samples ?? 1, fX = RX.label, hX = !!RX.createMSAATexture, PX = RX.comparisonFunction || 0, GX = !!RX.isCube) : CX = !!RX, cX && (cX = this._caps.supportSRGBBuffers && (this.zN > 1 || this.isWebGPU)), (1 !== AX || this._caps.textureFloatLinearFiltering) && (2 !== AX || this._caps.textureHalfFloatLinearFiltering) || (iX = 1), 1 !== AX || this._caps.textureFloat || (AX = 0, oX.e.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const eX = (0, QX.f)(LX),
          bX = (0, QX.c)(LX),
          TX = this._gl,
          uX = new NX.b(this, aX),
          jX = XX.width || XX,
          SX = XX.height || XX,
          zX = XX.depth || 0,
          WX = XX.layers || 0,
          ZX = this._getSamplingParameters(iX, (CX || nX) && !eX),
          JX = 0 !== WX ? TX.TEXTURE_2D_ARRAY : 0 !== zX ? TX.TEXTURE_3D : GX ? TX.TEXTURE_CUBE_MAP : TX.TEXTURE_2D,
          pX = eX ? this._getInternalFormatFromDepthTextureFormat(LX, !0, bX) : this._getRGBABufferInternalSizedFormat(AX, LX, cX),
          BX = eX ? bX ? TX.DEPTH_STENCIL : TX.DEPTH_COMPONENT : this._getInternalFormat(LX),
          VX = eX ? this._getWebGLTextureTypeFromDepthTextureFormat(LX) : this._getWebGLTextureType(AX);
        if (this._bindTextureDirectly(JX, uX), 0 !== WX) uX.is2DArray = !0, TX.texImage3D(JX, 0, pX, jX, SX, WX, 0, BX, VX, null);
        else if (0 !== zX) uX.is3D = !0, TX.texImage3D(JX, 0, pX, jX, SX, zX, 0, BX, VX, null);
        else if (GX) {
          uX.isCube = !0;
          for (let XX = 0; XX < 6; XX++) TX.texImage2D(TX.TEXTURE_CUBE_MAP_POSITIVE_X + XX, 0, pX, jX, SX, 0, BX, VX, null)
        } else TX.texImage2D(JX, 0, pX, jX, SX, 0, BX, VX, null);
        if (TX.texParameteri(JX, TX.TEXTURE_MAG_FILTER, ZX.mag), TX.texParameteri(JX, TX.TEXTURE_MIN_FILTER, ZX.min), TX.texParameteri(JX, TX.TEXTURE_WRAP_S, TX.CLAMP_TO_EDGE), TX.texParameteri(JX, TX.TEXTURE_WRAP_T, TX.CLAMP_TO_EDGE), eX && this.zN > 1 && (0 === PX ? (TX.texParameteri(JX, TX.TEXTURE_COMPARE_FUNC, 515), TX.texParameteri(JX, TX.TEXTURE_COMPARE_MODE, TX.NONE)) : (TX.texParameteri(JX, TX.TEXTURE_COMPARE_FUNC, PX), TX.texParameteri(JX, TX.TEXTURE_COMPARE_MODE, TX.COMPARE_REF_TO_TEXTURE))), (CX || nX) && this._gl.generateMipmap(JX), this._bindTextureDirectly(JX, null), uX._useSRGBBuffer = cX, uX.baseWidth = jX, uX.baseHeight = SX, uX.width = jX, uX.height = SX, uX.depth = WX || zX, uX.isReady = !0, uX.samples = dX, uX.generateMipMaps = CX, uX.samplingMode = iX, uX.type = AX, uX.format = LX, uX.label = fX, uX.comparisonFunction = PX, this._internalTexturesCache.push(uX), hX) {
          let XX;
          if (XX = (0, QX.f)(uX.format) ? this._setupFramebufferDepthAttachments((0, QX.c)(uX.format), 19 !== uX.format, uX.width, uX.height, dX, uX.format, !0) : this._createRenderBuffer(uX.width, uX.height, dX, -1, this._getRGBABufferInternalSizedFormat(uX.type, uX.format, uX._useSRGBBuffer), -1), !XX) throw new Error("Unable to create render buffer");
          uX._autoMSAAManagement = !0;
          let RX = uX._hardwareTexture;
          RX || (RX = uX._hardwareTexture = this._createHardwareTexture()), RX.addMSAARenderBuffer(XX)
        }
        return uX
      }
      _getUseSRGBBuffer(XX, RX) {
        return XX && this._caps.supportSRGBBuffers && (this.zN > 1 || RX)
      }
      createTexture(XX, RX, CX, fX) {
        var aX = this;
        let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          oX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          iX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          LX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          cX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          dX = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          hX = arguments.length > 11 ? arguments[11] : void 0,
          PX = arguments.length > 12 ? arguments[12] : void 0,
          GX = arguments.length > 13 ? arguments[13] : void 0,
          eX = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(XX, RX, CX, fX, nX, AX, oX, (function() {
          for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
          return aX._prepareWebGLTexture(...RX, cX)
        }), ((XX, RX, CX, aX, nX, AX) => {
          const oX = this._gl,
            iX = CX.width === XX && CX.height === RX;
          nX._creationFlags = GX ?? 0;
          const LX = this._getTexImageParametersForCreateTexture(nX.format, nX._useSRGBBuffer);
          if (iX) return oX.texImage2D(oX.TEXTURE_2D, 0, LX.internalFormat, LX.format, LX.type, CX), !1;
          const cX = this._caps.maxTextureSize;
          if (CX.width > cX || CX.height > cX || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = XX, this._workingCanvas.height = RX, this._workingContext.drawImage(CX, 0, 0, CX.width, CX.height, 0, 0, XX, RX), oX.texImage2D(oX.TEXTURE_2D, 0, LX.internalFormat, LX.format, LX.type, this._workingCanvas), nX.width = XX, nX.height = RX, !1);
          {
            const XX = new NX.b(this, 2);
            this._bindTextureDirectly(oX.TEXTURE_2D, XX, !0), oX.texImage2D(oX.TEXTURE_2D, 0, LX.internalFormat, LX.format, LX.type, CX), this._rescaleTexture(XX, nX, fX, LX.format, (() => {
              this._releaseTexture(XX), this._bindTextureDirectly(oX.TEXTURE_2D, nX, !0), AX()
            }))
          }
          return !0
        }), iX, LX, cX, dX, hX, PX, eX)
      }
      _getTexImageParametersForCreateTexture(XX, RX) {
        let CX, fX;
        return 1 === this.zN ? (CX = this._getInternalFormat(XX, RX), fX = CX) : (CX = this._getInternalFormat(XX, !1), fX = this._getRGBABufferInternalSizedFormat(0, XX, RX)), {
          internalFormat: fX,
          format: CX,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(XX, RX, CX, fX, aX) {}
      _unpackFlipY(XX) {
        this._unpackFlipYCached !== XX && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, XX ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = XX))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(XX) {
        return XX.isCube ? this._gl.TEXTURE_CUBE_MAP : XX.is3D ? this._gl.TEXTURE_3D : XX.is2DArray || XX.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fX = this._getTextureTarget(RX),
          aX = this._getSamplingParameters(XX, RX.useMipMaps || CX);
        this._setTextureParameterInteger(fX, this._gl.TEXTURE_MAG_FILTER, aX.mag, RX), this._setTextureParameterInteger(fX, this._gl.TEXTURE_MIN_FILTER, aX.min), CX && aX.hasMipMaps && (RX.generateMipMaps = !0, this._gl.generateMipmap(fX)), this._bindTextureDirectly(fX, null), RX.samplingMode = XX
      }
      updateTextureDimensions(XX, RX, CX) {}
      updateTextureWrappingMode(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const aX = this._getTextureTarget(XX);
        null !== RX && (this._setTextureParameterInteger(aX, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(RX), XX), XX._cachedWrapU = RX), null !== CX && (this._setTextureParameterInteger(aX, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(CX), XX), XX._cachedWrapV = CX), (XX.is2DArray || XX.is3D) && null !== fX && (this._setTextureParameterInteger(aX, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(fX), XX), XX._cachedWrapR = fX), this._bindTextureDirectly(aX, null)
      }
      _uploadCompressedDataToTextureDirectly(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const oX = this._gl;
        let iX = oX.TEXTURE_2D;
        if (XX.isCube && (iX = oX.TEXTURE_CUBE_MAP_POSITIVE_X + nX), XX._useSRGBBuffer) switch (RX) {
          case 37492:
          case 36196:
            this._caps.etc2 ? RX = oX.COMPRESSED_SRGB8_ETC2 : XX._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? RX = oX.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : XX._useSRGBBuffer = !1;
            break;
          case 36492:
            RX = oX.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            RX = oX.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            RX = oX.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            RX = oX.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            RX = oX.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            RX = oX.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            RX = oX.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            RX = oX.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            RX = oX.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            RX = oX.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            RX = oX.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            RX = oX.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            RX = oX.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            RX = oX.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            RX = oX.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? RX = oX.COMPRESSED_SRGB_S3TC_DXT1_EXT : XX._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? RX = oX.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : XX._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? RX = oX.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : XX._useSRGBBuffer = !1;
            break;
          default:
            XX._useSRGBBuffer = !1
        }
        if (XX.generateMipMaps) {
          const nX = XX._hardwareTexture;
          nX.memoryAllocated || (oX.texStorage2D(XX.isCube ? oX.TEXTURE_CUBE_MAP : oX.TEXTURE_2D, Math.floor(Math.log2(Math.max(CX, fX))) + 1, RX, XX.width, XX.height), nX.memoryAllocated = !0), this._gl.compressedTexSubImage2D(iX, AX, 0, 0, CX, fX, RX, aX)
        } else this._gl.compressedTexImage2D(iX, AX, RX, CX, fX, 0, aX)
      }
      _uploadDataToTextureDirectly(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aX = arguments.length > 4 ? arguments[4] : void 0,
          nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const AX = this._gl,
          oX = this._getWebGLTextureType(XX.type),
          iX = this._getInternalFormat(XX.format),
          LX = void 0 === aX ? this._getRGBABufferInternalSizedFormat(XX.type, XX.format, XX._useSRGBBuffer) : this._getInternalFormat(aX, XX._useSRGBBuffer);
        this._unpackFlipY(XX.invertY);
        let cX = AX.TEXTURE_2D;
        XX.isCube && (cX = AX.TEXTURE_CUBE_MAP_POSITIVE_X + CX);
        const dX = Math.round(Math.log(XX.width) * Math.LOG2E),
          hX = Math.round(Math.log(XX.height) * Math.LOG2E),
          PX = nX ? XX.width : Math.pow(2, Math.max(dX - fX, 0)),
          GX = nX ? XX.height : Math.pow(2, Math.max(hX - fX, 0));
        AX.texImage2D(cX, fX, LX, PX, GX, 0, iX, oX, RX)
      }
      updateTextureData(XX, RX, CX, fX, aX, nX) {
        let AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          iX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const LX = this._gl,
          cX = this._getWebGLTextureType(XX.type),
          dX = this._getInternalFormat(XX.format);
        this._unpackFlipY(XX.invertY);
        let hX = LX.TEXTURE_2D,
          PX = LX.TEXTURE_2D;
        XX.isCube && (PX = LX.TEXTURE_CUBE_MAP_POSITIVE_X + AX, hX = LX.TEXTURE_CUBE_MAP), this._bindTextureDirectly(hX, XX, !0), LX.texSubImage2D(PX, oX, CX, fX, aX, nX, dX, cX, RX), iX && this._gl.generateMipmap(PX), this._bindTextureDirectly(hX, null)
      }
      _uploadArrayBufferViewToTexture(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aX = this._gl,
          nX = XX.isCube ? aX.TEXTURE_CUBE_MAP : aX.TEXTURE_2D;
        this._bindTextureDirectly(nX, XX, !0), this._uploadDataToTextureDirectly(XX, RX, CX, fX), this._bindTextureDirectly(nX, null, !0)
      }
      _prepareWebGLTextureContinuation(XX, RX, CX, fX, aX) {
        const nX = this._gl;
        if (!nX) return;
        const AX = this._getSamplingParameters(aX, !CX);
        nX.texParameteri(nX.TEXTURE_2D, nX.TEXTURE_MAG_FILTER, AX.mag), nX.texParameteri(nX.TEXTURE_2D, nX.TEXTURE_MIN_FILTER, AX.min), CX || fX || nX.generateMipmap(nX.TEXTURE_2D), this._bindTextureDirectly(nX.TEXTURE_2D, null), RX && RX.removePendingData(XX), XX.onLoadedObservable.notifyObservers(XX), XX.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX) {
        const cX = this.getCaps().maxTextureSize,
          dX = Math.min(cX, this.needPOTTextures ? (0, PX.h)(fX.width, cX) : fX.width),
          hX = Math.min(cX, this.needPOTTextures ? (0, PX.h)(fX.height, cX) : fX.height),
          GX = this._gl;
        GX && (XX._hardwareTexture ? (this._bindTextureDirectly(GX.TEXTURE_2D, XX, !0), this._unpackFlipY(void 0 === aX || !!aX), XX.baseWidth = fX.width, XX.baseHeight = fX.height, XX.width = dX, XX.height = hX, XX.isReady = !0, XX.type = -1 !== XX.type ? XX.type : 0, XX.format = -1 !== XX.format ? XX.format : LX ?? (".jpg" !== RX || XX._useSRGBBuffer ? 5 : 4), oX(dX, hX, fX, RX, XX, (() => {
          this._prepareWebGLTextureContinuation(XX, CX, nX, AX, iX)
        })) || this._prepareWebGLTextureContinuation(XX, CX, nX, AX, iX)) : CX && CX.removePendingData(XX))
      }
      _getInternalFormatFromDepthTextureFormat(XX, RX, CX) {
        const fX = this._gl;
        if (!RX) return fX.STENCIL_INDEX8;
        let aX = CX ? fX.DEPTH_STENCIL : fX.DEPTH_COMPONENT;
        return this.zN > 1 ? 15 === XX ? aX = fX.DEPTH_COMPONENT16 : 16 === XX ? aX = fX.DEPTH_COMPONENT24 : 17 === XX || 13 === XX ? aX = CX ? fX.DEPTH24_STENCIL8 : fX.DEPTH_COMPONENT24 : 14 === XX ? aX = fX.DEPTH_COMPONENT32F : 18 === XX && (aX = CX ? fX.DEPTH32F_STENCIL8 : fX.DEPTH_COMPONENT32F) : aX = fX.DEPTH_COMPONENT16, aX
      }
      _getWebGLTextureTypeFromDepthTextureFormat(XX) {
        const RX = this._gl;
        let CX = RX.UNSIGNED_INT;
        return 15 === XX ? CX = RX.UNSIGNED_SHORT : 17 === XX || 13 === XX ? CX = RX.UNSIGNED_INT_24_8 : 14 === XX ? CX = RX.FLOAT : 18 === XX ? CX = RX.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === XX && (CX = RX.UNSIGNED_BYTE), CX
      }
      _setupFramebufferDepthAttachments(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          nX = arguments.length > 5 ? arguments[5] : void 0,
          AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const oX = this._gl;
        nX = nX ?? (XX ? 13 : 14);
        const iX = this._getInternalFormatFromDepthTextureFormat(nX, RX, XX);
        return XX && RX ? this._createRenderBuffer(CX, fX, aX, oX.DEPTH_STENCIL, iX, AX ? -1 : oX.DEPTH_STENCIL_ATTACHMENT) : RX ? this._createRenderBuffer(CX, fX, aX, iX, iX, AX ? -1 : oX.DEPTH_ATTACHMENT) : XX ? this._createRenderBuffer(CX, fX, aX, iX, iX, AX ? -1 : oX.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(XX, RX, CX, fX, aX, nX) {
        let AX = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const oX = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(oX, XX, RX, CX, fX, aX, nX, AX)
      }
      _updateRenderBuffer(XX, RX, CX, fX, aX, nX, AX) {
        let oX = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const iX = this._gl;
        return iX.bindRenderbuffer(iX.RENDERBUFFER, XX), fX > 1 && iX.renderbufferStorageMultisample ? iX.renderbufferStorageMultisample(iX.RENDERBUFFER, fX, nX, RX, CX) : iX.renderbufferStorage(iX.RENDERBUFFER, aX, RX, CX), -1 !== AX && iX.framebufferRenderbuffer(iX.FRAMEBUFFER, AX, iX.RENDERBUFFER, XX), oX && iX.bindRenderbuffer(iX.RENDERBUFFER, null), XX
      }
      _releaseTexture(XX) {
        this._deleteTexture(XX._hardwareTexture), this.unbindAllTextures();
        const RX = this._internalTexturesCache.indexOf(XX); - 1 !== RX && this._internalTexturesCache.splice(RX, 1), XX._lodTextureHigh && XX._lodTextureHigh.dispose(), XX._lodTextureMid && XX._lodTextureMid.dispose(), XX._lodTextureLow && XX._lodTextureLow.dispose(), XX._irradianceTexture && XX._irradianceTexture.dispose()
      }
      _deleteTexture(XX) {
        XX?.release()
      }
      _setProgram(XX) {
        this._currentProgram !== XX && ((0, aX.r)(XX, this._gl), this._currentProgram = XX)
      }
      bindSamplers(XX) {
        const RX = XX.getPipelineContext();
        this._setProgram(RX.program);
        const CX = XX.getSamplers();
        for (let fX = 0; fX < CX.length; fX++) {
          const RX = XX.getUniform(CX[fX]);
          RX && (this._boundUniforms[fX] = RX)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aX = !1;
        const nX = RX && RX._associatedChannel > -1;
        CX && nX && (this._activeChannel = RX._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== RX || fX) {
          if (this._activateCurrentTexture(), RX && RX.isMultiview) throw oX.e.Error(["_bindTextureDirectly called with a multiview texture!", XX, RX]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(XX, RX?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = RX, RX && (RX._associatedChannel = this._activeChannel)
        } else CX && (aX = !0, this._activateCurrentTexture());
        return nX && !CX && this._bindSamplerUniformToChannel(RX._associatedChannel, this._activeChannel), aX
      }
      _bindTexture(XX, RX, CX) {
        if (void 0 === XX) return;
        RX && (RX._associatedChannel = XX), this._activeChannel = XX;
        const fX = RX ? this._getTextureTarget(RX) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(fX, RX)
      }
      unbindAllTextures() {
        for (let XX = 0; XX < this._maxSimultaneousTextures; XX++) this._activeChannel = XX, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.zN > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(XX, RX, CX, fX) {
        void 0 !== XX && (RX && (this._boundUniforms[XX] = RX), this._setTexture(XX, CX))
      }
      _bindSamplerUniformToChannel(XX, RX) {
        const CX = this._boundUniforms[XX];
        CX && CX._currentState !== RX && (this._gl.uniform1i(CX, RX), CX._currentState = RX)
      }
      _getTextureWrapMode(XX) {
        switch (XX) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(XX, RX) {
        let CX, fX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          aX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!RX) return null != this._boundTexturesCache[XX] && (this._activeChannel = XX, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.zN > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (RX.video) {
          this._activeChannel = XX;
          const CX = RX.getInternalTexture();
          CX && (CX._associatedChannel = XX), RX.update()
        } else if (4 === RX.delayLoadState) return RX.delayLoad(), !1;
        CX = aX ? RX.depthStencilTexture : RX.isReady() ? RX.getInternalTexture() : RX.isCube ? this.emptyCubeTexture : RX.is3D ? this.emptyTexture3D : RX.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !fX && CX && (CX._associatedChannel = XX);
        let nX = !0;
        this._boundTexturesCache[XX] === CX && (fX || this._bindSamplerUniformToChannel(CX._associatedChannel, XX), nX = !1), this._activeChannel = XX;
        const AX = this._getTextureTarget(CX);
        if (nX && this._bindTextureDirectly(AX, CX, fX), CX && !CX.isMultiview) {
          if (CX.isCube && CX._cachedCoordinatesMode !== RX.coordinatesMode) {
            CX._cachedCoordinatesMode = RX.coordinatesMode;
            const XX = 3 !== RX.coordinatesMode && 5 !== RX.coordinatesMode ? 1 : 0;
            RX.wrapU = XX, RX.wrapV = XX
          }
          CX._cachedWrapU !== RX.wrapU && (CX._cachedWrapU = RX.wrapU, this._setTextureParameterInteger(AX, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(RX.wrapU), CX)), CX._cachedWrapV !== RX.wrapV && (CX._cachedWrapV = RX.wrapV, this._setTextureParameterInteger(AX, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(RX.wrapV), CX)), CX.is3D && CX._cachedWrapR !== RX.wrapR && (CX._cachedWrapR = RX.wrapR, this._setTextureParameterInteger(AX, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(RX.wrapR), CX)), this._setAnisotropicLevel(AX, CX, RX.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(XX, RX, CX, fX) {
        if (void 0 !== XX && RX) {
          this._textureUnits && this._textureUnits.length === CX.length || (this._textureUnits = new Int32Array(CX.length));
          for (let RX = 0; RX < CX.length; RX++) {
            const fX = CX[RX].getInternalTexture();
            fX ? (this._textureUnits[RX] = XX + RX, fX._associatedChannel = XX + RX) : this._textureUnits[RX] = -1
          }
          this._gl.uniform1iv(RX, this._textureUnits);
          for (let XX = 0; XX < CX.length; XX++) this._setTexture(this._textureUnits[XX], CX[XX], !0)
        }
      }
      _setAnisotropicLevel(XX, RX, CX) {
        const fX = this._caps.textureAnisotropicFilterExtension;
        11 !== RX.samplingMode && 3 !== RX.samplingMode && 2 !== RX.samplingMode && (CX = 1), fX && RX._cachedAnisotropicFilteringLevel !== CX && (this._setTextureParameterFloat(XX, fX.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(CX, this._caps.maxAnisotropy), RX), RX._cachedAnisotropicFilteringLevel = CX)
      }
      _setTextureParameterFloat(XX, RX, CX, fX) {
        this._bindTextureDirectly(XX, fX, !0, !0), this._gl.texParameterf(XX, RX, CX)
      }
      _setTextureParameterInteger(XX, RX, CX, fX) {
        fX && this._bindTextureDirectly(XX, fX, !0, !0), this._gl.texParameteri(XX, RX, CX)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let XX = 0; XX < this._caps.maxVertexAttribs; XX++) this.disableAttributeByIndex(XX)
        } else
          for (let XX = 0, RX = this._vertexAttribArraysEnabled.length; XX < RX; XX++) XX >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[XX] || this.disableAttributeByIndex(XX)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, iX.j)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, aX.z)(this._gl)
      }
      attachContextLostEvent(XX) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", XX, !1)
      }
      attachContextRestoredEvent(XX) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", XX, !1)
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
      _canRenderToFramebuffer(XX) {
        const RX = this._gl;
        for (; RX.getError() !== RX.NO_ERROR;);
        let CX = !0;
        const fX = RX.createTexture();
        RX.bindTexture(RX.TEXTURE_2D, fX), RX.texImage2D(RX.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(XX), 1, 1, 0, RX.RGBA, this._getWebGLTextureType(XX), null), RX.texParameteri(RX.TEXTURE_2D, RX.TEXTURE_MIN_FILTER, RX.NEAREST), RX.texParameteri(RX.TEXTURE_2D, RX.TEXTURE_MAG_FILTER, RX.NEAREST);
        const aX = RX.createFramebuffer();
        RX.bindFramebuffer(RX.FRAMEBUFFER, aX), RX.framebufferTexture2D(RX.FRAMEBUFFER, RX.COLOR_ATTACHMENT0, RX.TEXTURE_2D, fX, 0);
        const nX = RX.checkFramebufferStatus(RX.FRAMEBUFFER);
        if (CX = CX && nX === RX.FRAMEBUFFER_COMPLETE, CX = CX && RX.getError() === RX.NO_ERROR, CX && (RX.clear(RX.COLOR_BUFFER_BIT), CX = CX && RX.getError() === RX.NO_ERROR), CX) {
          RX.bindFramebuffer(RX.FRAMEBUFFER, null);
          const XX = RX.RGBA,
            fX = RX.UNSIGNED_BYTE,
            aX = new Uint8Array(4);
          RX.readPixels(0, 0, 1, 1, XX, fX, aX), CX = CX && RX.getError() === RX.NO_ERROR
        }
        for (RX.deleteTexture(fX), RX.deleteFramebuffer(aX), RX.bindFramebuffer(RX.FRAMEBUFFER, null); !CX && RX.getError() !== RX.NO_ERROR;);
        return CX
      }
      _getWebGLTextureType(XX) {
        if (1 === this._webGLVersion) {
          switch (XX) {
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
        switch (XX) {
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
      _getInternalFormat(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = RX ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (XX) {
          case 0:
            CX = this._gl.ALPHA;
            break;
          case 1:
            CX = this._gl.LUMINANCE;
            break;
          case 2:
            CX = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            CX = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            CX = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            CX = RX ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            CX = RX ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (XX) {
          case 8:
            CX = this._gl.RED_INTEGER;
            break;
          case 9:
            CX = this._gl.RG_INTEGER;
            break;
          case 10:
            CX = this._gl.RGB_INTEGER;
            break;
          case 11:
            CX = this._gl.RGBA_INTEGER
        }
        return CX
      }
      _getRGBABufferInternalSizedFormat(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== RX) switch (RX) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return CX ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (XX) {
          case 3:
            switch (RX) {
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
            switch (RX) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return CX ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return CX ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (RX) {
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
            switch (RX) {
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
            switch (RX) {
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
            switch (RX) {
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
            switch (RX) {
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
            switch (RX) {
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
            switch (RX) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return CX ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(XX, RX, CX, fX) {
        let aX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          nX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const iX = aX ? 4 : 3,
          LX = aX ? this._gl.RGBA : this._gl.RGB,
          cX = CX * fX * iX;
        if (AX) {
          if (AX.length < cX) return oX.e.Error(`Data buffer is too small to store the read pixels (${AX.length} should be more than ${cX})`), Promise.resolve(AX)
        } else AX = new Uint8Array(cX);
        return nX && this.flushFramebuffer(), this._gl.readPixels(XX, RX, CX, fX, LX, this._gl.UNSIGNED_BYTE, AX), Promise.resolve(AX)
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
          const XX = nX.e._CreateCanvas(1, 1),
            RX = XX.getContext("webgl") || XX.getContext("experimental-webgl");
          this._IsSupported = null != RX && !!globalThis.WebGLRenderingContext
        } catch (XX) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const XX = nX.e._CreateCanvas(1, 1),
            RX = XX.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || XX.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !RX
        } catch (XX) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    jX._TempClearColorUint32 = new Uint32Array(4), jX._TempClearColorInt32 = new Int32Array(4), jX._TempClearColorFloat32 = new Float32Array(4), jX.ExceptionList = [{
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
    }], jX._ConcatenateShader = eX.d, jX._IsSupported = null, jX._HasMajorPerformanceCaveat = null
  },
  42154: (XX, RX, CX) => {
    var fX;
    CX.d(RX, {
        e: () => aX
      }),
      function(XX) {
        XX[XX.PointerMove = 0] = "PointerMove", XX[XX.PointerDown = 1] = "PointerDown", XX[XX.PointerUp = 2] = "PointerUp"
      }(fX || (fX = {}));
    class aX {}
    aX.DOM_DELTA_PIXEL = 0, aX.DOM_DELTA_LINE = 1, aX.DOM_DELTA_PAGE = 2
  },
  42150: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      e: () => nX,
      h: () => aX
    });
    class fX {}
    fX.KEYDOWN = 1, fX.KEYUP = 2;
    class aX {
      constructor(XX, RX) {
        this.type = XX, this.event = RX
      }
    }
    class nX extends aX {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(XX) {
        this.skipOnKeyboardObservable = XX
      }
      constructor(XX, RX) {
        super(XX, RX), this.type = XX, this.event = RX, this.skipOnKeyboardObservable = !1
      }
    }
  },
  42147: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      f: () => AX,
      h: () => oX
    });
    var fX = CX(38547);
    class aX {}
    aX.POINTERDOWN = 1, aX.POINTERUP = 2, aX.POINTERMOVE = 4, aX.POINTERWHEEL = 8, aX.POINTERPICK = 16, aX.POINTERTAP = 32, aX.POINTERDOUBLETAP = 64;
    class nX {
      constructor(XX, RX) {
        this.type = XX, this.event = RX
      }
    }
    class AX extends nX {
      constructor(XX, RX, CX, aX) {
        super(XX, RX), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new fX.n(CX, aX)
      }
    }
    class oX extends nX {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(XX, RX), this._pickInfo = CX, this._inputManager = fX
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  42165: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    class fX {
      static CompareLightsPriority(XX, RX) {
        return XX.shadowEnabled !== RX.shadowEnabled ? (RX.shadowEnabled ? 1 : 0) - (XX.shadowEnabled ? 1 : 0) : RX.renderPriority - XX.renderPriority
      }
    }
    fX.FALLOFF_DEFAULT = 0, fX.FALLOFF_PHYSICAL = 1, fX.FALLOFF_GLTF = 2, fX.FALLOFF_STANDARD = 3, fX.LIGHTMAP_DEFAULT = 0, fX.LIGHTMAP_SPECULAR = 1, fX.LIGHTMAP_SHADOWSONLY = 2, fX.INTENSITYMODE_AUTOMATIC = 0, fX.INTENSITYMODE_LUMINOUSPOWER = 1, fX.INTENSITYMODE_LUMINOUSINTENSITY = 2, fX.INTENSITYMODE_ILLUMINANCE = 3, fX.INTENSITYMODE_LUMINANCE = 4, fX.LIGHTTYPEID_POINTLIGHT = 0, fX.LIGHTTYPEID_DIRECTIONALLIGHT = 1, fX.LIGHTTYPEID_SPOTLIGHT = 2, fX.LIGHTTYPEID_HEMISPHERICLIGHT = 3, fX.LIGHTTYPEID_RECT_AREALIGHT = 4, fX.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  41806: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX
    });
    var fX, aX = CX(38580),
      nX = CX(41815);
    ! function(XX) {
      XX[XX.Unknown = 0] = "Unknown", XX[XX.Url = 1] = "Url", XX[XX.Temp = 2] = "Temp", XX[XX.Raw = 3] = "Raw", XX[XX.Dynamic = 4] = "Dynamic", XX[XX.RenderTarget = 5] = "RenderTarget", XX[XX.MultiRenderTarget = 6] = "MultiRenderTarget", XX[XX.Cube = 7] = "Cube", XX[XX.CubeRaw = 8] = "CubeRaw", XX[XX.CubePrefiltered = 9] = "CubePrefiltered", XX[XX.Raw3D = 10] = "Raw3D", XX[XX.Raw2DArray = 11] = "Raw2DArray", XX[XX.DepthStencil = 12] = "DepthStencil", XX[XX.CubeRawRGBD = 13] = "CubeRawRGBD", XX[XX.Depth = 14] = "Depth", XX[XX.External = 15] = "External"
    }(fX || (fX = {}));
    class AX extends nX.c {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(XX) {
        this._useMipMaps = XX
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(XX) {
        this._uniqueId = XX
      }
      gG() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new aX.d, this.onErrorObservable = new aX.d, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = XX, this._source = RX, this._uniqueId = AX._Counter++, CX || (this._hardwareTexture = XX._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, XX, RX, CX), this.width = XX, this.height = RX, this.depth = CX, this.baseWidth = XX, this.baseHeight = RX, this.baseDepth = CX, this._size = XX * RX * CX
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const XX = this.onRebuildCallback(this),
            RX = RX => {
              RX._swapAndDie(this, !1), this.isReady = XX.isReady
            };
          return void(XX.isAsync ? XX.proxy.then(RX) : RX(XX.proxy))
        }
        let XX;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(XX = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (XX => {
              XX._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (XX = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), XX._swapAndDie(this, !1), this._bufferViewArray)
              for (let XX = 0; XX < this._bufferViewArray.length; XX++) {
                const RX = this._bufferViewArray[XX];
                RX && this._engine.updateRawTexture(this, RX, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, XX)
              }
            this.isReady = !0;
            break;
          case 10:
            XX = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), XX._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (XX = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), XX._swapAndDie(this, !1), this._bufferViewArray)
              for (let XX = 0; XX < this._bufferViewArray.length; XX++) {
                const RX = this._bufferViewArray[XX];
                RX && this._engine.updateRawTexture2DArray(this, RX, this.format, this.invertY, this._compression, this.type, XX)
              }
            this.isReady = !0;
            break;
          case 4:
            XX = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), XX._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(XX = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              XX._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            XX = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), XX._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return XX = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (XX => {
              XX && XX._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(XX._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(XX._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), XX._hardwareTexture = this._hardwareTexture, XX._setUniqueId(AX._Counter++), RX && (XX._isRGBD = this._isRGBD), this._lodTextureHigh && (XX._lodTextureHigh && XX._lodTextureHigh.dispose(), XX._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (XX._lodTextureMid && XX._lodTextureMid.dispose(), XX._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (XX._lodTextureLow && XX._lodTextureLow.dispose(), XX._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (XX._irradianceTexture && XX._irradianceTexture.dispose(), XX._irradianceTexture = this._irradianceTexture);
        const CX = this._engine.getLoadedTexturesCache();
        let fX = CX.indexOf(this); - 1 !== fX && CX.splice(fX, 1), fX = CX.indexOf(XX), -1 === fX && CX.push(XX)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    AX._Counter = 0
  },
  41922: (XX, RX, CX) => {
    function fX(XX) {
      return 13 === XX || 14 === XX || 15 === XX || 16 === XX || 17 === XX || 18 === XX || 19 === XX
    }

    function aX(XX) {
      return 8 === XX || 9 === XX || 10 === XX || 11 === XX
    }

    function nX(XX) {
      return 0 === XX || 5 === XX || 7 === XX || 11 === XX
    }

    function AX(XX) {
      return 13 === XX || 17 === XX || 18 === XX || 19 === XX
    }
    CX.d(RX, {
      c: () => AX,
      f: () => fX,
      j: () => aX,
      n: () => nX
    })
  },
  41815: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    class fX {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(XX) {
        this._cachedWrapU = XX
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(XX) {
        this._cachedWrapV = XX
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(XX) {
        this._cachedWrapR = XX
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(XX) {
        this._cachedAnisotropicFilteringLevel = XX
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(XX) {
        this._comparisonFunction = XX
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(XX) {
        this._useMipMaps = XX
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = XX, this._cachedWrapV = RX, this._cachedWrapR = CX, this._cachedAnisotropicFilteringLevel = fX, this.samplingMode = aX, this._comparisonFunction = nX, this
      }
      compareSampler(XX) {
        return this._cachedWrapU === XX._cachedWrapU && this._cachedWrapV === XX._cachedWrapV && this._cachedWrapR === XX._cachedWrapR && this._cachedAnisotropicFilteringLevel === XX._cachedAnisotropicFilteringLevel && this.samplingMode === XX.samplingMode && this._comparisonFunction === XX._comparisonFunction && this._useMipMaps === XX._useMipMaps
      }
    }
  },
  42086: (XX, RX, CX) => {
    function fX(XX) {
      XX.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  41894: (XX, RX, CX) => {
    function fX(XX) {
      return void 0 === XX.getPipelineContext
    }
    CX.d(RX, {
      d: () => fX
    })
  },
  42292: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    var fX = CX(41873);
    class aX {
      static GetEffect(XX) {
        return void 0 === XX.getPipelineContext ? XX.effect : XX
      }
      constructor(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = XX.createDrawContext(), RX && (this.materialContext = XX.createMaterialContext())
      }
      setEffect(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        CX || this.effect === XX || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = XX, void 0 !== RX && (this.defines = RX), CX && this.drawContext?.reset()
      }
      dispose() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const RX = this.effect;
          XX ? RX.dispose() : fX.c.SetImmediate((() => {
            RX.gG().onEndFrameObservable.addOnce((() => {
              RX.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  41831: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => dX,
      g: () => PX,
      j: () => LX,
      k: () => cX
    });
    var fX = CX(41840),
      aX = CX(41847),
      nX = CX(41826),
      AX = CX(40278),
      oX = CX(41868),
      iX = CX(41854);

    function LX(XX, RX) {
      return (0, aX.C)(RX).cachedPipelines[XX]
    }

    function cX(XX) {
      const RX = XX._name,
        CX = XX.context;
      if (RX && CX) {
        const XX = (0, aX.C)(CX),
          fX = XX.cachedPipelines[RX];
        fX?.dispose(), delete XX.cachedPipelines[RX]
      }
    }

    function dX(XX, RX, CX, aX, nX, AX, iX) {
      let LX, cX;
      const dX = (0, fX.j)() ? AX?.getHostDocument() : null;
      LX = "string" === typeof RX ? RX : "string" === typeof RX.vertexSource ? "source:" + RX.vertexSource : "string" === typeof RX.vertexElement ? dX?.getElementById(RX.vertexElement) || RX.vertexElement : RX.vertex || RX, cX = "string" === typeof RX ? RX : "string" === typeof RX.fragmentSource ? "source:" + RX.fragmentSource : "string" === typeof RX.fragmentElement ? dX?.getElementById(RX.fragmentElement) || RX.fragmentElement : RX.fragment || RX;
      const PX = [void 0, void 0],
        GX = () => {
          if (PX[0] && PX[1]) {
            const [fX, LX] = PX;
            (0, oX.f)(XX), (0, oX.k)(fX, XX, ((fX, cX) => {
              iX && (iX._vertexSourceCodeBeforeMigration = cX), CX && (fX = CX("vertex", fX)), XX.isFragment = !0, (0, oX.k)(LX, XX, ((AX, LX) => {
                iX && (iX._fragmentSourceCodeBeforeMigration = LX), CX && (AX = CX("fragment", AX));
                const cX = (0, oX.c)(fX, AX, XX);
                XX = null;
                const dX = function(XX, RX, CX, fX) {
                  if (CX) {
                    return {
                      vertexSourceCode: (1 === fX ? "//" : "") + "#define SHADER_NAME vertex:" + (CX.vertexElement || CX.vertex || CX.spectorName || CX) + "\n" + XX,
                      fragmentSourceCode: (1 === fX ? "//" : "") + "#define SHADER_NAME fragment:" + (CX.fragmentElement || CX.fragment || CX.spectorName || CX) + "\n" + RX
                    }
                  }
                  return {
                    vertexSourceCode: XX,
                    fragmentSourceCode: RX
                  }
                }(cX.vertexCode, cX.fragmentCode, RX, nX);
                aX?.(dX.vertexSourceCode, dX.fragmentSourceCode)
              }), AX)
            }), AX)
          }
        };
      hX(LX, "Vertex", "", (XX => {
        iX && (iX._rawVertexSourceCode = XX), PX[0] = XX, GX()
      }), nX), hX(cX, "Fragment", "Pixel", (XX => {
        iX && (iX._rawFragmentSourceCode = XX), PX[1] = XX, GX()
      }), nX)
    }

    function hX(XX, RX, CX, aX, AX, oX) {
      if ("undefined" !== typeof HTMLElement && XX instanceof HTMLElement) {
        return void aX((0, fX.d)(XX))
      }
      if ("source:" === XX.substring(0, 7)) return void aX(XX.substring(7));
      if ("base64:" === XX.substring(0, 7)) {
        return void aX(window.atob(XX.substring(7)))
      }
      const LX = nX.d.GetShadersStore(AX);
      if (LX[XX + RX + "Shader"]) return void aX(LX[XX + RX + "Shader"]);
      if (CX && LX[XX + CX + "Shader"]) return void aX(LX[XX + CX + "Shader"]);
      let cX;
      if (cX = "." === XX[0] || "/" === XX[0] || XX.indexOf("http") > -1 ? XX : nX.d.GetShadersRepository(AX) + XX, !(oX = oX || iX.g)) throw new Error("loadFileInjection is not defined");
      oX(cX + "." + RX.toLowerCase() + ".fx", aX)
    }
    const PX = (XX, RX, CX, fX) => {
      try {
        const nX = XX.context ? (0, aX.C)(XX.context) : null;
        nX && (nX.disableParallelShaderCompile = XX.disableParallelCompilation);
        const AX = XX.existingPipelineContext || RX(XX.shaderProcessingContext);
        return AX._name = XX.name, XX.name && nX && (nX.cachedPipelines[XX.name] = AX), CX(AX, XX.vertex, XX.fragment, !!XX.createAsRaw, "", "", XX.rebuildRebind, XX.defines, XX.transformFeedbackVaryings, "", (() => {
          fX(AX, (() => {
            XX.onRenderingStateCompiled?.(AX)
          }))
        })), AX
      } catch (nX) {
        throw AX.e.Error("Error compiling effect"), nX
      }
    }
  },
  41821: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => iX
    });
    var fX = CX(38580),
      aX = CX(40278),
      nX = CX(41826),
      AX = CX(41831),
      oX = CX(41873);
    class iX {
      static get ShadersRepository() {
        return nX.d.ShadersRepository
      }
      static set ShadersRepository(XX) {
        nX.d.ShadersRepository = XX
      }
      get mp() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new fX.d), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(XX, RX, CX) {
        let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          nX = arguments.length > 4 ? arguments[4] : void 0,
          oX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          LX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          cX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          dX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          hX = arguments.length > 9 ? arguments[9] : void 0,
          PX = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          GX = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          NX = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new fX.d, this.onErrorObservable = new fX.d, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = XX, this._key = PX;
        const eX = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let bX;
        if (RX.attributes) {
          const XX = RX;
          if (this._engine = CX, this._attributesNames = XX.attributes, this._uniformsNames = XX.uniformsNames.concat(XX.samplers), this._samplerList = XX.samplers.slice(), this.defines = XX.defines, this.onError = XX.onError, this.onCompiled = XX.onCompiled, this._fallbacks = XX.fallbacks, this._indexParameters = XX.indexParameters, this._transformFeedbackVaryings = XX.transformFeedbackVaryings || null, this._multiTarget = !!XX.multiTarget, this._shaderLanguage = XX.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!XX.disableParallelShaderCompilation, XX.uniformBuffersNames) {
            this._uniformBuffersNamesList = XX.uniformBuffersNames.slice();
            for (let RX = 0; RX < XX.uniformBuffersNames.length; RX++) this._uniformBuffersNames[XX.uniformBuffersNames[RX]] = RX
          }
          this._processFinalCode = XX.processFinalCode ?? null, this._processCodeAfterIncludes = XX.processCodeAfterIncludes ?? void 0, NX = XX.extraInitializationsAsync, bX = XX.existingPipelineContext
        } else this._engine = nX, this.defines = null == oX ? "" : oX, this._uniformsNames = CX.concat(aX), this._samplerList = aX ? aX.slice() : [], this._attributesNames = RX, this._uniformBuffersNamesList = [], this._shaderLanguage = GX, this.onError = dX, this.onCompiled = cX, this._indexParameters = hX, this._fallbacks = LX;
        "WEBGL2" === this._engine.shaderPlatformName && (bX = (0, AX.j)(eX, this._engine._gl) ?? bX), this._attributeLocationByName = {}, this.uniqueId = iX._UniqueIdSeed++, bX ? (this._pipelineContext = bX, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, NX).catch((XX => {
          const RX = XX?.message ?? String(XX),
            CX = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${RX}`);
          XX && "string" === typeof XX.stack && (CX.stack = `${CX.message}\nCaused by: ${XX.stack}`), this._processCompilationErrors(CX)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.mp || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fX = arguments.length > 3 ? arguments[3] : void 0;
        fX && await fX(), this._processingContext = CX || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const aX = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: XX ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: nX.d.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: nX.d.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          bfX: this._engine.bfX,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, AX.c)(aX, this.name, this._processFinalCode, ((XX, CX) => {
          this._vertexSourceCode = XX, this._fragmentSourceCode = CX, this._prepareEffect(RX)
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
        return !!this._engine.mp || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      gG() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(XX) {
        return this._attributes[XX]
      }
      getAttributeLocationByName(XX) {
        return this._attributeLocationByName[XX]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(XX) {
        return this._uniformsNames.indexOf(XX)
      }
      getUniform(XX) {
        return this._uniforms[XX]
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
        return await new Promise((XX => {
          this.executeWhenCompiled(XX)
        }))
      }
      executeWhenCompiled(XX) {
        this.isReady() ? XX(this) : (this.onCompileObservable.add((RX => {
          XX(RX)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(XX) {
        (0, oX.f)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (RX => {
          this._processCompilationErrors(RX, XX)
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
            bfX: this._engine.bfX,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(XX, RX, CX, fX) {
        this._isReady = !1, this._vertexSourceCodeOverride = XX, this._fragmentSourceCodeOverride = RX, this.onError = (XX, RX) => {
          fX && fX(RX)
        }, this.onCompiled = () => {
          const XX = this.gG().scenes;
          if (XX)
            for (let RX = 0; RX < XX.length; RX++) XX[RX].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(CX)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(XX) {
        if (this._pipelineContext = XX, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let RX = 0; RX < this._attributesNames.length; RX++) {
            const XX = this._attributesNames[RX];
            this._attributeLocationByName[XX] = this._attributes[RX]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), iX.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = this._pipelineContext;
        this._isReady = !1;
        try {
          const CX = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            fX = CX ? null : this.defines,
            aX = CX ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            nX = CX ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            oX = this._engine;
          this._pipelineContext = (0, AX.g)({
            existingPipelineContext: XX ? RX : null,
            vertex: aX,
            fragment: nX,
            context: "WEBGL2" === oX.shaderPlatformName || "WEBGL1" === oX.shaderPlatformName ? oX._gl : void 0,
            rebuildRebind: (XX, RX, CX, fX) => this._rebuildProgram(XX, RX, CX, fX),
            defines: fX,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: CX,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: CX => {
              RX && !XX && this._engine._deletePipelineContext(RX), CX && this._onRenderingStateCompiled(CX)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(RX)
        } catch (CX) {
          this._processCompilationErrors(CX, RX)
        }
      }
      _getShaderCodeAndErrorLine(XX, RX, CX) {
        const fX = CX ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let aX = null;
        if (RX && XX) {
          const nX = RX.match(fX);
          if (nX && 2 === nX.length) {
            const RX = parseInt(nX[1]),
              fX = XX.split("\n", -1);
            fX.length >= RX && (aX = `Offending line [${RX}] in ${CX?"fragment":"vertex"} code: ${fX[RX-1]}`)
          }
        }
        return [XX, aX]
      }
      _processCompilationErrors(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof XX?.stack ? XX.stack : XX?.message ?? String(XX);
        const CX = this._attributesNames,
          fX = this._fallbacks;
        if (aX.e.Error("Unable to compile effect:"), aX.e.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), aX.e.Error(`Attributes: ${CX.join(" ")}`), aX.e.Error("Defines:\n" + this.defines), iX.LogShaderCodeOnCompilationError) {
          let XX, RX = null,
            CX = null;
          this._pipelineContext?._getVertexShaderCode() && ([XX, RX] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), XX && (aX.e.Error("Vertex code:"), aX.e.Error(XX))), this._pipelineContext?._getFragmentShaderCode() && ([XX, CX] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), XX && (aX.e.Error("Fragment code:"), aX.e.Error(XX))), RX && aX.e.Error(RX), CX && aX.e.Error(CX)
        }
        aX.e.Error("Error: " + this._compilationError);
        const nX = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        RX && (this._pipelineContext = RX, this._isReady = !0, nX()), fX ? (this._pipelineContext = null, fX.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, aX.e.Error("Trying next fallback."), this.defines = fX.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, nX(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, RX || nX())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(XX, RX) {
        this._engine._bindTexture(this._samplers[XX], RX, XX)
      }
      setTexture(XX, RX) {
        this._engine.setTexture(this._samplers[XX], this._uniforms[XX], RX, XX)
      }
      setTextureArray(XX, RX) {
        const CX = XX + "Ex";
        if (-1 === this._samplerList.indexOf(CX + "0")) {
          const fX = this._samplerList.indexOf(XX);
          for (let XX = 1; XX < RX.length; XX++) {
            const RX = CX + (XX - 1).toString();
            this._samplerList.splice(fX + XX, 0, RX)
          }
          let aX = 0;
          for (const XX of this._samplerList) this._samplers[XX] = aX, aX += 1
        }
        this._engine.setTextureArray(this._samplers[XX], this._uniforms[XX], RX, XX)
      }
      bindUniformBuffer(XX, RX) {
        const CX = this._uniformBuffersNames[RX];
        void 0 === CX || iX._BaseCache[CX] === XX && this._engine._features.useUBOBindingCache || (iX._BaseCache[CX] = XX, this._engine.bindUniformBufferBase(XX, CX, RX))
      }
      bindUniformBlock(XX, RX) {
        this._engine.bindUniformBlock(this._pipelineContext, XX, RX)
      }
      setInt(XX, RX) {
        return this._pipelineContext.setInt(XX, RX), this
      }
      setInt2(XX, RX, CX) {
        return this._pipelineContext.setInt2(XX, RX, CX), this
      }
      setInt3(XX, RX, CX, fX) {
        return this._pipelineContext.setInt3(XX, RX, CX, fX), this
      }
      setInt4(XX, RX, CX, fX, aX) {
        return this._pipelineContext.setInt4(XX, RX, CX, fX, aX), this
      }
      setIntArray(XX, RX) {
        return this._pipelineContext.setIntArray(XX, RX), this
      }
      setIntArray2(XX, RX) {
        return this._pipelineContext.setIntArray2(XX, RX), this
      }
      setIntArray3(XX, RX) {
        return this._pipelineContext.setIntArray3(XX, RX), this
      }
      setIntArray4(XX, RX) {
        return this._pipelineContext.setIntArray4(XX, RX), this
      }
      setUInt(XX, RX) {
        return this._pipelineContext.setUInt(XX, RX), this
      }
      setUInt2(XX, RX, CX) {
        return this._pipelineContext.setUInt2(XX, RX, CX), this
      }
      setUInt3(XX, RX, CX, fX) {
        return this._pipelineContext.setUInt3(XX, RX, CX, fX), this
      }
      setUInt4(XX, RX, CX, fX, aX) {
        return this._pipelineContext.setUInt4(XX, RX, CX, fX, aX), this
      }
      setUIntArray(XX, RX) {
        return this._pipelineContext.setUIntArray(XX, RX), this
      }
      setUIntArray2(XX, RX) {
        return this._pipelineContext.setUIntArray2(XX, RX), this
      }
      setUIntArray3(XX, RX) {
        return this._pipelineContext.setUIntArray3(XX, RX), this
      }
      setUIntArray4(XX, RX) {
        return this._pipelineContext.setUIntArray4(XX, RX), this
      }
      setFloatArray(XX, RX) {
        return this._pipelineContext.setArray(XX, RX), this
      }
      setFloatArray2(XX, RX) {
        return this._pipelineContext.setArray2(XX, RX), this
      }
      setFloatArray3(XX, RX) {
        return this._pipelineContext.setArray3(XX, RX), this
      }
      setFloatArray4(XX, RX) {
        return this._pipelineContext.setArray4(XX, RX), this
      }
      setArray(XX, RX) {
        return this._pipelineContext.setArray(XX, RX), this
      }
      setArray2(XX, RX) {
        return this._pipelineContext.setArray2(XX, RX), this
      }
      setArray3(XX, RX) {
        return this._pipelineContext.setArray3(XX, RX), this
      }
      setArray4(XX, RX) {
        return this._pipelineContext.setArray4(XX, RX), this
      }
      setMatrices(XX, RX) {
        return this._pipelineContext.setMatrices(XX, RX), this
      }
      setMatrix(XX, RX) {
        return this._pipelineContext.setMatrix(XX, RX), this
      }
      setMatrix3x3(XX, RX) {
        return this._pipelineContext.setMatrix3x3(XX, RX), this
      }
      setMatrix2x2(XX, RX) {
        return this._pipelineContext.setMatrix2x2(XX, RX), this
      }
      setFloat(XX, RX) {
        return this._pipelineContext.setFloat(XX, RX), this
      }
      setBool(XX, RX) {
        return this._pipelineContext.setInt(XX, RX ? 1 : 0), this
      }
      setVector2(XX, RX) {
        return this._pipelineContext.setVector2(XX, RX), this
      }
      setFloat2(XX, RX, CX) {
        return this._pipelineContext.setFloat2(XX, RX, CX), this
      }
      setVector3(XX, RX) {
        return this._pipelineContext.setVector3(XX, RX), this
      }
      setFloat3(XX, RX, CX, fX) {
        return this._pipelineContext.setFloat3(XX, RX, CX, fX), this
      }
      setVector4(XX, RX) {
        return this._pipelineContext.setVector4(XX, RX), this
      }
      setQuaternion(XX, RX) {
        return this._pipelineContext.setQuaternion(XX, RX), this
      }
      setFloat4(XX, RX, CX, fX, aX) {
        return this._pipelineContext.setFloat4(XX, RX, CX, fX, aX), this
      }
      setColor3(XX, RX) {
        return this._pipelineContext.setColor3(XX, RX), this
      }
      setColor4(XX, RX, CX) {
        return this._pipelineContext.setColor4(XX, RX, CX), this
      }
      setDirectColor4(XX, RX) {
        return this._pipelineContext.setDirectColor4(XX, RX), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (iX.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, AX.k)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        RX && (nX.d.GetShadersStore(fX)[`${XX}PixelShader`] = RX), CX && (nX.d.GetShadersStore(fX)[`${XX}VertexShader`] = CX)
      }
      static ResetCache() {
        iX._BaseCache = {}
      }
    }
    iX.LogShaderCodeOnCompilationError = !0, iX.PersistentMode = !1, iX.AutomaticallyClearCodeCache = !1, iX._UniqueIdSeed = 0, iX._BaseCache = {}, iX.ShadersStore = nX.d.ShadersStore, iX.IncludesShadersStore = nX.d.IncludesShadersStore
  },
  42127: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => cX,
      f: () => zX,
      j: () => SX
    });
    var fX = CX(41821),
      aX = CX(38547),
      nX = CX(38586),
      AX = CX(42100);
    const oX = new aX.b,
      iX = new aX.b,
      LX = new aX.b,
      cX = {
        Bx: () => {},
        eyeAtCamera: !0
      };

    function dX(XX, RX, CX) {
      const fX = CX.CaX(),
        aX = RX.CaX();
      for (let nX = 0; nX < 16; nX++) fX[nX] = aX[nX];
      return fX[12] -= XX.x, fX[13] -= XX.y, fX[14] -= XX.z, CX.markAsUpdated(), CX
    }

    function hX(XX, RX, CX) {
      return (0, nX.g)(RX, iX), dX(XX, iX, LX), (0, nX.g)(LX, CX), CX
    }

    function PX(XX, RX, CX) {
      if (!cX.eyeAtCamera) return hX(XX, RX, CX);
      const fX = CX.CaX(),
        aX = RX.CaX();
      for (let nX = 0; nX < 16; nX++) fX[nX] = aX[nX];
      return fX[12] = 0, fX[13] = 0, fX[14] = 0, CX.markAsUpdated(), CX
    }

    function GX(XX, RX, CX, fX) {
      return (0, nX.m)(PX(XX, RX, fX), CX, fX), fX
    }

    function NX(XX, RX, CX, fX) {
      return (0, nX.g)(CX, iX), (0, nX.m)(RX, iX, LX), dX(XX, LX, iX), PX(XX, CX, LX), (0, nX.m)(iX, LX, fX), fX
    }

    function eX(XX, RX, CX, fX, aX, AX) {
      return (0, nX.g)(CX, iX), (0, nX.m)(RX, iX, LX), dX(XX, LX, iX), GX(XX, fX, aX, LX), (0, nX.m)(iX, LX, AX), AX
    }

    function bX(XX, RX) {
      const CX = cX.Bx();
      if (!CX || oX === RX) return RX;
      oX.updateFlag = RX.updateFlag;
      const fX = CX.floatingOriginOffset;
      switch (XX) {
        case "world":
          return dX(fX, RX, oX);
        case "view":
          return PX(fX, RX, oX);
        case "worldView":
          return NX(fX, RX, CX.getViewMatrix(), oX);
        case "viewProjection":
          return GX(fX, CX.getViewMatrix(), CX.getProjectionMatrix(), oX);
        case "worldViewProjection":
          return eX(fX, RX, CX.getTransformMatrix(), CX.getViewMatrix(), CX.getProjectionMatrix(), oX);
        default:
          if (XX.startsWith("u_")) {
            const aX = XX.toLowerCase();
            if (aX.startsWith("u_worldviewprojection")) return eX(fX, RX, CX.getTransformMatrix(), CX.getViewMatrix(), CX.getProjectionMatrix(), oX);
            if (aX.startsWith("u_viewprojection")) return GX(fX, CX.getViewMatrix(), CX.getProjectionMatrix(), oX);
            if (aX.startsWith("u_worldview")) return NX(fX, RX, CX.getViewMatrix(), oX);
            if (aX.startsWith("u_world")) return dX(fX, RX, oX);
            if (aX.startsWith("u_view")) return PX(fX, RX, oX)
          }
          return RX
      }
    }
    const QX = AX.e,
      TX = fX.c,
      uX = QX.prototype._updateMatrixForUniform,
      jX = fX.c.prototype.setMatrix;

    function SX() {
      fX.c.prototype.setMatrix = jX, TX._setMatrixOverride = void 0, QX.prototype._updateMatrixForUniform = uX, QX.prototype._updateMatrixForUniformOverride = void 0
    }

    function zX() {
      TX.prototype._setMatrixOverride = jX, TX.prototype.setMatrix = function(XX, RX) {
        return this._setMatrixOverride(XX, bX(XX, RX)), this
      }, QX.prototype._updateMatrixForUniformOverride = uX, QX.prototype._updateMatrixForUniform = function(XX, RX) {
        this._updateMatrixForUniformOverride(XX, bX(XX, RX))
      }
    }
  },
  42092: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      g: () => aX
    });
    var fX = CX(42086);

    function aX(XX, RX) {
      RX.WHITEBALANCE && XX.push("whiteBalanceMatrix"), RX.EXPOSURE && XX.push("exposureLinear"), RX.CONTRAST && XX.push("contrast"), RX.COLORGRADING && XX.push("colorTransformSettings"), (RX.VIGNETTE || RX.DITHER) && XX.push("vInverseScreenSize"), RX.VIGNETTE && (XX.push("vignetteSettings1"), XX.push("vignetteSettings2")), RX.COLORCURVES && (0, fX.e)(XX), RX.DITHER && XX.push("ditherIntensity")
    }

    function nX(XX, RX) {
      RX.COLORGRADING && XX.push("txColorTransform")
    }
  },
  42079: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => BX,
      f: () => UX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(38580),
      AX = CX(38664),
      oX = CX(38584),
      iX = CX(38547);
    const LX = [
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
      cX = 1e6 / LX[LX.length - 1][0],
      dX = 150;

    function hX(XX, RX) {
      const CX = Number.isNaN(XX) ? cX : Math.max(XX, cX),
        fX = (0, oX.Clamp)(1e6 / CX, LX[0][0], LX[LX.length - 1][0]);
      let aX = 0,
        nX = LX.length - 1;
      for (; nX - aX > 1;) {
        const XX = aX + nX >> 1;
        LX[XX][0] <= fX ? aX = XX : nX = XX
      }
      const AX = aX,
        [hX, PX, GX, NX] = LX[AX],
        [eX, bX, QX, TX] = LX[AX + 1],
        uX = (fX - hX) / (eX - hX),
        jX = iX.n.Lerp(new iX.n(PX, GX), new iX.n(bX, QX), uX),
        SX = iX.n.Normalize(new iX.n(1, NX)),
        zX = iX.n.Normalize(new iX.n(1, TX)),
        WX = iX.n.Normalize(iX.n.Lerp(SX, zX, uX)),
        ZX = (0, oX.Clamp)(RX, -150, dX);
      jX.QaX(WX.scale(ZX / 3e3));
      const JX = 2 * jX.x - 8 * jX.y + 4,
        pX = 3 * jX.x / JX,
        BX = 2 * jX.y / JX;
      return new iX.r(pX / BX, 1, (1 - pX - BX) / BX)
    }
    const PX = iX.b.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      GX = iX.b.Invert(PX);

    function NX(XX, RX) {
      const CX = RX > 0 ? XX / RX : 10;
      return (0, oX.Clamp)(CX, .1, 10)
    }

    function eX(XX, RX) {
      const CX = iX.r.TransformNormal(XX, PX),
        fX = iX.r.TransformNormal(RX, PX),
        aX = iX.b.FromArray([NX(fX.x, CX.x), 0, 0, 0, 0, NX(fX.y, CX.y), 0, 0, 0, 0, NX(fX.z, CX.z), 0, 0, 0, 0, 1]);
      return PX.multiply(aX).multiply(GX)
    }
    const bX = new iX.r(.95047, 1, 1.08883),
      QX = iX.b.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(eX(bX, hX(6500, 0))),
      TX = iX.b.Invert(QX),
      uX = iX.r.TransformNormal(new iX.r(1, 1, 1), QX);
    var jX = CX(41994),
      SX = CX(42086);
    let zX = (() => {
      var XX;
      let RX, CX, nX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX = [],
        bX = [],
        QX = [],
        TX = [],
        uX = [],
        zX = [],
        WX = [],
        ZX = [],
        JX = [],
        pX = [],
        BX = [],
        VX = [],
        MX = [],
        UX = [],
        FX = [],
        xX = [],
        yX = [],
        kX = [],
        mX = [],
        vX = [],
        KX = [],
        qX = [],
        lX = [],
        YX = [];
      return XX = class {
        constructor() {
          this._dirty = !0, this._tempColor = new AX.d(0, 0, 0, 0), this._globalCurve = new AX.d(0, 0, 0, 0), this._highlightsCurve = new AX.d(0, 0, 0, 0), this._midtonesCurve = new AX.d(0, 0, 0, 0), this._shadowsCurve = new AX.d(0, 0, 0, 0), this._positiveCurve = new AX.d(0, 0, 0, 0), this._negativeCurve = new AX.d(0, 0, 0, 0), this._globalHue = (0, fX.k)(this, eX, 30), this._globalDensity = ((0, fX.k)(this, bX), (0, fX.k)(this, QX, 0)), this._globalSaturation = ((0, fX.k)(this, TX), (0, fX.k)(this, uX, 0)), this._globalExposure = ((0, fX.k)(this, zX), (0, fX.k)(this, WX, 0)), this._highlightsHue = ((0, fX.k)(this, ZX), (0, fX.k)(this, JX, 30)), this._highlightsDensity = ((0, fX.k)(this, pX), (0, fX.k)(this, BX, 0)), this._highlightsSaturation = ((0, fX.k)(this, VX), (0, fX.k)(this, MX, 0)), this._highlightsExposure = ((0, fX.k)(this, UX), (0, fX.k)(this, FX, 0)), this._midtonesHue = ((0, fX.k)(this, xX), (0, fX.k)(this, yX, 30)), this._midtonesDensity = ((0, fX.k)(this, kX), (0, fX.k)(this, mX, 0)), this._midtonesSaturation = ((0, fX.k)(this, vX), (0, fX.k)(this, KX, 0)), this._midtonesExposure = ((0, fX.k)(this, qX), (0, fX.k)(this, lX, 0)), this._shadowsHue = ((0, fX.k)(this, YX), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(XX) {
          this._globalHue = XX, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(XX) {
          this._globalDensity = XX, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(XX) {
          this._globalSaturation = XX, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(XX) {
          this._globalExposure = XX, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(XX) {
          this._highlightsHue = XX, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(XX) {
          this._highlightsDensity = XX, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(XX) {
          this._highlightsSaturation = XX, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(XX) {
          this._highlightsExposure = XX, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(XX) {
          this._midtonesHue = XX, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(XX) {
          this._midtonesDensity = XX, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(XX) {
          this._midtonesSaturation = XX, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(XX) {
          this._midtonesExposure = XX, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(XX) {
          this._shadowsHue = XX, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(XX) {
          this._shadowsDensity = XX, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(XX) {
          this._shadowsSaturation = XX, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(XX) {
          this._shadowsExposure = XX, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(RX, CX, fX, aX, nX) {
          null != RX && (RX = XX._Clamp(RX, 0, 360), CX = XX._Clamp(CX, -100, 100), fX = XX._Clamp(fX, -100, 100), aX = XX._Clamp(aX, -100, 100), CX = XX._ApplyColorGradingSliderNonlinear(CX), CX *= .5, aX = XX._ApplyColorGradingSliderNonlinear(aX), CX < 0 && (CX *= -1, RX = (RX + 180) % 360), XX._FromHSBToRef(RX, CX, 50 + .25 * aX, nX), nX.scaleToRef(2, nX), nX.a = 1 + .01 * fX)
        }
        static _ApplyColorGradingSliderNonlinear(XX) {
          XX /= 100;
          let RX = Math.abs(XX);
          return RX = Math.pow(RX, 2), XX < 0 && (RX *= -1), RX *= 100, RX
        }
        static _FromHSBToRef(RX, CX, fX, aX) {
          let nX = XX._Clamp(RX, 0, 360);
          const AX = XX._Clamp(CX / 100, 0, 1),
            oX = XX._Clamp(fX / 100, 0, 1);
          if (0 === AX) aX.r = oX, aX.g = oX, aX.b = oX;
          else {
            nX /= 60;
            const XX = Math.floor(nX),
              RX = nX - XX,
              CX = oX * (1 - AX),
              fX = oX * (1 - AX * RX),
              iX = oX * (1 - AX * (1 - RX));
            switch (XX) {
              case 0:
                aX.r = oX, aX.g = iX, aX.b = CX;
                break;
              case 1:
                aX.r = fX, aX.g = oX, aX.b = CX;
                break;
              case 2:
                aX.r = CX, aX.g = oX, aX.b = iX;
                break;
              case 3:
                aX.r = CX, aX.g = fX, aX.b = oX;
                break;
              case 4:
                aX.r = iX, aX.g = CX, aX.b = oX;
                break;
              default:
                aX.r = oX, aX.g = CX, aX.b = fX
            }
          }
          aX.a = 1
        }
        static _Clamp(XX, RX, CX) {
          return Math.min(Math.max(XX, RX), CX)
        }
        clone() {
          return jX.d.Clone((() => new XX), this)
        }
        serialize() {
          return jX.d.Serialize(this)
        }
        _bind(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), XX && (XX.setFloat4(RX, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), XX.setFloat4(CX, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), XX.setFloat4(fX, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const AX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RX = [(0, aX.H)()], CX = [(0, aX.H)()], nX = [(0, aX.H)()], oX = [(0, aX.H)()], iX = [(0, aX.H)()], LX = [(0, aX.H)()], cX = [(0, aX.H)()], dX = [(0, aX.H)()], hX = [(0, aX.H)()], PX = [(0, aX.H)()], GX = [(0, aX.H)()], NX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: XX => "_globalHue" in XX,
            get: XX => XX._globalHue,
            set: (XX, RX) => {
              XX._globalHue = RX
            }
          },
          metadata: AX
        }, eX, bX), (0, fX.j)(null, null, CX, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: XX => "_globalDensity" in XX,
            get: XX => XX._globalDensity,
            set: (XX, RX) => {
              XX._globalDensity = RX
            }
          },
          metadata: AX
        }, QX, TX), (0, fX.j)(null, null, nX, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: XX => "_globalSaturation" in XX,
            get: XX => XX._globalSaturation,
            set: (XX, RX) => {
              XX._globalSaturation = RX
            }
          },
          metadata: AX
        }, uX, zX), (0, fX.j)(null, null, oX, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: XX => "_globalExposure" in XX,
            get: XX => XX._globalExposure,
            set: (XX, RX) => {
              XX._globalExposure = RX
            }
          },
          metadata: AX
        }, WX, ZX), (0, fX.j)(null, null, iX, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: XX => "_highlightsHue" in XX,
            get: XX => XX._highlightsHue,
            set: (XX, RX) => {
              XX._highlightsHue = RX
            }
          },
          metadata: AX
        }, JX, pX), (0, fX.j)(null, null, LX, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: XX => "_highlightsDensity" in XX,
            get: XX => XX._highlightsDensity,
            set: (XX, RX) => {
              XX._highlightsDensity = RX
            }
          },
          metadata: AX
        }, BX, VX), (0, fX.j)(null, null, cX, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: XX => "_highlightsSaturation" in XX,
            get: XX => XX._highlightsSaturation,
            set: (XX, RX) => {
              XX._highlightsSaturation = RX
            }
          },
          metadata: AX
        }, MX, UX), (0, fX.j)(null, null, dX, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: XX => "_highlightsExposure" in XX,
            get: XX => XX._highlightsExposure,
            set: (XX, RX) => {
              XX._highlightsExposure = RX
            }
          },
          metadata: AX
        }, FX, xX), (0, fX.j)(null, null, hX, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: XX => "_midtonesHue" in XX,
            get: XX => XX._midtonesHue,
            set: (XX, RX) => {
              XX._midtonesHue = RX
            }
          },
          metadata: AX
        }, yX, kX), (0, fX.j)(null, null, PX, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: XX => "_midtonesDensity" in XX,
            get: XX => XX._midtonesDensity,
            set: (XX, RX) => {
              XX._midtonesDensity = RX
            }
          },
          metadata: AX
        }, mX, vX), (0, fX.j)(null, null, GX, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: XX => "_midtonesSaturation" in XX,
            get: XX => XX._midtonesSaturation,
            set: (XX, RX) => {
              XX._midtonesSaturation = RX
            }
          },
          metadata: AX
        }, KX, qX), (0, fX.j)(null, null, NX, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: XX => "_midtonesExposure" in XX,
            get: XX => XX._midtonesExposure,
            set: (XX, RX) => {
              XX._midtonesExposure = RX
            }
          },
          metadata: AX
        }, lX, YX), AX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AX
        })
      })(), XX.PrepareUniforms = SX.e, XX
    })();

    function WX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      XX._bind(RX, CX, fX, aX)
    }
    var ZX = CX(41911),
      JX = CX(42092),
      pX = CX(38593);
    let BX = (() => {
        var XX;
        let RX, CX, LX, PX, GX, NX, bX, SX, pX, BX, VX, MX, UX, FX, xX, yX, kX, mX, vX, KX, qX, lX, YX, DX, IX, wX, HX, sX, OX = [],
          gX = [],
          EX = [],
          tX = [],
          rX = [],
          XR = [],
          RR = [],
          CR = [],
          fR = [],
          aR = [],
          nR = [],
          AR = [],
          oR = [],
          iR = [],
          LR = [],
          cR = [],
          dR = [],
          hR = [],
          PR = [],
          GR = [],
          NR = [],
          eR = [],
          bR = [],
          QR = [],
          TR = [],
          uR = [],
          jR = [],
          SR = [],
          zR = [],
          WR = [],
          ZR = [],
          JR = [],
          pR = [],
          BR = [],
          VR = [],
          MR = [],
          UR = [],
          FR = [],
          xR = [],
          yR = [],
          kR = [],
          mR = [],
          vR = [],
          KR = [],
          qR = [],
          lR = [],
          YR = [],
          DR = [],
          IR = [],
          wR = [],
          HR = [],
          sR = [],
          OR = [],
          gR = [],
          ER = [],
          tR = [];
        return XX = class {
          constructor() {
            this.colorCurves = (0, fX.k)(this, OX, new zX), this._colorCurvesEnabled = ((0, fX.k)(this, gX), (0, fX.k)(this, EX, !1)), this._colorGradingTexture = ((0, fX.k)(this, tX), (0, fX.k)(this, rX, void 0)), this._colorGradingEnabled = ((0, fX.k)(this, XR), (0, fX.k)(this, RR, !1)), this._colorGradingWithGreenDepth = ((0, fX.k)(this, CR), (0, fX.k)(this, fR, !0)), this._colorGradingBGR = ((0, fX.k)(this, aR), (0, fX.k)(this, nR, !0)), this._exposure = ((0, fX.k)(this, AR), (0, fX.k)(this, oR, 1)), this._toneMappingEnabled = ((0, fX.k)(this, iR), (0, fX.k)(this, LR, !1)), this._toneMappingType = ((0, fX.k)(this, cR), (0, fX.k)(this, dR, XX.TONEMAPPING_STANDARD)), this._contrast = ((0, fX.k)(this, hR), (0, fX.k)(this, PR, 1)), this._whiteBalanceEnabled = ((0, fX.k)(this, GR), (0, fX.k)(this, NR, !1)), this._temperature = ((0, fX.k)(this, eR), (0, fX.k)(this, bR, 6500)), this._tint = ((0, fX.k)(this, QR), (0, fX.k)(this, TR, 0)), this._whiteBalanceMatrix = ((0, fX.k)(this, uR), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, fX.k)(this, jR, 0), this.vignetteCenterX = ((0, fX.k)(this, SR), (0, fX.k)(this, zR, 0)), this.vignetteCenterY = ((0, fX.k)(this, WR), (0, fX.k)(this, ZR, 0)), this.vignetteWeight = ((0, fX.k)(this, JR), (0, fX.k)(this, pR, 1.5)), this.vignetteColor = ((0, fX.k)(this, BR), (0, fX.k)(this, VR, new AX.d(0, 0, 0, 0))), this.vignetteCameraFov = ((0, fX.k)(this, MR), (0, fX.k)(this, UR, .5)), this._vignetteBlendMode = ((0, fX.k)(this, FR), (0, fX.k)(this, xR, XX.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, fX.k)(this, yR), (0, fX.k)(this, kR, !1)), this._ditheringEnabled = ((0, fX.k)(this, mR), (0, fX.k)(this, vR, !1)), this._ditheringIntensity = ((0, fX.k)(this, KR), (0, fX.k)(this, qR, 1 / 255)), this._skipFinalColorClamp = ((0, fX.k)(this, lR), (0, fX.k)(this, YR, !1)), this._applyByPostProcess = ((0, fX.k)(this, DR), (0, fX.k)(this, IR, !1)), this._isEnabled = ((0, fX.k)(this, wR), (0, fX.k)(this, HR, !0)), this.outputTextureWidth = ((0, fX.k)(this, sR), (0, fX.k)(this, OR, 0)), this.outputTextureHeight = ((0, fX.k)(this, gR), (0, fX.k)(this, ER, 0)), this.onUpdateParameters = ((0, fX.k)(this, tR), new nX.d)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(XX) {
            this._colorCurvesEnabled !== XX && (this._colorCurvesEnabled = XX, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(XX) {
            this._colorGradingTexture !== XX && (this._colorGradingTexture = XX, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(XX) {
            this._colorGradingEnabled !== XX && (this._colorGradingEnabled = XX, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(XX) {
            this._colorGradingWithGreenDepth !== XX && (this._colorGradingWithGreenDepth = XX, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(XX) {
            this._colorGradingBGR !== XX && (this._colorGradingBGR = XX, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(XX) {
            this._exposure !== XX && (this._exposure = XX, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(XX) {
            this._toneMappingEnabled !== XX && (this._toneMappingEnabled = XX, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(XX) {
            this._toneMappingType !== XX && (this._toneMappingType = XX, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(XX) {
            this._contrast !== XX && (this._contrast = XX, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(XX) {
            this._whiteBalanceEnabled !== XX && (this._whiteBalanceEnabled = XX, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(XX) {
            XX = Number.isNaN(XX) ? cX : Math.max(XX, cX), this._temperature !== XX && (this._temperature = XX, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(XX) {
            XX = (0, oX.Clamp)(XX, -150, dX), this._tint !== XX && (this._tint = XX, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(XX, RX) {
              const CX = eX(hX(XX, RX), uX),
                fX = QX.multiply(CX).multiply(TX);
              return iX.b.GetAsMatrix3x3(fX)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(XX) {
            this.vignetteCenterY = XX
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(XX) {
            this.vignetteCenterX = XX
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(XX) {
            this._vignetteBlendMode !== XX && (this._vignetteBlendMode = XX, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(XX) {
            this._vignetteEnabled !== XX && (this._vignetteEnabled = XX, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(XX) {
            this._ditheringEnabled !== XX && (this._ditheringEnabled = XX, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(XX) {
            this._ditheringIntensity !== XX && (this._ditheringIntensity = XX, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(XX) {
            this._skipFinalColorClamp !== XX && (this._skipFinalColorClamp = XX, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(XX) {
            this._applyByPostProcess !== XX && (this._applyByPostProcess = XX, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(XX) {
            this._isEnabled !== XX && (this._isEnabled = XX, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(RX) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return RX.WHITEBALANCE = !1, RX.VIGNETTE = !1, RX.TONEMAPPING = 0, RX.CONTRAST = !1, RX.EXPOSURE = !1, RX.COLORCURVES = !1, RX.COLORGRADING = !1, RX.COLORGRADING3D = !1, RX.DITHER = !1, RX.IMAGEPROCESSING = !1, RX.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(RX.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (RX.WHITEBALANCE = this._whiteBalanceEnabled, RX.VIGNETTE = this.vignetteEnabled, RX.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === XX._VIGNETTEMODE_MULTIPLY, RX.VIGNETTEBLENDMODEOPAQUE = !RX.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case XX.TONEMAPPING_KHR_PBR_NEUTRAL:
                RX.TONEMAPPING = 3;
                break;
              case XX.TONEMAPPING_ACES:
                RX.TONEMAPPING = 2;
                break;
              default:
                RX.TONEMAPPING = 1
            } else RX.TONEMAPPING = 0;
            RX.CONTRAST = 1 !== this.contrast, RX.EXPOSURE = 1 !== this.exposure, RX.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, RX.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, RX.COLORGRADING ? RX.COLORGRADING3D = this.colorGradingTexture.is3D : RX.COLORGRADING3D = !1, RX.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, RX.SAMPLER3DBGRMAP = this.colorGradingBGR, RX.DITHER = this._ditheringEnabled, RX.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, RX.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, RX.IMAGEPROCESSING = RX.WHITEBALANCE || RX.VIGNETTE || !!RX.TONEMAPPING || RX.CONTRAST || RX.EXPOSURE || RX.COLORCURVES || RX.COLORGRADING || RX.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(XX, RX) {
            if (this._whiteBalanceEnabled && XX.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && WX(this.colorCurves, XX), this._vignetteEnabled || this._ditheringEnabled) {
              const CX = 1 / (this.outputTextureWidth || XX.gG().getRenderWidth()),
                fX = 1 / (this.outputTextureHeight || XX.gG().getRenderHeight());
              if (XX.setFloat2("vInverseScreenSize", CX, fX), this._ditheringEnabled && XX.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const aX = null != RX ? RX : fX / CX;
                let nX = Math.tan(.5 * this.vignetteCameraFov),
                  AX = nX * aX;
                const oX = Math.sqrt(AX * nX);
                AX = (0, ZX.l)(AX, oX, this.vignetteStretch), nX = (0, ZX.l)(nX, oX, this.vignetteStretch), XX.setFloat4("vignetteSettings1", AX, nX, -AX * this.vignetteCenterX, -nX * this.vignetteCenterY);
                const iX = -2 * this.vignetteWeight;
                XX.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, iX)
              }
            }
            if (XX.setFloat("exposureLinear", this.exposure), XX.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              XX.setTexture("txColorTransform", this.colorGradingTexture);
              const RX = this.colorGradingTexture.getSize().height;
              XX.setFloat4("colorTransformSettings", (RX - 1) / RX, .5 / RX, RX, this.colorGradingTexture.level)
            }
          }
          clone() {
            return jX.d.Clone((() => new XX), this)
          }
          serialize() {
            return jX.d.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RX = [(0, aX.i)()], CX = [(0, aX.H)()], LX = [(0, aX.C)("colorGradingTexture")], PX = [(0, aX.H)()], GX = [(0, aX.H)()], NX = [(0, aX.H)()], bX = [(0, aX.H)()], SX = [(0, aX.H)()], pX = [(0, aX.H)()], BX = [(0, aX.H)()], VX = [(0, aX.H)()], MX = [(0, aX.H)()], UX = [(0, aX.H)()], FX = [(0, aX.H)()], xX = [(0, aX.H)()], yX = [(0, aX.H)()], kX = [(0, aX.H)()], mX = [(0, aX.k)()], vX = [(0, aX.H)()], KX = [(0, aX.H)()], qX = [(0, aX.H)()], lX = [(0, aX.H)()], YX = [(0, aX.H)()], DX = [(0, aX.H)()], IX = [(0, aX.H)()], wX = [(0, aX.H)()], HX = [(0, aX.H)()], sX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: XX => "colorCurves" in XX,
              get: XX => XX.colorCurves,
              set: (XX, RX) => {
                XX.colorCurves = RX
              }
            },
            metadata: nX
          }, OX, gX), (0, fX.j)(null, null, CX, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: XX => "_colorCurvesEnabled" in XX,
              get: XX => XX._colorCurvesEnabled,
              set: (XX, RX) => {
                XX._colorCurvesEnabled = RX
              }
            },
            metadata: nX
          }, EX, tX), (0, fX.j)(null, null, LX, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "_colorGradingTexture" in XX,
              get: XX => XX._colorGradingTexture,
              set: (XX, RX) => {
                XX._colorGradingTexture = RX
              }
            },
            metadata: nX
          }, rX, XR), (0, fX.j)(null, null, PX, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: XX => "_colorGradingEnabled" in XX,
              get: XX => XX._colorGradingEnabled,
              set: (XX, RX) => {
                XX._colorGradingEnabled = RX
              }
            },
            metadata: nX
          }, RR, CR), (0, fX.j)(null, null, GX, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: XX => "_colorGradingWithGreenDepth" in XX,
              get: XX => XX._colorGradingWithGreenDepth,
              set: (XX, RX) => {
                XX._colorGradingWithGreenDepth = RX
              }
            },
            metadata: nX
          }, fR, aR), (0, fX.j)(null, null, NX, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: XX => "_colorGradingBGR" in XX,
              get: XX => XX._colorGradingBGR,
              set: (XX, RX) => {
                XX._colorGradingBGR = RX
              }
            },
            metadata: nX
          }, nR, AR), (0, fX.j)(null, null, bX, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: XX => "_exposure" in XX,
              get: XX => XX._exposure,
              set: (XX, RX) => {
                XX._exposure = RX
              }
            },
            metadata: nX
          }, oR, iR), (0, fX.j)(null, null, SX, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: XX => "_toneMappingEnabled" in XX,
              get: XX => XX._toneMappingEnabled,
              set: (XX, RX) => {
                XX._toneMappingEnabled = RX
              }
            },
            metadata: nX
          }, LR, cR), (0, fX.j)(null, null, pX, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: XX => "_toneMappingType" in XX,
              get: XX => XX._toneMappingType,
              set: (XX, RX) => {
                XX._toneMappingType = RX
              }
            },
            metadata: nX
          }, dR, hR), (0, fX.j)(null, null, BX, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: XX => "_contrast" in XX,
              get: XX => XX._contrast,
              set: (XX, RX) => {
                XX._contrast = RX
              }
            },
            metadata: nX
          }, PR, GR), (0, fX.j)(null, null, VX, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: XX => "_whiteBalanceEnabled" in XX,
              get: XX => XX._whiteBalanceEnabled,
              set: (XX, RX) => {
                XX._whiteBalanceEnabled = RX
              }
            },
            metadata: nX
          }, NR, eR), (0, fX.j)(null, null, MX, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: XX => "_temperature" in XX,
              get: XX => XX._temperature,
              set: (XX, RX) => {
                XX._temperature = RX
              }
            },
            metadata: nX
          }, bR, QR), (0, fX.j)(null, null, UX, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: XX => "_tint" in XX,
              get: XX => XX._tint,
              set: (XX, RX) => {
                XX._tint = RX
              }
            },
            metadata: nX
          }, TR, uR), (0, fX.j)(null, null, FX, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: XX => "vignetteStretch" in XX,
              get: XX => XX.vignetteStretch,
              set: (XX, RX) => {
                XX.vignetteStretch = RX
              }
            },
            metadata: nX
          }, jR, SR), (0, fX.j)(null, null, xX, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: XX => "vignetteCenterX" in XX,
              get: XX => XX.vignetteCenterX,
              set: (XX, RX) => {
                XX.vignetteCenterX = RX
              }
            },
            metadata: nX
          }, zR, WR), (0, fX.j)(null, null, yX, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: XX => "vignetteCenterY" in XX,
              get: XX => XX.vignetteCenterY,
              set: (XX, RX) => {
                XX.vignetteCenterY = RX
              }
            },
            metadata: nX
          }, ZR, JR), (0, fX.j)(null, null, kX, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: XX => "vignetteWeight" in XX,
              get: XX => XX.vignetteWeight,
              set: (XX, RX) => {
                XX.vignetteWeight = RX
              }
            },
            metadata: nX
          }, pR, BR), (0, fX.j)(null, null, mX, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "vignetteColor" in XX,
              get: XX => XX.vignetteColor,
              set: (XX, RX) => {
                XX.vignetteColor = RX
              }
            },
            metadata: nX
          }, VR, MR), (0, fX.j)(null, null, vX, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: XX => "vignetteCameraFov" in XX,
              get: XX => XX.vignetteCameraFov,
              set: (XX, RX) => {
                XX.vignetteCameraFov = RX
              }
            },
            metadata: nX
          }, UR, FR), (0, fX.j)(null, null, KX, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: XX => "_vignetteBlendMode" in XX,
              get: XX => XX._vignetteBlendMode,
              set: (XX, RX) => {
                XX._vignetteBlendMode = RX
              }
            },
            metadata: nX
          }, xR, yR), (0, fX.j)(null, null, qX, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: XX => "_vignetteEnabled" in XX,
              get: XX => XX._vignetteEnabled,
              set: (XX, RX) => {
                XX._vignetteEnabled = RX
              }
            },
            metadata: nX
          }, kR, mR), (0, fX.j)(null, null, lX, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: XX => "_ditheringEnabled" in XX,
              get: XX => XX._ditheringEnabled,
              set: (XX, RX) => {
                XX._ditheringEnabled = RX
              }
            },
            metadata: nX
          }, vR, KR), (0, fX.j)(null, null, YX, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: XX => "_ditheringIntensity" in XX,
              get: XX => XX._ditheringIntensity,
              set: (XX, RX) => {
                XX._ditheringIntensity = RX
              }
            },
            metadata: nX
          }, qR, lR), (0, fX.j)(null, null, DX, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: XX => "_skipFinalColorClamp" in XX,
              get: XX => XX._skipFinalColorClamp,
              set: (XX, RX) => {
                XX._skipFinalColorClamp = RX
              }
            },
            metadata: nX
          }, YR, DR), (0, fX.j)(null, null, IX, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: XX => "_applyByPostProcess" in XX,
              get: XX => XX._applyByPostProcess,
              set: (XX, RX) => {
                XX._applyByPostProcess = RX
              }
            },
            metadata: nX
          }, IR, wR), (0, fX.j)(null, null, wX, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: XX => "_isEnabled" in XX,
              get: XX => XX._isEnabled,
              set: (XX, RX) => {
                XX._isEnabled = RX
              }
            },
            metadata: nX
          }, HR, sR), (0, fX.j)(null, null, HX, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: XX => "outputTextureWidth" in XX,
              get: XX => XX.outputTextureWidth,
              set: (XX, RX) => {
                XX.outputTextureWidth = RX
              }
            },
            metadata: nX
          }, OR, gR), (0, fX.j)(null, null, sX, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: XX => "outputTextureHeight" in XX,
              get: XX => XX.outputTextureHeight,
              set: (XX, RX) => {
                XX.outputTextureHeight = RX
              }
            },
            metadata: nX
          }, ER, tR), nX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nX
          })
        })(), XX.TONEMAPPING_STANDARD = 0, XX.TONEMAPPING_ACES = 1, XX.TONEMAPPING_KHR_PBR_NEUTRAL = 2, XX.PrepareUniforms = JX.g, XX.PrepareSamplers = JX.e, XX._VIGNETTEMODE_MULTIPLY = 0, XX._VIGNETTEMODE_OPAQUE = 1, XX
      })(),
      VX = !1;

    function MX(XX) {
      const RX = jX.d.Parse((() => new BX), XX, null, null);
      return void 0 !== XX.vignetteCentreX && (RX.vignetteCenterX = XX.vignetteCentreX), void 0 !== XX.vignetteCentreY && (RX.vignetteCenterY = XX.vignetteCentreY), RX
    }

    function UX() {
      VX || (VX = !0, BX.Parse = MX, jX.d._ImageProcessingConfigurationParser = MX, (0, pX.f)("BABYLON.ImageProcessingConfiguration", BX))
    }
  },
  42100: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(40278),
      aX = CX(42064);
    class nX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 ? arguments[3] : void 0,
          aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          nX = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = XX, this._noUBO = !XX.supportsUniformBuffers || aX, this._dynamic = CX, this._name = fX ?? "no-name", this._data = RX || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === nX && this._engine._features.trackUbosInFrame || !0 === nX) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.I9 = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.I9 = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(XX) {
        let RX;
        if (RX = XX <= 2 ? XX : 4, this._uniformLocationPointer % RX !== 0) {
          const XX = this._uniformLocationPointer;
          this._uniformLocationPointer += RX - this._uniformLocationPointer % RX;
          const CX = this._uniformLocationPointer - XX;
          for (let RX = 0; RX < CX; RX++) this._data.push(0)
        }
      }
      addUniform(XX, RX) {
        let CX, fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (fX > 0 && "number" === typeof RX && (this._uniformArraySizes[XX] = {
            strideSize: RX,
            arraySize: fX
          }), void 0 === this._uniformLocations[XX] && (this._uniformNames.push(XX), !this._noUBO)) {
          if (fX > 0) {
            if (RX instanceof Array) throw "addUniform should not be use with Array in UBO: " + XX;
            if (this._fillAlignment(4), 16 == RX) RX *= fX;
            else {
              RX = RX * fX + (4 - RX) * fX
            }
            CX = [];
            for (let XX = 0; XX < RX; XX++) CX.push(0)
          } else {
            if (RX instanceof Array) CX = RX, RX = CX.length;
            else {
              CX = [];
              for (let XX = 0; XX < RX; XX++) CX.push(0)
            }
            this._fillAlignment(RX)
          }
          this._uniformSizes[XX] = RX, this._uniformLocations[XX] = this._uniformLocationPointer, this._uniformLocationPointer += RX;
          for (let XX = 0; XX < RX; XX++) this._data.push(CX[XX]);
          this._needSync = !0
        }
      }
      addMatrix(XX, RX) {
        this.addUniform(XX, Array.prototype.slice.call(RX.CaX()))
      }
      addFloat2(XX, RX, CX) {
        const fX = [RX, CX];
        this.addUniform(XX, fX)
      }
      addFloat3(XX, RX, CX, fX) {
        const aX = [RX, CX, fX];
        this.addUniform(XX, aX)
      }
      addColor3(XX, RX) {
        const CX = [RX.r, RX.g, RX.b];
        this.addUniform(XX, CX)
      }
      addColor4(XX, RX, CX) {
        const fX = [RX.r, RX.g, RX.b, CX];
        this.addUniform(XX, fX)
      }
      addVector3(XX, RX) {
        const CX = [RX.x, RX.y, RX.z];
        this.addUniform(XX, CX)
      }
      addMatrix3x3(XX) {
        this.addUniform(XX, 12)
      }
      addMatrix2x2(XX) {
        this.addUniform(XX, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const XX = [];
        let RX = 0;
        for (const CX in this._uniformLocations)
          if (XX.push(CX), 10 === ++RX) break;
        return XX.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const XX of this._ownerListsBySlot.values()) this._removeOwnerBacklink(XX);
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
      set name(XX) {
        this._name = XX
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(XX, RX) {
        for (let CX = 0; CX < XX.length; ++CX)
          if (XX[CX] !== RX[CX]) return !1;
        return !0
      }
      _copyBuffer(XX, RX) {
        for (let CX = 0; CX < XX.length; ++CX) RX[CX] = XX[CX]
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
      _updateOwnerKeyed(XX) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let RX = this._slotByOwner.get(XX);
        if (void 0 === RX && (RX = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(XX, RX), this._ownerCount++, XX._uniformBuffersWithOwnedSlot || (XX._uniformBuffersWithOwnedSlot = []), XX._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(RX, XX._uniformBuffersWithOwnedSlot)), this._slotGeneration[RX] === this._dataGeneration) return this._bufferIndex = RX, this._buffer = this._buffers[RX][0], this.bindUniformBuffer(), this._slotFrameId[RX] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const CX = this._buffers[RX][1];
        this._slotFrameId[RX] === this._currentFrameId && CX && !this._buffersEqual(this._bufferData, CX) && (RX = this._takeFreeSlot(!1)), this._bufferIndex = RX, this._buffer = this._buffers[RX][0], this.bindUniformBuffer();
        const fX = this._buffers[RX][1];
        fX && this._buffersEqual(this._bufferData, fX) || (fX && this._copyBuffer(this._bufferData, fX), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[RX] = this._currentFrameId, this._slotGeneration[RX] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(XX) {
        for (let CX = 0; CX < this._freeSlots.length; ++CX) {
          const RX = this._freeSlots[CX];
          if (this._slotFrameId[RX] !== this._currentFrameId) return XX && (this._freeSlots[CX] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), RX
        }
        this._rebuild();
        const RX = this._buffers.length - 1;
        return XX || this._freeSlots.push(RX), RX
      }
      _releaseOwnerSlot(XX) {
        const RX = this._slotByOwner?.get(XX);
        if (void 0 === RX) return;
        this._slotByOwner.delete(XX);
        const CX = this._ownerListsBySlot.get(RX);
        CX && (this._removeOwnerBacklink(CX), this._ownerListsBySlot.delete(RX)), this._ownerCount--, this._freeSlots.push(RX)
      }
      _removeOwnerBacklink(XX) {
        const RX = XX.indexOf(this); - 1 !== RX && (XX[RX] = XX[XX.length - 1], XX.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(XX, RX, CX) {
        this._checkNewFrame();
        let aX = this._uniformLocations[XX];
        if (void 0 === aX) {
          if (this._buffer) return void fX.e.Error("Cannot add an uniform after UBO has been created. uniformName=" + XX);
          this.addUniform(XX, CX), aX = this._uniformLocations[XX]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let XX = 0; XX < CX; XX++) this._bufferData[aX + XX] = RX[XX];
          this._dataGeneration++
        } else {
          let XX = !1;
          for (let fX = 0; fX < CX; fX++)(16 === CX && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[aX + fX] !== Math.fround(RX[fX])) && (XX = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[aX + fX] = RX[fX]);
          this._needSync = this._needSync || XX, XX && this._dataGeneration++
        }
      }
      updateUniformArray(XX, RX, CX) {
        this._checkNewFrame();
        const nX = this._uniformLocations[XX];
        if (void 0 === nX) return void fX.e.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const AX = this._uniformArraySizes[XX];
        if (this._dynamic) {
          for (let XX = 0; XX < CX; XX++) this._bufferData[nX + XX] = RX[XX];
          this._dataGeneration++
        } else {
          let XX = !1,
            fX = 0,
            oX = 0;
          for (let iX = 0; iX < CX; iX++)
            if (this._bufferData[nX + 4 * oX + fX] !== aX.h.FloatRound(RX[iX]) && (XX = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[nX + 4 * oX + fX] = RX[iX]), fX++, fX === AX.strideSize) {
              for (; fX < 4; fX++) this._bufferData[nX + 4 * oX + fX] = 0;
              fX = 0, oX++
            } this._needSync = this._needSync || XX, XX && this._dataGeneration++
        }
      }
      _cacheMatrix(XX, RX) {
        this._checkNewFrame();
        const CX = this._valueCache[XX],
          fX = RX.updateFlag;
        return (void 0 === CX || CX !== fX) && (this._valueCache[XX] = fX, !0)
      }
      _updateMatrix3x3ForUniform(XX, RX) {
        for (let CX = 0; CX < 3; CX++) nX._TempBuffer[4 * CX] = RX[3 * CX], nX._TempBuffer[4 * CX + 1] = RX[3 * CX + 1], nX._TempBuffer[4 * CX + 2] = RX[3 * CX + 2], nX._TempBuffer[4 * CX + 3] = 0;
        this.updateUniform(XX, nX._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(XX, RX) {
        this._currentEffect.setMatrix3x3(XX, RX)
      }
      _updateMatrix2x2ForEffect(XX, RX) {
        this._currentEffect.setMatrix2x2(XX, RX)
      }
      _updateMatrix2x2ForUniform(XX, RX) {
        for (let CX = 0; CX < 2; CX++) nX._TempBuffer[4 * CX] = RX[2 * CX], nX._TempBuffer[4 * CX + 1] = RX[2 * CX + 1], nX._TempBuffer[4 * CX + 2] = 0, nX._TempBuffer[4 * CX + 3] = 0;
        this.updateUniform(XX, nX._TempBuffer, 8)
      }
      _updateFloatForEffect(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(XX + CX, RX)
      }
      _updateFloatForUniform(XX, RX) {
        nX._TempBuffer[0] = RX, this.updateUniform(XX, nX._TempBuffer, 1)
      }
      _updateFloat2ForEffect(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(XX + fX, RX, CX)
      }
      _updateFloat2ForUniform(XX, RX, CX) {
        nX._TempBuffer[0] = RX, nX._TempBuffer[1] = CX, this.updateUniform(XX, nX._TempBuffer, 2)
      }
      _updateFloat3ForEffect(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(XX + aX, RX, CX, fX)
      }
      _updateFloat3ForUniform(XX, RX, CX, fX) {
        nX._TempBuffer[0] = RX, nX._TempBuffer[1] = CX, nX._TempBuffer[2] = fX, this.updateUniform(XX, nX._TempBuffer, 3)
      }
      _updateFloat4ForEffect(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(XX + nX, RX, CX, fX, aX)
      }
      _updateFloat4ForUniform(XX, RX, CX, fX, aX) {
        nX._TempBuffer[0] = RX, nX._TempBuffer[1] = CX, nX._TempBuffer[2] = fX, nX._TempBuffer[3] = aX, this.updateUniform(XX, nX._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[XX]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(XX + CX, RX);
            break;
          case 3:
            this._currentEffect.setFloatArray3(XX + CX, RX);
            break;
          case 4:
            this._currentEffect.setFloatArray4(XX + CX, RX);
            break;
          default:
            this._currentEffect.setFloatArray(XX + CX, RX)
        }
      }
      _updateFloatArrayForUniform(XX, RX) {
        this.updateUniformArray(XX, RX, RX.length)
      }
      _updateArrayForEffect(XX, RX) {
        this._currentEffect.setArray(XX, RX)
      }
      _updateArrayForUniform(XX, RX) {
        this.updateUniformArray(XX, RX, RX.length)
      }
      _updateIntArrayForEffect(XX, RX) {
        this._currentEffect.setIntArray(XX, RX)
      }
      _updateIntArrayForUniform(XX, RX) {
        nX._TempBufferInt32View.set(RX), this.updateUniformArray(XX, nX._TempBuffer, RX.length)
      }
      _updateUIntArrayForEffect(XX, RX) {
        this._currentEffect.setUIntArray(XX, RX)
      }
      _updateUIntArrayForUniform(XX, RX) {
        nX._TempBufferUInt32View.set(RX), this.updateUniformArray(XX, nX._TempBuffer, RX.length)
      }
      _updateMatrixForEffect(XX, RX) {
        this._currentEffect.setMatrix(XX, RX)
      }
      _updateMatrixForUniform(XX, RX) {
        this._cacheMatrix(XX, RX) && this.updateUniform(XX, RX.CaX(), 16)
      }
      _updateMatricesForEffect(XX, RX) {
        this._currentEffect.setMatrices(XX, RX)
      }
      _updateMatricesForUniform(XX, RX) {
        this.updateUniform(XX, RX, RX.length)
      }
      _updateVector3ForEffect(XX, RX) {
        this._currentEffect.setVector3(XX, RX)
      }
      _updateVector3ForUniform(XX, RX) {
        nX._TempBuffer[0] = RX.x, nX._TempBuffer[1] = RX.y, nX._TempBuffer[2] = RX.z, this.updateUniform(XX, nX._TempBuffer, 3)
      }
      _updateVector4ForEffect(XX, RX) {
        this._currentEffect.setVector4(XX, RX)
      }
      _updateVector4ForUniform(XX, RX) {
        nX._TempBuffer[0] = RX.x, nX._TempBuffer[1] = RX.y, nX._TempBuffer[2] = RX.z, nX._TempBuffer[3] = RX.w, this.updateUniform(XX, nX._TempBuffer, 4)
      }
      _updateColor3ForEffect(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(XX + CX, RX)
      }
      _updateColor3ForUniform(XX, RX) {
        nX._TempBuffer[0] = RX.r, nX._TempBuffer[1] = RX.g, nX._TempBuffer[2] = RX.b, this.updateUniform(XX, nX._TempBuffer, 3)
      }
      _updateColor4ForEffect(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(XX + fX, RX, CX)
      }
      _updateDirectColor4ForEffect(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(XX + CX, RX)
      }
      _updateColor4ForUniform(XX, RX, CX) {
        nX._TempBuffer[0] = RX.r, nX._TempBuffer[1] = RX.g, nX._TempBuffer[2] = RX.b, nX._TempBuffer[3] = CX, this.updateUniform(XX, nX._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(XX, RX) {
        nX._TempBuffer[0] = RX.r, nX._TempBuffer[1] = RX.g, nX._TempBuffer[2] = RX.b, nX._TempBuffer[3] = RX.a, this.updateUniform(XX, nX._TempBuffer, 4)
      }
      _updateIntForEffect(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(XX + CX, RX)
      }
      _updateIntForUniform(XX, RX) {
        nX._TempBufferInt32View[0] = RX, this.updateUniform(XX, nX._TempBuffer, 1)
      }
      _updateInt2ForEffect(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(XX + fX, RX, CX)
      }
      _updateInt2ForUniform(XX, RX, CX) {
        nX._TempBufferInt32View[0] = RX, nX._TempBufferInt32View[1] = CX, this.updateUniform(XX, nX._TempBuffer, 2)
      }
      _updateInt3ForEffect(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(XX + aX, RX, CX, fX)
      }
      _updateInt3ForUniform(XX, RX, CX, fX) {
        nX._TempBufferInt32View[0] = RX, nX._TempBufferInt32View[1] = CX, nX._TempBufferInt32View[2] = fX, this.updateUniform(XX, nX._TempBuffer, 3)
      }
      _updateInt4ForEffect(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(XX + nX, RX, CX, fX, aX)
      }
      _updateInt4ForUniform(XX, RX, CX, fX, aX) {
        nX._TempBufferInt32View[0] = RX, nX._TempBufferInt32View[1] = CX, nX._TempBufferInt32View[2] = fX, nX._TempBufferInt32View[3] = aX, this.updateUniform(XX, nX._TempBuffer, 4)
      }
      _updateUIntForEffect(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(XX + CX, RX)
      }
      _updateUIntForUniform(XX, RX) {
        nX._TempBufferUInt32View[0] = RX, this.updateUniform(XX, nX._TempBuffer, 1)
      }
      _updateUInt2ForEffect(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(XX + fX, RX, CX)
      }
      _updateUInt2ForUniform(XX, RX, CX) {
        nX._TempBufferUInt32View[0] = RX, nX._TempBufferUInt32View[1] = CX, this.updateUniform(XX, nX._TempBuffer, 2)
      }
      _updateUInt3ForEffect(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(XX + aX, RX, CX, fX)
      }
      _updateUInt3ForUniform(XX, RX, CX, fX) {
        nX._TempBufferUInt32View[0] = RX, nX._TempBufferUInt32View[1] = CX, nX._TempBufferUInt32View[2] = fX, this.updateUniform(XX, nX._TempBuffer, 3)
      }
      _updateUInt4ForEffect(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(XX + nX, RX, CX, fX, aX)
      }
      _updateUInt4ForUniform(XX, RX, CX, fX, aX) {
        nX._TempBufferUInt32View[0] = RX, nX._TempBufferUInt32View[1] = CX, nX._TempBufferUInt32View[2] = fX, nX._TempBufferUInt32View[3] = aX, this.updateUniform(XX, nX._TempBuffer, 4)
      }
      setTexture(XX, RX) {
        this._currentEffect.setTexture(XX, RX)
      }
      setTextureArray(XX, RX) {
        this._currentEffect.setTextureArray(XX, RX)
      }
      bindTexture(XX, RX) {
        this._currentEffect._bindTexture(XX, RX)
      }
      updateUniformDirectly(XX, RX) {
        this.updateUniform(XX, RX, RX.length), this.update()
      }
      bindToEffect(XX, RX) {
        this._currentEffect = XX, this._currentEffectName = RX
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(XX) {
        if (!this._buffers) return this._buffer === XX;
        for (let RX = 0; RX < this._buffers.length; ++RX) {
          if (this._buffers[RX][0] === XX) return this._bufferIndex = RX, this._buffer = XX, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[RX][1] && (this._bufferData.set(this._buffers[RX][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(XX) {
        return void 0 !== this._uniformLocations[XX]
      }
      dispose() {
        if (this._noUBO) return;
        const XX = this._engine._uniformBuffers,
          RX = XX.indexOf(this);
        if (-1 !== RX && (XX[RX] = XX[XX.length - 1], XX.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let XX = 0; XX < this._buffers.length; ++XX) {
            const RX = this._buffers[XX][0];
            this._engine._releaseBuffer(RX)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    nX._MAX_UNIFORM_SIZE = 256, nX._TempBuffer = new Float32Array(nX._MAX_UNIFORM_SIZE), nX._TempBufferInt32View = new Int32Array(nX._TempBuffer.buffer), nX._TempBufferUInt32View = new Uint32Array(nX._TempBuffer.buffer)
  },
  41899: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    var fX = CX(41907);
    class aX extends fX.b {
      constructor(XX) {
        super(), this._buffer = XX
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  41981: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => iX,
      c: () => LX
    });
    const fX = "__bjs_serializable__",
      aX = new WeakMap;

    function nX(XX, RX) {
      return Object.prototype.hasOwnProperty.call(XX, RX)
    }
    const AX = function() {
      let XX = Symbol.metadata;
      return XX || (XX = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: XX
      })), XX
    }();

    function oX(XX) {
      return "function" === typeof XX ? XX : XX?.constructor
    }

    function iX(XX) {
      if (!XX) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(AX)}) polyfill must run before decorated classes are evaluated.`);
      return nX(XX, fX) || (XX[fX] = {}), XX[fX]
    }

    function LX(XX) {
      const RX = oX(XX),
        CX = RX ? RX[AX] : void 0;
      if (!CX) return {};
      const iX = aX.get(CX);
      if (iX) return iX;
      const LX = {},
        cX = [];
      let dX = CX;
      for (; dX;) cX.push(dX), dX = Object.getPrototypeOf(dX);
      for (const aX of cX)
        if (nX(aX, fX)) {
          const XX = aX[fX];
          for (const RX in XX) LX[RX] = XX[RX]
        } return aX.set(CX, LX), LX
    }
  },
  41975: (XX, RX, CX) => {
    CX.d(RX, {
      C: () => oX,
      D: () => cX,
      G: () => dX,
      H: () => AX,
      e: () => TX,
      f: () => nX,
      g: () => QX,
      i: () => PX,
      j: () => iX,
      k: () => GX,
      o: () => LX,
      r: () => eX,
      v: () => hX,
      z: () => NX
    });
    var fX = CX(41981);

    function aX(XX, RX) {
      return (CX, aX) => {
        if (!aX.metadata) return;
        const nX = String(aX.name),
          AX = (0, fX.b)(aX.metadata);
        AX[nX] || (AX[nX] = {
          type: XX,
          sourceName: RX
        })
      }
    }

    function nX(XX) {
      return function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (CX, fX) => {
          const aX = RX || "_" + String(fX.name);
          return {
            init(XX) {
              return void 0 === XX && aX in this || (this[aX] = XX), XX
            },
            get() {
              return this[aX]
            },
            set(RX) {
              "function" === typeof this[aX]?.equals && this[aX].equals(RX) || this[aX] !== RX && (this[aX] = RX, this[XX]())
            }
          }
        }
      }(XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function AX(XX) {
      return aX(0, XX)
    }

    function oX(XX) {
      return aX(1, XX)
    }

    function iX(XX) {
      return aX(2, XX)
    }

    function LX(XX) {
      return aX(3, XX)
    }

    function cX(XX) {
      return aX(4, XX)
    }

    function dX(XX) {
      return aX(5, XX)
    }

    function hX(XX) {
      return aX(6, XX)
    }

    function PX(XX) {
      return aX(7, XX)
    }

    function GX(XX) {
      return aX(8, XX)
    }

    function NX(XX) {
      return aX(10, XX)
    }

    function eX(XX) {
      return aX(12, XX)
    }

    function bX(XX, RX, CX) {
      const fX = String(RX.name);
      let aX = null;
      const nX = function() {
        if (null === aX) {
          aX = XX, "undefined" !== typeof _native && _native[fX] && (aX = CX(_native[fX], XX));
          const AX = this && (RX.static ? this : Object.getPrototypeOf(this));
          AX?.[fX] === nX && (AX[fX] = aX)
        }
        for (var AX = arguments.length, oX = new Array(AX), iX = 0; iX < AX; iX++) oX[iX] = arguments[iX];
        return aX.apply(this, oX)
      };
      return nX
    }

    function QX(XX, RX) {
      return bX(XX, RX, (XX => XX))
    }

    function TX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (CX, fX) => {
        const aX = RX || "_" + String(fX.name);
        return {
          get() {
            return this[aX]?.value
          },
          set(RX) {
            "function" === typeof this[aX]?.value?.equals && this[aX].value.equals(RX) || this[aX].value !== RX && (this[aX].value = RX, this[XX]())
          }
        }
      }
    }
    QX.filter = function(XX) {
      return (RX, CX) => bX(RX, CX, ((RX, CX) => function() {
        for (var fX = arguments.length, aX = new Array(fX), nX = 0; nX < fX; nX++) aX[nX] = arguments[nX];
        return XX(...aX) ? RX(...aX) : CX.apply(this, aX)
      }))
    }
  },
  41994: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX
    });
    var fX = CX(41861),
      aX = CX(41997),
      nX = CX(38664),
      AX = CX(38547),
      oX = CX(41981);
    const iX = function(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const nX = XX();
      aX.b && aX.b.HasTags(RX) && aX.b.AddTagsTo(nX, aX.b.GetTags(RX, !0));
      const AX = (0, oX.c)(nX),
        iX = {};
      for (const aX in AX) {
        const XX = AX[aX],
          oX = RX[aX],
          cX = XX.type;
        if (void 0 !== oX && null !== oX && ("uniqueId" !== aX || LX.AllowLoadingUniqueId)) switch (cX) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof oX.slice ? nX[aX] = oX.slice() : nX[aX] = oX;
            break;
          case 1:
            fX.cloneTexturesOnlyOnce && iX[oX.uniqueId] ? nX[aX] = iX[oX.uniqueId] : (nX[aX] = CX || oX.isRenderTarget ? oX : oX.clone(), iX[oX.uniqueId] = nX[aX]);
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
            nX[aX] = CX ? oX : oX.clone()
        }
      }
      return nX
    };
    class LX {
      static AppendSerializedAnimations(XX, RX) {
        if (XX.animations) {
          RX.animations = [];
          for (let CX = 0; CX < XX.animations.length; CX++) {
            const fX = XX.animations[CX];
            RX.animations.push(fX.serialize())
          }
        }
      }
      static Serialize(XX, RX) {
        RX || (RX = {}), aX.b && (RX.tags = aX.b.GetTags(XX));
        const CX = (0, oX.c)(XX);
        for (const fX in CX) {
          const aX = CX[fX],
            nX = aX.sourceName || fX,
            AX = aX.type,
            oX = XX[fX];
          if (void 0 !== oX && null !== oX && ("uniqueId" !== fX || LX.AllowLoadingUniqueId)) switch (AX) {
            case 0:
              Array.isArray(oX) ? RX[nX] = oX.slice() : RX[nX] = oX;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              RX[nX] = oX.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              RX[nX] = oX.CaX();
              break;
            case 6:
            case 11:
              RX[nX] = oX.id
          }
        }
        return RX
      }
      static ParseProperties(XX, RX, CX, fX) {
        fX || (fX = "");
        const aX = (0, oX.c)(RX);
        for (const oX in aX) {
          const iX = aX[oX],
            cX = XX[iX.sourceName || oX],
            dX = iX.type;
          if (void 0 !== cX && null !== cX && ("uniqueId" !== oX || LX.AllowLoadingUniqueId)) {
            const XX = RX;
            switch (dX) {
              case 0:
                XX[oX] = cX;
                break;
              case 1:
                CX && (XX[oX] = LX._TextureParser(cX, CX, fX));
                break;
              case 2:
                XX[oX] = nX.b.FromArray(cX);
                break;
              case 3:
                XX[oX] = LX._FresnelParametersParser(cX);
                break;
              case 4:
                XX[oX] = AX.n.FromArray(cX);
                break;
              case 5:
                XX[oX] = AX.r.FromArray(cX);
                break;
              case 6:
                CX && (XX[oX] = CX.getLastMeshById(cX));
                break;
              case 7:
                XX[oX] = LX._ColorCurvesParser(cX);
                break;
              case 8:
                XX[oX] = nX.d.FromArray(cX);
                break;
              case 9:
                XX[oX] = LX._ImageProcessingConfigurationParser(cX);
                break;
              case 10:
                XX[oX] = AX.f.FromArray(cX);
                break;
              case 11:
                CX && (XX[oX] = CX.getCameraById(cX));
                break;
              case 12:
                XX[oX] = AX.b.FromArray(cX);
                break;
              case 13:
                XX[oX] = AX.t.FromArray(cX)
            }
          }
        }
      }
      static Parse(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const nX = XX();
        return aX.b && aX.b.AddTagsTo(nX, RX.tags), LX.ParseProperties(RX, nX, CX, fX), nX
      }
      static Clone(XX, RX) {
        return iX(XX, RX, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(XX, RX) {
        return iX(XX, RX, !0)
      }
    }
    LX.AllowLoadingUniqueId = !1, LX._ImageProcessingConfigurationParser = XX => {
      throw (0, fX.j)("ImageProcessingConfiguration")
    }, LX._FresnelParametersParser = XX => {
      throw (0, fX.j)("FresnelParameters")
    }, LX._ColorCurvesParser = XX => {
      throw (0, fX.j)("ColorCurves")
    }, LX._TextureParser = (XX, RX, CX) => {
      throw (0, fX.j)("Texture")
    }
  },
  41929: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX
    });
    var fX = CX(41882);
    class aX {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = aX.Enabled, this._lastSecValueCount++
      }
      addCount(XX, RX) {
        aX.Enabled && (this._current += XX, this._hasCurrentValue = !0, RX && this._fetchResult())
      }
      beginMonitoring() {
        aX.Enabled && (this._startMonitoringTime = fX.d.Now)
      }
      endMonitoring() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!aX.Enabled) return;
        XX && this.fetchNewFrame();
        const RX = fX.d.Now;
        this._current = RX - this._startMonitoringTime, this._hasCurrentValue = !0, XX && this._fetchResult()
      }
      Kd() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const XX = fX.d.Now;
        XX - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = XX, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    aX.Enabled = !0
  },
  42074: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      h: () => fX
    });
    class fX {
      constructor(XX) {
        this.length = 0, this.data = new Array(XX), this._id = fX._GlobalId++
      }
      push(XX) {
        this.data[this.length++] = XX, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(XX) {
        for (let RX = 0; RX < this.length; RX++) XX(this.data[RX])
      }
      sort(XX) {
        this.data.sort(XX)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(XX) {
        if (0 !== XX.length) {
          this.length + XX.length > this.data.length && (this.data.length = 2 * (this.length + XX.length));
          for (let RX = 0; RX < XX.length; RX++) this.data[this.length++] = (XX.data || XX)[RX]
        }
      }
      indexOf(XX) {
        const RX = this.data.indexOf(XX);
        return RX >= this.length ? -1 : RX
      }
      contains(XX) {
        return -1 !== this.indexOf(XX)
      }
    }
    fX._GlobalId = 0;
    class aX extends fX {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(XX) {
        super.push(XX), XX.__smartArrayFlags || (XX.__smartArrayFlags = {}), XX.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(XX) {
        return (!XX.__smartArrayFlags || XX.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(XX), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(XX) {
        if (0 !== XX.length) {
          this.length + XX.length > this.data.length && (this.data.length = 2 * (this.length + XX.length));
          for (let RX = 0; RX < XX.length; RX++) {
            const CX = (XX.data || XX)[RX];
            this.pushNoDuplicate(CX)
          }
        }
      }
    }
  },
  41997: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    class fX {
      static Eval(XX, RX) {
        return "true" === (XX = XX.match(/\([^()]*\)/g) ? XX.replace(/\([^()]*\)/g, (XX => (XX = XX.slice(1, XX.length - 1), fX._HandleParenthesisContent(XX, RX)))) : fX._HandleParenthesisContent(XX, RX)) || "false" !== XX && fX.Eval(XX, RX)
      }
      static _HandleParenthesisContent(XX, RX) {
        let CX;
        RX = RX || (XX => "true" === XX);
        const aX = XX.split("||");
        for (const nX in aX)
          if (Object.prototype.hasOwnProperty.call(aX, nX)) {
            let XX = fX._SimplifyNegation(aX[nX].trim());
            const AX = XX.split("&&");
            if (AX.length > 1)
              for (let aX = 0; aX < AX.length; ++aX) {
                const nX = fX._SimplifyNegation(AX[aX].trim());
                if (CX = "true" !== nX && "false" !== nX ? "!" === nX[0] ? !RX(nX.substring(1)) : RX(nX) : "true" === nX, !CX) {
                  XX = "false";
                  break
                }
              }
            if (CX || "true" === XX) {
              CX = !0;
              break
            }
            CX = "true" !== XX && "false" !== XX ? "!" === XX[0] ? !RX(XX.substring(1)) : RX(XX) : "true" === XX
          } return CX ? "true" : "false"
      }
      static _SimplifyNegation(XX) {
        return "!true" === (XX = (XX = XX.replace(/^[\s!]+/, (XX => (XX = XX.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? XX = "false" : "!false" === XX && (XX = "true"), XX
      }
    }
    class aX {
      static EnableFor(XX) {
        XX._tags = XX._tags || {}, XX.hasTags = () => aX.HasTags(XX), XX.addTags = RX => aX.AddTagsTo(XX, RX), XX.removeTags = RX => aX.RemoveTagsFrom(XX, RX), XX.matchesTagsQuery = RX => aX.MatchesQuery(XX, RX)
      }
      static DisableFor(XX) {
        delete XX._tags, delete XX.hasTags, delete XX.addTags, delete XX.removeTags, delete XX.matchesTagsQuery
      }
      static HasTags(XX) {
        if (!XX._tags) return !1;
        const RX = XX._tags;
        for (const CX in RX)
          if (Object.prototype.hasOwnProperty.call(RX, CX)) return !0;
        return !1
      }
      static GetTags(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!XX._tags) return null;
        if (RX) {
          const RX = [];
          for (const CX in XX._tags) Object.prototype.hasOwnProperty.call(XX._tags, CX) && !0 === XX._tags[CX] && RX.push(CX);
          return RX.join(" ")
        }
        return XX._tags
      }
      static AddTagsTo(XX, RX) {
        if (!RX) return;
        if ("string" !== typeof RX) return;
        const CX = RX.split(" ");
        for (const fX of CX) aX._AddTagTo(XX, fX)
      }
      static _AddTagTo(XX, RX) {
        "" !== (RX = RX.trim()) && "true" !== RX && "false" !== RX && (RX.match(/[\s]/) || RX.match(/^([!]|([|]|[&]){2})/) || (aX.EnableFor(XX), XX._tags[RX] = !0))
      }
      static RemoveTagsFrom(XX, RX) {
        if (!aX.HasTags(XX)) return;
        const CX = RX.split(" ");
        for (const fX in CX) aX._RemoveTagFrom(XX, CX[fX])
      }
      static _RemoveTagFrom(XX, RX) {
        delete XX._tags[RX]
      }
      static MatchesQuery(XX, RX) {
        return void 0 === RX || ("" === RX ? aX.HasTags(XX) : fX.Eval(RX, (RX => aX.HasTags(XX) && XX._tags[RX])))
      }
    }
  },
  42120: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(42111),
      aX = CX(38580);
    class nX {
      constructor(XX) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new aX.d, this._scene = XX
      }
      _prepareBuffers() {
        if (this._vertexBuffers[fX.i.PositionKind]) return;
        const XX = [];
        XX.push(1, 1), XX.push(-1, 1), XX.push(-1, -1), XX.push(1, -1), this._vertexBuffers[fX.i.PositionKind] = new fX.i(this._scene.gG(), XX, fX.i.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const XX = [];
        XX.push(0), XX.push(1), XX.push(2), XX.push(0), XX.push(2), XX.push(3), this._indexBuffer = this._scene.gG().createIndexBuffer(XX)
      }
      _getActivePostProcesses(XX) {
        const RX = this._activePostProcesses;
        RX.length = 0;
        for (let CX = 0; CX < XX.length; CX++) {
          const fX = XX[CX];
          fX && RX.push(fX)
        }
        return RX
      }
      _rebuild() {
        const XX = this._vertexBuffers[fX.i.PositionKind];
        XX && (XX._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const CX = this._scene.activeCamera;
        return !!CX && (RX = RX || this._getActivePostProcesses(CX._postProcesses), !(!RX || 0 === RX.length || !this._scene.postProcessesEnabled) && (RX[0].activate(CX, XX, null !== RX && void 0 !== RX), !0))
      }
      directRender(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : XX.length;
        const oX = this._scene.gG();
        for (let iX = 0; iX < AX; iX++) {
          iX < XX.length - 1 ? XX[iX + 1].activate(this._scene.activeCamera || this._scene, RX?.texture) : (RX ? oX.bindFramebuffer(RX, fX, void 0, void 0, CX, aX) : nX || oX.restoreDefaultFramebuffer(), oX._debugInsertMarker?.(`post process ${XX[iX].name} output`));
          const AX = XX[iX],
            LX = AX.apply();
          LX && (AX.onBeforeRenderObservable.notifyObservers(LX), this._prepareBuffers(), oX.bindBuffers(this._vertexBuffers, this._indexBuffer, LX), oX.drawElementsType(0, 0, 6), AX.onAfterRenderObservable.notifyObservers(LX))
        }
        oX.setDepthBuffer(!0), oX.setDepthWrite(!0)
      }
      _finalizeFrame(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const nX = this._scene.activeCamera;
        if (!nX) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (fX = fX || this._getActivePostProcesses(nX._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const AX = this._scene.gG();
        for (let oX = 0, iX = fX.length; oX < iX; oX++) {
          const LX = fX[oX];
          if (oX < iX - 1 ? LX._outputTexture = fX[oX + 1].activate(nX, RX?.texture) : (RX ? (AX.bindFramebuffer(RX, CX, void 0, void 0, aX), LX._outputTexture = RX) : (AX.restoreDefaultFramebuffer(), LX._outputTexture = null), AX._debugInsertMarker?.(`post process ${fX[oX].name} output`)), XX) break;
          const cX = LX.apply();
          cX && (LX.onBeforeRenderObservable.notifyObservers(cX), this._prepareBuffers(), AX.bindBuffers(this._vertexBuffers, this._indexBuffer, cX), AX.drawElementsType(0, 0, 6), LX.onAfterRenderObservable.notifyObservers(cX))
        }
        AX.setDepthBuffer(!0), AX.setDepthWrite(!0), AX.setAlphaMode(0)
      }
      dispose() {
        const XX = this._vertexBuffers[fX.i.PositionKind];
        XX && (XX.dispose(), this._vertexBuffers[fX.i.PositionKind] = null), this._indexBuffer && (this._scene.gG()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  42140: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => LX
    });
    var fX = CX(42074),
      aX = CX(38547);
    const nX = [],
      AX = [];
    let oX = !1;

    function iX(XX, RX) {
      for (; XX.length < RX;) XX.push(void 0)
    }
    class LX {
      set opaqueSortCompareFn(XX) {
        this._opaqueSortCompareFn = XX || LX.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(XX) {
        this._alphaTestSortCompareFn = XX || LX.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(XX) {
        this._transparentSortCompareFn = XX || LX.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = XX, this._opaqueSubMeshes = new fX.h(256), this._transparentSubMeshes = new fX.h(256), this._alphaTestSubMeshes = new fX.h(256), this._depthOnlySubMeshes = new fX.h(256), this._particleSystems = new fX.h(256), this._spriteManagers = new fX.h(256), this._empty = !0, this._edgesRenderers = new fX.d(16), this.disableDepthPrePass = !1, this._scene = RX, this.opaqueSortCompareFn = CX, this.alphaTestSortCompareFn = aX, this.transparentSortCompareFn = nX
      }
      render(XX, RX, CX, fX) {
        let aX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          nX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AX = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          oX = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          iX = arguments.length > 8 ? arguments[8] : void 0;
        if (XX) return void XX(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const LX = this._scene.gG();
        aX && 0 !== this._depthOnlySubMeshes.length && (LX.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), LX.setColorWrite(!0)), nX && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), AX && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const cX = LX.getStencilBuffer();
        if (LX.setStencilBuffer(!1), RX && this._renderSprites(), CX && this._renderParticles(fX), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), oX && (iX || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (LX.setStencilBuffer(cX), iX) iX(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const XX = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            XX.length && this._renderTransparent(XX)
          } else this._renderTransparent(this._transparentSubMeshes);
          LX.setAlphaMode(0)
        }
        if (LX.setStencilBuffer(!1), nX && this._edgesRenderers.length) {
          for (let XX = 0; XX < this._edgesRenderers.length; XX++) this._edgesRenderers.data[XX].render();
          LX.setAlphaMode(0)
        }
        LX.setStencilBuffer(cX)
      }
      _renderOpaqueSorted(XX) {
        LX._RenderSorted(XX, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(XX) {
        LX._RenderSorted(XX, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(XX) {
        LX._RenderSorted(XX, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(XX, RX, CX, fX, nX) {
        let cX, dX = 0;
        const hX = CX ? CX.globalPosition : LX._ZeroVector;
        if (fX && RX !== LX.PainterSortCompare)
          for (; dX < XX.length; dX++) cX = XX.data[dX], cX._alphaIndex = cX.getMesh().alphaIndex, cX._distanceToCamera = aX.r.Distance(cX.Zk().SaX.centerWorld, hX);
        const PX = XX.length;
        let GX = XX.data;
        const NX = PX !== GX.length && !oX;
        if (NX) {
          for (oX = !0, iX(AX, PX), dX = 0; dX < PX; dX++) AX[dX] = GX[dX];
          GX = AX
        } else PX !== GX.length && (GX = GX.slice(0, PX));
        try {
          RX && LX._StableSort(GX, PX, RX), LX._DrawSorted(GX, PX, fX, nX)
        } finally {
          NX && (AX.fill(void 0, 0, PX), oX = !1)
        }
      }
      static _DrawSorted(XX, RX, CX, fX) {
        let aX;
        const nX = XX[0].getMesh().Bx();
        for (let AX = 0; AX < RX; AX++) {
          if (aX = XX[AX], nX._activeMeshesFrozenButKeepClipping && !aX.isInFrustum(nX._frustumPlanes)) continue;
          let RX = !1;
          if (CX) {
            const XX = aX.RN();
            if (XX && XX.needDepthPrePass && !fX) {
              RX = !0;
              const CX = XX.Bx().gG();
              CX.setColorWrite(!1), CX.setAlphaMode(0), aX.render(!1), CX.setColorWrite(!0)
            }
          }
          const oX = aX._renderingMesh;
          !RX && oX._renderRunFollower(aX, CX) || aX.render(CX)
        }
      }
      static _StableSort(XX, RX, CX) {
        for (let fX = 0; fX < RX; fX += 16) {
          const aX = Math.min(fX + 16, RX);
          for (let RX = fX + 1; RX < aX; RX++) {
            const aX = XX[RX];
            let nX = fX,
              AX = RX;
            for (; nX < AX;) {
              const RX = nX + AX >>> 1;
              CX(aX, XX[RX]) < 0 ? AX = RX : nX = RX + 1
            }
            for (let CX = RX; CX > nX; CX--) XX[CX] = XX[CX - 1];
            XX[nX] = aX
          }
        }
        if (!(RX <= 16)) {
          iX(nX, RX);
          try {
            let fX = XX,
              aX = nX;
            for (let XX = 16; XX < RX; XX *= 2) {
              for (let AX = 0; AX < RX; AX += 2 * XX) {
                const nX = Math.min(AX + XX, RX),
                  oX = Math.min(AX + 2 * XX, RX);
                let iX = AX,
                  LX = nX,
                  cX = AX;
                if (nX < oX && CX(fX[nX], fX[nX - 1]) < 0)
                  for (; iX < nX && LX < oX;) aX[cX++] = CX(fX[LX], fX[iX]) < 0 ? fX[LX++] : fX[iX++];
                for (; iX < nX;) aX[cX++] = fX[iX++];
                for (; LX < oX;) aX[cX++] = fX[LX++]
              }
              const nX = aX;
              aX = fX, fX = nX
            }
            if (fX !== XX)
              for (let CX = 0; CX < RX; CX++) XX[CX] = fX[CX]
          } finally {
            nX.fill(void 0, 0, RX)
          }
        }
      }
      static defaultTransparentSortCompare(XX, RX) {
        return XX._alphaIndex > RX._alphaIndex ? 1 : XX._alphaIndex < RX._alphaIndex ? -1 : LX.backToFrontSortCompare(XX, RX)
      }
      static backToFrontSortCompare(XX, RX) {
        return XX._distanceToCamera < RX._distanceToCamera ? 1 : XX._distanceToCamera > RX._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(XX, RX) {
        return XX._distanceToCamera < RX._distanceToCamera ? -1 : XX._distanceToCamera > RX._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(XX, RX) {
        const CX = XX.getMesh(),
          fX = RX.getMesh();
        return CX.material && fX.material ? CX.material.uniqueId - fX.material.uniqueId : CX.uniqueId - fX.uniqueId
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
      dispatch(XX, RX, CX) {
        void 0 === RX && (RX = XX.getMesh()), void 0 === CX && (CX = XX.RN()), null !== CX && void 0 !== CX && (CX.needAlphaBlendingForMesh(RX) ? this._transparentSubMeshes.push(XX) : CX.needAlphaTestingForMesh(RX) ? (CX.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(XX), this._alphaTestSubMeshes.push(XX)) : (CX.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(XX), this._opaqueSubMeshes.push(XX)), RX._renderingGroup = this, RX._edgesRenderer && RX.isEnabled() && RX.isVisible && RX._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(RX._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(XX) {
        this._spriteManagers.push(XX), this._empty = !1
      }
      dispatchParticles(XX) {
        this._particleSystems.push(XX), this._empty = !1
      }
      _renderParticles(XX) {
        if (0 === this._particleSystems.length) return;
        const RX = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let CX = 0; CX < this._particleSystems.length; CX++) {
          const fX = this._particleSystems.data[CX];
          if (0 === (RX && RX.layerMask & fX.layerMask)) continue;
          const aX = fX.emitter;
          aX.position && XX && -1 === XX.indexOf(aX) || this._scene._activeParticles.addCount(fX.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const XX = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let RX = 0; RX < this._spriteManagers.length; RX++) {
          const CX = this._spriteManagers.data[RX];
          0 !== (XX && XX.layerMask & CX.layerMask) && CX.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    LX._ZeroVector = aX.r.Zero()
  },
  42131: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    var fX = CX(42140);
    class aX {}
    class nX {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(XX) {
        this._disableDepthPrePass = XX;
        for (const RX of this._renderingGroups) RX.disableDepthPrePass = XX
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(XX) {
        XX !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = XX, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const XX of this._scene.meshes)
          if (XX.yJ)
            for (const RX of XX.yJ) RX._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const XX of this._scene.spriteManagers) XX._wasDispatched = !1;
        for (const XX of this._scene.mJ) XX._wasDispatched = !1
      }
      constructor(XX) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new aX, this._maintainStateBetweenFrames = !1, this._scene = XX;
        for (let RX = nX.MIN_RENDERINGGROUPS; RX < nX.MAX_RENDERINGGROUPS; RX++) this._autoClearDepthStencil[RX] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(XX) {
        const RX = XX || 0;
        return this._prepareRenderingGroup(RX), this._renderingGroups[RX]
      }
      _clearDepthStencilBuffer() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.gG().clear(null, !1, XX, RX), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(XX, RX, CX, fX) {
        let aX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          AX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          oX = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          iX = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          LX = arguments.length > 8 ? arguments[8] : void 0,
          cX = arguments.length > 9 ? arguments[9] : void 0;
        const dX = this._renderingGroupInfo;
        dX.fe = this._scene, dX.camera = this._scene.activeCamera, dX.renderingManager = this;
        const hX = cX ?? this._scene.spriteManagers;
        if (hX && fX)
          for (let nX = 0; nX < hX.length; nX++) {
            const XX = hX[nX];
            this.dispatchSprites(XX)
          }
        for (let PX = nX.MIN_RENDERINGGROUPS; PX < nX.MAX_RENDERINGGROUPS; PX++) {
          this._depthStencilBufferAlreadyCleaned = PX === nX.MIN_RENDERINGGROUPS;
          const cX = this._renderingGroups[PX];
          if (!cX || cX._empty) continue;
          const hX = 1 << PX;
          if (dX.renderingGroupId = PX, this._scene.onBeforeRenderingGroupObservable.notifyObservers(dX, hX), nX.AUTOCLEAR) {
            const XX = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(PX) : this._autoClearDepthStencil[PX];
            XX && XX.autoClear && this._clearDepthStencilBuffer(XX.depth, XX.stencil)
          }
          for (let XX = 0, RX = this._scene._beforeRenderingGroupDrawStage; XX < RX.length; XX++) {
            RX[XX].action(PX)
          }
          cX.render(XX, fX, CX, RX, aX, AX, oX, iX, LX);
          for (let XX = 0, RX = this._scene._afterRenderingGroupDrawStage; XX < RX.length; XX++) {
            RX[XX].action(PX)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(dX, hX)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let XX = nX.MIN_RENDERINGGROUPS; XX < nX.MAX_RENDERINGGROUPS; XX++) {
            const RX = this._renderingGroups[XX];
            RX && RX.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let XX = nX.MIN_RENDERINGGROUPS; XX < nX.MAX_RENDERINGGROUPS; XX++) {
            const RX = this._renderingGroups[XX];
            RX && RX.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let XX = nX.MIN_RENDERINGGROUPS; XX < nX.MAX_RENDERINGGROUPS; XX++) {
          const RX = this._renderingGroups[XX];
          RX && RX.dispose()
        }
      }
      _prepareRenderingGroup(XX) {
        void 0 === this._renderingGroups[XX] && (this._renderingGroups[XX] = new fX.c(XX, this._scene, this._customOpaqueSortCompareFn[XX], this._customAlphaTestSortCompareFn[XX], this._customTransparentSortCompareFn[XX]), this._renderingGroups[XX].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(XX) {
        this.maintainStateBetweenFrames && XX._wasDispatched || (XX._wasDispatched = !0, this.getRenderingGroup(XX.renderingGroupId).dispatchSprites(XX))
      }
      dispatchParticles(XX) {
        this.maintainStateBetweenFrames && XX._wasDispatched || (XX._wasDispatched = !0, this.getRenderingGroup(XX.renderingGroupId).dispatchParticles(XX))
      }
      dispatch(XX, RX, CX) {
        void 0 === RX && (RX = XX.getMesh()), this.maintainStateBetweenFrames && XX._wasDispatched || (XX._wasDispatched = !0, this.getRenderingGroup(RX.renderingGroupId).dispatch(XX, RX, CX))
      }
      setRenderingOrder(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[XX] = RX, this._customAlphaTestSortCompareFn[XX] = CX, this._customTransparentSortCompareFn[XX] = fX, this._renderingGroups[XX]) {
          const RX = this._renderingGroups[XX];
          RX.opaqueSortCompareFn = this._customOpaqueSortCompareFn[XX], RX.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[XX], RX.transparentSortCompareFn = this._customTransparentSortCompareFn[XX]
        }
      }
      setRenderingAutoClearDepthStencil(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[XX] = {
          autoClear: RX,
          depth: CX,
          stencil: fX
        }
      }
      getAutoClearDepthStencilSetup(XX) {
        return this._autoClearDepthStencil[XX]
      }
    }
    nX.MAX_RENDERINGGROUPS = 4, nX.MIN_RENDERINGGROUPS = 0, nX.AUTOCLEAR = !0
  },
  41887: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    class fX {
      constructor(XX) {
        this._supportBlendParametersPerTarget = XX, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(XX) {
        this.setAlphaBlend(XX)
      }
      setAlphaBlend(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[RX] !== XX && (XX ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[RX] = XX, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(XX, RX, CX, fX) {
        this._blendConstants[0] === XX && this._blendConstants[1] === RX && this._blendConstants[2] === CX && this._blendConstants[3] === fX || (this._blendConstants[0] = XX, this._blendConstants[1] = RX, this._blendConstants[2] = CX, this._blendConstants[3] = fX, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(XX, RX, CX, fX) {
        const aX = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[aX + 0] === XX && this._blendFunctionParameters[aX + 1] === RX && this._blendFunctionParameters[aX + 2] === CX && this._blendFunctionParameters[aX + 3] === fX || (this._blendFunctionParameters[aX + 0] = XX, this._blendFunctionParameters[aX + 1] = RX, this._blendFunctionParameters[aX + 2] = CX, this._blendFunctionParameters[aX + 3] = fX, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(XX, RX) {
        const CX = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[CX + 0] === XX && this._blendEquationParameters[CX + 1] === RX || (this._blendEquationParameters[CX + 0] = XX, this._blendEquationParameters[CX + 1] = RX, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== RX && (this._numTargets = RX, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== CX && (this._blendDisabledTargetsMask = CX, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (XX.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === RX || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (RX > 1 && 0 !== CX && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & CX) ? XX.enable(XX.BLEND) : XX.disable(XX.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (XX.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (XX.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const fX = XX;
        if (this._isAlphaBlendDirty) {
          for (let aX = 0; aX < RX; aX++) {
            const RX = aX < this._numTargetEnabled ? aX : 0;
            this._alphaBlend[RX] && 0 === (CX & 1 << aX) ? fX.enableIndexed(XX.BLEND, aX) : fX.disableIndexed(XX.BLEND, aX)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let XX = 0; XX < RX; XX++) {
            const RX = XX < this._numTargetEnabled ? 4 * XX : 0;
            fX.blendFuncSeparateIndexed(XX, this._blendFunctionParameters[RX + 0], this._blendFunctionParameters[RX + 1], this._blendFunctionParameters[RX + 2], this._blendFunctionParameters[RX + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let XX = 0; XX < RX; XX++) {
            const RX = XX < this._numTargetEnabled ? 2 * XX : 0;
            fX.blendEquationSeparateIndexed(XX, this._blendEquationParameters[RX + 0], this._blendEquationParameters[RX + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(XX, RX) {
        let CX = 32774;
        switch (XX) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, RX);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, RX);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, RX);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, RX);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, RX);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, RX);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, RX);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, RX);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, RX);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, RX);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, RX);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, RX);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, RX);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, RX);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, RX);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, RX);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, RX), CX = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, RX), CX = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, RX);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, RX)
        }
        this.setAlphaEquationParameters(CX, CX, RX)
      }
    }
  },
  42160: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    class fX {}
    fX._IsPickingAvailable = !1
  },
  42062: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oC,
      g: () => nC
    });
    var fX = CX(42064),
      aX = CX(41873),
      nX = CX(41882),
      AX = CX(38580),
      oX = CX(42074);
    class iX {
      constructor() {
        this._count = 0, this._data = {}
      }
      YV(XX) {
        this.clear(), XX.forEach(((XX, RX) => this.add(XX, RX)))
      }
      get(XX) {
        const RX = this._data[XX];
        if (void 0 !== RX) return RX
      }
      getOrAddWithFactory(XX, RX) {
        let CX = this.get(XX);
        return void 0 !== CX || (CX = RX(XX), CX && this.add(XX, CX)), CX
      }
      getOrAdd(XX, RX) {
        const CX = this.get(XX);
        return void 0 !== CX ? CX : (this.add(XX, RX), RX)
      }
      contains(XX) {
        return void 0 !== this._data[XX]
      }
      add(XX, RX) {
        return void 0 === this._data[XX] && (this._data[XX] = RX, ++this._count, !0)
      }
      set(XX, RX) {
        return void 0 !== this._data[XX] && (this._data[XX] = RX, !0)
      }
      getAndRemove(XX) {
        const RX = this.get(XX);
        return void 0 !== RX ? (delete this._data[XX], --this._count, RX) : null
      }
      remove(XX) {
        return !!this.contains(XX) && (delete this._data[XX], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(XX) {
        for (const RX in this._data) {
          XX(RX, this._data[RX])
        }
      }
      first(XX) {
        for (const RX in this._data) {
          const CX = XX(RX, this._data[RX]);
          if (CX) return CX
        }
        return null
      }
    }
    var LX = CX(41997),
      cX = CX(38547),
      dX = CX(42079),
      hX = CX(42100),
      PX = CX(42108);
    class GX {
      constructor(XX, RX, CX, fX, aX, nX) {
        this.source = XX, this.pointerX = RX, this.pointerY = CX, this.meshUnderPointer = fX, this.sourceEvent = aX, this.additionalData = nX
      }
      static CreateNew(XX, RX, CX) {
        const fX = XX.Bx();
        return new GX(XX, fX.pointerX, fX.pointerY, fX.meshUnderPointer || XX, RX, CX)
      }
      static CreateNewFromSprite(XX, RX, CX, fX) {
        return new GX(XX, RX.pointerX, RX.pointerY, RX.meshUnderPointer, CX, fX)
      }
      static CreateNewFromScene(XX, RX) {
        return new GX(null, XX.pointerX, XX.pointerY, XX.meshUnderPointer, RX)
      }
      static CreateNewFromPrimitive(XX, RX, CX, fX) {
        return new GX(XX, RX.x, RX.y, null, CX, fX)
      }
    }
    var NX = CX(42120),
      eX = CX(42127),
      bX = CX(42131),
      QX = CX(42144),
      TX = CX(41840),
      uX = CX(38574),
      jX = CX(41861),
      SX = CX(42147);
    class zX {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const XX in zX.Triggers)
          if (Object.prototype.hasOwnProperty.call(zX.Triggers, XX)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const XX in zX.Triggers)
          if (Object.prototype.hasOwnProperty.call(zX.Triggers, XX)) {
            const RX = parseInt(XX);
            if (RX >= 1 && RX <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(XX) {
        for (const RX in zX.Triggers)
          if (Object.prototype.hasOwnProperty.call(zX.Triggers, RX)) {
            if (parseInt(RX) === XX) return !0
          } return !1
      }
    }
    zX.Triggers = {};
    var WX, ZX, JX, pX, BX, VX, MX, UX = CX(42150);
    ! function(XX) {
      XX[XX.Generic = 0] = "Generic", XX[XX.Keyboard = 1] = "Keyboard", XX[XX.Mouse = 2] = "Mouse", XX[XX.Touch = 3] = "Touch", XX[XX.DualShock = 4] = "DualShock", XX[XX.Xbox = 5] = "Xbox", XX[XX.Switch = 6] = "Switch", XX[XX.DualSense = 7] = "DualSense"
    }(WX || (WX = {})),
    function(XX) {
      XX[XX.Horizontal = 0] = "Horizontal", XX[XX.Vertical = 1] = "Vertical", XX[XX.LeftClick = 2] = "LeftClick", XX[XX.MiddleClick = 3] = "MiddleClick", XX[XX.RightClick = 4] = "RightClick", XX[XX.BrowserBack = 5] = "BrowserBack", XX[XX.BrowserForward = 6] = "BrowserForward", XX[XX.MouseWheelX = 7] = "MouseWheelX", XX[XX.MouseWheelY = 8] = "MouseWheelY", XX[XX.MouseWheelZ = 9] = "MouseWheelZ", XX[XX.Move = 12] = "Move"
    }(ZX || (ZX = {})),
    function(XX) {
      XX[XX.Horizontal = 0] = "Horizontal", XX[XX.Vertical = 1] = "Vertical", XX[XX.LeftClick = 2] = "LeftClick", XX[XX.MiddleClick = 3] = "MiddleClick", XX[XX.RightClick = 4] = "RightClick", XX[XX.BrowserBack = 5] = "BrowserBack", XX[XX.BrowserForward = 6] = "BrowserForward", XX[XX.MouseWheelX = 7] = "MouseWheelX", XX[XX.MouseWheelY = 8] = "MouseWheelY", XX[XX.MouseWheelZ = 9] = "MouseWheelZ", XX[XX.DeltaHorizontal = 10] = "DeltaHorizontal", XX[XX.DeltaVertical = 11] = "DeltaVertical"
    }(JX || (JX = {})),
    function(XX) {
      XX[XX.Cross = 0] = "Cross", XX[XX.Circle = 1] = "Circle", XX[XX.Square = 2] = "Square", XX[XX.Triangle = 3] = "Triangle", XX[XX.L1 = 4] = "L1", XX[XX.R1 = 5] = "R1", XX[XX.L2 = 6] = "L2", XX[XX.R2 = 7] = "R2", XX[XX.Share = 8] = "Share", XX[XX.Options = 9] = "Options", XX[XX.L3 = 10] = "L3", XX[XX.R3 = 11] = "R3", XX[XX.DPadUp = 12] = "DPadUp", XX[XX.DPadDown = 13] = "DPadDown", XX[XX.DPadLeft = 14] = "DPadLeft", XX[XX.DPadRight = 15] = "DPadRight", XX[XX.Home = 16] = "Home", XX[XX.TouchPad = 17] = "TouchPad", XX[XX.LStickXAxis = 18] = "LStickXAxis", XX[XX.LStickYAxis = 19] = "LStickYAxis", XX[XX.RStickXAxis = 20] = "RStickXAxis", XX[XX.RStickYAxis = 21] = "RStickYAxis"
    }(pX || (pX = {})),
    function(XX) {
      XX[XX.Cross = 0] = "Cross", XX[XX.Circle = 1] = "Circle", XX[XX.Square = 2] = "Square", XX[XX.Triangle = 3] = "Triangle", XX[XX.L1 = 4] = "L1", XX[XX.R1 = 5] = "R1", XX[XX.L2 = 6] = "L2", XX[XX.R2 = 7] = "R2", XX[XX.Create = 8] = "Create", XX[XX.Options = 9] = "Options", XX[XX.L3 = 10] = "L3", XX[XX.R3 = 11] = "R3", XX[XX.DPadUp = 12] = "DPadUp", XX[XX.DPadDown = 13] = "DPadDown", XX[XX.DPadLeft = 14] = "DPadLeft", XX[XX.DPadRight = 15] = "DPadRight", XX[XX.Home = 16] = "Home", XX[XX.TouchPad = 17] = "TouchPad", XX[XX.LStickXAxis = 18] = "LStickXAxis", XX[XX.LStickYAxis = 19] = "LStickYAxis", XX[XX.RStickXAxis = 20] = "RStickXAxis", XX[XX.RStickYAxis = 21] = "RStickYAxis"
    }(BX || (BX = {})),
    function(XX) {
      XX[XX.A = 0] = "A", XX[XX.B = 1] = "B", XX[XX.X = 2] = "X", XX[XX.Y = 3] = "Y", XX[XX.LB = 4] = "LB", XX[XX.RB = 5] = "RB", XX[XX.LT = 6] = "LT", XX[XX.RT = 7] = "RT", XX[XX.Back = 8] = "Back", XX[XX.Start = 9] = "Start", XX[XX.LS = 10] = "LS", XX[XX.RS = 11] = "RS", XX[XX.DPadUp = 12] = "DPadUp", XX[XX.DPadDown = 13] = "DPadDown", XX[XX.DPadLeft = 14] = "DPadLeft", XX[XX.DPadRight = 15] = "DPadRight", XX[XX.Home = 16] = "Home", XX[XX.LStickXAxis = 17] = "LStickXAxis", XX[XX.LStickYAxis = 18] = "LStickYAxis", XX[XX.RStickXAxis = 19] = "RStickXAxis", XX[XX.RStickYAxis = 20] = "RStickYAxis"
    }(VX || (VX = {})),
    function(XX) {
      XX[XX.B = 0] = "B", XX[XX.A = 1] = "A", XX[XX.Y = 2] = "Y", XX[XX.X = 3] = "X", XX[XX.L = 4] = "L", XX[XX.R = 5] = "R", XX[XX.ZL = 6] = "ZL", XX[XX.ZR = 7] = "ZR", XX[XX.Minus = 8] = "Minus", XX[XX.Plus = 9] = "Plus", XX[XX.LS = 10] = "LS", XX[XX.RS = 11] = "RS", XX[XX.DPadUp = 12] = "DPadUp", XX[XX.DPadDown = 13] = "DPadDown", XX[XX.DPadLeft = 14] = "DPadLeft", XX[XX.DPadRight = 15] = "DPadRight", XX[XX.Home = 16] = "Home", XX[XX.Capture = 17] = "Capture", XX[XX.LStickXAxis = 18] = "LStickXAxis", XX[XX.LStickYAxis = 19] = "LStickYAxis", XX[XX.RStickXAxis = 20] = "RStickXAxis", XX[XX.RStickYAxis = 21] = "RStickYAxis"
    }(MX || (MX = {}));
    var FX = CX(42154);
    class xX {
      static CreateDeviceEvent(XX, RX, CX, fX, aX, nX, AX) {
        switch (XX) {
          case WX.Keyboard:
            return this._CreateKeyboardEvent(CX, fX, aX, nX);
          case WX.Mouse:
            if (CX === ZX.MouseWheelX || CX === ZX.MouseWheelY || CX === ZX.MouseWheelZ) return this._CreateWheelEvent(XX, RX, CX, fX, aX, nX);
          case WX.Touch:
            return this._CreatePointerEvent(XX, RX, CX, fX, aX, nX, AX);
          default:
            throw `Unable to generate event for device ${WX[XX]}`
        }
      }
      static _CreatePointerEvent(XX, RX, CX, fX, aX, nX, AX) {
        const oX = this._CreateMouseEvent(XX, RX, CX, fX, aX, nX);
        XX === WX.Mouse ? (oX.deviceType = WX.Mouse, oX.pointerId = 1, oX.pointerType = "mouse") : (oX.deviceType = WX.Touch, oX.pointerId = AX ?? RX, oX.pointerType = "touch");
        let iX = 0;
        return iX += aX.pollInput(XX, RX, ZX.LeftClick), iX += 2 * aX.pollInput(XX, RX, ZX.RightClick), iX += 4 * aX.pollInput(XX, RX, ZX.MiddleClick), oX.buttons = iX, CX === ZX.Move ? oX.type = "pointermove" : CX >= ZX.LeftClick && CX <= ZX.RightClick && (oX.type = 1 === fX ? "pointerdown" : "pointerup", oX.button = CX - 2), oX
      }
      static _CreateWheelEvent(XX, RX, CX, fX, aX, nX) {
        const AX = this._CreateMouseEvent(XX, RX, CX, fX, aX, nX);
        switch (AX.pointerId = 1, AX.type = "wheel", AX.deltaMode = FX.e.DOM_DELTA_PIXEL, AX.deltaX = 0, AX.deltaY = 0, AX.deltaZ = 0, CX) {
          case ZX.MouseWheelX:
            AX.deltaX = fX;
            break;
          case ZX.MouseWheelY:
            AX.deltaY = fX;
            break;
          case ZX.MouseWheelZ:
            AX.deltaZ = fX
        }
        return AX
      }
      static _CreateMouseEvent(XX, RX, CX, fX, aX, nX) {
        const AX = this._CreateEvent(nX),
          oX = aX.pollInput(XX, RX, ZX.Horizontal),
          iX = aX.pollInput(XX, RX, ZX.Vertical);
        return nX ? (AX.movementX = 0, AX.movementY = 0, AX.offsetX = AX.movementX - nX.getBoundingClientRect().x, AX.offsetY = AX.movementY - nX.getBoundingClientRect().y) : (AX.movementX = aX.pollInput(XX, RX, 10), AX.movementY = aX.pollInput(XX, RX, 11), AX.offsetX = 0, AX.offsetY = 0), this._CheckNonCharacterKeys(AX, aX), AX.clientX = oX, AX.clientY = iX, AX.x = oX, AX.y = iX, AX.deviceType = XX, AX.deviceSlot = RX, AX.inputIndex = CX, AX
      }
      static _CreateKeyboardEvent(XX, RX, CX, fX) {
        const aX = this._CreateEvent(fX);
        return this._CheckNonCharacterKeys(aX, CX), aX.deviceType = WX.Keyboard, aX.deviceSlot = 0, aX.inputIndex = XX, aX.type = 1 === RX ? "keydown" : "keyup", aX.key = String.fromCharCode(XX), aX.keyCode = XX, aX
      }
      static _CheckNonCharacterKeys(XX, RX) {
        const CX = RX.isDeviceAvailable(WX.Keyboard),
          fX = CX && 1 === RX.pollInput(WX.Keyboard, 0, 18),
          aX = CX && 1 === RX.pollInput(WX.Keyboard, 0, 17),
          nX = CX && (1 === RX.pollInput(WX.Keyboard, 0, 91) || 1 === RX.pollInput(WX.Keyboard, 0, 92) || 1 === RX.pollInput(WX.Keyboard, 0, 93)),
          AX = CX && 1 === RX.pollInput(WX.Keyboard, 0, 16);
        XX.altKey = fX, XX.ctrlKey = aX, XX.metaKey = nX, XX.shiftKey = AX
      }
      static _CreateEvent(XX) {
        const RX = {
          preventDefault: () => {}
        };
        return RX.target = XX, RX
      }
    }
    class yX {
      constructor(XX, RX, CX) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(XX, RX, ((XX, RX, fX, aX) => {
          const nX = xX.CreateDeviceEvent(XX, RX, fX, aX, this);
          CX(XX, RX, nX)
        })) : this._createDummyNativeInput()
      }
      pollInput(XX, RX, CX) {
        return this._nativeInput.pollInput(XX, RX, CX)
      }
      isDeviceAvailable(XX) {
        return XX === WX.Mouse || XX === WX.Touch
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
    const kX = Object.keys(ZX).length / 2;
    class mX {
      constructor(XX, RX, CX, aX) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = fX.h.IsSafari(), this._usingMacOs = (0, TX.h)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = XX => {}, this._keyboardUpEvent = XX => {}, this._keyboardBlurEvent = XX => {}, this._pointerMoveEvent = XX => {}, this._pointerDownEvent = XX => {}, this._pointerUpEvent = XX => {}, this._pointerCancelEvent = XX => {}, this._pointerCancelTouch = XX => {}, this._pointerLeaveEvent = XX => {}, this._pointerWheelEvent = XX => {}, this._pointerBlurEvent = XX => {}, this._pointerMacOsChromeOutEvent = XX => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, TX.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, TX.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = XX => {}, this._gamepadDisconnectedEvent = XX => {}, this._eventPrefix = fX.h.GetPointerPrefix(XX), this._engine = XX, this._onDeviceConnected = RX, this._onDeviceDisconnected = CX, this._onInputChanged = aX, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(XX, RX, CX) {
        const aX = this._inputs[XX][RX];
        if (!aX) throw `Unable to find device ${WX[XX]}`;
        XX >= WX.DualShock && XX <= WX.DualSense && this._updateDevice(XX, RX, CX);
        const nX = aX[CX];
        if (void 0 === nX) throw `Unable to find input ${CX} for device ${WX[XX]} in slot ${RX}`;
        return CX === ZX.Move && fX.h.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), nX
      }
      isDeviceAvailable(XX) {
        return void 0 !== this._inputs[XX]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const XX = this?._engine.getInputElement();
        if (XX && (!this._eventsAttached || this._elementToAttachTo !== XX)) {
          if (this._disableEvents(), this._inputs)
            for (const XX of this._inputs)
              if (XX)
                for (const RX in XX) {
                  const CX = XX[+RX];
                  if (CX)
                    for (let XX = 0; XX < CX.length; XX++) CX[XX] = 0
                }
          this._elementToAttachTo = XX, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const XX = navigator.getGamepads();
          for (const RX of XX) RX && this._addGamePad(RX)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(WX.Mouse, 0, 0, 0)
      }
      _addGamePad(XX) {
        const RX = this._getGamepadDeviceType(XX.id),
          CX = XX.index;
        this._gamepads = this._gamepads || new Array(XX.index + 1), this._registerDevice(RX, CX, XX.buttons.length + XX.axes.length), this._gamepads[CX] = RX
      }
      _addPointerDevice(XX, RX, CX, fX) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(XX, RX, kX);
        const aX = this._inputs[XX][RX];
        aX[0] = CX, aX[1] = fX
      }
      _registerDevice(XX, RX, CX) {
        if (void 0 === RX) throw `Unable to register device ${WX[XX]} to undefined slot.`;
        if (this._inputs[XX] || (this._inputs[XX] = {}), !this._inputs[XX][RX]) {
          const fX = new Array(CX);
          fX.fill(0), this._inputs[XX][RX] = fX, this._onDeviceConnected(XX, RX)
        }
      }
      _unregisterDevice(XX, RX) {
        this._inputs[XX][RX] && (delete this._inputs[XX][RX], this._onDeviceDisconnected(XX, RX))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = XX => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(WX.Keyboard, 0, 255));
          const RX = this._inputs[WX.Keyboard][0];
          if (RX) {
            RX[XX.keyCode] = 1;
            const CX = XX;
            CX.inputIndex = XX.keyCode, this._usingMacOs && XX.metaKey && "Meta" !== XX.key && (this._metaKeys.includes(XX.keyCode) || this._metaKeys.push(XX.keyCode)), this._onInputChanged(WX.Keyboard, 0, CX)
          }
        }, this._keyboardUpEvent = XX => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(WX.Keyboard, 0, 255));
          const RX = this._inputs[WX.Keyboard][0];
          if (RX) {
            RX[XX.keyCode] = 0;
            const CX = XX;
            if (CX.inputIndex = XX.keyCode, this._usingMacOs && "Meta" === XX.key && this._metaKeys.length > 0) {
              for (const XX of this._metaKeys) {
                const CX = xX.CreateDeviceEvent(WX.Keyboard, 0, XX, 0, this, this._elementToAttachTo);
                RX[XX] = 0, this._onInputChanged(WX.Keyboard, 0, CX)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(WX.Keyboard, 0, CX)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const XX = this._inputs[WX.Keyboard][0];
            for (let RX = 0; RX < XX.length; RX++)
              if (0 !== XX[RX]) {
                XX[RX] = 0;
                const CX = xX.CreateDeviceEvent(WX.Keyboard, 0, RX, 0, this, this._elementToAttachTo);
                this._onInputChanged(WX.Keyboard, 0, CX)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, TX.h)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let fX = 0; fX < this._maxTouchPoints; fX++) this._activeTouchIds[fX] = -1;
        this._pointerMoveEvent = XX => {
          const RX = this._getPointerType(XX);
          let CX = RX === WX.Mouse ? 0 : this._activeTouchIds.indexOf(XX.pointerId);
          if (RX === WX.Touch && -1 === CX) {
            if (0 === XX.buttons) return;
            const aX = this._activeTouchIds.indexOf(-1);
            if (!(aX >= 0)) return void fX.h.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            CX = aX, this._activeTouchIds[aX] = XX.pointerId, this._onDeviceConnected(RX, CX)
          }
          this._inputs[RX] || (this._inputs[RX] = {}), this._inputs[RX][CX] || this._addPointerDevice(RX, CX, XX.clientX, XX.clientY);
          const aX = this._inputs[RX][CX];
          if (aX) {
            const fX = XX;
            fX.inputIndex = ZX.Move, aX[ZX.Horizontal] = XX.clientX, aX[ZX.Vertical] = XX.clientY, RX === WX.Touch && 0 === aX[ZX.LeftClick] && (aX[ZX.LeftClick] = 1), void 0 === XX.pointerId && (XX.pointerId = this._mouseId), this._onInputChanged(RX, CX, fX), this._usingSafari || -1 === XX.button || (fX.inputIndex = XX.button + 2, aX[XX.button + 2] = aX[XX.button + 2] ? 0 : 1, this._onInputChanged(RX, CX, fX))
          }
        }, this._pointerDownEvent = XX => {
          const RX = this._getPointerType(XX);
          let CX = RX === WX.Mouse ? 0 : XX.pointerId;
          if (RX === WX.Touch) {
            let RX = this._activeTouchIds.indexOf(XX.pointerId);
            if (-1 === RX && (RX = this._activeTouchIds.indexOf(-1)), !(RX >= 0)) return void fX.h.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            CX = RX, this._activeTouchIds[RX] = XX.pointerId
          }
          this._inputs[RX] || (this._inputs[RX] = {}), this._inputs[RX][CX] ? RX === WX.Touch && this._onDeviceConnected(RX, CX) : this._addPointerDevice(RX, CX, XX.clientX, XX.clientY);
          const aX = this._inputs[RX][CX];
          if (aX) {
            const fX = aX[ZX.Horizontal],
              AX = aX[ZX.Vertical];
            if (RX === WX.Mouse) {
              if (void 0 === XX.pointerId && (XX.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (nX) {}
            } else if (XX.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(XX.pointerId)
            } catch (nX) {}
            aX[ZX.Horizontal] = XX.clientX, aX[ZX.Vertical] = XX.clientY, aX[XX.button + 2] = 1;
            const oX = XX;
            oX.inputIndex = XX.button + 2, this._onInputChanged(RX, CX, oX), fX === XX.clientX && AX === XX.clientY || (oX.inputIndex = ZX.Move, this._onInputChanged(RX, CX, oX))
          }
        }, this._pointerUpEvent = XX => {
          const RX = this._getPointerType(XX),
            CX = RX === WX.Mouse ? 0 : this._activeTouchIds.indexOf(XX.pointerId);
          if (RX === WX.Touch) {
            if (-1 === CX) return;
            this._activeTouchIds[CX] = -1
          }
          const fX = this._inputs[RX]?.[CX];
          let aX = XX.button,
            nX = fX && 0 !== fX[aX + 2];
          if (!nX && this._isUsingFirefox && this._usingMacOs && fX && (aX = 2 === aX ? 0 : 2, nX = 0 !== fX[aX + 2]), nX) {
            const nX = fX[ZX.Horizontal],
              AX = fX[ZX.Vertical];
            fX[ZX.Horizontal] = XX.clientX, fX[ZX.Vertical] = XX.clientY, fX[aX + 2] = 0;
            const oX = XX;
            void 0 === XX.pointerId && (XX.pointerId = this._mouseId), nX === XX.clientX && AX === XX.clientY || (oX.inputIndex = ZX.Move, this._onInputChanged(RX, CX, oX)), oX.inputIndex = aX + 2, RX === WX.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : XX.pointerId && this._elementToAttachTo.hasPointerCapture?.(XX.pointerId) && this._elementToAttachTo.releasePointerCapture(XX.pointerId), this._onInputChanged(RX, CX, oX), RX === WX.Touch && this._onDeviceDisconnected(RX, CX)
          }
        }, this._pointerCancelTouch = XX => {
          const RX = this._activeTouchIds.indexOf(XX);
          if (-1 === RX) return;
          this._elementToAttachTo.hasPointerCapture?.(XX) && this._elementToAttachTo.releasePointerCapture(XX), this._inputs[WX.Touch][RX][ZX.LeftClick] = 0;
          const CX = xX.CreateDeviceEvent(WX.Touch, RX, ZX.LeftClick, 0, this, this._elementToAttachTo, XX);
          this._onInputChanged(WX.Touch, RX, CX), this._activeTouchIds[RX] = -1, this._onDeviceDisconnected(WX.Touch, RX)
        }, this._pointerCancelEvent = XX => {
          if ("mouse" === XX.pointerType) {
            const XX = this._inputs[WX.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let RX = ZX.LeftClick; RX <= ZX.BrowserForward; RX++)
              if (1 === XX[RX]) {
                XX[RX] = 0;
                const CX = xX.CreateDeviceEvent(WX.Mouse, 0, RX, 0, this, this._elementToAttachTo);
                this._onInputChanged(WX.Mouse, 0, CX)
              }
          } else this._pointerCancelTouch(XX.pointerId)
        }, this._pointerLeaveEvent = XX => {
          "pen" === XX.pointerType && this._pointerCancelTouch(XX.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let XX = !1;
        const RX = function() {};
        try {
          const CX = Object.defineProperty({}, "passive", {
            get: function() {
              XX = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", RX, CX), this._elementToAttachTo.removeEventListener("test", RX, CX)
        } catch (CX) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(WX.Mouse)) {
            const XX = this._inputs[WX.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let RX = ZX.LeftClick; RX <= ZX.BrowserForward; RX++)
              if (1 === XX[RX]) {
                XX[RX] = 0;
                const CX = xX.CreateDeviceEvent(WX.Mouse, 0, RX, 0, this, this._elementToAttachTo);
                this._onInputChanged(WX.Mouse, 0, CX)
              }
          }
          if (this.isDeviceAvailable(WX.Touch)) {
            const XX = this._inputs[WX.Touch];
            for (let RX = 0; RX < this._activeTouchIds.length; RX++) {
              const CX = this._activeTouchIds[RX];
              if (this._elementToAttachTo.hasPointerCapture?.(CX) && this._elementToAttachTo.releasePointerCapture(CX), -1 !== CX && 1 === XX[RX]?.[ZX.LeftClick]) {
                XX[RX][ZX.LeftClick] = 0;
                const fX = xX.CreateDeviceEvent(WX.Touch, RX, ZX.LeftClick, 0, this, this._elementToAttachTo, CX);
                this._onInputChanged(WX.Touch, RX, fX), this._activeTouchIds[RX] = -1, this._onDeviceDisconnected(WX.Touch, RX)
              }
            }
          }
        }, this._pointerWheelEvent = XX => {
          const RX = WX.Mouse;
          this._inputs[RX] || (this._inputs[RX] = []), this._inputs[RX][0] || (this._pointerActive = !0, this._registerDevice(RX, 0, kX));
          const CX = this._inputs[RX][0];
          if (CX) {
            CX[ZX.MouseWheelX] = XX.deltaX || 0, CX[ZX.MouseWheelY] = XX.deltaY || XX.wheelDelta || 0, CX[ZX.MouseWheelZ] = XX.deltaZ || 0;
            const fX = XX;
            void 0 === XX.pointerId && (XX.pointerId = this._mouseId), 0 !== CX[ZX.MouseWheelX] && (fX.inputIndex = ZX.MouseWheelX, this._onInputChanged(RX, 0, fX)), 0 !== CX[ZX.MouseWheelY] && (fX.inputIndex = ZX.MouseWheelY, this._onInputChanged(RX, 0, fX)), 0 !== CX[ZX.MouseWheelZ] && (fX.inputIndex = ZX.MouseWheelZ, this._onInputChanged(RX, 0, fX))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = XX => {
          XX.buttons > 1 && this._pointerCancelEvent(XX)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!XX && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(WX.Mouse)) {
            const XX = this._inputs[WX.Mouse][0];
            XX[ZX.MouseWheelX] = 0, XX[ZX.MouseWheelY] = 0, XX[ZX.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = XX => {
          this._addGamePad(XX.gamepad)
        }, this._gamepadDisconnectedEvent = XX => {
          if (this._gamepads) {
            const RX = this._getGamepadDeviceType(XX.gamepad.id),
              CX = XX.gamepad.index;
            this._unregisterDevice(RX, CX), delete this._gamepads[CX]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(XX, RX, CX) {
        const fX = navigator.getGamepads()[RX];
        if (fX && XX === this._gamepads[RX]) {
          const aX = this._inputs[XX][RX];
          CX >= fX.buttons.length ? aX[CX] = fX.axes[CX - fX.buttons.length].valueOf() : aX[CX] = fX.buttons[CX].value
        }
      }
      _getGamepadDeviceType(XX) {
        return -1 !== XX.indexOf("054c") ? -1 !== XX.indexOf("0ce6") ? WX.DualSense : WX.DualShock : -1 !== XX.indexOf("Xbox One") || -1 !== XX.search("Xbox 360") || -1 !== XX.search("xinput") || -1 !== XX.indexOf("045e") && -1 === XX.indexOf("Surface Dock") ? WX.Xbox : -1 !== XX.indexOf("057e") ? WX.Switch : WX.Generic
      }
      _getPointerType(XX) {
        let RX = WX.Mouse;
        return ("touch" === XX.pointerType || "pen" === XX.pointerType || XX.touches) && (RX = WX.Touch), RX
      }
    }
    class vX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = RX, this.deviceSlot = CX, this.onInputChangedObservable = new AX.d, this._deviceInputSystem = XX
      }
      getInput(XX) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, XX)
      }
    }
    class KX {
      constructor(XX) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = XX => {
          for (let RX = 0; RX < this._devices.length; RX++) {
            const CX = this._devices[RX];
            for (const fX in CX) {
              const CX = +fX;
              XX._addDevice(new vX(this._deviceInputSystem, RX, CX))
            }
          }
          this._registeredManagers.push(XX)
        }, this.unregisterManager = XX => {
          const RX = this._registeredManagers.indexOf(XX);
          RX > -1 && this._registeredManagers.splice(RX, 1)
        };
        const RX = Object.keys(WX).length / 2;
        this._devices = new Array(RX);
        const CX = (XX, RX) => {
            this._devices[XX] || (this._devices[XX] = new Array), this._devices[XX][RX] || (this._devices[XX][RX] = RX);
            for (const CX of this._registeredManagers) {
              const fX = new vX(this._deviceInputSystem, XX, RX);
              CX._addDevice(fX)
            }
          },
          fX = (XX, RX) => {
            this._devices[XX]?.[RX] && delete this._devices[XX][RX];
            for (const CX of this._registeredManagers) CX._removeDevice(XX, RX)
          },
          aX = (XX, RX, CX) => {
            if (CX)
              for (const fX of this._registeredManagers) fX._onInputChanged(XX, RX, CX)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new yX(CX, fX, aX) : this._deviceInputSystem = new mX(XX, CX, fX, aX)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class qX {
      getDeviceSource(XX, RX) {
        if (void 0 === RX) {
          if (void 0 === this._firstDevice[XX]) return null;
          RX = this._firstDevice[XX]
        }
        return this._devices[XX] && void 0 !== this._devices[XX][RX] ? this._devices[XX][RX] : null
      }
      getDeviceSources(XX) {
        return this._devices[XX] ? this._devices[XX].filter((XX => !!XX)) : []
      }
      constructor(XX) {
        const RX = Object.keys(WX).length / 2;
        this._devices = new Array(RX), this._firstDevice = new Array(RX), this._engine = XX, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new KX(XX)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new AX.d((XX => {
          for (const RX of this._devices)
            if (RX)
              for (const CX of RX) CX && this.onDeviceConnectedObservable.notifyObserver(XX, CX)
        })), this.onDeviceDisconnectedObservable = new AX.d, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = XX.vx.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.vx.remove(this._onDisposeObserver)
      }
      _addDevice(XX) {
        this._devices[XX.deviceType] || (this._devices[XX.deviceType] = []), this._devices[XX.deviceType][XX.deviceSlot] || (this._devices[XX.deviceType][XX.deviceSlot] = XX, this._updateFirstDevices(XX.deviceType)), this.onDeviceConnectedObservable.notifyObservers(XX)
      }
      _removeDevice(XX, RX) {
        const CX = this._devices[XX]?.[RX];
        this.onDeviceDisconnectedObservable.notifyObservers(CX), this._devices[XX]?.[RX] && delete this._devices[XX][RX], this._updateFirstDevices(XX)
      }
      _onInputChanged(XX, RX, CX) {
        this._devices[XX]?.[RX]?.onInputChangedObservable.notifyObservers(CX)
      }
      _updateFirstDevices(XX) {
        switch (XX) {
          case WX.Keyboard:
          case WX.Mouse:
            this._firstDevice[XX] = 0;
            break;
          case WX.Touch:
          case WX.DualSense:
          case WX.DualShock:
          case WX.Xbox:
          case WX.Switch:
          case WX.Generic: {
            delete this._firstDevice[XX];
            const RX = this._devices[XX];
            if (RX)
              for (let CX = 0; CX < RX.length; CX++)
                if (RX[CX]) {
                  this._firstDevice[XX] = CX;
                  break
                } break
          }
        }
      }
    }
    var lX = CX(42160);
    class YX {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get Gi() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(XX) {
        this._singleClick = XX
      }
      set Gi(XX) {
        this._doubleClick = XX
      }
      set hasSwiped(XX) {
        this._hasSwiped = XX
      }
      set ignore(XX) {
        this._ignore = XX
      }
    }
    class DX {
      constructor(XX) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new cX.n(0, 0), this._previousStartingPointerPosition = new cX.n(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = XX || uX.b.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(XX) {
        return this._meshUnderPointerId[XX] || null
      }
      get unTranslatedPointer() {
        return new cX.n(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(XX) {
        this._pointerX = XX
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(XX) {
        this._pointerY = XX
      }
      _updatePointerPosition(XX) {
        const RX = this._scene.gG().getInputElementClientRect();
        RX && (this._pointerX = XX.clientX - RX.left, this._pointerY = XX.clientY - RX.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(XX, RX) {
        const CX = this._scene,
          fX = CX.gG(),
          aX = fX.getInputElement();
        aX && (aX.tabIndex = fX.canvasTabIndex, CX.doNotHandleCursors || (aX.style.cursor = CX.defaultCursor)), this._setCursorAndPointerOverMesh(XX, RX, CX);
        for (const oX of CX._pointerMoveStage) {
          XX = XX || this._pickMove(RX);
          const CX = !!XX?.pickedMesh;
          XX = oX.action(this._unTranslatedPointerX, this._unTranslatedPointerY, XX, CX, aX)
        }
        const nX = RX.inputIndex >= ZX.MouseWheelX && RX.inputIndex <= ZX.MouseWheelZ ? SX.e.POINTERWHEEL : SX.e.POINTERMOVE;
        let AX;
        CX.onPointerMove && (XX = XX || this._pickMove(RX), CX.onPointerMove(RX, XX, nX)), XX ? (AX = new SX.h(nX, RX, XX), this._setRayOnPointerInfo(XX, RX)) : (AX = new SX.h(nX, RX, null, this), this._movePointerInfo = AX), CX.onPointerObservable.hasObservers() && CX.onPointerObservable.notifyObservers(AX, nX)
      }
      _setRayOnPointerInfo(XX, RX) {
        const CX = this._scene;
        XX && lX.b._IsPickingAvailable && (XX.ray || (XX.ray = CX.createPickingRay(RX.offsetX, RX.offsetY, cX.b.Identity(), CX.activeCamera)))
      }
      _addCameraPointerObserver(XX, RX) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(XX, RX)
      }
      _removeCameraPointerObserver(XX) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(XX)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(XX, RX, CX) {
        const fX = this._scene,
          aX = new SX.f(CX, RX, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return XX && (aX.originalPickingInfo = XX, aX.ray = XX.ray, "xr-near" === RX.pointerType && XX.originMesh && (aX.nearInteractionPickingInfo = XX)), fX.onPrePointerObservable.notifyObservers(aX, CX), !!aX.skipOnPointerObservable
      }
      _pickMove(XX) {
        const RX = this._scene,
          CX = RX.UP(this._unTranslatedPointerX, this._unTranslatedPointerY, RX.pointerMovePredicate, RX.pointerMoveFastCheck, RX.cameraToUseForPointers, RX.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(CX, XX, RX), CX
      }
      _updateMeshUnderPointer() {
        const XX = this._scene;
        if (!XX.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || XX.skipPointerMovePicking || !XX.cameraToUseForPointers && !XX.activeCamera) return;
        this._ensurePointerMovePredicate();
        const RX = this._pointerX,
          CX = this._pointerY,
          fX = this._unTranslatedPointerX,
          aX = this._unTranslatedPointerY;
        for (const nX of this._latestPointerMoveEvents.values()) this._pointerX = nX.pointerX, this._pointerY = nX.pointerY, this._unTranslatedPointerX = nX.unTranslatedPointerX, this._unTranslatedPointerY = nX.unTranslatedPointerY, this._pickMove(nX.event);
        this._pointerX = RX, this._pointerY = CX, this._unTranslatedPointerX = fX, this._unTranslatedPointerY = aX
      }
      _ensurePointerMovePredicate() {
        const XX = this._scene;
        XX.pointerMovePredicate || (XX.pointerMovePredicate = RX => (RX._isPointerMovePickable ?? RX.ne) && RX.isVisible && RX.isReady() && RX.isEnabled() && (RX.enablePointerMoveEvents || XX.constantlyUpdateMeshUnderPointer || null !== RX._getActionManagerForTrigger()) && (!XX.cameraToUseForPointers || 0 !== (XX.cameraToUseForPointers.layerMask & RX.layerMask)))
      }
      _setCursorAndPointerOverMesh(XX, RX, CX) {
        const fX = CX.gG().getInputElement();
        if (XX?.pickedMesh) {
          if (this.setPointerOverMesh(XX.pickedMesh, RX.pointerId, XX, RX), !CX.doNotHandleCursors && fX && this._pointerOverMesh) {
            const XX = this._pointerOverMesh._getActionManagerForTrigger();
            XX && XX.hasPointerTriggers && (fX.style.cursor = XX.hoverCursor || CX.hoverCursor)
          }
        } else this.setPointerOverMesh(null, RX.pointerId, XX, RX)
      }
      simulatePointerMove(XX, RX) {
        const CX = new PointerEvent("pointermove", RX);
        CX.inputIndex = ZX.Move, this._checkPrePointerObservable(XX, CX, SX.e.POINTERMOVE) || this._processPointerMove(XX, CX)
      }
      simulatePointerDown(XX, RX) {
        const CX = new PointerEvent("pointerdown", RX);
        CX.inputIndex = CX.button + 2, this._checkPrePointerObservable(XX, CX, SX.e.POINTERDOWN) || this._processPointerDown(XX, CX)
      }
      _processPointerDown(XX, RX) {
        const CX = this._scene;
        if (XX?.pickedMesh) {
          this._pickedDownMesh = XX.pickedMesh;
          const fX = XX.pickedMesh._getActionManagerForTrigger();
          if (fX) {
            if (fX.hasPickTriggers) switch (fX.processTrigger(5, new GX(XX.pickedMesh, CX.pointerX, CX.pointerY, XX.pickedMesh, RX, XX)), RX.button) {
              case 0:
                fX.processTrigger(2, new GX(XX.pickedMesh, CX.pointerX, CX.pointerY, XX.pickedMesh, RX, XX));
                break;
              case 1:
                fX.processTrigger(4, new GX(XX.pickedMesh, CX.pointerX, CX.pointerY, XX.pickedMesh, RX, XX));
                break;
              case 2:
                fX.processTrigger(3, new GX(XX.pickedMesh, CX.pointerX, CX.pointerY, XX.pickedMesh, RX, XX))
            }
            fX.hasSpecificTrigger(8) && window.setTimeout((() => {
              const XX = CX.UP(this._unTranslatedPointerX, this._unTranslatedPointerY, (XX => XX.ne && XX.isVisible && XX.isReady() && XX.actionManager && XX.actionManager.hasSpecificTrigger(8) && XX === this._pickedDownMesh), !1, CX.cameraToUseForPointers);
              XX?.pickedMesh && fX && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > DX.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, fX.processTrigger(8, GX.CreateNew(XX.pickedMesh, RX)))
            }), DX.LongPressDelay)
          }
        } else
          for (const nX of CX._pointerDownStage) XX = nX.action(this._unTranslatedPointerX, this._unTranslatedPointerY, XX, RX, !1);
        let fX;
        const aX = SX.e.POINTERDOWN;
        XX ? (CX.onPointerDown && CX.onPointerDown(RX, XX, aX), fX = new SX.h(aX, RX, XX), this._setRayOnPointerInfo(XX, RX)) : fX = new SX.h(aX, RX, null, this), CX.onPointerObservable.hasObservers() && CX.onPointerObservable.notifyObservers(fX, aX)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(XX, RX, CX) {
        const fX = new PointerEvent("pointerup", RX);
        fX.inputIndex = ZX.Move;
        const aX = new YX;
        CX ? aX.Gi = !0 : aX.singleClick = !0, this._checkPrePointerObservable(XX, fX, SX.e.POINTERUP) || this._processPointerUp(XX, fX, aX)
      }
      _processPointerUp(XX, RX, CX) {
        const fX = this._scene;
        if (XX?.pickedMesh) {
          if (this._pickedUpMesh = XX.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (fX.onPointerPick && fX.onPointerPick(RX, XX), CX.singleClick && !CX.ignore && fX.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const CX = SX.e.POINTERPICK,
              aX = new SX.h(CX, RX, XX);
            this._setRayOnPointerInfo(XX, RX), fX.onPointerObservable.notifyObservers(aX, CX)
          }
          const aX = XX.pickedMesh._getActionManagerForTrigger();
          if (aX && !CX.ignore) {
            aX.processTrigger(7, GX.CreateNew(XX.pickedMesh, RX, XX)), !CX.hasSwiped && CX.singleClick && aX.processTrigger(1, GX.CreateNew(XX.pickedMesh, RX, XX));
            const fX = XX.pickedMesh._getActionManagerForTrigger(6);
            CX.Gi && fX && fX.processTrigger(6, GX.CreateNew(XX.pickedMesh, RX, XX))
          }
        } else if (!CX.ignore)
          for (const aX of fX._pointerUpStage) XX = aX.action(this._unTranslatedPointerX, this._unTranslatedPointerY, XX, RX, CX.Gi);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const XX = this._pickedDownMesh._getActionManagerForTrigger(16);
          XX && XX.processTrigger(16, GX.CreateNew(this._pickedDownMesh, RX))
        }
        if (!CX.ignore) {
          const aX = new SX.h(SX.e.POINTERUP, RX, XX);
          if (this._setRayOnPointerInfo(XX, RX), fX.onPointerObservable.notifyObservers(aX, SX.e.POINTERUP), fX.onPointerUp && fX.onPointerUp(RX, XX, SX.e.POINTERUP), !CX.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let aX = 0;
            if (CX.singleClick ? aX = SX.e.POINTERTAP : CX.Gi && (aX = SX.e.POINTERDOUBLETAP), aX) {
              const CX = new SX.h(aX, RX, XX);
              fX.onPointerObservable.hasObservers() && fX.onPointerObservable.hasSpecificMask(aX) && fX.onPointerObservable.notifyObservers(CX, aX)
            }
          }
        }
      }
      isPointerCaptured() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[XX]
      }
      attachControl() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const aX = this._scene,
          nX = aX.gG();
        fX || (fX = nX.getInputElement()), this._alreadyAttached && this.detachControl(), fX && (this._alreadyAttachedTo = fX), this._deviceSourceManager = new qX(nX), this._initActionManager = XX => {
          if (!this._meshPickProceed) {
            const RX = aX.skipPointerUpPicking || 0 === aX._registeredActions && !this._checkForPicking() && !aX.onPointerUp ? null : aX.UP(this._unTranslatedPointerX, this._unTranslatedPointerY, aX.pointerUpPredicate, aX.pointerUpFastCheck, aX.cameraToUseForPointers, aX.pointerUpTrianglePredicate);
            this._currentPickResult = RX, RX && (XX = RX.hit && RX.pickedMesh ? RX.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return XX
        }, this._delayedSimpleClick = (XX, RX, CX) => {
          if ((Date.now() - this._previousStartingPointerTime > DX.DoubleClickDelay && !this._doubleClickOccured || XX !== this._previousButtonPressed) && (this._doubleClickOccured = !1, RX.singleClick = !0, RX.ignore = !1, this._delayedClicks[XX])) {
            const RX = this._delayedClicks[XX].evt,
              CX = SX.e.POINTERTAP,
              fX = new SX.h(CX, RX, this._currentPickResult);
            aX.onPointerObservable.hasObservers() && aX.onPointerObservable.hasSpecificMask(CX) && aX.onPointerObservable.notifyObservers(fX, CX), this._delayedClicks[XX] = null
          }
        }, this._initClickEvent = (XX, RX, CX, fX) => {
          const aX = new YX;
          this._currentPickResult = null;
          let nX = null,
            AX = XX.hasSpecificMask(SX.e.POINTERPICK) || RX.hasSpecificMask(SX.e.POINTERPICK) || XX.hasSpecificMask(SX.e.POINTERTAP) || RX.hasSpecificMask(SX.e.POINTERTAP) || XX.hasSpecificMask(SX.e.POINTERDOUBLETAP) || RX.hasSpecificMask(SX.e.POINTERDOUBLETAP);
          !AX && zX && (nX = this._initActionManager(nX, aX), nX && (AX = nX.hasPickTriggers));
          let oX = !1;
          if (AX = AX && !this._isMultiTouchGesture, AX) {
            const AX = CX.button;
            if (aX.hasSwiped = this._isPointerSwiping(), !aX.hasSwiped) {
              let iX = !DX.ExclusiveDoubleClickMode;
              if (iX || (iX = !XX.hasSpecificMask(SX.e.POINTERDOUBLETAP) && !RX.hasSpecificMask(SX.e.POINTERDOUBLETAP), iX && !zX.HasSpecificTrigger(6) && (nX = this._initActionManager(nX, aX), nX && (iX = !nX.hasSpecificTrigger(6)))), iX)(Date.now() - this._previousStartingPointerTime > DX.DoubleClickDelay || AX !== this._previousButtonPressed) && (aX.singleClick = !0, fX(aX, this._currentPickResult), oX = !0);
              else {
                const XX = {
                  evt: CX,
                  clickInfo: aX,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, AX, aX, fX), DX.DoubleClickDelay)
                };
                this._delayedClicks[AX] = XX
              }
              let LX = XX.hasSpecificMask(SX.e.POINTERDOUBLETAP) || RX.hasSpecificMask(SX.e.POINTERDOUBLETAP);
              !LX && zX.HasSpecificTrigger(6) && (nX = this._initActionManager(nX, aX), nX && (LX = nX.hasSpecificTrigger(6))), LX && (AX === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < DX.DoubleClickDelay && !this._doubleClickOccured ? (aX.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = AX, DX.ExclusiveDoubleClickMode ? (this._delayedClicks[AX] && (clearTimeout(this._delayedClicks[AX]?.timeoutId), this._delayedClicks[AX] = null), fX(aX, this._previousPickResult)) : fX(aX, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, aX.Gi = !0, aX.ignore = !1, DX.ExclusiveDoubleClickMode && this._delayedClicks[AX] && (clearTimeout(this._delayedClicks[AX]?.timeoutId), this._delayedClicks[AX] = null), fX(aX, this._currentPickResult)), oX = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = AX))
            }
          }
          oX || fX(aX, this._currentPickResult)
        }, this._onPointerMove = XX => {
          if (this._updatePointerPosition(XX), this._latestPointerMoveEvents.set(XX.pointerId, {
              event: XX,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > DX.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > DX.DragMovementThreshold), nX.isPointerLock && nX._verifyPointerLock(), this._checkPrePointerObservable(null, XX, XX.inputIndex >= ZX.MouseWheelX && XX.inputIndex <= ZX.MouseWheelZ ? SX.e.POINTERWHEEL : SX.e.POINTERMOVE)) return;
          if (!aX.cameraToUseForPointers && !aX.activeCamera) return;
          if (aX.skipPointerMovePicking) return void this._processPointerMove(new PX.e, XX);
          this._ensurePointerMovePredicate();
          const RX = aX._registeredActions > 0 || aX.constantlyUpdateMeshUnderPointer ? this._pickMove(XX) : null;
          this._processPointerMove(RX, XX)
        }, this._onPointerDown = XX => {
          const RX = this._activePointerIds.indexOf(-1);
          if (-1 === RX ? this._activePointerIds.push(XX.pointerId) : this._activePointerIds[RX] = XX.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, DX.ExclusiveDoubleClickMode)
            for (let fX = 0; fX < this._delayedClicks.length; fX++)
              if (this._delayedClicks[fX])
                if (XX.button === fX) clearTimeout(this._delayedClicks[fX]?.timeoutId);
                else {
                  const XX = this._delayedClicks[fX].clickInfo;
                  this._doubleClickOccured = !1, XX.singleClick = !0, XX.ignore = !1;
                  const RX = this._delayedClicks[fX].evt,
                    CX = SX.e.POINTERTAP,
                    nX = new SX.h(CX, RX, this._currentPickResult);
                  aX.onPointerObservable.hasObservers() && aX.onPointerObservable.hasSpecificMask(CX) && aX.onPointerObservable.notifyObservers(nX, CX), this._delayedClicks[fX] = null
                } if (this._updatePointerPosition(XX), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = XX.button), aX.preventDefaultOnPointerDown && fX && (XX.preventDefault(), fX.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, XX, SX.e.POINTERDOWN)) return;
          if (!aX.cameraToUseForPointers && !aX.activeCamera) return;
          let CX;
          this._pointerCaptures[XX.pointerId] = !0, aX.pointerDownPredicate || (aX.pointerDownPredicate = XX => XX.ne && XX.isVisible && XX.isReady() && XX.isEnabled() && (!aX.cameraToUseForPointers || 0 !== (aX.cameraToUseForPointers.layerMask & XX.layerMask))), this._pickedDownMesh = null, CX = aX.skipPointerDownPicking || 0 === aX._registeredActions && !this._checkForPicking() && !aX.onPointerDown ? new PX.e : aX.UP(this._unTranslatedPointerX, this._unTranslatedPointerY, aX.pointerDownPredicate, aX.pointerDownFastCheck, aX.cameraToUseForPointers, aX.pointerDownTrianglePredicate), this._processPointerDown(CX, XX)
        }, this._onPointerUp = XX => {
          const RX = this._activePointerIds.indexOf(XX.pointerId); - 1 !== RX && (this._activePointerIds[RX] = -1, this._activePointerIdsCount--, "touch" === XX.pointerType && this._latestPointerMoveEvents.delete(XX.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(XX), aX.preventDefaultOnPointerUp && fX && (XX.preventDefault(), fX.focus()), this._initClickEvent(aX.onPrePointerObservable, aX.onPointerObservable, XX, ((RX, CX) => {
            if (aX.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !RX.ignore)) {
              if (this._checkPrePointerObservable(null, XX, SX.e.POINTERUP)) return this._swipeButtonPressed === XX.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === XX.buttons && (this._pointerCaptures[XX.pointerId] = !1));
              RX.hasSwiped || (RX.singleClick && aX.onPrePointerObservable.hasSpecificMask(SX.e.POINTERTAP) && this._checkPrePointerObservable(null, XX, SX.e.POINTERTAP) && (this._skipPointerTap = !0), RX.Gi && aX.onPrePointerObservable.hasSpecificMask(SX.e.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, XX, SX.e.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[XX.pointerId] ? (0 === XX.buttons && (this._pointerCaptures[XX.pointerId] = !1), (aX.cameraToUseForPointers || aX.activeCamera) && (aX.pointerUpPredicate || (aX.pointerUpPredicate = XX => XX.ne && XX.isVisible && XX.isReady() && XX.isEnabled() && (!aX.cameraToUseForPointers || 0 !== (aX.cameraToUseForPointers.layerMask & XX.layerMask))), !this._meshPickProceed && (zX && zX.HasTriggers || this._checkForPicking() || aX.onPointerUp) && this._initActionManager(null, RX), CX || (CX = this._currentPickResult), this._processPointerUp(CX, XX, RX), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === XX.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === XX.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = XX => {
          const RX = UX.c.KEYDOWN;
          if (aX.onPreKeyboardObservable.hasObservers()) {
            const CX = new UX.e(RX, XX);
            if (aX.onPreKeyboardObservable.notifyObservers(CX, RX), CX.skipOnKeyboardObservable) return
          }
          if (aX.onKeyboardObservable.hasObservers()) {
            const CX = new UX.h(RX, XX);
            aX.onKeyboardObservable.notifyObservers(CX, RX)
          }
          aX.actionManager && aX.actionManager.processTrigger(14, GX.CreateNewFromScene(aX, XX))
        }, this._onKeyUp = XX => {
          const RX = UX.c.KEYUP;
          if (aX.onPreKeyboardObservable.hasObservers()) {
            const CX = new UX.e(RX, XX);
            if (aX.onPreKeyboardObservable.notifyObservers(CX, RX), CX.skipOnKeyboardObservable) return
          }
          if (aX.onKeyboardObservable.hasObservers()) {
            const CX = new UX.h(RX, XX);
            aX.onKeyboardObservable.notifyObservers(CX, RX)
          }
          aX.actionManager && aX.actionManager.processTrigger(15, GX.CreateNewFromScene(aX, XX))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((fX => {
          fX.deviceType === WX.Mouse ? fX.onInputChangedObservable.add((aX => {
            this._originMouseEvent = aX, aX.inputIndex === ZX.LeftClick || aX.inputIndex === ZX.MiddleClick || aX.inputIndex === ZX.RightClick || aX.inputIndex === ZX.BrowserBack || aX.inputIndex === ZX.BrowserForward ? RX && 1 === fX.getInput(aX.inputIndex) ? this._onPointerDown(aX) : XX && 0 === fX.getInput(aX.inputIndex) && this._onPointerUp(aX) : CX && (aX.inputIndex === ZX.Move ? this._onPointerMove(aX) : aX.inputIndex !== ZX.MouseWheelX && aX.inputIndex !== ZX.MouseWheelY && aX.inputIndex !== ZX.MouseWheelZ || this._onPointerMove(aX))
          })) : fX.deviceType === WX.Touch ? fX.onInputChangedObservable.add((aX => {
            aX.inputIndex === ZX.LeftClick && (RX && 1 === fX.getInput(aX.inputIndex) ? (this._onPointerDown(aX), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : XX && 0 === fX.getInput(aX.inputIndex) && (this._onPointerUp(aX), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), CX && aX.inputIndex === ZX.Move && this._onPointerMove(aX)
          })) : fX.deviceType === WX.Keyboard && fX.onInputChangedObservable.add((XX => {
            "keydown" === XX.type ? this._onKeyDown(XX) : "keyup" === XX.type && this._onKeyUp(XX)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[RX] === XX && (!XX || !XX._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const aX = this._meshUnderPointerId[RX];
        let nX;
        aX && (nX = aX._getActionManagerForTrigger(10), nX && nX.processTrigger(10, new GX(aX, this._pointerX, this._pointerY, XX, fX, {
          pointerId: RX
        }))), XX ? (this._meshUnderPointerId[RX] = XX, this._pointerOverMesh = XX, nX = XX._getActionManagerForTrigger(9), nX && nX.processTrigger(9, new GX(XX, this._pointerX, this._pointerY, XX, fX, {
          pointerId: RX,
          pickResult: CX
        }))) : (delete this._meshUnderPointerId[RX], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: XX,
          pointerId: RX
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(XX) {
        this._pointerOverMesh === XX && (this._pointerOverMesh = null), this._pickedDownMesh === XX && (this._pickedDownMesh = null), this._pickedUpMesh === XX && (this._pickedUpMesh = null);
        for (const RX in this._meshUnderPointerId) this._meshUnderPointerId[RX] === XX && delete this._meshUnderPointerId[RX]
      }
    }
    DX.DragMovementThreshold = 10, DX.LongPressDelay = 500, DX.DoubleClickDelay = 300, DX.ExclusiveDoubleClickMode = !1;
    var IX = CX(41929),
      wX = CX(38664),
      HX = CX(39261);
    class sX {
      static get UniqueId() {
        const XX = this._UniqueIdCounter;
        return this._UniqueIdCounter++, XX
      }
    }
    sX._UniqueIdCounter = 1;
    var OX = CX(42016),
      gX = CX(42165),
      EX = CX(38561);
    class tX {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var rX, XR, RR, CR, fR, aR, nR, AR, oR, iR, LR, cR, dR, hR, PR, GR, NR, eR, bR, QR, TR, uR, jR, SR, zR, WR, ZR, JR, pR, BR, VR, MR, UR, FR, xR, yR, kR, mR, vR, KR, qR, lR, YR, DR, IR, wR, HR, sR, OR, gR, ER, tR, rR, XC = CX(40278),
      RC = CX(38593);
    const CC = new cX.t,
      fC = new cX.t;
    var aC;
    ! function(XX) {
      XX[XX.BackwardCompatible = 0] = "BackwardCompatible", XX[XX.Intermediate = 1] = "Intermediate", XX[XX.Aggressive = 2] = "Aggressive"
    }(aC || (aC = {}));
    class nC {
      static DefaultMaterialFactory(XX) {
        throw (0, jX.j)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, jX.j)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(XX) {
        XX !== this._clearColor && (this._clearColor = XX, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(XX) {
        if (XX !== this._performancePriority) {
          switch (this._performancePriority = XX, XX) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(XX)
        }
      }
      set forceWireframe(XX) {
        this._forceWireframe !== XX && (this._forceWireframe = XX, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(XX) {
        this._skipFrustumClipping !== XX && (this._skipFrustumClipping = XX)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(XX) {
        this._forcePointsCloud !== XX && (this._forcePointsCloud = XX, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(XX) {
        this._environmentTexture !== XX && (this._environmentTexture = XX, this.onEnvironmentTextureChangedObservable.notifyObservers(XX), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let XX = [];
        XX = XX.concat(this.meshes), XX = XX.concat(this.lights), XX = XX.concat(this.cameras), XX = XX.concat(this.transformNodes);
        for (const RX of this.skeletons) XX = XX.concat(RX.bones);
        return XX
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(XX) {
        this._animationPropertiesOverride = XX
      }
      set onDispose(XX) {
        this._onDisposeObserver && this.vx.remove(this._onDisposeObserver), this._onDisposeObserver = this.vx.add(XX)
      }
      set beforeRender(XX) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), XX && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(XX))
      }
      set afterRender(XX) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), XX && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(XX))
      }
      set beforeCameraRender(XX) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(XX)
      }
      set afterCameraRender(XX) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(XX)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(XX) {
        this._pointerPickingConfiguration.pointerDownPredicate = XX
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(XX) {
        this._pointerPickingConfiguration.pointerUpPredicate = XX
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(XX) {
        this._pointerPickingConfiguration.pointerMovePredicate = XX
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(XX) {
        this._pointerPickingConfiguration.pointerDownFastCheck = XX
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(XX) {
        this._pointerPickingConfiguration.pointerUpFastCheck = XX
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(XX) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = XX
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(XX) {
        this._pointerPickingConfiguration.skipPointerMovePicking = XX
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(XX) {
        this._pointerPickingConfiguration.skipPointerDownPicking = XX
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(XX) {
        this._pointerPickingConfiguration.skipPointerUpPicking = XX
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return DX.DragMovementThreshold
      }
      static set DragMovementThreshold(XX) {
        DX.DragMovementThreshold = XX
      }
      static get LongPressDelay() {
        return DX.LongPressDelay
      }
      static set LongPressDelay(XX) {
        DX.LongPressDelay = XX
      }
      static get DoubleClickDelay() {
        return DX.DoubleClickDelay
      }
      static set DoubleClickDelay(XX) {
        DX.DoubleClickDelay = XX
      }
      static get ExclusiveDoubleClickMode() {
        return DX.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(XX) {
        DX.ExclusiveDoubleClickMode = XX
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? cX.r.ZeroReadOnly
      }
      bindEyePosition(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fX = this._eyePosition,
          aX = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          nX = this.floatingOriginOffset,
          AX = CC.set(fX.x, fX.y, fX.z, aX ? -1 : 1),
          oX = AX.subtractFromFloatsToRef(nX.x, nX.y, nX.z, 0, fC);
        return XX && (CX ? XX.setFloat3(RX, oX.x, oX.y, oX.z) : XX.setVector4(RX, oX)), AX
      }
      finalizeSceneUbo() {
        const XX = this.getSceneUniformBuffer(),
          RX = this.bindEyePosition(null),
          CX = this.floatingOriginOffset;
        return XX.updateFloat4("vEyePosition", RX.x - CX.x, RX.y - CX.y, RX.z - CX.z, RX.w), XX.update(), XX
      }
      set useRightHandedSystem(XX) {
        this._useRightHandedSystem !== XX && (this._useRightHandedSystem = XX, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(XX) {
        this._currentStepId = XX
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(XX) {
        this._fogEnabled !== XX && (this._fogEnabled = XX, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(XX) {
        this._fogMode !== XX && (this._fogMode = XX, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(XX) {
        this._shadowsEnabled !== XX && (this._shadowsEnabled = XX, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(XX) {
        this._lightsEnabled !== XX && (this._lightsEnabled = XX, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(XX) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), XX && (this._unObserveActiveCameras = (0, EX.k)(XX, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = XX
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(XX) {
        XX !== this._activeCamera && (this._activeCamera = XX, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return nC.DefaultMaterialFactory !== nC._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = nC.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(XX) {
        this._defaultMaterial = XX
      }
      set texturesEnabled(XX) {
        this._texturesEnabled !== XX && (this._texturesEnabled = XX, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(XX) {
        if (this._frameGraph) return this._frameGraph = XX, void(XX || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = XX, XX && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(XX) {
        this._skeletonsEnabled !== XX && (this._skeletonsEnabled = XX, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = nC.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const XX of this._transientComponents) XX.register();
          this._transientComponents.length = 0
        }
      }
      ifX(XX) {
        this._components.push(XX), this._transientComponents.push(XX);
        const RX = XX;
        RX.addFromContainer && RX.serialize && this._serializableComponents.push(RX)
      }
      _getComponent(XX) {
        for (const RX of this._components)
          if (RX.name === XX) return RX;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(XX, RX) {
        this._inputManager = new DX(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new wX.d(.2, .2, .3, 1), this.onClearColorChangedObservable = new AX.d, this.ambientColor = new wX.b(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new AX.d, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.mJ = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.vx = new AX.d, this._onDisposeObserver = null, this.onBeforeRenderObservable = new AX.d, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new AX.d, this.onAfterRenderCameraObservable = new AX.d, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new AX.d, this.onAfterAnimationsObservable = new AX.d, this.onBeforeDrawPhaseObservable = new AX.d, this.onAfterDrawPhaseObservable = new AX.d, this.onReadyObservable = new AX.d, this.onBeforeCameraRenderObservable = new AX.d, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new AX.d, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new AX.d, this.onAfterActiveMeshesEvaluationObservable = new AX.d, this.onBeforeParticlesRenderingObservable = new AX.d, this.onAfterParticlesRenderingObservable = new AX.d, this.onDataLoadedObservable = new AX.d, this.onNewCameraAddedObservable = new AX.d, this.onCameraRemovedObservable = new AX.d, this.onNewLightAddedObservable = new AX.d, this.onLightRemovedObservable = new AX.d, this.onNewGeometryAddedObservable = new AX.d, this.onGeometryRemovedObservable = new AX.d, this.onNewTransformNodeAddedObservable = new AX.d, this.onTransformNodeRemovedObservable = new AX.d, this.onNewMeshAddedObservable = new AX.d, this.onMeshRemovedObservable = new AX.d, this.onNewSkeletonAddedObservable = new AX.d, this.onSkeletonRemovedObservable = new AX.d, this.onNewParticleSystemAddedObservable = new AX.d, this.onParticleSystemRemovedObservable = new AX.d, this.onNewAnimationGroupAddedObservable = new AX.d, this.onAnimationGroupRemovedObservable = new AX.d, this.onNewMaterialAddedObservable = new AX.d, this.onNewMultiMaterialAddedObservable = new AX.d, this.onMaterialRemovedObservable = new AX.d, this.onMultiMaterialRemovedObservable = new AX.d, this.onNewTextureAddedObservable = new AX.d, this.onTextureRemovedObservable = new AX.d, this.onNewFrameGraphAddedObservable = new AX.d, this.onFrameGraphRemovedObservable = new AX.d, this.onNewObjectRendererAddedObservable = new AX.d, this.onObjectRendererRemovedObservable = new AX.d, this.onNewPostProcessAddedObservable = new AX.d, this.onPostProcessRemovedObservable = new AX.d, this.onNewEffectLayerAddedObservable = new AX.d, this.onEffectLayerRemovedObservable = new AX.d, this.onBeforeRenderTargetsRenderObservable = new AX.d, this.onAfterRenderTargetsRenderObservable = new AX.d, this.onBeforeStepObservable = new AX.d, this.onAfterStepObservable = new AX.d, this.onActiveCameraChanged = new AX.d, this.onActiveCamerasChanged = new AX.d, this.onBeforeRenderingGroupObservable = new AX.d, this.onAfterRenderingGroupObservable = new AX.d, this.onMeshImportedObservable = new AX.d, this.onAnimationFileImportedObservable = new AX.d, this.onEnvironmentTextureChangedObservable = new AX.d, this.onMeshUnderPointerUpdatedObservable = new AX.d, this._registeredForLateAnimationBindings = new oX.d(256), this._pointerPickingConfiguration = new tX, this.onPrePointerObservable = new AX.d, this.onPointerObservable = new AX.d, this.onPreKeyboardObservable = new AX.d, this.onKeyboardObservable = new AX.d, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = nC.FOGMODE_NONE, this.fogColor = new wX.b(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.VK = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new cX.r(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new oX.d(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new IX.d, this._activeIndices = new IX.d, this._activeParticles = new IX.d, this._activeBones = new IX.d, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new oX.h(256), this._processedMaterials = new oX.h(256), this._renderTargets = new oX.d(256), this._materialsRenderTargets = new oX.d(256), this._activeParticleSystems = new oX.h(256), this._activeSkeletons = new oX.d(32), this._softwareSkinnedMeshes = new oX.d(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = cX.b.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = QX.c.Create(), this._beforeClearStage = QX.c.Create(), this._beforeRenderTargetClearStage = QX.c.Create(), this._gatherRenderTargetsStage = QX.c.Create(), this._gatherActiveCameraRenderTargetsStage = QX.c.Create(), this._isReadyForMeshStage = QX.c.Create(), this._beforeEvaluateActiveMeshStage = QX.c.Create(), this._evaluateSubMeshStage = QX.c.Create(), this._preActiveMeshStage = QX.c.Create(), this._cameraDrawRenderTargetStage = QX.c.Create(), this._beforeCameraDrawStage = QX.c.Create(), this._beforeRenderTargetDrawStage = QX.c.Create(), this._beforeRenderingGroupDrawStage = QX.c.Create(), this._beforeRenderingMeshStage = QX.c.Create(), this._afterRenderingMeshStage = QX.c.Create(), this._afterRenderingGroupDrawStage = QX.c.Create(), this._afterCameraDrawStage = QX.c.Create(), this._afterCameraPostProcessStage = QX.c.Create(), this._afterRenderTargetDrawStage = QX.c.Create(), this._afterRenderTargetPostProcessStage = QX.c.Create(), this._afterRenderStage = QX.c.Create(), this._pointerMoveStage = QX.c.Create(), this._pointerDownStage = QX.c.Create(), this._pointerUpStage = QX.c.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new AX.d, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const CX = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...RX
        };
        this.defaultCameraLayerMask = CX.defaultCameraLayerMask, this.defaultRenderableLayerMask = CX.defaultRenderableLayerMask, XX = this._engine = XX || uX.b.LastCreatedEngine, CX.virtual ? XX._virtualScenes.push(this) : (uX.b._LastCreatedScene = this, XX.scenes.push(this)), (XX.getCreationOptions().useLargeWorldRendering || RX?.useFloatingOrigin) && ((0, eX.f)(), this._floatingOriginScene = this, eX.b.Bx = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new bX.c(this), NX.e && (this.postProcessManager = new NX.e(this)), (0, TX.j)() && this.attachControl(), this._createUbo(), dX.e && (this._imageProcessingConfiguration = new dX.e), this.setDefaultCandidateProviders(), CX.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = CX.useMaterialMeshMap, this.useClonedMeshMap = CX.useClonedMeshMap, RX && RX.virtual || XX.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(XX) {
        return this._defaultSubMeshCandidates.data = XX.yJ, this._defaultSubMeshCandidates.length = XX.yJ.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = XX => this._getDefaultSubMeshCandidates(XX), this.getIntersectingSubMeshCandidates = (XX, RX) => this._getDefaultSubMeshCandidates(XX), this.getCollidingSubMeshCandidates = (XX, RX) => this._getDefaultSubMeshCandidates(XX)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(XX) {
        this._inputManager.pointerX = XX
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(XX) {
        this._inputManager.pointerY = XX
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
      isCachedMaterialInvalid(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== RX || this._cachedMaterial !== XX || this._cachedVisibility !== CX
      }
      gG() {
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
      simulatePointerMove(XX, RX) {
        return this._inputManager.simulatePointerMove(XX, RX), this
      }
      simulatePointerDown(XX, RX) {
        return this._inputManager.simulatePointerDown(XX, RX), this
      }
      simulatePointerUp(XX, RX, CX) {
        return this._inputManager.simulatePointerUp(XX, RX, CX), this
      }
      isPointerCaptured() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(XX)
      }
      attachControl() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(XX, RX, CX)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let XX, RX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const CX = this.gG(),
          fX = CX.currentRenderPassId;
        CX.currentRenderPassId = this.activeCamera?.renderPassId ?? fX;
        let aX = !0;
        for (this._pendingData.length > 0 && (aX = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && aX && (aX = this.depthPeelingRenderer.isReady()), RX && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), XX = 0; XX < this.meshes.length; XX++) {
          const fX = this.meshes[XX];
          if (!fX.yJ || 0 === fX.yJ.length) continue;
          if (!fX.isReady(!0)) {
            aX = !1;
            continue
          }
          const nX = fX.hasThinInstances || "InstancedMesh" === fX.getClassName() || "InstancedLinesMesh" === fX.getClassName() || CX.getCaps().instancedArrays && fX.instances.length > 0;
          for (let XX = 0, RX = this._isReadyForMeshStage; XX < RX.length; XX++) {
            RX[XX].action(fX, nX) || (aX = !1)
          }
          if (!RX) continue;
          const AX = fX.material || this.defaultMaterial;
          if (AX)
            if (AX._storeEffectOnSubMeshes)
              for (const XX of fX.yJ) {
                const RX = XX.RN();
                RX && RX.hasRenderTargetTextures && null != RX.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(RX) && (this._processedMaterials.push(RX), this._materialsRenderTargets.concatWithNoDuplicate(RX.getRenderTargetTextures()))
              } else AX.hasRenderTargetTextures && null != AX.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(AX) && (this._processedMaterials.push(AX), this._materialsRenderTargets.concatWithNoDuplicate(AX.getRenderTargetTextures()))
        }
        if (RX) {
          for (XX = 0; XX < this._materialsRenderTargets.length; ++XX) {
            this._materialsRenderTargets.data[XX].isReadyForRendering() || (aX = !1)
          }
          for (XX = 0; XX < this.customRenderTargets.length; ++XX) {
            this.customRenderTargets[XX].isReadyForRendering() || (aX = !1)
          }
        }
        for (XX = 0; XX < this.geometries.length; XX++) {
          2 === this.geometries[XX].delayLoadState && (aX = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const nX of this.activeCameras) nX.isReady(!0) || (aX = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (aX = !1));
        for (const nX of this.mJ) nX.isReady() || (aX = !1);
        if (this.proceduralTexturesEnabled)
          for (const nX of this.proceduralTextures) nX.isReady() || (aX = !1);
        if (this.layers)
          for (const nX of this.layers) nX.isReady() || (aX = !1);
        if (this.effectLayers)
          for (const nX of this.effectLayers) nX.isLayerReady() || (aX = !1);
        for (const nX of this._isReadyChecks) nX.isReady() || (aX = !1);
        return CX.areAllEffectsReady() || (aX = !1), CX.currentRenderPassId = fX, aX
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(XX) {
        this.onBeforeRenderObservable.add(XX)
      }
      unregisterBeforeRender(XX) {
        this.onBeforeRenderObservable.removeCallback(XX)
      }
      registerAfterRender(XX) {
        this.onAfterRenderObservable.add(XX)
      }
      unregisterAfterRender(XX) {
        this.onAfterRenderObservable.removeCallback(XX)
      }
      _executeOnceBeforeRender(XX) {
        const RX = () => {
          XX(), setTimeout((() => {
            this.unregisterBeforeRender(RX)
          }))
        };
        this.registerBeforeRender(RX)
      }
      executeOnceBeforeRender(XX, RX) {
        void 0 !== RX ? setTimeout((() => {
          this._executeOnceBeforeRender(XX)
        }), RX) : this._executeOnceBeforeRender(XX)
      }
      addPendingData(XX) {
        this._pendingData.push(XX)
      }
      removePendingData(XX) {
        const RX = this.isLoading,
          CX = this._pendingData.indexOf(XX); - 1 !== CX && this._pendingData.splice(CX, 1), RX && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(XX) {
        -1 === this._isReadyChecks.indexOf(XX) && this._isReadyChecks.push(XX)
      }
      removeIsReadyCheck(XX) {
        const RX = this._isReadyChecks.indexOf(XX); - 1 !== RX && this._isReadyChecks.splice(RX, 1)
      }
      executeWhenReady(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(XX), null === this._executeWhenReadyTimeoutId && this._checkIsReady(RX)
      }
      async whenReadyAsync() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((RX => {
          this.executeWhenReady((() => {
            RX()
          }), XX)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = nX.d.Now;
        else if (this.onReadyTimeoutDuration > 0 && nX.d.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(XX)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(XX)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = nX.d.Now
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
      setTransformMatrix(XX, RX, CX, fX) {
        this._multiviewSceneUboIsActive = !!(CX && fX && this._multiviewSceneUbo), this._viewUpdateFlag === XX.updateFlag && this._projectionUpdateFlag === RX.updateFlag || (this._viewUpdateFlag = XX.updateFlag, this._projectionUpdateFlag = RX.updateFlag, this._viewMatrix = XX, this._projectionMatrix = RX, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new cX.b), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? HX.c.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = HX.c.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(CX, fX) : this._sceneUbo.useUbo && (this._sceneUbo.I9("viewProjection", this._transformMatrix), this._sceneUbo.I9("view", this._viewMatrix), this._sceneUbo.I9("projection", this._projectionMatrix), this._sceneUbo.I9("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(XX, RX) {
        const CX = "boolean" === typeof RX ? RX : RX?.trackUBOsInFrame,
          fX = new hX.e(this._engine, void 0, !1, XX ?? "fe", void 0, CX);
        return fX.addUniform("viewProjection", 16), fX.addUniform("view", 16), fX.addUniform("projection", 16), fX.addUniform("vEyePosition", 4), fX.addUniform("inverseProjection", 16), fX
      }
      setSceneUniformBuffer(XX) {
        this._sceneUbo = XX, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : cX.r.ZeroReadOnly
      }
      getUniqueId() {
        return sX.UniqueId
      }
      AaX(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(XX), XX._resyncLightSources(), XX.parent || XX._addToSceneRootNodes(), aX.c.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(XX)
          })), RX)) {
          const RX = XX.getChildMeshes();
          for (const XX of RX) this.AaX(XX)
        }
      }
      Qy(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = this.meshes.indexOf(XX);
        if (-1 !== CX && (this.meshes.splice(CX, 1), XX.parent || XX._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(XX), this.onMeshRemovedObservable.notifyObservers(XX), RX) {
          const RX = XX.getChildMeshes();
          for (const XX of RX) this.Qy(XX)
        }
        return CX
      }
      addTransformNode(XX) {
        this._blockEntityCollection || XX.Bx() === this && -1 !== XX._indexInSceneTransformNodesArray || (XX._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(XX), XX.parent || XX._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(XX))
      }
      removeTransformNode(XX) {
        const RX = XX._indexInSceneTransformNodesArray;
        if (-1 !== RX) {
          if (RX !== this.transformNodes.length - 1) {
            const XX = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[RX] = XX, XX._indexInSceneTransformNodesArray = RX
          }
          XX._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), XX.parent || XX._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(XX), RX
      }
      removeSkeleton(XX) {
        const RX = this.skeletons.indexOf(XX);
        return -1 !== RX && (this.skeletons.splice(RX, 1), this.onSkeletonRemovedObservable.notifyObservers(XX), this._executeActiveContainerCleanup(this._activeSkeletons)), RX
      }
      removeMorphTargetManager(XX) {
        const RX = this.morphTargetManagers.indexOf(XX);
        return -1 !== RX && this.morphTargetManagers.splice(RX, 1), RX
      }
      removeLight(XX) {
        const RX = this.lights.indexOf(XX);
        if (-1 !== RX) {
          for (const RX of this.meshes) RX._removeLightSource(XX, !1);
          this.lights.splice(RX, 1), this.sortLightsByPriority(), XX.parent || XX._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(XX)
        }
        return RX
      }
      removeCamera(XX) {
        const RX = this.cameras.indexOf(XX);
        if (-1 !== RX && (this.cameras.splice(RX, 1), XX.parent || XX._removeFromSceneRootNodes()), this.activeCameras) {
          const RX = this.activeCameras.indexOf(XX); - 1 !== RX && this.activeCameras.splice(RX, 1)
        }
        return this.activeCamera === XX && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(XX), RX
      }
      removeParticleSystem(XX) {
        const RX = this.mJ.indexOf(XX);
        return -1 !== RX && (this.mJ.splice(RX, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(XX), RX
      }
      removeAnimation(XX) {
        const RX = this.animations.indexOf(XX);
        return -1 !== RX && this.animations.splice(RX, 1), RX
      }
      stopAnimation(XX, RX, CX) {}
      removeAnimationGroup(XX) {
        const RX = this.animationGroups.indexOf(XX);
        return -1 !== RX && this.animationGroups.splice(RX, 1), this.onAnimationGroupRemovedObservable.notifyObservers(XX), RX
      }
      removeMultiMaterial(XX) {
        const RX = this.multiMaterials.indexOf(XX);
        return -1 !== RX && this.multiMaterials.splice(RX, 1), this.onMultiMaterialRemovedObservable.notifyObservers(XX), RX
      }
      removeMaterial(XX) {
        const RX = XX._indexInSceneMaterialArray;
        if (-1 !== RX && RX < this.materials.length) {
          if (RX !== this.materials.length - 1) {
            const XX = this.materials[this.materials.length - 1];
            this.materials[RX] = XX, XX._indexInSceneMaterialArray = RX
          }
          XX._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(XX), RX
      }
      removeActionManager(XX) {
        const RX = this.actionManagers.indexOf(XX);
        return -1 !== RX && this.actionManagers.splice(RX, 1), RX
      }
      removeTexture(XX) {
        const RX = this.textures.indexOf(XX);
        return -1 !== RX && this.textures.splice(RX, 1), this.onTextureRemovedObservable.notifyObservers(XX), RX
      }
      removeFrameGraph(XX) {
        const RX = this.frameGraphs.indexOf(XX);
        return -1 !== RX && this.frameGraphs.splice(RX, 1), this.onFrameGraphRemovedObservable.notifyObservers(XX), RX
      }
      removeObjectRenderer(XX) {
        const RX = this.objectRenderers.indexOf(XX);
        return -1 !== RX && this.objectRenderers.splice(RX, 1), this.onObjectRendererRemovedObservable.notifyObservers(XX), RX
      }
      removePostProcess(XX) {
        const RX = this.postProcesses.indexOf(XX);
        return -1 !== RX && this.postProcesses.splice(RX, 1), this.onPostProcessRemovedObservable.notifyObservers(XX), RX
      }
      removeEffectLayer(XX) {
        const RX = this.effectLayers.indexOf(XX);
        return -1 !== RX && this.effectLayers.splice(RX, 1), this.onEffectLayerRemovedObservable.notifyObservers(XX), RX
      }
      addLight(XX) {
        if (!this._blockEntityCollection) {
          this.lights.push(XX), this.sortLightsByPriority(), XX.parent || XX._addToSceneRootNodes();
          for (const RX of this.meshes) - 1 === RX.lightSources.indexOf(XX) && (RX.lightSources.push(XX), RX._resyncLightSources());
          aX.c.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(XX)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(gX.d.CompareLightsPriority)
      }
      addCamera(XX) {
        this._blockEntityCollection || (this.cameras.push(XX), aX.c.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(XX)
        })), XX.parent || XX._addToSceneRootNodes())
      }
      addSkeleton(XX) {
        this._blockEntityCollection || (this.skeletons.push(XX), aX.c.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(XX)
        })))
      }
      addParticleSystem(XX) {
        this._blockEntityCollection || (this.mJ.push(XX), aX.c.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(XX)
        })))
      }
      addAnimation(XX) {
        this._blockEntityCollection || this.animations.push(XX)
      }
      addAnimationGroup(XX) {
        this._blockEntityCollection || (this.animationGroups.push(XX), aX.c.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(XX)
        })))
      }
      addMultiMaterial(XX) {
        this._blockEntityCollection || (this.multiMaterials.push(XX), aX.c.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(XX)
        })))
      }
      addMaterial(XX) {
        this._blockEntityCollection || XX.Bx() === this && -1 !== XX._indexInSceneMaterialArray || (XX._indexInSceneMaterialArray = this.materials.length, this.materials.push(XX), aX.c.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(XX)
        })))
      }
      addMorphTargetManager(XX) {
        this._blockEntityCollection || this.morphTargetManagers.push(XX)
      }
      addGeometry(XX) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[XX.uniqueId] = this.geometries.length), this.geometries.push(XX))
      }
      addActionManager(XX) {
        this.actionManagers.push(XX)
      }
      addTexture(XX) {
        this._blockEntityCollection || (this.textures.push(XX), this.onNewTextureAddedObservable.notifyObservers(XX))
      }
      addFrameGraph(XX) {
        this.frameGraphs.push(XX), aX.c.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(XX)
        }))
      }
      addObjectRenderer(XX) {
        this.objectRenderers.push(XX), aX.c.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(XX)
        }))
      }
      addPostProcess(XX) {
        this._blockEntityCollection || (this.postProcesses.push(XX), aX.c.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(XX)
        })))
      }
      addEffectLayer(XX) {
        this._blockEntityCollection || (this.effectLayers.push(XX), aX.c.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(XX)
        })))
      }
      switchActiveCamera(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = XX, RX && XX.attachControl())
      }
      setActiveCameraById(XX) {
        const RX = this.getCameraById(XX);
        return RX ? (this.activeCamera = RX, RX) : null
      }
      setActiveCameraByName(XX) {
        const RX = this.getCameraByName(XX);
        return RX ? (this.activeCamera = RX, RX) : null
      }
      getAnimationGroupByName(XX) {
        for (let RX = 0; RX < this.animationGroups.length; RX++)
          if (this.animationGroups[RX].name === XX) return this.animationGroups[RX];
        return null
      }
      _getMaterial(XX, RX) {
        for (let CX = 0; CX < this.materials.length; CX++) {
          const XX = this.materials[CX];
          if (RX(XX)) return XX
        }
        if (XX)
          for (let CX = 0; CX < this.multiMaterials.length; CX++) {
            const XX = this.multiMaterials[CX];
            if (RX(XX)) return XX
          }
        return null
      }
      getMaterialByUniqueID(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(XX, RX)
      }
      getMaterialByUniqueId(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(RX, (RX => RX.uniqueId === XX))
      }
      getMaterialById(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(RX, (RX => RX.id === XX))
      }
      getMaterialByName(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(RX, (RX => RX.name === XX))
      }
      getLastMaterialById(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let CX = this.materials.length - 1; CX >= 0; CX--)
          if (this.materials[CX].id === XX) return this.materials[CX];
        if (RX)
          for (let CX = this.multiMaterials.length - 1; CX >= 0; CX--)
            if (this.multiMaterials[CX].id === XX) return this.multiMaterials[CX];
        return null
      }
      getTextureByUniqueId(XX) {
        for (let RX = 0; RX < this.textures.length; RX++)
          if (this.textures[RX].uniqueId === XX) return this.textures[RX];
        return null
      }
      getTextureByName(XX) {
        for (let RX = 0; RX < this.textures.length; RX++)
          if (this.textures[RX].name === XX) return this.textures[RX];
        return null
      }
      getCameraById(XX) {
        for (let RX = 0; RX < this.cameras.length; RX++)
          if (this.cameras[RX].id === XX) return this.cameras[RX];
        return null
      }
      getCameraByUniqueId(XX) {
        for (let RX = 0; RX < this.cameras.length; RX++)
          if (this.cameras[RX].uniqueId === XX) return this.cameras[RX];
        return null
      }
      getCameraByName(XX) {
        for (let RX = 0; RX < this.cameras.length; RX++)
          if (this.cameras[RX].name === XX) return this.cameras[RX];
        return null
      }
      getBoneById(XX) {
        for (let RX = 0; RX < this.skeletons.length; RX++) {
          const CX = this.skeletons[RX];
          for (let RX = 0; RX < CX.bones.length; RX++)
            if (CX.bones[RX].id === XX) return CX.bones[RX]
        }
        return null
      }
      getBoneByName(XX) {
        for (let RX = 0; RX < this.skeletons.length; RX++) {
          const CX = this.skeletons[RX];
          for (let RX = 0; RX < CX.bones.length; RX++)
            if (CX.bones[RX].name === XX) return CX.bones[RX]
        }
        return null
      }
      getLightByName(XX) {
        for (let RX = 0; RX < this.lights.length; RX++)
          if (this.lights[RX].name === XX) return this.lights[RX];
        return null
      }
      getLightById(XX) {
        for (let RX = 0; RX < this.lights.length; RX++)
          if (this.lights[RX].id === XX) return this.lights[RX];
        return null
      }
      getLightByUniqueId(XX) {
        for (let RX = 0; RX < this.lights.length; RX++)
          if (this.lights[RX].uniqueId === XX) return this.lights[RX];
        return null
      }
      getParticleSystemById(XX) {
        for (let RX = 0; RX < this.mJ.length; RX++)
          if (this.mJ[RX].id === XX) return this.mJ[RX];
        return null
      }
      getGeometryById(XX) {
        for (let RX = 0; RX < this.geometries.length; RX++)
          if (this.geometries[RX].id === XX) return this.geometries[RX];
        return null
      }
      _getGeometryByUniqueId(XX) {
        if (this._geometriesByUniqueId) {
          const RX = this._geometriesByUniqueId[XX];
          if (void 0 !== RX) return this.geometries[RX]
        } else
          for (let RX = 0; RX < this.geometries.length; RX++)
            if (this.geometries[RX].uniqueId === XX) return this.geometries[RX];
        return null
      }
      getFrameGraphByName(XX) {
        for (let RX = 0; RX < this.frameGraphs.length; RX++)
          if (this.frameGraphs[RX].name === XX) return this.frameGraphs[RX];
        return null
      }
      pushGeometry(XX, RX) {
        return !(!RX && this._getGeometryByUniqueId(XX.uniqueId)) && (this.addGeometry(XX), aX.c.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(XX)
        })), !0)
      }
      removeGeometry(XX) {
        let RX;
        if (this._geometriesByUniqueId) {
          if (RX = this._geometriesByUniqueId[XX.uniqueId], void 0 === RX) return !1
        } else if (RX = this.geometries.indexOf(XX), RX < 0) return !1;
        if (RX !== this.geometries.length - 1) {
          const XX = this.geometries[this.geometries.length - 1];
          XX && (this.geometries[RX] = XX, this._geometriesByUniqueId && (this._geometriesByUniqueId[XX.uniqueId] = RX))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[XX.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(XX), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(XX) {
        for (let RX = 0; RX < this.meshes.length; RX++)
          if (this.meshes[RX].id === XX) return this.meshes[RX];
        return null
      }
      getMeshesById(XX) {
        return this.meshes.filter((function(RX) {
          return RX.id === XX
        }))
      }
      getTransformNodeById(XX) {
        for (let RX = 0; RX < this.transformNodes.length; RX++)
          if (this.transformNodes[RX].id === XX) return this.transformNodes[RX];
        return null
      }
      getTransformNodeByUniqueId(XX) {
        for (let RX = 0; RX < this.transformNodes.length; RX++)
          if (this.transformNodes[RX].uniqueId === XX) return this.transformNodes[RX];
        return null
      }
      getTransformNodesById(XX) {
        return this.transformNodes.filter((function(RX) {
          return RX.id === XX
        }))
      }
      getMeshByUniqueId(XX) {
        for (let RX = 0; RX < this.meshes.length; RX++)
          if (this.meshes[RX].uniqueId === XX) return this.meshes[RX];
        return null
      }
      getLastMeshById(XX) {
        for (let RX = this.meshes.length - 1; RX >= 0; RX--)
          if (this.meshes[RX].id === XX) return this.meshes[RX];
        return null
      }
      getLastTransformNodeById(XX) {
        for (let RX = this.transformNodes.length - 1; RX >= 0; RX--)
          if (this.transformNodes[RX].id === XX) return this.transformNodes[RX];
        return null
      }
      getLastEntryById(XX) {
        let RX;
        for (RX = this.meshes.length - 1; RX >= 0; RX--)
          if (this.meshes[RX].id === XX) return this.meshes[RX];
        for (RX = this.transformNodes.length - 1; RX >= 0; RX--)
          if (this.transformNodes[RX].id === XX) return this.transformNodes[RX];
        for (RX = this.cameras.length - 1; RX >= 0; RX--)
          if (this.cameras[RX].id === XX) return this.cameras[RX];
        for (RX = this.lights.length - 1; RX >= 0; RX--)
          if (this.lights[RX].id === XX) return this.lights[RX];
        for (RX = this.skeletons.length - 1; RX >= 0; RX--) {
          const CX = this.skeletons[RX];
          for (let RX = CX.bones.length - 1; RX >= 0; RX--)
            if (CX.bones[RX].id === XX) return CX.bones[RX]
        }
        return null
      }
      getNodeById(XX) {
        const RX = this.getMeshById(XX);
        if (RX) return RX;
        const CX = this.getTransformNodeById(XX);
        if (CX) return CX;
        const fX = this.getLightById(XX);
        if (fX) return fX;
        const aX = this.getCameraById(XX);
        if (aX) return aX;
        const nX = this.getBoneById(XX);
        return nX || null
      }
      getNodeByName(XX) {
        const RX = this.getMeshByName(XX);
        if (RX) return RX;
        const CX = this.getTransformNodeByName(XX);
        if (CX) return CX;
        const fX = this.getLightByName(XX);
        if (fX) return fX;
        const aX = this.getCameraByName(XX);
        if (aX) return aX;
        const nX = this.getBoneByName(XX);
        return nX || null
      }
      getMeshByName(XX) {
        for (let RX = 0; RX < this.meshes.length; RX++)
          if (this.meshes[RX].name === XX) return this.meshes[RX];
        return null
      }
      getTransformNodeByName(XX) {
        for (let RX = 0; RX < this.transformNodes.length; RX++)
          if (this.transformNodes[RX].name === XX) return this.transformNodes[RX];
        return null
      }
      getLastSkeletonById(XX) {
        for (let RX = this.skeletons.length - 1; RX >= 0; RX--)
          if (this.skeletons[RX].id === XX) return this.skeletons[RX];
        return null
      }
      getSkeletonByUniqueId(XX) {
        for (let RX = 0; RX < this.skeletons.length; RX++)
          if (this.skeletons[RX].uniqueId === XX) return this.skeletons[RX];
        return null
      }
      getSkeletonById(XX) {
        for (let RX = 0; RX < this.skeletons.length; RX++)
          if (this.skeletons[RX].id === XX) return this.skeletons[RX];
        return null
      }
      getSkeletonByName(XX) {
        for (let RX = 0; RX < this.skeletons.length; RX++)
          if (this.skeletons[RX].name === XX) return this.skeletons[RX];
        return null
      }
      getMorphTargetManagerById(XX) {
        for (let RX = 0; RX < this.morphTargetManagers.length; RX++)
          if (this.morphTargetManagers[RX].uniqueId === XX) return this.morphTargetManagers[RX];
        return null
      }
      getMorphTargetById(XX) {
        for (let RX = 0; RX < this.morphTargetManagers.length; ++RX) {
          const CX = this.morphTargetManagers[RX];
          for (let RX = 0; RX < CX.numTargets; ++RX) {
            const fX = CX.getTarget(RX);
            if (fX.id === XX) return fX
          }
        }
        return null
      }
      getMorphTargetByName(XX) {
        for (let RX = 0; RX < this.morphTargetManagers.length; ++RX) {
          const CX = this.morphTargetManagers[RX];
          for (let RX = 0; RX < CX.numTargets; ++RX) {
            const fX = CX.getTarget(RX);
            if (fX.name === XX) return fX
          }
        }
        return null
      }
      getPostProcessByName(XX) {
        for (let RX = 0; RX < this.postProcesses.length; ++RX) {
          const CX = this.postProcesses[RX];
          if (CX.name === XX) return CX
        }
        return null
      }
      isActiveMesh(XX) {
        return -1 !== this._activeMeshes.indexOf(XX)
      }
      get uid() {
        return this._uid || (this._uid = fX.h.RandomId()), this._uid
      }
      addExternalData(XX, RX) {
        return this._externalData || (this._externalData = new iX), this._externalData.add(XX, RX)
      }
      getExternalData(XX) {
        return this._externalData ? this._externalData.get(XX) : null
      }
      getOrAddExternalDataWithFactory(XX, RX) {
        return this._externalData || (this._externalData = new iX), this._externalData.getOrAddWithFactory(XX, RX)
      }
      removeExternalData(XX) {
        return this._externalData.remove(XX)
      }
      _evaluateSubMesh(XX, RX, CX, fX) {
        if (fX || XX.isInFrustum(this._frustumPlanes)) {
          for (let fX = 0, aX = this._evaluateSubMeshStage; fX < aX.length; fX++) {
            aX[fX].action(RX, XX)
          }
          const CX = XX.RN();
          null !== CX && void 0 !== CX && (CX.hasRenderTargetTextures && null != CX.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(CX) && (this._processedMaterials.push(CX), this._materialsRenderTargets.concatWithNoDuplicate(CX.getRenderTargetTextures())), this._renderingManager.dispatch(XX, RX, CX))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(XX) {
        this._preventFreeActiveMeshesAndRenderingGroups !== XX && (XX && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = XX)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let XX = 0; XX < this.activeCameras.length; XX++) {
            const RX = this.activeCameras[XX];
            RX && RX._activeMeshes && RX._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let XX = 0; XX < this.textures.length; XX++) {
            const RX = this.textures[XX];
            RX && RX.renderList && RX.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          nX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const AX = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const XX of AX) XX.objectRenderer._freezeActiveMeshes(fX);
          return this._freezeActiveMeshesCancel = (0, aX.f)((() => {
            let XX = !0,
              RX = !0;
            for (const CX of AX) XX && (XX = CX.objectRenderer._isFrozen), RX && (RX = null !== CX.objectRenderer._freezeActiveMeshesCancel);
            if (XX) return !0;
            if (!RX) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = nX, this._skipEvaluateActiveMeshesCompletely = XX, RX?.()
          }), ((XX, RX) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), RX) {
              const RX = "Scene: Timeout while waiting for meshes to be frozen.";
              CX ? CX(RX) : (XC.e.Error(RX), XX && XC.e.Error(XX))
            } else {
              const RX = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              CX ? CX(RX) : (XC.e.Error(RX), XX && (XC.e.Error(XX), XX.stack && XC.e.Error(XX.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = nX, this._skipEvaluateActiveMeshesCompletely = XX, fX)
              for (let XX = 0; XX < this._activeMeshes.length; XX++) this._activeMeshes.data[XX]._freeze();
            RX && RX()
          } else CX && CX("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let XX = 0; XX < this.meshes.length; XX++) {
          const RX = this.meshes[XX];
          RX._internalAbstractMeshDataInfo && (RX._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const XX = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const RX of XX) RX.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let XX = 0; XX < this._activeMeshes.length; XX++) this._activeMeshes.data[XX]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(XX) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => XX.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const XX = this._activeMeshes.length;
            for (let RX = 0; RX < XX; RX++) {
              this._activeMeshes.data[RX].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const XX = this._activeParticleSystems.length;
            for (let RX = 0; RX < XX; RX++) this._activeParticleSystems.data[RX].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let aX = 0, nX = this._beforeEvaluateActiveMeshStage; aX < nX.length; aX++) {
          nX[aX].action()
        }
        const XX = this.getActiveMeshCandidates(),
          RX = XX.length,
          CX = IX.d.Enabled,
          fX = this.customLODSelector;
        for (let aX = 0; aX < RX; aX++) {
          const RX = XX.data[aX],
            nX = !fX && !RX.Ix && !RX._internalMeshDataInfo?._LODLevels.length;
          let AX, oX;
          if ((nX || (AX = RX._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), AX ? AX[1] = -1 : (AX = [RX, -1], RX._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, AX))), !RX.isBlocked) && (CX && this._totalVertices.addCount(RX.getTotalVertices(), !1), RX.isReady() && RX.isEnabled() && !RX.qd.hasAZeroComponent)) {
            if (RX.computeWorldMatrix(), RX.actionManager && RX.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(RX), nX) oX = RX;
            else if (oX = fX ? fX(RX, this.activeCamera) : RX.getLOD(this.activeCamera), AX[0] = oX, AX[1] = this._frameId, void 0 === oX || null === oX) continue;
            if (oX !== RX && 0 !== oX.billboardMode && oX.computeWorldMatrix(), RX._preActivate(), RX.isVisible && RX.visibility > 0 && 0 !== (RX.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || RX.EG || RX.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(RX), this.activeCamera._activeMeshes.push(RX), oX !== RX && oX._activate(this._renderId, !1);
              for (let XX = 0, CX = this._preActiveMeshStage; XX < CX.length; XX++) {
                CX[XX].action(RX)
              }
              RX._activate(this._renderId, !1) && (RX.Ix ? RX._internalAbstractMeshDataInfo._actAsRegularMesh && (oX = RX) : oX._internalAbstractMeshDataInfo._onlyForInstances = !1, oX._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(RX, oX)), RX._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let XX = 0; XX < this.mJ.length; XX++) {
            const RX = this.mJ[XX];
            if (!RX.isStarted() || !RX.emitter) continue;
            const CX = RX.emitter;
            CX.position && !CX.isEnabled() || (this._activeParticleSystems.push(RX), RX.animate(), this._renderingManager.dispatchParticles(RX))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(XX) {
        this._skeletonsEnabled && XX.skeleton && (this._activeSkeletons.pushNoDuplicate(XX.skeleton) && (XX.skeleton.prepare(), this._activeBones.addCount(XX.skeleton.bones.length, !1)), XX.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(XX) && this.frameGraph && XX.applySkeleton(XX.skeleton))
      }
      _activeMesh(XX, RX) {
        this._prepareSkeleton(RX);
        let CX = XX.HaX || XX.Ix || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || RX.EG;
        if (RX && RX.yJ && RX.yJ.length > 0) {
          const fX = this.getActiveSubMeshCandidates(RX),
            aX = fX.length;
          CX = CX || 1 === aX;
          for (let nX = 0; nX < aX; nX++) {
            const aX = fX.data[nX];
            this._evaluateSubMesh(aX, RX, XX, CX)
          }
        }
      }
      updateTransformMatrix(XX) {
        const RX = this.activeCamera;
        if (RX)
          if (RX._renderingMultiview) {
            const CX = RX._rigCameras[0],
              fX = RX._rigCameras[1];
            this.setTransformMatrix(CX.getViewMatrix(), CX.getProjectionMatrix(XX), fX.getViewMatrix(), fX.getProjectionMatrix(XX))
          } else this.setTransformMatrix(RX.getViewMatrix(), RX.getProjectionMatrix(XX))
      }
      _bindFrameBuffer(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (XX && XX._multiviewTexture ? XX._multiviewTexture._bindFrameBuffer() : XX && XX.outputRenderTarget ? XX.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), RX && this._clearFrameBuffer(XX)
      }
      _clearFrameBuffer(XX) {
        if (XX && XX._multiviewTexture);
        else if (XX && XX.outputRenderTarget && !XX._renderingMultiview) {
          const RX = XX.outputRenderTarget;
          RX.onClearObservable.hasObservers() ? RX.onClearObservable.notifyObservers(this._engine) : RX.skipInitialClear || XX.isRightCamera || (this.autoClear && this._engine.clear(RX.clearColor || this._clearColor, !RX._cleared, !0, !0), RX._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (XX && XX._skipRendering) return;
        const aX = this._engine;
        if (this._activeCamera = XX, !this.activeCamera) throw new Error("Active camera not set");
        if (aX.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && CX) {
          let RX = !0;
          XX._renderingMultiview && XX.outputRenderTarget && (RX = XX.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, XX.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), XX._renderingMultiview && XX.outputRenderTarget && (XX.outputRenderTarget.skipInitialClear = RX)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = XX.outputRenderTarget?.renderPassId ?? XX.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let fX = 0; fX < this._softwareSkinnedMeshes.length; fX++) {
          const XX = this._softwareSkinnedMeshes.data[fX];
          XX.applySkeleton(XX.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), XX.customRenderTargets && XX.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(XX.customRenderTargets), RX && RX.customRenderTargets && RX.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(RX.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let fX = 0, oX = this._gatherActiveCameraRenderTargetsStage; fX < oX.length; fX++) {
          oX[fX].action(this._renderTargets)
        }
        let nX = !1;
        if (this.renderTargetsEnabled) {
          let XX;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            fX.h.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const RX = this.getBoundingBoxRenderer?.();
            for (let CX = 0; CX < this._renderTargets.length; CX++) {
              const fX = this._renderTargets.data[CX];
              if (fX._shouldRender()) {
                this._renderId++;
                const CX = fX.activeCamera && fX.activeCamera !== this.activeCamera;
                RX && !XX && (XX = RX.renderList.length > 0 ? RX.renderList.data.slice() : [], XX.length = RX.renderList.length), fX.render(CX, this.dumpNextRenderTargets), nX = !0
              }
            }
            RX && XX && (RX.renderList.data = XX, RX.renderList.length = XX.length), fX.h.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const RX = this.getBoundingBoxRenderer?.();
            RX && !XX && (XX = RX.renderList.length > 0 ? RX.renderList.data.slice() : [], XX.length = RX.renderList.length);
            for (let XX = 0, CX = this._cameraDrawRenderTargetStage; XX < CX.length; XX++) {
              nX = CX[XX].action(this.activeCamera) || nX
            }
            RX && XX && (RX.renderList.data = XX, RX.renderList.length = XX.length)
          }
          this._intermediateRendering = !1
        }
        nX && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || XX._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let fX = 0, oX = this._beforeCameraDrawStage; fX < oX.length; fX++) {
          oX[fX].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const AX = aX.snapshotRendering && 1 === aX.snapshotRenderingMode;
        AX && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !AX), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let fX = 0, oX = this._afterCameraDrawStage; fX < oX.length; fX++) {
          oX[fX].action(this.activeCamera)
        }
        if (this.postProcessManager && !XX._multiviewTexture) {
          const RX = XX.outputRenderTarget ? XX.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(XX.isIntermediate, RX)
        }
        for (let fX = 0, oX = this._afterCameraPostProcessStage; fX < oX.length; fX++) {
          oX[fX].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === XX.cameraRigMode || XX._renderingMultiview) return XX._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(XX, void 0, RX), void this.onAfterRenderCameraObservable.notifyObservers(XX);
        if (XX._useMultiviewToSingleView) this._renderMultiviewToSingleView(XX);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(XX);
          for (let RX = 0; RX < XX._rigCameras.length; RX++) this._renderForCamera(XX._rigCameras[RX], XX)
        }
        this._activeCamera = XX, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(XX)
      }
      _checkIntersections() {
        for (let XX = 0; XX < this._meshesForIntersections.length; XX++) {
          const RX = this._meshesForIntersections.data[XX];
          if (RX.actionManager)
            for (let XX = 0; RX.actionManager && XX < RX.actionManager.actions.length; XX++) {
              const CX = RX.actionManager.actions[XX];
              if (12 === CX.trigger || 13 === CX.trigger) {
                const XX = CX.getTriggerParameter(),
                  fX = XX.mesh ? XX.mesh : XX,
                  aX = fX.vaX(RX, XX.usePreciseIntersection),
                  nX = RX._intersectionsInProgress.indexOf(fX);
                aX && -1 === nX ? 12 === CX.trigger ? (CX._executeCurrent(GX.CreateNew(RX, void 0, fX)), RX._intersectionsInProgress.push(fX)) : 13 === CX.trigger && RX._intersectionsInProgress.push(fX) : !aX && nX > -1 && (13 === CX.trigger && CX._executeCurrent(GX.CreateNew(RX, void 0, fX)), RX.actionManager.hasSpecificTrigger(13, (XX => {
                  const RX = XX.mesh ? XX.mesh : XX;
                  return fX === RX
                })) && 13 !== CX.trigger || RX._intersectionsInProgress.splice(nX, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(XX) {}
      _animate(XX) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let XX = Math.max(nC.MinDeltaTime, Math.min(this._engine.getDeltaTime(), nC.MaxDeltaTime)) + this._timeAccumulator;
          const RX = this._engine.getTimeStep(),
            CX = 1e3 / RX / 1e3;
          let fX = 0;
          const aX = this._engine.getLockstepMaxSteps();
          let nX = Math.floor(XX / RX);
          for (nX = Math.min(nX, aX); XX > 0 && fX < nX;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = RX * CX, this._animate(RX), this.onAfterAnimationsObservable.notifyObservers(this), this.VK && this._advancePhysicsEngineStep(RX), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, fX++, XX -= RX;
          this._timeAccumulator = XX < 0 ? 0 : XX
        } else {
          const XX = this.useConstantAnimationDeltaTime ? 16 : Math.max(nC.MinDeltaTime, Math.min(this._engine.getDeltaTime(), nC.MaxDeltaTime));
          this._animationRatio = .06 * XX, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.VK && this._advancePhysicsEngineStep(XX)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(XX) {
        if (XX?.outputRenderTarget && !XX?.isRigCamera && (XX.outputRenderTarget._cleared = !1), XX?.rigCameras?.length)
          for (let RX = 0; RX < XX.rigCameras.length; ++RX) {
            const CX = XX.rigCameras[RX].outputRenderTarget;
            CX && (CX._cleared = !1)
          }
      }
      resetDrawCache(XX) {
        if (this.meshes)
          for (const RX of this.meshes) RX.resetDrawCache(XX)
      }
      _renderWithFrameGraph() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          RX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, XX)
          for (const CX of this.cameras)
            if (CX.update(), 0 !== CX.cameraRigMode)
              for (let XX = 0; XX < CX._rigCameras.length; XX++) CX._rigCameras[XX].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(RX)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(XX) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const RX = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), fX.h.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let XX = 0; XX < this._renderTargets.length; XX++) {
            const CX = this._renderTargets.data[XX],
              fX = CX.activeCamera || RX;
            this._renderRenderTarget(CX, fX, !0, this.dumpNextRenderTargets)
          }
          fX.h.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let CX = 0, fX = this._beforeClearStage; CX < fX.length; CX++) {
          fX[CX].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const RX = this.getActiveMeshCandidates(),
            CX = RX.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let XX = 0; XX < CX; XX++) {
                const CX = RX.data[XX];
                CX._internalAbstractMeshDataInfo._wasActiveLastFrame && CX.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const XX = this._activeParticleSystems.length;
              for (let RX = 0; RX < XX; RX++) this._activeParticleSystems.data[RX].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let fX = 0; fX < CX; fX++) {
              const CX = RX.data[fX];
              CX._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, CX.isBlocked || (this._totalVertices.addCount(CX.getTotalVertices(), !1), CX.isReady() && CX.isEnabled() && !CX.qd.hasAZeroComponent && (CX.computeWorldMatrix(XX), CX.actionManager && CX.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(CX)))
            }
            if (this.particlesEnabled)
              for (let XX = 0; XX < this.mJ.length; XX++) {
                const RX = this.mJ[XX];
                if (!RX.isStarted() || !RX.emitter) continue;
                const CX = RX.emitter;
                CX.position && !CX.isEnabled() || (this._activeParticleSystems.push(RX), RX.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, XX._shouldRender()) {
          if (this._renderId++, this.activeCamera = RX, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), XX.render(CX, fX)
        }
        this._intermediateRendering = !1
      }
      render() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.mp) return;
        const CX = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(XX, RX)
        } finally {
          this._renderingMeshEvaluationDepth = CX
        }
      }
      _renderFrame(XX, RX) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), eX.b.Bx = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const CX of this.activeCameras) this._checkCameraRenderTarget(CX);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), RX || this.animate();
        for (let CX = 0, fX = this._beforeCameraUpdateStage; CX < fX.length; CX++) {
          fX[CX].action()
        }
        if (XX)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let CX = 0; CX < this.activeCameras.length; CX++) {
              const XX = this.activeCameras[CX];
              if (XX.update(), 0 !== XX.cameraRigMode)
                for (let RX = 0; RX < XX._rigCameras.length; RX++) XX._rigCameras[RX].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let CX = 0; CX < this.activeCamera._rigCameras.length; CX++) this.activeCamera._rigCameras[CX].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(XX, RX);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const XX = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            fX.h.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let RX = 0; RX < this.customRenderTargets.length; RX++) {
              const CX = this.customRenderTargets[RX],
                fX = CX.activeCamera || this.activeCamera;
              this._renderRenderTarget(CX, fX, XX !== fX, this.dumpNextRenderTargets)
            }
            fX.h.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = XX?.renderPassId ?? 0, this.activeCamera = XX, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let RX = 0, CX = this._beforeClearStage; RX < CX.length; RX++) {
            CX[RX].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let RX = 0, CX = this._gatherRenderTargetsStage; RX < CX.length; RX++) {
            CX[RX].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let RX = 0; RX < this.activeCameras.length; RX++) this._processSubCameras(this.activeCameras[RX], RX > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let CX = 0, fX = this._afterRenderStage; CX < fX.length; CX++) {
          fX[CX].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let XX = 0; XX < this._toBeDisposed.length; XX++) {
            const RX = this._toBeDisposed[XX];
            RX && RX.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let XX = 0; XX < this.materials.length; XX++) this.materials[XX].freeze()
      }
      unfreezeMaterials() {
        for (let XX = 0; XX < this.materials.length; XX++) this.materials[XX].unfreeze()
      }
      dispose() {
        if (this.mp) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, jX.b)(this.stopAllAnimations)) {
          for (const XX of this._activeAnimatables) XX.onAnimationEndObservable.clear(), XX.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const XX = this._activeRequests.slice();
        for (const nX of XX) nX.abort();
        this._activeRequests.length = 0;
        try {
          this.vx.notifyObservers(this)
        } catch (aX) {
          XC.e.Error("An error occurred while calling onDisposeObservable!", aX)
        }
        this.detachControl();
        const RX = this._engine.getInputElement?.();
        if (RX)
          for (let nX = 0; nX < this.cameras.length; nX++) this.cameras[nX].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (XX => XX.dispose(!0))), this._disposeList(this.transformNodes, (XX => XX.dispose(!0)));
        const CX = this.cameras;
        this._disposeList(CX), this._disposeList(this.mJ), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let fX = this._engine.scenes.indexOf(this);
        if (fX > -1 && this._engine.scenes.splice(fX, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, eX.j)(), uX.b._LastCreatedScene === this) {
          uX.b._LastCreatedScene = null;
          let XX = uX.b.Instances.length - 1;
          for (; XX >= 0;) {
            const RX = uX.b.Instances[XX];
            if (RX.scenes.length > 0) {
              uX.b._LastCreatedScene = RX.scenes[this._engine.scenes.length - 1];
              break
            }
            XX--
          }
        }
        fX = this._engine._virtualScenes.indexOf(this), fX > -1 && this._engine._virtualScenes.splice(fX, 1), this._engine.wipeCaches(!0), this.vx.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(XX, RX) {
        const CX = XX.slice(0);
        RX = RX ?? (XX => XX.dispose());
        for (const fX of CX) RX(fX);
        XX.length = 0
      }
      get mp() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let XX = 0; XX < this.meshes.length; XX++) {
          const RX = this.meshes[XX].geometry;
          RX && RX.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const XX of this.textures) {
          XX._buffer && (XX._buffer = null)
        }
      }
      getWorldExtends(XX) {
        const RX = new cX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          CX = new cX.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        XX = XX || (() => !0);
        const fX = this.meshes.filter(XX);
        for (const aX of fX) {
          if (aX.computeWorldMatrix(!0), !aX.yJ || 0 === aX.yJ.length || aX.infiniteDistance) continue;
          const XX = aX.Zk(),
            fX = XX.boundingBox.minimumWorld,
            nX = XX.boundingBox.maximumWorld;
          cX.r.CheckExtends(fX, RX, CX), cX.r.CheckExtends(nX, RX, CX)
        }
        return RX.x === Number.MAX_VALUE ? {
          min: cX.r.Zero(),
          max: cX.r.Zero()
        } : {
          min: RX,
          max: CX
        }
      }
      createPickingRay(XX, RX, CX, fX) {
        throw (0, jX.j)("Ray")
      }
      createPickingRayToRef(XX, RX, CX, fX, aX) {
        throw (0, jX.j)("Ray")
      }
      createPickingRayInCameraSpace(XX, RX, CX) {
        throw (0, jX.j)("Ray")
      }
      createPickingRayInCameraSpaceToRef(XX, RX, CX, fX) {
        throw (0, jX.j)("Ray")
      }
      UP(XX, RX, CX, fX, aX, nX) {
        const AX = (0, jX.j)("Ray", !0);
        return AX && XC.e.Warn(AX), new PX.e
      }
      pickWithBoundingInfo(XX, RX, CX, fX, aX) {
        const nX = (0, jX.j)("Ray", !0);
        return nX && XC.e.Warn(nX), new PX.e
      }
      pickWithRay(XX, RX, CX, fX) {
        throw (0, jX.j)("Ray")
      }
      multiPick(XX, RX, CX, fX, aX) {
        throw (0, jX.j)("Ray")
      }
      multiPickWithRay(XX, RX, CX) {
        throw (0, jX.j)("Ray")
      }
      setPointerOverMesh(XX, RX, CX) {
        this._inputManager.setPointerOverMesh(XX, RX, CX)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const XX of this.geometries) XX._rebuild();
        for (const XX of this.meshes) XX._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const XX of this._components) XX.rebuild();
        for (const XX of this.mJ) XX.rebuild();
        if (this.spriteManagers)
          for (const XX of this.spriteManagers) XX.rebuild()
      }
      _rebuildTextures() {
        for (const XX of this.textures) XX._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(XX, RX, CX) {
        if (void 0 === RX) return XX;
        const fX = [];
        for (const aX in XX) {
          const nX = XX[aX];
          LX.b && LX.b.MatchesQuery(nX, RX) && (!CX || CX(nX)) && fX.push(nX)
        }
        return fX
      }
      getMeshesByTags(XX, RX) {
        return this._getByTags(this.meshes, XX, RX)
      }
      getCamerasByTags(XX, RX) {
        return this._getByTags(this.cameras, XX, RX)
      }
      getLightsByTags(XX, RX) {
        return this._getByTags(this.lights, XX, RX)
      }
      getMaterialByTags(XX, RX) {
        return this._getByTags(this.materials, XX, RX).concat(this._getByTags(this.multiMaterials, XX, RX))
      }
      getTransformNodesByTags(XX, RX) {
        return this._getByTags(this.transformNodes, XX, RX)
      }
      setRenderingOrder(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(XX, RX, CX, fX)
      }
      setRenderingAutoClearDepthStencil(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(XX, RX, CX, fX)
      }
      getAutoClearDepthStencilSetup(XX) {
        return this._renderingManager.getAutoClearDepthStencilSetup(XX)
      }
      _forceBlockMaterialDirtyMechanism(XX) {
        this._blockMaterialDirtyMechanism = XX
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(XX) {
        this._blockMaterialDirtyMechanism !== XX && (this._blockMaterialDirtyMechanism = XX, XX || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(XX, RX) {
        if (!this._blockMaterialDirtyMechanism)
          for (const CX of this.materials) RX && !RX(CX) || CX.XCX(XX)
      }
      _loadFile(XX, RX, CX, fX, aX, nX, AX) {
        const oX = (0, OX.o)(XX, RX, CX, fX ? this.offlineProvider : void 0, aX, nX, AX);
        return this._activeRequests.push(oX), oX.onCompleteObservable.add((XX => {
          this._activeRequests.splice(this._activeRequests.indexOf(XX), 1)
        })), oX
      }
      async _loadFileAsync(XX, RX, CX, fX, aX) {
        return await new Promise(((nX, AX) => {
          this._loadFile(XX, (XX => {
            nX(XX)
          }), RX, CX, fX, ((XX, RX) => {
            AX(RX)
          }), aX)
        }))
      }
      async _loadDelayedFileAsync(XX, RX, CX) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const fX = `${XX}|${RX?"binary":"string"}`;
        let aX = this._delayedFileRequests.get(fX);
        if (!aX) {
          aX = RX ? this._loadFileAsync(XX, void 0, CX, !0) : this._loadFileAsync(XX, void 0, CX, !1);
          const nX = aX;
          (async () => {
            try {
              await nX
            } catch {}
            this._delayedFileRequests?.delete(fX)
          })(), this._delayedFileRequests.set(fX, aX)
        }
        return await aX
      }
      _requestFile(XX, RX, CX, fX, aX, nX, AX) {
        const oX = (0, OX.v)(XX, RX, CX, fX ? this.offlineProvider : void 0, aX, nX, AX);
        return this._activeRequests.push(oX), oX.onCompleteObservable.add((XX => {
          this._activeRequests.splice(this._activeRequests.indexOf(XX), 1)
        })), oX
      }
      async _requestFileAsync(XX, RX, CX, fX, aX) {
        return await new Promise(((nX, AX) => {
          this._requestFile(XX, (XX => {
            nX(XX)
          }), RX, CX, fX, (XX => {
            AX(XX)
          }), aX)
        }))
      }
      _readFile(XX, RX, CX, fX, aX) {
        const nX = (0, OX.s)(XX, RX, CX, fX, aX);
        return this._activeRequests.push(nX), nX.onCompleteObservable.add((XX => {
          this._activeRequests.splice(this._activeRequests.indexOf(XX), 1)
        })), nX
      }
      async _readFileAsync(XX, RX, CX) {
        return await new Promise(((fX, aX) => {
          this._readFile(XX, (XX => {
            fX(XX)
          }), RX, CX, (XX => {
            aX(XX)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, jX.j)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(XX) {
        return this.setActiveCameraById(XX)
      }
      getMaterialByID(XX) {
        return this.getMaterialById(XX)
      }
      getLastMaterialByID(XX) {
        return this.getLastMaterialById(XX)
      }
      getTextureByUniqueID(XX) {
        return this.getTextureByUniqueId(XX)
      }
      getCameraByID(XX) {
        return this.getCameraById(XX)
      }
      getCameraByUniqueID(XX) {
        return this.getCameraByUniqueId(XX)
      }
      getBoneByID(XX) {
        return this.getBoneById(XX)
      }
      getLightByID(XX) {
        return this.getLightById(XX)
      }
      getLightByUniqueID(XX) {
        return this.getLightByUniqueId(XX)
      }
      getParticleSystemByID(XX) {
        return this.getParticleSystemById(XX)
      }
      getGeometryByID(XX) {
        return this.getGeometryById(XX)
      }
      getMeshByID(XX) {
        return this.getMeshById(XX)
      }
      getMeshByUniqueID(XX) {
        return this.getMeshByUniqueId(XX)
      }
      getLastMeshByID(XX) {
        return this.getLastMeshById(XX)
      }
      getMeshesByID(XX) {
        return this.getMeshesById(XX)
      }
      getTransformNodeByID(XX) {
        return this.getTransformNodeById(XX)
      }
      getTransformNodeByUniqueID(XX) {
        return this.getTransformNodeByUniqueId(XX)
      }
      getTransformNodesByID(XX) {
        return this.getTransformNodesById(XX)
      }
      getNodeByID(XX) {
        return this.getNodeById(XX)
      }
      getLastEntryByID(XX) {
        return this.getLastEntryById(XX)
      }
      getLastSkeletonByID(XX) {
        return this.getLastSkeletonById(XX)
      }
    }
    nC.FOGMODE_NONE = 0, nC.FOGMODE_EXP = 1, nC.FOGMODE_EXP2 = 2, nC.FOGMODE_LINEAR = 3, nC.MinDeltaTime = 1, nC.MaxDeltaTime = 1e3, nC._OriginalDefaultMaterialFactory = nC.DefaultMaterialFactory;
    let AC = !1;

    function oC() {
      AC || (AC = !0, (0, RC.f)("BABYLON.Scene", nC))
    }(rX = nC.prototype).sortActiveAnimatables ?? (rX.sortActiveAnimatables = (0, jX.g)("Scene", "sortActiveAnimatables")), (XR = nC.prototype).beginWeightedAnimation ?? (XR.beginWeightedAnimation = (0, jX.g)("Scene", "beginWeightedAnimation")), (RR = nC.prototype).beginAnimation ?? (RR.beginAnimation = (0, jX.g)("Scene", "beginAnimation")), (CR = nC.prototype).beginHierarchyAnimation ?? (CR.beginHierarchyAnimation = (0, jX.g)("Scene", "beginHierarchyAnimation")), (fR = nC.prototype).beginDirectAnimation ?? (fR.beginDirectAnimation = (0, jX.g)("Scene", "beginDirectAnimation")), (aR = nC.prototype).beginDirectHierarchyAnimation ?? (aR.beginDirectHierarchyAnimation = (0, jX.g)("Scene", "beginDirectHierarchyAnimation")), (nR = nC.prototype).getAnimatableByTarget ?? (nR.getAnimatableByTarget = (0, jX.g)("Scene", "getAnimatableByTarget")), (AR = nC.prototype).getAllAnimatablesByTarget ?? (AR.getAllAnimatablesByTarget = (0, jX.g)("Scene", "getAllAnimatablesByTarget")), (oR = nC.prototype).stopAllAnimations ?? (oR.stopAllAnimations = (0, jX.g)("Scene", "stopAllAnimations")), (iR = nC.prototype).getSoundByName ?? (iR.getSoundByName = (0, jX.g)("Scene", "getSoundByName")), (LR = nC.prototype).createOrUpdateSelectionOctree ?? (LR.createOrUpdateSelectionOctree = (0, jX.g)("Scene", "createOrUpdateSelectionOctree")), (cR = nC.prototype).createDefaultLight ?? (cR.createDefaultLight = (0, jX.g)("Scene", "createDefaultLight")), (dR = nC.prototype).createDefaultCamera ?? (dR.createDefaultCamera = (0, jX.g)("Scene", "createDefaultCamera")), (hR = nC.prototype).createDefaultCameraOrLight ?? (hR.createDefaultCameraOrLight = (0, jX.g)("Scene", "createDefaultCameraOrLight")), (PR = nC.prototype).createDefaultSkybox ?? (PR.createDefaultSkybox = (0, jX.g)("Scene", "createDefaultSkybox")), (GR = nC.prototype).createDefaultEnvironment ?? (GR.createDefaultEnvironment = (0, jX.g)("Scene", "createDefaultEnvironment")), (NR = nC.prototype).createDefaultVRExperience ?? (NR.createDefaultVRExperience = (0, jX.g)("Scene", "createDefaultVRExperience")), (eR = nC.prototype).createDefaultXRExperienceAsync ?? (eR.createDefaultXRExperienceAsync = (0, jX.g)("Scene", "createDefaultXRExperienceAsync")), (bR = nC.prototype).getGlowLayerByName ?? (bR.getGlowLayerByName = (0, jX.g)("Scene", "getGlowLayerByName")), (QR = nC.prototype).getHighlightLayerByName ?? (QR.getHighlightLayerByName = (0, jX.g)("Scene", "getHighlightLayerByName")), (TR = nC.prototype).getSelectionOutlineLayerByName ?? (TR.getSelectionOutlineLayerByName = (0, jX.g)("Scene", "getSelectionOutlineLayerByName")), (uR = nC.prototype).removeLensFlareSystem ?? (uR.removeLensFlareSystem = (0, jX.g)("Scene", "removeLensFlareSystem")), (jR = nC.prototype).addLensFlareSystem ?? (jR.addLensFlareSystem = (0, jX.g)("Scene", "addLensFlareSystem")), (SR = nC.prototype).getLensFlareSystemByName ?? (SR.getLensFlareSystemByName = (0, jX.g)("Scene", "getLensFlareSystemByName")), (zR = nC.prototype).getLensFlareSystemByID ?? (zR.getLensFlareSystemByID = (0, jX.g)("Scene", "getLensFlareSystemByID")), (WR = nC.prototype).getLensFlareSystemById ?? (WR.getLensFlareSystemById = (0, jX.g)("Scene", "getLensFlareSystemById")), (ZR = nC.prototype).getPhysicsEngine ?? (ZR.getPhysicsEngine = (0, jX.g)("Scene", "getPhysicsEngine")), (JR = nC.prototype).enablePhysics ?? (JR.enablePhysics = (0, jX.g)("Scene", "enablePhysics")), (pR = nC.prototype).disablePhysicsEngine ?? (pR.disablePhysicsEngine = (0, jX.g)("Scene", "disablePhysicsEngine")), (BR = nC.prototype).isPhysicsEnabled ?? (BR.isPhysicsEnabled = (0, jX.g)("Scene", "isPhysicsEnabled")), (VR = nC.prototype).deleteCompoundImpostor ?? (VR.deleteCompoundImpostor = (0, jX.g)("Scene", "deleteCompoundImpostor")), (MR = nC.prototype).removeReflectionProbe ?? (MR.removeReflectionProbe = (0, jX.g)("Scene", "removeReflectionProbe")), (UR = nC.prototype).addReflectionProbe ?? (UR.addReflectionProbe = (0, jX.g)("Scene", "addReflectionProbe")), (FR = nC.prototype).getBoundingBoxRenderer ?? (FR.getBoundingBoxRenderer = (0, jX.g)("Scene", "getBoundingBoxRenderer")), (xR = nC.prototype).enableDepthRenderer ?? (xR.enableDepthRenderer = (0, jX.g)("Scene", "enableDepthRenderer")), (yR = nC.prototype).disableDepthRenderer ?? (yR.disableDepthRenderer = (0, jX.g)("Scene", "disableDepthRenderer")), (kR = nC.prototype).enableFluidRenderer ?? (kR.enableFluidRenderer = (0, jX.g)("Scene", "enableFluidRenderer")), (mR = nC.prototype).disableFluidRenderer ?? (mR.disableFluidRenderer = (0, jX.g)("Scene", "disableFluidRenderer")), (vR = nC.prototype).enableGeometryBufferRenderer ?? (vR.enableGeometryBufferRenderer = (0, jX.g)("Scene", "enableGeometryBufferRenderer")), (KR = nC.prototype).disableGeometryBufferRenderer ?? (KR.disableGeometryBufferRenderer = (0, jX.g)("Scene", "disableGeometryBufferRenderer")), (qR = nC.prototype).enableIblCdfGenerator ?? (qR.enableIblCdfGenerator = (0, jX.g)("Scene", "enableIblCdfGenerator")), (lR = nC.prototype).disableIblCdfGenerator ?? (lR.disableIblCdfGenerator = (0, jX.g)("Scene", "disableIblCdfGenerator")), (YR = nC.prototype).getOutlineRenderer ?? (YR.getOutlineRenderer = (0, jX.g)("Scene", "getOutlineRenderer")), (DR = nC.prototype).enablePrePassRenderer ?? (DR.enablePrePassRenderer = (0, jX.g)("Scene", "enablePrePassRenderer")), (IR = nC.prototype).disablePrePassRenderer ?? (IR.disablePrePassRenderer = (0, jX.g)("Scene", "disablePrePassRenderer")), (wR = nC.prototype).enableSubSurfaceForPrePass ?? (wR.enableSubSurfaceForPrePass = (0, jX.g)("Scene", "enableSubSurfaceForPrePass")), (HR = nC.prototype).disableSubSurfaceForPrePass ?? (HR.disableSubSurfaceForPrePass = (0, jX.g)("Scene", "disableSubSurfaceForPrePass")), (sR = nC.prototype).pickSprite ?? (sR.pickSprite = (0, jX.g)("Scene", "pickSprite")), (OR = nC.prototype).pickSpriteWithRay ?? (OR.pickSpriteWithRay = (0, jX.g)("Scene", "pickSpriteWithRay")), (gR = nC.prototype).multiPickSprite ?? (gR.multiPickSprite = (0, jX.g)("Scene", "multiPickSprite")), (ER = nC.prototype).multiPickSpriteWithRay ?? (ER.multiPickSpriteWithRay = (0, jX.g)("Scene", "multiPickSpriteWithRay")), (tR = nC.prototype).setPointerOverSprite ?? (tR.setPointerOverSprite = (0, jX.g)("Scene", "setPointerOverSprite")), (rR = nC.prototype).getPointerOverSprite ?? (rR.getPointerOverSprite = (0, jX.g)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(nC.prototype, "mainSoundTrack") || Object.defineProperty(nC.prototype, "mainSoundTrack", (0, jX.d)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(nC.prototype, "soundTracks") || Object.defineProperty(nC.prototype, "soundTracks", (0, jX.d)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(nC.prototype, "audioEnabled") || Object.defineProperty(nC.prototype, "audioEnabled", (0, jX.d)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(nC.prototype, "headphone") || Object.defineProperty(nC.prototype, "headphone", (0, jX.d)("Scene", "headphone")), Object.getOwnPropertyDescriptor(nC.prototype, "audioListenerPositionProvider") || Object.defineProperty(nC.prototype, "audioListenerPositionProvider", (0, jX.d)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(nC.prototype, "audioListenerRotationProvider") || Object.defineProperty(nC.prototype, "audioListenerRotationProvider", (0, jX.d)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(nC.prototype, "audioPositioningRefreshRate") || Object.defineProperty(nC.prototype, "audioPositioningRefreshRate", (0, jX.d)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(nC.prototype, "selectionOctree") || Object.defineProperty(nC.prototype, "selectionOctree", (0, jX.d)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(nC.prototype, "debugLayer") || Object.defineProperty(nC.prototype, "debugLayer", (0, jX.d)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(nC.prototype, "gamepadManager") || Object.defineProperty(nC.prototype, "gamepadManager", (0, jX.d)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(nC.prototype, "simplificationQueue") || Object.defineProperty(nC.prototype, "simplificationQueue", (0, jX.d)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(nC.prototype, "onBeforePhysicsObservable") || Object.defineProperty(nC.prototype, "onBeforePhysicsObservable", (0, jX.d)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(nC.prototype, "onAfterPhysicsObservable") || Object.defineProperty(nC.prototype, "onAfterPhysicsObservable", (0, jX.d)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(nC.prototype, "reflectionProbes") || Object.defineProperty(nC.prototype, "reflectionProbes", (0, jX.d)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(nC.prototype, "forceShowBoundingBoxes") || Object.defineProperty(nC.prototype, "forceShowBoundingBoxes", (0, jX.d)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(nC.prototype, "depthPeelingRenderer") || Object.defineProperty(nC.prototype, "depthPeelingRenderer", (0, jX.d)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(nC.prototype, "useOrderIndependentTransparency") || Object.defineProperty(nC.prototype, "useOrderIndependentTransparency", (0, jX.d)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(nC.prototype, "fluidRenderer") || Object.defineProperty(nC.prototype, "fluidRenderer", (0, jX.d)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(nC.prototype, "geometryBufferRenderer") || Object.defineProperty(nC.prototype, "geometryBufferRenderer", (0, jX.d)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(nC.prototype, "iblCdfGenerator") || Object.defineProperty(nC.prototype, "iblCdfGenerator", (0, jX.d)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(nC.prototype, "prePassRenderer") || Object.defineProperty(nC.prototype, "prePassRenderer", (0, jX.d)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(nC.prototype, "subSurfaceConfiguration") || Object.defineProperty(nC.prototype, "subSurfaceConfiguration", (0, jX.d)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(nC.prototype, "spriteManagers") || Object.defineProperty(nC.prototype, "spriteManagers", (0, jX.d)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(nC.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(nC.prototype, "onBeforeSpritesRenderingObservable", (0, jX.d)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(nC.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(nC.prototype, "onAfterSpritesRenderingObservable", (0, jX.d)("Scene", "onAfterSpritesRenderingObservable"))
  },
  42144: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX,
      c: () => aX
    });
    class fX {}
    fX.NAME_EFFECTLAYER = "EffectLayer", fX.NAME_LAYER = "Layer", fX.NAME_LENSFLARESYSTEM = "LensFlareSystem", fX.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", fX.NAME_PARTICLESYSTEM = "ParticleSystem", fX.NAME_GAMEPAD = "Gamepad", fX.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", fX.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", fX.NAME_PREPASSRENDERER = "PrePassRenderer", fX.NAME_DEPTHRENDERER = "DepthRenderer", fX.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", fX.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", fX.NAME_SPRITE = "Sprite", fX.NAME_SUBSURFACE = "SubSurface", fX.NAME_OUTLINERENDERER = "Outline", fX.NAME_PROCEDURALTEXTURE = "ProceduralTexture", fX.NAME_SHADOWGENERATOR = "ShadowGenerator", fX.NAME_OCTREE = "LaX", fX.NAME_PHYSICSENGINE = "PhysicsEngine", fX.NAME_AUDIO = "Audio", fX.NAME_FLUIDRENDERER = "FluidRenderer", fX.NAME_IBLCDFGENERATOR = "iblCDFGenerator", fX.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", fX.STEP_ISREADYFORMESH_EFFECTLAYER = 0, fX.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, fX.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, fX.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, fX.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, fX.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, fX.STEP_BEFORECAMERADRAW_PREPASS = 0, fX.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, fX.STEP_BEFORECAMERADRAW_LAYER = 2, fX.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, fX.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, fX.STEP_BEFORERENDERINGMESH_PREPASS = 0, fX.STEP_BEFORERENDERINGMESH_OUTLINE = 1, fX.STEP_AFTERRENDERINGMESH_PREPASS = 0, fX.STEP_AFTERRENDERINGMESH_OUTLINE = 1, fX.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, fX.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, fX.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, fX.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, fX.STEP_BEFORECLEAR_PREPASS = 1, fX.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, fX.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, fX.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, fX.STEP_AFTERCAMERADRAW_PREPASS = 0, fX.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, fX.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, fX.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, fX.STEP_AFTERCAMERADRAW_LAYER = 4, fX.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, fX.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, fX.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, fX.STEP_AFTERRENDER_AUDIO = 0, fX.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, fX.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, fX.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, fX.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, fX.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, fX.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, fX.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, fX.STEP_POINTERMOVE_SPRITE = 0, fX.STEP_POINTERDOWN_SPRITE = 0, fX.STEP_POINTERUP_SPRITE = 0;
    class aX extends Array {
      constructor(XX) {
        super(...XX)
      }
      static Create() {
        return Object.create(aX.prototype)
      }
      registerStep(XX, RX, CX) {
        let fX, aX = 0;
        for (; aX < this.length; aX++) {
          if (fX = this[aX].index, XX < fX) break
        }
        this.splice(aX, 0, {
          index: XX,
          component: RX,
          action: CX.bind(RX)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  41969: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX,
      f: () => oX,
      j: () => fX,
      k: () => aX,
      o: () => nX
    });

    function fX(XX, RX, CX, fX, aX, nX) {
      function AX(XX) {
        if (void 0 !== XX && "function" !== typeof XX) throw new TypeError("Function expected");
        return XX
      }
      for (var oX, iX = fX.kind, LX = "getter" === iX ? "get" : "setter" === iX ? "set" : "value", cX = !RX && XX ? fX.static ? XX : XX.prototype : null, dX = RX || (cX ? Object.getOwnPropertyDescriptor(cX, fX.name) : {}), hX = !1, PX = CX.length - 1; PX >= 0; PX--) {
        var GX = {};
        for (var NX in fX) GX[NX] = "access" === NX ? {} : fX[NX];
        for (var NX in fX.access) GX.access[NX] = fX.access[NX];
        GX.addInitializer = function(XX) {
          if (hX) throw new TypeError("Cannot add initializers after decoration has completed");
          nX.push(AX(XX || null))
        };
        var eX = (0, CX[PX])("accessor" === iX ? {
          get: dX.get,
          set: dX.set
        } : dX[LX], GX);
        if ("accessor" === iX) {
          if (void 0 === eX) continue;
          if (null === eX || "object" !== typeof eX) throw new TypeError("Object expected");
          (oX = AX(eX.get)) && (dX.get = oX), (oX = AX(eX.set)) && (dX.set = oX), (oX = AX(eX.init)) && aX.unshift(oX)
        } else(oX = AX(eX)) && ("field" === iX ? aX.unshift(oX) : dX[LX] = oX)
      }
      cX && Object.defineProperty(cX, fX.name, dX), hX = !0
    }

    function aX(XX, RX, CX) {
      for (var fX = arguments.length > 2, aX = 0; aX < RX.length; aX++) CX = fX ? RX[aX].call(XX, CX) : RX[aX].call(XX);
      return fX ? CX : void 0
    }

    function nX(XX, RX, CX) {
      return "symbol" === typeof RX && (RX = RX.description ? "[".concat(RX.description, "]") : ""), Object.defineProperty(XX, "name", {
        configurable: !0,
        value: CX ? "".concat(CX, " ", RX) : RX
      })
    }
    Object.create;
    Object.create;

    function AX(XX, RX, CX, fX) {
      if ("a" === CX && !fX) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof RX ? XX !== RX || !fX : !RX.has(XX)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === CX ? fX : "a" === CX ? fX.call(XX) : fX ? fX.value : RX.get(XX)
    }

    function oX(XX, RX, CX, fX, aX) {
      if ("m" === fX) throw new TypeError("Private method is not writable");
      if ("a" === fX && !aX) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof RX ? XX !== RX || !aX : !RX.has(XX)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === fX ? aX.call(XX, CX) : aX ? aX.value = CX : RX.set(XX, CX), CX
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);