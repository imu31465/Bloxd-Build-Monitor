export const id = 300;
export const ids = [300];
export const modules = {
  43146: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe,
      g: () => me,
      i: () => ge,
      k: () => Fe
    });
    var Be = Pe(42941),
      fe = Pe(41287),
      Ee = Pe(43080),
      Ne = Pe(42988);
    class Qe {
      get mG() {
        return this._isDisposed
      }
      constructor(ee, Me, Pe) {
        let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ee = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Qe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Fe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          ge = arguments.length > 7 ? arguments[7] : void 0,
          Ue = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Ne.b)(), ee && ee.oW ? this._engine = ee.oW().xd() : this._engine = ee, this._updatable = Pe, this._instanced = Qe, this._divisor = ge || 1, this._label = Ue, Me instanceof Be.e ? (this._data = null, this._buffer = Me) : (this._data = Me, this._buffer = null), this.byteStride = Fe ? fe : fe * Float32Array.BYTES_PER_ELEMENT, Ee || this.create()
      }
      createVertexBuffer(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Ne = arguments.length > 6 ? arguments[6] : void 0;
        const Qe = Ee ? Me : Me * Float32Array.BYTES_PER_ELEMENT,
          ge = Be ? Ee ? Be : Be * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new Fe(this._engine, this, ee, this._updatable, !0, ge, void 0 === fe ? this._instanced : fe, Qe, Pe, void 0, void 0, !0, this._divisor || Ne)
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
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !ee && this._buffer || (ee = ee || this._data, ee && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ee), this._data = ee) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(ee, this._label), this._data = ee) : this._buffer = this._engine.createVertexBuffer(ee, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.TK > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.TK, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.TK, void 0, this._label));
          fe.d.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(ee) {
        this.create(ee)
      }
      updateDirectly(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ee, Be ? Me : Me * Float32Array.BYTES_PER_ELEMENT, Pe ? Pe * this.byteStride : void 0), this._data = 0 === Me && void 0 === Pe ? ee : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class Fe {
      get mG() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(ee) {
        const Me = 0 != ee;
        this._instanceDivisor = ee, Me !== this._instanced && (this._instanced = Me, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const ee = this.getData();
        return ee ? Array.isArray(ee) ? ee.length / (this.byteStride / 4) - this.byteOffset / 4 : (ee.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(ee, Me, Pe, Be, fe, Ne, Ke, ke, ie, de) {
        let me, Oe = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Re = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          ue = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          Ze = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = ee, "object" === typeof Be && null !== Be ? (me = Be.updatable ?? !1, fe = Be.postponeInternalCreation, Ne = Be.stride, Ke = Be.instanced, ke = Be.offset, ie = Be.size, de = Be.type, Oe = Be.normalized ?? !1, Re = Be.useBytes ?? !1, ue = Be.divisor ?? 1, Ze = Be.takeBufferOwnership ?? !1, this._label = Be.label) : me = !!Be, Me instanceof Qe ? (this._buffer = Me, this._ownsBuffer = Ze) : (this._buffer = new Qe(ee, Me, me, Ne, fe, Ke, Re, ue, this._label), this._ownsBuffer = !0), this.uniqueId = Fe._Counter++, this._kind = Pe, void 0 === de) {
          const ee = this.getData();
          this.type = ee ? Ue(ee) : Fe.FLOAT
        } else this.type = de;
        const Se = (0, Ee.o)(this.type);
        Re ? (this._size = ie || (Ne ? Ne / Se : ge(Pe)), this.byteStride = Ne || this._buffer.byteStride || this._size * Se, this.byteOffset = ke || 0) : (this._size = ie || Ne || ge(Pe), this.byteStride = Ne ? Ne * Se : this._buffer.byteStride || this._size * Se, this.byteOffset = (ke || 0) * Se), this.normalized = Oe, this._instanced = void 0 !== Ke && Ke, this._instanceDivisor = Ke ? ue : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(ee) {
        switch (ee) {
          case Fe.BYTE:
            return 0;
          case Fe.UNSIGNED_BYTE:
            return 1;
          case Fe.SHORT:
            return 2;
          case Fe.UNSIGNED_SHORT:
            return 3;
          case Fe.INT:
            return 4;
          case Fe.UNSIGNED_INT:
            return 5;
          case Fe.FLOAT:
            return 6;
          case Fe.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${ee}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (Fe._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(ee, Me) {
        const Pe = this.getData();
        return Pe ? (0, Ee.l)(Pe, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ee, Me) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, Ee.o)(this.type)
      }
      bfe() {
        return this.byteOffset / (0, Ee.o)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Ee.o)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(ee) {
        this._buffer.create(ee), this._alignBuffer()
      }
      update(ee) {
        this._buffer.update(ee), this._alignBuffer()
      }
      updateDirectly(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(ee, Me, void 0, Pe), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(ee, Me) {
        (0, Ee.j)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ee, this.normalized, ((ee, Pe) => {
          for (let Be = 0; Be < this._size; Be++) Me(ee[Be], Pe + Be)
        }))
      }
      _alignBuffer() {}
    }

    function ge(ee) {
      switch (ee) {
        case Fe.UVKind:
        case Fe.UV2Kind:
        case Fe.UV3Kind:
        case Fe.UV4Kind:
        case Fe.UV5Kind:
        case Fe.UV6Kind:
          return 2;
        case Fe.NormalKind:
        case Fe.PositionKind:
          return 3;
        case Fe.ColorKind:
        case Fe.ColorInstanceKind:
        case Fe.MatricesIndicesKind:
        case Fe.MatricesIndicesExtraKind:
        case Fe.MatricesWeightsKind:
        case Fe.MatricesWeightsExtraKind:
        case Fe.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + ee + "'")
      }
    }

    function Ue(ee) {
      return ee instanceof Int8Array ? Fe.BYTE : ee instanceof Uint8Array ? Fe.UNSIGNED_BYTE : ee instanceof Int16Array ? Fe.SHORT : ee instanceof Uint16Array ? Fe.UNSIGNED_SHORT : ee instanceof Int32Array ? Fe.INT : ee instanceof Uint32Array ? Fe.UNSIGNED_INT : Fe.FLOAT
    }

    function Ke(ee) {
      return (0, Ee.o)(ee)
    }

    function ke(ee, Me, Pe, Be, fe, Ne, Qe, Fe) {
      (0, Ee.j)(ee, Me, Pe, Be, fe, Ne, Qe, ((ee, Me) => {
        for (let Pe = 0; Pe < Be; Pe++) Fe(ee[Pe], Me + Pe)
      }))
    }

    function ie(ee, Me, Pe, Be, fe, Ne, Qe, Fe) {
      return (0, Ee.l)(ee, Me, Pe, Be, fe, Ne, Qe, Fe)
    }
    Fe._Counter = 0, Fe.BYTE = 5120, Fe.UNSIGNED_BYTE = 5121, Fe.SHORT = 5122, Fe.UNSIGNED_SHORT = 5123, Fe.INT = 5124, Fe.UNSIGNED_INT = 5125, Fe.FLOAT = 5126, Fe.HALF_FLOAT = 5131, Fe.PositionKind = "position", Fe.NormalKind = "normal", Fe.TangentKind = "tangent", Fe.UVKind = "uv", Fe.UV2Kind = "uv2", Fe.UV3Kind = "uv3", Fe.UV4Kind = "uv4", Fe.UV5Kind = "uv5", Fe.UV6Kind = "uv6", Fe.ColorKind = "color", Fe.ColorInstanceKind = "instanceColor", Fe.MatricesIndicesKind = "matricesIndices", Fe.MatricesWeightsKind = "matricesWeights", Fe.MatricesIndicesExtraKind = "matricesIndicesExtra", Fe.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let de = !1;

    function me() {
      de || (de = !0, Fe.DeduceStride = ge, Fe.GetDataType = Ue, Fe.GetTypeByteLength = Ke, Fe.ForEach = ke, Fe.GetFloatData = ie)
    }
  },
  42941: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    class Be {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.TK = 0, this.is32Bits = !1, this.uniqueId = Be._Counter++
      }
    }
    Be._Counter = 0
  },
  43142: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee
    });
    var Be = Pe(39549),
      fe = Pe(43146);
    class Ee {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || Me && !this.pickedMesh.isVerticesDataPresent(fe.k.NormalKind)) return null;
        let Pe, Ee = this.pickedMesh.VEe();
        0 === Ee?.length && (Ee = null);
        const Ne = Be.o.qd[0],
          Qe = Be.o.qd[1],
          Fe = Be.o.qd[2];
        if (Me) {
          const ee = this.pickedMesh.getVerticesData(fe.k.NormalKind);
          let Me = Ee ? Be.v.FromArrayToRef(ee, 3 * Ee[3 * this.faceId], Ne) : Ne.FPe(ee[3 * this.faceId * 3], ee[3 * this.faceId * 3 + 1], ee[3 * this.faceId * 3 + 2]),
            ge = Ee ? Be.v.FromArrayToRef(ee, 3 * Ee[3 * this.faceId + 1], Qe) : Qe.FPe(ee[3 * (3 * this.faceId + 1)], ee[3 * (3 * this.faceId + 1) + 1], ee[3 * (3 * this.faceId + 1) + 2]),
            Ue = Ee ? Be.v.FromArrayToRef(ee, 3 * Ee[3 * this.faceId + 2], Fe) : Fe.FPe(ee[3 * (3 * this.faceId + 2)], ee[3 * (3 * this.faceId + 2) + 1], ee[3 * (3 * this.faceId + 2) + 2]);
          Me = Me.scale(this.bu), ge = ge.scale(this.bv), Ue = Ue.scale(1 - this.bu - this.bv), Pe = new Be.v(Me.x + ge.x + Ue.x, Me.y + ge.y + Ue.y, Me.z + ge.z + Ue.z)
        } else {
          const ee = this.pickedMesh.getVerticesData(fe.k.PositionKind),
            Me = Ee ? Be.v.FromArrayToRef(ee, 3 * Ee[3 * this.faceId], Ne) : Ne.FPe(ee[3 * this.faceId * 3], ee[3 * this.faceId * 3 + 1], ee[3 * this.faceId * 3 + 2]),
            ge = Ee ? Be.v.FromArrayToRef(ee, 3 * Ee[3 * this.faceId + 1], Qe) : Qe.FPe(ee[3 * (3 * this.faceId + 1)], ee[3 * (3 * this.faceId + 1) + 1], ee[3 * (3 * this.faceId + 1) + 2]),
            Ue = Ee ? Be.v.FromArrayToRef(ee, 3 * Ee[3 * this.faceId + 2], Fe) : Fe.FPe(ee[3 * (3 * this.faceId + 2)], ee[3 * (3 * this.faceId + 2) + 1], ee[3 * (3 * this.faceId + 2) + 2]),
            Ke = Me.subtract(ge),
            ke = Ue.subtract(ge);
          Pe = Be.v.Cross(Ke, ke)
        }
        const ge = (ee, Me) => {
          if (-1 !== this.thinInstanceIndex) {
            const Pe = ee._thinInstanceDataStorage.matrixData,
              fe = this.thinInstanceIndex << 4;
            if (Pe && Pe.length > fe) {
              const ee = Be.o.Matrix[0];
              Be.e.FromArrayToRef(Pe, fe, ee), Be.v.TransformNormalToRef(Me, ee, Me)
            }
          }
          let Pe = ee.getWorldMatrix();
          ee.nonUniformScaling && (Be.o.Matrix[0].tV(Pe), Pe = Be.o.Matrix[0], Pe.setTranslationFromFloats(0, 0, 0), Pe.invert(), Pe.transposeToRef(Be.o.Matrix[1]), Pe = Be.o.Matrix[1]), Be.v.TransformNormalToRef(Me, Pe, Me)
        };
        if (ee && ge(this.pickedMesh, Pe), this.ray) {
          const Me = Be.o.qd[0].tV(Pe);
          ee || ge(this.pickedMesh, Me), Be.v.Dot(Me, this.ray.direction) > 0 && Pe.negateInPlace()
        }
        return Pe.normalize(), Pe
      }
      getTextureCoordinates() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fe.k.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(ee)) return null;
        const Me = this.pickedMesh.VEe();
        if (!Me) return null;
        const Pe = this.pickedMesh.getVerticesData(ee);
        if (!Pe) return null;
        let Ee = Be.s.FromArray(Pe, 2 * Me[3 * this.faceId]),
          Ne = Be.s.FromArray(Pe, 2 * Me[3 * this.faceId + 1]),
          Qe = Be.s.FromArray(Pe, 2 * Me[3 * this.faceId + 2]);
        return Ee = Ee.scale(this.bu), Ne = Ne.scale(this.bv), Qe = Qe.scale(1 - this.bu - this.bv), new Be.s(Ee.x + Ne.x + Qe.x, Ee.y + Ne.y + Qe.y)
      }
    }
  },
  42988: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee
    });
    var Be = Pe(42864);
    let fe = !1;

    function Ee() {
      fe || (fe = !0, Be.ThinEngine.prototype.updateDynamicIndexBuffer = function(ee, Me) {
        let Pe;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ee), Pe = ee.is32Bits ? Me instanceof Uint32Array ? Me : new Uint32Array(Me) : Me instanceof Uint16Array ? Me : new Uint16Array(Me), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Pe, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, Be.ThinEngine.prototype.updateDynamicVertexBuffer = function(ee, Me, Pe, Be) {
        this.bindArrayBuffer(ee), void 0 === Pe && (Pe = 0);
        const fe = Me.byteLength || Me.length;
        void 0 === Be || Be >= fe && 0 === Pe ? Me instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Pe, new Float32Array(Me)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Pe, Me) : Me instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Pe, new Float32Array(Me).subarray(0, Be / 4)) : (Me = ArrayBuffer.isView(Me) ? new Uint8Array(Me.buffer, Me.byteOffset, Be) : new Uint8Array(Me, 0, Be), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Pe, Me)), this._resetVertexBufferBinding()
      })
    }
  },
  42947: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    class Be {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Me = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = Me, !ee && (ee = Me.createTexture(), !ee)) throw new Error("Unable to create webGL texture");
        this.set(ee)
      }
      setUsage() {}
      set(ee) {
        this._webGLTexture = ee
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(ee) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(ee)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const ee of this._MSAARenderBuffers) this._context.deleteRenderbuffer(ee);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[ee] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  42912: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ue
    });
    var Be = Pe(39579),
      fe = Pe(42867),
      Ee = Pe(39574),
      Ne = Pe(41287),
      Qe = Pe(39567),
      Fe = Pe(42920);
    class ge {
      constructor() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, ee && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(ee) {
        this._zOffset !== ee && (this._zOffset = ee, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(ee) {
        this._zOffsetUnits !== ee && (this._zOffsetUnits = ee, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(ee) {
        this._cullFace !== ee && (this._cullFace = ee, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(ee) {
        this._cull !== ee && (this._cull = ee, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(ee) {
        this._depthFunc !== ee && (this._depthFunc = ee, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(ee) {
        this._depthMask !== ee && (this._depthMask = ee, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(ee) {
        this._depthTest !== ee && (this._depthTest = ee, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(ee) {
        this._frontFace !== ee && (this._frontFace = ee, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(ee) {
        this.isDirty && (this._isCullDirty && (this.cull ? ee.enable(ee.CULL_FACE) : ee.disable(ee.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (ee.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (ee.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? ee.enable(ee.DEPTH_TEST) : ee.disable(ee.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (ee.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (ee.enable(ee.POLYGON_OFFSET_FILL), ee.polygonOffset(this.zOffset, this.zOffsetUnits)) : ee.disable(ee.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (ee.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class Ue {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(ee) {
        this._func !== ee && (this._func = ee, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(ee) {
        this._backFunc !== ee && (this._backFunc = ee, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(ee) {
        this._funcRef !== ee && (this._funcRef = ee, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(ee) {
        this._funcMask !== ee && (this._funcMask = ee, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(ee) {
        this._opStencilFail !== ee && (this._opStencilFail = ee, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(ee) {
        this._opDepthFail !== ee && (this._opDepthFail = ee, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(ee) {
        this._opStencilDepthPass !== ee && (this._opStencilDepthPass = ee, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(ee) {
        this._backOpStencilFail !== ee && (this._backOpStencilFail = ee, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(ee) {
        this._backOpDepthFail !== ee && (this._backOpDepthFail = ee, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(ee) {
        this._backOpStencilDepthPass !== ee && (this._backOpStencilDepthPass = ee, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(ee) {
        this._mask !== ee && (this._mask = ee, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(ee) {
        this._enabled !== ee && (this._enabled = ee, this._isStencilTestDirty = !0)
      }
      constructor() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, ee && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(ee) {
        if (!ee) return;
        const Me = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = Me ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = Me ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = Me ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = Me ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = Me ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = Me ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = Me ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = Me ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = Me ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = Me ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = Me ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = Me ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? ee.enable(ee.STENCIL_TEST) : ee.disable(ee.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (ee.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (ee.stencilFuncSeparate(ee.FRONT, this.func, this.funcRef, this.funcMask), ee.stencilFuncSeparate(ee.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (ee.stencilOpSeparate(ee.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), ee.stencilOpSeparate(ee.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class Ke {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = Ke.ALWAYS, this.opStencilFail = Ke.KEEP, this.opDepthFail = Ke.KEEP, this.opStencilDepthPass = Ke.REPLACE, this.backFunc = Ke.ALWAYS, this.backOpStencilFail = Ke.KEEP, this.backOpDepthFail = Ke.KEEP, this.backOpStencilDepthPass = Ke.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(ee) {
        this.func = ee
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(ee) {
        this.backFunc = ee
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(ee) {
        this.funcRef = ee
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(ee) {
        this.funcMask = ee
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(ee) {
        this.opStencilFail = ee
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(ee) {
        this.opDepthFail = ee
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(ee) {
        this.opStencilDepthPass = ee
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(ee) {
        this.backOpStencilFail = ee
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(ee) {
        this.backOpDepthFail = ee
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(ee) {
        this.backOpStencilDepthPass = ee
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(ee) {
        this.mask = ee
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(ee) {
        this.enabled = ee
      }
    }
    Ke.ALWAYS = 519, Ke.KEEP = 7680, Ke.REPLACE = 7681;
    var ke = Pe(42929),
      ie = Pe(42895),
      de = Pe(42853),
      me = Pe(42879),
      Oe = Pe(42889);

    function Re(ee, Me) {
      if (Me) {
        const {
          requestAnimationFrame: Pe
        } = Me;
        if ("function" === typeof Pe) return Pe(ee)
      }
      if ((0, me.i)()) {
        const {
          requestAnimationFrame: Pe
        } = Me || window;
        if ("function" === typeof Pe) return Pe(ee)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(ee);
      return setTimeout(ee, 16)
    }
    class ue {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(ee) {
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
      get XEe() {
        return this._useReverseDepthBuffer
      }
      set XEe(ee) {
        ee !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = ee, this._depthCullingState.depthFunc = ee ? 518 : 515)
      }
      setColorWrite(ee) {
        ee !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = ee)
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
      _getGlobalDefines(ee) {
        if (ee) return this.isNDCHalfZRange ? ee.IS_NDC_HALF_ZRANGE = "" : delete ee.IS_NDC_HALF_ZRANGE, this.XEe ? ee.USE_REVERSE_DEPTHBUFFER = "" : delete ee.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? ee.USE_EXACT_SRGB_CONVERSIONS = "" : delete ee.USE_EXACT_SRGB_CONVERSIONS);
        {
          let ee = "";
          return this.isNDCHalfZRange && (ee += "#define IS_NDC_HALF_ZRANGE"), this.XEe && (ee && (ee += "\n"), ee += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (ee && (ee += "\n"), ee += "#define USE_EXACT_SRGB_CONVERSIONS"), ee
        }
      }
      _rebuildInternalTextures() {
        const ee = this._internalTexturesCache.slice();
        for (const Me of ee) Me._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const ee = this._renderTargetWrapperCache.slice();
        for (const Me of ee) Me.textures?.some((ee => 15 === ee.source)) || Me._rebuild()
      }
      _rebuildEffects() {
        for (const ee in this._compiledEffects) {
          const Me = this._compiledEffects[ee];
          Me._pipelineContext = null, Me._prepareEffect()
        }
        fe.e.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        Ne.d.Warn(this.name + " context successfully restored."), this.Td.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(ee) {
        setTimeout((() => {
          this._clearEmptyResources();
          const Me = this._depthCullingState.depthTest,
            Pe = this._depthCullingState.depthFunc,
            Be = this._depthCullingState.depthMask,
            fe = this._stencilState.stencilTest;
          ee(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = Me, this._depthCullingState.depthFunc = Pe, this._depthCullingState.depthMask = Be, this._stencilState.stencilTest = fe, this._flagContextRestored()
        }), 0)
      }
      get mG() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(ee) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(ee) {}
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
          const ee = new Uint8Array(4),
            Me = [ee, ee, ee, ee, ee, ee];
          this._emptyCubeTexture = this.createRawCubeTexture(Me, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(ee) {
        this._framebufferDimensionsObject = ee
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(ee) {
        if (!ee) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const Me = this._activeRenderLoops.indexOf(ee);
        Me >= 0 && (this._activeRenderLoops.splice(Me, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: ee
            } = this.customAnimationFrameRequester;
            ee && ee(this.customAnimationFrameRequester.zd), delete this.customAnimationFrameRequester.zd
          }
        } else if (0 !== this._frameHandler) {
          const ee = this._frameHandler;
          if (this._frameHandler = 0, (0, me.i)()) {
            const {
              cancelAnimationFrame: Me
            } = this.getHostWindow() || window;
            if ("function" === typeof Me) return Me(ee)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(ee);
          return clearTimeout(ee)
        }
      }
      mJ() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      RK() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(ee) {
        this._maxFPS = ee, void 0 !== ee && (this._minFrameTime = ee <= 0 ? Number.MAX_VALUE : 1e3 / ee)
      }
      _isOverFrameTime(ee) {
        if (!ee || void 0 === this._maxFPS) return !1;
        const Me = ee - this._lastFrameTime;
        return this._lastFrameTime = ee, this._renderAccumulator += Me, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(ee) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(ee)) {
          let ee = !0;
          (this.mG || !this.renderEvenInBackground && this._windowIsBackground) && (ee = !1), ee && (this.mJ(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.RK())
        }
      }
      _renderLoop(ee) {
        this._processFrame(ee), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let ee = 0; ee < this._activeRenderLoops.length; ee++) {
          (0, this._activeRenderLoops[ee])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(ee, Me) {
        return Re(ee, Me)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.zd = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.zd) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(ee) {
        -1 === this._activeRenderLoops.indexOf(ee) && (this._activeRenderLoops.push(ee), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(ee) {
        this._depthCullingState.depthTest = ee
      }
      setZOffset(ee) {
        this._depthCullingState.zOffset = this.XEe ? -ee : ee
      }
      getZOffset() {
        const ee = this._depthCullingState.zOffset;
        return this.XEe ? -ee : ee
      }
      setZOffsetUnits(ee) {
        this._depthCullingState.zOffsetUnits = this.XEe ? -ee : ee
      }
      getZOffsetUnits() {
        const ee = this._depthCullingState.zOffsetUnits;
        return this.XEe ? -ee : ee
      }
      getHostWindow() {
        return (0, me.i)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(ee) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const ee of this.scenes) ee._rebuildTextures();
        for (const ee of this._virtualScenes) ee._rebuildTextures()
      }
      _releaseRenderTargetWrapper(ee) {
        const Me = this._renderTargetWrapperCache.indexOf(ee); - 1 !== Me && this._renderTargetWrapperCache.splice(Me, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(ee, Me, Pe) {
        const Be = Me || this.getRenderWidth(),
          fe = Pe || this.getRenderHeight(),
          Ee = ee.x || 0,
          Ne = ee.y || 0;
        this._cachedViewport = ee, this._viewport(Ee * Be, Ne * fe, Be * ee.width, fe * ee.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(ee) {
        return new Path2D(ee)
      }
      get description() {
        let ee = this.name + this.version;
        return this._caps.parallelShaderCompile && (ee += " - Parallel shader compilation"), ee
      }
      _createTextureBase(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Qe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Fe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          ge = arguments.length > 7 ? arguments[7] : void 0,
          Ue = arguments.length > 8 ? arguments[8] : void 0,
          Ke = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          ke = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          ie = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          me = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          Oe = arguments.length > 13 ? arguments[13] : void 0,
          Re = arguments.length > 14 ? arguments[14] : void 0,
          Ze = arguments.length > 15 ? arguments[15] : void 0;
        const Se = "data:" === (ee = ee || "").substring(0, 5),
          re = "blob:" === ee.substring(0, 5),
          Ie = Se && -1 !== ee.indexOf(";base64,"),
          De = ke || new de.b(this, 1);
        De !== ke && (De.label = ee.substring(0, 60));
        const be = ee;
        !this._transformTextureUrl || Ie || ke || Ke || (ee = this._transformTextureUrl(ee)), be !== ee && (De._originalUrl = be);
        const ve = ee.lastIndexOf(".");
        let ne = me || (ve > -1 ? ee.substring(ve).toLowerCase() : "");
        ne.indexOf("?") > -1 && (ne = ne.split("?")[0]);
        const Ae = ue.GetCompatibleTextureLoader(ne, Oe);
        Be && Be.addPendingData(De), De.url = ee, De.generateMipMaps = !Me, De.samplingMode = fe, De.invertY = Pe, De._useSRGBBuffer = this._getUseSRGBBuffer(!!Ze, Me), this._doNotHandleContextLost || (De._buffer = Ke);
        let ae = null;
        Qe && !ke && (ae = De.onLoadedObservable.add(Qe)), ke || this._internalTexturesCache.push(De);
        const oe = (Pe, ke) => {
          Be && Be.removePendingData(De), ee === be ? (ae && De.onLoadedObservable.remove(ae), Ee.c.UseFallbackTexture && ee !== Ee.c.FallbackTexture && this._createTextureBase(Ee.c.FallbackTexture, Me, De.invertY, Be, fe, null, Fe, ge, Ue, Ke, De), Pe = (Pe || "Unknown error") + (Ee.c.UseFallbackTexture ? " - Fallback texture was used" : ""), De.onErrorObservable.notifyObservers({
            message: Pe,
            exception: ke
          }), Fe && Fe(Pe, ke)) : (Ne.d.Warn(`Failed to load ${ee}, falling back to ${be}`), this._createTextureBase(be, Me, De.invertY, Be, fe, Qe, Fe, ge, Ue, Ke, De, ie, me, Oe, Re, Ze))
        };
        if (Ae) {
          const Me = async ee => {
            (await Ae).loadData(ee, De, ((ee, Me, Pe, Ee, Ne, Qe) => {
              Qe ? oe("TextureLoader failed to load data") : ge(De, ne, Be, {
                width: ee,
                height: Me
              }, De.invertY, !Pe, Ee, (() => (Ne(), !1)), fe)
            }), Re)
          };
          if (Ke) {
            const ee = async ee => {
              try {
                await Me(ee)
              } catch (Pe) {
                oe("Failed to parse texture data", Pe)
              }
            };
            Ke instanceof ArrayBuffer ? ee(new Uint8Array(Ke)) : ArrayBuffer.isView(Ke) ? ee(Ke) : Fe && Fe("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(ee, (async ee => {
            try {
              await Me(new Uint8Array(ee))
            } catch (Pe) {
              oe("Failed to parse texture data", Pe)
            }
          }), void 0, Be ? Be.offlineProvider : void 0, !0, ((ee, Me) => {
            oe("Unable to load " + (ee && ee.responseURL, Me))
          }))
        } else {
          const Pe = ee => {
            re && !this._doNotHandleContextLost && (De._buffer = ee), ge(De, ne, Be, ee, De.invertY, Me, !1, Ue, fe)
          };
          !Se || Ie ? Ke && ("string" === typeof Ke.decoding || Ke.close) ? Pe(Ke) : ue._FileToolsLoadImage(ee || "", Pe, oe, Be ? Be.offlineProvider : null, Oe, De.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof Ke || Ke instanceof ArrayBuffer || ArrayBuffer.isView(Ke) || Ke instanceof Blob ? ue._FileToolsLoadImage(Ke, Pe, oe, Be ? Be.offlineProvider : null, Oe, De.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : Ke && Pe(Ke)
        }
        return De
      }
      _rebuildBuffers() {
        for (const ee of this._uniformBuffers) ee._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, me.f)() ? document : null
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
        for (const ee in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, ee) && (this._boundTexturesCache[ee] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(ee) {
        this._name = ee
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
      setHardwareScalingLevel(ee) {
        this._hardwareScalingLevel = ee, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(ee) {
        this._doNotHandleContextLost = ee
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(ee, Me, Pe) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new ge, this._stencilStateComposer = new Ue, this._stencilState = new Ke, this._alphaState = new ke.e(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new Be.d, this.onCanvasFocusObservable = new Be.d, this.onNewSceneAddedObservable = new Be.d, this.onResizeObservable = new Be.d, this.onCanvasPointerOutObservable = new Be.d, this.onEffectErrorObservable = new Be.d, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new Be.d, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = ee => this._renderLoop(ee), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new Be.d, this.onAfterShaderCompilationObservable = new Be.d, this.onBeginFrameObservable = new Be.d, this.onEndFrameObservable = new Be.d, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new Be.d, this.Td = new Be.d, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.zW = new Be.d, this.onReleaseEffectsObservable = new Be.d, Ee.c.Instances.push(this), this.startTime = Fe.d.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, Qe.b.SetMatrixPrecision(!!Me.useLargeWorldRendering || !!Me.useHighPrecisionMatrix), (0, me.g)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), Me.antialias = ee ?? Me.antialias, Me.deterministicLockstep = Me.deterministicLockstep ?? !1, Me.lockstepMaxSteps = Me.lockstepMaxSteps ?? 4, Me.timeStep = Me.timeStep ?? 1 / 60, Me.stencil = Me.stencil ?? !0, this._audioContext = Me.audioEngineOptions?.audioContext ?? null, this._audioDestination = Me.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = Me.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!Me.doNotHandleContextLost, this._isStencilEnable = !!Me.stencil, this.useExactSrgbConversions = Me.useExactSrgbConversions ?? !1, this.canvasTabIndex = Me.canvasTabIndex ?? this.canvasTabIndex;
        const fe = (0, me.i)() && window.devicePixelRatio || 1,
          Ne = Me.limitDeviceRatio || fe;
        Pe = Pe || Me.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = Pe, this._hardwareScalingLevel = Pe ? 1 / Math.min(Ne, fe) : 1, this._lastDevicePixelRatio = fe, this._creationOptions = Me
      }
      resize() {
        let ee, Me, Pe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const ee = (0, me.i)() && window.devicePixelRatio || 1,
            Me = this._lastDevicePixelRatio / ee;
          this._lastDevicePixelRatio = ee, this._hardwareScalingLevel *= Me
        }
        if ((0, me.i)() && (0, me.f)())
          if (this._renderingCanvas) {
            const Pe = this._renderingCanvas.getBoundingClientRect?.();
            ee = this._renderingCanvas.clientWidth || Pe?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, Me = this._renderingCanvas.clientHeight || Pe?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else ee = window.innerWidth, Me = window.innerHeight;
        else ee = this._renderingCanvas ? this._renderingCanvas.width : 100, Me = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(ee / this._hardwareScalingLevel, Me / this._hardwareScalingLevel, Pe)
      }
      setSize(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (ee |= 0, Me |= 0, !Pe && this._renderingCanvas.width === ee && this._renderingCanvas.height === Me) return !1;
        if (this._renderingCanvas.width = ee, this._renderingCanvas.height = Me, this.scenes) {
          for (let ee = 0; ee < this.scenes.length; ee++) {
            const Me = this.scenes[ee];
            for (let ee = 0; ee < Me.cameras.length; ee++) {
              Me.cameras[ee]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke) {
        throw (0, ie.j)("engine.rawTexture")
      }
      createRawCubeTexture(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        throw (0, ie.j)("engine.rawTexture")
      }
      createRawTexture3D(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
        throw (0, ie.j)("engine.rawTexture")
      }
      createRawTexture2DArray(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke) {
        throw (0, ie.j)("engine.rawTexture")
      }
      _sharedInit(ee) {
        this._renderingCanvas = ee
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const ee = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== ee.indexOf("Mobile") || -1 !== ee.indexOf("Mac") && (0, me.f)() && "ontouchend" in document
        }, this._checkForMobile(), (0, me.i)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(ee) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(ee, !1)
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
      _createImageBitmapFromSource(ee, Me) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(ee, Me) {
        return createImageBitmap(ee, Me)
      }
      resizeImageBitmap(ee, Me, Pe) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(ee) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(ee, Me) {
        if ("undefined" === typeof document) return new OffscreenCanvas(ee, Me);
        const Pe = document.createElement("canvas");
        return Pe.width = ee, Pe.height = Me, Pe
      }
      createCanvas(ee, Me) {
        return ue._CreateCanvas(ee, Me)
      }
      static _FileToolsLoadImage(ee, Me, Pe, Be, fe, Ee, Ne) {
        if (!Oe.e.loadImage) throw (0, ie.j)("FileTools");
        return Oe.e.loadImage(ee, Me, Pe, Be, fe, Ee, Ne)
      }
      _loadFile(ee, Me, Pe, Be, fe, Ee) {
        const Ne = (0, Oe.h)(ee, Me, Pe, Be, fe, Ee);
        return this._activeRequests.push(Ne), Ne.onCompleteObservable.add((() => {
          const ee = this._activeRequests.indexOf(Ne); - 1 !== ee && this._activeRequests.splice(ee, 1)
        })), Ne
      }
      static _FileToolsLoadFile(ee, Me, Pe, Be, fe, Ee) {
        if (Oe.e.loadFile) return Oe.e.loadFile(ee, Me, Pe, Be, fe, Ee);
        throw (0, ie.j)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), fe.e.ResetCache();
        for (const Me of this._activeRequests) Me.abort();
        this._boundRenderFunction = null, this.zW.notifyObservers(this), this.zW.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, me.i)() && window.removeEventListener("resize", this._checkForMobile);
        const ee = Ee.c.Instances.indexOf(this);
        ee >= 0 && Ee.c.Instances.splice(ee, 1), Ee.c.Instances.length || (Ee.c.OnEnginesDisposedObservable.notifyObservers(this), Ee.c.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(ee) {
        throw (0, ie.j)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(ee, Me) {
        for (let Pe = 0; Pe < Ee.c.Instances.length; Pe++) {
          const Be = Ee.c.Instances[Pe];
          for (let Pe = 0; Pe < Be.scenes.length; Pe++) Be.scenes[Pe].markAllMaterialsAsDirty(ee, Me)
        }
      }
      static GetCompatibleTextureLoader(ee, Me) {
        return null
      }
    }
    ue._RenderPassIdCounter = 0, ue._RescalePostProcessFactory = null, ue.CollisionsEpsilon = .001, ue.QueueNewFrame = Re
  },
  42872: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    class Be {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.ShadersRepository : Be.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.ShadersStore : Be.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.IncludesShadersStore : Be.IncludesShadersStoreWGSL
      }
    }
    Be.ShadersRepository = "src/Shaders/", Be.ShadersStore = {}, Be.IncludesShadersStore = {}, Be.ShadersRepositoryWGSL = "src/ShadersWGSL/", Be.ShadersStoreWGSL = {}, Be.IncludesShadersStoreWGSL = {}
  },
  42884: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ke,
      h: () => Ze,
      i: () => de,
      k: () => ie,
      m: () => me,
      p: () => ue,
      t: () => Ke,
      v: () => ge,
      y: () => Ue,
      A: () => Fe,
      C: () => Qe
    });
    class Be {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(ee) {
        ee && this.program && ee(this.program)
      }
      setEngine(ee) {
        this.engine = ee
      }
      _fillEffectInformation(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        const Fe = this.engine;
        if (Fe.supportsUniformBuffers)
          for (const Ue in Me) ee.bindUniformBlock(Ue, Me[Ue]);
        let ge;
        for (this.engine.getUniforms(this, Pe).forEach(((ee, Me) => {
            Be[Pe[Me]] = ee
          })), this._uniforms = Be, ge = 0; ge < fe.length; ge++) {
          null == ee.getUniform(fe[ge]) && (fe.splice(ge, 1), ge--)
        }
        fe.forEach(((ee, Me) => {
          Ee[ee] = Me
        }));
        for (const Ue of Fe.getAttributes(this, Ne)) Qe.push(Ue)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(ee, Me) {
        const Pe = this._valueCache[ee],
          Be = Me.updateFlag;
        if (void 0 !== Pe && Pe === Be) return !1;
        const fe = Me.GEe();
        let Ee = this._matrixValueCache[ee];
        if (void 0 !== Pe && null !== Pe && void 0 !== Ee) {
          let Me = !0;
          for (let ee = 15; ee >= 0; ee--)
            if (Ee[ee] !== fe[ee]) {
              Me = !1;
              break
            } if (Me) return this._valueCache[ee] = Be, !1
        }
        return void 0 === Ee && (Ee = this._matrixValueCache[ee] = new Float32Array(16)), Ee.set(fe), this._valueCache[ee] = Be, !0
      }
      _cacheFloat2(ee, Me, Pe) {
        let Be = this._valueCache[ee];
        if (!Be || 2 !== Be.length) return Be = [Me, Pe], this._valueCache[ee] = Be, !0;
        let fe = !1;
        return Be[0] !== Me && (Be[0] = Me, fe = !0), Be[1] !== Pe && (Be[1] = Pe, fe = !0), fe
      }
      _cacheFloat3(ee, Me, Pe, Be) {
        let fe = this._valueCache[ee];
        if (!fe || 3 !== fe.length) return fe = [Me, Pe, Be], this._valueCache[ee] = fe, !0;
        let Ee = !1;
        return fe[0] !== Me && (fe[0] = Me, Ee = !0), fe[1] !== Pe && (fe[1] = Pe, Ee = !0), fe[2] !== Be && (fe[2] = Be, Ee = !0), Ee
      }
      _cacheFloat4(ee, Me, Pe, Be, fe) {
        let Ee = this._valueCache[ee];
        if (!Ee || 4 !== Ee.length) return Ee = [Me, Pe, Be, fe], this._valueCache[ee] = Ee, !0;
        let Ne = !1;
        return Ee[0] !== Me && (Ee[0] = Me, Ne = !0), Ee[1] !== Pe && (Ee[1] = Pe, Ne = !0), Ee[2] !== Be && (Ee[2] = Be, Ne = !0), Ee[3] !== fe && (Ee[3] = fe, Ne = !0), Ne
      }
      setInt(ee, Me) {
        const Pe = this._valueCache[ee];
        void 0 !== Pe && Pe === Me || this.engine.setInt(this._uniforms[ee], Me) && (this._valueCache[ee] = Me)
      }
      setInt2(ee, Me, Pe) {
        this._cacheFloat2(ee, Me, Pe) && (this.engine.setInt2(this._uniforms[ee], Me, Pe) || (this._valueCache[ee] = null))
      }
      setInt3(ee, Me, Pe, Be) {
        this._cacheFloat3(ee, Me, Pe, Be) && (this.engine.setInt3(this._uniforms[ee], Me, Pe, Be) || (this._valueCache[ee] = null))
      }
      setInt4(ee, Me, Pe, Be, fe) {
        this._cacheFloat4(ee, Me, Pe, Be, fe) && (this.engine.setInt4(this._uniforms[ee], Me, Pe, Be, fe) || (this._valueCache[ee] = null))
      }
      setIntArray(ee, Me) {
        this._valueCache[ee] = null, this.engine.setIntArray(this._uniforms[ee], Me)
      }
      setIntArray2(ee, Me) {
        this._valueCache[ee] = null, this.engine.setIntArray2(this._uniforms[ee], Me)
      }
      setIntArray3(ee, Me) {
        this._valueCache[ee] = null, this.engine.setIntArray3(this._uniforms[ee], Me)
      }
      setIntArray4(ee, Me) {
        this._valueCache[ee] = null, this.engine.setIntArray4(this._uniforms[ee], Me)
      }
      setUInt(ee, Me) {
        const Pe = this._valueCache[ee];
        void 0 !== Pe && Pe === Me || this.engine.setUInt(this._uniforms[ee], Me) && (this._valueCache[ee] = Me)
      }
      setUInt2(ee, Me, Pe) {
        this._cacheFloat2(ee, Me, Pe) && (this.engine.setUInt2(this._uniforms[ee], Me, Pe) || (this._valueCache[ee] = null))
      }
      setUInt3(ee, Me, Pe, Be) {
        this._cacheFloat3(ee, Me, Pe, Be) && (this.engine.setUInt3(this._uniforms[ee], Me, Pe, Be) || (this._valueCache[ee] = null))
      }
      setUInt4(ee, Me, Pe, Be, fe) {
        this._cacheFloat4(ee, Me, Pe, Be, fe) && (this.engine.setUInt4(this._uniforms[ee], Me, Pe, Be, fe) || (this._valueCache[ee] = null))
      }
      setUIntArray(ee, Me) {
        this._valueCache[ee] = null, this.engine.setUIntArray(this._uniforms[ee], Me)
      }
      setUIntArray2(ee, Me) {
        this._valueCache[ee] = null, this.engine.setUIntArray2(this._uniforms[ee], Me)
      }
      setUIntArray3(ee, Me) {
        this._valueCache[ee] = null, this.engine.setUIntArray3(this._uniforms[ee], Me)
      }
      setUIntArray4(ee, Me) {
        this._valueCache[ee] = null, this.engine.setUIntArray4(this._uniforms[ee], Me)
      }
      setArray(ee, Me) {
        this._valueCache[ee] = null, this.engine.setArray(this._uniforms[ee], Me)
      }
      setArray2(ee, Me) {
        this._valueCache[ee] = null, this.engine.setArray2(this._uniforms[ee], Me)
      }
      setArray3(ee, Me) {
        this._valueCache[ee] = null, this.engine.setArray3(this._uniforms[ee], Me)
      }
      setArray4(ee, Me) {
        this._valueCache[ee] = null, this.engine.setArray4(this._uniforms[ee], Me)
      }
      setMatrices(ee, Me) {
        Me && (this._valueCache[ee] = null, this.engine.setMatrices(this._uniforms[ee], Me))
      }
      setMatrix(ee, Me) {
        this._cacheMatrix(ee, Me) && (this.engine.setMatrices(this._uniforms[ee], Me.GEe()) || (this._valueCache[ee] = null))
      }
      setMatrix3x3(ee, Me) {
        this._valueCache[ee] = null, this.engine.setMatrix3x3(this._uniforms[ee], Me)
      }
      setMatrix2x2(ee, Me) {
        this._valueCache[ee] = null, this.engine.setMatrix2x2(this._uniforms[ee], Me)
      }
      setFloat(ee, Me) {
        const Pe = this._valueCache[ee];
        void 0 !== Pe && Pe === Me || this.engine.setFloat(this._uniforms[ee], Me) && (this._valueCache[ee] = Me)
      }
      setVector2(ee, Me) {
        this._cacheFloat2(ee, Me.x, Me.y) && (this.engine.setFloat2(this._uniforms[ee], Me.x, Me.y) || (this._valueCache[ee] = null))
      }
      setFloat2(ee, Me, Pe) {
        this._cacheFloat2(ee, Me, Pe) && (this.engine.setFloat2(this._uniforms[ee], Me, Pe) || (this._valueCache[ee] = null))
      }
      setVector3(ee, Me) {
        this._cacheFloat3(ee, Me.x, Me.y, Me.z) && (this.engine.setFloat3(this._uniforms[ee], Me.x, Me.y, Me.z) || (this._valueCache[ee] = null))
      }
      setFloat3(ee, Me, Pe, Be) {
        this._cacheFloat3(ee, Me, Pe, Be) && (this.engine.setFloat3(this._uniforms[ee], Me, Pe, Be) || (this._valueCache[ee] = null))
      }
      setVector4(ee, Me) {
        this._cacheFloat4(ee, Me.x, Me.y, Me.z, Me.w) && (this.engine.setFloat4(this._uniforms[ee], Me.x, Me.y, Me.z, Me.w) || (this._valueCache[ee] = null))
      }
      setQuaternion(ee, Me) {
        this._cacheFloat4(ee, Me.x, Me.y, Me.z, Me.w) && (this.engine.setFloat4(this._uniforms[ee], Me.x, Me.y, Me.z, Me.w) || (this._valueCache[ee] = null))
      }
      setFloat4(ee, Me, Pe, Be, fe) {
        this._cacheFloat4(ee, Me, Pe, Be, fe) && (this.engine.setFloat4(this._uniforms[ee], Me, Pe, Be, fe) || (this._valueCache[ee] = null))
      }
      setColor3(ee, Me) {
        this._cacheFloat3(ee, Me.r, Me.g, Me.b) && (this.engine.setFloat3(this._uniforms[ee], Me.r, Me.g, Me.b) || (this._valueCache[ee] = null))
      }
      setColor4(ee, Me, Pe) {
        this._cacheFloat4(ee, Me.r, Me.g, Me.b, Pe) && (this.engine.setFloat4(this._uniforms[ee], Me.r, Me.g, Me.b, Pe) || (this._valueCache[ee] = null))
      }
      setDirectColor4(ee, Me) {
        this._cacheFloat4(ee, Me.r, Me.g, Me.b, Me.a) && (this.engine.setFloat4(this._uniforms[ee], Me.r, Me.g, Me.b, Me.a) || (this._valueCache[ee] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var fe = Pe(42889);
    const Ee = new WeakMap,
      Ne = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function Qe(ee) {
      let Me = Ee.get(ee);
      if (!Me) {
        if (!ee) return Ne;
        Me = {
          _webGLVersion: ee.TEXTURE_BINDING_3D ? 2 : 1,
          _context: ee,
          parallelShaderCompile: ee.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, Ee.set(ee, Me)
      }
      return Me
    }

    function Fe(ee) {
      Ee.delete(ee)
    }

    function ge(ee, Me, Pe, Be, fe, Ee) {
      const Ne = Qe(Be);
      Ee || (Ee = Ne._createShaderProgramInjection ?? ke);
      return Ee(ee, Re(Me, "vertex", Be, Ne._contextWasLost), Re(Pe, "fragment", Be, Ne._contextWasLost), Be, fe, Ne.validateShaderPrograms)
    }

    function Ue(ee, Me, Pe, Be, fe) {
      let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ne = arguments.length > 6 ? arguments[6] : void 0;
      const Fe = Qe(fe);
      Ne || (Ne = Fe._createShaderProgramInjection ?? ke);
      const ge = Fe._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return Ne(ee, Oe(Me, "vertex", Be, ge, fe, Fe._contextWasLost), Oe(Pe, "fragment", Be, ge, fe, Fe._contextWasLost), fe, Ee, Fe.validateShaderPrograms)
    }

    function Ke(ee, Me) {
      const Pe = new Be,
        fe = Qe(ee);
      return fe.parallelShaderCompile && !fe.disableParallelShaderCompile && (Pe.isParallelCompiled = !0), Pe.context = fe._context, Pe
    }

    function ke(ee, Me, Pe, Be) {
      let fe = arguments.length > 5 ? arguments[5] : void 0;
      const Ee = Be.createProgram();
      if (ee.program = Ee, !Ee) throw new Error("Unable to create program");
      return Be.attachShader(Ee, Me), Be.attachShader(Ee, Pe), Be.linkProgram(Ee), ee.context = Be, ee.vertexShader = Me, ee.fragmentShader = Pe, ee.isParallelCompiled || de(ee, Be, fe), Ee
    }

    function ie(ee, Me, Pe) {
      const Be = ee;
      if (Be._isDisposed) return !1;
      const fe = Qe(Me);
      return !!(fe && fe.parallelShaderCompile && fe.parallelShaderCompile.COMPLETION_STATUS_KHR && Be.program && Me.getProgramParameter(Be.program, fe.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (de(Be, Me, Pe), !0)
    }

    function de(ee, Me, Pe) {
      const Be = ee.context,
        fe = ee.vertexShader,
        Ee = ee.fragmentShader,
        Ne = ee.program;
      if (!Be.getProgramParameter(Ne, Be.LINK_STATUS)) {
        if (!Me.getShaderParameter(fe, Me.COMPILE_STATUS)) {
          const Pe = Me.getShaderInfoLog(fe);
          if (Pe) throw ee.vertexCompilationError = Pe, new Error("VERTEX SHADER " + Pe)
        }
        if (!Me.getShaderParameter(Ee, Me.COMPILE_STATUS)) {
          const Pe = Me.getShaderInfoLog(Ee);
          if (Pe) throw ee.fragmentCompilationError = Pe, new Error("FRAGMENT SHADER " + Pe)
        }
        const Pe = Be.getProgramInfoLog(Ne);
        if (Pe) throw ee.programLinkError = Pe, new Error(Pe)
      }
      if (Pe) {
        Be.validateProgram(Ne);
        if (!Be.getProgramParameter(Ne, Be.VALIDATE_STATUS)) {
          const Me = Be.getProgramInfoLog(Ne);
          if (Me) throw ee.programValidationError = Me, new Error(Me)
        }
      }
      Be.deleteShader(fe), Be.deleteShader(Ee), ee.vertexShader = void 0, ee.fragmentShader = void 0, ee.onCompiled && (ee.onCompiled(), ee.onCompiled = void 0)
    }

    function me(ee, Me, Pe, Be, fe, Ee, Ne, Fe, Ke) {
      let ke = arguments.length > 10 ? arguments[10] : void 0,
        ie = arguments.length > 11 ? arguments[11] : void 0,
        de = arguments.length > 12 ? arguments[12] : void 0;
      const me = Qe(ee.context);
      ie || (ie = me.createRawShaderProgramInjection ?? ge), de || (de = me.createShaderProgramInjection ?? Ue);
      const Oe = ee;
      Oe.program = Be ? ie(Oe, Me, Pe, Oe.context, Ke) : de(Oe, Me, Pe, Fe, Oe.context, Ke), Oe.program.__SPECTOR_rebuildProgram = Ne, ke()
    }

    function Oe(ee, Me, Pe, Be, Ee, Ne) {
      return Re((0, fe.f)(ee, Pe, Be), Me, Ee, Ne)
    }

    function Re(ee, Me, Pe, Be) {
      const fe = Pe.createShader("vertex" === Me ? Pe.VERTEX_SHADER : Pe.FRAGMENT_SHADER);
      if (!fe) {
        let ee, fe = Pe.NO_ERROR;
        for (;
          (ee = Pe.getError()) !== Pe.NO_ERROR;) fe = ee;
        throw new Error(`Something went wrong while creating a gl ${Me} shader object. gl error=${fe}, gl isContextLost=${Pe.isContextLost()}, _contextWasLost=${Be}`)
      }
      return Pe.shaderSource(fe, ee), Pe.compileShader(fe), fe
    }

    function ue(ee, Me) {
      Me.useProgram(ee)
    }

    function Ze(ee, Me) {
      const Pe = ee;
      if (!Pe.isParallelCompiled) return void Me(ee);
      const Be = Pe.onCompiled;
      Pe.onCompiled = () => {
        Be?.(), Me(ee)
      }
    }
  },
  42864: (ee, Me, Pe) => {
    Pe.d(Me, {
      ThinEngine: () => re
    });
    var Be = Pe(42867),
      fe = Pe(42884),
      Ee = Pe(42912),
      Ne = Pe(42932),
      Qe = Pe(41287),
      Fe = Pe(42879);
    class ge {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(ee, Me, Pe, Be, fe) {
        if (fe.drawBuffersExtensionDisabled) {
          const Me = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          ee = ee.replace(Me, "")
        }
        return ee
      }
    }
    const Ue = /(flat\s)?\s*varying\s*.*/;
    class Ke {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(ee) {
        return ee.replace("attribute", "in")
      }
      varyingCheck(ee, Me) {
        return Ue.test(ee)
      }
      varyingProcessor(ee, Me) {
        return ee.replace("varying", Me ? "in" : "out")
      }
      postProcessor(ee, Me, Pe) {
        const Be = -1 !== ee.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (ee = (ee = ee.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), Pe) {
          const Pe = -1 !== ee.search(/layout *\(location *= *0\) *out/g),
            fe = -1 !== Me.indexOf("#define DUAL_SOURCE_BLENDING"),
            Ee = fe ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          fe && (ee = "#extension GL_EXT_blend_func_extended : require\n" + ee), ee = (ee = (ee = (ee = (ee = (ee = (ee = ee.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (Be || Pe ? "" : Ee) + "void main(")
        } else {
          Me.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (ee = "invariant gl_Position;\n" + ee);
          if (-1 !== Me.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + ee
        }
        return ee
      }
    }
    var ke = Pe(42937),
      ie = Pe(42944),
      de = Pe(42947),
      me = Pe(42853),
      Oe = Pe(42889),
      Re = Pe(42874),
      ue = Pe(42952),
      Ze = Pe(42929);
    class Se {}
    class re extends Ee.b {
      get name() {
        return this._name
      }
      set name(ee) {
        this._name = ee
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return Be.e.ShadersRepository
      }
      static set ShadersRepository(ee) {
        Be.e.ShadersRepository = ee
      }
      get supportsUniformBuffers() {
        return this.Sm > 1 && !this.disableUniformBuffers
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
      constructor(ee, Me, Pe, Be) {
        if (Pe = Pe || {}, super(Me ?? Pe.antialias, Pe, Be), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !ee) return;
        let Ee;
        if (ee.getContext) {
          if (Ee = ee, void 0 === Pe.preserveDrawingBuffer && (Pe.preserveDrawingBuffer = !1), void 0 === Pe.xrCompatible && (Pe.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const ee = navigator.userAgent;
            for (const Me of re.ExceptionList) {
              const Be = Me.key,
                fe = Me.targets;
              if (new RegExp(Be).test(ee)) {
                if (Me.capture && Me.captureConstraint) {
                  const Pe = Me.capture,
                    Be = Me.captureConstraint,
                    fe = new RegExp(Pe).exec(ee);
                  if (fe && fe.length > 0) {
                    if (parseInt(fe[fe.length - 1]) >= Be) continue
                  }
                }
                for (const ee of fe) switch (ee) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    Pe.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, fe.A)(this._gl)
            } : (this._onContextLost = ee => {
              ee.preventDefault(), this._contextWasLost = !0, (0, fe.A)(this._gl), Qe.d.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, Ee.addEventListener("webglcontextrestored", this._onContextRestored, !1), Pe.powerPreference = Pe.powerPreference || "high-performance"), Ee.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (Pe.xrCompatible = !1), !Pe.disableWebGL2Support) try {
            this._gl = Ee.getContext("webgl2", Pe) || Ee.getContext("experimental-webgl2", Pe), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (Ue) {}
          if (!this._gl) {
            if (!Ee) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = Ee.getContext("webgl", Pe) || Ee.getContext("experimental-webgl", Pe)
            } catch (Ue) {
              throw new Error("WebGL not supported", {
                cause: Ue
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = ee, Ee = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const Me = this._gl.getContextAttributes();
          Me && (Pe.stencil = Me.stencil)
        }
        this._sharedInit(Ee), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== Pe.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = Pe.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let fe = 0; fe < this._caps.maxVertexAttribs; fe++) this._currentBufferPointers[fe] = new Se;
        this._shaderProcessor = this.Sm > 1 ? new Ke : new ge;
        const Ne = `Babylon.js v${re.Version}`;
        Qe.d.Log(Ne + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Ne);
        const Fe = (0, fe.C)(this._gl);
        Fe.validateShaderPrograms = this.validateShaderPrograms, Fe.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(ee) {
        return null
      }
      areAllEffectsReady() {
        for (const ee in this._compiledEffects) {
          if (!this._compiledEffects[ee].isReady()) return !1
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
        const ee = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != ee && (this._glRenderer = this._gl.getParameter(ee.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(ee.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const Me = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!Me, this._alphaState = new Ze.e(this._caps.blendParametersPerTarget), Me && (this._gl.blendEquationSeparateIndexed = Me.blendEquationSeparateiOES.bind(Me), this._gl.blendEquationIndexed = Me.blendEquationiOES.bind(Me), this._gl.blendFuncSeparateIndexed = Me.blendFuncSeparateiOES.bind(Me), this._gl.blendFuncIndexed = Me.blendFunciOES.bind(Me), this._gl.colorMaskIndexed = Me.colorMaskiOES.bind(Me), this._gl.disableIndexed = Me.disableiOES.bind(Me), this._gl.enableIndexed = Me.enableiOES.bind(Me)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const ee = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== ee) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = ee.drawBuffersWEBGL.bind(ee), this._caps.maxDrawBuffers = this._gl.getParameter(ee.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let Me = 0; Me < 16; Me++) this._gl["COLOR_ATTACHMENT" + Me + "_WEBGL"] = ee["COLOR_ATTACHMENT" + Me + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const ee = this._gl.getExtension("WEBGL_depth_texture");
          null != ee && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = ee.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const ee = this._gl.getExtension("OES_vertex_array_object");
          null != ee && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = ee.createVertexArrayOES.bind(ee), this._gl.bindVertexArray = ee.bindVertexArrayOES.bind(ee), this._gl.deleteVertexArray = ee.deleteVertexArrayOES.bind(ee))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const ee = this._gl.getExtension("ANGLE_instanced_arrays");
          null != ee ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = ee.drawArraysInstancedANGLE.bind(ee), this._gl.drawElementsInstanced = ee.drawElementsInstancedANGLE.bind(ee), this._gl.vertexAttribDivisor = ee.vertexAttribDivisorANGLE.bind(ee)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const ee = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            Me = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (ee && Me && (this._caps.highPrecisionShaderSupported = 0 !== ee.precision && 0 !== Me.precision, this._caps.shaderFloatPrecision = Math.min(ee.precision, Me.precision)), !this._shouldUseHighPrecisionShader) {
            const ee = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              Me = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            ee && Me && (this._caps.shaderFloatPrecision = Math.min(ee.precision, Me.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const ee = this._gl.getExtension("EXT_blend_minmax");
          null != ee && (this._caps.blendMinMax = !0, this._gl.MAX = ee.MAX_EXT, this._gl.MIN = ee.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const ee = this._gl.getExtension("EXT_sRGB");
            null != ee && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: ee.SRGB_EXT,
              SRGB8: ee.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: ee.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const ee = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== ee && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && ee)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let Pe = 0; Pe < this._maxSimultaneousTextures; Pe++) this._nextFreeTextureSlots.push(Pe);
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
      get Sm() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const ee = this._workingCanvas.getContext("2d");
        ee && (this._workingContext = ee)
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
        const ee = this.getGlInfo();
        return ee && ee.renderer ? ee.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Ee = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = Ee;
        let Ne = 0;
        if (Me && ee) {
          let Me = !0;
          if (this._currentRenderTarget) {
            const Pe = this._currentRenderTarget.texture?.format;
            if (void 0 !== Pe && (0, ue.k)(Pe)) {
              const Pe = this._currentRenderTarget.texture?.type;
              void 0 !== Pe && (0, ue.m)(Pe) ? (re._TempClearColorUint32[0] = 255 * ee.r, re._TempClearColorUint32[1] = 255 * ee.g, re._TempClearColorUint32[2] = 255 * ee.b, re._TempClearColorUint32[3] = 255 * ee.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, re._TempClearColorUint32), Me = !1) : (re._TempClearColorInt32[0] = 255 * ee.r, re._TempClearColorInt32[1] = 255 * ee.g, re._TempClearColorInt32[2] = 255 * ee.b, re._TempClearColorInt32[3] = 255 * ee.a, this._gl.clearBufferiv(this._gl.COLOR, 0, re._TempClearColorInt32), Me = !1)
            }
          }
          Me && (this._gl.clearColor(ee.r, ee.g, ee.b, void 0 !== ee.a ? ee.a : 1), Ne |= this._gl.COLOR_BUFFER_BIT)
        }
        Pe && (this.XEe ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), Ne |= this._gl.DEPTH_BUFFER_BIT), Be && (this._gl.clearStencil(fe), Ne |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(Ne)
      }
      _clearColorAttachment(ee, Me, Pe, Be) {
        if ((0, ue.k)(Pe)) {
          const Pe = (0, ue.m)(Be),
            fe = Pe ? re._TempClearColorUint32 : re._TempClearColorInt32;
          return fe[0] = Me.r, fe[1] = Me.g, fe[2] = Me.b, fe[3] = Me.a, void(Pe ? this._gl.clearBufferuiv(this._gl.COLOR, ee, fe) : this._gl.clearBufferiv(this._gl.COLOR, ee, fe))
        }
        re._TempClearColorFloat32[0] = Me.r, re._TempClearColorFloat32[1] = Me.g, re._TempClearColorFloat32[2] = Me.b, re._TempClearColorFloat32[3] = Me.a, this._gl.clearBufferfv(this._gl.COLOR, ee, re._TempClearColorFloat32)
      }
      _viewport(ee, Me, Pe, Be) {
        ee === this._viewportCached.x && Me === this._viewportCached.y && Pe === this._viewportCached.z && Be === this._viewportCached.w || (this._viewportCached.x = ee, this._viewportCached.y = Me, this._viewportCached.z = Pe, this._viewportCached.w = Be, this._gl.viewport(ee, Me, Pe, Be))
      }
      RK() {
        super.RK(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = arguments.length > 3 ? arguments[3] : void 0,
          fe = arguments.length > 4 ? arguments[4] : void 0,
          Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Fe = ee;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ee, this._integerMRTAttachmentsMask = !ee.isMulti && ee.texture && (0, ue.k)(ee.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(Fe._framebuffer);
        const ge = this._gl;
        ee.isMulti || (ee.is2DArray || ee.is3D ? (ge.framebufferTextureLayer(ge.FRAMEBUFFER, ge.COLOR_ATTACHMENT0, ee.texture._hardwareTexture?.underlyingResource, Ee, Ne), Fe._currentLOD = Ee) : ee.isCube ? ge.framebufferTexture2D(ge.FRAMEBUFFER, ge.COLOR_ATTACHMENT0, ge.TEXTURE_CUBE_MAP_POSITIVE_X + Me, ee.texture._hardwareTexture?.underlyingResource, Ee) : Fe._currentLOD !== Ee && (ge.framebufferTexture2D(ge.FRAMEBUFFER, ge.COLOR_ATTACHMENT0, ge.TEXTURE_2D, ee.texture._hardwareTexture?.underlyingResource, Ee), Fe._currentLOD = Ee));
        const Ue = ee._depthStencilTexture;
        if (Ue) {
          ee.is3D && (ee.texture.width === Ue.width && ee.texture.height === Ue.height && ee.texture.depth === Ue.depth || Qe.d.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const Pe = ee._depthStencilTextureWithStencil ? ge.DEPTH_STENCIL_ATTACHMENT : ge.DEPTH_ATTACHMENT;
          ee.is2DArray || ee.is3D ? ge.framebufferTextureLayer(ge.FRAMEBUFFER, Pe, Ue._hardwareTexture?.underlyingResource, Ee, Ne) : ee.isCube ? ge.framebufferTexture2D(ge.FRAMEBUFFER, Pe, ge.TEXTURE_CUBE_MAP_POSITIVE_X + Me, Ue._hardwareTexture?.underlyingResource, Ee) : ge.framebufferTexture2D(ge.FRAMEBUFFER, Pe, ge.TEXTURE_2D, Ue._hardwareTexture?.underlyingResource, Ee)
        }
        Fe._MSAAFramebuffer && this._bindUnboundFramebuffer(Fe._MSAAFramebuffer), this._cachedViewport && !fe ? this.setViewport(this._cachedViewport, Pe, Be) : (Pe || (Pe = ee.width, Ee && (Pe /= Math.pow(2, Ee))), Be || (Be = ee.height, Ee && (Be /= Math.pow(2, Ee))), this._viewport(0, 0, Pe, Be)), this.wipeCaches()
      }
      setStateCullFaceType(ee, Me) {
        const Pe = this.cullBackFaces ?? ee ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== Pe || Me) && (this._depthCullingState.cullFace = Pe)
      }
      setState(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          fe = arguments.length > 4 ? arguments[4] : void 0,
          Ee = arguments.length > 5 ? arguments[5] : void 0,
          Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== ee || Pe) && (this._depthCullingState.cull = ee), this.setStateCullFaceType(fe, Pe), this.setZOffset(Me), this.setZOffsetUnits(Ne);
        const Qe = Be ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== Qe || Pe) && (this._depthCullingState.frontFace = Qe), this._stencilStateComposer.stencilMaterial = Ee
      }
      _resolveAndGenerateMipMapsFramebuffer(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ee.disableAutomaticMSAAResolve || (ee.isMulti ? this.resolveMultiFramebuffer(ee) : this.resolveFramebuffer(ee)), Me || (ee.isMulti ? this.generateMipMapsMultiFramebuffer(ee) : this.generateMipMapsFramebuffer(ee))
      }
      _bindUnboundFramebuffer(ee) {
        this._currentFramebuffer !== ee && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, ee), this._currentFramebuffer = ee)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(ee) {
        const Me = this._getTextureTarget(ee);
        this._bindTextureDirectly(Me, ee, !0), this._gl.generateMipmap(Me), this._bindTextureDirectly(Me, null)
      }
      unBindFramebuffer(ee, Me, Pe) {
        const Be = ee;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(ee, Me), Pe && (Be._MSAAFramebuffer && this._bindUnboundFramebuffer(Be._framebuffer), Pe()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(ee) {
        ee.isMulti || !ee.texture?.generateMipMaps || ee.isCube || this.generateMipmaps(ee.texture)
      }
      resolveFramebuffer(ee) {
        const Me = ee,
          Pe = this._gl;
        if (!Me._MSAAFramebuffer || Me.isMulti) return;
        let Be = Me.resolveMSAAColors ? Pe.COLOR_BUFFER_BIT : 0;
        Be |= Me._generateDepthBuffer && Me.resolveMSAADepth ? Pe.DEPTH_BUFFER_BIT : 0, Be |= Me._generateStencilBuffer && Me.resolveMSAAStencil ? Pe.STENCIL_BUFFER_BIT : 0, Pe.bindFramebuffer(Pe.READ_FRAMEBUFFER, Me._MSAAFramebuffer), Pe.bindFramebuffer(Pe.DRAW_FRAMEBUFFER, Me._framebuffer), Pe.blitFramebuffer(0, 0, ee.width, ee.height, 0, 0, ee.width, ee.height, Be, Pe.NEAREST)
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
      createVertexBuffer(ee, Me, Pe) {
        return this._createVertexBuffer(ee, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(ee, Me) {
        const Pe = this._gl.createBuffer();
        if (!Pe) throw new Error("Unable to create vertex buffer");
        const Be = new ke.c(Pe);
        return this.bindArrayBuffer(Be), "number" !== typeof ee ? ee instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(ee), Me), Be.TK = 4 * ee.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, ee, Me), Be.TK = ee.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(ee), Me), Be.TK = ee), this._resetVertexBufferBinding(), Be.references = 1, Be
      }
      createDynamicVertexBuffer(ee, Me) {
        return this._createVertexBuffer(ee, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(ee, Me, Pe) {
        const Be = this._gl.createBuffer(),
          fe = new ke.c(Be);
        if (!Be) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(fe);
        const Ee = this._normalizeIndexData(ee);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Ee, Me ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), fe.references = 1, fe.is32Bits = 4 === Ee.BYTES_PER_ELEMENT, fe
      }
      _normalizeIndexData(ee) {
        if (2 === ee.BYTES_PER_ELEMENT) return ee;
        if (this._caps.uintIndices) {
          if (ee instanceof Uint32Array) return ee;
          for (let Me = 0; Me < ee.length; Me++)
            if (ee[Me] >= 65535) return new Uint32Array(ee);
          return new Uint16Array(ee)
        }
        return new Uint16Array(ee)
      }
      bindArrayBuffer(ee) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(ee, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(ee, Me, Pe) {
        const Be = ee.program,
          fe = this._gl.getUniformBlockIndex(Be, Me);
        this._gl.uniformBlockBinding(Be, fe, Pe)
      }
      bindIndexBuffer(ee) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(ee, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(ee, Me) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[Me] !== ee) && (this._gl.bindBuffer(Me, ee ? ee.underlyingResource : null), this._currentBoundBuffer[Me] = ee)
      }
      updateArrayBuffer(ee) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, ee)
      }
      _vertexAttribPointer(ee, Me, Pe, Be, fe, Ee, Ne) {
        const Qe = this._currentBufferPointers[Me];
        if (!Qe) return;
        let Fe = !1;
        Qe.active ? (Qe.buffer !== ee && (Qe.buffer = ee, Fe = !0), Qe.size !== Pe && (Qe.size = Pe, Fe = !0), Qe.type !== Be && (Qe.type = Be, Fe = !0), Qe.normalized !== fe && (Qe.normalized = fe, Fe = !0), Qe.stride !== Ee && (Qe.stride = Ee, Fe = !0), Qe.offset !== Ne && (Qe.offset = Ne, Fe = !0)) : (Fe = !0, Qe.active = !0, Qe.index = Me, Qe.size = Pe, Qe.type = Be, Qe.normalized = fe, Qe.stride = Ee, Qe.offset = Ne, Qe.buffer = ee), (Fe || this._vaoRecordInProgress) && (this.bindArrayBuffer(ee), Be === this._gl.UNSIGNED_INT || Be === this._gl.INT ? this._gl.vertexAttribIPointer(Me, Pe, Be, Ee, Ne) : this._gl.vertexAttribPointer(Me, Pe, Be, fe, Ee, Ne))
      }
      _bindIndexBufferWithCache(ee) {
        null != ee && this._cachedIndexBuffer !== ee && (this._cachedIndexBuffer = ee, this.bindIndexBuffer(ee), this._uintIndicesCurrentlySet = ee.is32Bits)
      }
      _bindVertexBuffersAttributes(ee, Me, Pe) {
        const Be = Me.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let fe = 0; fe < Be.length; fe++) {
          const Ee = Me.getAttributeLocation(fe);
          if (Ee >= 0) {
            const Me = Be[fe];
            let Ne = null;
            if (Pe && (Ne = Pe[Me]), Ne || (Ne = ee[Me]), !Ne) continue;
            this._gl.enableVertexAttribArray(Ee), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[Ee] = !0);
            const Qe = Ne.getBuffer();
            Qe && (this._vertexAttribPointer(Qe, Ee, Ne.getSize(), Ne.type, Ne.normalized, Ne.byteStride, Ne.byteOffset), Ne.getIsInstanced() && (this._gl.vertexAttribDivisor(Ee, Ne.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(Ee), this._currentInstanceBuffers.push(Qe))))
          }
        }
      }
      recordVertexArrayObject(ee, Me, Pe, Be) {
        const fe = this._gl.createVertexArray();
        if (!fe) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(fe), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(ee, Pe, Be), this.bindIndexBuffer(Me), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), fe
      }
      bindVertexArrayObject(ee, Me) {
        this._cachedVertexArrayObject !== ee && (this._cachedVertexArrayObject = ee, this._gl.bindVertexArray(ee), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != Me && Me.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(ee, Me, Pe, Be, fe) {
        if (this._cachedVertexBuffers !== ee || this._cachedEffectForVertexBuffers !== fe) {
          this._cachedVertexBuffers = ee, this._cachedEffectForVertexBuffers = fe;
          const Me = fe.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let Ee = 0;
          for (let Ne = 0; Ne < Me; Ne++)
            if (Ne < Pe.length) {
              const Me = fe.getAttributeLocation(Ne);
              Me >= 0 && (this._gl.enableVertexAttribArray(Me), this._vertexAttribArraysEnabled[Me] = !0, this._vertexAttribPointer(ee, Me, Pe[Ne], this._gl.FLOAT, !1, Be, Ee)), Ee += 4 * Pe[Ne]
            }
        }
        this._bindIndexBufferWithCache(Me)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(ee, Me, Pe, Be) {
        this._cachedVertexBuffers === ee && this._cachedEffectForVertexBuffers === Pe || (this._cachedVertexBuffers = ee, this._cachedEffectForVertexBuffers = Pe, this._bindVertexBuffersAttributes(ee, Pe, Be)), this._bindIndexBufferWithCache(Me)
      }
      unbindInstanceAttributes() {
        let ee;
        for (let Me = 0, Pe = this._currentInstanceLocations.length; Me < Pe; Me++) {
          const Pe = this._currentInstanceBuffers[Me];
          ee != Pe && Pe.references && (ee = Pe, this.bindArrayBuffer(Pe));
          const Be = this._currentInstanceLocations[Me];
          this._gl.vertexAttribDivisor(Be, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(ee) {
        this._gl.deleteVertexArray(ee)
      }
      _releaseBuffer(ee) {
        return ee.references--, 0 === ee.references && (this._deleteBuffer(ee), !0)
      }
      _deleteBuffer(ee) {
        this._gl.deleteBuffer(ee.underlyingResource)
      }
      updateAndBindInstancesBuffer(ee, Me, Pe) {
        if (this.bindArrayBuffer(ee), Me && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, Me), void 0 !== Pe[0].index) this.bindInstancesBuffer(ee, Pe, !0);
        else
          for (let Be = 0; Be < 4; Be++) {
            const Me = Pe[Be];
            this._vertexAttribArraysEnabled[Me] || (this._gl.enableVertexAttribArray(Me), this._vertexAttribArraysEnabled[Me] = !0), this._vertexAttribPointer(ee, Me, 4, this._gl.FLOAT, !1, 64, 16 * Be), this._gl.vertexAttribDivisor(Me, 1), this._currentInstanceLocations.push(Me), this._currentInstanceBuffers.push(ee)
          }
      }
      bindInstancesBuffer(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(ee);
        let Be = 0;
        if (Pe)
          for (let fe = 0; fe < Me.length; fe++) {
            Be += 4 * Me[fe].attributeSize
          }
        for (let fe = 0; fe < Me.length; fe++) {
          const Pe = Me[fe];
          void 0 === Pe.index && (Pe.index = this._currentEffect.getAttributeLocationByName(Pe.attributeName)), Pe.index < 0 || (this._vertexAttribArraysEnabled[Pe.index] || (this._gl.enableVertexAttribArray(Pe.index), this._vertexAttribArraysEnabled[Pe.index] = !0), this._vertexAttribPointer(ee, Pe.index, Pe.attributeSize, Pe.attributeType || this._gl.FLOAT, Pe.normalized || !1, Be, Pe.offset), this._gl.vertexAttribDivisor(Pe.index, void 0 === Pe.divisor ? 1 : Pe.divisor), this._currentInstanceLocations.push(Pe.index), this._currentInstanceBuffers.push(ee))
        }
      }
      disableInstanceAttributeByName(ee) {
        if (!this._currentEffect) return;
        const Me = this._currentEffect.getAttributeLocationByName(ee);
        this.disableInstanceAttribute(Me)
      }
      disableInstanceAttribute(ee) {
        let Me, Pe = !1;
        for (; - 1 !== (Me = this._currentInstanceLocations.indexOf(ee));) this._currentInstanceLocations.splice(Me, 1), this._currentInstanceBuffers.splice(Me, 1), Pe = !0;
        Pe && (this._gl.vertexAttribDivisor(ee, 0), this.disableAttributeByIndex(ee))
      }
      disableAttributeByIndex(ee) {
        this._gl.disableVertexAttribArray(ee), this._vertexAttribArraysEnabled[ee] = !1, this._currentBufferPointers[ee].active = !1
      }
      draw(ee, Me, Pe, Be) {
        this.drawElementsType(ee ? 0 : 1, Me, Pe, Be)
      }
      drawPointClouds(ee, Me, Pe) {
        this.drawArraysType(2, ee, Me, Pe)
      }
      drawUnIndexed(ee, Me, Pe, Be) {
        this.drawArraysType(ee ? 0 : 1, Me, Pe, Be)
      }
      drawElementsType(ee, Me, Pe, Be) {
        this.applyStates(), this._reportDrawCall();
        const fe = this._drawMode(ee),
          Ee = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          Ne = this._uintIndicesCurrentlySet ? 4 : 2;
        Be ? this._gl.drawElementsInstanced(fe, Pe, Ee, Me * Ne, Be) : this._gl.drawElements(fe, Pe, Ee, Me * Ne)
      }
      drawArraysType(ee, Me, Pe, Be) {
        this.applyStates(), this._reportDrawCall();
        const fe = this._drawMode(ee);
        Be ? this._gl.drawArraysInstanced(fe, Me, Pe, Be) : this._gl.drawArrays(fe, Me, Pe)
      }
      _drawMode(ee) {
        switch (ee) {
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
      _releaseEffect(ee) {
        this._compiledEffects[ee._key] && delete this._compiledEffects[ee._key];
        const Me = ee.getPipelineContext();
        Me && this._deletePipelineContext(Me)
      }
      _deletePipelineContext(ee) {
        const Me = ee;
        Me && Me.program && (Me.program.__SPECTOR_rebuildProgram = null, (0, Re.m)(Me), this._gl && (this._currentProgram === Me.program && this._setProgram(null), this._gl.deleteProgram(Me.program)))
      }
      _getGlobalDefines(ee) {
        return (0, Oe.g)(ee, this.isNDCHalfZRange, this.XEe, this.useExactSrgbConversions)
      }
      createEffect(ee, Me, Pe, Ee, Ne, Qe, Fe, ge, Ue) {
        let Ke = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          ke = arguments.length > 10 ? arguments[10] : void 0;
        const ie = "string" === typeof ee ? ee : ee.vertexToken || ee.vertexSource || ee.vertexElement || ee.vertex,
          de = "string" === typeof ee ? ee : ee.fragmentToken || ee.fragmentSource || ee.fragmentElement || ee.fragment,
          me = this._getGlobalDefines(),
          Oe = void 0 !== Me.attributes;
        let Re = Ne ?? Me.defines ?? "";
        me && (Re += me);
        const ue = ie + "+" + de + "@" + Re;
        if (this._compiledEffects[ue]) {
          const ee = this._compiledEffects[ue];
          return Fe && ee.isReady() && Fe(ee), ee._refCount++, ee
        }
        this._gl && (0, fe.C)(this._gl);
        const Ze = new Be.e(ee, Me, Oe ? this : Pe, Ee, this, Ne, Qe, Fe, ge, Ue, ue, Me.shaderLanguage ?? Ke, Me.extraInitializationsAsync ?? ke);
        return this._compiledEffects[ue] = Ze, Ze
      }
      _getShaderSource(ee) {
        return this._gl.getShaderSource(ee)
      }
      createRawShaderProgram(ee, Me, Pe, Be) {
        let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Ne = (0, fe.C)(this._gl);
        return Ne._contextWasLost = this._contextWasLost, Ne.validateShaderPrograms = this.validateShaderPrograms, (0, fe.v)(ee, Me, Pe, Be || this._gl, Ee)
      }
      createShaderProgram(ee, Me, Pe, Be, Ee) {
        let Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const Qe = (0, fe.C)(this._gl);
        return Qe._contextWasLost = this._contextWasLost, Qe.validateShaderPrograms = this.validateShaderPrograms, (0, fe.y)(ee, Me, Pe, Be, Ee || this._gl, Ne)
      }
      inlineShaderCode(ee) {
        return ee
      }
      createPipelineContext(ee) {
        if (this._gl) {
          (0, fe.C)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const Me = (0, fe.t)(this._gl, ee);
        return Me.engine = this, Me
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(ee) {
        return (0, fe.i)(ee, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(ee, Me, Pe, Be, Ee, Ne, Qe, Fe, ge, Ue, Ke) {
        const ke = (0, fe.C)(this._gl);
        return ke._contextWasLost = this._contextWasLost, ke.validateShaderPrograms = this.validateShaderPrograms, ke._createShaderProgramInjection = this._createShaderProgram.bind(this), ke.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), ke.createShaderProgramInjection = this.createShaderProgram.bind(this), ke.loadFileInjection = this._loadFile.bind(this), (0, fe.m)(ee, Me, Pe, Be, Ee, Ne, Qe, Fe, ge, Ue, Ke)
      }
      _createShaderProgram(ee, Me, Pe, Be) {
        let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, fe.d)(ee, Me, Pe, Be, Ee)
      }
      _isRenderingStateCompiled(ee) {
        return !this._isDisposed && (0, fe.k)(ee, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(ee, Me) {
        (0, fe.h)(ee, Me)
      }
      getUniforms(ee, Me) {
        const Pe = new Array,
          Be = ee;
        for (let fe = 0; fe < Me.length; fe++) Pe.push(this._gl.getUniformLocation(Be.program, Me[fe]));
        return Pe
      }
      getAttributes(ee, Me) {
        const Pe = [],
          Be = ee;
        for (let Ee = 0; Ee < Me.length; Ee++) try {
          Pe.push(this._gl.getAttribLocation(Be.program, Me[Ee]))
        } catch (fe) {
          Pe.push(-1)
        }
        return Pe
      }
      enableEffect(ee) {
        (ee = null !== ee && (0, Ne.b)(ee) ? ee.effect : ee) && ee !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(ee), this._currentEffect = ee, ee.onBind && ee.onBind(ee), ee._onBindObservable && ee._onBindObservable.notifyObservers(ee))
      }
      setInt(ee, Me) {
        return !!ee && (this._gl.uniform1i(ee, Me), !0)
      }
      setInt2(ee, Me, Pe) {
        return !!ee && (this._gl.uniform2i(ee, Me, Pe), !0)
      }
      setInt3(ee, Me, Pe, Be) {
        return !!ee && (this._gl.uniform3i(ee, Me, Pe, Be), !0)
      }
      setInt4(ee, Me, Pe, Be, fe) {
        return !!ee && (this._gl.uniform4i(ee, Me, Pe, Be, fe), !0)
      }
      setIntArray(ee, Me) {
        return !!ee && (this._gl.uniform1iv(ee, Me), !0)
      }
      setIntArray2(ee, Me) {
        return !(!ee || Me.length % 2 !== 0) && (this._gl.uniform2iv(ee, Me), !0)
      }
      setIntArray3(ee, Me) {
        return !(!ee || Me.length % 3 !== 0) && (this._gl.uniform3iv(ee, Me), !0)
      }
      setIntArray4(ee, Me) {
        return !(!ee || Me.length % 4 !== 0) && (this._gl.uniform4iv(ee, Me), !0)
      }
      setUInt(ee, Me) {
        return !!ee && (this._gl.uniform1ui(ee, Me), !0)
      }
      setUInt2(ee, Me, Pe) {
        return !!ee && (this._gl.uniform2ui(ee, Me, Pe), !0)
      }
      setUInt3(ee, Me, Pe, Be) {
        return !!ee && (this._gl.uniform3ui(ee, Me, Pe, Be), !0)
      }
      setUInt4(ee, Me, Pe, Be, fe) {
        return !!ee && (this._gl.uniform4ui(ee, Me, Pe, Be, fe), !0)
      }
      setUIntArray(ee, Me) {
        return !!ee && (this._gl.uniform1uiv(ee, Me), !0)
      }
      setUIntArray2(ee, Me) {
        return !(!ee || Me.length % 2 !== 0) && (this._gl.uniform2uiv(ee, Me), !0)
      }
      setUIntArray3(ee, Me) {
        return !(!ee || Me.length % 3 !== 0) && (this._gl.uniform3uiv(ee, Me), !0)
      }
      setUIntArray4(ee, Me) {
        return !(!ee || Me.length % 4 !== 0) && (this._gl.uniform4uiv(ee, Me), !0)
      }
      setArray(ee, Me) {
        return !!ee && (!(Me.length < 1) && (this._gl.uniform1fv(ee, Me), !0))
      }
      setArray2(ee, Me) {
        return !(!ee || Me.length % 2 !== 0) && (this._gl.uniform2fv(ee, Me), !0)
      }
      setArray3(ee, Me) {
        return !(!ee || Me.length % 3 !== 0) && (this._gl.uniform3fv(ee, Me), !0)
      }
      setArray4(ee, Me) {
        return !(!ee || Me.length % 4 !== 0) && (this._gl.uniform4fv(ee, Me), !0)
      }
      setMatrices(ee, Me) {
        return !!ee && (this._gl.uniformMatrix4fv(ee, !1, Me), !0)
      }
      setMatrix3x3(ee, Me) {
        return !!ee && (this._gl.uniformMatrix3fv(ee, !1, Me), !0)
      }
      setMatrix2x2(ee, Me) {
        return !!ee && (this._gl.uniformMatrix2fv(ee, !1, Me), !0)
      }
      setFloat(ee, Me) {
        return !!ee && (this._gl.uniform1f(ee, Me), !0)
      }
      setFloat2(ee, Me, Pe) {
        return !!ee && (this._gl.uniform2f(ee, Me, Pe), !0)
      }
      setFloat3(ee, Me, Pe, Be) {
        return !!ee && (this._gl.uniform3f(ee, Me, Pe, Be), !0)
      }
      setFloat4(ee, Me, Pe, Be, fe) {
        return !!ee && (this._gl.uniform4f(ee, Me, Pe, Be, fe), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const ee = this._colorWrite;
          this._gl.colorMask(ee, ee, ee, ee)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(ee) {
        this.preventCacheWipeBetweenFrames && !ee || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), ee && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(ee, Me) {
        const Pe = this._gl;
        let Be = Pe.NEAREST,
          fe = Pe.NEAREST,
          Ee = !1;
        switch (ee) {
          case 11:
            Be = Pe.LINEAR, fe = Me ? Pe.LINEAR_MIPMAP_NEAREST : Pe.LINEAR;
            break;
          case 3:
            Be = Pe.LINEAR, Ee = !0, fe = Me ? Pe.LINEAR_MIPMAP_LINEAR : Pe.LINEAR;
            break;
          case 8:
            Ee = !0, Be = Pe.NEAREST, fe = Me ? Pe.NEAREST_MIPMAP_LINEAR : Pe.NEAREST;
            break;
          case 4:
            Be = Pe.NEAREST, fe = Me ? Pe.NEAREST_MIPMAP_NEAREST : Pe.NEAREST;
            break;
          case 5:
            Be = Pe.NEAREST, fe = Me ? Pe.LINEAR_MIPMAP_NEAREST : Pe.LINEAR;
            break;
          case 6:
            Ee = !0, Be = Pe.NEAREST, fe = Me ? Pe.LINEAR_MIPMAP_LINEAR : Pe.LINEAR;
            break;
          case 7:
            Be = Pe.NEAREST, fe = Pe.LINEAR;
            break;
          case 1:
            Be = Pe.NEAREST, fe = Pe.NEAREST;
            break;
          case 9:
            Be = Pe.LINEAR, fe = Me ? Pe.NEAREST_MIPMAP_NEAREST : Pe.NEAREST;
            break;
          case 10:
            Ee = !0, Be = Pe.LINEAR, fe = Me ? Pe.NEAREST_MIPMAP_LINEAR : Pe.NEAREST;
            break;
          case 2:
            Be = Pe.LINEAR, fe = Pe.LINEAR;
            break;
          case 12:
            Be = Pe.LINEAR, fe = Pe.NEAREST
        }
        return {
          min: fe,
          mag: Be,
          hasMipMaps: Ee
        }
      }
      _createTexture() {
        const ee = this._gl.createTexture();
        if (!ee) throw new Error("Unable to create texture");
        return ee
      }
      _createHardwareTexture() {
        return new de.b(this._createTexture(), this._gl)
      }
      _createInternalTexture(ee, Me) {
        let Pe, Be, fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ee = !1,
          Ne = 0,
          Fe = 3,
          ge = 5,
          Ue = !1,
          Ke = 1,
          ke = !1,
          ie = 0,
          de = !1;
        void 0 !== Me && "object" === typeof Me ? (Pe = !!Me.generateMipMaps, Ee = !!Me.createMipMaps, Ne = void 0 === Me.type ? 0 : Me.type, Fe = void 0 === Me.samplingMode ? 3 : Me.samplingMode, ge = void 0 === Me.format ? 5 : Me.format, Ue = void 0 !== Me.useSRGBBuffer && Me.useSRGBBuffer, Ke = Me.samples ?? 1, Be = Me.label, ke = !!Me.createMSAATexture, ie = Me.comparisonFunction || 0, de = !!Me.isCube) : Pe = !!Me, Ue && (Ue = this._caps.supportSRGBBuffers && (this.Sm > 1 || this.isWebGPU)), (1 !== Ne || this._caps.textureFloatLinearFiltering) && (2 !== Ne || this._caps.textureHalfFloatLinearFiltering) || (Fe = 1), 1 !== Ne || this._caps.textureFloat || (Ne = 0, Qe.d.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const Oe = (0, ue.i)(ge),
          Re = (0, ue.e)(ge),
          Ze = this._gl,
          Se = new me.b(this, fe),
          re = ee.width || ee,
          Ie = ee.height || ee,
          De = ee.depth || 0,
          be = ee.layers || 0,
          ve = this._getSamplingParameters(Fe, (Pe || Ee) && !Oe),
          ne = 0 !== be ? Ze.TEXTURE_2D_ARRAY : 0 !== De ? Ze.TEXTURE_3D : de ? Ze.TEXTURE_CUBE_MAP : Ze.TEXTURE_2D,
          Ae = Oe ? this._getInternalFormatFromDepthTextureFormat(ge, !0, Re) : this._getRGBABufferInternalSizedFormat(Ne, ge, Ue),
          ae = Oe ? Re ? Ze.DEPTH_STENCIL : Ze.DEPTH_COMPONENT : this._getInternalFormat(ge),
          oe = Oe ? this._getWebGLTextureTypeFromDepthTextureFormat(ge) : this._getWebGLTextureType(Ne);
        if (this._bindTextureDirectly(ne, Se), 0 !== be) Se.is2DArray = !0, Ze.texImage3D(ne, 0, Ae, re, Ie, be, 0, ae, oe, null);
        else if (0 !== De) Se.is3D = !0, Ze.texImage3D(ne, 0, Ae, re, Ie, De, 0, ae, oe, null);
        else if (de) {
          Se.isCube = !0;
          for (let ee = 0; ee < 6; ee++) Ze.texImage2D(Ze.TEXTURE_CUBE_MAP_POSITIVE_X + ee, 0, Ae, re, Ie, 0, ae, oe, null)
        } else Ze.texImage2D(ne, 0, Ae, re, Ie, 0, ae, oe, null);
        if (Ze.texParameteri(ne, Ze.TEXTURE_MAG_FILTER, ve.mag), Ze.texParameteri(ne, Ze.TEXTURE_MIN_FILTER, ve.min), Ze.texParameteri(ne, Ze.TEXTURE_WRAP_S, Ze.CLAMP_TO_EDGE), Ze.texParameteri(ne, Ze.TEXTURE_WRAP_T, Ze.CLAMP_TO_EDGE), Oe && this.Sm > 1 && (0 === ie ? (Ze.texParameteri(ne, Ze.TEXTURE_COMPARE_FUNC, 515), Ze.texParameteri(ne, Ze.TEXTURE_COMPARE_MODE, Ze.NONE)) : (Ze.texParameteri(ne, Ze.TEXTURE_COMPARE_FUNC, ie), Ze.texParameteri(ne, Ze.TEXTURE_COMPARE_MODE, Ze.COMPARE_REF_TO_TEXTURE))), (Pe || Ee) && this._gl.generateMipmap(ne), this._bindTextureDirectly(ne, null), Se._useSRGBBuffer = Ue, Se.baseWidth = re, Se.baseHeight = Ie, Se.width = re, Se.height = Ie, Se.depth = be || De, Se.isReady = !0, Se.samples = Ke, Se.generateMipMaps = Pe, Se.samplingMode = Fe, Se.type = Ne, Se.format = ge, Se.label = Be, Se.comparisonFunction = ie, this._internalTexturesCache.push(Se), ke) {
          let ee;
          if (ee = (0, ue.i)(Se.format) ? this._setupFramebufferDepthAttachments((0, ue.e)(Se.format), 19 !== Se.format, Se.width, Se.height, Ke, Se.format, !0) : this._createRenderBuffer(Se.width, Se.height, Ke, -1, this._getRGBABufferInternalSizedFormat(Se.type, Se.format, Se._useSRGBBuffer), -1), !ee) throw new Error("Unable to create render buffer");
          Se._autoMSAAManagement = !0;
          let Me = Se._hardwareTexture;
          Me || (Me = Se._hardwareTexture = this._createHardwareTexture()), Me.addMSAARenderBuffer(ee)
        }
        return Se
      }
      _getUseSRGBBuffer(ee, Me) {
        return ee && this._caps.supportSRGBBuffers && (this.Sm > 1 || Me)
      }
      createTexture(ee, Me, Pe, Be) {
        var fe = this;
        let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Qe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Fe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          ge = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Ue = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Ke = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          ke = arguments.length > 11 ? arguments[11] : void 0,
          ie = arguments.length > 12 ? arguments[12] : void 0,
          de = arguments.length > 13 ? arguments[13] : void 0,
          Oe = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(ee, Me, Pe, Be, Ee, Ne, Qe, (function() {
          for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
          return fe._prepareWebGLTexture(...Me, Ue)
        }), ((ee, Me, Pe, fe, Ee, Ne) => {
          const Qe = this._gl,
            Fe = Pe.width === ee && Pe.height === Me;
          Ee._creationFlags = de ?? 0;
          const ge = this._getTexImageParametersForCreateTexture(Ee.format, Ee._useSRGBBuffer);
          if (Fe) return Qe.texImage2D(Qe.TEXTURE_2D, 0, ge.internalFormat, ge.format, ge.type, Pe), !1;
          const Ue = this._caps.maxTextureSize;
          if (Pe.width > Ue || Pe.height > Ue || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = ee, this._workingCanvas.height = Me, this._workingContext.drawImage(Pe, 0, 0, Pe.width, Pe.height, 0, 0, ee, Me), Qe.texImage2D(Qe.TEXTURE_2D, 0, ge.internalFormat, ge.format, ge.type, this._workingCanvas), Ee.width = ee, Ee.height = Me, !1);
          {
            const ee = new me.b(this, 2);
            this._bindTextureDirectly(Qe.TEXTURE_2D, ee, !0), Qe.texImage2D(Qe.TEXTURE_2D, 0, ge.internalFormat, ge.format, ge.type, Pe), this._rescaleTexture(ee, Ee, Be, ge.format, (() => {
              this._releaseTexture(ee), this._bindTextureDirectly(Qe.TEXTURE_2D, Ee, !0), Ne()
            }))
          }
          return !0
        }), Fe, ge, Ue, Ke, ke, ie, Oe)
      }
      _getTexImageParametersForCreateTexture(ee, Me) {
        let Pe, Be;
        return 1 === this.Sm ? (Pe = this._getInternalFormat(ee, Me), Be = Pe) : (Pe = this._getInternalFormat(ee, !1), Be = this._getRGBABufferInternalSizedFormat(0, ee, Me)), {
          internalFormat: Be,
          format: Pe,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(ee, Me, Pe, Be, fe) {}
      _unpackFlipY(ee) {
        this._unpackFlipYCached !== ee && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, ee ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = ee))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(ee) {
        return ee.isCube ? this._gl.TEXTURE_CUBE_MAP : ee.is3D ? this._gl.TEXTURE_3D : ee.is2DArray || ee.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Be = this._getTextureTarget(Me),
          fe = this._getSamplingParameters(ee, Me.useMipMaps || Pe);
        this._setTextureParameterInteger(Be, this._gl.TEXTURE_MAG_FILTER, fe.mag, Me), this._setTextureParameterInteger(Be, this._gl.TEXTURE_MIN_FILTER, fe.min), Pe && fe.hasMipMaps && (Me.generateMipMaps = !0, this._gl.generateMipmap(Be)), this._bindTextureDirectly(Be, null), Me.samplingMode = ee
      }
      updateTextureDimensions(ee, Me, Pe) {}
      updateTextureWrappingMode(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const fe = this._getTextureTarget(ee);
        null !== Me && (this._setTextureParameterInteger(fe, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Me), ee), ee._cachedWrapU = Me), null !== Pe && (this._setTextureParameterInteger(fe, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(Pe), ee), ee._cachedWrapV = Pe), (ee.is2DArray || ee.is3D) && null !== Be && (this._setTextureParameterInteger(fe, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(Be), ee), ee._cachedWrapR = Be), this._bindTextureDirectly(fe, null)
      }
      _uploadCompressedDataToTextureDirectly(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Qe = this._gl;
        let Fe = Qe.TEXTURE_2D;
        if (ee.isCube && (Fe = Qe.TEXTURE_CUBE_MAP_POSITIVE_X + Ee), ee._useSRGBBuffer) switch (Me) {
          case 37492:
          case 36196:
            this._caps.etc2 ? Me = Qe.COMPRESSED_SRGB8_ETC2 : ee._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? Me = Qe.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : ee._useSRGBBuffer = !1;
            break;
          case 36492:
            Me = Qe.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            Me = Qe.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            Me = Qe.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            Me = Qe.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            Me = Qe.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            Me = Qe.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            Me = Qe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            Me = Qe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            Me = Qe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            Me = Qe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            Me = Qe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            Me = Qe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            Me = Qe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            Me = Qe.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            Me = Qe.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? Me = Qe.COMPRESSED_SRGB_S3TC_DXT1_EXT : ee._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? Me = Qe.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : ee._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? Me = Qe.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : ee._useSRGBBuffer = !1;
            break;
          default:
            ee._useSRGBBuffer = !1
        }
        if (ee.generateMipMaps) {
          const Ee = ee._hardwareTexture;
          Ee.memoryAllocated || (Qe.texStorage2D(ee.isCube ? Qe.TEXTURE_CUBE_MAP : Qe.TEXTURE_2D, Math.floor(Math.log2(Math.max(Pe, Be))) + 1, Me, ee.width, ee.height), Ee.memoryAllocated = !0), this._gl.compressedTexSubImage2D(Fe, Ne, 0, 0, Pe, Be, Me, fe)
        } else this._gl.compressedTexImage2D(Fe, Ne, Me, Pe, Be, 0, fe)
      }
      _uploadDataToTextureDirectly(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fe = arguments.length > 4 ? arguments[4] : void 0,
          Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Ne = this._gl,
          Qe = this._getWebGLTextureType(ee.type),
          Fe = this._getInternalFormat(ee.format),
          ge = void 0 === fe ? this._getRGBABufferInternalSizedFormat(ee.type, ee.format, ee._useSRGBBuffer) : this._getInternalFormat(fe, ee._useSRGBBuffer);
        this._unpackFlipY(ee.invertY);
        let Ue = Ne.TEXTURE_2D;
        ee.isCube && (Ue = Ne.TEXTURE_CUBE_MAP_POSITIVE_X + Pe);
        const Ke = Math.round(Math.log(ee.width) * Math.LOG2E),
          ke = Math.round(Math.log(ee.height) * Math.LOG2E),
          ie = Ee ? ee.width : Math.pow(2, Math.max(Ke - Be, 0)),
          de = Ee ? ee.height : Math.pow(2, Math.max(ke - Be, 0));
        Ne.texImage2D(Ue, Be, ge, ie, de, 0, Fe, Qe, Me)
      }
      updateTextureData(ee, Me, Pe, Be, fe, Ee) {
        let Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Fe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const ge = this._gl,
          Ue = this._getWebGLTextureType(ee.type),
          Ke = this._getInternalFormat(ee.format);
        this._unpackFlipY(ee.invertY);
        let ke = ge.TEXTURE_2D,
          ie = ge.TEXTURE_2D;
        ee.isCube && (ie = ge.TEXTURE_CUBE_MAP_POSITIVE_X + Ne, ke = ge.TEXTURE_CUBE_MAP), this._bindTextureDirectly(ke, ee, !0), ge.texSubImage2D(ie, Qe, Pe, Be, fe, Ee, Ke, Ue, Me), Fe && this._gl.generateMipmap(ie), this._bindTextureDirectly(ke, null)
      }
      _uploadArrayBufferViewToTexture(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const fe = this._gl,
          Ee = ee.isCube ? fe.TEXTURE_CUBE_MAP : fe.TEXTURE_2D;
        this._bindTextureDirectly(Ee, ee, !0), this._uploadDataToTextureDirectly(ee, Me, Pe, Be), this._bindTextureDirectly(Ee, null, !0)
      }
      _prepareWebGLTextureContinuation(ee, Me, Pe, Be, fe) {
        const Ee = this._gl;
        if (!Ee) return;
        const Ne = this._getSamplingParameters(fe, !Pe);
        Ee.texParameteri(Ee.TEXTURE_2D, Ee.TEXTURE_MAG_FILTER, Ne.mag), Ee.texParameteri(Ee.TEXTURE_2D, Ee.TEXTURE_MIN_FILTER, Ne.min), Pe || Be || Ee.generateMipmap(Ee.TEXTURE_2D), this._bindTextureDirectly(Ee.TEXTURE_2D, null), Me && Me.removePendingData(ee), ee.onLoadedObservable.notifyObservers(ee), ee.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) {
        const Ue = this.getCaps().maxTextureSize,
          Ke = Math.min(Ue, this.needPOTTextures ? (0, ie.f)(Be.width, Ue) : Be.width),
          ke = Math.min(Ue, this.needPOTTextures ? (0, ie.f)(Be.height, Ue) : Be.height),
          de = this._gl;
        de && (ee._hardwareTexture ? (this._bindTextureDirectly(de.TEXTURE_2D, ee, !0), this._unpackFlipY(void 0 === fe || !!fe), ee.baseWidth = Be.width, ee.baseHeight = Be.height, ee.width = Ke, ee.height = ke, ee.isReady = !0, ee.type = -1 !== ee.type ? ee.type : 0, ee.format = -1 !== ee.format ? ee.format : ge ?? (".jpg" !== Me || ee._useSRGBBuffer ? 5 : 4), Qe(Ke, ke, Be, Me, ee, (() => {
          this._prepareWebGLTextureContinuation(ee, Pe, Ee, Ne, Fe)
        })) || this._prepareWebGLTextureContinuation(ee, Pe, Ee, Ne, Fe)) : Pe && Pe.removePendingData(ee))
      }
      _getInternalFormatFromDepthTextureFormat(ee, Me, Pe) {
        const Be = this._gl;
        if (!Me) return Be.STENCIL_INDEX8;
        let fe = Pe ? Be.DEPTH_STENCIL : Be.DEPTH_COMPONENT;
        return this.Sm > 1 ? 15 === ee ? fe = Be.DEPTH_COMPONENT16 : 16 === ee ? fe = Be.DEPTH_COMPONENT24 : 17 === ee || 13 === ee ? fe = Pe ? Be.DEPTH24_STENCIL8 : Be.DEPTH_COMPONENT24 : 14 === ee ? fe = Be.DEPTH_COMPONENT32F : 18 === ee && (fe = Pe ? Be.DEPTH32F_STENCIL8 : Be.DEPTH_COMPONENT32F) : fe = Be.DEPTH_COMPONENT16, fe
      }
      _getWebGLTextureTypeFromDepthTextureFormat(ee) {
        const Me = this._gl;
        let Pe = Me.UNSIGNED_INT;
        return 15 === ee ? Pe = Me.UNSIGNED_SHORT : 17 === ee || 13 === ee ? Pe = Me.UNSIGNED_INT_24_8 : 14 === ee ? Pe = Me.FLOAT : 18 === ee ? Pe = Me.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === ee && (Pe = Me.UNSIGNED_BYTE), Pe
      }
      _setupFramebufferDepthAttachments(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Ee = arguments.length > 5 ? arguments[5] : void 0,
          Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Qe = this._gl;
        Ee = Ee ?? (ee ? 13 : 14);
        const Fe = this._getInternalFormatFromDepthTextureFormat(Ee, Me, ee);
        return ee && Me ? this._createRenderBuffer(Pe, Be, fe, Qe.DEPTH_STENCIL, Fe, Ne ? -1 : Qe.DEPTH_STENCIL_ATTACHMENT) : Me ? this._createRenderBuffer(Pe, Be, fe, Fe, Fe, Ne ? -1 : Qe.DEPTH_ATTACHMENT) : ee ? this._createRenderBuffer(Pe, Be, fe, Fe, Fe, Ne ? -1 : Qe.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(ee, Me, Pe, Be, fe, Ee) {
        let Ne = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const Qe = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(Qe, ee, Me, Pe, Be, fe, Ee, Ne)
      }
      _updateRenderBuffer(ee, Me, Pe, Be, fe, Ee, Ne) {
        let Qe = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const Fe = this._gl;
        return Fe.bindRenderbuffer(Fe.RENDERBUFFER, ee), Be > 1 && Fe.renderbufferStorageMultisample ? Fe.renderbufferStorageMultisample(Fe.RENDERBUFFER, Be, Ee, Me, Pe) : Fe.renderbufferStorage(Fe.RENDERBUFFER, fe, Me, Pe), -1 !== Ne && Fe.framebufferRenderbuffer(Fe.FRAMEBUFFER, Ne, Fe.RENDERBUFFER, ee), Qe && Fe.bindRenderbuffer(Fe.RENDERBUFFER, null), ee
      }
      _releaseTexture(ee) {
        this._deleteTexture(ee._hardwareTexture), this.unbindAllTextures();
        const Me = this._internalTexturesCache.indexOf(ee); - 1 !== Me && this._internalTexturesCache.splice(Me, 1), ee._lodTextureHigh && ee._lodTextureHigh.dispose(), ee._lodTextureMid && ee._lodTextureMid.dispose(), ee._lodTextureLow && ee._lodTextureLow.dispose(), ee._irradianceTexture && ee._irradianceTexture.dispose()
      }
      _deleteTexture(ee) {
        ee?.release()
      }
      _setProgram(ee) {
        this._currentProgram !== ee && ((0, fe.p)(ee, this._gl), this._currentProgram = ee)
      }
      bindSamplers(ee) {
        const Me = ee.getPipelineContext();
        this._setProgram(Me.program);
        const Pe = ee.getSamplers();
        for (let Be = 0; Be < Pe.length; Be++) {
          const Me = ee.getUniform(Pe[Be]);
          Me && (this._boundUniforms[Be] = Me)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          fe = !1;
        const Ee = Me && Me._associatedChannel > -1;
        Pe && Ee && (this._activeChannel = Me._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== Me || Be) {
          if (this._activateCurrentTexture(), Me && Me.isMultiview) throw Qe.d.Error(["_bindTextureDirectly called with a multiview texture!", ee, Me]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(ee, Me?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = Me, Me && (Me._associatedChannel = this._activeChannel)
        } else Pe && (fe = !0, this._activateCurrentTexture());
        return Ee && !Pe && this._bindSamplerUniformToChannel(Me._associatedChannel, this._activeChannel), fe
      }
      _bindTexture(ee, Me, Pe) {
        if (void 0 === ee) return;
        Me && (Me._associatedChannel = ee), this._activeChannel = ee;
        const Be = Me ? this._getTextureTarget(Me) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(Be, Me)
      }
      unbindAllTextures() {
        for (let ee = 0; ee < this._maxSimultaneousTextures; ee++) this._activeChannel = ee, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Sm > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(ee, Me, Pe, Be) {
        void 0 !== ee && (Me && (this._boundUniforms[ee] = Me), this._setTexture(ee, Pe))
      }
      _bindSamplerUniformToChannel(ee, Me) {
        const Pe = this._boundUniforms[ee];
        Pe && Pe._currentState !== Me && (this._gl.uniform1i(Pe, Me), Pe._currentState = Me)
      }
      _getTextureWrapMode(ee) {
        switch (ee) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(ee, Me) {
        let Pe, Be = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!Me) return null != this._boundTexturesCache[ee] && (this._activeChannel = ee, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Sm > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (Me.video) {
          this._activeChannel = ee;
          const Pe = Me.getInternalTexture();
          Pe && (Pe._associatedChannel = ee), Me.update()
        } else if (4 === Me.delayLoadState) return Me.delayLoad(), !1;
        Pe = fe ? Me.depthStencilTexture : Me.isReady() ? Me.getInternalTexture() : Me.isCube ? this.emptyCubeTexture : Me.is3D ? this.emptyTexture3D : Me.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !Be && Pe && (Pe._associatedChannel = ee);
        let Ee = !0;
        this._boundTexturesCache[ee] === Pe && (Be || this._bindSamplerUniformToChannel(Pe._associatedChannel, ee), Ee = !1), this._activeChannel = ee;
        const Ne = this._getTextureTarget(Pe);
        if (Ee && this._bindTextureDirectly(Ne, Pe, Be), Pe && !Pe.isMultiview) {
          if (Pe.isCube && Pe._cachedCoordinatesMode !== Me.coordinatesMode) {
            Pe._cachedCoordinatesMode = Me.coordinatesMode;
            const ee = 3 !== Me.coordinatesMode && 5 !== Me.coordinatesMode ? 1 : 0;
            Me.wrapU = ee, Me.wrapV = ee
          }
          Pe._cachedWrapU !== Me.wrapU && (Pe._cachedWrapU = Me.wrapU, this._setTextureParameterInteger(Ne, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Me.wrapU), Pe)), Pe._cachedWrapV !== Me.wrapV && (Pe._cachedWrapV = Me.wrapV, this._setTextureParameterInteger(Ne, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(Me.wrapV), Pe)), Pe.is3D && Pe._cachedWrapR !== Me.wrapR && (Pe._cachedWrapR = Me.wrapR, this._setTextureParameterInteger(Ne, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(Me.wrapR), Pe)), this._setAnisotropicLevel(Ne, Pe, Me.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(ee, Me, Pe, Be) {
        if (void 0 !== ee && Me) {
          this._textureUnits && this._textureUnits.length === Pe.length || (this._textureUnits = new Int32Array(Pe.length));
          for (let Me = 0; Me < Pe.length; Me++) {
            const Be = Pe[Me].getInternalTexture();
            Be ? (this._textureUnits[Me] = ee + Me, Be._associatedChannel = ee + Me) : this._textureUnits[Me] = -1
          }
          this._gl.uniform1iv(Me, this._textureUnits);
          for (let ee = 0; ee < Pe.length; ee++) this._setTexture(this._textureUnits[ee], Pe[ee], !0)
        }
      }
      _setAnisotropicLevel(ee, Me, Pe) {
        const Be = this._caps.textureAnisotropicFilterExtension;
        11 !== Me.samplingMode && 3 !== Me.samplingMode && 2 !== Me.samplingMode && (Pe = 1), Be && Me._cachedAnisotropicFilteringLevel !== Pe && (this._setTextureParameterFloat(ee, Be.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(Pe, this._caps.maxAnisotropy), Me), Me._cachedAnisotropicFilteringLevel = Pe)
      }
      _setTextureParameterFloat(ee, Me, Pe, Be) {
        this._bindTextureDirectly(ee, Be, !0, !0), this._gl.texParameterf(ee, Me, Pe)
      }
      _setTextureParameterInteger(ee, Me, Pe, Be) {
        Be && this._bindTextureDirectly(ee, Be, !0, !0), this._gl.texParameteri(ee, Me, Pe)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let ee = 0; ee < this._caps.maxVertexAttribs; ee++) this.disableAttributeByIndex(ee)
        } else
          for (let ee = 0, Me = this._vertexAttribArraysEnabled.length; ee < Me; ee++) ee >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[ee] || this.disableAttributeByIndex(ee)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, Fe.i)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, fe.A)(this._gl)
      }
      attachContextLostEvent(ee) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", ee, !1)
      }
      attachContextRestoredEvent(ee) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", ee, !1)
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
      _canRenderToFramebuffer(ee) {
        const Me = this._gl;
        for (; Me.getError() !== Me.NO_ERROR;);
        let Pe = !0;
        const Be = Me.createTexture();
        Me.bindTexture(Me.TEXTURE_2D, Be), Me.texImage2D(Me.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(ee), 1, 1, 0, Me.RGBA, this._getWebGLTextureType(ee), null), Me.texParameteri(Me.TEXTURE_2D, Me.TEXTURE_MIN_FILTER, Me.NEAREST), Me.texParameteri(Me.TEXTURE_2D, Me.TEXTURE_MAG_FILTER, Me.NEAREST);
        const fe = Me.createFramebuffer();
        Me.bindFramebuffer(Me.FRAMEBUFFER, fe), Me.framebufferTexture2D(Me.FRAMEBUFFER, Me.COLOR_ATTACHMENT0, Me.TEXTURE_2D, Be, 0);
        const Ee = Me.checkFramebufferStatus(Me.FRAMEBUFFER);
        if (Pe = Pe && Ee === Me.FRAMEBUFFER_COMPLETE, Pe = Pe && Me.getError() === Me.NO_ERROR, Pe && (Me.clear(Me.COLOR_BUFFER_BIT), Pe = Pe && Me.getError() === Me.NO_ERROR), Pe) {
          Me.bindFramebuffer(Me.FRAMEBUFFER, null);
          const ee = Me.RGBA,
            Be = Me.UNSIGNED_BYTE,
            fe = new Uint8Array(4);
          Me.readPixels(0, 0, 1, 1, ee, Be, fe), Pe = Pe && Me.getError() === Me.NO_ERROR
        }
        for (Me.deleteTexture(Be), Me.deleteFramebuffer(fe), Me.bindFramebuffer(Me.FRAMEBUFFER, null); !Pe && Me.getError() !== Me.NO_ERROR;);
        return Pe
      }
      _getWebGLTextureType(ee) {
        if (1 === this._webGLVersion) {
          switch (ee) {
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
        switch (ee) {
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
      _getInternalFormat(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = Me ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (ee) {
          case 0:
            Pe = this._gl.ALPHA;
            break;
          case 1:
            Pe = this._gl.LUMINANCE;
            break;
          case 2:
            Pe = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            Pe = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            Pe = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            Pe = Me ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            Pe = Me ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (ee) {
          case 8:
            Pe = this._gl.RED_INTEGER;
            break;
          case 9:
            Pe = this._gl.RG_INTEGER;
            break;
          case 10:
            Pe = this._gl.RGB_INTEGER;
            break;
          case 11:
            Pe = this._gl.RGBA_INTEGER
        }
        return Pe
      }
      _getRGBABufferInternalSizedFormat(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== Me) switch (Me) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return Pe ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (ee) {
          case 3:
            switch (Me) {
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
            switch (Me) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return Pe ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return Pe ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (Me) {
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
            switch (Me) {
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
            switch (Me) {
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
            switch (Me) {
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
            switch (Me) {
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
            switch (Me) {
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
            switch (Me) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return Pe ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(ee, Me, Pe, Be) {
        let fe = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ee = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const Fe = fe ? 4 : 3,
          ge = fe ? this._gl.RGBA : this._gl.RGB,
          Ue = Pe * Be * Fe;
        if (Ne) {
          if (Ne.length < Ue) return Qe.d.Error(`Data buffer is too small to store the read pixels (${Ne.length} should be more than ${Ue})`), Promise.resolve(Ne)
        } else Ne = new Uint8Array(Ue);
        return Ee && this.flushFramebuffer(), this._gl.readPixels(ee, Me, Pe, Be, ge, this._gl.UNSIGNED_BYTE, Ne), Promise.resolve(Ne)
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
          const ee = Ee.b._CreateCanvas(1, 1),
            Me = ee.getContext("webgl") || ee.getContext("experimental-webgl");
          this._IsSupported = null != Me && !!globalThis.WebGLRenderingContext
        } catch (ee) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const ee = Ee.b._CreateCanvas(1, 1),
            Me = ee.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || ee.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !Me
        } catch (ee) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    re._TempClearColorUint32 = new Uint32Array(4), re._TempClearColorInt32 = new Int32Array(4), re._TempClearColorFloat32 = new Float32Array(4), re.ExceptionList = [{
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
    }], re._ConcatenateShader = Oe.f, re._IsSupported = null, re._HasMajorPerformanceCaveat = null
  },
  43185: (ee, Me, Pe) => {
    var Be;
    Pe.d(Me, {
        e: () => fe
      }),
      function(ee) {
        ee[ee.PointerMove = 0] = "PointerMove", ee[ee.PointerDown = 1] = "PointerDown", ee[ee.PointerUp = 2] = "PointerUp"
      }(Be || (Be = {}));
    class fe {}
    fe.DOM_DELTA_PIXEL = 0, fe.DOM_DELTA_LINE = 1, fe.DOM_DELTA_PAGE = 2
  },
  43179: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be,
      g: () => Ee,
      j: () => fe
    });
    class Be {}
    Be.KEYDOWN = 1, Be.KEYUP = 2;
    class fe {
      constructor(ee, Me) {
        this.type = ee, this.event = Me
      }
    }
    class Ee extends fe {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(ee) {
        this.skipOnKeyboardObservable = ee
      }
      constructor(ee, Me) {
        super(ee, Me), this.type = ee, this.event = Me, this.skipOnKeyboardObservable = !1
      }
    }
  },
  43177: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      d: () => Ne,
      e: () => Qe
    });
    var Be = Pe(39549);
    class fe {}
    fe.POINTERDOWN = 1, fe.POINTERUP = 2, fe.POINTERMOVE = 4, fe.POINTERWHEEL = 8, fe.POINTERPICK = 16, fe.POINTERTAP = 32, fe.POINTERDOUBLETAP = 64;
    class Ee {
      constructor(ee, Me) {
        this.type = ee, this.event = Me
      }
    }
    class Ne extends Ee {
      constructor(ee, Me, Pe, fe) {
        super(ee, Me), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new Be.s(Pe, fe)
      }
    }
    class Qe extends Ee {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(ee, Me), this._pickInfo = Pe, this._inputManager = Be
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  43197: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    class Be {
      static CompareLightsPriority(ee, Me) {
        return ee.shadowEnabled !== Me.shadowEnabled ? (Me.shadowEnabled ? 1 : 0) - (ee.shadowEnabled ? 1 : 0) : Me.renderPriority - ee.renderPriority
      }
    }
    Be.FALLOFF_DEFAULT = 0, Be.FALLOFF_PHYSICAL = 1, Be.FALLOFF_GLTF = 2, Be.FALLOFF_STANDARD = 3, Be.LIGHTMAP_DEFAULT = 0, Be.LIGHTMAP_SPECULAR = 1, Be.LIGHTMAP_SHADOWSONLY = 2, Be.INTENSITYMODE_AUTOMATIC = 0, Be.INTENSITYMODE_LUMINOUSPOWER = 1, Be.INTENSITYMODE_LUMINOUSINTENSITY = 2, Be.INTENSITYMODE_ILLUMINANCE = 3, Be.INTENSITYMODE_LUMINANCE = 4, Be.LIGHTTYPEID_POINTLIGHT = 0, Be.LIGHTTYPEID_DIRECTIONALLIGHT = 1, Be.LIGHTTYPEID_SPOTLIGHT = 2, Be.LIGHTTYPEID_HEMISPHERICLIGHT = 3, Be.LIGHTTYPEID_RECT_AREALIGHT = 4, Be.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  42853: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    var Be, fe = Pe(39579),
      Ee = Pe(42855);
    ! function(ee) {
      ee[ee.Unknown = 0] = "Unknown", ee[ee.Url = 1] = "Url", ee[ee.Temp = 2] = "Temp", ee[ee.Raw = 3] = "Raw", ee[ee.Dynamic = 4] = "Dynamic", ee[ee.RenderTarget = 5] = "RenderTarget", ee[ee.MultiRenderTarget = 6] = "MultiRenderTarget", ee[ee.Cube = 7] = "Cube", ee[ee.CubeRaw = 8] = "CubeRaw", ee[ee.CubePrefiltered = 9] = "CubePrefiltered", ee[ee.Raw3D = 10] = "Raw3D", ee[ee.Raw2DArray = 11] = "Raw2DArray", ee[ee.DepthStencil = 12] = "DepthStencil", ee[ee.CubeRawRGBD = 13] = "CubeRawRGBD", ee[ee.Depth = 14] = "Depth", ee[ee.External = 15] = "External"
    }(Be || (Be = {}));
    class Ne extends Ee.b {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(ee) {
        this._useMipMaps = ee
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(ee) {
        this._uniqueId = ee
      }
      xd() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new fe.d, this.onErrorObservable = new fe.d, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = ee, this._source = Me, this._uniqueId = Ne._Counter++, Pe || (this._hardwareTexture = ee._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, ee, Me, Pe), this.width = ee, this.height = Me, this.depth = Pe, this.baseWidth = ee, this.baseHeight = Me, this.baseDepth = Pe, this._size = ee * Me * Pe
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const ee = this.onRebuildCallback(this),
            Me = Me => {
              Me._swapAndDie(this, !1), this.isReady = ee.isReady
            };
          return void(ee.isAsync ? ee.proxy.then(Me) : Me(ee.proxy))
        }
        let ee;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(ee = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (ee => {
              ee._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (ee = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), ee._swapAndDie(this, !1), this._bufferViewArray)
              for (let ee = 0; ee < this._bufferViewArray.length; ee++) {
                const Me = this._bufferViewArray[ee];
                Me && this._engine.updateRawTexture(this, Me, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, ee)
              }
            this.isReady = !0;
            break;
          case 10:
            ee = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), ee._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (ee = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), ee._swapAndDie(this, !1), this._bufferViewArray)
              for (let ee = 0; ee < this._bufferViewArray.length; ee++) {
                const Me = this._bufferViewArray[ee];
                Me && this._engine.updateRawTexture2DArray(this, Me, this.format, this.invertY, this._compression, this.type, ee)
              }
            this.isReady = !0;
            break;
          case 4:
            ee = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), ee._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(ee = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              ee._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            ee = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), ee._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return ee = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (ee => {
              ee && ee._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(ee._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(ee._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), ee._hardwareTexture = this._hardwareTexture, ee._setUniqueId(Ne._Counter++), Me && (ee._isRGBD = this._isRGBD), this._lodTextureHigh && (ee._lodTextureHigh && ee._lodTextureHigh.dispose(), ee._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (ee._lodTextureMid && ee._lodTextureMid.dispose(), ee._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (ee._lodTextureLow && ee._lodTextureLow.dispose(), ee._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (ee._irradianceTexture && ee._irradianceTexture.dispose(), ee._irradianceTexture = this._irradianceTexture);
        const Pe = this._engine.getLoadedTexturesCache();
        let Be = Pe.indexOf(this); - 1 !== Be && Pe.splice(Be, 1), Be = Pe.indexOf(ee), -1 === Be && Pe.push(ee)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    Ne._Counter = 0
  },
  42952: (ee, Me, Pe) => {
    function Be(ee) {
      return 13 === ee || 14 === ee || 15 === ee || 16 === ee || 17 === ee || 18 === ee || 19 === ee
    }

    function fe(ee) {
      return 8 === ee || 9 === ee || 10 === ee || 11 === ee
    }

    function Ee(ee) {
      return 0 === ee || 5 === ee || 7 === ee || 11 === ee
    }

    function Ne(ee) {
      return 13 === ee || 17 === ee || 18 === ee || 19 === ee
    }
    Pe.d(Me, {
      e: () => Ne,
      i: () => Be,
      k: () => fe,
      m: () => Ee
    })
  },
  42855: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    class Be {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(ee) {
        this._cachedWrapU = ee
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(ee) {
        this._cachedWrapV = ee
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(ee) {
        this._cachedWrapR = ee
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(ee) {
        this._cachedAnisotropicFilteringLevel = ee
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(ee) {
        this._comparisonFunction = ee
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(ee) {
        this._useMipMaps = ee
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = ee, this._cachedWrapV = Me, this._cachedWrapR = Pe, this._cachedAnisotropicFilteringLevel = Be, this.samplingMode = fe, this._comparisonFunction = Ee, this
      }
      compareSampler(ee) {
        return this._cachedWrapU === ee._cachedWrapU && this._cachedWrapV === ee._cachedWrapV && this._cachedWrapR === ee._cachedWrapR && this._cachedAnisotropicFilteringLevel === ee._cachedAnisotropicFilteringLevel && this.samplingMode === ee.samplingMode && this._comparisonFunction === ee._comparisonFunction && this._useMipMaps === ee._useMipMaps
      }
    }
  },
  43120: (ee, Me, Pe) => {
    function Be(ee) {
      ee.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    Pe.d(Me, {
      d: () => Be
    })
  },
  42932: (ee, Me, Pe) => {
    function Be(ee) {
      return void 0 === ee.getPipelineContext
    }
    Pe.d(Me, {
      b: () => Be
    })
  },
  43322: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe
    });
    var Be = Pe(42909);
    class fe {
      static GetEffect(ee) {
        return void 0 === ee.getPipelineContext ? ee.effect : ee
      }
      constructor(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = ee.createDrawContext(), Me && (this.materialContext = ee.createMaterialContext())
      }
      setEffect(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        Pe || this.effect === ee || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = ee, void 0 !== Me && (this.defines = Me), Pe && this.drawContext?.reset()
      }
      dispose() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const Me = this.effect;
          ee ? Me.dispose() : Be.e.SetImmediate((() => {
            Me.xd().onEndFrameObservable.addOnce((() => {
              Me.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  42874: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ke,
      h: () => ie,
      l: () => ge,
      m: () => Ue
    });
    var Be = Pe(42879),
      fe = Pe(42884),
      Ee = Pe(42872),
      Ne = Pe(41287),
      Qe = Pe(42900),
      Fe = Pe(42889);

    function ge(ee, Me) {
      return (0, fe.C)(Me).cachedPipelines[ee]
    }

    function Ue(ee) {
      const Me = ee._name,
        Pe = ee.context;
      if (Me && Pe) {
        const ee = (0, fe.C)(Pe),
          Be = ee.cachedPipelines[Me];
        Be?.dispose(), delete ee.cachedPipelines[Me]
      }
    }

    function Ke(ee, Me, Pe, fe, Ee, Ne, Fe) {
      let ge, Ue;
      const Ke = (0, Be.i)() ? Ne?.getHostDocument() : null;
      ge = "string" === typeof Me ? Me : "string" === typeof Me.vertexSource ? "source:" + Me.vertexSource : "string" === typeof Me.vertexElement ? Ke?.getElementById(Me.vertexElement) || Me.vertexElement : Me.vertex || Me, Ue = "string" === typeof Me ? Me : "string" === typeof Me.fragmentSource ? "source:" + Me.fragmentSource : "string" === typeof Me.fragmentElement ? Ke?.getElementById(Me.fragmentElement) || Me.fragmentElement : Me.fragment || Me;
      const ie = [void 0, void 0],
        de = () => {
          if (ie[0] && ie[1]) {
            const [Be, ge] = ie;
            (0, Qe.d)(ee), (0, Qe.f)(Be, ee, ((Be, Ue) => {
              Fe && (Fe._vertexSourceCodeBeforeMigration = Ue), Pe && (Be = Pe("vertex", Be)), ee.isFragment = !0, (0, Qe.f)(ge, ee, ((Ne, ge) => {
                Fe && (Fe._fragmentSourceCodeBeforeMigration = ge), Pe && (Ne = Pe("fragment", Ne));
                const Ue = (0, Qe.b)(Be, Ne, ee);
                ee = null;
                const Ke = function(ee, Me, Pe, Be) {
                  if (Pe) {
                    return {
                      vertexSourceCode: (1 === Be ? "//" : "") + "#define SHADER_NAME vertex:" + (Pe.vertexElement || Pe.vertex || Pe.spectorName || Pe) + "\n" + ee,
                      fragmentSourceCode: (1 === Be ? "//" : "") + "#define SHADER_NAME fragment:" + (Pe.fragmentElement || Pe.fragment || Pe.spectorName || Pe) + "\n" + Me
                    }
                  }
                  return {
                    vertexSourceCode: ee,
                    fragmentSourceCode: Me
                  }
                }(Ue.vertexCode, Ue.fragmentCode, Me, Ee);
                fe?.(Ke.vertexSourceCode, Ke.fragmentSourceCode)
              }), Ne)
            }), Ne)
          }
        };
      ke(ge, "Vertex", "", (ee => {
        Fe && (Fe._rawVertexSourceCode = ee), ie[0] = ee, de()
      }), Ee), ke(Ue, "Fragment", "Pixel", (ee => {
        Fe && (Fe._rawFragmentSourceCode = ee), ie[1] = ee, de()
      }), Ee)
    }

    function ke(ee, Me, Pe, fe, Ne, Qe) {
      if ("undefined" !== typeof HTMLElement && ee instanceof HTMLElement) {
        return void fe((0, Be.c)(ee))
      }
      if ("source:" === ee.substring(0, 7)) return void fe(ee.substring(7));
      if ("base64:" === ee.substring(0, 7)) {
        return void fe(window.atob(ee.substring(7)))
      }
      const ge = Ee.d.GetShadersStore(Ne);
      if (ge[ee + Me + "Shader"]) return void fe(ge[ee + Me + "Shader"]);
      if (Pe && ge[ee + Pe + "Shader"]) return void fe(ge[ee + Pe + "Shader"]);
      let Ue;
      if (Ue = "." === ee[0] || "/" === ee[0] || ee.indexOf("http") > -1 ? ee : Ee.d.GetShadersRepository(Ne) + ee, !(Qe = Qe || Fe.h)) throw new Error("loadFileInjection is not defined");
      Qe(Ue + "." + Me.toLowerCase() + ".fx", fe)
    }
    const ie = (ee, Me, Pe, Be) => {
      try {
        const Ee = ee.context ? (0, fe.C)(ee.context) : null;
        Ee && (Ee.disableParallelShaderCompile = ee.disableParallelCompilation);
        const Ne = ee.existingPipelineContext || Me(ee.shaderProcessingContext);
        return Ne._name = ee.name, ee.name && Ee && (Ee.cachedPipelines[ee.name] = Ne), Pe(Ne, ee.vertex, ee.fragment, !!ee.createAsRaw, "", "", ee.rebuildRebind, ee.defines, ee.transformFeedbackVaryings, "", (() => {
          Be(Ne, (() => {
            ee.onRenderingStateCompiled?.(Ne)
          }))
        })), Ne
      } catch (Ee) {
        throw Ne.d.Error("Error compiling effect"), Ee
      }
    }
  },
  42867: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe
    });
    var Be = Pe(39579),
      fe = Pe(41287),
      Ee = Pe(42872),
      Ne = Pe(42874),
      Qe = Pe(42909);
    class Fe {
      static get ShadersRepository() {
        return Ee.d.ShadersRepository
      }
      static set ShadersRepository(ee) {
        Ee.d.ShadersRepository = ee
      }
      get mG() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new Be.d), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(ee, Me, Pe) {
        let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ee = arguments.length > 4 ? arguments[4] : void 0,
          Qe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          ge = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Ue = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Ke = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          ke = arguments.length > 9 ? arguments[9] : void 0,
          ie = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          de = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          me = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new Be.d, this.onErrorObservable = new Be.d, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = ee, this._key = ie;
        const Oe = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let Re;
        if (Me.attributes) {
          const ee = Me;
          if (this._engine = Pe, this._attributesNames = ee.attributes, this._uniformsNames = ee.uniformsNames.concat(ee.samplers), this._samplerList = ee.samplers.slice(), this.defines = ee.defines, this.onError = ee.onError, this.onCompiled = ee.onCompiled, this._fallbacks = ee.fallbacks, this._indexParameters = ee.indexParameters, this._transformFeedbackVaryings = ee.transformFeedbackVaryings || null, this._multiTarget = !!ee.multiTarget, this._shaderLanguage = ee.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!ee.disableParallelShaderCompilation, ee.uniformBuffersNames) {
            this._uniformBuffersNamesList = ee.uniformBuffersNames.slice();
            for (let Me = 0; Me < ee.uniformBuffersNames.length; Me++) this._uniformBuffersNames[ee.uniformBuffersNames[Me]] = Me
          }
          this._processFinalCode = ee.processFinalCode ?? null, this._processCodeAfterIncludes = ee.processCodeAfterIncludes ?? void 0, me = ee.extraInitializationsAsync, Re = ee.existingPipelineContext
        } else this._engine = Ee, this.defines = null == Qe ? "" : Qe, this._uniformsNames = Pe.concat(fe), this._samplerList = fe ? fe.slice() : [], this._attributesNames = Me, this._uniformBuffersNamesList = [], this._shaderLanguage = de, this.onError = Ke, this.onCompiled = Ue, this._indexParameters = ke, this._fallbacks = ge;
        "WEBGL2" === this._engine.shaderPlatformName && (Re = (0, Ne.l)(Oe, this._engine._gl) ?? Re), this._attributeLocationByName = {}, this.uniqueId = Fe._UniqueIdSeed++, Re ? (this._pipelineContext = Re, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, me).catch((ee => {
          const Me = ee?.message ?? String(ee),
            Pe = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${Me}`);
          ee && "string" === typeof ee.stack && (Pe.stack = `${Pe.message}\nCaused by: ${ee.stack}`), this._processCompilationErrors(Pe)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.mG || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Be = arguments.length > 3 ? arguments[3] : void 0;
        Be && await Be(), this._processingContext = Pe || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const fe = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: ee ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: Ee.d.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: Ee.d.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          XEe: this._engine.XEe,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, Ne.d)(fe, this.name, this._processFinalCode, ((ee, Pe) => {
          this._vertexSourceCode = ee, this._fragmentSourceCode = Pe, this._prepareEffect(Me)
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
        return !!this._engine.mG || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      xd() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(ee) {
        return this._attributes[ee]
      }
      getAttributeLocationByName(ee) {
        return this._attributeLocationByName[ee]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(ee) {
        return this._uniformsNames.indexOf(ee)
      }
      getUniform(ee) {
        return this._uniforms[ee]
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
        return await new Promise((ee => {
          this.executeWhenCompiled(ee)
        }))
      }
      executeWhenCompiled(ee) {
        this.isReady() ? ee(this) : (this.onCompileObservable.add((Me => {
          ee(Me)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(ee) {
        (0, Qe.i)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (Me => {
          this._processCompilationErrors(Me, ee)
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
            XEe: this._engine.XEe,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(ee, Me, Pe, Be) {
        this._isReady = !1, this._vertexSourceCodeOverride = ee, this._fragmentSourceCodeOverride = Me, this.onError = (ee, Me) => {
          Be && Be(Me)
        }, this.onCompiled = () => {
          const ee = this.xd().scenes;
          if (ee)
            for (let Me = 0; Me < ee.length; Me++) ee[Me].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(Pe)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(ee) {
        if (this._pipelineContext = ee, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let Me = 0; Me < this._attributesNames.length; Me++) {
            const ee = this._attributesNames[Me];
            this._attributeLocationByName[ee] = this._attributes[Me]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), Fe.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Me = this._pipelineContext;
        this._isReady = !1;
        try {
          const Pe = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            Be = Pe ? null : this.defines,
            fe = Pe ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            Ee = Pe ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            Qe = this._engine;
          this._pipelineContext = (0, Ne.h)({
            existingPipelineContext: ee ? Me : null,
            vertex: fe,
            fragment: Ee,
            context: "WEBGL2" === Qe.shaderPlatformName || "WEBGL1" === Qe.shaderPlatformName ? Qe._gl : void 0,
            rebuildRebind: (ee, Me, Pe, Be) => this._rebuildProgram(ee, Me, Pe, Be),
            defines: Be,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: Pe,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: Pe => {
              Me && !ee && this._engine._deletePipelineContext(Me), Pe && this._onRenderingStateCompiled(Pe)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(Me)
        } catch (Pe) {
          this._processCompilationErrors(Pe, Me)
        }
      }
      _getShaderCodeAndErrorLine(ee, Me, Pe) {
        const Be = Pe ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let fe = null;
        if (Me && ee) {
          const Ee = Me.match(Be);
          if (Ee && 2 === Ee.length) {
            const Me = parseInt(Ee[1]),
              Be = ee.split("\n", -1);
            Be.length >= Me && (fe = `Offending line [${Me}] in ${Pe?"fragment":"vertex"} code: ${Be[Me-1]}`)
          }
        }
        return [ee, fe]
      }
      _processCompilationErrors(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof ee?.stack ? ee.stack : ee?.message ?? String(ee);
        const Pe = this._attributesNames,
          Be = this._fallbacks;
        if (fe.d.Error("Unable to compile effect:"), fe.d.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), fe.d.Error(`Attributes: ${Pe.join(" ")}`), fe.d.Error("Defines:\n" + this.defines), Fe.LogShaderCodeOnCompilationError) {
          let ee, Me = null,
            Pe = null;
          this._pipelineContext?._getVertexShaderCode() && ([ee, Me] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), ee && (fe.d.Error("Vertex code:"), fe.d.Error(ee))), this._pipelineContext?._getFragmentShaderCode() && ([ee, Pe] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), ee && (fe.d.Error("Fragment code:"), fe.d.Error(ee))), Me && fe.d.Error(Me), Pe && fe.d.Error(Pe)
        }
        fe.d.Error("Error: " + this._compilationError);
        const Ee = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        Me && (this._pipelineContext = Me, this._isReady = !0, Ee()), Be ? (this._pipelineContext = null, Be.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, fe.d.Error("Trying next fallback."), this.defines = Be.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, Ee(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, Me || Ee())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(ee, Me) {
        this._engine._bindTexture(this._samplers[ee], Me, ee)
      }
      setTexture(ee, Me) {
        this._engine.setTexture(this._samplers[ee], this._uniforms[ee], Me, ee)
      }
      setTextureArray(ee, Me) {
        const Pe = ee + "Ex";
        if (-1 === this._samplerList.indexOf(Pe + "0")) {
          const Be = this._samplerList.indexOf(ee);
          for (let ee = 1; ee < Me.length; ee++) {
            const Me = Pe + (ee - 1).toString();
            this._samplerList.splice(Be + ee, 0, Me)
          }
          let fe = 0;
          for (const ee of this._samplerList) this._samplers[ee] = fe, fe += 1
        }
        this._engine.setTextureArray(this._samplers[ee], this._uniforms[ee], Me, ee)
      }
      bindUniformBuffer(ee, Me) {
        const Pe = this._uniformBuffersNames[Me];
        void 0 === Pe || Fe._BaseCache[Pe] === ee && this._engine._features.useUBOBindingCache || (Fe._BaseCache[Pe] = ee, this._engine.bindUniformBufferBase(ee, Pe, Me))
      }
      bindUniformBlock(ee, Me) {
        this._engine.bindUniformBlock(this._pipelineContext, ee, Me)
      }
      setInt(ee, Me) {
        return this._pipelineContext.setInt(ee, Me), this
      }
      setInt2(ee, Me, Pe) {
        return this._pipelineContext.setInt2(ee, Me, Pe), this
      }
      setInt3(ee, Me, Pe, Be) {
        return this._pipelineContext.setInt3(ee, Me, Pe, Be), this
      }
      setInt4(ee, Me, Pe, Be, fe) {
        return this._pipelineContext.setInt4(ee, Me, Pe, Be, fe), this
      }
      setIntArray(ee, Me) {
        return this._pipelineContext.setIntArray(ee, Me), this
      }
      setIntArray2(ee, Me) {
        return this._pipelineContext.setIntArray2(ee, Me), this
      }
      setIntArray3(ee, Me) {
        return this._pipelineContext.setIntArray3(ee, Me), this
      }
      setIntArray4(ee, Me) {
        return this._pipelineContext.setIntArray4(ee, Me), this
      }
      setUInt(ee, Me) {
        return this._pipelineContext.setUInt(ee, Me), this
      }
      setUInt2(ee, Me, Pe) {
        return this._pipelineContext.setUInt2(ee, Me, Pe), this
      }
      setUInt3(ee, Me, Pe, Be) {
        return this._pipelineContext.setUInt3(ee, Me, Pe, Be), this
      }
      setUInt4(ee, Me, Pe, Be, fe) {
        return this._pipelineContext.setUInt4(ee, Me, Pe, Be, fe), this
      }
      setUIntArray(ee, Me) {
        return this._pipelineContext.setUIntArray(ee, Me), this
      }
      setUIntArray2(ee, Me) {
        return this._pipelineContext.setUIntArray2(ee, Me), this
      }
      setUIntArray3(ee, Me) {
        return this._pipelineContext.setUIntArray3(ee, Me), this
      }
      setUIntArray4(ee, Me) {
        return this._pipelineContext.setUIntArray4(ee, Me), this
      }
      setFloatArray(ee, Me) {
        return this._pipelineContext.setArray(ee, Me), this
      }
      setFloatArray2(ee, Me) {
        return this._pipelineContext.setArray2(ee, Me), this
      }
      setFloatArray3(ee, Me) {
        return this._pipelineContext.setArray3(ee, Me), this
      }
      setFloatArray4(ee, Me) {
        return this._pipelineContext.setArray4(ee, Me), this
      }
      setArray(ee, Me) {
        return this._pipelineContext.setArray(ee, Me), this
      }
      setArray2(ee, Me) {
        return this._pipelineContext.setArray2(ee, Me), this
      }
      setArray3(ee, Me) {
        return this._pipelineContext.setArray3(ee, Me), this
      }
      setArray4(ee, Me) {
        return this._pipelineContext.setArray4(ee, Me), this
      }
      setMatrices(ee, Me) {
        return this._pipelineContext.setMatrices(ee, Me), this
      }
      setMatrix(ee, Me) {
        return this._pipelineContext.setMatrix(ee, Me), this
      }
      setMatrix3x3(ee, Me) {
        return this._pipelineContext.setMatrix3x3(ee, Me), this
      }
      setMatrix2x2(ee, Me) {
        return this._pipelineContext.setMatrix2x2(ee, Me), this
      }
      setFloat(ee, Me) {
        return this._pipelineContext.setFloat(ee, Me), this
      }
      setBool(ee, Me) {
        return this._pipelineContext.setInt(ee, Me ? 1 : 0), this
      }
      setVector2(ee, Me) {
        return this._pipelineContext.setVector2(ee, Me), this
      }
      setFloat2(ee, Me, Pe) {
        return this._pipelineContext.setFloat2(ee, Me, Pe), this
      }
      setVector3(ee, Me) {
        return this._pipelineContext.setVector3(ee, Me), this
      }
      setFloat3(ee, Me, Pe, Be) {
        return this._pipelineContext.setFloat3(ee, Me, Pe, Be), this
      }
      setVector4(ee, Me) {
        return this._pipelineContext.setVector4(ee, Me), this
      }
      setQuaternion(ee, Me) {
        return this._pipelineContext.setQuaternion(ee, Me), this
      }
      setFloat4(ee, Me, Pe, Be, fe) {
        return this._pipelineContext.setFloat4(ee, Me, Pe, Be, fe), this
      }
      setColor3(ee, Me) {
        return this._pipelineContext.setColor3(ee, Me), this
      }
      setColor4(ee, Me, Pe) {
        return this._pipelineContext.setColor4(ee, Me, Pe), this
      }
      setDirectColor4(ee, Me) {
        return this._pipelineContext.setDirectColor4(ee, Me), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (Fe.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Ne.m)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        Me && (Ee.d.GetShadersStore(Be)[`${ee}PixelShader`] = Me), Pe && (Ee.d.GetShadersStore(Be)[`${ee}VertexShader`] = Pe)
      }
      static ResetCache() {
        Fe._BaseCache = {}
      }
    }
    Fe.LogShaderCodeOnCompilationError = !0, Fe.PersistentMode = !1, Fe.AutomaticallyClearCodeCache = !1, Fe._UniqueIdSeed = 0, Fe._BaseCache = {}, Fe.ShadersStore = Ee.d.ShadersStore, Fe.IncludesShadersStore = Ee.d.IncludesShadersStore
  },
  43157: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ue,
      f: () => De,
      j: () => Ie
    });
    var Be = Pe(42867),
      fe = Pe(39549),
      Ee = Pe(39586),
      Ne = Pe(43134);
    const Qe = new fe.e,
      Fe = new fe.e,
      ge = new fe.e,
      Ue = {
        oW: () => {},
        eyeAtCamera: !0
      };

    function Ke(ee, Me, Pe) {
      const Be = Pe.GEe(),
        fe = Me.GEe();
      for (let Ee = 0; Ee < 16; Ee++) Be[Ee] = fe[Ee];
      return Be[12] -= ee.x, Be[13] -= ee.y, Be[14] -= ee.z, Pe.markAsUpdated(), Pe
    }

    function ke(ee, Me, Pe) {
      return (0, Ee.i)(Me, Fe), Ke(ee, Fe, ge), (0, Ee.i)(ge, Pe), Pe
    }

    function ie(ee, Me, Pe) {
      if (!Ue.eyeAtCamera) return ke(ee, Me, Pe);
      const Be = Pe.GEe(),
        fe = Me.GEe();
      for (let Ee = 0; Ee < 16; Ee++) Be[Ee] = fe[Ee];
      return Be[12] = 0, Be[13] = 0, Be[14] = 0, Pe.markAsUpdated(), Pe
    }

    function de(ee, Me, Pe, Be) {
      return (0, Ee.q)(ie(ee, Me, Be), Pe, Be), Be
    }

    function me(ee, Me, Pe, Be) {
      return (0, Ee.i)(Pe, Fe), (0, Ee.q)(Me, Fe, ge), Ke(ee, ge, Fe), ie(ee, Pe, ge), (0, Ee.q)(Fe, ge, Be), Be
    }

    function Oe(ee, Me, Pe, Be, fe, Ne) {
      return (0, Ee.i)(Pe, Fe), (0, Ee.q)(Me, Fe, ge), Ke(ee, ge, Fe), de(ee, Be, fe, ge), (0, Ee.q)(Fe, ge, Ne), Ne
    }

    function Re(ee, Me) {
      const Pe = Ue.oW();
      if (!Pe || Qe === Me) return Me;
      Qe.updateFlag = Me.updateFlag;
      const Be = Pe.floatingOriginOffset;
      switch (ee) {
        case "world":
          return Ke(Be, Me, Qe);
        case "view":
          return ie(Be, Me, Qe);
        case "worldView":
          return me(Be, Me, Pe.getViewMatrix(), Qe);
        case "viewProjection":
          return de(Be, Pe.getViewMatrix(), Pe.getProjectionMatrix(), Qe);
        case "worldViewProjection":
          return Oe(Be, Me, Pe.getTransformMatrix(), Pe.getViewMatrix(), Pe.getProjectionMatrix(), Qe);
        default:
          if (ee.startsWith("u_")) {
            const fe = ee.toLowerCase();
            if (fe.startsWith("u_worldviewprojection")) return Oe(Be, Me, Pe.getTransformMatrix(), Pe.getViewMatrix(), Pe.getProjectionMatrix(), Qe);
            if (fe.startsWith("u_viewprojection")) return de(Be, Pe.getViewMatrix(), Pe.getProjectionMatrix(), Qe);
            if (fe.startsWith("u_worldview")) return me(Be, Me, Pe.getViewMatrix(), Qe);
            if (fe.startsWith("u_world")) return Ke(Be, Me, Qe);
            if (fe.startsWith("u_view")) return ie(Be, Me, Qe)
          }
          return Me
      }
    }
    const ue = Ne.c,
      Ze = Be.e,
      Se = ue.prototype._updateMatrixForUniform,
      re = Be.e.prototype.setMatrix;

    function Ie() {
      Be.e.prototype.setMatrix = re, Ze._setMatrixOverride = void 0, ue.prototype._updateMatrixForUniform = Se, ue.prototype._updateMatrixForUniformOverride = void 0
    }

    function De() {
      Ze.prototype._setMatrixOverride = re, Ze.prototype.setMatrix = function(ee, Me) {
        return this._setMatrixOverride(ee, Re(ee, Me)), this
      }, ue.prototype._updateMatrixForUniformOverride = Se, ue.prototype._updateMatrixForUniform = function(ee, Me) {
        this._updateMatrixForUniformOverride(ee, Re(ee, Me))
      }
    }
  },
  43125: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      f: () => fe
    });
    var Be = Pe(43120);

    function fe(ee, Me) {
      Me.WHITEBALANCE && ee.push("whiteBalanceMatrix"), Me.EXPOSURE && ee.push("exposureLinear"), Me.CONTRAST && ee.push("contrast"), Me.COLORGRADING && ee.push("colorTransformSettings"), (Me.VIGNETTE || Me.DITHER) && ee.push("vInverseScreenSize"), Me.VIGNETTE && (ee.push("vignetteSettings1"), ee.push("vignetteSettings2")), Me.COLORCURVES && (0, Be.d)(ee), Me.DITHER && ee.push("ditherIntensity")
    }

    function Ee(ee, Me) {
      Me.COLORGRADING && ee.push("txColorTransform")
    }
  },
  43115: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ae,
      g: () => Je
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(39579),
      Ne = Pe(39674),
      Qe = Pe(39582),
      Fe = Pe(39549);
    const ge = [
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
      Ue = 1e6 / ge[ge.length - 1][0],
      Ke = 150;

    function ke(ee, Me) {
      const Pe = Number.isNaN(ee) ? Ue : Math.max(ee, Ue),
        Be = (0, Qe.Clamp)(1e6 / Pe, ge[0][0], ge[ge.length - 1][0]);
      let fe = 0,
        Ee = ge.length - 1;
      for (; Ee - fe > 1;) {
        const ee = fe + Ee >> 1;
        ge[ee][0] <= Be ? fe = ee : Ee = ee
      }
      const Ne = fe,
        [ke, ie, de, me] = ge[Ne],
        [Oe, Re, ue, Ze] = ge[Ne + 1],
        Se = (Be - ke) / (Oe - ke),
        re = Fe.s.Lerp(new Fe.s(ie, de), new Fe.s(Re, ue), Se),
        Ie = Fe.s.Normalize(new Fe.s(1, me)),
        De = Fe.s.Normalize(new Fe.s(1, Ze)),
        be = Fe.s.Normalize(Fe.s.Lerp(Ie, De, Se)),
        ve = (0, Qe.Clamp)(Me, -150, Ke);
      re.wFe(be.scale(ve / 3e3));
      const ne = 2 * re.x - 8 * re.y + 4,
        Ae = 3 * re.x / ne,
        ae = 2 * re.y / ne;
      return new Fe.v(Ae / ae, 1, (1 - Ae - ae) / ae)
    }
    const ie = Fe.e.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      de = Fe.e.Invert(ie);

    function me(ee, Me) {
      const Pe = Me > 0 ? ee / Me : 10;
      return (0, Qe.Clamp)(Pe, .1, 10)
    }

    function Oe(ee, Me) {
      const Pe = Fe.v.TransformNormal(ee, ie),
        Be = Fe.v.TransformNormal(Me, ie),
        fe = Fe.e.FromArray([me(Be.x, Pe.x), 0, 0, 0, 0, me(Be.y, Pe.y), 0, 0, 0, 0, me(Be.z, Pe.z), 0, 0, 0, 0, 1]);
      return ie.multiply(fe).multiply(de)
    }
    const Re = new Fe.v(.95047, 1, 1.08883),
      ue = Fe.e.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(Oe(Re, ke(6500, 0))),
      Ze = Fe.e.Invert(ue),
      Se = Fe.v.TransformNormal(new Fe.v(1, 1, 1), ue);
    var re = Pe(43032),
      Ie = Pe(43120);
    let De = (() => {
      var ee;
      let Me, Pe, Ee, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe = [],
        Re = [],
        ue = [],
        Ze = [],
        Se = [],
        De = [],
        be = [],
        ve = [],
        ne = [],
        Ae = [],
        ae = [],
        oe = [],
        we = [],
        Je = [],
        Xe = [],
        le = [],
        Ge = [],
        Ve = [],
        ye = [],
        Le = [],
        Ce = [],
        We = [],
        Ye = [],
        Te = [];
      return ee = class {
        constructor() {
          this._dirty = !0, this._tempColor = new Ne.c(0, 0, 0, 0), this._globalCurve = new Ne.c(0, 0, 0, 0), this._highlightsCurve = new Ne.c(0, 0, 0, 0), this._midtonesCurve = new Ne.c(0, 0, 0, 0), this._shadowsCurve = new Ne.c(0, 0, 0, 0), this._positiveCurve = new Ne.c(0, 0, 0, 0), this._negativeCurve = new Ne.c(0, 0, 0, 0), this._globalHue = (0, Be.m)(this, Oe, 30), this._globalDensity = ((0, Be.m)(this, Re), (0, Be.m)(this, ue, 0)), this._globalSaturation = ((0, Be.m)(this, Ze), (0, Be.m)(this, Se, 0)), this._globalExposure = ((0, Be.m)(this, De), (0, Be.m)(this, be, 0)), this._highlightsHue = ((0, Be.m)(this, ve), (0, Be.m)(this, ne, 30)), this._highlightsDensity = ((0, Be.m)(this, Ae), (0, Be.m)(this, ae, 0)), this._highlightsSaturation = ((0, Be.m)(this, oe), (0, Be.m)(this, we, 0)), this._highlightsExposure = ((0, Be.m)(this, Je), (0, Be.m)(this, Xe, 0)), this._midtonesHue = ((0, Be.m)(this, le), (0, Be.m)(this, Ge, 30)), this._midtonesDensity = ((0, Be.m)(this, Ve), (0, Be.m)(this, ye, 0)), this._midtonesSaturation = ((0, Be.m)(this, Le), (0, Be.m)(this, Ce, 0)), this._midtonesExposure = ((0, Be.m)(this, We), (0, Be.m)(this, Ye, 0)), this._shadowsHue = ((0, Be.m)(this, Te), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(ee) {
          this._globalHue = ee, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(ee) {
          this._globalDensity = ee, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(ee) {
          this._globalSaturation = ee, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(ee) {
          this._globalExposure = ee, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(ee) {
          this._highlightsHue = ee, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(ee) {
          this._highlightsDensity = ee, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(ee) {
          this._highlightsSaturation = ee, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(ee) {
          this._highlightsExposure = ee, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(ee) {
          this._midtonesHue = ee, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(ee) {
          this._midtonesDensity = ee, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(ee) {
          this._midtonesSaturation = ee, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(ee) {
          this._midtonesExposure = ee, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(ee) {
          this._shadowsHue = ee, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(ee) {
          this._shadowsDensity = ee, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(ee) {
          this._shadowsSaturation = ee, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(ee) {
          this._shadowsExposure = ee, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(Me, Pe, Be, fe, Ee) {
          null != Me && (Me = ee._Clamp(Me, 0, 360), Pe = ee._Clamp(Pe, -100, 100), Be = ee._Clamp(Be, -100, 100), fe = ee._Clamp(fe, -100, 100), Pe = ee._ApplyColorGradingSliderNonlinear(Pe), Pe *= .5, fe = ee._ApplyColorGradingSliderNonlinear(fe), Pe < 0 && (Pe *= -1, Me = (Me + 180) % 360), ee._FromHSBToRef(Me, Pe, 50 + .25 * fe, Ee), Ee.scaleToRef(2, Ee), Ee.a = 1 + .01 * Be)
        }
        static _ApplyColorGradingSliderNonlinear(ee) {
          ee /= 100;
          let Me = Math.abs(ee);
          return Me = Math.pow(Me, 2), ee < 0 && (Me *= -1), Me *= 100, Me
        }
        static _FromHSBToRef(Me, Pe, Be, fe) {
          let Ee = ee._Clamp(Me, 0, 360);
          const Ne = ee._Clamp(Pe / 100, 0, 1),
            Qe = ee._Clamp(Be / 100, 0, 1);
          if (0 === Ne) fe.r = Qe, fe.g = Qe, fe.b = Qe;
          else {
            Ee /= 60;
            const ee = Math.floor(Ee),
              Me = Ee - ee,
              Pe = Qe * (1 - Ne),
              Be = Qe * (1 - Ne * Me),
              Fe = Qe * (1 - Ne * (1 - Me));
            switch (ee) {
              case 0:
                fe.r = Qe, fe.g = Fe, fe.b = Pe;
                break;
              case 1:
                fe.r = Be, fe.g = Qe, fe.b = Pe;
                break;
              case 2:
                fe.r = Pe, fe.g = Qe, fe.b = Fe;
                break;
              case 3:
                fe.r = Pe, fe.g = Be, fe.b = Qe;
                break;
              case 4:
                fe.r = Fe, fe.g = Pe, fe.b = Qe;
                break;
              default:
                fe.r = Qe, fe.g = Pe, fe.b = Be
            }
          }
          fe.a = 1
        }
        static _Clamp(ee, Me, Pe) {
          return Math.min(Math.max(ee, Me), Pe)
        }
        clone() {
          return re.e.Clone((() => new ee), this)
        }
        serialize() {
          return re.e.Serialize(this)
        }
        _bind(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), ee && (ee.setFloat4(Me, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), ee.setFloat4(Pe, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), ee.setFloat4(Be, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const Ne = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Ee = [(0, fe.L)()], Qe = [(0, fe.L)()], Fe = [(0, fe.L)()], ge = [(0, fe.L)()], Ue = [(0, fe.L)()], Ke = [(0, fe.L)()], ke = [(0, fe.L)()], ie = [(0, fe.L)()], de = [(0, fe.L)()], me = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: ee => "_globalHue" in ee,
            get: ee => ee._globalHue,
            set: (ee, Me) => {
              ee._globalHue = Me
            }
          },
          metadata: Ne
        }, Oe, Re), (0, Be.j)(null, null, Pe, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "_globalDensity" in ee,
            get: ee => ee._globalDensity,
            set: (ee, Me) => {
              ee._globalDensity = Me
            }
          },
          metadata: Ne
        }, ue, Ze), (0, Be.j)(null, null, Ee, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: ee => "_globalSaturation" in ee,
            get: ee => ee._globalSaturation,
            set: (ee, Me) => {
              ee._globalSaturation = Me
            }
          },
          metadata: Ne
        }, Se, De), (0, Be.j)(null, null, Qe, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: ee => "_globalExposure" in ee,
            get: ee => ee._globalExposure,
            set: (ee, Me) => {
              ee._globalExposure = Me
            }
          },
          metadata: Ne
        }, be, ve), (0, Be.j)(null, null, Fe, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: ee => "_highlightsHue" in ee,
            get: ee => ee._highlightsHue,
            set: (ee, Me) => {
              ee._highlightsHue = Me
            }
          },
          metadata: Ne
        }, ne, Ae), (0, Be.j)(null, null, ge, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "_highlightsDensity" in ee,
            get: ee => ee._highlightsDensity,
            set: (ee, Me) => {
              ee._highlightsDensity = Me
            }
          },
          metadata: Ne
        }, ae, oe), (0, Be.j)(null, null, Ue, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: ee => "_highlightsSaturation" in ee,
            get: ee => ee._highlightsSaturation,
            set: (ee, Me) => {
              ee._highlightsSaturation = Me
            }
          },
          metadata: Ne
        }, we, Je), (0, Be.j)(null, null, Ke, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: ee => "_highlightsExposure" in ee,
            get: ee => ee._highlightsExposure,
            set: (ee, Me) => {
              ee._highlightsExposure = Me
            }
          },
          metadata: Ne
        }, Xe, le), (0, Be.j)(null, null, ke, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: ee => "_midtonesHue" in ee,
            get: ee => ee._midtonesHue,
            set: (ee, Me) => {
              ee._midtonesHue = Me
            }
          },
          metadata: Ne
        }, Ge, Ve), (0, Be.j)(null, null, ie, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "_midtonesDensity" in ee,
            get: ee => ee._midtonesDensity,
            set: (ee, Me) => {
              ee._midtonesDensity = Me
            }
          },
          metadata: Ne
        }, ye, Le), (0, Be.j)(null, null, de, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: ee => "_midtonesSaturation" in ee,
            get: ee => ee._midtonesSaturation,
            set: (ee, Me) => {
              ee._midtonesSaturation = Me
            }
          },
          metadata: Ne
        }, Ce, We), (0, Be.j)(null, null, me, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: ee => "_midtonesExposure" in ee,
            get: ee => ee._midtonesExposure,
            set: (ee, Me) => {
              ee._midtonesExposure = Me
            }
          },
          metadata: Ne
        }, Ye, Te), Ne && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ne
        })
      })(), ee.PrepareUniforms = Ie.d, ee
    })();

    function be(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      ee._bind(Me, Pe, Be, fe)
    }
    var ve = Pe(42944),
      ne = Pe(43125),
      Ae = Pe(39593);
    let ae = (() => {
        var ee;
        let Me, Pe, ge, ie, de, me, Re, Ie, Ae, ae, oe, we, Je, Xe, le, Ge, Ve, ye, Le, Ce, We, Ye, Te, xe, He, qe, ze, pe, ce = [],
          je = [],
          se = [],
          he = [],
          te = [],
          eM = [],
          MM = [],
          PM = [],
          BM = [],
          fM = [],
          EM = [],
          NM = [],
          QM = [],
          FM = [],
          gM = [],
          UM = [],
          KM = [],
          kM = [],
          iM = [],
          dM = [],
          mM = [],
          OM = [],
          RM = [],
          uM = [],
          ZM = [],
          SM = [],
          rM = [],
          IM = [],
          DM = [],
          bM = [],
          vM = [],
          nM = [],
          AM = [],
          aM = [],
          oM = [],
          wM = [],
          JM = [],
          XM = [],
          lM = [],
          GM = [],
          VM = [],
          yM = [],
          LM = [],
          CM = [],
          WM = [],
          YM = [],
          TM = [],
          xM = [],
          HM = [],
          qM = [],
          zM = [],
          pM = [],
          cM = [],
          jM = [],
          sM = [],
          hM = [];
        return ee = class {
          constructor() {
            this.colorCurves = (0, Be.m)(this, ce, new De), this._colorCurvesEnabled = ((0, Be.m)(this, je), (0, Be.m)(this, se, !1)), this._colorGradingTexture = ((0, Be.m)(this, he), (0, Be.m)(this, te, void 0)), this._colorGradingEnabled = ((0, Be.m)(this, eM), (0, Be.m)(this, MM, !1)), this._colorGradingWithGreenDepth = ((0, Be.m)(this, PM), (0, Be.m)(this, BM, !0)), this._colorGradingBGR = ((0, Be.m)(this, fM), (0, Be.m)(this, EM, !0)), this._exposure = ((0, Be.m)(this, NM), (0, Be.m)(this, QM, 1)), this._toneMappingEnabled = ((0, Be.m)(this, FM), (0, Be.m)(this, gM, !1)), this._toneMappingType = ((0, Be.m)(this, UM), (0, Be.m)(this, KM, ee.TONEMAPPING_STANDARD)), this._contrast = ((0, Be.m)(this, kM), (0, Be.m)(this, iM, 1)), this._whiteBalanceEnabled = ((0, Be.m)(this, dM), (0, Be.m)(this, mM, !1)), this._temperature = ((0, Be.m)(this, OM), (0, Be.m)(this, RM, 6500)), this._tint = ((0, Be.m)(this, uM), (0, Be.m)(this, ZM, 0)), this._whiteBalanceMatrix = ((0, Be.m)(this, SM), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, Be.m)(this, rM, 0), this.vignetteCenterX = ((0, Be.m)(this, IM), (0, Be.m)(this, DM, 0)), this.vignetteCenterY = ((0, Be.m)(this, bM), (0, Be.m)(this, vM, 0)), this.vignetteWeight = ((0, Be.m)(this, nM), (0, Be.m)(this, AM, 1.5)), this.vignetteColor = ((0, Be.m)(this, aM), (0, Be.m)(this, oM, new Ne.c(0, 0, 0, 0))), this.vignetteCameraFov = ((0, Be.m)(this, wM), (0, Be.m)(this, JM, .5)), this._vignetteBlendMode = ((0, Be.m)(this, XM), (0, Be.m)(this, lM, ee.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, Be.m)(this, GM), (0, Be.m)(this, VM, !1)), this._ditheringEnabled = ((0, Be.m)(this, yM), (0, Be.m)(this, LM, !1)), this._ditheringIntensity = ((0, Be.m)(this, CM), (0, Be.m)(this, WM, 1 / 255)), this._skipFinalColorClamp = ((0, Be.m)(this, YM), (0, Be.m)(this, TM, !1)), this._applyByPostProcess = ((0, Be.m)(this, xM), (0, Be.m)(this, HM, !1)), this._isEnabled = ((0, Be.m)(this, qM), (0, Be.m)(this, zM, !0)), this.outputTextureWidth = ((0, Be.m)(this, pM), (0, Be.m)(this, cM, 0)), this.outputTextureHeight = ((0, Be.m)(this, jM), (0, Be.m)(this, sM, 0)), this.onUpdateParameters = ((0, Be.m)(this, hM), new Ee.d)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(ee) {
            this._colorCurvesEnabled !== ee && (this._colorCurvesEnabled = ee, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(ee) {
            this._colorGradingTexture !== ee && (this._colorGradingTexture = ee, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(ee) {
            this._colorGradingEnabled !== ee && (this._colorGradingEnabled = ee, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(ee) {
            this._colorGradingWithGreenDepth !== ee && (this._colorGradingWithGreenDepth = ee, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(ee) {
            this._colorGradingBGR !== ee && (this._colorGradingBGR = ee, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(ee) {
            this._exposure !== ee && (this._exposure = ee, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(ee) {
            this._toneMappingEnabled !== ee && (this._toneMappingEnabled = ee, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(ee) {
            this._toneMappingType !== ee && (this._toneMappingType = ee, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(ee) {
            this._contrast !== ee && (this._contrast = ee, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(ee) {
            this._whiteBalanceEnabled !== ee && (this._whiteBalanceEnabled = ee, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(ee) {
            ee = Number.isNaN(ee) ? Ue : Math.max(ee, Ue), this._temperature !== ee && (this._temperature = ee, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(ee) {
            ee = (0, Qe.Clamp)(ee, -150, Ke), this._tint !== ee && (this._tint = ee, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(ee, Me) {
              const Pe = Oe(ke(ee, Me), Se),
                Be = ue.multiply(Pe).multiply(Ze);
              return Fe.e.GetAsMatrix3x3(Be)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(ee) {
            this.vignetteCenterY = ee
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(ee) {
            this.vignetteCenterX = ee
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(ee) {
            this._vignetteBlendMode !== ee && (this._vignetteBlendMode = ee, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(ee) {
            this._vignetteEnabled !== ee && (this._vignetteEnabled = ee, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(ee) {
            this._ditheringEnabled !== ee && (this._ditheringEnabled = ee, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(ee) {
            this._ditheringIntensity !== ee && (this._ditheringIntensity = ee, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(ee) {
            this._skipFinalColorClamp !== ee && (this._skipFinalColorClamp = ee, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(ee) {
            this._applyByPostProcess !== ee && (this._applyByPostProcess = ee, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(ee) {
            this._isEnabled !== ee && (this._isEnabled = ee, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(Me) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return Me.WHITEBALANCE = !1, Me.VIGNETTE = !1, Me.TONEMAPPING = 0, Me.CONTRAST = !1, Me.EXPOSURE = !1, Me.COLORCURVES = !1, Me.COLORGRADING = !1, Me.COLORGRADING3D = !1, Me.DITHER = !1, Me.IMAGEPROCESSING = !1, Me.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(Me.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (Me.WHITEBALANCE = this._whiteBalanceEnabled, Me.VIGNETTE = this.vignetteEnabled, Me.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === ee._VIGNETTEMODE_MULTIPLY, Me.VIGNETTEBLENDMODEOPAQUE = !Me.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case ee.TONEMAPPING_KHR_PBR_NEUTRAL:
                Me.TONEMAPPING = 3;
                break;
              case ee.TONEMAPPING_ACES:
                Me.TONEMAPPING = 2;
                break;
              default:
                Me.TONEMAPPING = 1
            } else Me.TONEMAPPING = 0;
            Me.CONTRAST = 1 !== this.contrast, Me.EXPOSURE = 1 !== this.exposure, Me.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, Me.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, Me.COLORGRADING ? Me.COLORGRADING3D = this.colorGradingTexture.is3D : Me.COLORGRADING3D = !1, Me.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, Me.SAMPLER3DBGRMAP = this.colorGradingBGR, Me.DITHER = this._ditheringEnabled, Me.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, Me.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, Me.IMAGEPROCESSING = Me.WHITEBALANCE || Me.VIGNETTE || !!Me.TONEMAPPING || Me.CONTRAST || Me.EXPOSURE || Me.COLORCURVES || Me.COLORGRADING || Me.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(ee, Me) {
            if (this._whiteBalanceEnabled && ee.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && be(this.colorCurves, ee), this._vignetteEnabled || this._ditheringEnabled) {
              const Pe = 1 / (this.outputTextureWidth || ee.xd().getRenderWidth()),
                Be = 1 / (this.outputTextureHeight || ee.xd().getRenderHeight());
              if (ee.setFloat2("vInverseScreenSize", Pe, Be), this._ditheringEnabled && ee.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const fe = null != Me ? Me : Be / Pe;
                let Ee = Math.tan(.5 * this.vignetteCameraFov),
                  Ne = Ee * fe;
                const Qe = Math.sqrt(Ne * Ee);
                Ne = (0, ve.l)(Ne, Qe, this.vignetteStretch), Ee = (0, ve.l)(Ee, Qe, this.vignetteStretch), ee.setFloat4("vignetteSettings1", Ne, Ee, -Ne * this.vignetteCenterX, -Ee * this.vignetteCenterY);
                const Fe = -2 * this.vignetteWeight;
                ee.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, Fe)
              }
            }
            if (ee.setFloat("exposureLinear", this.exposure), ee.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              ee.setTexture("txColorTransform", this.colorGradingTexture);
              const Me = this.colorGradingTexture.getSize().height;
              ee.setFloat4("colorTransformSettings", (Me - 1) / Me, .5 / Me, Me, this.colorGradingTexture.level)
            }
          }
          clone() {
            return re.e.Clone((() => new ee), this)
          }
          serialize() {
            return re.e.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Me = [(0, fe.k)()], Pe = [(0, fe.L)()], ge = [(0, fe.A)("colorGradingTexture")], ie = [(0, fe.L)()], de = [(0, fe.L)()], me = [(0, fe.L)()], Re = [(0, fe.L)()], Ie = [(0, fe.L)()], Ae = [(0, fe.L)()], ae = [(0, fe.L)()], oe = [(0, fe.L)()], we = [(0, fe.L)()], Je = [(0, fe.L)()], Xe = [(0, fe.L)()], le = [(0, fe.L)()], Ge = [(0, fe.L)()], Ve = [(0, fe.L)()], ye = [(0, fe.m)()], Le = [(0, fe.L)()], Ce = [(0, fe.L)()], We = [(0, fe.L)()], Ye = [(0, fe.L)()], Te = [(0, fe.L)()], xe = [(0, fe.L)()], He = [(0, fe.L)()], qe = [(0, fe.L)()], ze = [(0, fe.L)()], pe = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: ee => "colorCurves" in ee,
              get: ee => ee.colorCurves,
              set: (ee, Me) => {
                ee.colorCurves = Me
              }
            },
            metadata: Ee
          }, ce, je), (0, Be.j)(null, null, Pe, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: ee => "_colorCurvesEnabled" in ee,
              get: ee => ee._colorCurvesEnabled,
              set: (ee, Me) => {
                ee._colorCurvesEnabled = Me
              }
            },
            metadata: Ee
          }, se, he), (0, Be.j)(null, null, ge, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_colorGradingTexture" in ee,
              get: ee => ee._colorGradingTexture,
              set: (ee, Me) => {
                ee._colorGradingTexture = Me
              }
            },
            metadata: Ee
          }, te, eM), (0, Be.j)(null, null, ie, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: ee => "_colorGradingEnabled" in ee,
              get: ee => ee._colorGradingEnabled,
              set: (ee, Me) => {
                ee._colorGradingEnabled = Me
              }
            },
            metadata: Ee
          }, MM, PM), (0, Be.j)(null, null, de, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: ee => "_colorGradingWithGreenDepth" in ee,
              get: ee => ee._colorGradingWithGreenDepth,
              set: (ee, Me) => {
                ee._colorGradingWithGreenDepth = Me
              }
            },
            metadata: Ee
          }, BM, fM), (0, Be.j)(null, null, me, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: ee => "_colorGradingBGR" in ee,
              get: ee => ee._colorGradingBGR,
              set: (ee, Me) => {
                ee._colorGradingBGR = Me
              }
            },
            metadata: Ee
          }, EM, NM), (0, Be.j)(null, null, Re, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: ee => "_exposure" in ee,
              get: ee => ee._exposure,
              set: (ee, Me) => {
                ee._exposure = Me
              }
            },
            metadata: Ee
          }, QM, FM), (0, Be.j)(null, null, Ie, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: ee => "_toneMappingEnabled" in ee,
              get: ee => ee._toneMappingEnabled,
              set: (ee, Me) => {
                ee._toneMappingEnabled = Me
              }
            },
            metadata: Ee
          }, gM, UM), (0, Be.j)(null, null, Ae, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: ee => "_toneMappingType" in ee,
              get: ee => ee._toneMappingType,
              set: (ee, Me) => {
                ee._toneMappingType = Me
              }
            },
            metadata: Ee
          }, KM, kM), (0, Be.j)(null, null, ae, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: ee => "_contrast" in ee,
              get: ee => ee._contrast,
              set: (ee, Me) => {
                ee._contrast = Me
              }
            },
            metadata: Ee
          }, iM, dM), (0, Be.j)(null, null, oe, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: ee => "_whiteBalanceEnabled" in ee,
              get: ee => ee._whiteBalanceEnabled,
              set: (ee, Me) => {
                ee._whiteBalanceEnabled = Me
              }
            },
            metadata: Ee
          }, mM, OM), (0, Be.j)(null, null, we, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: ee => "_temperature" in ee,
              get: ee => ee._temperature,
              set: (ee, Me) => {
                ee._temperature = Me
              }
            },
            metadata: Ee
          }, RM, uM), (0, Be.j)(null, null, Je, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: ee => "_tint" in ee,
              get: ee => ee._tint,
              set: (ee, Me) => {
                ee._tint = Me
              }
            },
            metadata: Ee
          }, ZM, SM), (0, Be.j)(null, null, Xe, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: ee => "vignetteStretch" in ee,
              get: ee => ee.vignetteStretch,
              set: (ee, Me) => {
                ee.vignetteStretch = Me
              }
            },
            metadata: Ee
          }, rM, IM), (0, Be.j)(null, null, le, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: ee => "vignetteCenterX" in ee,
              get: ee => ee.vignetteCenterX,
              set: (ee, Me) => {
                ee.vignetteCenterX = Me
              }
            },
            metadata: Ee
          }, DM, bM), (0, Be.j)(null, null, Ge, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: ee => "vignetteCenterY" in ee,
              get: ee => ee.vignetteCenterY,
              set: (ee, Me) => {
                ee.vignetteCenterY = Me
              }
            },
            metadata: Ee
          }, vM, nM), (0, Be.j)(null, null, Ve, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "vignetteWeight" in ee,
              get: ee => ee.vignetteWeight,
              set: (ee, Me) => {
                ee.vignetteWeight = Me
              }
            },
            metadata: Ee
          }, AM, aM), (0, Be.j)(null, null, ye, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "vignetteColor" in ee,
              get: ee => ee.vignetteColor,
              set: (ee, Me) => {
                ee.vignetteColor = Me
              }
            },
            metadata: Ee
          }, oM, wM), (0, Be.j)(null, null, Le, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: ee => "vignetteCameraFov" in ee,
              get: ee => ee.vignetteCameraFov,
              set: (ee, Me) => {
                ee.vignetteCameraFov = Me
              }
            },
            metadata: Ee
          }, JM, XM), (0, Be.j)(null, null, Ce, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "_vignetteBlendMode" in ee,
              get: ee => ee._vignetteBlendMode,
              set: (ee, Me) => {
                ee._vignetteBlendMode = Me
              }
            },
            metadata: Ee
          }, lM, GM), (0, Be.j)(null, null, We, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: ee => "_vignetteEnabled" in ee,
              get: ee => ee._vignetteEnabled,
              set: (ee, Me) => {
                ee._vignetteEnabled = Me
              }
            },
            metadata: Ee
          }, VM, yM), (0, Be.j)(null, null, Ye, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: ee => "_ditheringEnabled" in ee,
              get: ee => ee._ditheringEnabled,
              set: (ee, Me) => {
                ee._ditheringEnabled = Me
              }
            },
            metadata: Ee
          }, LM, CM), (0, Be.j)(null, null, Te, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: ee => "_ditheringIntensity" in ee,
              get: ee => ee._ditheringIntensity,
              set: (ee, Me) => {
                ee._ditheringIntensity = Me
              }
            },
            metadata: Ee
          }, WM, YM), (0, Be.j)(null, null, xe, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: ee => "_skipFinalColorClamp" in ee,
              get: ee => ee._skipFinalColorClamp,
              set: (ee, Me) => {
                ee._skipFinalColorClamp = Me
              }
            },
            metadata: Ee
          }, TM, xM), (0, Be.j)(null, null, He, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: ee => "_applyByPostProcess" in ee,
              get: ee => ee._applyByPostProcess,
              set: (ee, Me) => {
                ee._applyByPostProcess = Me
              }
            },
            metadata: Ee
          }, HM, qM), (0, Be.j)(null, null, qe, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: ee => "_isEnabled" in ee,
              get: ee => ee._isEnabled,
              set: (ee, Me) => {
                ee._isEnabled = Me
              }
            },
            metadata: Ee
          }, zM, pM), (0, Be.j)(null, null, ze, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: ee => "outputTextureWidth" in ee,
              get: ee => ee.outputTextureWidth,
              set: (ee, Me) => {
                ee.outputTextureWidth = Me
              }
            },
            metadata: Ee
          }, cM, jM), (0, Be.j)(null, null, pe, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "outputTextureHeight" in ee,
              get: ee => ee.outputTextureHeight,
              set: (ee, Me) => {
                ee.outputTextureHeight = Me
              }
            },
            metadata: Ee
          }, sM, hM), Ee && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ee
          })
        })(), ee.TONEMAPPING_STANDARD = 0, ee.TONEMAPPING_ACES = 1, ee.TONEMAPPING_KHR_PBR_NEUTRAL = 2, ee.PrepareUniforms = ne.f, ee.PrepareSamplers = ne.e, ee._VIGNETTEMODE_MULTIPLY = 0, ee._VIGNETTEMODE_OPAQUE = 1, ee
      })(),
      oe = !1;

    function we(ee) {
      const Me = re.e.Parse((() => new ae), ee, null, null);
      return void 0 !== ee.vignetteCentreX && (Me.vignetteCenterX = ee.vignetteCentreX), void 0 !== ee.vignetteCentreY && (Me.vignetteCenterY = ee.vignetteCentreY), Me
    }

    function Je() {
      oe || (oe = !0, ae.Parse = we, re.e._ImageProcessingConfigurationParser = we, (0, Ae.h)("BABYLON.ImageProcessingConfiguration", ae))
    }
  },
  43134: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(41287),
      fe = Pe(43104);
    class Ee {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 ? arguments[3] : void 0,
          fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ee = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = ee, this._noUBO = !ee.supportsUniformBuffers || fe, this._dynamic = Pe, this._name = Be ?? "no-name", this._data = Me || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === Ee && this._engine._features.trackUbosInFrame || !0 === Ee) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.pMe = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.pMe = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(ee) {
        let Me;
        if (Me = ee <= 2 ? ee : 4, this._uniformLocationPointer % Me !== 0) {
          const ee = this._uniformLocationPointer;
          this._uniformLocationPointer += Me - this._uniformLocationPointer % Me;
          const Pe = this._uniformLocationPointer - ee;
          for (let Me = 0; Me < Pe; Me++) this._data.push(0)
        }
      }
      addUniform(ee, Me) {
        let Pe, Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (Be > 0 && "number" === typeof Me && (this._uniformArraySizes[ee] = {
            strideSize: Me,
            arraySize: Be
          }), void 0 === this._uniformLocations[ee] && (this._uniformNames.push(ee), !this._noUBO)) {
          if (Be > 0) {
            if (Me instanceof Array) throw "addUniform should not be use with Array in UBO: " + ee;
            if (this._fillAlignment(4), 16 == Me) Me *= Be;
            else {
              Me = Me * Be + (4 - Me) * Be
            }
            Pe = [];
            for (let ee = 0; ee < Me; ee++) Pe.push(0)
          } else {
            if (Me instanceof Array) Pe = Me, Me = Pe.length;
            else {
              Pe = [];
              for (let ee = 0; ee < Me; ee++) Pe.push(0)
            }
            this._fillAlignment(Me)
          }
          this._uniformSizes[ee] = Me, this._uniformLocations[ee] = this._uniformLocationPointer, this._uniformLocationPointer += Me;
          for (let ee = 0; ee < Me; ee++) this._data.push(Pe[ee]);
          this._needSync = !0
        }
      }
      addMatrix(ee, Me) {
        this.addUniform(ee, Array.prototype.slice.call(Me.GEe()))
      }
      addFloat2(ee, Me, Pe) {
        const Be = [Me, Pe];
        this.addUniform(ee, Be)
      }
      addFloat3(ee, Me, Pe, Be) {
        const fe = [Me, Pe, Be];
        this.addUniform(ee, fe)
      }
      addColor3(ee, Me) {
        const Pe = [Me.r, Me.g, Me.b];
        this.addUniform(ee, Pe)
      }
      addColor4(ee, Me, Pe) {
        const Be = [Me.r, Me.g, Me.b, Pe];
        this.addUniform(ee, Be)
      }
      addVector3(ee, Me) {
        const Pe = [Me.x, Me.y, Me.z];
        this.addUniform(ee, Pe)
      }
      addMatrix3x3(ee) {
        this.addUniform(ee, 12)
      }
      addMatrix2x2(ee) {
        this.addUniform(ee, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const ee = [];
        let Me = 0;
        for (const Pe in this._uniformLocations)
          if (ee.push(Pe), 10 === ++Me) break;
        return ee.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const ee of this._ownerListsBySlot.values()) this._removeOwnerBacklink(ee);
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
      set name(ee) {
        this._name = ee
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(ee, Me) {
        for (let Pe = 0; Pe < ee.length; ++Pe)
          if (ee[Pe] !== Me[Pe]) return !1;
        return !0
      }
      _copyBuffer(ee, Me) {
        for (let Pe = 0; Pe < ee.length; ++Pe) Me[Pe] = ee[Pe]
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
      _updateOwnerKeyed(ee) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let Me = this._slotByOwner.get(ee);
        if (void 0 === Me && (Me = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(ee, Me), this._ownerCount++, ee._uniformBuffersWithOwnedSlot || (ee._uniformBuffersWithOwnedSlot = []), ee._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(Me, ee._uniformBuffersWithOwnedSlot)), this._slotGeneration[Me] === this._dataGeneration) return this._bufferIndex = Me, this._buffer = this._buffers[Me][0], this.bindUniformBuffer(), this._slotFrameId[Me] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const Pe = this._buffers[Me][1];
        this._slotFrameId[Me] === this._currentFrameId && Pe && !this._buffersEqual(this._bufferData, Pe) && (Me = this._takeFreeSlot(!1)), this._bufferIndex = Me, this._buffer = this._buffers[Me][0], this.bindUniformBuffer();
        const Be = this._buffers[Me][1];
        Be && this._buffersEqual(this._bufferData, Be) || (Be && this._copyBuffer(this._bufferData, Be), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[Me] = this._currentFrameId, this._slotGeneration[Me] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(ee) {
        for (let Pe = 0; Pe < this._freeSlots.length; ++Pe) {
          const Me = this._freeSlots[Pe];
          if (this._slotFrameId[Me] !== this._currentFrameId) return ee && (this._freeSlots[Pe] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), Me
        }
        this._rebuild();
        const Me = this._buffers.length - 1;
        return ee || this._freeSlots.push(Me), Me
      }
      _releaseOwnerSlot(ee) {
        const Me = this._slotByOwner?.get(ee);
        if (void 0 === Me) return;
        this._slotByOwner.delete(ee);
        const Pe = this._ownerListsBySlot.get(Me);
        Pe && (this._removeOwnerBacklink(Pe), this._ownerListsBySlot.delete(Me)), this._ownerCount--, this._freeSlots.push(Me)
      }
      _removeOwnerBacklink(ee) {
        const Me = ee.indexOf(this); - 1 !== Me && (ee[Me] = ee[ee.length - 1], ee.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(ee, Me, Pe) {
        this._checkNewFrame();
        let fe = this._uniformLocations[ee];
        if (void 0 === fe) {
          if (this._buffer) return void Be.d.Error("Cannot add an uniform after UBO has been created. uniformName=" + ee);
          this.addUniform(ee, Pe), fe = this._uniformLocations[ee]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let ee = 0; ee < Pe; ee++) this._bufferData[fe + ee] = Me[ee];
          this._dataGeneration++
        } else {
          let ee = !1;
          for (let Be = 0; Be < Pe; Be++)(16 === Pe && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[fe + Be] !== Math.fround(Me[Be])) && (ee = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[fe + Be] = Me[Be]);
          this._needSync = this._needSync || ee, ee && this._dataGeneration++
        }
      }
      updateUniformArray(ee, Me, Pe) {
        this._checkNewFrame();
        const Ee = this._uniformLocations[ee];
        if (void 0 === Ee) return void Be.d.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const Ne = this._uniformArraySizes[ee];
        if (this._dynamic) {
          for (let ee = 0; ee < Pe; ee++) this._bufferData[Ee + ee] = Me[ee];
          this._dataGeneration++
        } else {
          let ee = !1,
            Be = 0,
            Qe = 0;
          for (let Fe = 0; Fe < Pe; Fe++)
            if (this._bufferData[Ee + 4 * Qe + Be] !== fe.f.FloatRound(Me[Fe]) && (ee = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Ee + 4 * Qe + Be] = Me[Fe]), Be++, Be === Ne.strideSize) {
              for (; Be < 4; Be++) this._bufferData[Ee + 4 * Qe + Be] = 0;
              Be = 0, Qe++
            } this._needSync = this._needSync || ee, ee && this._dataGeneration++
        }
      }
      _cacheMatrix(ee, Me) {
        this._checkNewFrame();
        const Pe = this._valueCache[ee],
          Be = Me.updateFlag;
        return (void 0 === Pe || Pe !== Be) && (this._valueCache[ee] = Be, !0)
      }
      _updateMatrix3x3ForUniform(ee, Me) {
        for (let Pe = 0; Pe < 3; Pe++) Ee._TempBuffer[4 * Pe] = Me[3 * Pe], Ee._TempBuffer[4 * Pe + 1] = Me[3 * Pe + 1], Ee._TempBuffer[4 * Pe + 2] = Me[3 * Pe + 2], Ee._TempBuffer[4 * Pe + 3] = 0;
        this.updateUniform(ee, Ee._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(ee, Me) {
        this._currentEffect.setMatrix3x3(ee, Me)
      }
      _updateMatrix2x2ForEffect(ee, Me) {
        this._currentEffect.setMatrix2x2(ee, Me)
      }
      _updateMatrix2x2ForUniform(ee, Me) {
        for (let Pe = 0; Pe < 2; Pe++) Ee._TempBuffer[4 * Pe] = Me[2 * Pe], Ee._TempBuffer[4 * Pe + 1] = Me[2 * Pe + 1], Ee._TempBuffer[4 * Pe + 2] = 0, Ee._TempBuffer[4 * Pe + 3] = 0;
        this.updateUniform(ee, Ee._TempBuffer, 8)
      }
      _updateFloatForEffect(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(ee + Pe, Me)
      }
      _updateFloatForUniform(ee, Me) {
        Ee._TempBuffer[0] = Me, this.updateUniform(ee, Ee._TempBuffer, 1)
      }
      _updateFloat2ForEffect(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(ee + Be, Me, Pe)
      }
      _updateFloat2ForUniform(ee, Me, Pe) {
        Ee._TempBuffer[0] = Me, Ee._TempBuffer[1] = Pe, this.updateUniform(ee, Ee._TempBuffer, 2)
      }
      _updateFloat3ForEffect(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(ee + fe, Me, Pe, Be)
      }
      _updateFloat3ForUniform(ee, Me, Pe, Be) {
        Ee._TempBuffer[0] = Me, Ee._TempBuffer[1] = Pe, Ee._TempBuffer[2] = Be, this.updateUniform(ee, Ee._TempBuffer, 3)
      }
      _updateFloat4ForEffect(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(ee + Ee, Me, Pe, Be, fe)
      }
      _updateFloat4ForUniform(ee, Me, Pe, Be, fe) {
        Ee._TempBuffer[0] = Me, Ee._TempBuffer[1] = Pe, Ee._TempBuffer[2] = Be, Ee._TempBuffer[3] = fe, this.updateUniform(ee, Ee._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[ee]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(ee + Pe, Me);
            break;
          case 3:
            this._currentEffect.setFloatArray3(ee + Pe, Me);
            break;
          case 4:
            this._currentEffect.setFloatArray4(ee + Pe, Me);
            break;
          default:
            this._currentEffect.setFloatArray(ee + Pe, Me)
        }
      }
      _updateFloatArrayForUniform(ee, Me) {
        this.updateUniformArray(ee, Me, Me.length)
      }
      _updateArrayForEffect(ee, Me) {
        this._currentEffect.setArray(ee, Me)
      }
      _updateArrayForUniform(ee, Me) {
        this.updateUniformArray(ee, Me, Me.length)
      }
      _updateIntArrayForEffect(ee, Me) {
        this._currentEffect.setIntArray(ee, Me)
      }
      _updateIntArrayForUniform(ee, Me) {
        Ee._TempBufferInt32View.set(Me), this.updateUniformArray(ee, Ee._TempBuffer, Me.length)
      }
      _updateUIntArrayForEffect(ee, Me) {
        this._currentEffect.setUIntArray(ee, Me)
      }
      _updateUIntArrayForUniform(ee, Me) {
        Ee._TempBufferUInt32View.set(Me), this.updateUniformArray(ee, Ee._TempBuffer, Me.length)
      }
      _updateMatrixForEffect(ee, Me) {
        this._currentEffect.setMatrix(ee, Me)
      }
      _updateMatrixForUniform(ee, Me) {
        this._cacheMatrix(ee, Me) && this.updateUniform(ee, Me.GEe(), 16)
      }
      _updateMatricesForEffect(ee, Me) {
        this._currentEffect.setMatrices(ee, Me)
      }
      _updateMatricesForUniform(ee, Me) {
        this.updateUniform(ee, Me, Me.length)
      }
      _updateVector3ForEffect(ee, Me) {
        this._currentEffect.setVector3(ee, Me)
      }
      _updateVector3ForUniform(ee, Me) {
        Ee._TempBuffer[0] = Me.x, Ee._TempBuffer[1] = Me.y, Ee._TempBuffer[2] = Me.z, this.updateUniform(ee, Ee._TempBuffer, 3)
      }
      _updateVector4ForEffect(ee, Me) {
        this._currentEffect.setVector4(ee, Me)
      }
      _updateVector4ForUniform(ee, Me) {
        Ee._TempBuffer[0] = Me.x, Ee._TempBuffer[1] = Me.y, Ee._TempBuffer[2] = Me.z, Ee._TempBuffer[3] = Me.w, this.updateUniform(ee, Ee._TempBuffer, 4)
      }
      _updateColor3ForEffect(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(ee + Pe, Me)
      }
      _updateColor3ForUniform(ee, Me) {
        Ee._TempBuffer[0] = Me.r, Ee._TempBuffer[1] = Me.g, Ee._TempBuffer[2] = Me.b, this.updateUniform(ee, Ee._TempBuffer, 3)
      }
      _updateColor4ForEffect(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(ee + Be, Me, Pe)
      }
      _updateDirectColor4ForEffect(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(ee + Pe, Me)
      }
      _updateColor4ForUniform(ee, Me, Pe) {
        Ee._TempBuffer[0] = Me.r, Ee._TempBuffer[1] = Me.g, Ee._TempBuffer[2] = Me.b, Ee._TempBuffer[3] = Pe, this.updateUniform(ee, Ee._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(ee, Me) {
        Ee._TempBuffer[0] = Me.r, Ee._TempBuffer[1] = Me.g, Ee._TempBuffer[2] = Me.b, Ee._TempBuffer[3] = Me.a, this.updateUniform(ee, Ee._TempBuffer, 4)
      }
      _updateIntForEffect(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(ee + Pe, Me)
      }
      _updateIntForUniform(ee, Me) {
        Ee._TempBufferInt32View[0] = Me, this.updateUniform(ee, Ee._TempBuffer, 1)
      }
      _updateInt2ForEffect(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(ee + Be, Me, Pe)
      }
      _updateInt2ForUniform(ee, Me, Pe) {
        Ee._TempBufferInt32View[0] = Me, Ee._TempBufferInt32View[1] = Pe, this.updateUniform(ee, Ee._TempBuffer, 2)
      }
      _updateInt3ForEffect(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(ee + fe, Me, Pe, Be)
      }
      _updateInt3ForUniform(ee, Me, Pe, Be) {
        Ee._TempBufferInt32View[0] = Me, Ee._TempBufferInt32View[1] = Pe, Ee._TempBufferInt32View[2] = Be, this.updateUniform(ee, Ee._TempBuffer, 3)
      }
      _updateInt4ForEffect(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(ee + Ee, Me, Pe, Be, fe)
      }
      _updateInt4ForUniform(ee, Me, Pe, Be, fe) {
        Ee._TempBufferInt32View[0] = Me, Ee._TempBufferInt32View[1] = Pe, Ee._TempBufferInt32View[2] = Be, Ee._TempBufferInt32View[3] = fe, this.updateUniform(ee, Ee._TempBuffer, 4)
      }
      _updateUIntForEffect(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(ee + Pe, Me)
      }
      _updateUIntForUniform(ee, Me) {
        Ee._TempBufferUInt32View[0] = Me, this.updateUniform(ee, Ee._TempBuffer, 1)
      }
      _updateUInt2ForEffect(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(ee + Be, Me, Pe)
      }
      _updateUInt2ForUniform(ee, Me, Pe) {
        Ee._TempBufferUInt32View[0] = Me, Ee._TempBufferUInt32View[1] = Pe, this.updateUniform(ee, Ee._TempBuffer, 2)
      }
      _updateUInt3ForEffect(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(ee + fe, Me, Pe, Be)
      }
      _updateUInt3ForUniform(ee, Me, Pe, Be) {
        Ee._TempBufferUInt32View[0] = Me, Ee._TempBufferUInt32View[1] = Pe, Ee._TempBufferUInt32View[2] = Be, this.updateUniform(ee, Ee._TempBuffer, 3)
      }
      _updateUInt4ForEffect(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(ee + Ee, Me, Pe, Be, fe)
      }
      _updateUInt4ForUniform(ee, Me, Pe, Be, fe) {
        Ee._TempBufferUInt32View[0] = Me, Ee._TempBufferUInt32View[1] = Pe, Ee._TempBufferUInt32View[2] = Be, Ee._TempBufferUInt32View[3] = fe, this.updateUniform(ee, Ee._TempBuffer, 4)
      }
      setTexture(ee, Me) {
        this._currentEffect.setTexture(ee, Me)
      }
      setTextureArray(ee, Me) {
        this._currentEffect.setTextureArray(ee, Me)
      }
      bindTexture(ee, Me) {
        this._currentEffect._bindTexture(ee, Me)
      }
      updateUniformDirectly(ee, Me) {
        this.updateUniform(ee, Me, Me.length), this.update()
      }
      bindToEffect(ee, Me) {
        this._currentEffect = ee, this._currentEffectName = Me
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(ee) {
        if (!this._buffers) return this._buffer === ee;
        for (let Me = 0; Me < this._buffers.length; ++Me) {
          if (this._buffers[Me][0] === ee) return this._bufferIndex = Me, this._buffer = ee, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[Me][1] && (this._bufferData.set(this._buffers[Me][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(ee) {
        return void 0 !== this._uniformLocations[ee]
      }
      dispose() {
        if (this._noUBO) return;
        const ee = this._engine._uniformBuffers,
          Me = ee.indexOf(this);
        if (-1 !== Me && (ee[Me] = ee[ee.length - 1], ee.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let ee = 0; ee < this._buffers.length; ++ee) {
            const Me = this._buffers[ee][0];
            this._engine._releaseBuffer(Me)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    Ee._MAX_UNIFORM_SIZE = 256, Ee._TempBuffer = new Float32Array(Ee._MAX_UNIFORM_SIZE), Ee._TempBufferInt32View = new Int32Array(Ee._TempBuffer.buffer), Ee._TempBufferUInt32View = new Uint32Array(Ee._TempBuffer.buffer)
  },
  42937: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe
    });
    var Be = Pe(42941);
    class fe extends Be.e {
      constructor(ee) {
        super(), this._buffer = ee
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  43023: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Fe,
      c: () => ge
    });
    const Be = "__bjs_serializable__",
      fe = new WeakMap;

    function Ee(ee, Me) {
      return Object.prototype.hasOwnProperty.call(ee, Me)
    }
    const Ne = function() {
      let ee = Symbol.metadata;
      return ee || (ee = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: ee
      })), ee
    }();

    function Qe(ee) {
      return "function" === typeof ee ? ee : ee?.constructor
    }

    function Fe(ee) {
      if (!ee) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(Ne)}) polyfill must run before decorated classes are evaluated.`);
      return Ee(ee, Be) || (ee[Be] = {}), ee[Be]
    }

    function ge(ee) {
      const Me = Qe(ee),
        Pe = Me ? Me[Ne] : void 0;
      if (!Pe) return {};
      const Fe = fe.get(Pe);
      if (Fe) return Fe;
      const ge = {},
        Ue = [];
      let Ke = Pe;
      for (; Ke;) Ue.push(Ke), Ke = Object.getPrototypeOf(Ke);
      for (const fe of Ue)
        if (Ee(fe, Be)) {
          const ee = fe[Be];
          for (const Me in ee) ge[Me] = ee[Me]
        } return fe.set(Pe, ge), ge
    }
  },
  43017: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => Qe,
      D: () => Ue,
      H: () => Ke,
      L: () => Ne,
      e: () => Ze,
      g: () => Ee,
      j: () => ue,
      k: () => ie,
      l: () => Fe,
      m: () => de,
      o: () => ge,
      q: () => Oe,
      s: () => ke,
      w: () => me
    });
    var Be = Pe(43023);

    function fe(ee, Me) {
      return (Pe, fe) => {
        if (!fe.metadata) return;
        const Ee = String(fe.name),
          Ne = (0, Be.b)(fe.metadata);
        Ne[Ee] || (Ne[Ee] = {
          type: ee,
          sourceName: Me
        })
      }
    }

    function Ee(ee) {
      return function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (Pe, Be) => {
          const fe = Me || "_" + String(Be.name);
          return {
            init(ee) {
              return void 0 === ee && fe in this || (this[fe] = ee), ee
            },
            get() {
              return this[fe]
            },
            set(Me) {
              "function" === typeof this[fe]?.equals && this[fe].equals(Me) || this[fe] !== Me && (this[fe] = Me, this[ee]())
            }
          }
        }
      }(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Ne(ee) {
      return fe(0, ee)
    }

    function Qe(ee) {
      return fe(1, ee)
    }

    function Fe(ee) {
      return fe(2, ee)
    }

    function ge(ee) {
      return fe(3, ee)
    }

    function Ue(ee) {
      return fe(4, ee)
    }

    function Ke(ee) {
      return fe(5, ee)
    }

    function ke(ee) {
      return fe(6, ee)
    }

    function ie(ee) {
      return fe(7, ee)
    }

    function de(ee) {
      return fe(8, ee)
    }

    function me(ee) {
      return fe(10, ee)
    }

    function Oe(ee) {
      return fe(12, ee)
    }

    function Re(ee, Me, Pe) {
      const Be = String(Me.name);
      let fe = null;
      const Ee = function() {
        if (null === fe) {
          fe = ee, "undefined" !== typeof _native && _native[Be] && (fe = Pe(_native[Be], ee));
          const Ne = this && (Me.static ? this : Object.getPrototypeOf(this));
          Ne?.[Be] === Ee && (Ne[Be] = fe)
        }
        for (var Ne = arguments.length, Qe = new Array(Ne), Fe = 0; Fe < Ne; Fe++) Qe[Fe] = arguments[Fe];
        return fe.apply(this, Qe)
      };
      return Ee
    }

    function ue(ee, Me) {
      return Re(ee, Me, (ee => ee))
    }

    function Ze(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (Pe, Be) => {
        const fe = Me || "_" + String(Be.name);
        return {
          get() {
            return this[fe]?.value
          },
          set(Me) {
            "function" === typeof this[fe]?.value?.equals && this[fe].value.equals(Me) || this[fe].value !== Me && (this[fe].value = Me, this[ee]())
          }
        }
      }
    }
    ue.filter = function(ee) {
      return (Me, Pe) => Re(Me, Pe, ((Me, Pe) => function() {
        for (var Be = arguments.length, fe = new Array(Be), Ee = 0; Ee < Be; Ee++) fe[Ee] = arguments[Ee];
        return ee(...fe) ? Me(...fe) : Pe.apply(this, fe)
      }))
    }
  },
  43032: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge
    });
    var Be = Pe(42895),
      fe = Pe(43034),
      Ee = Pe(39674),
      Ne = Pe(39549),
      Qe = Pe(43023);
    const Fe = function(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ee = ee();
      fe.c && fe.c.HasTags(Me) && fe.c.AddTagsTo(Ee, fe.c.GetTags(Me, !0));
      const Ne = (0, Qe.c)(Ee),
        Fe = {};
      for (const fe in Ne) {
        const ee = Ne[fe],
          Qe = Me[fe],
          Ue = ee.type;
        if (void 0 !== Qe && null !== Qe && ("uniqueId" !== fe || ge.AllowLoadingUniqueId)) switch (Ue) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof Qe.slice ? Ee[fe] = Qe.slice() : Ee[fe] = Qe;
            break;
          case 1:
            Be.cloneTexturesOnlyOnce && Fe[Qe.uniqueId] ? Ee[fe] = Fe[Qe.uniqueId] : (Ee[fe] = Pe || Qe.isRenderTarget ? Qe : Qe.clone(), Fe[Qe.uniqueId] = Ee[fe]);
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
            Ee[fe] = Pe ? Qe : Qe.clone()
        }
      }
      return Ee
    };
    class ge {
      static AppendSerializedAnimations(ee, Me) {
        if (ee.animations) {
          Me.animations = [];
          for (let Pe = 0; Pe < ee.animations.length; Pe++) {
            const Be = ee.animations[Pe];
            Me.animations.push(Be.serialize())
          }
        }
      }
      static Serialize(ee, Me) {
        Me || (Me = {}), fe.c && (Me.tags = fe.c.GetTags(ee));
        const Pe = (0, Qe.c)(ee);
        for (const Be in Pe) {
          const fe = Pe[Be],
            Ee = fe.sourceName || Be,
            Ne = fe.type,
            Qe = ee[Be];
          if (void 0 !== Qe && null !== Qe && ("uniqueId" !== Be || ge.AllowLoadingUniqueId)) switch (Ne) {
            case 0:
              Array.isArray(Qe) ? Me[Ee] = Qe.slice() : Me[Ee] = Qe;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              Me[Ee] = Qe.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              Me[Ee] = Qe.GEe();
              break;
            case 6:
            case 11:
              Me[Ee] = Qe.id
          }
        }
        return Me
      }
      static ParseProperties(ee, Me, Pe, Be) {
        Be || (Be = "");
        const fe = (0, Qe.c)(Me);
        for (const Qe in fe) {
          const Fe = fe[Qe],
            Ue = ee[Fe.sourceName || Qe],
            Ke = Fe.type;
          if (void 0 !== Ue && null !== Ue && ("uniqueId" !== Qe || ge.AllowLoadingUniqueId)) {
            const ee = Me;
            switch (Ke) {
              case 0:
                ee[Qe] = Ue;
                break;
              case 1:
                Pe && (ee[Qe] = ge._TextureParser(Ue, Pe, Be));
                break;
              case 2:
                ee[Qe] = Ee.b.FromArray(Ue);
                break;
              case 3:
                ee[Qe] = ge._FresnelParametersParser(Ue);
                break;
              case 4:
                ee[Qe] = Ne.s.FromArray(Ue);
                break;
              case 5:
                ee[Qe] = Ne.v.FromArray(Ue);
                break;
              case 6:
                Pe && (ee[Qe] = Pe.getLastMeshById(Ue));
                break;
              case 7:
                ee[Qe] = ge._ColorCurvesParser(Ue);
                break;
              case 8:
                ee[Qe] = Ee.c.FromArray(Ue);
                break;
              case 9:
                ee[Qe] = ge._ImageProcessingConfigurationParser(Ue);
                break;
              case 10:
                ee[Qe] = Ne.g.FromArray(Ue);
                break;
              case 11:
                Pe && (ee[Qe] = Pe.getCameraById(Ue));
                break;
              case 12:
                ee[Qe] = Ne.e.FromArray(Ue);
                break;
              case 13:
                ee[Qe] = Ne.x.FromArray(Ue)
            }
          }
        }
      }
      static Parse(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Ee = ee();
        return fe.c && fe.c.AddTagsTo(Ee, Me.tags), ge.ParseProperties(Me, Ee, Pe, Be), Ee
      }
      static Clone(ee, Me) {
        return Fe(ee, Me, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(ee, Me) {
        return Fe(ee, Me, !0)
      }
    }
    ge.AllowLoadingUniqueId = !1, ge._ImageProcessingConfigurationParser = ee => {
      throw (0, Be.j)("ImageProcessingConfiguration")
    }, ge._FresnelParametersParser = ee => {
      throw (0, Be.j)("FresnelParameters")
    }, ge._ColorCurvesParser = ee => {
      throw (0, Be.j)("ColorCurves")
    }, ge._TextureParser = (ee, Me, Pe) => {
      throw (0, Be.j)("Texture")
    }
  },
  42955: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe
    });
    var Be = Pe(42920);
    class fe {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = fe.Enabled, this._lastSecValueCount++
      }
      addCount(ee, Me) {
        fe.Enabled && (this._current += ee, this._hasCurrentValue = !0, Me && this._fetchResult())
      }
      beginMonitoring() {
        fe.Enabled && (this._startMonitoringTime = Be.d.Now)
      }
      endMonitoring() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!fe.Enabled) return;
        ee && this.fetchNewFrame();
        const Me = Be.d.Now;
        this._current = Me - this._startMonitoringTime, this._hasCurrentValue = !0, ee && this._fetchResult()
      }
      RK() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const ee = Be.d.Now;
        ee - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = ee, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    fe.Enabled = !0
  },
  43112: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      g: () => Be
    });
    class Be {
      constructor(ee) {
        this.length = 0, this.data = new Array(ee), this._id = Be._GlobalId++
      }
      push(ee) {
        this.data[this.length++] = ee, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(ee) {
        for (let Me = 0; Me < this.length; Me++) ee(this.data[Me])
      }
      sort(ee) {
        this.data.sort(ee)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(ee) {
        if (0 !== ee.length) {
          this.length + ee.length > this.data.length && (this.data.length = 2 * (this.length + ee.length));
          for (let Me = 0; Me < ee.length; Me++) this.data[this.length++] = (ee.data || ee)[Me]
        }
      }
      indexOf(ee) {
        const Me = this.data.indexOf(ee);
        return Me >= this.length ? -1 : Me
      }
      contains(ee) {
        return -1 !== this.indexOf(ee)
      }
    }
    Be._GlobalId = 0;
    class fe extends Be {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(ee) {
        super.push(ee), ee.__smartArrayFlags || (ee.__smartArrayFlags = {}), ee.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(ee) {
        return (!ee.__smartArrayFlags || ee.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(ee), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(ee) {
        if (0 !== ee.length) {
          this.length + ee.length > this.data.length && (this.data.length = 2 * (this.length + ee.length));
          for (let Me = 0; Me < ee.length; Me++) {
            const Pe = (ee.data || ee)[Me];
            this.pushNoDuplicate(Pe)
          }
        }
      }
    }
  },
  43034: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe
    });
    class Be {
      static Eval(ee, Me) {
        return "true" === (ee = ee.match(/\([^()]*\)/g) ? ee.replace(/\([^()]*\)/g, (ee => (ee = ee.slice(1, ee.length - 1), Be._HandleParenthesisContent(ee, Me)))) : Be._HandleParenthesisContent(ee, Me)) || "false" !== ee && Be.Eval(ee, Me)
      }
      static _HandleParenthesisContent(ee, Me) {
        let Pe;
        Me = Me || (ee => "true" === ee);
        const fe = ee.split("||");
        for (const Ee in fe)
          if (Object.prototype.hasOwnProperty.call(fe, Ee)) {
            let ee = Be._SimplifyNegation(fe[Ee].trim());
            const Ne = ee.split("&&");
            if (Ne.length > 1)
              for (let fe = 0; fe < Ne.length; ++fe) {
                const Ee = Be._SimplifyNegation(Ne[fe].trim());
                if (Pe = "true" !== Ee && "false" !== Ee ? "!" === Ee[0] ? !Me(Ee.substring(1)) : Me(Ee) : "true" === Ee, !Pe) {
                  ee = "false";
                  break
                }
              }
            if (Pe || "true" === ee) {
              Pe = !0;
              break
            }
            Pe = "true" !== ee && "false" !== ee ? "!" === ee[0] ? !Me(ee.substring(1)) : Me(ee) : "true" === ee
          } return Pe ? "true" : "false"
      }
      static _SimplifyNegation(ee) {
        return "!true" === (ee = (ee = ee.replace(/^[\s!]+/, (ee => (ee = ee.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? ee = "false" : "!false" === ee && (ee = "true"), ee
      }
    }
    class fe {
      static EnableFor(ee) {
        ee._tags = ee._tags || {}, ee.hasTags = () => fe.HasTags(ee), ee.addTags = Me => fe.AddTagsTo(ee, Me), ee.removeTags = Me => fe.RemoveTagsFrom(ee, Me), ee.matchesTagsQuery = Me => fe.MatchesQuery(ee, Me)
      }
      static DisableFor(ee) {
        delete ee._tags, delete ee.hasTags, delete ee.addTags, delete ee.removeTags, delete ee.matchesTagsQuery
      }
      static HasTags(ee) {
        if (!ee._tags) return !1;
        const Me = ee._tags;
        for (const Pe in Me)
          if (Object.prototype.hasOwnProperty.call(Me, Pe)) return !0;
        return !1
      }
      static GetTags(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ee._tags) return null;
        if (Me) {
          const Me = [];
          for (const Pe in ee._tags) Object.prototype.hasOwnProperty.call(ee._tags, Pe) && !0 === ee._tags[Pe] && Me.push(Pe);
          return Me.join(" ")
        }
        return ee._tags
      }
      static AddTagsTo(ee, Me) {
        if (!Me) return;
        if ("string" !== typeof Me) return;
        const Pe = Me.split(" ");
        for (const Be of Pe) fe._AddTagTo(ee, Be)
      }
      static _AddTagTo(ee, Me) {
        "" !== (Me = Me.trim()) && "true" !== Me && "false" !== Me && (Me.match(/[\s]/) || Me.match(/^([!]|([|]|[&]){2})/) || (fe.EnableFor(ee), ee._tags[Me] = !0))
      }
      static RemoveTagsFrom(ee, Me) {
        if (!fe.HasTags(ee)) return;
        const Pe = Me.split(" ");
        for (const Be in Pe) fe._RemoveTagFrom(ee, Pe[Be])
      }
      static _RemoveTagFrom(ee, Me) {
        delete ee._tags[Me]
      }
      static MatchesQuery(ee, Me) {
        return void 0 === Me || ("" === Me ? fe.HasTags(ee) : Be.Eval(Me, (Me => fe.HasTags(ee) && ee._tags[Me])))
      }
    }
  },
  43152: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(43146),
      fe = Pe(39579);
    class Ee {
      constructor(ee) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new fe.d, this._scene = ee
      }
      _prepareBuffers() {
        if (this._vertexBuffers[Be.k.PositionKind]) return;
        const ee = [];
        ee.push(1, 1), ee.push(-1, 1), ee.push(-1, -1), ee.push(1, -1), this._vertexBuffers[Be.k.PositionKind] = new Be.k(this._scene.xd(), ee, Be.k.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const ee = [];
        ee.push(0), ee.push(1), ee.push(2), ee.push(0), ee.push(2), ee.push(3), this._indexBuffer = this._scene.xd().createIndexBuffer(ee)
      }
      _getActivePostProcesses(ee) {
        const Me = this._activePostProcesses;
        Me.length = 0;
        for (let Pe = 0; Pe < ee.length; Pe++) {
          const Be = ee[Pe];
          Be && Me.push(Be)
        }
        return Me
      }
      _rebuild() {
        const ee = this._vertexBuffers[Be.k.PositionKind];
        ee && (ee._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Pe = this._scene.activeCamera;
        return !!Pe && (Me = Me || this._getActivePostProcesses(Pe._postProcesses), !(!Me || 0 === Me.length || !this._scene.postProcessesEnabled) && (Me[0].activate(Pe, ee, null !== Me && void 0 !== Me), !0))
      }
      directRender(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ee.length;
        const Qe = this._scene.xd();
        for (let Fe = 0; Fe < Ne; Fe++) {
          Fe < ee.length - 1 ? ee[Fe + 1].activate(this._scene.activeCamera || this._scene, Me?.texture) : (Me ? Qe.bindFramebuffer(Me, Be, void 0, void 0, Pe, fe) : Ee || Qe.restoreDefaultFramebuffer(), Qe._debugInsertMarker?.(`post process ${ee[Fe].name} output`));
          const Ne = ee[Fe],
            ge = Ne.apply();
          ge && (Ne.onBeforeRenderObservable.notifyObservers(ge), this._prepareBuffers(), Qe.bindBuffers(this._vertexBuffers, this._indexBuffer, ge), Qe.drawElementsType(0, 0, 6), Ne.onAfterRenderObservable.notifyObservers(ge))
        }
        Qe.setDepthBuffer(!0), Qe.setDepthWrite(!0)
      }
      _finalizeFrame(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ee = this._scene.activeCamera;
        if (!Ee) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (Be = Be || this._getActivePostProcesses(Ee._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const Ne = this._scene.xd();
        for (let Qe = 0, Fe = Be.length; Qe < Fe; Qe++) {
          const ge = Be[Qe];
          if (Qe < Fe - 1 ? ge._outputTexture = Be[Qe + 1].activate(Ee, Me?.texture) : (Me ? (Ne.bindFramebuffer(Me, Pe, void 0, void 0, fe), ge._outputTexture = Me) : (Ne.restoreDefaultFramebuffer(), ge._outputTexture = null), Ne._debugInsertMarker?.(`post process ${Be[Qe].name} output`)), ee) break;
          const Ue = ge.apply();
          Ue && (ge.onBeforeRenderObservable.notifyObservers(Ue), this._prepareBuffers(), Ne.bindBuffers(this._vertexBuffers, this._indexBuffer, Ue), Ne.drawElementsType(0, 0, 6), ge.onAfterRenderObservable.notifyObservers(Ue))
        }
        Ne.setDepthBuffer(!0), Ne.setDepthWrite(!0), Ne.setAlphaMode(0)
      }
      dispose() {
        const ee = this._vertexBuffers[Be.k.PositionKind];
        ee && (ee.dispose(), this._vertexBuffers[Be.k.PositionKind] = null), this._indexBuffer && (this._scene.xd()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  43172: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge
    });
    var Be = Pe(43112),
      fe = Pe(39549);
    const Ee = [],
      Ne = [];
    let Qe = !1;

    function Fe(ee, Me) {
      for (; ee.length < Me;) ee.push(void 0)
    }
    class ge {
      set opaqueSortCompareFn(ee) {
        this._opaqueSortCompareFn = ee || ge.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(ee) {
        this._alphaTestSortCompareFn = ee || ge.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(ee) {
        this._transparentSortCompareFn = ee || ge.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = ee, this._opaqueSubMeshes = new Be.g(256), this._transparentSubMeshes = new Be.g(256), this._alphaTestSubMeshes = new Be.g(256), this._depthOnlySubMeshes = new Be.g(256), this._particleSystems = new Be.g(256), this._spriteManagers = new Be.g(256), this._empty = !0, this._edgesRenderers = new Be.c(16), this.disableDepthPrePass = !1, this._scene = Me, this.opaqueSortCompareFn = Pe, this.alphaTestSortCompareFn = fe, this.transparentSortCompareFn = Ee
      }
      render(ee, Me, Pe, Be) {
        let fe = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ee = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ne = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Qe = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Fe = arguments.length > 8 ? arguments[8] : void 0;
        if (ee) return void ee(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const ge = this._scene.xd();
        fe && 0 !== this._depthOnlySubMeshes.length && (ge.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), ge.setColorWrite(!0)), Ee && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), Ne && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const Ue = ge.getStencilBuffer();
        if (ge.setStencilBuffer(!1), Me && this._renderSprites(), Pe && this._renderParticles(Be), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), Qe && (Fe || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (ge.setStencilBuffer(Ue), Fe) Fe(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const ee = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            ee.length && this._renderTransparent(ee)
          } else this._renderTransparent(this._transparentSubMeshes);
          ge.setAlphaMode(0)
        }
        if (ge.setStencilBuffer(!1), Ee && this._edgesRenderers.length) {
          for (let ee = 0; ee < this._edgesRenderers.length; ee++) this._edgesRenderers.data[ee].render();
          ge.setAlphaMode(0)
        }
        ge.setStencilBuffer(Ue)
      }
      _renderOpaqueSorted(ee) {
        ge._RenderSorted(ee, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(ee) {
        ge._RenderSorted(ee, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(ee) {
        ge._RenderSorted(ee, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(ee, Me, Pe, Be, Ee) {
        let Ue, Ke = 0;
        const ke = Pe ? Pe.globalPosition : ge._ZeroVector;
        if (Be && Me !== ge.PainterSortCompare)
          for (; Ke < ee.length; Ke++) Ue = ee.data[Ke], Ue._alphaIndex = Ue.getMesh().alphaIndex, Ue._distanceToCamera = fe.v.Distance(Ue.TY().GFe.centerWorld, ke);
        const ie = ee.length;
        let de = ee.data;
        const me = ie !== de.length && !Qe;
        if (me) {
          for (Qe = !0, Fe(Ne, ie), Ke = 0; Ke < ie; Ke++) Ne[Ke] = de[Ke];
          de = Ne
        } else ie !== de.length && (de = de.slice(0, ie));
        try {
          Me && ge._StableSort(de, ie, Me), ge._DrawSorted(de, ie, Be, Ee)
        } finally {
          me && (Ne.fill(void 0, 0, ie), Qe = !1)
        }
      }
      static _DrawSorted(ee, Me, Pe, Be) {
        let fe;
        const Ee = ee[0].getMesh().oW();
        for (let Ne = 0; Ne < Me; Ne++) {
          if (fe = ee[Ne], Ee._activeMeshesFrozenButKeepClipping && !fe.isInFrustum(Ee._frustumPlanes)) continue;
          let Me = !1;
          if (Pe) {
            const ee = fe.jd();
            if (ee && ee.needDepthPrePass && !Be) {
              Me = !0;
              const Pe = ee.oW().xd();
              Pe.setColorWrite(!1), Pe.setAlphaMode(0), fe.render(!1), Pe.setColorWrite(!0)
            }
          }
          const Qe = fe._renderingMesh;
          !Me && Qe._renderRunFollower(fe, Pe) || fe.render(Pe)
        }
      }
      static _StableSort(ee, Me, Pe) {
        for (let Be = 0; Be < Me; Be += 16) {
          const fe = Math.min(Be + 16, Me);
          for (let Me = Be + 1; Me < fe; Me++) {
            const fe = ee[Me];
            let Ee = Be,
              Ne = Me;
            for (; Ee < Ne;) {
              const Me = Ee + Ne >>> 1;
              Pe(fe, ee[Me]) < 0 ? Ne = Me : Ee = Me + 1
            }
            for (let Pe = Me; Pe > Ee; Pe--) ee[Pe] = ee[Pe - 1];
            ee[Ee] = fe
          }
        }
        if (!(Me <= 16)) {
          Fe(Ee, Me);
          try {
            let Be = ee,
              fe = Ee;
            for (let ee = 16; ee < Me; ee *= 2) {
              for (let Ne = 0; Ne < Me; Ne += 2 * ee) {
                const Ee = Math.min(Ne + ee, Me),
                  Qe = Math.min(Ne + 2 * ee, Me);
                let Fe = Ne,
                  ge = Ee,
                  Ue = Ne;
                if (Ee < Qe && Pe(Be[Ee], Be[Ee - 1]) < 0)
                  for (; Fe < Ee && ge < Qe;) fe[Ue++] = Pe(Be[ge], Be[Fe]) < 0 ? Be[ge++] : Be[Fe++];
                for (; Fe < Ee;) fe[Ue++] = Be[Fe++];
                for (; ge < Qe;) fe[Ue++] = Be[ge++]
              }
              const Ee = fe;
              fe = Be, Be = Ee
            }
            if (Be !== ee)
              for (let Pe = 0; Pe < Me; Pe++) ee[Pe] = Be[Pe]
          } finally {
            Ee.fill(void 0, 0, Me)
          }
        }
      }
      static defaultTransparentSortCompare(ee, Me) {
        return ee._alphaIndex > Me._alphaIndex ? 1 : ee._alphaIndex < Me._alphaIndex ? -1 : ge.backToFrontSortCompare(ee, Me)
      }
      static backToFrontSortCompare(ee, Me) {
        return ee._distanceToCamera < Me._distanceToCamera ? 1 : ee._distanceToCamera > Me._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(ee, Me) {
        return ee._distanceToCamera < Me._distanceToCamera ? -1 : ee._distanceToCamera > Me._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(ee, Me) {
        const Pe = ee.getMesh(),
          Be = Me.getMesh();
        return Pe.material && Be.material ? Pe.material.uniqueId - Be.material.uniqueId : Pe.uniqueId - Be.uniqueId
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
      dispatch(ee, Me, Pe) {
        void 0 === Me && (Me = ee.getMesh()), void 0 === Pe && (Pe = ee.jd()), null !== Pe && void 0 !== Pe && (Pe.needAlphaBlendingForMesh(Me) ? this._transparentSubMeshes.push(ee) : Pe.needAlphaTestingForMesh(Me) ? (Pe.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(ee), this._alphaTestSubMeshes.push(ee)) : (Pe.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(ee), this._opaqueSubMeshes.push(ee)), Me._renderingGroup = this, Me._edgesRenderer && Me.isEnabled() && Me.isVisible && Me._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(Me._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(ee) {
        this._spriteManagers.push(ee), this._empty = !1
      }
      dispatchParticles(ee) {
        this._particleSystems.push(ee), this._empty = !1
      }
      _renderParticles(ee) {
        if (0 === this._particleSystems.length) return;
        const Me = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let Pe = 0; Pe < this._particleSystems.length; Pe++) {
          const Be = this._particleSystems.data[Pe];
          if (0 === (Me && Me.layerMask & Be.layerMask)) continue;
          const fe = Be.emitter;
          fe.position && ee && -1 === ee.indexOf(fe) || this._scene._activeParticles.addCount(Be.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const ee = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let Me = 0; Me < this._spriteManagers.length; Me++) {
          const Pe = this._spriteManagers.data[Me];
          0 !== (ee && ee.layerMask & Pe.layerMask) && Pe.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    ge._ZeroVector = fe.v.Zero()
  },
  43163: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(43172);
    class fe {}
    class Ee {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ee) {
        this._disableDepthPrePass = ee;
        for (const Me of this._renderingGroups) Me.disableDepthPrePass = ee
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(ee) {
        ee !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = ee, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const ee of this._scene.meshes)
          if (ee.aJ)
            for (const Me of ee.aJ) Me._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const ee of this._scene.spriteManagers) ee._wasDispatched = !1;
        for (const ee of this._scene.GJ) ee._wasDispatched = !1
      }
      constructor(ee) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new fe, this._maintainStateBetweenFrames = !1, this._scene = ee;
        for (let Me = Ee.MIN_RENDERINGGROUPS; Me < Ee.MAX_RENDERINGGROUPS; Me++) this._autoClearDepthStencil[Me] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(ee) {
        const Me = ee || 0;
        return this._prepareRenderingGroup(Me), this._renderingGroups[Me]
      }
      _clearDepthStencilBuffer() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.xd().clear(null, !1, ee, Me), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(ee, Me, Pe, Be) {
        let fe = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ne = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Qe = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Fe = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          ge = arguments.length > 8 ? arguments[8] : void 0,
          Ue = arguments.length > 9 ? arguments[9] : void 0;
        const Ke = this._renderingGroupInfo;
        Ke.PO = this._scene, Ke.camera = this._scene.activeCamera, Ke.renderingManager = this;
        const ke = Ue ?? this._scene.spriteManagers;
        if (ke && Be)
          for (let Ee = 0; Ee < ke.length; Ee++) {
            const ee = ke[Ee];
            this.dispatchSprites(ee)
          }
        for (let ie = Ee.MIN_RENDERINGGROUPS; ie < Ee.MAX_RENDERINGGROUPS; ie++) {
          this._depthStencilBufferAlreadyCleaned = ie === Ee.MIN_RENDERINGGROUPS;
          const Ue = this._renderingGroups[ie];
          if (!Ue || Ue._empty) continue;
          const ke = 1 << ie;
          if (Ke.renderingGroupId = ie, this._scene.onBeforeRenderingGroupObservable.notifyObservers(Ke, ke), Ee.AUTOCLEAR) {
            const ee = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(ie) : this._autoClearDepthStencil[ie];
            ee && ee.autoClear && this._clearDepthStencilBuffer(ee.depth, ee.stencil)
          }
          for (let ee = 0, Me = this._scene._beforeRenderingGroupDrawStage; ee < Me.length; ee++) {
            Me[ee].action(ie)
          }
          Ue.render(ee, Be, Pe, Me, fe, Ne, Qe, Fe, ge);
          for (let ee = 0, Me = this._scene._afterRenderingGroupDrawStage; ee < Me.length; ee++) {
            Me[ee].action(ie)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(Ke, ke)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let ee = Ee.MIN_RENDERINGGROUPS; ee < Ee.MAX_RENDERINGGROUPS; ee++) {
            const Me = this._renderingGroups[ee];
            Me && Me.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let ee = Ee.MIN_RENDERINGGROUPS; ee < Ee.MAX_RENDERINGGROUPS; ee++) {
            const Me = this._renderingGroups[ee];
            Me && Me.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let ee = Ee.MIN_RENDERINGGROUPS; ee < Ee.MAX_RENDERINGGROUPS; ee++) {
          const Me = this._renderingGroups[ee];
          Me && Me.dispose()
        }
      }
      _prepareRenderingGroup(ee) {
        void 0 === this._renderingGroups[ee] && (this._renderingGroups[ee] = new Be.e(ee, this._scene, this._customOpaqueSortCompareFn[ee], this._customAlphaTestSortCompareFn[ee], this._customTransparentSortCompareFn[ee]), this._renderingGroups[ee].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(ee) {
        this.maintainStateBetweenFrames && ee._wasDispatched || (ee._wasDispatched = !0, this.getRenderingGroup(ee.renderingGroupId).dispatchSprites(ee))
      }
      dispatchParticles(ee) {
        this.maintainStateBetweenFrames && ee._wasDispatched || (ee._wasDispatched = !0, this.getRenderingGroup(ee.renderingGroupId).dispatchParticles(ee))
      }
      dispatch(ee, Me, Pe) {
        void 0 === Me && (Me = ee.getMesh()), this.maintainStateBetweenFrames && ee._wasDispatched || (ee._wasDispatched = !0, this.getRenderingGroup(Me.renderingGroupId).dispatch(ee, Me, Pe))
      }
      setRenderingOrder(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[ee] = Me, this._customAlphaTestSortCompareFn[ee] = Pe, this._customTransparentSortCompareFn[ee] = Be, this._renderingGroups[ee]) {
          const Me = this._renderingGroups[ee];
          Me.opaqueSortCompareFn = this._customOpaqueSortCompareFn[ee], Me.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[ee], Me.transparentSortCompareFn = this._customTransparentSortCompareFn[ee]
        }
      }
      setRenderingAutoClearDepthStencil(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[ee] = {
          autoClear: Me,
          depth: Pe,
          stencil: Be
        }
      }
      getAutoClearDepthStencilSetup(ee) {
        return this._autoClearDepthStencil[ee]
      }
    }
    Ee.MAX_RENDERINGGROUPS = 4, Ee.MIN_RENDERINGGROUPS = 0, Ee.AUTOCLEAR = !0
  },
  42929: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    class Be {
      constructor(ee) {
        this._supportBlendParametersPerTarget = ee, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(ee) {
        this.setAlphaBlend(ee)
      }
      setAlphaBlend(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[Me] !== ee && (ee ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[Me] = ee, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(ee, Me, Pe, Be) {
        this._blendConstants[0] === ee && this._blendConstants[1] === Me && this._blendConstants[2] === Pe && this._blendConstants[3] === Be || (this._blendConstants[0] = ee, this._blendConstants[1] = Me, this._blendConstants[2] = Pe, this._blendConstants[3] = Be, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(ee, Me, Pe, Be) {
        const fe = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[fe + 0] === ee && this._blendFunctionParameters[fe + 1] === Me && this._blendFunctionParameters[fe + 2] === Pe && this._blendFunctionParameters[fe + 3] === Be || (this._blendFunctionParameters[fe + 0] = ee, this._blendFunctionParameters[fe + 1] = Me, this._blendFunctionParameters[fe + 2] = Pe, this._blendFunctionParameters[fe + 3] = Be, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(ee, Me) {
        const Pe = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[Pe + 0] === ee && this._blendEquationParameters[Pe + 1] === Me || (this._blendEquationParameters[Pe + 0] = ee, this._blendEquationParameters[Pe + 1] = Me, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== Me && (this._numTargets = Me, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== Pe && (this._blendDisabledTargetsMask = Pe, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (ee.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === Me || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (Me > 1 && 0 !== Pe && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & Pe) ? ee.enable(ee.BLEND) : ee.disable(ee.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (ee.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (ee.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const Be = ee;
        if (this._isAlphaBlendDirty) {
          for (let fe = 0; fe < Me; fe++) {
            const Me = fe < this._numTargetEnabled ? fe : 0;
            this._alphaBlend[Me] && 0 === (Pe & 1 << fe) ? Be.enableIndexed(ee.BLEND, fe) : Be.disableIndexed(ee.BLEND, fe)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let ee = 0; ee < Me; ee++) {
            const Me = ee < this._numTargetEnabled ? 4 * ee : 0;
            Be.blendFuncSeparateIndexed(ee, this._blendFunctionParameters[Me + 0], this._blendFunctionParameters[Me + 1], this._blendFunctionParameters[Me + 2], this._blendFunctionParameters[Me + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let ee = 0; ee < Me; ee++) {
            const Me = ee < this._numTargetEnabled ? 2 * ee : 0;
            Be.blendEquationSeparateIndexed(ee, this._blendEquationParameters[Me + 0], this._blendEquationParameters[Me + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(ee, Me) {
        let Pe = 32774;
        switch (ee) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, Me);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, Me);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, Me);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, Me);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, Me);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, Me);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, Me);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, Me);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, Me);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, Me);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Me);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, Me);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, Me);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, Me);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, Me);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, Me);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Me), Pe = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Me), Pe = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, Me);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, Me)
        }
        this.setAlphaEquationParameters(Pe, Pe, Me)
      }
    }
  },
  43192: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be
    });
    class Be {}
    Be._IsPickingAvailable = !1
  },
  43100: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => QP,
      d: () => EP
    });
    var Be = Pe(43104),
      fe = Pe(42909),
      Ee = Pe(42920),
      Ne = Pe(39579),
      Qe = Pe(43112);
    class Fe {
      constructor() {
        this._count = 0, this._data = {}
      }
      tV(ee) {
        this.clear(), ee.forEach(((ee, Me) => this.add(ee, Me)))
      }
      get(ee) {
        const Me = this._data[ee];
        if (void 0 !== Me) return Me
      }
      getOrAddWithFactory(ee, Me) {
        let Pe = this.get(ee);
        return void 0 !== Pe || (Pe = Me(ee), Pe && this.add(ee, Pe)), Pe
      }
      getOrAdd(ee, Me) {
        const Pe = this.get(ee);
        return void 0 !== Pe ? Pe : (this.add(ee, Me), Me)
      }
      contains(ee) {
        return void 0 !== this._data[ee]
      }
      add(ee, Me) {
        return void 0 === this._data[ee] && (this._data[ee] = Me, ++this._count, !0)
      }
      set(ee, Me) {
        return void 0 !== this._data[ee] && (this._data[ee] = Me, !0)
      }
      getAndRemove(ee) {
        const Me = this.get(ee);
        return void 0 !== Me ? (delete this._data[ee], --this._count, Me) : null
      }
      remove(ee) {
        return !!this.contains(ee) && (delete this._data[ee], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(ee) {
        for (const Me in this._data) {
          ee(Me, this._data[Me])
        }
      }
      first(ee) {
        for (const Me in this._data) {
          const Pe = ee(Me, this._data[Me]);
          if (Pe) return Pe
        }
        return null
      }
    }
    var ge = Pe(43034),
      Ue = Pe(39549),
      Ke = Pe(43115),
      ke = Pe(43134),
      ie = Pe(43142);
    class de {
      constructor(ee, Me, Pe, Be, fe, Ee) {
        this.source = ee, this.pointerX = Me, this.pointerY = Pe, this.meshUnderPointer = Be, this.sourceEvent = fe, this.additionalData = Ee
      }
      static CreateNew(ee, Me, Pe) {
        const Be = ee.oW();
        return new de(ee, Be.pointerX, Be.pointerY, Be.meshUnderPointer || ee, Me, Pe)
      }
      static CreateNewFromSprite(ee, Me, Pe, Be) {
        return new de(ee, Me.pointerX, Me.pointerY, Me.meshUnderPointer, Pe, Be)
      }
      static CreateNewFromScene(ee, Me) {
        return new de(null, ee.pointerX, ee.pointerY, ee.meshUnderPointer, Me)
      }
      static CreateNewFromPrimitive(ee, Me, Pe, Be) {
        return new de(ee, Me.x, Me.y, null, Pe, Be)
      }
    }
    var me = Pe(43152),
      Oe = Pe(43157),
      Re = Pe(43163),
      ue = Pe(43174),
      Ze = Pe(42879),
      Se = Pe(39574),
      re = Pe(42895),
      Ie = Pe(43177);
    class De {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const ee in De.Triggers)
          if (Object.prototype.hasOwnProperty.call(De.Triggers, ee)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const ee in De.Triggers)
          if (Object.prototype.hasOwnProperty.call(De.Triggers, ee)) {
            const Me = parseInt(ee);
            if (Me >= 1 && Me <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(ee) {
        for (const Me in De.Triggers)
          if (Object.prototype.hasOwnProperty.call(De.Triggers, Me)) {
            if (parseInt(Me) === ee) return !0
          } return !1
      }
    }
    De.Triggers = {};
    var be, ve, ne, Ae, ae, oe, we, Je = Pe(43179);
    ! function(ee) {
      ee[ee.Generic = 0] = "Generic", ee[ee.Keyboard = 1] = "Keyboard", ee[ee.Mouse = 2] = "Mouse", ee[ee.Touch = 3] = "Touch", ee[ee.DualShock = 4] = "DualShock", ee[ee.Xbox = 5] = "Xbox", ee[ee.Switch = 6] = "Switch", ee[ee.DualSense = 7] = "DualSense"
    }(be || (be = {})),
    function(ee) {
      ee[ee.Horizontal = 0] = "Horizontal", ee[ee.Vertical = 1] = "Vertical", ee[ee.LeftClick = 2] = "LeftClick", ee[ee.MiddleClick = 3] = "MiddleClick", ee[ee.RightClick = 4] = "RightClick", ee[ee.BrowserBack = 5] = "BrowserBack", ee[ee.BrowserForward = 6] = "BrowserForward", ee[ee.MouseWheelX = 7] = "MouseWheelX", ee[ee.MouseWheelY = 8] = "MouseWheelY", ee[ee.MouseWheelZ = 9] = "MouseWheelZ", ee[ee.Move = 12] = "Move"
    }(ve || (ve = {})),
    function(ee) {
      ee[ee.Horizontal = 0] = "Horizontal", ee[ee.Vertical = 1] = "Vertical", ee[ee.LeftClick = 2] = "LeftClick", ee[ee.MiddleClick = 3] = "MiddleClick", ee[ee.RightClick = 4] = "RightClick", ee[ee.BrowserBack = 5] = "BrowserBack", ee[ee.BrowserForward = 6] = "BrowserForward", ee[ee.MouseWheelX = 7] = "MouseWheelX", ee[ee.MouseWheelY = 8] = "MouseWheelY", ee[ee.MouseWheelZ = 9] = "MouseWheelZ", ee[ee.DeltaHorizontal = 10] = "DeltaHorizontal", ee[ee.DeltaVertical = 11] = "DeltaVertical"
    }(ne || (ne = {})),
    function(ee) {
      ee[ee.Cross = 0] = "Cross", ee[ee.Circle = 1] = "Circle", ee[ee.Square = 2] = "Square", ee[ee.Triangle = 3] = "Triangle", ee[ee.L1 = 4] = "L1", ee[ee.R1 = 5] = "R1", ee[ee.L2 = 6] = "L2", ee[ee.R2 = 7] = "R2", ee[ee.Share = 8] = "Share", ee[ee.Options = 9] = "Options", ee[ee.L3 = 10] = "L3", ee[ee.R3 = 11] = "R3", ee[ee.DPadUp = 12] = "DPadUp", ee[ee.DPadDown = 13] = "DPadDown", ee[ee.DPadLeft = 14] = "DPadLeft", ee[ee.DPadRight = 15] = "DPadRight", ee[ee.Home = 16] = "Home", ee[ee.TouchPad = 17] = "TouchPad", ee[ee.LStickXAxis = 18] = "LStickXAxis", ee[ee.LStickYAxis = 19] = "LStickYAxis", ee[ee.RStickXAxis = 20] = "RStickXAxis", ee[ee.RStickYAxis = 21] = "RStickYAxis"
    }(Ae || (Ae = {})),
    function(ee) {
      ee[ee.Cross = 0] = "Cross", ee[ee.Circle = 1] = "Circle", ee[ee.Square = 2] = "Square", ee[ee.Triangle = 3] = "Triangle", ee[ee.L1 = 4] = "L1", ee[ee.R1 = 5] = "R1", ee[ee.L2 = 6] = "L2", ee[ee.R2 = 7] = "R2", ee[ee.Create = 8] = "Create", ee[ee.Options = 9] = "Options", ee[ee.L3 = 10] = "L3", ee[ee.R3 = 11] = "R3", ee[ee.DPadUp = 12] = "DPadUp", ee[ee.DPadDown = 13] = "DPadDown", ee[ee.DPadLeft = 14] = "DPadLeft", ee[ee.DPadRight = 15] = "DPadRight", ee[ee.Home = 16] = "Home", ee[ee.TouchPad = 17] = "TouchPad", ee[ee.LStickXAxis = 18] = "LStickXAxis", ee[ee.LStickYAxis = 19] = "LStickYAxis", ee[ee.RStickXAxis = 20] = "RStickXAxis", ee[ee.RStickYAxis = 21] = "RStickYAxis"
    }(ae || (ae = {})),
    function(ee) {
      ee[ee.A = 0] = "A", ee[ee.B = 1] = "B", ee[ee.X = 2] = "X", ee[ee.Y = 3] = "Y", ee[ee.LB = 4] = "LB", ee[ee.RB = 5] = "RB", ee[ee.LT = 6] = "LT", ee[ee.RT = 7] = "RT", ee[ee.Back = 8] = "Back", ee[ee.Start = 9] = "Start", ee[ee.LS = 10] = "LS", ee[ee.RS = 11] = "RS", ee[ee.DPadUp = 12] = "DPadUp", ee[ee.DPadDown = 13] = "DPadDown", ee[ee.DPadLeft = 14] = "DPadLeft", ee[ee.DPadRight = 15] = "DPadRight", ee[ee.Home = 16] = "Home", ee[ee.LStickXAxis = 17] = "LStickXAxis", ee[ee.LStickYAxis = 18] = "LStickYAxis", ee[ee.RStickXAxis = 19] = "RStickXAxis", ee[ee.RStickYAxis = 20] = "RStickYAxis"
    }(oe || (oe = {})),
    function(ee) {
      ee[ee.B = 0] = "B", ee[ee.A = 1] = "A", ee[ee.Y = 2] = "Y", ee[ee.X = 3] = "X", ee[ee.L = 4] = "L", ee[ee.R = 5] = "R", ee[ee.ZL = 6] = "ZL", ee[ee.ZR = 7] = "ZR", ee[ee.Minus = 8] = "Minus", ee[ee.Plus = 9] = "Plus", ee[ee.LS = 10] = "LS", ee[ee.RS = 11] = "RS", ee[ee.DPadUp = 12] = "DPadUp", ee[ee.DPadDown = 13] = "DPadDown", ee[ee.DPadLeft = 14] = "DPadLeft", ee[ee.DPadRight = 15] = "DPadRight", ee[ee.Home = 16] = "Home", ee[ee.Capture = 17] = "Capture", ee[ee.LStickXAxis = 18] = "LStickXAxis", ee[ee.LStickYAxis = 19] = "LStickYAxis", ee[ee.RStickXAxis = 20] = "RStickXAxis", ee[ee.RStickYAxis = 21] = "RStickYAxis"
    }(we || (we = {}));
    var Xe = Pe(43185);
    class le {
      static CreateDeviceEvent(ee, Me, Pe, Be, fe, Ee, Ne) {
        switch (ee) {
          case be.Keyboard:
            return this._CreateKeyboardEvent(Pe, Be, fe, Ee);
          case be.Mouse:
            if (Pe === ve.MouseWheelX || Pe === ve.MouseWheelY || Pe === ve.MouseWheelZ) return this._CreateWheelEvent(ee, Me, Pe, Be, fe, Ee);
          case be.Touch:
            return this._CreatePointerEvent(ee, Me, Pe, Be, fe, Ee, Ne);
          default:
            throw `Unable to generate event for device ${be[ee]}`
        }
      }
      static _CreatePointerEvent(ee, Me, Pe, Be, fe, Ee, Ne) {
        const Qe = this._CreateMouseEvent(ee, Me, Pe, Be, fe, Ee);
        ee === be.Mouse ? (Qe.deviceType = be.Mouse, Qe.pointerId = 1, Qe.pointerType = "mouse") : (Qe.deviceType = be.Touch, Qe.pointerId = Ne ?? Me, Qe.pointerType = "touch");
        let Fe = 0;
        return Fe += fe.pollInput(ee, Me, ve.LeftClick), Fe += 2 * fe.pollInput(ee, Me, ve.RightClick), Fe += 4 * fe.pollInput(ee, Me, ve.MiddleClick), Qe.buttons = Fe, Pe === ve.Move ? Qe.type = "pointermove" : Pe >= ve.LeftClick && Pe <= ve.RightClick && (Qe.type = 1 === Be ? "pointerdown" : "pointerup", Qe.button = Pe - 2), Qe
      }
      static _CreateWheelEvent(ee, Me, Pe, Be, fe, Ee) {
        const Ne = this._CreateMouseEvent(ee, Me, Pe, Be, fe, Ee);
        switch (Ne.pointerId = 1, Ne.type = "wheel", Ne.deltaMode = Xe.e.DOM_DELTA_PIXEL, Ne.deltaX = 0, Ne.deltaY = 0, Ne.deltaZ = 0, Pe) {
          case ve.MouseWheelX:
            Ne.deltaX = Be;
            break;
          case ve.MouseWheelY:
            Ne.deltaY = Be;
            break;
          case ve.MouseWheelZ:
            Ne.deltaZ = Be
        }
        return Ne
      }
      static _CreateMouseEvent(ee, Me, Pe, Be, fe, Ee) {
        const Ne = this._CreateEvent(Ee),
          Qe = fe.pollInput(ee, Me, ve.Horizontal),
          Fe = fe.pollInput(ee, Me, ve.Vertical);
        return Ee ? (Ne.movementX = 0, Ne.movementY = 0, Ne.offsetX = Ne.movementX - Ee.getBoundingClientRect().x, Ne.offsetY = Ne.movementY - Ee.getBoundingClientRect().y) : (Ne.movementX = fe.pollInput(ee, Me, 10), Ne.movementY = fe.pollInput(ee, Me, 11), Ne.offsetX = 0, Ne.offsetY = 0), this._CheckNonCharacterKeys(Ne, fe), Ne.clientX = Qe, Ne.clientY = Fe, Ne.x = Qe, Ne.y = Fe, Ne.deviceType = ee, Ne.deviceSlot = Me, Ne.inputIndex = Pe, Ne
      }
      static _CreateKeyboardEvent(ee, Me, Pe, Be) {
        const fe = this._CreateEvent(Be);
        return this._CheckNonCharacterKeys(fe, Pe), fe.deviceType = be.Keyboard, fe.deviceSlot = 0, fe.inputIndex = ee, fe.type = 1 === Me ? "keydown" : "keyup", fe.key = String.fromCharCode(ee), fe.keyCode = ee, fe
      }
      static _CheckNonCharacterKeys(ee, Me) {
        const Pe = Me.isDeviceAvailable(be.Keyboard),
          Be = Pe && 1 === Me.pollInput(be.Keyboard, 0, 18),
          fe = Pe && 1 === Me.pollInput(be.Keyboard, 0, 17),
          Ee = Pe && (1 === Me.pollInput(be.Keyboard, 0, 91) || 1 === Me.pollInput(be.Keyboard, 0, 92) || 1 === Me.pollInput(be.Keyboard, 0, 93)),
          Ne = Pe && 1 === Me.pollInput(be.Keyboard, 0, 16);
        ee.altKey = Be, ee.ctrlKey = fe, ee.metaKey = Ee, ee.shiftKey = Ne
      }
      static _CreateEvent(ee) {
        const Me = {
          preventDefault: () => {}
        };
        return Me.target = ee, Me
      }
    }
    class Ge {
      constructor(ee, Me, Pe) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(ee, Me, ((ee, Me, Be, fe) => {
          const Ee = le.CreateDeviceEvent(ee, Me, Be, fe, this);
          Pe(ee, Me, Ee)
        })) : this._createDummyNativeInput()
      }
      pollInput(ee, Me, Pe) {
        return this._nativeInput.pollInput(ee, Me, Pe)
      }
      isDeviceAvailable(ee) {
        return ee === be.Mouse || ee === be.Touch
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
    const Ve = Object.keys(ve).length / 2;
    class ye {
      constructor(ee, Me, Pe, fe) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = Be.f.IsSafari(), this._usingMacOs = (0, Ze.g)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = ee => {}, this._keyboardUpEvent = ee => {}, this._keyboardBlurEvent = ee => {}, this._pointerMoveEvent = ee => {}, this._pointerDownEvent = ee => {}, this._pointerUpEvent = ee => {}, this._pointerCancelEvent = ee => {}, this._pointerCancelTouch = ee => {}, this._pointerLeaveEvent = ee => {}, this._pointerWheelEvent = ee => {}, this._pointerBlurEvent = ee => {}, this._pointerMacOsChromeOutEvent = ee => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, Ze.g)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, Ze.g)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = ee => {}, this._gamepadDisconnectedEvent = ee => {}, this._eventPrefix = Be.f.GetPointerPrefix(ee), this._engine = ee, this._onDeviceConnected = Me, this._onDeviceDisconnected = Pe, this._onInputChanged = fe, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(ee, Me, Pe) {
        const fe = this._inputs[ee][Me];
        if (!fe) throw `Unable to find device ${be[ee]}`;
        ee >= be.DualShock && ee <= be.DualSense && this._updateDevice(ee, Me, Pe);
        const Ee = fe[Pe];
        if (void 0 === Ee) throw `Unable to find input ${Pe} for device ${be[ee]} in slot ${Me}`;
        return Pe === ve.Move && Be.f.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Ee
      }
      isDeviceAvailable(ee) {
        return void 0 !== this._inputs[ee]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const ee = this?._engine.getInputElement();
        if (ee && (!this._eventsAttached || this._elementToAttachTo !== ee)) {
          if (this._disableEvents(), this._inputs)
            for (const ee of this._inputs)
              if (ee)
                for (const Me in ee) {
                  const Pe = ee[+Me];
                  if (Pe)
                    for (let ee = 0; ee < Pe.length; ee++) Pe[ee] = 0
                }
          this._elementToAttachTo = ee, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const ee = navigator.getGamepads();
          for (const Me of ee) Me && this._addGamePad(Me)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(be.Mouse, 0, 0, 0)
      }
      _addGamePad(ee) {
        const Me = this._getGamepadDeviceType(ee.id),
          Pe = ee.index;
        this._gamepads = this._gamepads || new Array(ee.index + 1), this._registerDevice(Me, Pe, ee.buttons.length + ee.axes.length), this._gamepads[Pe] = Me
      }
      _addPointerDevice(ee, Me, Pe, Be) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(ee, Me, Ve);
        const fe = this._inputs[ee][Me];
        fe[0] = Pe, fe[1] = Be
      }
      _registerDevice(ee, Me, Pe) {
        if (void 0 === Me) throw `Unable to register device ${be[ee]} to undefined slot.`;
        if (this._inputs[ee] || (this._inputs[ee] = {}), !this._inputs[ee][Me]) {
          const Be = new Array(Pe);
          Be.fill(0), this._inputs[ee][Me] = Be, this._onDeviceConnected(ee, Me)
        }
      }
      _unregisterDevice(ee, Me) {
        this._inputs[ee][Me] && (delete this._inputs[ee][Me], this._onDeviceDisconnected(ee, Me))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = ee => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(be.Keyboard, 0, 255));
          const Me = this._inputs[be.Keyboard][0];
          if (Me) {
            Me[ee.keyCode] = 1;
            const Pe = ee;
            Pe.inputIndex = ee.keyCode, this._usingMacOs && ee.metaKey && "Meta" !== ee.key && (this._metaKeys.includes(ee.keyCode) || this._metaKeys.push(ee.keyCode)), this._onInputChanged(be.Keyboard, 0, Pe)
          }
        }, this._keyboardUpEvent = ee => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(be.Keyboard, 0, 255));
          const Me = this._inputs[be.Keyboard][0];
          if (Me) {
            Me[ee.keyCode] = 0;
            const Pe = ee;
            if (Pe.inputIndex = ee.keyCode, this._usingMacOs && "Meta" === ee.key && this._metaKeys.length > 0) {
              for (const ee of this._metaKeys) {
                const Pe = le.CreateDeviceEvent(be.Keyboard, 0, ee, 0, this, this._elementToAttachTo);
                Me[ee] = 0, this._onInputChanged(be.Keyboard, 0, Pe)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(be.Keyboard, 0, Pe)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const ee = this._inputs[be.Keyboard][0];
            for (let Me = 0; Me < ee.length; Me++)
              if (0 !== ee[Me]) {
                ee[Me] = 0;
                const Pe = le.CreateDeviceEvent(be.Keyboard, 0, Me, 0, this, this._elementToAttachTo);
                this._onInputChanged(be.Keyboard, 0, Pe)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, Ze.g)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let Be = 0; Be < this._maxTouchPoints; Be++) this._activeTouchIds[Be] = -1;
        this._pointerMoveEvent = ee => {
          const Me = this._getPointerType(ee);
          let Pe = Me === be.Mouse ? 0 : this._activeTouchIds.indexOf(ee.pointerId);
          if (Me === be.Touch && -1 === Pe) {
            if (0 === ee.buttons) return;
            const fe = this._activeTouchIds.indexOf(-1);
            if (!(fe >= 0)) return void Be.f.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            Pe = fe, this._activeTouchIds[fe] = ee.pointerId, this._onDeviceConnected(Me, Pe)
          }
          this._inputs[Me] || (this._inputs[Me] = {}), this._inputs[Me][Pe] || this._addPointerDevice(Me, Pe, ee.clientX, ee.clientY);
          const fe = this._inputs[Me][Pe];
          if (fe) {
            const Be = ee;
            Be.inputIndex = ve.Move, fe[ve.Horizontal] = ee.clientX, fe[ve.Vertical] = ee.clientY, Me === be.Touch && 0 === fe[ve.LeftClick] && (fe[ve.LeftClick] = 1), void 0 === ee.pointerId && (ee.pointerId = this._mouseId), this._onInputChanged(Me, Pe, Be), this._usingSafari || -1 === ee.button || (Be.inputIndex = ee.button + 2, fe[ee.button + 2] = fe[ee.button + 2] ? 0 : 1, this._onInputChanged(Me, Pe, Be))
          }
        }, this._pointerDownEvent = ee => {
          const Me = this._getPointerType(ee);
          let Pe = Me === be.Mouse ? 0 : ee.pointerId;
          if (Me === be.Touch) {
            let Me = this._activeTouchIds.indexOf(ee.pointerId);
            if (-1 === Me && (Me = this._activeTouchIds.indexOf(-1)), !(Me >= 0)) return void Be.f.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            Pe = Me, this._activeTouchIds[Me] = ee.pointerId
          }
          this._inputs[Me] || (this._inputs[Me] = {}), this._inputs[Me][Pe] ? Me === be.Touch && this._onDeviceConnected(Me, Pe) : this._addPointerDevice(Me, Pe, ee.clientX, ee.clientY);
          const fe = this._inputs[Me][Pe];
          if (fe) {
            const Be = fe[ve.Horizontal],
              Ne = fe[ve.Vertical];
            if (Me === be.Mouse) {
              if (void 0 === ee.pointerId && (ee.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (Ee) {}
            } else if (ee.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(ee.pointerId)
            } catch (Ee) {}
            fe[ve.Horizontal] = ee.clientX, fe[ve.Vertical] = ee.clientY, fe[ee.button + 2] = 1;
            const Qe = ee;
            Qe.inputIndex = ee.button + 2, this._onInputChanged(Me, Pe, Qe), Be === ee.clientX && Ne === ee.clientY || (Qe.inputIndex = ve.Move, this._onInputChanged(Me, Pe, Qe))
          }
        }, this._pointerUpEvent = ee => {
          const Me = this._getPointerType(ee),
            Pe = Me === be.Mouse ? 0 : this._activeTouchIds.indexOf(ee.pointerId);
          if (Me === be.Touch) {
            if (-1 === Pe) return;
            this._activeTouchIds[Pe] = -1
          }
          const Be = this._inputs[Me]?.[Pe];
          let fe = ee.button,
            Ee = Be && 0 !== Be[fe + 2];
          if (!Ee && this._isUsingFirefox && this._usingMacOs && Be && (fe = 2 === fe ? 0 : 2, Ee = 0 !== Be[fe + 2]), Ee) {
            const Ee = Be[ve.Horizontal],
              Ne = Be[ve.Vertical];
            Be[ve.Horizontal] = ee.clientX, Be[ve.Vertical] = ee.clientY, Be[fe + 2] = 0;
            const Qe = ee;
            void 0 === ee.pointerId && (ee.pointerId = this._mouseId), Ee === ee.clientX && Ne === ee.clientY || (Qe.inputIndex = ve.Move, this._onInputChanged(Me, Pe, Qe)), Qe.inputIndex = fe + 2, Me === be.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : ee.pointerId && this._elementToAttachTo.hasPointerCapture?.(ee.pointerId) && this._elementToAttachTo.releasePointerCapture(ee.pointerId), this._onInputChanged(Me, Pe, Qe), Me === be.Touch && this._onDeviceDisconnected(Me, Pe)
          }
        }, this._pointerCancelTouch = ee => {
          const Me = this._activeTouchIds.indexOf(ee);
          if (-1 === Me) return;
          this._elementToAttachTo.hasPointerCapture?.(ee) && this._elementToAttachTo.releasePointerCapture(ee), this._inputs[be.Touch][Me][ve.LeftClick] = 0;
          const Pe = le.CreateDeviceEvent(be.Touch, Me, ve.LeftClick, 0, this, this._elementToAttachTo, ee);
          this._onInputChanged(be.Touch, Me, Pe), this._activeTouchIds[Me] = -1, this._onDeviceDisconnected(be.Touch, Me)
        }, this._pointerCancelEvent = ee => {
          if ("mouse" === ee.pointerType) {
            const ee = this._inputs[be.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Me = ve.LeftClick; Me <= ve.BrowserForward; Me++)
              if (1 === ee[Me]) {
                ee[Me] = 0;
                const Pe = le.CreateDeviceEvent(be.Mouse, 0, Me, 0, this, this._elementToAttachTo);
                this._onInputChanged(be.Mouse, 0, Pe)
              }
          } else this._pointerCancelTouch(ee.pointerId)
        }, this._pointerLeaveEvent = ee => {
          "pen" === ee.pointerType && this._pointerCancelTouch(ee.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let ee = !1;
        const Me = function() {};
        try {
          const Pe = Object.defineProperty({}, "passive", {
            get: function() {
              ee = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", Me, Pe), this._elementToAttachTo.removeEventListener("test", Me, Pe)
        } catch (Pe) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(be.Mouse)) {
            const ee = this._inputs[be.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Me = ve.LeftClick; Me <= ve.BrowserForward; Me++)
              if (1 === ee[Me]) {
                ee[Me] = 0;
                const Pe = le.CreateDeviceEvent(be.Mouse, 0, Me, 0, this, this._elementToAttachTo);
                this._onInputChanged(be.Mouse, 0, Pe)
              }
          }
          if (this.isDeviceAvailable(be.Touch)) {
            const ee = this._inputs[be.Touch];
            for (let Me = 0; Me < this._activeTouchIds.length; Me++) {
              const Pe = this._activeTouchIds[Me];
              if (this._elementToAttachTo.hasPointerCapture?.(Pe) && this._elementToAttachTo.releasePointerCapture(Pe), -1 !== Pe && 1 === ee[Me]?.[ve.LeftClick]) {
                ee[Me][ve.LeftClick] = 0;
                const Be = le.CreateDeviceEvent(be.Touch, Me, ve.LeftClick, 0, this, this._elementToAttachTo, Pe);
                this._onInputChanged(be.Touch, Me, Be), this._activeTouchIds[Me] = -1, this._onDeviceDisconnected(be.Touch, Me)
              }
            }
          }
        }, this._pointerWheelEvent = ee => {
          const Me = be.Mouse;
          this._inputs[Me] || (this._inputs[Me] = []), this._inputs[Me][0] || (this._pointerActive = !0, this._registerDevice(Me, 0, Ve));
          const Pe = this._inputs[Me][0];
          if (Pe) {
            Pe[ve.MouseWheelX] = ee.deltaX || 0, Pe[ve.MouseWheelY] = ee.deltaY || ee.wheelDelta || 0, Pe[ve.MouseWheelZ] = ee.deltaZ || 0;
            const Be = ee;
            void 0 === ee.pointerId && (ee.pointerId = this._mouseId), 0 !== Pe[ve.MouseWheelX] && (Be.inputIndex = ve.MouseWheelX, this._onInputChanged(Me, 0, Be)), 0 !== Pe[ve.MouseWheelY] && (Be.inputIndex = ve.MouseWheelY, this._onInputChanged(Me, 0, Be)), 0 !== Pe[ve.MouseWheelZ] && (Be.inputIndex = ve.MouseWheelZ, this._onInputChanged(Me, 0, Be))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = ee => {
          ee.buttons > 1 && this._pointerCancelEvent(ee)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!ee && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(be.Mouse)) {
            const ee = this._inputs[be.Mouse][0];
            ee[ve.MouseWheelX] = 0, ee[ve.MouseWheelY] = 0, ee[ve.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = ee => {
          this._addGamePad(ee.gamepad)
        }, this._gamepadDisconnectedEvent = ee => {
          if (this._gamepads) {
            const Me = this._getGamepadDeviceType(ee.gamepad.id),
              Pe = ee.gamepad.index;
            this._unregisterDevice(Me, Pe), delete this._gamepads[Pe]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(ee, Me, Pe) {
        const Be = navigator.getGamepads()[Me];
        if (Be && ee === this._gamepads[Me]) {
          const fe = this._inputs[ee][Me];
          Pe >= Be.buttons.length ? fe[Pe] = Be.axes[Pe - Be.buttons.length].valueOf() : fe[Pe] = Be.buttons[Pe].value
        }
      }
      _getGamepadDeviceType(ee) {
        return -1 !== ee.indexOf("054c") ? -1 !== ee.indexOf("0ce6") ? be.DualSense : be.DualShock : -1 !== ee.indexOf("Xbox One") || -1 !== ee.search("Xbox 360") || -1 !== ee.search("xinput") || -1 !== ee.indexOf("045e") && -1 === ee.indexOf("Surface Dock") ? be.Xbox : -1 !== ee.indexOf("057e") ? be.Switch : be.Generic
      }
      _getPointerType(ee) {
        let Me = be.Mouse;
        return ("touch" === ee.pointerType || "pen" === ee.pointerType || ee.touches) && (Me = be.Touch), Me
      }
    }
    class Le {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = Me, this.deviceSlot = Pe, this.onInputChangedObservable = new Ne.d, this._deviceInputSystem = ee
      }
      getInput(ee) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, ee)
      }
    }
    class Ce {
      constructor(ee) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = ee => {
          for (let Me = 0; Me < this._devices.length; Me++) {
            const Pe = this._devices[Me];
            for (const Be in Pe) {
              const Pe = +Be;
              ee._addDevice(new Le(this._deviceInputSystem, Me, Pe))
            }
          }
          this._registeredManagers.push(ee)
        }, this.unregisterManager = ee => {
          const Me = this._registeredManagers.indexOf(ee);
          Me > -1 && this._registeredManagers.splice(Me, 1)
        };
        const Me = Object.keys(be).length / 2;
        this._devices = new Array(Me);
        const Pe = (ee, Me) => {
            this._devices[ee] || (this._devices[ee] = new Array), this._devices[ee][Me] || (this._devices[ee][Me] = Me);
            for (const Pe of this._registeredManagers) {
              const Be = new Le(this._deviceInputSystem, ee, Me);
              Pe._addDevice(Be)
            }
          },
          Be = (ee, Me) => {
            this._devices[ee]?.[Me] && delete this._devices[ee][Me];
            for (const Pe of this._registeredManagers) Pe._removeDevice(ee, Me)
          },
          fe = (ee, Me, Pe) => {
            if (Pe)
              for (const Be of this._registeredManagers) Be._onInputChanged(ee, Me, Pe)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new Ge(Pe, Be, fe) : this._deviceInputSystem = new ye(ee, Pe, Be, fe)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class We {
      getDeviceSource(ee, Me) {
        if (void 0 === Me) {
          if (void 0 === this._firstDevice[ee]) return null;
          Me = this._firstDevice[ee]
        }
        return this._devices[ee] && void 0 !== this._devices[ee][Me] ? this._devices[ee][Me] : null
      }
      getDeviceSources(ee) {
        return this._devices[ee] ? this._devices[ee].filter((ee => !!ee)) : []
      }
      constructor(ee) {
        const Me = Object.keys(be).length / 2;
        this._devices = new Array(Me), this._firstDevice = new Array(Me), this._engine = ee, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new Ce(ee)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new Ne.d((ee => {
          for (const Me of this._devices)
            if (Me)
              for (const Pe of Me) Pe && this.onDeviceConnectedObservable.notifyObserver(ee, Pe)
        })), this.onDeviceDisconnectedObservable = new Ne.d, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = ee.zW.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.zW.remove(this._onDisposeObserver)
      }
      _addDevice(ee) {
        this._devices[ee.deviceType] || (this._devices[ee.deviceType] = []), this._devices[ee.deviceType][ee.deviceSlot] || (this._devices[ee.deviceType][ee.deviceSlot] = ee, this._updateFirstDevices(ee.deviceType)), this.onDeviceConnectedObservable.notifyObservers(ee)
      }
      _removeDevice(ee, Me) {
        const Pe = this._devices[ee]?.[Me];
        this.onDeviceDisconnectedObservable.notifyObservers(Pe), this._devices[ee]?.[Me] && delete this._devices[ee][Me], this._updateFirstDevices(ee)
      }
      _onInputChanged(ee, Me, Pe) {
        this._devices[ee]?.[Me]?.onInputChangedObservable.notifyObservers(Pe)
      }
      _updateFirstDevices(ee) {
        switch (ee) {
          case be.Keyboard:
          case be.Mouse:
            this._firstDevice[ee] = 0;
            break;
          case be.Touch:
          case be.DualSense:
          case be.DualShock:
          case be.Xbox:
          case be.Switch:
          case be.Generic: {
            delete this._firstDevice[ee];
            const Me = this._devices[ee];
            if (Me)
              for (let Pe = 0; Pe < Me.length; Pe++)
                if (Me[Pe]) {
                  this._firstDevice[ee] = Pe;
                  break
                } break
          }
        }
      }
    }
    var Ye = Pe(43192);
    class Te {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get RQ() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(ee) {
        this._singleClick = ee
      }
      set RQ(ee) {
        this._doubleClick = ee
      }
      set hasSwiped(ee) {
        this._hasSwiped = ee
      }
      set ignore(ee) {
        this._ignore = ee
      }
    }
    class xe {
      constructor(ee) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new Ue.s(0, 0), this._previousStartingPointerPosition = new Ue.s(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = ee || Se.c.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(ee) {
        return this._meshUnderPointerId[ee] || null
      }
      get unTranslatedPointer() {
        return new Ue.s(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(ee) {
        this._pointerX = ee
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(ee) {
        this._pointerY = ee
      }
      _updatePointerPosition(ee) {
        const Me = this._scene.xd().getInputElementClientRect();
        Me && (this._pointerX = ee.clientX - Me.left, this._pointerY = ee.clientY - Me.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(ee, Me) {
        const Pe = this._scene,
          Be = Pe.xd(),
          fe = Be.getInputElement();
        fe && (fe.tabIndex = Be.canvasTabIndex, Pe.doNotHandleCursors || (fe.style.cursor = Pe.defaultCursor)), this._setCursorAndPointerOverMesh(ee, Me, Pe);
        for (const Qe of Pe._pointerMoveStage) {
          ee = ee || this._pickMove(Me);
          const Pe = !!ee?.pickedMesh;
          ee = Qe.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ee, Pe, fe)
        }
        const Ee = Me.inputIndex >= ve.MouseWheelX && Me.inputIndex <= ve.MouseWheelZ ? Ie.c.POINTERWHEEL : Ie.c.POINTERMOVE;
        let Ne;
        Pe.onPointerMove && (ee = ee || this._pickMove(Me), Pe.onPointerMove(Me, ee, Ee)), ee ? (Ne = new Ie.e(Ee, Me, ee), this._setRayOnPointerInfo(ee, Me)) : (Ne = new Ie.e(Ee, Me, null, this), this._movePointerInfo = Ne), Pe.onPointerObservable.hasObservers() && Pe.onPointerObservable.notifyObservers(Ne, Ee)
      }
      _setRayOnPointerInfo(ee, Me) {
        const Pe = this._scene;
        ee && Ye.c._IsPickingAvailable && (ee.ray || (ee.ray = Pe.createPickingRay(Me.offsetX, Me.offsetY, Ue.e.Identity(), Pe.activeCamera)))
      }
      _addCameraPointerObserver(ee, Me) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(ee, Me)
      }
      _removeCameraPointerObserver(ee) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(ee)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(ee, Me, Pe) {
        const Be = this._scene,
          fe = new Ie.d(Pe, Me, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return ee && (fe.originalPickingInfo = ee, fe.ray = ee.ray, "xr-near" === Me.pointerType && ee.originMesh && (fe.nearInteractionPickingInfo = ee)), Be.onPrePointerObservable.notifyObservers(fe, Pe), !!fe.skipOnPointerObservable
      }
      _pickMove(ee) {
        const Me = this._scene,
          Pe = Me.ki(this._unTranslatedPointerX, this._unTranslatedPointerY, Me.pointerMovePredicate, Me.pointerMoveFastCheck, Me.cameraToUseForPointers, Me.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(Pe, ee, Me), Pe
      }
      _updateMeshUnderPointer() {
        const ee = this._scene;
        if (!ee.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || ee.skipPointerMovePicking || !ee.cameraToUseForPointers && !ee.activeCamera) return;
        this._ensurePointerMovePredicate();
        const Me = this._pointerX,
          Pe = this._pointerY,
          Be = this._unTranslatedPointerX,
          fe = this._unTranslatedPointerY;
        for (const Ee of this._latestPointerMoveEvents.values()) this._pointerX = Ee.pointerX, this._pointerY = Ee.pointerY, this._unTranslatedPointerX = Ee.unTranslatedPointerX, this._unTranslatedPointerY = Ee.unTranslatedPointerY, this._pickMove(Ee.event);
        this._pointerX = Me, this._pointerY = Pe, this._unTranslatedPointerX = Be, this._unTranslatedPointerY = fe
      }
      _ensurePointerMovePredicate() {
        const ee = this._scene;
        ee.pointerMovePredicate || (ee.pointerMovePredicate = Me => (Me._isPointerMovePickable ?? Me.fO) && Me.isVisible && Me.isReady() && Me.isEnabled() && (Me.enablePointerMoveEvents || ee.constantlyUpdateMeshUnderPointer || null !== Me._getActionManagerForTrigger()) && (!ee.cameraToUseForPointers || 0 !== (ee.cameraToUseForPointers.layerMask & Me.layerMask)))
      }
      _setCursorAndPointerOverMesh(ee, Me, Pe) {
        const Be = Pe.xd().getInputElement();
        if (ee?.pickedMesh) {
          if (this.setPointerOverMesh(ee.pickedMesh, Me.pointerId, ee, Me), !Pe.doNotHandleCursors && Be && this._pointerOverMesh) {
            const ee = this._pointerOverMesh._getActionManagerForTrigger();
            ee && ee.hasPointerTriggers && (Be.style.cursor = ee.hoverCursor || Pe.hoverCursor)
          }
        } else this.setPointerOverMesh(null, Me.pointerId, ee, Me)
      }
      simulatePointerMove(ee, Me) {
        const Pe = new PointerEvent("pointermove", Me);
        Pe.inputIndex = ve.Move, this._checkPrePointerObservable(ee, Pe, Ie.c.POINTERMOVE) || this._processPointerMove(ee, Pe)
      }
      simulatePointerDown(ee, Me) {
        const Pe = new PointerEvent("pointerdown", Me);
        Pe.inputIndex = Pe.button + 2, this._checkPrePointerObservable(ee, Pe, Ie.c.POINTERDOWN) || this._processPointerDown(ee, Pe)
      }
      _processPointerDown(ee, Me) {
        const Pe = this._scene;
        if (ee?.pickedMesh) {
          this._pickedDownMesh = ee.pickedMesh;
          const Be = ee.pickedMesh._getActionManagerForTrigger();
          if (Be) {
            if (Be.hasPickTriggers) switch (Be.processTrigger(5, new de(ee.pickedMesh, Pe.pointerX, Pe.pointerY, ee.pickedMesh, Me, ee)), Me.button) {
              case 0:
                Be.processTrigger(2, new de(ee.pickedMesh, Pe.pointerX, Pe.pointerY, ee.pickedMesh, Me, ee));
                break;
              case 1:
                Be.processTrigger(4, new de(ee.pickedMesh, Pe.pointerX, Pe.pointerY, ee.pickedMesh, Me, ee));
                break;
              case 2:
                Be.processTrigger(3, new de(ee.pickedMesh, Pe.pointerX, Pe.pointerY, ee.pickedMesh, Me, ee))
            }
            Be.hasSpecificTrigger(8) && window.setTimeout((() => {
              const ee = Pe.ki(this._unTranslatedPointerX, this._unTranslatedPointerY, (ee => ee.fO && ee.isVisible && ee.isReady() && ee.actionManager && ee.actionManager.hasSpecificTrigger(8) && ee === this._pickedDownMesh), !1, Pe.cameraToUseForPointers);
              ee?.pickedMesh && Be && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > xe.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, Be.processTrigger(8, de.CreateNew(ee.pickedMesh, Me)))
            }), xe.LongPressDelay)
          }
        } else
          for (const Ee of Pe._pointerDownStage) ee = Ee.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ee, Me, !1);
        let Be;
        const fe = Ie.c.POINTERDOWN;
        ee ? (Pe.onPointerDown && Pe.onPointerDown(Me, ee, fe), Be = new Ie.e(fe, Me, ee), this._setRayOnPointerInfo(ee, Me)) : Be = new Ie.e(fe, Me, null, this), Pe.onPointerObservable.hasObservers() && Pe.onPointerObservable.notifyObservers(Be, fe)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(ee, Me, Pe) {
        const Be = new PointerEvent("pointerup", Me);
        Be.inputIndex = ve.Move;
        const fe = new Te;
        Pe ? fe.RQ = !0 : fe.singleClick = !0, this._checkPrePointerObservable(ee, Be, Ie.c.POINTERUP) || this._processPointerUp(ee, Be, fe)
      }
      _processPointerUp(ee, Me, Pe) {
        const Be = this._scene;
        if (ee?.pickedMesh) {
          if (this._pickedUpMesh = ee.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (Be.onPointerPick && Be.onPointerPick(Me, ee), Pe.singleClick && !Pe.ignore && Be.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const Pe = Ie.c.POINTERPICK,
              fe = new Ie.e(Pe, Me, ee);
            this._setRayOnPointerInfo(ee, Me), Be.onPointerObservable.notifyObservers(fe, Pe)
          }
          const fe = ee.pickedMesh._getActionManagerForTrigger();
          if (fe && !Pe.ignore) {
            fe.processTrigger(7, de.CreateNew(ee.pickedMesh, Me, ee)), !Pe.hasSwiped && Pe.singleClick && fe.processTrigger(1, de.CreateNew(ee.pickedMesh, Me, ee));
            const Be = ee.pickedMesh._getActionManagerForTrigger(6);
            Pe.RQ && Be && Be.processTrigger(6, de.CreateNew(ee.pickedMesh, Me, ee))
          }
        } else if (!Pe.ignore)
          for (const fe of Be._pointerUpStage) ee = fe.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ee, Me, Pe.RQ);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const ee = this._pickedDownMesh._getActionManagerForTrigger(16);
          ee && ee.processTrigger(16, de.CreateNew(this._pickedDownMesh, Me))
        }
        if (!Pe.ignore) {
          const fe = new Ie.e(Ie.c.POINTERUP, Me, ee);
          if (this._setRayOnPointerInfo(ee, Me), Be.onPointerObservable.notifyObservers(fe, Ie.c.POINTERUP), Be.onPointerUp && Be.onPointerUp(Me, ee, Ie.c.POINTERUP), !Pe.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let fe = 0;
            if (Pe.singleClick ? fe = Ie.c.POINTERTAP : Pe.RQ && (fe = Ie.c.POINTERDOUBLETAP), fe) {
              const Pe = new Ie.e(fe, Me, ee);
              Be.onPointerObservable.hasObservers() && Be.onPointerObservable.hasSpecificMask(fe) && Be.onPointerObservable.notifyObservers(Pe, fe)
            }
          }
        }
      }
      isPointerCaptured() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[ee]
      }
      attachControl() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const fe = this._scene,
          Ee = fe.xd();
        Be || (Be = Ee.getInputElement()), this._alreadyAttached && this.detachControl(), Be && (this._alreadyAttachedTo = Be), this._deviceSourceManager = new We(Ee), this._initActionManager = ee => {
          if (!this._meshPickProceed) {
            const Me = fe.skipPointerUpPicking || 0 === fe._registeredActions && !this._checkForPicking() && !fe.onPointerUp ? null : fe.ki(this._unTranslatedPointerX, this._unTranslatedPointerY, fe.pointerUpPredicate, fe.pointerUpFastCheck, fe.cameraToUseForPointers, fe.pointerUpTrianglePredicate);
            this._currentPickResult = Me, Me && (ee = Me.hit && Me.pickedMesh ? Me.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return ee
        }, this._delayedSimpleClick = (ee, Me, Pe) => {
          if ((Date.now() - this._previousStartingPointerTime > xe.DoubleClickDelay && !this._doubleClickOccured || ee !== this._previousButtonPressed) && (this._doubleClickOccured = !1, Me.singleClick = !0, Me.ignore = !1, this._delayedClicks[ee])) {
            const Me = this._delayedClicks[ee].evt,
              Pe = Ie.c.POINTERTAP,
              Be = new Ie.e(Pe, Me, this._currentPickResult);
            fe.onPointerObservable.hasObservers() && fe.onPointerObservable.hasSpecificMask(Pe) && fe.onPointerObservable.notifyObservers(Be, Pe), this._delayedClicks[ee] = null
          }
        }, this._initClickEvent = (ee, Me, Pe, Be) => {
          const fe = new Te;
          this._currentPickResult = null;
          let Ee = null,
            Ne = ee.hasSpecificMask(Ie.c.POINTERPICK) || Me.hasSpecificMask(Ie.c.POINTERPICK) || ee.hasSpecificMask(Ie.c.POINTERTAP) || Me.hasSpecificMask(Ie.c.POINTERTAP) || ee.hasSpecificMask(Ie.c.POINTERDOUBLETAP) || Me.hasSpecificMask(Ie.c.POINTERDOUBLETAP);
          !Ne && De && (Ee = this._initActionManager(Ee, fe), Ee && (Ne = Ee.hasPickTriggers));
          let Qe = !1;
          if (Ne = Ne && !this._isMultiTouchGesture, Ne) {
            const Ne = Pe.button;
            if (fe.hasSwiped = this._isPointerSwiping(), !fe.hasSwiped) {
              let Fe = !xe.ExclusiveDoubleClickMode;
              if (Fe || (Fe = !ee.hasSpecificMask(Ie.c.POINTERDOUBLETAP) && !Me.hasSpecificMask(Ie.c.POINTERDOUBLETAP), Fe && !De.HasSpecificTrigger(6) && (Ee = this._initActionManager(Ee, fe), Ee && (Fe = !Ee.hasSpecificTrigger(6)))), Fe)(Date.now() - this._previousStartingPointerTime > xe.DoubleClickDelay || Ne !== this._previousButtonPressed) && (fe.singleClick = !0, Be(fe, this._currentPickResult), Qe = !0);
              else {
                const ee = {
                  evt: Pe,
                  clickInfo: fe,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, Ne, fe, Be), xe.DoubleClickDelay)
                };
                this._delayedClicks[Ne] = ee
              }
              let ge = ee.hasSpecificMask(Ie.c.POINTERDOUBLETAP) || Me.hasSpecificMask(Ie.c.POINTERDOUBLETAP);
              !ge && De.HasSpecificTrigger(6) && (Ee = this._initActionManager(Ee, fe), Ee && (ge = Ee.hasSpecificTrigger(6))), ge && (Ne === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < xe.DoubleClickDelay && !this._doubleClickOccured ? (fe.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Ne, xe.ExclusiveDoubleClickMode ? (this._delayedClicks[Ne] && (clearTimeout(this._delayedClicks[Ne]?.timeoutId), this._delayedClicks[Ne] = null), Be(fe, this._previousPickResult)) : Be(fe, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, fe.RQ = !0, fe.ignore = !1, xe.ExclusiveDoubleClickMode && this._delayedClicks[Ne] && (clearTimeout(this._delayedClicks[Ne]?.timeoutId), this._delayedClicks[Ne] = null), Be(fe, this._currentPickResult)), Qe = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Ne))
            }
          }
          Qe || Be(fe, this._currentPickResult)
        }, this._onPointerMove = ee => {
          if (this._updatePointerPosition(ee), this._latestPointerMoveEvents.set(ee.pointerId, {
              event: ee,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > xe.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > xe.DragMovementThreshold), Ee.isPointerLock && Ee._verifyPointerLock(), this._checkPrePointerObservable(null, ee, ee.inputIndex >= ve.MouseWheelX && ee.inputIndex <= ve.MouseWheelZ ? Ie.c.POINTERWHEEL : Ie.c.POINTERMOVE)) return;
          if (!fe.cameraToUseForPointers && !fe.activeCamera) return;
          if (fe.skipPointerMovePicking) return void this._processPointerMove(new ie.e, ee);
          this._ensurePointerMovePredicate();
          const Me = fe._registeredActions > 0 || fe.constantlyUpdateMeshUnderPointer ? this._pickMove(ee) : null;
          this._processPointerMove(Me, ee)
        }, this._onPointerDown = ee => {
          const Me = this._activePointerIds.indexOf(-1);
          if (-1 === Me ? this._activePointerIds.push(ee.pointerId) : this._activePointerIds[Me] = ee.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, xe.ExclusiveDoubleClickMode)
            for (let Be = 0; Be < this._delayedClicks.length; Be++)
              if (this._delayedClicks[Be])
                if (ee.button === Be) clearTimeout(this._delayedClicks[Be]?.timeoutId);
                else {
                  const ee = this._delayedClicks[Be].clickInfo;
                  this._doubleClickOccured = !1, ee.singleClick = !0, ee.ignore = !1;
                  const Me = this._delayedClicks[Be].evt,
                    Pe = Ie.c.POINTERTAP,
                    Ee = new Ie.e(Pe, Me, this._currentPickResult);
                  fe.onPointerObservable.hasObservers() && fe.onPointerObservable.hasSpecificMask(Pe) && fe.onPointerObservable.notifyObservers(Ee, Pe), this._delayedClicks[Be] = null
                } if (this._updatePointerPosition(ee), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = ee.button), fe.preventDefaultOnPointerDown && Be && (ee.preventDefault(), Be.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, ee, Ie.c.POINTERDOWN)) return;
          if (!fe.cameraToUseForPointers && !fe.activeCamera) return;
          let Pe;
          this._pointerCaptures[ee.pointerId] = !0, fe.pointerDownPredicate || (fe.pointerDownPredicate = ee => ee.fO && ee.isVisible && ee.isReady() && ee.isEnabled() && (!fe.cameraToUseForPointers || 0 !== (fe.cameraToUseForPointers.layerMask & ee.layerMask))), this._pickedDownMesh = null, Pe = fe.skipPointerDownPicking || 0 === fe._registeredActions && !this._checkForPicking() && !fe.onPointerDown ? new ie.e : fe.ki(this._unTranslatedPointerX, this._unTranslatedPointerY, fe.pointerDownPredicate, fe.pointerDownFastCheck, fe.cameraToUseForPointers, fe.pointerDownTrianglePredicate), this._processPointerDown(Pe, ee)
        }, this._onPointerUp = ee => {
          const Me = this._activePointerIds.indexOf(ee.pointerId); - 1 !== Me && (this._activePointerIds[Me] = -1, this._activePointerIdsCount--, "touch" === ee.pointerType && this._latestPointerMoveEvents.delete(ee.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(ee), fe.preventDefaultOnPointerUp && Be && (ee.preventDefault(), Be.focus()), this._initClickEvent(fe.onPrePointerObservable, fe.onPointerObservable, ee, ((Me, Pe) => {
            if (fe.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !Me.ignore)) {
              if (this._checkPrePointerObservable(null, ee, Ie.c.POINTERUP)) return this._swipeButtonPressed === ee.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === ee.buttons && (this._pointerCaptures[ee.pointerId] = !1));
              Me.hasSwiped || (Me.singleClick && fe.onPrePointerObservable.hasSpecificMask(Ie.c.POINTERTAP) && this._checkPrePointerObservable(null, ee, Ie.c.POINTERTAP) && (this._skipPointerTap = !0), Me.RQ && fe.onPrePointerObservable.hasSpecificMask(Ie.c.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, ee, Ie.c.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[ee.pointerId] ? (0 === ee.buttons && (this._pointerCaptures[ee.pointerId] = !1), (fe.cameraToUseForPointers || fe.activeCamera) && (fe.pointerUpPredicate || (fe.pointerUpPredicate = ee => ee.fO && ee.isVisible && ee.isReady() && ee.isEnabled() && (!fe.cameraToUseForPointers || 0 !== (fe.cameraToUseForPointers.layerMask & ee.layerMask))), !this._meshPickProceed && (De && De.HasTriggers || this._checkForPicking() || fe.onPointerUp) && this._initActionManager(null, Me), Pe || (Pe = this._currentPickResult), this._processPointerUp(Pe, ee, Me), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === ee.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === ee.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = ee => {
          const Me = Je.d.KEYDOWN;
          if (fe.onPreKeyboardObservable.hasObservers()) {
            const Pe = new Je.g(Me, ee);
            if (fe.onPreKeyboardObservable.notifyObservers(Pe, Me), Pe.skipOnKeyboardObservable) return
          }
          if (fe.onKeyboardObservable.hasObservers()) {
            const Pe = new Je.j(Me, ee);
            fe.onKeyboardObservable.notifyObservers(Pe, Me)
          }
          fe.actionManager && fe.actionManager.processTrigger(14, de.CreateNewFromScene(fe, ee))
        }, this._onKeyUp = ee => {
          const Me = Je.d.KEYUP;
          if (fe.onPreKeyboardObservable.hasObservers()) {
            const Pe = new Je.g(Me, ee);
            if (fe.onPreKeyboardObservable.notifyObservers(Pe, Me), Pe.skipOnKeyboardObservable) return
          }
          if (fe.onKeyboardObservable.hasObservers()) {
            const Pe = new Je.j(Me, ee);
            fe.onKeyboardObservable.notifyObservers(Pe, Me)
          }
          fe.actionManager && fe.actionManager.processTrigger(15, de.CreateNewFromScene(fe, ee))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((Be => {
          Be.deviceType === be.Mouse ? Be.onInputChangedObservable.add((fe => {
            this._originMouseEvent = fe, fe.inputIndex === ve.LeftClick || fe.inputIndex === ve.MiddleClick || fe.inputIndex === ve.RightClick || fe.inputIndex === ve.BrowserBack || fe.inputIndex === ve.BrowserForward ? Me && 1 === Be.getInput(fe.inputIndex) ? this._onPointerDown(fe) : ee && 0 === Be.getInput(fe.inputIndex) && this._onPointerUp(fe) : Pe && (fe.inputIndex === ve.Move ? this._onPointerMove(fe) : fe.inputIndex !== ve.MouseWheelX && fe.inputIndex !== ve.MouseWheelY && fe.inputIndex !== ve.MouseWheelZ || this._onPointerMove(fe))
          })) : Be.deviceType === be.Touch ? Be.onInputChangedObservable.add((fe => {
            fe.inputIndex === ve.LeftClick && (Me && 1 === Be.getInput(fe.inputIndex) ? (this._onPointerDown(fe), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : ee && 0 === Be.getInput(fe.inputIndex) && (this._onPointerUp(fe), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), Pe && fe.inputIndex === ve.Move && this._onPointerMove(fe)
          })) : Be.deviceType === be.Keyboard && Be.onInputChangedObservable.add((ee => {
            "keydown" === ee.type ? this._onKeyDown(ee) : "keyup" === ee.type && this._onKeyUp(ee)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[Me] === ee && (!ee || !ee._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const fe = this._meshUnderPointerId[Me];
        let Ee;
        fe && (Ee = fe._getActionManagerForTrigger(10), Ee && Ee.processTrigger(10, new de(fe, this._pointerX, this._pointerY, ee, Be, {
          pointerId: Me
        }))), ee ? (this._meshUnderPointerId[Me] = ee, this._pointerOverMesh = ee, Ee = ee._getActionManagerForTrigger(9), Ee && Ee.processTrigger(9, new de(ee, this._pointerX, this._pointerY, ee, Be, {
          pointerId: Me,
          pickResult: Pe
        }))) : (delete this._meshUnderPointerId[Me], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: ee,
          pointerId: Me
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(ee) {
        this._pointerOverMesh === ee && (this._pointerOverMesh = null), this._pickedDownMesh === ee && (this._pickedDownMesh = null), this._pickedUpMesh === ee && (this._pickedUpMesh = null);
        for (const Me in this._meshUnderPointerId) this._meshUnderPointerId[Me] === ee && delete this._meshUnderPointerId[Me]
      }
    }
    xe.DragMovementThreshold = 10, xe.LongPressDelay = 500, xe.DoubleClickDelay = 300, xe.ExclusiveDoubleClickMode = !1;
    var He = Pe(42955),
      qe = Pe(39674),
      ze = Pe(40247);
    class pe {
      static get UniqueId() {
        const ee = this._UniqueIdCounter;
        return this._UniqueIdCounter++, ee
      }
    }
    pe._UniqueIdCounter = 1;
    var ce = Pe(43056),
      je = Pe(43197),
      se = Pe(39564);
    class he {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var te, eM, MM, PM, BM, fM, EM, NM, QM, FM, gM, UM, KM, kM, iM, dM, mM, OM, RM, uM, ZM, SM, rM, IM, DM, bM, vM, nM, AM, aM, oM, wM, JM, XM, lM, GM, VM, yM, LM, CM, WM, YM, TM, xM, HM, qM, zM, pM, cM, jM, sM, hM, tM, eP = Pe(41287),
      MP = Pe(39593);
    const PP = new Ue.x,
      BP = new Ue.x;
    var fP;
    ! function(ee) {
      ee[ee.BackwardCompatible = 0] = "BackwardCompatible", ee[ee.Intermediate = 1] = "Intermediate", ee[ee.Aggressive = 2] = "Aggressive"
    }(fP || (fP = {}));
    class EP {
      static DefaultMaterialFactory(ee) {
        throw (0, re.j)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, re.j)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(ee) {
        ee !== this._clearColor && (this._clearColor = ee, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(ee) {
        if (ee !== this._performancePriority) {
          switch (this._performancePriority = ee, ee) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(ee)
        }
      }
      set forceWireframe(ee) {
        this._forceWireframe !== ee && (this._forceWireframe = ee, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(ee) {
        this._skipFrustumClipping !== ee && (this._skipFrustumClipping = ee)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(ee) {
        this._forcePointsCloud !== ee && (this._forcePointsCloud = ee, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(ee) {
        this._environmentTexture !== ee && (this._environmentTexture = ee, this.onEnvironmentTextureChangedObservable.notifyObservers(ee), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let ee = [];
        ee = ee.concat(this.meshes), ee = ee.concat(this.lights), ee = ee.concat(this.cameras), ee = ee.concat(this.transformNodes);
        for (const Me of this.skeletons) ee = ee.concat(Me.bones);
        return ee
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(ee) {
        this._animationPropertiesOverride = ee
      }
      set onDispose(ee) {
        this._onDisposeObserver && this.zW.remove(this._onDisposeObserver), this._onDisposeObserver = this.zW.add(ee)
      }
      set beforeRender(ee) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), ee && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ee))
      }
      set afterRender(ee) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), ee && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(ee))
      }
      set beforeCameraRender(ee) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(ee)
      }
      set afterCameraRender(ee) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(ee)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(ee) {
        this._pointerPickingConfiguration.pointerDownPredicate = ee
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(ee) {
        this._pointerPickingConfiguration.pointerUpPredicate = ee
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(ee) {
        this._pointerPickingConfiguration.pointerMovePredicate = ee
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(ee) {
        this._pointerPickingConfiguration.pointerDownFastCheck = ee
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(ee) {
        this._pointerPickingConfiguration.pointerUpFastCheck = ee
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(ee) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = ee
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(ee) {
        this._pointerPickingConfiguration.skipPointerMovePicking = ee
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(ee) {
        this._pointerPickingConfiguration.skipPointerDownPicking = ee
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(ee) {
        this._pointerPickingConfiguration.skipPointerUpPicking = ee
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return xe.DragMovementThreshold
      }
      static set DragMovementThreshold(ee) {
        xe.DragMovementThreshold = ee
      }
      static get LongPressDelay() {
        return xe.LongPressDelay
      }
      static set LongPressDelay(ee) {
        xe.LongPressDelay = ee
      }
      static get DoubleClickDelay() {
        return xe.DoubleClickDelay
      }
      static set DoubleClickDelay(ee) {
        xe.DoubleClickDelay = ee
      }
      static get ExclusiveDoubleClickMode() {
        return xe.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(ee) {
        xe.ExclusiveDoubleClickMode = ee
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? Ue.v.ZeroReadOnly
      }
      bindEyePosition(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Be = this._eyePosition,
          fe = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          Ee = this.floatingOriginOffset,
          Ne = PP.set(Be.x, Be.y, Be.z, fe ? -1 : 1),
          Qe = Ne.subtractFromFloatsToRef(Ee.x, Ee.y, Ee.z, 0, BP);
        return ee && (Pe ? ee.setFloat3(Me, Qe.x, Qe.y, Qe.z) : ee.setVector4(Me, Qe)), Ne
      }
      finalizeSceneUbo() {
        const ee = this.getSceneUniformBuffer(),
          Me = this.bindEyePosition(null),
          Pe = this.floatingOriginOffset;
        return ee.updateFloat4("vEyePosition", Me.x - Pe.x, Me.y - Pe.y, Me.z - Pe.z, Me.w), ee.update(), ee
      }
      set useRightHandedSystem(ee) {
        this._useRightHandedSystem !== ee && (this._useRightHandedSystem = ee, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(ee) {
        this._currentStepId = ee
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(ee) {
        this._fogEnabled !== ee && (this._fogEnabled = ee, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(ee) {
        this._fogMode !== ee && (this._fogMode = ee, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(ee) {
        this._shadowsEnabled !== ee && (this._shadowsEnabled = ee, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(ee) {
        this._lightsEnabled !== ee && (this._lightsEnabled = ee, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(ee) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), ee && (this._unObserveActiveCameras = (0, se.f)(ee, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = ee
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(ee) {
        ee !== this._activeCamera && (this._activeCamera = ee, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return EP.DefaultMaterialFactory !== EP._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = EP.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(ee) {
        this._defaultMaterial = ee
      }
      set texturesEnabled(ee) {
        this._texturesEnabled !== ee && (this._texturesEnabled = ee, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(ee) {
        if (this._frameGraph) return this._frameGraph = ee, void(ee || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = ee, ee && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(ee) {
        this._skeletonsEnabled !== ee && (this._skeletonsEnabled = ee, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = EP.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const ee of this._transientComponents) ee.register();
          this._transientComponents.length = 0
        }
      }
      kEe(ee) {
        this._components.push(ee), this._transientComponents.push(ee);
        const Me = ee;
        Me.addFromContainer && Me.serialize && this._serializableComponents.push(Me)
      }
      _getComponent(ee) {
        for (const Me of this._components)
          if (Me.name === ee) return Me;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(ee, Me) {
        this._inputManager = new xe(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new qe.c(.2, .2, .3, 1), this.onClearColorChangedObservable = new Ne.d, this.ambientColor = new qe.b(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new Ne.d, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.GJ = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.zW = new Ne.d, this._onDisposeObserver = null, this.onBeforeRenderObservable = new Ne.d, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new Ne.d, this.onAfterRenderCameraObservable = new Ne.d, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new Ne.d, this.onAfterAnimationsObservable = new Ne.d, this.onBeforeDrawPhaseObservable = new Ne.d, this.onAfterDrawPhaseObservable = new Ne.d, this.onReadyObservable = new Ne.d, this.onBeforeCameraRenderObservable = new Ne.d, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new Ne.d, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new Ne.d, this.onAfterActiveMeshesEvaluationObservable = new Ne.d, this.onBeforeParticlesRenderingObservable = new Ne.d, this.onAfterParticlesRenderingObservable = new Ne.d, this.onDataLoadedObservable = new Ne.d, this.onNewCameraAddedObservable = new Ne.d, this.onCameraRemovedObservable = new Ne.d, this.onNewLightAddedObservable = new Ne.d, this.onLightRemovedObservable = new Ne.d, this.onNewGeometryAddedObservable = new Ne.d, this.onGeometryRemovedObservable = new Ne.d, this.onNewTransformNodeAddedObservable = new Ne.d, this.onTransformNodeRemovedObservable = new Ne.d, this.onNewMeshAddedObservable = new Ne.d, this.onMeshRemovedObservable = new Ne.d, this.onNewSkeletonAddedObservable = new Ne.d, this.onSkeletonRemovedObservable = new Ne.d, this.onNewParticleSystemAddedObservable = new Ne.d, this.onParticleSystemRemovedObservable = new Ne.d, this.onNewAnimationGroupAddedObservable = new Ne.d, this.onAnimationGroupRemovedObservable = new Ne.d, this.onNewMaterialAddedObservable = new Ne.d, this.onNewMultiMaterialAddedObservable = new Ne.d, this.onMaterialRemovedObservable = new Ne.d, this.onMultiMaterialRemovedObservable = new Ne.d, this.onNewTextureAddedObservable = new Ne.d, this.onTextureRemovedObservable = new Ne.d, this.onNewFrameGraphAddedObservable = new Ne.d, this.onFrameGraphRemovedObservable = new Ne.d, this.onNewObjectRendererAddedObservable = new Ne.d, this.onObjectRendererRemovedObservable = new Ne.d, this.onNewPostProcessAddedObservable = new Ne.d, this.onPostProcessRemovedObservable = new Ne.d, this.onNewEffectLayerAddedObservable = new Ne.d, this.onEffectLayerRemovedObservable = new Ne.d, this.onBeforeRenderTargetsRenderObservable = new Ne.d, this.onAfterRenderTargetsRenderObservable = new Ne.d, this.onBeforeStepObservable = new Ne.d, this.onAfterStepObservable = new Ne.d, this.onActiveCameraChanged = new Ne.d, this.onActiveCamerasChanged = new Ne.d, this.onBeforeRenderingGroupObservable = new Ne.d, this.onAfterRenderingGroupObservable = new Ne.d, this.onMeshImportedObservable = new Ne.d, this.onAnimationFileImportedObservable = new Ne.d, this.onEnvironmentTextureChangedObservable = new Ne.d, this.onMeshUnderPointerUpdatedObservable = new Ne.d, this._registeredForLateAnimationBindings = new Qe.c(256), this._pointerPickingConfiguration = new he, this.onPrePointerObservable = new Ne.d, this.onPointerObservable = new Ne.d, this.onPreKeyboardObservable = new Ne.d, this.onKeyboardObservable = new Ne.d, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = EP.FOGMODE_NONE, this.fogColor = new qe.b(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.Mq = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new Ue.v(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new Qe.c(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new He.b, this._activeIndices = new He.b, this._activeParticles = new He.b, this._activeBones = new He.b, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new Qe.g(256), this._processedMaterials = new Qe.g(256), this._renderTargets = new Qe.c(256), this._materialsRenderTargets = new Qe.c(256), this._activeParticleSystems = new Qe.g(256), this._activeSkeletons = new Qe.c(32), this._softwareSkinnedMeshes = new Qe.c(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = Ue.e.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = ue.h.Create(), this._beforeClearStage = ue.h.Create(), this._beforeRenderTargetClearStage = ue.h.Create(), this._gatherRenderTargetsStage = ue.h.Create(), this._gatherActiveCameraRenderTargetsStage = ue.h.Create(), this._isReadyForMeshStage = ue.h.Create(), this._beforeEvaluateActiveMeshStage = ue.h.Create(), this._evaluateSubMeshStage = ue.h.Create(), this._preActiveMeshStage = ue.h.Create(), this._cameraDrawRenderTargetStage = ue.h.Create(), this._beforeCameraDrawStage = ue.h.Create(), this._beforeRenderTargetDrawStage = ue.h.Create(), this._beforeRenderingGroupDrawStage = ue.h.Create(), this._beforeRenderingMeshStage = ue.h.Create(), this._afterRenderingMeshStage = ue.h.Create(), this._afterRenderingGroupDrawStage = ue.h.Create(), this._afterCameraDrawStage = ue.h.Create(), this._afterCameraPostProcessStage = ue.h.Create(), this._afterRenderTargetDrawStage = ue.h.Create(), this._afterRenderTargetPostProcessStage = ue.h.Create(), this._afterRenderStage = ue.h.Create(), this._pointerMoveStage = ue.h.Create(), this._pointerDownStage = ue.h.Create(), this._pointerUpStage = ue.h.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new Ne.d, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const Pe = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...Me
        };
        this.defaultCameraLayerMask = Pe.defaultCameraLayerMask, this.defaultRenderableLayerMask = Pe.defaultRenderableLayerMask, ee = this._engine = ee || Se.c.LastCreatedEngine, Pe.virtual ? ee._virtualScenes.push(this) : (Se.c._LastCreatedScene = this, ee.scenes.push(this)), (ee.getCreationOptions().useLargeWorldRendering || Me?.useFloatingOrigin) && ((0, Oe.f)(), this._floatingOriginScene = this, Oe.b.oW = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new Re.d(this), me.c && (this.postProcessManager = new me.c(this)), (0, Ze.i)() && this.attachControl(), this._createUbo(), Ke.e && (this._imageProcessingConfiguration = new Ke.e), this.setDefaultCandidateProviders(), Pe.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = Pe.useMaterialMeshMap, this.useClonedMeshMap = Pe.useClonedMeshMap, Me && Me.virtual || ee.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(ee) {
        return this._defaultSubMeshCandidates.data = ee.aJ, this._defaultSubMeshCandidates.length = ee.aJ.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = ee => this._getDefaultSubMeshCandidates(ee), this.getIntersectingSubMeshCandidates = (ee, Me) => this._getDefaultSubMeshCandidates(ee), this.getCollidingSubMeshCandidates = (ee, Me) => this._getDefaultSubMeshCandidates(ee)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(ee) {
        this._inputManager.pointerX = ee
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(ee) {
        this._inputManager.pointerY = ee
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
      isCachedMaterialInvalid(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== Me || this._cachedMaterial !== ee || this._cachedVisibility !== Pe
      }
      xd() {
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
      simulatePointerMove(ee, Me) {
        return this._inputManager.simulatePointerMove(ee, Me), this
      }
      simulatePointerDown(ee, Me) {
        return this._inputManager.simulatePointerDown(ee, Me), this
      }
      simulatePointerUp(ee, Me, Pe) {
        return this._inputManager.simulatePointerUp(ee, Me, Pe), this
      }
      isPointerCaptured() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(ee)
      }
      attachControl() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(ee, Me, Pe)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let ee, Me = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const Pe = this.xd(),
          Be = Pe.currentRenderPassId;
        Pe.currentRenderPassId = this.activeCamera?.renderPassId ?? Be;
        let fe = !0;
        for (this._pendingData.length > 0 && (fe = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && fe && (fe = this.depthPeelingRenderer.isReady()), Me && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), ee = 0; ee < this.meshes.length; ee++) {
          const Be = this.meshes[ee];
          if (!Be.aJ || 0 === Be.aJ.length) continue;
          if (!Be.isReady(!0)) {
            fe = !1;
            continue
          }
          const Ee = Be.hasThinInstances || "InstancedMesh" === Be.getClassName() || "InstancedLinesMesh" === Be.getClassName() || Pe.getCaps().instancedArrays && Be.instances.length > 0;
          for (let ee = 0, Me = this._isReadyForMeshStage; ee < Me.length; ee++) {
            Me[ee].action(Be, Ee) || (fe = !1)
          }
          if (!Me) continue;
          const Ne = Be.material || this.defaultMaterial;
          if (Ne)
            if (Ne._storeEffectOnSubMeshes)
              for (const ee of Be.aJ) {
                const Me = ee.jd();
                Me && Me.hasRenderTargetTextures && null != Me.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Me) && (this._processedMaterials.push(Me), this._materialsRenderTargets.concatWithNoDuplicate(Me.getRenderTargetTextures()))
              } else Ne.hasRenderTargetTextures && null != Ne.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Ne) && (this._processedMaterials.push(Ne), this._materialsRenderTargets.concatWithNoDuplicate(Ne.getRenderTargetTextures()))
        }
        if (Me) {
          for (ee = 0; ee < this._materialsRenderTargets.length; ++ee) {
            this._materialsRenderTargets.data[ee].isReadyForRendering() || (fe = !1)
          }
          for (ee = 0; ee < this.customRenderTargets.length; ++ee) {
            this.customRenderTargets[ee].isReadyForRendering() || (fe = !1)
          }
        }
        for (ee = 0; ee < this.geometries.length; ee++) {
          2 === this.geometries[ee].delayLoadState && (fe = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const Ee of this.activeCameras) Ee.isReady(!0) || (fe = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (fe = !1));
        for (const Ee of this.GJ) Ee.isReady() || (fe = !1);
        if (this.proceduralTexturesEnabled)
          for (const Ee of this.proceduralTextures) Ee.isReady() || (fe = !1);
        if (this.layers)
          for (const Ee of this.layers) Ee.isReady() || (fe = !1);
        if (this.effectLayers)
          for (const Ee of this.effectLayers) Ee.isLayerReady() || (fe = !1);
        for (const Ee of this._isReadyChecks) Ee.isReady() || (fe = !1);
        return Pe.areAllEffectsReady() || (fe = !1), Pe.currentRenderPassId = Be, fe
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(ee) {
        this.onBeforeRenderObservable.add(ee)
      }
      unregisterBeforeRender(ee) {
        this.onBeforeRenderObservable.removeCallback(ee)
      }
      registerAfterRender(ee) {
        this.onAfterRenderObservable.add(ee)
      }
      unregisterAfterRender(ee) {
        this.onAfterRenderObservable.removeCallback(ee)
      }
      _executeOnceBeforeRender(ee) {
        const Me = () => {
          ee(), setTimeout((() => {
            this.unregisterBeforeRender(Me)
          }))
        };
        this.registerBeforeRender(Me)
      }
      executeOnceBeforeRender(ee, Me) {
        void 0 !== Me ? setTimeout((() => {
          this._executeOnceBeforeRender(ee)
        }), Me) : this._executeOnceBeforeRender(ee)
      }
      addPendingData(ee) {
        this._pendingData.push(ee)
      }
      removePendingData(ee) {
        const Me = this.isLoading,
          Pe = this._pendingData.indexOf(ee); - 1 !== Pe && this._pendingData.splice(Pe, 1), Me && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(ee) {
        -1 === this._isReadyChecks.indexOf(ee) && this._isReadyChecks.push(ee)
      }
      removeIsReadyCheck(ee) {
        const Me = this._isReadyChecks.indexOf(ee); - 1 !== Me && this._isReadyChecks.splice(Me, 1)
      }
      executeWhenReady(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(ee), null === this._executeWhenReadyTimeoutId && this._checkIsReady(Me)
      }
      async whenReadyAsync() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((Me => {
          this.executeWhenReady((() => {
            Me()
          }), ee)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = Ee.d.Now;
        else if (this.onReadyTimeoutDuration > 0 && Ee.d.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(ee)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(ee)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = Ee.d.Now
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
      setTransformMatrix(ee, Me, Pe, Be) {
        this._multiviewSceneUboIsActive = !!(Pe && Be && this._multiviewSceneUbo), this._viewUpdateFlag === ee.updateFlag && this._projectionUpdateFlag === Me.updateFlag || (this._viewUpdateFlag = ee.updateFlag, this._projectionUpdateFlag = Me.updateFlag, this._viewMatrix = ee, this._projectionMatrix = Me, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new Ue.e), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? ze.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = ze.d.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(Pe, Be) : this._sceneUbo.useUbo && (this._sceneUbo.pMe("viewProjection", this._transformMatrix), this._sceneUbo.pMe("view", this._viewMatrix), this._sceneUbo.pMe("projection", this._projectionMatrix), this._sceneUbo.pMe("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(ee, Me) {
        const Pe = "boolean" === typeof Me ? Me : Me?.trackUBOsInFrame,
          Be = new ke.c(this._engine, void 0, !1, ee ?? "PO", void 0, Pe);
        return Be.addUniform("viewProjection", 16), Be.addUniform("view", 16), Be.addUniform("projection", 16), Be.addUniform("vEyePosition", 4), Be.addUniform("inverseProjection", 16), Be
      }
      setSceneUniformBuffer(ee) {
        this._sceneUbo = ee, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : Ue.v.ZeroReadOnly
      }
      getUniqueId() {
        return pe.UniqueId
      }
      JEe(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(ee), ee._resyncLightSources(), ee.parent || ee._addToSceneRootNodes(), fe.e.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(ee)
          })), Me)) {
          const Me = ee.getChildMeshes();
          for (const ee of Me) this.JEe(ee)
        }
      }
      FY(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Pe = this.meshes.indexOf(ee);
        if (-1 !== Pe && (this.meshes.splice(Pe, 1), ee.parent || ee._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(ee), this.onMeshRemovedObservable.notifyObservers(ee), Me) {
          const Me = ee.getChildMeshes();
          for (const ee of Me) this.FY(ee)
        }
        return Pe
      }
      addTransformNode(ee) {
        this._blockEntityCollection || ee.oW() === this && -1 !== ee._indexInSceneTransformNodesArray || (ee._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(ee), ee.parent || ee._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(ee))
      }
      removeTransformNode(ee) {
        const Me = ee._indexInSceneTransformNodesArray;
        if (-1 !== Me) {
          if (Me !== this.transformNodes.length - 1) {
            const ee = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[Me] = ee, ee._indexInSceneTransformNodesArray = Me
          }
          ee._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), ee.parent || ee._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(ee), Me
      }
      removeSkeleton(ee) {
        const Me = this.skeletons.indexOf(ee);
        return -1 !== Me && (this.skeletons.splice(Me, 1), this.onSkeletonRemovedObservable.notifyObservers(ee), this._executeActiveContainerCleanup(this._activeSkeletons)), Me
      }
      removeMorphTargetManager(ee) {
        const Me = this.morphTargetManagers.indexOf(ee);
        return -1 !== Me && this.morphTargetManagers.splice(Me, 1), Me
      }
      removeLight(ee) {
        const Me = this.lights.indexOf(ee);
        if (-1 !== Me) {
          for (const Me of this.meshes) Me._removeLightSource(ee, !1);
          this.lights.splice(Me, 1), this.sortLightsByPriority(), ee.parent || ee._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(ee)
        }
        return Me
      }
      removeCamera(ee) {
        const Me = this.cameras.indexOf(ee);
        if (-1 !== Me && (this.cameras.splice(Me, 1), ee.parent || ee._removeFromSceneRootNodes()), this.activeCameras) {
          const Me = this.activeCameras.indexOf(ee); - 1 !== Me && this.activeCameras.splice(Me, 1)
        }
        return this.activeCamera === ee && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(ee), Me
      }
      removeParticleSystem(ee) {
        const Me = this.GJ.indexOf(ee);
        return -1 !== Me && (this.GJ.splice(Me, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(ee), Me
      }
      removeAnimation(ee) {
        const Me = this.animations.indexOf(ee);
        return -1 !== Me && this.animations.splice(Me, 1), Me
      }
      stopAnimation(ee, Me, Pe) {}
      removeAnimationGroup(ee) {
        const Me = this.animationGroups.indexOf(ee);
        return -1 !== Me && this.animationGroups.splice(Me, 1), this.onAnimationGroupRemovedObservable.notifyObservers(ee), Me
      }
      removeMultiMaterial(ee) {
        const Me = this.multiMaterials.indexOf(ee);
        return -1 !== Me && this.multiMaterials.splice(Me, 1), this.onMultiMaterialRemovedObservable.notifyObservers(ee), Me
      }
      removeMaterial(ee) {
        const Me = ee._indexInSceneMaterialArray;
        if (-1 !== Me && Me < this.materials.length) {
          if (Me !== this.materials.length - 1) {
            const ee = this.materials[this.materials.length - 1];
            this.materials[Me] = ee, ee._indexInSceneMaterialArray = Me
          }
          ee._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(ee), Me
      }
      removeActionManager(ee) {
        const Me = this.actionManagers.indexOf(ee);
        return -1 !== Me && this.actionManagers.splice(Me, 1), Me
      }
      removeTexture(ee) {
        const Me = this.textures.indexOf(ee);
        return -1 !== Me && this.textures.splice(Me, 1), this.onTextureRemovedObservable.notifyObservers(ee), Me
      }
      removeFrameGraph(ee) {
        const Me = this.frameGraphs.indexOf(ee);
        return -1 !== Me && this.frameGraphs.splice(Me, 1), this.onFrameGraphRemovedObservable.notifyObservers(ee), Me
      }
      removeObjectRenderer(ee) {
        const Me = this.objectRenderers.indexOf(ee);
        return -1 !== Me && this.objectRenderers.splice(Me, 1), this.onObjectRendererRemovedObservable.notifyObservers(ee), Me
      }
      removePostProcess(ee) {
        const Me = this.postProcesses.indexOf(ee);
        return -1 !== Me && this.postProcesses.splice(Me, 1), this.onPostProcessRemovedObservable.notifyObservers(ee), Me
      }
      removeEffectLayer(ee) {
        const Me = this.effectLayers.indexOf(ee);
        return -1 !== Me && this.effectLayers.splice(Me, 1), this.onEffectLayerRemovedObservable.notifyObservers(ee), Me
      }
      addLight(ee) {
        if (!this._blockEntityCollection) {
          this.lights.push(ee), this.sortLightsByPriority(), ee.parent || ee._addToSceneRootNodes();
          for (const Me of this.meshes) - 1 === Me.lightSources.indexOf(ee) && (Me.lightSources.push(ee), Me._resyncLightSources());
          fe.e.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(ee)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(je.e.CompareLightsPriority)
      }
      addCamera(ee) {
        this._blockEntityCollection || (this.cameras.push(ee), fe.e.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(ee)
        })), ee.parent || ee._addToSceneRootNodes())
      }
      addSkeleton(ee) {
        this._blockEntityCollection || (this.skeletons.push(ee), fe.e.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(ee)
        })))
      }
      addParticleSystem(ee) {
        this._blockEntityCollection || (this.GJ.push(ee), fe.e.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(ee)
        })))
      }
      addAnimation(ee) {
        this._blockEntityCollection || this.animations.push(ee)
      }
      addAnimationGroup(ee) {
        this._blockEntityCollection || (this.animationGroups.push(ee), fe.e.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(ee)
        })))
      }
      addMultiMaterial(ee) {
        this._blockEntityCollection || (this.multiMaterials.push(ee), fe.e.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(ee)
        })))
      }
      addMaterial(ee) {
        this._blockEntityCollection || ee.oW() === this && -1 !== ee._indexInSceneMaterialArray || (ee._indexInSceneMaterialArray = this.materials.length, this.materials.push(ee), fe.e.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(ee)
        })))
      }
      addMorphTargetManager(ee) {
        this._blockEntityCollection || this.morphTargetManagers.push(ee)
      }
      addGeometry(ee) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[ee.uniqueId] = this.geometries.length), this.geometries.push(ee))
      }
      addActionManager(ee) {
        this.actionManagers.push(ee)
      }
      addTexture(ee) {
        this._blockEntityCollection || (this.textures.push(ee), this.onNewTextureAddedObservable.notifyObservers(ee))
      }
      addFrameGraph(ee) {
        this.frameGraphs.push(ee), fe.e.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(ee)
        }))
      }
      addObjectRenderer(ee) {
        this.objectRenderers.push(ee), fe.e.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(ee)
        }))
      }
      addPostProcess(ee) {
        this._blockEntityCollection || (this.postProcesses.push(ee), fe.e.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(ee)
        })))
      }
      addEffectLayer(ee) {
        this._blockEntityCollection || (this.effectLayers.push(ee), fe.e.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(ee)
        })))
      }
      switchActiveCamera(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = ee, Me && ee.attachControl())
      }
      setActiveCameraById(ee) {
        const Me = this.getCameraById(ee);
        return Me ? (this.activeCamera = Me, Me) : null
      }
      setActiveCameraByName(ee) {
        const Me = this.getCameraByName(ee);
        return Me ? (this.activeCamera = Me, Me) : null
      }
      getAnimationGroupByName(ee) {
        for (let Me = 0; Me < this.animationGroups.length; Me++)
          if (this.animationGroups[Me].name === ee) return this.animationGroups[Me];
        return null
      }
      _getMaterial(ee, Me) {
        for (let Pe = 0; Pe < this.materials.length; Pe++) {
          const ee = this.materials[Pe];
          if (Me(ee)) return ee
        }
        if (ee)
          for (let Pe = 0; Pe < this.multiMaterials.length; Pe++) {
            const ee = this.multiMaterials[Pe];
            if (Me(ee)) return ee
          }
        return null
      }
      getMaterialByUniqueID(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(ee, Me)
      }
      getMaterialByUniqueId(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Me, (Me => Me.uniqueId === ee))
      }
      getMaterialById(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Me, (Me => Me.id === ee))
      }
      getMaterialByName(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Me, (Me => Me.name === ee))
      }
      getLastMaterialById(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let Pe = this.materials.length - 1; Pe >= 0; Pe--)
          if (this.materials[Pe].id === ee) return this.materials[Pe];
        if (Me)
          for (let Pe = this.multiMaterials.length - 1; Pe >= 0; Pe--)
            if (this.multiMaterials[Pe].id === ee) return this.multiMaterials[Pe];
        return null
      }
      getTextureByUniqueId(ee) {
        for (let Me = 0; Me < this.textures.length; Me++)
          if (this.textures[Me].uniqueId === ee) return this.textures[Me];
        return null
      }
      getTextureByName(ee) {
        for (let Me = 0; Me < this.textures.length; Me++)
          if (this.textures[Me].name === ee) return this.textures[Me];
        return null
      }
      getCameraById(ee) {
        for (let Me = 0; Me < this.cameras.length; Me++)
          if (this.cameras[Me].id === ee) return this.cameras[Me];
        return null
      }
      getCameraByUniqueId(ee) {
        for (let Me = 0; Me < this.cameras.length; Me++)
          if (this.cameras[Me].uniqueId === ee) return this.cameras[Me];
        return null
      }
      getCameraByName(ee) {
        for (let Me = 0; Me < this.cameras.length; Me++)
          if (this.cameras[Me].name === ee) return this.cameras[Me];
        return null
      }
      getBoneById(ee) {
        for (let Me = 0; Me < this.skeletons.length; Me++) {
          const Pe = this.skeletons[Me];
          for (let Me = 0; Me < Pe.bones.length; Me++)
            if (Pe.bones[Me].id === ee) return Pe.bones[Me]
        }
        return null
      }
      getBoneByName(ee) {
        for (let Me = 0; Me < this.skeletons.length; Me++) {
          const Pe = this.skeletons[Me];
          for (let Me = 0; Me < Pe.bones.length; Me++)
            if (Pe.bones[Me].name === ee) return Pe.bones[Me]
        }
        return null
      }
      getLightByName(ee) {
        for (let Me = 0; Me < this.lights.length; Me++)
          if (this.lights[Me].name === ee) return this.lights[Me];
        return null
      }
      getLightById(ee) {
        for (let Me = 0; Me < this.lights.length; Me++)
          if (this.lights[Me].id === ee) return this.lights[Me];
        return null
      }
      getLightByUniqueId(ee) {
        for (let Me = 0; Me < this.lights.length; Me++)
          if (this.lights[Me].uniqueId === ee) return this.lights[Me];
        return null
      }
      getParticleSystemById(ee) {
        for (let Me = 0; Me < this.GJ.length; Me++)
          if (this.GJ[Me].id === ee) return this.GJ[Me];
        return null
      }
      getGeometryById(ee) {
        for (let Me = 0; Me < this.geometries.length; Me++)
          if (this.geometries[Me].id === ee) return this.geometries[Me];
        return null
      }
      _getGeometryByUniqueId(ee) {
        if (this._geometriesByUniqueId) {
          const Me = this._geometriesByUniqueId[ee];
          if (void 0 !== Me) return this.geometries[Me]
        } else
          for (let Me = 0; Me < this.geometries.length; Me++)
            if (this.geometries[Me].uniqueId === ee) return this.geometries[Me];
        return null
      }
      getFrameGraphByName(ee) {
        for (let Me = 0; Me < this.frameGraphs.length; Me++)
          if (this.frameGraphs[Me].name === ee) return this.frameGraphs[Me];
        return null
      }
      pushGeometry(ee, Me) {
        return !(!Me && this._getGeometryByUniqueId(ee.uniqueId)) && (this.addGeometry(ee), fe.e.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(ee)
        })), !0)
      }
      removeGeometry(ee) {
        let Me;
        if (this._geometriesByUniqueId) {
          if (Me = this._geometriesByUniqueId[ee.uniqueId], void 0 === Me) return !1
        } else if (Me = this.geometries.indexOf(ee), Me < 0) return !1;
        if (Me !== this.geometries.length - 1) {
          const ee = this.geometries[this.geometries.length - 1];
          ee && (this.geometries[Me] = ee, this._geometriesByUniqueId && (this._geometriesByUniqueId[ee.uniqueId] = Me))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[ee.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(ee), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(ee) {
        for (let Me = 0; Me < this.meshes.length; Me++)
          if (this.meshes[Me].id === ee) return this.meshes[Me];
        return null
      }
      getMeshesById(ee) {
        return this.meshes.filter((function(Me) {
          return Me.id === ee
        }))
      }
      getTransformNodeById(ee) {
        for (let Me = 0; Me < this.transformNodes.length; Me++)
          if (this.transformNodes[Me].id === ee) return this.transformNodes[Me];
        return null
      }
      getTransformNodeByUniqueId(ee) {
        for (let Me = 0; Me < this.transformNodes.length; Me++)
          if (this.transformNodes[Me].uniqueId === ee) return this.transformNodes[Me];
        return null
      }
      getTransformNodesById(ee) {
        return this.transformNodes.filter((function(Me) {
          return Me.id === ee
        }))
      }
      getMeshByUniqueId(ee) {
        for (let Me = 0; Me < this.meshes.length; Me++)
          if (this.meshes[Me].uniqueId === ee) return this.meshes[Me];
        return null
      }
      getLastMeshById(ee) {
        for (let Me = this.meshes.length - 1; Me >= 0; Me--)
          if (this.meshes[Me].id === ee) return this.meshes[Me];
        return null
      }
      getLastTransformNodeById(ee) {
        for (let Me = this.transformNodes.length - 1; Me >= 0; Me--)
          if (this.transformNodes[Me].id === ee) return this.transformNodes[Me];
        return null
      }
      getLastEntryById(ee) {
        let Me;
        for (Me = this.meshes.length - 1; Me >= 0; Me--)
          if (this.meshes[Me].id === ee) return this.meshes[Me];
        for (Me = this.transformNodes.length - 1; Me >= 0; Me--)
          if (this.transformNodes[Me].id === ee) return this.transformNodes[Me];
        for (Me = this.cameras.length - 1; Me >= 0; Me--)
          if (this.cameras[Me].id === ee) return this.cameras[Me];
        for (Me = this.lights.length - 1; Me >= 0; Me--)
          if (this.lights[Me].id === ee) return this.lights[Me];
        for (Me = this.skeletons.length - 1; Me >= 0; Me--) {
          const Pe = this.skeletons[Me];
          for (let Me = Pe.bones.length - 1; Me >= 0; Me--)
            if (Pe.bones[Me].id === ee) return Pe.bones[Me]
        }
        return null
      }
      getNodeById(ee) {
        const Me = this.getMeshById(ee);
        if (Me) return Me;
        const Pe = this.getTransformNodeById(ee);
        if (Pe) return Pe;
        const Be = this.getLightById(ee);
        if (Be) return Be;
        const fe = this.getCameraById(ee);
        if (fe) return fe;
        const Ee = this.getBoneById(ee);
        return Ee || null
      }
      getNodeByName(ee) {
        const Me = this.getMeshByName(ee);
        if (Me) return Me;
        const Pe = this.getTransformNodeByName(ee);
        if (Pe) return Pe;
        const Be = this.getLightByName(ee);
        if (Be) return Be;
        const fe = this.getCameraByName(ee);
        if (fe) return fe;
        const Ee = this.getBoneByName(ee);
        return Ee || null
      }
      getMeshByName(ee) {
        for (let Me = 0; Me < this.meshes.length; Me++)
          if (this.meshes[Me].name === ee) return this.meshes[Me];
        return null
      }
      getTransformNodeByName(ee) {
        for (let Me = 0; Me < this.transformNodes.length; Me++)
          if (this.transformNodes[Me].name === ee) return this.transformNodes[Me];
        return null
      }
      getLastSkeletonById(ee) {
        for (let Me = this.skeletons.length - 1; Me >= 0; Me--)
          if (this.skeletons[Me].id === ee) return this.skeletons[Me];
        return null
      }
      getSkeletonByUniqueId(ee) {
        for (let Me = 0; Me < this.skeletons.length; Me++)
          if (this.skeletons[Me].uniqueId === ee) return this.skeletons[Me];
        return null
      }
      getSkeletonById(ee) {
        for (let Me = 0; Me < this.skeletons.length; Me++)
          if (this.skeletons[Me].id === ee) return this.skeletons[Me];
        return null
      }
      getSkeletonByName(ee) {
        for (let Me = 0; Me < this.skeletons.length; Me++)
          if (this.skeletons[Me].name === ee) return this.skeletons[Me];
        return null
      }
      getMorphTargetManagerById(ee) {
        for (let Me = 0; Me < this.morphTargetManagers.length; Me++)
          if (this.morphTargetManagers[Me].uniqueId === ee) return this.morphTargetManagers[Me];
        return null
      }
      getMorphTargetById(ee) {
        for (let Me = 0; Me < this.morphTargetManagers.length; ++Me) {
          const Pe = this.morphTargetManagers[Me];
          for (let Me = 0; Me < Pe.numTargets; ++Me) {
            const Be = Pe.getTarget(Me);
            if (Be.id === ee) return Be
          }
        }
        return null
      }
      getMorphTargetByName(ee) {
        for (let Me = 0; Me < this.morphTargetManagers.length; ++Me) {
          const Pe = this.morphTargetManagers[Me];
          for (let Me = 0; Me < Pe.numTargets; ++Me) {
            const Be = Pe.getTarget(Me);
            if (Be.name === ee) return Be
          }
        }
        return null
      }
      getPostProcessByName(ee) {
        for (let Me = 0; Me < this.postProcesses.length; ++Me) {
          const Pe = this.postProcesses[Me];
          if (Pe.name === ee) return Pe
        }
        return null
      }
      isActiveMesh(ee) {
        return -1 !== this._activeMeshes.indexOf(ee)
      }
      get uid() {
        return this._uid || (this._uid = Be.f.RandomId()), this._uid
      }
      addExternalData(ee, Me) {
        return this._externalData || (this._externalData = new Fe), this._externalData.add(ee, Me)
      }
      getExternalData(ee) {
        return this._externalData ? this._externalData.get(ee) : null
      }
      getOrAddExternalDataWithFactory(ee, Me) {
        return this._externalData || (this._externalData = new Fe), this._externalData.getOrAddWithFactory(ee, Me)
      }
      removeExternalData(ee) {
        return this._externalData.remove(ee)
      }
      _evaluateSubMesh(ee, Me, Pe, Be) {
        if (Be || ee.isInFrustum(this._frustumPlanes)) {
          for (let Be = 0, fe = this._evaluateSubMeshStage; Be < fe.length; Be++) {
            fe[Be].action(Me, ee)
          }
          const Pe = ee.jd();
          null !== Pe && void 0 !== Pe && (Pe.hasRenderTargetTextures && null != Pe.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Pe) && (this._processedMaterials.push(Pe), this._materialsRenderTargets.concatWithNoDuplicate(Pe.getRenderTargetTextures())), this._renderingManager.dispatch(ee, Me, Pe))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(ee) {
        this._preventFreeActiveMeshesAndRenderingGroups !== ee && (ee && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = ee)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let ee = 0; ee < this.activeCameras.length; ee++) {
            const Me = this.activeCameras[ee];
            Me && Me._activeMeshes && Me._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let ee = 0; ee < this.textures.length; ee++) {
            const Me = this.textures[ee];
            Me && Me.renderList && Me.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          Ee = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const Ne = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const ee of Ne) ee.objectRenderer._freezeActiveMeshes(Be);
          return this._freezeActiveMeshesCancel = (0, fe.i)((() => {
            let ee = !0,
              Me = !0;
            for (const Pe of Ne) ee && (ee = Pe.objectRenderer._isFrozen), Me && (Me = null !== Pe.objectRenderer._freezeActiveMeshesCancel);
            if (ee) return !0;
            if (!Me) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Ee, this._skipEvaluateActiveMeshesCompletely = ee, Me?.()
          }), ((ee, Me) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), Me) {
              const Me = "Scene: Timeout while waiting for meshes to be frozen.";
              Pe ? Pe(Me) : (eP.d.Error(Me), ee && eP.d.Error(ee))
            } else {
              const Me = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              Pe ? Pe(Me) : (eP.d.Error(Me), ee && (eP.d.Error(ee), ee.stack && eP.d.Error(ee.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Ee, this._skipEvaluateActiveMeshesCompletely = ee, Be)
              for (let ee = 0; ee < this._activeMeshes.length; ee++) this._activeMeshes.data[ee]._freeze();
            Me && Me()
          } else Pe && Pe("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let ee = 0; ee < this.meshes.length; ee++) {
          const Me = this.meshes[ee];
          Me._internalAbstractMeshDataInfo && (Me._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const ee = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const Me of ee) Me.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let ee = 0; ee < this._activeMeshes.length; ee++) this._activeMeshes.data[ee]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(ee) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => ee.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const ee = this._activeMeshes.length;
            for (let Me = 0; Me < ee; Me++) {
              this._activeMeshes.data[Me].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const ee = this._activeParticleSystems.length;
            for (let Me = 0; Me < ee; Me++) this._activeParticleSystems.data[Me].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let fe = 0, Ee = this._beforeEvaluateActiveMeshStage; fe < Ee.length; fe++) {
          Ee[fe].action()
        }
        const ee = this.getActiveMeshCandidates(),
          Me = ee.length,
          Pe = He.b.Enabled,
          Be = this.customLODSelector;
        for (let fe = 0; fe < Me; fe++) {
          const Me = ee.data[fe],
            Ee = !Be && !Me.pW && !Me._internalMeshDataInfo?._LODLevels.length;
          let Ne, Qe;
          if ((Ee || (Ne = Me._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Ne ? Ne[1] = -1 : (Ne = [Me, -1], Me._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Ne))), !Me.isBlocked) && (Pe && this._totalVertices.addCount(Me.getTotalVertices(), !1), Me.isReady() && Me.isEnabled() && !Me.uK.hasAZeroComponent)) {
            if (Me.computeWorldMatrix(), Me.actionManager && Me.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Me), Ee) Qe = Me;
            else if (Qe = Be ? Be(Me, this.activeCamera) : Me.getLOD(this.activeCamera), Ne[0] = Qe, Ne[1] = this._frameId, void 0 === Qe || null === Qe) continue;
            if (Qe !== Me && 0 !== Qe.billboardMode && Qe.computeWorldMatrix(), Me._preActivate(), Me.isVisible && Me.visibility > 0 && 0 !== (Me.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || Me.Hd || Me.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(Me), this.activeCamera._activeMeshes.push(Me), Qe !== Me && Qe._activate(this._renderId, !1);
              for (let ee = 0, Pe = this._preActiveMeshStage; ee < Pe.length; ee++) {
                Pe[ee].action(Me)
              }
              Me._activate(this._renderId, !1) && (Me.pW ? Me._internalAbstractMeshDataInfo._actAsRegularMesh && (Qe = Me) : Qe._internalAbstractMeshDataInfo._onlyForInstances = !1, Qe._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(Me, Qe)), Me._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let ee = 0; ee < this.GJ.length; ee++) {
            const Me = this.GJ[ee];
            if (!Me.isStarted() || !Me.emitter) continue;
            const Pe = Me.emitter;
            Pe.position && !Pe.isEnabled() || (this._activeParticleSystems.push(Me), Me.animate(), this._renderingManager.dispatchParticles(Me))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(ee) {
        this._skeletonsEnabled && ee.skeleton && (this._activeSkeletons.pushNoDuplicate(ee.skeleton) && (ee.skeleton.prepare(), this._activeBones.addCount(ee.skeleton.bones.length, !1)), ee.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(ee) && this.frameGraph && ee.applySkeleton(ee.skeleton))
      }
      _activeMesh(ee, Me) {
        this._prepareSkeleton(Me);
        let Pe = ee.Pge || ee.pW || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Me.Hd;
        if (Me && Me.aJ && Me.aJ.length > 0) {
          const Be = this.getActiveSubMeshCandidates(Me),
            fe = Be.length;
          Pe = Pe || 1 === fe;
          for (let Ee = 0; Ee < fe; Ee++) {
            const fe = Be.data[Ee];
            this._evaluateSubMesh(fe, Me, ee, Pe)
          }
        }
      }
      updateTransformMatrix(ee) {
        const Me = this.activeCamera;
        if (Me)
          if (Me._renderingMultiview) {
            const Pe = Me._rigCameras[0],
              Be = Me._rigCameras[1];
            this.setTransformMatrix(Pe.getViewMatrix(), Pe.getProjectionMatrix(ee), Be.getViewMatrix(), Be.getProjectionMatrix(ee))
          } else this.setTransformMatrix(Me.getViewMatrix(), Me.getProjectionMatrix(ee))
      }
      _bindFrameBuffer(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (ee && ee._multiviewTexture ? ee._multiviewTexture._bindFrameBuffer() : ee && ee.outputRenderTarget ? ee.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), Me && this._clearFrameBuffer(ee)
      }
      _clearFrameBuffer(ee) {
        if (ee && ee._multiviewTexture);
        else if (ee && ee.outputRenderTarget && !ee._renderingMultiview) {
          const Me = ee.outputRenderTarget;
          Me.onClearObservable.hasObservers() ? Me.onClearObservable.notifyObservers(this._engine) : Me.skipInitialClear || ee.isRightCamera || (this.autoClear && this._engine.clear(Me.clearColor || this._clearColor, !Me._cleared, !0, !0), Me._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (ee && ee._skipRendering) return;
        const fe = this._engine;
        if (this._activeCamera = ee, !this.activeCamera) throw new Error("Active camera not set");
        if (fe.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && Pe) {
          let Me = !0;
          ee._renderingMultiview && ee.outputRenderTarget && (Me = ee.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, ee.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), ee._renderingMultiview && ee.outputRenderTarget && (ee.outputRenderTarget.skipInitialClear = Me)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = ee.outputRenderTarget?.renderPassId ?? ee.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let Be = 0; Be < this._softwareSkinnedMeshes.length; Be++) {
          const ee = this._softwareSkinnedMeshes.data[Be];
          ee.applySkeleton(ee.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), ee.customRenderTargets && ee.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(ee.customRenderTargets), Me && Me.customRenderTargets && Me.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(Me.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let Be = 0, Qe = this._gatherActiveCameraRenderTargetsStage; Be < Qe.length; Be++) {
          Qe[Be].action(this._renderTargets)
        }
        let Ee = !1;
        if (this.renderTargetsEnabled) {
          let ee;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            Be.f.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const Me = this.getBoundingBoxRenderer?.();
            for (let Pe = 0; Pe < this._renderTargets.length; Pe++) {
              const Be = this._renderTargets.data[Pe];
              if (Be._shouldRender()) {
                this._renderId++;
                const Pe = Be.activeCamera && Be.activeCamera !== this.activeCamera;
                Me && !ee && (ee = Me.renderList.length > 0 ? Me.renderList.data.slice() : [], ee.length = Me.renderList.length), Be.render(Pe, this.dumpNextRenderTargets), Ee = !0
              }
            }
            Me && ee && (Me.renderList.data = ee, Me.renderList.length = ee.length), Be.f.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const Me = this.getBoundingBoxRenderer?.();
            Me && !ee && (ee = Me.renderList.length > 0 ? Me.renderList.data.slice() : [], ee.length = Me.renderList.length);
            for (let ee = 0, Pe = this._cameraDrawRenderTargetStage; ee < Pe.length; ee++) {
              Ee = Pe[ee].action(this.activeCamera) || Ee
            }
            Me && ee && (Me.renderList.data = ee, Me.renderList.length = ee.length)
          }
          this._intermediateRendering = !1
        }
        Ee && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || ee._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let Be = 0, Qe = this._beforeCameraDrawStage; Be < Qe.length; Be++) {
          Qe[Be].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const Ne = fe.snapshotRendering && 1 === fe.snapshotRenderingMode;
        Ne && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Ne), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let Be = 0, Qe = this._afterCameraDrawStage; Be < Qe.length; Be++) {
          Qe[Be].action(this.activeCamera)
        }
        if (this.postProcessManager && !ee._multiviewTexture) {
          const Me = ee.outputRenderTarget ? ee.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(ee.isIntermediate, Me)
        }
        for (let Be = 0, Qe = this._afterCameraPostProcessStage; Be < Qe.length; Be++) {
          Qe[Be].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === ee.cameraRigMode || ee._renderingMultiview) return ee._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(ee, void 0, Me), void this.onAfterRenderCameraObservable.notifyObservers(ee);
        if (ee._useMultiviewToSingleView) this._renderMultiviewToSingleView(ee);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(ee);
          for (let Me = 0; Me < ee._rigCameras.length; Me++) this._renderForCamera(ee._rigCameras[Me], ee)
        }
        this._activeCamera = ee, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(ee)
      }
      _checkIntersections() {
        for (let ee = 0; ee < this._meshesForIntersections.length; ee++) {
          const Me = this._meshesForIntersections.data[ee];
          if (Me.actionManager)
            for (let ee = 0; Me.actionManager && ee < Me.actionManager.actions.length; ee++) {
              const Pe = Me.actionManager.actions[ee];
              if (12 === Pe.trigger || 13 === Pe.trigger) {
                const ee = Pe.getTriggerParameter(),
                  Be = ee.mesh ? ee.mesh : ee,
                  fe = Be.hFe(Me, ee.usePreciseIntersection),
                  Ee = Me._intersectionsInProgress.indexOf(Be);
                fe && -1 === Ee ? 12 === Pe.trigger ? (Pe._executeCurrent(de.CreateNew(Me, void 0, Be)), Me._intersectionsInProgress.push(Be)) : 13 === Pe.trigger && Me._intersectionsInProgress.push(Be) : !fe && Ee > -1 && (13 === Pe.trigger && Pe._executeCurrent(de.CreateNew(Me, void 0, Be)), Me.actionManager.hasSpecificTrigger(13, (ee => {
                  const Me = ee.mesh ? ee.mesh : ee;
                  return Be === Me
                })) && 13 !== Pe.trigger || Me._intersectionsInProgress.splice(Ee, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(ee) {}
      _animate(ee) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let ee = Math.max(EP.MinDeltaTime, Math.min(this._engine.getDeltaTime(), EP.MaxDeltaTime)) + this._timeAccumulator;
          const Me = this._engine.getTimeStep(),
            Pe = 1e3 / Me / 1e3;
          let Be = 0;
          const fe = this._engine.getLockstepMaxSteps();
          let Ee = Math.floor(ee / Me);
          for (Ee = Math.min(Ee, fe); ee > 0 && Be < Ee;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Me * Pe, this._animate(Me), this.onAfterAnimationsObservable.notifyObservers(this), this.Mq && this._advancePhysicsEngineStep(Me), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, Be++, ee -= Me;
          this._timeAccumulator = ee < 0 ? 0 : ee
        } else {
          const ee = this.useConstantAnimationDeltaTime ? 16 : Math.max(EP.MinDeltaTime, Math.min(this._engine.getDeltaTime(), EP.MaxDeltaTime));
          this._animationRatio = .06 * ee, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.Mq && this._advancePhysicsEngineStep(ee)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(ee) {
        if (ee?.outputRenderTarget && !ee?.isRigCamera && (ee.outputRenderTarget._cleared = !1), ee?.rigCameras?.length)
          for (let Me = 0; Me < ee.rigCameras.length; ++Me) {
            const Pe = ee.rigCameras[Me].outputRenderTarget;
            Pe && (Pe._cleared = !1)
          }
      }
      resetDrawCache(ee) {
        if (this.meshes)
          for (const Me of this.meshes) Me.resetDrawCache(ee)
      }
      _renderWithFrameGraph() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Me = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, ee)
          for (const Pe of this.cameras)
            if (Pe.update(), 0 !== Pe.cameraRigMode)
              for (let ee = 0; ee < Pe._rigCameras.length; ee++) Pe._rigCameras[ee].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(Me)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(ee) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const Me = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), Be.f.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let ee = 0; ee < this._renderTargets.length; ee++) {
            const Pe = this._renderTargets.data[ee],
              Be = Pe.activeCamera || Me;
            this._renderRenderTarget(Pe, Be, !0, this.dumpNextRenderTargets)
          }
          Be.f.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let Pe = 0, Be = this._beforeClearStage; Pe < Be.length; Pe++) {
          Be[Pe].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const Me = this.getActiveMeshCandidates(),
            Pe = Me.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let ee = 0; ee < Pe; ee++) {
                const Pe = Me.data[ee];
                Pe._internalAbstractMeshDataInfo._wasActiveLastFrame && Pe.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const ee = this._activeParticleSystems.length;
              for (let Me = 0; Me < ee; Me++) this._activeParticleSystems.data[Me].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let Be = 0; Be < Pe; Be++) {
              const Pe = Me.data[Be];
              Pe._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Pe.isBlocked || (this._totalVertices.addCount(Pe.getTotalVertices(), !1), Pe.isReady() && Pe.isEnabled() && !Pe.uK.hasAZeroComponent && (Pe.computeWorldMatrix(ee), Pe.actionManager && Pe.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Pe)))
            }
            if (this.particlesEnabled)
              for (let ee = 0; ee < this.GJ.length; ee++) {
                const Me = this.GJ[ee];
                if (!Me.isStarted() || !Me.emitter) continue;
                const Pe = Me.emitter;
                Pe.position && !Pe.isEnabled() || (this._activeParticleSystems.push(Me), Me.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, ee._shouldRender()) {
          if (this._renderId++, this.activeCamera = Me, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), ee.render(Pe, Be)
        }
        this._intermediateRendering = !1
      }
      render() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.mG) return;
        const Pe = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(ee, Me)
        } finally {
          this._renderingMeshEvaluationDepth = Pe
        }
      }
      _renderFrame(ee, Me) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Oe.b.oW = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const Pe of this.activeCameras) this._checkCameraRenderTarget(Pe);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), Me || this.animate();
        for (let Pe = 0, Be = this._beforeCameraUpdateStage; Pe < Be.length; Pe++) {
          Be[Pe].action()
        }
        if (ee)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let Pe = 0; Pe < this.activeCameras.length; Pe++) {
              const ee = this.activeCameras[Pe];
              if (ee.update(), 0 !== ee.cameraRigMode)
                for (let Me = 0; Me < ee._rigCameras.length; Me++) ee._rigCameras[Me].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let Pe = 0; Pe < this.activeCamera._rigCameras.length; Pe++) this.activeCamera._rigCameras[Pe].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(ee, Me);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const ee = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            Be.f.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let Me = 0; Me < this.customRenderTargets.length; Me++) {
              const Pe = this.customRenderTargets[Me],
                Be = Pe.activeCamera || this.activeCamera;
              this._renderRenderTarget(Pe, Be, ee !== Be, this.dumpNextRenderTargets)
            }
            Be.f.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = ee?.renderPassId ?? 0, this.activeCamera = ee, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let Me = 0, Pe = this._beforeClearStage; Me < Pe.length; Me++) {
            Pe[Me].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let Me = 0, Pe = this._gatherRenderTargetsStage; Me < Pe.length; Me++) {
            Pe[Me].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let Me = 0; Me < this.activeCameras.length; Me++) this._processSubCameras(this.activeCameras[Me], Me > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let Pe = 0, Be = this._afterRenderStage; Pe < Be.length; Pe++) {
          Be[Pe].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let ee = 0; ee < this._toBeDisposed.length; ee++) {
            const Me = this._toBeDisposed[ee];
            Me && Me.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let ee = 0; ee < this.materials.length; ee++) this.materials[ee].freeze()
      }
      unfreezeMaterials() {
        for (let ee = 0; ee < this.materials.length; ee++) this.materials[ee].unfreeze()
      }
      dispose() {
        if (this.mG) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, re.b)(this.stopAllAnimations)) {
          for (const ee of this._activeAnimatables) ee.onAnimationEndObservable.clear(), ee.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const ee = this._activeRequests.slice();
        for (const Ee of ee) Ee.abort();
        this._activeRequests.length = 0;
        try {
          this.zW.notifyObservers(this)
        } catch (fe) {
          eP.d.Error("An error occurred while calling onDisposeObservable!", fe)
        }
        this.detachControl();
        const Me = this._engine.getInputElement?.();
        if (Me)
          for (let Ee = 0; Ee < this.cameras.length; Ee++) this.cameras[Ee].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (ee => ee.dispose(!0))), this._disposeList(this.transformNodes, (ee => ee.dispose(!0)));
        const Pe = this.cameras;
        this._disposeList(Pe), this._disposeList(this.GJ), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let Be = this._engine.scenes.indexOf(this);
        if (Be > -1 && this._engine.scenes.splice(Be, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Oe.j)(), Se.c._LastCreatedScene === this) {
          Se.c._LastCreatedScene = null;
          let ee = Se.c.Instances.length - 1;
          for (; ee >= 0;) {
            const Me = Se.c.Instances[ee];
            if (Me.scenes.length > 0) {
              Se.c._LastCreatedScene = Me.scenes[this._engine.scenes.length - 1];
              break
            }
            ee--
          }
        }
        Be = this._engine._virtualScenes.indexOf(this), Be > -1 && this._engine._virtualScenes.splice(Be, 1), this._engine.wipeCaches(!0), this.zW.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(ee, Me) {
        const Pe = ee.slice(0);
        Me = Me ?? (ee => ee.dispose());
        for (const Be of Pe) Me(Be);
        ee.length = 0
      }
      get mG() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let ee = 0; ee < this.meshes.length; ee++) {
          const Me = this.meshes[ee].geometry;
          Me && Me.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const ee of this.textures) {
          ee._buffer && (ee._buffer = null)
        }
      }
      getWorldExtends(ee) {
        const Me = new Ue.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          Pe = new Ue.v(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        ee = ee || (() => !0);
        const Be = this.meshes.filter(ee);
        for (const fe of Be) {
          if (fe.computeWorldMatrix(!0), !fe.aJ || 0 === fe.aJ.length || fe.infiniteDistance) continue;
          const ee = fe.TY(),
            Be = ee.boundingBox.minimumWorld,
            Ee = ee.boundingBox.maximumWorld;
          Ue.v.CheckExtends(Be, Me, Pe), Ue.v.CheckExtends(Ee, Me, Pe)
        }
        return Me.x === Number.MAX_VALUE ? {
          min: Ue.v.Zero(),
          max: Ue.v.Zero()
        } : {
          min: Me,
          max: Pe
        }
      }
      createPickingRay(ee, Me, Pe, Be) {
        throw (0, re.j)("Ray")
      }
      createPickingRayToRef(ee, Me, Pe, Be, fe) {
        throw (0, re.j)("Ray")
      }
      createPickingRayInCameraSpace(ee, Me, Pe) {
        throw (0, re.j)("Ray")
      }
      createPickingRayInCameraSpaceToRef(ee, Me, Pe, Be) {
        throw (0, re.j)("Ray")
      }
      ki(ee, Me, Pe, Be, fe, Ee) {
        const Ne = (0, re.j)("Ray", !0);
        return Ne && eP.d.Warn(Ne), new ie.e
      }
      pickWithBoundingInfo(ee, Me, Pe, Be, fe) {
        const Ee = (0, re.j)("Ray", !0);
        return Ee && eP.d.Warn(Ee), new ie.e
      }
      pickWithRay(ee, Me, Pe, Be) {
        throw (0, re.j)("Ray")
      }
      multiPick(ee, Me, Pe, Be, fe) {
        throw (0, re.j)("Ray")
      }
      multiPickWithRay(ee, Me, Pe) {
        throw (0, re.j)("Ray")
      }
      setPointerOverMesh(ee, Me, Pe) {
        this._inputManager.setPointerOverMesh(ee, Me, Pe)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const ee of this.geometries) ee._rebuild();
        for (const ee of this.meshes) ee._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const ee of this._components) ee.rebuild();
        for (const ee of this.GJ) ee.rebuild();
        if (this.spriteManagers)
          for (const ee of this.spriteManagers) ee.rebuild()
      }
      _rebuildTextures() {
        for (const ee of this.textures) ee._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(ee, Me, Pe) {
        if (void 0 === Me) return ee;
        const Be = [];
        for (const fe in ee) {
          const Ee = ee[fe];
          ge.c && ge.c.MatchesQuery(Ee, Me) && (!Pe || Pe(Ee)) && Be.push(Ee)
        }
        return Be
      }
      getMeshesByTags(ee, Me) {
        return this._getByTags(this.meshes, ee, Me)
      }
      getCamerasByTags(ee, Me) {
        return this._getByTags(this.cameras, ee, Me)
      }
      getLightsByTags(ee, Me) {
        return this._getByTags(this.lights, ee, Me)
      }
      getMaterialByTags(ee, Me) {
        return this._getByTags(this.materials, ee, Me).concat(this._getByTags(this.multiMaterials, ee, Me))
      }
      getTransformNodesByTags(ee, Me) {
        return this._getByTags(this.transformNodes, ee, Me)
      }
      setRenderingOrder(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ee, Me, Pe, Be)
      }
      setRenderingAutoClearDepthStencil(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ee, Me, Pe, Be)
      }
      getAutoClearDepthStencilSetup(ee) {
        return this._renderingManager.getAutoClearDepthStencilSetup(ee)
      }
      _forceBlockMaterialDirtyMechanism(ee) {
        this._blockMaterialDirtyMechanism = ee
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(ee) {
        this._blockMaterialDirtyMechanism !== ee && (this._blockMaterialDirtyMechanism = ee, ee || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(ee, Me) {
        if (!this._blockMaterialDirtyMechanism)
          for (const Pe of this.materials) Me && !Me(Pe) || Pe.jBe(ee)
      }
      _loadFile(ee, Me, Pe, Be, fe, Ee, Ne) {
        const Qe = (0, ce.m)(ee, Me, Pe, Be ? this.offlineProvider : void 0, fe, Ee, Ne);
        return this._activeRequests.push(Qe), Qe.onCompleteObservable.add((ee => {
          this._activeRequests.splice(this._activeRequests.indexOf(ee), 1)
        })), Qe
      }
      async _loadFileAsync(ee, Me, Pe, Be, fe) {
        return await new Promise(((Ee, Ne) => {
          this._loadFile(ee, (ee => {
            Ee(ee)
          }), Me, Pe, Be, ((ee, Me) => {
            Ne(Me)
          }), fe)
        }))
      }
      async _loadDelayedFileAsync(ee, Me, Pe) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const Be = `${ee}|${Me?"binary":"string"}`;
        let fe = this._delayedFileRequests.get(Be);
        if (!fe) {
          fe = Me ? this._loadFileAsync(ee, void 0, Pe, !0) : this._loadFileAsync(ee, void 0, Pe, !1);
          const Ee = fe;
          (async () => {
            try {
              await Ee
            } catch {}
            this._delayedFileRequests?.delete(Be)
          })(), this._delayedFileRequests.set(Be, fe)
        }
        return await fe
      }
      _requestFile(ee, Me, Pe, Be, fe, Ee, Ne) {
        const Qe = (0, ce.u)(ee, Me, Pe, Be ? this.offlineProvider : void 0, fe, Ee, Ne);
        return this._activeRequests.push(Qe), Qe.onCompleteObservable.add((ee => {
          this._activeRequests.splice(this._activeRequests.indexOf(ee), 1)
        })), Qe
      }
      async _requestFileAsync(ee, Me, Pe, Be, fe) {
        return await new Promise(((Ee, Ne) => {
          this._requestFile(ee, (ee => {
            Ee(ee)
          }), Me, Pe, Be, (ee => {
            Ne(ee)
          }), fe)
        }))
      }
      _readFile(ee, Me, Pe, Be, fe) {
        const Ee = (0, ce.p)(ee, Me, Pe, Be, fe);
        return this._activeRequests.push(Ee), Ee.onCompleteObservable.add((ee => {
          this._activeRequests.splice(this._activeRequests.indexOf(ee), 1)
        })), Ee
      }
      async _readFileAsync(ee, Me, Pe) {
        return await new Promise(((Be, fe) => {
          this._readFile(ee, (ee => {
            Be(ee)
          }), Me, Pe, (ee => {
            fe(ee)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, re.j)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(ee) {
        return this.setActiveCameraById(ee)
      }
      getMaterialByID(ee) {
        return this.getMaterialById(ee)
      }
      getLastMaterialByID(ee) {
        return this.getLastMaterialById(ee)
      }
      getTextureByUniqueID(ee) {
        return this.getTextureByUniqueId(ee)
      }
      getCameraByID(ee) {
        return this.getCameraById(ee)
      }
      getCameraByUniqueID(ee) {
        return this.getCameraByUniqueId(ee)
      }
      getBoneByID(ee) {
        return this.getBoneById(ee)
      }
      getLightByID(ee) {
        return this.getLightById(ee)
      }
      getLightByUniqueID(ee) {
        return this.getLightByUniqueId(ee)
      }
      getParticleSystemByID(ee) {
        return this.getParticleSystemById(ee)
      }
      getGeometryByID(ee) {
        return this.getGeometryById(ee)
      }
      getMeshByID(ee) {
        return this.getMeshById(ee)
      }
      getMeshByUniqueID(ee) {
        return this.getMeshByUniqueId(ee)
      }
      getLastMeshByID(ee) {
        return this.getLastMeshById(ee)
      }
      getMeshesByID(ee) {
        return this.getMeshesById(ee)
      }
      getTransformNodeByID(ee) {
        return this.getTransformNodeById(ee)
      }
      getTransformNodeByUniqueID(ee) {
        return this.getTransformNodeByUniqueId(ee)
      }
      getTransformNodesByID(ee) {
        return this.getTransformNodesById(ee)
      }
      getNodeByID(ee) {
        return this.getNodeById(ee)
      }
      getLastEntryByID(ee) {
        return this.getLastEntryById(ee)
      }
      getLastSkeletonByID(ee) {
        return this.getLastSkeletonById(ee)
      }
    }
    EP.FOGMODE_NONE = 0, EP.FOGMODE_EXP = 1, EP.FOGMODE_EXP2 = 2, EP.FOGMODE_LINEAR = 3, EP.MinDeltaTime = 1, EP.MaxDeltaTime = 1e3, EP._OriginalDefaultMaterialFactory = EP.DefaultMaterialFactory;
    let NP = !1;

    function QP() {
      NP || (NP = !0, (0, MP.h)("BABYLON.Scene", EP))
    }(te = EP.prototype).sortActiveAnimatables ?? (te.sortActiveAnimatables = (0, re.g)("Scene", "sortActiveAnimatables")), (eM = EP.prototype).beginWeightedAnimation ?? (eM.beginWeightedAnimation = (0, re.g)("Scene", "beginWeightedAnimation")), (MM = EP.prototype).beginAnimation ?? (MM.beginAnimation = (0, re.g)("Scene", "beginAnimation")), (PM = EP.prototype).beginHierarchyAnimation ?? (PM.beginHierarchyAnimation = (0, re.g)("Scene", "beginHierarchyAnimation")), (BM = EP.prototype).beginDirectAnimation ?? (BM.beginDirectAnimation = (0, re.g)("Scene", "beginDirectAnimation")), (fM = EP.prototype).beginDirectHierarchyAnimation ?? (fM.beginDirectHierarchyAnimation = (0, re.g)("Scene", "beginDirectHierarchyAnimation")), (EM = EP.prototype).getAnimatableByTarget ?? (EM.getAnimatableByTarget = (0, re.g)("Scene", "getAnimatableByTarget")), (NM = EP.prototype).getAllAnimatablesByTarget ?? (NM.getAllAnimatablesByTarget = (0, re.g)("Scene", "getAllAnimatablesByTarget")), (QM = EP.prototype).stopAllAnimations ?? (QM.stopAllAnimations = (0, re.g)("Scene", "stopAllAnimations")), (FM = EP.prototype).getSoundByName ?? (FM.getSoundByName = (0, re.g)("Scene", "getSoundByName")), (gM = EP.prototype).createOrUpdateSelectionOctree ?? (gM.createOrUpdateSelectionOctree = (0, re.g)("Scene", "createOrUpdateSelectionOctree")), (UM = EP.prototype).createDefaultLight ?? (UM.createDefaultLight = (0, re.g)("Scene", "createDefaultLight")), (KM = EP.prototype).createDefaultCamera ?? (KM.createDefaultCamera = (0, re.g)("Scene", "createDefaultCamera")), (kM = EP.prototype).createDefaultCameraOrLight ?? (kM.createDefaultCameraOrLight = (0, re.g)("Scene", "createDefaultCameraOrLight")), (iM = EP.prototype).createDefaultSkybox ?? (iM.createDefaultSkybox = (0, re.g)("Scene", "createDefaultSkybox")), (dM = EP.prototype).createDefaultEnvironment ?? (dM.createDefaultEnvironment = (0, re.g)("Scene", "createDefaultEnvironment")), (mM = EP.prototype).createDefaultVRExperience ?? (mM.createDefaultVRExperience = (0, re.g)("Scene", "createDefaultVRExperience")), (OM = EP.prototype).createDefaultXRExperienceAsync ?? (OM.createDefaultXRExperienceAsync = (0, re.g)("Scene", "createDefaultXRExperienceAsync")), (RM = EP.prototype).getGlowLayerByName ?? (RM.getGlowLayerByName = (0, re.g)("Scene", "getGlowLayerByName")), (uM = EP.prototype).getHighlightLayerByName ?? (uM.getHighlightLayerByName = (0, re.g)("Scene", "getHighlightLayerByName")), (ZM = EP.prototype).getSelectionOutlineLayerByName ?? (ZM.getSelectionOutlineLayerByName = (0, re.g)("Scene", "getSelectionOutlineLayerByName")), (SM = EP.prototype).removeLensFlareSystem ?? (SM.removeLensFlareSystem = (0, re.g)("Scene", "removeLensFlareSystem")), (rM = EP.prototype).addLensFlareSystem ?? (rM.addLensFlareSystem = (0, re.g)("Scene", "addLensFlareSystem")), (IM = EP.prototype).getLensFlareSystemByName ?? (IM.getLensFlareSystemByName = (0, re.g)("Scene", "getLensFlareSystemByName")), (DM = EP.prototype).getLensFlareSystemByID ?? (DM.getLensFlareSystemByID = (0, re.g)("Scene", "getLensFlareSystemByID")), (bM = EP.prototype).getLensFlareSystemById ?? (bM.getLensFlareSystemById = (0, re.g)("Scene", "getLensFlareSystemById")), (vM = EP.prototype).getPhysicsEngine ?? (vM.getPhysicsEngine = (0, re.g)("Scene", "getPhysicsEngine")), (nM = EP.prototype).enablePhysics ?? (nM.enablePhysics = (0, re.g)("Scene", "enablePhysics")), (AM = EP.prototype).disablePhysicsEngine ?? (AM.disablePhysicsEngine = (0, re.g)("Scene", "disablePhysicsEngine")), (aM = EP.prototype).isPhysicsEnabled ?? (aM.isPhysicsEnabled = (0, re.g)("Scene", "isPhysicsEnabled")), (oM = EP.prototype).deleteCompoundImpostor ?? (oM.deleteCompoundImpostor = (0, re.g)("Scene", "deleteCompoundImpostor")), (wM = EP.prototype).removeReflectionProbe ?? (wM.removeReflectionProbe = (0, re.g)("Scene", "removeReflectionProbe")), (JM = EP.prototype).addReflectionProbe ?? (JM.addReflectionProbe = (0, re.g)("Scene", "addReflectionProbe")), (XM = EP.prototype).getBoundingBoxRenderer ?? (XM.getBoundingBoxRenderer = (0, re.g)("Scene", "getBoundingBoxRenderer")), (lM = EP.prototype).enableDepthRenderer ?? (lM.enableDepthRenderer = (0, re.g)("Scene", "enableDepthRenderer")), (GM = EP.prototype).disableDepthRenderer ?? (GM.disableDepthRenderer = (0, re.g)("Scene", "disableDepthRenderer")), (VM = EP.prototype).enableFluidRenderer ?? (VM.enableFluidRenderer = (0, re.g)("Scene", "enableFluidRenderer")), (yM = EP.prototype).disableFluidRenderer ?? (yM.disableFluidRenderer = (0, re.g)("Scene", "disableFluidRenderer")), (LM = EP.prototype).enableGeometryBufferRenderer ?? (LM.enableGeometryBufferRenderer = (0, re.g)("Scene", "enableGeometryBufferRenderer")), (CM = EP.prototype).disableGeometryBufferRenderer ?? (CM.disableGeometryBufferRenderer = (0, re.g)("Scene", "disableGeometryBufferRenderer")), (WM = EP.prototype).enableIblCdfGenerator ?? (WM.enableIblCdfGenerator = (0, re.g)("Scene", "enableIblCdfGenerator")), (YM = EP.prototype).disableIblCdfGenerator ?? (YM.disableIblCdfGenerator = (0, re.g)("Scene", "disableIblCdfGenerator")), (TM = EP.prototype).getOutlineRenderer ?? (TM.getOutlineRenderer = (0, re.g)("Scene", "getOutlineRenderer")), (xM = EP.prototype).enablePrePassRenderer ?? (xM.enablePrePassRenderer = (0, re.g)("Scene", "enablePrePassRenderer")), (HM = EP.prototype).disablePrePassRenderer ?? (HM.disablePrePassRenderer = (0, re.g)("Scene", "disablePrePassRenderer")), (qM = EP.prototype).enableSubSurfaceForPrePass ?? (qM.enableSubSurfaceForPrePass = (0, re.g)("Scene", "enableSubSurfaceForPrePass")), (zM = EP.prototype).disableSubSurfaceForPrePass ?? (zM.disableSubSurfaceForPrePass = (0, re.g)("Scene", "disableSubSurfaceForPrePass")), (pM = EP.prototype).pickSprite ?? (pM.pickSprite = (0, re.g)("Scene", "pickSprite")), (cM = EP.prototype).pickSpriteWithRay ?? (cM.pickSpriteWithRay = (0, re.g)("Scene", "pickSpriteWithRay")), (jM = EP.prototype).multiPickSprite ?? (jM.multiPickSprite = (0, re.g)("Scene", "multiPickSprite")), (sM = EP.prototype).multiPickSpriteWithRay ?? (sM.multiPickSpriteWithRay = (0, re.g)("Scene", "multiPickSpriteWithRay")), (hM = EP.prototype).setPointerOverSprite ?? (hM.setPointerOverSprite = (0, re.g)("Scene", "setPointerOverSprite")), (tM = EP.prototype).getPointerOverSprite ?? (tM.getPointerOverSprite = (0, re.g)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(EP.prototype, "mainSoundTrack") || Object.defineProperty(EP.prototype, "mainSoundTrack", (0, re.f)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(EP.prototype, "soundTracks") || Object.defineProperty(EP.prototype, "soundTracks", (0, re.f)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(EP.prototype, "audioEnabled") || Object.defineProperty(EP.prototype, "audioEnabled", (0, re.f)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(EP.prototype, "headphone") || Object.defineProperty(EP.prototype, "headphone", (0, re.f)("Scene", "headphone")), Object.getOwnPropertyDescriptor(EP.prototype, "audioListenerPositionProvider") || Object.defineProperty(EP.prototype, "audioListenerPositionProvider", (0, re.f)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(EP.prototype, "audioListenerRotationProvider") || Object.defineProperty(EP.prototype, "audioListenerRotationProvider", (0, re.f)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(EP.prototype, "audioPositioningRefreshRate") || Object.defineProperty(EP.prototype, "audioPositioningRefreshRate", (0, re.f)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(EP.prototype, "selectionOctree") || Object.defineProperty(EP.prototype, "selectionOctree", (0, re.f)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(EP.prototype, "debugLayer") || Object.defineProperty(EP.prototype, "debugLayer", (0, re.f)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(EP.prototype, "gamepadManager") || Object.defineProperty(EP.prototype, "gamepadManager", (0, re.f)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(EP.prototype, "simplificationQueue") || Object.defineProperty(EP.prototype, "simplificationQueue", (0, re.f)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(EP.prototype, "onBeforePhysicsObservable") || Object.defineProperty(EP.prototype, "onBeforePhysicsObservable", (0, re.f)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(EP.prototype, "onAfterPhysicsObservable") || Object.defineProperty(EP.prototype, "onAfterPhysicsObservable", (0, re.f)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(EP.prototype, "reflectionProbes") || Object.defineProperty(EP.prototype, "reflectionProbes", (0, re.f)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(EP.prototype, "forceShowBoundingBoxes") || Object.defineProperty(EP.prototype, "forceShowBoundingBoxes", (0, re.f)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(EP.prototype, "depthPeelingRenderer") || Object.defineProperty(EP.prototype, "depthPeelingRenderer", (0, re.f)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(EP.prototype, "useOrderIndependentTransparency") || Object.defineProperty(EP.prototype, "useOrderIndependentTransparency", (0, re.f)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(EP.prototype, "fluidRenderer") || Object.defineProperty(EP.prototype, "fluidRenderer", (0, re.f)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(EP.prototype, "geometryBufferRenderer") || Object.defineProperty(EP.prototype, "geometryBufferRenderer", (0, re.f)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(EP.prototype, "iblCdfGenerator") || Object.defineProperty(EP.prototype, "iblCdfGenerator", (0, re.f)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(EP.prototype, "prePassRenderer") || Object.defineProperty(EP.prototype, "prePassRenderer", (0, re.f)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(EP.prototype, "subSurfaceConfiguration") || Object.defineProperty(EP.prototype, "subSurfaceConfiguration", (0, re.f)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(EP.prototype, "spriteManagers") || Object.defineProperty(EP.prototype, "spriteManagers", (0, re.f)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(EP.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(EP.prototype, "onBeforeSpritesRenderingObservable", (0, re.f)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(EP.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(EP.prototype, "onAfterSpritesRenderingObservable", (0, re.f)("Scene", "onAfterSpritesRenderingObservable"))
  },
  43174: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be,
      h: () => fe
    });
    class Be {}
    Be.NAME_EFFECTLAYER = "EffectLayer", Be.NAME_LAYER = "Layer", Be.NAME_LENSFLARESYSTEM = "LensFlareSystem", Be.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Be.NAME_PARTICLESYSTEM = "ParticleSystem", Be.NAME_GAMEPAD = "Gamepad", Be.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", Be.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", Be.NAME_PREPASSRENDERER = "PrePassRenderer", Be.NAME_DEPTHRENDERER = "DepthRenderer", Be.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", Be.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", Be.NAME_SPRITE = "Sprite", Be.NAME_SUBSURFACE = "SubSurface", Be.NAME_OUTLINERENDERER = "Outline", Be.NAME_PROCEDURALTEXTURE = "ProceduralTexture", Be.NAME_SHADOWGENERATOR = "ShadowGenerator", Be.NAME_OCTREE = "rFe", Be.NAME_PHYSICSENGINE = "PhysicsEngine", Be.NAME_AUDIO = "Audio", Be.NAME_FLUIDRENDERER = "FluidRenderer", Be.NAME_IBLCDFGENERATOR = "iblCDFGenerator", Be.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", Be.STEP_ISREADYFORMESH_EFFECTLAYER = 0, Be.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, Be.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, Be.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, Be.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, Be.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, Be.STEP_BEFORECAMERADRAW_PREPASS = 0, Be.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, Be.STEP_BEFORECAMERADRAW_LAYER = 2, Be.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, Be.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, Be.STEP_BEFORERENDERINGMESH_PREPASS = 0, Be.STEP_BEFORERENDERINGMESH_OUTLINE = 1, Be.STEP_AFTERRENDERINGMESH_PREPASS = 0, Be.STEP_AFTERRENDERINGMESH_OUTLINE = 1, Be.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, Be.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, Be.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, Be.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, Be.STEP_BEFORECLEAR_PREPASS = 1, Be.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, Be.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, Be.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, Be.STEP_AFTERCAMERADRAW_PREPASS = 0, Be.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, Be.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, Be.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, Be.STEP_AFTERCAMERADRAW_LAYER = 4, Be.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, Be.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, Be.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, Be.STEP_AFTERRENDER_AUDIO = 0, Be.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, Be.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, Be.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, Be.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, Be.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, Be.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, Be.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, Be.STEP_POINTERMOVE_SPRITE = 0, Be.STEP_POINTERDOWN_SPRITE = 0, Be.STEP_POINTERUP_SPRITE = 0;
    class fe extends Array {
      constructor(ee) {
        super(...ee)
      }
      static Create() {
        return Object.create(fe.prototype)
      }
      registerStep(ee, Me, Pe) {
        let Be, fe = 0;
        for (; fe < this.length; fe++) {
          if (Be = this[fe].index, ee < Be) break
        }
        this.splice(fe, 0, {
          index: ee,
          component: Me,
          action: Pe.bind(Me)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  43010: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      g: () => Qe,
      j: () => Be,
      m: () => fe,
      n: () => Ee
    });

    function Be(ee, Me, Pe, Be, fe, Ee) {
      function Ne(ee) {
        if (void 0 !== ee && "function" !== typeof ee) throw new TypeError("Function expected");
        return ee
      }
      for (var Qe, Fe = Be.kind, ge = "getter" === Fe ? "get" : "setter" === Fe ? "set" : "value", Ue = !Me && ee ? Be.static ? ee : ee.prototype : null, Ke = Me || (Ue ? Object.getOwnPropertyDescriptor(Ue, Be.name) : {}), ke = !1, ie = Pe.length - 1; ie >= 0; ie--) {
        var de = {};
        for (var me in Be) de[me] = "access" === me ? {} : Be[me];
        for (var me in Be.access) de.access[me] = Be.access[me];
        de.addInitializer = function(ee) {
          if (ke) throw new TypeError("Cannot add initializers after decoration has completed");
          Ee.push(Ne(ee || null))
        };
        var Oe = (0, Pe[ie])("accessor" === Fe ? {
          get: Ke.get,
          set: Ke.set
        } : Ke[ge], de);
        if ("accessor" === Fe) {
          if (void 0 === Oe) continue;
          if (null === Oe || "object" !== typeof Oe) throw new TypeError("Object expected");
          (Qe = Ne(Oe.get)) && (Ke.get = Qe), (Qe = Ne(Oe.set)) && (Ke.set = Qe), (Qe = Ne(Oe.init)) && fe.unshift(Qe)
        } else(Qe = Ne(Oe)) && ("field" === Fe ? fe.unshift(Qe) : Ke[ge] = Qe)
      }
      Ue && Object.defineProperty(Ue, Be.name, Ke), ke = !0
    }

    function fe(ee, Me, Pe) {
      for (var Be = arguments.length > 2, fe = 0; fe < Me.length; fe++) Pe = Be ? Me[fe].call(ee, Pe) : Me[fe].call(ee);
      return Be ? Pe : void 0
    }

    function Ee(ee, Me, Pe) {
      return "symbol" === typeof Me && (Me = Me.description ? "[".concat(Me.description, "]") : ""), Object.defineProperty(ee, "name", {
        configurable: !0,
        value: Pe ? "".concat(Pe, " ", Me) : Me
      })
    }
    Object.create;
    Object.create;

    function Ne(ee, Me, Pe, Be) {
      if ("a" === Pe && !Be) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Me ? ee !== Me || !Be : !Me.has(ee)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Pe ? Be : "a" === Pe ? Be.call(ee) : Be ? Be.value : Me.get(ee)
    }

    function Qe(ee, Me, Pe, Be, fe) {
      if ("m" === Be) throw new TypeError("Private method is not writable");
      if ("a" === Be && !fe) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Me ? ee !== Me || !fe : !Me.has(ee)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Be ? fe.call(ee, Pe) : fe ? fe.value = Pe : Me.set(ee, Pe), Pe
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);