export const id = 313;
export const ids = [313];
export const modules = {
  43592: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      i: () => zF,
      l: () => oF,
      o: () => bF
    });
    var KF = IF(43393),
      sF = IF(41720),
      AF = IF(43527),
      uF = IF(43439);
    class iF {
      get Ix() {
        return this._isDisposed
      }
      constructor(FF, cF, IF) {
        let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          AF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          iF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          bF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          oF = arguments.length > 7 ? arguments[7] : void 0,
          rF = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, uF.b)(), FF && FF.vN ? this._engine = FF.vN().gY() : this._engine = FF, this._updatable = IF, this._instanced = iF, this._divisor = oF || 1, this._label = rF, cF instanceof KF.b ? (this._data = null, this._buffer = cF) : (this._data = cF, this._buffer = null), this.byteStride = bF ? sF : sF * Float32Array.BYTES_PER_ELEMENT, AF || this.create()
      }
      createVertexBuffer(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          uF = arguments.length > 6 ? arguments[6] : void 0;
        const iF = AF ? cF : cF * Float32Array.BYTES_PER_ELEMENT,
          oF = KF ? AF ? KF : KF * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new bF(this._engine, this, FF, this._updatable, !0, oF, void 0 === sF ? this._instanced : sF, iF, IF, void 0, void 0, !0, this._divisor || uF)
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
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !FF && this._buffer || (FF = FF || this._data, FF && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, FF), this._data = FF) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(FF, this._label), this._data = FF) : this._buffer = this._engine.createVertexBuffer(FF, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
          sF.e.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(FF) {
        this.create(FF)
      }
      updateDirectly(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, FF, KF ? cF : cF * Float32Array.BYTES_PER_ELEMENT, IF ? IF * this.byteStride : void 0), this._data = 0 === cF && void 0 === IF ? FF : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class bF {
      get Ix() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(FF) {
        const cF = 0 != FF;
        this._instanceDivisor = FF, cF !== this._instanced && (this._instanced = cF, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const FF = this.getData();
        return FF ? Array.isArray(FF) ? FF.length / (this.byteStride / 4) - this.byteOffset / 4 : (FF.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(FF, cF, IF, KF, sF, uF, GF, kF, QF, YF) {
        let zF, BF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          JF = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          SF = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          VF = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = FF, "object" === typeof KF && null !== KF ? (zF = KF.updatable ?? !1, sF = KF.postponeInternalCreation, uF = KF.stride, GF = KF.instanced, kF = KF.offset, QF = KF.size, YF = KF.type, BF = KF.normalized ?? !1, JF = KF.useBytes ?? !1, SF = KF.divisor ?? 1, VF = KF.takeBufferOwnership ?? !1, this._label = KF.label) : zF = !!KF, cF instanceof iF ? (this._buffer = cF, this._ownsBuffer = VF) : (this._buffer = new iF(FF, cF, zF, uF, sF, GF, JF, SF, this._label), this._ownsBuffer = !0), this.uniqueId = bF._Counter++, this._kind = IF, void 0 === YF) {
          const FF = this.getData();
          this.type = FF ? rF(FF) : bF.FLOAT
        } else this.type = YF;
        const tF = (0, AF.n)(this.type);
        JF ? (this._size = QF || (uF ? uF / tF : oF(IF)), this.byteStride = uF || this._buffer.byteStride || this._size * tF, this.byteOffset = kF || 0) : (this._size = QF || uF || oF(IF), this.byteStride = uF ? uF * tF : this._buffer.byteStride || this._size * tF, this.byteOffset = (kF || 0) * tF), this.normalized = BF, this._instanced = void 0 !== GF && GF, this._instanceDivisor = GF ? SF : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(FF) {
        switch (FF) {
          case bF.BYTE:
            return 0;
          case bF.UNSIGNED_BYTE:
            return 1;
          case bF.SHORT:
            return 2;
          case bF.UNSIGNED_SHORT:
            return 3;
          case bF.INT:
            return 4;
          case bF.UNSIGNED_INT:
            return 5;
          case bF.FLOAT:
            return 6;
          case bF.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${FF}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (bF._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(FF, cF) {
        const IF = this.getData();
        return IF ? (0, AF.l)(IF, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, FF, cF) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, AF.n)(this.type)
      }
      kAF() {
        return this.byteOffset / (0, AF.n)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, AF.n)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(FF) {
        this._buffer.create(FF), this._alignBuffer()
      }
      update(FF) {
        this._buffer.update(FF), this._alignBuffer()
      }
      updateDirectly(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(FF, cF, void 0, IF), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(FF, cF) {
        (0, AF.g)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, FF, this.normalized, ((FF, IF) => {
          for (let KF = 0; KF < this._size; KF++) cF(FF[KF], IF + KF)
        }))
      }
      _alignBuffer() {}
    }

    function oF(FF) {
      switch (FF) {
        case bF.UVKind:
        case bF.UV2Kind:
        case bF.UV3Kind:
        case bF.UV4Kind:
        case bF.UV5Kind:
        case bF.UV6Kind:
          return 2;
        case bF.NormalKind:
        case bF.PositionKind:
          return 3;
        case bF.ColorKind:
        case bF.ColorInstanceKind:
        case bF.MatricesIndicesKind:
        case bF.MatricesIndicesExtraKind:
        case bF.MatricesWeightsKind:
        case bF.MatricesWeightsExtraKind:
        case bF.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + FF + "'")
      }
    }

    function rF(FF) {
      return FF instanceof Int8Array ? bF.BYTE : FF instanceof Uint8Array ? bF.UNSIGNED_BYTE : FF instanceof Int16Array ? bF.SHORT : FF instanceof Uint16Array ? bF.UNSIGNED_SHORT : FF instanceof Int32Array ? bF.INT : FF instanceof Uint32Array ? bF.UNSIGNED_INT : bF.FLOAT
    }

    function GF(FF) {
      return (0, AF.n)(FF)
    }

    function kF(FF, cF, IF, KF, sF, uF, iF, bF) {
      (0, AF.g)(FF, cF, IF, KF, sF, uF, iF, ((FF, cF) => {
        for (let IF = 0; IF < KF; IF++) bF(FF[IF], cF + IF)
      }))
    }

    function QF(FF, cF, IF, KF, sF, uF, iF, bF) {
      return (0, AF.l)(FF, cF, IF, KF, sF, uF, iF, bF)
    }
    bF._Counter = 0, bF.BYTE = 5120, bF.UNSIGNED_BYTE = 5121, bF.SHORT = 5122, bF.UNSIGNED_SHORT = 5123, bF.INT = 5124, bF.UNSIGNED_INT = 5125, bF.FLOAT = 5126, bF.HALF_FLOAT = 5131, bF.PositionKind = "position", bF.NormalKind = "normal", bF.TangentKind = "tangent", bF.UVKind = "uv", bF.UV2Kind = "uv2", bF.UV3Kind = "uv3", bF.UV4Kind = "uv4", bF.UV5Kind = "uv5", bF.UV6Kind = "uv6", bF.ColorKind = "color", bF.ColorInstanceKind = "instanceColor", bF.MatricesIndicesKind = "matricesIndices", bF.MatricesWeightsKind = "matricesWeights", bF.MatricesIndicesExtraKind = "matricesIndicesExtra", bF.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let YF = !1;

    function zF() {
      YF || (YF = !0, bF.DeduceStride = oF, bF.GetDataType = rF, bF.GetTypeByteLength = GF, bF.ForEach = kF, bF.GetFloatData = QF)
    }
  },
  43393: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    class KF {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = KF._Counter++
      }
    }
    KF._Counter = 0
  },
  43589: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(40071),
      sF = IF(43592);
    class AF {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || cF && !this.pickedMesh.isVerticesDataPresent(sF.o.NormalKind)) return null;
        let IF, AF = this.pickedMesh.MuF();
        0 === AF?.length && (AF = null);
        const uF = KF.l.vY[0],
          iF = KF.l.vY[1],
          bF = KF.l.vY[2];
        if (cF) {
          const FF = this.pickedMesh.getVerticesData(sF.o.NormalKind);
          let cF = AF ? KF.o.FromArrayToRef(FF, 3 * AF[3 * this.faceId], uF) : uF.gIF(FF[3 * this.faceId * 3], FF[3 * this.faceId * 3 + 1], FF[3 * this.faceId * 3 + 2]),
            oF = AF ? KF.o.FromArrayToRef(FF, 3 * AF[3 * this.faceId + 1], iF) : iF.gIF(FF[3 * (3 * this.faceId + 1)], FF[3 * (3 * this.faceId + 1) + 1], FF[3 * (3 * this.faceId + 1) + 2]),
            rF = AF ? KF.o.FromArrayToRef(FF, 3 * AF[3 * this.faceId + 2], bF) : bF.gIF(FF[3 * (3 * this.faceId + 2)], FF[3 * (3 * this.faceId + 2) + 1], FF[3 * (3 * this.faceId + 2) + 2]);
          cF = cF.scale(this.bu), oF = oF.scale(this.bv), rF = rF.scale(1 - this.bu - this.bv), IF = new KF.o(cF.x + oF.x + rF.x, cF.y + oF.y + rF.y, cF.z + oF.z + rF.z)
        } else {
          const FF = this.pickedMesh.getVerticesData(sF.o.PositionKind),
            cF = AF ? KF.o.FromArrayToRef(FF, 3 * AF[3 * this.faceId], uF) : uF.gIF(FF[3 * this.faceId * 3], FF[3 * this.faceId * 3 + 1], FF[3 * this.faceId * 3 + 2]),
            oF = AF ? KF.o.FromArrayToRef(FF, 3 * AF[3 * this.faceId + 1], iF) : iF.gIF(FF[3 * (3 * this.faceId + 1)], FF[3 * (3 * this.faceId + 1) + 1], FF[3 * (3 * this.faceId + 1) + 2]),
            rF = AF ? KF.o.FromArrayToRef(FF, 3 * AF[3 * this.faceId + 2], bF) : bF.gIF(FF[3 * (3 * this.faceId + 2)], FF[3 * (3 * this.faceId + 2) + 1], FF[3 * (3 * this.faceId + 2) + 2]),
            GF = cF.subtract(oF),
            kF = rF.subtract(oF);
          IF = KF.o.Cross(GF, kF)
        }
        const oF = (FF, cF) => {
          if (-1 !== this.thinInstanceIndex) {
            const IF = FF._thinInstanceDataStorage.matrixData,
              sF = this.thinInstanceIndex << 4;
            if (IF && IF.length > sF) {
              const FF = KF.l.Matrix[0];
              KF.e.FromArrayToRef(IF, sF, FF), KF.o.TransformNormalToRef(cF, FF, cF)
            }
          }
          let IF = FF.getWorldMatrix();
          FF.nonUniformScaling && (KF.l.Matrix[0].vy(IF), IF = KF.l.Matrix[0], IF.setTranslationFromFloats(0, 0, 0), IF.invert(), IF.transposeToRef(KF.l.Matrix[1]), IF = KF.l.Matrix[1]), KF.o.TransformNormalToRef(cF, IF, cF)
        };
        if (FF && oF(this.pickedMesh, IF), this.ray) {
          const cF = KF.l.vY[0].vy(IF);
          FF || oF(this.pickedMesh, cF), KF.o.Dot(cF, this.ray.direction) > 0 && IF.negateInPlace()
        }
        return IF.normalize(), IF
      }
      getTextureCoordinates() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sF.o.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(FF)) return null;
        const cF = this.pickedMesh.MuF();
        if (!cF) return null;
        const IF = this.pickedMesh.getVerticesData(FF);
        if (!IF) return null;
        let AF = KF.n.FromArray(IF, 2 * cF[3 * this.faceId]),
          uF = KF.n.FromArray(IF, 2 * cF[3 * this.faceId + 1]),
          iF = KF.n.FromArray(IF, 2 * cF[3 * this.faceId + 2]);
        return AF = AF.scale(this.bu), uF = uF.scale(this.bv), iF = iF.scale(1 - this.bu - this.bv), new KF.n(AF.x + uF.x + iF.x, AF.y + uF.y + iF.y)
      }
    }
  },
  43439: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(43307);
    let sF = !1;

    function AF() {
      sF || (sF = !0, KF.ThinEngine.prototype.updateDynamicIndexBuffer = function(FF, cF) {
        let IF;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(FF), IF = FF.is32Bits ? cF instanceof Uint32Array ? cF : new Uint32Array(cF) : cF instanceof Uint16Array ? cF : new Uint16Array(cF), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, IF, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, KF.ThinEngine.prototype.updateDynamicVertexBuffer = function(FF, cF, IF, KF) {
        this.bindArrayBuffer(FF), void 0 === IF && (IF = 0);
        const sF = cF.byteLength || cF.length;
        void 0 === KF || KF >= sF && 0 === IF ? cF instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, IF, new Float32Array(cF)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, IF, cF) : cF instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, IF, new Float32Array(cF).subarray(0, KF / 4)) : (cF = ArrayBuffer.isView(cF) ? new Uint8Array(cF.buffer, cF.byteOffset, KF) : new Uint8Array(cF, 0, KF), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, IF, cF)), this._resetVertexBufferBinding()
      })
    }
  },
  43408: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    class KF {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          cF = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = cF, !FF && (FF = cF.createTexture(), !FF)) throw new Error("Unable to create webGL texture");
        this.set(FF)
      }
      setUsage() {}
      set(FF) {
        this._webGLTexture = FF
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(FF) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(FF)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const FF of this._MSAARenderBuffers) this._context.deleteRenderbuffer(FF);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[FF] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  43364: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => SF
    });
    var KF = IF(40097),
      sF = IF(43309),
      AF = IF(40093),
      uF = IF(41720),
      iF = IF(40085),
      bF = IF(43371);
    class oF {
      constructor() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, FF && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(FF) {
        this._zOffset !== FF && (this._zOffset = FF, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(FF) {
        this._zOffsetUnits !== FF && (this._zOffsetUnits = FF, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(FF) {
        this._cullFace !== FF && (this._cullFace = FF, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(FF) {
        this._cull !== FF && (this._cull = FF, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(FF) {
        this._depthFunc !== FF && (this._depthFunc = FF, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(FF) {
        this._depthMask !== FF && (this._depthMask = FF, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(FF) {
        this._depthTest !== FF && (this._depthTest = FF, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(FF) {
        this._frontFace !== FF && (this._frontFace = FF, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(FF) {
        this.isDirty && (this._isCullDirty && (this.cull ? FF.enable(FF.CULL_FACE) : FF.disable(FF.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (FF.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (FF.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? FF.enable(FF.DEPTH_TEST) : FF.disable(FF.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (FF.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (FF.enable(FF.POLYGON_OFFSET_FILL), FF.polygonOffset(this.zOffset, this.zOffsetUnits)) : FF.disable(FF.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (FF.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class rF {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(FF) {
        this._func !== FF && (this._func = FF, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(FF) {
        this._backFunc !== FF && (this._backFunc = FF, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(FF) {
        this._funcRef !== FF && (this._funcRef = FF, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(FF) {
        this._funcMask !== FF && (this._funcMask = FF, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(FF) {
        this._opStencilFail !== FF && (this._opStencilFail = FF, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(FF) {
        this._opDepthFail !== FF && (this._opDepthFail = FF, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(FF) {
        this._opStencilDepthPass !== FF && (this._opStencilDepthPass = FF, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(FF) {
        this._backOpStencilFail !== FF && (this._backOpStencilFail = FF, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(FF) {
        this._backOpDepthFail !== FF && (this._backOpDepthFail = FF, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(FF) {
        this._backOpStencilDepthPass !== FF && (this._backOpStencilDepthPass = FF, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(FF) {
        this._mask !== FF && (this._mask = FF, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(FF) {
        this._enabled !== FF && (this._enabled = FF, this._isStencilTestDirty = !0)
      }
      constructor() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, FF && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(FF) {
        if (!FF) return;
        const cF = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = cF ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = cF ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = cF ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = cF ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = cF ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = cF ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = cF ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = cF ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = cF ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = cF ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = cF ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = cF ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? FF.enable(FF.STENCIL_TEST) : FF.disable(FF.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (FF.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (FF.stencilFuncSeparate(FF.FRONT, this.func, this.funcRef, this.funcMask), FF.stencilFuncSeparate(FF.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (FF.stencilOpSeparate(FF.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), FF.stencilOpSeparate(FF.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class GF {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = GF.ALWAYS, this.opStencilFail = GF.KEEP, this.opDepthFail = GF.KEEP, this.opStencilDepthPass = GF.REPLACE, this.backFunc = GF.ALWAYS, this.backOpStencilFail = GF.KEEP, this.backOpDepthFail = GF.KEEP, this.backOpStencilDepthPass = GF.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(FF) {
        this.func = FF
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(FF) {
        this.backFunc = FF
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(FF) {
        this.funcRef = FF
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(FF) {
        this.funcMask = FF
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(FF) {
        this.opStencilFail = FF
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(FF) {
        this.opDepthFail = FF
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(FF) {
        this.opStencilDepthPass = FF
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(FF) {
        this.backOpStencilFail = FF
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(FF) {
        this.backOpDepthFail = FF
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(FF) {
        this.backOpStencilDepthPass = FF
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(FF) {
        this.mask = FF
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(FF) {
        this.enabled = FF
      }
    }
    GF.ALWAYS = 519, GF.KEEP = 7680, GF.REPLACE = 7681;
    var kF = IF(43378),
      QF = IF(43351),
      YF = IF(43296),
      zF = IF(43328),
      BF = IF(43343);

    function JF(FF, cF) {
      if (cF) {
        const {
          requestAnimationFrame: IF
        } = cF;
        if ("function" === typeof IF) return IF(FF)
      }
      if ((0, zF.k)()) {
        const {
          requestAnimationFrame: IF
        } = cF || window;
        if ("function" === typeof IF) return IF(FF)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(FF);
      return setTimeout(FF, 16)
    }
    class SF {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(FF) {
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
      get RuF() {
        return this._useReverseDepthBuffer
      }
      set RuF(FF) {
        FF !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = FF, this._depthCullingState.depthFunc = FF ? 518 : 515)
      }
      setColorWrite(FF) {
        FF !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = FF)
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
      _getGlobalDefines(FF) {
        if (FF) return this.isNDCHalfZRange ? FF.IS_NDC_HALF_ZRANGE = "" : delete FF.IS_NDC_HALF_ZRANGE, this.RuF ? FF.USE_REVERSE_DEPTHBUFFER = "" : delete FF.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? FF.USE_EXACT_SRGB_CONVERSIONS = "" : delete FF.USE_EXACT_SRGB_CONVERSIONS);
        {
          let FF = "";
          return this.isNDCHalfZRange && (FF += "#define IS_NDC_HALF_ZRANGE"), this.RuF && (FF && (FF += "\n"), FF += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (FF && (FF += "\n"), FF += "#define USE_EXACT_SRGB_CONVERSIONS"), FF
        }
      }
      _rebuildInternalTextures() {
        const FF = this._internalTexturesCache.slice();
        for (const cF of FF) cF._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const FF = this._renderTargetWrapperCache.slice();
        for (const cF of FF) cF.textures?.some((FF => 15 === FF.source)) || cF._rebuild()
      }
      _rebuildEffects() {
        for (const FF in this._compiledEffects) {
          const cF = this._compiledEffects[FF];
          cF._pipelineContext = null, cF._prepareEffect()
        }
        sF.d.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        uF.e.Warn(this.name + " context successfully restored."), this.EY.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(FF) {
        setTimeout((() => {
          this._clearEmptyResources();
          const cF = this._depthCullingState.depthTest,
            IF = this._depthCullingState.depthFunc,
            KF = this._depthCullingState.depthMask,
            sF = this._stencilState.stencilTest;
          FF(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = cF, this._depthCullingState.depthFunc = IF, this._depthCullingState.depthMask = KF, this._stencilState.stencilTest = sF, this._flagContextRestored()
        }), 0)
      }
      get Ix() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(FF) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(FF) {}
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
          const FF = new Uint8Array(4),
            cF = [FF, FF, FF, FF, FF, FF];
          this._emptyCubeTexture = this.createRawCubeTexture(cF, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(FF) {
        this._framebufferDimensionsObject = FF
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(FF) {
        if (!FF) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const cF = this._activeRenderLoops.indexOf(FF);
        cF >= 0 && (this._activeRenderLoops.splice(cF, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: FF
            } = this.customAnimationFrameRequester;
            FF && FF(this.customAnimationFrameRequester.Fz), delete this.customAnimationFrameRequester.Fz
          }
        } else if (0 !== this._frameHandler) {
          const FF = this._frameHandler;
          if (this._frameHandler = 0, (0, zF.k)()) {
            const {
              cancelAnimationFrame: cF
            } = this.getHostWindow() || window;
            if ("function" === typeof cF) return cF(FF)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(FF);
          return clearTimeout(FF)
        }
      }
      cL() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      lG() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(FF) {
        this._maxFPS = FF, void 0 !== FF && (this._minFrameTime = FF <= 0 ? Number.MAX_VALUE : 1e3 / FF)
      }
      _isOverFrameTime(FF) {
        if (!FF || void 0 === this._maxFPS) return !1;
        const cF = FF - this._lastFrameTime;
        return this._lastFrameTime = FF, this._renderAccumulator += cF, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(FF) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(FF)) {
          let FF = !0;
          (this.Ix || !this.renderEvenInBackground && this._windowIsBackground) && (FF = !1), FF && (this.cL(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.lG())
        }
      }
      _renderLoop(FF) {
        this._processFrame(FF), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let FF = 0; FF < this._activeRenderLoops.length; FF++) {
          (0, this._activeRenderLoops[FF])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(FF, cF) {
        return JF(FF, cF)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.Fz = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.Fz) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(FF) {
        -1 === this._activeRenderLoops.indexOf(FF) && (this._activeRenderLoops.push(FF), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(FF) {
        this._depthCullingState.depthTest = FF
      }
      setZOffset(FF) {
        this._depthCullingState.zOffset = this.RuF ? -FF : FF
      }
      getZOffset() {
        const FF = this._depthCullingState.zOffset;
        return this.RuF ? -FF : FF
      }
      setZOffsetUnits(FF) {
        this._depthCullingState.zOffsetUnits = this.RuF ? -FF : FF
      }
      getZOffsetUnits() {
        const FF = this._depthCullingState.zOffsetUnits;
        return this.RuF ? -FF : FF
      }
      getHostWindow() {
        return (0, zF.k)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(FF) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const FF of this.scenes) FF._rebuildTextures();
        for (const FF of this._virtualScenes) FF._rebuildTextures()
      }
      _releaseRenderTargetWrapper(FF) {
        const cF = this._renderTargetWrapperCache.indexOf(FF); - 1 !== cF && this._renderTargetWrapperCache.splice(cF, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(FF, cF, IF) {
        const KF = cF || this.getRenderWidth(),
          sF = IF || this.getRenderHeight(),
          AF = FF.x || 0,
          uF = FF.y || 0;
        this._cachedViewport = FF, this._viewport(AF * KF, uF * sF, KF * FF.width, sF * FF.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(FF) {
        return new Path2D(FF)
      }
      get description() {
        let FF = this.name + this.version;
        return this._caps.parallelShaderCompile && (FF += " - Parallel shader compilation"), FF
      }
      _createTextureBase(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          iF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          bF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          oF = arguments.length > 7 ? arguments[7] : void 0,
          rF = arguments.length > 8 ? arguments[8] : void 0,
          GF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          kF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          QF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          zF = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          BF = arguments.length > 13 ? arguments[13] : void 0,
          JF = arguments.length > 14 ? arguments[14] : void 0,
          VF = arguments.length > 15 ? arguments[15] : void 0;
        const tF = "data:" === (FF = FF || "").substring(0, 5),
          RF = "blob:" === FF.substring(0, 5),
          pF = tF && -1 !== FF.indexOf(";base64,"),
          fF = kF || new YF.e(this, 1);
        fF !== kF && (fF.label = FF.substring(0, 60));
        const MF = FF;
        !this._transformTextureUrl || pF || kF || GF || (FF = this._transformTextureUrl(FF)), MF !== FF && (fF._originalUrl = MF);
        const eF = FF.lastIndexOf(".");
        let DF = zF || (eF > -1 ? FF.substring(eF).toLowerCase() : "");
        DF.indexOf("?") > -1 && (DF = DF.split("?")[0]);
        const LF = SF.GetCompatibleTextureLoader(DF, BF);
        KF && KF.addPendingData(fF), fF.url = FF, fF.generateMipMaps = !cF, fF.samplingMode = sF, fF.invertY = IF, fF._useSRGBBuffer = this._getUseSRGBBuffer(!!VF, cF), this._doNotHandleContextLost || (fF._buffer = GF);
        let CF = null;
        iF && !kF && (CF = fF.onLoadedObservable.add(iF)), kF || this._internalTexturesCache.push(fF);
        const xF = (IF, kF) => {
          KF && KF.removePendingData(fF), FF === MF ? (CF && fF.onLoadedObservable.remove(CF), AF.e.UseFallbackTexture && FF !== AF.e.FallbackTexture && this._createTextureBase(AF.e.FallbackTexture, cF, fF.invertY, KF, sF, null, bF, oF, rF, GF, fF), IF = (IF || "Unknown error") + (AF.e.UseFallbackTexture ? " - Fallback texture was used" : ""), fF.onErrorObservable.notifyObservers({
            message: IF,
            exception: kF
          }), bF && bF(IF, kF)) : (uF.e.Warn(`Failed to load ${FF}, falling back to ${MF}`), this._createTextureBase(MF, cF, fF.invertY, KF, sF, iF, bF, oF, rF, GF, fF, QF, zF, BF, JF, VF))
        };
        if (LF) {
          const cF = async FF => {
            (await LF).loadData(FF, fF, ((FF, cF, IF, AF, uF, iF) => {
              iF ? xF("TextureLoader failed to load data") : oF(fF, DF, KF, {
                width: FF,
                height: cF
              }, fF.invertY, !IF, AF, (() => (uF(), !1)), sF)
            }), JF)
          };
          if (GF) {
            const FF = async FF => {
              try {
                await cF(FF)
              } catch (IF) {
                xF("Failed to parse texture data", IF)
              }
            };
            GF instanceof ArrayBuffer ? FF(new Uint8Array(GF)) : ArrayBuffer.isView(GF) ? FF(GF) : bF && bF("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(FF, (async FF => {
            try {
              await cF(new Uint8Array(FF))
            } catch (IF) {
              xF("Failed to parse texture data", IF)
            }
          }), void 0, KF ? KF.offlineProvider : void 0, !0, ((FF, cF) => {
            xF("Unable to load " + (FF && FF.responseURL, cF))
          }))
        } else {
          const IF = FF => {
            RF && !this._doNotHandleContextLost && (fF._buffer = FF), oF(fF, DF, KF, FF, fF.invertY, cF, !1, rF, sF)
          };
          !tF || pF ? GF && ("string" === typeof GF.decoding || GF.close) ? IF(GF) : SF._FileToolsLoadImage(FF || "", IF, xF, KF ? KF.offlineProvider : null, BF, fF.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof GF || GF instanceof ArrayBuffer || ArrayBuffer.isView(GF) || GF instanceof Blob ? SF._FileToolsLoadImage(GF, IF, xF, KF ? KF.offlineProvider : null, BF, fF.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : GF && IF(GF)
        }
        return fF
      }
      _rebuildBuffers() {
        for (const FF of this._uniformBuffers) FF._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, zF.d)() ? document : null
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
        for (const FF in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, FF) && (this._boundTexturesCache[FF] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(FF) {
        this._name = FF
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
      setHardwareScalingLevel(FF) {
        this._hardwareScalingLevel = FF, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(FF) {
        this._doNotHandleContextLost = FF
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(FF, cF, IF) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new oF, this._stencilStateComposer = new rF, this._stencilState = new GF, this._alphaState = new kF.d(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new KF.c, this.onCanvasFocusObservable = new KF.c, this.onNewSceneAddedObservable = new KF.c, this.onResizeObservable = new KF.c, this.onCanvasPointerOutObservable = new KF.c, this.onEffectErrorObservable = new KF.c, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new KF.c, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = FF => this._renderLoop(FF), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new KF.c, this.onAfterShaderCompilationObservable = new KF.c, this.onBeginFrameObservable = new KF.c, this.onEndFrameObservable = new KF.c, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new KF.c, this.EY = new KF.c, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.Iw = new KF.c, this.onReleaseEffectsObservable = new KF.c, AF.e.Instances.push(this), this.startTime = bF.e.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, iF.b.SetMatrixPrecision(!!cF.useLargeWorldRendering || !!cF.useHighPrecisionMatrix), (0, zF.g)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), cF.antialias = FF ?? cF.antialias, cF.deterministicLockstep = cF.deterministicLockstep ?? !1, cF.lockstepMaxSteps = cF.lockstepMaxSteps ?? 4, cF.timeStep = cF.timeStep ?? 1 / 60, cF.stencil = cF.stencil ?? !0, this._audioContext = cF.audioEngineOptions?.audioContext ?? null, this._audioDestination = cF.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = cF.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!cF.doNotHandleContextLost, this._isStencilEnable = !!cF.stencil, this.useExactSrgbConversions = cF.useExactSrgbConversions ?? !1, this.canvasTabIndex = cF.canvasTabIndex ?? this.canvasTabIndex;
        const sF = (0, zF.k)() && window.devicePixelRatio || 1,
          uF = cF.limitDeviceRatio || sF;
        IF = IF || cF.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = IF, this._hardwareScalingLevel = IF ? 1 / Math.min(uF, sF) : 1, this._lastDevicePixelRatio = sF, this._creationOptions = cF
      }
      resize() {
        let FF, cF, IF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const FF = (0, zF.k)() && window.devicePixelRatio || 1,
            cF = this._lastDevicePixelRatio / FF;
          this._lastDevicePixelRatio = FF, this._hardwareScalingLevel *= cF
        }
        if ((0, zF.k)() && (0, zF.d)())
          if (this._renderingCanvas) {
            const IF = this._renderingCanvas.getBoundingClientRect?.();
            FF = this._renderingCanvas.clientWidth || IF?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, cF = this._renderingCanvas.clientHeight || IF?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else FF = window.innerWidth, cF = window.innerHeight;
        else FF = this._renderingCanvas ? this._renderingCanvas.width : 100, cF = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(FF / this._hardwareScalingLevel, cF / this._hardwareScalingLevel, IF)
      }
      setSize(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (FF |= 0, cF |= 0, !IF && this._renderingCanvas.width === FF && this._renderingCanvas.height === cF) return !1;
        if (this._renderingCanvas.width = FF, this._renderingCanvas.height = cF, this.scenes) {
          for (let FF = 0; FF < this.scenes.length; FF++) {
            const cF = this.scenes[FF];
            for (let FF = 0; FF < cF.cameras.length; FF++) {
              cF.cameras[FF]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF) {
        throw (0, QF.j)("engine.rawTexture")
      }
      createRawCubeTexture(FF, cF, IF, KF, sF, AF, uF, iF) {
        throw (0, QF.j)("engine.rawTexture")
      }
      createRawTexture3D(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
        throw (0, QF.j)("engine.rawTexture")
      }
      createRawTexture2DArray(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF) {
        throw (0, QF.j)("engine.rawTexture")
      }
      _sharedInit(FF) {
        this._renderingCanvas = FF
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const FF = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== FF.indexOf("Mobile") || -1 !== FF.indexOf("Mac") && (0, zF.d)() && "ontouchend" in document
        }, this._checkForMobile(), (0, zF.k)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(FF) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(FF, !1)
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
      _createImageBitmapFromSource(FF, cF) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(FF, cF) {
        return createImageBitmap(FF, cF)
      }
      resizeImageBitmap(FF, cF, IF) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(FF) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(FF, cF) {
        if ("undefined" === typeof document) return new OffscreenCanvas(FF, cF);
        const IF = document.createElement("canvas");
        return IF.width = FF, IF.height = cF, IF
      }
      createCanvas(FF, cF) {
        return SF._CreateCanvas(FF, cF)
      }
      static _FileToolsLoadImage(FF, cF, IF, KF, sF, AF, uF) {
        if (!BF.e.loadImage) throw (0, QF.j)("FileTools");
        return BF.e.loadImage(FF, cF, IF, KF, sF, AF, uF)
      }
      _loadFile(FF, cF, IF, KF, sF, AF) {
        const uF = (0, BF.j)(FF, cF, IF, KF, sF, AF);
        return this._activeRequests.push(uF), uF.onCompleteObservable.add((() => {
          const FF = this._activeRequests.indexOf(uF); - 1 !== FF && this._activeRequests.splice(FF, 1)
        })), uF
      }
      static _FileToolsLoadFile(FF, cF, IF, KF, sF, AF) {
        if (BF.e.loadFile) return BF.e.loadFile(FF, cF, IF, KF, sF, AF);
        throw (0, QF.j)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), sF.d.ResetCache();
        for (const cF of this._activeRequests) cF.abort();
        this._boundRenderFunction = null, this.Iw.notifyObservers(this), this.Iw.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, zF.k)() && window.removeEventListener("resize", this._checkForMobile);
        const FF = AF.e.Instances.indexOf(this);
        FF >= 0 && AF.e.Instances.splice(FF, 1), AF.e.Instances.length || (AF.e.OnEnginesDisposedObservable.notifyObservers(this), AF.e.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(FF) {
        throw (0, QF.j)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(FF, cF) {
        for (let IF = 0; IF < AF.e.Instances.length; IF++) {
          const KF = AF.e.Instances[IF];
          for (let IF = 0; IF < KF.scenes.length; IF++) KF.scenes[IF].markAllMaterialsAsDirty(FF, cF)
        }
      }
      static GetCompatibleTextureLoader(FF, cF) {
        return null
      }
    }
    SF._RenderPassIdCounter = 0, SF._RescalePostProcessFactory = null, SF.CollisionsEpsilon = .001, SF.QueueNewFrame = JF
  },
  43316: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF
    });
    class KF {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.ShadersRepository : KF.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.ShadersStore : KF.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.IncludesShadersStore : KF.IncludesShadersStoreWGSL
      }
    }
    KF.ShadersRepository = "src/Shaders/", KF.ShadersStore = {}, KF.IncludesShadersStore = {}, KF.ShadersRepositoryWGSL = "src/ShadersWGSL/", KF.ShadersStoreWGSL = {}, KF.IncludesShadersStoreWGSL = {}
  },
  43335: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF,
      h: () => VF,
      k: () => YF,
      l: () => QF,
      n: () => zF,
      r: () => SF,
      v: () => GF,
      x: () => oF,
      A: () => rF,
      E: () => bF,
      G: () => iF
    });
    class KF {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(FF) {
        FF && this.program && FF(this.program)
      }
      setEngine(FF) {
        this.engine = FF
      }
      _fillEffectInformation(FF, cF, IF, KF, sF, AF, uF, iF) {
        const bF = this.engine;
        if (bF.supportsUniformBuffers)
          for (const rF in cF) FF.bindUniformBlock(rF, cF[rF]);
        let oF;
        for (this.engine.getUniforms(this, IF).forEach(((FF, cF) => {
            KF[IF[cF]] = FF
          })), this._uniforms = KF, oF = 0; oF < sF.length; oF++) {
          null == FF.getUniform(sF[oF]) && (sF.splice(oF, 1), oF--)
        }
        sF.forEach(((FF, cF) => {
          AF[FF] = cF
        }));
        for (const rF of bF.getAttributes(this, uF)) iF.push(rF)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(FF, cF) {
        const IF = this._valueCache[FF],
          KF = cF.updateFlag;
        if (void 0 !== IF && IF === KF) return !1;
        const sF = cF.fuF();
        let AF = this._matrixValueCache[FF];
        if (void 0 !== IF && null !== IF && void 0 !== AF) {
          let cF = !0;
          for (let FF = 15; FF >= 0; FF--)
            if (AF[FF] !== sF[FF]) {
              cF = !1;
              break
            } if (cF) return this._valueCache[FF] = KF, !1
        }
        return void 0 === AF && (AF = this._matrixValueCache[FF] = new Float32Array(16)), AF.set(sF), this._valueCache[FF] = KF, !0
      }
      _cacheFloat2(FF, cF, IF) {
        let KF = this._valueCache[FF];
        if (!KF || 2 !== KF.length) return KF = [cF, IF], this._valueCache[FF] = KF, !0;
        let sF = !1;
        return KF[0] !== cF && (KF[0] = cF, sF = !0), KF[1] !== IF && (KF[1] = IF, sF = !0), sF
      }
      _cacheFloat3(FF, cF, IF, KF) {
        let sF = this._valueCache[FF];
        if (!sF || 3 !== sF.length) return sF = [cF, IF, KF], this._valueCache[FF] = sF, !0;
        let AF = !1;
        return sF[0] !== cF && (sF[0] = cF, AF = !0), sF[1] !== IF && (sF[1] = IF, AF = !0), sF[2] !== KF && (sF[2] = KF, AF = !0), AF
      }
      _cacheFloat4(FF, cF, IF, KF, sF) {
        let AF = this._valueCache[FF];
        if (!AF || 4 !== AF.length) return AF = [cF, IF, KF, sF], this._valueCache[FF] = AF, !0;
        let uF = !1;
        return AF[0] !== cF && (AF[0] = cF, uF = !0), AF[1] !== IF && (AF[1] = IF, uF = !0), AF[2] !== KF && (AF[2] = KF, uF = !0), AF[3] !== sF && (AF[3] = sF, uF = !0), uF
      }
      setInt(FF, cF) {
        const IF = this._valueCache[FF];
        void 0 !== IF && IF === cF || this.engine.setInt(this._uniforms[FF], cF) && (this._valueCache[FF] = cF)
      }
      setInt2(FF, cF, IF) {
        this._cacheFloat2(FF, cF, IF) && (this.engine.setInt2(this._uniforms[FF], cF, IF) || (this._valueCache[FF] = null))
      }
      setInt3(FF, cF, IF, KF) {
        this._cacheFloat3(FF, cF, IF, KF) && (this.engine.setInt3(this._uniforms[FF], cF, IF, KF) || (this._valueCache[FF] = null))
      }
      setInt4(FF, cF, IF, KF, sF) {
        this._cacheFloat4(FF, cF, IF, KF, sF) && (this.engine.setInt4(this._uniforms[FF], cF, IF, KF, sF) || (this._valueCache[FF] = null))
      }
      setIntArray(FF, cF) {
        this._valueCache[FF] = null, this.engine.setIntArray(this._uniforms[FF], cF)
      }
      setIntArray2(FF, cF) {
        this._valueCache[FF] = null, this.engine.setIntArray2(this._uniforms[FF], cF)
      }
      setIntArray3(FF, cF) {
        this._valueCache[FF] = null, this.engine.setIntArray3(this._uniforms[FF], cF)
      }
      setIntArray4(FF, cF) {
        this._valueCache[FF] = null, this.engine.setIntArray4(this._uniforms[FF], cF)
      }
      setUInt(FF, cF) {
        const IF = this._valueCache[FF];
        void 0 !== IF && IF === cF || this.engine.setUInt(this._uniforms[FF], cF) && (this._valueCache[FF] = cF)
      }
      setUInt2(FF, cF, IF) {
        this._cacheFloat2(FF, cF, IF) && (this.engine.setUInt2(this._uniforms[FF], cF, IF) || (this._valueCache[FF] = null))
      }
      setUInt3(FF, cF, IF, KF) {
        this._cacheFloat3(FF, cF, IF, KF) && (this.engine.setUInt3(this._uniforms[FF], cF, IF, KF) || (this._valueCache[FF] = null))
      }
      setUInt4(FF, cF, IF, KF, sF) {
        this._cacheFloat4(FF, cF, IF, KF, sF) && (this.engine.setUInt4(this._uniforms[FF], cF, IF, KF, sF) || (this._valueCache[FF] = null))
      }
      setUIntArray(FF, cF) {
        this._valueCache[FF] = null, this.engine.setUIntArray(this._uniforms[FF], cF)
      }
      setUIntArray2(FF, cF) {
        this._valueCache[FF] = null, this.engine.setUIntArray2(this._uniforms[FF], cF)
      }
      setUIntArray3(FF, cF) {
        this._valueCache[FF] = null, this.engine.setUIntArray3(this._uniforms[FF], cF)
      }
      setUIntArray4(FF, cF) {
        this._valueCache[FF] = null, this.engine.setUIntArray4(this._uniforms[FF], cF)
      }
      setArray(FF, cF) {
        this._valueCache[FF] = null, this.engine.setArray(this._uniforms[FF], cF)
      }
      setArray2(FF, cF) {
        this._valueCache[FF] = null, this.engine.setArray2(this._uniforms[FF], cF)
      }
      setArray3(FF, cF) {
        this._valueCache[FF] = null, this.engine.setArray3(this._uniforms[FF], cF)
      }
      setArray4(FF, cF) {
        this._valueCache[FF] = null, this.engine.setArray4(this._uniforms[FF], cF)
      }
      setMatrices(FF, cF) {
        cF && (this._valueCache[FF] = null, this.engine.setMatrices(this._uniforms[FF], cF))
      }
      setMatrix(FF, cF) {
        this._cacheMatrix(FF, cF) && (this.engine.setMatrices(this._uniforms[FF], cF.fuF()) || (this._valueCache[FF] = null))
      }
      setMatrix3x3(FF, cF) {
        this._valueCache[FF] = null, this.engine.setMatrix3x3(this._uniforms[FF], cF)
      }
      setMatrix2x2(FF, cF) {
        this._valueCache[FF] = null, this.engine.setMatrix2x2(this._uniforms[FF], cF)
      }
      setFloat(FF, cF) {
        const IF = this._valueCache[FF];
        void 0 !== IF && IF === cF || this.engine.setFloat(this._uniforms[FF], cF) && (this._valueCache[FF] = cF)
      }
      setVector2(FF, cF) {
        this._cacheFloat2(FF, cF.x, cF.y) && (this.engine.setFloat2(this._uniforms[FF], cF.x, cF.y) || (this._valueCache[FF] = null))
      }
      setFloat2(FF, cF, IF) {
        this._cacheFloat2(FF, cF, IF) && (this.engine.setFloat2(this._uniforms[FF], cF, IF) || (this._valueCache[FF] = null))
      }
      setVector3(FF, cF) {
        this._cacheFloat3(FF, cF.x, cF.y, cF.z) && (this.engine.setFloat3(this._uniforms[FF], cF.x, cF.y, cF.z) || (this._valueCache[FF] = null))
      }
      setFloat3(FF, cF, IF, KF) {
        this._cacheFloat3(FF, cF, IF, KF) && (this.engine.setFloat3(this._uniforms[FF], cF, IF, KF) || (this._valueCache[FF] = null))
      }
      setVector4(FF, cF) {
        this._cacheFloat4(FF, cF.x, cF.y, cF.z, cF.w) && (this.engine.setFloat4(this._uniforms[FF], cF.x, cF.y, cF.z, cF.w) || (this._valueCache[FF] = null))
      }
      setQuaternion(FF, cF) {
        this._cacheFloat4(FF, cF.x, cF.y, cF.z, cF.w) && (this.engine.setFloat4(this._uniforms[FF], cF.x, cF.y, cF.z, cF.w) || (this._valueCache[FF] = null))
      }
      setFloat4(FF, cF, IF, KF, sF) {
        this._cacheFloat4(FF, cF, IF, KF, sF) && (this.engine.setFloat4(this._uniforms[FF], cF, IF, KF, sF) || (this._valueCache[FF] = null))
      }
      setColor3(FF, cF) {
        this._cacheFloat3(FF, cF.r, cF.g, cF.b) && (this.engine.setFloat3(this._uniforms[FF], cF.r, cF.g, cF.b) || (this._valueCache[FF] = null))
      }
      setColor4(FF, cF, IF) {
        this._cacheFloat4(FF, cF.r, cF.g, cF.b, IF) && (this.engine.setFloat4(this._uniforms[FF], cF.r, cF.g, cF.b, IF) || (this._valueCache[FF] = null))
      }
      setDirectColor4(FF, cF) {
        this._cacheFloat4(FF, cF.r, cF.g, cF.b, cF.a) && (this.engine.setFloat4(this._uniforms[FF], cF.r, cF.g, cF.b, cF.a) || (this._valueCache[FF] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var sF = IF(43343);
    const AF = new WeakMap,
      uF = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function iF(FF) {
      let cF = AF.get(FF);
      if (!cF) {
        if (!FF) return uF;
        cF = {
          _webGLVersion: FF.TEXTURE_BINDING_3D ? 2 : 1,
          _context: FF,
          parallelShaderCompile: FF.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, AF.set(FF, cF)
      }
      return cF
    }

    function bF(FF) {
      AF.delete(FF)
    }

    function oF(FF, cF, IF, KF, sF, AF) {
      const uF = iF(KF);
      AF || (AF = uF._createShaderProgramInjection ?? kF);
      return AF(FF, JF(cF, "vertex", KF, uF._contextWasLost), JF(IF, "fragment", KF, uF._contextWasLost), KF, sF, uF.validateShaderPrograms)
    }

    function rF(FF, cF, IF, KF, sF) {
      let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        uF = arguments.length > 6 ? arguments[6] : void 0;
      const bF = iF(sF);
      uF || (uF = bF._createShaderProgramInjection ?? kF);
      const oF = bF._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return uF(FF, BF(cF, "vertex", KF, oF, sF, bF._contextWasLost), BF(IF, "fragment", KF, oF, sF, bF._contextWasLost), sF, AF, bF.validateShaderPrograms)
    }

    function GF(FF, cF) {
      const IF = new KF,
        sF = iF(FF);
      return sF.parallelShaderCompile && !sF.disableParallelShaderCompile && (IF.isParallelCompiled = !0), IF.context = sF._context, IF
    }

    function kF(FF, cF, IF, KF) {
      let sF = arguments.length > 5 ? arguments[5] : void 0;
      const AF = KF.createProgram();
      if (FF.program = AF, !AF) throw new Error("Unable to create program");
      return KF.attachShader(AF, cF), KF.attachShader(AF, IF), KF.linkProgram(AF), FF.context = KF, FF.vertexShader = cF, FF.fragmentShader = IF, FF.isParallelCompiled || YF(FF, KF, sF), AF
    }

    function QF(FF, cF, IF) {
      const KF = FF;
      if (KF._isDisposed) return !1;
      const sF = iF(cF);
      return !!(sF && sF.parallelShaderCompile && sF.parallelShaderCompile.COMPLETION_STATUS_KHR && KF.program && cF.getProgramParameter(KF.program, sF.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (YF(KF, cF, IF), !0)
    }

    function YF(FF, cF, IF) {
      const KF = FF.context,
        sF = FF.vertexShader,
        AF = FF.fragmentShader,
        uF = FF.program;
      if (!KF.getProgramParameter(uF, KF.LINK_STATUS)) {
        if (!cF.getShaderParameter(sF, cF.COMPILE_STATUS)) {
          const IF = cF.getShaderInfoLog(sF);
          if (IF) throw FF.vertexCompilationError = IF, new Error("VERTEX SHADER " + IF)
        }
        if (!cF.getShaderParameter(AF, cF.COMPILE_STATUS)) {
          const IF = cF.getShaderInfoLog(AF);
          if (IF) throw FF.fragmentCompilationError = IF, new Error("FRAGMENT SHADER " + IF)
        }
        const IF = KF.getProgramInfoLog(uF);
        if (IF) throw FF.programLinkError = IF, new Error(IF)
      }
      if (IF) {
        KF.validateProgram(uF);
        if (!KF.getProgramParameter(uF, KF.VALIDATE_STATUS)) {
          const cF = KF.getProgramInfoLog(uF);
          if (cF) throw FF.programValidationError = cF, new Error(cF)
        }
      }
      KF.deleteShader(sF), KF.deleteShader(AF), FF.vertexShader = void 0, FF.fragmentShader = void 0, FF.onCompiled && (FF.onCompiled(), FF.onCompiled = void 0)
    }

    function zF(FF, cF, IF, KF, sF, AF, uF, bF, GF) {
      let kF = arguments.length > 10 ? arguments[10] : void 0,
        QF = arguments.length > 11 ? arguments[11] : void 0,
        YF = arguments.length > 12 ? arguments[12] : void 0;
      const zF = iF(FF.context);
      QF || (QF = zF.createRawShaderProgramInjection ?? oF), YF || (YF = zF.createShaderProgramInjection ?? rF);
      const BF = FF;
      BF.program = KF ? QF(BF, cF, IF, BF.context, GF) : YF(BF, cF, IF, bF, BF.context, GF), BF.program.__SPECTOR_rebuildProgram = uF, kF()
    }

    function BF(FF, cF, IF, KF, AF, uF) {
      return JF((0, sF.g)(FF, IF, KF), cF, AF, uF)
    }

    function JF(FF, cF, IF, KF) {
      const sF = IF.createShader("vertex" === cF ? IF.VERTEX_SHADER : IF.FRAGMENT_SHADER);
      if (!sF) {
        let FF, sF = IF.NO_ERROR;
        for (;
          (FF = IF.getError()) !== IF.NO_ERROR;) sF = FF;
        throw new Error(`Something went wrong while creating a gl ${cF} shader object. gl error=${sF}, gl isContextLost=${IF.isContextLost()}, _contextWasLost=${KF}`)
      }
      return IF.shaderSource(sF, FF), IF.compileShader(sF), sF
    }

    function SF(FF, cF) {
      cF.useProgram(FF)
    }

    function VF(FF, cF) {
      const IF = FF;
      if (!IF.isParallelCompiled) return void cF(FF);
      const KF = IF.onCompiled;
      IF.onCompiled = () => {
        KF?.(), cF(FF)
      }
    }
  },
  43307: (FF, cF, IF) => {
    IF.d(cF, {
      ThinEngine: () => RF
    });
    var KF = IF(43309),
      sF = IF(43335),
      AF = IF(43364),
      uF = IF(43382),
      iF = IF(41720),
      bF = IF(43328);
    class oF {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(FF, cF, IF, KF, sF) {
        if (sF.drawBuffersExtensionDisabled) {
          const cF = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          FF = FF.replace(cF, "")
        }
        return FF
      }
    }
    const rF = /(flat\s)?\s*varying\s*.*/;
    class GF {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(FF) {
        return FF.replace("attribute", "in")
      }
      varyingCheck(FF, cF) {
        return rF.test(FF)
      }
      varyingProcessor(FF, cF) {
        return FF.replace("varying", cF ? "in" : "out")
      }
      postProcessor(FF, cF, IF) {
        const KF = -1 !== FF.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (FF = (FF = FF.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), IF) {
          const IF = -1 !== FF.search(/layout *\(location *= *0\) *out/g),
            sF = -1 !== cF.indexOf("#define DUAL_SOURCE_BLENDING"),
            AF = sF ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          sF && (FF = "#extension GL_EXT_blend_func_extended : require\n" + FF), FF = (FF = (FF = (FF = (FF = (FF = (FF = FF.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (KF || IF ? "" : AF) + "void main(")
        } else {
          cF.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (FF = "invariant gl_Position;\n" + FF);
          if (-1 !== cF.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + FF
        }
        return FF
      }
    }
    var kF = IF(43384),
      QF = IF(43402),
      YF = IF(43408),
      zF = IF(43296),
      BF = IF(43343),
      JF = IF(43321),
      SF = IF(43410),
      VF = IF(43378);
    class tF {}
    class RF extends AF.e {
      get name() {
        return this._name
      }
      set name(FF) {
        this._name = FF
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return KF.d.ShadersRepository
      }
      static set ShadersRepository(FF) {
        KF.d.ShadersRepository = FF
      }
      get supportsUniformBuffers() {
        return this.Lz > 1 && !this.disableUniformBuffers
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
      constructor(FF, cF, IF, KF) {
        if (IF = IF || {}, super(cF ?? IF.antialias, IF, KF), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !FF) return;
        let AF;
        if (FF.getContext) {
          if (AF = FF, void 0 === IF.preserveDrawingBuffer && (IF.preserveDrawingBuffer = !1), void 0 === IF.xrCompatible && (IF.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const FF = navigator.userAgent;
            for (const cF of RF.ExceptionList) {
              const KF = cF.key,
                sF = cF.targets;
              if (new RegExp(KF).test(FF)) {
                if (cF.capture && cF.captureConstraint) {
                  const IF = cF.capture,
                    KF = cF.captureConstraint,
                    sF = new RegExp(IF).exec(FF);
                  if (sF && sF.length > 0) {
                    if (parseInt(sF[sF.length - 1]) >= KF) continue
                  }
                }
                for (const FF of sF) switch (FF) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    IF.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, sF.E)(this._gl)
            } : (this._onContextLost = FF => {
              FF.preventDefault(), this._contextWasLost = !0, (0, sF.E)(this._gl), iF.e.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, AF.addEventListener("webglcontextrestored", this._onContextRestored, !1), IF.powerPreference = IF.powerPreference || "high-performance"), AF.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (IF.xrCompatible = !1), !IF.disableWebGL2Support) try {
            this._gl = AF.getContext("webgl2", IF) || AF.getContext("experimental-webgl2", IF), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (rF) {}
          if (!this._gl) {
            if (!AF) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = AF.getContext("webgl", IF) || AF.getContext("experimental-webgl", IF)
            } catch (rF) {
              throw new Error("WebGL not supported", {
                cause: rF
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = FF, AF = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const cF = this._gl.getContextAttributes();
          cF && (IF.stencil = cF.stencil)
        }
        this._sharedInit(AF), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== IF.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = IF.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let sF = 0; sF < this._caps.maxVertexAttribs; sF++) this._currentBufferPointers[sF] = new tF;
        this._shaderProcessor = this.Lz > 1 ? new GF : new oF;
        const uF = `Babylon.js v${RF.Version}`;
        iF.e.Log(uF + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", uF);
        const bF = (0, sF.G)(this._gl);
        bF.validateShaderPrograms = this.validateShaderPrograms, bF.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(FF) {
        return null
      }
      areAllEffectsReady() {
        for (const FF in this._compiledEffects) {
          if (!this._compiledEffects[FF].isReady()) return !1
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
        const FF = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != FF && (this._glRenderer = this._gl.getParameter(FF.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(FF.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const cF = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!cF, this._alphaState = new VF.d(this._caps.blendParametersPerTarget), cF && (this._gl.blendEquationSeparateIndexed = cF.blendEquationSeparateiOES.bind(cF), this._gl.blendEquationIndexed = cF.blendEquationiOES.bind(cF), this._gl.blendFuncSeparateIndexed = cF.blendFuncSeparateiOES.bind(cF), this._gl.blendFuncIndexed = cF.blendFunciOES.bind(cF), this._gl.colorMaskIndexed = cF.colorMaskiOES.bind(cF), this._gl.disableIndexed = cF.disableiOES.bind(cF), this._gl.enableIndexed = cF.enableiOES.bind(cF)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const FF = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== FF) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = FF.drawBuffersWEBGL.bind(FF), this._caps.maxDrawBuffers = this._gl.getParameter(FF.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let cF = 0; cF < 16; cF++) this._gl["COLOR_ATTACHMENT" + cF + "_WEBGL"] = FF["COLOR_ATTACHMENT" + cF + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const FF = this._gl.getExtension("WEBGL_depth_texture");
          null != FF && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = FF.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const FF = this._gl.getExtension("OES_vertex_array_object");
          null != FF && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = FF.createVertexArrayOES.bind(FF), this._gl.bindVertexArray = FF.bindVertexArrayOES.bind(FF), this._gl.deleteVertexArray = FF.deleteVertexArrayOES.bind(FF))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const FF = this._gl.getExtension("ANGLE_instanced_arrays");
          null != FF ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = FF.drawArraysInstancedANGLE.bind(FF), this._gl.drawElementsInstanced = FF.drawElementsInstancedANGLE.bind(FF), this._gl.vertexAttribDivisor = FF.vertexAttribDivisorANGLE.bind(FF)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const FF = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            cF = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (FF && cF && (this._caps.highPrecisionShaderSupported = 0 !== FF.precision && 0 !== cF.precision, this._caps.shaderFloatPrecision = Math.min(FF.precision, cF.precision)), !this._shouldUseHighPrecisionShader) {
            const FF = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              cF = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            FF && cF && (this._caps.shaderFloatPrecision = Math.min(FF.precision, cF.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const FF = this._gl.getExtension("EXT_blend_minmax");
          null != FF && (this._caps.blendMinMax = !0, this._gl.MAX = FF.MAX_EXT, this._gl.MIN = FF.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const FF = this._gl.getExtension("EXT_sRGB");
            null != FF && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: FF.SRGB_EXT,
              SRGB8: FF.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: FF.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const FF = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== FF && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && FF)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let IF = 0; IF < this._maxSimultaneousTextures; IF++) this._nextFreeTextureSlots.push(IF);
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
      get Lz() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const FF = this._workingCanvas.getContext("2d");
        FF && (this._workingContext = FF)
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
        const FF = this.getGlInfo();
        return FF && FF.renderer ? FF.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const AF = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = AF;
        let uF = 0;
        if (cF && FF) {
          let cF = !0;
          if (this._currentRenderTarget) {
            const IF = this._currentRenderTarget.texture?.format;
            if (void 0 !== IF && (0, SF.i)(IF)) {
              const IF = this._currentRenderTarget.texture?.type;
              void 0 !== IF && (0, SF.j)(IF) ? (RF._TempClearColorUint32[0] = 255 * FF.r, RF._TempClearColorUint32[1] = 255 * FF.g, RF._TempClearColorUint32[2] = 255 * FF.b, RF._TempClearColorUint32[3] = 255 * FF.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, RF._TempClearColorUint32), cF = !1) : (RF._TempClearColorInt32[0] = 255 * FF.r, RF._TempClearColorInt32[1] = 255 * FF.g, RF._TempClearColorInt32[2] = 255 * FF.b, RF._TempClearColorInt32[3] = 255 * FF.a, this._gl.clearBufferiv(this._gl.COLOR, 0, RF._TempClearColorInt32), cF = !1)
            }
          }
          cF && (this._gl.clearColor(FF.r, FF.g, FF.b, void 0 !== FF.a ? FF.a : 1), uF |= this._gl.COLOR_BUFFER_BIT)
        }
        IF && (this.RuF ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), uF |= this._gl.DEPTH_BUFFER_BIT), KF && (this._gl.clearStencil(sF), uF |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(uF)
      }
      _clearColorAttachment(FF, cF, IF, KF) {
        if ((0, SF.i)(IF)) {
          const IF = (0, SF.j)(KF),
            sF = IF ? RF._TempClearColorUint32 : RF._TempClearColorInt32;
          return sF[0] = cF.r, sF[1] = cF.g, sF[2] = cF.b, sF[3] = cF.a, void(IF ? this._gl.clearBufferuiv(this._gl.COLOR, FF, sF) : this._gl.clearBufferiv(this._gl.COLOR, FF, sF))
        }
        RF._TempClearColorFloat32[0] = cF.r, RF._TempClearColorFloat32[1] = cF.g, RF._TempClearColorFloat32[2] = cF.b, RF._TempClearColorFloat32[3] = cF.a, this._gl.clearBufferfv(this._gl.COLOR, FF, RF._TempClearColorFloat32)
      }
      _viewport(FF, cF, IF, KF) {
        FF === this._viewportCached.x && cF === this._viewportCached.y && IF === this._viewportCached.z && KF === this._viewportCached.w || (this._viewportCached.x = FF, this._viewportCached.y = cF, this._viewportCached.z = IF, this._viewportCached.w = KF, this._gl.viewport(FF, cF, IF, KF))
      }
      lG() {
        super.lG(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = arguments.length > 3 ? arguments[3] : void 0,
          sF = arguments.length > 4 ? arguments[4] : void 0,
          AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const bF = FF;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = FF, this._integerMRTAttachmentsMask = !FF.isMulti && FF.texture && (0, SF.i)(FF.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(bF._framebuffer);
        const oF = this._gl;
        FF.isMulti || (FF.is2DArray || FF.is3D ? (oF.framebufferTextureLayer(oF.FRAMEBUFFER, oF.COLOR_ATTACHMENT0, FF.texture._hardwareTexture?.underlyingResource, AF, uF), bF._currentLOD = AF) : FF.isCube ? oF.framebufferTexture2D(oF.FRAMEBUFFER, oF.COLOR_ATTACHMENT0, oF.TEXTURE_CUBE_MAP_POSITIVE_X + cF, FF.texture._hardwareTexture?.underlyingResource, AF) : bF._currentLOD !== AF && (oF.framebufferTexture2D(oF.FRAMEBUFFER, oF.COLOR_ATTACHMENT0, oF.TEXTURE_2D, FF.texture._hardwareTexture?.underlyingResource, AF), bF._currentLOD = AF));
        const rF = FF._depthStencilTexture;
        if (rF) {
          FF.is3D && (FF.texture.width === rF.width && FF.texture.height === rF.height && FF.texture.depth === rF.depth || iF.e.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const IF = FF._depthStencilTextureWithStencil ? oF.DEPTH_STENCIL_ATTACHMENT : oF.DEPTH_ATTACHMENT;
          FF.is2DArray || FF.is3D ? oF.framebufferTextureLayer(oF.FRAMEBUFFER, IF, rF._hardwareTexture?.underlyingResource, AF, uF) : FF.isCube ? oF.framebufferTexture2D(oF.FRAMEBUFFER, IF, oF.TEXTURE_CUBE_MAP_POSITIVE_X + cF, rF._hardwareTexture?.underlyingResource, AF) : oF.framebufferTexture2D(oF.FRAMEBUFFER, IF, oF.TEXTURE_2D, rF._hardwareTexture?.underlyingResource, AF)
        }
        bF._MSAAFramebuffer && this._bindUnboundFramebuffer(bF._MSAAFramebuffer), this._cachedViewport && !sF ? this.setViewport(this._cachedViewport, IF, KF) : (IF || (IF = FF.width, AF && (IF /= Math.pow(2, AF))), KF || (KF = FF.height, AF && (KF /= Math.pow(2, AF))), this._viewport(0, 0, IF, KF)), this.wipeCaches()
      }
      setStateCullFaceType(FF, cF) {
        const IF = this.cullBackFaces ?? FF ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== IF || cF) && (this._depthCullingState.cullFace = IF)
      }
      setState(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sF = arguments.length > 4 ? arguments[4] : void 0,
          AF = arguments.length > 5 ? arguments[5] : void 0,
          uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== FF || IF) && (this._depthCullingState.cull = FF), this.setStateCullFaceType(sF, IF), this.setZOffset(cF), this.setZOffsetUnits(uF);
        const iF = KF ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== iF || IF) && (this._depthCullingState.frontFace = iF), this._stencilStateComposer.stencilMaterial = AF
      }
      _resolveAndGenerateMipMapsFramebuffer(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        FF.disableAutomaticMSAAResolve || (FF.isMulti ? this.resolveMultiFramebuffer(FF) : this.resolveFramebuffer(FF)), cF || (FF.isMulti ? this.generateMipMapsMultiFramebuffer(FF) : this.generateMipMapsFramebuffer(FF))
      }
      _bindUnboundFramebuffer(FF) {
        this._currentFramebuffer !== FF && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, FF), this._currentFramebuffer = FF)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(FF) {
        const cF = this._getTextureTarget(FF);
        this._bindTextureDirectly(cF, FF, !0), this._gl.generateMipmap(cF), this._bindTextureDirectly(cF, null)
      }
      unBindFramebuffer(FF, cF, IF) {
        const KF = FF;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(FF, cF), IF && (KF._MSAAFramebuffer && this._bindUnboundFramebuffer(KF._framebuffer), IF()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(FF) {
        FF.isMulti || !FF.texture?.generateMipMaps || FF.isCube || this.generateMipmaps(FF.texture)
      }
      resolveFramebuffer(FF) {
        const cF = FF,
          IF = this._gl;
        if (!cF._MSAAFramebuffer || cF.isMulti) return;
        let KF = cF.resolveMSAAColors ? IF.COLOR_BUFFER_BIT : 0;
        KF |= cF._generateDepthBuffer && cF.resolveMSAADepth ? IF.DEPTH_BUFFER_BIT : 0, KF |= cF._generateStencilBuffer && cF.resolveMSAAStencil ? IF.STENCIL_BUFFER_BIT : 0, IF.bindFramebuffer(IF.READ_FRAMEBUFFER, cF._MSAAFramebuffer), IF.bindFramebuffer(IF.DRAW_FRAMEBUFFER, cF._framebuffer), IF.blitFramebuffer(0, 0, FF.width, FF.height, 0, 0, FF.width, FF.height, KF, IF.NEAREST)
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
      createVertexBuffer(FF, cF, IF) {
        return this._createVertexBuffer(FF, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(FF, cF) {
        const IF = this._gl.createBuffer();
        if (!IF) throw new Error("Unable to create vertex buffer");
        const KF = new kF.e(IF);
        return this.bindArrayBuffer(KF), "number" !== typeof FF ? FF instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(FF), cF), KF.capacity = 4 * FF.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, FF, cF), KF.capacity = FF.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(FF), cF), KF.capacity = FF), this._resetVertexBufferBinding(), KF.references = 1, KF
      }
      createDynamicVertexBuffer(FF, cF) {
        return this._createVertexBuffer(FF, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(FF, cF, IF) {
        const KF = this._gl.createBuffer(),
          sF = new kF.e(KF);
        if (!KF) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(sF);
        const AF = this._normalizeIndexData(FF);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, AF, cF ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), sF.references = 1, sF.is32Bits = 4 === AF.BYTES_PER_ELEMENT, sF
      }
      _normalizeIndexData(FF) {
        if (2 === FF.BYTES_PER_ELEMENT) return FF;
        if (this._caps.uintIndices) {
          if (FF instanceof Uint32Array) return FF;
          for (let cF = 0; cF < FF.length; cF++)
            if (FF[cF] >= 65535) return new Uint32Array(FF);
          return new Uint16Array(FF)
        }
        return new Uint16Array(FF)
      }
      bindArrayBuffer(FF) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(FF, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(FF, cF, IF) {
        const KF = FF.program,
          sF = this._gl.getUniformBlockIndex(KF, cF);
        this._gl.uniformBlockBinding(KF, sF, IF)
      }
      bindIndexBuffer(FF) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(FF, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(FF, cF) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[cF] !== FF) && (this._gl.bindBuffer(cF, FF ? FF.underlyingResource : null), this._currentBoundBuffer[cF] = FF)
      }
      updateArrayBuffer(FF) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, FF)
      }
      _vertexAttribPointer(FF, cF, IF, KF, sF, AF, uF) {
        const iF = this._currentBufferPointers[cF];
        if (!iF) return;
        let bF = !1;
        iF.active ? (iF.buffer !== FF && (iF.buffer = FF, bF = !0), iF.size !== IF && (iF.size = IF, bF = !0), iF.type !== KF && (iF.type = KF, bF = !0), iF.normalized !== sF && (iF.normalized = sF, bF = !0), iF.stride !== AF && (iF.stride = AF, bF = !0), iF.offset !== uF && (iF.offset = uF, bF = !0)) : (bF = !0, iF.active = !0, iF.index = cF, iF.size = IF, iF.type = KF, iF.normalized = sF, iF.stride = AF, iF.offset = uF, iF.buffer = FF), (bF || this._vaoRecordInProgress) && (this.bindArrayBuffer(FF), KF === this._gl.UNSIGNED_INT || KF === this._gl.INT ? this._gl.vertexAttribIPointer(cF, IF, KF, AF, uF) : this._gl.vertexAttribPointer(cF, IF, KF, sF, AF, uF))
      }
      _bindIndexBufferWithCache(FF) {
        null != FF && this._cachedIndexBuffer !== FF && (this._cachedIndexBuffer = FF, this.bindIndexBuffer(FF), this._uintIndicesCurrentlySet = FF.is32Bits)
      }
      _bindVertexBuffersAttributes(FF, cF, IF) {
        const KF = cF.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let sF = 0; sF < KF.length; sF++) {
          const AF = cF.getAttributeLocation(sF);
          if (AF >= 0) {
            const cF = KF[sF];
            let uF = null;
            if (IF && (uF = IF[cF]), uF || (uF = FF[cF]), !uF) continue;
            this._gl.enableVertexAttribArray(AF), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[AF] = !0);
            const iF = uF.getBuffer();
            iF && (this._vertexAttribPointer(iF, AF, uF.getSize(), uF.type, uF.normalized, uF.byteStride, uF.byteOffset), uF.getIsInstanced() && (this._gl.vertexAttribDivisor(AF, uF.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(AF), this._currentInstanceBuffers.push(iF))))
          }
        }
      }
      recordVertexArrayObject(FF, cF, IF, KF) {
        const sF = this._gl.createVertexArray();
        if (!sF) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(sF), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(FF, IF, KF), this.bindIndexBuffer(cF), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), sF
      }
      bindVertexArrayObject(FF, cF) {
        this._cachedVertexArrayObject !== FF && (this._cachedVertexArrayObject = FF, this._gl.bindVertexArray(FF), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != cF && cF.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(FF, cF, IF, KF, sF) {
        if (this._cachedVertexBuffers !== FF || this._cachedEffectForVertexBuffers !== sF) {
          this._cachedVertexBuffers = FF, this._cachedEffectForVertexBuffers = sF;
          const cF = sF.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let AF = 0;
          for (let uF = 0; uF < cF; uF++)
            if (uF < IF.length) {
              const cF = sF.getAttributeLocation(uF);
              cF >= 0 && (this._gl.enableVertexAttribArray(cF), this._vertexAttribArraysEnabled[cF] = !0, this._vertexAttribPointer(FF, cF, IF[uF], this._gl.FLOAT, !1, KF, AF)), AF += 4 * IF[uF]
            }
        }
        this._bindIndexBufferWithCache(cF)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(FF, cF, IF, KF) {
        this._cachedVertexBuffers === FF && this._cachedEffectForVertexBuffers === IF || (this._cachedVertexBuffers = FF, this._cachedEffectForVertexBuffers = IF, this._bindVertexBuffersAttributes(FF, IF, KF)), this._bindIndexBufferWithCache(cF)
      }
      unbindInstanceAttributes() {
        let FF;
        for (let cF = 0, IF = this._currentInstanceLocations.length; cF < IF; cF++) {
          const IF = this._currentInstanceBuffers[cF];
          FF != IF && IF.references && (FF = IF, this.bindArrayBuffer(IF));
          const KF = this._currentInstanceLocations[cF];
          this._gl.vertexAttribDivisor(KF, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(FF) {
        this._gl.deleteVertexArray(FF)
      }
      _releaseBuffer(FF) {
        return FF.references--, 0 === FF.references && (this._deleteBuffer(FF), !0)
      }
      _deleteBuffer(FF) {
        this._gl.deleteBuffer(FF.underlyingResource)
      }
      updateAndBindInstancesBuffer(FF, cF, IF) {
        if (this.bindArrayBuffer(FF), cF && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, cF), void 0 !== IF[0].index) this.bindInstancesBuffer(FF, IF, !0);
        else
          for (let KF = 0; KF < 4; KF++) {
            const cF = IF[KF];
            this._vertexAttribArraysEnabled[cF] || (this._gl.enableVertexAttribArray(cF), this._vertexAttribArraysEnabled[cF] = !0), this._vertexAttribPointer(FF, cF, 4, this._gl.FLOAT, !1, 64, 16 * KF), this._gl.vertexAttribDivisor(cF, 1), this._currentInstanceLocations.push(cF), this._currentInstanceBuffers.push(FF)
          }
      }
      bindInstancesBuffer(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(FF);
        let KF = 0;
        if (IF)
          for (let sF = 0; sF < cF.length; sF++) {
            KF += 4 * cF[sF].attributeSize
          }
        for (let sF = 0; sF < cF.length; sF++) {
          const IF = cF[sF];
          void 0 === IF.index && (IF.index = this._currentEffect.getAttributeLocationByName(IF.attributeName)), IF.index < 0 || (this._vertexAttribArraysEnabled[IF.index] || (this._gl.enableVertexAttribArray(IF.index), this._vertexAttribArraysEnabled[IF.index] = !0), this._vertexAttribPointer(FF, IF.index, IF.attributeSize, IF.attributeType || this._gl.FLOAT, IF.normalized || !1, KF, IF.offset), this._gl.vertexAttribDivisor(IF.index, void 0 === IF.divisor ? 1 : IF.divisor), this._currentInstanceLocations.push(IF.index), this._currentInstanceBuffers.push(FF))
        }
      }
      disableInstanceAttributeByName(FF) {
        if (!this._currentEffect) return;
        const cF = this._currentEffect.getAttributeLocationByName(FF);
        this.disableInstanceAttribute(cF)
      }
      disableInstanceAttribute(FF) {
        let cF, IF = !1;
        for (; - 1 !== (cF = this._currentInstanceLocations.indexOf(FF));) this._currentInstanceLocations.splice(cF, 1), this._currentInstanceBuffers.splice(cF, 1), IF = !0;
        IF && (this._gl.vertexAttribDivisor(FF, 0), this.disableAttributeByIndex(FF))
      }
      disableAttributeByIndex(FF) {
        this._gl.disableVertexAttribArray(FF), this._vertexAttribArraysEnabled[FF] = !1, this._currentBufferPointers[FF].active = !1
      }
      draw(FF, cF, IF, KF) {
        this.drawElementsType(FF ? 0 : 1, cF, IF, KF)
      }
      drawPointClouds(FF, cF, IF) {
        this.drawArraysType(2, FF, cF, IF)
      }
      drawUnIndexed(FF, cF, IF, KF) {
        this.drawArraysType(FF ? 0 : 1, cF, IF, KF)
      }
      drawElementsType(FF, cF, IF, KF) {
        this.applyStates(), this._reportDrawCall();
        const sF = this._drawMode(FF),
          AF = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          uF = this._uintIndicesCurrentlySet ? 4 : 2;
        KF ? this._gl.drawElementsInstanced(sF, IF, AF, cF * uF, KF) : this._gl.drawElements(sF, IF, AF, cF * uF)
      }
      drawArraysType(FF, cF, IF, KF) {
        this.applyStates(), this._reportDrawCall();
        const sF = this._drawMode(FF);
        KF ? this._gl.drawArraysInstanced(sF, cF, IF, KF) : this._gl.drawArrays(sF, cF, IF)
      }
      _drawMode(FF) {
        switch (FF) {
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
      _releaseEffect(FF) {
        this._compiledEffects[FF._key] && delete this._compiledEffects[FF._key];
        const cF = FF.getPipelineContext();
        cF && this._deletePipelineContext(cF)
      }
      _deletePipelineContext(FF) {
        const cF = FF;
        cF && cF.program && (cF.program.__SPECTOR_rebuildProgram = null, (0, JF.i)(cF), this._gl && (this._currentProgram === cF.program && this._setProgram(null), this._gl.deleteProgram(cF.program)))
      }
      _getGlobalDefines(FF) {
        return (0, BF.i)(FF, this.isNDCHalfZRange, this.RuF, this.useExactSrgbConversions)
      }
      createEffect(FF, cF, IF, AF, uF, iF, bF, oF, rF) {
        let GF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          kF = arguments.length > 10 ? arguments[10] : void 0;
        const QF = "string" === typeof FF ? FF : FF.vertexToken || FF.vertexSource || FF.vertexElement || FF.vertex,
          YF = "string" === typeof FF ? FF : FF.fragmentToken || FF.fragmentSource || FF.fragmentElement || FF.fragment,
          zF = this._getGlobalDefines(),
          BF = void 0 !== cF.attributes;
        let JF = uF ?? cF.defines ?? "";
        zF && (JF += zF);
        const SF = QF + "+" + YF + "@" + JF;
        if (this._compiledEffects[SF]) {
          const FF = this._compiledEffects[SF];
          return bF && FF.isReady() && bF(FF), FF._refCount++, FF
        }
        this._gl && (0, sF.G)(this._gl);
        const VF = new KF.d(FF, cF, BF ? this : IF, AF, this, uF, iF, bF, oF, rF, SF, cF.shaderLanguage ?? GF, cF.extraInitializationsAsync ?? kF);
        return this._compiledEffects[SF] = VF, VF
      }
      _getShaderSource(FF) {
        return this._gl.getShaderSource(FF)
      }
      createRawShaderProgram(FF, cF, IF, KF) {
        let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const uF = (0, sF.G)(this._gl);
        return uF._contextWasLost = this._contextWasLost, uF.validateShaderPrograms = this.validateShaderPrograms, (0, sF.x)(FF, cF, IF, KF || this._gl, AF)
      }
      createShaderProgram(FF, cF, IF, KF, AF) {
        let uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const iF = (0, sF.G)(this._gl);
        return iF._contextWasLost = this._contextWasLost, iF.validateShaderPrograms = this.validateShaderPrograms, (0, sF.A)(FF, cF, IF, KF, AF || this._gl, uF)
      }
      inlineShaderCode(FF) {
        return FF
      }
      createPipelineContext(FF) {
        if (this._gl) {
          (0, sF.G)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const cF = (0, sF.v)(this._gl, FF);
        return cF.engine = this, cF
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(FF) {
        return (0, sF.k)(FF, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(FF, cF, IF, KF, AF, uF, iF, bF, oF, rF, GF) {
        const kF = (0, sF.G)(this._gl);
        return kF._contextWasLost = this._contextWasLost, kF.validateShaderPrograms = this.validateShaderPrograms, kF._createShaderProgramInjection = this._createShaderProgram.bind(this), kF.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), kF.createShaderProgramInjection = this.createShaderProgram.bind(this), kF.loadFileInjection = this._loadFile.bind(this), (0, sF.n)(FF, cF, IF, KF, AF, uF, iF, bF, oF, rF, GF)
      }
      _createShaderProgram(FF, cF, IF, KF) {
        let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, sF.e)(FF, cF, IF, KF, AF)
      }
      _isRenderingStateCompiled(FF) {
        return !this._isDisposed && (0, sF.l)(FF, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(FF, cF) {
        (0, sF.h)(FF, cF)
      }
      getUniforms(FF, cF) {
        const IF = new Array,
          KF = FF;
        for (let sF = 0; sF < cF.length; sF++) IF.push(this._gl.getUniformLocation(KF.program, cF[sF]));
        return IF
      }
      getAttributes(FF, cF) {
        const IF = [],
          KF = FF;
        for (let AF = 0; AF < cF.length; AF++) try {
          IF.push(this._gl.getAttribLocation(KF.program, cF[AF]))
        } catch (sF) {
          IF.push(-1)
        }
        return IF
      }
      enableEffect(FF) {
        (FF = null !== FF && (0, uF.d)(FF) ? FF.effect : FF) && FF !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(FF), this._currentEffect = FF, FF.onBind && FF.onBind(FF), FF._onBindObservable && FF._onBindObservable.notifyObservers(FF))
      }
      setInt(FF, cF) {
        return !!FF && (this._gl.uniform1i(FF, cF), !0)
      }
      setInt2(FF, cF, IF) {
        return !!FF && (this._gl.uniform2i(FF, cF, IF), !0)
      }
      setInt3(FF, cF, IF, KF) {
        return !!FF && (this._gl.uniform3i(FF, cF, IF, KF), !0)
      }
      setInt4(FF, cF, IF, KF, sF) {
        return !!FF && (this._gl.uniform4i(FF, cF, IF, KF, sF), !0)
      }
      setIntArray(FF, cF) {
        return !!FF && (this._gl.uniform1iv(FF, cF), !0)
      }
      setIntArray2(FF, cF) {
        return !(!FF || cF.length % 2 !== 0) && (this._gl.uniform2iv(FF, cF), !0)
      }
      setIntArray3(FF, cF) {
        return !(!FF || cF.length % 3 !== 0) && (this._gl.uniform3iv(FF, cF), !0)
      }
      setIntArray4(FF, cF) {
        return !(!FF || cF.length % 4 !== 0) && (this._gl.uniform4iv(FF, cF), !0)
      }
      setUInt(FF, cF) {
        return !!FF && (this._gl.uniform1ui(FF, cF), !0)
      }
      setUInt2(FF, cF, IF) {
        return !!FF && (this._gl.uniform2ui(FF, cF, IF), !0)
      }
      setUInt3(FF, cF, IF, KF) {
        return !!FF && (this._gl.uniform3ui(FF, cF, IF, KF), !0)
      }
      setUInt4(FF, cF, IF, KF, sF) {
        return !!FF && (this._gl.uniform4ui(FF, cF, IF, KF, sF), !0)
      }
      setUIntArray(FF, cF) {
        return !!FF && (this._gl.uniform1uiv(FF, cF), !0)
      }
      setUIntArray2(FF, cF) {
        return !(!FF || cF.length % 2 !== 0) && (this._gl.uniform2uiv(FF, cF), !0)
      }
      setUIntArray3(FF, cF) {
        return !(!FF || cF.length % 3 !== 0) && (this._gl.uniform3uiv(FF, cF), !0)
      }
      setUIntArray4(FF, cF) {
        return !(!FF || cF.length % 4 !== 0) && (this._gl.uniform4uiv(FF, cF), !0)
      }
      setArray(FF, cF) {
        return !!FF && (!(cF.length < 1) && (this._gl.uniform1fv(FF, cF), !0))
      }
      setArray2(FF, cF) {
        return !(!FF || cF.length % 2 !== 0) && (this._gl.uniform2fv(FF, cF), !0)
      }
      setArray3(FF, cF) {
        return !(!FF || cF.length % 3 !== 0) && (this._gl.uniform3fv(FF, cF), !0)
      }
      setArray4(FF, cF) {
        return !(!FF || cF.length % 4 !== 0) && (this._gl.uniform4fv(FF, cF), !0)
      }
      setMatrices(FF, cF) {
        return !!FF && (this._gl.uniformMatrix4fv(FF, !1, cF), !0)
      }
      setMatrix3x3(FF, cF) {
        return !!FF && (this._gl.uniformMatrix3fv(FF, !1, cF), !0)
      }
      setMatrix2x2(FF, cF) {
        return !!FF && (this._gl.uniformMatrix2fv(FF, !1, cF), !0)
      }
      setFloat(FF, cF) {
        return !!FF && (this._gl.uniform1f(FF, cF), !0)
      }
      setFloat2(FF, cF, IF) {
        return !!FF && (this._gl.uniform2f(FF, cF, IF), !0)
      }
      setFloat3(FF, cF, IF, KF) {
        return !!FF && (this._gl.uniform3f(FF, cF, IF, KF), !0)
      }
      setFloat4(FF, cF, IF, KF, sF) {
        return !!FF && (this._gl.uniform4f(FF, cF, IF, KF, sF), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const FF = this._colorWrite;
          this._gl.colorMask(FF, FF, FF, FF)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(FF) {
        this.preventCacheWipeBetweenFrames && !FF || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), FF && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(FF, cF) {
        const IF = this._gl;
        let KF = IF.NEAREST,
          sF = IF.NEAREST,
          AF = !1;
        switch (FF) {
          case 11:
            KF = IF.LINEAR, sF = cF ? IF.LINEAR_MIPMAP_NEAREST : IF.LINEAR;
            break;
          case 3:
            KF = IF.LINEAR, AF = !0, sF = cF ? IF.LINEAR_MIPMAP_LINEAR : IF.LINEAR;
            break;
          case 8:
            AF = !0, KF = IF.NEAREST, sF = cF ? IF.NEAREST_MIPMAP_LINEAR : IF.NEAREST;
            break;
          case 4:
            KF = IF.NEAREST, sF = cF ? IF.NEAREST_MIPMAP_NEAREST : IF.NEAREST;
            break;
          case 5:
            KF = IF.NEAREST, sF = cF ? IF.LINEAR_MIPMAP_NEAREST : IF.LINEAR;
            break;
          case 6:
            AF = !0, KF = IF.NEAREST, sF = cF ? IF.LINEAR_MIPMAP_LINEAR : IF.LINEAR;
            break;
          case 7:
            KF = IF.NEAREST, sF = IF.LINEAR;
            break;
          case 1:
            KF = IF.NEAREST, sF = IF.NEAREST;
            break;
          case 9:
            KF = IF.LINEAR, sF = cF ? IF.NEAREST_MIPMAP_NEAREST : IF.NEAREST;
            break;
          case 10:
            AF = !0, KF = IF.LINEAR, sF = cF ? IF.NEAREST_MIPMAP_LINEAR : IF.NEAREST;
            break;
          case 2:
            KF = IF.LINEAR, sF = IF.LINEAR;
            break;
          case 12:
            KF = IF.LINEAR, sF = IF.NEAREST
        }
        return {
          min: sF,
          mag: KF,
          hasMipMaps: AF
        }
      }
      _createTexture() {
        const FF = this._gl.createTexture();
        if (!FF) throw new Error("Unable to create texture");
        return FF
      }
      _createHardwareTexture() {
        return new YF.b(this._createTexture(), this._gl)
      }
      _createInternalTexture(FF, cF) {
        let IF, KF, sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          AF = !1,
          uF = 0,
          bF = 3,
          oF = 5,
          rF = !1,
          GF = 1,
          kF = !1,
          QF = 0,
          YF = !1;
        void 0 !== cF && "object" === typeof cF ? (IF = !!cF.generateMipMaps, AF = !!cF.createMipMaps, uF = void 0 === cF.type ? 0 : cF.type, bF = void 0 === cF.samplingMode ? 3 : cF.samplingMode, oF = void 0 === cF.format ? 5 : cF.format, rF = void 0 !== cF.useSRGBBuffer && cF.useSRGBBuffer, GF = cF.samples ?? 1, KF = cF.label, kF = !!cF.createMSAATexture, QF = cF.comparisonFunction || 0, YF = !!cF.isCube) : IF = !!cF, rF && (rF = this._caps.supportSRGBBuffers && (this.Lz > 1 || this.isWebGPU)), (1 !== uF || this._caps.textureFloatLinearFiltering) && (2 !== uF || this._caps.textureHalfFloatLinearFiltering) || (bF = 1), 1 !== uF || this._caps.textureFloat || (uF = 0, iF.e.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const BF = (0, SF.f)(oF),
          JF = (0, SF.b)(oF),
          VF = this._gl,
          tF = new zF.e(this, sF),
          RF = FF.width || FF,
          pF = FF.height || FF,
          fF = FF.depth || 0,
          MF = FF.layers || 0,
          eF = this._getSamplingParameters(bF, (IF || AF) && !BF),
          DF = 0 !== MF ? VF.TEXTURE_2D_ARRAY : 0 !== fF ? VF.TEXTURE_3D : YF ? VF.TEXTURE_CUBE_MAP : VF.TEXTURE_2D,
          LF = BF ? this._getInternalFormatFromDepthTextureFormat(oF, !0, JF) : this._getRGBABufferInternalSizedFormat(uF, oF, rF),
          CF = BF ? JF ? VF.DEPTH_STENCIL : VF.DEPTH_COMPONENT : this._getInternalFormat(oF),
          xF = BF ? this._getWebGLTextureTypeFromDepthTextureFormat(oF) : this._getWebGLTextureType(uF);
        if (this._bindTextureDirectly(DF, tF), 0 !== MF) tF.is2DArray = !0, VF.texImage3D(DF, 0, LF, RF, pF, MF, 0, CF, xF, null);
        else if (0 !== fF) tF.is3D = !0, VF.texImage3D(DF, 0, LF, RF, pF, fF, 0, CF, xF, null);
        else if (YF) {
          tF.isCube = !0;
          for (let FF = 0; FF < 6; FF++) VF.texImage2D(VF.TEXTURE_CUBE_MAP_POSITIVE_X + FF, 0, LF, RF, pF, 0, CF, xF, null)
        } else VF.texImage2D(DF, 0, LF, RF, pF, 0, CF, xF, null);
        if (VF.texParameteri(DF, VF.TEXTURE_MAG_FILTER, eF.mag), VF.texParameteri(DF, VF.TEXTURE_MIN_FILTER, eF.min), VF.texParameteri(DF, VF.TEXTURE_WRAP_S, VF.CLAMP_TO_EDGE), VF.texParameteri(DF, VF.TEXTURE_WRAP_T, VF.CLAMP_TO_EDGE), BF && this.Lz > 1 && (0 === QF ? (VF.texParameteri(DF, VF.TEXTURE_COMPARE_FUNC, 515), VF.texParameteri(DF, VF.TEXTURE_COMPARE_MODE, VF.NONE)) : (VF.texParameteri(DF, VF.TEXTURE_COMPARE_FUNC, QF), VF.texParameteri(DF, VF.TEXTURE_COMPARE_MODE, VF.COMPARE_REF_TO_TEXTURE))), (IF || AF) && this._gl.generateMipmap(DF), this._bindTextureDirectly(DF, null), tF._useSRGBBuffer = rF, tF.baseWidth = RF, tF.baseHeight = pF, tF.width = RF, tF.height = pF, tF.depth = MF || fF, tF.isReady = !0, tF.samples = GF, tF.generateMipMaps = IF, tF.samplingMode = bF, tF.type = uF, tF.format = oF, tF.label = KF, tF.comparisonFunction = QF, this._internalTexturesCache.push(tF), kF) {
          let FF;
          if (FF = (0, SF.f)(tF.format) ? this._setupFramebufferDepthAttachments((0, SF.b)(tF.format), 19 !== tF.format, tF.width, tF.height, GF, tF.format, !0) : this._createRenderBuffer(tF.width, tF.height, GF, -1, this._getRGBABufferInternalSizedFormat(tF.type, tF.format, tF._useSRGBBuffer), -1), !FF) throw new Error("Unable to create render buffer");
          tF._autoMSAAManagement = !0;
          let cF = tF._hardwareTexture;
          cF || (cF = tF._hardwareTexture = this._createHardwareTexture()), cF.addMSAARenderBuffer(FF)
        }
        return tF
      }
      _getUseSRGBBuffer(FF, cF) {
        return FF && this._caps.supportSRGBBuffers && (this.Lz > 1 || cF)
      }
      createTexture(FF, cF, IF, KF) {
        var sF = this;
        let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          iF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          bF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          oF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          rF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          GF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          kF = arguments.length > 11 ? arguments[11] : void 0,
          QF = arguments.length > 12 ? arguments[12] : void 0,
          YF = arguments.length > 13 ? arguments[13] : void 0,
          BF = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(FF, cF, IF, KF, AF, uF, iF, (function() {
          for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
          return sF._prepareWebGLTexture(...cF, rF)
        }), ((FF, cF, IF, sF, AF, uF) => {
          const iF = this._gl,
            bF = IF.width === FF && IF.height === cF;
          AF._creationFlags = YF ?? 0;
          const oF = this._getTexImageParametersForCreateTexture(AF.format, AF._useSRGBBuffer);
          if (bF) return iF.texImage2D(iF.TEXTURE_2D, 0, oF.internalFormat, oF.format, oF.type, IF), !1;
          const rF = this._caps.maxTextureSize;
          if (IF.width > rF || IF.height > rF || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = FF, this._workingCanvas.height = cF, this._workingContext.drawImage(IF, 0, 0, IF.width, IF.height, 0, 0, FF, cF), iF.texImage2D(iF.TEXTURE_2D, 0, oF.internalFormat, oF.format, oF.type, this._workingCanvas), AF.width = FF, AF.height = cF, !1);
          {
            const FF = new zF.e(this, 2);
            this._bindTextureDirectly(iF.TEXTURE_2D, FF, !0), iF.texImage2D(iF.TEXTURE_2D, 0, oF.internalFormat, oF.format, oF.type, IF), this._rescaleTexture(FF, AF, KF, oF.format, (() => {
              this._releaseTexture(FF), this._bindTextureDirectly(iF.TEXTURE_2D, AF, !0), uF()
            }))
          }
          return !0
        }), bF, oF, rF, GF, kF, QF, BF)
      }
      _getTexImageParametersForCreateTexture(FF, cF) {
        let IF, KF;
        return 1 === this.Lz ? (IF = this._getInternalFormat(FF, cF), KF = IF) : (IF = this._getInternalFormat(FF, !1), KF = this._getRGBABufferInternalSizedFormat(0, FF, cF)), {
          internalFormat: KF,
          format: IF,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(FF, cF, IF, KF, sF) {}
      _unpackFlipY(FF) {
        this._unpackFlipYCached !== FF && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, FF ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = FF))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(FF) {
        return FF.isCube ? this._gl.TEXTURE_CUBE_MAP : FF.is3D ? this._gl.TEXTURE_3D : FF.is2DArray || FF.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const KF = this._getTextureTarget(cF),
          sF = this._getSamplingParameters(FF, cF.useMipMaps || IF);
        this._setTextureParameterInteger(KF, this._gl.TEXTURE_MAG_FILTER, sF.mag, cF), this._setTextureParameterInteger(KF, this._gl.TEXTURE_MIN_FILTER, sF.min), IF && sF.hasMipMaps && (cF.generateMipMaps = !0, this._gl.generateMipmap(KF)), this._bindTextureDirectly(KF, null), cF.samplingMode = FF
      }
      updateTextureDimensions(FF, cF, IF) {}
      updateTextureWrappingMode(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const sF = this._getTextureTarget(FF);
        null !== cF && (this._setTextureParameterInteger(sF, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(cF), FF), FF._cachedWrapU = cF), null !== IF && (this._setTextureParameterInteger(sF, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(IF), FF), FF._cachedWrapV = IF), (FF.is2DArray || FF.is3D) && null !== KF && (this._setTextureParameterInteger(sF, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(KF), FF), FF._cachedWrapR = KF), this._bindTextureDirectly(sF, null)
      }
      _uploadCompressedDataToTextureDirectly(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const iF = this._gl;
        let bF = iF.TEXTURE_2D;
        if (FF.isCube && (bF = iF.TEXTURE_CUBE_MAP_POSITIVE_X + AF), FF._useSRGBBuffer) switch (cF) {
          case 37492:
          case 36196:
            this._caps.etc2 ? cF = iF.COMPRESSED_SRGB8_ETC2 : FF._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? cF = iF.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : FF._useSRGBBuffer = !1;
            break;
          case 36492:
            cF = iF.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            cF = iF.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            cF = iF.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            cF = iF.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            cF = iF.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            cF = iF.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            cF = iF.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            cF = iF.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            cF = iF.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            cF = iF.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            cF = iF.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            cF = iF.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            cF = iF.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            cF = iF.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            cF = iF.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? cF = iF.COMPRESSED_SRGB_S3TC_DXT1_EXT : FF._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? cF = iF.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : FF._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? cF = iF.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : FF._useSRGBBuffer = !1;
            break;
          default:
            FF._useSRGBBuffer = !1
        }
        if (FF.generateMipMaps) {
          const AF = FF._hardwareTexture;
          AF.memoryAllocated || (iF.texStorage2D(FF.isCube ? iF.TEXTURE_CUBE_MAP : iF.TEXTURE_2D, Math.floor(Math.log2(Math.max(IF, KF))) + 1, cF, FF.width, FF.height), AF.memoryAllocated = !0), this._gl.compressedTexSubImage2D(bF, uF, 0, 0, IF, KF, cF, sF)
        } else this._gl.compressedTexImage2D(bF, uF, cF, IF, KF, 0, sF)
      }
      _uploadDataToTextureDirectly(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sF = arguments.length > 4 ? arguments[4] : void 0,
          AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const uF = this._gl,
          iF = this._getWebGLTextureType(FF.type),
          bF = this._getInternalFormat(FF.format),
          oF = void 0 === sF ? this._getRGBABufferInternalSizedFormat(FF.type, FF.format, FF._useSRGBBuffer) : this._getInternalFormat(sF, FF._useSRGBBuffer);
        this._unpackFlipY(FF.invertY);
        let rF = uF.TEXTURE_2D;
        FF.isCube && (rF = uF.TEXTURE_CUBE_MAP_POSITIVE_X + IF);
        const GF = Math.round(Math.log(FF.width) * Math.LOG2E),
          kF = Math.round(Math.log(FF.height) * Math.LOG2E),
          QF = AF ? FF.width : Math.pow(2, Math.max(GF - KF, 0)),
          YF = AF ? FF.height : Math.pow(2, Math.max(kF - KF, 0));
        uF.texImage2D(rF, KF, oF, QF, YF, 0, bF, iF, cF)
      }
      updateTextureData(FF, cF, IF, KF, sF, AF) {
        let uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          bF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const oF = this._gl,
          rF = this._getWebGLTextureType(FF.type),
          GF = this._getInternalFormat(FF.format);
        this._unpackFlipY(FF.invertY);
        let kF = oF.TEXTURE_2D,
          QF = oF.TEXTURE_2D;
        FF.isCube && (QF = oF.TEXTURE_CUBE_MAP_POSITIVE_X + uF, kF = oF.TEXTURE_CUBE_MAP), this._bindTextureDirectly(kF, FF, !0), oF.texSubImage2D(QF, iF, IF, KF, sF, AF, GF, rF, cF), bF && this._gl.generateMipmap(QF), this._bindTextureDirectly(kF, null)
      }
      _uploadArrayBufferViewToTexture(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sF = this._gl,
          AF = FF.isCube ? sF.TEXTURE_CUBE_MAP : sF.TEXTURE_2D;
        this._bindTextureDirectly(AF, FF, !0), this._uploadDataToTextureDirectly(FF, cF, IF, KF), this._bindTextureDirectly(AF, null, !0)
      }
      _prepareWebGLTextureContinuation(FF, cF, IF, KF, sF) {
        const AF = this._gl;
        if (!AF) return;
        const uF = this._getSamplingParameters(sF, !IF);
        AF.texParameteri(AF.TEXTURE_2D, AF.TEXTURE_MAG_FILTER, uF.mag), AF.texParameteri(AF.TEXTURE_2D, AF.TEXTURE_MIN_FILTER, uF.min), IF || KF || AF.generateMipmap(AF.TEXTURE_2D), this._bindTextureDirectly(AF.TEXTURE_2D, null), cF && cF.removePendingData(FF), FF.onLoadedObservable.notifyObservers(FF), FF.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
        const rF = this.getCaps().maxTextureSize,
          GF = Math.min(rF, this.needPOTTextures ? (0, QF.d)(KF.width, rF) : KF.width),
          kF = Math.min(rF, this.needPOTTextures ? (0, QF.d)(KF.height, rF) : KF.height),
          YF = this._gl;
        YF && (FF._hardwareTexture ? (this._bindTextureDirectly(YF.TEXTURE_2D, FF, !0), this._unpackFlipY(void 0 === sF || !!sF), FF.baseWidth = KF.width, FF.baseHeight = KF.height, FF.width = GF, FF.height = kF, FF.isReady = !0, FF.type = -1 !== FF.type ? FF.type : 0, FF.format = -1 !== FF.format ? FF.format : oF ?? (".jpg" !== cF || FF._useSRGBBuffer ? 5 : 4), iF(GF, kF, KF, cF, FF, (() => {
          this._prepareWebGLTextureContinuation(FF, IF, AF, uF, bF)
        })) || this._prepareWebGLTextureContinuation(FF, IF, AF, uF, bF)) : IF && IF.removePendingData(FF))
      }
      _getInternalFormatFromDepthTextureFormat(FF, cF, IF) {
        const KF = this._gl;
        if (!cF) return KF.STENCIL_INDEX8;
        let sF = IF ? KF.DEPTH_STENCIL : KF.DEPTH_COMPONENT;
        return this.Lz > 1 ? 15 === FF ? sF = KF.DEPTH_COMPONENT16 : 16 === FF ? sF = KF.DEPTH_COMPONENT24 : 17 === FF || 13 === FF ? sF = IF ? KF.DEPTH24_STENCIL8 : KF.DEPTH_COMPONENT24 : 14 === FF ? sF = KF.DEPTH_COMPONENT32F : 18 === FF && (sF = IF ? KF.DEPTH32F_STENCIL8 : KF.DEPTH_COMPONENT32F) : sF = KF.DEPTH_COMPONENT16, sF
      }
      _getWebGLTextureTypeFromDepthTextureFormat(FF) {
        const cF = this._gl;
        let IF = cF.UNSIGNED_INT;
        return 15 === FF ? IF = cF.UNSIGNED_SHORT : 17 === FF || 13 === FF ? IF = cF.UNSIGNED_INT_24_8 : 14 === FF ? IF = cF.FLOAT : 18 === FF ? IF = cF.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === FF && (IF = cF.UNSIGNED_BYTE), IF
      }
      _setupFramebufferDepthAttachments(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          AF = arguments.length > 5 ? arguments[5] : void 0,
          uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const iF = this._gl;
        AF = AF ?? (FF ? 13 : 14);
        const bF = this._getInternalFormatFromDepthTextureFormat(AF, cF, FF);
        return FF && cF ? this._createRenderBuffer(IF, KF, sF, iF.DEPTH_STENCIL, bF, uF ? -1 : iF.DEPTH_STENCIL_ATTACHMENT) : cF ? this._createRenderBuffer(IF, KF, sF, bF, bF, uF ? -1 : iF.DEPTH_ATTACHMENT) : FF ? this._createRenderBuffer(IF, KF, sF, bF, bF, uF ? -1 : iF.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(FF, cF, IF, KF, sF, AF) {
        let uF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const iF = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(iF, FF, cF, IF, KF, sF, AF, uF)
      }
      _updateRenderBuffer(FF, cF, IF, KF, sF, AF, uF) {
        let iF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const bF = this._gl;
        return bF.bindRenderbuffer(bF.RENDERBUFFER, FF), KF > 1 && bF.renderbufferStorageMultisample ? bF.renderbufferStorageMultisample(bF.RENDERBUFFER, KF, AF, cF, IF) : bF.renderbufferStorage(bF.RENDERBUFFER, sF, cF, IF), -1 !== uF && bF.framebufferRenderbuffer(bF.FRAMEBUFFER, uF, bF.RENDERBUFFER, FF), iF && bF.bindRenderbuffer(bF.RENDERBUFFER, null), FF
      }
      _releaseTexture(FF) {
        this._deleteTexture(FF._hardwareTexture), this.unbindAllTextures();
        const cF = this._internalTexturesCache.indexOf(FF); - 1 !== cF && this._internalTexturesCache.splice(cF, 1), FF._lodTextureHigh && FF._lodTextureHigh.dispose(), FF._lodTextureMid && FF._lodTextureMid.dispose(), FF._lodTextureLow && FF._lodTextureLow.dispose(), FF._irradianceTexture && FF._irradianceTexture.dispose()
      }
      _deleteTexture(FF) {
        FF?.release()
      }
      _setProgram(FF) {
        this._currentProgram !== FF && ((0, sF.r)(FF, this._gl), this._currentProgram = FF)
      }
      bindSamplers(FF) {
        const cF = FF.getPipelineContext();
        this._setProgram(cF.program);
        const IF = FF.getSamplers();
        for (let KF = 0; KF < IF.length; KF++) {
          const cF = FF.getUniform(IF[KF]);
          cF && (this._boundUniforms[KF] = cF)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sF = !1;
        const AF = cF && cF._associatedChannel > -1;
        IF && AF && (this._activeChannel = cF._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== cF || KF) {
          if (this._activateCurrentTexture(), cF && cF.isMultiview) throw iF.e.Error(["_bindTextureDirectly called with a multiview texture!", FF, cF]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(FF, cF?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = cF, cF && (cF._associatedChannel = this._activeChannel)
        } else IF && (sF = !0, this._activateCurrentTexture());
        return AF && !IF && this._bindSamplerUniformToChannel(cF._associatedChannel, this._activeChannel), sF
      }
      _bindTexture(FF, cF, IF) {
        if (void 0 === FF) return;
        cF && (cF._associatedChannel = FF), this._activeChannel = FF;
        const KF = cF ? this._getTextureTarget(cF) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(KF, cF)
      }
      unbindAllTextures() {
        for (let FF = 0; FF < this._maxSimultaneousTextures; FF++) this._activeChannel = FF, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Lz > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(FF, cF, IF, KF) {
        void 0 !== FF && (cF && (this._boundUniforms[FF] = cF), this._setTexture(FF, IF))
      }
      _bindSamplerUniformToChannel(FF, cF) {
        const IF = this._boundUniforms[FF];
        IF && IF._currentState !== cF && (this._gl.uniform1i(IF, cF), IF._currentState = cF)
      }
      _getTextureWrapMode(FF) {
        switch (FF) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(FF, cF) {
        let IF, KF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!cF) return null != this._boundTexturesCache[FF] && (this._activeChannel = FF, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Lz > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (cF.video) {
          this._activeChannel = FF;
          const IF = cF.getInternalTexture();
          IF && (IF._associatedChannel = FF), cF.update()
        } else if (4 === cF.delayLoadState) return cF.delayLoad(), !1;
        IF = sF ? cF.depthStencilTexture : cF.isReady() ? cF.getInternalTexture() : cF.isCube ? this.emptyCubeTexture : cF.is3D ? this.emptyTexture3D : cF.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !KF && IF && (IF._associatedChannel = FF);
        let AF = !0;
        this._boundTexturesCache[FF] === IF && (KF || this._bindSamplerUniformToChannel(IF._associatedChannel, FF), AF = !1), this._activeChannel = FF;
        const uF = this._getTextureTarget(IF);
        if (AF && this._bindTextureDirectly(uF, IF, KF), IF && !IF.isMultiview) {
          if (IF.isCube && IF._cachedCoordinatesMode !== cF.coordinatesMode) {
            IF._cachedCoordinatesMode = cF.coordinatesMode;
            const FF = 3 !== cF.coordinatesMode && 5 !== cF.coordinatesMode ? 1 : 0;
            cF.wrapU = FF, cF.wrapV = FF
          }
          IF._cachedWrapU !== cF.wrapU && (IF._cachedWrapU = cF.wrapU, this._setTextureParameterInteger(uF, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(cF.wrapU), IF)), IF._cachedWrapV !== cF.wrapV && (IF._cachedWrapV = cF.wrapV, this._setTextureParameterInteger(uF, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(cF.wrapV), IF)), IF.is3D && IF._cachedWrapR !== cF.wrapR && (IF._cachedWrapR = cF.wrapR, this._setTextureParameterInteger(uF, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(cF.wrapR), IF)), this._setAnisotropicLevel(uF, IF, cF.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(FF, cF, IF, KF) {
        if (void 0 !== FF && cF) {
          this._textureUnits && this._textureUnits.length === IF.length || (this._textureUnits = new Int32Array(IF.length));
          for (let cF = 0; cF < IF.length; cF++) {
            const KF = IF[cF].getInternalTexture();
            KF ? (this._textureUnits[cF] = FF + cF, KF._associatedChannel = FF + cF) : this._textureUnits[cF] = -1
          }
          this._gl.uniform1iv(cF, this._textureUnits);
          for (let FF = 0; FF < IF.length; FF++) this._setTexture(this._textureUnits[FF], IF[FF], !0)
        }
      }
      _setAnisotropicLevel(FF, cF, IF) {
        const KF = this._caps.textureAnisotropicFilterExtension;
        11 !== cF.samplingMode && 3 !== cF.samplingMode && 2 !== cF.samplingMode && (IF = 1), KF && cF._cachedAnisotropicFilteringLevel !== IF && (this._setTextureParameterFloat(FF, KF.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(IF, this._caps.maxAnisotropy), cF), cF._cachedAnisotropicFilteringLevel = IF)
      }
      _setTextureParameterFloat(FF, cF, IF, KF) {
        this._bindTextureDirectly(FF, KF, !0, !0), this._gl.texParameterf(FF, cF, IF)
      }
      _setTextureParameterInteger(FF, cF, IF, KF) {
        KF && this._bindTextureDirectly(FF, KF, !0, !0), this._gl.texParameteri(FF, cF, IF)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let FF = 0; FF < this._caps.maxVertexAttribs; FF++) this.disableAttributeByIndex(FF)
        } else
          for (let FF = 0, cF = this._vertexAttribArraysEnabled.length; FF < cF; FF++) FF >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[FF] || this.disableAttributeByIndex(FF)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, bF.k)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, sF.E)(this._gl)
      }
      attachContextLostEvent(FF) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", FF, !1)
      }
      attachContextRestoredEvent(FF) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", FF, !1)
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
      _canRenderToFramebuffer(FF) {
        const cF = this._gl;
        for (; cF.getError() !== cF.NO_ERROR;);
        let IF = !0;
        const KF = cF.createTexture();
        cF.bindTexture(cF.TEXTURE_2D, KF), cF.texImage2D(cF.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(FF), 1, 1, 0, cF.RGBA, this._getWebGLTextureType(FF), null), cF.texParameteri(cF.TEXTURE_2D, cF.TEXTURE_MIN_FILTER, cF.NEAREST), cF.texParameteri(cF.TEXTURE_2D, cF.TEXTURE_MAG_FILTER, cF.NEAREST);
        const sF = cF.createFramebuffer();
        cF.bindFramebuffer(cF.FRAMEBUFFER, sF), cF.framebufferTexture2D(cF.FRAMEBUFFER, cF.COLOR_ATTACHMENT0, cF.TEXTURE_2D, KF, 0);
        const AF = cF.checkFramebufferStatus(cF.FRAMEBUFFER);
        if (IF = IF && AF === cF.FRAMEBUFFER_COMPLETE, IF = IF && cF.getError() === cF.NO_ERROR, IF && (cF.clear(cF.COLOR_BUFFER_BIT), IF = IF && cF.getError() === cF.NO_ERROR), IF) {
          cF.bindFramebuffer(cF.FRAMEBUFFER, null);
          const FF = cF.RGBA,
            KF = cF.UNSIGNED_BYTE,
            sF = new Uint8Array(4);
          cF.readPixels(0, 0, 1, 1, FF, KF, sF), IF = IF && cF.getError() === cF.NO_ERROR
        }
        for (cF.deleteTexture(KF), cF.deleteFramebuffer(sF), cF.bindFramebuffer(cF.FRAMEBUFFER, null); !IF && cF.getError() !== cF.NO_ERROR;);
        return IF
      }
      _getWebGLTextureType(FF) {
        if (1 === this._webGLVersion) {
          switch (FF) {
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
        switch (FF) {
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
      _getInternalFormat(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = cF ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (FF) {
          case 0:
            IF = this._gl.ALPHA;
            break;
          case 1:
            IF = this._gl.LUMINANCE;
            break;
          case 2:
            IF = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            IF = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            IF = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            IF = cF ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            IF = cF ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (FF) {
          case 8:
            IF = this._gl.RED_INTEGER;
            break;
          case 9:
            IF = this._gl.RG_INTEGER;
            break;
          case 10:
            IF = this._gl.RGB_INTEGER;
            break;
          case 11:
            IF = this._gl.RGBA_INTEGER
        }
        return IF
      }
      _getRGBABufferInternalSizedFormat(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== cF) switch (cF) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return IF ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (FF) {
          case 3:
            switch (cF) {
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
            switch (cF) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return IF ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return IF ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (cF) {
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
            switch (cF) {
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
            switch (cF) {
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
            switch (cF) {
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
            switch (cF) {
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
            switch (cF) {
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
            switch (cF) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return IF ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(FF, cF, IF, KF) {
        let sF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const bF = sF ? 4 : 3,
          oF = sF ? this._gl.RGBA : this._gl.RGB,
          rF = IF * KF * bF;
        if (uF) {
          if (uF.length < rF) return iF.e.Error(`Data buffer is too small to store the read pixels (${uF.length} should be more than ${rF})`), Promise.resolve(uF)
        } else uF = new Uint8Array(rF);
        return AF && this.flushFramebuffer(), this._gl.readPixels(FF, cF, IF, KF, oF, this._gl.UNSIGNED_BYTE, uF), Promise.resolve(uF)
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
          const FF = AF.e._CreateCanvas(1, 1),
            cF = FF.getContext("webgl") || FF.getContext("experimental-webgl");
          this._IsSupported = null != cF && !!globalThis.WebGLRenderingContext
        } catch (FF) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const FF = AF.e._CreateCanvas(1, 1),
            cF = FF.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || FF.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !cF
        } catch (FF) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    RF._TempClearColorUint32 = new Uint32Array(4), RF._TempClearColorInt32 = new Int32Array(4), RF._TempClearColorFloat32 = new Float32Array(4), RF.ExceptionList = [{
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
    }], RF._ConcatenateShader = BF.g, RF._IsSupported = null, RF._HasMajorPerformanceCaveat = null
  },
  43637: (FF, cF, IF) => {
    var KF;
    IF.d(cF, {
        e: () => sF
      }),
      function(FF) {
        FF[FF.PointerMove = 0] = "PointerMove", FF[FF.PointerDown = 1] = "PointerDown", FF[FF.PointerUp = 2] = "PointerUp"
      }(KF || (KF = {}));
    class sF {}
    sF.DOM_DELTA_PIXEL = 0, sF.DOM_DELTA_LINE = 1, sF.DOM_DELTA_PAGE = 2
  },
  43628: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      g: () => AF,
      j: () => sF
    });
    class KF {}
    KF.KEYDOWN = 1, KF.KEYUP = 2;
    class sF {
      constructor(FF, cF) {
        this.type = FF, this.event = cF
      }
    }
    class AF extends sF {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(FF) {
        this.skipOnKeyboardObservable = FF
      }
      constructor(FF, cF) {
        super(FF, cF), this.type = FF, this.event = cF, this.skipOnKeyboardObservable = !1
      }
    }
  },
  43623: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      h: () => uF,
      i: () => iF
    });
    var KF = IF(40071);
    class sF {}
    sF.POINTERDOWN = 1, sF.POINTERUP = 2, sF.POINTERMOVE = 4, sF.POINTERWHEEL = 8, sF.POINTERPICK = 16, sF.POINTERTAP = 32, sF.POINTERDOUBLETAP = 64;
    class AF {
      constructor(FF, cF) {
        this.type = FF, this.event = cF
      }
    }
    class uF extends AF {
      constructor(FF, cF, IF, sF) {
        super(FF, cF), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new KF.n(IF, sF)
      }
    }
    class iF extends AF {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(FF, cF), this._pickInfo = IF, this._inputManager = KF
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  43652: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF
    });
    class KF {
      static CompareLightsPriority(FF, cF) {
        return FF.shadowEnabled !== cF.shadowEnabled ? (cF.shadowEnabled ? 1 : 0) - (FF.shadowEnabled ? 1 : 0) : cF.renderPriority - FF.renderPriority
      }
    }
    KF.FALLOFF_DEFAULT = 0, KF.FALLOFF_PHYSICAL = 1, KF.FALLOFF_GLTF = 2, KF.FALLOFF_STANDARD = 3, KF.LIGHTMAP_DEFAULT = 0, KF.LIGHTMAP_SPECULAR = 1, KF.LIGHTMAP_SHADOWSONLY = 2, KF.INTENSITYMODE_AUTOMATIC = 0, KF.INTENSITYMODE_LUMINOUSPOWER = 1, KF.INTENSITYMODE_LUMINOUSINTENSITY = 2, KF.INTENSITYMODE_ILLUMINANCE = 3, KF.INTENSITYMODE_LUMINANCE = 4, KF.LIGHTTYPEID_POINTLIGHT = 0, KF.LIGHTTYPEID_DIRECTIONALLIGHT = 1, KF.LIGHTTYPEID_SPOTLIGHT = 2, KF.LIGHTTYPEID_HEMISPHERICLIGHT = 3, KF.LIGHTTYPEID_RECT_AREALIGHT = 4, KF.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  43296: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF
    });
    var KF, sF = IF(40097),
      AF = IF(43299);
    ! function(FF) {
      FF[FF.Unknown = 0] = "Unknown", FF[FF.Url = 1] = "Url", FF[FF.Temp = 2] = "Temp", FF[FF.Raw = 3] = "Raw", FF[FF.Dynamic = 4] = "Dynamic", FF[FF.RenderTarget = 5] = "RenderTarget", FF[FF.MultiRenderTarget = 6] = "MultiRenderTarget", FF[FF.Cube = 7] = "Cube", FF[FF.CubeRaw = 8] = "CubeRaw", FF[FF.CubePrefiltered = 9] = "CubePrefiltered", FF[FF.Raw3D = 10] = "Raw3D", FF[FF.Raw2DArray = 11] = "Raw2DArray", FF[FF.DepthStencil = 12] = "DepthStencil", FF[FF.CubeRawRGBD = 13] = "CubeRawRGBD", FF[FF.Depth = 14] = "Depth", FF[FF.External = 15] = "External"
    }(KF || (KF = {}));
    class uF extends AF.c {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(FF) {
        this._useMipMaps = FF
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(FF) {
        this._uniqueId = FF
      }
      gY() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new sF.c, this.onErrorObservable = new sF.c, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = FF, this._source = cF, this._uniqueId = uF._Counter++, IF || (this._hardwareTexture = FF._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, FF, cF, IF), this.width = FF, this.height = cF, this.depth = IF, this.baseWidth = FF, this.baseHeight = cF, this.baseDepth = IF, this._size = FF * cF * IF
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const FF = this.onRebuildCallback(this),
            cF = cF => {
              cF._swapAndDie(this, !1), this.isReady = FF.isReady
            };
          return void(FF.isAsync ? FF.proxy.then(cF) : cF(FF.proxy))
        }
        let FF;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(FF = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (FF => {
              FF._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (FF = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), FF._swapAndDie(this, !1), this._bufferViewArray)
              for (let FF = 0; FF < this._bufferViewArray.length; FF++) {
                const cF = this._bufferViewArray[FF];
                cF && this._engine.updateRawTexture(this, cF, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, FF)
              }
            this.isReady = !0;
            break;
          case 10:
            FF = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), FF._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (FF = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), FF._swapAndDie(this, !1), this._bufferViewArray)
              for (let FF = 0; FF < this._bufferViewArray.length; FF++) {
                const cF = this._bufferViewArray[FF];
                cF && this._engine.updateRawTexture2DArray(this, cF, this.format, this.invertY, this._compression, this.type, FF)
              }
            this.isReady = !0;
            break;
          case 4:
            FF = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), FF._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(FF = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              FF._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            FF = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), FF._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return FF = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (FF => {
              FF && FF._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(FF._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(FF._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), FF._hardwareTexture = this._hardwareTexture, FF._setUniqueId(uF._Counter++), cF && (FF._isRGBD = this._isRGBD), this._lodTextureHigh && (FF._lodTextureHigh && FF._lodTextureHigh.dispose(), FF._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (FF._lodTextureMid && FF._lodTextureMid.dispose(), FF._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (FF._lodTextureLow && FF._lodTextureLow.dispose(), FF._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (FF._irradianceTexture && FF._irradianceTexture.dispose(), FF._irradianceTexture = this._irradianceTexture);
        const IF = this._engine.getLoadedTexturesCache();
        let KF = IF.indexOf(this); - 1 !== KF && IF.splice(KF, 1), KF = IF.indexOf(FF), -1 === KF && IF.push(FF)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    uF._Counter = 0
  },
  43410: (FF, cF, IF) => {
    function KF(FF) {
      return 13 === FF || 14 === FF || 15 === FF || 16 === FF || 17 === FF || 18 === FF || 19 === FF
    }

    function sF(FF) {
      return 8 === FF || 9 === FF || 10 === FF || 11 === FF
    }

    function AF(FF) {
      return 0 === FF || 5 === FF || 7 === FF || 11 === FF
    }

    function uF(FF) {
      return 13 === FF || 17 === FF || 18 === FF || 19 === FF
    }
    IF.d(cF, {
      b: () => uF,
      f: () => KF,
      i: () => sF,
      j: () => AF
    })
  },
  43299: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    class KF {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(FF) {
        this._cachedWrapU = FF
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(FF) {
        this._cachedWrapV = FF
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(FF) {
        this._cachedWrapR = FF
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(FF) {
        this._cachedAnisotropicFilteringLevel = FF
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(FF) {
        this._comparisonFunction = FF
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(FF) {
        this._useMipMaps = FF
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = FF, this._cachedWrapV = cF, this._cachedWrapR = IF, this._cachedAnisotropicFilteringLevel = KF, this.samplingMode = sF, this._comparisonFunction = AF, this
      }
      compareSampler(FF) {
        return this._cachedWrapU === FF._cachedWrapU && this._cachedWrapV === FF._cachedWrapV && this._cachedWrapR === FF._cachedWrapR && this._cachedAnisotropicFilteringLevel === FF._cachedAnisotropicFilteringLevel && this.samplingMode === FF.samplingMode && this._comparisonFunction === FF._comparisonFunction && this._useMipMaps === FF._useMipMaps
      }
    }
  },
  43577: (FF, cF, IF) => {
    function KF(FF) {
      FF.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    IF.d(cF, {
      e: () => KF
    })
  },
  43382: (FF, cF, IF) => {
    function KF(FF) {
      return void 0 === FF.getPipelineContext
    }
    IF.d(cF, {
      d: () => KF
    })
  },
  43796: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF
    });
    var KF = IF(43358);
    class sF {
      static GetEffect(FF) {
        return void 0 === FF.getPipelineContext ? FF.effect : FF
      }
      constructor(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = FF.createDrawContext(), cF && (this.materialContext = FF.createMaterialContext())
      }
      setEffect(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        IF || this.effect === FF || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = FF, void 0 !== cF && (this.defines = cF), IF && this.drawContext?.reset()
      }
      dispose() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const cF = this.effect;
          FF ? cF.dispose() : KF.b.SetImmediate((() => {
            cF.gY().onEndFrameObservable.addOnce((() => {
              cF.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  43321: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => GF,
      f: () => QF,
      g: () => oF,
      i: () => rF
    });
    var KF = IF(43328),
      sF = IF(43335),
      AF = IF(43316),
      uF = IF(41720),
      iF = IF(43353),
      bF = IF(43343);

    function oF(FF, cF) {
      return (0, sF.G)(cF).cachedPipelines[FF]
    }

    function rF(FF) {
      const cF = FF._name,
        IF = FF.context;
      if (cF && IF) {
        const FF = (0, sF.G)(IF),
          KF = FF.cachedPipelines[cF];
        KF?.dispose(), delete FF.cachedPipelines[cF]
      }
    }

    function GF(FF, cF, IF, sF, AF, uF, bF) {
      let oF, rF;
      const GF = (0, KF.k)() ? uF?.getHostDocument() : null;
      oF = "string" === typeof cF ? cF : "string" === typeof cF.vertexSource ? "source:" + cF.vertexSource : "string" === typeof cF.vertexElement ? GF?.getElementById(cF.vertexElement) || cF.vertexElement : cF.vertex || cF, rF = "string" === typeof cF ? cF : "string" === typeof cF.fragmentSource ? "source:" + cF.fragmentSource : "string" === typeof cF.fragmentElement ? GF?.getElementById(cF.fragmentElement) || cF.fragmentElement : cF.fragment || cF;
      const QF = [void 0, void 0],
        YF = () => {
          if (QF[0] && QF[1]) {
            const [KF, oF] = QF;
            (0, iF.d)(FF), (0, iF.h)(KF, FF, ((KF, rF) => {
              bF && (bF._vertexSourceCodeBeforeMigration = rF), IF && (KF = IF("vertex", KF)), FF.isFragment = !0, (0, iF.h)(oF, FF, ((uF, oF) => {
                bF && (bF._fragmentSourceCodeBeforeMigration = oF), IF && (uF = IF("fragment", uF));
                const rF = (0, iF.b)(KF, uF, FF);
                FF = null;
                const GF = function(FF, cF, IF, KF) {
                  if (IF) {
                    return {
                      vertexSourceCode: (1 === KF ? "//" : "") + "#define SHADER_NAME vertex:" + (IF.vertexElement || IF.vertex || IF.spectorName || IF) + "\n" + FF,
                      fragmentSourceCode: (1 === KF ? "//" : "") + "#define SHADER_NAME fragment:" + (IF.fragmentElement || IF.fragment || IF.spectorName || IF) + "\n" + cF
                    }
                  }
                  return {
                    vertexSourceCode: FF,
                    fragmentSourceCode: cF
                  }
                }(rF.vertexCode, rF.fragmentCode, cF, AF);
                sF?.(GF.vertexSourceCode, GF.fragmentSourceCode)
              }), uF)
            }), uF)
          }
        };
      kF(oF, "Vertex", "", (FF => {
        bF && (bF._rawVertexSourceCode = FF), QF[0] = FF, YF()
      }), AF), kF(rF, "Fragment", "Pixel", (FF => {
        bF && (bF._rawFragmentSourceCode = FF), QF[1] = FF, YF()
      }), AF)
    }

    function kF(FF, cF, IF, sF, uF, iF) {
      if ("undefined" !== typeof HTMLElement && FF instanceof HTMLElement) {
        return void sF((0, KF.b)(FF))
      }
      if ("source:" === FF.substring(0, 7)) return void sF(FF.substring(7));
      if ("base64:" === FF.substring(0, 7)) {
        return void sF(window.atob(FF.substring(7)))
      }
      const oF = AF.e.GetShadersStore(uF);
      if (oF[FF + cF + "Shader"]) return void sF(oF[FF + cF + "Shader"]);
      if (IF && oF[FF + IF + "Shader"]) return void sF(oF[FF + IF + "Shader"]);
      let rF;
      if (rF = "." === FF[0] || "/" === FF[0] || FF.indexOf("http") > -1 ? FF : AF.e.GetShadersRepository(uF) + FF, !(iF = iF || bF.j)) throw new Error("loadFileInjection is not defined");
      iF(rF + "." + cF.toLowerCase() + ".fx", sF)
    }
    const QF = (FF, cF, IF, KF) => {
      try {
        const AF = FF.context ? (0, sF.G)(FF.context) : null;
        AF && (AF.disableParallelShaderCompile = FF.disableParallelCompilation);
        const uF = FF.existingPipelineContext || cF(FF.shaderProcessingContext);
        return uF._name = FF.name, FF.name && AF && (AF.cachedPipelines[FF.name] = uF), IF(uF, FF.vertex, FF.fragment, !!FF.createAsRaw, "", "", FF.rebuildRebind, FF.defines, FF.transformFeedbackVaryings, "", (() => {
          KF(uF, (() => {
            FF.onRenderingStateCompiled?.(uF)
          }))
        })), uF
      } catch (AF) {
        throw uF.e.Error("Error compiling effect"), AF
      }
    }
  },
  43309: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF
    });
    var KF = IF(40097),
      sF = IF(41720),
      AF = IF(43316),
      uF = IF(43321),
      iF = IF(43358);
    class bF {
      static get ShadersRepository() {
        return AF.e.ShadersRepository
      }
      static set ShadersRepository(FF) {
        AF.e.ShadersRepository = FF
      }
      get Ix() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new KF.c), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(FF, cF, IF) {
        let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          AF = arguments.length > 4 ? arguments[4] : void 0,
          iF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          oF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          rF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          GF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          kF = arguments.length > 9 ? arguments[9] : void 0,
          QF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          YF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          zF = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new KF.c, this.onErrorObservable = new KF.c, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = FF, this._key = QF;
        const BF = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let JF;
        if (cF.attributes) {
          const FF = cF;
          if (this._engine = IF, this._attributesNames = FF.attributes, this._uniformsNames = FF.uniformsNames.concat(FF.samplers), this._samplerList = FF.samplers.slice(), this.defines = FF.defines, this.onError = FF.onError, this.onCompiled = FF.onCompiled, this._fallbacks = FF.fallbacks, this._indexParameters = FF.indexParameters, this._transformFeedbackVaryings = FF.transformFeedbackVaryings || null, this._multiTarget = !!FF.multiTarget, this._shaderLanguage = FF.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!FF.disableParallelShaderCompilation, FF.uniformBuffersNames) {
            this._uniformBuffersNamesList = FF.uniformBuffersNames.slice();
            for (let cF = 0; cF < FF.uniformBuffersNames.length; cF++) this._uniformBuffersNames[FF.uniformBuffersNames[cF]] = cF
          }
          this._processFinalCode = FF.processFinalCode ?? null, this._processCodeAfterIncludes = FF.processCodeAfterIncludes ?? void 0, zF = FF.extraInitializationsAsync, JF = FF.existingPipelineContext
        } else this._engine = AF, this.defines = null == iF ? "" : iF, this._uniformsNames = IF.concat(sF), this._samplerList = sF ? sF.slice() : [], this._attributesNames = cF, this._uniformBuffersNamesList = [], this._shaderLanguage = YF, this.onError = GF, this.onCompiled = rF, this._indexParameters = kF, this._fallbacks = oF;
        "WEBGL2" === this._engine.shaderPlatformName && (JF = (0, uF.g)(BF, this._engine._gl) ?? JF), this._attributeLocationByName = {}, this.uniqueId = bF._UniqueIdSeed++, JF ? (this._pipelineContext = JF, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, zF).catch((FF => {
          const cF = FF?.message ?? String(FF),
            IF = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${cF}`);
          FF && "string" === typeof FF.stack && (IF.stack = `${IF.message}\nCaused by: ${FF.stack}`), this._processCompilationErrors(IF)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.Ix || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          KF = arguments.length > 3 ? arguments[3] : void 0;
        KF && await KF(), this._processingContext = IF || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const sF = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: FF ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: AF.e.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: AF.e.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          RuF: this._engine.RuF,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, uF.b)(sF, this.name, this._processFinalCode, ((FF, IF) => {
          this._vertexSourceCode = FF, this._fragmentSourceCode = IF, this._prepareEffect(cF)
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
        return !!this._engine.Ix || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      gY() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(FF) {
        return this._attributes[FF]
      }
      getAttributeLocationByName(FF) {
        return this._attributeLocationByName[FF]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(FF) {
        return this._uniformsNames.indexOf(FF)
      }
      getUniform(FF) {
        return this._uniforms[FF]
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
        return await new Promise((FF => {
          this.executeWhenCompiled(FF)
        }))
      }
      executeWhenCompiled(FF) {
        this.isReady() ? FF(this) : (this.onCompileObservable.add((cF => {
          FF(cF)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(FF) {
        (0, iF.c)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (cF => {
          this._processCompilationErrors(cF, FF)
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
            RuF: this._engine.RuF,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(FF, cF, IF, KF) {
        this._isReady = !1, this._vertexSourceCodeOverride = FF, this._fragmentSourceCodeOverride = cF, this.onError = (FF, cF) => {
          KF && KF(cF)
        }, this.onCompiled = () => {
          const FF = this.gY().scenes;
          if (FF)
            for (let cF = 0; cF < FF.length; cF++) FF[cF].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(IF)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(FF) {
        if (this._pipelineContext = FF, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let cF = 0; cF < this._attributesNames.length; cF++) {
            const FF = this._attributesNames[cF];
            this._attributeLocationByName[FF] = this._attributes[cF]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), bF.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = this._pipelineContext;
        this._isReady = !1;
        try {
          const IF = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            KF = IF ? null : this.defines,
            sF = IF ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            AF = IF ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            iF = this._engine;
          this._pipelineContext = (0, uF.f)({
            existingPipelineContext: FF ? cF : null,
            vertex: sF,
            fragment: AF,
            context: "WEBGL2" === iF.shaderPlatformName || "WEBGL1" === iF.shaderPlatformName ? iF._gl : void 0,
            rebuildRebind: (FF, cF, IF, KF) => this._rebuildProgram(FF, cF, IF, KF),
            defines: KF,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: IF,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: IF => {
              cF && !FF && this._engine._deletePipelineContext(cF), IF && this._onRenderingStateCompiled(IF)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(cF)
        } catch (IF) {
          this._processCompilationErrors(IF, cF)
        }
      }
      _getShaderCodeAndErrorLine(FF, cF, IF) {
        const KF = IF ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let sF = null;
        if (cF && FF) {
          const AF = cF.match(KF);
          if (AF && 2 === AF.length) {
            const cF = parseInt(AF[1]),
              KF = FF.split("\n", -1);
            KF.length >= cF && (sF = `Offending line [${cF}] in ${IF?"fragment":"vertex"} code: ${KF[cF-1]}`)
          }
        }
        return [FF, sF]
      }
      _processCompilationErrors(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof FF?.stack ? FF.stack : FF?.message ?? String(FF);
        const IF = this._attributesNames,
          KF = this._fallbacks;
        if (sF.e.Error("Unable to compile effect:"), sF.e.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), sF.e.Error(`Attributes: ${IF.join(" ")}`), sF.e.Error("Defines:\n" + this.defines), bF.LogShaderCodeOnCompilationError) {
          let FF, cF = null,
            IF = null;
          this._pipelineContext?._getVertexShaderCode() && ([FF, cF] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), FF && (sF.e.Error("Vertex code:"), sF.e.Error(FF))), this._pipelineContext?._getFragmentShaderCode() && ([FF, IF] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), FF && (sF.e.Error("Fragment code:"), sF.e.Error(FF))), cF && sF.e.Error(cF), IF && sF.e.Error(IF)
        }
        sF.e.Error("Error: " + this._compilationError);
        const AF = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        cF && (this._pipelineContext = cF, this._isReady = !0, AF()), KF ? (this._pipelineContext = null, KF.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, sF.e.Error("Trying next fallback."), this.defines = KF.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, AF(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, cF || AF())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(FF, cF) {
        this._engine._bindTexture(this._samplers[FF], cF, FF)
      }
      setTexture(FF, cF) {
        this._engine.setTexture(this._samplers[FF], this._uniforms[FF], cF, FF)
      }
      setTextureArray(FF, cF) {
        const IF = FF + "Ex";
        if (-1 === this._samplerList.indexOf(IF + "0")) {
          const KF = this._samplerList.indexOf(FF);
          for (let FF = 1; FF < cF.length; FF++) {
            const cF = IF + (FF - 1).toString();
            this._samplerList.splice(KF + FF, 0, cF)
          }
          let sF = 0;
          for (const FF of this._samplerList) this._samplers[FF] = sF, sF += 1
        }
        this._engine.setTextureArray(this._samplers[FF], this._uniforms[FF], cF, FF)
      }
      bindUniformBuffer(FF, cF) {
        const IF = this._uniformBuffersNames[cF];
        void 0 === IF || bF._BaseCache[IF] === FF && this._engine._features.useUBOBindingCache || (bF._BaseCache[IF] = FF, this._engine.bindUniformBufferBase(FF, IF, cF))
      }
      bindUniformBlock(FF, cF) {
        this._engine.bindUniformBlock(this._pipelineContext, FF, cF)
      }
      setInt(FF, cF) {
        return this._pipelineContext.setInt(FF, cF), this
      }
      setInt2(FF, cF, IF) {
        return this._pipelineContext.setInt2(FF, cF, IF), this
      }
      setInt3(FF, cF, IF, KF) {
        return this._pipelineContext.setInt3(FF, cF, IF, KF), this
      }
      setInt4(FF, cF, IF, KF, sF) {
        return this._pipelineContext.setInt4(FF, cF, IF, KF, sF), this
      }
      setIntArray(FF, cF) {
        return this._pipelineContext.setIntArray(FF, cF), this
      }
      setIntArray2(FF, cF) {
        return this._pipelineContext.setIntArray2(FF, cF), this
      }
      setIntArray3(FF, cF) {
        return this._pipelineContext.setIntArray3(FF, cF), this
      }
      setIntArray4(FF, cF) {
        return this._pipelineContext.setIntArray4(FF, cF), this
      }
      setUInt(FF, cF) {
        return this._pipelineContext.setUInt(FF, cF), this
      }
      setUInt2(FF, cF, IF) {
        return this._pipelineContext.setUInt2(FF, cF, IF), this
      }
      setUInt3(FF, cF, IF, KF) {
        return this._pipelineContext.setUInt3(FF, cF, IF, KF), this
      }
      setUInt4(FF, cF, IF, KF, sF) {
        return this._pipelineContext.setUInt4(FF, cF, IF, KF, sF), this
      }
      setUIntArray(FF, cF) {
        return this._pipelineContext.setUIntArray(FF, cF), this
      }
      setUIntArray2(FF, cF) {
        return this._pipelineContext.setUIntArray2(FF, cF), this
      }
      setUIntArray3(FF, cF) {
        return this._pipelineContext.setUIntArray3(FF, cF), this
      }
      setUIntArray4(FF, cF) {
        return this._pipelineContext.setUIntArray4(FF, cF), this
      }
      setFloatArray(FF, cF) {
        return this._pipelineContext.setArray(FF, cF), this
      }
      setFloatArray2(FF, cF) {
        return this._pipelineContext.setArray2(FF, cF), this
      }
      setFloatArray3(FF, cF) {
        return this._pipelineContext.setArray3(FF, cF), this
      }
      setFloatArray4(FF, cF) {
        return this._pipelineContext.setArray4(FF, cF), this
      }
      setArray(FF, cF) {
        return this._pipelineContext.setArray(FF, cF), this
      }
      setArray2(FF, cF) {
        return this._pipelineContext.setArray2(FF, cF), this
      }
      setArray3(FF, cF) {
        return this._pipelineContext.setArray3(FF, cF), this
      }
      setArray4(FF, cF) {
        return this._pipelineContext.setArray4(FF, cF), this
      }
      setMatrices(FF, cF) {
        return this._pipelineContext.setMatrices(FF, cF), this
      }
      setMatrix(FF, cF) {
        return this._pipelineContext.setMatrix(FF, cF), this
      }
      setMatrix3x3(FF, cF) {
        return this._pipelineContext.setMatrix3x3(FF, cF), this
      }
      setMatrix2x2(FF, cF) {
        return this._pipelineContext.setMatrix2x2(FF, cF), this
      }
      setFloat(FF, cF) {
        return this._pipelineContext.setFloat(FF, cF), this
      }
      setBool(FF, cF) {
        return this._pipelineContext.setInt(FF, cF ? 1 : 0), this
      }
      setVector2(FF, cF) {
        return this._pipelineContext.setVector2(FF, cF), this
      }
      setFloat2(FF, cF, IF) {
        return this._pipelineContext.setFloat2(FF, cF, IF), this
      }
      setVector3(FF, cF) {
        return this._pipelineContext.setVector3(FF, cF), this
      }
      setFloat3(FF, cF, IF, KF) {
        return this._pipelineContext.setFloat3(FF, cF, IF, KF), this
      }
      setVector4(FF, cF) {
        return this._pipelineContext.setVector4(FF, cF), this
      }
      setQuaternion(FF, cF) {
        return this._pipelineContext.setQuaternion(FF, cF), this
      }
      setFloat4(FF, cF, IF, KF, sF) {
        return this._pipelineContext.setFloat4(FF, cF, IF, KF, sF), this
      }
      setColor3(FF, cF) {
        return this._pipelineContext.setColor3(FF, cF), this
      }
      setColor4(FF, cF, IF) {
        return this._pipelineContext.setColor4(FF, cF, IF), this
      }
      setDirectColor4(FF, cF) {
        return this._pipelineContext.setDirectColor4(FF, cF), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (bF.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, uF.i)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        cF && (AF.e.GetShadersStore(KF)[`${FF}PixelShader`] = cF), IF && (AF.e.GetShadersStore(KF)[`${FF}VertexShader`] = IF)
      }
      static ResetCache() {
        bF._BaseCache = {}
      }
    }
    bF.LogShaderCodeOnCompilationError = !0, bF.PersistentMode = !1, bF.AutomaticallyClearCodeCache = !1, bF._UniqueIdSeed = 0, bF._BaseCache = {}, bF.ShadersStore = AF.e.ShadersStore, bF.IncludesShadersStore = AF.e.IncludesShadersStore
  },
  43606: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF,
      g: () => fF,
      h: () => pF
    });
    var KF = IF(43309),
      sF = IF(40071),
      AF = IF(40106),
      uF = IF(43585);
    const iF = new sF.e,
      bF = new sF.e,
      oF = new sF.e,
      rF = {
        vN: () => {},
        eyeAtCamera: !0
      };

    function GF(FF, cF, IF) {
      const KF = IF.fuF(),
        sF = cF.fuF();
      for (let AF = 0; AF < 16; AF++) KF[AF] = sF[AF];
      return KF[12] -= FF.x, KF[13] -= FF.y, KF[14] -= FF.z, IF.markAsUpdated(), IF
    }

    function kF(FF, cF, IF) {
      return (0, AF.j)(cF, bF), GF(FF, bF, oF), (0, AF.j)(oF, IF), IF
    }

    function QF(FF, cF, IF) {
      if (!rF.eyeAtCamera) return kF(FF, cF, IF);
      const KF = IF.fuF(),
        sF = cF.fuF();
      for (let AF = 0; AF < 16; AF++) KF[AF] = sF[AF];
      return KF[12] = 0, KF[13] = 0, KF[14] = 0, IF.markAsUpdated(), IF
    }

    function YF(FF, cF, IF, KF) {
      return (0, AF.r)(QF(FF, cF, KF), IF, KF), KF
    }

    function zF(FF, cF, IF, KF) {
      return (0, AF.j)(IF, bF), (0, AF.r)(cF, bF, oF), GF(FF, oF, bF), QF(FF, IF, oF), (0, AF.r)(bF, oF, KF), KF
    }

    function BF(FF, cF, IF, KF, sF, uF) {
      return (0, AF.j)(IF, bF), (0, AF.r)(cF, bF, oF), GF(FF, oF, bF), YF(FF, KF, sF, oF), (0, AF.r)(bF, oF, uF), uF
    }

    function JF(FF, cF) {
      const IF = rF.vN();
      if (!IF || iF === cF) return cF;
      iF.updateFlag = cF.updateFlag;
      const KF = IF.floatingOriginOffset;
      switch (FF) {
        case "world":
          return GF(KF, cF, iF);
        case "view":
          return QF(KF, cF, iF);
        case "worldView":
          return zF(KF, cF, IF.getViewMatrix(), iF);
        case "viewProjection":
          return YF(KF, IF.getViewMatrix(), IF.getProjectionMatrix(), iF);
        case "worldViewProjection":
          return BF(KF, cF, IF.getTransformMatrix(), IF.getViewMatrix(), IF.getProjectionMatrix(), iF);
        default:
          if (FF.startsWith("u_")) {
            const sF = FF.toLowerCase();
            if (sF.startsWith("u_worldviewprojection")) return BF(KF, cF, IF.getTransformMatrix(), IF.getViewMatrix(), IF.getProjectionMatrix(), iF);
            if (sF.startsWith("u_viewprojection")) return YF(KF, IF.getViewMatrix(), IF.getProjectionMatrix(), iF);
            if (sF.startsWith("u_worldview")) return zF(KF, cF, IF.getViewMatrix(), iF);
            if (sF.startsWith("u_world")) return GF(KF, cF, iF);
            if (sF.startsWith("u_view")) return QF(KF, cF, iF)
          }
          return cF
      }
    }
    const SF = uF.e,
      VF = KF.d,
      tF = SF.prototype._updateMatrixForUniform,
      RF = KF.d.prototype.setMatrix;

    function pF() {
      KF.d.prototype.setMatrix = RF, VF._setMatrixOverride = void 0, SF.prototype._updateMatrixForUniform = tF, SF.prototype._updateMatrixForUniformOverride = void 0
    }

    function fF() {
      VF.prototype._setMatrixOverride = RF, VF.prototype.setMatrix = function(FF, cF) {
        return this._setMatrixOverride(FF, JF(FF, cF)), this
      }, SF.prototype._updateMatrixForUniformOverride = tF, SF.prototype._updateMatrixForUniform = function(FF, cF) {
        this._updateMatrixForUniformOverride(FF, JF(FF, cF))
      }
    }
  },
  43582: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF,
      h: () => sF
    });
    var KF = IF(43577);

    function sF(FF, cF) {
      cF.WHITEBALANCE && FF.push("whiteBalanceMatrix"), cF.EXPOSURE && FF.push("exposureLinear"), cF.CONTRAST && FF.push("contrast"), cF.COLORGRADING && FF.push("colorTransformSettings"), (cF.VIGNETTE || cF.DITHER) && FF.push("vInverseScreenSize"), cF.VIGNETTE && (FF.push("vignetteSettings1"), FF.push("vignetteSettings2")), cF.COLORCURVES && (0, KF.e)(FF), cF.DITHER && FF.push("ditherIntensity")
    }

    function AF(FF, cF) {
      cF.COLORGRADING && FF.push("txColorTransform")
    }
  },
  43573: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => CF,
      f: () => qF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(40097),
      uF = IF(40184),
      iF = IF(40104),
      bF = IF(40071);
    const oF = [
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
      rF = 1e6 / oF[oF.length - 1][0],
      GF = 150;

    function kF(FF, cF) {
      const IF = Number.isNaN(FF) ? rF : Math.max(FF, rF),
        KF = (0, iF.Clamp)(1e6 / IF, oF[0][0], oF[oF.length - 1][0]);
      let sF = 0,
        AF = oF.length - 1;
      for (; AF - sF > 1;) {
        const FF = sF + AF >> 1;
        oF[FF][0] <= KF ? sF = FF : AF = FF
      }
      const uF = sF,
        [kF, QF, YF, zF] = oF[uF],
        [BF, JF, SF, VF] = oF[uF + 1],
        tF = (KF - kF) / (BF - kF),
        RF = bF.n.Lerp(new bF.n(QF, YF), new bF.n(JF, SF), tF),
        pF = bF.n.Normalize(new bF.n(1, zF)),
        fF = bF.n.Normalize(new bF.n(1, VF)),
        MF = bF.n.Normalize(bF.n.Lerp(pF, fF, tF)),
        eF = (0, iF.Clamp)(cF, -150, GF);
      RF.VoF(MF.scale(eF / 3e3));
      const DF = 2 * RF.x - 8 * RF.y + 4,
        LF = 3 * RF.x / DF,
        CF = 2 * RF.y / DF;
      return new bF.o(LF / CF, 1, (1 - LF - CF) / CF)
    }
    const QF = bF.e.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      YF = bF.e.Invert(QF);

    function zF(FF, cF) {
      const IF = cF > 0 ? FF / cF : 10;
      return (0, iF.Clamp)(IF, .1, 10)
    }

    function BF(FF, cF) {
      const IF = bF.o.TransformNormal(FF, QF),
        KF = bF.o.TransformNormal(cF, QF),
        sF = bF.e.FromArray([zF(KF.x, IF.x), 0, 0, 0, 0, zF(KF.y, IF.y), 0, 0, 0, 0, zF(KF.z, IF.z), 0, 0, 0, 0, 1]);
      return QF.multiply(sF).multiply(YF)
    }
    const JF = new bF.o(.95047, 1, 1.08883),
      SF = bF.e.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(BF(JF, kF(6500, 0))),
      VF = bF.e.Invert(SF),
      tF = bF.o.TransformNormal(new bF.o(1, 1, 1), SF);
    var RF = IF(43481),
      pF = IF(43577);
    let fF = (() => {
      var FF;
      let cF, IF, AF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF = [],
        JF = [],
        SF = [],
        VF = [],
        tF = [],
        fF = [],
        MF = [],
        eF = [],
        DF = [],
        LF = [],
        CF = [],
        xF = [],
        aF = [],
        qF = [],
        PF = [],
        TF = [],
        dF = [],
        XF = [],
        yF = [],
        lF = [],
        HF = [],
        OF = [],
        UF = [],
        hF = [];
      return FF = class {
        constructor() {
          this._dirty = !0, this._tempColor = new uF.e(0, 0, 0, 0), this._globalCurve = new uF.e(0, 0, 0, 0), this._highlightsCurve = new uF.e(0, 0, 0, 0), this._midtonesCurve = new uF.e(0, 0, 0, 0), this._shadowsCurve = new uF.e(0, 0, 0, 0), this._positiveCurve = new uF.e(0, 0, 0, 0), this._negativeCurve = new uF.e(0, 0, 0, 0), this._globalHue = (0, KF.h)(this, BF, 30), this._globalDensity = ((0, KF.h)(this, JF), (0, KF.h)(this, SF, 0)), this._globalSaturation = ((0, KF.h)(this, VF), (0, KF.h)(this, tF, 0)), this._globalExposure = ((0, KF.h)(this, fF), (0, KF.h)(this, MF, 0)), this._highlightsHue = ((0, KF.h)(this, eF), (0, KF.h)(this, DF, 30)), this._highlightsDensity = ((0, KF.h)(this, LF), (0, KF.h)(this, CF, 0)), this._highlightsSaturation = ((0, KF.h)(this, xF), (0, KF.h)(this, aF, 0)), this._highlightsExposure = ((0, KF.h)(this, qF), (0, KF.h)(this, PF, 0)), this._midtonesHue = ((0, KF.h)(this, TF), (0, KF.h)(this, dF, 30)), this._midtonesDensity = ((0, KF.h)(this, XF), (0, KF.h)(this, yF, 0)), this._midtonesSaturation = ((0, KF.h)(this, lF), (0, KF.h)(this, HF, 0)), this._midtonesExposure = ((0, KF.h)(this, OF), (0, KF.h)(this, UF, 0)), this._shadowsHue = ((0, KF.h)(this, hF), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(FF) {
          this._globalHue = FF, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(FF) {
          this._globalDensity = FF, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(FF) {
          this._globalSaturation = FF, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(FF) {
          this._globalExposure = FF, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(FF) {
          this._highlightsHue = FF, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(FF) {
          this._highlightsDensity = FF, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(FF) {
          this._highlightsSaturation = FF, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(FF) {
          this._highlightsExposure = FF, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(FF) {
          this._midtonesHue = FF, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(FF) {
          this._midtonesDensity = FF, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(FF) {
          this._midtonesSaturation = FF, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(FF) {
          this._midtonesExposure = FF, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(FF) {
          this._shadowsHue = FF, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(FF) {
          this._shadowsDensity = FF, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(FF) {
          this._shadowsSaturation = FF, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(FF) {
          this._shadowsExposure = FF, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(cF, IF, KF, sF, AF) {
          null != cF && (cF = FF._Clamp(cF, 0, 360), IF = FF._Clamp(IF, -100, 100), KF = FF._Clamp(KF, -100, 100), sF = FF._Clamp(sF, -100, 100), IF = FF._ApplyColorGradingSliderNonlinear(IF), IF *= .5, sF = FF._ApplyColorGradingSliderNonlinear(sF), IF < 0 && (IF *= -1, cF = (cF + 180) % 360), FF._FromHSBToRef(cF, IF, 50 + .25 * sF, AF), AF.scaleToRef(2, AF), AF.a = 1 + .01 * KF)
        }
        static _ApplyColorGradingSliderNonlinear(FF) {
          FF /= 100;
          let cF = Math.abs(FF);
          return cF = Math.pow(cF, 2), FF < 0 && (cF *= -1), cF *= 100, cF
        }
        static _FromHSBToRef(cF, IF, KF, sF) {
          let AF = FF._Clamp(cF, 0, 360);
          const uF = FF._Clamp(IF / 100, 0, 1),
            iF = FF._Clamp(KF / 100, 0, 1);
          if (0 === uF) sF.r = iF, sF.g = iF, sF.b = iF;
          else {
            AF /= 60;
            const FF = Math.floor(AF),
              cF = AF - FF,
              IF = iF * (1 - uF),
              KF = iF * (1 - uF * cF),
              bF = iF * (1 - uF * (1 - cF));
            switch (FF) {
              case 0:
                sF.r = iF, sF.g = bF, sF.b = IF;
                break;
              case 1:
                sF.r = KF, sF.g = iF, sF.b = IF;
                break;
              case 2:
                sF.r = IF, sF.g = iF, sF.b = bF;
                break;
              case 3:
                sF.r = IF, sF.g = KF, sF.b = iF;
                break;
              case 4:
                sF.r = bF, sF.g = IF, sF.b = iF;
                break;
              default:
                sF.r = iF, sF.g = IF, sF.b = KF
            }
          }
          sF.a = 1
        }
        static _Clamp(FF, cF, IF) {
          return Math.min(Math.max(FF, cF), IF)
        }
        clone() {
          return RF.b.Clone((() => new FF), this)
        }
        serialize() {
          return RF.b.Serialize(this)
        }
        _bind(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), FF && (FF.setFloat4(cF, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), FF.setFloat4(IF, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), FF.setFloat4(KF, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const uF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        cF = [(0, sF.K)()], IF = [(0, sF.K)()], AF = [(0, sF.K)()], iF = [(0, sF.K)()], bF = [(0, sF.K)()], oF = [(0, sF.K)()], rF = [(0, sF.K)()], GF = [(0, sF.K)()], kF = [(0, sF.K)()], QF = [(0, sF.K)()], YF = [(0, sF.K)()], zF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: FF => "_globalHue" in FF,
            get: FF => FF._globalHue,
            set: (FF, cF) => {
              FF._globalHue = cF
            }
          },
          metadata: uF
        }, BF, JF), (0, KF.f)(null, null, IF, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "_globalDensity" in FF,
            get: FF => FF._globalDensity,
            set: (FF, cF) => {
              FF._globalDensity = cF
            }
          },
          metadata: uF
        }, SF, VF), (0, KF.f)(null, null, AF, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: FF => "_globalSaturation" in FF,
            get: FF => FF._globalSaturation,
            set: (FF, cF) => {
              FF._globalSaturation = cF
            }
          },
          metadata: uF
        }, tF, fF), (0, KF.f)(null, null, iF, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: FF => "_globalExposure" in FF,
            get: FF => FF._globalExposure,
            set: (FF, cF) => {
              FF._globalExposure = cF
            }
          },
          metadata: uF
        }, MF, eF), (0, KF.f)(null, null, bF, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: FF => "_highlightsHue" in FF,
            get: FF => FF._highlightsHue,
            set: (FF, cF) => {
              FF._highlightsHue = cF
            }
          },
          metadata: uF
        }, DF, LF), (0, KF.f)(null, null, oF, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "_highlightsDensity" in FF,
            get: FF => FF._highlightsDensity,
            set: (FF, cF) => {
              FF._highlightsDensity = cF
            }
          },
          metadata: uF
        }, CF, xF), (0, KF.f)(null, null, rF, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: FF => "_highlightsSaturation" in FF,
            get: FF => FF._highlightsSaturation,
            set: (FF, cF) => {
              FF._highlightsSaturation = cF
            }
          },
          metadata: uF
        }, aF, qF), (0, KF.f)(null, null, GF, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: FF => "_highlightsExposure" in FF,
            get: FF => FF._highlightsExposure,
            set: (FF, cF) => {
              FF._highlightsExposure = cF
            }
          },
          metadata: uF
        }, PF, TF), (0, KF.f)(null, null, kF, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: FF => "_midtonesHue" in FF,
            get: FF => FF._midtonesHue,
            set: (FF, cF) => {
              FF._midtonesHue = cF
            }
          },
          metadata: uF
        }, dF, XF), (0, KF.f)(null, null, QF, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "_midtonesDensity" in FF,
            get: FF => FF._midtonesDensity,
            set: (FF, cF) => {
              FF._midtonesDensity = cF
            }
          },
          metadata: uF
        }, yF, lF), (0, KF.f)(null, null, YF, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: FF => "_midtonesSaturation" in FF,
            get: FF => FF._midtonesSaturation,
            set: (FF, cF) => {
              FF._midtonesSaturation = cF
            }
          },
          metadata: uF
        }, HF, OF), (0, KF.f)(null, null, zF, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: FF => "_midtonesExposure" in FF,
            get: FF => FF._midtonesExposure,
            set: (FF, cF) => {
              FF._midtonesExposure = cF
            }
          },
          metadata: uF
        }, UF, hF), uF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uF
        })
      })(), FF.PrepareUniforms = pF.e, FF
    })();

    function MF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      FF._bind(cF, IF, KF, sF)
    }
    var eF = IF(43402),
      DF = IF(43582),
      LF = IF(40111);
    let CF = (() => {
        var FF;
        let cF, IF, oF, QF, YF, zF, JF, pF, LF, CF, xF, aF, qF, PF, TF, dF, XF, yF, lF, HF, OF, UF, hF, mF, nF, ZF, jF, NF, wF = [],
          EF = [],
          gF = [],
          WF = [],
          vF = [],
          Fc = [],
          cc = [],
          Ic = [],
          Kc = [],
          sc = [],
          Ac = [],
          uc = [],
          ic = [],
          bc = [],
          oc = [],
          rc = [],
          Gc = [],
          kc = [],
          Qc = [],
          Yc = [],
          zc = [],
          Bc = [],
          Jc = [],
          Sc = [],
          Vc = [],
          tc = [],
          Rc = [],
          pc = [],
          fc = [],
          Mc = [],
          ec = [],
          Dc = [],
          Lc = [],
          Cc = [],
          xc = [],
          ac = [],
          qc = [],
          Pc = [],
          Tc = [],
          dc = [],
          Xc = [],
          yc = [],
          lc = [],
          Hc = [],
          Oc = [],
          Uc = [],
          hc = [],
          mc = [],
          nc = [],
          Zc = [],
          jc = [],
          Nc = [],
          wc = [],
          Ec = [],
          gc = [],
          Wc = [];
        return FF = class {
          constructor() {
            this.colorCurves = (0, KF.h)(this, wF, new fF), this._colorCurvesEnabled = ((0, KF.h)(this, EF), (0, KF.h)(this, gF, !1)), this._colorGradingTexture = ((0, KF.h)(this, WF), (0, KF.h)(this, vF, void 0)), this._colorGradingEnabled = ((0, KF.h)(this, Fc), (0, KF.h)(this, cc, !1)), this._colorGradingWithGreenDepth = ((0, KF.h)(this, Ic), (0, KF.h)(this, Kc, !0)), this._colorGradingBGR = ((0, KF.h)(this, sc), (0, KF.h)(this, Ac, !0)), this._exposure = ((0, KF.h)(this, uc), (0, KF.h)(this, ic, 1)), this._toneMappingEnabled = ((0, KF.h)(this, bc), (0, KF.h)(this, oc, !1)), this._toneMappingType = ((0, KF.h)(this, rc), (0, KF.h)(this, Gc, FF.TONEMAPPING_STANDARD)), this._contrast = ((0, KF.h)(this, kc), (0, KF.h)(this, Qc, 1)), this._whiteBalanceEnabled = ((0, KF.h)(this, Yc), (0, KF.h)(this, zc, !1)), this._temperature = ((0, KF.h)(this, Bc), (0, KF.h)(this, Jc, 6500)), this._tint = ((0, KF.h)(this, Sc), (0, KF.h)(this, Vc, 0)), this._whiteBalanceMatrix = ((0, KF.h)(this, tc), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, KF.h)(this, Rc, 0), this.vignetteCenterX = ((0, KF.h)(this, pc), (0, KF.h)(this, fc, 0)), this.vignetteCenterY = ((0, KF.h)(this, Mc), (0, KF.h)(this, ec, 0)), this.vignetteWeight = ((0, KF.h)(this, Dc), (0, KF.h)(this, Lc, 1.5)), this.vignetteColor = ((0, KF.h)(this, Cc), (0, KF.h)(this, xc, new uF.e(0, 0, 0, 0))), this.vignetteCameraFov = ((0, KF.h)(this, ac), (0, KF.h)(this, qc, .5)), this._vignetteBlendMode = ((0, KF.h)(this, Pc), (0, KF.h)(this, Tc, FF.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, KF.h)(this, dc), (0, KF.h)(this, Xc, !1)), this._ditheringEnabled = ((0, KF.h)(this, yc), (0, KF.h)(this, lc, !1)), this._ditheringIntensity = ((0, KF.h)(this, Hc), (0, KF.h)(this, Oc, 1 / 255)), this._skipFinalColorClamp = ((0, KF.h)(this, Uc), (0, KF.h)(this, hc, !1)), this._applyByPostProcess = ((0, KF.h)(this, mc), (0, KF.h)(this, nc, !1)), this._isEnabled = ((0, KF.h)(this, Zc), (0, KF.h)(this, jc, !0)), this.outputTextureWidth = ((0, KF.h)(this, Nc), (0, KF.h)(this, wc, 0)), this.outputTextureHeight = ((0, KF.h)(this, Ec), (0, KF.h)(this, gc, 0)), this.onUpdateParameters = ((0, KF.h)(this, Wc), new AF.c)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(FF) {
            this._colorCurvesEnabled !== FF && (this._colorCurvesEnabled = FF, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(FF) {
            this._colorGradingTexture !== FF && (this._colorGradingTexture = FF, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(FF) {
            this._colorGradingEnabled !== FF && (this._colorGradingEnabled = FF, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(FF) {
            this._colorGradingWithGreenDepth !== FF && (this._colorGradingWithGreenDepth = FF, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(FF) {
            this._colorGradingBGR !== FF && (this._colorGradingBGR = FF, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(FF) {
            this._exposure !== FF && (this._exposure = FF, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(FF) {
            this._toneMappingEnabled !== FF && (this._toneMappingEnabled = FF, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(FF) {
            this._toneMappingType !== FF && (this._toneMappingType = FF, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(FF) {
            this._contrast !== FF && (this._contrast = FF, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(FF) {
            this._whiteBalanceEnabled !== FF && (this._whiteBalanceEnabled = FF, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(FF) {
            FF = Number.isNaN(FF) ? rF : Math.max(FF, rF), this._temperature !== FF && (this._temperature = FF, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(FF) {
            FF = (0, iF.Clamp)(FF, -150, GF), this._tint !== FF && (this._tint = FF, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(FF, cF) {
              const IF = BF(kF(FF, cF), tF),
                KF = SF.multiply(IF).multiply(VF);
              return bF.e.GetAsMatrix3x3(KF)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(FF) {
            this.vignetteCenterY = FF
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(FF) {
            this.vignetteCenterX = FF
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(FF) {
            this._vignetteBlendMode !== FF && (this._vignetteBlendMode = FF, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(FF) {
            this._vignetteEnabled !== FF && (this._vignetteEnabled = FF, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(FF) {
            this._ditheringEnabled !== FF && (this._ditheringEnabled = FF, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(FF) {
            this._ditheringIntensity !== FF && (this._ditheringIntensity = FF, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(FF) {
            this._skipFinalColorClamp !== FF && (this._skipFinalColorClamp = FF, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(FF) {
            this._applyByPostProcess !== FF && (this._applyByPostProcess = FF, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(FF) {
            this._isEnabled !== FF && (this._isEnabled = FF, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(cF) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return cF.WHITEBALANCE = !1, cF.VIGNETTE = !1, cF.TONEMAPPING = 0, cF.CONTRAST = !1, cF.EXPOSURE = !1, cF.COLORCURVES = !1, cF.COLORGRADING = !1, cF.COLORGRADING3D = !1, cF.DITHER = !1, cF.IMAGEPROCESSING = !1, cF.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(cF.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (cF.WHITEBALANCE = this._whiteBalanceEnabled, cF.VIGNETTE = this.vignetteEnabled, cF.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === FF._VIGNETTEMODE_MULTIPLY, cF.VIGNETTEBLENDMODEOPAQUE = !cF.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case FF.TONEMAPPING_KHR_PBR_NEUTRAL:
                cF.TONEMAPPING = 3;
                break;
              case FF.TONEMAPPING_ACES:
                cF.TONEMAPPING = 2;
                break;
              default:
                cF.TONEMAPPING = 1
            } else cF.TONEMAPPING = 0;
            cF.CONTRAST = 1 !== this.contrast, cF.EXPOSURE = 1 !== this.exposure, cF.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, cF.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, cF.COLORGRADING ? cF.COLORGRADING3D = this.colorGradingTexture.is3D : cF.COLORGRADING3D = !1, cF.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, cF.SAMPLER3DBGRMAP = this.colorGradingBGR, cF.DITHER = this._ditheringEnabled, cF.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, cF.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, cF.IMAGEPROCESSING = cF.WHITEBALANCE || cF.VIGNETTE || !!cF.TONEMAPPING || cF.CONTRAST || cF.EXPOSURE || cF.COLORCURVES || cF.COLORGRADING || cF.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(FF, cF) {
            if (this._whiteBalanceEnabled && FF.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && MF(this.colorCurves, FF), this._vignetteEnabled || this._ditheringEnabled) {
              const IF = 1 / (this.outputTextureWidth || FF.gY().getRenderWidth()),
                KF = 1 / (this.outputTextureHeight || FF.gY().getRenderHeight());
              if (FF.setFloat2("vInverseScreenSize", IF, KF), this._ditheringEnabled && FF.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const sF = null != cF ? cF : KF / IF;
                let AF = Math.tan(.5 * this.vignetteCameraFov),
                  uF = AF * sF;
                const iF = Math.sqrt(uF * AF);
                uF = (0, eF.l)(uF, iF, this.vignetteStretch), AF = (0, eF.l)(AF, iF, this.vignetteStretch), FF.setFloat4("vignetteSettings1", uF, AF, -uF * this.vignetteCenterX, -AF * this.vignetteCenterY);
                const bF = -2 * this.vignetteWeight;
                FF.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, bF)
              }
            }
            if (FF.setFloat("exposureLinear", this.exposure), FF.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              FF.setTexture("txColorTransform", this.colorGradingTexture);
              const cF = this.colorGradingTexture.getSize().height;
              FF.setFloat4("colorTransformSettings", (cF - 1) / cF, .5 / cF, cF, this.colorGradingTexture.level)
            }
          }
          clone() {
            return RF.b.Clone((() => new FF), this)
          }
          serialize() {
            return RF.b.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cF = [(0, sF.h)()], IF = [(0, sF.K)()], oF = [(0, sF.A)("colorGradingTexture")], QF = [(0, sF.K)()], YF = [(0, sF.K)()], zF = [(0, sF.K)()], JF = [(0, sF.K)()], pF = [(0, sF.K)()], LF = [(0, sF.K)()], CF = [(0, sF.K)()], xF = [(0, sF.K)()], aF = [(0, sF.K)()], qF = [(0, sF.K)()], PF = [(0, sF.K)()], TF = [(0, sF.K)()], dF = [(0, sF.K)()], XF = [(0, sF.K)()], yF = [(0, sF.o)()], lF = [(0, sF.K)()], HF = [(0, sF.K)()], OF = [(0, sF.K)()], UF = [(0, sF.K)()], hF = [(0, sF.K)()], mF = [(0, sF.K)()], nF = [(0, sF.K)()], ZF = [(0, sF.K)()], jF = [(0, sF.K)()], NF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: FF => "colorCurves" in FF,
              get: FF => FF.colorCurves,
              set: (FF, cF) => {
                FF.colorCurves = cF
              }
            },
            metadata: AF
          }, wF, EF), (0, KF.f)(null, null, IF, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: FF => "_colorCurvesEnabled" in FF,
              get: FF => FF._colorCurvesEnabled,
              set: (FF, cF) => {
                FF._colorCurvesEnabled = cF
              }
            },
            metadata: AF
          }, gF, WF), (0, KF.f)(null, null, oF, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_colorGradingTexture" in FF,
              get: FF => FF._colorGradingTexture,
              set: (FF, cF) => {
                FF._colorGradingTexture = cF
              }
            },
            metadata: AF
          }, vF, Fc), (0, KF.f)(null, null, QF, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: FF => "_colorGradingEnabled" in FF,
              get: FF => FF._colorGradingEnabled,
              set: (FF, cF) => {
                FF._colorGradingEnabled = cF
              }
            },
            metadata: AF
          }, cc, Ic), (0, KF.f)(null, null, YF, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: FF => "_colorGradingWithGreenDepth" in FF,
              get: FF => FF._colorGradingWithGreenDepth,
              set: (FF, cF) => {
                FF._colorGradingWithGreenDepth = cF
              }
            },
            metadata: AF
          }, Kc, sc), (0, KF.f)(null, null, zF, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: FF => "_colorGradingBGR" in FF,
              get: FF => FF._colorGradingBGR,
              set: (FF, cF) => {
                FF._colorGradingBGR = cF
              }
            },
            metadata: AF
          }, Ac, uc), (0, KF.f)(null, null, JF, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: FF => "_exposure" in FF,
              get: FF => FF._exposure,
              set: (FF, cF) => {
                FF._exposure = cF
              }
            },
            metadata: AF
          }, ic, bc), (0, KF.f)(null, null, pF, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: FF => "_toneMappingEnabled" in FF,
              get: FF => FF._toneMappingEnabled,
              set: (FF, cF) => {
                FF._toneMappingEnabled = cF
              }
            },
            metadata: AF
          }, oc, rc), (0, KF.f)(null, null, LF, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: FF => "_toneMappingType" in FF,
              get: FF => FF._toneMappingType,
              set: (FF, cF) => {
                FF._toneMappingType = cF
              }
            },
            metadata: AF
          }, Gc, kc), (0, KF.f)(null, null, CF, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: FF => "_contrast" in FF,
              get: FF => FF._contrast,
              set: (FF, cF) => {
                FF._contrast = cF
              }
            },
            metadata: AF
          }, Qc, Yc), (0, KF.f)(null, null, xF, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: FF => "_whiteBalanceEnabled" in FF,
              get: FF => FF._whiteBalanceEnabled,
              set: (FF, cF) => {
                FF._whiteBalanceEnabled = cF
              }
            },
            metadata: AF
          }, zc, Bc), (0, KF.f)(null, null, aF, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: FF => "_temperature" in FF,
              get: FF => FF._temperature,
              set: (FF, cF) => {
                FF._temperature = cF
              }
            },
            metadata: AF
          }, Jc, Sc), (0, KF.f)(null, null, qF, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: FF => "_tint" in FF,
              get: FF => FF._tint,
              set: (FF, cF) => {
                FF._tint = cF
              }
            },
            metadata: AF
          }, Vc, tc), (0, KF.f)(null, null, PF, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: FF => "vignetteStretch" in FF,
              get: FF => FF.vignetteStretch,
              set: (FF, cF) => {
                FF.vignetteStretch = cF
              }
            },
            metadata: AF
          }, Rc, pc), (0, KF.f)(null, null, TF, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: FF => "vignetteCenterX" in FF,
              get: FF => FF.vignetteCenterX,
              set: (FF, cF) => {
                FF.vignetteCenterX = cF
              }
            },
            metadata: AF
          }, fc, Mc), (0, KF.f)(null, null, dF, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: FF => "vignetteCenterY" in FF,
              get: FF => FF.vignetteCenterY,
              set: (FF, cF) => {
                FF.vignetteCenterY = cF
              }
            },
            metadata: AF
          }, ec, Dc), (0, KF.f)(null, null, XF, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "vignetteWeight" in FF,
              get: FF => FF.vignetteWeight,
              set: (FF, cF) => {
                FF.vignetteWeight = cF
              }
            },
            metadata: AF
          }, Lc, Cc), (0, KF.f)(null, null, yF, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "vignetteColor" in FF,
              get: FF => FF.vignetteColor,
              set: (FF, cF) => {
                FF.vignetteColor = cF
              }
            },
            metadata: AF
          }, xc, ac), (0, KF.f)(null, null, lF, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: FF => "vignetteCameraFov" in FF,
              get: FF => FF.vignetteCameraFov,
              set: (FF, cF) => {
                FF.vignetteCameraFov = cF
              }
            },
            metadata: AF
          }, qc, Pc), (0, KF.f)(null, null, HF, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "_vignetteBlendMode" in FF,
              get: FF => FF._vignetteBlendMode,
              set: (FF, cF) => {
                FF._vignetteBlendMode = cF
              }
            },
            metadata: AF
          }, Tc, dc), (0, KF.f)(null, null, OF, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: FF => "_vignetteEnabled" in FF,
              get: FF => FF._vignetteEnabled,
              set: (FF, cF) => {
                FF._vignetteEnabled = cF
              }
            },
            metadata: AF
          }, Xc, yc), (0, KF.f)(null, null, UF, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: FF => "_ditheringEnabled" in FF,
              get: FF => FF._ditheringEnabled,
              set: (FF, cF) => {
                FF._ditheringEnabled = cF
              }
            },
            metadata: AF
          }, lc, Hc), (0, KF.f)(null, null, hF, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: FF => "_ditheringIntensity" in FF,
              get: FF => FF._ditheringIntensity,
              set: (FF, cF) => {
                FF._ditheringIntensity = cF
              }
            },
            metadata: AF
          }, Oc, Uc), (0, KF.f)(null, null, mF, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: FF => "_skipFinalColorClamp" in FF,
              get: FF => FF._skipFinalColorClamp,
              set: (FF, cF) => {
                FF._skipFinalColorClamp = cF
              }
            },
            metadata: AF
          }, hc, mc), (0, KF.f)(null, null, nF, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: FF => "_applyByPostProcess" in FF,
              get: FF => FF._applyByPostProcess,
              set: (FF, cF) => {
                FF._applyByPostProcess = cF
              }
            },
            metadata: AF
          }, nc, Zc), (0, KF.f)(null, null, ZF, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: FF => "_isEnabled" in FF,
              get: FF => FF._isEnabled,
              set: (FF, cF) => {
                FF._isEnabled = cF
              }
            },
            metadata: AF
          }, jc, Nc), (0, KF.f)(null, null, jF, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: FF => "outputTextureWidth" in FF,
              get: FF => FF.outputTextureWidth,
              set: (FF, cF) => {
                FF.outputTextureWidth = cF
              }
            },
            metadata: AF
          }, wc, Ec), (0, KF.f)(null, null, NF, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "outputTextureHeight" in FF,
              get: FF => FF.outputTextureHeight,
              set: (FF, cF) => {
                FF.outputTextureHeight = cF
              }
            },
            metadata: AF
          }, gc, Wc), AF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AF
          })
        })(), FF.TONEMAPPING_STANDARD = 0, FF.TONEMAPPING_ACES = 1, FF.TONEMAPPING_KHR_PBR_NEUTRAL = 2, FF.PrepareUniforms = DF.h, FF.PrepareSamplers = DF.d, FF._VIGNETTEMODE_MULTIPLY = 0, FF._VIGNETTEMODE_OPAQUE = 1, FF
      })(),
      xF = !1;

    function aF(FF) {
      const cF = RF.b.Parse((() => new CF), FF, null, null);
      return void 0 !== FF.vignetteCentreX && (cF.vignetteCenterX = FF.vignetteCentreX), void 0 !== FF.vignetteCentreY && (cF.vignetteCenterY = FF.vignetteCentreY), cF
    }

    function qF() {
      xF || (xF = !0, CF.Parse = aF, RF.b._ImageProcessingConfigurationParser = aF, (0, LF.i)("BABYLON.ImageProcessingConfiguration", CF))
    }
  },
  43585: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(41720),
      sF = IF(43558);
    class AF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 ? arguments[3] : void 0,
          sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          AF = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = FF, this._noUBO = !FF.supportsUniformBuffers || sF, this._dynamic = IF, this._name = KF ?? "no-name", this._data = cF || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === AF && this._engine._features.trackUbosInFrame || !0 === AF) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.dIF = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.dIF = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(FF) {
        let cF;
        if (cF = FF <= 2 ? FF : 4, this._uniformLocationPointer % cF !== 0) {
          const FF = this._uniformLocationPointer;
          this._uniformLocationPointer += cF - this._uniformLocationPointer % cF;
          const IF = this._uniformLocationPointer - FF;
          for (let cF = 0; cF < IF; cF++) this._data.push(0)
        }
      }
      addUniform(FF, cF) {
        let IF, KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (KF > 0 && "number" === typeof cF && (this._uniformArraySizes[FF] = {
            strideSize: cF,
            arraySize: KF
          }), void 0 === this._uniformLocations[FF] && (this._uniformNames.push(FF), !this._noUBO)) {
          if (KF > 0) {
            if (cF instanceof Array) throw "addUniform should not be use with Array in UBO: " + FF;
            if (this._fillAlignment(4), 16 == cF) cF *= KF;
            else {
              cF = cF * KF + (4 - cF) * KF
            }
            IF = [];
            for (let FF = 0; FF < cF; FF++) IF.push(0)
          } else {
            if (cF instanceof Array) IF = cF, cF = IF.length;
            else {
              IF = [];
              for (let FF = 0; FF < cF; FF++) IF.push(0)
            }
            this._fillAlignment(cF)
          }
          this._uniformSizes[FF] = cF, this._uniformLocations[FF] = this._uniformLocationPointer, this._uniformLocationPointer += cF;
          for (let FF = 0; FF < cF; FF++) this._data.push(IF[FF]);
          this._needSync = !0
        }
      }
      addMatrix(FF, cF) {
        this.addUniform(FF, Array.prototype.slice.call(cF.fuF()))
      }
      addFloat2(FF, cF, IF) {
        const KF = [cF, IF];
        this.addUniform(FF, KF)
      }
      addFloat3(FF, cF, IF, KF) {
        const sF = [cF, IF, KF];
        this.addUniform(FF, sF)
      }
      addColor3(FF, cF) {
        const IF = [cF.r, cF.g, cF.b];
        this.addUniform(FF, IF)
      }
      addColor4(FF, cF, IF) {
        const KF = [cF.r, cF.g, cF.b, IF];
        this.addUniform(FF, KF)
      }
      addVector3(FF, cF) {
        const IF = [cF.x, cF.y, cF.z];
        this.addUniform(FF, IF)
      }
      addMatrix3x3(FF) {
        this.addUniform(FF, 12)
      }
      addMatrix2x2(FF) {
        this.addUniform(FF, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const FF = [];
        let cF = 0;
        for (const IF in this._uniformLocations)
          if (FF.push(IF), 10 === ++cF) break;
        return FF.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const FF of this._ownerListsBySlot.values()) this._removeOwnerBacklink(FF);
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
      set name(FF) {
        this._name = FF
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(FF, cF) {
        for (let IF = 0; IF < FF.length; ++IF)
          if (FF[IF] !== cF[IF]) return !1;
        return !0
      }
      _copyBuffer(FF, cF) {
        for (let IF = 0; IF < FF.length; ++IF) cF[IF] = FF[IF]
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
      _updateOwnerKeyed(FF) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let cF = this._slotByOwner.get(FF);
        if (void 0 === cF && (cF = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(FF, cF), this._ownerCount++, FF._uniformBuffersWithOwnedSlot || (FF._uniformBuffersWithOwnedSlot = []), FF._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(cF, FF._uniformBuffersWithOwnedSlot)), this._slotGeneration[cF] === this._dataGeneration) return this._bufferIndex = cF, this._buffer = this._buffers[cF][0], this.bindUniformBuffer(), this._slotFrameId[cF] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const IF = this._buffers[cF][1];
        this._slotFrameId[cF] === this._currentFrameId && IF && !this._buffersEqual(this._bufferData, IF) && (cF = this._takeFreeSlot(!1)), this._bufferIndex = cF, this._buffer = this._buffers[cF][0], this.bindUniformBuffer();
        const KF = this._buffers[cF][1];
        KF && this._buffersEqual(this._bufferData, KF) || (KF && this._copyBuffer(this._bufferData, KF), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[cF] = this._currentFrameId, this._slotGeneration[cF] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(FF) {
        for (let IF = 0; IF < this._freeSlots.length; ++IF) {
          const cF = this._freeSlots[IF];
          if (this._slotFrameId[cF] !== this._currentFrameId) return FF && (this._freeSlots[IF] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), cF
        }
        this._rebuild();
        const cF = this._buffers.length - 1;
        return FF || this._freeSlots.push(cF), cF
      }
      _releaseOwnerSlot(FF) {
        const cF = this._slotByOwner?.get(FF);
        if (void 0 === cF) return;
        this._slotByOwner.delete(FF);
        const IF = this._ownerListsBySlot.get(cF);
        IF && (this._removeOwnerBacklink(IF), this._ownerListsBySlot.delete(cF)), this._ownerCount--, this._freeSlots.push(cF)
      }
      _removeOwnerBacklink(FF) {
        const cF = FF.indexOf(this); - 1 !== cF && (FF[cF] = FF[FF.length - 1], FF.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(FF, cF, IF) {
        this._checkNewFrame();
        let sF = this._uniformLocations[FF];
        if (void 0 === sF) {
          if (this._buffer) return void KF.e.Error("Cannot add an uniform after UBO has been created. uniformName=" + FF);
          this.addUniform(FF, IF), sF = this._uniformLocations[FF]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let FF = 0; FF < IF; FF++) this._bufferData[sF + FF] = cF[FF];
          this._dataGeneration++
        } else {
          let FF = !1;
          for (let KF = 0; KF < IF; KF++)(16 === IF && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[sF + KF] !== Math.fround(cF[KF])) && (FF = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[sF + KF] = cF[KF]);
          this._needSync = this._needSync || FF, FF && this._dataGeneration++
        }
      }
      updateUniformArray(FF, cF, IF) {
        this._checkNewFrame();
        const AF = this._uniformLocations[FF];
        if (void 0 === AF) return void KF.e.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const uF = this._uniformArraySizes[FF];
        if (this._dynamic) {
          for (let FF = 0; FF < IF; FF++) this._bufferData[AF + FF] = cF[FF];
          this._dataGeneration++
        } else {
          let FF = !1,
            KF = 0,
            iF = 0;
          for (let bF = 0; bF < IF; bF++)
            if (this._bufferData[AF + 4 * iF + KF] !== sF.l.FloatRound(cF[bF]) && (FF = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[AF + 4 * iF + KF] = cF[bF]), KF++, KF === uF.strideSize) {
              for (; KF < 4; KF++) this._bufferData[AF + 4 * iF + KF] = 0;
              KF = 0, iF++
            } this._needSync = this._needSync || FF, FF && this._dataGeneration++
        }
      }
      _cacheMatrix(FF, cF) {
        this._checkNewFrame();
        const IF = this._valueCache[FF],
          KF = cF.updateFlag;
        return (void 0 === IF || IF !== KF) && (this._valueCache[FF] = KF, !0)
      }
      _updateMatrix3x3ForUniform(FF, cF) {
        for (let IF = 0; IF < 3; IF++) AF._TempBuffer[4 * IF] = cF[3 * IF], AF._TempBuffer[4 * IF + 1] = cF[3 * IF + 1], AF._TempBuffer[4 * IF + 2] = cF[3 * IF + 2], AF._TempBuffer[4 * IF + 3] = 0;
        this.updateUniform(FF, AF._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(FF, cF) {
        this._currentEffect.setMatrix3x3(FF, cF)
      }
      _updateMatrix2x2ForEffect(FF, cF) {
        this._currentEffect.setMatrix2x2(FF, cF)
      }
      _updateMatrix2x2ForUniform(FF, cF) {
        for (let IF = 0; IF < 2; IF++) AF._TempBuffer[4 * IF] = cF[2 * IF], AF._TempBuffer[4 * IF + 1] = cF[2 * IF + 1], AF._TempBuffer[4 * IF + 2] = 0, AF._TempBuffer[4 * IF + 3] = 0;
        this.updateUniform(FF, AF._TempBuffer, 8)
      }
      _updateFloatForEffect(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(FF + IF, cF)
      }
      _updateFloatForUniform(FF, cF) {
        AF._TempBuffer[0] = cF, this.updateUniform(FF, AF._TempBuffer, 1)
      }
      _updateFloat2ForEffect(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(FF + KF, cF, IF)
      }
      _updateFloat2ForUniform(FF, cF, IF) {
        AF._TempBuffer[0] = cF, AF._TempBuffer[1] = IF, this.updateUniform(FF, AF._TempBuffer, 2)
      }
      _updateFloat3ForEffect(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(FF + sF, cF, IF, KF)
      }
      _updateFloat3ForUniform(FF, cF, IF, KF) {
        AF._TempBuffer[0] = cF, AF._TempBuffer[1] = IF, AF._TempBuffer[2] = KF, this.updateUniform(FF, AF._TempBuffer, 3)
      }
      _updateFloat4ForEffect(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(FF + AF, cF, IF, KF, sF)
      }
      _updateFloat4ForUniform(FF, cF, IF, KF, sF) {
        AF._TempBuffer[0] = cF, AF._TempBuffer[1] = IF, AF._TempBuffer[2] = KF, AF._TempBuffer[3] = sF, this.updateUniform(FF, AF._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[FF]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(FF + IF, cF);
            break;
          case 3:
            this._currentEffect.setFloatArray3(FF + IF, cF);
            break;
          case 4:
            this._currentEffect.setFloatArray4(FF + IF, cF);
            break;
          default:
            this._currentEffect.setFloatArray(FF + IF, cF)
        }
      }
      _updateFloatArrayForUniform(FF, cF) {
        this.updateUniformArray(FF, cF, cF.length)
      }
      _updateArrayForEffect(FF, cF) {
        this._currentEffect.setArray(FF, cF)
      }
      _updateArrayForUniform(FF, cF) {
        this.updateUniformArray(FF, cF, cF.length)
      }
      _updateIntArrayForEffect(FF, cF) {
        this._currentEffect.setIntArray(FF, cF)
      }
      _updateIntArrayForUniform(FF, cF) {
        AF._TempBufferInt32View.set(cF), this.updateUniformArray(FF, AF._TempBuffer, cF.length)
      }
      _updateUIntArrayForEffect(FF, cF) {
        this._currentEffect.setUIntArray(FF, cF)
      }
      _updateUIntArrayForUniform(FF, cF) {
        AF._TempBufferUInt32View.set(cF), this.updateUniformArray(FF, AF._TempBuffer, cF.length)
      }
      _updateMatrixForEffect(FF, cF) {
        this._currentEffect.setMatrix(FF, cF)
      }
      _updateMatrixForUniform(FF, cF) {
        this._cacheMatrix(FF, cF) && this.updateUniform(FF, cF.fuF(), 16)
      }
      _updateMatricesForEffect(FF, cF) {
        this._currentEffect.setMatrices(FF, cF)
      }
      _updateMatricesForUniform(FF, cF) {
        this.updateUniform(FF, cF, cF.length)
      }
      _updateVector3ForEffect(FF, cF) {
        this._currentEffect.setVector3(FF, cF)
      }
      _updateVector3ForUniform(FF, cF) {
        AF._TempBuffer[0] = cF.x, AF._TempBuffer[1] = cF.y, AF._TempBuffer[2] = cF.z, this.updateUniform(FF, AF._TempBuffer, 3)
      }
      _updateVector4ForEffect(FF, cF) {
        this._currentEffect.setVector4(FF, cF)
      }
      _updateVector4ForUniform(FF, cF) {
        AF._TempBuffer[0] = cF.x, AF._TempBuffer[1] = cF.y, AF._TempBuffer[2] = cF.z, AF._TempBuffer[3] = cF.w, this.updateUniform(FF, AF._TempBuffer, 4)
      }
      _updateColor3ForEffect(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(FF + IF, cF)
      }
      _updateColor3ForUniform(FF, cF) {
        AF._TempBuffer[0] = cF.r, AF._TempBuffer[1] = cF.g, AF._TempBuffer[2] = cF.b, this.updateUniform(FF, AF._TempBuffer, 3)
      }
      _updateColor4ForEffect(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(FF + KF, cF, IF)
      }
      _updateDirectColor4ForEffect(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(FF + IF, cF)
      }
      _updateColor4ForUniform(FF, cF, IF) {
        AF._TempBuffer[0] = cF.r, AF._TempBuffer[1] = cF.g, AF._TempBuffer[2] = cF.b, AF._TempBuffer[3] = IF, this.updateUniform(FF, AF._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(FF, cF) {
        AF._TempBuffer[0] = cF.r, AF._TempBuffer[1] = cF.g, AF._TempBuffer[2] = cF.b, AF._TempBuffer[3] = cF.a, this.updateUniform(FF, AF._TempBuffer, 4)
      }
      _updateIntForEffect(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(FF + IF, cF)
      }
      _updateIntForUniform(FF, cF) {
        AF._TempBufferInt32View[0] = cF, this.updateUniform(FF, AF._TempBuffer, 1)
      }
      _updateInt2ForEffect(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(FF + KF, cF, IF)
      }
      _updateInt2ForUniform(FF, cF, IF) {
        AF._TempBufferInt32View[0] = cF, AF._TempBufferInt32View[1] = IF, this.updateUniform(FF, AF._TempBuffer, 2)
      }
      _updateInt3ForEffect(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(FF + sF, cF, IF, KF)
      }
      _updateInt3ForUniform(FF, cF, IF, KF) {
        AF._TempBufferInt32View[0] = cF, AF._TempBufferInt32View[1] = IF, AF._TempBufferInt32View[2] = KF, this.updateUniform(FF, AF._TempBuffer, 3)
      }
      _updateInt4ForEffect(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(FF + AF, cF, IF, KF, sF)
      }
      _updateInt4ForUniform(FF, cF, IF, KF, sF) {
        AF._TempBufferInt32View[0] = cF, AF._TempBufferInt32View[1] = IF, AF._TempBufferInt32View[2] = KF, AF._TempBufferInt32View[3] = sF, this.updateUniform(FF, AF._TempBuffer, 4)
      }
      _updateUIntForEffect(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(FF + IF, cF)
      }
      _updateUIntForUniform(FF, cF) {
        AF._TempBufferUInt32View[0] = cF, this.updateUniform(FF, AF._TempBuffer, 1)
      }
      _updateUInt2ForEffect(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(FF + KF, cF, IF)
      }
      _updateUInt2ForUniform(FF, cF, IF) {
        AF._TempBufferUInt32View[0] = cF, AF._TempBufferUInt32View[1] = IF, this.updateUniform(FF, AF._TempBuffer, 2)
      }
      _updateUInt3ForEffect(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(FF + sF, cF, IF, KF)
      }
      _updateUInt3ForUniform(FF, cF, IF, KF) {
        AF._TempBufferUInt32View[0] = cF, AF._TempBufferUInt32View[1] = IF, AF._TempBufferUInt32View[2] = KF, this.updateUniform(FF, AF._TempBuffer, 3)
      }
      _updateUInt4ForEffect(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(FF + AF, cF, IF, KF, sF)
      }
      _updateUInt4ForUniform(FF, cF, IF, KF, sF) {
        AF._TempBufferUInt32View[0] = cF, AF._TempBufferUInt32View[1] = IF, AF._TempBufferUInt32View[2] = KF, AF._TempBufferUInt32View[3] = sF, this.updateUniform(FF, AF._TempBuffer, 4)
      }
      setTexture(FF, cF) {
        this._currentEffect.setTexture(FF, cF)
      }
      setTextureArray(FF, cF) {
        this._currentEffect.setTextureArray(FF, cF)
      }
      bindTexture(FF, cF) {
        this._currentEffect._bindTexture(FF, cF)
      }
      updateUniformDirectly(FF, cF) {
        this.updateUniform(FF, cF, cF.length), this.update()
      }
      bindToEffect(FF, cF) {
        this._currentEffect = FF, this._currentEffectName = cF
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(FF) {
        if (!this._buffers) return this._buffer === FF;
        for (let cF = 0; cF < this._buffers.length; ++cF) {
          if (this._buffers[cF][0] === FF) return this._bufferIndex = cF, this._buffer = FF, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[cF][1] && (this._bufferData.set(this._buffers[cF][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(FF) {
        return void 0 !== this._uniformLocations[FF]
      }
      dispose() {
        if (this._noUBO) return;
        const FF = this._engine._uniformBuffers,
          cF = FF.indexOf(this);
        if (-1 !== cF && (FF[cF] = FF[FF.length - 1], FF.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let FF = 0; FF < this._buffers.length; ++FF) {
            const cF = this._buffers[FF][0];
            this._engine._releaseBuffer(cF)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    AF._MAX_UNIFORM_SIZE = 256, AF._TempBuffer = new Float32Array(AF._MAX_UNIFORM_SIZE), AF._TempBufferInt32View = new Int32Array(AF._TempBuffer.buffer), AF._TempBufferUInt32View = new Uint32Array(AF._TempBuffer.buffer)
  },
  43384: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF
    });
    var KF = IF(43393);
    class sF extends KF.b {
      constructor(FF) {
        super(), this._buffer = FF
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  43471: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => bF,
      d: () => oF
    });
    const KF = "__bjs_serializable__",
      sF = new WeakMap;

    function AF(FF, cF) {
      return Object.prototype.hasOwnProperty.call(FF, cF)
    }
    const uF = function() {
      let FF = Symbol.metadata;
      return FF || (FF = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: FF
      })), FF
    }();

    function iF(FF) {
      return "function" === typeof FF ? FF : FF?.constructor
    }

    function bF(FF) {
      if (!FF) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(uF)}) polyfill must run before decorated classes are evaluated.`);
      return AF(FF, KF) || (FF[KF] = {}), FF[KF]
    }

    function oF(FF) {
      const cF = iF(FF),
        IF = cF ? cF[uF] : void 0;
      if (!IF) return {};
      const bF = sF.get(IF);
      if (bF) return bF;
      const oF = {},
        rF = [];
      let GF = IF;
      for (; GF;) rF.push(GF), GF = Object.getPrototypeOf(GF);
      for (const sF of rF)
        if (AF(sF, KF)) {
          const FF = sF[KF];
          for (const cF in FF) oF[cF] = FF[cF]
        } return sF.set(IF, oF), oF
    }
  },
  43467: (FF, cF, IF) => {
    IF.d(cF, {
      A: () => iF,
      E: () => rF,
      I: () => GF,
      K: () => uF,
      c: () => VF,
      d: () => AF,
      f: () => SF,
      h: () => QF,
      k: () => bF,
      o: () => YF,
      q: () => oF,
      r: () => BF,
      u: () => kF,
      x: () => zF
    });
    var KF = IF(43471);

    function sF(FF, cF) {
      return (IF, sF) => {
        if (!sF.metadata) return;
        const AF = String(sF.name),
          uF = (0, KF.b)(sF.metadata);
        uF[AF] || (uF[AF] = {
          type: FF,
          sourceName: cF
        })
      }
    }

    function AF(FF) {
      return function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (IF, KF) => {
          const sF = cF || "_" + String(KF.name);
          return {
            init(FF) {
              return void 0 === FF && sF in this || (this[sF] = FF), FF
            },
            get() {
              return this[sF]
            },
            set(cF) {
              "function" === typeof this[sF]?.equals && this[sF].equals(cF) || this[sF] !== cF && (this[sF] = cF, this[FF]())
            }
          }
        }
      }(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function uF(FF) {
      return sF(0, FF)
    }

    function iF(FF) {
      return sF(1, FF)
    }

    function bF(FF) {
      return sF(2, FF)
    }

    function oF(FF) {
      return sF(3, FF)
    }

    function rF(FF) {
      return sF(4, FF)
    }

    function GF(FF) {
      return sF(5, FF)
    }

    function kF(FF) {
      return sF(6, FF)
    }

    function QF(FF) {
      return sF(7, FF)
    }

    function YF(FF) {
      return sF(8, FF)
    }

    function zF(FF) {
      return sF(10, FF)
    }

    function BF(FF) {
      return sF(12, FF)
    }

    function JF(FF, cF, IF) {
      const KF = String(cF.name);
      let sF = null;
      const AF = function() {
        if (null === sF) {
          sF = FF, "undefined" !== typeof _native && _native[KF] && (sF = IF(_native[KF], FF));
          const uF = this && (cF.static ? this : Object.getPrototypeOf(this));
          uF?.[KF] === AF && (uF[KF] = sF)
        }
        for (var uF = arguments.length, iF = new Array(uF), bF = 0; bF < uF; bF++) iF[bF] = arguments[bF];
        return sF.apply(this, iF)
      };
      return AF
    }

    function SF(FF, cF) {
      return JF(FF, cF, (FF => FF))
    }

    function VF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (IF, KF) => {
        const sF = cF || "_" + String(KF.name);
        return {
          get() {
            return this[sF]?.value
          },
          set(cF) {
            "function" === typeof this[sF]?.value?.equals && this[sF].value.equals(cF) || this[sF].value !== cF && (this[sF].value = cF, this[FF]())
          }
        }
      }
    }
    SF.filter = function(FF) {
      return (cF, IF) => JF(cF, IF, ((cF, IF) => function() {
        for (var KF = arguments.length, sF = new Array(KF), AF = 0; AF < KF; AF++) sF[AF] = arguments[AF];
        return FF(...sF) ? cF(...sF) : IF.apply(this, sF)
      }))
    }
  },
  43481: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => oF
    });
    var KF = IF(43351),
      sF = IF(43486),
      AF = IF(40184),
      uF = IF(40071),
      iF = IF(43471);
    const bF = function(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const AF = FF();
      sF.d && sF.d.HasTags(cF) && sF.d.AddTagsTo(AF, sF.d.GetTags(cF, !0));
      const uF = (0, iF.d)(AF),
        bF = {};
      for (const sF in uF) {
        const FF = uF[sF],
          iF = cF[sF],
          rF = FF.type;
        if (void 0 !== iF && null !== iF && ("uniqueId" !== sF || oF.AllowLoadingUniqueId)) switch (rF) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof iF.slice ? AF[sF] = iF.slice() : AF[sF] = iF;
            break;
          case 1:
            KF.cloneTexturesOnlyOnce && bF[iF.uniqueId] ? AF[sF] = bF[iF.uniqueId] : (AF[sF] = IF || iF.isRenderTarget ? iF : iF.clone(), bF[iF.uniqueId] = AF[sF]);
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
            AF[sF] = IF ? iF : iF.clone()
        }
      }
      return AF
    };
    class oF {
      static AppendSerializedAnimations(FF, cF) {
        if (FF.animations) {
          cF.animations = [];
          for (let IF = 0; IF < FF.animations.length; IF++) {
            const KF = FF.animations[IF];
            cF.animations.push(KF.serialize())
          }
        }
      }
      static Serialize(FF, cF) {
        cF || (cF = {}), sF.d && (cF.tags = sF.d.GetTags(FF));
        const IF = (0, iF.d)(FF);
        for (const KF in IF) {
          const sF = IF[KF],
            AF = sF.sourceName || KF,
            uF = sF.type,
            iF = FF[KF];
          if (void 0 !== iF && null !== iF && ("uniqueId" !== KF || oF.AllowLoadingUniqueId)) switch (uF) {
            case 0:
              Array.isArray(iF) ? cF[AF] = iF.slice() : cF[AF] = iF;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              cF[AF] = iF.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              cF[AF] = iF.fuF();
              break;
            case 6:
            case 11:
              cF[AF] = iF.id
          }
        }
        return cF
      }
      static ParseProperties(FF, cF, IF, KF) {
        KF || (KF = "");
        const sF = (0, iF.d)(cF);
        for (const iF in sF) {
          const bF = sF[iF],
            rF = FF[bF.sourceName || iF],
            GF = bF.type;
          if (void 0 !== rF && null !== rF && ("uniqueId" !== iF || oF.AllowLoadingUniqueId)) {
            const FF = cF;
            switch (GF) {
              case 0:
                FF[iF] = rF;
                break;
              case 1:
                IF && (FF[iF] = oF._TextureParser(rF, IF, KF));
                break;
              case 2:
                FF[iF] = AF.d.FromArray(rF);
                break;
              case 3:
                FF[iF] = oF._FresnelParametersParser(rF);
                break;
              case 4:
                FF[iF] = uF.n.FromArray(rF);
                break;
              case 5:
                FF[iF] = uF.o.FromArray(rF);
                break;
              case 6:
                IF && (FF[iF] = IF.getLastMeshById(rF));
                break;
              case 7:
                FF[iF] = oF._ColorCurvesParser(rF);
                break;
              case 8:
                FF[iF] = AF.e.FromArray(rF);
                break;
              case 9:
                FF[iF] = oF._ImageProcessingConfigurationParser(rF);
                break;
              case 10:
                FF[iF] = uF.h.FromArray(rF);
                break;
              case 11:
                IF && (FF[iF] = IF.getCameraById(rF));
                break;
              case 12:
                FF[iF] = uF.e.FromArray(rF);
                break;
              case 13:
                FF[iF] = uF.r.FromArray(rF)
            }
          }
        }
      }
      static Parse(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const AF = FF();
        return sF.d && sF.d.AddTagsTo(AF, cF.tags), oF.ParseProperties(cF, AF, IF, KF), AF
      }
      static Clone(FF, cF) {
        return bF(FF, cF, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(FF, cF) {
        return bF(FF, cF, !0)
      }
    }
    oF.AllowLoadingUniqueId = !1, oF._ImageProcessingConfigurationParser = FF => {
      throw (0, KF.j)("ImageProcessingConfiguration")
    }, oF._FresnelParametersParser = FF => {
      throw (0, KF.j)("FresnelParameters")
    }, oF._ColorCurvesParser = FF => {
      throw (0, KF.j)("ColorCurves")
    }, oF._TextureParser = (FF, cF, IF) => {
      throw (0, KF.j)("Texture")
    }
  },
  43413: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF
    });
    var KF = IF(43371);
    class sF {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = sF.Enabled, this._lastSecValueCount++
      }
      addCount(FF, cF) {
        sF.Enabled && (this._current += FF, this._hasCurrentValue = !0, cF && this._fetchResult())
      }
      beginMonitoring() {
        sF.Enabled && (this._startMonitoringTime = KF.e.Now)
      }
      endMonitoring() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!sF.Enabled) return;
        FF && this.fetchNewFrame();
        const cF = KF.e.Now;
        this._current = cF - this._startMonitoringTime, this._hasCurrentValue = !0, FF && this._fetchResult()
      }
      lG() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const FF = KF.e.Now;
        FF - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = FF, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    sF.Enabled = !0
  },
  43571: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      f: () => KF
    });
    class KF {
      constructor(FF) {
        this.length = 0, this.data = new Array(FF), this._id = KF._GlobalId++
      }
      push(FF) {
        this.data[this.length++] = FF, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(FF) {
        for (let cF = 0; cF < this.length; cF++) FF(this.data[cF])
      }
      sort(FF) {
        this.data.sort(FF)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(FF) {
        if (0 !== FF.length) {
          this.length + FF.length > this.data.length && (this.data.length = 2 * (this.length + FF.length));
          for (let cF = 0; cF < FF.length; cF++) this.data[this.length++] = (FF.data || FF)[cF]
        }
      }
      indexOf(FF) {
        const cF = this.data.indexOf(FF);
        return cF >= this.length ? -1 : cF
      }
      contains(FF) {
        return -1 !== this.indexOf(FF)
      }
    }
    KF._GlobalId = 0;
    class sF extends KF {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(FF) {
        super.push(FF), FF.__smartArrayFlags || (FF.__smartArrayFlags = {}), FF.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(FF) {
        return (!FF.__smartArrayFlags || FF.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(FF), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(FF) {
        if (0 !== FF.length) {
          this.length + FF.length > this.data.length && (this.data.length = 2 * (this.length + FF.length));
          for (let cF = 0; cF < FF.length; cF++) {
            const IF = (FF.data || FF)[cF];
            this.pushNoDuplicate(IF)
          }
        }
      }
    }
  },
  43486: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    class KF {
      static Eval(FF, cF) {
        return "true" === (FF = FF.match(/\([^()]*\)/g) ? FF.replace(/\([^()]*\)/g, (FF => (FF = FF.slice(1, FF.length - 1), KF._HandleParenthesisContent(FF, cF)))) : KF._HandleParenthesisContent(FF, cF)) || "false" !== FF && KF.Eval(FF, cF)
      }
      static _HandleParenthesisContent(FF, cF) {
        let IF;
        cF = cF || (FF => "true" === FF);
        const sF = FF.split("||");
        for (const AF in sF)
          if (Object.prototype.hasOwnProperty.call(sF, AF)) {
            let FF = KF._SimplifyNegation(sF[AF].trim());
            const uF = FF.split("&&");
            if (uF.length > 1)
              for (let sF = 0; sF < uF.length; ++sF) {
                const AF = KF._SimplifyNegation(uF[sF].trim());
                if (IF = "true" !== AF && "false" !== AF ? "!" === AF[0] ? !cF(AF.substring(1)) : cF(AF) : "true" === AF, !IF) {
                  FF = "false";
                  break
                }
              }
            if (IF || "true" === FF) {
              IF = !0;
              break
            }
            IF = "true" !== FF && "false" !== FF ? "!" === FF[0] ? !cF(FF.substring(1)) : cF(FF) : "true" === FF
          } return IF ? "true" : "false"
      }
      static _SimplifyNegation(FF) {
        return "!true" === (FF = (FF = FF.replace(/^[\s!]+/, (FF => (FF = FF.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? FF = "false" : "!false" === FF && (FF = "true"), FF
      }
    }
    class sF {
      static EnableFor(FF) {
        FF._tags = FF._tags || {}, FF.hasTags = () => sF.HasTags(FF), FF.addTags = cF => sF.AddTagsTo(FF, cF), FF.removeTags = cF => sF.RemoveTagsFrom(FF, cF), FF.matchesTagsQuery = cF => sF.MatchesQuery(FF, cF)
      }
      static DisableFor(FF) {
        delete FF._tags, delete FF.hasTags, delete FF.addTags, delete FF.removeTags, delete FF.matchesTagsQuery
      }
      static HasTags(FF) {
        if (!FF._tags) return !1;
        const cF = FF._tags;
        for (const IF in cF)
          if (Object.prototype.hasOwnProperty.call(cF, IF)) return !0;
        return !1
      }
      static GetTags(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!FF._tags) return null;
        if (cF) {
          const cF = [];
          for (const IF in FF._tags) Object.prototype.hasOwnProperty.call(FF._tags, IF) && !0 === FF._tags[IF] && cF.push(IF);
          return cF.join(" ")
        }
        return FF._tags
      }
      static AddTagsTo(FF, cF) {
        if (!cF) return;
        if ("string" !== typeof cF) return;
        const IF = cF.split(" ");
        for (const KF of IF) sF._AddTagTo(FF, KF)
      }
      static _AddTagTo(FF, cF) {
        "" !== (cF = cF.trim()) && "true" !== cF && "false" !== cF && (cF.match(/[\s]/) || cF.match(/^([!]|([|]|[&]){2})/) || (sF.EnableFor(FF), FF._tags[cF] = !0))
      }
      static RemoveTagsFrom(FF, cF) {
        if (!sF.HasTags(FF)) return;
        const IF = cF.split(" ");
        for (const KF in IF) sF._RemoveTagFrom(FF, IF[KF])
      }
      static _RemoveTagFrom(FF, cF) {
        delete FF._tags[cF]
      }
      static MatchesQuery(FF, cF) {
        return void 0 === cF || ("" === cF ? sF.HasTags(FF) : KF.Eval(cF, (cF => sF.HasTags(FF) && FF._tags[cF])))
      }
    }
  },
  43600: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(43592),
      sF = IF(40097);
    class AF {
      constructor(FF) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new sF.c, this._scene = FF
      }
      _prepareBuffers() {
        if (this._vertexBuffers[KF.o.PositionKind]) return;
        const FF = [];
        FF.push(1, 1), FF.push(-1, 1), FF.push(-1, -1), FF.push(1, -1), this._vertexBuffers[KF.o.PositionKind] = new KF.o(this._scene.gY(), FF, KF.o.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const FF = [];
        FF.push(0), FF.push(1), FF.push(2), FF.push(0), FF.push(2), FF.push(3), this._indexBuffer = this._scene.gY().createIndexBuffer(FF)
      }
      _getActivePostProcesses(FF) {
        const cF = this._activePostProcesses;
        cF.length = 0;
        for (let IF = 0; IF < FF.length; IF++) {
          const KF = FF[IF];
          KF && cF.push(KF)
        }
        return cF
      }
      _rebuild() {
        const FF = this._vertexBuffers[KF.o.PositionKind];
        FF && (FF._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const IF = this._scene.activeCamera;
        return !!IF && (cF = cF || this._getActivePostProcesses(IF._postProcesses), !(!cF || 0 === cF.length || !this._scene.postProcessesEnabled) && (cF[0].activate(IF, FF, null !== cF && void 0 !== cF), !0))
      }
      directRender(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FF.length;
        const iF = this._scene.gY();
        for (let bF = 0; bF < uF; bF++) {
          bF < FF.length - 1 ? FF[bF + 1].activate(this._scene.activeCamera || this._scene, cF?.texture) : (cF ? iF.bindFramebuffer(cF, KF, void 0, void 0, IF, sF) : AF || iF.restoreDefaultFramebuffer(), iF._debugInsertMarker?.(`post process ${FF[bF].name} output`));
          const uF = FF[bF],
            oF = uF.apply();
          oF && (uF.onBeforeRenderObservable.notifyObservers(oF), this._prepareBuffers(), iF.bindBuffers(this._vertexBuffers, this._indexBuffer, oF), iF.drawElementsType(0, 0, 6), uF.onAfterRenderObservable.notifyObservers(oF))
        }
        iF.setDepthBuffer(!0), iF.setDepthWrite(!0)
      }
      _finalizeFrame(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const AF = this._scene.activeCamera;
        if (!AF) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (KF = KF || this._getActivePostProcesses(AF._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const uF = this._scene.gY();
        for (let iF = 0, bF = KF.length; iF < bF; iF++) {
          const oF = KF[iF];
          if (iF < bF - 1 ? oF._outputTexture = KF[iF + 1].activate(AF, cF?.texture) : (cF ? (uF.bindFramebuffer(cF, IF, void 0, void 0, sF), oF._outputTexture = cF) : (uF.restoreDefaultFramebuffer(), oF._outputTexture = null), uF._debugInsertMarker?.(`post process ${KF[iF].name} output`)), FF) break;
          const rF = oF.apply();
          rF && (oF.onBeforeRenderObservable.notifyObservers(rF), this._prepareBuffers(), uF.bindBuffers(this._vertexBuffers, this._indexBuffer, rF), uF.drawElementsType(0, 0, 6), oF.onAfterRenderObservable.notifyObservers(rF))
        }
        uF.setDepthBuffer(!0), uF.setDepthWrite(!0), uF.setAlphaMode(0)
      }
      dispose() {
        const FF = this._vertexBuffers[KF.o.PositionKind];
        FF && (FF.dispose(), this._vertexBuffers[KF.o.PositionKind] = null), this._indexBuffer && (this._scene.gY()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  43614: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF
    });
    var KF = IF(43571),
      sF = IF(40071);
    const AF = [],
      uF = [];
    let iF = !1;

    function bF(FF, cF) {
      for (; FF.length < cF;) FF.push(void 0)
    }
    class oF {
      set opaqueSortCompareFn(FF) {
        this._opaqueSortCompareFn = FF || oF.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(FF) {
        this._alphaTestSortCompareFn = FF || oF.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(FF) {
        this._transparentSortCompareFn = FF || oF.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = FF, this._opaqueSubMeshes = new KF.f(256), this._transparentSubMeshes = new KF.f(256), this._alphaTestSubMeshes = new KF.f(256), this._depthOnlySubMeshes = new KF.f(256), this._particleSystems = new KF.f(256), this._spriteManagers = new KF.f(256), this._empty = !0, this._edgesRenderers = new KF.d(16), this.disableDepthPrePass = !1, this._scene = cF, this.opaqueSortCompareFn = IF, this.alphaTestSortCompareFn = sF, this.transparentSortCompareFn = AF
      }
      render(FF, cF, IF, KF) {
        let sF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          iF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          bF = arguments.length > 8 ? arguments[8] : void 0;
        if (FF) return void FF(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const oF = this._scene.gY();
        sF && 0 !== this._depthOnlySubMeshes.length && (oF.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), oF.setColorWrite(!0)), AF && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), uF && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const rF = oF.getStencilBuffer();
        if (oF.setStencilBuffer(!1), cF && this._renderSprites(), IF && this._renderParticles(KF), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), iF && (bF || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (oF.setStencilBuffer(rF), bF) bF(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const FF = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            FF.length && this._renderTransparent(FF)
          } else this._renderTransparent(this._transparentSubMeshes);
          oF.setAlphaMode(0)
        }
        if (oF.setStencilBuffer(!1), AF && this._edgesRenderers.length) {
          for (let FF = 0; FF < this._edgesRenderers.length; FF++) this._edgesRenderers.data[FF].render();
          oF.setAlphaMode(0)
        }
        oF.setStencilBuffer(rF)
      }
      _renderOpaqueSorted(FF) {
        oF._RenderSorted(FF, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(FF) {
        oF._RenderSorted(FF, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(FF) {
        oF._RenderSorted(FF, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(FF, cF, IF, KF, AF) {
        let rF, GF = 0;
        const kF = IF ? IF.globalPosition : oF._ZeroVector;
        if (KF && cF !== oF.PainterSortCompare)
          for (; GF < FF.length; GF++) rF = FF.data[GF], rF._alphaIndex = rF.getMesh().alphaIndex, rF._distanceToCamera = sF.o.Distance(rF.iW().foF.centerWorld, kF);
        const QF = FF.length;
        let YF = FF.data;
        const zF = QF !== YF.length && !iF;
        if (zF) {
          for (iF = !0, bF(uF, QF), GF = 0; GF < QF; GF++) uF[GF] = YF[GF];
          YF = uF
        } else QF !== YF.length && (YF = YF.slice(0, QF));
        try {
          cF && oF._StableSort(YF, QF, cF), oF._DrawSorted(YF, QF, KF, AF)
        } finally {
          zF && (uF.fill(void 0, 0, QF), iF = !1)
        }
      }
      static _DrawSorted(FF, cF, IF, KF) {
        let sF;
        const AF = FF[0].getMesh().vN();
        for (let uF = 0; uF < cF; uF++) {
          if (sF = FF[uF], AF._activeMeshesFrozenButKeepClipping && !sF.isInFrustum(AF._frustumPlanes)) continue;
          let cF = !1;
          if (IF) {
            const FF = sF.Kz();
            if (FF && FF.needDepthPrePass && !KF) {
              cF = !0;
              const IF = FF.vN().gY();
              IF.setColorWrite(!1), IF.setAlphaMode(0), sF.render(!1), IF.setColorWrite(!0)
            }
          }
          const iF = sF._renderingMesh;
          !cF && iF._renderRunFollower(sF, IF) || sF.render(IF)
        }
      }
      static _StableSort(FF, cF, IF) {
        for (let KF = 0; KF < cF; KF += 16) {
          const sF = Math.min(KF + 16, cF);
          for (let cF = KF + 1; cF < sF; cF++) {
            const sF = FF[cF];
            let AF = KF,
              uF = cF;
            for (; AF < uF;) {
              const cF = AF + uF >>> 1;
              IF(sF, FF[cF]) < 0 ? uF = cF : AF = cF + 1
            }
            for (let IF = cF; IF > AF; IF--) FF[IF] = FF[IF - 1];
            FF[AF] = sF
          }
        }
        if (!(cF <= 16)) {
          bF(AF, cF);
          try {
            let KF = FF,
              sF = AF;
            for (let FF = 16; FF < cF; FF *= 2) {
              for (let uF = 0; uF < cF; uF += 2 * FF) {
                const AF = Math.min(uF + FF, cF),
                  iF = Math.min(uF + 2 * FF, cF);
                let bF = uF,
                  oF = AF,
                  rF = uF;
                if (AF < iF && IF(KF[AF], KF[AF - 1]) < 0)
                  for (; bF < AF && oF < iF;) sF[rF++] = IF(KF[oF], KF[bF]) < 0 ? KF[oF++] : KF[bF++];
                for (; bF < AF;) sF[rF++] = KF[bF++];
                for (; oF < iF;) sF[rF++] = KF[oF++]
              }
              const AF = sF;
              sF = KF, KF = AF
            }
            if (KF !== FF)
              for (let IF = 0; IF < cF; IF++) FF[IF] = KF[IF]
          } finally {
            AF.fill(void 0, 0, cF)
          }
        }
      }
      static defaultTransparentSortCompare(FF, cF) {
        return FF._alphaIndex > cF._alphaIndex ? 1 : FF._alphaIndex < cF._alphaIndex ? -1 : oF.backToFrontSortCompare(FF, cF)
      }
      static backToFrontSortCompare(FF, cF) {
        return FF._distanceToCamera < cF._distanceToCamera ? 1 : FF._distanceToCamera > cF._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(FF, cF) {
        return FF._distanceToCamera < cF._distanceToCamera ? -1 : FF._distanceToCamera > cF._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(FF, cF) {
        const IF = FF.getMesh(),
          KF = cF.getMesh();
        return IF.material && KF.material ? IF.material.uniqueId - KF.material.uniqueId : IF.uniqueId - KF.uniqueId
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
      dispatch(FF, cF, IF) {
        void 0 === cF && (cF = FF.getMesh()), void 0 === IF && (IF = FF.Kz()), null !== IF && void 0 !== IF && (IF.needAlphaBlendingForMesh(cF) ? this._transparentSubMeshes.push(FF) : IF.needAlphaTestingForMesh(cF) ? (IF.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(FF), this._alphaTestSubMeshes.push(FF)) : (IF.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(FF), this._opaqueSubMeshes.push(FF)), cF._renderingGroup = this, cF._edgesRenderer && cF.isEnabled() && cF.isVisible && cF._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(cF._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(FF) {
        this._spriteManagers.push(FF), this._empty = !1
      }
      dispatchParticles(FF) {
        this._particleSystems.push(FF), this._empty = !1
      }
      _renderParticles(FF) {
        if (0 === this._particleSystems.length) return;
        const cF = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let IF = 0; IF < this._particleSystems.length; IF++) {
          const KF = this._particleSystems.data[IF];
          if (0 === (cF && cF.layerMask & KF.layerMask)) continue;
          const sF = KF.emitter;
          sF.position && FF && -1 === FF.indexOf(sF) || this._scene._activeParticles.addCount(KF.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const FF = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let cF = 0; cF < this._spriteManagers.length; cF++) {
          const IF = this._spriteManagers.data[cF];
          0 !== (FF && FF.layerMask & IF.layerMask) && IF.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    oF._ZeroVector = sF.o.Zero()
  },
  43608: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(43614);
    class sF {}
    class AF {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(FF) {
        this._disableDepthPrePass = FF;
        for (const cF of this._renderingGroups) cF.disableDepthPrePass = FF
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(FF) {
        FF !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = FF, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const FF of this._scene.meshes)
          if (FF.dL)
            for (const cF of FF.dL) cF._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const FF of this._scene.spriteManagers) FF._wasDispatched = !1;
        for (const FF of this._scene.uC) FF._wasDispatched = !1
      }
      constructor(FF) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new sF, this._maintainStateBetweenFrames = !1, this._scene = FF;
        for (let cF = AF.MIN_RENDERINGGROUPS; cF < AF.MAX_RENDERINGGROUPS; cF++) this._autoClearDepthStencil[cF] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(FF) {
        const cF = FF || 0;
        return this._prepareRenderingGroup(cF), this._renderingGroups[cF]
      }
      _clearDepthStencilBuffer() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.gY().clear(null, !1, FF, cF), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(FF, cF, IF, KF) {
        let sF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          uF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          iF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          bF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          oF = arguments.length > 8 ? arguments[8] : void 0,
          rF = arguments.length > 9 ? arguments[9] : void 0;
        const GF = this._renderingGroupInfo;
        GF.bB = this._scene, GF.camera = this._scene.activeCamera, GF.renderingManager = this;
        const kF = rF ?? this._scene.spriteManagers;
        if (kF && KF)
          for (let AF = 0; AF < kF.length; AF++) {
            const FF = kF[AF];
            this.dispatchSprites(FF)
          }
        for (let QF = AF.MIN_RENDERINGGROUPS; QF < AF.MAX_RENDERINGGROUPS; QF++) {
          this._depthStencilBufferAlreadyCleaned = QF === AF.MIN_RENDERINGGROUPS;
          const rF = this._renderingGroups[QF];
          if (!rF || rF._empty) continue;
          const kF = 1 << QF;
          if (GF.renderingGroupId = QF, this._scene.onBeforeRenderingGroupObservable.notifyObservers(GF, kF), AF.AUTOCLEAR) {
            const FF = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(QF) : this._autoClearDepthStencil[QF];
            FF && FF.autoClear && this._clearDepthStencilBuffer(FF.depth, FF.stencil)
          }
          for (let FF = 0, cF = this._scene._beforeRenderingGroupDrawStage; FF < cF.length; FF++) {
            cF[FF].action(QF)
          }
          rF.render(FF, KF, IF, cF, sF, uF, iF, bF, oF);
          for (let FF = 0, cF = this._scene._afterRenderingGroupDrawStage; FF < cF.length; FF++) {
            cF[FF].action(QF)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(GF, kF)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let FF = AF.MIN_RENDERINGGROUPS; FF < AF.MAX_RENDERINGGROUPS; FF++) {
            const cF = this._renderingGroups[FF];
            cF && cF.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let FF = AF.MIN_RENDERINGGROUPS; FF < AF.MAX_RENDERINGGROUPS; FF++) {
            const cF = this._renderingGroups[FF];
            cF && cF.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let FF = AF.MIN_RENDERINGGROUPS; FF < AF.MAX_RENDERINGGROUPS; FF++) {
          const cF = this._renderingGroups[FF];
          cF && cF.dispose()
        }
      }
      _prepareRenderingGroup(FF) {
        void 0 === this._renderingGroups[FF] && (this._renderingGroups[FF] = new KF.c(FF, this._scene, this._customOpaqueSortCompareFn[FF], this._customAlphaTestSortCompareFn[FF], this._customTransparentSortCompareFn[FF]), this._renderingGroups[FF].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(FF) {
        this.maintainStateBetweenFrames && FF._wasDispatched || (FF._wasDispatched = !0, this.getRenderingGroup(FF.renderingGroupId).dispatchSprites(FF))
      }
      dispatchParticles(FF) {
        this.maintainStateBetweenFrames && FF._wasDispatched || (FF._wasDispatched = !0, this.getRenderingGroup(FF.renderingGroupId).dispatchParticles(FF))
      }
      dispatch(FF, cF, IF) {
        void 0 === cF && (cF = FF.getMesh()), this.maintainStateBetweenFrames && FF._wasDispatched || (FF._wasDispatched = !0, this.getRenderingGroup(cF.renderingGroupId).dispatch(FF, cF, IF))
      }
      setRenderingOrder(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[FF] = cF, this._customAlphaTestSortCompareFn[FF] = IF, this._customTransparentSortCompareFn[FF] = KF, this._renderingGroups[FF]) {
          const cF = this._renderingGroups[FF];
          cF.opaqueSortCompareFn = this._customOpaqueSortCompareFn[FF], cF.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[FF], cF.transparentSortCompareFn = this._customTransparentSortCompareFn[FF]
        }
      }
      setRenderingAutoClearDepthStencil(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[FF] = {
          autoClear: cF,
          depth: IF,
          stencil: KF
        }
      }
      getAutoClearDepthStencilSetup(FF) {
        return this._autoClearDepthStencil[FF]
      }
    }
    AF.MAX_RENDERINGGROUPS = 4, AF.MIN_RENDERINGGROUPS = 0, AF.AUTOCLEAR = !0
  },
  43378: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    class KF {
      constructor(FF) {
        this._supportBlendParametersPerTarget = FF, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(FF) {
        this.setAlphaBlend(FF)
      }
      setAlphaBlend(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[cF] !== FF && (FF ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[cF] = FF, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(FF, cF, IF, KF) {
        this._blendConstants[0] === FF && this._blendConstants[1] === cF && this._blendConstants[2] === IF && this._blendConstants[3] === KF || (this._blendConstants[0] = FF, this._blendConstants[1] = cF, this._blendConstants[2] = IF, this._blendConstants[3] = KF, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(FF, cF, IF, KF) {
        const sF = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[sF + 0] === FF && this._blendFunctionParameters[sF + 1] === cF && this._blendFunctionParameters[sF + 2] === IF && this._blendFunctionParameters[sF + 3] === KF || (this._blendFunctionParameters[sF + 0] = FF, this._blendFunctionParameters[sF + 1] = cF, this._blendFunctionParameters[sF + 2] = IF, this._blendFunctionParameters[sF + 3] = KF, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(FF, cF) {
        const IF = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[IF + 0] === FF && this._blendEquationParameters[IF + 1] === cF || (this._blendEquationParameters[IF + 0] = FF, this._blendEquationParameters[IF + 1] = cF, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== cF && (this._numTargets = cF, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== IF && (this._blendDisabledTargetsMask = IF, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (FF.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === cF || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (cF > 1 && 0 !== IF && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & IF) ? FF.enable(FF.BLEND) : FF.disable(FF.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (FF.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (FF.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const KF = FF;
        if (this._isAlphaBlendDirty) {
          for (let sF = 0; sF < cF; sF++) {
            const cF = sF < this._numTargetEnabled ? sF : 0;
            this._alphaBlend[cF] && 0 === (IF & 1 << sF) ? KF.enableIndexed(FF.BLEND, sF) : KF.disableIndexed(FF.BLEND, sF)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let FF = 0; FF < cF; FF++) {
            const cF = FF < this._numTargetEnabled ? 4 * FF : 0;
            KF.blendFuncSeparateIndexed(FF, this._blendFunctionParameters[cF + 0], this._blendFunctionParameters[cF + 1], this._blendFunctionParameters[cF + 2], this._blendFunctionParameters[cF + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let FF = 0; FF < cF; FF++) {
            const cF = FF < this._numTargetEnabled ? 2 * FF : 0;
            KF.blendEquationSeparateIndexed(FF, this._blendEquationParameters[cF + 0], this._blendEquationParameters[cF + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(FF, cF) {
        let IF = 32774;
        switch (FF) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, cF);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, cF);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, cF);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, cF);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, cF);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, cF);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, cF);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, cF);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, cF);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, cF);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, cF);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, cF);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, cF);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, cF);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, cF);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, cF);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, cF), IF = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, cF), IF = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, cF);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, cF)
        }
        this.setAlphaEquationParameters(IF, IF, cF)
      }
    }
  },
  43644: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    class KF {}
    KF._IsPickingAvailable = !1
  },
  43549: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => iI,
      g: () => AI
    });
    var KF = IF(43558),
      sF = IF(43358),
      AF = IF(43371),
      uF = IF(40097),
      iF = IF(43571);
    class bF {
      constructor() {
        this._count = 0, this._data = {}
      }
      vy(FF) {
        this.clear(), FF.forEach(((FF, cF) => this.add(FF, cF)))
      }
      get(FF) {
        const cF = this._data[FF];
        if (void 0 !== cF) return cF
      }
      getOrAddWithFactory(FF, cF) {
        let IF = this.get(FF);
        return void 0 !== IF || (IF = cF(FF), IF && this.add(FF, IF)), IF
      }
      getOrAdd(FF, cF) {
        const IF = this.get(FF);
        return void 0 !== IF ? IF : (this.add(FF, cF), cF)
      }
      contains(FF) {
        return void 0 !== this._data[FF]
      }
      add(FF, cF) {
        return void 0 === this._data[FF] && (this._data[FF] = cF, ++this._count, !0)
      }
      set(FF, cF) {
        return void 0 !== this._data[FF] && (this._data[FF] = cF, !0)
      }
      getAndRemove(FF) {
        const cF = this.get(FF);
        return void 0 !== cF ? (delete this._data[FF], --this._count, cF) : null
      }
      remove(FF) {
        return !!this.contains(FF) && (delete this._data[FF], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(FF) {
        for (const cF in this._data) {
          FF(cF, this._data[cF])
        }
      }
      first(FF) {
        for (const cF in this._data) {
          const IF = FF(cF, this._data[cF]);
          if (IF) return IF
        }
        return null
      }
    }
    var oF = IF(43486),
      rF = IF(40071),
      GF = IF(43573),
      kF = IF(43585),
      QF = IF(43589);
    class YF {
      constructor(FF, cF, IF, KF, sF, AF) {
        this.source = FF, this.pointerX = cF, this.pointerY = IF, this.meshUnderPointer = KF, this.sourceEvent = sF, this.additionalData = AF
      }
      static CreateNew(FF, cF, IF) {
        const KF = FF.vN();
        return new YF(FF, KF.pointerX, KF.pointerY, KF.meshUnderPointer || FF, cF, IF)
      }
      static CreateNewFromSprite(FF, cF, IF, KF) {
        return new YF(FF, cF.pointerX, cF.pointerY, cF.meshUnderPointer, IF, KF)
      }
      static CreateNewFromScene(FF, cF) {
        return new YF(null, FF.pointerX, FF.pointerY, FF.meshUnderPointer, cF)
      }
      static CreateNewFromPrimitive(FF, cF, IF, KF) {
        return new YF(FF, cF.x, cF.y, null, IF, KF)
      }
    }
    var zF = IF(43600),
      BF = IF(43606),
      JF = IF(43608),
      SF = IF(43620),
      VF = IF(43328),
      tF = IF(40093),
      RF = IF(43351),
      pF = IF(43623);
    class fF {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const FF in fF.Triggers)
          if (Object.prototype.hasOwnProperty.call(fF.Triggers, FF)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const FF in fF.Triggers)
          if (Object.prototype.hasOwnProperty.call(fF.Triggers, FF)) {
            const cF = parseInt(FF);
            if (cF >= 1 && cF <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(FF) {
        for (const cF in fF.Triggers)
          if (Object.prototype.hasOwnProperty.call(fF.Triggers, cF)) {
            if (parseInt(cF) === FF) return !0
          } return !1
      }
    }
    fF.Triggers = {};
    var MF, eF, DF, LF, CF, xF, aF, qF = IF(43628);
    ! function(FF) {
      FF[FF.Generic = 0] = "Generic", FF[FF.Keyboard = 1] = "Keyboard", FF[FF.Mouse = 2] = "Mouse", FF[FF.Touch = 3] = "Touch", FF[FF.DualShock = 4] = "DualShock", FF[FF.Xbox = 5] = "Xbox", FF[FF.Switch = 6] = "Switch", FF[FF.DualSense = 7] = "DualSense"
    }(MF || (MF = {})),
    function(FF) {
      FF[FF.Horizontal = 0] = "Horizontal", FF[FF.Vertical = 1] = "Vertical", FF[FF.LeftClick = 2] = "LeftClick", FF[FF.MiddleClick = 3] = "MiddleClick", FF[FF.RightClick = 4] = "RightClick", FF[FF.BrowserBack = 5] = "BrowserBack", FF[FF.BrowserForward = 6] = "BrowserForward", FF[FF.MouseWheelX = 7] = "MouseWheelX", FF[FF.MouseWheelY = 8] = "MouseWheelY", FF[FF.MouseWheelZ = 9] = "MouseWheelZ", FF[FF.Move = 12] = "Move"
    }(eF || (eF = {})),
    function(FF) {
      FF[FF.Horizontal = 0] = "Horizontal", FF[FF.Vertical = 1] = "Vertical", FF[FF.LeftClick = 2] = "LeftClick", FF[FF.MiddleClick = 3] = "MiddleClick", FF[FF.RightClick = 4] = "RightClick", FF[FF.BrowserBack = 5] = "BrowserBack", FF[FF.BrowserForward = 6] = "BrowserForward", FF[FF.MouseWheelX = 7] = "MouseWheelX", FF[FF.MouseWheelY = 8] = "MouseWheelY", FF[FF.MouseWheelZ = 9] = "MouseWheelZ", FF[FF.DeltaHorizontal = 10] = "DeltaHorizontal", FF[FF.DeltaVertical = 11] = "DeltaVertical"
    }(DF || (DF = {})),
    function(FF) {
      FF[FF.Cross = 0] = "Cross", FF[FF.Circle = 1] = "Circle", FF[FF.Square = 2] = "Square", FF[FF.Triangle = 3] = "Triangle", FF[FF.L1 = 4] = "L1", FF[FF.R1 = 5] = "R1", FF[FF.L2 = 6] = "L2", FF[FF.R2 = 7] = "R2", FF[FF.Share = 8] = "Share", FF[FF.Options = 9] = "Options", FF[FF.L3 = 10] = "L3", FF[FF.R3 = 11] = "R3", FF[FF.DPadUp = 12] = "DPadUp", FF[FF.DPadDown = 13] = "DPadDown", FF[FF.DPadLeft = 14] = "DPadLeft", FF[FF.DPadRight = 15] = "DPadRight", FF[FF.Home = 16] = "Home", FF[FF.TouchPad = 17] = "TouchPad", FF[FF.LStickXAxis = 18] = "LStickXAxis", FF[FF.LStickYAxis = 19] = "LStickYAxis", FF[FF.RStickXAxis = 20] = "RStickXAxis", FF[FF.RStickYAxis = 21] = "RStickYAxis"
    }(LF || (LF = {})),
    function(FF) {
      FF[FF.Cross = 0] = "Cross", FF[FF.Circle = 1] = "Circle", FF[FF.Square = 2] = "Square", FF[FF.Triangle = 3] = "Triangle", FF[FF.L1 = 4] = "L1", FF[FF.R1 = 5] = "R1", FF[FF.L2 = 6] = "L2", FF[FF.R2 = 7] = "R2", FF[FF.Create = 8] = "Create", FF[FF.Options = 9] = "Options", FF[FF.L3 = 10] = "L3", FF[FF.R3 = 11] = "R3", FF[FF.DPadUp = 12] = "DPadUp", FF[FF.DPadDown = 13] = "DPadDown", FF[FF.DPadLeft = 14] = "DPadLeft", FF[FF.DPadRight = 15] = "DPadRight", FF[FF.Home = 16] = "Home", FF[FF.TouchPad = 17] = "TouchPad", FF[FF.LStickXAxis = 18] = "LStickXAxis", FF[FF.LStickYAxis = 19] = "LStickYAxis", FF[FF.RStickXAxis = 20] = "RStickXAxis", FF[FF.RStickYAxis = 21] = "RStickYAxis"
    }(CF || (CF = {})),
    function(FF) {
      FF[FF.A = 0] = "A", FF[FF.B = 1] = "B", FF[FF.X = 2] = "X", FF[FF.Y = 3] = "Y", FF[FF.LB = 4] = "LB", FF[FF.RB = 5] = "RB", FF[FF.LT = 6] = "LT", FF[FF.RT = 7] = "RT", FF[FF.Back = 8] = "Back", FF[FF.Start = 9] = "Start", FF[FF.LS = 10] = "LS", FF[FF.RS = 11] = "RS", FF[FF.DPadUp = 12] = "DPadUp", FF[FF.DPadDown = 13] = "DPadDown", FF[FF.DPadLeft = 14] = "DPadLeft", FF[FF.DPadRight = 15] = "DPadRight", FF[FF.Home = 16] = "Home", FF[FF.LStickXAxis = 17] = "LStickXAxis", FF[FF.LStickYAxis = 18] = "LStickYAxis", FF[FF.RStickXAxis = 19] = "RStickXAxis", FF[FF.RStickYAxis = 20] = "RStickYAxis"
    }(xF || (xF = {})),
    function(FF) {
      FF[FF.B = 0] = "B", FF[FF.A = 1] = "A", FF[FF.Y = 2] = "Y", FF[FF.X = 3] = "X", FF[FF.L = 4] = "L", FF[FF.R = 5] = "R", FF[FF.ZL = 6] = "ZL", FF[FF.ZR = 7] = "ZR", FF[FF.Minus = 8] = "Minus", FF[FF.Plus = 9] = "Plus", FF[FF.LS = 10] = "LS", FF[FF.RS = 11] = "RS", FF[FF.DPadUp = 12] = "DPadUp", FF[FF.DPadDown = 13] = "DPadDown", FF[FF.DPadLeft = 14] = "DPadLeft", FF[FF.DPadRight = 15] = "DPadRight", FF[FF.Home = 16] = "Home", FF[FF.Capture = 17] = "Capture", FF[FF.LStickXAxis = 18] = "LStickXAxis", FF[FF.LStickYAxis = 19] = "LStickYAxis", FF[FF.RStickXAxis = 20] = "RStickXAxis", FF[FF.RStickYAxis = 21] = "RStickYAxis"
    }(aF || (aF = {}));
    var PF = IF(43637);
    class TF {
      static CreateDeviceEvent(FF, cF, IF, KF, sF, AF, uF) {
        switch (FF) {
          case MF.Keyboard:
            return this._CreateKeyboardEvent(IF, KF, sF, AF);
          case MF.Mouse:
            if (IF === eF.MouseWheelX || IF === eF.MouseWheelY || IF === eF.MouseWheelZ) return this._CreateWheelEvent(FF, cF, IF, KF, sF, AF);
          case MF.Touch:
            return this._CreatePointerEvent(FF, cF, IF, KF, sF, AF, uF);
          default:
            throw `Unable to generate event for device ${MF[FF]}`
        }
      }
      static _CreatePointerEvent(FF, cF, IF, KF, sF, AF, uF) {
        const iF = this._CreateMouseEvent(FF, cF, IF, KF, sF, AF);
        FF === MF.Mouse ? (iF.deviceType = MF.Mouse, iF.pointerId = 1, iF.pointerType = "mouse") : (iF.deviceType = MF.Touch, iF.pointerId = uF ?? cF, iF.pointerType = "touch");
        let bF = 0;
        return bF += sF.pollInput(FF, cF, eF.LeftClick), bF += 2 * sF.pollInput(FF, cF, eF.RightClick), bF += 4 * sF.pollInput(FF, cF, eF.MiddleClick), iF.buttons = bF, IF === eF.Move ? iF.type = "pointermove" : IF >= eF.LeftClick && IF <= eF.RightClick && (iF.type = 1 === KF ? "pointerdown" : "pointerup", iF.button = IF - 2), iF
      }
      static _CreateWheelEvent(FF, cF, IF, KF, sF, AF) {
        const uF = this._CreateMouseEvent(FF, cF, IF, KF, sF, AF);
        switch (uF.pointerId = 1, uF.type = "wheel", uF.deltaMode = PF.e.DOM_DELTA_PIXEL, uF.deltaX = 0, uF.deltaY = 0, uF.deltaZ = 0, IF) {
          case eF.MouseWheelX:
            uF.deltaX = KF;
            break;
          case eF.MouseWheelY:
            uF.deltaY = KF;
            break;
          case eF.MouseWheelZ:
            uF.deltaZ = KF
        }
        return uF
      }
      static _CreateMouseEvent(FF, cF, IF, KF, sF, AF) {
        const uF = this._CreateEvent(AF),
          iF = sF.pollInput(FF, cF, eF.Horizontal),
          bF = sF.pollInput(FF, cF, eF.Vertical);
        return AF ? (uF.movementX = 0, uF.movementY = 0, uF.offsetX = uF.movementX - AF.getBoundingClientRect().x, uF.offsetY = uF.movementY - AF.getBoundingClientRect().y) : (uF.movementX = sF.pollInput(FF, cF, 10), uF.movementY = sF.pollInput(FF, cF, 11), uF.offsetX = 0, uF.offsetY = 0), this._CheckNonCharacterKeys(uF, sF), uF.clientX = iF, uF.clientY = bF, uF.x = iF, uF.y = bF, uF.deviceType = FF, uF.deviceSlot = cF, uF.inputIndex = IF, uF
      }
      static _CreateKeyboardEvent(FF, cF, IF, KF) {
        const sF = this._CreateEvent(KF);
        return this._CheckNonCharacterKeys(sF, IF), sF.deviceType = MF.Keyboard, sF.deviceSlot = 0, sF.inputIndex = FF, sF.type = 1 === cF ? "keydown" : "keyup", sF.key = String.fromCharCode(FF), sF.keyCode = FF, sF
      }
      static _CheckNonCharacterKeys(FF, cF) {
        const IF = cF.isDeviceAvailable(MF.Keyboard),
          KF = IF && 1 === cF.pollInput(MF.Keyboard, 0, 18),
          sF = IF && 1 === cF.pollInput(MF.Keyboard, 0, 17),
          AF = IF && (1 === cF.pollInput(MF.Keyboard, 0, 91) || 1 === cF.pollInput(MF.Keyboard, 0, 92) || 1 === cF.pollInput(MF.Keyboard, 0, 93)),
          uF = IF && 1 === cF.pollInput(MF.Keyboard, 0, 16);
        FF.altKey = KF, FF.ctrlKey = sF, FF.metaKey = AF, FF.shiftKey = uF
      }
      static _CreateEvent(FF) {
        const cF = {
          preventDefault: () => {}
        };
        return cF.target = FF, cF
      }
    }
    class dF {
      constructor(FF, cF, IF) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(FF, cF, ((FF, cF, KF, sF) => {
          const AF = TF.CreateDeviceEvent(FF, cF, KF, sF, this);
          IF(FF, cF, AF)
        })) : this._createDummyNativeInput()
      }
      pollInput(FF, cF, IF) {
        return this._nativeInput.pollInput(FF, cF, IF)
      }
      isDeviceAvailable(FF) {
        return FF === MF.Mouse || FF === MF.Touch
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
    const XF = Object.keys(eF).length / 2;
    class yF {
      constructor(FF, cF, IF, sF) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = KF.l.IsSafari(), this._usingMacOs = (0, VF.g)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = FF => {}, this._keyboardUpEvent = FF => {}, this._keyboardBlurEvent = FF => {}, this._pointerMoveEvent = FF => {}, this._pointerDownEvent = FF => {}, this._pointerUpEvent = FF => {}, this._pointerCancelEvent = FF => {}, this._pointerCancelTouch = FF => {}, this._pointerLeaveEvent = FF => {}, this._pointerWheelEvent = FF => {}, this._pointerBlurEvent = FF => {}, this._pointerMacOsChromeOutEvent = FF => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, VF.g)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, VF.g)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = FF => {}, this._gamepadDisconnectedEvent = FF => {}, this._eventPrefix = KF.l.GetPointerPrefix(FF), this._engine = FF, this._onDeviceConnected = cF, this._onDeviceDisconnected = IF, this._onInputChanged = sF, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(FF, cF, IF) {
        const sF = this._inputs[FF][cF];
        if (!sF) throw `Unable to find device ${MF[FF]}`;
        FF >= MF.DualShock && FF <= MF.DualSense && this._updateDevice(FF, cF, IF);
        const AF = sF[IF];
        if (void 0 === AF) throw `Unable to find input ${IF} for device ${MF[FF]} in slot ${cF}`;
        return IF === eF.Move && KF.l.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), AF
      }
      isDeviceAvailable(FF) {
        return void 0 !== this._inputs[FF]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const FF = this?._engine.getInputElement();
        if (FF && (!this._eventsAttached || this._elementToAttachTo !== FF)) {
          if (this._disableEvents(), this._inputs)
            for (const FF of this._inputs)
              if (FF)
                for (const cF in FF) {
                  const IF = FF[+cF];
                  if (IF)
                    for (let FF = 0; FF < IF.length; FF++) IF[FF] = 0
                }
          this._elementToAttachTo = FF, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const FF = navigator.getGamepads();
          for (const cF of FF) cF && this._addGamePad(cF)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(MF.Mouse, 0, 0, 0)
      }
      _addGamePad(FF) {
        const cF = this._getGamepadDeviceType(FF.id),
          IF = FF.index;
        this._gamepads = this._gamepads || new Array(FF.index + 1), this._registerDevice(cF, IF, FF.buttons.length + FF.axes.length), this._gamepads[IF] = cF
      }
      _addPointerDevice(FF, cF, IF, KF) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(FF, cF, XF);
        const sF = this._inputs[FF][cF];
        sF[0] = IF, sF[1] = KF
      }
      _registerDevice(FF, cF, IF) {
        if (void 0 === cF) throw `Unable to register device ${MF[FF]} to undefined slot.`;
        if (this._inputs[FF] || (this._inputs[FF] = {}), !this._inputs[FF][cF]) {
          const KF = new Array(IF);
          KF.fill(0), this._inputs[FF][cF] = KF, this._onDeviceConnected(FF, cF)
        }
      }
      _unregisterDevice(FF, cF) {
        this._inputs[FF][cF] && (delete this._inputs[FF][cF], this._onDeviceDisconnected(FF, cF))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = FF => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(MF.Keyboard, 0, 255));
          const cF = this._inputs[MF.Keyboard][0];
          if (cF) {
            cF[FF.keyCode] = 1;
            const IF = FF;
            IF.inputIndex = FF.keyCode, this._usingMacOs && FF.metaKey && "Meta" !== FF.key && (this._metaKeys.includes(FF.keyCode) || this._metaKeys.push(FF.keyCode)), this._onInputChanged(MF.Keyboard, 0, IF)
          }
        }, this._keyboardUpEvent = FF => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(MF.Keyboard, 0, 255));
          const cF = this._inputs[MF.Keyboard][0];
          if (cF) {
            cF[FF.keyCode] = 0;
            const IF = FF;
            if (IF.inputIndex = FF.keyCode, this._usingMacOs && "Meta" === FF.key && this._metaKeys.length > 0) {
              for (const FF of this._metaKeys) {
                const IF = TF.CreateDeviceEvent(MF.Keyboard, 0, FF, 0, this, this._elementToAttachTo);
                cF[FF] = 0, this._onInputChanged(MF.Keyboard, 0, IF)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(MF.Keyboard, 0, IF)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const FF = this._inputs[MF.Keyboard][0];
            for (let cF = 0; cF < FF.length; cF++)
              if (0 !== FF[cF]) {
                FF[cF] = 0;
                const IF = TF.CreateDeviceEvent(MF.Keyboard, 0, cF, 0, this, this._elementToAttachTo);
                this._onInputChanged(MF.Keyboard, 0, IF)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, VF.g)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let KF = 0; KF < this._maxTouchPoints; KF++) this._activeTouchIds[KF] = -1;
        this._pointerMoveEvent = FF => {
          const cF = this._getPointerType(FF);
          let IF = cF === MF.Mouse ? 0 : this._activeTouchIds.indexOf(FF.pointerId);
          if (cF === MF.Touch && -1 === IF) {
            if (0 === FF.buttons) return;
            const sF = this._activeTouchIds.indexOf(-1);
            if (!(sF >= 0)) return void KF.l.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            IF = sF, this._activeTouchIds[sF] = FF.pointerId, this._onDeviceConnected(cF, IF)
          }
          this._inputs[cF] || (this._inputs[cF] = {}), this._inputs[cF][IF] || this._addPointerDevice(cF, IF, FF.clientX, FF.clientY);
          const sF = this._inputs[cF][IF];
          if (sF) {
            const KF = FF;
            KF.inputIndex = eF.Move, sF[eF.Horizontal] = FF.clientX, sF[eF.Vertical] = FF.clientY, cF === MF.Touch && 0 === sF[eF.LeftClick] && (sF[eF.LeftClick] = 1), void 0 === FF.pointerId && (FF.pointerId = this._mouseId), this._onInputChanged(cF, IF, KF), this._usingSafari || -1 === FF.button || (KF.inputIndex = FF.button + 2, sF[FF.button + 2] = sF[FF.button + 2] ? 0 : 1, this._onInputChanged(cF, IF, KF))
          }
        }, this._pointerDownEvent = FF => {
          const cF = this._getPointerType(FF);
          let IF = cF === MF.Mouse ? 0 : FF.pointerId;
          if (cF === MF.Touch) {
            let cF = this._activeTouchIds.indexOf(FF.pointerId);
            if (-1 === cF && (cF = this._activeTouchIds.indexOf(-1)), !(cF >= 0)) return void KF.l.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            IF = cF, this._activeTouchIds[cF] = FF.pointerId
          }
          this._inputs[cF] || (this._inputs[cF] = {}), this._inputs[cF][IF] ? cF === MF.Touch && this._onDeviceConnected(cF, IF) : this._addPointerDevice(cF, IF, FF.clientX, FF.clientY);
          const sF = this._inputs[cF][IF];
          if (sF) {
            const KF = sF[eF.Horizontal],
              uF = sF[eF.Vertical];
            if (cF === MF.Mouse) {
              if (void 0 === FF.pointerId && (FF.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (AF) {}
            } else if (FF.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(FF.pointerId)
            } catch (AF) {}
            sF[eF.Horizontal] = FF.clientX, sF[eF.Vertical] = FF.clientY, sF[FF.button + 2] = 1;
            const iF = FF;
            iF.inputIndex = FF.button + 2, this._onInputChanged(cF, IF, iF), KF === FF.clientX && uF === FF.clientY || (iF.inputIndex = eF.Move, this._onInputChanged(cF, IF, iF))
          }
        }, this._pointerUpEvent = FF => {
          const cF = this._getPointerType(FF),
            IF = cF === MF.Mouse ? 0 : this._activeTouchIds.indexOf(FF.pointerId);
          if (cF === MF.Touch) {
            if (-1 === IF) return;
            this._activeTouchIds[IF] = -1
          }
          const KF = this._inputs[cF]?.[IF];
          let sF = FF.button,
            AF = KF && 0 !== KF[sF + 2];
          if (!AF && this._isUsingFirefox && this._usingMacOs && KF && (sF = 2 === sF ? 0 : 2, AF = 0 !== KF[sF + 2]), AF) {
            const AF = KF[eF.Horizontal],
              uF = KF[eF.Vertical];
            KF[eF.Horizontal] = FF.clientX, KF[eF.Vertical] = FF.clientY, KF[sF + 2] = 0;
            const iF = FF;
            void 0 === FF.pointerId && (FF.pointerId = this._mouseId), AF === FF.clientX && uF === FF.clientY || (iF.inputIndex = eF.Move, this._onInputChanged(cF, IF, iF)), iF.inputIndex = sF + 2, cF === MF.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : FF.pointerId && this._elementToAttachTo.hasPointerCapture?.(FF.pointerId) && this._elementToAttachTo.releasePointerCapture(FF.pointerId), this._onInputChanged(cF, IF, iF), cF === MF.Touch && this._onDeviceDisconnected(cF, IF)
          }
        }, this._pointerCancelTouch = FF => {
          const cF = this._activeTouchIds.indexOf(FF);
          if (-1 === cF) return;
          this._elementToAttachTo.hasPointerCapture?.(FF) && this._elementToAttachTo.releasePointerCapture(FF), this._inputs[MF.Touch][cF][eF.LeftClick] = 0;
          const IF = TF.CreateDeviceEvent(MF.Touch, cF, eF.LeftClick, 0, this, this._elementToAttachTo, FF);
          this._onInputChanged(MF.Touch, cF, IF), this._activeTouchIds[cF] = -1, this._onDeviceDisconnected(MF.Touch, cF)
        }, this._pointerCancelEvent = FF => {
          if ("mouse" === FF.pointerType) {
            const FF = this._inputs[MF.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let cF = eF.LeftClick; cF <= eF.BrowserForward; cF++)
              if (1 === FF[cF]) {
                FF[cF] = 0;
                const IF = TF.CreateDeviceEvent(MF.Mouse, 0, cF, 0, this, this._elementToAttachTo);
                this._onInputChanged(MF.Mouse, 0, IF)
              }
          } else this._pointerCancelTouch(FF.pointerId)
        }, this._pointerLeaveEvent = FF => {
          "pen" === FF.pointerType && this._pointerCancelTouch(FF.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let FF = !1;
        const cF = function() {};
        try {
          const IF = Object.defineProperty({}, "passive", {
            get: function() {
              FF = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", cF, IF), this._elementToAttachTo.removeEventListener("test", cF, IF)
        } catch (IF) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(MF.Mouse)) {
            const FF = this._inputs[MF.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let cF = eF.LeftClick; cF <= eF.BrowserForward; cF++)
              if (1 === FF[cF]) {
                FF[cF] = 0;
                const IF = TF.CreateDeviceEvent(MF.Mouse, 0, cF, 0, this, this._elementToAttachTo);
                this._onInputChanged(MF.Mouse, 0, IF)
              }
          }
          if (this.isDeviceAvailable(MF.Touch)) {
            const FF = this._inputs[MF.Touch];
            for (let cF = 0; cF < this._activeTouchIds.length; cF++) {
              const IF = this._activeTouchIds[cF];
              if (this._elementToAttachTo.hasPointerCapture?.(IF) && this._elementToAttachTo.releasePointerCapture(IF), -1 !== IF && 1 === FF[cF]?.[eF.LeftClick]) {
                FF[cF][eF.LeftClick] = 0;
                const KF = TF.CreateDeviceEvent(MF.Touch, cF, eF.LeftClick, 0, this, this._elementToAttachTo, IF);
                this._onInputChanged(MF.Touch, cF, KF), this._activeTouchIds[cF] = -1, this._onDeviceDisconnected(MF.Touch, cF)
              }
            }
          }
        }, this._pointerWheelEvent = FF => {
          const cF = MF.Mouse;
          this._inputs[cF] || (this._inputs[cF] = []), this._inputs[cF][0] || (this._pointerActive = !0, this._registerDevice(cF, 0, XF));
          const IF = this._inputs[cF][0];
          if (IF) {
            IF[eF.MouseWheelX] = FF.deltaX || 0, IF[eF.MouseWheelY] = FF.deltaY || FF.wheelDelta || 0, IF[eF.MouseWheelZ] = FF.deltaZ || 0;
            const KF = FF;
            void 0 === FF.pointerId && (FF.pointerId = this._mouseId), 0 !== IF[eF.MouseWheelX] && (KF.inputIndex = eF.MouseWheelX, this._onInputChanged(cF, 0, KF)), 0 !== IF[eF.MouseWheelY] && (KF.inputIndex = eF.MouseWheelY, this._onInputChanged(cF, 0, KF)), 0 !== IF[eF.MouseWheelZ] && (KF.inputIndex = eF.MouseWheelZ, this._onInputChanged(cF, 0, KF))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = FF => {
          FF.buttons > 1 && this._pointerCancelEvent(FF)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!FF && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(MF.Mouse)) {
            const FF = this._inputs[MF.Mouse][0];
            FF[eF.MouseWheelX] = 0, FF[eF.MouseWheelY] = 0, FF[eF.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = FF => {
          this._addGamePad(FF.gamepad)
        }, this._gamepadDisconnectedEvent = FF => {
          if (this._gamepads) {
            const cF = this._getGamepadDeviceType(FF.gamepad.id),
              IF = FF.gamepad.index;
            this._unregisterDevice(cF, IF), delete this._gamepads[IF]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(FF, cF, IF) {
        const KF = navigator.getGamepads()[cF];
        if (KF && FF === this._gamepads[cF]) {
          const sF = this._inputs[FF][cF];
          IF >= KF.buttons.length ? sF[IF] = KF.axes[IF - KF.buttons.length].valueOf() : sF[IF] = KF.buttons[IF].value
        }
      }
      _getGamepadDeviceType(FF) {
        return -1 !== FF.indexOf("054c") ? -1 !== FF.indexOf("0ce6") ? MF.DualSense : MF.DualShock : -1 !== FF.indexOf("Xbox One") || -1 !== FF.search("Xbox 360") || -1 !== FF.search("xinput") || -1 !== FF.indexOf("045e") && -1 === FF.indexOf("Surface Dock") ? MF.Xbox : -1 !== FF.indexOf("057e") ? MF.Switch : MF.Generic
      }
      _getPointerType(FF) {
        let cF = MF.Mouse;
        return ("touch" === FF.pointerType || "pen" === FF.pointerType || FF.touches) && (cF = MF.Touch), cF
      }
    }
    class lF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = cF, this.deviceSlot = IF, this.onInputChangedObservable = new uF.c, this._deviceInputSystem = FF
      }
      getInput(FF) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, FF)
      }
    }
    class HF {
      constructor(FF) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = FF => {
          for (let cF = 0; cF < this._devices.length; cF++) {
            const IF = this._devices[cF];
            for (const KF in IF) {
              const IF = +KF;
              FF._addDevice(new lF(this._deviceInputSystem, cF, IF))
            }
          }
          this._registeredManagers.push(FF)
        }, this.unregisterManager = FF => {
          const cF = this._registeredManagers.indexOf(FF);
          cF > -1 && this._registeredManagers.splice(cF, 1)
        };
        const cF = Object.keys(MF).length / 2;
        this._devices = new Array(cF);
        const IF = (FF, cF) => {
            this._devices[FF] || (this._devices[FF] = new Array), this._devices[FF][cF] || (this._devices[FF][cF] = cF);
            for (const IF of this._registeredManagers) {
              const KF = new lF(this._deviceInputSystem, FF, cF);
              IF._addDevice(KF)
            }
          },
          KF = (FF, cF) => {
            this._devices[FF]?.[cF] && delete this._devices[FF][cF];
            for (const IF of this._registeredManagers) IF._removeDevice(FF, cF)
          },
          sF = (FF, cF, IF) => {
            if (IF)
              for (const KF of this._registeredManagers) KF._onInputChanged(FF, cF, IF)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new dF(IF, KF, sF) : this._deviceInputSystem = new yF(FF, IF, KF, sF)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class OF {
      getDeviceSource(FF, cF) {
        if (void 0 === cF) {
          if (void 0 === this._firstDevice[FF]) return null;
          cF = this._firstDevice[FF]
        }
        return this._devices[FF] && void 0 !== this._devices[FF][cF] ? this._devices[FF][cF] : null
      }
      getDeviceSources(FF) {
        return this._devices[FF] ? this._devices[FF].filter((FF => !!FF)) : []
      }
      constructor(FF) {
        const cF = Object.keys(MF).length / 2;
        this._devices = new Array(cF), this._firstDevice = new Array(cF), this._engine = FF, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new HF(FF)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new uF.c((FF => {
          for (const cF of this._devices)
            if (cF)
              for (const IF of cF) IF && this.onDeviceConnectedObservable.notifyObserver(FF, IF)
        })), this.onDeviceDisconnectedObservable = new uF.c, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = FF.Iw.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.Iw.remove(this._onDisposeObserver)
      }
      _addDevice(FF) {
        this._devices[FF.deviceType] || (this._devices[FF.deviceType] = []), this._devices[FF.deviceType][FF.deviceSlot] || (this._devices[FF.deviceType][FF.deviceSlot] = FF, this._updateFirstDevices(FF.deviceType)), this.onDeviceConnectedObservable.notifyObservers(FF)
      }
      _removeDevice(FF, cF) {
        const IF = this._devices[FF]?.[cF];
        this.onDeviceDisconnectedObservable.notifyObservers(IF), this._devices[FF]?.[cF] && delete this._devices[FF][cF], this._updateFirstDevices(FF)
      }
      _onInputChanged(FF, cF, IF) {
        this._devices[FF]?.[cF]?.onInputChangedObservable.notifyObservers(IF)
      }
      _updateFirstDevices(FF) {
        switch (FF) {
          case MF.Keyboard:
          case MF.Mouse:
            this._firstDevice[FF] = 0;
            break;
          case MF.Touch:
          case MF.DualSense:
          case MF.DualShock:
          case MF.Xbox:
          case MF.Switch:
          case MF.Generic: {
            delete this._firstDevice[FF];
            const cF = this._devices[FF];
            if (cF)
              for (let IF = 0; IF < cF.length; IF++)
                if (cF[IF]) {
                  this._firstDevice[FF] = IF;
                  break
                } break
          }
        }
      }
    }
    var UF = IF(43644);
    class hF {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get sG() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(FF) {
        this._singleClick = FF
      }
      set sG(FF) {
        this._doubleClick = FF
      }
      set hasSwiped(FF) {
        this._hasSwiped = FF
      }
      set ignore(FF) {
        this._ignore = FF
      }
    }
    class mF {
      constructor(FF) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new rF.n(0, 0), this._previousStartingPointerPosition = new rF.n(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = FF || tF.e.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(FF) {
        return this._meshUnderPointerId[FF] || null
      }
      get unTranslatedPointer() {
        return new rF.n(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(FF) {
        this._pointerX = FF
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(FF) {
        this._pointerY = FF
      }
      _updatePointerPosition(FF) {
        const cF = this._scene.gY().getInputElementClientRect();
        cF && (this._pointerX = FF.clientX - cF.left, this._pointerY = FF.clientY - cF.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(FF, cF) {
        const IF = this._scene,
          KF = IF.gY(),
          sF = KF.getInputElement();
        sF && (sF.tabIndex = KF.canvasTabIndex, IF.doNotHandleCursors || (sF.style.cursor = IF.defaultCursor)), this._setCursorAndPointerOverMesh(FF, cF, IF);
        for (const iF of IF._pointerMoveStage) {
          FF = FF || this._pickMove(cF);
          const IF = !!FF?.pickedMesh;
          FF = iF.action(this._unTranslatedPointerX, this._unTranslatedPointerY, FF, IF, sF)
        }
        const AF = cF.inputIndex >= eF.MouseWheelX && cF.inputIndex <= eF.MouseWheelZ ? pF.d.POINTERWHEEL : pF.d.POINTERMOVE;
        let uF;
        IF.onPointerMove && (FF = FF || this._pickMove(cF), IF.onPointerMove(cF, FF, AF)), FF ? (uF = new pF.i(AF, cF, FF), this._setRayOnPointerInfo(FF, cF)) : (uF = new pF.i(AF, cF, null, this), this._movePointerInfo = uF), IF.onPointerObservable.hasObservers() && IF.onPointerObservable.notifyObservers(uF, AF)
      }
      _setRayOnPointerInfo(FF, cF) {
        const IF = this._scene;
        FF && UF.c._IsPickingAvailable && (FF.ray || (FF.ray = IF.createPickingRay(cF.offsetX, cF.offsetY, rF.e.Identity(), IF.activeCamera)))
      }
      _addCameraPointerObserver(FF, cF) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(FF, cF)
      }
      _removeCameraPointerObserver(FF) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(FF)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(FF, cF, IF) {
        const KF = this._scene,
          sF = new pF.h(IF, cF, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return FF && (sF.originalPickingInfo = FF, sF.ray = FF.ray, "xr-near" === cF.pointerType && FF.originMesh && (sF.nearInteractionPickingInfo = FF)), KF.onPrePointerObservable.notifyObservers(sF, IF), !!sF.skipOnPointerObservable
      }
      _pickMove(FF) {
        const cF = this._scene,
          IF = cF.qQ(this._unTranslatedPointerX, this._unTranslatedPointerY, cF.pointerMovePredicate, cF.pointerMoveFastCheck, cF.cameraToUseForPointers, cF.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(IF, FF, cF), IF
      }
      _updateMeshUnderPointer() {
        const FF = this._scene;
        if (!FF.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || FF.skipPointerMovePicking || !FF.cameraToUseForPointers && !FF.activeCamera) return;
        this._ensurePointerMovePredicate();
        const cF = this._pointerX,
          IF = this._pointerY,
          KF = this._unTranslatedPointerX,
          sF = this._unTranslatedPointerY;
        for (const AF of this._latestPointerMoveEvents.values()) this._pointerX = AF.pointerX, this._pointerY = AF.pointerY, this._unTranslatedPointerX = AF.unTranslatedPointerX, this._unTranslatedPointerY = AF.unTranslatedPointerY, this._pickMove(AF.event);
        this._pointerX = cF, this._pointerY = IF, this._unTranslatedPointerX = KF, this._unTranslatedPointerY = sF
      }
      _ensurePointerMovePredicate() {
        const FF = this._scene;
        FF.pointerMovePredicate || (FF.pointerMovePredicate = cF => (cF._isPointerMovePickable ?? cF.rB) && cF.isVisible && cF.isReady() && cF.isEnabled() && (cF.enablePointerMoveEvents || FF.constantlyUpdateMeshUnderPointer || null !== cF._getActionManagerForTrigger()) && (!FF.cameraToUseForPointers || 0 !== (FF.cameraToUseForPointers.layerMask & cF.layerMask)))
      }
      _setCursorAndPointerOverMesh(FF, cF, IF) {
        const KF = IF.gY().getInputElement();
        if (FF?.pickedMesh) {
          if (this.setPointerOverMesh(FF.pickedMesh, cF.pointerId, FF, cF), !IF.doNotHandleCursors && KF && this._pointerOverMesh) {
            const FF = this._pointerOverMesh._getActionManagerForTrigger();
            FF && FF.hasPointerTriggers && (KF.style.cursor = FF.hoverCursor || IF.hoverCursor)
          }
        } else this.setPointerOverMesh(null, cF.pointerId, FF, cF)
      }
      simulatePointerMove(FF, cF) {
        const IF = new PointerEvent("pointermove", cF);
        IF.inputIndex = eF.Move, this._checkPrePointerObservable(FF, IF, pF.d.POINTERMOVE) || this._processPointerMove(FF, IF)
      }
      simulatePointerDown(FF, cF) {
        const IF = new PointerEvent("pointerdown", cF);
        IF.inputIndex = IF.button + 2, this._checkPrePointerObservable(FF, IF, pF.d.POINTERDOWN) || this._processPointerDown(FF, IF)
      }
      _processPointerDown(FF, cF) {
        const IF = this._scene;
        if (FF?.pickedMesh) {
          this._pickedDownMesh = FF.pickedMesh;
          const KF = FF.pickedMesh._getActionManagerForTrigger();
          if (KF) {
            if (KF.hasPickTriggers) switch (KF.processTrigger(5, new YF(FF.pickedMesh, IF.pointerX, IF.pointerY, FF.pickedMesh, cF, FF)), cF.button) {
              case 0:
                KF.processTrigger(2, new YF(FF.pickedMesh, IF.pointerX, IF.pointerY, FF.pickedMesh, cF, FF));
                break;
              case 1:
                KF.processTrigger(4, new YF(FF.pickedMesh, IF.pointerX, IF.pointerY, FF.pickedMesh, cF, FF));
                break;
              case 2:
                KF.processTrigger(3, new YF(FF.pickedMesh, IF.pointerX, IF.pointerY, FF.pickedMesh, cF, FF))
            }
            KF.hasSpecificTrigger(8) && window.setTimeout((() => {
              const FF = IF.qQ(this._unTranslatedPointerX, this._unTranslatedPointerY, (FF => FF.rB && FF.isVisible && FF.isReady() && FF.actionManager && FF.actionManager.hasSpecificTrigger(8) && FF === this._pickedDownMesh), !1, IF.cameraToUseForPointers);
              FF?.pickedMesh && KF && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > mF.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, KF.processTrigger(8, YF.CreateNew(FF.pickedMesh, cF)))
            }), mF.LongPressDelay)
          }
        } else
          for (const AF of IF._pointerDownStage) FF = AF.action(this._unTranslatedPointerX, this._unTranslatedPointerY, FF, cF, !1);
        let KF;
        const sF = pF.d.POINTERDOWN;
        FF ? (IF.onPointerDown && IF.onPointerDown(cF, FF, sF), KF = new pF.i(sF, cF, FF), this._setRayOnPointerInfo(FF, cF)) : KF = new pF.i(sF, cF, null, this), IF.onPointerObservable.hasObservers() && IF.onPointerObservable.notifyObservers(KF, sF)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(FF, cF, IF) {
        const KF = new PointerEvent("pointerup", cF);
        KF.inputIndex = eF.Move;
        const sF = new hF;
        IF ? sF.sG = !0 : sF.singleClick = !0, this._checkPrePointerObservable(FF, KF, pF.d.POINTERUP) || this._processPointerUp(FF, KF, sF)
      }
      _processPointerUp(FF, cF, IF) {
        const KF = this._scene;
        if (FF?.pickedMesh) {
          if (this._pickedUpMesh = FF.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (KF.onPointerPick && KF.onPointerPick(cF, FF), IF.singleClick && !IF.ignore && KF.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const IF = pF.d.POINTERPICK,
              sF = new pF.i(IF, cF, FF);
            this._setRayOnPointerInfo(FF, cF), KF.onPointerObservable.notifyObservers(sF, IF)
          }
          const sF = FF.pickedMesh._getActionManagerForTrigger();
          if (sF && !IF.ignore) {
            sF.processTrigger(7, YF.CreateNew(FF.pickedMesh, cF, FF)), !IF.hasSwiped && IF.singleClick && sF.processTrigger(1, YF.CreateNew(FF.pickedMesh, cF, FF));
            const KF = FF.pickedMesh._getActionManagerForTrigger(6);
            IF.sG && KF && KF.processTrigger(6, YF.CreateNew(FF.pickedMesh, cF, FF))
          }
        } else if (!IF.ignore)
          for (const sF of KF._pointerUpStage) FF = sF.action(this._unTranslatedPointerX, this._unTranslatedPointerY, FF, cF, IF.sG);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const FF = this._pickedDownMesh._getActionManagerForTrigger(16);
          FF && FF.processTrigger(16, YF.CreateNew(this._pickedDownMesh, cF))
        }
        if (!IF.ignore) {
          const sF = new pF.i(pF.d.POINTERUP, cF, FF);
          if (this._setRayOnPointerInfo(FF, cF), KF.onPointerObservable.notifyObservers(sF, pF.d.POINTERUP), KF.onPointerUp && KF.onPointerUp(cF, FF, pF.d.POINTERUP), !IF.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let sF = 0;
            if (IF.singleClick ? sF = pF.d.POINTERTAP : IF.sG && (sF = pF.d.POINTERDOUBLETAP), sF) {
              const IF = new pF.i(sF, cF, FF);
              KF.onPointerObservable.hasObservers() && KF.onPointerObservable.hasSpecificMask(sF) && KF.onPointerObservable.notifyObservers(IF, sF)
            }
          }
        }
      }
      isPointerCaptured() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[FF]
      }
      attachControl() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const sF = this._scene,
          AF = sF.gY();
        KF || (KF = AF.getInputElement()), this._alreadyAttached && this.detachControl(), KF && (this._alreadyAttachedTo = KF), this._deviceSourceManager = new OF(AF), this._initActionManager = FF => {
          if (!this._meshPickProceed) {
            const cF = sF.skipPointerUpPicking || 0 === sF._registeredActions && !this._checkForPicking() && !sF.onPointerUp ? null : sF.qQ(this._unTranslatedPointerX, this._unTranslatedPointerY, sF.pointerUpPredicate, sF.pointerUpFastCheck, sF.cameraToUseForPointers, sF.pointerUpTrianglePredicate);
            this._currentPickResult = cF, cF && (FF = cF.hit && cF.pickedMesh ? cF.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return FF
        }, this._delayedSimpleClick = (FF, cF, IF) => {
          if ((Date.now() - this._previousStartingPointerTime > mF.DoubleClickDelay && !this._doubleClickOccured || FF !== this._previousButtonPressed) && (this._doubleClickOccured = !1, cF.singleClick = !0, cF.ignore = !1, this._delayedClicks[FF])) {
            const cF = this._delayedClicks[FF].evt,
              IF = pF.d.POINTERTAP,
              KF = new pF.i(IF, cF, this._currentPickResult);
            sF.onPointerObservable.hasObservers() && sF.onPointerObservable.hasSpecificMask(IF) && sF.onPointerObservable.notifyObservers(KF, IF), this._delayedClicks[FF] = null
          }
        }, this._initClickEvent = (FF, cF, IF, KF) => {
          const sF = new hF;
          this._currentPickResult = null;
          let AF = null,
            uF = FF.hasSpecificMask(pF.d.POINTERPICK) || cF.hasSpecificMask(pF.d.POINTERPICK) || FF.hasSpecificMask(pF.d.POINTERTAP) || cF.hasSpecificMask(pF.d.POINTERTAP) || FF.hasSpecificMask(pF.d.POINTERDOUBLETAP) || cF.hasSpecificMask(pF.d.POINTERDOUBLETAP);
          !uF && fF && (AF = this._initActionManager(AF, sF), AF && (uF = AF.hasPickTriggers));
          let iF = !1;
          if (uF = uF && !this._isMultiTouchGesture, uF) {
            const uF = IF.button;
            if (sF.hasSwiped = this._isPointerSwiping(), !sF.hasSwiped) {
              let bF = !mF.ExclusiveDoubleClickMode;
              if (bF || (bF = !FF.hasSpecificMask(pF.d.POINTERDOUBLETAP) && !cF.hasSpecificMask(pF.d.POINTERDOUBLETAP), bF && !fF.HasSpecificTrigger(6) && (AF = this._initActionManager(AF, sF), AF && (bF = !AF.hasSpecificTrigger(6)))), bF)(Date.now() - this._previousStartingPointerTime > mF.DoubleClickDelay || uF !== this._previousButtonPressed) && (sF.singleClick = !0, KF(sF, this._currentPickResult), iF = !0);
              else {
                const FF = {
                  evt: IF,
                  clickInfo: sF,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, uF, sF, KF), mF.DoubleClickDelay)
                };
                this._delayedClicks[uF] = FF
              }
              let oF = FF.hasSpecificMask(pF.d.POINTERDOUBLETAP) || cF.hasSpecificMask(pF.d.POINTERDOUBLETAP);
              !oF && fF.HasSpecificTrigger(6) && (AF = this._initActionManager(AF, sF), AF && (oF = AF.hasSpecificTrigger(6))), oF && (uF === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < mF.DoubleClickDelay && !this._doubleClickOccured ? (sF.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = uF, mF.ExclusiveDoubleClickMode ? (this._delayedClicks[uF] && (clearTimeout(this._delayedClicks[uF]?.timeoutId), this._delayedClicks[uF] = null), KF(sF, this._previousPickResult)) : KF(sF, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, sF.sG = !0, sF.ignore = !1, mF.ExclusiveDoubleClickMode && this._delayedClicks[uF] && (clearTimeout(this._delayedClicks[uF]?.timeoutId), this._delayedClicks[uF] = null), KF(sF, this._currentPickResult)), iF = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = uF))
            }
          }
          iF || KF(sF, this._currentPickResult)
        }, this._onPointerMove = FF => {
          if (this._updatePointerPosition(FF), this._latestPointerMoveEvents.set(FF.pointerId, {
              event: FF,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > mF.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > mF.DragMovementThreshold), AF.isPointerLock && AF._verifyPointerLock(), this._checkPrePointerObservable(null, FF, FF.inputIndex >= eF.MouseWheelX && FF.inputIndex <= eF.MouseWheelZ ? pF.d.POINTERWHEEL : pF.d.POINTERMOVE)) return;
          if (!sF.cameraToUseForPointers && !sF.activeCamera) return;
          if (sF.skipPointerMovePicking) return void this._processPointerMove(new QF.e, FF);
          this._ensurePointerMovePredicate();
          const cF = sF._registeredActions > 0 || sF.constantlyUpdateMeshUnderPointer ? this._pickMove(FF) : null;
          this._processPointerMove(cF, FF)
        }, this._onPointerDown = FF => {
          const cF = this._activePointerIds.indexOf(-1);
          if (-1 === cF ? this._activePointerIds.push(FF.pointerId) : this._activePointerIds[cF] = FF.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, mF.ExclusiveDoubleClickMode)
            for (let KF = 0; KF < this._delayedClicks.length; KF++)
              if (this._delayedClicks[KF])
                if (FF.button === KF) clearTimeout(this._delayedClicks[KF]?.timeoutId);
                else {
                  const FF = this._delayedClicks[KF].clickInfo;
                  this._doubleClickOccured = !1, FF.singleClick = !0, FF.ignore = !1;
                  const cF = this._delayedClicks[KF].evt,
                    IF = pF.d.POINTERTAP,
                    AF = new pF.i(IF, cF, this._currentPickResult);
                  sF.onPointerObservable.hasObservers() && sF.onPointerObservable.hasSpecificMask(IF) && sF.onPointerObservable.notifyObservers(AF, IF), this._delayedClicks[KF] = null
                } if (this._updatePointerPosition(FF), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = FF.button), sF.preventDefaultOnPointerDown && KF && (FF.preventDefault(), KF.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, FF, pF.d.POINTERDOWN)) return;
          if (!sF.cameraToUseForPointers && !sF.activeCamera) return;
          let IF;
          this._pointerCaptures[FF.pointerId] = !0, sF.pointerDownPredicate || (sF.pointerDownPredicate = FF => FF.rB && FF.isVisible && FF.isReady() && FF.isEnabled() && (!sF.cameraToUseForPointers || 0 !== (sF.cameraToUseForPointers.layerMask & FF.layerMask))), this._pickedDownMesh = null, IF = sF.skipPointerDownPicking || 0 === sF._registeredActions && !this._checkForPicking() && !sF.onPointerDown ? new QF.e : sF.qQ(this._unTranslatedPointerX, this._unTranslatedPointerY, sF.pointerDownPredicate, sF.pointerDownFastCheck, sF.cameraToUseForPointers, sF.pointerDownTrianglePredicate), this._processPointerDown(IF, FF)
        }, this._onPointerUp = FF => {
          const cF = this._activePointerIds.indexOf(FF.pointerId); - 1 !== cF && (this._activePointerIds[cF] = -1, this._activePointerIdsCount--, "touch" === FF.pointerType && this._latestPointerMoveEvents.delete(FF.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(FF), sF.preventDefaultOnPointerUp && KF && (FF.preventDefault(), KF.focus()), this._initClickEvent(sF.onPrePointerObservable, sF.onPointerObservable, FF, ((cF, IF) => {
            if (sF.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !cF.ignore)) {
              if (this._checkPrePointerObservable(null, FF, pF.d.POINTERUP)) return this._swipeButtonPressed === FF.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === FF.buttons && (this._pointerCaptures[FF.pointerId] = !1));
              cF.hasSwiped || (cF.singleClick && sF.onPrePointerObservable.hasSpecificMask(pF.d.POINTERTAP) && this._checkPrePointerObservable(null, FF, pF.d.POINTERTAP) && (this._skipPointerTap = !0), cF.sG && sF.onPrePointerObservable.hasSpecificMask(pF.d.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, FF, pF.d.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[FF.pointerId] ? (0 === FF.buttons && (this._pointerCaptures[FF.pointerId] = !1), (sF.cameraToUseForPointers || sF.activeCamera) && (sF.pointerUpPredicate || (sF.pointerUpPredicate = FF => FF.rB && FF.isVisible && FF.isReady() && FF.isEnabled() && (!sF.cameraToUseForPointers || 0 !== (sF.cameraToUseForPointers.layerMask & FF.layerMask))), !this._meshPickProceed && (fF && fF.HasTriggers || this._checkForPicking() || sF.onPointerUp) && this._initActionManager(null, cF), IF || (IF = this._currentPickResult), this._processPointerUp(IF, FF, cF), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === FF.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === FF.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = FF => {
          const cF = qF.d.KEYDOWN;
          if (sF.onPreKeyboardObservable.hasObservers()) {
            const IF = new qF.g(cF, FF);
            if (sF.onPreKeyboardObservable.notifyObservers(IF, cF), IF.skipOnKeyboardObservable) return
          }
          if (sF.onKeyboardObservable.hasObservers()) {
            const IF = new qF.j(cF, FF);
            sF.onKeyboardObservable.notifyObservers(IF, cF)
          }
          sF.actionManager && sF.actionManager.processTrigger(14, YF.CreateNewFromScene(sF, FF))
        }, this._onKeyUp = FF => {
          const cF = qF.d.KEYUP;
          if (sF.onPreKeyboardObservable.hasObservers()) {
            const IF = new qF.g(cF, FF);
            if (sF.onPreKeyboardObservable.notifyObservers(IF, cF), IF.skipOnKeyboardObservable) return
          }
          if (sF.onKeyboardObservable.hasObservers()) {
            const IF = new qF.j(cF, FF);
            sF.onKeyboardObservable.notifyObservers(IF, cF)
          }
          sF.actionManager && sF.actionManager.processTrigger(15, YF.CreateNewFromScene(sF, FF))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((KF => {
          KF.deviceType === MF.Mouse ? KF.onInputChangedObservable.add((sF => {
            this._originMouseEvent = sF, sF.inputIndex === eF.LeftClick || sF.inputIndex === eF.MiddleClick || sF.inputIndex === eF.RightClick || sF.inputIndex === eF.BrowserBack || sF.inputIndex === eF.BrowserForward ? cF && 1 === KF.getInput(sF.inputIndex) ? this._onPointerDown(sF) : FF && 0 === KF.getInput(sF.inputIndex) && this._onPointerUp(sF) : IF && (sF.inputIndex === eF.Move ? this._onPointerMove(sF) : sF.inputIndex !== eF.MouseWheelX && sF.inputIndex !== eF.MouseWheelY && sF.inputIndex !== eF.MouseWheelZ || this._onPointerMove(sF))
          })) : KF.deviceType === MF.Touch ? KF.onInputChangedObservable.add((sF => {
            sF.inputIndex === eF.LeftClick && (cF && 1 === KF.getInput(sF.inputIndex) ? (this._onPointerDown(sF), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : FF && 0 === KF.getInput(sF.inputIndex) && (this._onPointerUp(sF), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), IF && sF.inputIndex === eF.Move && this._onPointerMove(sF)
          })) : KF.deviceType === MF.Keyboard && KF.onInputChangedObservable.add((FF => {
            "keydown" === FF.type ? this._onKeyDown(FF) : "keyup" === FF.type && this._onKeyUp(FF)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[cF] === FF && (!FF || !FF._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const sF = this._meshUnderPointerId[cF];
        let AF;
        sF && (AF = sF._getActionManagerForTrigger(10), AF && AF.processTrigger(10, new YF(sF, this._pointerX, this._pointerY, FF, KF, {
          pointerId: cF
        }))), FF ? (this._meshUnderPointerId[cF] = FF, this._pointerOverMesh = FF, AF = FF._getActionManagerForTrigger(9), AF && AF.processTrigger(9, new YF(FF, this._pointerX, this._pointerY, FF, KF, {
          pointerId: cF,
          pickResult: IF
        }))) : (delete this._meshUnderPointerId[cF], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: FF,
          pointerId: cF
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(FF) {
        this._pointerOverMesh === FF && (this._pointerOverMesh = null), this._pickedDownMesh === FF && (this._pickedDownMesh = null), this._pickedUpMesh === FF && (this._pickedUpMesh = null);
        for (const cF in this._meshUnderPointerId) this._meshUnderPointerId[cF] === FF && delete this._meshUnderPointerId[cF]
      }
    }
    mF.DragMovementThreshold = 10, mF.LongPressDelay = 500, mF.DoubleClickDelay = 300, mF.ExclusiveDoubleClickMode = !1;
    var nF = IF(43413),
      ZF = IF(40184),
      jF = IF(40754);
    class NF {
      static get UniqueId() {
        const FF = this._UniqueIdCounter;
        return this._UniqueIdCounter++, FF
      }
    }
    NF._UniqueIdCounter = 1;
    var wF = IF(43507),
      EF = IF(43652),
      gF = IF(40083);
    class WF {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var vF, Fc, cc, Ic, Kc, sc, Ac, uc, ic, bc, oc, rc, Gc, kc, Qc, Yc, zc, Bc, Jc, Sc, Vc, tc, Rc, pc, fc, Mc, ec, Dc, Lc, Cc, xc, ac, qc, Pc, Tc, dc, Xc, yc, lc, Hc, Oc, Uc, hc, mc, nc, Zc, jc, Nc, wc, Ec, gc, Wc, vc, FI = IF(41720),
      cI = IF(40111);
    const II = new rF.r,
      KI = new rF.r;
    var sI;
    ! function(FF) {
      FF[FF.BackwardCompatible = 0] = "BackwardCompatible", FF[FF.Intermediate = 1] = "Intermediate", FF[FF.Aggressive = 2] = "Aggressive"
    }(sI || (sI = {}));
    class AI {
      static DefaultMaterialFactory(FF) {
        throw (0, RF.j)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, RF.j)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(FF) {
        FF !== this._clearColor && (this._clearColor = FF, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(FF) {
        if (FF !== this._performancePriority) {
          switch (this._performancePriority = FF, FF) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(FF)
        }
      }
      set forceWireframe(FF) {
        this._forceWireframe !== FF && (this._forceWireframe = FF, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(FF) {
        this._skipFrustumClipping !== FF && (this._skipFrustumClipping = FF)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(FF) {
        this._forcePointsCloud !== FF && (this._forcePointsCloud = FF, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(FF) {
        this._environmentTexture !== FF && (this._environmentTexture = FF, this.onEnvironmentTextureChangedObservable.notifyObservers(FF), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let FF = [];
        FF = FF.concat(this.meshes), FF = FF.concat(this.lights), FF = FF.concat(this.cameras), FF = FF.concat(this.transformNodes);
        for (const cF of this.skeletons) FF = FF.concat(cF.bones);
        return FF
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(FF) {
        this._animationPropertiesOverride = FF
      }
      set onDispose(FF) {
        this._onDisposeObserver && this.Iw.remove(this._onDisposeObserver), this._onDisposeObserver = this.Iw.add(FF)
      }
      set beforeRender(FF) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), FF && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(FF))
      }
      set afterRender(FF) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), FF && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(FF))
      }
      set beforeCameraRender(FF) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(FF)
      }
      set afterCameraRender(FF) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(FF)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(FF) {
        this._pointerPickingConfiguration.pointerDownPredicate = FF
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(FF) {
        this._pointerPickingConfiguration.pointerUpPredicate = FF
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(FF) {
        this._pointerPickingConfiguration.pointerMovePredicate = FF
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(FF) {
        this._pointerPickingConfiguration.pointerDownFastCheck = FF
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(FF) {
        this._pointerPickingConfiguration.pointerUpFastCheck = FF
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(FF) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = FF
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(FF) {
        this._pointerPickingConfiguration.skipPointerMovePicking = FF
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(FF) {
        this._pointerPickingConfiguration.skipPointerDownPicking = FF
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(FF) {
        this._pointerPickingConfiguration.skipPointerUpPicking = FF
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return mF.DragMovementThreshold
      }
      static set DragMovementThreshold(FF) {
        mF.DragMovementThreshold = FF
      }
      static get LongPressDelay() {
        return mF.LongPressDelay
      }
      static set LongPressDelay(FF) {
        mF.LongPressDelay = FF
      }
      static get DoubleClickDelay() {
        return mF.DoubleClickDelay
      }
      static set DoubleClickDelay(FF) {
        mF.DoubleClickDelay = FF
      }
      static get ExclusiveDoubleClickMode() {
        return mF.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(FF) {
        mF.ExclusiveDoubleClickMode = FF
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? rF.o.ZeroReadOnly
      }
      bindEyePosition(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const KF = this._eyePosition,
          sF = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          AF = this.floatingOriginOffset,
          uF = II.set(KF.x, KF.y, KF.z, sF ? -1 : 1),
          iF = uF.subtractFromFloatsToRef(AF.x, AF.y, AF.z, 0, KI);
        return FF && (IF ? FF.setFloat3(cF, iF.x, iF.y, iF.z) : FF.setVector4(cF, iF)), uF
      }
      finalizeSceneUbo() {
        const FF = this.getSceneUniformBuffer(),
          cF = this.bindEyePosition(null),
          IF = this.floatingOriginOffset;
        return FF.updateFloat4("vEyePosition", cF.x - IF.x, cF.y - IF.y, cF.z - IF.z, cF.w), FF.update(), FF
      }
      set useRightHandedSystem(FF) {
        this._useRightHandedSystem !== FF && (this._useRightHandedSystem = FF, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(FF) {
        this._currentStepId = FF
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(FF) {
        this._fogEnabled !== FF && (this._fogEnabled = FF, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(FF) {
        this._fogMode !== FF && (this._fogMode = FF, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(FF) {
        this._shadowsEnabled !== FF && (this._shadowsEnabled = FF, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(FF) {
        this._lightsEnabled !== FF && (this._lightsEnabled = FF, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(FF) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), FF && (this._unObserveActiveCameras = (0, gF.d)(FF, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = FF
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(FF) {
        FF !== this._activeCamera && (this._activeCamera = FF, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return AI.DefaultMaterialFactory !== AI._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = AI.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(FF) {
        this._defaultMaterial = FF
      }
      set texturesEnabled(FF) {
        this._texturesEnabled !== FF && (this._texturesEnabled = FF, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(FF) {
        if (this._frameGraph) return this._frameGraph = FF, void(FF || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = FF, FF && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(FF) {
        this._skeletonsEnabled !== FF && (this._skeletonsEnabled = FF, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = AI.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const FF of this._transientComponents) FF.register();
          this._transientComponents.length = 0
        }
      }
      cuF(FF) {
        this._components.push(FF), this._transientComponents.push(FF);
        const cF = FF;
        cF.addFromContainer && cF.serialize && this._serializableComponents.push(cF)
      }
      _getComponent(FF) {
        for (const cF of this._components)
          if (cF.name === FF) return cF;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(FF, cF) {
        this._inputManager = new mF(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new ZF.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new uF.c, this.ambientColor = new ZF.d(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new uF.c, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.uC = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.Iw = new uF.c, this._onDisposeObserver = null, this.onBeforeRenderObservable = new uF.c, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new uF.c, this.onAfterRenderCameraObservable = new uF.c, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new uF.c, this.onAfterAnimationsObservable = new uF.c, this.onBeforeDrawPhaseObservable = new uF.c, this.onAfterDrawPhaseObservable = new uF.c, this.onReadyObservable = new uF.c, this.onBeforeCameraRenderObservable = new uF.c, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new uF.c, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new uF.c, this.onAfterActiveMeshesEvaluationObservable = new uF.c, this.onBeforeParticlesRenderingObservable = new uF.c, this.onAfterParticlesRenderingObservable = new uF.c, this.onDataLoadedObservable = new uF.c, this.onNewCameraAddedObservable = new uF.c, this.onCameraRemovedObservable = new uF.c, this.onNewLightAddedObservable = new uF.c, this.onLightRemovedObservable = new uF.c, this.onNewGeometryAddedObservable = new uF.c, this.onGeometryRemovedObservable = new uF.c, this.onNewTransformNodeAddedObservable = new uF.c, this.onTransformNodeRemovedObservable = new uF.c, this.onNewMeshAddedObservable = new uF.c, this.onMeshRemovedObservable = new uF.c, this.onNewSkeletonAddedObservable = new uF.c, this.onSkeletonRemovedObservable = new uF.c, this.onNewParticleSystemAddedObservable = new uF.c, this.onParticleSystemRemovedObservable = new uF.c, this.onNewAnimationGroupAddedObservable = new uF.c, this.onAnimationGroupRemovedObservable = new uF.c, this.onNewMaterialAddedObservable = new uF.c, this.onNewMultiMaterialAddedObservable = new uF.c, this.onMaterialRemovedObservable = new uF.c, this.onMultiMaterialRemovedObservable = new uF.c, this.onNewTextureAddedObservable = new uF.c, this.onTextureRemovedObservable = new uF.c, this.onNewFrameGraphAddedObservable = new uF.c, this.onFrameGraphRemovedObservable = new uF.c, this.onNewObjectRendererAddedObservable = new uF.c, this.onObjectRendererRemovedObservable = new uF.c, this.onNewPostProcessAddedObservable = new uF.c, this.onPostProcessRemovedObservable = new uF.c, this.onNewEffectLayerAddedObservable = new uF.c, this.onEffectLayerRemovedObservable = new uF.c, this.onBeforeRenderTargetsRenderObservable = new uF.c, this.onAfterRenderTargetsRenderObservable = new uF.c, this.onBeforeStepObservable = new uF.c, this.onAfterStepObservable = new uF.c, this.onActiveCameraChanged = new uF.c, this.onActiveCamerasChanged = new uF.c, this.onBeforeRenderingGroupObservable = new uF.c, this.onAfterRenderingGroupObservable = new uF.c, this.onMeshImportedObservable = new uF.c, this.onAnimationFileImportedObservable = new uF.c, this.onEnvironmentTextureChangedObservable = new uF.c, this.onMeshUnderPointerUpdatedObservable = new uF.c, this._registeredForLateAnimationBindings = new iF.d(256), this._pointerPickingConfiguration = new WF, this.onPrePointerObservable = new uF.c, this.onPointerObservable = new uF.c, this.onPreKeyboardObservable = new uF.c, this.onKeyboardObservable = new uF.c, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = AI.FOGMODE_NONE, this.fogColor = new ZF.d(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.r_ = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new rF.o(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new iF.d(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new nF.c, this._activeIndices = new nF.c, this._activeParticles = new nF.c, this._activeBones = new nF.c, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new iF.f(256), this._processedMaterials = new iF.f(256), this._renderTargets = new iF.d(256), this._materialsRenderTargets = new iF.d(256), this._activeParticleSystems = new iF.f(256), this._activeSkeletons = new iF.d(32), this._softwareSkinnedMeshes = new iF.d(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = rF.e.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = SF.f.Create(), this._beforeClearStage = SF.f.Create(), this._beforeRenderTargetClearStage = SF.f.Create(), this._gatherRenderTargetsStage = SF.f.Create(), this._gatherActiveCameraRenderTargetsStage = SF.f.Create(), this._isReadyForMeshStage = SF.f.Create(), this._beforeEvaluateActiveMeshStage = SF.f.Create(), this._evaluateSubMeshStage = SF.f.Create(), this._preActiveMeshStage = SF.f.Create(), this._cameraDrawRenderTargetStage = SF.f.Create(), this._beforeCameraDrawStage = SF.f.Create(), this._beforeRenderTargetDrawStage = SF.f.Create(), this._beforeRenderingGroupDrawStage = SF.f.Create(), this._beforeRenderingMeshStage = SF.f.Create(), this._afterRenderingMeshStage = SF.f.Create(), this._afterRenderingGroupDrawStage = SF.f.Create(), this._afterCameraDrawStage = SF.f.Create(), this._afterCameraPostProcessStage = SF.f.Create(), this._afterRenderTargetDrawStage = SF.f.Create(), this._afterRenderTargetPostProcessStage = SF.f.Create(), this._afterRenderStage = SF.f.Create(), this._pointerMoveStage = SF.f.Create(), this._pointerDownStage = SF.f.Create(), this._pointerUpStage = SF.f.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new uF.c, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const IF = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...cF
        };
        this.defaultCameraLayerMask = IF.defaultCameraLayerMask, this.defaultRenderableLayerMask = IF.defaultRenderableLayerMask, FF = this._engine = FF || tF.e.LastCreatedEngine, IF.virtual ? FF._virtualScenes.push(this) : (tF.e._LastCreatedScene = this, FF.scenes.push(this)), (FF.getCreationOptions().useLargeWorldRendering || cF?.useFloatingOrigin) && ((0, BF.g)(), this._floatingOriginScene = this, BF.e.vN = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new JF.e(this), zF.b && (this.postProcessManager = new zF.b(this)), (0, VF.k)() && this.attachControl(), this._createUbo(), GF.e && (this._imageProcessingConfiguration = new GF.e), this.setDefaultCandidateProviders(), IF.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = IF.useMaterialMeshMap, this.useClonedMeshMap = IF.useClonedMeshMap, cF && cF.virtual || FF.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(FF) {
        return this._defaultSubMeshCandidates.data = FF.dL, this._defaultSubMeshCandidates.length = FF.dL.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = FF => this._getDefaultSubMeshCandidates(FF), this.getIntersectingSubMeshCandidates = (FF, cF) => this._getDefaultSubMeshCandidates(FF), this.getCollidingSubMeshCandidates = (FF, cF) => this._getDefaultSubMeshCandidates(FF)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(FF) {
        this._inputManager.pointerX = FF
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(FF) {
        this._inputManager.pointerY = FF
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
      isCachedMaterialInvalid(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== cF || this._cachedMaterial !== FF || this._cachedVisibility !== IF
      }
      gY() {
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
      simulatePointerMove(FF, cF) {
        return this._inputManager.simulatePointerMove(FF, cF), this
      }
      simulatePointerDown(FF, cF) {
        return this._inputManager.simulatePointerDown(FF, cF), this
      }
      simulatePointerUp(FF, cF, IF) {
        return this._inputManager.simulatePointerUp(FF, cF, IF), this
      }
      isPointerCaptured() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(FF)
      }
      attachControl() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(FF, cF, IF)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let FF, cF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const IF = this.gY(),
          KF = IF.currentRenderPassId;
        IF.currentRenderPassId = this.activeCamera?.renderPassId ?? KF;
        let sF = !0;
        for (this._pendingData.length > 0 && (sF = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && sF && (sF = this.depthPeelingRenderer.isReady()), cF && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), FF = 0; FF < this.meshes.length; FF++) {
          const KF = this.meshes[FF];
          if (!KF.dL || 0 === KF.dL.length) continue;
          if (!KF.isReady(!0)) {
            sF = !1;
            continue
          }
          const AF = KF.hasThinInstances || "InstancedMesh" === KF.getClassName() || "InstancedLinesMesh" === KF.getClassName() || IF.getCaps().instancedArrays && KF.instances.length > 0;
          for (let FF = 0, cF = this._isReadyForMeshStage; FF < cF.length; FF++) {
            cF[FF].action(KF, AF) || (sF = !1)
          }
          if (!cF) continue;
          const uF = KF.material || this.defaultMaterial;
          if (uF)
            if (uF._storeEffectOnSubMeshes)
              for (const FF of KF.dL) {
                const cF = FF.Kz();
                cF && cF.hasRenderTargetTextures && null != cF.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(cF) && (this._processedMaterials.push(cF), this._materialsRenderTargets.concatWithNoDuplicate(cF.getRenderTargetTextures()))
              } else uF.hasRenderTargetTextures && null != uF.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(uF) && (this._processedMaterials.push(uF), this._materialsRenderTargets.concatWithNoDuplicate(uF.getRenderTargetTextures()))
        }
        if (cF) {
          for (FF = 0; FF < this._materialsRenderTargets.length; ++FF) {
            this._materialsRenderTargets.data[FF].isReadyForRendering() || (sF = !1)
          }
          for (FF = 0; FF < this.customRenderTargets.length; ++FF) {
            this.customRenderTargets[FF].isReadyForRendering() || (sF = !1)
          }
        }
        for (FF = 0; FF < this.geometries.length; FF++) {
          2 === this.geometries[FF].delayLoadState && (sF = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const AF of this.activeCameras) AF.isReady(!0) || (sF = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (sF = !1));
        for (const AF of this.uC) AF.isReady() || (sF = !1);
        if (this.proceduralTexturesEnabled)
          for (const AF of this.proceduralTextures) AF.isReady() || (sF = !1);
        if (this.layers)
          for (const AF of this.layers) AF.isReady() || (sF = !1);
        if (this.effectLayers)
          for (const AF of this.effectLayers) AF.isLayerReady() || (sF = !1);
        for (const AF of this._isReadyChecks) AF.isReady() || (sF = !1);
        return IF.areAllEffectsReady() || (sF = !1), IF.currentRenderPassId = KF, sF
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(FF) {
        this.onBeforeRenderObservable.add(FF)
      }
      unregisterBeforeRender(FF) {
        this.onBeforeRenderObservable.removeCallback(FF)
      }
      registerAfterRender(FF) {
        this.onAfterRenderObservable.add(FF)
      }
      unregisterAfterRender(FF) {
        this.onAfterRenderObservable.removeCallback(FF)
      }
      _executeOnceBeforeRender(FF) {
        const cF = () => {
          FF(), setTimeout((() => {
            this.unregisterBeforeRender(cF)
          }))
        };
        this.registerBeforeRender(cF)
      }
      executeOnceBeforeRender(FF, cF) {
        void 0 !== cF ? setTimeout((() => {
          this._executeOnceBeforeRender(FF)
        }), cF) : this._executeOnceBeforeRender(FF)
      }
      addPendingData(FF) {
        this._pendingData.push(FF)
      }
      removePendingData(FF) {
        const cF = this.isLoading,
          IF = this._pendingData.indexOf(FF); - 1 !== IF && this._pendingData.splice(IF, 1), cF && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(FF) {
        -1 === this._isReadyChecks.indexOf(FF) && this._isReadyChecks.push(FF)
      }
      removeIsReadyCheck(FF) {
        const cF = this._isReadyChecks.indexOf(FF); - 1 !== cF && this._isReadyChecks.splice(cF, 1)
      }
      executeWhenReady(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(FF), null === this._executeWhenReadyTimeoutId && this._checkIsReady(cF)
      }
      async whenReadyAsync() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((cF => {
          this.executeWhenReady((() => {
            cF()
          }), FF)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = AF.e.Now;
        else if (this.onReadyTimeoutDuration > 0 && AF.e.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(FF)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(FF)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = AF.e.Now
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
      setTransformMatrix(FF, cF, IF, KF) {
        this._multiviewSceneUboIsActive = !!(IF && KF && this._multiviewSceneUbo), this._viewUpdateFlag === FF.updateFlag && this._projectionUpdateFlag === cF.updateFlag || (this._viewUpdateFlag = FF.updateFlag, this._projectionUpdateFlag = cF.updateFlag, this._viewMatrix = FF, this._projectionMatrix = cF, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new rF.e), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? jF.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = jF.d.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(IF, KF) : this._sceneUbo.useUbo && (this._sceneUbo.dIF("viewProjection", this._transformMatrix), this._sceneUbo.dIF("view", this._viewMatrix), this._sceneUbo.dIF("projection", this._projectionMatrix), this._sceneUbo.dIF("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(FF, cF) {
        const IF = "boolean" === typeof cF ? cF : cF?.trackUBOsInFrame,
          KF = new kF.e(this._engine, void 0, !1, FF ?? "bB", void 0, IF);
        return KF.addUniform("viewProjection", 16), KF.addUniform("view", 16), KF.addUniform("projection", 16), KF.addUniform("vEyePosition", 4), KF.addUniform("inverseProjection", 16), KF
      }
      setSceneUniformBuffer(FF) {
        this._sceneUbo = FF, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : rF.o.ZeroReadOnly
      }
      getUniqueId() {
        return NF.UniqueId
      }
      tuF(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(FF), FF._resyncLightSources(), FF.parent || FF._addToSceneRootNodes(), sF.b.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(FF)
          })), cF)) {
          const cF = FF.getChildMeshes();
          for (const FF of cF) this.tuF(FF)
        }
      }
      uE(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const IF = this.meshes.indexOf(FF);
        if (-1 !== IF && (this.meshes.splice(IF, 1), FF.parent || FF._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(FF), this.onMeshRemovedObservable.notifyObservers(FF), cF) {
          const cF = FF.getChildMeshes();
          for (const FF of cF) this.uE(FF)
        }
        return IF
      }
      addTransformNode(FF) {
        this._blockEntityCollection || FF.vN() === this && -1 !== FF._indexInSceneTransformNodesArray || (FF._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(FF), FF.parent || FF._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(FF))
      }
      removeTransformNode(FF) {
        const cF = FF._indexInSceneTransformNodesArray;
        if (-1 !== cF) {
          if (cF !== this.transformNodes.length - 1) {
            const FF = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[cF] = FF, FF._indexInSceneTransformNodesArray = cF
          }
          FF._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), FF.parent || FF._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(FF), cF
      }
      removeSkeleton(FF) {
        const cF = this.skeletons.indexOf(FF);
        return -1 !== cF && (this.skeletons.splice(cF, 1), this.onSkeletonRemovedObservable.notifyObservers(FF), this._executeActiveContainerCleanup(this._activeSkeletons)), cF
      }
      removeMorphTargetManager(FF) {
        const cF = this.morphTargetManagers.indexOf(FF);
        return -1 !== cF && this.morphTargetManagers.splice(cF, 1), cF
      }
      removeLight(FF) {
        const cF = this.lights.indexOf(FF);
        if (-1 !== cF) {
          for (const cF of this.meshes) cF._removeLightSource(FF, !1);
          this.lights.splice(cF, 1), this.sortLightsByPriority(), FF.parent || FF._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(FF)
        }
        return cF
      }
      removeCamera(FF) {
        const cF = this.cameras.indexOf(FF);
        if (-1 !== cF && (this.cameras.splice(cF, 1), FF.parent || FF._removeFromSceneRootNodes()), this.activeCameras) {
          const cF = this.activeCameras.indexOf(FF); - 1 !== cF && this.activeCameras.splice(cF, 1)
        }
        return this.activeCamera === FF && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(FF), cF
      }
      removeParticleSystem(FF) {
        const cF = this.uC.indexOf(FF);
        return -1 !== cF && (this.uC.splice(cF, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(FF), cF
      }
      removeAnimation(FF) {
        const cF = this.animations.indexOf(FF);
        return -1 !== cF && this.animations.splice(cF, 1), cF
      }
      stopAnimation(FF, cF, IF) {}
      removeAnimationGroup(FF) {
        const cF = this.animationGroups.indexOf(FF);
        return -1 !== cF && this.animationGroups.splice(cF, 1), this.onAnimationGroupRemovedObservable.notifyObservers(FF), cF
      }
      removeMultiMaterial(FF) {
        const cF = this.multiMaterials.indexOf(FF);
        return -1 !== cF && this.multiMaterials.splice(cF, 1), this.onMultiMaterialRemovedObservable.notifyObservers(FF), cF
      }
      removeMaterial(FF) {
        const cF = FF._indexInSceneMaterialArray;
        if (-1 !== cF && cF < this.materials.length) {
          if (cF !== this.materials.length - 1) {
            const FF = this.materials[this.materials.length - 1];
            this.materials[cF] = FF, FF._indexInSceneMaterialArray = cF
          }
          FF._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(FF), cF
      }
      removeActionManager(FF) {
        const cF = this.actionManagers.indexOf(FF);
        return -1 !== cF && this.actionManagers.splice(cF, 1), cF
      }
      removeTexture(FF) {
        const cF = this.textures.indexOf(FF);
        return -1 !== cF && this.textures.splice(cF, 1), this.onTextureRemovedObservable.notifyObservers(FF), cF
      }
      removeFrameGraph(FF) {
        const cF = this.frameGraphs.indexOf(FF);
        return -1 !== cF && this.frameGraphs.splice(cF, 1), this.onFrameGraphRemovedObservable.notifyObservers(FF), cF
      }
      removeObjectRenderer(FF) {
        const cF = this.objectRenderers.indexOf(FF);
        return -1 !== cF && this.objectRenderers.splice(cF, 1), this.onObjectRendererRemovedObservable.notifyObservers(FF), cF
      }
      removePostProcess(FF) {
        const cF = this.postProcesses.indexOf(FF);
        return -1 !== cF && this.postProcesses.splice(cF, 1), this.onPostProcessRemovedObservable.notifyObservers(FF), cF
      }
      removeEffectLayer(FF) {
        const cF = this.effectLayers.indexOf(FF);
        return -1 !== cF && this.effectLayers.splice(cF, 1), this.onEffectLayerRemovedObservable.notifyObservers(FF), cF
      }
      addLight(FF) {
        if (!this._blockEntityCollection) {
          this.lights.push(FF), this.sortLightsByPriority(), FF.parent || FF._addToSceneRootNodes();
          for (const cF of this.meshes) - 1 === cF.lightSources.indexOf(FF) && (cF.lightSources.push(FF), cF._resyncLightSources());
          sF.b.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(FF)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(EF.e.CompareLightsPriority)
      }
      addCamera(FF) {
        this._blockEntityCollection || (this.cameras.push(FF), sF.b.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(FF)
        })), FF.parent || FF._addToSceneRootNodes())
      }
      addSkeleton(FF) {
        this._blockEntityCollection || (this.skeletons.push(FF), sF.b.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(FF)
        })))
      }
      addParticleSystem(FF) {
        this._blockEntityCollection || (this.uC.push(FF), sF.b.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(FF)
        })))
      }
      addAnimation(FF) {
        this._blockEntityCollection || this.animations.push(FF)
      }
      addAnimationGroup(FF) {
        this._blockEntityCollection || (this.animationGroups.push(FF), sF.b.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(FF)
        })))
      }
      addMultiMaterial(FF) {
        this._blockEntityCollection || (this.multiMaterials.push(FF), sF.b.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(FF)
        })))
      }
      addMaterial(FF) {
        this._blockEntityCollection || FF.vN() === this && -1 !== FF._indexInSceneMaterialArray || (FF._indexInSceneMaterialArray = this.materials.length, this.materials.push(FF), sF.b.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(FF)
        })))
      }
      addMorphTargetManager(FF) {
        this._blockEntityCollection || this.morphTargetManagers.push(FF)
      }
      addGeometry(FF) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[FF.uniqueId] = this.geometries.length), this.geometries.push(FF))
      }
      addActionManager(FF) {
        this.actionManagers.push(FF)
      }
      addTexture(FF) {
        this._blockEntityCollection || (this.textures.push(FF), this.onNewTextureAddedObservable.notifyObservers(FF))
      }
      addFrameGraph(FF) {
        this.frameGraphs.push(FF), sF.b.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(FF)
        }))
      }
      addObjectRenderer(FF) {
        this.objectRenderers.push(FF), sF.b.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(FF)
        }))
      }
      addPostProcess(FF) {
        this._blockEntityCollection || (this.postProcesses.push(FF), sF.b.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(FF)
        })))
      }
      addEffectLayer(FF) {
        this._blockEntityCollection || (this.effectLayers.push(FF), sF.b.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(FF)
        })))
      }
      switchActiveCamera(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = FF, cF && FF.attachControl())
      }
      setActiveCameraById(FF) {
        const cF = this.getCameraById(FF);
        return cF ? (this.activeCamera = cF, cF) : null
      }
      setActiveCameraByName(FF) {
        const cF = this.getCameraByName(FF);
        return cF ? (this.activeCamera = cF, cF) : null
      }
      getAnimationGroupByName(FF) {
        for (let cF = 0; cF < this.animationGroups.length; cF++)
          if (this.animationGroups[cF].name === FF) return this.animationGroups[cF];
        return null
      }
      _getMaterial(FF, cF) {
        for (let IF = 0; IF < this.materials.length; IF++) {
          const FF = this.materials[IF];
          if (cF(FF)) return FF
        }
        if (FF)
          for (let IF = 0; IF < this.multiMaterials.length; IF++) {
            const FF = this.multiMaterials[IF];
            if (cF(FF)) return FF
          }
        return null
      }
      getMaterialByUniqueID(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(FF, cF)
      }
      getMaterialByUniqueId(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(cF, (cF => cF.uniqueId === FF))
      }
      getMaterialById(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(cF, (cF => cF.id === FF))
      }
      getMaterialByName(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(cF, (cF => cF.name === FF))
      }
      getLastMaterialById(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let IF = this.materials.length - 1; IF >= 0; IF--)
          if (this.materials[IF].id === FF) return this.materials[IF];
        if (cF)
          for (let IF = this.multiMaterials.length - 1; IF >= 0; IF--)
            if (this.multiMaterials[IF].id === FF) return this.multiMaterials[IF];
        return null
      }
      getTextureByUniqueId(FF) {
        for (let cF = 0; cF < this.textures.length; cF++)
          if (this.textures[cF].uniqueId === FF) return this.textures[cF];
        return null
      }
      getTextureByName(FF) {
        for (let cF = 0; cF < this.textures.length; cF++)
          if (this.textures[cF].name === FF) return this.textures[cF];
        return null
      }
      getCameraById(FF) {
        for (let cF = 0; cF < this.cameras.length; cF++)
          if (this.cameras[cF].id === FF) return this.cameras[cF];
        return null
      }
      getCameraByUniqueId(FF) {
        for (let cF = 0; cF < this.cameras.length; cF++)
          if (this.cameras[cF].uniqueId === FF) return this.cameras[cF];
        return null
      }
      getCameraByName(FF) {
        for (let cF = 0; cF < this.cameras.length; cF++)
          if (this.cameras[cF].name === FF) return this.cameras[cF];
        return null
      }
      getBoneById(FF) {
        for (let cF = 0; cF < this.skeletons.length; cF++) {
          const IF = this.skeletons[cF];
          for (let cF = 0; cF < IF.bones.length; cF++)
            if (IF.bones[cF].id === FF) return IF.bones[cF]
        }
        return null
      }
      getBoneByName(FF) {
        for (let cF = 0; cF < this.skeletons.length; cF++) {
          const IF = this.skeletons[cF];
          for (let cF = 0; cF < IF.bones.length; cF++)
            if (IF.bones[cF].name === FF) return IF.bones[cF]
        }
        return null
      }
      getLightByName(FF) {
        for (let cF = 0; cF < this.lights.length; cF++)
          if (this.lights[cF].name === FF) return this.lights[cF];
        return null
      }
      getLightById(FF) {
        for (let cF = 0; cF < this.lights.length; cF++)
          if (this.lights[cF].id === FF) return this.lights[cF];
        return null
      }
      getLightByUniqueId(FF) {
        for (let cF = 0; cF < this.lights.length; cF++)
          if (this.lights[cF].uniqueId === FF) return this.lights[cF];
        return null
      }
      getParticleSystemById(FF) {
        for (let cF = 0; cF < this.uC.length; cF++)
          if (this.uC[cF].id === FF) return this.uC[cF];
        return null
      }
      getGeometryById(FF) {
        for (let cF = 0; cF < this.geometries.length; cF++)
          if (this.geometries[cF].id === FF) return this.geometries[cF];
        return null
      }
      _getGeometryByUniqueId(FF) {
        if (this._geometriesByUniqueId) {
          const cF = this._geometriesByUniqueId[FF];
          if (void 0 !== cF) return this.geometries[cF]
        } else
          for (let cF = 0; cF < this.geometries.length; cF++)
            if (this.geometries[cF].uniqueId === FF) return this.geometries[cF];
        return null
      }
      getFrameGraphByName(FF) {
        for (let cF = 0; cF < this.frameGraphs.length; cF++)
          if (this.frameGraphs[cF].name === FF) return this.frameGraphs[cF];
        return null
      }
      pushGeometry(FF, cF) {
        return !(!cF && this._getGeometryByUniqueId(FF.uniqueId)) && (this.addGeometry(FF), sF.b.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(FF)
        })), !0)
      }
      removeGeometry(FF) {
        let cF;
        if (this._geometriesByUniqueId) {
          if (cF = this._geometriesByUniqueId[FF.uniqueId], void 0 === cF) return !1
        } else if (cF = this.geometries.indexOf(FF), cF < 0) return !1;
        if (cF !== this.geometries.length - 1) {
          const FF = this.geometries[this.geometries.length - 1];
          FF && (this.geometries[cF] = FF, this._geometriesByUniqueId && (this._geometriesByUniqueId[FF.uniqueId] = cF))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[FF.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(FF), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(FF) {
        for (let cF = 0; cF < this.meshes.length; cF++)
          if (this.meshes[cF].id === FF) return this.meshes[cF];
        return null
      }
      getMeshesById(FF) {
        return this.meshes.filter((function(cF) {
          return cF.id === FF
        }))
      }
      getTransformNodeById(FF) {
        for (let cF = 0; cF < this.transformNodes.length; cF++)
          if (this.transformNodes[cF].id === FF) return this.transformNodes[cF];
        return null
      }
      getTransformNodeByUniqueId(FF) {
        for (let cF = 0; cF < this.transformNodes.length; cF++)
          if (this.transformNodes[cF].uniqueId === FF) return this.transformNodes[cF];
        return null
      }
      getTransformNodesById(FF) {
        return this.transformNodes.filter((function(cF) {
          return cF.id === FF
        }))
      }
      getMeshByUniqueId(FF) {
        for (let cF = 0; cF < this.meshes.length; cF++)
          if (this.meshes[cF].uniqueId === FF) return this.meshes[cF];
        return null
      }
      getLastMeshById(FF) {
        for (let cF = this.meshes.length - 1; cF >= 0; cF--)
          if (this.meshes[cF].id === FF) return this.meshes[cF];
        return null
      }
      getLastTransformNodeById(FF) {
        for (let cF = this.transformNodes.length - 1; cF >= 0; cF--)
          if (this.transformNodes[cF].id === FF) return this.transformNodes[cF];
        return null
      }
      getLastEntryById(FF) {
        let cF;
        for (cF = this.meshes.length - 1; cF >= 0; cF--)
          if (this.meshes[cF].id === FF) return this.meshes[cF];
        for (cF = this.transformNodes.length - 1; cF >= 0; cF--)
          if (this.transformNodes[cF].id === FF) return this.transformNodes[cF];
        for (cF = this.cameras.length - 1; cF >= 0; cF--)
          if (this.cameras[cF].id === FF) return this.cameras[cF];
        for (cF = this.lights.length - 1; cF >= 0; cF--)
          if (this.lights[cF].id === FF) return this.lights[cF];
        for (cF = this.skeletons.length - 1; cF >= 0; cF--) {
          const IF = this.skeletons[cF];
          for (let cF = IF.bones.length - 1; cF >= 0; cF--)
            if (IF.bones[cF].id === FF) return IF.bones[cF]
        }
        return null
      }
      getNodeById(FF) {
        const cF = this.getMeshById(FF);
        if (cF) return cF;
        const IF = this.getTransformNodeById(FF);
        if (IF) return IF;
        const KF = this.getLightById(FF);
        if (KF) return KF;
        const sF = this.getCameraById(FF);
        if (sF) return sF;
        const AF = this.getBoneById(FF);
        return AF || null
      }
      getNodeByName(FF) {
        const cF = this.getMeshByName(FF);
        if (cF) return cF;
        const IF = this.getTransformNodeByName(FF);
        if (IF) return IF;
        const KF = this.getLightByName(FF);
        if (KF) return KF;
        const sF = this.getCameraByName(FF);
        if (sF) return sF;
        const AF = this.getBoneByName(FF);
        return AF || null
      }
      getMeshByName(FF) {
        for (let cF = 0; cF < this.meshes.length; cF++)
          if (this.meshes[cF].name === FF) return this.meshes[cF];
        return null
      }
      getTransformNodeByName(FF) {
        for (let cF = 0; cF < this.transformNodes.length; cF++)
          if (this.transformNodes[cF].name === FF) return this.transformNodes[cF];
        return null
      }
      getLastSkeletonById(FF) {
        for (let cF = this.skeletons.length - 1; cF >= 0; cF--)
          if (this.skeletons[cF].id === FF) return this.skeletons[cF];
        return null
      }
      getSkeletonByUniqueId(FF) {
        for (let cF = 0; cF < this.skeletons.length; cF++)
          if (this.skeletons[cF].uniqueId === FF) return this.skeletons[cF];
        return null
      }
      getSkeletonById(FF) {
        for (let cF = 0; cF < this.skeletons.length; cF++)
          if (this.skeletons[cF].id === FF) return this.skeletons[cF];
        return null
      }
      getSkeletonByName(FF) {
        for (let cF = 0; cF < this.skeletons.length; cF++)
          if (this.skeletons[cF].name === FF) return this.skeletons[cF];
        return null
      }
      getMorphTargetManagerById(FF) {
        for (let cF = 0; cF < this.morphTargetManagers.length; cF++)
          if (this.morphTargetManagers[cF].uniqueId === FF) return this.morphTargetManagers[cF];
        return null
      }
      getMorphTargetById(FF) {
        for (let cF = 0; cF < this.morphTargetManagers.length; ++cF) {
          const IF = this.morphTargetManagers[cF];
          for (let cF = 0; cF < IF.numTargets; ++cF) {
            const KF = IF.getTarget(cF);
            if (KF.id === FF) return KF
          }
        }
        return null
      }
      getMorphTargetByName(FF) {
        for (let cF = 0; cF < this.morphTargetManagers.length; ++cF) {
          const IF = this.morphTargetManagers[cF];
          for (let cF = 0; cF < IF.numTargets; ++cF) {
            const KF = IF.getTarget(cF);
            if (KF.name === FF) return KF
          }
        }
        return null
      }
      getPostProcessByName(FF) {
        for (let cF = 0; cF < this.postProcesses.length; ++cF) {
          const IF = this.postProcesses[cF];
          if (IF.name === FF) return IF
        }
        return null
      }
      isActiveMesh(FF) {
        return -1 !== this._activeMeshes.indexOf(FF)
      }
      get uid() {
        return this._uid || (this._uid = KF.l.RandomId()), this._uid
      }
      addExternalData(FF, cF) {
        return this._externalData || (this._externalData = new bF), this._externalData.add(FF, cF)
      }
      getExternalData(FF) {
        return this._externalData ? this._externalData.get(FF) : null
      }
      getOrAddExternalDataWithFactory(FF, cF) {
        return this._externalData || (this._externalData = new bF), this._externalData.getOrAddWithFactory(FF, cF)
      }
      removeExternalData(FF) {
        return this._externalData.remove(FF)
      }
      _evaluateSubMesh(FF, cF, IF, KF) {
        if (KF || FF.isInFrustum(this._frustumPlanes)) {
          for (let KF = 0, sF = this._evaluateSubMeshStage; KF < sF.length; KF++) {
            sF[KF].action(cF, FF)
          }
          const IF = FF.Kz();
          null !== IF && void 0 !== IF && (IF.hasRenderTargetTextures && null != IF.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(IF) && (this._processedMaterials.push(IF), this._materialsRenderTargets.concatWithNoDuplicate(IF.getRenderTargetTextures())), this._renderingManager.dispatch(FF, cF, IF))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(FF) {
        this._preventFreeActiveMeshesAndRenderingGroups !== FF && (FF && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = FF)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let FF = 0; FF < this.activeCameras.length; FF++) {
            const cF = this.activeCameras[FF];
            cF && cF._activeMeshes && cF._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let FF = 0; FF < this.textures.length; FF++) {
            const cF = this.textures[FF];
            cF && cF.renderList && cF.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          AF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const uF = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const FF of uF) FF.objectRenderer._freezeActiveMeshes(KF);
          return this._freezeActiveMeshesCancel = (0, sF.c)((() => {
            let FF = !0,
              cF = !0;
            for (const IF of uF) FF && (FF = IF.objectRenderer._isFrozen), cF && (cF = null !== IF.objectRenderer._freezeActiveMeshesCancel);
            if (FF) return !0;
            if (!cF) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = AF, this._skipEvaluateActiveMeshesCompletely = FF, cF?.()
          }), ((FF, cF) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), cF) {
              const cF = "Scene: Timeout while waiting for meshes to be frozen.";
              IF ? IF(cF) : (FI.e.Error(cF), FF && FI.e.Error(FF))
            } else {
              const cF = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              IF ? IF(cF) : (FI.e.Error(cF), FF && (FI.e.Error(FF), FF.stack && FI.e.Error(FF.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = AF, this._skipEvaluateActiveMeshesCompletely = FF, KF)
              for (let FF = 0; FF < this._activeMeshes.length; FF++) this._activeMeshes.data[FF]._freeze();
            cF && cF()
          } else IF && IF("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let FF = 0; FF < this.meshes.length; FF++) {
          const cF = this.meshes[FF];
          cF._internalAbstractMeshDataInfo && (cF._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const FF = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const cF of FF) cF.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let FF = 0; FF < this._activeMeshes.length; FF++) this._activeMeshes.data[FF]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(FF) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => FF.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const FF = this._activeMeshes.length;
            for (let cF = 0; cF < FF; cF++) {
              this._activeMeshes.data[cF].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const FF = this._activeParticleSystems.length;
            for (let cF = 0; cF < FF; cF++) this._activeParticleSystems.data[cF].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let sF = 0, AF = this._beforeEvaluateActiveMeshStage; sF < AF.length; sF++) {
          AF[sF].action()
        }
        const FF = this.getActiveMeshCandidates(),
          cF = FF.length,
          IF = nF.c.Enabled,
          KF = this.customLODSelector;
        for (let sF = 0; sF < cF; sF++) {
          const cF = FF.data[sF],
            AF = !KF && !cF.Gw && !cF._internalMeshDataInfo?._LODLevels.length;
          let uF, iF;
          if ((AF || (uF = cF._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), uF ? uF[1] = -1 : (uF = [cF, -1], cF._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, uF))), !cF.isBlocked) && (IF && this._totalVertices.addCount(cF.getTotalVertices(), !1), cF.isReady() && cF.isEnabled() && !cF.HG.hasAZeroComponent)) {
            if (cF.computeWorldMatrix(), cF.actionManager && cF.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(cF), AF) iF = cF;
            else if (iF = KF ? KF(cF, this.activeCamera) : cF.getLOD(this.activeCamera), uF[0] = iF, uF[1] = this._frameId, void 0 === iF || null === iF) continue;
            if (iF !== cF && 0 !== iF.billboardMode && iF.computeWorldMatrix(), cF._preActivate(), cF.isVisible && cF.visibility > 0 && 0 !== (cF.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || cF.WY || cF.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(cF), this.activeCamera._activeMeshes.push(cF), iF !== cF && iF._activate(this._renderId, !1);
              for (let FF = 0, IF = this._preActiveMeshStage; FF < IF.length; FF++) {
                IF[FF].action(cF)
              }
              cF._activate(this._renderId, !1) && (cF.Gw ? cF._internalAbstractMeshDataInfo._actAsRegularMesh && (iF = cF) : iF._internalAbstractMeshDataInfo._onlyForInstances = !1, iF._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(cF, iF)), cF._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let FF = 0; FF < this.uC.length; FF++) {
            const cF = this.uC[FF];
            if (!cF.isStarted() || !cF.emitter) continue;
            const IF = cF.emitter;
            IF.position && !IF.isEnabled() || (this._activeParticleSystems.push(cF), cF.animate(), this._renderingManager.dispatchParticles(cF))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(FF) {
        this._skeletonsEnabled && FF.skeleton && (this._activeSkeletons.pushNoDuplicate(FF.skeleton) && (FF.skeleton.prepare(), this._activeBones.addCount(FF.skeleton.bones.length, !1)), FF.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(FF) && this.frameGraph && FF.applySkeleton(FF.skeleton))
      }
      _activeMesh(FF, cF) {
        this._prepareSkeleton(cF);
        let IF = FF.noF || FF.Gw || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || cF.WY;
        if (cF && cF.dL && cF.dL.length > 0) {
          const KF = this.getActiveSubMeshCandidates(cF),
            sF = KF.length;
          IF = IF || 1 === sF;
          for (let AF = 0; AF < sF; AF++) {
            const sF = KF.data[AF];
            this._evaluateSubMesh(sF, cF, FF, IF)
          }
        }
      }
      updateTransformMatrix(FF) {
        const cF = this.activeCamera;
        if (cF)
          if (cF._renderingMultiview) {
            const IF = cF._rigCameras[0],
              KF = cF._rigCameras[1];
            this.setTransformMatrix(IF.getViewMatrix(), IF.getProjectionMatrix(FF), KF.getViewMatrix(), KF.getProjectionMatrix(FF))
          } else this.setTransformMatrix(cF.getViewMatrix(), cF.getProjectionMatrix(FF))
      }
      _bindFrameBuffer(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (FF && FF._multiviewTexture ? FF._multiviewTexture._bindFrameBuffer() : FF && FF.outputRenderTarget ? FF.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), cF && this._clearFrameBuffer(FF)
      }
      _clearFrameBuffer(FF) {
        if (FF && FF._multiviewTexture);
        else if (FF && FF.outputRenderTarget && !FF._renderingMultiview) {
          const cF = FF.outputRenderTarget;
          cF.onClearObservable.hasObservers() ? cF.onClearObservable.notifyObservers(this._engine) : cF.skipInitialClear || FF.isRightCamera || (this.autoClear && this._engine.clear(cF.clearColor || this._clearColor, !cF._cleared, !0, !0), cF._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (FF && FF._skipRendering) return;
        const sF = this._engine;
        if (this._activeCamera = FF, !this.activeCamera) throw new Error("Active camera not set");
        if (sF.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && IF) {
          let cF = !0;
          FF._renderingMultiview && FF.outputRenderTarget && (cF = FF.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, FF.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), FF._renderingMultiview && FF.outputRenderTarget && (FF.outputRenderTarget.skipInitialClear = cF)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = FF.outputRenderTarget?.renderPassId ?? FF.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let KF = 0; KF < this._softwareSkinnedMeshes.length; KF++) {
          const FF = this._softwareSkinnedMeshes.data[KF];
          FF.applySkeleton(FF.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), FF.customRenderTargets && FF.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(FF.customRenderTargets), cF && cF.customRenderTargets && cF.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(cF.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let KF = 0, iF = this._gatherActiveCameraRenderTargetsStage; KF < iF.length; KF++) {
          iF[KF].action(this._renderTargets)
        }
        let AF = !1;
        if (this.renderTargetsEnabled) {
          let FF;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            KF.l.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const cF = this.getBoundingBoxRenderer?.();
            for (let IF = 0; IF < this._renderTargets.length; IF++) {
              const KF = this._renderTargets.data[IF];
              if (KF._shouldRender()) {
                this._renderId++;
                const IF = KF.activeCamera && KF.activeCamera !== this.activeCamera;
                cF && !FF && (FF = cF.renderList.length > 0 ? cF.renderList.data.slice() : [], FF.length = cF.renderList.length), KF.render(IF, this.dumpNextRenderTargets), AF = !0
              }
            }
            cF && FF && (cF.renderList.data = FF, cF.renderList.length = FF.length), KF.l.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const cF = this.getBoundingBoxRenderer?.();
            cF && !FF && (FF = cF.renderList.length > 0 ? cF.renderList.data.slice() : [], FF.length = cF.renderList.length);
            for (let FF = 0, IF = this._cameraDrawRenderTargetStage; FF < IF.length; FF++) {
              AF = IF[FF].action(this.activeCamera) || AF
            }
            cF && FF && (cF.renderList.data = FF, cF.renderList.length = FF.length)
          }
          this._intermediateRendering = !1
        }
        AF && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || FF._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let KF = 0, iF = this._beforeCameraDrawStage; KF < iF.length; KF++) {
          iF[KF].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const uF = sF.snapshotRendering && 1 === sF.snapshotRenderingMode;
        uF && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !uF), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let KF = 0, iF = this._afterCameraDrawStage; KF < iF.length; KF++) {
          iF[KF].action(this.activeCamera)
        }
        if (this.postProcessManager && !FF._multiviewTexture) {
          const cF = FF.outputRenderTarget ? FF.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(FF.isIntermediate, cF)
        }
        for (let KF = 0, iF = this._afterCameraPostProcessStage; KF < iF.length; KF++) {
          iF[KF].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === FF.cameraRigMode || FF._renderingMultiview) return FF._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(FF, void 0, cF), void this.onAfterRenderCameraObservable.notifyObservers(FF);
        if (FF._useMultiviewToSingleView) this._renderMultiviewToSingleView(FF);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(FF);
          for (let cF = 0; cF < FF._rigCameras.length; cF++) this._renderForCamera(FF._rigCameras[cF], FF)
        }
        this._activeCamera = FF, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(FF)
      }
      _checkIntersections() {
        for (let FF = 0; FF < this._meshesForIntersections.length; FF++) {
          const cF = this._meshesForIntersections.data[FF];
          if (cF.actionManager)
            for (let FF = 0; cF.actionManager && FF < cF.actionManager.actions.length; FF++) {
              const IF = cF.actionManager.actions[FF];
              if (12 === IF.trigger || 13 === IF.trigger) {
                const FF = IF.getTriggerParameter(),
                  KF = FF.mesh ? FF.mesh : FF,
                  sF = KF.HoF(cF, FF.usePreciseIntersection),
                  AF = cF._intersectionsInProgress.indexOf(KF);
                sF && -1 === AF ? 12 === IF.trigger ? (IF._executeCurrent(YF.CreateNew(cF, void 0, KF)), cF._intersectionsInProgress.push(KF)) : 13 === IF.trigger && cF._intersectionsInProgress.push(KF) : !sF && AF > -1 && (13 === IF.trigger && IF._executeCurrent(YF.CreateNew(cF, void 0, KF)), cF.actionManager.hasSpecificTrigger(13, (FF => {
                  const cF = FF.mesh ? FF.mesh : FF;
                  return KF === cF
                })) && 13 !== IF.trigger || cF._intersectionsInProgress.splice(AF, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(FF) {}
      _animate(FF) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let FF = Math.max(AI.MinDeltaTime, Math.min(this._engine.getDeltaTime(), AI.MaxDeltaTime)) + this._timeAccumulator;
          const cF = this._engine.getTimeStep(),
            IF = 1e3 / cF / 1e3;
          let KF = 0;
          const sF = this._engine.getLockstepMaxSteps();
          let AF = Math.floor(FF / cF);
          for (AF = Math.min(AF, sF); FF > 0 && KF < AF;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = cF * IF, this._animate(cF), this.onAfterAnimationsObservable.notifyObservers(this), this.r_ && this._advancePhysicsEngineStep(cF), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, KF++, FF -= cF;
          this._timeAccumulator = FF < 0 ? 0 : FF
        } else {
          const FF = this.useConstantAnimationDeltaTime ? 16 : Math.max(AI.MinDeltaTime, Math.min(this._engine.getDeltaTime(), AI.MaxDeltaTime));
          this._animationRatio = .06 * FF, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.r_ && this._advancePhysicsEngineStep(FF)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(FF) {
        if (FF?.outputRenderTarget && !FF?.isRigCamera && (FF.outputRenderTarget._cleared = !1), FF?.rigCameras?.length)
          for (let cF = 0; cF < FF.rigCameras.length; ++cF) {
            const IF = FF.rigCameras[cF].outputRenderTarget;
            IF && (IF._cleared = !1)
          }
      }
      resetDrawCache(FF) {
        if (this.meshes)
          for (const cF of this.meshes) cF.resetDrawCache(FF)
      }
      _renderWithFrameGraph() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          cF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, FF)
          for (const IF of this.cameras)
            if (IF.update(), 0 !== IF.cameraRigMode)
              for (let FF = 0; FF < IF._rigCameras.length; FF++) IF._rigCameras[FF].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(cF)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(FF) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const cF = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), KF.l.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let FF = 0; FF < this._renderTargets.length; FF++) {
            const IF = this._renderTargets.data[FF],
              KF = IF.activeCamera || cF;
            this._renderRenderTarget(IF, KF, !0, this.dumpNextRenderTargets)
          }
          KF.l.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let IF = 0, KF = this._beforeClearStage; IF < KF.length; IF++) {
          KF[IF].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const cF = this.getActiveMeshCandidates(),
            IF = cF.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let FF = 0; FF < IF; FF++) {
                const IF = cF.data[FF];
                IF._internalAbstractMeshDataInfo._wasActiveLastFrame && IF.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const FF = this._activeParticleSystems.length;
              for (let cF = 0; cF < FF; cF++) this._activeParticleSystems.data[cF].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let KF = 0; KF < IF; KF++) {
              const IF = cF.data[KF];
              IF._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, IF.isBlocked || (this._totalVertices.addCount(IF.getTotalVertices(), !1), IF.isReady() && IF.isEnabled() && !IF.HG.hasAZeroComponent && (IF.computeWorldMatrix(FF), IF.actionManager && IF.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(IF)))
            }
            if (this.particlesEnabled)
              for (let FF = 0; FF < this.uC.length; FF++) {
                const cF = this.uC[FF];
                if (!cF.isStarted() || !cF.emitter) continue;
                const IF = cF.emitter;
                IF.position && !IF.isEnabled() || (this._activeParticleSystems.push(cF), cF.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, FF._shouldRender()) {
          if (this._renderId++, this.activeCamera = cF, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), FF.render(IF, KF)
        }
        this._intermediateRendering = !1
      }
      render() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Ix) return;
        const IF = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(FF, cF)
        } finally {
          this._renderingMeshEvaluationDepth = IF
        }
      }
      _renderFrame(FF, cF) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), BF.e.vN = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const IF of this.activeCameras) this._checkCameraRenderTarget(IF);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), cF || this.animate();
        for (let IF = 0, KF = this._beforeCameraUpdateStage; IF < KF.length; IF++) {
          KF[IF].action()
        }
        if (FF)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let IF = 0; IF < this.activeCameras.length; IF++) {
              const FF = this.activeCameras[IF];
              if (FF.update(), 0 !== FF.cameraRigMode)
                for (let cF = 0; cF < FF._rigCameras.length; cF++) FF._rigCameras[cF].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let IF = 0; IF < this.activeCamera._rigCameras.length; IF++) this.activeCamera._rigCameras[IF].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(FF, cF);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const FF = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            KF.l.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let cF = 0; cF < this.customRenderTargets.length; cF++) {
              const IF = this.customRenderTargets[cF],
                KF = IF.activeCamera || this.activeCamera;
              this._renderRenderTarget(IF, KF, FF !== KF, this.dumpNextRenderTargets)
            }
            KF.l.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = FF?.renderPassId ?? 0, this.activeCamera = FF, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let cF = 0, IF = this._beforeClearStage; cF < IF.length; cF++) {
            IF[cF].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let cF = 0, IF = this._gatherRenderTargetsStage; cF < IF.length; cF++) {
            IF[cF].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let cF = 0; cF < this.activeCameras.length; cF++) this._processSubCameras(this.activeCameras[cF], cF > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let IF = 0, KF = this._afterRenderStage; IF < KF.length; IF++) {
          KF[IF].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let FF = 0; FF < this._toBeDisposed.length; FF++) {
            const cF = this._toBeDisposed[FF];
            cF && cF.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let FF = 0; FF < this.materials.length; FF++) this.materials[FF].freeze()
      }
      unfreezeMaterials() {
        for (let FF = 0; FF < this.materials.length; FF++) this.materials[FF].unfreeze()
      }
      dispose() {
        if (this.Ix) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, RF.d)(this.stopAllAnimations)) {
          for (const FF of this._activeAnimatables) FF.onAnimationEndObservable.clear(), FF.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const FF = this._activeRequests.slice();
        for (const AF of FF) AF.abort();
        this._activeRequests.length = 0;
        try {
          this.Iw.notifyObservers(this)
        } catch (sF) {
          FI.e.Error("An error occurred while calling onDisposeObservable!", sF)
        }
        this.detachControl();
        const cF = this._engine.getInputElement?.();
        if (cF)
          for (let AF = 0; AF < this.cameras.length; AF++) this.cameras[AF].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (FF => FF.dispose(!0))), this._disposeList(this.transformNodes, (FF => FF.dispose(!0)));
        const IF = this.cameras;
        this._disposeList(IF), this._disposeList(this.uC), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let KF = this._engine.scenes.indexOf(this);
        if (KF > -1 && this._engine.scenes.splice(KF, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, BF.h)(), tF.e._LastCreatedScene === this) {
          tF.e._LastCreatedScene = null;
          let FF = tF.e.Instances.length - 1;
          for (; FF >= 0;) {
            const cF = tF.e.Instances[FF];
            if (cF.scenes.length > 0) {
              tF.e._LastCreatedScene = cF.scenes[this._engine.scenes.length - 1];
              break
            }
            FF--
          }
        }
        KF = this._engine._virtualScenes.indexOf(this), KF > -1 && this._engine._virtualScenes.splice(KF, 1), this._engine.wipeCaches(!0), this.Iw.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(FF, cF) {
        const IF = FF.slice(0);
        cF = cF ?? (FF => FF.dispose());
        for (const KF of IF) cF(KF);
        FF.length = 0
      }
      get Ix() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let FF = 0; FF < this.meshes.length; FF++) {
          const cF = this.meshes[FF].geometry;
          cF && cF.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const FF of this.textures) {
          FF._buffer && (FF._buffer = null)
        }
      }
      getWorldExtends(FF) {
        const cF = new rF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          IF = new rF.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        FF = FF || (() => !0);
        const KF = this.meshes.filter(FF);
        for (const sF of KF) {
          if (sF.computeWorldMatrix(!0), !sF.dL || 0 === sF.dL.length || sF.infiniteDistance) continue;
          const FF = sF.iW(),
            KF = FF.boundingBox.minimumWorld,
            AF = FF.boundingBox.maximumWorld;
          rF.o.CheckExtends(KF, cF, IF), rF.o.CheckExtends(AF, cF, IF)
        }
        return cF.x === Number.MAX_VALUE ? {
          min: rF.o.Zero(),
          max: rF.o.Zero()
        } : {
          min: cF,
          max: IF
        }
      }
      createPickingRay(FF, cF, IF, KF) {
        throw (0, RF.j)("Ray")
      }
      createPickingRayToRef(FF, cF, IF, KF, sF) {
        throw (0, RF.j)("Ray")
      }
      createPickingRayInCameraSpace(FF, cF, IF) {
        throw (0, RF.j)("Ray")
      }
      createPickingRayInCameraSpaceToRef(FF, cF, IF, KF) {
        throw (0, RF.j)("Ray")
      }
      qQ(FF, cF, IF, KF, sF, AF) {
        const uF = (0, RF.j)("Ray", !0);
        return uF && FI.e.Warn(uF), new QF.e
      }
      pickWithBoundingInfo(FF, cF, IF, KF, sF) {
        const AF = (0, RF.j)("Ray", !0);
        return AF && FI.e.Warn(AF), new QF.e
      }
      pickWithRay(FF, cF, IF, KF) {
        throw (0, RF.j)("Ray")
      }
      multiPick(FF, cF, IF, KF, sF) {
        throw (0, RF.j)("Ray")
      }
      multiPickWithRay(FF, cF, IF) {
        throw (0, RF.j)("Ray")
      }
      setPointerOverMesh(FF, cF, IF) {
        this._inputManager.setPointerOverMesh(FF, cF, IF)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const FF of this.geometries) FF._rebuild();
        for (const FF of this.meshes) FF._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const FF of this._components) FF.rebuild();
        for (const FF of this.uC) FF.rebuild();
        if (this.spriteManagers)
          for (const FF of this.spriteManagers) FF.rebuild()
      }
      _rebuildTextures() {
        for (const FF of this.textures) FF._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(FF, cF, IF) {
        if (void 0 === cF) return FF;
        const KF = [];
        for (const sF in FF) {
          const AF = FF[sF];
          oF.d && oF.d.MatchesQuery(AF, cF) && (!IF || IF(AF)) && KF.push(AF)
        }
        return KF
      }
      getMeshesByTags(FF, cF) {
        return this._getByTags(this.meshes, FF, cF)
      }
      getCamerasByTags(FF, cF) {
        return this._getByTags(this.cameras, FF, cF)
      }
      getLightsByTags(FF, cF) {
        return this._getByTags(this.lights, FF, cF)
      }
      getMaterialByTags(FF, cF) {
        return this._getByTags(this.materials, FF, cF).concat(this._getByTags(this.multiMaterials, FF, cF))
      }
      getTransformNodesByTags(FF, cF) {
        return this._getByTags(this.transformNodes, FF, cF)
      }
      setRenderingOrder(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(FF, cF, IF, KF)
      }
      setRenderingAutoClearDepthStencil(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(FF, cF, IF, KF)
      }
      getAutoClearDepthStencilSetup(FF) {
        return this._renderingManager.getAutoClearDepthStencilSetup(FF)
      }
      _forceBlockMaterialDirtyMechanism(FF) {
        this._blockMaterialDirtyMechanism = FF
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(FF) {
        this._blockMaterialDirtyMechanism !== FF && (this._blockMaterialDirtyMechanism = FF, FF || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(FF, cF) {
        if (!this._blockMaterialDirtyMechanism)
          for (const IF of this.materials) cF && !cF(IF) || IF.lsF(FF)
      }
      _loadFile(FF, cF, IF, KF, sF, AF, uF) {
        const iF = (0, wF.m)(FF, cF, IF, KF ? this.offlineProvider : void 0, sF, AF, uF);
        return this._activeRequests.push(iF), iF.onCompleteObservable.add((FF => {
          this._activeRequests.splice(this._activeRequests.indexOf(FF), 1)
        })), iF
      }
      async _loadFileAsync(FF, cF, IF, KF, sF) {
        return await new Promise(((AF, uF) => {
          this._loadFile(FF, (FF => {
            AF(FF)
          }), cF, IF, KF, ((FF, cF) => {
            uF(cF)
          }), sF)
        }))
      }
      async _loadDelayedFileAsync(FF, cF, IF) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const KF = `${FF}|${cF?"binary":"string"}`;
        let sF = this._delayedFileRequests.get(KF);
        if (!sF) {
          sF = cF ? this._loadFileAsync(FF, void 0, IF, !0) : this._loadFileAsync(FF, void 0, IF, !1);
          const AF = sF;
          (async () => {
            try {
              await AF
            } catch {}
            this._delayedFileRequests?.delete(KF)
          })(), this._delayedFileRequests.set(KF, sF)
        }
        return await sF
      }
      _requestFile(FF, cF, IF, KF, sF, AF, uF) {
        const iF = (0, wF.z)(FF, cF, IF, KF ? this.offlineProvider : void 0, sF, AF, uF);
        return this._activeRequests.push(iF), iF.onCompleteObservable.add((FF => {
          this._activeRequests.splice(this._activeRequests.indexOf(FF), 1)
        })), iF
      }
      async _requestFileAsync(FF, cF, IF, KF, sF) {
        return await new Promise(((AF, uF) => {
          this._requestFile(FF, (FF => {
            AF(FF)
          }), cF, IF, KF, (FF => {
            uF(FF)
          }), sF)
        }))
      }
      _readFile(FF, cF, IF, KF, sF) {
        const AF = (0, wF.s)(FF, cF, IF, KF, sF);
        return this._activeRequests.push(AF), AF.onCompleteObservable.add((FF => {
          this._activeRequests.splice(this._activeRequests.indexOf(FF), 1)
        })), AF
      }
      async _readFileAsync(FF, cF, IF) {
        return await new Promise(((KF, sF) => {
          this._readFile(FF, (FF => {
            KF(FF)
          }), cF, IF, (FF => {
            sF(FF)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, RF.j)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(FF) {
        return this.setActiveCameraById(FF)
      }
      getMaterialByID(FF) {
        return this.getMaterialById(FF)
      }
      getLastMaterialByID(FF) {
        return this.getLastMaterialById(FF)
      }
      getTextureByUniqueID(FF) {
        return this.getTextureByUniqueId(FF)
      }
      getCameraByID(FF) {
        return this.getCameraById(FF)
      }
      getCameraByUniqueID(FF) {
        return this.getCameraByUniqueId(FF)
      }
      getBoneByID(FF) {
        return this.getBoneById(FF)
      }
      getLightByID(FF) {
        return this.getLightById(FF)
      }
      getLightByUniqueID(FF) {
        return this.getLightByUniqueId(FF)
      }
      getParticleSystemByID(FF) {
        return this.getParticleSystemById(FF)
      }
      getGeometryByID(FF) {
        return this.getGeometryById(FF)
      }
      getMeshByID(FF) {
        return this.getMeshById(FF)
      }
      getMeshByUniqueID(FF) {
        return this.getMeshByUniqueId(FF)
      }
      getLastMeshByID(FF) {
        return this.getLastMeshById(FF)
      }
      getMeshesByID(FF) {
        return this.getMeshesById(FF)
      }
      getTransformNodeByID(FF) {
        return this.getTransformNodeById(FF)
      }
      getTransformNodeByUniqueID(FF) {
        return this.getTransformNodeByUniqueId(FF)
      }
      getTransformNodesByID(FF) {
        return this.getTransformNodesById(FF)
      }
      getNodeByID(FF) {
        return this.getNodeById(FF)
      }
      getLastEntryByID(FF) {
        return this.getLastEntryById(FF)
      }
      getLastSkeletonByID(FF) {
        return this.getLastSkeletonById(FF)
      }
    }
    AI.FOGMODE_NONE = 0, AI.FOGMODE_EXP = 1, AI.FOGMODE_EXP2 = 2, AI.FOGMODE_LINEAR = 3, AI.MinDeltaTime = 1, AI.MaxDeltaTime = 1e3, AI._OriginalDefaultMaterialFactory = AI.DefaultMaterialFactory;
    let uI = !1;

    function iI() {
      uI || (uI = !0, (0, cI.i)("BABYLON.Scene", AI))
    }(vF = AI.prototype).sortActiveAnimatables ?? (vF.sortActiveAnimatables = (0, RF.h)("Scene", "sortActiveAnimatables")), (Fc = AI.prototype).beginWeightedAnimation ?? (Fc.beginWeightedAnimation = (0, RF.h)("Scene", "beginWeightedAnimation")), (cc = AI.prototype).beginAnimation ?? (cc.beginAnimation = (0, RF.h)("Scene", "beginAnimation")), (Ic = AI.prototype).beginHierarchyAnimation ?? (Ic.beginHierarchyAnimation = (0, RF.h)("Scene", "beginHierarchyAnimation")), (Kc = AI.prototype).beginDirectAnimation ?? (Kc.beginDirectAnimation = (0, RF.h)("Scene", "beginDirectAnimation")), (sc = AI.prototype).beginDirectHierarchyAnimation ?? (sc.beginDirectHierarchyAnimation = (0, RF.h)("Scene", "beginDirectHierarchyAnimation")), (Ac = AI.prototype).getAnimatableByTarget ?? (Ac.getAnimatableByTarget = (0, RF.h)("Scene", "getAnimatableByTarget")), (uc = AI.prototype).getAllAnimatablesByTarget ?? (uc.getAllAnimatablesByTarget = (0, RF.h)("Scene", "getAllAnimatablesByTarget")), (ic = AI.prototype).stopAllAnimations ?? (ic.stopAllAnimations = (0, RF.h)("Scene", "stopAllAnimations")), (bc = AI.prototype).getSoundByName ?? (bc.getSoundByName = (0, RF.h)("Scene", "getSoundByName")), (oc = AI.prototype).createOrUpdateSelectionOctree ?? (oc.createOrUpdateSelectionOctree = (0, RF.h)("Scene", "createOrUpdateSelectionOctree")), (rc = AI.prototype).createDefaultLight ?? (rc.createDefaultLight = (0, RF.h)("Scene", "createDefaultLight")), (Gc = AI.prototype).createDefaultCamera ?? (Gc.createDefaultCamera = (0, RF.h)("Scene", "createDefaultCamera")), (kc = AI.prototype).createDefaultCameraOrLight ?? (kc.createDefaultCameraOrLight = (0, RF.h)("Scene", "createDefaultCameraOrLight")), (Qc = AI.prototype).createDefaultSkybox ?? (Qc.createDefaultSkybox = (0, RF.h)("Scene", "createDefaultSkybox")), (Yc = AI.prototype).createDefaultEnvironment ?? (Yc.createDefaultEnvironment = (0, RF.h)("Scene", "createDefaultEnvironment")), (zc = AI.prototype).createDefaultVRExperience ?? (zc.createDefaultVRExperience = (0, RF.h)("Scene", "createDefaultVRExperience")), (Bc = AI.prototype).createDefaultXRExperienceAsync ?? (Bc.createDefaultXRExperienceAsync = (0, RF.h)("Scene", "createDefaultXRExperienceAsync")), (Jc = AI.prototype).getGlowLayerByName ?? (Jc.getGlowLayerByName = (0, RF.h)("Scene", "getGlowLayerByName")), (Sc = AI.prototype).getHighlightLayerByName ?? (Sc.getHighlightLayerByName = (0, RF.h)("Scene", "getHighlightLayerByName")), (Vc = AI.prototype).getSelectionOutlineLayerByName ?? (Vc.getSelectionOutlineLayerByName = (0, RF.h)("Scene", "getSelectionOutlineLayerByName")), (tc = AI.prototype).removeLensFlareSystem ?? (tc.removeLensFlareSystem = (0, RF.h)("Scene", "removeLensFlareSystem")), (Rc = AI.prototype).addLensFlareSystem ?? (Rc.addLensFlareSystem = (0, RF.h)("Scene", "addLensFlareSystem")), (pc = AI.prototype).getLensFlareSystemByName ?? (pc.getLensFlareSystemByName = (0, RF.h)("Scene", "getLensFlareSystemByName")), (fc = AI.prototype).getLensFlareSystemByID ?? (fc.getLensFlareSystemByID = (0, RF.h)("Scene", "getLensFlareSystemByID")), (Mc = AI.prototype).getLensFlareSystemById ?? (Mc.getLensFlareSystemById = (0, RF.h)("Scene", "getLensFlareSystemById")), (ec = AI.prototype).getPhysicsEngine ?? (ec.getPhysicsEngine = (0, RF.h)("Scene", "getPhysicsEngine")), (Dc = AI.prototype).enablePhysics ?? (Dc.enablePhysics = (0, RF.h)("Scene", "enablePhysics")), (Lc = AI.prototype).disablePhysicsEngine ?? (Lc.disablePhysicsEngine = (0, RF.h)("Scene", "disablePhysicsEngine")), (Cc = AI.prototype).isPhysicsEnabled ?? (Cc.isPhysicsEnabled = (0, RF.h)("Scene", "isPhysicsEnabled")), (xc = AI.prototype).deleteCompoundImpostor ?? (xc.deleteCompoundImpostor = (0, RF.h)("Scene", "deleteCompoundImpostor")), (ac = AI.prototype).removeReflectionProbe ?? (ac.removeReflectionProbe = (0, RF.h)("Scene", "removeReflectionProbe")), (qc = AI.prototype).addReflectionProbe ?? (qc.addReflectionProbe = (0, RF.h)("Scene", "addReflectionProbe")), (Pc = AI.prototype).getBoundingBoxRenderer ?? (Pc.getBoundingBoxRenderer = (0, RF.h)("Scene", "getBoundingBoxRenderer")), (Tc = AI.prototype).enableDepthRenderer ?? (Tc.enableDepthRenderer = (0, RF.h)("Scene", "enableDepthRenderer")), (dc = AI.prototype).disableDepthRenderer ?? (dc.disableDepthRenderer = (0, RF.h)("Scene", "disableDepthRenderer")), (Xc = AI.prototype).enableFluidRenderer ?? (Xc.enableFluidRenderer = (0, RF.h)("Scene", "enableFluidRenderer")), (yc = AI.prototype).disableFluidRenderer ?? (yc.disableFluidRenderer = (0, RF.h)("Scene", "disableFluidRenderer")), (lc = AI.prototype).enableGeometryBufferRenderer ?? (lc.enableGeometryBufferRenderer = (0, RF.h)("Scene", "enableGeometryBufferRenderer")), (Hc = AI.prototype).disableGeometryBufferRenderer ?? (Hc.disableGeometryBufferRenderer = (0, RF.h)("Scene", "disableGeometryBufferRenderer")), (Oc = AI.prototype).enableIblCdfGenerator ?? (Oc.enableIblCdfGenerator = (0, RF.h)("Scene", "enableIblCdfGenerator")), (Uc = AI.prototype).disableIblCdfGenerator ?? (Uc.disableIblCdfGenerator = (0, RF.h)("Scene", "disableIblCdfGenerator")), (hc = AI.prototype).getOutlineRenderer ?? (hc.getOutlineRenderer = (0, RF.h)("Scene", "getOutlineRenderer")), (mc = AI.prototype).enablePrePassRenderer ?? (mc.enablePrePassRenderer = (0, RF.h)("Scene", "enablePrePassRenderer")), (nc = AI.prototype).disablePrePassRenderer ?? (nc.disablePrePassRenderer = (0, RF.h)("Scene", "disablePrePassRenderer")), (Zc = AI.prototype).enableSubSurfaceForPrePass ?? (Zc.enableSubSurfaceForPrePass = (0, RF.h)("Scene", "enableSubSurfaceForPrePass")), (jc = AI.prototype).disableSubSurfaceForPrePass ?? (jc.disableSubSurfaceForPrePass = (0, RF.h)("Scene", "disableSubSurfaceForPrePass")), (Nc = AI.prototype).pickSprite ?? (Nc.pickSprite = (0, RF.h)("Scene", "pickSprite")), (wc = AI.prototype).pickSpriteWithRay ?? (wc.pickSpriteWithRay = (0, RF.h)("Scene", "pickSpriteWithRay")), (Ec = AI.prototype).multiPickSprite ?? (Ec.multiPickSprite = (0, RF.h)("Scene", "multiPickSprite")), (gc = AI.prototype).multiPickSpriteWithRay ?? (gc.multiPickSpriteWithRay = (0, RF.h)("Scene", "multiPickSpriteWithRay")), (Wc = AI.prototype).setPointerOverSprite ?? (Wc.setPointerOverSprite = (0, RF.h)("Scene", "setPointerOverSprite")), (vc = AI.prototype).getPointerOverSprite ?? (vc.getPointerOverSprite = (0, RF.h)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(AI.prototype, "mainSoundTrack") || Object.defineProperty(AI.prototype, "mainSoundTrack", (0, RF.e)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(AI.prototype, "soundTracks") || Object.defineProperty(AI.prototype, "soundTracks", (0, RF.e)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(AI.prototype, "audioEnabled") || Object.defineProperty(AI.prototype, "audioEnabled", (0, RF.e)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(AI.prototype, "headphone") || Object.defineProperty(AI.prototype, "headphone", (0, RF.e)("Scene", "headphone")), Object.getOwnPropertyDescriptor(AI.prototype, "audioListenerPositionProvider") || Object.defineProperty(AI.prototype, "audioListenerPositionProvider", (0, RF.e)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(AI.prototype, "audioListenerRotationProvider") || Object.defineProperty(AI.prototype, "audioListenerRotationProvider", (0, RF.e)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(AI.prototype, "audioPositioningRefreshRate") || Object.defineProperty(AI.prototype, "audioPositioningRefreshRate", (0, RF.e)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(AI.prototype, "selectionOctree") || Object.defineProperty(AI.prototype, "selectionOctree", (0, RF.e)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(AI.prototype, "debugLayer") || Object.defineProperty(AI.prototype, "debugLayer", (0, RF.e)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(AI.prototype, "gamepadManager") || Object.defineProperty(AI.prototype, "gamepadManager", (0, RF.e)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(AI.prototype, "simplificationQueue") || Object.defineProperty(AI.prototype, "simplificationQueue", (0, RF.e)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(AI.prototype, "onBeforePhysicsObservable") || Object.defineProperty(AI.prototype, "onBeforePhysicsObservable", (0, RF.e)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(AI.prototype, "onAfterPhysicsObservable") || Object.defineProperty(AI.prototype, "onAfterPhysicsObservable", (0, RF.e)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(AI.prototype, "reflectionProbes") || Object.defineProperty(AI.prototype, "reflectionProbes", (0, RF.e)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(AI.prototype, "forceShowBoundingBoxes") || Object.defineProperty(AI.prototype, "forceShowBoundingBoxes", (0, RF.e)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(AI.prototype, "depthPeelingRenderer") || Object.defineProperty(AI.prototype, "depthPeelingRenderer", (0, RF.e)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(AI.prototype, "useOrderIndependentTransparency") || Object.defineProperty(AI.prototype, "useOrderIndependentTransparency", (0, RF.e)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(AI.prototype, "fluidRenderer") || Object.defineProperty(AI.prototype, "fluidRenderer", (0, RF.e)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(AI.prototype, "geometryBufferRenderer") || Object.defineProperty(AI.prototype, "geometryBufferRenderer", (0, RF.e)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(AI.prototype, "iblCdfGenerator") || Object.defineProperty(AI.prototype, "iblCdfGenerator", (0, RF.e)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(AI.prototype, "prePassRenderer") || Object.defineProperty(AI.prototype, "prePassRenderer", (0, RF.e)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(AI.prototype, "subSurfaceConfiguration") || Object.defineProperty(AI.prototype, "subSurfaceConfiguration", (0, RF.e)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(AI.prototype, "spriteManagers") || Object.defineProperty(AI.prototype, "spriteManagers", (0, RF.e)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(AI.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(AI.prototype, "onBeforeSpritesRenderingObservable", (0, RF.e)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(AI.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(AI.prototype, "onAfterSpritesRenderingObservable", (0, RF.e)("Scene", "onAfterSpritesRenderingObservable"))
  },
  43620: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      f: () => sF
    });
    class KF {}
    KF.NAME_EFFECTLAYER = "EffectLayer", KF.NAME_LAYER = "Layer", KF.NAME_LENSFLARESYSTEM = "LensFlareSystem", KF.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", KF.NAME_PARTICLESYSTEM = "ParticleSystem", KF.NAME_GAMEPAD = "Gamepad", KF.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", KF.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", KF.NAME_PREPASSRENDERER = "PrePassRenderer", KF.NAME_DEPTHRENDERER = "DepthRenderer", KF.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", KF.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", KF.NAME_SPRITE = "Sprite", KF.NAME_SUBSURFACE = "SubSurface", KF.NAME_OUTLINERENDERER = "Outline", KF.NAME_PROCEDURALTEXTURE = "ProceduralTexture", KF.NAME_SHADOWGENERATOR = "ShadowGenerator", KF.NAME_OCTREE = "roF", KF.NAME_PHYSICSENGINE = "PhysicsEngine", KF.NAME_AUDIO = "Audio", KF.NAME_FLUIDRENDERER = "FluidRenderer", KF.NAME_IBLCDFGENERATOR = "iblCDFGenerator", KF.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", KF.STEP_ISREADYFORMESH_EFFECTLAYER = 0, KF.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, KF.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, KF.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, KF.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, KF.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, KF.STEP_BEFORECAMERADRAW_PREPASS = 0, KF.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, KF.STEP_BEFORECAMERADRAW_LAYER = 2, KF.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, KF.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, KF.STEP_BEFORERENDERINGMESH_PREPASS = 0, KF.STEP_BEFORERENDERINGMESH_OUTLINE = 1, KF.STEP_AFTERRENDERINGMESH_PREPASS = 0, KF.STEP_AFTERRENDERINGMESH_OUTLINE = 1, KF.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, KF.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, KF.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, KF.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, KF.STEP_BEFORECLEAR_PREPASS = 1, KF.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, KF.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, KF.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, KF.STEP_AFTERCAMERADRAW_PREPASS = 0, KF.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, KF.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, KF.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, KF.STEP_AFTERCAMERADRAW_LAYER = 4, KF.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, KF.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, KF.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, KF.STEP_AFTERRENDER_AUDIO = 0, KF.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, KF.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, KF.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, KF.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, KF.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, KF.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, KF.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, KF.STEP_POINTERMOVE_SPRITE = 0, KF.STEP_POINTERDOWN_SPRITE = 0, KF.STEP_POINTERUP_SPRITE = 0;
    class sF extends Array {
      constructor(FF) {
        super(...FF)
      }
      static Create() {
        return Object.create(sF.prototype)
      }
      registerStep(FF, cF, IF) {
        let KF, sF = 0;
        for (; sF < this.length; sF++) {
          if (KF = this[sF].index, FF < KF) break
        }
        this.splice(sF, 0, {
          index: FF,
          component: cF,
          action: IF.bind(cF)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  43459: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      e: () => iF,
      f: () => KF,
      h: () => sF,
      i: () => AF
    });

    function KF(FF, cF, IF, KF, sF, AF) {
      function uF(FF) {
        if (void 0 !== FF && "function" !== typeof FF) throw new TypeError("Function expected");
        return FF
      }
      for (var iF, bF = KF.kind, oF = "getter" === bF ? "get" : "setter" === bF ? "set" : "value", rF = !cF && FF ? KF.static ? FF : FF.prototype : null, GF = cF || (rF ? Object.getOwnPropertyDescriptor(rF, KF.name) : {}), kF = !1, QF = IF.length - 1; QF >= 0; QF--) {
        var YF = {};
        for (var zF in KF) YF[zF] = "access" === zF ? {} : KF[zF];
        for (var zF in KF.access) YF.access[zF] = KF.access[zF];
        YF.addInitializer = function(FF) {
          if (kF) throw new TypeError("Cannot add initializers after decoration has completed");
          AF.push(uF(FF || null))
        };
        var BF = (0, IF[QF])("accessor" === bF ? {
          get: GF.get,
          set: GF.set
        } : GF[oF], YF);
        if ("accessor" === bF) {
          if (void 0 === BF) continue;
          if (null === BF || "object" !== typeof BF) throw new TypeError("Object expected");
          (iF = uF(BF.get)) && (GF.get = iF), (iF = uF(BF.set)) && (GF.set = iF), (iF = uF(BF.init)) && sF.unshift(iF)
        } else(iF = uF(BF)) && ("field" === bF ? sF.unshift(iF) : GF[oF] = iF)
      }
      rF && Object.defineProperty(rF, KF.name, GF), kF = !0
    }

    function sF(FF, cF, IF) {
      for (var KF = arguments.length > 2, sF = 0; sF < cF.length; sF++) IF = KF ? cF[sF].call(FF, IF) : cF[sF].call(FF);
      return KF ? IF : void 0
    }

    function AF(FF, cF, IF) {
      return "symbol" === typeof cF && (cF = cF.description ? "[".concat(cF.description, "]") : ""), Object.defineProperty(FF, "name", {
        configurable: !0,
        value: IF ? "".concat(IF, " ", cF) : cF
      })
    }
    Object.create;
    Object.create;

    function uF(FF, cF, IF, KF) {
      if ("a" === IF && !KF) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof cF ? FF !== cF || !KF : !cF.has(FF)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === IF ? KF : "a" === IF ? KF.call(FF) : KF ? KF.value : cF.get(FF)
    }

    function iF(FF, cF, IF, KF, sF) {
      if ("m" === KF) throw new TypeError("Private method is not writable");
      if ("a" === KF && !sF) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof cF ? FF !== cF || !sF : !cF.has(FF)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === KF ? sF.call(FF, IF) : sF ? sF.value = IF : cF.set(FF, IF), IF
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);