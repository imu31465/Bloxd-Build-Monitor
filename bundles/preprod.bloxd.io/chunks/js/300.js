export const id = 300;
export const ids = [300];
export const modules = {
  42944: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF,
      f: () => sF,
      g: () => zF,
      j: () => KF
    });
    var HF = pF(42737),
      oF = pF(41093),
      vF = pF(42878),
      WF = pF(42787);
    class tF {
      get BX() {
        return this._isDisposed
      }
      constructor(FF, jF, pF) {
        let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          vF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          tF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          KF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          zF = arguments.length > 7 ? arguments[7] : void 0,
          CF = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, WF.e)(), FF && FF.TE ? this._engine = FF.TE().Gl() : this._engine = FF, this._updatable = pF, this._instanced = tF, this._divisor = zF || 1, this._label = CF, jF instanceof HF.b ? (this._data = null, this._buffer = jF) : (this._data = jF, this._buffer = null), this.byteStride = KF ? oF : oF * Float32Array.BYTES_PER_ELEMENT, vF || this.create()
      }
      createVertexBuffer(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          WF = arguments.length > 6 ? arguments[6] : void 0;
        const tF = vF ? jF : jF * Float32Array.BYTES_PER_ELEMENT,
          zF = HF ? vF ? HF : HF * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new KF(this._engine, this, FF, this._updatable, !0, zF, void 0 === oF ? this._instanced : oF, tF, pF, void 0, void 0, !0, this._divisor || WF)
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
          if (this._buffer.Nq > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.Nq, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.Nq, void 0, this._label));
          oF.e.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(FF) {
        this.create(FF)
      }
      updateDirectly(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, FF, HF ? jF : jF * Float32Array.BYTES_PER_ELEMENT, pF ? pF * this.byteStride : void 0), this._data = 0 === jF && void 0 === pF ? FF : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class KF {
      get BX() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(FF) {
        const jF = 0 != FF;
        this._instanceDivisor = FF, jF !== this._instanced && (this._instanced = jF, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const FF = this.getData();
        return FF ? Array.isArray(FF) ? FF.length / (this.byteStride / 4) - this.byteOffset / 4 : (FF.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(FF, jF, pF, HF, oF, WF, qF, gF, iF, lF) {
        let sF, ZF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          yF = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          JF = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          RF = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = FF, "object" === typeof HF && null !== HF ? (sF = HF.updatable ?? !1, oF = HF.postponeInternalCreation, WF = HF.stride, qF = HF.instanced, gF = HF.offset, iF = HF.size, lF = HF.type, ZF = HF.normalized ?? !1, yF = HF.useBytes ?? !1, JF = HF.divisor ?? 1, RF = HF.takeBufferOwnership ?? !1, this._label = HF.label) : sF = !!HF, jF instanceof tF ? (this._buffer = jF, this._ownsBuffer = RF) : (this._buffer = new tF(FF, jF, sF, WF, oF, qF, yF, JF, this._label), this._ownsBuffer = !0), this.uniqueId = KF._Counter++, this._kind = pF, void 0 === lF) {
          const FF = this.getData();
          this.type = FF ? CF(FF) : KF.FLOAT
        } else this.type = lF;
        const DF = (0, vF.o)(this.type);
        yF ? (this._size = iF || (WF ? WF / DF : zF(pF)), this.byteStride = WF || this._buffer.byteStride || this._size * DF, this.byteOffset = gF || 0) : (this._size = iF || WF || zF(pF), this.byteStride = WF ? WF * DF : this._buffer.byteStride || this._size * DF, this.byteOffset = (gF || 0) * DF), this.normalized = ZF, this._instanced = void 0 !== qF && qF, this._instanceDivisor = qF ? JF : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(FF) {
        switch (FF) {
          case KF.BYTE:
            return 0;
          case KF.UNSIGNED_BYTE:
            return 1;
          case KF.SHORT:
            return 2;
          case KF.UNSIGNED_SHORT:
            return 3;
          case KF.INT:
            return 4;
          case KF.UNSIGNED_INT:
            return 5;
          case KF.FLOAT:
            return 6;
          case KF.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${FF}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (KF._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(FF, jF) {
        const pF = this.getData();
        return pF ? (0, vF.l)(pF, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, FF, jF) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, vF.o)(this.type)
      }
      ioF() {
        return this.byteOffset / (0, vF.o)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, vF.o)(this.type) : this._size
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
      updateDirectly(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(FF, jF, void 0, pF), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(FF, jF) {
        (0, vF.f)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, FF, this.normalized, ((FF, pF) => {
          for (let HF = 0; HF < this._size; HF++) jF(FF[HF], pF + HF)
        }))
      }
      _alignBuffer() {}
    }

    function zF(FF) {
      switch (FF) {
        case KF.UVKind:
        case KF.UV2Kind:
        case KF.UV3Kind:
        case KF.UV4Kind:
        case KF.UV5Kind:
        case KF.UV6Kind:
          return 2;
        case KF.NormalKind:
        case KF.PositionKind:
          return 3;
        case KF.ColorKind:
        case KF.ColorInstanceKind:
        case KF.MatricesIndicesKind:
        case KF.MatricesIndicesExtraKind:
        case KF.MatricesWeightsKind:
        case KF.MatricesWeightsExtraKind:
        case KF.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + FF + "'")
      }
    }

    function CF(FF) {
      return FF instanceof Int8Array ? KF.BYTE : FF instanceof Uint8Array ? KF.UNSIGNED_BYTE : FF instanceof Int16Array ? KF.SHORT : FF instanceof Uint16Array ? KF.UNSIGNED_SHORT : FF instanceof Int32Array ? KF.INT : FF instanceof Uint32Array ? KF.UNSIGNED_INT : KF.FLOAT
    }

    function qF(FF) {
      return (0, vF.o)(FF)
    }

    function gF(FF, jF, pF, HF, oF, WF, tF, KF) {
      (0, vF.f)(FF, jF, pF, HF, oF, WF, tF, ((FF, jF) => {
        for (let pF = 0; pF < HF; pF++) KF(FF[pF], jF + pF)
      }))
    }

    function iF(FF, jF, pF, HF, oF, WF, tF, KF) {
      return (0, vF.l)(FF, jF, pF, HF, oF, WF, tF, KF)
    }
    KF._Counter = 0, KF.BYTE = 5120, KF.UNSIGNED_BYTE = 5121, KF.SHORT = 5122, KF.UNSIGNED_SHORT = 5123, KF.INT = 5124, KF.UNSIGNED_INT = 5125, KF.FLOAT = 5126, KF.HALF_FLOAT = 5131, KF.PositionKind = "position", KF.NormalKind = "normal", KF.TangentKind = "tangent", KF.UVKind = "uv", KF.UV2Kind = "uv2", KF.UV3Kind = "uv3", KF.UV4Kind = "uv4", KF.UV5Kind = "uv5", KF.UV6Kind = "uv6", KF.ColorKind = "color", KF.ColorInstanceKind = "instanceColor", KF.MatricesIndicesKind = "matricesIndices", KF.MatricesWeightsKind = "matricesWeights", KF.MatricesIndicesExtraKind = "matricesIndicesExtra", KF.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let lF = !1;

    function sF() {
      lF || (lF = !0, KF.DeduceStride = zF, KF.GetDataType = CF, KF.GetTypeByteLength = qF, KF.ForEach = gF, KF.GetFloatData = iF)
    }
  },
  42737: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    class HF {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.Nq = 0, this.is32Bits = !1, this.uniqueId = HF._Counter++
      }
    }
    HF._Counter = 0
  },
  42938: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF
    });
    var HF = pF(39410),
      oF = pF(42944);
    class vF {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || jF && !this.pickedMesh.isVerticesDataPresent(oF.j.NormalKind)) return null;
        let pF, vF = this.pickedMesh.DvF();
        0 === vF?.length && (vF = null);
        const WF = HF.m.wl[0],
          tF = HF.m.wl[1],
          KF = HF.m.wl[2];
        if (jF) {
          const FF = this.pickedMesh.getVerticesData(oF.j.NormalKind);
          let jF = vF ? HF.q.FromArrayToRef(FF, 3 * vF[3 * this.faceId], WF) : WF.FpF(FF[3 * this.faceId * 3], FF[3 * this.faceId * 3 + 1], FF[3 * this.faceId * 3 + 2]),
            zF = vF ? HF.q.FromArrayToRef(FF, 3 * vF[3 * this.faceId + 1], tF) : tF.FpF(FF[3 * (3 * this.faceId + 1)], FF[3 * (3 * this.faceId + 1) + 1], FF[3 * (3 * this.faceId + 1) + 2]),
            CF = vF ? HF.q.FromArrayToRef(FF, 3 * vF[3 * this.faceId + 2], KF) : KF.FpF(FF[3 * (3 * this.faceId + 2)], FF[3 * (3 * this.faceId + 2) + 1], FF[3 * (3 * this.faceId + 2) + 2]);
          jF = jF.scale(this.bu), zF = zF.scale(this.bv), CF = CF.scale(1 - this.bu - this.bv), pF = new HF.q(jF.x + zF.x + CF.x, jF.y + zF.y + CF.y, jF.z + zF.z + CF.z)
        } else {
          const FF = this.pickedMesh.getVerticesData(oF.j.PositionKind),
            jF = vF ? HF.q.FromArrayToRef(FF, 3 * vF[3 * this.faceId], WF) : WF.FpF(FF[3 * this.faceId * 3], FF[3 * this.faceId * 3 + 1], FF[3 * this.faceId * 3 + 2]),
            zF = vF ? HF.q.FromArrayToRef(FF, 3 * vF[3 * this.faceId + 1], tF) : tF.FpF(FF[3 * (3 * this.faceId + 1)], FF[3 * (3 * this.faceId + 1) + 1], FF[3 * (3 * this.faceId + 1) + 2]),
            CF = vF ? HF.q.FromArrayToRef(FF, 3 * vF[3 * this.faceId + 2], KF) : KF.FpF(FF[3 * (3 * this.faceId + 2)], FF[3 * (3 * this.faceId + 2) + 1], FF[3 * (3 * this.faceId + 2) + 2]),
            qF = jF.subtract(zF),
            gF = CF.subtract(zF);
          pF = HF.q.Cross(qF, gF)
        }
        const zF = (FF, jF) => {
          if (-1 !== this.thinInstanceIndex) {
            const pF = FF._thinInstanceDataStorage.matrixData,
              oF = this.thinInstanceIndex << 4;
            if (pF && pF.length > oF) {
              const FF = HF.m.Matrix[0];
              HF.e.FromArrayToRef(pF, oF, FF), HF.q.TransformNormalToRef(jF, FF, jF)
            }
          }
          let pF = FF.getWorldMatrix();
          FF.nonUniformScaling && (HF.m.Matrix[0].wT(pF), pF = HF.m.Matrix[0], pF.setTranslationFromFloats(0, 0, 0), pF.invert(), pF.transposeToRef(HF.m.Matrix[1]), pF = HF.m.Matrix[1]), HF.q.TransformNormalToRef(jF, pF, jF)
        };
        if (FF && zF(this.pickedMesh, pF), this.ray) {
          const jF = HF.m.wl[0].wT(pF);
          FF || zF(this.pickedMesh, jF), HF.q.Dot(jF, this.ray.direction) > 0 && pF.negateInPlace()
        }
        return pF.normalize(), pF
      }
      getTextureCoordinates() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oF.j.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(FF)) return null;
        const jF = this.pickedMesh.DvF();
        if (!jF) return null;
        const pF = this.pickedMesh.getVerticesData(FF);
        if (!pF) return null;
        let vF = HF.o.FromArray(pF, 2 * jF[3 * this.faceId]),
          WF = HF.o.FromArray(pF, 2 * jF[3 * this.faceId + 1]),
          tF = HF.o.FromArray(pF, 2 * jF[3 * this.faceId + 2]);
        return vF = vF.scale(this.bu), WF = WF.scale(this.bv), tF = tF.scale(1 - this.bu - this.bv), new HF.o(vF.x + WF.x + tF.x, vF.y + WF.y + tF.y)
      }
    }
  },
  42787: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF
    });
    var HF = pF(42657);
    let oF = !1;

    function vF() {
      oF || (oF = !0, HF.ThinEngine.prototype.updateDynamicIndexBuffer = function(FF, jF) {
        let pF;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(FF), pF = FF.is32Bits ? jF instanceof Uint32Array ? jF : new Uint32Array(jF) : jF instanceof Uint16Array ? jF : new Uint16Array(jF), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, pF, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, HF.ThinEngine.prototype.updateDynamicVertexBuffer = function(FF, jF, pF, HF) {
        this.bindArrayBuffer(FF), void 0 === pF && (pF = 0);
        const oF = jF.byteLength || jF.length;
        void 0 === HF || HF >= oF && 0 === pF ? jF instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, pF, new Float32Array(jF)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, pF, jF) : jF instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, pF, new Float32Array(jF).subarray(0, HF / 4)) : (jF = ArrayBuffer.isView(jF) ? new Uint8Array(jF.buffer, jF.byteOffset, HF) : new Uint8Array(jF, 0, HF), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, pF, jF)), this._resetVertexBufferBinding()
      })
    }
  },
  42750: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    class HF {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jF = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = jF, !FF && (FF = jF.createTexture(), !FF)) throw new Error("Unable to create webGL texture");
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
  42709: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => JF
    });
    var HF = pF(39429),
      oF = pF(42661),
      vF = pF(39427),
      WF = pF(41093),
      tF = pF(39424),
      KF = pF(42717);
    class zF {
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
    class CF {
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
        const jF = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = jF ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = jF ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = jF ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = jF ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = jF ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = jF ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = jF ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = jF ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = jF ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = jF ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = jF ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = jF ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? FF.enable(FF.STENCIL_TEST) : FF.disable(FF.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (FF.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (FF.stencilFuncSeparate(FF.FRONT, this.func, this.funcRef, this.funcMask), FF.stencilFuncSeparate(FF.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (FF.stencilOpSeparate(FF.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), FF.stencilOpSeparate(FF.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class qF {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = qF.ALWAYS, this.opStencilFail = qF.KEEP, this.opDepthFail = qF.KEEP, this.opStencilDepthPass = qF.REPLACE, this.backFunc = qF.ALWAYS, this.backOpStencilFail = qF.KEEP, this.backOpDepthFail = qF.KEEP, this.backOpStencilDepthPass = qF.REPLACE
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
    qF.ALWAYS = 519, qF.KEEP = 7680, qF.REPLACE = 7681;
    var gF = pF(42722),
      iF = pF(42697),
      lF = pF(42641),
      sF = pF(42680),
      ZF = pF(42691);

    function yF(FF, jF) {
      if (jF) {
        const {
          requestAnimationFrame: pF
        } = jF;
        if ("function" === typeof pF) return pF(FF)
      }
      if ((0, sF.l)()) {
        const {
          requestAnimationFrame: pF
        } = jF || window;
        if ("function" === typeof pF) return pF(FF)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(FF);
      return setTimeout(FF, 16)
    }
    class JF {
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
      get yvF() {
        return this._useReverseDepthBuffer
      }
      set yvF(FF) {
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
        if (FF) return this.isNDCHalfZRange ? FF.IS_NDC_HALF_ZRANGE = "" : delete FF.IS_NDC_HALF_ZRANGE, this.yvF ? FF.USE_REVERSE_DEPTHBUFFER = "" : delete FF.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? FF.USE_EXACT_SRGB_CONVERSIONS = "" : delete FF.USE_EXACT_SRGB_CONVERSIONS);
        {
          let FF = "";
          return this.isNDCHalfZRange && (FF += "#define IS_NDC_HALF_ZRANGE"), this.yvF && (FF && (FF += "\n"), FF += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (FF && (FF += "\n"), FF += "#define USE_EXACT_SRGB_CONVERSIONS"), FF
        }
      }
      _rebuildInternalTextures() {
        const FF = this._internalTexturesCache.slice();
        for (const jF of FF) jF._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const FF = this._renderTargetWrapperCache.slice();
        for (const jF of FF) jF.textures?.some((FF => 15 === FF.source)) || jF._rebuild()
      }
      _rebuildEffects() {
        for (const FF in this._compiledEffects) {
          const jF = this._compiledEffects[FF];
          jF._pipelineContext = null, jF._prepareEffect()
        }
        oF.e.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        WF.e.Warn(this.name + " context successfully restored."), this.el.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(FF) {
        setTimeout((() => {
          this._clearEmptyResources();
          const jF = this._depthCullingState.depthTest,
            pF = this._depthCullingState.depthFunc,
            HF = this._depthCullingState.depthMask,
            oF = this._stencilState.stencilTest;
          FF(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = jF, this._depthCullingState.depthFunc = pF, this._depthCullingState.depthMask = HF, this._stencilState.stencilTest = oF, this._flagContextRestored()
        }), 0)
      }
      get BX() {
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
            jF = [FF, FF, FF, FF, FF, FF];
          this._emptyCubeTexture = this.createRawCubeTexture(jF, 1, 5, 0, !1, !1, 1)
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
        const jF = this._activeRenderLoops.indexOf(FF);
        jF >= 0 && (this._activeRenderLoops.splice(jF, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: FF
            } = this.customAnimationFrameRequester;
            FF && FF(this.customAnimationFrameRequester.cl), delete this.customAnimationFrameRequester.cl
          }
        } else if (0 !== this._frameHandler) {
          const FF = this._frameHandler;
          if (this._frameHandler = 0, (0, sF.l)()) {
            const {
              cancelAnimationFrame: jF
            } = this.getHostWindow() || window;
            if ("function" === typeof jF) return jF(FF)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(FF);
          return clearTimeout(FF)
        }
      }
      pY() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      Yq() {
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
        const jF = FF - this._lastFrameTime;
        return this._lastFrameTime = FF, this._renderAccumulator += jF, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(FF) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(FF)) {
          let FF = !0;
          (this.BX || !this.renderEvenInBackground && this._windowIsBackground) && (FF = !1), FF && (this.pY(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.Yq())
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
      _queueNewFrame(FF, jF) {
        return yF(FF, jF)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.cl = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.cl) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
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
        this._depthCullingState.zOffset = this.yvF ? -FF : FF
      }
      getZOffset() {
        const FF = this._depthCullingState.zOffset;
        return this.yvF ? -FF : FF
      }
      setZOffsetUnits(FF) {
        this._depthCullingState.zOffsetUnits = this.yvF ? -FF : FF
      }
      getZOffsetUnits() {
        const FF = this._depthCullingState.zOffsetUnits;
        return this.yvF ? -FF : FF
      }
      getHostWindow() {
        return (0, sF.l)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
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
        const jF = this._renderTargetWrapperCache.indexOf(FF); - 1 !== jF && this._renderTargetWrapperCache.splice(jF, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(FF, jF, pF) {
        const HF = jF || this.getRenderWidth(),
          oF = pF || this.getRenderHeight(),
          vF = FF.x || 0,
          WF = FF.y || 0;
        this._cachedViewport = FF, this._viewport(vF * HF, WF * oF, HF * FF.width, oF * FF.height)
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
      _createTextureBase(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          tF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          KF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          zF = arguments.length > 7 ? arguments[7] : void 0,
          CF = arguments.length > 8 ? arguments[8] : void 0,
          qF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          gF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          iF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          sF = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          ZF = arguments.length > 13 ? arguments[13] : void 0,
          yF = arguments.length > 14 ? arguments[14] : void 0,
          RF = arguments.length > 15 ? arguments[15] : void 0;
        const DF = "data:" === (FF = FF || "").substring(0, 5),
          hF = "blob:" === FF.substring(0, 5),
          bF = DF && -1 !== FF.indexOf(";base64,"),
          OF = gF || new lF.d(this, 1);
        OF !== gF && (OF.label = FF.substring(0, 60));
        const YF = FF;
        !this._transformTextureUrl || bF || gF || qF || (FF = this._transformTextureUrl(FF)), YF !== FF && (OF._originalUrl = YF);
        const XF = FF.lastIndexOf(".");
        let QF = sF || (XF > -1 ? FF.substring(XF).toLowerCase() : "");
        QF.indexOf("?") > -1 && (QF = QF.split("?")[0]);
        const mF = JF.GetCompatibleTextureLoader(QF, ZF);
        HF && HF.addPendingData(OF), OF.url = FF, OF.generateMipMaps = !jF, OF.samplingMode = oF, OF.invertY = pF, OF._useSRGBBuffer = this._getUseSRGBBuffer(!!RF, jF), this._doNotHandleContextLost || (OF._buffer = qF);
        let IF = null;
        tF && !gF && (IF = OF.onLoadedObservable.add(tF)), gF || this._internalTexturesCache.push(OF);
        const MF = (pF, gF) => {
          HF && HF.removePendingData(OF), FF === YF ? (IF && OF.onLoadedObservable.remove(IF), vF.e.UseFallbackTexture && FF !== vF.e.FallbackTexture && this._createTextureBase(vF.e.FallbackTexture, jF, OF.invertY, HF, oF, null, KF, zF, CF, qF, OF), pF = (pF || "Unknown error") + (vF.e.UseFallbackTexture ? " - Fallback texture was used" : ""), OF.onErrorObservable.notifyObservers({
            message: pF,
            exception: gF
          }), KF && KF(pF, gF)) : (WF.e.Warn(`Failed to load ${FF}, falling back to ${YF}`), this._createTextureBase(YF, jF, OF.invertY, HF, oF, tF, KF, zF, CF, qF, OF, iF, sF, ZF, yF, RF))
        };
        if (mF) {
          const jF = async FF => {
            (await mF).loadData(FF, OF, ((FF, jF, pF, vF, WF, tF) => {
              tF ? MF("TextureLoader failed to load data") : zF(OF, QF, HF, {
                width: FF,
                height: jF
              }, OF.invertY, !pF, vF, (() => (WF(), !1)), oF)
            }), yF)
          };
          if (qF) {
            const FF = async FF => {
              try {
                await jF(FF)
              } catch (pF) {
                MF("Failed to parse texture data", pF)
              }
            };
            qF instanceof ArrayBuffer ? FF(new Uint8Array(qF)) : ArrayBuffer.isView(qF) ? FF(qF) : KF && KF("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(FF, (async FF => {
            try {
              await jF(new Uint8Array(FF))
            } catch (pF) {
              MF("Failed to parse texture data", pF)
            }
          }), void 0, HF ? HF.offlineProvider : void 0, !0, ((FF, jF) => {
            MF("Unable to load " + (FF && FF.responseURL, jF))
          }))
        } else {
          const pF = FF => {
            hF && !this._doNotHandleContextLost && (OF._buffer = FF), zF(OF, QF, HF, FF, OF.invertY, jF, !1, CF, oF)
          };
          !DF || bF ? qF && ("string" === typeof qF.decoding || qF.close) ? pF(qF) : JF._FileToolsLoadImage(FF || "", pF, MF, HF ? HF.offlineProvider : null, ZF, OF.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof qF || qF instanceof ArrayBuffer || ArrayBuffer.isView(qF) || qF instanceof Blob ? JF._FileToolsLoadImage(qF, pF, MF, HF ? HF.offlineProvider : null, ZF, OF.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : qF && pF(qF)
        }
        return OF
      }
      _rebuildBuffers() {
        for (const FF of this._uniformBuffers) FF._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, sF.g)() ? document : null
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
      constructor(FF, jF, pF) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new zF, this._stencilStateComposer = new CF, this._stencilState = new qF, this._alphaState = new gF.e(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new HF.d, this.onCanvasFocusObservable = new HF.d, this.onNewSceneAddedObservable = new HF.d, this.onResizeObservable = new HF.d, this.onCanvasPointerOutObservable = new HF.d, this.onEffectErrorObservable = new HF.d, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new HF.d, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = FF => this._renderLoop(FF), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new HF.d, this.onAfterShaderCompilationObservable = new HF.d, this.onBeginFrameObservable = new HF.d, this.onEndFrameObservable = new HF.d, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new HF.d, this.el = new HF.d, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.aE = new HF.d, this.onReleaseEffectsObservable = new HF.d, vF.e.Instances.push(this), this.startTime = KF.c.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, tF.d.SetMatrixPrecision(!!jF.useLargeWorldRendering || !!jF.useHighPrecisionMatrix), (0, sF.j)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), jF.antialias = FF ?? jF.antialias, jF.deterministicLockstep = jF.deterministicLockstep ?? !1, jF.lockstepMaxSteps = jF.lockstepMaxSteps ?? 4, jF.timeStep = jF.timeStep ?? 1 / 60, jF.stencil = jF.stencil ?? !0, this._audioContext = jF.audioEngineOptions?.audioContext ?? null, this._audioDestination = jF.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = jF.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!jF.doNotHandleContextLost, this._isStencilEnable = !!jF.stencil, this.useExactSrgbConversions = jF.useExactSrgbConversions ?? !1, this.canvasTabIndex = jF.canvasTabIndex ?? this.canvasTabIndex;
        const oF = (0, sF.l)() && window.devicePixelRatio || 1,
          WF = jF.limitDeviceRatio || oF;
        pF = pF || jF.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = pF, this._hardwareScalingLevel = pF ? 1 / Math.min(WF, oF) : 1, this._lastDevicePixelRatio = oF, this._creationOptions = jF
      }
      resize() {
        let FF, jF, pF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const FF = (0, sF.l)() && window.devicePixelRatio || 1,
            jF = this._lastDevicePixelRatio / FF;
          this._lastDevicePixelRatio = FF, this._hardwareScalingLevel *= jF
        }
        if ((0, sF.l)() && (0, sF.g)())
          if (this._renderingCanvas) {
            const pF = this._renderingCanvas.getBoundingClientRect?.();
            FF = this._renderingCanvas.clientWidth || pF?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, jF = this._renderingCanvas.clientHeight || pF?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else FF = window.innerWidth, jF = window.innerHeight;
        else FF = this._renderingCanvas ? this._renderingCanvas.width : 100, jF = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(FF / this._hardwareScalingLevel, jF / this._hardwareScalingLevel, pF)
      }
      setSize(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (FF |= 0, jF |= 0, !pF && this._renderingCanvas.width === FF && this._renderingCanvas.height === jF) return !1;
        if (this._renderingCanvas.width = FF, this._renderingCanvas.height = jF, this.scenes) {
          for (let FF = 0; FF < this.scenes.length; FF++) {
            const jF = this.scenes[FF];
            for (let FF = 0; FF < jF.cameras.length; FF++) {
              jF.cameras[FF]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF) {
        throw (0, iF.l)("engine.rawTexture")
      }
      createRawCubeTexture(FF, jF, pF, HF, oF, vF, WF, tF) {
        throw (0, iF.l)("engine.rawTexture")
      }
      createRawTexture3D(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
        throw (0, iF.l)("engine.rawTexture")
      }
      createRawTexture2DArray(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF) {
        throw (0, iF.l)("engine.rawTexture")
      }
      _sharedInit(FF) {
        this._renderingCanvas = FF
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const FF = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== FF.indexOf("Mobile") || -1 !== FF.indexOf("Mac") && (0, sF.g)() && "ontouchend" in document
        }, this._checkForMobile(), (0, sF.l)() && window.addEventListener("resize", this._checkForMobile))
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
      _createImageBitmapFromSource(FF, jF) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(FF, jF) {
        return createImageBitmap(FF, jF)
      }
      resizeImageBitmap(FF, jF, pF) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(FF) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(FF, jF) {
        if ("undefined" === typeof document) return new OffscreenCanvas(FF, jF);
        const pF = document.createElement("canvas");
        return pF.width = FF, pF.height = jF, pF
      }
      createCanvas(FF, jF) {
        return JF._CreateCanvas(FF, jF)
      }
      static _FileToolsLoadImage(FF, jF, pF, HF, oF, vF, WF) {
        if (!ZF.d.loadImage) throw (0, iF.l)("FileTools");
        return ZF.d.loadImage(FF, jF, pF, HF, oF, vF, WF)
      }
      _loadFile(FF, jF, pF, HF, oF, vF) {
        const WF = (0, ZF.l)(FF, jF, pF, HF, oF, vF);
        return this._activeRequests.push(WF), WF.onCompleteObservable.add((() => {
          const FF = this._activeRequests.indexOf(WF); - 1 !== FF && this._activeRequests.splice(FF, 1)
        })), WF
      }
      static _FileToolsLoadFile(FF, jF, pF, HF, oF, vF) {
        if (ZF.d.loadFile) return ZF.d.loadFile(FF, jF, pF, HF, oF, vF);
        throw (0, iF.l)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), oF.e.ResetCache();
        for (const jF of this._activeRequests) jF.abort();
        this._boundRenderFunction = null, this.aE.notifyObservers(this), this.aE.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, sF.l)() && window.removeEventListener("resize", this._checkForMobile);
        const FF = vF.e.Instances.indexOf(this);
        FF >= 0 && vF.e.Instances.splice(FF, 1), vF.e.Instances.length || (vF.e.OnEnginesDisposedObservable.notifyObservers(this), vF.e.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(FF) {
        throw (0, iF.l)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(FF, jF) {
        for (let pF = 0; pF < vF.e.Instances.length; pF++) {
          const HF = vF.e.Instances[pF];
          for (let pF = 0; pF < HF.scenes.length; pF++) HF.scenes[pF].markAllMaterialsAsDirty(FF, jF)
        }
      }
      static GetCompatibleTextureLoader(FF, jF) {
        return null
      }
    }
    JF._RenderPassIdCounter = 0, JF._RescalePostProcessFactory = null, JF.CollisionsEpsilon = .001, JF.QueueNewFrame = yF
  },
  42669: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF
    });
    class HF {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? HF.ShadersRepository : HF.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? HF.ShadersStore : HF.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? HF.IncludesShadersStore : HF.IncludesShadersStoreWGSL
      }
    }
    HF.ShadersRepository = "src/Shaders/", HF.ShadersStore = {}, HF.IncludesShadersStore = {}, HF.ShadersRepositoryWGSL = "src/ShadersWGSL/", HF.ShadersStoreWGSL = {}, HF.IncludesShadersStoreWGSL = {}
  },
  42682: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => gF,
      g: () => RF,
      k: () => lF,
      n: () => iF,
      o: () => sF,
      p: () => JF,
      q: () => qF,
      s: () => zF,
      t: () => CF,
      w: () => KF,
      y: () => tF
    });
    class HF {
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
      _fillEffectInformation(FF, jF, pF, HF, oF, vF, WF, tF) {
        const KF = this.engine;
        if (KF.supportsUniformBuffers)
          for (const CF in jF) FF.bindUniformBlock(CF, jF[CF]);
        let zF;
        for (this.engine.getUniforms(this, pF).forEach(((FF, jF) => {
            HF[pF[jF]] = FF
          })), this._uniforms = HF, zF = 0; zF < oF.length; zF++) {
          null == FF.getUniform(oF[zF]) && (oF.splice(zF, 1), zF--)
        }
        oF.forEach(((FF, jF) => {
          vF[FF] = jF
        }));
        for (const CF of KF.getAttributes(this, WF)) tF.push(CF)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(FF, jF) {
        const pF = this._valueCache[FF],
          HF = jF.updateFlag;
        if (void 0 !== pF && pF === HF) return !1;
        const oF = jF.RvF();
        let vF = this._matrixValueCache[FF];
        if (void 0 !== pF && null !== pF && void 0 !== vF) {
          let jF = !0;
          for (let FF = 15; FF >= 0; FF--)
            if (vF[FF] !== oF[FF]) {
              jF = !1;
              break
            } if (jF) return this._valueCache[FF] = HF, !1
        }
        return void 0 === vF && (vF = this._matrixValueCache[FF] = new Float32Array(16)), vF.set(oF), this._valueCache[FF] = HF, !0
      }
      _cacheFloat2(FF, jF, pF) {
        let HF = this._valueCache[FF];
        if (!HF || 2 !== HF.length) return HF = [jF, pF], this._valueCache[FF] = HF, !0;
        let oF = !1;
        return HF[0] !== jF && (HF[0] = jF, oF = !0), HF[1] !== pF && (HF[1] = pF, oF = !0), oF
      }
      _cacheFloat3(FF, jF, pF, HF) {
        let oF = this._valueCache[FF];
        if (!oF || 3 !== oF.length) return oF = [jF, pF, HF], this._valueCache[FF] = oF, !0;
        let vF = !1;
        return oF[0] !== jF && (oF[0] = jF, vF = !0), oF[1] !== pF && (oF[1] = pF, vF = !0), oF[2] !== HF && (oF[2] = HF, vF = !0), vF
      }
      _cacheFloat4(FF, jF, pF, HF, oF) {
        let vF = this._valueCache[FF];
        if (!vF || 4 !== vF.length) return vF = [jF, pF, HF, oF], this._valueCache[FF] = vF, !0;
        let WF = !1;
        return vF[0] !== jF && (vF[0] = jF, WF = !0), vF[1] !== pF && (vF[1] = pF, WF = !0), vF[2] !== HF && (vF[2] = HF, WF = !0), vF[3] !== oF && (vF[3] = oF, WF = !0), WF
      }
      setInt(FF, jF) {
        const pF = this._valueCache[FF];
        void 0 !== pF && pF === jF || this.engine.setInt(this._uniforms[FF], jF) && (this._valueCache[FF] = jF)
      }
      setInt2(FF, jF, pF) {
        this._cacheFloat2(FF, jF, pF) && (this.engine.setInt2(this._uniforms[FF], jF, pF) || (this._valueCache[FF] = null))
      }
      setInt3(FF, jF, pF, HF) {
        this._cacheFloat3(FF, jF, pF, HF) && (this.engine.setInt3(this._uniforms[FF], jF, pF, HF) || (this._valueCache[FF] = null))
      }
      setInt4(FF, jF, pF, HF, oF) {
        this._cacheFloat4(FF, jF, pF, HF, oF) && (this.engine.setInt4(this._uniforms[FF], jF, pF, HF, oF) || (this._valueCache[FF] = null))
      }
      setIntArray(FF, jF) {
        this._valueCache[FF] = null, this.engine.setIntArray(this._uniforms[FF], jF)
      }
      setIntArray2(FF, jF) {
        this._valueCache[FF] = null, this.engine.setIntArray2(this._uniforms[FF], jF)
      }
      setIntArray3(FF, jF) {
        this._valueCache[FF] = null, this.engine.setIntArray3(this._uniforms[FF], jF)
      }
      setIntArray4(FF, jF) {
        this._valueCache[FF] = null, this.engine.setIntArray4(this._uniforms[FF], jF)
      }
      setUInt(FF, jF) {
        const pF = this._valueCache[FF];
        void 0 !== pF && pF === jF || this.engine.setUInt(this._uniforms[FF], jF) && (this._valueCache[FF] = jF)
      }
      setUInt2(FF, jF, pF) {
        this._cacheFloat2(FF, jF, pF) && (this.engine.setUInt2(this._uniforms[FF], jF, pF) || (this._valueCache[FF] = null))
      }
      setUInt3(FF, jF, pF, HF) {
        this._cacheFloat3(FF, jF, pF, HF) && (this.engine.setUInt3(this._uniforms[FF], jF, pF, HF) || (this._valueCache[FF] = null))
      }
      setUInt4(FF, jF, pF, HF, oF) {
        this._cacheFloat4(FF, jF, pF, HF, oF) && (this.engine.setUInt4(this._uniforms[FF], jF, pF, HF, oF) || (this._valueCache[FF] = null))
      }
      setUIntArray(FF, jF) {
        this._valueCache[FF] = null, this.engine.setUIntArray(this._uniforms[FF], jF)
      }
      setUIntArray2(FF, jF) {
        this._valueCache[FF] = null, this.engine.setUIntArray2(this._uniforms[FF], jF)
      }
      setUIntArray3(FF, jF) {
        this._valueCache[FF] = null, this.engine.setUIntArray3(this._uniforms[FF], jF)
      }
      setUIntArray4(FF, jF) {
        this._valueCache[FF] = null, this.engine.setUIntArray4(this._uniforms[FF], jF)
      }
      setArray(FF, jF) {
        this._valueCache[FF] = null, this.engine.setArray(this._uniforms[FF], jF)
      }
      setArray2(FF, jF) {
        this._valueCache[FF] = null, this.engine.setArray2(this._uniforms[FF], jF)
      }
      setArray3(FF, jF) {
        this._valueCache[FF] = null, this.engine.setArray3(this._uniforms[FF], jF)
      }
      setArray4(FF, jF) {
        this._valueCache[FF] = null, this.engine.setArray4(this._uniforms[FF], jF)
      }
      setMatrices(FF, jF) {
        jF && (this._valueCache[FF] = null, this.engine.setMatrices(this._uniforms[FF], jF))
      }
      setMatrix(FF, jF) {
        this._cacheMatrix(FF, jF) && (this.engine.setMatrices(this._uniforms[FF], jF.RvF()) || (this._valueCache[FF] = null))
      }
      setMatrix3x3(FF, jF) {
        this._valueCache[FF] = null, this.engine.setMatrix3x3(this._uniforms[FF], jF)
      }
      setMatrix2x2(FF, jF) {
        this._valueCache[FF] = null, this.engine.setMatrix2x2(this._uniforms[FF], jF)
      }
      setFloat(FF, jF) {
        const pF = this._valueCache[FF];
        void 0 !== pF && pF === jF || this.engine.setFloat(this._uniforms[FF], jF) && (this._valueCache[FF] = jF)
      }
      setVector2(FF, jF) {
        this._cacheFloat2(FF, jF.x, jF.y) && (this.engine.setFloat2(this._uniforms[FF], jF.x, jF.y) || (this._valueCache[FF] = null))
      }
      setFloat2(FF, jF, pF) {
        this._cacheFloat2(FF, jF, pF) && (this.engine.setFloat2(this._uniforms[FF], jF, pF) || (this._valueCache[FF] = null))
      }
      setVector3(FF, jF) {
        this._cacheFloat3(FF, jF.x, jF.y, jF.z) && (this.engine.setFloat3(this._uniforms[FF], jF.x, jF.y, jF.z) || (this._valueCache[FF] = null))
      }
      setFloat3(FF, jF, pF, HF) {
        this._cacheFloat3(FF, jF, pF, HF) && (this.engine.setFloat3(this._uniforms[FF], jF, pF, HF) || (this._valueCache[FF] = null))
      }
      setVector4(FF, jF) {
        this._cacheFloat4(FF, jF.x, jF.y, jF.z, jF.w) && (this.engine.setFloat4(this._uniforms[FF], jF.x, jF.y, jF.z, jF.w) || (this._valueCache[FF] = null))
      }
      setQuaternion(FF, jF) {
        this._cacheFloat4(FF, jF.x, jF.y, jF.z, jF.w) && (this.engine.setFloat4(this._uniforms[FF], jF.x, jF.y, jF.z, jF.w) || (this._valueCache[FF] = null))
      }
      setFloat4(FF, jF, pF, HF, oF) {
        this._cacheFloat4(FF, jF, pF, HF, oF) && (this.engine.setFloat4(this._uniforms[FF], jF, pF, HF, oF) || (this._valueCache[FF] = null))
      }
      setColor3(FF, jF) {
        this._cacheFloat3(FF, jF.r, jF.g, jF.b) && (this.engine.setFloat3(this._uniforms[FF], jF.r, jF.g, jF.b) || (this._valueCache[FF] = null))
      }
      setColor4(FF, jF, pF) {
        this._cacheFloat4(FF, jF.r, jF.g, jF.b, pF) && (this.engine.setFloat4(this._uniforms[FF], jF.r, jF.g, jF.b, pF) || (this._valueCache[FF] = null))
      }
      setDirectColor4(FF, jF) {
        this._cacheFloat4(FF, jF.r, jF.g, jF.b, jF.a) && (this.engine.setFloat4(this._uniforms[FF], jF.r, jF.g, jF.b, jF.a) || (this._valueCache[FF] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var oF = pF(42691);
    const vF = new WeakMap,
      WF = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function tF(FF) {
      let jF = vF.get(FF);
      if (!jF) {
        if (!FF) return WF;
        jF = {
          _webGLVersion: FF.TEXTURE_BINDING_3D ? 2 : 1,
          _context: FF,
          parallelShaderCompile: FF.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, vF.set(FF, jF)
      }
      return jF
    }

    function KF(FF) {
      vF.delete(FF)
    }

    function zF(FF, jF, pF, HF, oF, vF) {
      const WF = tF(HF);
      vF || (vF = WF._createShaderProgramInjection ?? gF);
      return vF(FF, yF(jF, "vertex", HF, WF._contextWasLost), yF(pF, "fragment", HF, WF._contextWasLost), HF, oF, WF.validateShaderPrograms)
    }

    function CF(FF, jF, pF, HF, oF) {
      let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        WF = arguments.length > 6 ? arguments[6] : void 0;
      const KF = tF(oF);
      WF || (WF = KF._createShaderProgramInjection ?? gF);
      const zF = KF._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return WF(FF, ZF(jF, "vertex", HF, zF, oF, KF._contextWasLost), ZF(pF, "fragment", HF, zF, oF, KF._contextWasLost), oF, vF, KF.validateShaderPrograms)
    }

    function qF(FF, jF) {
      const pF = new HF,
        oF = tF(FF);
      return oF.parallelShaderCompile && !oF.disableParallelShaderCompile && (pF.isParallelCompiled = !0), pF.context = oF._context, pF
    }

    function gF(FF, jF, pF, HF) {
      let oF = arguments.length > 5 ? arguments[5] : void 0;
      const vF = HF.createProgram();
      if (FF.program = vF, !vF) throw new Error("Unable to create program");
      return HF.attachShader(vF, jF), HF.attachShader(vF, pF), HF.linkProgram(vF), FF.context = HF, FF.vertexShader = jF, FF.fragmentShader = pF, FF.isParallelCompiled || lF(FF, HF, oF), vF
    }

    function iF(FF, jF, pF) {
      const HF = FF;
      if (HF._isDisposed) return !1;
      const oF = tF(jF);
      return !!(oF && oF.parallelShaderCompile && oF.parallelShaderCompile.COMPLETION_STATUS_KHR && HF.program && jF.getProgramParameter(HF.program, oF.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (lF(HF, jF, pF), !0)
    }

    function lF(FF, jF, pF) {
      const HF = FF.context,
        oF = FF.vertexShader,
        vF = FF.fragmentShader,
        WF = FF.program;
      if (!HF.getProgramParameter(WF, HF.LINK_STATUS)) {
        if (!jF.getShaderParameter(oF, jF.COMPILE_STATUS)) {
          const pF = jF.getShaderInfoLog(oF);
          if (pF) throw FF.vertexCompilationError = pF, new Error("VERTEX SHADER " + pF)
        }
        if (!jF.getShaderParameter(vF, jF.COMPILE_STATUS)) {
          const pF = jF.getShaderInfoLog(vF);
          if (pF) throw FF.fragmentCompilationError = pF, new Error("FRAGMENT SHADER " + pF)
        }
        const pF = HF.getProgramInfoLog(WF);
        if (pF) throw FF.programLinkError = pF, new Error(pF)
      }
      if (pF) {
        HF.validateProgram(WF);
        if (!HF.getProgramParameter(WF, HF.VALIDATE_STATUS)) {
          const jF = HF.getProgramInfoLog(WF);
          if (jF) throw FF.programValidationError = jF, new Error(jF)
        }
      }
      HF.deleteShader(oF), HF.deleteShader(vF), FF.vertexShader = void 0, FF.fragmentShader = void 0, FF.onCompiled && (FF.onCompiled(), FF.onCompiled = void 0)
    }

    function sF(FF, jF, pF, HF, oF, vF, WF, KF, qF) {
      let gF = arguments.length > 10 ? arguments[10] : void 0,
        iF = arguments.length > 11 ? arguments[11] : void 0,
        lF = arguments.length > 12 ? arguments[12] : void 0;
      const sF = tF(FF.context);
      iF || (iF = sF.createRawShaderProgramInjection ?? zF), lF || (lF = sF.createShaderProgramInjection ?? CF);
      const ZF = FF;
      ZF.program = HF ? iF(ZF, jF, pF, ZF.context, qF) : lF(ZF, jF, pF, KF, ZF.context, qF), ZF.program.__SPECTOR_rebuildProgram = WF, gF()
    }

    function ZF(FF, jF, pF, HF, vF, WF) {
      return yF((0, oF.h)(FF, pF, HF), jF, vF, WF)
    }

    function yF(FF, jF, pF, HF) {
      const oF = pF.createShader("vertex" === jF ? pF.VERTEX_SHADER : pF.FRAGMENT_SHADER);
      if (!oF) {
        let FF, oF = pF.NO_ERROR;
        for (;
          (FF = pF.getError()) !== pF.NO_ERROR;) oF = FF;
        throw new Error(`Something went wrong while creating a gl ${jF} shader object. gl error=${oF}, gl isContextLost=${pF.isContextLost()}, _contextWasLost=${HF}`)
      }
      return pF.shaderSource(oF, FF), pF.compileShader(oF), oF
    }

    function JF(FF, jF) {
      jF.useProgram(FF)
    }

    function RF(FF, jF) {
      const pF = FF;
      if (!pF.isParallelCompiled) return void jF(FF);
      const HF = pF.onCompiled;
      pF.onCompiled = () => {
        HF?.(), jF(FF)
      }
    }
  },
  42657: (FF, jF, pF) => {
    pF.d(jF, {
      ThinEngine: () => hF
    });
    var HF = pF(42661),
      oF = pF(42682),
      vF = pF(42709),
      WF = pF(42727),
      tF = pF(41093),
      KF = pF(42680);
    class zF {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(FF, jF, pF, HF, oF) {
        if (oF.drawBuffersExtensionDisabled) {
          const jF = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          FF = FF.replace(jF, "")
        }
        return FF
      }
    }
    const CF = /(flat\s)?\s*varying\s*.*/;
    class qF {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(FF) {
        return FF.replace("attribute", "in")
      }
      varyingCheck(FF, jF) {
        return CF.test(FF)
      }
      varyingProcessor(FF, jF) {
        return FF.replace("varying", jF ? "in" : "out")
      }
      postProcessor(FF, jF, pF) {
        const HF = -1 !== FF.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (FF = (FF = FF.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), pF) {
          const pF = -1 !== FF.search(/layout *\(location *= *0\) *out/g),
            oF = -1 !== jF.indexOf("#define DUAL_SOURCE_BLENDING"),
            vF = oF ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          oF && (FF = "#extension GL_EXT_blend_func_extended : require\n" + FF), FF = (FF = (FF = (FF = (FF = (FF = (FF = FF.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (HF || pF ? "" : vF) + "void main(")
        } else {
          jF.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (FF = "invariant gl_Position;\n" + FF);
          if (-1 !== jF.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + FF
        }
        return FF
      }
    }
    var gF = pF(42730),
      iF = pF(42745),
      lF = pF(42750),
      sF = pF(42641),
      ZF = pF(42691),
      yF = pF(42675),
      JF = pF(42757),
      RF = pF(42722);
    class DF {}
    class hF extends vF.b {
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
        return HF.e.ShadersRepository
      }
      static set ShadersRepository(FF) {
        HF.e.ShadersRepository = FF
      }
      get supportsUniformBuffers() {
        return this.Ys > 1 && !this.disableUniformBuffers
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
      constructor(FF, jF, pF, HF) {
        if (pF = pF || {}, super(jF ?? pF.antialias, pF, HF), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !FF) return;
        let vF;
        if (FF.getContext) {
          if (vF = FF, void 0 === pF.preserveDrawingBuffer && (pF.preserveDrawingBuffer = !1), void 0 === pF.xrCompatible && (pF.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const FF = navigator.userAgent;
            for (const jF of hF.ExceptionList) {
              const HF = jF.key,
                oF = jF.targets;
              if (new RegExp(HF).test(FF)) {
                if (jF.capture && jF.captureConstraint) {
                  const pF = jF.capture,
                    HF = jF.captureConstraint,
                    oF = new RegExp(pF).exec(FF);
                  if (oF && oF.length > 0) {
                    if (parseInt(oF[oF.length - 1]) >= HF) continue
                  }
                }
                for (const FF of oF) switch (FF) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    pF.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, oF.w)(this._gl)
            } : (this._onContextLost = FF => {
              FF.preventDefault(), this._contextWasLost = !0, (0, oF.w)(this._gl), tF.e.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, vF.addEventListener("webglcontextrestored", this._onContextRestored, !1), pF.powerPreference = pF.powerPreference || "high-performance"), vF.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (pF.xrCompatible = !1), !pF.disableWebGL2Support) try {
            this._gl = vF.getContext("webgl2", pF) || vF.getContext("experimental-webgl2", pF), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (CF) {}
          if (!this._gl) {
            if (!vF) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = vF.getContext("webgl", pF) || vF.getContext("experimental-webgl", pF)
            } catch (CF) {
              throw new Error("WebGL not supported", {
                cause: CF
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = FF, vF = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const jF = this._gl.getContextAttributes();
          jF && (pF.stencil = jF.stencil)
        }
        this._sharedInit(vF), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== pF.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = pF.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let oF = 0; oF < this._caps.maxVertexAttribs; oF++) this._currentBufferPointers[oF] = new DF;
        this._shaderProcessor = this.Ys > 1 ? new qF : new zF;
        const WF = `Babylon.js v${hF.Version}`;
        tF.e.Log(WF + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", WF);
        const KF = (0, oF.y)(this._gl);
        KF.validateShaderPrograms = this.validateShaderPrograms, KF.parallelShaderCompile = this._caps.parallelShaderCompile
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
        const jF = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!jF, this._alphaState = new RF.e(this._caps.blendParametersPerTarget), jF && (this._gl.blendEquationSeparateIndexed = jF.blendEquationSeparateiOES.bind(jF), this._gl.blendEquationIndexed = jF.blendEquationiOES.bind(jF), this._gl.blendFuncSeparateIndexed = jF.blendFuncSeparateiOES.bind(jF), this._gl.blendFuncIndexed = jF.blendFunciOES.bind(jF), this._gl.colorMaskIndexed = jF.colorMaskiOES.bind(jF), this._gl.disableIndexed = jF.disableiOES.bind(jF), this._gl.enableIndexed = jF.enableiOES.bind(jF)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const FF = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== FF) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = FF.drawBuffersWEBGL.bind(FF), this._caps.maxDrawBuffers = this._gl.getParameter(FF.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let jF = 0; jF < 16; jF++) this._gl["COLOR_ATTACHMENT" + jF + "_WEBGL"] = FF["COLOR_ATTACHMENT" + jF + "_WEBGL"]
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
            jF = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (FF && jF && (this._caps.highPrecisionShaderSupported = 0 !== FF.precision && 0 !== jF.precision, this._caps.shaderFloatPrecision = Math.min(FF.precision, jF.precision)), !this._shouldUseHighPrecisionShader) {
            const FF = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              jF = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            FF && jF && (this._caps.shaderFloatPrecision = Math.min(FF.precision, jF.precision))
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
        for (let pF = 0; pF < this._maxSimultaneousTextures; pF++) this._nextFreeTextureSlots.push(pF);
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
      get Ys() {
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
      clear(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const vF = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = vF;
        let WF = 0;
        if (jF && FF) {
          let jF = !0;
          if (this._currentRenderTarget) {
            const pF = this._currentRenderTarget.texture?.format;
            if (void 0 !== pF && (0, JF.g)(pF)) {
              const pF = this._currentRenderTarget.texture?.type;
              void 0 !== pF && (0, JF.h)(pF) ? (hF._TempClearColorUint32[0] = 255 * FF.r, hF._TempClearColorUint32[1] = 255 * FF.g, hF._TempClearColorUint32[2] = 255 * FF.b, hF._TempClearColorUint32[3] = 255 * FF.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, hF._TempClearColorUint32), jF = !1) : (hF._TempClearColorInt32[0] = 255 * FF.r, hF._TempClearColorInt32[1] = 255 * FF.g, hF._TempClearColorInt32[2] = 255 * FF.b, hF._TempClearColorInt32[3] = 255 * FF.a, this._gl.clearBufferiv(this._gl.COLOR, 0, hF._TempClearColorInt32), jF = !1)
            }
          }
          jF && (this._gl.clearColor(FF.r, FF.g, FF.b, void 0 !== FF.a ? FF.a : 1), WF |= this._gl.COLOR_BUFFER_BIT)
        }
        pF && (this.yvF ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), WF |= this._gl.DEPTH_BUFFER_BIT), HF && (this._gl.clearStencil(oF), WF |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(WF)
      }
      _clearColorAttachment(FF, jF, pF, HF) {
        if ((0, JF.g)(pF)) {
          const pF = (0, JF.h)(HF),
            oF = pF ? hF._TempClearColorUint32 : hF._TempClearColorInt32;
          return oF[0] = jF.r, oF[1] = jF.g, oF[2] = jF.b, oF[3] = jF.a, void(pF ? this._gl.clearBufferuiv(this._gl.COLOR, FF, oF) : this._gl.clearBufferiv(this._gl.COLOR, FF, oF))
        }
        hF._TempClearColorFloat32[0] = jF.r, hF._TempClearColorFloat32[1] = jF.g, hF._TempClearColorFloat32[2] = jF.b, hF._TempClearColorFloat32[3] = jF.a, this._gl.clearBufferfv(this._gl.COLOR, FF, hF._TempClearColorFloat32)
      }
      _viewport(FF, jF, pF, HF) {
        FF === this._viewportCached.x && jF === this._viewportCached.y && pF === this._viewportCached.z && HF === this._viewportCached.w || (this._viewportCached.x = FF, this._viewportCached.y = jF, this._viewportCached.z = pF, this._viewportCached.w = HF, this._gl.viewport(FF, jF, pF, HF))
      }
      Yq() {
        super.Yq(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = arguments.length > 3 ? arguments[3] : void 0,
          oF = arguments.length > 4 ? arguments[4] : void 0,
          vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const KF = FF;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = FF, this._integerMRTAttachmentsMask = !FF.isMulti && FF.texture && (0, JF.g)(FF.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(KF._framebuffer);
        const zF = this._gl;
        FF.isMulti || (FF.is2DArray || FF.is3D ? (zF.framebufferTextureLayer(zF.FRAMEBUFFER, zF.COLOR_ATTACHMENT0, FF.texture._hardwareTexture?.underlyingResource, vF, WF), KF._currentLOD = vF) : FF.isCube ? zF.framebufferTexture2D(zF.FRAMEBUFFER, zF.COLOR_ATTACHMENT0, zF.TEXTURE_CUBE_MAP_POSITIVE_X + jF, FF.texture._hardwareTexture?.underlyingResource, vF) : KF._currentLOD !== vF && (zF.framebufferTexture2D(zF.FRAMEBUFFER, zF.COLOR_ATTACHMENT0, zF.TEXTURE_2D, FF.texture._hardwareTexture?.underlyingResource, vF), KF._currentLOD = vF));
        const CF = FF._depthStencilTexture;
        if (CF) {
          FF.is3D && (FF.texture.width === CF.width && FF.texture.height === CF.height && FF.texture.depth === CF.depth || tF.e.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const pF = FF._depthStencilTextureWithStencil ? zF.DEPTH_STENCIL_ATTACHMENT : zF.DEPTH_ATTACHMENT;
          FF.is2DArray || FF.is3D ? zF.framebufferTextureLayer(zF.FRAMEBUFFER, pF, CF._hardwareTexture?.underlyingResource, vF, WF) : FF.isCube ? zF.framebufferTexture2D(zF.FRAMEBUFFER, pF, zF.TEXTURE_CUBE_MAP_POSITIVE_X + jF, CF._hardwareTexture?.underlyingResource, vF) : zF.framebufferTexture2D(zF.FRAMEBUFFER, pF, zF.TEXTURE_2D, CF._hardwareTexture?.underlyingResource, vF)
        }
        KF._MSAAFramebuffer && this._bindUnboundFramebuffer(KF._MSAAFramebuffer), this._cachedViewport && !oF ? this.setViewport(this._cachedViewport, pF, HF) : (pF || (pF = FF.width, vF && (pF /= Math.pow(2, vF))), HF || (HF = FF.height, vF && (HF /= Math.pow(2, vF))), this._viewport(0, 0, pF, HF)), this.wipeCaches()
      }
      setStateCullFaceType(FF, jF) {
        const pF = this.cullBackFaces ?? FF ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== pF || jF) && (this._depthCullingState.cullFace = pF)
      }
      setState(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          oF = arguments.length > 4 ? arguments[4] : void 0,
          vF = arguments.length > 5 ? arguments[5] : void 0,
          WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== FF || pF) && (this._depthCullingState.cull = FF), this.setStateCullFaceType(oF, pF), this.setZOffset(jF), this.setZOffsetUnits(WF);
        const tF = HF ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== tF || pF) && (this._depthCullingState.frontFace = tF), this._stencilStateComposer.stencilMaterial = vF
      }
      _resolveAndGenerateMipMapsFramebuffer(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        FF.disableAutomaticMSAAResolve || (FF.isMulti ? this.resolveMultiFramebuffer(FF) : this.resolveFramebuffer(FF)), jF || (FF.isMulti ? this.generateMipMapsMultiFramebuffer(FF) : this.generateMipMapsFramebuffer(FF))
      }
      _bindUnboundFramebuffer(FF) {
        this._currentFramebuffer !== FF && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, FF), this._currentFramebuffer = FF)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(FF) {
        const jF = this._getTextureTarget(FF);
        this._bindTextureDirectly(jF, FF, !0), this._gl.generateMipmap(jF), this._bindTextureDirectly(jF, null)
      }
      unBindFramebuffer(FF, jF, pF) {
        const HF = FF;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(FF, jF), pF && (HF._MSAAFramebuffer && this._bindUnboundFramebuffer(HF._framebuffer), pF()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(FF) {
        FF.isMulti || !FF.texture?.generateMipMaps || FF.isCube || this.generateMipmaps(FF.texture)
      }
      resolveFramebuffer(FF) {
        const jF = FF,
          pF = this._gl;
        if (!jF._MSAAFramebuffer || jF.isMulti) return;
        let HF = jF.resolveMSAAColors ? pF.COLOR_BUFFER_BIT : 0;
        HF |= jF._generateDepthBuffer && jF.resolveMSAADepth ? pF.DEPTH_BUFFER_BIT : 0, HF |= jF._generateStencilBuffer && jF.resolveMSAAStencil ? pF.STENCIL_BUFFER_BIT : 0, pF.bindFramebuffer(pF.READ_FRAMEBUFFER, jF._MSAAFramebuffer), pF.bindFramebuffer(pF.DRAW_FRAMEBUFFER, jF._framebuffer), pF.blitFramebuffer(0, 0, FF.width, FF.height, 0, 0, FF.width, FF.height, HF, pF.NEAREST)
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
      createVertexBuffer(FF, jF, pF) {
        return this._createVertexBuffer(FF, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(FF, jF) {
        const pF = this._gl.createBuffer();
        if (!pF) throw new Error("Unable to create vertex buffer");
        const HF = new gF.c(pF);
        return this.bindArrayBuffer(HF), "number" !== typeof FF ? FF instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(FF), jF), HF.Nq = 4 * FF.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, FF, jF), HF.Nq = FF.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(FF), jF), HF.Nq = FF), this._resetVertexBufferBinding(), HF.references = 1, HF
      }
      createDynamicVertexBuffer(FF, jF) {
        return this._createVertexBuffer(FF, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(FF, jF, pF) {
        const HF = this._gl.createBuffer(),
          oF = new gF.c(HF);
        if (!HF) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(oF);
        const vF = this._normalizeIndexData(FF);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, vF, jF ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), oF.references = 1, oF.is32Bits = 4 === vF.BYTES_PER_ELEMENT, oF
      }
      _normalizeIndexData(FF) {
        if (2 === FF.BYTES_PER_ELEMENT) return FF;
        if (this._caps.uintIndices) {
          if (FF instanceof Uint32Array) return FF;
          for (let jF = 0; jF < FF.length; jF++)
            if (FF[jF] >= 65535) return new Uint32Array(FF);
          return new Uint16Array(FF)
        }
        return new Uint16Array(FF)
      }
      bindArrayBuffer(FF) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(FF, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(FF, jF, pF) {
        const HF = FF.program,
          oF = this._gl.getUniformBlockIndex(HF, jF);
        this._gl.uniformBlockBinding(HF, oF, pF)
      }
      bindIndexBuffer(FF) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(FF, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(FF, jF) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[jF] !== FF) && (this._gl.bindBuffer(jF, FF ? FF.underlyingResource : null), this._currentBoundBuffer[jF] = FF)
      }
      updateArrayBuffer(FF) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, FF)
      }
      _vertexAttribPointer(FF, jF, pF, HF, oF, vF, WF) {
        const tF = this._currentBufferPointers[jF];
        if (!tF) return;
        let KF = !1;
        tF.active ? (tF.buffer !== FF && (tF.buffer = FF, KF = !0), tF.size !== pF && (tF.size = pF, KF = !0), tF.type !== HF && (tF.type = HF, KF = !0), tF.normalized !== oF && (tF.normalized = oF, KF = !0), tF.stride !== vF && (tF.stride = vF, KF = !0), tF.offset !== WF && (tF.offset = WF, KF = !0)) : (KF = !0, tF.active = !0, tF.index = jF, tF.size = pF, tF.type = HF, tF.normalized = oF, tF.stride = vF, tF.offset = WF, tF.buffer = FF), (KF || this._vaoRecordInProgress) && (this.bindArrayBuffer(FF), HF === this._gl.UNSIGNED_INT || HF === this._gl.INT ? this._gl.vertexAttribIPointer(jF, pF, HF, vF, WF) : this._gl.vertexAttribPointer(jF, pF, HF, oF, vF, WF))
      }
      _bindIndexBufferWithCache(FF) {
        null != FF && this._cachedIndexBuffer !== FF && (this._cachedIndexBuffer = FF, this.bindIndexBuffer(FF), this._uintIndicesCurrentlySet = FF.is32Bits)
      }
      _bindVertexBuffersAttributes(FF, jF, pF) {
        const HF = jF.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let oF = 0; oF < HF.length; oF++) {
          const vF = jF.getAttributeLocation(oF);
          if (vF >= 0) {
            const jF = HF[oF];
            let WF = null;
            if (pF && (WF = pF[jF]), WF || (WF = FF[jF]), !WF) continue;
            this._gl.enableVertexAttribArray(vF), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[vF] = !0);
            const tF = WF.getBuffer();
            tF && (this._vertexAttribPointer(tF, vF, WF.getSize(), WF.type, WF.normalized, WF.byteStride, WF.byteOffset), WF.getIsInstanced() && (this._gl.vertexAttribDivisor(vF, WF.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(vF), this._currentInstanceBuffers.push(tF))))
          }
        }
      }
      recordVertexArrayObject(FF, jF, pF, HF) {
        const oF = this._gl.createVertexArray();
        if (!oF) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(oF), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(FF, pF, HF), this.bindIndexBuffer(jF), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), oF
      }
      bindVertexArrayObject(FF, jF) {
        this._cachedVertexArrayObject !== FF && (this._cachedVertexArrayObject = FF, this._gl.bindVertexArray(FF), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != jF && jF.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(FF, jF, pF, HF, oF) {
        if (this._cachedVertexBuffers !== FF || this._cachedEffectForVertexBuffers !== oF) {
          this._cachedVertexBuffers = FF, this._cachedEffectForVertexBuffers = oF;
          const jF = oF.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let vF = 0;
          for (let WF = 0; WF < jF; WF++)
            if (WF < pF.length) {
              const jF = oF.getAttributeLocation(WF);
              jF >= 0 && (this._gl.enableVertexAttribArray(jF), this._vertexAttribArraysEnabled[jF] = !0, this._vertexAttribPointer(FF, jF, pF[WF], this._gl.FLOAT, !1, HF, vF)), vF += 4 * pF[WF]
            }
        }
        this._bindIndexBufferWithCache(jF)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(FF, jF, pF, HF) {
        this._cachedVertexBuffers === FF && this._cachedEffectForVertexBuffers === pF || (this._cachedVertexBuffers = FF, this._cachedEffectForVertexBuffers = pF, this._bindVertexBuffersAttributes(FF, pF, HF)), this._bindIndexBufferWithCache(jF)
      }
      unbindInstanceAttributes() {
        let FF;
        for (let jF = 0, pF = this._currentInstanceLocations.length; jF < pF; jF++) {
          const pF = this._currentInstanceBuffers[jF];
          FF != pF && pF.references && (FF = pF, this.bindArrayBuffer(pF));
          const HF = this._currentInstanceLocations[jF];
          this._gl.vertexAttribDivisor(HF, 0)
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
      updateAndBindInstancesBuffer(FF, jF, pF) {
        if (this.bindArrayBuffer(FF), jF && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, jF), void 0 !== pF[0].index) this.bindInstancesBuffer(FF, pF, !0);
        else
          for (let HF = 0; HF < 4; HF++) {
            const jF = pF[HF];
            this._vertexAttribArraysEnabled[jF] || (this._gl.enableVertexAttribArray(jF), this._vertexAttribArraysEnabled[jF] = !0), this._vertexAttribPointer(FF, jF, 4, this._gl.FLOAT, !1, 64, 16 * HF), this._gl.vertexAttribDivisor(jF, 1), this._currentInstanceLocations.push(jF), this._currentInstanceBuffers.push(FF)
          }
      }
      bindInstancesBuffer(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(FF);
        let HF = 0;
        if (pF)
          for (let oF = 0; oF < jF.length; oF++) {
            HF += 4 * jF[oF].attributeSize
          }
        for (let oF = 0; oF < jF.length; oF++) {
          const pF = jF[oF];
          void 0 === pF.index && (pF.index = this._currentEffect.getAttributeLocationByName(pF.attributeName)), pF.index < 0 || (this._vertexAttribArraysEnabled[pF.index] || (this._gl.enableVertexAttribArray(pF.index), this._vertexAttribArraysEnabled[pF.index] = !0), this._vertexAttribPointer(FF, pF.index, pF.attributeSize, pF.attributeType || this._gl.FLOAT, pF.normalized || !1, HF, pF.offset), this._gl.vertexAttribDivisor(pF.index, void 0 === pF.divisor ? 1 : pF.divisor), this._currentInstanceLocations.push(pF.index), this._currentInstanceBuffers.push(FF))
        }
      }
      disableInstanceAttributeByName(FF) {
        if (!this._currentEffect) return;
        const jF = this._currentEffect.getAttributeLocationByName(FF);
        this.disableInstanceAttribute(jF)
      }
      disableInstanceAttribute(FF) {
        let jF, pF = !1;
        for (; - 1 !== (jF = this._currentInstanceLocations.indexOf(FF));) this._currentInstanceLocations.splice(jF, 1), this._currentInstanceBuffers.splice(jF, 1), pF = !0;
        pF && (this._gl.vertexAttribDivisor(FF, 0), this.disableAttributeByIndex(FF))
      }
      disableAttributeByIndex(FF) {
        this._gl.disableVertexAttribArray(FF), this._vertexAttribArraysEnabled[FF] = !1, this._currentBufferPointers[FF].active = !1
      }
      draw(FF, jF, pF, HF) {
        this.drawElementsType(FF ? 0 : 1, jF, pF, HF)
      }
      drawPointClouds(FF, jF, pF) {
        this.drawArraysType(2, FF, jF, pF)
      }
      drawUnIndexed(FF, jF, pF, HF) {
        this.drawArraysType(FF ? 0 : 1, jF, pF, HF)
      }
      drawElementsType(FF, jF, pF, HF) {
        this.applyStates(), this._reportDrawCall();
        const oF = this._drawMode(FF),
          vF = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          WF = this._uintIndicesCurrentlySet ? 4 : 2;
        HF ? this._gl.drawElementsInstanced(oF, pF, vF, jF * WF, HF) : this._gl.drawElements(oF, pF, vF, jF * WF)
      }
      drawArraysType(FF, jF, pF, HF) {
        this.applyStates(), this._reportDrawCall();
        const oF = this._drawMode(FF);
        HF ? this._gl.drawArraysInstanced(oF, jF, pF, HF) : this._gl.drawArrays(oF, jF, pF)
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
        const jF = FF.getPipelineContext();
        jF && this._deletePipelineContext(jF)
      }
      _deletePipelineContext(FF) {
        const jF = FF;
        jF && jF.program && (jF.program.__SPECTOR_rebuildProgram = null, (0, yF.m)(jF), this._gl && (this._currentProgram === jF.program && this._setProgram(null), this._gl.deleteProgram(jF.program)))
      }
      _getGlobalDefines(FF) {
        return (0, ZF.k)(FF, this.isNDCHalfZRange, this.yvF, this.useExactSrgbConversions)
      }
      createEffect(FF, jF, pF, vF, WF, tF, KF, zF, CF) {
        let qF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          gF = arguments.length > 10 ? arguments[10] : void 0;
        const iF = "string" === typeof FF ? FF : FF.vertexToken || FF.vertexSource || FF.vertexElement || FF.vertex,
          lF = "string" === typeof FF ? FF : FF.fragmentToken || FF.fragmentSource || FF.fragmentElement || FF.fragment,
          sF = this._getGlobalDefines(),
          ZF = void 0 !== jF.attributes;
        let yF = WF ?? jF.defines ?? "";
        sF && (yF += sF);
        const JF = iF + "+" + lF + "@" + yF;
        if (this._compiledEffects[JF]) {
          const FF = this._compiledEffects[JF];
          return KF && FF.isReady() && KF(FF), FF._refCount++, FF
        }
        this._gl && (0, oF.y)(this._gl);
        const RF = new HF.e(FF, jF, ZF ? this : pF, vF, this, WF, tF, KF, zF, CF, JF, jF.shaderLanguage ?? qF, jF.extraInitializationsAsync ?? gF);
        return this._compiledEffects[JF] = RF, RF
      }
      _getShaderSource(FF) {
        return this._gl.getShaderSource(FF)
      }
      createRawShaderProgram(FF, jF, pF, HF) {
        let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const WF = (0, oF.y)(this._gl);
        return WF._contextWasLost = this._contextWasLost, WF.validateShaderPrograms = this.validateShaderPrograms, (0, oF.s)(FF, jF, pF, HF || this._gl, vF)
      }
      createShaderProgram(FF, jF, pF, HF, vF) {
        let WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const tF = (0, oF.y)(this._gl);
        return tF._contextWasLost = this._contextWasLost, tF.validateShaderPrograms = this.validateShaderPrograms, (0, oF.t)(FF, jF, pF, HF, vF || this._gl, WF)
      }
      inlineShaderCode(FF) {
        return FF
      }
      createPipelineContext(FF) {
        if (this._gl) {
          (0, oF.y)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const jF = (0, oF.q)(this._gl, FF);
        return jF.engine = this, jF
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(FF) {
        return (0, oF.k)(FF, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(FF, jF, pF, HF, vF, WF, tF, KF, zF, CF, qF) {
        const gF = (0, oF.y)(this._gl);
        return gF._contextWasLost = this._contextWasLost, gF.validateShaderPrograms = this.validateShaderPrograms, gF._createShaderProgramInjection = this._createShaderProgram.bind(this), gF.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), gF.createShaderProgramInjection = this.createShaderProgram.bind(this), gF.loadFileInjection = this._loadFile.bind(this), (0, oF.o)(FF, jF, pF, HF, vF, WF, tF, KF, zF, CF, qF)
      }
      _createShaderProgram(FF, jF, pF, HF) {
        let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, oF.e)(FF, jF, pF, HF, vF)
      }
      _isRenderingStateCompiled(FF) {
        return !this._isDisposed && (0, oF.n)(FF, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(FF, jF) {
        (0, oF.g)(FF, jF)
      }
      getUniforms(FF, jF) {
        const pF = new Array,
          HF = FF;
        for (let oF = 0; oF < jF.length; oF++) pF.push(this._gl.getUniformLocation(HF.program, jF[oF]));
        return pF
      }
      getAttributes(FF, jF) {
        const pF = [],
          HF = FF;
        for (let vF = 0; vF < jF.length; vF++) try {
          pF.push(this._gl.getAttribLocation(HF.program, jF[vF]))
        } catch (oF) {
          pF.push(-1)
        }
        return pF
      }
      enableEffect(FF) {
        (FF = null !== FF && (0, WF.c)(FF) ? FF.effect : FF) && FF !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(FF), this._currentEffect = FF, FF.onBind && FF.onBind(FF), FF._onBindObservable && FF._onBindObservable.notifyObservers(FF))
      }
      setInt(FF, jF) {
        return !!FF && (this._gl.uniform1i(FF, jF), !0)
      }
      setInt2(FF, jF, pF) {
        return !!FF && (this._gl.uniform2i(FF, jF, pF), !0)
      }
      setInt3(FF, jF, pF, HF) {
        return !!FF && (this._gl.uniform3i(FF, jF, pF, HF), !0)
      }
      setInt4(FF, jF, pF, HF, oF) {
        return !!FF && (this._gl.uniform4i(FF, jF, pF, HF, oF), !0)
      }
      setIntArray(FF, jF) {
        return !!FF && (this._gl.uniform1iv(FF, jF), !0)
      }
      setIntArray2(FF, jF) {
        return !(!FF || jF.length % 2 !== 0) && (this._gl.uniform2iv(FF, jF), !0)
      }
      setIntArray3(FF, jF) {
        return !(!FF || jF.length % 3 !== 0) && (this._gl.uniform3iv(FF, jF), !0)
      }
      setIntArray4(FF, jF) {
        return !(!FF || jF.length % 4 !== 0) && (this._gl.uniform4iv(FF, jF), !0)
      }
      setUInt(FF, jF) {
        return !!FF && (this._gl.uniform1ui(FF, jF), !0)
      }
      setUInt2(FF, jF, pF) {
        return !!FF && (this._gl.uniform2ui(FF, jF, pF), !0)
      }
      setUInt3(FF, jF, pF, HF) {
        return !!FF && (this._gl.uniform3ui(FF, jF, pF, HF), !0)
      }
      setUInt4(FF, jF, pF, HF, oF) {
        return !!FF && (this._gl.uniform4ui(FF, jF, pF, HF, oF), !0)
      }
      setUIntArray(FF, jF) {
        return !!FF && (this._gl.uniform1uiv(FF, jF), !0)
      }
      setUIntArray2(FF, jF) {
        return !(!FF || jF.length % 2 !== 0) && (this._gl.uniform2uiv(FF, jF), !0)
      }
      setUIntArray3(FF, jF) {
        return !(!FF || jF.length % 3 !== 0) && (this._gl.uniform3uiv(FF, jF), !0)
      }
      setUIntArray4(FF, jF) {
        return !(!FF || jF.length % 4 !== 0) && (this._gl.uniform4uiv(FF, jF), !0)
      }
      setArray(FF, jF) {
        return !!FF && (!(jF.length < 1) && (this._gl.uniform1fv(FF, jF), !0))
      }
      setArray2(FF, jF) {
        return !(!FF || jF.length % 2 !== 0) && (this._gl.uniform2fv(FF, jF), !0)
      }
      setArray3(FF, jF) {
        return !(!FF || jF.length % 3 !== 0) && (this._gl.uniform3fv(FF, jF), !0)
      }
      setArray4(FF, jF) {
        return !(!FF || jF.length % 4 !== 0) && (this._gl.uniform4fv(FF, jF), !0)
      }
      setMatrices(FF, jF) {
        return !!FF && (this._gl.uniformMatrix4fv(FF, !1, jF), !0)
      }
      setMatrix3x3(FF, jF) {
        return !!FF && (this._gl.uniformMatrix3fv(FF, !1, jF), !0)
      }
      setMatrix2x2(FF, jF) {
        return !!FF && (this._gl.uniformMatrix2fv(FF, !1, jF), !0)
      }
      setFloat(FF, jF) {
        return !!FF && (this._gl.uniform1f(FF, jF), !0)
      }
      setFloat2(FF, jF, pF) {
        return !!FF && (this._gl.uniform2f(FF, jF, pF), !0)
      }
      setFloat3(FF, jF, pF, HF) {
        return !!FF && (this._gl.uniform3f(FF, jF, pF, HF), !0)
      }
      setFloat4(FF, jF, pF, HF, oF) {
        return !!FF && (this._gl.uniform4f(FF, jF, pF, HF, oF), !0)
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
      _getSamplingParameters(FF, jF) {
        const pF = this._gl;
        let HF = pF.NEAREST,
          oF = pF.NEAREST,
          vF = !1;
        switch (FF) {
          case 11:
            HF = pF.LINEAR, oF = jF ? pF.LINEAR_MIPMAP_NEAREST : pF.LINEAR;
            break;
          case 3:
            HF = pF.LINEAR, vF = !0, oF = jF ? pF.LINEAR_MIPMAP_LINEAR : pF.LINEAR;
            break;
          case 8:
            vF = !0, HF = pF.NEAREST, oF = jF ? pF.NEAREST_MIPMAP_LINEAR : pF.NEAREST;
            break;
          case 4:
            HF = pF.NEAREST, oF = jF ? pF.NEAREST_MIPMAP_NEAREST : pF.NEAREST;
            break;
          case 5:
            HF = pF.NEAREST, oF = jF ? pF.LINEAR_MIPMAP_NEAREST : pF.LINEAR;
            break;
          case 6:
            vF = !0, HF = pF.NEAREST, oF = jF ? pF.LINEAR_MIPMAP_LINEAR : pF.LINEAR;
            break;
          case 7:
            HF = pF.NEAREST, oF = pF.LINEAR;
            break;
          case 1:
            HF = pF.NEAREST, oF = pF.NEAREST;
            break;
          case 9:
            HF = pF.LINEAR, oF = jF ? pF.NEAREST_MIPMAP_NEAREST : pF.NEAREST;
            break;
          case 10:
            vF = !0, HF = pF.LINEAR, oF = jF ? pF.NEAREST_MIPMAP_LINEAR : pF.NEAREST;
            break;
          case 2:
            HF = pF.LINEAR, oF = pF.LINEAR;
            break;
          case 12:
            HF = pF.LINEAR, oF = pF.NEAREST
        }
        return {
          min: oF,
          mag: HF,
          hasMipMaps: vF
        }
      }
      _createTexture() {
        const FF = this._gl.createTexture();
        if (!FF) throw new Error("Unable to create texture");
        return FF
      }
      _createHardwareTexture() {
        return new lF.d(this._createTexture(), this._gl)
      }
      _createInternalTexture(FF, jF) {
        let pF, HF, oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          vF = !1,
          WF = 0,
          KF = 3,
          zF = 5,
          CF = !1,
          qF = 1,
          gF = !1,
          iF = 0,
          lF = !1;
        void 0 !== jF && "object" === typeof jF ? (pF = !!jF.generateMipMaps, vF = !!jF.createMipMaps, WF = void 0 === jF.type ? 0 : jF.type, KF = void 0 === jF.samplingMode ? 3 : jF.samplingMode, zF = void 0 === jF.format ? 5 : jF.format, CF = void 0 !== jF.useSRGBBuffer && jF.useSRGBBuffer, qF = jF.samples ?? 1, HF = jF.label, gF = !!jF.createMSAATexture, iF = jF.comparisonFunction || 0, lF = !!jF.isCube) : pF = !!jF, CF && (CF = this._caps.supportSRGBBuffers && (this.Ys > 1 || this.isWebGPU)), (1 !== WF || this._caps.textureFloatLinearFiltering) && (2 !== WF || this._caps.textureHalfFloatLinearFiltering) || (KF = 1), 1 !== WF || this._caps.textureFloat || (WF = 0, tF.e.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const ZF = (0, JF.f)(zF),
          yF = (0, JF.c)(zF),
          RF = this._gl,
          DF = new sF.d(this, oF),
          hF = FF.width || FF,
          bF = FF.height || FF,
          OF = FF.depth || 0,
          YF = FF.layers || 0,
          XF = this._getSamplingParameters(KF, (pF || vF) && !ZF),
          QF = 0 !== YF ? RF.TEXTURE_2D_ARRAY : 0 !== OF ? RF.TEXTURE_3D : lF ? RF.TEXTURE_CUBE_MAP : RF.TEXTURE_2D,
          mF = ZF ? this._getInternalFormatFromDepthTextureFormat(zF, !0, yF) : this._getRGBABufferInternalSizedFormat(WF, zF, CF),
          IF = ZF ? yF ? RF.DEPTH_STENCIL : RF.DEPTH_COMPONENT : this._getInternalFormat(zF),
          MF = ZF ? this._getWebGLTextureTypeFromDepthTextureFormat(zF) : this._getWebGLTextureType(WF);
        if (this._bindTextureDirectly(QF, DF), 0 !== YF) DF.is2DArray = !0, RF.texImage3D(QF, 0, mF, hF, bF, YF, 0, IF, MF, null);
        else if (0 !== OF) DF.is3D = !0, RF.texImage3D(QF, 0, mF, hF, bF, OF, 0, IF, MF, null);
        else if (lF) {
          DF.isCube = !0;
          for (let FF = 0; FF < 6; FF++) RF.texImage2D(RF.TEXTURE_CUBE_MAP_POSITIVE_X + FF, 0, mF, hF, bF, 0, IF, MF, null)
        } else RF.texImage2D(QF, 0, mF, hF, bF, 0, IF, MF, null);
        if (RF.texParameteri(QF, RF.TEXTURE_MAG_FILTER, XF.mag), RF.texParameteri(QF, RF.TEXTURE_MIN_FILTER, XF.min), RF.texParameteri(QF, RF.TEXTURE_WRAP_S, RF.CLAMP_TO_EDGE), RF.texParameteri(QF, RF.TEXTURE_WRAP_T, RF.CLAMP_TO_EDGE), ZF && this.Ys > 1 && (0 === iF ? (RF.texParameteri(QF, RF.TEXTURE_COMPARE_FUNC, 515), RF.texParameteri(QF, RF.TEXTURE_COMPARE_MODE, RF.NONE)) : (RF.texParameteri(QF, RF.TEXTURE_COMPARE_FUNC, iF), RF.texParameteri(QF, RF.TEXTURE_COMPARE_MODE, RF.COMPARE_REF_TO_TEXTURE))), (pF || vF) && this._gl.generateMipmap(QF), this._bindTextureDirectly(QF, null), DF._useSRGBBuffer = CF, DF.baseWidth = hF, DF.baseHeight = bF, DF.width = hF, DF.height = bF, DF.depth = YF || OF, DF.isReady = !0, DF.samples = qF, DF.generateMipMaps = pF, DF.samplingMode = KF, DF.type = WF, DF.format = zF, DF.label = HF, DF.comparisonFunction = iF, this._internalTexturesCache.push(DF), gF) {
          let FF;
          if (FF = (0, JF.f)(DF.format) ? this._setupFramebufferDepthAttachments((0, JF.c)(DF.format), 19 !== DF.format, DF.width, DF.height, qF, DF.format, !0) : this._createRenderBuffer(DF.width, DF.height, qF, -1, this._getRGBABufferInternalSizedFormat(DF.type, DF.format, DF._useSRGBBuffer), -1), !FF) throw new Error("Unable to create render buffer");
          DF._autoMSAAManagement = !0;
          let jF = DF._hardwareTexture;
          jF || (jF = DF._hardwareTexture = this._createHardwareTexture()), jF.addMSAARenderBuffer(FF)
        }
        return DF
      }
      _getUseSRGBBuffer(FF, jF) {
        return FF && this._caps.supportSRGBBuffers && (this.Ys > 1 || jF)
      }
      createTexture(FF, jF, pF, HF) {
        var oF = this;
        let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          tF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          KF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          zF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          CF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          qF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          gF = arguments.length > 11 ? arguments[11] : void 0,
          iF = arguments.length > 12 ? arguments[12] : void 0,
          lF = arguments.length > 13 ? arguments[13] : void 0,
          ZF = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(FF, jF, pF, HF, vF, WF, tF, (function() {
          for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
          return oF._prepareWebGLTexture(...jF, CF)
        }), ((FF, jF, pF, oF, vF, WF) => {
          const tF = this._gl,
            KF = pF.width === FF && pF.height === jF;
          vF._creationFlags = lF ?? 0;
          const zF = this._getTexImageParametersForCreateTexture(vF.format, vF._useSRGBBuffer);
          if (KF) return tF.texImage2D(tF.TEXTURE_2D, 0, zF.internalFormat, zF.format, zF.type, pF), !1;
          const CF = this._caps.maxTextureSize;
          if (pF.width > CF || pF.height > CF || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = FF, this._workingCanvas.height = jF, this._workingContext.drawImage(pF, 0, 0, pF.width, pF.height, 0, 0, FF, jF), tF.texImage2D(tF.TEXTURE_2D, 0, zF.internalFormat, zF.format, zF.type, this._workingCanvas), vF.width = FF, vF.height = jF, !1);
          {
            const FF = new sF.d(this, 2);
            this._bindTextureDirectly(tF.TEXTURE_2D, FF, !0), tF.texImage2D(tF.TEXTURE_2D, 0, zF.internalFormat, zF.format, zF.type, pF), this._rescaleTexture(FF, vF, HF, zF.format, (() => {
              this._releaseTexture(FF), this._bindTextureDirectly(tF.TEXTURE_2D, vF, !0), WF()
            }))
          }
          return !0
        }), KF, zF, CF, qF, gF, iF, ZF)
      }
      _getTexImageParametersForCreateTexture(FF, jF) {
        let pF, HF;
        return 1 === this.Ys ? (pF = this._getInternalFormat(FF, jF), HF = pF) : (pF = this._getInternalFormat(FF, !1), HF = this._getRGBABufferInternalSizedFormat(0, FF, jF)), {
          internalFormat: HF,
          format: pF,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(FF, jF, pF, HF, oF) {}
      _unpackFlipY(FF) {
        this._unpackFlipYCached !== FF && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, FF ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = FF))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(FF) {
        return FF.isCube ? this._gl.TEXTURE_CUBE_MAP : FF.is3D ? this._gl.TEXTURE_3D : FF.is2DArray || FF.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const HF = this._getTextureTarget(jF),
          oF = this._getSamplingParameters(FF, jF.useMipMaps || pF);
        this._setTextureParameterInteger(HF, this._gl.TEXTURE_MAG_FILTER, oF.mag, jF), this._setTextureParameterInteger(HF, this._gl.TEXTURE_MIN_FILTER, oF.min), pF && oF.hasMipMaps && (jF.generateMipMaps = !0, this._gl.generateMipmap(HF)), this._bindTextureDirectly(HF, null), jF.samplingMode = FF
      }
      updateTextureDimensions(FF, jF, pF) {}
      updateTextureWrappingMode(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const oF = this._getTextureTarget(FF);
        null !== jF && (this._setTextureParameterInteger(oF, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(jF), FF), FF._cachedWrapU = jF), null !== pF && (this._setTextureParameterInteger(oF, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(pF), FF), FF._cachedWrapV = pF), (FF.is2DArray || FF.is3D) && null !== HF && (this._setTextureParameterInteger(oF, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(HF), FF), FF._cachedWrapR = HF), this._bindTextureDirectly(oF, null)
      }
      _uploadCompressedDataToTextureDirectly(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const tF = this._gl;
        let KF = tF.TEXTURE_2D;
        if (FF.isCube && (KF = tF.TEXTURE_CUBE_MAP_POSITIVE_X + vF), FF._useSRGBBuffer) switch (jF) {
          case 37492:
          case 36196:
            this._caps.etc2 ? jF = tF.COMPRESSED_SRGB8_ETC2 : FF._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? jF = tF.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : FF._useSRGBBuffer = !1;
            break;
          case 36492:
            jF = tF.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            jF = tF.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            jF = tF.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            jF = tF.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            jF = tF.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            jF = tF.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            jF = tF.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            jF = tF.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            jF = tF.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            jF = tF.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            jF = tF.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            jF = tF.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            jF = tF.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            jF = tF.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            jF = tF.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? jF = tF.COMPRESSED_SRGB_S3TC_DXT1_EXT : FF._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? jF = tF.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : FF._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? jF = tF.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : FF._useSRGBBuffer = !1;
            break;
          default:
            FF._useSRGBBuffer = !1
        }
        if (FF.generateMipMaps) {
          const vF = FF._hardwareTexture;
          vF.memoryAllocated || (tF.texStorage2D(FF.isCube ? tF.TEXTURE_CUBE_MAP : tF.TEXTURE_2D, Math.floor(Math.log2(Math.max(pF, HF))) + 1, jF, FF.width, FF.height), vF.memoryAllocated = !0), this._gl.compressedTexSubImage2D(KF, WF, 0, 0, pF, HF, jF, oF)
        } else this._gl.compressedTexImage2D(KF, WF, jF, pF, HF, 0, oF)
      }
      _uploadDataToTextureDirectly(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          oF = arguments.length > 4 ? arguments[4] : void 0,
          vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const WF = this._gl,
          tF = this._getWebGLTextureType(FF.type),
          KF = this._getInternalFormat(FF.format),
          zF = void 0 === oF ? this._getRGBABufferInternalSizedFormat(FF.type, FF.format, FF._useSRGBBuffer) : this._getInternalFormat(oF, FF._useSRGBBuffer);
        this._unpackFlipY(FF.invertY);
        let CF = WF.TEXTURE_2D;
        FF.isCube && (CF = WF.TEXTURE_CUBE_MAP_POSITIVE_X + pF);
        const qF = Math.round(Math.log(FF.width) * Math.LOG2E),
          gF = Math.round(Math.log(FF.height) * Math.LOG2E),
          iF = vF ? FF.width : Math.pow(2, Math.max(qF - HF, 0)),
          lF = vF ? FF.height : Math.pow(2, Math.max(gF - HF, 0));
        WF.texImage2D(CF, HF, zF, iF, lF, 0, KF, tF, jF)
      }
      updateTextureData(FF, jF, pF, HF, oF, vF) {
        let WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const zF = this._gl,
          CF = this._getWebGLTextureType(FF.type),
          qF = this._getInternalFormat(FF.format);
        this._unpackFlipY(FF.invertY);
        let gF = zF.TEXTURE_2D,
          iF = zF.TEXTURE_2D;
        FF.isCube && (iF = zF.TEXTURE_CUBE_MAP_POSITIVE_X + WF, gF = zF.TEXTURE_CUBE_MAP), this._bindTextureDirectly(gF, FF, !0), zF.texSubImage2D(iF, tF, pF, HF, oF, vF, qF, CF, jF), KF && this._gl.generateMipmap(iF), this._bindTextureDirectly(gF, null)
      }
      _uploadArrayBufferViewToTexture(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const oF = this._gl,
          vF = FF.isCube ? oF.TEXTURE_CUBE_MAP : oF.TEXTURE_2D;
        this._bindTextureDirectly(vF, FF, !0), this._uploadDataToTextureDirectly(FF, jF, pF, HF), this._bindTextureDirectly(vF, null, !0)
      }
      _prepareWebGLTextureContinuation(FF, jF, pF, HF, oF) {
        const vF = this._gl;
        if (!vF) return;
        const WF = this._getSamplingParameters(oF, !pF);
        vF.texParameteri(vF.TEXTURE_2D, vF.TEXTURE_MAG_FILTER, WF.mag), vF.texParameteri(vF.TEXTURE_2D, vF.TEXTURE_MIN_FILTER, WF.min), pF || HF || vF.generateMipmap(vF.TEXTURE_2D), this._bindTextureDirectly(vF.TEXTURE_2D, null), jF && jF.removePendingData(FF), FF.onLoadedObservable.notifyObservers(FF), FF.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
        const CF = this.getCaps().maxTextureSize,
          qF = Math.min(CF, this.needPOTTextures ? (0, iF.f)(HF.width, CF) : HF.width),
          gF = Math.min(CF, this.needPOTTextures ? (0, iF.f)(HF.height, CF) : HF.height),
          lF = this._gl;
        lF && (FF._hardwareTexture ? (this._bindTextureDirectly(lF.TEXTURE_2D, FF, !0), this._unpackFlipY(void 0 === oF || !!oF), FF.baseWidth = HF.width, FF.baseHeight = HF.height, FF.width = qF, FF.height = gF, FF.isReady = !0, FF.type = -1 !== FF.type ? FF.type : 0, FF.format = -1 !== FF.format ? FF.format : zF ?? (".jpg" !== jF || FF._useSRGBBuffer ? 5 : 4), tF(qF, gF, HF, jF, FF, (() => {
          this._prepareWebGLTextureContinuation(FF, pF, vF, WF, KF)
        })) || this._prepareWebGLTextureContinuation(FF, pF, vF, WF, KF)) : pF && pF.removePendingData(FF))
      }
      _getInternalFormatFromDepthTextureFormat(FF, jF, pF) {
        const HF = this._gl;
        if (!jF) return HF.STENCIL_INDEX8;
        let oF = pF ? HF.DEPTH_STENCIL : HF.DEPTH_COMPONENT;
        return this.Ys > 1 ? 15 === FF ? oF = HF.DEPTH_COMPONENT16 : 16 === FF ? oF = HF.DEPTH_COMPONENT24 : 17 === FF || 13 === FF ? oF = pF ? HF.DEPTH24_STENCIL8 : HF.DEPTH_COMPONENT24 : 14 === FF ? oF = HF.DEPTH_COMPONENT32F : 18 === FF && (oF = pF ? HF.DEPTH32F_STENCIL8 : HF.DEPTH_COMPONENT32F) : oF = HF.DEPTH_COMPONENT16, oF
      }
      _getWebGLTextureTypeFromDepthTextureFormat(FF) {
        const jF = this._gl;
        let pF = jF.UNSIGNED_INT;
        return 15 === FF ? pF = jF.UNSIGNED_SHORT : 17 === FF || 13 === FF ? pF = jF.UNSIGNED_INT_24_8 : 14 === FF ? pF = jF.FLOAT : 18 === FF ? pF = jF.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === FF && (pF = jF.UNSIGNED_BYTE), pF
      }
      _setupFramebufferDepthAttachments(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          vF = arguments.length > 5 ? arguments[5] : void 0,
          WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const tF = this._gl;
        vF = vF ?? (FF ? 13 : 14);
        const KF = this._getInternalFormatFromDepthTextureFormat(vF, jF, FF);
        return FF && jF ? this._createRenderBuffer(pF, HF, oF, tF.DEPTH_STENCIL, KF, WF ? -1 : tF.DEPTH_STENCIL_ATTACHMENT) : jF ? this._createRenderBuffer(pF, HF, oF, KF, KF, WF ? -1 : tF.DEPTH_ATTACHMENT) : FF ? this._createRenderBuffer(pF, HF, oF, KF, KF, WF ? -1 : tF.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(FF, jF, pF, HF, oF, vF) {
        let WF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const tF = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(tF, FF, jF, pF, HF, oF, vF, WF)
      }
      _updateRenderBuffer(FF, jF, pF, HF, oF, vF, WF) {
        let tF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const KF = this._gl;
        return KF.bindRenderbuffer(KF.RENDERBUFFER, FF), HF > 1 && KF.renderbufferStorageMultisample ? KF.renderbufferStorageMultisample(KF.RENDERBUFFER, HF, vF, jF, pF) : KF.renderbufferStorage(KF.RENDERBUFFER, oF, jF, pF), -1 !== WF && KF.framebufferRenderbuffer(KF.FRAMEBUFFER, WF, KF.RENDERBUFFER, FF), tF && KF.bindRenderbuffer(KF.RENDERBUFFER, null), FF
      }
      _releaseTexture(FF) {
        this._deleteTexture(FF._hardwareTexture), this.unbindAllTextures();
        const jF = this._internalTexturesCache.indexOf(FF); - 1 !== jF && this._internalTexturesCache.splice(jF, 1), FF._lodTextureHigh && FF._lodTextureHigh.dispose(), FF._lodTextureMid && FF._lodTextureMid.dispose(), FF._lodTextureLow && FF._lodTextureLow.dispose(), FF._irradianceTexture && FF._irradianceTexture.dispose()
      }
      _deleteTexture(FF) {
        FF?.release()
      }
      _setProgram(FF) {
        this._currentProgram !== FF && ((0, oF.p)(FF, this._gl), this._currentProgram = FF)
      }
      bindSamplers(FF) {
        const jF = FF.getPipelineContext();
        this._setProgram(jF.program);
        const pF = FF.getSamplers();
        for (let HF = 0; HF < pF.length; HF++) {
          const jF = FF.getUniform(pF[HF]);
          jF && (this._boundUniforms[HF] = jF)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          oF = !1;
        const vF = jF && jF._associatedChannel > -1;
        pF && vF && (this._activeChannel = jF._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== jF || HF) {
          if (this._activateCurrentTexture(), jF && jF.isMultiview) throw tF.e.Error(["_bindTextureDirectly called with a multiview texture!", FF, jF]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(FF, jF?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = jF, jF && (jF._associatedChannel = this._activeChannel)
        } else pF && (oF = !0, this._activateCurrentTexture());
        return vF && !pF && this._bindSamplerUniformToChannel(jF._associatedChannel, this._activeChannel), oF
      }
      _bindTexture(FF, jF, pF) {
        if (void 0 === FF) return;
        jF && (jF._associatedChannel = FF), this._activeChannel = FF;
        const HF = jF ? this._getTextureTarget(jF) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(HF, jF)
      }
      unbindAllTextures() {
        for (let FF = 0; FF < this._maxSimultaneousTextures; FF++) this._activeChannel = FF, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Ys > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(FF, jF, pF, HF) {
        void 0 !== FF && (jF && (this._boundUniforms[FF] = jF), this._setTexture(FF, pF))
      }
      _bindSamplerUniformToChannel(FF, jF) {
        const pF = this._boundUniforms[FF];
        pF && pF._currentState !== jF && (this._gl.uniform1i(pF, jF), pF._currentState = jF)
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
      _setTexture(FF, jF) {
        let pF, HF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!jF) return null != this._boundTexturesCache[FF] && (this._activeChannel = FF, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Ys > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (jF.video) {
          this._activeChannel = FF;
          const pF = jF.getInternalTexture();
          pF && (pF._associatedChannel = FF), jF.update()
        } else if (4 === jF.delayLoadState) return jF.delayLoad(), !1;
        pF = oF ? jF.depthStencilTexture : jF.isReady() ? jF.getInternalTexture() : jF.isCube ? this.emptyCubeTexture : jF.is3D ? this.emptyTexture3D : jF.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !HF && pF && (pF._associatedChannel = FF);
        let vF = !0;
        this._boundTexturesCache[FF] === pF && (HF || this._bindSamplerUniformToChannel(pF._associatedChannel, FF), vF = !1), this._activeChannel = FF;
        const WF = this._getTextureTarget(pF);
        if (vF && this._bindTextureDirectly(WF, pF, HF), pF && !pF.isMultiview) {
          if (pF.isCube && pF._cachedCoordinatesMode !== jF.coordinatesMode) {
            pF._cachedCoordinatesMode = jF.coordinatesMode;
            const FF = 3 !== jF.coordinatesMode && 5 !== jF.coordinatesMode ? 1 : 0;
            jF.wrapU = FF, jF.wrapV = FF
          }
          pF._cachedWrapU !== jF.wrapU && (pF._cachedWrapU = jF.wrapU, this._setTextureParameterInteger(WF, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(jF.wrapU), pF)), pF._cachedWrapV !== jF.wrapV && (pF._cachedWrapV = jF.wrapV, this._setTextureParameterInteger(WF, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(jF.wrapV), pF)), pF.is3D && pF._cachedWrapR !== jF.wrapR && (pF._cachedWrapR = jF.wrapR, this._setTextureParameterInteger(WF, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(jF.wrapR), pF)), this._setAnisotropicLevel(WF, pF, jF.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(FF, jF, pF, HF) {
        if (void 0 !== FF && jF) {
          this._textureUnits && this._textureUnits.length === pF.length || (this._textureUnits = new Int32Array(pF.length));
          for (let jF = 0; jF < pF.length; jF++) {
            const HF = pF[jF].getInternalTexture();
            HF ? (this._textureUnits[jF] = FF + jF, HF._associatedChannel = FF + jF) : this._textureUnits[jF] = -1
          }
          this._gl.uniform1iv(jF, this._textureUnits);
          for (let FF = 0; FF < pF.length; FF++) this._setTexture(this._textureUnits[FF], pF[FF], !0)
        }
      }
      _setAnisotropicLevel(FF, jF, pF) {
        const HF = this._caps.textureAnisotropicFilterExtension;
        11 !== jF.samplingMode && 3 !== jF.samplingMode && 2 !== jF.samplingMode && (pF = 1), HF && jF._cachedAnisotropicFilteringLevel !== pF && (this._setTextureParameterFloat(FF, HF.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(pF, this._caps.maxAnisotropy), jF), jF._cachedAnisotropicFilteringLevel = pF)
      }
      _setTextureParameterFloat(FF, jF, pF, HF) {
        this._bindTextureDirectly(FF, HF, !0, !0), this._gl.texParameterf(FF, jF, pF)
      }
      _setTextureParameterInteger(FF, jF, pF, HF) {
        HF && this._bindTextureDirectly(FF, HF, !0, !0), this._gl.texParameteri(FF, jF, pF)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let FF = 0; FF < this._caps.maxVertexAttribs; FF++) this.disableAttributeByIndex(FF)
        } else
          for (let FF = 0, jF = this._vertexAttribArraysEnabled.length; FF < jF; FF++) FF >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[FF] || this.disableAttributeByIndex(FF)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, KF.l)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, oF.w)(this._gl)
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
        const jF = this._gl;
        for (; jF.getError() !== jF.NO_ERROR;);
        let pF = !0;
        const HF = jF.createTexture();
        jF.bindTexture(jF.TEXTURE_2D, HF), jF.texImage2D(jF.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(FF), 1, 1, 0, jF.RGBA, this._getWebGLTextureType(FF), null), jF.texParameteri(jF.TEXTURE_2D, jF.TEXTURE_MIN_FILTER, jF.NEAREST), jF.texParameteri(jF.TEXTURE_2D, jF.TEXTURE_MAG_FILTER, jF.NEAREST);
        const oF = jF.createFramebuffer();
        jF.bindFramebuffer(jF.FRAMEBUFFER, oF), jF.framebufferTexture2D(jF.FRAMEBUFFER, jF.COLOR_ATTACHMENT0, jF.TEXTURE_2D, HF, 0);
        const vF = jF.checkFramebufferStatus(jF.FRAMEBUFFER);
        if (pF = pF && vF === jF.FRAMEBUFFER_COMPLETE, pF = pF && jF.getError() === jF.NO_ERROR, pF && (jF.clear(jF.COLOR_BUFFER_BIT), pF = pF && jF.getError() === jF.NO_ERROR), pF) {
          jF.bindFramebuffer(jF.FRAMEBUFFER, null);
          const FF = jF.RGBA,
            HF = jF.UNSIGNED_BYTE,
            oF = new Uint8Array(4);
          jF.readPixels(0, 0, 1, 1, FF, HF, oF), pF = pF && jF.getError() === jF.NO_ERROR
        }
        for (jF.deleteTexture(HF), jF.deleteFramebuffer(oF), jF.bindFramebuffer(jF.FRAMEBUFFER, null); !pF && jF.getError() !== jF.NO_ERROR;);
        return pF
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
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = jF ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (FF) {
          case 0:
            pF = this._gl.ALPHA;
            break;
          case 1:
            pF = this._gl.LUMINANCE;
            break;
          case 2:
            pF = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            pF = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            pF = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            pF = jF ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            pF = jF ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (FF) {
          case 8:
            pF = this._gl.RED_INTEGER;
            break;
          case 9:
            pF = this._gl.RG_INTEGER;
            break;
          case 10:
            pF = this._gl.RGB_INTEGER;
            break;
          case 11:
            pF = this._gl.RGBA_INTEGER
        }
        return pF
      }
      _getRGBABufferInternalSizedFormat(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== jF) switch (jF) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return pF ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (FF) {
          case 3:
            switch (jF) {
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
            switch (jF) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return pF ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return pF ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (jF) {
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
            switch (jF) {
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
            switch (jF) {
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
            switch (jF) {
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
            switch (jF) {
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
            switch (jF) {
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
            switch (jF) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return pF ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(FF, jF, pF, HF) {
        let oF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const KF = oF ? 4 : 3,
          zF = oF ? this._gl.RGBA : this._gl.RGB,
          CF = pF * HF * KF;
        if (WF) {
          if (WF.length < CF) return tF.e.Error(`Data buffer is too small to store the read pixels (${WF.length} should be more than ${CF})`), Promise.resolve(WF)
        } else WF = new Uint8Array(CF);
        return vF && this.flushFramebuffer(), this._gl.readPixels(FF, jF, pF, HF, zF, this._gl.UNSIGNED_BYTE, WF), Promise.resolve(WF)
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
          const FF = vF.b._CreateCanvas(1, 1),
            jF = FF.getContext("webgl") || FF.getContext("experimental-webgl");
          this._IsSupported = null != jF && !!globalThis.WebGLRenderingContext
        } catch (FF) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const FF = vF.b._CreateCanvas(1, 1),
            jF = FF.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || FF.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !jF
        } catch (FF) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    hF._TempClearColorUint32 = new Uint32Array(4), hF._TempClearColorInt32 = new Int32Array(4), hF._TempClearColorFloat32 = new Float32Array(4), hF.ExceptionList = [{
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
    }], hF._ConcatenateShader = ZF.h, hF._IsSupported = null, hF._HasMajorPerformanceCaveat = null
  },
  42983: (FF, jF, pF) => {
    var HF;
    pF.d(jF, {
        e: () => oF
      }),
      function(FF) {
        FF[FF.PointerMove = 0] = "PointerMove", FF[FF.PointerDown = 1] = "PointerDown", FF[FF.PointerUp = 2] = "PointerUp"
      }(HF || (HF = {}));
    class oF {}
    oF.DOM_DELTA_PIXEL = 0, oF.DOM_DELTA_LINE = 1, oF.DOM_DELTA_PAGE = 2
  },
  42978: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF,
      e: () => vF,
      g: () => oF
    });
    class HF {}
    HF.KEYDOWN = 1, HF.KEYUP = 2;
    class oF {
      constructor(FF, jF) {
        this.type = FF, this.event = jF
      }
    }
    class vF extends oF {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(FF) {
        this.skipOnKeyboardObservable = FF
      }
      constructor(FF, jF) {
        super(FF, jF), this.type = FF, this.event = jF, this.skipOnKeyboardObservable = !1
      }
    }
  },
  42975: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF,
      d: () => WF,
      f: () => tF
    });
    var HF = pF(39410);
    class oF {}
    oF.POINTERDOWN = 1, oF.POINTERUP = 2, oF.POINTERMOVE = 4, oF.POINTERWHEEL = 8, oF.POINTERPICK = 16, oF.POINTERTAP = 32, oF.POINTERDOUBLETAP = 64;
    class vF {
      constructor(FF, jF) {
        this.type = FF, this.event = jF
      }
    }
    class WF extends vF {
      constructor(FF, jF, pF, oF) {
        super(FF, jF), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new HF.o(pF, oF)
      }
    }
    class tF extends vF {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(FF, jF), this._pickInfo = pF, this._inputManager = HF
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  42995: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    class HF {
      static CompareLightsPriority(FF, jF) {
        return FF.shadowEnabled !== jF.shadowEnabled ? (jF.shadowEnabled ? 1 : 0) - (FF.shadowEnabled ? 1 : 0) : jF.renderPriority - FF.renderPriority
      }
    }
    HF.FALLOFF_DEFAULT = 0, HF.FALLOFF_PHYSICAL = 1, HF.FALLOFF_GLTF = 2, HF.FALLOFF_STANDARD = 3, HF.LIGHTMAP_DEFAULT = 0, HF.LIGHTMAP_SPECULAR = 1, HF.LIGHTMAP_SHADOWSONLY = 2, HF.INTENSITYMODE_AUTOMATIC = 0, HF.INTENSITYMODE_LUMINOUSPOWER = 1, HF.INTENSITYMODE_LUMINOUSINTENSITY = 2, HF.INTENSITYMODE_ILLUMINANCE = 3, HF.INTENSITYMODE_LUMINANCE = 4, HF.LIGHTTYPEID_POINTLIGHT = 0, HF.LIGHTTYPEID_DIRECTIONALLIGHT = 1, HF.LIGHTTYPEID_SPOTLIGHT = 2, HF.LIGHTTYPEID_HEMISPHERICLIGHT = 3, HF.LIGHTTYPEID_RECT_AREALIGHT = 4, HF.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  42641: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF
    });
    var HF, oF = pF(39429),
      vF = pF(42648);
    ! function(FF) {
      FF[FF.Unknown = 0] = "Unknown", FF[FF.Url = 1] = "Url", FF[FF.Temp = 2] = "Temp", FF[FF.Raw = 3] = "Raw", FF[FF.Dynamic = 4] = "Dynamic", FF[FF.RenderTarget = 5] = "RenderTarget", FF[FF.MultiRenderTarget = 6] = "MultiRenderTarget", FF[FF.Cube = 7] = "Cube", FF[FF.CubeRaw = 8] = "CubeRaw", FF[FF.CubePrefiltered = 9] = "CubePrefiltered", FF[FF.Raw3D = 10] = "Raw3D", FF[FF.Raw2DArray = 11] = "Raw2DArray", FF[FF.DepthStencil = 12] = "DepthStencil", FF[FF.CubeRawRGBD = 13] = "CubeRawRGBD", FF[FF.Depth = 14] = "Depth", FF[FF.External = 15] = "External"
    }(HF || (HF = {}));
    class WF extends vF.d {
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
      Gl() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new oF.d, this.onErrorObservable = new oF.d, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = FF, this._source = jF, this._uniqueId = WF._Counter++, pF || (this._hardwareTexture = FF._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, FF, jF, pF), this.width = FF, this.height = jF, this.depth = pF, this.baseWidth = FF, this.baseHeight = jF, this.baseDepth = pF, this._size = FF * jF * pF
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const FF = this.onRebuildCallback(this),
            jF = jF => {
              jF._swapAndDie(this, !1), this.isReady = FF.isReady
            };
          return void(FF.isAsync ? FF.proxy.then(jF) : jF(FF.proxy))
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
                const jF = this._bufferViewArray[FF];
                jF && this._engine.updateRawTexture(this, jF, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, FF)
              }
            this.isReady = !0;
            break;
          case 10:
            FF = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), FF._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (FF = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), FF._swapAndDie(this, !1), this._bufferViewArray)
              for (let FF = 0; FF < this._bufferViewArray.length; FF++) {
                const jF = this._bufferViewArray[FF];
                jF && this._engine.updateRawTexture2DArray(this, jF, this.format, this.invertY, this._compression, this.type, FF)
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
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(FF._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), FF._hardwareTexture = this._hardwareTexture, FF._setUniqueId(WF._Counter++), jF && (FF._isRGBD = this._isRGBD), this._lodTextureHigh && (FF._lodTextureHigh && FF._lodTextureHigh.dispose(), FF._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (FF._lodTextureMid && FF._lodTextureMid.dispose(), FF._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (FF._lodTextureLow && FF._lodTextureLow.dispose(), FF._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (FF._irradianceTexture && FF._irradianceTexture.dispose(), FF._irradianceTexture = this._irradianceTexture);
        const pF = this._engine.getLoadedTexturesCache();
        let HF = pF.indexOf(this); - 1 !== HF && pF.splice(HF, 1), HF = pF.indexOf(FF), -1 === HF && pF.push(FF)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    WF._Counter = 0
  },
  42757: (FF, jF, pF) => {
    function HF(FF) {
      return 13 === FF || 14 === FF || 15 === FF || 16 === FF || 17 === FF || 18 === FF || 19 === FF
    }

    function oF(FF) {
      return 8 === FF || 9 === FF || 10 === FF || 11 === FF
    }

    function vF(FF) {
      return 0 === FF || 5 === FF || 7 === FF || 11 === FF
    }

    function WF(FF) {
      return 13 === FF || 17 === FF || 18 === FF || 19 === FF
    }
    pF.d(jF, {
      c: () => WF,
      f: () => HF,
      g: () => oF,
      h: () => vF
    })
  },
  42648: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    class HF {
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
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = FF, this._cachedWrapV = jF, this._cachedWrapR = pF, this._cachedAnisotropicFilteringLevel = HF, this.samplingMode = oF, this._comparisonFunction = vF, this
      }
      compareSampler(FF) {
        return this._cachedWrapU === FF._cachedWrapU && this._cachedWrapV === FF._cachedWrapV && this._cachedWrapR === FF._cachedWrapR && this._cachedAnisotropicFilteringLevel === FF._cachedAnisotropicFilteringLevel && this.samplingMode === FF.samplingMode && this._comparisonFunction === FF._comparisonFunction && this._useMipMaps === FF._useMipMaps
      }
    }
  },
  42925: (FF, jF, pF) => {
    function HF(FF) {
      FF.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    pF.d(jF, {
      c: () => HF
    })
  },
  42727: (FF, jF, pF) => {
    function HF(FF) {
      return void 0 === FF.getPipelineContext
    }
    pF.d(jF, {
      c: () => HF
    })
  },
  43106: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF
    });
    var HF = pF(42701);
    class oF {
      static GetEffect(FF) {
        return void 0 === FF.getPipelineContext ? FF.effect : FF
      }
      constructor(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = FF.createDrawContext(), jF && (this.materialContext = FF.createMaterialContext())
      }
      setEffect(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        pF || this.effect === FF || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = FF, void 0 !== jF && (this.defines = jF), pF && this.drawContext?.reset()
      }
      dispose() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const jF = this.effect;
          FF ? jF.dispose() : HF.e.SetImmediate((() => {
            jF.Gl().onEndFrameObservable.addOnce((() => {
              jF.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  42675: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => qF,
      e: () => iF,
      i: () => zF,
      m: () => CF
    });
    var HF = pF(42680),
      oF = pF(42682),
      vF = pF(42669),
      WF = pF(41093),
      tF = pF(42699),
      KF = pF(42691);

    function zF(FF, jF) {
      return (0, oF.y)(jF).cachedPipelines[FF]
    }

    function CF(FF) {
      const jF = FF._name,
        pF = FF.context;
      if (jF && pF) {
        const FF = (0, oF.y)(pF),
          HF = FF.cachedPipelines[jF];
        HF?.dispose(), delete FF.cachedPipelines[jF]
      }
    }

    function qF(FF, jF, pF, oF, vF, WF, KF) {
      let zF, CF;
      const qF = (0, HF.l)() ? WF?.getHostDocument() : null;
      zF = "string" === typeof jF ? jF : "string" === typeof jF.vertexSource ? "source:" + jF.vertexSource : "string" === typeof jF.vertexElement ? qF?.getElementById(jF.vertexElement) || jF.vertexElement : jF.vertex || jF, CF = "string" === typeof jF ? jF : "string" === typeof jF.fragmentSource ? "source:" + jF.fragmentSource : "string" === typeof jF.fragmentElement ? qF?.getElementById(jF.fragmentElement) || jF.fragmentElement : jF.fragment || jF;
      const iF = [void 0, void 0],
        lF = () => {
          if (iF[0] && iF[1]) {
            const [HF, zF] = iF;
            (0, tF.g)(FF), (0, tF.k)(HF, FF, ((HF, CF) => {
              KF && (KF._vertexSourceCodeBeforeMigration = CF), pF && (HF = pF("vertex", HF)), FF.isFragment = !0, (0, tF.k)(zF, FF, ((WF, zF) => {
                KF && (KF._fragmentSourceCodeBeforeMigration = zF), pF && (WF = pF("fragment", WF));
                const CF = (0, tF.c)(HF, WF, FF);
                FF = null;
                const qF = function(FF, jF, pF, HF) {
                  if (pF) {
                    return {
                      vertexSourceCode: (1 === HF ? "//" : "") + "#define SHADER_NAME vertex:" + (pF.vertexElement || pF.vertex || pF.spectorName || pF) + "\n" + FF,
                      fragmentSourceCode: (1 === HF ? "//" : "") + "#define SHADER_NAME fragment:" + (pF.fragmentElement || pF.fragment || pF.spectorName || pF) + "\n" + jF
                    }
                  }
                  return {
                    vertexSourceCode: FF,
                    fragmentSourceCode: jF
                  }
                }(CF.vertexCode, CF.fragmentCode, jF, vF);
                oF?.(qF.vertexSourceCode, qF.fragmentSourceCode)
              }), WF)
            }), WF)
          }
        };
      gF(zF, "Vertex", "", (FF => {
        KF && (KF._rawVertexSourceCode = FF), iF[0] = FF, lF()
      }), vF), gF(CF, "Fragment", "Pixel", (FF => {
        KF && (KF._rawFragmentSourceCode = FF), iF[1] = FF, lF()
      }), vF)
    }

    function gF(FF, jF, pF, oF, WF, tF) {
      if ("undefined" !== typeof HTMLElement && FF instanceof HTMLElement) {
        return void oF((0, HF.d)(FF))
      }
      if ("source:" === FF.substring(0, 7)) return void oF(FF.substring(7));
      if ("base64:" === FF.substring(0, 7)) {
        return void oF(window.atob(FF.substring(7)))
      }
      const zF = vF.c.GetShadersStore(WF);
      if (zF[FF + jF + "Shader"]) return void oF(zF[FF + jF + "Shader"]);
      if (pF && zF[FF + pF + "Shader"]) return void oF(zF[FF + pF + "Shader"]);
      let CF;
      if (CF = "." === FF[0] || "/" === FF[0] || FF.indexOf("http") > -1 ? FF : vF.c.GetShadersRepository(WF) + FF, !(tF = tF || KF.l)) throw new Error("loadFileInjection is not defined");
      tF(CF + "." + jF.toLowerCase() + ".fx", oF)
    }
    const iF = (FF, jF, pF, HF) => {
      try {
        const vF = FF.context ? (0, oF.y)(FF.context) : null;
        vF && (vF.disableParallelShaderCompile = FF.disableParallelCompilation);
        const WF = FF.existingPipelineContext || jF(FF.shaderProcessingContext);
        return WF._name = FF.name, FF.name && vF && (vF.cachedPipelines[FF.name] = WF), pF(WF, FF.vertex, FF.fragment, !!FF.createAsRaw, "", "", FF.rebuildRebind, FF.defines, FF.transformFeedbackVaryings, "", (() => {
          HF(WF, (() => {
            FF.onRenderingStateCompiled?.(WF)
          }))
        })), WF
      } catch (vF) {
        throw WF.e.Error("Error compiling effect"), vF
      }
    }
  },
  42661: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => KF
    });
    var HF = pF(39429),
      oF = pF(41093),
      vF = pF(42669),
      WF = pF(42675),
      tF = pF(42701);
    class KF {
      static get ShadersRepository() {
        return vF.c.ShadersRepository
      }
      static set ShadersRepository(FF) {
        vF.c.ShadersRepository = FF
      }
      get BX() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new HF.d), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(FF, jF, pF) {
        let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          vF = arguments.length > 4 ? arguments[4] : void 0,
          tF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          zF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          CF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          qF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          gF = arguments.length > 9 ? arguments[9] : void 0,
          iF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          lF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          sF = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new HF.d, this.onErrorObservable = new HF.d, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = FF, this._key = iF;
        const ZF = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let yF;
        if (jF.attributes) {
          const FF = jF;
          if (this._engine = pF, this._attributesNames = FF.attributes, this._uniformsNames = FF.uniformsNames.concat(FF.samplers), this._samplerList = FF.samplers.slice(), this.defines = FF.defines, this.onError = FF.onError, this.onCompiled = FF.onCompiled, this._fallbacks = FF.fallbacks, this._indexParameters = FF.indexParameters, this._transformFeedbackVaryings = FF.transformFeedbackVaryings || null, this._multiTarget = !!FF.multiTarget, this._shaderLanguage = FF.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!FF.disableParallelShaderCompilation, FF.uniformBuffersNames) {
            this._uniformBuffersNamesList = FF.uniformBuffersNames.slice();
            for (let jF = 0; jF < FF.uniformBuffersNames.length; jF++) this._uniformBuffersNames[FF.uniformBuffersNames[jF]] = jF
          }
          this._processFinalCode = FF.processFinalCode ?? null, this._processCodeAfterIncludes = FF.processCodeAfterIncludes ?? void 0, sF = FF.extraInitializationsAsync, yF = FF.existingPipelineContext
        } else this._engine = vF, this.defines = null == tF ? "" : tF, this._uniformsNames = pF.concat(oF), this._samplerList = oF ? oF.slice() : [], this._attributesNames = jF, this._uniformBuffersNamesList = [], this._shaderLanguage = lF, this.onError = qF, this.onCompiled = CF, this._indexParameters = gF, this._fallbacks = zF;
        "WEBGL2" === this._engine.shaderPlatformName && (yF = (0, WF.i)(ZF, this._engine._gl) ?? yF), this._attributeLocationByName = {}, this.uniqueId = KF._UniqueIdSeed++, yF ? (this._pipelineContext = yF, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, sF).catch((FF => {
          const jF = FF?.message ?? String(FF),
            pF = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${jF}`);
          FF && "string" === typeof FF.stack && (pF.stack = `${pF.message}\nCaused by: ${FF.stack}`), this._processCompilationErrors(pF)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.BX || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          HF = arguments.length > 3 ? arguments[3] : void 0;
        HF && await HF(), this._processingContext = pF || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const oF = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: FF ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: vF.c.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: vF.c.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          yvF: this._engine.yvF,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, WF.b)(oF, this.name, this._processFinalCode, ((FF, pF) => {
          this._vertexSourceCode = FF, this._fragmentSourceCode = pF, this._prepareEffect(jF)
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
        return !!this._engine.BX || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      Gl() {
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
        this.isReady() ? FF(this) : (this.onCompileObservable.add((jF => {
          FF(jF)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(FF) {
        (0, tF.f)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (jF => {
          this._processCompilationErrors(jF, FF)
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
            yvF: this._engine.yvF,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(FF, jF, pF, HF) {
        this._isReady = !1, this._vertexSourceCodeOverride = FF, this._fragmentSourceCodeOverride = jF, this.onError = (FF, jF) => {
          HF && HF(jF)
        }, this.onCompiled = () => {
          const FF = this.Gl().scenes;
          if (FF)
            for (let jF = 0; jF < FF.length; jF++) FF[jF].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(pF)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(FF) {
        if (this._pipelineContext = FF, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let jF = 0; jF < this._attributesNames.length; jF++) {
            const FF = this._attributesNames[jF];
            this._attributeLocationByName[FF] = this._attributes[jF]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), KF.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jF = this._pipelineContext;
        this._isReady = !1;
        try {
          const pF = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            HF = pF ? null : this.defines,
            oF = pF ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            vF = pF ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            tF = this._engine;
          this._pipelineContext = (0, WF.e)({
            existingPipelineContext: FF ? jF : null,
            vertex: oF,
            fragment: vF,
            context: "WEBGL2" === tF.shaderPlatformName || "WEBGL1" === tF.shaderPlatformName ? tF._gl : void 0,
            rebuildRebind: (FF, jF, pF, HF) => this._rebuildProgram(FF, jF, pF, HF),
            defines: HF,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: pF,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: pF => {
              jF && !FF && this._engine._deletePipelineContext(jF), pF && this._onRenderingStateCompiled(pF)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(jF)
        } catch (pF) {
          this._processCompilationErrors(pF, jF)
        }
      }
      _getShaderCodeAndErrorLine(FF, jF, pF) {
        const HF = pF ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let oF = null;
        if (jF && FF) {
          const vF = jF.match(HF);
          if (vF && 2 === vF.length) {
            const jF = parseInt(vF[1]),
              HF = FF.split("\n", -1);
            HF.length >= jF && (oF = `Offending line [${jF}] in ${pF?"fragment":"vertex"} code: ${HF[jF-1]}`)
          }
        }
        return [FF, oF]
      }
      _processCompilationErrors(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof FF?.stack ? FF.stack : FF?.message ?? String(FF);
        const pF = this._attributesNames,
          HF = this._fallbacks;
        if (oF.e.Error("Unable to compile effect:"), oF.e.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), oF.e.Error(`Attributes: ${pF.join(" ")}`), oF.e.Error("Defines:\n" + this.defines), KF.LogShaderCodeOnCompilationError) {
          let FF, jF = null,
            pF = null;
          this._pipelineContext?._getVertexShaderCode() && ([FF, jF] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), FF && (oF.e.Error("Vertex code:"), oF.e.Error(FF))), this._pipelineContext?._getFragmentShaderCode() && ([FF, pF] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), FF && (oF.e.Error("Fragment code:"), oF.e.Error(FF))), jF && oF.e.Error(jF), pF && oF.e.Error(pF)
        }
        oF.e.Error("Error: " + this._compilationError);
        const vF = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        jF && (this._pipelineContext = jF, this._isReady = !0, vF()), HF ? (this._pipelineContext = null, HF.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, oF.e.Error("Trying next fallback."), this.defines = HF.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, vF(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, jF || vF())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(FF, jF) {
        this._engine._bindTexture(this._samplers[FF], jF, FF)
      }
      setTexture(FF, jF) {
        this._engine.setTexture(this._samplers[FF], this._uniforms[FF], jF, FF)
      }
      setTextureArray(FF, jF) {
        const pF = FF + "Ex";
        if (-1 === this._samplerList.indexOf(pF + "0")) {
          const HF = this._samplerList.indexOf(FF);
          for (let FF = 1; FF < jF.length; FF++) {
            const jF = pF + (FF - 1).toString();
            this._samplerList.splice(HF + FF, 0, jF)
          }
          let oF = 0;
          for (const FF of this._samplerList) this._samplers[FF] = oF, oF += 1
        }
        this._engine.setTextureArray(this._samplers[FF], this._uniforms[FF], jF, FF)
      }
      bindUniformBuffer(FF, jF) {
        const pF = this._uniformBuffersNames[jF];
        void 0 === pF || KF._BaseCache[pF] === FF && this._engine._features.useUBOBindingCache || (KF._BaseCache[pF] = FF, this._engine.bindUniformBufferBase(FF, pF, jF))
      }
      bindUniformBlock(FF, jF) {
        this._engine.bindUniformBlock(this._pipelineContext, FF, jF)
      }
      setInt(FF, jF) {
        return this._pipelineContext.setInt(FF, jF), this
      }
      setInt2(FF, jF, pF) {
        return this._pipelineContext.setInt2(FF, jF, pF), this
      }
      setInt3(FF, jF, pF, HF) {
        return this._pipelineContext.setInt3(FF, jF, pF, HF), this
      }
      setInt4(FF, jF, pF, HF, oF) {
        return this._pipelineContext.setInt4(FF, jF, pF, HF, oF), this
      }
      setIntArray(FF, jF) {
        return this._pipelineContext.setIntArray(FF, jF), this
      }
      setIntArray2(FF, jF) {
        return this._pipelineContext.setIntArray2(FF, jF), this
      }
      setIntArray3(FF, jF) {
        return this._pipelineContext.setIntArray3(FF, jF), this
      }
      setIntArray4(FF, jF) {
        return this._pipelineContext.setIntArray4(FF, jF), this
      }
      setUInt(FF, jF) {
        return this._pipelineContext.setUInt(FF, jF), this
      }
      setUInt2(FF, jF, pF) {
        return this._pipelineContext.setUInt2(FF, jF, pF), this
      }
      setUInt3(FF, jF, pF, HF) {
        return this._pipelineContext.setUInt3(FF, jF, pF, HF), this
      }
      setUInt4(FF, jF, pF, HF, oF) {
        return this._pipelineContext.setUInt4(FF, jF, pF, HF, oF), this
      }
      setUIntArray(FF, jF) {
        return this._pipelineContext.setUIntArray(FF, jF), this
      }
      setUIntArray2(FF, jF) {
        return this._pipelineContext.setUIntArray2(FF, jF), this
      }
      setUIntArray3(FF, jF) {
        return this._pipelineContext.setUIntArray3(FF, jF), this
      }
      setUIntArray4(FF, jF) {
        return this._pipelineContext.setUIntArray4(FF, jF), this
      }
      setFloatArray(FF, jF) {
        return this._pipelineContext.setArray(FF, jF), this
      }
      setFloatArray2(FF, jF) {
        return this._pipelineContext.setArray2(FF, jF), this
      }
      setFloatArray3(FF, jF) {
        return this._pipelineContext.setArray3(FF, jF), this
      }
      setFloatArray4(FF, jF) {
        return this._pipelineContext.setArray4(FF, jF), this
      }
      setArray(FF, jF) {
        return this._pipelineContext.setArray(FF, jF), this
      }
      setArray2(FF, jF) {
        return this._pipelineContext.setArray2(FF, jF), this
      }
      setArray3(FF, jF) {
        return this._pipelineContext.setArray3(FF, jF), this
      }
      setArray4(FF, jF) {
        return this._pipelineContext.setArray4(FF, jF), this
      }
      setMatrices(FF, jF) {
        return this._pipelineContext.setMatrices(FF, jF), this
      }
      setMatrix(FF, jF) {
        return this._pipelineContext.setMatrix(FF, jF), this
      }
      setMatrix3x3(FF, jF) {
        return this._pipelineContext.setMatrix3x3(FF, jF), this
      }
      setMatrix2x2(FF, jF) {
        return this._pipelineContext.setMatrix2x2(FF, jF), this
      }
      setFloat(FF, jF) {
        return this._pipelineContext.setFloat(FF, jF), this
      }
      setBool(FF, jF) {
        return this._pipelineContext.setInt(FF, jF ? 1 : 0), this
      }
      setVector2(FF, jF) {
        return this._pipelineContext.setVector2(FF, jF), this
      }
      setFloat2(FF, jF, pF) {
        return this._pipelineContext.setFloat2(FF, jF, pF), this
      }
      setVector3(FF, jF) {
        return this._pipelineContext.setVector3(FF, jF), this
      }
      setFloat3(FF, jF, pF, HF) {
        return this._pipelineContext.setFloat3(FF, jF, pF, HF), this
      }
      setVector4(FF, jF) {
        return this._pipelineContext.setVector4(FF, jF), this
      }
      setQuaternion(FF, jF) {
        return this._pipelineContext.setQuaternion(FF, jF), this
      }
      setFloat4(FF, jF, pF, HF, oF) {
        return this._pipelineContext.setFloat4(FF, jF, pF, HF, oF), this
      }
      setColor3(FF, jF) {
        return this._pipelineContext.setColor3(FF, jF), this
      }
      setColor4(FF, jF, pF) {
        return this._pipelineContext.setColor4(FF, jF, pF), this
      }
      setDirectColor4(FF, jF) {
        return this._pipelineContext.setDirectColor4(FF, jF), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (KF.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, WF.m)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        jF && (vF.c.GetShadersStore(HF)[`${FF}PixelShader`] = jF), pF && (vF.c.GetShadersStore(HF)[`${FF}VertexShader`] = pF)
      }
      static ResetCache() {
        KF._BaseCache = {}
      }
    }
    KF.LogShaderCodeOnCompilationError = !0, KF.PersistentMode = !1, KF.AutomaticallyClearCodeCache = !1, KF._UniqueIdSeed = 0, KF._BaseCache = {}, KF.ShadersStore = vF.c.ShadersStore, KF.IncludesShadersStore = vF.c.IncludesShadersStore
  },
  42959: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => CF,
      h: () => OF,
      i: () => bF
    });
    var HF = pF(42661),
      oF = pF(39410),
      vF = pF(39437),
      WF = pF(42934);
    const tF = new oF.e,
      KF = new oF.e,
      zF = new oF.e,
      CF = {
        TE: () => {},
        eyeAtCamera: !0
      };

    function qF(FF, jF, pF) {
      const HF = pF.RvF(),
        oF = jF.RvF();
      for (let vF = 0; vF < 16; vF++) HF[vF] = oF[vF];
      return HF[12] -= FF.x, HF[13] -= FF.y, HF[14] -= FF.z, pF.markAsUpdated(), pF
    }

    function gF(FF, jF, pF) {
      return (0, vF.m)(jF, KF), qF(FF, KF, zF), (0, vF.m)(zF, pF), pF
    }

    function iF(FF, jF, pF) {
      if (!CF.eyeAtCamera) return gF(FF, jF, pF);
      const HF = pF.RvF(),
        oF = jF.RvF();
      for (let vF = 0; vF < 16; vF++) HF[vF] = oF[vF];
      return HF[12] = 0, HF[13] = 0, HF[14] = 0, pF.markAsUpdated(), pF
    }

    function lF(FF, jF, pF, HF) {
      return (0, vF.t)(iF(FF, jF, HF), pF, HF), HF
    }

    function sF(FF, jF, pF, HF) {
      return (0, vF.m)(pF, KF), (0, vF.t)(jF, KF, zF), qF(FF, zF, KF), iF(FF, pF, zF), (0, vF.t)(KF, zF, HF), HF
    }

    function ZF(FF, jF, pF, HF, oF, WF) {
      return (0, vF.m)(pF, KF), (0, vF.t)(jF, KF, zF), qF(FF, zF, KF), lF(FF, HF, oF, zF), (0, vF.t)(KF, zF, WF), WF
    }

    function yF(FF, jF) {
      const pF = CF.TE();
      if (!pF || tF === jF) return jF;
      tF.updateFlag = jF.updateFlag;
      const HF = pF.floatingOriginOffset;
      switch (FF) {
        case "world":
          return qF(HF, jF, tF);
        case "view":
          return iF(HF, jF, tF);
        case "worldView":
          return sF(HF, jF, pF.getViewMatrix(), tF);
        case "viewProjection":
          return lF(HF, pF.getViewMatrix(), pF.getProjectionMatrix(), tF);
        case "worldViewProjection":
          return ZF(HF, jF, pF.getTransformMatrix(), pF.getViewMatrix(), pF.getProjectionMatrix(), tF);
        default:
          if (FF.startsWith("u_")) {
            const oF = FF.toLowerCase();
            if (oF.startsWith("u_worldviewprojection")) return ZF(HF, jF, pF.getTransformMatrix(), pF.getViewMatrix(), pF.getProjectionMatrix(), tF);
            if (oF.startsWith("u_viewprojection")) return lF(HF, pF.getViewMatrix(), pF.getProjectionMatrix(), tF);
            if (oF.startsWith("u_worldview")) return sF(HF, jF, pF.getViewMatrix(), tF);
            if (oF.startsWith("u_world")) return qF(HF, jF, tF);
            if (oF.startsWith("u_view")) return iF(HF, jF, tF)
          }
          return jF
      }
    }
    const JF = WF.c,
      RF = HF.e,
      DF = JF.prototype._updateMatrixForUniform,
      hF = HF.e.prototype.setMatrix;

    function bF() {
      HF.e.prototype.setMatrix = hF, RF._setMatrixOverride = void 0, JF.prototype._updateMatrixForUniform = DF, JF.prototype._updateMatrixForUniformOverride = void 0
    }

    function OF() {
      RF.prototype._setMatrixOverride = hF, RF.prototype.setMatrix = function(FF, jF) {
        return this._setMatrixOverride(FF, yF(FF, jF)), this
      }, JF.prototype._updateMatrixForUniformOverride = DF, JF.prototype._updateMatrixForUniform = function(FF, jF) {
        this._updateMatrixForUniformOverride(FF, yF(FF, jF))
      }
    }
  },
  42931: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => oF
    });
    var HF = pF(42925);

    function oF(FF, jF) {
      jF.WHITEBALANCE && FF.push("whiteBalanceMatrix"), jF.EXPOSURE && FF.push("exposureLinear"), jF.CONTRAST && FF.push("contrast"), jF.COLORGRADING && FF.push("colorTransformSettings"), (jF.VIGNETTE || jF.DITHER) && FF.push("vInverseScreenSize"), jF.VIGNETTE && (FF.push("vignetteSettings1"), FF.push("vignetteSettings2")), jF.COLORCURVES && (0, HF.c)(FF), jF.DITHER && FF.push("ditherIntensity")
    }

    function vF(FF, jF) {
      jF.COLORGRADING && FF.push("txColorTransform")
    }
  },
  42922: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => IF,
      g: () => LF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(39429),
      WF = pF(39509),
      tF = pF(39433),
      KF = pF(39410);
    const zF = [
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
      CF = 1e6 / zF[zF.length - 1][0],
      qF = 150;

    function gF(FF, jF) {
      const pF = Number.isNaN(FF) ? CF : Math.max(FF, CF),
        HF = (0, tF.Clamp)(1e6 / pF, zF[0][0], zF[zF.length - 1][0]);
      let oF = 0,
        vF = zF.length - 1;
      for (; vF - oF > 1;) {
        const FF = oF + vF >> 1;
        zF[FF][0] <= HF ? oF = FF : vF = FF
      }
      const WF = oF,
        [gF, iF, lF, sF] = zF[WF],
        [ZF, yF, JF, RF] = zF[WF + 1],
        DF = (HF - gF) / (ZF - gF),
        hF = KF.o.Lerp(new KF.o(iF, lF), new KF.o(yF, JF), DF),
        bF = KF.o.Normalize(new KF.o(1, sF)),
        OF = KF.o.Normalize(new KF.o(1, RF)),
        YF = KF.o.Normalize(KF.o.Lerp(bF, OF, DF)),
        XF = (0, tF.Clamp)(jF, -150, qF);
      hF.ZKF(YF.scale(XF / 3e3));
      const QF = 2 * hF.x - 8 * hF.y + 4,
        mF = 3 * hF.x / QF,
        IF = 2 * hF.y / QF;
      return new KF.q(mF / IF, 1, (1 - mF - IF) / IF)
    }
    const iF = KF.e.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      lF = KF.e.Invert(iF);

    function sF(FF, jF) {
      const pF = jF > 0 ? FF / jF : 10;
      return (0, tF.Clamp)(pF, .1, 10)
    }

    function ZF(FF, jF) {
      const pF = KF.q.TransformNormal(FF, iF),
        HF = KF.q.TransformNormal(jF, iF),
        oF = KF.e.FromArray([sF(HF.x, pF.x), 0, 0, 0, 0, sF(HF.y, pF.y), 0, 0, 0, 0, sF(HF.z, pF.z), 0, 0, 0, 0, 1]);
      return iF.multiply(oF).multiply(lF)
    }
    const yF = new KF.q(.95047, 1, 1.08883),
      JF = KF.e.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(ZF(yF, gF(6500, 0))),
      RF = KF.e.Invert(JF),
      DF = KF.q.TransformNormal(new KF.q(1, 1, 1), JF);
    var hF = pF(42835),
      bF = pF(42925);
    let OF = (() => {
      var FF;
      let jF, pF, vF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF = [],
        yF = [],
        JF = [],
        RF = [],
        DF = [],
        OF = [],
        YF = [],
        XF = [],
        QF = [],
        mF = [],
        IF = [],
        MF = [],
        TF = [],
        LF = [],
        xF = [],
        fF = [],
        aF = [],
        VF = [],
        EF = [],
        dF = [],
        nF = [],
        BF = [],
        AF = [],
        UF = [];
      return FF = class {
        constructor() {
          this._dirty = !0, this._tempColor = new WF.h(0, 0, 0, 0), this._globalCurve = new WF.h(0, 0, 0, 0), this._highlightsCurve = new WF.h(0, 0, 0, 0), this._midtonesCurve = new WF.h(0, 0, 0, 0), this._shadowsCurve = new WF.h(0, 0, 0, 0), this._positiveCurve = new WF.h(0, 0, 0, 0), this._negativeCurve = new WF.h(0, 0, 0, 0), this._globalHue = (0, HF.k)(this, ZF, 30), this._globalDensity = ((0, HF.k)(this, yF), (0, HF.k)(this, JF, 0)), this._globalSaturation = ((0, HF.k)(this, RF), (0, HF.k)(this, DF, 0)), this._globalExposure = ((0, HF.k)(this, OF), (0, HF.k)(this, YF, 0)), this._highlightsHue = ((0, HF.k)(this, XF), (0, HF.k)(this, QF, 30)), this._highlightsDensity = ((0, HF.k)(this, mF), (0, HF.k)(this, IF, 0)), this._highlightsSaturation = ((0, HF.k)(this, MF), (0, HF.k)(this, TF, 0)), this._highlightsExposure = ((0, HF.k)(this, LF), (0, HF.k)(this, xF, 0)), this._midtonesHue = ((0, HF.k)(this, fF), (0, HF.k)(this, aF, 30)), this._midtonesDensity = ((0, HF.k)(this, VF), (0, HF.k)(this, EF, 0)), this._midtonesSaturation = ((0, HF.k)(this, dF), (0, HF.k)(this, nF, 0)), this._midtonesExposure = ((0, HF.k)(this, BF), (0, HF.k)(this, AF, 0)), this._shadowsHue = ((0, HF.k)(this, UF), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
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
        _getColorGradingDataToRef(jF, pF, HF, oF, vF) {
          null != jF && (jF = FF._Clamp(jF, 0, 360), pF = FF._Clamp(pF, -100, 100), HF = FF._Clamp(HF, -100, 100), oF = FF._Clamp(oF, -100, 100), pF = FF._ApplyColorGradingSliderNonlinear(pF), pF *= .5, oF = FF._ApplyColorGradingSliderNonlinear(oF), pF < 0 && (pF *= -1, jF = (jF + 180) % 360), FF._FromHSBToRef(jF, pF, 50 + .25 * oF, vF), vF.scaleToRef(2, vF), vF.a = 1 + .01 * HF)
        }
        static _ApplyColorGradingSliderNonlinear(FF) {
          FF /= 100;
          let jF = Math.abs(FF);
          return jF = Math.pow(jF, 2), FF < 0 && (jF *= -1), jF *= 100, jF
        }
        static _FromHSBToRef(jF, pF, HF, oF) {
          let vF = FF._Clamp(jF, 0, 360);
          const WF = FF._Clamp(pF / 100, 0, 1),
            tF = FF._Clamp(HF / 100, 0, 1);
          if (0 === WF) oF.r = tF, oF.g = tF, oF.b = tF;
          else {
            vF /= 60;
            const FF = Math.floor(vF),
              jF = vF - FF,
              pF = tF * (1 - WF),
              HF = tF * (1 - WF * jF),
              KF = tF * (1 - WF * (1 - jF));
            switch (FF) {
              case 0:
                oF.r = tF, oF.g = KF, oF.b = pF;
                break;
              case 1:
                oF.r = HF, oF.g = tF, oF.b = pF;
                break;
              case 2:
                oF.r = pF, oF.g = tF, oF.b = KF;
                break;
              case 3:
                oF.r = pF, oF.g = HF, oF.b = tF;
                break;
              case 4:
                oF.r = KF, oF.g = pF, oF.b = tF;
                break;
              default:
                oF.r = tF, oF.g = pF, oF.b = HF
            }
          }
          oF.a = 1
        }
        static _Clamp(FF, jF, pF) {
          return Math.min(Math.max(FF, jF), pF)
        }
        clone() {
          return hF.b.Clone((() => new FF), this)
        }
        serialize() {
          return hF.b.Serialize(this)
        }
        _bind(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), FF && (FF.setFloat4(jF, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), FF.setFloat4(pF, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), FF.setFloat4(HF, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const WF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jF = [(0, oF.I)()], pF = [(0, oF.I)()], vF = [(0, oF.I)()], tF = [(0, oF.I)()], KF = [(0, oF.I)()], zF = [(0, oF.I)()], CF = [(0, oF.I)()], qF = [(0, oF.I)()], gF = [(0, oF.I)()], iF = [(0, oF.I)()], lF = [(0, oF.I)()], sF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: FF => "_globalHue" in FF,
            get: FF => FF._globalHue,
            set: (FF, jF) => {
              FF._globalHue = jF
            }
          },
          metadata: WF
        }, ZF, yF), (0, HF.i)(null, null, pF, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "_globalDensity" in FF,
            get: FF => FF._globalDensity,
            set: (FF, jF) => {
              FF._globalDensity = jF
            }
          },
          metadata: WF
        }, JF, RF), (0, HF.i)(null, null, vF, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: FF => "_globalSaturation" in FF,
            get: FF => FF._globalSaturation,
            set: (FF, jF) => {
              FF._globalSaturation = jF
            }
          },
          metadata: WF
        }, DF, OF), (0, HF.i)(null, null, tF, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: FF => "_globalExposure" in FF,
            get: FF => FF._globalExposure,
            set: (FF, jF) => {
              FF._globalExposure = jF
            }
          },
          metadata: WF
        }, YF, XF), (0, HF.i)(null, null, KF, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: FF => "_highlightsHue" in FF,
            get: FF => FF._highlightsHue,
            set: (FF, jF) => {
              FF._highlightsHue = jF
            }
          },
          metadata: WF
        }, QF, mF), (0, HF.i)(null, null, zF, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "_highlightsDensity" in FF,
            get: FF => FF._highlightsDensity,
            set: (FF, jF) => {
              FF._highlightsDensity = jF
            }
          },
          metadata: WF
        }, IF, MF), (0, HF.i)(null, null, CF, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: FF => "_highlightsSaturation" in FF,
            get: FF => FF._highlightsSaturation,
            set: (FF, jF) => {
              FF._highlightsSaturation = jF
            }
          },
          metadata: WF
        }, TF, LF), (0, HF.i)(null, null, qF, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: FF => "_highlightsExposure" in FF,
            get: FF => FF._highlightsExposure,
            set: (FF, jF) => {
              FF._highlightsExposure = jF
            }
          },
          metadata: WF
        }, xF, fF), (0, HF.i)(null, null, gF, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: FF => "_midtonesHue" in FF,
            get: FF => FF._midtonesHue,
            set: (FF, jF) => {
              FF._midtonesHue = jF
            }
          },
          metadata: WF
        }, aF, VF), (0, HF.i)(null, null, iF, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "_midtonesDensity" in FF,
            get: FF => FF._midtonesDensity,
            set: (FF, jF) => {
              FF._midtonesDensity = jF
            }
          },
          metadata: WF
        }, EF, dF), (0, HF.i)(null, null, lF, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: FF => "_midtonesSaturation" in FF,
            get: FF => FF._midtonesSaturation,
            set: (FF, jF) => {
              FF._midtonesSaturation = jF
            }
          },
          metadata: WF
        }, nF, BF), (0, HF.i)(null, null, sF, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: FF => "_midtonesExposure" in FF,
            get: FF => FF._midtonesExposure,
            set: (FF, jF) => {
              FF._midtonesExposure = jF
            }
          },
          metadata: WF
        }, AF, UF), WF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: WF
        })
      })(), FF.PrepareUniforms = bF.c, FF
    })();

    function YF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      FF._bind(jF, pF, HF, oF)
    }
    var XF = pF(42745),
      QF = pF(42931),
      mF = pF(39443);
    let IF = (() => {
        var FF;
        let jF, pF, zF, iF, lF, sF, yF, bF, mF, IF, MF, TF, LF, xF, fF, aF, VF, EF, dF, nF, BF, AF, UF, eF, GF, SF, wF, cF, uF = [],
          rF = [],
          kF = [],
          PF = [],
          NF = [],
          Fj = [],
          jj = [],
          pj = [],
          Hj = [],
          oj = [],
          vj = [],
          Wj = [],
          tj = [],
          Kj = [],
          zj = [],
          Cj = [],
          qj = [],
          gj = [],
          ij = [],
          lj = [],
          sj = [],
          Zj = [],
          yj = [],
          Jj = [],
          Rj = [],
          Dj = [],
          hj = [],
          bj = [],
          Oj = [],
          Yj = [],
          Xj = [],
          Qj = [],
          mj = [],
          Ij = [],
          Mj = [],
          Tj = [],
          Lj = [],
          xj = [],
          fj = [],
          aj = [],
          Vj = [],
          Ej = [],
          dj = [],
          nj = [],
          Bj = [],
          Aj = [],
          Uj = [],
          ej = [],
          Gj = [],
          Sj = [],
          wj = [],
          cj = [],
          uj = [],
          rj = [],
          kj = [],
          Pj = [];
        return FF = class {
          constructor() {
            this.colorCurves = (0, HF.k)(this, uF, new OF), this._colorCurvesEnabled = ((0, HF.k)(this, rF), (0, HF.k)(this, kF, !1)), this._colorGradingTexture = ((0, HF.k)(this, PF), (0, HF.k)(this, NF, void 0)), this._colorGradingEnabled = ((0, HF.k)(this, Fj), (0, HF.k)(this, jj, !1)), this._colorGradingWithGreenDepth = ((0, HF.k)(this, pj), (0, HF.k)(this, Hj, !0)), this._colorGradingBGR = ((0, HF.k)(this, oj), (0, HF.k)(this, vj, !0)), this._exposure = ((0, HF.k)(this, Wj), (0, HF.k)(this, tj, 1)), this._toneMappingEnabled = ((0, HF.k)(this, Kj), (0, HF.k)(this, zj, !1)), this._toneMappingType = ((0, HF.k)(this, Cj), (0, HF.k)(this, qj, FF.TONEMAPPING_STANDARD)), this._contrast = ((0, HF.k)(this, gj), (0, HF.k)(this, ij, 1)), this._whiteBalanceEnabled = ((0, HF.k)(this, lj), (0, HF.k)(this, sj, !1)), this._temperature = ((0, HF.k)(this, Zj), (0, HF.k)(this, yj, 6500)), this._tint = ((0, HF.k)(this, Jj), (0, HF.k)(this, Rj, 0)), this._whiteBalanceMatrix = ((0, HF.k)(this, Dj), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, HF.k)(this, hj, 0), this.vignetteCenterX = ((0, HF.k)(this, bj), (0, HF.k)(this, Oj, 0)), this.vignetteCenterY = ((0, HF.k)(this, Yj), (0, HF.k)(this, Xj, 0)), this.vignetteWeight = ((0, HF.k)(this, Qj), (0, HF.k)(this, mj, 1.5)), this.vignetteColor = ((0, HF.k)(this, Ij), (0, HF.k)(this, Mj, new WF.h(0, 0, 0, 0))), this.vignetteCameraFov = ((0, HF.k)(this, Tj), (0, HF.k)(this, Lj, .5)), this._vignetteBlendMode = ((0, HF.k)(this, xj), (0, HF.k)(this, fj, FF.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, HF.k)(this, aj), (0, HF.k)(this, Vj, !1)), this._ditheringEnabled = ((0, HF.k)(this, Ej), (0, HF.k)(this, dj, !1)), this._ditheringIntensity = ((0, HF.k)(this, nj), (0, HF.k)(this, Bj, 1 / 255)), this._skipFinalColorClamp = ((0, HF.k)(this, Aj), (0, HF.k)(this, Uj, !1)), this._applyByPostProcess = ((0, HF.k)(this, ej), (0, HF.k)(this, Gj, !1)), this._isEnabled = ((0, HF.k)(this, Sj), (0, HF.k)(this, wj, !0)), this.outputTextureWidth = ((0, HF.k)(this, cj), (0, HF.k)(this, uj, 0)), this.outputTextureHeight = ((0, HF.k)(this, rj), (0, HF.k)(this, kj, 0)), this.onUpdateParameters = ((0, HF.k)(this, Pj), new vF.d)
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
            FF = Number.isNaN(FF) ? CF : Math.max(FF, CF), this._temperature !== FF && (this._temperature = FF, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(FF) {
            FF = (0, tF.Clamp)(FF, -150, qF), this._tint !== FF && (this._tint = FF, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(FF, jF) {
              const pF = ZF(gF(FF, jF), DF),
                HF = JF.multiply(pF).multiply(RF);
              return KF.e.GetAsMatrix3x3(HF)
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
          prepareDefines(jF) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return jF.WHITEBALANCE = !1, jF.VIGNETTE = !1, jF.TONEMAPPING = 0, jF.CONTRAST = !1, jF.EXPOSURE = !1, jF.COLORCURVES = !1, jF.COLORGRADING = !1, jF.COLORGRADING3D = !1, jF.DITHER = !1, jF.IMAGEPROCESSING = !1, jF.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(jF.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (jF.WHITEBALANCE = this._whiteBalanceEnabled, jF.VIGNETTE = this.vignetteEnabled, jF.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === FF._VIGNETTEMODE_MULTIPLY, jF.VIGNETTEBLENDMODEOPAQUE = !jF.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case FF.TONEMAPPING_KHR_PBR_NEUTRAL:
                jF.TONEMAPPING = 3;
                break;
              case FF.TONEMAPPING_ACES:
                jF.TONEMAPPING = 2;
                break;
              default:
                jF.TONEMAPPING = 1
            } else jF.TONEMAPPING = 0;
            jF.CONTRAST = 1 !== this.contrast, jF.EXPOSURE = 1 !== this.exposure, jF.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, jF.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, jF.COLORGRADING ? jF.COLORGRADING3D = this.colorGradingTexture.is3D : jF.COLORGRADING3D = !1, jF.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, jF.SAMPLER3DBGRMAP = this.colorGradingBGR, jF.DITHER = this._ditheringEnabled, jF.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, jF.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, jF.IMAGEPROCESSING = jF.WHITEBALANCE || jF.VIGNETTE || !!jF.TONEMAPPING || jF.CONTRAST || jF.EXPOSURE || jF.COLORCURVES || jF.COLORGRADING || jF.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(FF, jF) {
            if (this._whiteBalanceEnabled && FF.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && YF(this.colorCurves, FF), this._vignetteEnabled || this._ditheringEnabled) {
              const pF = 1 / (this.outputTextureWidth || FF.Gl().getRenderWidth()),
                HF = 1 / (this.outputTextureHeight || FF.Gl().getRenderHeight());
              if (FF.setFloat2("vInverseScreenSize", pF, HF), this._ditheringEnabled && FF.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const oF = null != jF ? jF : HF / pF;
                let vF = Math.tan(.5 * this.vignetteCameraFov),
                  WF = vF * oF;
                const tF = Math.sqrt(WF * vF);
                WF = (0, XF.i)(WF, tF, this.vignetteStretch), vF = (0, XF.i)(vF, tF, this.vignetteStretch), FF.setFloat4("vignetteSettings1", WF, vF, -WF * this.vignetteCenterX, -vF * this.vignetteCenterY);
                const KF = -2 * this.vignetteWeight;
                FF.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, KF)
              }
            }
            if (FF.setFloat("exposureLinear", this.exposure), FF.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              FF.setTexture("txColorTransform", this.colorGradingTexture);
              const jF = this.colorGradingTexture.getSize().height;
              FF.setFloat4("colorTransformSettings", (jF - 1) / jF, .5 / jF, jF, this.colorGradingTexture.level)
            }
          }
          clone() {
            return hF.b.Clone((() => new FF), this)
          }
          serialize() {
            return hF.b.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          jF = [(0, oF.g)()], pF = [(0, oF.I)()], zF = [(0, oF.C)("colorGradingTexture")], iF = [(0, oF.I)()], lF = [(0, oF.I)()], sF = [(0, oF.I)()], yF = [(0, oF.I)()], bF = [(0, oF.I)()], mF = [(0, oF.I)()], IF = [(0, oF.I)()], MF = [(0, oF.I)()], TF = [(0, oF.I)()], LF = [(0, oF.I)()], xF = [(0, oF.I)()], fF = [(0, oF.I)()], aF = [(0, oF.I)()], VF = [(0, oF.I)()], EF = [(0, oF.l)()], dF = [(0, oF.I)()], nF = [(0, oF.I)()], BF = [(0, oF.I)()], AF = [(0, oF.I)()], UF = [(0, oF.I)()], eF = [(0, oF.I)()], GF = [(0, oF.I)()], SF = [(0, oF.I)()], wF = [(0, oF.I)()], cF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: FF => "colorCurves" in FF,
              get: FF => FF.colorCurves,
              set: (FF, jF) => {
                FF.colorCurves = jF
              }
            },
            metadata: vF
          }, uF, rF), (0, HF.i)(null, null, pF, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: FF => "_colorCurvesEnabled" in FF,
              get: FF => FF._colorCurvesEnabled,
              set: (FF, jF) => {
                FF._colorCurvesEnabled = jF
              }
            },
            metadata: vF
          }, kF, PF), (0, HF.i)(null, null, zF, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_colorGradingTexture" in FF,
              get: FF => FF._colorGradingTexture,
              set: (FF, jF) => {
                FF._colorGradingTexture = jF
              }
            },
            metadata: vF
          }, NF, Fj), (0, HF.i)(null, null, iF, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: FF => "_colorGradingEnabled" in FF,
              get: FF => FF._colorGradingEnabled,
              set: (FF, jF) => {
                FF._colorGradingEnabled = jF
              }
            },
            metadata: vF
          }, jj, pj), (0, HF.i)(null, null, lF, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: FF => "_colorGradingWithGreenDepth" in FF,
              get: FF => FF._colorGradingWithGreenDepth,
              set: (FF, jF) => {
                FF._colorGradingWithGreenDepth = jF
              }
            },
            metadata: vF
          }, Hj, oj), (0, HF.i)(null, null, sF, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: FF => "_colorGradingBGR" in FF,
              get: FF => FF._colorGradingBGR,
              set: (FF, jF) => {
                FF._colorGradingBGR = jF
              }
            },
            metadata: vF
          }, vj, Wj), (0, HF.i)(null, null, yF, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: FF => "_exposure" in FF,
              get: FF => FF._exposure,
              set: (FF, jF) => {
                FF._exposure = jF
              }
            },
            metadata: vF
          }, tj, Kj), (0, HF.i)(null, null, bF, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: FF => "_toneMappingEnabled" in FF,
              get: FF => FF._toneMappingEnabled,
              set: (FF, jF) => {
                FF._toneMappingEnabled = jF
              }
            },
            metadata: vF
          }, zj, Cj), (0, HF.i)(null, null, mF, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: FF => "_toneMappingType" in FF,
              get: FF => FF._toneMappingType,
              set: (FF, jF) => {
                FF._toneMappingType = jF
              }
            },
            metadata: vF
          }, qj, gj), (0, HF.i)(null, null, IF, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: FF => "_contrast" in FF,
              get: FF => FF._contrast,
              set: (FF, jF) => {
                FF._contrast = jF
              }
            },
            metadata: vF
          }, ij, lj), (0, HF.i)(null, null, MF, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: FF => "_whiteBalanceEnabled" in FF,
              get: FF => FF._whiteBalanceEnabled,
              set: (FF, jF) => {
                FF._whiteBalanceEnabled = jF
              }
            },
            metadata: vF
          }, sj, Zj), (0, HF.i)(null, null, TF, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: FF => "_temperature" in FF,
              get: FF => FF._temperature,
              set: (FF, jF) => {
                FF._temperature = jF
              }
            },
            metadata: vF
          }, yj, Jj), (0, HF.i)(null, null, LF, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: FF => "_tint" in FF,
              get: FF => FF._tint,
              set: (FF, jF) => {
                FF._tint = jF
              }
            },
            metadata: vF
          }, Rj, Dj), (0, HF.i)(null, null, xF, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: FF => "vignetteStretch" in FF,
              get: FF => FF.vignetteStretch,
              set: (FF, jF) => {
                FF.vignetteStretch = jF
              }
            },
            metadata: vF
          }, hj, bj), (0, HF.i)(null, null, fF, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: FF => "vignetteCenterX" in FF,
              get: FF => FF.vignetteCenterX,
              set: (FF, jF) => {
                FF.vignetteCenterX = jF
              }
            },
            metadata: vF
          }, Oj, Yj), (0, HF.i)(null, null, aF, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: FF => "vignetteCenterY" in FF,
              get: FF => FF.vignetteCenterY,
              set: (FF, jF) => {
                FF.vignetteCenterY = jF
              }
            },
            metadata: vF
          }, Xj, Qj), (0, HF.i)(null, null, VF, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "vignetteWeight" in FF,
              get: FF => FF.vignetteWeight,
              set: (FF, jF) => {
                FF.vignetteWeight = jF
              }
            },
            metadata: vF
          }, mj, Ij), (0, HF.i)(null, null, EF, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "vignetteColor" in FF,
              get: FF => FF.vignetteColor,
              set: (FF, jF) => {
                FF.vignetteColor = jF
              }
            },
            metadata: vF
          }, Mj, Tj), (0, HF.i)(null, null, dF, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: FF => "vignetteCameraFov" in FF,
              get: FF => FF.vignetteCameraFov,
              set: (FF, jF) => {
                FF.vignetteCameraFov = jF
              }
            },
            metadata: vF
          }, Lj, xj), (0, HF.i)(null, null, nF, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "_vignetteBlendMode" in FF,
              get: FF => FF._vignetteBlendMode,
              set: (FF, jF) => {
                FF._vignetteBlendMode = jF
              }
            },
            metadata: vF
          }, fj, aj), (0, HF.i)(null, null, BF, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: FF => "_vignetteEnabled" in FF,
              get: FF => FF._vignetteEnabled,
              set: (FF, jF) => {
                FF._vignetteEnabled = jF
              }
            },
            metadata: vF
          }, Vj, Ej), (0, HF.i)(null, null, AF, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: FF => "_ditheringEnabled" in FF,
              get: FF => FF._ditheringEnabled,
              set: (FF, jF) => {
                FF._ditheringEnabled = jF
              }
            },
            metadata: vF
          }, dj, nj), (0, HF.i)(null, null, UF, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: FF => "_ditheringIntensity" in FF,
              get: FF => FF._ditheringIntensity,
              set: (FF, jF) => {
                FF._ditheringIntensity = jF
              }
            },
            metadata: vF
          }, Bj, Aj), (0, HF.i)(null, null, eF, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: FF => "_skipFinalColorClamp" in FF,
              get: FF => FF._skipFinalColorClamp,
              set: (FF, jF) => {
                FF._skipFinalColorClamp = jF
              }
            },
            metadata: vF
          }, Uj, ej), (0, HF.i)(null, null, GF, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: FF => "_applyByPostProcess" in FF,
              get: FF => FF._applyByPostProcess,
              set: (FF, jF) => {
                FF._applyByPostProcess = jF
              }
            },
            metadata: vF
          }, Gj, Sj), (0, HF.i)(null, null, SF, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: FF => "_isEnabled" in FF,
              get: FF => FF._isEnabled,
              set: (FF, jF) => {
                FF._isEnabled = jF
              }
            },
            metadata: vF
          }, wj, cj), (0, HF.i)(null, null, wF, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: FF => "outputTextureWidth" in FF,
              get: FF => FF.outputTextureWidth,
              set: (FF, jF) => {
                FF.outputTextureWidth = jF
              }
            },
            metadata: vF
          }, uj, rj), (0, HF.i)(null, null, cF, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "outputTextureHeight" in FF,
              get: FF => FF.outputTextureHeight,
              set: (FF, jF) => {
                FF.outputTextureHeight = jF
              }
            },
            metadata: vF
          }, kj, Pj), vF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vF
          })
        })(), FF.TONEMAPPING_STANDARD = 0, FF.TONEMAPPING_ACES = 1, FF.TONEMAPPING_KHR_PBR_NEUTRAL = 2, FF.PrepareUniforms = QF.g, FF.PrepareSamplers = QF.d, FF._VIGNETTEMODE_MULTIPLY = 0, FF._VIGNETTEMODE_OPAQUE = 1, FF
      })(),
      MF = !1;

    function TF(FF) {
      const jF = hF.b.Parse((() => new IF), FF, null, null);
      return void 0 !== FF.vignetteCentreX && (jF.vignetteCenterX = FF.vignetteCentreX), void 0 !== FF.vignetteCentreY && (jF.vignetteCenterY = FF.vignetteCentreY), jF
    }

    function LF() {
      MF || (MF = !0, IF.Parse = TF, hF.b._ImageProcessingConfigurationParser = TF, (0, mF.d)("BABYLON.ImageProcessingConfiguration", IF))
    }
  },
  42934: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF
    });
    var HF = pF(41093),
      oF = pF(42910);
    class vF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 ? arguments[3] : void 0,
          oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          vF = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = FF, this._noUBO = !FF.supportsUniformBuffers || oF, this._dynamic = pF, this._name = HF ?? "no-name", this._data = jF || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === vF && this._engine._features.trackUbosInFrame || !0 === vF) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.djF = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.djF = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
        let jF;
        if (jF = FF <= 2 ? FF : 4, this._uniformLocationPointer % jF !== 0) {
          const FF = this._uniformLocationPointer;
          this._uniformLocationPointer += jF - this._uniformLocationPointer % jF;
          const pF = this._uniformLocationPointer - FF;
          for (let jF = 0; jF < pF; jF++) this._data.push(0)
        }
      }
      addUniform(FF, jF) {
        let pF, HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (HF > 0 && "number" === typeof jF && (this._uniformArraySizes[FF] = {
            strideSize: jF,
            arraySize: HF
          }), void 0 === this._uniformLocations[FF] && (this._uniformNames.push(FF), !this._noUBO)) {
          if (HF > 0) {
            if (jF instanceof Array) throw "addUniform should not be use with Array in UBO: " + FF;
            if (this._fillAlignment(4), 16 == jF) jF *= HF;
            else {
              jF = jF * HF + (4 - jF) * HF
            }
            pF = [];
            for (let FF = 0; FF < jF; FF++) pF.push(0)
          } else {
            if (jF instanceof Array) pF = jF, jF = pF.length;
            else {
              pF = [];
              for (let FF = 0; FF < jF; FF++) pF.push(0)
            }
            this._fillAlignment(jF)
          }
          this._uniformSizes[FF] = jF, this._uniformLocations[FF] = this._uniformLocationPointer, this._uniformLocationPointer += jF;
          for (let FF = 0; FF < jF; FF++) this._data.push(pF[FF]);
          this._needSync = !0
        }
      }
      addMatrix(FF, jF) {
        this.addUniform(FF, Array.prototype.slice.call(jF.RvF()))
      }
      addFloat2(FF, jF, pF) {
        const HF = [jF, pF];
        this.addUniform(FF, HF)
      }
      addFloat3(FF, jF, pF, HF) {
        const oF = [jF, pF, HF];
        this.addUniform(FF, oF)
      }
      addColor3(FF, jF) {
        const pF = [jF.r, jF.g, jF.b];
        this.addUniform(FF, pF)
      }
      addColor4(FF, jF, pF) {
        const HF = [jF.r, jF.g, jF.b, pF];
        this.addUniform(FF, HF)
      }
      addVector3(FF, jF) {
        const pF = [jF.x, jF.y, jF.z];
        this.addUniform(FF, pF)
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
        let jF = 0;
        for (const pF in this._uniformLocations)
          if (FF.push(pF), 10 === ++jF) break;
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
      _buffersEqual(FF, jF) {
        for (let pF = 0; pF < FF.length; ++pF)
          if (FF[pF] !== jF[pF]) return !1;
        return !0
      }
      _copyBuffer(FF, jF) {
        for (let pF = 0; pF < FF.length; ++pF) jF[pF] = FF[pF]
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
        let jF = this._slotByOwner.get(FF);
        if (void 0 === jF && (jF = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(FF, jF), this._ownerCount++, FF._uniformBuffersWithOwnedSlot || (FF._uniformBuffersWithOwnedSlot = []), FF._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(jF, FF._uniformBuffersWithOwnedSlot)), this._slotGeneration[jF] === this._dataGeneration) return this._bufferIndex = jF, this._buffer = this._buffers[jF][0], this.bindUniformBuffer(), this._slotFrameId[jF] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const pF = this._buffers[jF][1];
        this._slotFrameId[jF] === this._currentFrameId && pF && !this._buffersEqual(this._bufferData, pF) && (jF = this._takeFreeSlot(!1)), this._bufferIndex = jF, this._buffer = this._buffers[jF][0], this.bindUniformBuffer();
        const HF = this._buffers[jF][1];
        HF && this._buffersEqual(this._bufferData, HF) || (HF && this._copyBuffer(this._bufferData, HF), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[jF] = this._currentFrameId, this._slotGeneration[jF] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(FF) {
        for (let pF = 0; pF < this._freeSlots.length; ++pF) {
          const jF = this._freeSlots[pF];
          if (this._slotFrameId[jF] !== this._currentFrameId) return FF && (this._freeSlots[pF] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), jF
        }
        this._rebuild();
        const jF = this._buffers.length - 1;
        return FF || this._freeSlots.push(jF), jF
      }
      _releaseOwnerSlot(FF) {
        const jF = this._slotByOwner?.get(FF);
        if (void 0 === jF) return;
        this._slotByOwner.delete(FF);
        const pF = this._ownerListsBySlot.get(jF);
        pF && (this._removeOwnerBacklink(pF), this._ownerListsBySlot.delete(jF)), this._ownerCount--, this._freeSlots.push(jF)
      }
      _removeOwnerBacklink(FF) {
        const jF = FF.indexOf(this); - 1 !== jF && (FF[jF] = FF[FF.length - 1], FF.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(FF, jF, pF) {
        this._checkNewFrame();
        let oF = this._uniformLocations[FF];
        if (void 0 === oF) {
          if (this._buffer) return void HF.e.Error("Cannot add an uniform after UBO has been created. uniformName=" + FF);
          this.addUniform(FF, pF), oF = this._uniformLocations[FF]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let FF = 0; FF < pF; FF++) this._bufferData[oF + FF] = jF[FF];
          this._dataGeneration++
        } else {
          let FF = !1;
          for (let HF = 0; HF < pF; HF++)(16 === pF && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[oF + HF] !== Math.fround(jF[HF])) && (FF = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[oF + HF] = jF[HF]);
          this._needSync = this._needSync || FF, FF && this._dataGeneration++
        }
      }
      updateUniformArray(FF, jF, pF) {
        this._checkNewFrame();
        const vF = this._uniformLocations[FF];
        if (void 0 === vF) return void HF.e.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const WF = this._uniformArraySizes[FF];
        if (this._dynamic) {
          for (let FF = 0; FF < pF; FF++) this._bufferData[vF + FF] = jF[FF];
          this._dataGeneration++
        } else {
          let FF = !1,
            HF = 0,
            tF = 0;
          for (let KF = 0; KF < pF; KF++)
            if (this._bufferData[vF + 4 * tF + HF] !== oF.l.FloatRound(jF[KF]) && (FF = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[vF + 4 * tF + HF] = jF[KF]), HF++, HF === WF.strideSize) {
              for (; HF < 4; HF++) this._bufferData[vF + 4 * tF + HF] = 0;
              HF = 0, tF++
            } this._needSync = this._needSync || FF, FF && this._dataGeneration++
        }
      }
      _cacheMatrix(FF, jF) {
        this._checkNewFrame();
        const pF = this._valueCache[FF],
          HF = jF.updateFlag;
        return (void 0 === pF || pF !== HF) && (this._valueCache[FF] = HF, !0)
      }
      _updateMatrix3x3ForUniform(FF, jF) {
        for (let pF = 0; pF < 3; pF++) vF._TempBuffer[4 * pF] = jF[3 * pF], vF._TempBuffer[4 * pF + 1] = jF[3 * pF + 1], vF._TempBuffer[4 * pF + 2] = jF[3 * pF + 2], vF._TempBuffer[4 * pF + 3] = 0;
        this.updateUniform(FF, vF._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(FF, jF) {
        this._currentEffect.setMatrix3x3(FF, jF)
      }
      _updateMatrix2x2ForEffect(FF, jF) {
        this._currentEffect.setMatrix2x2(FF, jF)
      }
      _updateMatrix2x2ForUniform(FF, jF) {
        for (let pF = 0; pF < 2; pF++) vF._TempBuffer[4 * pF] = jF[2 * pF], vF._TempBuffer[4 * pF + 1] = jF[2 * pF + 1], vF._TempBuffer[4 * pF + 2] = 0, vF._TempBuffer[4 * pF + 3] = 0;
        this.updateUniform(FF, vF._TempBuffer, 8)
      }
      _updateFloatForEffect(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(FF + pF, jF)
      }
      _updateFloatForUniform(FF, jF) {
        vF._TempBuffer[0] = jF, this.updateUniform(FF, vF._TempBuffer, 1)
      }
      _updateFloat2ForEffect(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(FF + HF, jF, pF)
      }
      _updateFloat2ForUniform(FF, jF, pF) {
        vF._TempBuffer[0] = jF, vF._TempBuffer[1] = pF, this.updateUniform(FF, vF._TempBuffer, 2)
      }
      _updateFloat3ForEffect(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(FF + oF, jF, pF, HF)
      }
      _updateFloat3ForUniform(FF, jF, pF, HF) {
        vF._TempBuffer[0] = jF, vF._TempBuffer[1] = pF, vF._TempBuffer[2] = HF, this.updateUniform(FF, vF._TempBuffer, 3)
      }
      _updateFloat4ForEffect(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(FF + vF, jF, pF, HF, oF)
      }
      _updateFloat4ForUniform(FF, jF, pF, HF, oF) {
        vF._TempBuffer[0] = jF, vF._TempBuffer[1] = pF, vF._TempBuffer[2] = HF, vF._TempBuffer[3] = oF, this.updateUniform(FF, vF._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[FF]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(FF + pF, jF);
            break;
          case 3:
            this._currentEffect.setFloatArray3(FF + pF, jF);
            break;
          case 4:
            this._currentEffect.setFloatArray4(FF + pF, jF);
            break;
          default:
            this._currentEffect.setFloatArray(FF + pF, jF)
        }
      }
      _updateFloatArrayForUniform(FF, jF) {
        this.updateUniformArray(FF, jF, jF.length)
      }
      _updateArrayForEffect(FF, jF) {
        this._currentEffect.setArray(FF, jF)
      }
      _updateArrayForUniform(FF, jF) {
        this.updateUniformArray(FF, jF, jF.length)
      }
      _updateIntArrayForEffect(FF, jF) {
        this._currentEffect.setIntArray(FF, jF)
      }
      _updateIntArrayForUniform(FF, jF) {
        vF._TempBufferInt32View.set(jF), this.updateUniformArray(FF, vF._TempBuffer, jF.length)
      }
      _updateUIntArrayForEffect(FF, jF) {
        this._currentEffect.setUIntArray(FF, jF)
      }
      _updateUIntArrayForUniform(FF, jF) {
        vF._TempBufferUInt32View.set(jF), this.updateUniformArray(FF, vF._TempBuffer, jF.length)
      }
      _updateMatrixForEffect(FF, jF) {
        this._currentEffect.setMatrix(FF, jF)
      }
      _updateMatrixForUniform(FF, jF) {
        this._cacheMatrix(FF, jF) && this.updateUniform(FF, jF.RvF(), 16)
      }
      _updateMatricesForEffect(FF, jF) {
        this._currentEffect.setMatrices(FF, jF)
      }
      _updateMatricesForUniform(FF, jF) {
        this.updateUniform(FF, jF, jF.length)
      }
      _updateVector3ForEffect(FF, jF) {
        this._currentEffect.setVector3(FF, jF)
      }
      _updateVector3ForUniform(FF, jF) {
        vF._TempBuffer[0] = jF.x, vF._TempBuffer[1] = jF.y, vF._TempBuffer[2] = jF.z, this.updateUniform(FF, vF._TempBuffer, 3)
      }
      _updateVector4ForEffect(FF, jF) {
        this._currentEffect.setVector4(FF, jF)
      }
      _updateVector4ForUniform(FF, jF) {
        vF._TempBuffer[0] = jF.x, vF._TempBuffer[1] = jF.y, vF._TempBuffer[2] = jF.z, vF._TempBuffer[3] = jF.w, this.updateUniform(FF, vF._TempBuffer, 4)
      }
      _updateColor3ForEffect(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(FF + pF, jF)
      }
      _updateColor3ForUniform(FF, jF) {
        vF._TempBuffer[0] = jF.r, vF._TempBuffer[1] = jF.g, vF._TempBuffer[2] = jF.b, this.updateUniform(FF, vF._TempBuffer, 3)
      }
      _updateColor4ForEffect(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(FF + HF, jF, pF)
      }
      _updateDirectColor4ForEffect(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(FF + pF, jF)
      }
      _updateColor4ForUniform(FF, jF, pF) {
        vF._TempBuffer[0] = jF.r, vF._TempBuffer[1] = jF.g, vF._TempBuffer[2] = jF.b, vF._TempBuffer[3] = pF, this.updateUniform(FF, vF._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(FF, jF) {
        vF._TempBuffer[0] = jF.r, vF._TempBuffer[1] = jF.g, vF._TempBuffer[2] = jF.b, vF._TempBuffer[3] = jF.a, this.updateUniform(FF, vF._TempBuffer, 4)
      }
      _updateIntForEffect(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(FF + pF, jF)
      }
      _updateIntForUniform(FF, jF) {
        vF._TempBufferInt32View[0] = jF, this.updateUniform(FF, vF._TempBuffer, 1)
      }
      _updateInt2ForEffect(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(FF + HF, jF, pF)
      }
      _updateInt2ForUniform(FF, jF, pF) {
        vF._TempBufferInt32View[0] = jF, vF._TempBufferInt32View[1] = pF, this.updateUniform(FF, vF._TempBuffer, 2)
      }
      _updateInt3ForEffect(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(FF + oF, jF, pF, HF)
      }
      _updateInt3ForUniform(FF, jF, pF, HF) {
        vF._TempBufferInt32View[0] = jF, vF._TempBufferInt32View[1] = pF, vF._TempBufferInt32View[2] = HF, this.updateUniform(FF, vF._TempBuffer, 3)
      }
      _updateInt4ForEffect(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(FF + vF, jF, pF, HF, oF)
      }
      _updateInt4ForUniform(FF, jF, pF, HF, oF) {
        vF._TempBufferInt32View[0] = jF, vF._TempBufferInt32View[1] = pF, vF._TempBufferInt32View[2] = HF, vF._TempBufferInt32View[3] = oF, this.updateUniform(FF, vF._TempBuffer, 4)
      }
      _updateUIntForEffect(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(FF + pF, jF)
      }
      _updateUIntForUniform(FF, jF) {
        vF._TempBufferUInt32View[0] = jF, this.updateUniform(FF, vF._TempBuffer, 1)
      }
      _updateUInt2ForEffect(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(FF + HF, jF, pF)
      }
      _updateUInt2ForUniform(FF, jF, pF) {
        vF._TempBufferUInt32View[0] = jF, vF._TempBufferUInt32View[1] = pF, this.updateUniform(FF, vF._TempBuffer, 2)
      }
      _updateUInt3ForEffect(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(FF + oF, jF, pF, HF)
      }
      _updateUInt3ForUniform(FF, jF, pF, HF) {
        vF._TempBufferUInt32View[0] = jF, vF._TempBufferUInt32View[1] = pF, vF._TempBufferUInt32View[2] = HF, this.updateUniform(FF, vF._TempBuffer, 3)
      }
      _updateUInt4ForEffect(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(FF + vF, jF, pF, HF, oF)
      }
      _updateUInt4ForUniform(FF, jF, pF, HF, oF) {
        vF._TempBufferUInt32View[0] = jF, vF._TempBufferUInt32View[1] = pF, vF._TempBufferUInt32View[2] = HF, vF._TempBufferUInt32View[3] = oF, this.updateUniform(FF, vF._TempBuffer, 4)
      }
      setTexture(FF, jF) {
        this._currentEffect.setTexture(FF, jF)
      }
      setTextureArray(FF, jF) {
        this._currentEffect.setTextureArray(FF, jF)
      }
      bindTexture(FF, jF) {
        this._currentEffect._bindTexture(FF, jF)
      }
      updateUniformDirectly(FF, jF) {
        this.updateUniform(FF, jF, jF.length), this.update()
      }
      bindToEffect(FF, jF) {
        this._currentEffect = FF, this._currentEffectName = jF
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(FF) {
        if (!this._buffers) return this._buffer === FF;
        for (let jF = 0; jF < this._buffers.length; ++jF) {
          if (this._buffers[jF][0] === FF) return this._bufferIndex = jF, this._buffer = FF, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[jF][1] && (this._bufferData.set(this._buffers[jF][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(FF) {
        return void 0 !== this._uniformLocations[FF]
      }
      dispose() {
        if (this._noUBO) return;
        const FF = this._engine._uniformBuffers,
          jF = FF.indexOf(this);
        if (-1 !== jF && (FF[jF] = FF[FF.length - 1], FF.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let FF = 0; FF < this._buffers.length; ++FF) {
            const jF = this._buffers[FF][0];
            this._engine._releaseBuffer(jF)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    vF._MAX_UNIFORM_SIZE = 256, vF._TempBuffer = new Float32Array(vF._MAX_UNIFORM_SIZE), vF._TempBufferInt32View = new Int32Array(vF._TempBuffer.buffer), vF._TempBufferUInt32View = new Uint32Array(vF._TempBuffer.buffer)
  },
  42730: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF
    });
    var HF = pF(42737);
    class oF extends HF.b {
      constructor(FF) {
        super(), this._buffer = FF
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  42818: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      d: () => zF
    });
    const HF = "__bjs_serializable__",
      oF = new WeakMap;

    function vF(FF, jF) {
      return Object.prototype.hasOwnProperty.call(FF, jF)
    }
    const WF = function() {
      let FF = Symbol.metadata;
      return FF || (FF = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: FF
      })), FF
    }();

    function tF(FF) {
      return "function" === typeof FF ? FF : FF?.constructor
    }

    function KF(FF) {
      if (!FF) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(WF)}) polyfill must run before decorated classes are evaluated.`);
      return vF(FF, HF) || (FF[HF] = {}), FF[HF]
    }

    function zF(FF) {
      const jF = tF(FF),
        pF = jF ? jF[WF] : void 0;
      if (!pF) return {};
      const KF = oF.get(pF);
      if (KF) return KF;
      const zF = {},
        CF = [];
      let qF = pF;
      for (; qF;) CF.push(qF), qF = Object.getPrototypeOf(qF);
      for (const oF of CF)
        if (vF(oF, HF)) {
          const FF = oF[HF];
          for (const jF in FF) zF[jF] = FF[jF]
        } return oF.set(pF, zF), zF
    }
  },
  42815: (FF, jF, pF) => {
    pF.d(jF, {
      C: () => tF,
      D: () => CF,
      F: () => qF,
      I: () => WF,
      b: () => RF,
      d: () => vF,
      e: () => JF,
      g: () => iF,
      h: () => KF,
      l: () => lF,
      o: () => zF,
      r: () => ZF,
      v: () => gF,
      y: () => sF
    });
    var HF = pF(42818);

    function oF(FF, jF) {
      return (pF, oF) => {
        if (!oF.metadata) return;
        const vF = String(oF.name),
          WF = (0, HF.c)(oF.metadata);
        WF[vF] || (WF[vF] = {
          type: FF,
          sourceName: jF
        })
      }
    }

    function vF(FF) {
      return function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (pF, HF) => {
          const oF = jF || "_" + String(HF.name);
          return {
            init(FF) {
              return void 0 === FF && oF in this || (this[oF] = FF), FF
            },
            get() {
              return this[oF]
            },
            set(jF) {
              "function" === typeof this[oF]?.equals && this[oF].equals(jF) || this[oF] !== jF && (this[oF] = jF, this[FF]())
            }
          }
        }
      }(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function WF(FF) {
      return oF(0, FF)
    }

    function tF(FF) {
      return oF(1, FF)
    }

    function KF(FF) {
      return oF(2, FF)
    }

    function zF(FF) {
      return oF(3, FF)
    }

    function CF(FF) {
      return oF(4, FF)
    }

    function qF(FF) {
      return oF(5, FF)
    }

    function gF(FF) {
      return oF(6, FF)
    }

    function iF(FF) {
      return oF(7, FF)
    }

    function lF(FF) {
      return oF(8, FF)
    }

    function sF(FF) {
      return oF(10, FF)
    }

    function ZF(FF) {
      return oF(12, FF)
    }

    function yF(FF, jF, pF) {
      const HF = String(jF.name);
      let oF = null;
      const vF = function() {
        if (null === oF) {
          oF = FF, "undefined" !== typeof _native && _native[HF] && (oF = pF(_native[HF], FF));
          const WF = this && (jF.static ? this : Object.getPrototypeOf(this));
          WF?.[HF] === vF && (WF[HF] = oF)
        }
        for (var WF = arguments.length, tF = new Array(WF), KF = 0; KF < WF; KF++) tF[KF] = arguments[KF];
        return oF.apply(this, tF)
      };
      return vF
    }

    function JF(FF, jF) {
      return yF(FF, jF, (FF => FF))
    }

    function RF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (pF, HF) => {
        const oF = jF || "_" + String(HF.name);
        return {
          get() {
            return this[oF]?.value
          },
          set(jF) {
            "function" === typeof this[oF]?.value?.equals && this[oF].value.equals(jF) || this[oF].value !== jF && (this[oF].value = jF, this[FF]())
          }
        }
      }
    }
    JF.filter = function(FF) {
      return (jF, pF) => yF(jF, pF, ((jF, pF) => function() {
        for (var HF = arguments.length, oF = new Array(HF), vF = 0; vF < HF; vF++) oF[vF] = arguments[vF];
        return FF(...oF) ? jF(...oF) : pF.apply(this, oF)
      }))
    }
  },
  42835: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => zF
    });
    var HF = pF(42697),
      oF = pF(42838),
      vF = pF(39509),
      WF = pF(39410),
      tF = pF(42818);
    const KF = function(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const vF = FF();
      oF.c && oF.c.HasTags(jF) && oF.c.AddTagsTo(vF, oF.c.GetTags(jF, !0));
      const WF = (0, tF.d)(vF),
        KF = {};
      for (const oF in WF) {
        const FF = WF[oF],
          tF = jF[oF],
          CF = FF.type;
        if (void 0 !== tF && null !== tF && ("uniqueId" !== oF || zF.AllowLoadingUniqueId)) switch (CF) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof tF.slice ? vF[oF] = tF.slice() : vF[oF] = tF;
            break;
          case 1:
            HF.cloneTexturesOnlyOnce && KF[tF.uniqueId] ? vF[oF] = KF[tF.uniqueId] : (vF[oF] = pF || tF.isRenderTarget ? tF : tF.clone(), KF[tF.uniqueId] = vF[oF]);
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
            vF[oF] = pF ? tF : tF.clone()
        }
      }
      return vF
    };
    class zF {
      static AppendSerializedAnimations(FF, jF) {
        if (FF.animations) {
          jF.animations = [];
          for (let pF = 0; pF < FF.animations.length; pF++) {
            const HF = FF.animations[pF];
            jF.animations.push(HF.serialize())
          }
        }
      }
      static Serialize(FF, jF) {
        jF || (jF = {}), oF.c && (jF.tags = oF.c.GetTags(FF));
        const pF = (0, tF.d)(FF);
        for (const HF in pF) {
          const oF = pF[HF],
            vF = oF.sourceName || HF,
            WF = oF.type,
            tF = FF[HF];
          if (void 0 !== tF && null !== tF && ("uniqueId" !== HF || zF.AllowLoadingUniqueId)) switch (WF) {
            case 0:
              Array.isArray(tF) ? jF[vF] = tF.slice() : jF[vF] = tF;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              jF[vF] = tF.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              jF[vF] = tF.RvF();
              break;
            case 6:
            case 11:
              jF[vF] = tF.id
          }
        }
        return jF
      }
      static ParseProperties(FF, jF, pF, HF) {
        HF || (HF = "");
        const oF = (0, tF.d)(jF);
        for (const tF in oF) {
          const KF = oF[tF],
            CF = FF[KF.sourceName || tF],
            qF = KF.type;
          if (void 0 !== CF && null !== CF && ("uniqueId" !== tF || zF.AllowLoadingUniqueId)) {
            const FF = jF;
            switch (qF) {
              case 0:
                FF[tF] = CF;
                break;
              case 1:
                pF && (FF[tF] = zF._TextureParser(CF, pF, HF));
                break;
              case 2:
                FF[tF] = vF.e.FromArray(CF);
                break;
              case 3:
                FF[tF] = zF._FresnelParametersParser(CF);
                break;
              case 4:
                FF[tF] = WF.o.FromArray(CF);
                break;
              case 5:
                FF[tF] = WF.q.FromArray(CF);
                break;
              case 6:
                pF && (FF[tF] = pF.getLastMeshById(CF));
                break;
              case 7:
                FF[tF] = zF._ColorCurvesParser(CF);
                break;
              case 8:
                FF[tF] = vF.h.FromArray(CF);
                break;
              case 9:
                FF[tF] = zF._ImageProcessingConfigurationParser(CF);
                break;
              case 10:
                FF[tF] = WF.f.FromArray(CF);
                break;
              case 11:
                pF && (FF[tF] = pF.getCameraById(CF));
                break;
              case 12:
                FF[tF] = WF.e.FromArray(CF);
                break;
              case 13:
                FF[tF] = WF.r.FromArray(CF)
            }
          }
        }
      }
      static Parse(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const vF = FF();
        return oF.c && oF.c.AddTagsTo(vF, jF.tags), zF.ParseProperties(jF, vF, pF, HF), vF
      }
      static Clone(FF, jF) {
        return KF(FF, jF, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(FF, jF) {
        return KF(FF, jF, !0)
      }
    }
    zF.AllowLoadingUniqueId = !1, zF._ImageProcessingConfigurationParser = FF => {
      throw (0, HF.l)("ImageProcessingConfiguration")
    }, zF._FresnelParametersParser = FF => {
      throw (0, HF.l)("FresnelParameters")
    }, zF._ColorCurvesParser = FF => {
      throw (0, HF.l)("ColorCurves")
    }, zF._TextureParser = (FF, jF, pF) => {
      throw (0, HF.l)("Texture")
    }
  },
  42759: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF
    });
    var HF = pF(42717);
    class oF {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = oF.Enabled, this._lastSecValueCount++
      }
      addCount(FF, jF) {
        oF.Enabled && (this._current += FF, this._hasCurrentValue = !0, jF && this._fetchResult())
      }
      beginMonitoring() {
        oF.Enabled && (this._startMonitoringTime = HF.c.Now)
      }
      endMonitoring() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!oF.Enabled) return;
        FF && this.fetchNewFrame();
        const jF = HF.c.Now;
        this._current = jF - this._startMonitoringTime, this._hasCurrentValue = !0, FF && this._fetchResult()
      }
      Yq() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const FF = HF.c.Now;
        FF - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = FF, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    oF.Enabled = !0
  },
  42920: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF,
      e: () => HF
    });
    class HF {
      constructor(FF) {
        this.length = 0, this.data = new Array(FF), this._id = HF._GlobalId++
      }
      push(FF) {
        this.data[this.length++] = FF, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(FF) {
        for (let jF = 0; jF < this.length; jF++) FF(this.data[jF])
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
          for (let jF = 0; jF < FF.length; jF++) this.data[this.length++] = (FF.data || FF)[jF]
        }
      }
      indexOf(FF) {
        const jF = this.data.indexOf(FF);
        return jF >= this.length ? -1 : jF
      }
      contains(FF) {
        return -1 !== this.indexOf(FF)
      }
    }
    HF._GlobalId = 0;
    class oF extends HF {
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
          for (let jF = 0; jF < FF.length; jF++) {
            const pF = (FF.data || FF)[jF];
            this.pushNoDuplicate(pF)
          }
        }
      }
    }
  },
  42838: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF
    });
    class HF {
      static Eval(FF, jF) {
        return "true" === (FF = FF.match(/\([^()]*\)/g) ? FF.replace(/\([^()]*\)/g, (FF => (FF = FF.slice(1, FF.length - 1), HF._HandleParenthesisContent(FF, jF)))) : HF._HandleParenthesisContent(FF, jF)) || "false" !== FF && HF.Eval(FF, jF)
      }
      static _HandleParenthesisContent(FF, jF) {
        let pF;
        jF = jF || (FF => "true" === FF);
        const oF = FF.split("||");
        for (const vF in oF)
          if (Object.prototype.hasOwnProperty.call(oF, vF)) {
            let FF = HF._SimplifyNegation(oF[vF].trim());
            const WF = FF.split("&&");
            if (WF.length > 1)
              for (let oF = 0; oF < WF.length; ++oF) {
                const vF = HF._SimplifyNegation(WF[oF].trim());
                if (pF = "true" !== vF && "false" !== vF ? "!" === vF[0] ? !jF(vF.substring(1)) : jF(vF) : "true" === vF, !pF) {
                  FF = "false";
                  break
                }
              }
            if (pF || "true" === FF) {
              pF = !0;
              break
            }
            pF = "true" !== FF && "false" !== FF ? "!" === FF[0] ? !jF(FF.substring(1)) : jF(FF) : "true" === FF
          } return pF ? "true" : "false"
      }
      static _SimplifyNegation(FF) {
        return "!true" === (FF = (FF = FF.replace(/^[\s!]+/, (FF => (FF = FF.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? FF = "false" : "!false" === FF && (FF = "true"), FF
      }
    }
    class oF {
      static EnableFor(FF) {
        FF._tags = FF._tags || {}, FF.hasTags = () => oF.HasTags(FF), FF.addTags = jF => oF.AddTagsTo(FF, jF), FF.removeTags = jF => oF.RemoveTagsFrom(FF, jF), FF.matchesTagsQuery = jF => oF.MatchesQuery(FF, jF)
      }
      static DisableFor(FF) {
        delete FF._tags, delete FF.hasTags, delete FF.addTags, delete FF.removeTags, delete FF.matchesTagsQuery
      }
      static HasTags(FF) {
        if (!FF._tags) return !1;
        const jF = FF._tags;
        for (const pF in jF)
          if (Object.prototype.hasOwnProperty.call(jF, pF)) return !0;
        return !1
      }
      static GetTags(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!FF._tags) return null;
        if (jF) {
          const jF = [];
          for (const pF in FF._tags) Object.prototype.hasOwnProperty.call(FF._tags, pF) && !0 === FF._tags[pF] && jF.push(pF);
          return jF.join(" ")
        }
        return FF._tags
      }
      static AddTagsTo(FF, jF) {
        if (!jF) return;
        if ("string" !== typeof jF) return;
        const pF = jF.split(" ");
        for (const HF of pF) oF._AddTagTo(FF, HF)
      }
      static _AddTagTo(FF, jF) {
        "" !== (jF = jF.trim()) && "true" !== jF && "false" !== jF && (jF.match(/[\s]/) || jF.match(/^([!]|([|]|[&]){2})/) || (oF.EnableFor(FF), FF._tags[jF] = !0))
      }
      static RemoveTagsFrom(FF, jF) {
        if (!oF.HasTags(FF)) return;
        const pF = jF.split(" ");
        for (const HF in pF) oF._RemoveTagFrom(FF, pF[HF])
      }
      static _RemoveTagFrom(FF, jF) {
        delete FF._tags[jF]
      }
      static MatchesQuery(FF, jF) {
        return void 0 === jF || ("" === jF ? oF.HasTags(FF) : HF.Eval(jF, (jF => oF.HasTags(FF) && FF._tags[jF])))
      }
    }
  },
  42950: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF
    });
    var HF = pF(42944),
      oF = pF(39429);
    class vF {
      constructor(FF) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new oF.d, this._scene = FF
      }
      _prepareBuffers() {
        if (this._vertexBuffers[HF.j.PositionKind]) return;
        const FF = [];
        FF.push(1, 1), FF.push(-1, 1), FF.push(-1, -1), FF.push(1, -1), this._vertexBuffers[HF.j.PositionKind] = new HF.j(this._scene.Gl(), FF, HF.j.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const FF = [];
        FF.push(0), FF.push(1), FF.push(2), FF.push(0), FF.push(2), FF.push(3), this._indexBuffer = this._scene.Gl().createIndexBuffer(FF)
      }
      _getActivePostProcesses(FF) {
        const jF = this._activePostProcesses;
        jF.length = 0;
        for (let pF = 0; pF < FF.length; pF++) {
          const HF = FF[pF];
          HF && jF.push(HF)
        }
        return jF
      }
      _rebuild() {
        const FF = this._vertexBuffers[HF.j.PositionKind];
        FF && (FF._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const pF = this._scene.activeCamera;
        return !!pF && (jF = jF || this._getActivePostProcesses(pF._postProcesses), !(!jF || 0 === jF.length || !this._scene.postProcessesEnabled) && (jF[0].activate(pF, FF, null !== jF && void 0 !== jF), !0))
      }
      directRender(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FF.length;
        const tF = this._scene.Gl();
        for (let KF = 0; KF < WF; KF++) {
          KF < FF.length - 1 ? FF[KF + 1].activate(this._scene.activeCamera || this._scene, jF?.texture) : (jF ? tF.bindFramebuffer(jF, HF, void 0, void 0, pF, oF) : vF || tF.restoreDefaultFramebuffer(), tF._debugInsertMarker?.(`post process ${FF[KF].name} output`));
          const WF = FF[KF],
            zF = WF.apply();
          zF && (WF.onBeforeRenderObservable.notifyObservers(zF), this._prepareBuffers(), tF.bindBuffers(this._vertexBuffers, this._indexBuffer, zF), tF.drawElementsType(0, 0, 6), WF.onAfterRenderObservable.notifyObservers(zF))
        }
        tF.setDepthBuffer(!0), tF.setDepthWrite(!0)
      }
      _finalizeFrame(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const vF = this._scene.activeCamera;
        if (!vF) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (HF = HF || this._getActivePostProcesses(vF._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const WF = this._scene.Gl();
        for (let tF = 0, KF = HF.length; tF < KF; tF++) {
          const zF = HF[tF];
          if (tF < KF - 1 ? zF._outputTexture = HF[tF + 1].activate(vF, jF?.texture) : (jF ? (WF.bindFramebuffer(jF, pF, void 0, void 0, oF), zF._outputTexture = jF) : (WF.restoreDefaultFramebuffer(), zF._outputTexture = null), WF._debugInsertMarker?.(`post process ${HF[tF].name} output`)), FF) break;
          const CF = zF.apply();
          CF && (zF.onBeforeRenderObservable.notifyObservers(CF), this._prepareBuffers(), WF.bindBuffers(this._vertexBuffers, this._indexBuffer, CF), WF.drawElementsType(0, 0, 6), zF.onAfterRenderObservable.notifyObservers(CF))
        }
        WF.setDepthBuffer(!0), WF.setDepthWrite(!0), WF.setAlphaMode(0)
      }
      dispose() {
        const FF = this._vertexBuffers[HF.j.PositionKind];
        FF && (FF.dispose(), this._vertexBuffers[HF.j.PositionKind] = null), this._indexBuffer && (this._scene.Gl()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  42967: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF
    });
    var HF = pF(42920),
      oF = pF(39410);
    const vF = [],
      WF = [];
    let tF = !1;

    function KF(FF, jF) {
      for (; FF.length < jF;) FF.push(void 0)
    }
    class zF {
      set opaqueSortCompareFn(FF) {
        this._opaqueSortCompareFn = FF || zF.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(FF) {
        this._alphaTestSortCompareFn = FF || zF.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(FF) {
        this._transparentSortCompareFn = FF || zF.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = FF, this._opaqueSubMeshes = new HF.e(256), this._transparentSubMeshes = new HF.e(256), this._alphaTestSubMeshes = new HF.e(256), this._depthOnlySubMeshes = new HF.e(256), this._particleSystems = new HF.e(256), this._spriteManagers = new HF.e(256), this._empty = !0, this._edgesRenderers = new HF.c(16), this.disableDepthPrePass = !1, this._scene = jF, this.opaqueSortCompareFn = pF, this.alphaTestSortCompareFn = oF, this.transparentSortCompareFn = vF
      }
      render(FF, jF, pF, HF) {
        let oF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          WF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          tF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          KF = arguments.length > 8 ? arguments[8] : void 0;
        if (FF) return void FF(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const zF = this._scene.Gl();
        oF && 0 !== this._depthOnlySubMeshes.length && (zF.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), zF.setColorWrite(!0)), vF && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), WF && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const CF = zF.getStencilBuffer();
        if (zF.setStencilBuffer(!1), jF && this._renderSprites(), pF && this._renderParticles(HF), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), tF && (KF || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (zF.setStencilBuffer(CF), KF) KF(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const FF = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            FF.length && this._renderTransparent(FF)
          } else this._renderTransparent(this._transparentSubMeshes);
          zF.setAlphaMode(0)
        }
        if (zF.setStencilBuffer(!1), vF && this._edgesRenderers.length) {
          for (let FF = 0; FF < this._edgesRenderers.length; FF++) this._edgesRenderers.data[FF].render();
          zF.setAlphaMode(0)
        }
        zF.setStencilBuffer(CF)
      }
      _renderOpaqueSorted(FF) {
        zF._RenderSorted(FF, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(FF) {
        zF._RenderSorted(FF, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(FF) {
        zF._RenderSorted(FF, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(FF, jF, pF, HF, vF) {
        let CF, qF = 0;
        const gF = pF ? pF.globalPosition : zF._ZeroVector;
        if (HF && jF !== zF.PainterSortCompare)
          for (; qF < FF.length; qF++) CF = FF.data[qF], CF._alphaIndex = CF.getMesh().alphaIndex, CF._distanceToCamera = oF.q.Distance(CF.KU().DKF.centerWorld, gF);
        const iF = FF.length;
        let lF = FF.data;
        const sF = iF !== lF.length && !tF;
        if (sF) {
          for (tF = !0, KF(WF, iF), qF = 0; qF < iF; qF++) WF[qF] = lF[qF];
          lF = WF
        } else iF !== lF.length && (lF = lF.slice(0, iF));
        try {
          jF && zF._StableSort(lF, iF, jF), zF._DrawSorted(lF, iF, HF, vF)
        } finally {
          sF && (WF.fill(void 0, 0, iF), tF = !1)
        }
      }
      static _DrawSorted(FF, jF, pF, HF) {
        let oF;
        const vF = FF[0].getMesh().TE();
        for (let WF = 0; WF < jF; WF++) {
          if (oF = FF[WF], vF._activeMeshesFrozenButKeepClipping && !oF.isInFrustum(vF._frustumPlanes)) continue;
          let jF = !1;
          if (pF) {
            const FF = oF.rl();
            if (FF && FF.needDepthPrePass && !HF) {
              jF = !0;
              const pF = FF.TE().Gl();
              pF.setColorWrite(!1), pF.setAlphaMode(0), oF.render(!1), pF.setColorWrite(!0)
            }
          }
          const tF = oF._renderingMesh;
          !jF && tF._renderRunFollower(oF, pF) || oF.render(pF)
        }
      }
      static _StableSort(FF, jF, pF) {
        for (let HF = 0; HF < jF; HF += 16) {
          const oF = Math.min(HF + 16, jF);
          for (let jF = HF + 1; jF < oF; jF++) {
            const oF = FF[jF];
            let vF = HF,
              WF = jF;
            for (; vF < WF;) {
              const jF = vF + WF >>> 1;
              pF(oF, FF[jF]) < 0 ? WF = jF : vF = jF + 1
            }
            for (let pF = jF; pF > vF; pF--) FF[pF] = FF[pF - 1];
            FF[vF] = oF
          }
        }
        if (!(jF <= 16)) {
          KF(vF, jF);
          try {
            let HF = FF,
              oF = vF;
            for (let FF = 16; FF < jF; FF *= 2) {
              for (let WF = 0; WF < jF; WF += 2 * FF) {
                const vF = Math.min(WF + FF, jF),
                  tF = Math.min(WF + 2 * FF, jF);
                let KF = WF,
                  zF = vF,
                  CF = WF;
                if (vF < tF && pF(HF[vF], HF[vF - 1]) < 0)
                  for (; KF < vF && zF < tF;) oF[CF++] = pF(HF[zF], HF[KF]) < 0 ? HF[zF++] : HF[KF++];
                for (; KF < vF;) oF[CF++] = HF[KF++];
                for (; zF < tF;) oF[CF++] = HF[zF++]
              }
              const vF = oF;
              oF = HF, HF = vF
            }
            if (HF !== FF)
              for (let pF = 0; pF < jF; pF++) FF[pF] = HF[pF]
          } finally {
            vF.fill(void 0, 0, jF)
          }
        }
      }
      static defaultTransparentSortCompare(FF, jF) {
        return FF._alphaIndex > jF._alphaIndex ? 1 : FF._alphaIndex < jF._alphaIndex ? -1 : zF.backToFrontSortCompare(FF, jF)
      }
      static backToFrontSortCompare(FF, jF) {
        return FF._distanceToCamera < jF._distanceToCamera ? 1 : FF._distanceToCamera > jF._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(FF, jF) {
        return FF._distanceToCamera < jF._distanceToCamera ? -1 : FF._distanceToCamera > jF._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(FF, jF) {
        const pF = FF.getMesh(),
          HF = jF.getMesh();
        return pF.material && HF.material ? pF.material.uniqueId - HF.material.uniqueId : pF.uniqueId - HF.uniqueId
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
      dispatch(FF, jF, pF) {
        void 0 === jF && (jF = FF.getMesh()), void 0 === pF && (pF = FF.rl()), null !== pF && void 0 !== pF && (pF.needAlphaBlendingForMesh(jF) ? this._transparentSubMeshes.push(FF) : pF.needAlphaTestingForMesh(jF) ? (pF.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(FF), this._alphaTestSubMeshes.push(FF)) : (pF.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(FF), this._opaqueSubMeshes.push(FF)), jF._renderingGroup = this, jF._edgesRenderer && jF.isEnabled() && jF.isVisible && jF._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(jF._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(FF) {
        this._spriteManagers.push(FF), this._empty = !1
      }
      dispatchParticles(FF) {
        this._particleSystems.push(FF), this._empty = !1
      }
      _renderParticles(FF) {
        if (0 === this._particleSystems.length) return;
        const jF = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let pF = 0; pF < this._particleSystems.length; pF++) {
          const HF = this._particleSystems.data[pF];
          if (0 === (jF && jF.layerMask & HF.layerMask)) continue;
          const oF = HF.emitter;
          oF.position && FF && -1 === FF.indexOf(oF) || this._scene._activeParticles.addCount(HF.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const FF = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let jF = 0; jF < this._spriteManagers.length; jF++) {
          const pF = this._spriteManagers.data[jF];
          0 !== (FF && FF.layerMask & pF.layerMask) && pF.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    zF._ZeroVector = oF.q.Zero()
  },
  42961: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(42967);
    class oF {}
    class vF {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(FF) {
        this._disableDepthPrePass = FF;
        for (const jF of this._renderingGroups) jF.disableDepthPrePass = FF
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(FF) {
        FF !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = FF, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const FF of this._scene.meshes)
          if (FF.hY)
            for (const jF of FF.hY) jF._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const FF of this._scene.spriteManagers) FF._wasDispatched = !1;
        for (const FF of this._scene.bY) FF._wasDispatched = !1
      }
      constructor(FF) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new oF, this._maintainStateBetweenFrames = !1, this._scene = FF;
        for (let jF = vF.MIN_RENDERINGGROUPS; jF < vF.MAX_RENDERINGGROUPS; jF++) this._autoClearDepthStencil[jF] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(FF) {
        const jF = FF || 0;
        return this._prepareRenderingGroup(jF), this._renderingGroups[jF]
      }
      _clearDepthStencilBuffer() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.Gl().clear(null, !1, FF, jF), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(FF, jF, pF, HF) {
        let oF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          WF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          tF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          KF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          zF = arguments.length > 8 ? arguments[8] : void 0,
          CF = arguments.length > 9 ? arguments[9] : void 0;
        const qF = this._renderingGroupInfo;
        qF.CZ = this._scene, qF.camera = this._scene.activeCamera, qF.renderingManager = this;
        const gF = CF ?? this._scene.spriteManagers;
        if (gF && HF)
          for (let vF = 0; vF < gF.length; vF++) {
            const FF = gF[vF];
            this.dispatchSprites(FF)
          }
        for (let iF = vF.MIN_RENDERINGGROUPS; iF < vF.MAX_RENDERINGGROUPS; iF++) {
          this._depthStencilBufferAlreadyCleaned = iF === vF.MIN_RENDERINGGROUPS;
          const CF = this._renderingGroups[iF];
          if (!CF || CF._empty) continue;
          const gF = 1 << iF;
          if (qF.renderingGroupId = iF, this._scene.onBeforeRenderingGroupObservable.notifyObservers(qF, gF), vF.AUTOCLEAR) {
            const FF = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(iF) : this._autoClearDepthStencil[iF];
            FF && FF.autoClear && this._clearDepthStencilBuffer(FF.depth, FF.stencil)
          }
          for (let FF = 0, jF = this._scene._beforeRenderingGroupDrawStage; FF < jF.length; FF++) {
            jF[FF].action(iF)
          }
          CF.render(FF, HF, pF, jF, oF, WF, tF, KF, zF);
          for (let FF = 0, jF = this._scene._afterRenderingGroupDrawStage; FF < jF.length; FF++) {
            jF[FF].action(iF)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(qF, gF)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let FF = vF.MIN_RENDERINGGROUPS; FF < vF.MAX_RENDERINGGROUPS; FF++) {
            const jF = this._renderingGroups[FF];
            jF && jF.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let FF = vF.MIN_RENDERINGGROUPS; FF < vF.MAX_RENDERINGGROUPS; FF++) {
            const jF = this._renderingGroups[FF];
            jF && jF.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let FF = vF.MIN_RENDERINGGROUPS; FF < vF.MAX_RENDERINGGROUPS; FF++) {
          const jF = this._renderingGroups[FF];
          jF && jF.dispose()
        }
      }
      _prepareRenderingGroup(FF) {
        void 0 === this._renderingGroups[FF] && (this._renderingGroups[FF] = new HF.d(FF, this._scene, this._customOpaqueSortCompareFn[FF], this._customAlphaTestSortCompareFn[FF], this._customTransparentSortCompareFn[FF]), this._renderingGroups[FF].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(FF) {
        this.maintainStateBetweenFrames && FF._wasDispatched || (FF._wasDispatched = !0, this.getRenderingGroup(FF.renderingGroupId).dispatchSprites(FF))
      }
      dispatchParticles(FF) {
        this.maintainStateBetweenFrames && FF._wasDispatched || (FF._wasDispatched = !0, this.getRenderingGroup(FF.renderingGroupId).dispatchParticles(FF))
      }
      dispatch(FF, jF, pF) {
        void 0 === jF && (jF = FF.getMesh()), this.maintainStateBetweenFrames && FF._wasDispatched || (FF._wasDispatched = !0, this.getRenderingGroup(jF.renderingGroupId).dispatch(FF, jF, pF))
      }
      setRenderingOrder(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[FF] = jF, this._customAlphaTestSortCompareFn[FF] = pF, this._customTransparentSortCompareFn[FF] = HF, this._renderingGroups[FF]) {
          const jF = this._renderingGroups[FF];
          jF.opaqueSortCompareFn = this._customOpaqueSortCompareFn[FF], jF.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[FF], jF.transparentSortCompareFn = this._customTransparentSortCompareFn[FF]
        }
      }
      setRenderingAutoClearDepthStencil(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[FF] = {
          autoClear: jF,
          depth: pF,
          stencil: HF
        }
      }
      getAutoClearDepthStencilSetup(FF) {
        return this._autoClearDepthStencil[FF]
      }
    }
    vF.MAX_RENDERINGGROUPS = 4, vF.MIN_RENDERINGGROUPS = 0, vF.AUTOCLEAR = !0
  },
  42722: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    class HF {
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
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[jF] !== FF && (FF ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[jF] = FF, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(FF, jF, pF, HF) {
        this._blendConstants[0] === FF && this._blendConstants[1] === jF && this._blendConstants[2] === pF && this._blendConstants[3] === HF || (this._blendConstants[0] = FF, this._blendConstants[1] = jF, this._blendConstants[2] = pF, this._blendConstants[3] = HF, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(FF, jF, pF, HF) {
        const oF = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[oF + 0] === FF && this._blendFunctionParameters[oF + 1] === jF && this._blendFunctionParameters[oF + 2] === pF && this._blendFunctionParameters[oF + 3] === HF || (this._blendFunctionParameters[oF + 0] = FF, this._blendFunctionParameters[oF + 1] = jF, this._blendFunctionParameters[oF + 2] = pF, this._blendFunctionParameters[oF + 3] = HF, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(FF, jF) {
        const pF = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[pF + 0] === FF && this._blendEquationParameters[pF + 1] === jF || (this._blendEquationParameters[pF + 0] = FF, this._blendEquationParameters[pF + 1] = jF, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== jF && (this._numTargets = jF, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== pF && (this._blendDisabledTargetsMask = pF, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (FF.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === jF || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (jF > 1 && 0 !== pF && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & pF) ? FF.enable(FF.BLEND) : FF.disable(FF.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (FF.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (FF.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const HF = FF;
        if (this._isAlphaBlendDirty) {
          for (let oF = 0; oF < jF; oF++) {
            const jF = oF < this._numTargetEnabled ? oF : 0;
            this._alphaBlend[jF] && 0 === (pF & 1 << oF) ? HF.enableIndexed(FF.BLEND, oF) : HF.disableIndexed(FF.BLEND, oF)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let FF = 0; FF < jF; FF++) {
            const jF = FF < this._numTargetEnabled ? 4 * FF : 0;
            HF.blendFuncSeparateIndexed(FF, this._blendFunctionParameters[jF + 0], this._blendFunctionParameters[jF + 1], this._blendFunctionParameters[jF + 2], this._blendFunctionParameters[jF + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let FF = 0; FF < jF; FF++) {
            const jF = FF < this._numTargetEnabled ? 2 * FF : 0;
            HF.blendEquationSeparateIndexed(FF, this._blendEquationParameters[jF + 0], this._blendEquationParameters[jF + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(FF, jF) {
        let pF = 32774;
        switch (FF) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, jF);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, jF);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, jF);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, jF);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, jF);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, jF);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, jF);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, jF);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, jF);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, jF);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, jF);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, jF);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, jF);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, jF);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, jF);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, jF);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, jF), pF = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, jF), pF = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, jF);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, jF)
        }
        this.setAlphaEquationParameters(pF, pF, jF)
      }
    }
  },
  42991: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    class HF {}
    HF._IsPickingAvailable = !1
  },
  42907: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tp,
      e: () => vp
    });
    var HF = pF(42910),
      oF = pF(42701),
      vF = pF(42717),
      WF = pF(39429),
      tF = pF(42920);
    class KF {
      constructor() {
        this._count = 0, this._data = {}
      }
      wT(FF) {
        this.clear(), FF.forEach(((FF, jF) => this.add(FF, jF)))
      }
      get(FF) {
        const jF = this._data[FF];
        if (void 0 !== jF) return jF
      }
      getOrAddWithFactory(FF, jF) {
        let pF = this.get(FF);
        return void 0 !== pF || (pF = jF(FF), pF && this.add(FF, pF)), pF
      }
      getOrAdd(FF, jF) {
        const pF = this.get(FF);
        return void 0 !== pF ? pF : (this.add(FF, jF), jF)
      }
      contains(FF) {
        return void 0 !== this._data[FF]
      }
      add(FF, jF) {
        return void 0 === this._data[FF] && (this._data[FF] = jF, ++this._count, !0)
      }
      set(FF, jF) {
        return void 0 !== this._data[FF] && (this._data[FF] = jF, !0)
      }
      getAndRemove(FF) {
        const jF = this.get(FF);
        return void 0 !== jF ? (delete this._data[FF], --this._count, jF) : null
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
        for (const jF in this._data) {
          FF(jF, this._data[jF])
        }
      }
      first(FF) {
        for (const jF in this._data) {
          const pF = FF(jF, this._data[jF]);
          if (pF) return pF
        }
        return null
      }
    }
    var zF = pF(42838),
      CF = pF(39410),
      qF = pF(42922),
      gF = pF(42934),
      iF = pF(42938);
    class lF {
      constructor(FF, jF, pF, HF, oF, vF) {
        this.source = FF, this.pointerX = jF, this.pointerY = pF, this.meshUnderPointer = HF, this.sourceEvent = oF, this.additionalData = vF
      }
      static CreateNew(FF, jF, pF) {
        const HF = FF.TE();
        return new lF(FF, HF.pointerX, HF.pointerY, HF.meshUnderPointer || FF, jF, pF)
      }
      static CreateNewFromSprite(FF, jF, pF, HF) {
        return new lF(FF, jF.pointerX, jF.pointerY, jF.meshUnderPointer, pF, HF)
      }
      static CreateNewFromScene(FF, jF) {
        return new lF(null, FF.pointerX, FF.pointerY, FF.meshUnderPointer, jF)
      }
      static CreateNewFromPrimitive(FF, jF, pF, HF) {
        return new lF(FF, jF.x, jF.y, null, pF, HF)
      }
    }
    var sF = pF(42950),
      ZF = pF(42959),
      yF = pF(42961),
      JF = pF(42972),
      RF = pF(42680),
      DF = pF(39427),
      hF = pF(42697),
      bF = pF(42975);
    class OF {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const FF in OF.Triggers)
          if (Object.prototype.hasOwnProperty.call(OF.Triggers, FF)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const FF in OF.Triggers)
          if (Object.prototype.hasOwnProperty.call(OF.Triggers, FF)) {
            const jF = parseInt(FF);
            if (jF >= 1 && jF <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(FF) {
        for (const jF in OF.Triggers)
          if (Object.prototype.hasOwnProperty.call(OF.Triggers, jF)) {
            if (parseInt(jF) === FF) return !0
          } return !1
      }
    }
    OF.Triggers = {};
    var YF, XF, QF, mF, IF, MF, TF, LF = pF(42978);
    ! function(FF) {
      FF[FF.Generic = 0] = "Generic", FF[FF.Keyboard = 1] = "Keyboard", FF[FF.Mouse = 2] = "Mouse", FF[FF.Touch = 3] = "Touch", FF[FF.DualShock = 4] = "DualShock", FF[FF.Xbox = 5] = "Xbox", FF[FF.Switch = 6] = "Switch", FF[FF.DualSense = 7] = "DualSense"
    }(YF || (YF = {})),
    function(FF) {
      FF[FF.Horizontal = 0] = "Horizontal", FF[FF.Vertical = 1] = "Vertical", FF[FF.LeftClick = 2] = "LeftClick", FF[FF.MiddleClick = 3] = "MiddleClick", FF[FF.RightClick = 4] = "RightClick", FF[FF.BrowserBack = 5] = "BrowserBack", FF[FF.BrowserForward = 6] = "BrowserForward", FF[FF.MouseWheelX = 7] = "MouseWheelX", FF[FF.MouseWheelY = 8] = "MouseWheelY", FF[FF.MouseWheelZ = 9] = "MouseWheelZ", FF[FF.Move = 12] = "Move"
    }(XF || (XF = {})),
    function(FF) {
      FF[FF.Horizontal = 0] = "Horizontal", FF[FF.Vertical = 1] = "Vertical", FF[FF.LeftClick = 2] = "LeftClick", FF[FF.MiddleClick = 3] = "MiddleClick", FF[FF.RightClick = 4] = "RightClick", FF[FF.BrowserBack = 5] = "BrowserBack", FF[FF.BrowserForward = 6] = "BrowserForward", FF[FF.MouseWheelX = 7] = "MouseWheelX", FF[FF.MouseWheelY = 8] = "MouseWheelY", FF[FF.MouseWheelZ = 9] = "MouseWheelZ", FF[FF.DeltaHorizontal = 10] = "DeltaHorizontal", FF[FF.DeltaVertical = 11] = "DeltaVertical"
    }(QF || (QF = {})),
    function(FF) {
      FF[FF.Cross = 0] = "Cross", FF[FF.Circle = 1] = "Circle", FF[FF.Square = 2] = "Square", FF[FF.Triangle = 3] = "Triangle", FF[FF.L1 = 4] = "L1", FF[FF.R1 = 5] = "R1", FF[FF.L2 = 6] = "L2", FF[FF.R2 = 7] = "R2", FF[FF.Share = 8] = "Share", FF[FF.Options = 9] = "Options", FF[FF.L3 = 10] = "L3", FF[FF.R3 = 11] = "R3", FF[FF.DPadUp = 12] = "DPadUp", FF[FF.DPadDown = 13] = "DPadDown", FF[FF.DPadLeft = 14] = "DPadLeft", FF[FF.DPadRight = 15] = "DPadRight", FF[FF.Home = 16] = "Home", FF[FF.TouchPad = 17] = "TouchPad", FF[FF.LStickXAxis = 18] = "LStickXAxis", FF[FF.LStickYAxis = 19] = "LStickYAxis", FF[FF.RStickXAxis = 20] = "RStickXAxis", FF[FF.RStickYAxis = 21] = "RStickYAxis"
    }(mF || (mF = {})),
    function(FF) {
      FF[FF.Cross = 0] = "Cross", FF[FF.Circle = 1] = "Circle", FF[FF.Square = 2] = "Square", FF[FF.Triangle = 3] = "Triangle", FF[FF.L1 = 4] = "L1", FF[FF.R1 = 5] = "R1", FF[FF.L2 = 6] = "L2", FF[FF.R2 = 7] = "R2", FF[FF.Create = 8] = "Create", FF[FF.Options = 9] = "Options", FF[FF.L3 = 10] = "L3", FF[FF.R3 = 11] = "R3", FF[FF.DPadUp = 12] = "DPadUp", FF[FF.DPadDown = 13] = "DPadDown", FF[FF.DPadLeft = 14] = "DPadLeft", FF[FF.DPadRight = 15] = "DPadRight", FF[FF.Home = 16] = "Home", FF[FF.TouchPad = 17] = "TouchPad", FF[FF.LStickXAxis = 18] = "LStickXAxis", FF[FF.LStickYAxis = 19] = "LStickYAxis", FF[FF.RStickXAxis = 20] = "RStickXAxis", FF[FF.RStickYAxis = 21] = "RStickYAxis"
    }(IF || (IF = {})),
    function(FF) {
      FF[FF.A = 0] = "A", FF[FF.B = 1] = "B", FF[FF.X = 2] = "X", FF[FF.Y = 3] = "Y", FF[FF.LB = 4] = "LB", FF[FF.RB = 5] = "RB", FF[FF.LT = 6] = "LT", FF[FF.RT = 7] = "RT", FF[FF.Back = 8] = "Back", FF[FF.Start = 9] = "Start", FF[FF.LS = 10] = "LS", FF[FF.RS = 11] = "RS", FF[FF.DPadUp = 12] = "DPadUp", FF[FF.DPadDown = 13] = "DPadDown", FF[FF.DPadLeft = 14] = "DPadLeft", FF[FF.DPadRight = 15] = "DPadRight", FF[FF.Home = 16] = "Home", FF[FF.LStickXAxis = 17] = "LStickXAxis", FF[FF.LStickYAxis = 18] = "LStickYAxis", FF[FF.RStickXAxis = 19] = "RStickXAxis", FF[FF.RStickYAxis = 20] = "RStickYAxis"
    }(MF || (MF = {})),
    function(FF) {
      FF[FF.B = 0] = "B", FF[FF.A = 1] = "A", FF[FF.Y = 2] = "Y", FF[FF.X = 3] = "X", FF[FF.L = 4] = "L", FF[FF.R = 5] = "R", FF[FF.ZL = 6] = "ZL", FF[FF.ZR = 7] = "ZR", FF[FF.Minus = 8] = "Minus", FF[FF.Plus = 9] = "Plus", FF[FF.LS = 10] = "LS", FF[FF.RS = 11] = "RS", FF[FF.DPadUp = 12] = "DPadUp", FF[FF.DPadDown = 13] = "DPadDown", FF[FF.DPadLeft = 14] = "DPadLeft", FF[FF.DPadRight = 15] = "DPadRight", FF[FF.Home = 16] = "Home", FF[FF.Capture = 17] = "Capture", FF[FF.LStickXAxis = 18] = "LStickXAxis", FF[FF.LStickYAxis = 19] = "LStickYAxis", FF[FF.RStickXAxis = 20] = "RStickXAxis", FF[FF.RStickYAxis = 21] = "RStickYAxis"
    }(TF || (TF = {}));
    var xF = pF(42983);
    class fF {
      static CreateDeviceEvent(FF, jF, pF, HF, oF, vF, WF) {
        switch (FF) {
          case YF.Keyboard:
            return this._CreateKeyboardEvent(pF, HF, oF, vF);
          case YF.Mouse:
            if (pF === XF.MouseWheelX || pF === XF.MouseWheelY || pF === XF.MouseWheelZ) return this._CreateWheelEvent(FF, jF, pF, HF, oF, vF);
          case YF.Touch:
            return this._CreatePointerEvent(FF, jF, pF, HF, oF, vF, WF);
          default:
            throw `Unable to generate event for device ${YF[FF]}`
        }
      }
      static _CreatePointerEvent(FF, jF, pF, HF, oF, vF, WF) {
        const tF = this._CreateMouseEvent(FF, jF, pF, HF, oF, vF);
        FF === YF.Mouse ? (tF.deviceType = YF.Mouse, tF.pointerId = 1, tF.pointerType = "mouse") : (tF.deviceType = YF.Touch, tF.pointerId = WF ?? jF, tF.pointerType = "touch");
        let KF = 0;
        return KF += oF.pollInput(FF, jF, XF.LeftClick), KF += 2 * oF.pollInput(FF, jF, XF.RightClick), KF += 4 * oF.pollInput(FF, jF, XF.MiddleClick), tF.buttons = KF, pF === XF.Move ? tF.type = "pointermove" : pF >= XF.LeftClick && pF <= XF.RightClick && (tF.type = 1 === HF ? "pointerdown" : "pointerup", tF.button = pF - 2), tF
      }
      static _CreateWheelEvent(FF, jF, pF, HF, oF, vF) {
        const WF = this._CreateMouseEvent(FF, jF, pF, HF, oF, vF);
        switch (WF.pointerId = 1, WF.type = "wheel", WF.deltaMode = xF.e.DOM_DELTA_PIXEL, WF.deltaX = 0, WF.deltaY = 0, WF.deltaZ = 0, pF) {
          case XF.MouseWheelX:
            WF.deltaX = HF;
            break;
          case XF.MouseWheelY:
            WF.deltaY = HF;
            break;
          case XF.MouseWheelZ:
            WF.deltaZ = HF
        }
        return WF
      }
      static _CreateMouseEvent(FF, jF, pF, HF, oF, vF) {
        const WF = this._CreateEvent(vF),
          tF = oF.pollInput(FF, jF, XF.Horizontal),
          KF = oF.pollInput(FF, jF, XF.Vertical);
        return vF ? (WF.movementX = 0, WF.movementY = 0, WF.offsetX = WF.movementX - vF.getBoundingClientRect().x, WF.offsetY = WF.movementY - vF.getBoundingClientRect().y) : (WF.movementX = oF.pollInput(FF, jF, 10), WF.movementY = oF.pollInput(FF, jF, 11), WF.offsetX = 0, WF.offsetY = 0), this._CheckNonCharacterKeys(WF, oF), WF.clientX = tF, WF.clientY = KF, WF.x = tF, WF.y = KF, WF.deviceType = FF, WF.deviceSlot = jF, WF.inputIndex = pF, WF
      }
      static _CreateKeyboardEvent(FF, jF, pF, HF) {
        const oF = this._CreateEvent(HF);
        return this._CheckNonCharacterKeys(oF, pF), oF.deviceType = YF.Keyboard, oF.deviceSlot = 0, oF.inputIndex = FF, oF.type = 1 === jF ? "keydown" : "keyup", oF.key = String.fromCharCode(FF), oF.keyCode = FF, oF
      }
      static _CheckNonCharacterKeys(FF, jF) {
        const pF = jF.isDeviceAvailable(YF.Keyboard),
          HF = pF && 1 === jF.pollInput(YF.Keyboard, 0, 18),
          oF = pF && 1 === jF.pollInput(YF.Keyboard, 0, 17),
          vF = pF && (1 === jF.pollInput(YF.Keyboard, 0, 91) || 1 === jF.pollInput(YF.Keyboard, 0, 92) || 1 === jF.pollInput(YF.Keyboard, 0, 93)),
          WF = pF && 1 === jF.pollInput(YF.Keyboard, 0, 16);
        FF.altKey = HF, FF.ctrlKey = oF, FF.metaKey = vF, FF.shiftKey = WF
      }
      static _CreateEvent(FF) {
        const jF = {
          preventDefault: () => {}
        };
        return jF.target = FF, jF
      }
    }
    class aF {
      constructor(FF, jF, pF) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(FF, jF, ((FF, jF, HF, oF) => {
          const vF = fF.CreateDeviceEvent(FF, jF, HF, oF, this);
          pF(FF, jF, vF)
        })) : this._createDummyNativeInput()
      }
      pollInput(FF, jF, pF) {
        return this._nativeInput.pollInput(FF, jF, pF)
      }
      isDeviceAvailable(FF) {
        return FF === YF.Mouse || FF === YF.Touch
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
    const VF = Object.keys(XF).length / 2;
    class EF {
      constructor(FF, jF, pF, oF) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = HF.l.IsSafari(), this._usingMacOs = (0, RF.j)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = FF => {}, this._keyboardUpEvent = FF => {}, this._keyboardBlurEvent = FF => {}, this._pointerMoveEvent = FF => {}, this._pointerDownEvent = FF => {}, this._pointerUpEvent = FF => {}, this._pointerCancelEvent = FF => {}, this._pointerCancelTouch = FF => {}, this._pointerLeaveEvent = FF => {}, this._pointerWheelEvent = FF => {}, this._pointerBlurEvent = FF => {}, this._pointerMacOsChromeOutEvent = FF => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, RF.j)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, RF.j)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = FF => {}, this._gamepadDisconnectedEvent = FF => {}, this._eventPrefix = HF.l.GetPointerPrefix(FF), this._engine = FF, this._onDeviceConnected = jF, this._onDeviceDisconnected = pF, this._onInputChanged = oF, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(FF, jF, pF) {
        const oF = this._inputs[FF][jF];
        if (!oF) throw `Unable to find device ${YF[FF]}`;
        FF >= YF.DualShock && FF <= YF.DualSense && this._updateDevice(FF, jF, pF);
        const vF = oF[pF];
        if (void 0 === vF) throw `Unable to find input ${pF} for device ${YF[FF]} in slot ${jF}`;
        return pF === XF.Move && HF.l.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), vF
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
                for (const jF in FF) {
                  const pF = FF[+jF];
                  if (pF)
                    for (let FF = 0; FF < pF.length; FF++) pF[FF] = 0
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
          for (const jF of FF) jF && this._addGamePad(jF)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(YF.Mouse, 0, 0, 0)
      }
      _addGamePad(FF) {
        const jF = this._getGamepadDeviceType(FF.id),
          pF = FF.index;
        this._gamepads = this._gamepads || new Array(FF.index + 1), this._registerDevice(jF, pF, FF.buttons.length + FF.axes.length), this._gamepads[pF] = jF
      }
      _addPointerDevice(FF, jF, pF, HF) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(FF, jF, VF);
        const oF = this._inputs[FF][jF];
        oF[0] = pF, oF[1] = HF
      }
      _registerDevice(FF, jF, pF) {
        if (void 0 === jF) throw `Unable to register device ${YF[FF]} to undefined slot.`;
        if (this._inputs[FF] || (this._inputs[FF] = {}), !this._inputs[FF][jF]) {
          const HF = new Array(pF);
          HF.fill(0), this._inputs[FF][jF] = HF, this._onDeviceConnected(FF, jF)
        }
      }
      _unregisterDevice(FF, jF) {
        this._inputs[FF][jF] && (delete this._inputs[FF][jF], this._onDeviceDisconnected(FF, jF))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = FF => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(YF.Keyboard, 0, 255));
          const jF = this._inputs[YF.Keyboard][0];
          if (jF) {
            jF[FF.keyCode] = 1;
            const pF = FF;
            pF.inputIndex = FF.keyCode, this._usingMacOs && FF.metaKey && "Meta" !== FF.key && (this._metaKeys.includes(FF.keyCode) || this._metaKeys.push(FF.keyCode)), this._onInputChanged(YF.Keyboard, 0, pF)
          }
        }, this._keyboardUpEvent = FF => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(YF.Keyboard, 0, 255));
          const jF = this._inputs[YF.Keyboard][0];
          if (jF) {
            jF[FF.keyCode] = 0;
            const pF = FF;
            if (pF.inputIndex = FF.keyCode, this._usingMacOs && "Meta" === FF.key && this._metaKeys.length > 0) {
              for (const FF of this._metaKeys) {
                const pF = fF.CreateDeviceEvent(YF.Keyboard, 0, FF, 0, this, this._elementToAttachTo);
                jF[FF] = 0, this._onInputChanged(YF.Keyboard, 0, pF)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(YF.Keyboard, 0, pF)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const FF = this._inputs[YF.Keyboard][0];
            for (let jF = 0; jF < FF.length; jF++)
              if (0 !== FF[jF]) {
                FF[jF] = 0;
                const pF = fF.CreateDeviceEvent(YF.Keyboard, 0, jF, 0, this, this._elementToAttachTo);
                this._onInputChanged(YF.Keyboard, 0, pF)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, RF.j)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let HF = 0; HF < this._maxTouchPoints; HF++) this._activeTouchIds[HF] = -1;
        this._pointerMoveEvent = FF => {
          const jF = this._getPointerType(FF);
          let pF = jF === YF.Mouse ? 0 : this._activeTouchIds.indexOf(FF.pointerId);
          if (jF === YF.Touch && -1 === pF) {
            if (0 === FF.buttons) return;
            const oF = this._activeTouchIds.indexOf(-1);
            if (!(oF >= 0)) return void HF.l.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            pF = oF, this._activeTouchIds[oF] = FF.pointerId, this._onDeviceConnected(jF, pF)
          }
          this._inputs[jF] || (this._inputs[jF] = {}), this._inputs[jF][pF] || this._addPointerDevice(jF, pF, FF.clientX, FF.clientY);
          const oF = this._inputs[jF][pF];
          if (oF) {
            const HF = FF;
            HF.inputIndex = XF.Move, oF[XF.Horizontal] = FF.clientX, oF[XF.Vertical] = FF.clientY, jF === YF.Touch && 0 === oF[XF.LeftClick] && (oF[XF.LeftClick] = 1), void 0 === FF.pointerId && (FF.pointerId = this._mouseId), this._onInputChanged(jF, pF, HF), this._usingSafari || -1 === FF.button || (HF.inputIndex = FF.button + 2, oF[FF.button + 2] = oF[FF.button + 2] ? 0 : 1, this._onInputChanged(jF, pF, HF))
          }
        }, this._pointerDownEvent = FF => {
          const jF = this._getPointerType(FF);
          let pF = jF === YF.Mouse ? 0 : FF.pointerId;
          if (jF === YF.Touch) {
            let jF = this._activeTouchIds.indexOf(FF.pointerId);
            if (-1 === jF && (jF = this._activeTouchIds.indexOf(-1)), !(jF >= 0)) return void HF.l.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            pF = jF, this._activeTouchIds[jF] = FF.pointerId
          }
          this._inputs[jF] || (this._inputs[jF] = {}), this._inputs[jF][pF] ? jF === YF.Touch && this._onDeviceConnected(jF, pF) : this._addPointerDevice(jF, pF, FF.clientX, FF.clientY);
          const oF = this._inputs[jF][pF];
          if (oF) {
            const HF = oF[XF.Horizontal],
              WF = oF[XF.Vertical];
            if (jF === YF.Mouse) {
              if (void 0 === FF.pointerId && (FF.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (vF) {}
            } else if (FF.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(FF.pointerId)
            } catch (vF) {}
            oF[XF.Horizontal] = FF.clientX, oF[XF.Vertical] = FF.clientY, oF[FF.button + 2] = 1;
            const tF = FF;
            tF.inputIndex = FF.button + 2, this._onInputChanged(jF, pF, tF), HF === FF.clientX && WF === FF.clientY || (tF.inputIndex = XF.Move, this._onInputChanged(jF, pF, tF))
          }
        }, this._pointerUpEvent = FF => {
          const jF = this._getPointerType(FF),
            pF = jF === YF.Mouse ? 0 : this._activeTouchIds.indexOf(FF.pointerId);
          if (jF === YF.Touch) {
            if (-1 === pF) return;
            this._activeTouchIds[pF] = -1
          }
          const HF = this._inputs[jF]?.[pF];
          let oF = FF.button,
            vF = HF && 0 !== HF[oF + 2];
          if (!vF && this._isUsingFirefox && this._usingMacOs && HF && (oF = 2 === oF ? 0 : 2, vF = 0 !== HF[oF + 2]), vF) {
            const vF = HF[XF.Horizontal],
              WF = HF[XF.Vertical];
            HF[XF.Horizontal] = FF.clientX, HF[XF.Vertical] = FF.clientY, HF[oF + 2] = 0;
            const tF = FF;
            void 0 === FF.pointerId && (FF.pointerId = this._mouseId), vF === FF.clientX && WF === FF.clientY || (tF.inputIndex = XF.Move, this._onInputChanged(jF, pF, tF)), tF.inputIndex = oF + 2, jF === YF.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : FF.pointerId && this._elementToAttachTo.hasPointerCapture?.(FF.pointerId) && this._elementToAttachTo.releasePointerCapture(FF.pointerId), this._onInputChanged(jF, pF, tF), jF === YF.Touch && this._onDeviceDisconnected(jF, pF)
          }
        }, this._pointerCancelTouch = FF => {
          const jF = this._activeTouchIds.indexOf(FF);
          if (-1 === jF) return;
          this._elementToAttachTo.hasPointerCapture?.(FF) && this._elementToAttachTo.releasePointerCapture(FF), this._inputs[YF.Touch][jF][XF.LeftClick] = 0;
          const pF = fF.CreateDeviceEvent(YF.Touch, jF, XF.LeftClick, 0, this, this._elementToAttachTo, FF);
          this._onInputChanged(YF.Touch, jF, pF), this._activeTouchIds[jF] = -1, this._onDeviceDisconnected(YF.Touch, jF)
        }, this._pointerCancelEvent = FF => {
          if ("mouse" === FF.pointerType) {
            const FF = this._inputs[YF.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let jF = XF.LeftClick; jF <= XF.BrowserForward; jF++)
              if (1 === FF[jF]) {
                FF[jF] = 0;
                const pF = fF.CreateDeviceEvent(YF.Mouse, 0, jF, 0, this, this._elementToAttachTo);
                this._onInputChanged(YF.Mouse, 0, pF)
              }
          } else this._pointerCancelTouch(FF.pointerId)
        }, this._pointerLeaveEvent = FF => {
          "pen" === FF.pointerType && this._pointerCancelTouch(FF.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let FF = !1;
        const jF = function() {};
        try {
          const pF = Object.defineProperty({}, "passive", {
            get: function() {
              FF = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", jF, pF), this._elementToAttachTo.removeEventListener("test", jF, pF)
        } catch (pF) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(YF.Mouse)) {
            const FF = this._inputs[YF.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let jF = XF.LeftClick; jF <= XF.BrowserForward; jF++)
              if (1 === FF[jF]) {
                FF[jF] = 0;
                const pF = fF.CreateDeviceEvent(YF.Mouse, 0, jF, 0, this, this._elementToAttachTo);
                this._onInputChanged(YF.Mouse, 0, pF)
              }
          }
          if (this.isDeviceAvailable(YF.Touch)) {
            const FF = this._inputs[YF.Touch];
            for (let jF = 0; jF < this._activeTouchIds.length; jF++) {
              const pF = this._activeTouchIds[jF];
              if (this._elementToAttachTo.hasPointerCapture?.(pF) && this._elementToAttachTo.releasePointerCapture(pF), -1 !== pF && 1 === FF[jF]?.[XF.LeftClick]) {
                FF[jF][XF.LeftClick] = 0;
                const HF = fF.CreateDeviceEvent(YF.Touch, jF, XF.LeftClick, 0, this, this._elementToAttachTo, pF);
                this._onInputChanged(YF.Touch, jF, HF), this._activeTouchIds[jF] = -1, this._onDeviceDisconnected(YF.Touch, jF)
              }
            }
          }
        }, this._pointerWheelEvent = FF => {
          const jF = YF.Mouse;
          this._inputs[jF] || (this._inputs[jF] = []), this._inputs[jF][0] || (this._pointerActive = !0, this._registerDevice(jF, 0, VF));
          const pF = this._inputs[jF][0];
          if (pF) {
            pF[XF.MouseWheelX] = FF.deltaX || 0, pF[XF.MouseWheelY] = FF.deltaY || FF.wheelDelta || 0, pF[XF.MouseWheelZ] = FF.deltaZ || 0;
            const HF = FF;
            void 0 === FF.pointerId && (FF.pointerId = this._mouseId), 0 !== pF[XF.MouseWheelX] && (HF.inputIndex = XF.MouseWheelX, this._onInputChanged(jF, 0, HF)), 0 !== pF[XF.MouseWheelY] && (HF.inputIndex = XF.MouseWheelY, this._onInputChanged(jF, 0, HF)), 0 !== pF[XF.MouseWheelZ] && (HF.inputIndex = XF.MouseWheelZ, this._onInputChanged(jF, 0, HF))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = FF => {
          FF.buttons > 1 && this._pointerCancelEvent(FF)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!FF && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(YF.Mouse)) {
            const FF = this._inputs[YF.Mouse][0];
            FF[XF.MouseWheelX] = 0, FF[XF.MouseWheelY] = 0, FF[XF.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = FF => {
          this._addGamePad(FF.gamepad)
        }, this._gamepadDisconnectedEvent = FF => {
          if (this._gamepads) {
            const jF = this._getGamepadDeviceType(FF.gamepad.id),
              pF = FF.gamepad.index;
            this._unregisterDevice(jF, pF), delete this._gamepads[pF]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(FF, jF, pF) {
        const HF = navigator.getGamepads()[jF];
        if (HF && FF === this._gamepads[jF]) {
          const oF = this._inputs[FF][jF];
          pF >= HF.buttons.length ? oF[pF] = HF.axes[pF - HF.buttons.length].valueOf() : oF[pF] = HF.buttons[pF].value
        }
      }
      _getGamepadDeviceType(FF) {
        return -1 !== FF.indexOf("054c") ? -1 !== FF.indexOf("0ce6") ? YF.DualSense : YF.DualShock : -1 !== FF.indexOf("Xbox One") || -1 !== FF.search("Xbox 360") || -1 !== FF.search("xinput") || -1 !== FF.indexOf("045e") && -1 === FF.indexOf("Surface Dock") ? YF.Xbox : -1 !== FF.indexOf("057e") ? YF.Switch : YF.Generic
      }
      _getPointerType(FF) {
        let jF = YF.Mouse;
        return ("touch" === FF.pointerType || "pen" === FF.pointerType || FF.touches) && (jF = YF.Touch), jF
      }
    }
    class dF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = jF, this.deviceSlot = pF, this.onInputChangedObservable = new WF.d, this._deviceInputSystem = FF
      }
      getInput(FF) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, FF)
      }
    }
    class nF {
      constructor(FF) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = FF => {
          for (let jF = 0; jF < this._devices.length; jF++) {
            const pF = this._devices[jF];
            for (const HF in pF) {
              const pF = +HF;
              FF._addDevice(new dF(this._deviceInputSystem, jF, pF))
            }
          }
          this._registeredManagers.push(FF)
        }, this.unregisterManager = FF => {
          const jF = this._registeredManagers.indexOf(FF);
          jF > -1 && this._registeredManagers.splice(jF, 1)
        };
        const jF = Object.keys(YF).length / 2;
        this._devices = new Array(jF);
        const pF = (FF, jF) => {
            this._devices[FF] || (this._devices[FF] = new Array), this._devices[FF][jF] || (this._devices[FF][jF] = jF);
            for (const pF of this._registeredManagers) {
              const HF = new dF(this._deviceInputSystem, FF, jF);
              pF._addDevice(HF)
            }
          },
          HF = (FF, jF) => {
            this._devices[FF]?.[jF] && delete this._devices[FF][jF];
            for (const pF of this._registeredManagers) pF._removeDevice(FF, jF)
          },
          oF = (FF, jF, pF) => {
            if (pF)
              for (const HF of this._registeredManagers) HF._onInputChanged(FF, jF, pF)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new aF(pF, HF, oF) : this._deviceInputSystem = new EF(FF, pF, HF, oF)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class BF {
      getDeviceSource(FF, jF) {
        if (void 0 === jF) {
          if (void 0 === this._firstDevice[FF]) return null;
          jF = this._firstDevice[FF]
        }
        return this._devices[FF] && void 0 !== this._devices[FF][jF] ? this._devices[FF][jF] : null
      }
      getDeviceSources(FF) {
        return this._devices[FF] ? this._devices[FF].filter((FF => !!FF)) : []
      }
      constructor(FF) {
        const jF = Object.keys(YF).length / 2;
        this._devices = new Array(jF), this._firstDevice = new Array(jF), this._engine = FF, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new nF(FF)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new WF.d((FF => {
          for (const jF of this._devices)
            if (jF)
              for (const pF of jF) pF && this.onDeviceConnectedObservable.notifyObserver(FF, pF)
        })), this.onDeviceDisconnectedObservable = new WF.d, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = FF.aE.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.aE.remove(this._onDisposeObserver)
      }
      _addDevice(FF) {
        this._devices[FF.deviceType] || (this._devices[FF.deviceType] = []), this._devices[FF.deviceType][FF.deviceSlot] || (this._devices[FF.deviceType][FF.deviceSlot] = FF, this._updateFirstDevices(FF.deviceType)), this.onDeviceConnectedObservable.notifyObservers(FF)
      }
      _removeDevice(FF, jF) {
        const pF = this._devices[FF]?.[jF];
        this.onDeviceDisconnectedObservable.notifyObservers(pF), this._devices[FF]?.[jF] && delete this._devices[FF][jF], this._updateFirstDevices(FF)
      }
      _onInputChanged(FF, jF, pF) {
        this._devices[FF]?.[jF]?.onInputChangedObservable.notifyObservers(pF)
      }
      _updateFirstDevices(FF) {
        switch (FF) {
          case YF.Keyboard:
          case YF.Mouse:
            this._firstDevice[FF] = 0;
            break;
          case YF.Touch:
          case YF.DualSense:
          case YF.DualShock:
          case YF.Xbox:
          case YF.Switch:
          case YF.Generic: {
            delete this._firstDevice[FF];
            const jF = this._devices[FF];
            if (jF)
              for (let pF = 0; pF < jF.length; pF++)
                if (jF[pF]) {
                  this._firstDevice[FF] = pF;
                  break
                } break
          }
        }
      }
    }
    var AF = pF(42991);
    class UF {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get Rt() {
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
      set Rt(FF) {
        this._doubleClick = FF
      }
      set hasSwiped(FF) {
        this._hasSwiped = FF
      }
      set ignore(FF) {
        this._ignore = FF
      }
    }
    class eF {
      constructor(FF) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new CF.o(0, 0), this._previousStartingPointerPosition = new CF.o(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = FF || DF.e.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(FF) {
        return this._meshUnderPointerId[FF] || null
      }
      get unTranslatedPointer() {
        return new CF.o(this._unTranslatedPointerX, this._unTranslatedPointerY)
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
        const jF = this._scene.Gl().getInputElementClientRect();
        jF && (this._pointerX = FF.clientX - jF.left, this._pointerY = FF.clientY - jF.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(FF, jF) {
        const pF = this._scene,
          HF = pF.Gl(),
          oF = HF.getInputElement();
        oF && (oF.tabIndex = HF.canvasTabIndex, pF.doNotHandleCursors || (oF.style.cursor = pF.defaultCursor)), this._setCursorAndPointerOverMesh(FF, jF, pF);
        for (const tF of pF._pointerMoveStage) {
          FF = FF || this._pickMove(jF);
          const pF = !!FF?.pickedMesh;
          FF = tF.action(this._unTranslatedPointerX, this._unTranslatedPointerY, FF, pF, oF)
        }
        const vF = jF.inputIndex >= XF.MouseWheelX && jF.inputIndex <= XF.MouseWheelZ ? bF.c.POINTERWHEEL : bF.c.POINTERMOVE;
        let WF;
        pF.onPointerMove && (FF = FF || this._pickMove(jF), pF.onPointerMove(jF, FF, vF)), FF ? (WF = new bF.f(vF, jF, FF), this._setRayOnPointerInfo(FF, jF)) : (WF = new bF.f(vF, jF, null, this), this._movePointerInfo = WF), pF.onPointerObservable.hasObservers() && pF.onPointerObservable.notifyObservers(WF, vF)
      }
      _setRayOnPointerInfo(FF, jF) {
        const pF = this._scene;
        FF && AF.b._IsPickingAvailable && (FF.ray || (FF.ray = pF.createPickingRay(jF.offsetX, jF.offsetY, CF.e.Identity(), pF.activeCamera)))
      }
      _addCameraPointerObserver(FF, jF) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(FF, jF)
      }
      _removeCameraPointerObserver(FF) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(FF)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(FF, jF, pF) {
        const HF = this._scene,
          oF = new bF.d(pF, jF, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return FF && (oF.originalPickingInfo = FF, oF.ray = FF.ray, "xr-near" === jF.pointerType && FF.originMesh && (oF.nearInteractionPickingInfo = FF)), HF.onPrePointerObservable.notifyObservers(oF, pF), !!oF.skipOnPointerObservable
      }
      _pickMove(FF) {
        const jF = this._scene,
          pF = jF.Di(this._unTranslatedPointerX, this._unTranslatedPointerY, jF.pointerMovePredicate, jF.pointerMoveFastCheck, jF.cameraToUseForPointers, jF.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(pF, FF, jF), pF
      }
      _updateMeshUnderPointer() {
        const FF = this._scene;
        if (!FF.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || FF.skipPointerMovePicking || !FF.cameraToUseForPointers && !FF.activeCamera) return;
        this._ensurePointerMovePredicate();
        const jF = this._pointerX,
          pF = this._pointerY,
          HF = this._unTranslatedPointerX,
          oF = this._unTranslatedPointerY;
        for (const vF of this._latestPointerMoveEvents.values()) this._pointerX = vF.pointerX, this._pointerY = vF.pointerY, this._unTranslatedPointerX = vF.unTranslatedPointerX, this._unTranslatedPointerY = vF.unTranslatedPointerY, this._pickMove(vF.event);
        this._pointerX = jF, this._pointerY = pF, this._unTranslatedPointerX = HF, this._unTranslatedPointerY = oF
      }
      _ensurePointerMovePredicate() {
        const FF = this._scene;
        FF.pointerMovePredicate || (FF.pointerMovePredicate = jF => (jF._isPointerMovePickable ?? jF.gZ) && jF.isVisible && jF.isReady() && jF.isEnabled() && (jF.enablePointerMoveEvents || FF.constantlyUpdateMeshUnderPointer || null !== jF._getActionManagerForTrigger()) && (!FF.cameraToUseForPointers || 0 !== (FF.cameraToUseForPointers.layerMask & jF.layerMask)))
      }
      _setCursorAndPointerOverMesh(FF, jF, pF) {
        const HF = pF.Gl().getInputElement();
        if (FF?.pickedMesh) {
          if (this.setPointerOverMesh(FF.pickedMesh, jF.pointerId, FF, jF), !pF.doNotHandleCursors && HF && this._pointerOverMesh) {
            const FF = this._pointerOverMesh._getActionManagerForTrigger();
            FF && FF.hasPointerTriggers && (HF.style.cursor = FF.hoverCursor || pF.hoverCursor)
          }
        } else this.setPointerOverMesh(null, jF.pointerId, FF, jF)
      }
      simulatePointerMove(FF, jF) {
        const pF = new PointerEvent("pointermove", jF);
        pF.inputIndex = XF.Move, this._checkPrePointerObservable(FF, pF, bF.c.POINTERMOVE) || this._processPointerMove(FF, pF)
      }
      simulatePointerDown(FF, jF) {
        const pF = new PointerEvent("pointerdown", jF);
        pF.inputIndex = pF.button + 2, this._checkPrePointerObservable(FF, pF, bF.c.POINTERDOWN) || this._processPointerDown(FF, pF)
      }
      _processPointerDown(FF, jF) {
        const pF = this._scene;
        if (FF?.pickedMesh) {
          this._pickedDownMesh = FF.pickedMesh;
          const HF = FF.pickedMesh._getActionManagerForTrigger();
          if (HF) {
            if (HF.hasPickTriggers) switch (HF.processTrigger(5, new lF(FF.pickedMesh, pF.pointerX, pF.pointerY, FF.pickedMesh, jF, FF)), jF.button) {
              case 0:
                HF.processTrigger(2, new lF(FF.pickedMesh, pF.pointerX, pF.pointerY, FF.pickedMesh, jF, FF));
                break;
              case 1:
                HF.processTrigger(4, new lF(FF.pickedMesh, pF.pointerX, pF.pointerY, FF.pickedMesh, jF, FF));
                break;
              case 2:
                HF.processTrigger(3, new lF(FF.pickedMesh, pF.pointerX, pF.pointerY, FF.pickedMesh, jF, FF))
            }
            HF.hasSpecificTrigger(8) && window.setTimeout((() => {
              const FF = pF.Di(this._unTranslatedPointerX, this._unTranslatedPointerY, (FF => FF.gZ && FF.isVisible && FF.isReady() && FF.actionManager && FF.actionManager.hasSpecificTrigger(8) && FF === this._pickedDownMesh), !1, pF.cameraToUseForPointers);
              FF?.pickedMesh && HF && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > eF.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, HF.processTrigger(8, lF.CreateNew(FF.pickedMesh, jF)))
            }), eF.LongPressDelay)
          }
        } else
          for (const vF of pF._pointerDownStage) FF = vF.action(this._unTranslatedPointerX, this._unTranslatedPointerY, FF, jF, !1);
        let HF;
        const oF = bF.c.POINTERDOWN;
        FF ? (pF.onPointerDown && pF.onPointerDown(jF, FF, oF), HF = new bF.f(oF, jF, FF), this._setRayOnPointerInfo(FF, jF)) : HF = new bF.f(oF, jF, null, this), pF.onPointerObservable.hasObservers() && pF.onPointerObservable.notifyObservers(HF, oF)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(FF, jF, pF) {
        const HF = new PointerEvent("pointerup", jF);
        HF.inputIndex = XF.Move;
        const oF = new UF;
        pF ? oF.Rt = !0 : oF.singleClick = !0, this._checkPrePointerObservable(FF, HF, bF.c.POINTERUP) || this._processPointerUp(FF, HF, oF)
      }
      _processPointerUp(FF, jF, pF) {
        const HF = this._scene;
        if (FF?.pickedMesh) {
          if (this._pickedUpMesh = FF.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (HF.onPointerPick && HF.onPointerPick(jF, FF), pF.singleClick && !pF.ignore && HF.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const pF = bF.c.POINTERPICK,
              oF = new bF.f(pF, jF, FF);
            this._setRayOnPointerInfo(FF, jF), HF.onPointerObservable.notifyObservers(oF, pF)
          }
          const oF = FF.pickedMesh._getActionManagerForTrigger();
          if (oF && !pF.ignore) {
            oF.processTrigger(7, lF.CreateNew(FF.pickedMesh, jF, FF)), !pF.hasSwiped && pF.singleClick && oF.processTrigger(1, lF.CreateNew(FF.pickedMesh, jF, FF));
            const HF = FF.pickedMesh._getActionManagerForTrigger(6);
            pF.Rt && HF && HF.processTrigger(6, lF.CreateNew(FF.pickedMesh, jF, FF))
          }
        } else if (!pF.ignore)
          for (const oF of HF._pointerUpStage) FF = oF.action(this._unTranslatedPointerX, this._unTranslatedPointerY, FF, jF, pF.Rt);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const FF = this._pickedDownMesh._getActionManagerForTrigger(16);
          FF && FF.processTrigger(16, lF.CreateNew(this._pickedDownMesh, jF))
        }
        if (!pF.ignore) {
          const oF = new bF.f(bF.c.POINTERUP, jF, FF);
          if (this._setRayOnPointerInfo(FF, jF), HF.onPointerObservable.notifyObservers(oF, bF.c.POINTERUP), HF.onPointerUp && HF.onPointerUp(jF, FF, bF.c.POINTERUP), !pF.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let oF = 0;
            if (pF.singleClick ? oF = bF.c.POINTERTAP : pF.Rt && (oF = bF.c.POINTERDOUBLETAP), oF) {
              const pF = new bF.f(oF, jF, FF);
              HF.onPointerObservable.hasObservers() && HF.onPointerObservable.hasSpecificMask(oF) && HF.onPointerObservable.notifyObservers(pF, oF)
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
          jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const oF = this._scene,
          vF = oF.Gl();
        HF || (HF = vF.getInputElement()), this._alreadyAttached && this.detachControl(), HF && (this._alreadyAttachedTo = HF), this._deviceSourceManager = new BF(vF), this._initActionManager = FF => {
          if (!this._meshPickProceed) {
            const jF = oF.skipPointerUpPicking || 0 === oF._registeredActions && !this._checkForPicking() && !oF.onPointerUp ? null : oF.Di(this._unTranslatedPointerX, this._unTranslatedPointerY, oF.pointerUpPredicate, oF.pointerUpFastCheck, oF.cameraToUseForPointers, oF.pointerUpTrianglePredicate);
            this._currentPickResult = jF, jF && (FF = jF.hit && jF.pickedMesh ? jF.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return FF
        }, this._delayedSimpleClick = (FF, jF, pF) => {
          if ((Date.now() - this._previousStartingPointerTime > eF.DoubleClickDelay && !this._doubleClickOccured || FF !== this._previousButtonPressed) && (this._doubleClickOccured = !1, jF.singleClick = !0, jF.ignore = !1, this._delayedClicks[FF])) {
            const jF = this._delayedClicks[FF].evt,
              pF = bF.c.POINTERTAP,
              HF = new bF.f(pF, jF, this._currentPickResult);
            oF.onPointerObservable.hasObservers() && oF.onPointerObservable.hasSpecificMask(pF) && oF.onPointerObservable.notifyObservers(HF, pF), this._delayedClicks[FF] = null
          }
        }, this._initClickEvent = (FF, jF, pF, HF) => {
          const oF = new UF;
          this._currentPickResult = null;
          let vF = null,
            WF = FF.hasSpecificMask(bF.c.POINTERPICK) || jF.hasSpecificMask(bF.c.POINTERPICK) || FF.hasSpecificMask(bF.c.POINTERTAP) || jF.hasSpecificMask(bF.c.POINTERTAP) || FF.hasSpecificMask(bF.c.POINTERDOUBLETAP) || jF.hasSpecificMask(bF.c.POINTERDOUBLETAP);
          !WF && OF && (vF = this._initActionManager(vF, oF), vF && (WF = vF.hasPickTriggers));
          let tF = !1;
          if (WF = WF && !this._isMultiTouchGesture, WF) {
            const WF = pF.button;
            if (oF.hasSwiped = this._isPointerSwiping(), !oF.hasSwiped) {
              let KF = !eF.ExclusiveDoubleClickMode;
              if (KF || (KF = !FF.hasSpecificMask(bF.c.POINTERDOUBLETAP) && !jF.hasSpecificMask(bF.c.POINTERDOUBLETAP), KF && !OF.HasSpecificTrigger(6) && (vF = this._initActionManager(vF, oF), vF && (KF = !vF.hasSpecificTrigger(6)))), KF)(Date.now() - this._previousStartingPointerTime > eF.DoubleClickDelay || WF !== this._previousButtonPressed) && (oF.singleClick = !0, HF(oF, this._currentPickResult), tF = !0);
              else {
                const FF = {
                  evt: pF,
                  clickInfo: oF,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, WF, oF, HF), eF.DoubleClickDelay)
                };
                this._delayedClicks[WF] = FF
              }
              let zF = FF.hasSpecificMask(bF.c.POINTERDOUBLETAP) || jF.hasSpecificMask(bF.c.POINTERDOUBLETAP);
              !zF && OF.HasSpecificTrigger(6) && (vF = this._initActionManager(vF, oF), vF && (zF = vF.hasSpecificTrigger(6))), zF && (WF === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < eF.DoubleClickDelay && !this._doubleClickOccured ? (oF.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = WF, eF.ExclusiveDoubleClickMode ? (this._delayedClicks[WF] && (clearTimeout(this._delayedClicks[WF]?.timeoutId), this._delayedClicks[WF] = null), HF(oF, this._previousPickResult)) : HF(oF, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, oF.Rt = !0, oF.ignore = !1, eF.ExclusiveDoubleClickMode && this._delayedClicks[WF] && (clearTimeout(this._delayedClicks[WF]?.timeoutId), this._delayedClicks[WF] = null), HF(oF, this._currentPickResult)), tF = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = WF))
            }
          }
          tF || HF(oF, this._currentPickResult)
        }, this._onPointerMove = FF => {
          if (this._updatePointerPosition(FF), this._latestPointerMoveEvents.set(FF.pointerId, {
              event: FF,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > eF.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > eF.DragMovementThreshold), vF.isPointerLock && vF._verifyPointerLock(), this._checkPrePointerObservable(null, FF, FF.inputIndex >= XF.MouseWheelX && FF.inputIndex <= XF.MouseWheelZ ? bF.c.POINTERWHEEL : bF.c.POINTERMOVE)) return;
          if (!oF.cameraToUseForPointers && !oF.activeCamera) return;
          if (oF.skipPointerMovePicking) return void this._processPointerMove(new iF.d, FF);
          this._ensurePointerMovePredicate();
          const jF = oF._registeredActions > 0 || oF.constantlyUpdateMeshUnderPointer ? this._pickMove(FF) : null;
          this._processPointerMove(jF, FF)
        }, this._onPointerDown = FF => {
          const jF = this._activePointerIds.indexOf(-1);
          if (-1 === jF ? this._activePointerIds.push(FF.pointerId) : this._activePointerIds[jF] = FF.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, eF.ExclusiveDoubleClickMode)
            for (let HF = 0; HF < this._delayedClicks.length; HF++)
              if (this._delayedClicks[HF])
                if (FF.button === HF) clearTimeout(this._delayedClicks[HF]?.timeoutId);
                else {
                  const FF = this._delayedClicks[HF].clickInfo;
                  this._doubleClickOccured = !1, FF.singleClick = !0, FF.ignore = !1;
                  const jF = this._delayedClicks[HF].evt,
                    pF = bF.c.POINTERTAP,
                    vF = new bF.f(pF, jF, this._currentPickResult);
                  oF.onPointerObservable.hasObservers() && oF.onPointerObservable.hasSpecificMask(pF) && oF.onPointerObservable.notifyObservers(vF, pF), this._delayedClicks[HF] = null
                } if (this._updatePointerPosition(FF), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = FF.button), oF.preventDefaultOnPointerDown && HF && (FF.preventDefault(), HF.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, FF, bF.c.POINTERDOWN)) return;
          if (!oF.cameraToUseForPointers && !oF.activeCamera) return;
          let pF;
          this._pointerCaptures[FF.pointerId] = !0, oF.pointerDownPredicate || (oF.pointerDownPredicate = FF => FF.gZ && FF.isVisible && FF.isReady() && FF.isEnabled() && (!oF.cameraToUseForPointers || 0 !== (oF.cameraToUseForPointers.layerMask & FF.layerMask))), this._pickedDownMesh = null, pF = oF.skipPointerDownPicking || 0 === oF._registeredActions && !this._checkForPicking() && !oF.onPointerDown ? new iF.d : oF.Di(this._unTranslatedPointerX, this._unTranslatedPointerY, oF.pointerDownPredicate, oF.pointerDownFastCheck, oF.cameraToUseForPointers, oF.pointerDownTrianglePredicate), this._processPointerDown(pF, FF)
        }, this._onPointerUp = FF => {
          const jF = this._activePointerIds.indexOf(FF.pointerId); - 1 !== jF && (this._activePointerIds[jF] = -1, this._activePointerIdsCount--, "touch" === FF.pointerType && this._latestPointerMoveEvents.delete(FF.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(FF), oF.preventDefaultOnPointerUp && HF && (FF.preventDefault(), HF.focus()), this._initClickEvent(oF.onPrePointerObservable, oF.onPointerObservable, FF, ((jF, pF) => {
            if (oF.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !jF.ignore)) {
              if (this._checkPrePointerObservable(null, FF, bF.c.POINTERUP)) return this._swipeButtonPressed === FF.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === FF.buttons && (this._pointerCaptures[FF.pointerId] = !1));
              jF.hasSwiped || (jF.singleClick && oF.onPrePointerObservable.hasSpecificMask(bF.c.POINTERTAP) && this._checkPrePointerObservable(null, FF, bF.c.POINTERTAP) && (this._skipPointerTap = !0), jF.Rt && oF.onPrePointerObservable.hasSpecificMask(bF.c.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, FF, bF.c.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[FF.pointerId] ? (0 === FF.buttons && (this._pointerCaptures[FF.pointerId] = !1), (oF.cameraToUseForPointers || oF.activeCamera) && (oF.pointerUpPredicate || (oF.pointerUpPredicate = FF => FF.gZ && FF.isVisible && FF.isReady() && FF.isEnabled() && (!oF.cameraToUseForPointers || 0 !== (oF.cameraToUseForPointers.layerMask & FF.layerMask))), !this._meshPickProceed && (OF && OF.HasTriggers || this._checkForPicking() || oF.onPointerUp) && this._initActionManager(null, jF), pF || (pF = this._currentPickResult), this._processPointerUp(pF, FF, jF), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === FF.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === FF.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = FF => {
          const jF = LF.b.KEYDOWN;
          if (oF.onPreKeyboardObservable.hasObservers()) {
            const pF = new LF.e(jF, FF);
            if (oF.onPreKeyboardObservable.notifyObservers(pF, jF), pF.skipOnKeyboardObservable) return
          }
          if (oF.onKeyboardObservable.hasObservers()) {
            const pF = new LF.g(jF, FF);
            oF.onKeyboardObservable.notifyObservers(pF, jF)
          }
          oF.actionManager && oF.actionManager.processTrigger(14, lF.CreateNewFromScene(oF, FF))
        }, this._onKeyUp = FF => {
          const jF = LF.b.KEYUP;
          if (oF.onPreKeyboardObservable.hasObservers()) {
            const pF = new LF.e(jF, FF);
            if (oF.onPreKeyboardObservable.notifyObservers(pF, jF), pF.skipOnKeyboardObservable) return
          }
          if (oF.onKeyboardObservable.hasObservers()) {
            const pF = new LF.g(jF, FF);
            oF.onKeyboardObservable.notifyObservers(pF, jF)
          }
          oF.actionManager && oF.actionManager.processTrigger(15, lF.CreateNewFromScene(oF, FF))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((HF => {
          HF.deviceType === YF.Mouse ? HF.onInputChangedObservable.add((oF => {
            this._originMouseEvent = oF, oF.inputIndex === XF.LeftClick || oF.inputIndex === XF.MiddleClick || oF.inputIndex === XF.RightClick || oF.inputIndex === XF.BrowserBack || oF.inputIndex === XF.BrowserForward ? jF && 1 === HF.getInput(oF.inputIndex) ? this._onPointerDown(oF) : FF && 0 === HF.getInput(oF.inputIndex) && this._onPointerUp(oF) : pF && (oF.inputIndex === XF.Move ? this._onPointerMove(oF) : oF.inputIndex !== XF.MouseWheelX && oF.inputIndex !== XF.MouseWheelY && oF.inputIndex !== XF.MouseWheelZ || this._onPointerMove(oF))
          })) : HF.deviceType === YF.Touch ? HF.onInputChangedObservable.add((oF => {
            oF.inputIndex === XF.LeftClick && (jF && 1 === HF.getInput(oF.inputIndex) ? (this._onPointerDown(oF), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : FF && 0 === HF.getInput(oF.inputIndex) && (this._onPointerUp(oF), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), pF && oF.inputIndex === XF.Move && this._onPointerMove(oF)
          })) : HF.deviceType === YF.Keyboard && HF.onInputChangedObservable.add((FF => {
            "keydown" === FF.type ? this._onKeyDown(FF) : "keyup" === FF.type && this._onKeyUp(FF)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[jF] === FF && (!FF || !FF._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const oF = this._meshUnderPointerId[jF];
        let vF;
        oF && (vF = oF._getActionManagerForTrigger(10), vF && vF.processTrigger(10, new lF(oF, this._pointerX, this._pointerY, FF, HF, {
          pointerId: jF
        }))), FF ? (this._meshUnderPointerId[jF] = FF, this._pointerOverMesh = FF, vF = FF._getActionManagerForTrigger(9), vF && vF.processTrigger(9, new lF(FF, this._pointerX, this._pointerY, FF, HF, {
          pointerId: jF,
          pickResult: pF
        }))) : (delete this._meshUnderPointerId[jF], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: FF,
          pointerId: jF
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(FF) {
        this._pointerOverMesh === FF && (this._pointerOverMesh = null), this._pickedDownMesh === FF && (this._pickedDownMesh = null), this._pickedUpMesh === FF && (this._pickedUpMesh = null);
        for (const jF in this._meshUnderPointerId) this._meshUnderPointerId[jF] === FF && delete this._meshUnderPointerId[jF]
      }
    }
    eF.DragMovementThreshold = 10, eF.LongPressDelay = 500, eF.DoubleClickDelay = 300, eF.ExclusiveDoubleClickMode = !1;
    var GF = pF(42759),
      SF = pF(39509),
      wF = pF(40065);
    class cF {
      static get UniqueId() {
        const FF = this._UniqueIdCounter;
        return this._UniqueIdCounter++, FF
      }
    }
    cF._UniqueIdCounter = 1;
    var uF = pF(42853),
      rF = pF(42995),
      kF = pF(39420);
    class PF {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var NF, Fj, jj, pj, Hj, oj, vj, Wj, tj, Kj, zj, Cj, qj, gj, ij, lj, sj, Zj, yj, Jj, Rj, Dj, hj, bj, Oj, Yj, Xj, Qj, mj, Ij, Mj, Tj, Lj, xj, fj, aj, Vj, Ej, dj, nj, Bj, Aj, Uj, ej, Gj, Sj, wj, cj, uj, rj, kj, Pj, Nj, Fp = pF(41093),
      jp = pF(39443);
    const pp = new CF.r,
      Hp = new CF.r;
    var op;
    ! function(FF) {
      FF[FF.BackwardCompatible = 0] = "BackwardCompatible", FF[FF.Intermediate = 1] = "Intermediate", FF[FF.Aggressive = 2] = "Aggressive"
    }(op || (op = {}));
    class vp {
      static DefaultMaterialFactory(FF) {
        throw (0, hF.l)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, hF.l)("DefaultCollisionCoordinator")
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
        for (const jF of this.skeletons) FF = FF.concat(jF.bones);
        return FF
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(FF) {
        this._animationPropertiesOverride = FF
      }
      set onDispose(FF) {
        this._onDisposeObserver && this.aE.remove(this._onDisposeObserver), this._onDisposeObserver = this.aE.add(FF)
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
        return eF.DragMovementThreshold
      }
      static set DragMovementThreshold(FF) {
        eF.DragMovementThreshold = FF
      }
      static get LongPressDelay() {
        return eF.LongPressDelay
      }
      static set LongPressDelay(FF) {
        eF.LongPressDelay = FF
      }
      static get DoubleClickDelay() {
        return eF.DoubleClickDelay
      }
      static set DoubleClickDelay(FF) {
        eF.DoubleClickDelay = FF
      }
      static get ExclusiveDoubleClickMode() {
        return eF.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(FF) {
        eF.ExclusiveDoubleClickMode = FF
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? CF.q.ZeroReadOnly
      }
      bindEyePosition(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const HF = this._eyePosition,
          oF = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          vF = this.floatingOriginOffset,
          WF = pp.set(HF.x, HF.y, HF.z, oF ? -1 : 1),
          tF = WF.subtractFromFloatsToRef(vF.x, vF.y, vF.z, 0, Hp);
        return FF && (pF ? FF.setFloat3(jF, tF.x, tF.y, tF.z) : FF.setVector4(jF, tF)), WF
      }
      finalizeSceneUbo() {
        const FF = this.getSceneUniformBuffer(),
          jF = this.bindEyePosition(null),
          pF = this.floatingOriginOffset;
        return FF.updateFloat4("vEyePosition", jF.x - pF.x, jF.y - pF.y, jF.z - pF.z, jF.w), FF.update(), FF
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
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), FF && (this._unObserveActiveCameras = (0, kF.j)(FF, (() => {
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
        return vp.DefaultMaterialFactory !== vp._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = vp.DefaultMaterialFactory(this)), this._defaultMaterial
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
        return this._collisionCoordinator || (this._collisionCoordinator = vp.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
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
      PoF(FF) {
        this._components.push(FF), this._transientComponents.push(FF);
        const jF = FF;
        jF.addFromContainer && jF.serialize && this._serializableComponents.push(jF)
      }
      _getComponent(FF) {
        for (const jF of this._components)
          if (jF.name === FF) return jF;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(FF, jF) {
        this._inputManager = new eF(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new SF.h(.2, .2, .3, 1), this.onClearColorChangedObservable = new WF.d, this.ambientColor = new SF.e(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new WF.d, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.bY = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.aE = new WF.d, this._onDisposeObserver = null, this.onBeforeRenderObservable = new WF.d, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new WF.d, this.onAfterRenderCameraObservable = new WF.d, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new WF.d, this.onAfterAnimationsObservable = new WF.d, this.onBeforeDrawPhaseObservable = new WF.d, this.onAfterDrawPhaseObservable = new WF.d, this.onReadyObservable = new WF.d, this.onBeforeCameraRenderObservable = new WF.d, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new WF.d, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new WF.d, this.onAfterActiveMeshesEvaluationObservable = new WF.d, this.onBeforeParticlesRenderingObservable = new WF.d, this.onAfterParticlesRenderingObservable = new WF.d, this.onDataLoadedObservable = new WF.d, this.onNewCameraAddedObservable = new WF.d, this.onCameraRemovedObservable = new WF.d, this.onNewLightAddedObservable = new WF.d, this.onLightRemovedObservable = new WF.d, this.onNewGeometryAddedObservable = new WF.d, this.onGeometryRemovedObservable = new WF.d, this.onNewTransformNodeAddedObservable = new WF.d, this.onTransformNodeRemovedObservable = new WF.d, this.onNewMeshAddedObservable = new WF.d, this.onMeshRemovedObservable = new WF.d, this.onNewSkeletonAddedObservable = new WF.d, this.onSkeletonRemovedObservable = new WF.d, this.onNewParticleSystemAddedObservable = new WF.d, this.onParticleSystemRemovedObservable = new WF.d, this.onNewAnimationGroupAddedObservable = new WF.d, this.onAnimationGroupRemovedObservable = new WF.d, this.onNewMaterialAddedObservable = new WF.d, this.onNewMultiMaterialAddedObservable = new WF.d, this.onMaterialRemovedObservable = new WF.d, this.onMultiMaterialRemovedObservable = new WF.d, this.onNewTextureAddedObservable = new WF.d, this.onTextureRemovedObservable = new WF.d, this.onNewFrameGraphAddedObservable = new WF.d, this.onFrameGraphRemovedObservable = new WF.d, this.onNewObjectRendererAddedObservable = new WF.d, this.onObjectRendererRemovedObservable = new WF.d, this.onNewPostProcessAddedObservable = new WF.d, this.onPostProcessRemovedObservable = new WF.d, this.onNewEffectLayerAddedObservable = new WF.d, this.onEffectLayerRemovedObservable = new WF.d, this.onBeforeRenderTargetsRenderObservable = new WF.d, this.onAfterRenderTargetsRenderObservable = new WF.d, this.onBeforeStepObservable = new WF.d, this.onAfterStepObservable = new WF.d, this.onActiveCameraChanged = new WF.d, this.onActiveCamerasChanged = new WF.d, this.onBeforeRenderingGroupObservable = new WF.d, this.onAfterRenderingGroupObservable = new WF.d, this.onMeshImportedObservable = new WF.d, this.onAnimationFileImportedObservable = new WF.d, this.onEnvironmentTextureChangedObservable = new WF.d, this.onMeshUnderPointerUpdatedObservable = new WF.d, this._registeredForLateAnimationBindings = new tF.c(256), this._pointerPickingConfiguration = new PF, this.onPrePointerObservable = new WF.d, this.onPointerObservable = new WF.d, this.onPreKeyboardObservable = new WF.d, this.onKeyboardObservable = new WF.d, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = vp.FOGMODE_NONE, this.fogColor = new SF.e(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.mw = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new CF.q(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new tF.c(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new GF.c, this._activeIndices = new GF.c, this._activeParticles = new GF.c, this._activeBones = new GF.c, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new tF.e(256), this._processedMaterials = new tF.e(256), this._renderTargets = new tF.c(256), this._materialsRenderTargets = new tF.c(256), this._activeParticleSystems = new tF.e(256), this._activeSkeletons = new tF.c(32), this._softwareSkinnedMeshes = new tF.c(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = CF.e.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = JF.f.Create(), this._beforeClearStage = JF.f.Create(), this._beforeRenderTargetClearStage = JF.f.Create(), this._gatherRenderTargetsStage = JF.f.Create(), this._gatherActiveCameraRenderTargetsStage = JF.f.Create(), this._isReadyForMeshStage = JF.f.Create(), this._beforeEvaluateActiveMeshStage = JF.f.Create(), this._evaluateSubMeshStage = JF.f.Create(), this._preActiveMeshStage = JF.f.Create(), this._cameraDrawRenderTargetStage = JF.f.Create(), this._beforeCameraDrawStage = JF.f.Create(), this._beforeRenderTargetDrawStage = JF.f.Create(), this._beforeRenderingGroupDrawStage = JF.f.Create(), this._beforeRenderingMeshStage = JF.f.Create(), this._afterRenderingMeshStage = JF.f.Create(), this._afterRenderingGroupDrawStage = JF.f.Create(), this._afterCameraDrawStage = JF.f.Create(), this._afterCameraPostProcessStage = JF.f.Create(), this._afterRenderTargetDrawStage = JF.f.Create(), this._afterRenderTargetPostProcessStage = JF.f.Create(), this._afterRenderStage = JF.f.Create(), this._pointerMoveStage = JF.f.Create(), this._pointerDownStage = JF.f.Create(), this._pointerUpStage = JF.f.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new WF.d, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const pF = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...jF
        };
        this.defaultCameraLayerMask = pF.defaultCameraLayerMask, this.defaultRenderableLayerMask = pF.defaultRenderableLayerMask, FF = this._engine = FF || DF.e.LastCreatedEngine, pF.virtual ? FF._virtualScenes.push(this) : (DF.e._LastCreatedScene = this, FF.scenes.push(this)), (FF.getCreationOptions().useLargeWorldRendering || jF?.useFloatingOrigin) && ((0, ZF.h)(), this._floatingOriginScene = this, ZF.e.TE = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new yF.b(this), sF.c && (this.postProcessManager = new sF.c(this)), (0, RF.l)() && this.attachControl(), this._createUbo(), qF.e && (this._imageProcessingConfiguration = new qF.e), this.setDefaultCandidateProviders(), pF.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = pF.useMaterialMeshMap, this.useClonedMeshMap = pF.useClonedMeshMap, jF && jF.virtual || FF.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(FF) {
        return this._defaultSubMeshCandidates.data = FF.hY, this._defaultSubMeshCandidates.length = FF.hY.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = FF => this._getDefaultSubMeshCandidates(FF), this.getIntersectingSubMeshCandidates = (FF, jF) => this._getDefaultSubMeshCandidates(FF), this.getCollidingSubMeshCandidates = (FF, jF) => this._getDefaultSubMeshCandidates(FF)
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
      isCachedMaterialInvalid(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== jF || this._cachedMaterial !== FF || this._cachedVisibility !== pF
      }
      Gl() {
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
      simulatePointerMove(FF, jF) {
        return this._inputManager.simulatePointerMove(FF, jF), this
      }
      simulatePointerDown(FF, jF) {
        return this._inputManager.simulatePointerDown(FF, jF), this
      }
      simulatePointerUp(FF, jF, pF) {
        return this._inputManager.simulatePointerUp(FF, jF, pF), this
      }
      isPointerCaptured() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(FF)
      }
      attachControl() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(FF, jF, pF)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let FF, jF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const pF = this.Gl(),
          HF = pF.currentRenderPassId;
        pF.currentRenderPassId = this.activeCamera?.renderPassId ?? HF;
        let oF = !0;
        for (this._pendingData.length > 0 && (oF = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && oF && (oF = this.depthPeelingRenderer.isReady()), jF && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), FF = 0; FF < this.meshes.length; FF++) {
          const HF = this.meshes[FF];
          if (!HF.hY || 0 === HF.hY.length) continue;
          if (!HF.isReady(!0)) {
            oF = !1;
            continue
          }
          const vF = HF.hasThinInstances || "InstancedMesh" === HF.getClassName() || "InstancedLinesMesh" === HF.getClassName() || pF.getCaps().instancedArrays && HF.instances.length > 0;
          for (let FF = 0, jF = this._isReadyForMeshStage; FF < jF.length; FF++) {
            jF[FF].action(HF, vF) || (oF = !1)
          }
          if (!jF) continue;
          const WF = HF.material || this.defaultMaterial;
          if (WF)
            if (WF._storeEffectOnSubMeshes)
              for (const FF of HF.hY) {
                const jF = FF.rl();
                jF && jF.hasRenderTargetTextures && null != jF.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(jF) && (this._processedMaterials.push(jF), this._materialsRenderTargets.concatWithNoDuplicate(jF.getRenderTargetTextures()))
              } else WF.hasRenderTargetTextures && null != WF.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(WF) && (this._processedMaterials.push(WF), this._materialsRenderTargets.concatWithNoDuplicate(WF.getRenderTargetTextures()))
        }
        if (jF) {
          for (FF = 0; FF < this._materialsRenderTargets.length; ++FF) {
            this._materialsRenderTargets.data[FF].isReadyForRendering() || (oF = !1)
          }
          for (FF = 0; FF < this.customRenderTargets.length; ++FF) {
            this.customRenderTargets[FF].isReadyForRendering() || (oF = !1)
          }
        }
        for (FF = 0; FF < this.geometries.length; FF++) {
          2 === this.geometries[FF].delayLoadState && (oF = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const vF of this.activeCameras) vF.isReady(!0) || (oF = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (oF = !1));
        for (const vF of this.bY) vF.isReady() || (oF = !1);
        if (this.proceduralTexturesEnabled)
          for (const vF of this.proceduralTextures) vF.isReady() || (oF = !1);
        if (this.layers)
          for (const vF of this.layers) vF.isReady() || (oF = !1);
        if (this.effectLayers)
          for (const vF of this.effectLayers) vF.isLayerReady() || (oF = !1);
        for (const vF of this._isReadyChecks) vF.isReady() || (oF = !1);
        return pF.areAllEffectsReady() || (oF = !1), pF.currentRenderPassId = HF, oF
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
        const jF = () => {
          FF(), setTimeout((() => {
            this.unregisterBeforeRender(jF)
          }))
        };
        this.registerBeforeRender(jF)
      }
      executeOnceBeforeRender(FF, jF) {
        void 0 !== jF ? setTimeout((() => {
          this._executeOnceBeforeRender(FF)
        }), jF) : this._executeOnceBeforeRender(FF)
      }
      addPendingData(FF) {
        this._pendingData.push(FF)
      }
      removePendingData(FF) {
        const jF = this.isLoading,
          pF = this._pendingData.indexOf(FF); - 1 !== pF && this._pendingData.splice(pF, 1), jF && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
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
        const jF = this._isReadyChecks.indexOf(FF); - 1 !== jF && this._isReadyChecks.splice(jF, 1)
      }
      executeWhenReady(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(FF), null === this._executeWhenReadyTimeoutId && this._checkIsReady(jF)
      }
      async whenReadyAsync() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((jF => {
          this.executeWhenReady((() => {
            jF()
          }), FF)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = vF.c.Now;
        else if (this.onReadyTimeoutDuration > 0 && vF.c.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(FF)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(FF)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = vF.c.Now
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
      setTransformMatrix(FF, jF, pF, HF) {
        this._multiviewSceneUboIsActive = !!(pF && HF && this._multiviewSceneUbo), this._viewUpdateFlag === FF.updateFlag && this._projectionUpdateFlag === jF.updateFlag || (this._viewUpdateFlag = FF.updateFlag, this._projectionUpdateFlag = jF.updateFlag, this._viewMatrix = FF, this._projectionMatrix = jF, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new CF.e), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? wF.e.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = wF.e.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(pF, HF) : this._sceneUbo.useUbo && (this._sceneUbo.djF("viewProjection", this._transformMatrix), this._sceneUbo.djF("view", this._viewMatrix), this._sceneUbo.djF("projection", this._projectionMatrix), this._sceneUbo.djF("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(FF, jF) {
        const pF = "boolean" === typeof jF ? jF : jF?.trackUBOsInFrame,
          HF = new gF.c(this._engine, void 0, !1, FF ?? "CZ", void 0, pF);
        return HF.addUniform("viewProjection", 16), HF.addUniform("view", 16), HF.addUniform("projection", 16), HF.addUniform("vEyePosition", 4), HF.addUniform("inverseProjection", 16), HF
      }
      setSceneUniformBuffer(FF) {
        this._sceneUbo = FF, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : CF.q.ZeroReadOnly
      }
      getUniqueId() {
        return cF.UniqueId
      }
      ZvF(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(FF), FF._resyncLightSources(), FF.parent || FF._addToSceneRootNodes(), oF.e.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(FF)
          })), jF)) {
          const jF = FF.getChildMeshes();
          for (const FF of jF) this.ZvF(FF)
        }
      }
      zB(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const pF = this.meshes.indexOf(FF);
        if (-1 !== pF && (this.meshes.splice(pF, 1), FF.parent || FF._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(FF), this.onMeshRemovedObservable.notifyObservers(FF), jF) {
          const jF = FF.getChildMeshes();
          for (const FF of jF) this.zB(FF)
        }
        return pF
      }
      addTransformNode(FF) {
        this._blockEntityCollection || FF.TE() === this && -1 !== FF._indexInSceneTransformNodesArray || (FF._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(FF), FF.parent || FF._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(FF))
      }
      removeTransformNode(FF) {
        const jF = FF._indexInSceneTransformNodesArray;
        if (-1 !== jF) {
          if (jF !== this.transformNodes.length - 1) {
            const FF = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[jF] = FF, FF._indexInSceneTransformNodesArray = jF
          }
          FF._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), FF.parent || FF._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(FF), jF
      }
      removeSkeleton(FF) {
        const jF = this.skeletons.indexOf(FF);
        return -1 !== jF && (this.skeletons.splice(jF, 1), this.onSkeletonRemovedObservable.notifyObservers(FF), this._executeActiveContainerCleanup(this._activeSkeletons)), jF
      }
      removeMorphTargetManager(FF) {
        const jF = this.morphTargetManagers.indexOf(FF);
        return -1 !== jF && this.morphTargetManagers.splice(jF, 1), jF
      }
      removeLight(FF) {
        const jF = this.lights.indexOf(FF);
        if (-1 !== jF) {
          for (const jF of this.meshes) jF._removeLightSource(FF, !1);
          this.lights.splice(jF, 1), this.sortLightsByPriority(), FF.parent || FF._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(FF)
        }
        return jF
      }
      removeCamera(FF) {
        const jF = this.cameras.indexOf(FF);
        if (-1 !== jF && (this.cameras.splice(jF, 1), FF.parent || FF._removeFromSceneRootNodes()), this.activeCameras) {
          const jF = this.activeCameras.indexOf(FF); - 1 !== jF && this.activeCameras.splice(jF, 1)
        }
        return this.activeCamera === FF && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(FF), jF
      }
      removeParticleSystem(FF) {
        const jF = this.bY.indexOf(FF);
        return -1 !== jF && (this.bY.splice(jF, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(FF), jF
      }
      removeAnimation(FF) {
        const jF = this.animations.indexOf(FF);
        return -1 !== jF && this.animations.splice(jF, 1), jF
      }
      stopAnimation(FF, jF, pF) {}
      removeAnimationGroup(FF) {
        const jF = this.animationGroups.indexOf(FF);
        return -1 !== jF && this.animationGroups.splice(jF, 1), this.onAnimationGroupRemovedObservable.notifyObservers(FF), jF
      }
      removeMultiMaterial(FF) {
        const jF = this.multiMaterials.indexOf(FF);
        return -1 !== jF && this.multiMaterials.splice(jF, 1), this.onMultiMaterialRemovedObservable.notifyObservers(FF), jF
      }
      removeMaterial(FF) {
        const jF = FF._indexInSceneMaterialArray;
        if (-1 !== jF && jF < this.materials.length) {
          if (jF !== this.materials.length - 1) {
            const FF = this.materials[this.materials.length - 1];
            this.materials[jF] = FF, FF._indexInSceneMaterialArray = jF
          }
          FF._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(FF), jF
      }
      removeActionManager(FF) {
        const jF = this.actionManagers.indexOf(FF);
        return -1 !== jF && this.actionManagers.splice(jF, 1), jF
      }
      removeTexture(FF) {
        const jF = this.textures.indexOf(FF);
        return -1 !== jF && this.textures.splice(jF, 1), this.onTextureRemovedObservable.notifyObservers(FF), jF
      }
      removeFrameGraph(FF) {
        const jF = this.frameGraphs.indexOf(FF);
        return -1 !== jF && this.frameGraphs.splice(jF, 1), this.onFrameGraphRemovedObservable.notifyObservers(FF), jF
      }
      removeObjectRenderer(FF) {
        const jF = this.objectRenderers.indexOf(FF);
        return -1 !== jF && this.objectRenderers.splice(jF, 1), this.onObjectRendererRemovedObservable.notifyObservers(FF), jF
      }
      removePostProcess(FF) {
        const jF = this.postProcesses.indexOf(FF);
        return -1 !== jF && this.postProcesses.splice(jF, 1), this.onPostProcessRemovedObservable.notifyObservers(FF), jF
      }
      removeEffectLayer(FF) {
        const jF = this.effectLayers.indexOf(FF);
        return -1 !== jF && this.effectLayers.splice(jF, 1), this.onEffectLayerRemovedObservable.notifyObservers(FF), jF
      }
      addLight(FF) {
        if (!this._blockEntityCollection) {
          this.lights.push(FF), this.sortLightsByPriority(), FF.parent || FF._addToSceneRootNodes();
          for (const jF of this.meshes) - 1 === jF.lightSources.indexOf(FF) && (jF.lightSources.push(FF), jF._resyncLightSources());
          oF.e.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(FF)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(rF.e.CompareLightsPriority)
      }
      addCamera(FF) {
        this._blockEntityCollection || (this.cameras.push(FF), oF.e.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(FF)
        })), FF.parent || FF._addToSceneRootNodes())
      }
      addSkeleton(FF) {
        this._blockEntityCollection || (this.skeletons.push(FF), oF.e.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(FF)
        })))
      }
      addParticleSystem(FF) {
        this._blockEntityCollection || (this.bY.push(FF), oF.e.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(FF)
        })))
      }
      addAnimation(FF) {
        this._blockEntityCollection || this.animations.push(FF)
      }
      addAnimationGroup(FF) {
        this._blockEntityCollection || (this.animationGroups.push(FF), oF.e.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(FF)
        })))
      }
      addMultiMaterial(FF) {
        this._blockEntityCollection || (this.multiMaterials.push(FF), oF.e.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(FF)
        })))
      }
      addMaterial(FF) {
        this._blockEntityCollection || FF.TE() === this && -1 !== FF._indexInSceneMaterialArray || (FF._indexInSceneMaterialArray = this.materials.length, this.materials.push(FF), oF.e.SetImmediate((() => {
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
        this.frameGraphs.push(FF), oF.e.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(FF)
        }))
      }
      addObjectRenderer(FF) {
        this.objectRenderers.push(FF), oF.e.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(FF)
        }))
      }
      addPostProcess(FF) {
        this._blockEntityCollection || (this.postProcesses.push(FF), oF.e.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(FF)
        })))
      }
      addEffectLayer(FF) {
        this._blockEntityCollection || (this.effectLayers.push(FF), oF.e.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(FF)
        })))
      }
      switchActiveCamera(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = FF, jF && FF.attachControl())
      }
      setActiveCameraById(FF) {
        const jF = this.getCameraById(FF);
        return jF ? (this.activeCamera = jF, jF) : null
      }
      setActiveCameraByName(FF) {
        const jF = this.getCameraByName(FF);
        return jF ? (this.activeCamera = jF, jF) : null
      }
      getAnimationGroupByName(FF) {
        for (let jF = 0; jF < this.animationGroups.length; jF++)
          if (this.animationGroups[jF].name === FF) return this.animationGroups[jF];
        return null
      }
      _getMaterial(FF, jF) {
        for (let pF = 0; pF < this.materials.length; pF++) {
          const FF = this.materials[pF];
          if (jF(FF)) return FF
        }
        if (FF)
          for (let pF = 0; pF < this.multiMaterials.length; pF++) {
            const FF = this.multiMaterials[pF];
            if (jF(FF)) return FF
          }
        return null
      }
      getMaterialByUniqueID(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(FF, jF)
      }
      getMaterialByUniqueId(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(jF, (jF => jF.uniqueId === FF))
      }
      getMaterialById(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(jF, (jF => jF.id === FF))
      }
      getMaterialByName(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(jF, (jF => jF.name === FF))
      }
      getLastMaterialById(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let pF = this.materials.length - 1; pF >= 0; pF--)
          if (this.materials[pF].id === FF) return this.materials[pF];
        if (jF)
          for (let pF = this.multiMaterials.length - 1; pF >= 0; pF--)
            if (this.multiMaterials[pF].id === FF) return this.multiMaterials[pF];
        return null
      }
      getTextureByUniqueId(FF) {
        for (let jF = 0; jF < this.textures.length; jF++)
          if (this.textures[jF].uniqueId === FF) return this.textures[jF];
        return null
      }
      getTextureByName(FF) {
        for (let jF = 0; jF < this.textures.length; jF++)
          if (this.textures[jF].name === FF) return this.textures[jF];
        return null
      }
      getCameraById(FF) {
        for (let jF = 0; jF < this.cameras.length; jF++)
          if (this.cameras[jF].id === FF) return this.cameras[jF];
        return null
      }
      getCameraByUniqueId(FF) {
        for (let jF = 0; jF < this.cameras.length; jF++)
          if (this.cameras[jF].uniqueId === FF) return this.cameras[jF];
        return null
      }
      getCameraByName(FF) {
        for (let jF = 0; jF < this.cameras.length; jF++)
          if (this.cameras[jF].name === FF) return this.cameras[jF];
        return null
      }
      getBoneById(FF) {
        for (let jF = 0; jF < this.skeletons.length; jF++) {
          const pF = this.skeletons[jF];
          for (let jF = 0; jF < pF.bones.length; jF++)
            if (pF.bones[jF].id === FF) return pF.bones[jF]
        }
        return null
      }
      getBoneByName(FF) {
        for (let jF = 0; jF < this.skeletons.length; jF++) {
          const pF = this.skeletons[jF];
          for (let jF = 0; jF < pF.bones.length; jF++)
            if (pF.bones[jF].name === FF) return pF.bones[jF]
        }
        return null
      }
      getLightByName(FF) {
        for (let jF = 0; jF < this.lights.length; jF++)
          if (this.lights[jF].name === FF) return this.lights[jF];
        return null
      }
      getLightById(FF) {
        for (let jF = 0; jF < this.lights.length; jF++)
          if (this.lights[jF].id === FF) return this.lights[jF];
        return null
      }
      getLightByUniqueId(FF) {
        for (let jF = 0; jF < this.lights.length; jF++)
          if (this.lights[jF].uniqueId === FF) return this.lights[jF];
        return null
      }
      getParticleSystemById(FF) {
        for (let jF = 0; jF < this.bY.length; jF++)
          if (this.bY[jF].id === FF) return this.bY[jF];
        return null
      }
      getGeometryById(FF) {
        for (let jF = 0; jF < this.geometries.length; jF++)
          if (this.geometries[jF].id === FF) return this.geometries[jF];
        return null
      }
      _getGeometryByUniqueId(FF) {
        if (this._geometriesByUniqueId) {
          const jF = this._geometriesByUniqueId[FF];
          if (void 0 !== jF) return this.geometries[jF]
        } else
          for (let jF = 0; jF < this.geometries.length; jF++)
            if (this.geometries[jF].uniqueId === FF) return this.geometries[jF];
        return null
      }
      getFrameGraphByName(FF) {
        for (let jF = 0; jF < this.frameGraphs.length; jF++)
          if (this.frameGraphs[jF].name === FF) return this.frameGraphs[jF];
        return null
      }
      pushGeometry(FF, jF) {
        return !(!jF && this._getGeometryByUniqueId(FF.uniqueId)) && (this.addGeometry(FF), oF.e.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(FF)
        })), !0)
      }
      removeGeometry(FF) {
        let jF;
        if (this._geometriesByUniqueId) {
          if (jF = this._geometriesByUniqueId[FF.uniqueId], void 0 === jF) return !1
        } else if (jF = this.geometries.indexOf(FF), jF < 0) return !1;
        if (jF !== this.geometries.length - 1) {
          const FF = this.geometries[this.geometries.length - 1];
          FF && (this.geometries[jF] = FF, this._geometriesByUniqueId && (this._geometriesByUniqueId[FF.uniqueId] = jF))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[FF.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(FF), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(FF) {
        for (let jF = 0; jF < this.meshes.length; jF++)
          if (this.meshes[jF].id === FF) return this.meshes[jF];
        return null
      }
      getMeshesById(FF) {
        return this.meshes.filter((function(jF) {
          return jF.id === FF
        }))
      }
      getTransformNodeById(FF) {
        for (let jF = 0; jF < this.transformNodes.length; jF++)
          if (this.transformNodes[jF].id === FF) return this.transformNodes[jF];
        return null
      }
      getTransformNodeByUniqueId(FF) {
        for (let jF = 0; jF < this.transformNodes.length; jF++)
          if (this.transformNodes[jF].uniqueId === FF) return this.transformNodes[jF];
        return null
      }
      getTransformNodesById(FF) {
        return this.transformNodes.filter((function(jF) {
          return jF.id === FF
        }))
      }
      getMeshByUniqueId(FF) {
        for (let jF = 0; jF < this.meshes.length; jF++)
          if (this.meshes[jF].uniqueId === FF) return this.meshes[jF];
        return null
      }
      getLastMeshById(FF) {
        for (let jF = this.meshes.length - 1; jF >= 0; jF--)
          if (this.meshes[jF].id === FF) return this.meshes[jF];
        return null
      }
      getLastTransformNodeById(FF) {
        for (let jF = this.transformNodes.length - 1; jF >= 0; jF--)
          if (this.transformNodes[jF].id === FF) return this.transformNodes[jF];
        return null
      }
      getLastEntryById(FF) {
        let jF;
        for (jF = this.meshes.length - 1; jF >= 0; jF--)
          if (this.meshes[jF].id === FF) return this.meshes[jF];
        for (jF = this.transformNodes.length - 1; jF >= 0; jF--)
          if (this.transformNodes[jF].id === FF) return this.transformNodes[jF];
        for (jF = this.cameras.length - 1; jF >= 0; jF--)
          if (this.cameras[jF].id === FF) return this.cameras[jF];
        for (jF = this.lights.length - 1; jF >= 0; jF--)
          if (this.lights[jF].id === FF) return this.lights[jF];
        for (jF = this.skeletons.length - 1; jF >= 0; jF--) {
          const pF = this.skeletons[jF];
          for (let jF = pF.bones.length - 1; jF >= 0; jF--)
            if (pF.bones[jF].id === FF) return pF.bones[jF]
        }
        return null
      }
      getNodeById(FF) {
        const jF = this.getMeshById(FF);
        if (jF) return jF;
        const pF = this.getTransformNodeById(FF);
        if (pF) return pF;
        const HF = this.getLightById(FF);
        if (HF) return HF;
        const oF = this.getCameraById(FF);
        if (oF) return oF;
        const vF = this.getBoneById(FF);
        return vF || null
      }
      getNodeByName(FF) {
        const jF = this.getMeshByName(FF);
        if (jF) return jF;
        const pF = this.getTransformNodeByName(FF);
        if (pF) return pF;
        const HF = this.getLightByName(FF);
        if (HF) return HF;
        const oF = this.getCameraByName(FF);
        if (oF) return oF;
        const vF = this.getBoneByName(FF);
        return vF || null
      }
      getMeshByName(FF) {
        for (let jF = 0; jF < this.meshes.length; jF++)
          if (this.meshes[jF].name === FF) return this.meshes[jF];
        return null
      }
      getTransformNodeByName(FF) {
        for (let jF = 0; jF < this.transformNodes.length; jF++)
          if (this.transformNodes[jF].name === FF) return this.transformNodes[jF];
        return null
      }
      getLastSkeletonById(FF) {
        for (let jF = this.skeletons.length - 1; jF >= 0; jF--)
          if (this.skeletons[jF].id === FF) return this.skeletons[jF];
        return null
      }
      getSkeletonByUniqueId(FF) {
        for (let jF = 0; jF < this.skeletons.length; jF++)
          if (this.skeletons[jF].uniqueId === FF) return this.skeletons[jF];
        return null
      }
      getSkeletonById(FF) {
        for (let jF = 0; jF < this.skeletons.length; jF++)
          if (this.skeletons[jF].id === FF) return this.skeletons[jF];
        return null
      }
      getSkeletonByName(FF) {
        for (let jF = 0; jF < this.skeletons.length; jF++)
          if (this.skeletons[jF].name === FF) return this.skeletons[jF];
        return null
      }
      getMorphTargetManagerById(FF) {
        for (let jF = 0; jF < this.morphTargetManagers.length; jF++)
          if (this.morphTargetManagers[jF].uniqueId === FF) return this.morphTargetManagers[jF];
        return null
      }
      getMorphTargetById(FF) {
        for (let jF = 0; jF < this.morphTargetManagers.length; ++jF) {
          const pF = this.morphTargetManagers[jF];
          for (let jF = 0; jF < pF.numTargets; ++jF) {
            const HF = pF.getTarget(jF);
            if (HF.id === FF) return HF
          }
        }
        return null
      }
      getMorphTargetByName(FF) {
        for (let jF = 0; jF < this.morphTargetManagers.length; ++jF) {
          const pF = this.morphTargetManagers[jF];
          for (let jF = 0; jF < pF.numTargets; ++jF) {
            const HF = pF.getTarget(jF);
            if (HF.name === FF) return HF
          }
        }
        return null
      }
      getPostProcessByName(FF) {
        for (let jF = 0; jF < this.postProcesses.length; ++jF) {
          const pF = this.postProcesses[jF];
          if (pF.name === FF) return pF
        }
        return null
      }
      isActiveMesh(FF) {
        return -1 !== this._activeMeshes.indexOf(FF)
      }
      get uid() {
        return this._uid || (this._uid = HF.l.RandomId()), this._uid
      }
      addExternalData(FF, jF) {
        return this._externalData || (this._externalData = new KF), this._externalData.add(FF, jF)
      }
      getExternalData(FF) {
        return this._externalData ? this._externalData.get(FF) : null
      }
      getOrAddExternalDataWithFactory(FF, jF) {
        return this._externalData || (this._externalData = new KF), this._externalData.getOrAddWithFactory(FF, jF)
      }
      removeExternalData(FF) {
        return this._externalData.remove(FF)
      }
      _evaluateSubMesh(FF, jF, pF, HF) {
        if (HF || FF.isInFrustum(this._frustumPlanes)) {
          for (let HF = 0, oF = this._evaluateSubMeshStage; HF < oF.length; HF++) {
            oF[HF].action(jF, FF)
          }
          const pF = FF.rl();
          null !== pF && void 0 !== pF && (pF.hasRenderTargetTextures && null != pF.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(pF) && (this._processedMaterials.push(pF), this._materialsRenderTargets.concatWithNoDuplicate(pF.getRenderTargetTextures())), this._renderingManager.dispatch(FF, jF, pF))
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
            const jF = this.activeCameras[FF];
            jF && jF._activeMeshes && jF._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let FF = 0; FF < this.textures.length; FF++) {
            const jF = this.textures[FF];
            jF && jF.renderList && jF.freeRenderingGroups()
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
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          vF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const WF = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const FF of WF) FF.objectRenderer._freezeActiveMeshes(HF);
          return this._freezeActiveMeshesCancel = (0, oF.f)((() => {
            let FF = !0,
              jF = !0;
            for (const pF of WF) FF && (FF = pF.objectRenderer._isFrozen), jF && (jF = null !== pF.objectRenderer._freezeActiveMeshesCancel);
            if (FF) return !0;
            if (!jF) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = vF, this._skipEvaluateActiveMeshesCompletely = FF, jF?.()
          }), ((FF, jF) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), jF) {
              const jF = "Scene: Timeout while waiting for meshes to be frozen.";
              pF ? pF(jF) : (Fp.e.Error(jF), FF && Fp.e.Error(FF))
            } else {
              const jF = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              pF ? pF(jF) : (Fp.e.Error(jF), FF && (Fp.e.Error(FF), FF.stack && Fp.e.Error(FF.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = vF, this._skipEvaluateActiveMeshesCompletely = FF, HF)
              for (let FF = 0; FF < this._activeMeshes.length; FF++) this._activeMeshes.data[FF]._freeze();
            jF && jF()
          } else pF && pF("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let FF = 0; FF < this.meshes.length; FF++) {
          const jF = this.meshes[FF];
          jF._internalAbstractMeshDataInfo && (jF._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const FF = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const jF of FF) jF.objectRenderer._unfreezeActiveMeshes()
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
            for (let jF = 0; jF < FF; jF++) {
              this._activeMeshes.data[jF].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const FF = this._activeParticleSystems.length;
            for (let jF = 0; jF < FF; jF++) this._activeParticleSystems.data[jF].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let oF = 0, vF = this._beforeEvaluateActiveMeshStage; oF < vF.length; oF++) {
          vF[oF].action()
        }
        const FF = this.getActiveMeshCandidates(),
          jF = FF.length,
          pF = GF.c.Enabled,
          HF = this.customLODSelector;
        for (let oF = 0; oF < jF; oF++) {
          const jF = FF.data[oF],
            vF = !HF && !jF.uE && !jF._internalMeshDataInfo?._LODLevels.length;
          let WF, tF;
          if ((vF || (WF = jF._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), WF ? WF[1] = -1 : (WF = [jF, -1], jF._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, WF))), !jF.isBlocked) && (pF && this._totalVertices.addCount(jF.getTotalVertices(), !1), jF.isReady() && jF.isEnabled() && !jF.Xq.hasAZeroComponent)) {
            if (jF.computeWorldMatrix(), jF.actionManager && jF.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(jF), vF) tF = jF;
            else if (tF = HF ? HF(jF, this.activeCamera) : jF.getLOD(this.activeCamera), WF[0] = tF, WF[1] = this._frameId, void 0 === tF || null === tF) continue;
            if (tF !== jF && 0 !== tF.billboardMode && tF.computeWorldMatrix(), jF._preActivate(), jF.isVisible && jF.visibility > 0 && 0 !== (jF.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || jF.Sl || jF.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(jF), this.activeCamera._activeMeshes.push(jF), tF !== jF && tF._activate(this._renderId, !1);
              for (let FF = 0, pF = this._preActiveMeshStage; FF < pF.length; FF++) {
                pF[FF].action(jF)
              }
              jF._activate(this._renderId, !1) && (jF.uE ? jF._internalAbstractMeshDataInfo._actAsRegularMesh && (tF = jF) : tF._internalAbstractMeshDataInfo._onlyForInstances = !1, tF._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(jF, tF)), jF._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let FF = 0; FF < this.bY.length; FF++) {
            const jF = this.bY[FF];
            if (!jF.isStarted() || !jF.emitter) continue;
            const pF = jF.emitter;
            pF.position && !pF.isEnabled() || (this._activeParticleSystems.push(jF), jF.animate(), this._renderingManager.dispatchParticles(jF))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(FF) {
        this._skeletonsEnabled && FF.skeleton && (this._activeSkeletons.pushNoDuplicate(FF.skeleton) && (FF.skeleton.prepare(), this._activeBones.addCount(FF.skeleton.bones.length, !1)), FF.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(FF) && this.frameGraph && FF.applySkeleton(FF.skeleton))
      }
      _activeMesh(FF, jF) {
        this._prepareSkeleton(jF);
        let pF = FF.BKF || FF.uE || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || jF.Sl;
        if (jF && jF.hY && jF.hY.length > 0) {
          const HF = this.getActiveSubMeshCandidates(jF),
            oF = HF.length;
          pF = pF || 1 === oF;
          for (let vF = 0; vF < oF; vF++) {
            const oF = HF.data[vF];
            this._evaluateSubMesh(oF, jF, FF, pF)
          }
        }
      }
      updateTransformMatrix(FF) {
        const jF = this.activeCamera;
        if (jF)
          if (jF._renderingMultiview) {
            const pF = jF._rigCameras[0],
              HF = jF._rigCameras[1];
            this.setTransformMatrix(pF.getViewMatrix(), pF.getProjectionMatrix(FF), HF.getViewMatrix(), HF.getProjectionMatrix(FF))
          } else this.setTransformMatrix(jF.getViewMatrix(), jF.getProjectionMatrix(FF))
      }
      _bindFrameBuffer(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (FF && FF._multiviewTexture ? FF._multiviewTexture._bindFrameBuffer() : FF && FF.outputRenderTarget ? FF.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), jF && this._clearFrameBuffer(FF)
      }
      _clearFrameBuffer(FF) {
        if (FF && FF._multiviewTexture);
        else if (FF && FF.outputRenderTarget && !FF._renderingMultiview) {
          const jF = FF.outputRenderTarget;
          jF.onClearObservable.hasObservers() ? jF.onClearObservable.notifyObservers(this._engine) : jF.skipInitialClear || FF.isRightCamera || (this.autoClear && this._engine.clear(jF.clearColor || this._clearColor, !jF._cleared, !0, !0), jF._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (FF && FF._skipRendering) return;
        const oF = this._engine;
        if (this._activeCamera = FF, !this.activeCamera) throw new Error("Active camera not set");
        if (oF.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && pF) {
          let jF = !0;
          FF._renderingMultiview && FF.outputRenderTarget && (jF = FF.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, FF.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), FF._renderingMultiview && FF.outputRenderTarget && (FF.outputRenderTarget.skipInitialClear = jF)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = FF.outputRenderTarget?.renderPassId ?? FF.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let HF = 0; HF < this._softwareSkinnedMeshes.length; HF++) {
          const FF = this._softwareSkinnedMeshes.data[HF];
          FF.applySkeleton(FF.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), FF.customRenderTargets && FF.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(FF.customRenderTargets), jF && jF.customRenderTargets && jF.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(jF.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let HF = 0, tF = this._gatherActiveCameraRenderTargetsStage; HF < tF.length; HF++) {
          tF[HF].action(this._renderTargets)
        }
        let vF = !1;
        if (this.renderTargetsEnabled) {
          let FF;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            HF.l.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const jF = this.getBoundingBoxRenderer?.();
            for (let pF = 0; pF < this._renderTargets.length; pF++) {
              const HF = this._renderTargets.data[pF];
              if (HF._shouldRender()) {
                this._renderId++;
                const pF = HF.activeCamera && HF.activeCamera !== this.activeCamera;
                jF && !FF && (FF = jF.renderList.length > 0 ? jF.renderList.data.slice() : [], FF.length = jF.renderList.length), HF.render(pF, this.dumpNextRenderTargets), vF = !0
              }
            }
            jF && FF && (jF.renderList.data = FF, jF.renderList.length = FF.length), HF.l.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const jF = this.getBoundingBoxRenderer?.();
            jF && !FF && (FF = jF.renderList.length > 0 ? jF.renderList.data.slice() : [], FF.length = jF.renderList.length);
            for (let FF = 0, pF = this._cameraDrawRenderTargetStage; FF < pF.length; FF++) {
              vF = pF[FF].action(this.activeCamera) || vF
            }
            jF && FF && (jF.renderList.data = FF, jF.renderList.length = FF.length)
          }
          this._intermediateRendering = !1
        }
        vF && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || FF._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let HF = 0, tF = this._beforeCameraDrawStage; HF < tF.length; HF++) {
          tF[HF].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const WF = oF.snapshotRendering && 1 === oF.snapshotRenderingMode;
        WF && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !WF), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let HF = 0, tF = this._afterCameraDrawStage; HF < tF.length; HF++) {
          tF[HF].action(this.activeCamera)
        }
        if (this.postProcessManager && !FF._multiviewTexture) {
          const jF = FF.outputRenderTarget ? FF.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(FF.isIntermediate, jF)
        }
        for (let HF = 0, tF = this._afterCameraPostProcessStage; HF < tF.length; HF++) {
          tF[HF].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === FF.cameraRigMode || FF._renderingMultiview) return FF._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(FF, void 0, jF), void this.onAfterRenderCameraObservable.notifyObservers(FF);
        if (FF._useMultiviewToSingleView) this._renderMultiviewToSingleView(FF);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(FF);
          for (let jF = 0; jF < FF._rigCameras.length; jF++) this._renderForCamera(FF._rigCameras[jF], FF)
        }
        this._activeCamera = FF, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(FF)
      }
      _checkIntersections() {
        for (let FF = 0; FF < this._meshesForIntersections.length; FF++) {
          const jF = this._meshesForIntersections.data[FF];
          if (jF.actionManager)
            for (let FF = 0; jF.actionManager && FF < jF.actionManager.actions.length; FF++) {
              const pF = jF.actionManager.actions[FF];
              if (12 === pF.trigger || 13 === pF.trigger) {
                const FF = pF.getTriggerParameter(),
                  HF = FF.mesh ? FF.mesh : FF,
                  oF = HF.VKF(jF, FF.usePreciseIntersection),
                  vF = jF._intersectionsInProgress.indexOf(HF);
                oF && -1 === vF ? 12 === pF.trigger ? (pF._executeCurrent(lF.CreateNew(jF, void 0, HF)), jF._intersectionsInProgress.push(HF)) : 13 === pF.trigger && jF._intersectionsInProgress.push(HF) : !oF && vF > -1 && (13 === pF.trigger && pF._executeCurrent(lF.CreateNew(jF, void 0, HF)), jF.actionManager.hasSpecificTrigger(13, (FF => {
                  const jF = FF.mesh ? FF.mesh : FF;
                  return HF === jF
                })) && 13 !== pF.trigger || jF._intersectionsInProgress.splice(vF, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(FF) {}
      _animate(FF) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let FF = Math.max(vp.MinDeltaTime, Math.min(this._engine.getDeltaTime(), vp.MaxDeltaTime)) + this._timeAccumulator;
          const jF = this._engine.getTimeStep(),
            pF = 1e3 / jF / 1e3;
          let HF = 0;
          const oF = this._engine.getLockstepMaxSteps();
          let vF = Math.floor(FF / jF);
          for (vF = Math.min(vF, oF); FF > 0 && HF < vF;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = jF * pF, this._animate(jF), this.onAfterAnimationsObservable.notifyObservers(this), this.mw && this._advancePhysicsEngineStep(jF), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, HF++, FF -= jF;
          this._timeAccumulator = FF < 0 ? 0 : FF
        } else {
          const FF = this.useConstantAnimationDeltaTime ? 16 : Math.max(vp.MinDeltaTime, Math.min(this._engine.getDeltaTime(), vp.MaxDeltaTime));
          this._animationRatio = .06 * FF, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.mw && this._advancePhysicsEngineStep(FF)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(FF) {
        if (FF?.outputRenderTarget && !FF?.isRigCamera && (FF.outputRenderTarget._cleared = !1), FF?.rigCameras?.length)
          for (let jF = 0; jF < FF.rigCameras.length; ++jF) {
            const pF = FF.rigCameras[jF].outputRenderTarget;
            pF && (pF._cleared = !1)
          }
      }
      resetDrawCache(FF) {
        if (this.meshes)
          for (const jF of this.meshes) jF.resetDrawCache(FF)
      }
      _renderWithFrameGraph() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, FF)
          for (const pF of this.cameras)
            if (pF.update(), 0 !== pF.cameraRigMode)
              for (let FF = 0; FF < pF._rigCameras.length; FF++) pF._rigCameras[FF].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(jF)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(FF) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const jF = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), HF.l.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let FF = 0; FF < this._renderTargets.length; FF++) {
            const pF = this._renderTargets.data[FF],
              HF = pF.activeCamera || jF;
            this._renderRenderTarget(pF, HF, !0, this.dumpNextRenderTargets)
          }
          HF.l.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let pF = 0, HF = this._beforeClearStage; pF < HF.length; pF++) {
          HF[pF].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const jF = this.getActiveMeshCandidates(),
            pF = jF.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let FF = 0; FF < pF; FF++) {
                const pF = jF.data[FF];
                pF._internalAbstractMeshDataInfo._wasActiveLastFrame && pF.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const FF = this._activeParticleSystems.length;
              for (let jF = 0; jF < FF; jF++) this._activeParticleSystems.data[jF].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let HF = 0; HF < pF; HF++) {
              const pF = jF.data[HF];
              pF._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, pF.isBlocked || (this._totalVertices.addCount(pF.getTotalVertices(), !1), pF.isReady() && pF.isEnabled() && !pF.Xq.hasAZeroComponent && (pF.computeWorldMatrix(FF), pF.actionManager && pF.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(pF)))
            }
            if (this.particlesEnabled)
              for (let FF = 0; FF < this.bY.length; FF++) {
                const jF = this.bY[FF];
                if (!jF.isStarted() || !jF.emitter) continue;
                const pF = jF.emitter;
                pF.position && !pF.isEnabled() || (this._activeParticleSystems.push(jF), jF.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, FF._shouldRender()) {
          if (this._renderId++, this.activeCamera = jF, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), FF.render(pF, HF)
        }
        this._intermediateRendering = !1
      }
      render() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.BX) return;
        const pF = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(FF, jF)
        } finally {
          this._renderingMeshEvaluationDepth = pF
        }
      }
      _renderFrame(FF, jF) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), ZF.e.TE = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const pF of this.activeCameras) this._checkCameraRenderTarget(pF);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), jF || this.animate();
        for (let pF = 0, HF = this._beforeCameraUpdateStage; pF < HF.length; pF++) {
          HF[pF].action()
        }
        if (FF)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let pF = 0; pF < this.activeCameras.length; pF++) {
              const FF = this.activeCameras[pF];
              if (FF.update(), 0 !== FF.cameraRigMode)
                for (let jF = 0; jF < FF._rigCameras.length; jF++) FF._rigCameras[jF].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let pF = 0; pF < this.activeCamera._rigCameras.length; pF++) this.activeCamera._rigCameras[pF].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(FF, jF);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const FF = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            HF.l.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let jF = 0; jF < this.customRenderTargets.length; jF++) {
              const pF = this.customRenderTargets[jF],
                HF = pF.activeCamera || this.activeCamera;
              this._renderRenderTarget(pF, HF, FF !== HF, this.dumpNextRenderTargets)
            }
            HF.l.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = FF?.renderPassId ?? 0, this.activeCamera = FF, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let jF = 0, pF = this._beforeClearStage; jF < pF.length; jF++) {
            pF[jF].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let jF = 0, pF = this._gatherRenderTargetsStage; jF < pF.length; jF++) {
            pF[jF].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let jF = 0; jF < this.activeCameras.length; jF++) this._processSubCameras(this.activeCameras[jF], jF > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let pF = 0, HF = this._afterRenderStage; pF < HF.length; pF++) {
          HF[pF].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let FF = 0; FF < this._toBeDisposed.length; FF++) {
            const jF = this._toBeDisposed[FF];
            jF && jF.dispose()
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
        if (this.BX) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, hF.d)(this.stopAllAnimations)) {
          for (const FF of this._activeAnimatables) FF.onAnimationEndObservable.clear(), FF.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const FF = this._activeRequests.slice();
        for (const vF of FF) vF.abort();
        this._activeRequests.length = 0;
        try {
          this.aE.notifyObservers(this)
        } catch (oF) {
          Fp.e.Error("An error occurred while calling onDisposeObservable!", oF)
        }
        this.detachControl();
        const jF = this._engine.getInputElement?.();
        if (jF)
          for (let vF = 0; vF < this.cameras.length; vF++) this.cameras[vF].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (FF => FF.dispose(!0))), this._disposeList(this.transformNodes, (FF => FF.dispose(!0)));
        const pF = this.cameras;
        this._disposeList(pF), this._disposeList(this.bY), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let HF = this._engine.scenes.indexOf(this);
        if (HF > -1 && this._engine.scenes.splice(HF, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, ZF.i)(), DF.e._LastCreatedScene === this) {
          DF.e._LastCreatedScene = null;
          let FF = DF.e.Instances.length - 1;
          for (; FF >= 0;) {
            const jF = DF.e.Instances[FF];
            if (jF.scenes.length > 0) {
              DF.e._LastCreatedScene = jF.scenes[this._engine.scenes.length - 1];
              break
            }
            FF--
          }
        }
        HF = this._engine._virtualScenes.indexOf(this), HF > -1 && this._engine._virtualScenes.splice(HF, 1), this._engine.wipeCaches(!0), this.aE.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(FF, jF) {
        const pF = FF.slice(0);
        jF = jF ?? (FF => FF.dispose());
        for (const HF of pF) jF(HF);
        FF.length = 0
      }
      get BX() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let FF = 0; FF < this.meshes.length; FF++) {
          const jF = this.meshes[FF].geometry;
          jF && jF.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const FF of this.textures) {
          FF._buffer && (FF._buffer = null)
        }
      }
      getWorldExtends(FF) {
        const jF = new CF.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          pF = new CF.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        FF = FF || (() => !0);
        const HF = this.meshes.filter(FF);
        for (const oF of HF) {
          if (oF.computeWorldMatrix(!0), !oF.hY || 0 === oF.hY.length || oF.infiniteDistance) continue;
          const FF = oF.KU(),
            HF = FF.boundingBox.minimumWorld,
            vF = FF.boundingBox.maximumWorld;
          CF.q.CheckExtends(HF, jF, pF), CF.q.CheckExtends(vF, jF, pF)
        }
        return jF.x === Number.MAX_VALUE ? {
          min: CF.q.Zero(),
          max: CF.q.Zero()
        } : {
          min: jF,
          max: pF
        }
      }
      createPickingRay(FF, jF, pF, HF) {
        throw (0, hF.l)("Ray")
      }
      createPickingRayToRef(FF, jF, pF, HF, oF) {
        throw (0, hF.l)("Ray")
      }
      createPickingRayInCameraSpace(FF, jF, pF) {
        throw (0, hF.l)("Ray")
      }
      createPickingRayInCameraSpaceToRef(FF, jF, pF, HF) {
        throw (0, hF.l)("Ray")
      }
      Di(FF, jF, pF, HF, oF, vF) {
        const WF = (0, hF.l)("Ray", !0);
        return WF && Fp.e.Warn(WF), new iF.d
      }
      pickWithBoundingInfo(FF, jF, pF, HF, oF) {
        const vF = (0, hF.l)("Ray", !0);
        return vF && Fp.e.Warn(vF), new iF.d
      }
      pickWithRay(FF, jF, pF, HF) {
        throw (0, hF.l)("Ray")
      }
      multiPick(FF, jF, pF, HF, oF) {
        throw (0, hF.l)("Ray")
      }
      multiPickWithRay(FF, jF, pF) {
        throw (0, hF.l)("Ray")
      }
      setPointerOverMesh(FF, jF, pF) {
        this._inputManager.setPointerOverMesh(FF, jF, pF)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const FF of this.geometries) FF._rebuild();
        for (const FF of this.meshes) FF._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const FF of this._components) FF.rebuild();
        for (const FF of this.bY) FF.rebuild();
        if (this.spriteManagers)
          for (const FF of this.spriteManagers) FF.rebuild()
      }
      _rebuildTextures() {
        for (const FF of this.textures) FF._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(FF, jF, pF) {
        if (void 0 === jF) return FF;
        const HF = [];
        for (const oF in FF) {
          const vF = FF[oF];
          zF.c && zF.c.MatchesQuery(vF, jF) && (!pF || pF(vF)) && HF.push(vF)
        }
        return HF
      }
      getMeshesByTags(FF, jF) {
        return this._getByTags(this.meshes, FF, jF)
      }
      getCamerasByTags(FF, jF) {
        return this._getByTags(this.cameras, FF, jF)
      }
      getLightsByTags(FF, jF) {
        return this._getByTags(this.lights, FF, jF)
      }
      getMaterialByTags(FF, jF) {
        return this._getByTags(this.materials, FF, jF).concat(this._getByTags(this.multiMaterials, FF, jF))
      }
      getTransformNodesByTags(FF, jF) {
        return this._getByTags(this.transformNodes, FF, jF)
      }
      setRenderingOrder(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(FF, jF, pF, HF)
      }
      setRenderingAutoClearDepthStencil(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(FF, jF, pF, HF)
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
      markAllMaterialsAsDirty(FF, jF) {
        if (!this._blockMaterialDirtyMechanism)
          for (const pF of this.materials) jF && !jF(pF) || pF.AHF(FF)
      }
      _loadFile(FF, jF, pF, HF, oF, vF, WF) {
        const tF = (0, uF.q)(FF, jF, pF, HF ? this.offlineProvider : void 0, oF, vF, WF);
        return this._activeRequests.push(tF), tF.onCompleteObservable.add((FF => {
          this._activeRequests.splice(this._activeRequests.indexOf(FF), 1)
        })), tF
      }
      async _loadFileAsync(FF, jF, pF, HF, oF) {
        return await new Promise(((vF, WF) => {
          this._loadFile(FF, (FF => {
            vF(FF)
          }), jF, pF, HF, ((FF, jF) => {
            WF(jF)
          }), oF)
        }))
      }
      async _loadDelayedFileAsync(FF, jF, pF) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const HF = `${FF}|${jF?"binary":"string"}`;
        let oF = this._delayedFileRequests.get(HF);
        if (!oF) {
          oF = jF ? this._loadFileAsync(FF, void 0, pF, !0) : this._loadFileAsync(FF, void 0, pF, !1);
          const vF = oF;
          (async () => {
            try {
              await vF
            } catch {}
            this._delayedFileRequests?.delete(HF)
          })(), this._delayedFileRequests.set(HF, oF)
        }
        return await oF
      }
      _requestFile(FF, jF, pF, HF, oF, vF, WF) {
        const tF = (0, uF.E)(FF, jF, pF, HF ? this.offlineProvider : void 0, oF, vF, WF);
        return this._activeRequests.push(tF), tF.onCompleteObservable.add((FF => {
          this._activeRequests.splice(this._activeRequests.indexOf(FF), 1)
        })), tF
      }
      async _requestFileAsync(FF, jF, pF, HF, oF) {
        return await new Promise(((vF, WF) => {
          this._requestFile(FF, (FF => {
            vF(FF)
          }), jF, pF, HF, (FF => {
            WF(FF)
          }), oF)
        }))
      }
      _readFile(FF, jF, pF, HF, oF) {
        const vF = (0, uF.y)(FF, jF, pF, HF, oF);
        return this._activeRequests.push(vF), vF.onCompleteObservable.add((FF => {
          this._activeRequests.splice(this._activeRequests.indexOf(FF), 1)
        })), vF
      }
      async _readFileAsync(FF, jF, pF) {
        return await new Promise(((HF, oF) => {
          this._readFile(FF, (FF => {
            HF(FF)
          }), jF, pF, (FF => {
            oF(FF)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, hF.l)("performanceViewerSceneExtension")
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
    vp.FOGMODE_NONE = 0, vp.FOGMODE_EXP = 1, vp.FOGMODE_EXP2 = 2, vp.FOGMODE_LINEAR = 3, vp.MinDeltaTime = 1, vp.MaxDeltaTime = 1e3, vp._OriginalDefaultMaterialFactory = vp.DefaultMaterialFactory;
    let Wp = !1;

    function tp() {
      Wp || (Wp = !0, (0, jp.d)("BABYLON.Scene", vp))
    }(NF = vp.prototype).sortActiveAnimatables ?? (NF.sortActiveAnimatables = (0, hF.k)("Scene", "sortActiveAnimatables")), (Fj = vp.prototype).beginWeightedAnimation ?? (Fj.beginWeightedAnimation = (0, hF.k)("Scene", "beginWeightedAnimation")), (jj = vp.prototype).beginAnimation ?? (jj.beginAnimation = (0, hF.k)("Scene", "beginAnimation")), (pj = vp.prototype).beginHierarchyAnimation ?? (pj.beginHierarchyAnimation = (0, hF.k)("Scene", "beginHierarchyAnimation")), (Hj = vp.prototype).beginDirectAnimation ?? (Hj.beginDirectAnimation = (0, hF.k)("Scene", "beginDirectAnimation")), (oj = vp.prototype).beginDirectHierarchyAnimation ?? (oj.beginDirectHierarchyAnimation = (0, hF.k)("Scene", "beginDirectHierarchyAnimation")), (vj = vp.prototype).getAnimatableByTarget ?? (vj.getAnimatableByTarget = (0, hF.k)("Scene", "getAnimatableByTarget")), (Wj = vp.prototype).getAllAnimatablesByTarget ?? (Wj.getAllAnimatablesByTarget = (0, hF.k)("Scene", "getAllAnimatablesByTarget")), (tj = vp.prototype).stopAllAnimations ?? (tj.stopAllAnimations = (0, hF.k)("Scene", "stopAllAnimations")), (Kj = vp.prototype).getSoundByName ?? (Kj.getSoundByName = (0, hF.k)("Scene", "getSoundByName")), (zj = vp.prototype).createOrUpdateSelectionOctree ?? (zj.createOrUpdateSelectionOctree = (0, hF.k)("Scene", "createOrUpdateSelectionOctree")), (Cj = vp.prototype).createDefaultLight ?? (Cj.createDefaultLight = (0, hF.k)("Scene", "createDefaultLight")), (qj = vp.prototype).createDefaultCamera ?? (qj.createDefaultCamera = (0, hF.k)("Scene", "createDefaultCamera")), (gj = vp.prototype).createDefaultCameraOrLight ?? (gj.createDefaultCameraOrLight = (0, hF.k)("Scene", "createDefaultCameraOrLight")), (ij = vp.prototype).createDefaultSkybox ?? (ij.createDefaultSkybox = (0, hF.k)("Scene", "createDefaultSkybox")), (lj = vp.prototype).createDefaultEnvironment ?? (lj.createDefaultEnvironment = (0, hF.k)("Scene", "createDefaultEnvironment")), (sj = vp.prototype).createDefaultVRExperience ?? (sj.createDefaultVRExperience = (0, hF.k)("Scene", "createDefaultVRExperience")), (Zj = vp.prototype).createDefaultXRExperienceAsync ?? (Zj.createDefaultXRExperienceAsync = (0, hF.k)("Scene", "createDefaultXRExperienceAsync")), (yj = vp.prototype).getGlowLayerByName ?? (yj.getGlowLayerByName = (0, hF.k)("Scene", "getGlowLayerByName")), (Jj = vp.prototype).getHighlightLayerByName ?? (Jj.getHighlightLayerByName = (0, hF.k)("Scene", "getHighlightLayerByName")), (Rj = vp.prototype).getSelectionOutlineLayerByName ?? (Rj.getSelectionOutlineLayerByName = (0, hF.k)("Scene", "getSelectionOutlineLayerByName")), (Dj = vp.prototype).removeLensFlareSystem ?? (Dj.removeLensFlareSystem = (0, hF.k)("Scene", "removeLensFlareSystem")), (hj = vp.prototype).addLensFlareSystem ?? (hj.addLensFlareSystem = (0, hF.k)("Scene", "addLensFlareSystem")), (bj = vp.prototype).getLensFlareSystemByName ?? (bj.getLensFlareSystemByName = (0, hF.k)("Scene", "getLensFlareSystemByName")), (Oj = vp.prototype).getLensFlareSystemByID ?? (Oj.getLensFlareSystemByID = (0, hF.k)("Scene", "getLensFlareSystemByID")), (Yj = vp.prototype).getLensFlareSystemById ?? (Yj.getLensFlareSystemById = (0, hF.k)("Scene", "getLensFlareSystemById")), (Xj = vp.prototype).getPhysicsEngine ?? (Xj.getPhysicsEngine = (0, hF.k)("Scene", "getPhysicsEngine")), (Qj = vp.prototype).enablePhysics ?? (Qj.enablePhysics = (0, hF.k)("Scene", "enablePhysics")), (mj = vp.prototype).disablePhysicsEngine ?? (mj.disablePhysicsEngine = (0, hF.k)("Scene", "disablePhysicsEngine")), (Ij = vp.prototype).isPhysicsEnabled ?? (Ij.isPhysicsEnabled = (0, hF.k)("Scene", "isPhysicsEnabled")), (Mj = vp.prototype).deleteCompoundImpostor ?? (Mj.deleteCompoundImpostor = (0, hF.k)("Scene", "deleteCompoundImpostor")), (Tj = vp.prototype).removeReflectionProbe ?? (Tj.removeReflectionProbe = (0, hF.k)("Scene", "removeReflectionProbe")), (Lj = vp.prototype).addReflectionProbe ?? (Lj.addReflectionProbe = (0, hF.k)("Scene", "addReflectionProbe")), (xj = vp.prototype).getBoundingBoxRenderer ?? (xj.getBoundingBoxRenderer = (0, hF.k)("Scene", "getBoundingBoxRenderer")), (fj = vp.prototype).enableDepthRenderer ?? (fj.enableDepthRenderer = (0, hF.k)("Scene", "enableDepthRenderer")), (aj = vp.prototype).disableDepthRenderer ?? (aj.disableDepthRenderer = (0, hF.k)("Scene", "disableDepthRenderer")), (Vj = vp.prototype).enableFluidRenderer ?? (Vj.enableFluidRenderer = (0, hF.k)("Scene", "enableFluidRenderer")), (Ej = vp.prototype).disableFluidRenderer ?? (Ej.disableFluidRenderer = (0, hF.k)("Scene", "disableFluidRenderer")), (dj = vp.prototype).enableGeometryBufferRenderer ?? (dj.enableGeometryBufferRenderer = (0, hF.k)("Scene", "enableGeometryBufferRenderer")), (nj = vp.prototype).disableGeometryBufferRenderer ?? (nj.disableGeometryBufferRenderer = (0, hF.k)("Scene", "disableGeometryBufferRenderer")), (Bj = vp.prototype).enableIblCdfGenerator ?? (Bj.enableIblCdfGenerator = (0, hF.k)("Scene", "enableIblCdfGenerator")), (Aj = vp.prototype).disableIblCdfGenerator ?? (Aj.disableIblCdfGenerator = (0, hF.k)("Scene", "disableIblCdfGenerator")), (Uj = vp.prototype).getOutlineRenderer ?? (Uj.getOutlineRenderer = (0, hF.k)("Scene", "getOutlineRenderer")), (ej = vp.prototype).enablePrePassRenderer ?? (ej.enablePrePassRenderer = (0, hF.k)("Scene", "enablePrePassRenderer")), (Gj = vp.prototype).disablePrePassRenderer ?? (Gj.disablePrePassRenderer = (0, hF.k)("Scene", "disablePrePassRenderer")), (Sj = vp.prototype).enableSubSurfaceForPrePass ?? (Sj.enableSubSurfaceForPrePass = (0, hF.k)("Scene", "enableSubSurfaceForPrePass")), (wj = vp.prototype).disableSubSurfaceForPrePass ?? (wj.disableSubSurfaceForPrePass = (0, hF.k)("Scene", "disableSubSurfaceForPrePass")), (cj = vp.prototype).pickSprite ?? (cj.pickSprite = (0, hF.k)("Scene", "pickSprite")), (uj = vp.prototype).pickSpriteWithRay ?? (uj.pickSpriteWithRay = (0, hF.k)("Scene", "pickSpriteWithRay")), (rj = vp.prototype).multiPickSprite ?? (rj.multiPickSprite = (0, hF.k)("Scene", "multiPickSprite")), (kj = vp.prototype).multiPickSpriteWithRay ?? (kj.multiPickSpriteWithRay = (0, hF.k)("Scene", "multiPickSpriteWithRay")), (Pj = vp.prototype).setPointerOverSprite ?? (Pj.setPointerOverSprite = (0, hF.k)("Scene", "setPointerOverSprite")), (Nj = vp.prototype).getPointerOverSprite ?? (Nj.getPointerOverSprite = (0, hF.k)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(vp.prototype, "mainSoundTrack") || Object.defineProperty(vp.prototype, "mainSoundTrack", (0, hF.h)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(vp.prototype, "soundTracks") || Object.defineProperty(vp.prototype, "soundTracks", (0, hF.h)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(vp.prototype, "audioEnabled") || Object.defineProperty(vp.prototype, "audioEnabled", (0, hF.h)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(vp.prototype, "headphone") || Object.defineProperty(vp.prototype, "headphone", (0, hF.h)("Scene", "headphone")), Object.getOwnPropertyDescriptor(vp.prototype, "audioListenerPositionProvider") || Object.defineProperty(vp.prototype, "audioListenerPositionProvider", (0, hF.h)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(vp.prototype, "audioListenerRotationProvider") || Object.defineProperty(vp.prototype, "audioListenerRotationProvider", (0, hF.h)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(vp.prototype, "audioPositioningRefreshRate") || Object.defineProperty(vp.prototype, "audioPositioningRefreshRate", (0, hF.h)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(vp.prototype, "selectionOctree") || Object.defineProperty(vp.prototype, "selectionOctree", (0, hF.h)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(vp.prototype, "debugLayer") || Object.defineProperty(vp.prototype, "debugLayer", (0, hF.h)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(vp.prototype, "gamepadManager") || Object.defineProperty(vp.prototype, "gamepadManager", (0, hF.h)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(vp.prototype, "simplificationQueue") || Object.defineProperty(vp.prototype, "simplificationQueue", (0, hF.h)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(vp.prototype, "onBeforePhysicsObservable") || Object.defineProperty(vp.prototype, "onBeforePhysicsObservable", (0, hF.h)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(vp.prototype, "onAfterPhysicsObservable") || Object.defineProperty(vp.prototype, "onAfterPhysicsObservable", (0, hF.h)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(vp.prototype, "reflectionProbes") || Object.defineProperty(vp.prototype, "reflectionProbes", (0, hF.h)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(vp.prototype, "forceShowBoundingBoxes") || Object.defineProperty(vp.prototype, "forceShowBoundingBoxes", (0, hF.h)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(vp.prototype, "depthPeelingRenderer") || Object.defineProperty(vp.prototype, "depthPeelingRenderer", (0, hF.h)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(vp.prototype, "useOrderIndependentTransparency") || Object.defineProperty(vp.prototype, "useOrderIndependentTransparency", (0, hF.h)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(vp.prototype, "fluidRenderer") || Object.defineProperty(vp.prototype, "fluidRenderer", (0, hF.h)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(vp.prototype, "geometryBufferRenderer") || Object.defineProperty(vp.prototype, "geometryBufferRenderer", (0, hF.h)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(vp.prototype, "iblCdfGenerator") || Object.defineProperty(vp.prototype, "iblCdfGenerator", (0, hF.h)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(vp.prototype, "prePassRenderer") || Object.defineProperty(vp.prototype, "prePassRenderer", (0, hF.h)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(vp.prototype, "subSurfaceConfiguration") || Object.defineProperty(vp.prototype, "subSurfaceConfiguration", (0, hF.h)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(vp.prototype, "spriteManagers") || Object.defineProperty(vp.prototype, "spriteManagers", (0, hF.h)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(vp.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(vp.prototype, "onBeforeSpritesRenderingObservable", (0, hF.h)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(vp.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(vp.prototype, "onAfterSpritesRenderingObservable", (0, hF.h)("Scene", "onAfterSpritesRenderingObservable"))
  },
  42972: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF,
      f: () => oF
    });
    class HF {}
    HF.NAME_EFFECTLAYER = "EffectLayer", HF.NAME_LAYER = "Layer", HF.NAME_LENSFLARESYSTEM = "LensFlareSystem", HF.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", HF.NAME_PARTICLESYSTEM = "ParticleSystem", HF.NAME_GAMEPAD = "Gamepad", HF.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", HF.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", HF.NAME_PREPASSRENDERER = "PrePassRenderer", HF.NAME_DEPTHRENDERER = "DepthRenderer", HF.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", HF.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", HF.NAME_SPRITE = "Sprite", HF.NAME_SUBSURFACE = "SubSurface", HF.NAME_OUTLINERENDERER = "Outline", HF.NAME_PROCEDURALTEXTURE = "ProceduralTexture", HF.NAME_SHADOWGENERATOR = "ShadowGenerator", HF.NAME_OCTREE = "tKF", HF.NAME_PHYSICSENGINE = "PhysicsEngine", HF.NAME_AUDIO = "Audio", HF.NAME_FLUIDRENDERER = "FluidRenderer", HF.NAME_IBLCDFGENERATOR = "iblCDFGenerator", HF.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", HF.STEP_ISREADYFORMESH_EFFECTLAYER = 0, HF.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, HF.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, HF.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, HF.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, HF.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, HF.STEP_BEFORECAMERADRAW_PREPASS = 0, HF.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, HF.STEP_BEFORECAMERADRAW_LAYER = 2, HF.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, HF.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, HF.STEP_BEFORERENDERINGMESH_PREPASS = 0, HF.STEP_BEFORERENDERINGMESH_OUTLINE = 1, HF.STEP_AFTERRENDERINGMESH_PREPASS = 0, HF.STEP_AFTERRENDERINGMESH_OUTLINE = 1, HF.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, HF.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, HF.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, HF.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, HF.STEP_BEFORECLEAR_PREPASS = 1, HF.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, HF.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, HF.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, HF.STEP_AFTERCAMERADRAW_PREPASS = 0, HF.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, HF.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, HF.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, HF.STEP_AFTERCAMERADRAW_LAYER = 4, HF.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, HF.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, HF.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, HF.STEP_AFTERRENDER_AUDIO = 0, HF.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, HF.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, HF.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, HF.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, HF.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, HF.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, HF.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, HF.STEP_POINTERMOVE_SPRITE = 0, HF.STEP_POINTERDOWN_SPRITE = 0, HF.STEP_POINTERUP_SPRITE = 0;
    class oF extends Array {
      constructor(FF) {
        super(...FF)
      }
      static Create() {
        return Object.create(oF.prototype)
      }
      registerStep(FF, jF, pF) {
        let HF, oF = 0;
        for (; oF < this.length; oF++) {
          if (HF = this[oF].index, FF < HF) break
        }
        this.splice(oF, 0, {
          index: FF,
          component: jF,
          action: pF.bind(jF)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  42813: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF,
      e: () => tF,
      i: () => HF,
      k: () => oF,
      o: () => vF
    });

    function HF(FF, jF, pF, HF, oF, vF) {
      function WF(FF) {
        if (void 0 !== FF && "function" !== typeof FF) throw new TypeError("Function expected");
        return FF
      }
      for (var tF, KF = HF.kind, zF = "getter" === KF ? "get" : "setter" === KF ? "set" : "value", CF = !jF && FF ? HF.static ? FF : FF.prototype : null, qF = jF || (CF ? Object.getOwnPropertyDescriptor(CF, HF.name) : {}), gF = !1, iF = pF.length - 1; iF >= 0; iF--) {
        var lF = {};
        for (var sF in HF) lF[sF] = "access" === sF ? {} : HF[sF];
        for (var sF in HF.access) lF.access[sF] = HF.access[sF];
        lF.addInitializer = function(FF) {
          if (gF) throw new TypeError("Cannot add initializers after decoration has completed");
          vF.push(WF(FF || null))
        };
        var ZF = (0, pF[iF])("accessor" === KF ? {
          get: qF.get,
          set: qF.set
        } : qF[zF], lF);
        if ("accessor" === KF) {
          if (void 0 === ZF) continue;
          if (null === ZF || "object" !== typeof ZF) throw new TypeError("Object expected");
          (tF = WF(ZF.get)) && (qF.get = tF), (tF = WF(ZF.set)) && (qF.set = tF), (tF = WF(ZF.init)) && oF.unshift(tF)
        } else(tF = WF(ZF)) && ("field" === KF ? oF.unshift(tF) : qF[zF] = tF)
      }
      CF && Object.defineProperty(CF, HF.name, qF), gF = !0
    }

    function oF(FF, jF, pF) {
      for (var HF = arguments.length > 2, oF = 0; oF < jF.length; oF++) pF = HF ? jF[oF].call(FF, pF) : jF[oF].call(FF);
      return HF ? pF : void 0
    }

    function vF(FF, jF, pF) {
      return "symbol" === typeof jF && (jF = jF.description ? "[".concat(jF.description, "]") : ""), Object.defineProperty(FF, "name", {
        configurable: !0,
        value: pF ? "".concat(pF, " ", jF) : jF
      })
    }
    Object.create;
    Object.create;

    function WF(FF, jF, pF, HF) {
      if ("a" === pF && !HF) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof jF ? FF !== jF || !HF : !jF.has(FF)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === pF ? HF : "a" === pF ? HF.call(FF) : HF ? HF.value : jF.get(FF)
    }

    function tF(FF, jF, pF, HF, oF) {
      if ("m" === HF) throw new TypeError("Private method is not writable");
      if ("a" === HF && !oF) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof jF ? FF !== jF || !oF : !jF.has(FF)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === HF ? oF.call(FF, pF) : oF ? oF.value = pF : jF.set(FF, pF), pF
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);