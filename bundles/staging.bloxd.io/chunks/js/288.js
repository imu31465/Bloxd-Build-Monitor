export const id = 288;
export const ids = [288];
export const modules = {
  41955: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt,
      f: () => nt,
      i: () => Ct,
      m: () => Qt
    });
    var dt = bt(41750),
      qt = bt(40187),
      Kt = bt(41873),
      Wt = bt(41777);
    class Dt {
      get bM() {
        return this._isDisposed
      }
      constructor(tt, jt, bt) {
        let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Dt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Qt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Ct = arguments.length > 7 ? arguments[7] : void 0,
          Jt = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Wt.e)(), tt && tt.Hx ? this._engine = tt.Hx().HI() : this._engine = tt, this._updatable = bt, this._instanced = Dt, this._divisor = Ct || 1, this._label = Jt, jt instanceof dt.e ? (this._data = null, this._buffer = jt) : (this._data = jt, this._buffer = null), this.byteStride = Qt ? qt : qt * Float32Array.BYTES_PER_ELEMENT, Kt || this.create()
      }
      createVertexBuffer(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Wt = arguments.length > 6 ? arguments[6] : void 0;
        const Dt = Kt ? jt : jt * Float32Array.BYTES_PER_ELEMENT,
          Ct = dt ? Kt ? dt : dt * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new Qt(this._engine, this, tt, this._updatable, !0, Ct, void 0 === qt ? this._instanced : qt, Dt, bt, void 0, void 0, !0, this._divisor || Wt)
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
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !tt && this._buffer || (tt = tt || this._data, tt && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, tt), this._data = tt) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(tt, this._label), this._data = tt) : this._buffer = this._engine.createVertexBuffer(tt, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.EJ > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.EJ, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.EJ, void 0, this._label));
          qt.d.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(tt) {
        this.create(tt)
      }
      updateDirectly(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, tt, dt ? jt : jt * Float32Array.BYTES_PER_ELEMENT, bt ? bt * this.byteStride : void 0), this._data = 0 === jt && void 0 === bt ? tt : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class Qt {
      get bM() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(tt) {
        const jt = 0 != tt;
        this._instanceDivisor = tt, jt !== this._instanced && (this._instanced = jt, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const tt = this.getData();
        return tt ? Array.isArray(tt) ? tt.length / (this.byteStride / 4) - this.byteOffset / 4 : (tt.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(tt, jt, bt, dt, qt, Wt, Vt, pt, It, Tt) {
        let nt, ot = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          rt = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          it = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          Rt = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = tt, "object" === typeof dt && null !== dt ? (nt = dt.updatable ?? !1, qt = dt.postponeInternalCreation, Wt = dt.stride, Vt = dt.instanced, pt = dt.offset, It = dt.size, Tt = dt.type, ot = dt.normalized ?? !1, rt = dt.useBytes ?? !1, it = dt.divisor ?? 1, Rt = dt.takeBufferOwnership ?? !1, this._label = dt.label) : nt = !!dt, jt instanceof Dt ? (this._buffer = jt, this._ownsBuffer = Rt) : (this._buffer = new Dt(tt, jt, nt, Wt, qt, Vt, rt, it, this._label), this._ownsBuffer = !0), this.uniqueId = Qt._Counter++, this._kind = bt, void 0 === Tt) {
          const tt = this.getData();
          this.type = tt ? Jt(tt) : Qt.FLOAT
        } else this.type = Tt;
        const zt = (0, Kt.o)(this.type);
        rt ? (this._size = It || (Wt ? Wt / zt : Ct(bt)), this.byteStride = Wt || this._buffer.byteStride || this._size * zt, this.byteOffset = pt || 0) : (this._size = It || Wt || Ct(bt), this.byteStride = Wt ? Wt * zt : this._buffer.byteStride || this._size * zt, this.byteOffset = (pt || 0) * zt), this.normalized = ot, this._instanced = void 0 !== Vt && Vt, this._instanceDivisor = Vt ? it : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(tt) {
        switch (tt) {
          case Qt.BYTE:
            return 0;
          case Qt.UNSIGNED_BYTE:
            return 1;
          case Qt.SHORT:
            return 2;
          case Qt.UNSIGNED_SHORT:
            return 3;
          case Qt.INT:
            return 4;
          case Qt.UNSIGNED_INT:
            return 5;
          case Qt.FLOAT:
            return 6;
          case Qt.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${tt}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (Qt._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(tt, jt) {
        const bt = this.getData();
        return bt ? (0, Kt.l)(bt, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, tt, jt) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, Kt.o)(this.type)
      }
      ydt() {
        return this.byteOffset / (0, Kt.o)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Kt.o)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(tt) {
        this._buffer.create(tt), this._alignBuffer()
      }
      update(tt) {
        this._buffer.update(tt), this._alignBuffer()
      }
      updateDirectly(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(tt, jt, void 0, bt), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(tt, jt) {
        (0, Kt.g)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, tt, this.normalized, ((tt, bt) => {
          for (let dt = 0; dt < this._size; dt++) jt(tt[dt], bt + dt)
        }))
      }
      _alignBuffer() {}
    }

    function Ct(tt) {
      switch (tt) {
        case Qt.UVKind:
        case Qt.UV2Kind:
        case Qt.UV3Kind:
        case Qt.UV4Kind:
        case Qt.UV5Kind:
        case Qt.UV6Kind:
          return 2;
        case Qt.NormalKind:
        case Qt.PositionKind:
          return 3;
        case Qt.ColorKind:
        case Qt.ColorInstanceKind:
        case Qt.MatricesIndicesKind:
        case Qt.MatricesIndicesExtraKind:
        case Qt.MatricesWeightsKind:
        case Qt.MatricesWeightsExtraKind:
        case Qt.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + tt + "'")
      }
    }

    function Jt(tt) {
      return tt instanceof Int8Array ? Qt.BYTE : tt instanceof Uint8Array ? Qt.UNSIGNED_BYTE : tt instanceof Int16Array ? Qt.SHORT : tt instanceof Uint16Array ? Qt.UNSIGNED_SHORT : tt instanceof Int32Array ? Qt.INT : tt instanceof Uint32Array ? Qt.UNSIGNED_INT : Qt.FLOAT
    }

    function Vt(tt) {
      return (0, Kt.o)(tt)
    }

    function pt(tt, jt, bt, dt, qt, Wt, Dt, Qt) {
      (0, Kt.g)(tt, jt, bt, dt, qt, Wt, Dt, ((tt, jt) => {
        for (let bt = 0; bt < dt; bt++) Qt(tt[bt], jt + bt)
      }))
    }

    function It(tt, jt, bt, dt, qt, Wt, Dt, Qt) {
      return (0, Kt.l)(tt, jt, bt, dt, qt, Wt, Dt, Qt)
    }
    Qt._Counter = 0, Qt.BYTE = 5120, Qt.UNSIGNED_BYTE = 5121, Qt.SHORT = 5122, Qt.UNSIGNED_SHORT = 5123, Qt.INT = 5124, Qt.UNSIGNED_INT = 5125, Qt.FLOAT = 5126, Qt.HALF_FLOAT = 5131, Qt.PositionKind = "position", Qt.NormalKind = "normal", Qt.TangentKind = "tangent", Qt.UVKind = "uv", Qt.UV2Kind = "uv2", Qt.UV3Kind = "uv3", Qt.UV4Kind = "uv4", Qt.UV5Kind = "uv5", Qt.UV6Kind = "uv6", Qt.ColorKind = "color", Qt.ColorInstanceKind = "instanceColor", Qt.MatricesIndicesKind = "matricesIndices", Qt.MatricesWeightsKind = "matricesWeights", Qt.MatricesIndicesExtraKind = "matricesIndicesExtra", Qt.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let Tt = !1;

    function nt() {
      Tt || (Tt = !0, Qt.DeduceStride = Ct, Qt.GetDataType = Jt, Qt.GetTypeByteLength = Vt, Qt.ForEach = pt, Qt.GetFloatData = It)
    }
  },
  41750: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    class dt {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.EJ = 0, this.is32Bits = !1, this.uniqueId = dt._Counter++
      }
    }
    dt._Counter = 0
  },
  41947: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt
    });
    var dt = bt(38548),
      qt = bt(41955);
    class Kt {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || jt && !this.pickedMesh.isVerticesDataPresent(qt.m.NormalKind)) return null;
        let bt, Kt = this.pickedMesh.WWt();
        0 === Kt?.length && (Kt = null);
        const Wt = dt.j.sI[0],
          Dt = dt.j.sI[1],
          Qt = dt.j.sI[2];
        if (jt) {
          const tt = this.pickedMesh.getVerticesData(qt.m.NormalKind);
          let jt = Kt ? dt.o.FromArrayToRef(tt, 3 * Kt[3 * this.faceId], Wt) : Wt.ljt(tt[3 * this.faceId * 3], tt[3 * this.faceId * 3 + 1], tt[3 * this.faceId * 3 + 2]),
            Ct = Kt ? dt.o.FromArrayToRef(tt, 3 * Kt[3 * this.faceId + 1], Dt) : Dt.ljt(tt[3 * (3 * this.faceId + 1)], tt[3 * (3 * this.faceId + 1) + 1], tt[3 * (3 * this.faceId + 1) + 2]),
            Jt = Kt ? dt.o.FromArrayToRef(tt, 3 * Kt[3 * this.faceId + 2], Qt) : Qt.ljt(tt[3 * (3 * this.faceId + 2)], tt[3 * (3 * this.faceId + 2) + 1], tt[3 * (3 * this.faceId + 2) + 2]);
          jt = jt.scale(this.bu), Ct = Ct.scale(this.bv), Jt = Jt.scale(1 - this.bu - this.bv), bt = new dt.o(jt.x + Ct.x + Jt.x, jt.y + Ct.y + Jt.y, jt.z + Ct.z + Jt.z)
        } else {
          const tt = this.pickedMesh.getVerticesData(qt.m.PositionKind),
            jt = Kt ? dt.o.FromArrayToRef(tt, 3 * Kt[3 * this.faceId], Wt) : Wt.ljt(tt[3 * this.faceId * 3], tt[3 * this.faceId * 3 + 1], tt[3 * this.faceId * 3 + 2]),
            Ct = Kt ? dt.o.FromArrayToRef(tt, 3 * Kt[3 * this.faceId + 1], Dt) : Dt.ljt(tt[3 * (3 * this.faceId + 1)], tt[3 * (3 * this.faceId + 1) + 1], tt[3 * (3 * this.faceId + 1) + 2]),
            Jt = Kt ? dt.o.FromArrayToRef(tt, 3 * Kt[3 * this.faceId + 2], Qt) : Qt.ljt(tt[3 * (3 * this.faceId + 2)], tt[3 * (3 * this.faceId + 2) + 1], tt[3 * (3 * this.faceId + 2) + 2]),
            Vt = jt.subtract(Ct),
            pt = Jt.subtract(Ct);
          bt = dt.o.Cross(Vt, pt)
        }
        const Ct = (tt, jt) => {
          if (-1 !== this.thinInstanceIndex) {
            const bt = tt._thinInstanceDataStorage.matrixData,
              qt = this.thinInstanceIndex << 4;
            if (bt && bt.length > qt) {
              const tt = dt.j.Matrix[0];
              dt.c.FromArrayToRef(bt, qt, tt), dt.o.TransformNormalToRef(jt, tt, jt)
            }
          }
          let bt = tt.getWorldMatrix();
          tt.nonUniformScaling && (dt.j.Matrix[0].Tm(bt), bt = dt.j.Matrix[0], bt.setTranslationFromFloats(0, 0, 0), bt.invert(), bt.transposeToRef(dt.j.Matrix[1]), bt = dt.j.Matrix[1]), dt.o.TransformNormalToRef(jt, bt, jt)
        };
        if (tt && Ct(this.pickedMesh, bt), this.ray) {
          const jt = dt.j.sI[0].Tm(bt);
          tt || Ct(this.pickedMesh, jt), dt.o.Dot(jt, this.ray.direction) > 0 && bt.negateInPlace()
        }
        return bt.normalize(), bt
      }
      getTextureCoordinates() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qt.m.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(tt)) return null;
        const jt = this.pickedMesh.WWt();
        if (!jt) return null;
        const bt = this.pickedMesh.getVerticesData(tt);
        if (!bt) return null;
        let Kt = dt.n.FromArray(bt, 2 * jt[3 * this.faceId]),
          Wt = dt.n.FromArray(bt, 2 * jt[3 * this.faceId + 1]),
          Dt = dt.n.FromArray(bt, 2 * jt[3 * this.faceId + 2]);
        return Kt = Kt.scale(this.bu), Wt = Wt.scale(this.bv), Dt = Dt.scale(1 - this.bu - this.bv), new dt.n(Kt.x + Wt.x + Dt.x, Kt.y + Wt.y + Dt.y)
      }
    }
  },
  41777: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt
    });
    var dt = bt(41665);
    let qt = !1;

    function Kt() {
      qt || (qt = !0, dt.ThinEngine.prototype.updateDynamicIndexBuffer = function(tt, jt) {
        let bt;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(tt), bt = tt.is32Bits ? jt instanceof Uint32Array ? jt : new Uint32Array(jt) : jt instanceof Uint16Array ? jt : new Uint16Array(jt), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, bt, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, dt.ThinEngine.prototype.updateDynamicVertexBuffer = function(tt, jt, bt, dt) {
        this.bindArrayBuffer(tt), void 0 === bt && (bt = 0);
        const qt = jt.byteLength || jt.length;
        void 0 === dt || dt >= qt && 0 === bt ? jt instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, bt, new Float32Array(jt)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, bt, jt) : jt instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, bt, new Float32Array(jt).subarray(0, dt / 4)) : (jt = ArrayBuffer.isView(jt) ? new Uint8Array(jt.buffer, jt.byteOffset, dt) : new Uint8Array(jt, 0, dt), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, bt, jt)), this._resetVertexBufferBinding()
      })
    }
  },
  41759: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    class dt {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jt = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = jt, !tt && (tt = jt.createTexture(), !tt)) throw new Error("Unable to create webGL texture");
        this.set(tt)
      }
      setUsage() {}
      set(tt) {
        this._webGLTexture = tt
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(tt) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(tt)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const tt of this._MSAARenderBuffers) this._context.deleteRenderbuffer(tt);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[tt] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  41720: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => it
    });
    var dt = bt(38578),
      qt = bt(41670),
      Kt = bt(38570),
      Wt = bt(40187),
      Dt = bt(38566),
      Qt = bt(41723);
    class Ct {
      constructor() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, tt && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(tt) {
        this._zOffset !== tt && (this._zOffset = tt, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(tt) {
        this._zOffsetUnits !== tt && (this._zOffsetUnits = tt, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(tt) {
        this._cullFace !== tt && (this._cullFace = tt, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(tt) {
        this._cull !== tt && (this._cull = tt, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(tt) {
        this._depthFunc !== tt && (this._depthFunc = tt, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(tt) {
        this._depthMask !== tt && (this._depthMask = tt, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(tt) {
        this._depthTest !== tt && (this._depthTest = tt, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(tt) {
        this._frontFace !== tt && (this._frontFace = tt, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(tt) {
        this.isDirty && (this._isCullDirty && (this.cull ? tt.enable(tt.CULL_FACE) : tt.disable(tt.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (tt.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (tt.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? tt.enable(tt.DEPTH_TEST) : tt.disable(tt.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (tt.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (tt.enable(tt.POLYGON_OFFSET_FILL), tt.polygonOffset(this.zOffset, this.zOffsetUnits)) : tt.disable(tt.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (tt.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class Jt {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(tt) {
        this._func !== tt && (this._func = tt, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(tt) {
        this._backFunc !== tt && (this._backFunc = tt, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(tt) {
        this._funcRef !== tt && (this._funcRef = tt, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(tt) {
        this._funcMask !== tt && (this._funcMask = tt, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(tt) {
        this._opStencilFail !== tt && (this._opStencilFail = tt, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(tt) {
        this._opDepthFail !== tt && (this._opDepthFail = tt, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(tt) {
        this._opStencilDepthPass !== tt && (this._opStencilDepthPass = tt, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(tt) {
        this._backOpStencilFail !== tt && (this._backOpStencilFail = tt, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(tt) {
        this._backOpDepthFail !== tt && (this._backOpDepthFail = tt, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(tt) {
        this._backOpStencilDepthPass !== tt && (this._backOpStencilDepthPass = tt, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(tt) {
        this._mask !== tt && (this._mask = tt, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(tt) {
        this._enabled !== tt && (this._enabled = tt, this._isStencilTestDirty = !0)
      }
      constructor() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, tt && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(tt) {
        if (!tt) return;
        const jt = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = jt ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = jt ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = jt ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = jt ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = jt ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = jt ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = jt ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = jt ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = jt ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = jt ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = jt ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = jt ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? tt.enable(tt.STENCIL_TEST) : tt.disable(tt.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (tt.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (tt.stencilFuncSeparate(tt.FRONT, this.func, this.funcRef, this.funcMask), tt.stencilFuncSeparate(tt.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (tt.stencilOpSeparate(tt.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), tt.stencilOpSeparate(tt.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class Vt {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = Vt.ALWAYS, this.opStencilFail = Vt.KEEP, this.opDepthFail = Vt.KEEP, this.opStencilDepthPass = Vt.REPLACE, this.backFunc = Vt.ALWAYS, this.backOpStencilFail = Vt.KEEP, this.backOpDepthFail = Vt.KEEP, this.backOpStencilDepthPass = Vt.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(tt) {
        this.func = tt
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(tt) {
        this.backFunc = tt
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(tt) {
        this.funcRef = tt
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(tt) {
        this.funcMask = tt
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(tt) {
        this.opStencilFail = tt
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(tt) {
        this.opDepthFail = tt
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(tt) {
        this.opStencilDepthPass = tt
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(tt) {
        this.backOpStencilFail = tt
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(tt) {
        this.backOpDepthFail = tt
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(tt) {
        this.backOpStencilDepthPass = tt
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(tt) {
        this.mask = tt
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(tt) {
        this.enabled = tt
      }
    }
    Vt.ALWAYS = 519, Vt.KEEP = 7680, Vt.REPLACE = 7681;
    var pt = bt(41729),
      It = bt(41707),
      Tt = bt(41653),
      nt = bt(41688),
      ot = bt(41702);

    function rt(tt, jt) {
      if (jt) {
        const {
          requestAnimationFrame: bt
        } = jt;
        if ("function" === typeof bt) return bt(tt)
      }
      if ((0, nt.k)()) {
        const {
          requestAnimationFrame: bt
        } = jt || window;
        if ("function" === typeof bt) return bt(tt)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(tt);
      return setTimeout(tt, 16)
    }
    class it {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(tt) {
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
      get Pqt() {
        return this._useReverseDepthBuffer
      }
      set Pqt(tt) {
        tt !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = tt, this._depthCullingState.depthFunc = tt ? 518 : 515)
      }
      setColorWrite(tt) {
        tt !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = tt)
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
      _getGlobalDefines(tt) {
        if (tt) return this.isNDCHalfZRange ? tt.IS_NDC_HALF_ZRANGE = "" : delete tt.IS_NDC_HALF_ZRANGE, this.Pqt ? tt.USE_REVERSE_DEPTHBUFFER = "" : delete tt.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? tt.USE_EXACT_SRGB_CONVERSIONS = "" : delete tt.USE_EXACT_SRGB_CONVERSIONS);
        {
          let tt = "";
          return this.isNDCHalfZRange && (tt += "#define IS_NDC_HALF_ZRANGE"), this.Pqt && (tt && (tt += "\n"), tt += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (tt && (tt += "\n"), tt += "#define USE_EXACT_SRGB_CONVERSIONS"), tt
        }
      }
      _rebuildInternalTextures() {
        const tt = this._internalTexturesCache.slice();
        for (const jt of tt) jt._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const tt = this._renderTargetWrapperCache.slice();
        for (const jt of tt) jt.textures?.some((tt => 15 === tt.source)) || jt._rebuild()
      }
      _rebuildEffects() {
        for (const tt in this._compiledEffects) {
          const jt = this._compiledEffects[tt];
          jt._pipelineContext = null, jt._prepareEffect()
        }
        qt.d.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        Wt.d.Warn(this.name + " context successfully restored."), this.MI.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(tt) {
        setTimeout((() => {
          this._clearEmptyResources();
          const jt = this._depthCullingState.depthTest,
            bt = this._depthCullingState.depthFunc,
            dt = this._depthCullingState.depthMask,
            qt = this._stencilState.stencilTest;
          tt(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = jt, this._depthCullingState.depthFunc = bt, this._depthCullingState.depthMask = dt, this._stencilState.stencilTest = qt, this._flagContextRestored()
        }), 0)
      }
      get bM() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(tt) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(tt) {}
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
          const tt = new Uint8Array(4),
            jt = [tt, tt, tt, tt, tt, tt];
          this._emptyCubeTexture = this.createRawCubeTexture(jt, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(tt) {
        this._framebufferDimensionsObject = tt
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(tt) {
        if (!tt) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const jt = this._activeRenderLoops.indexOf(tt);
        jt >= 0 && (this._activeRenderLoops.splice(jt, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: tt
            } = this.customAnimationFrameRequester;
            tt && tt(this.customAnimationFrameRequester.mI), delete this.customAnimationFrameRequester.mI
          }
        } else if (0 !== this._frameHandler) {
          const tt = this._frameHandler;
          if (this._frameHandler = 0, (0, nt.k)()) {
            const {
              cancelAnimationFrame: jt
            } = this.getHostWindow() || window;
            if ("function" === typeof jt) return jt(tt)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(tt);
          return clearTimeout(tt)
        }
      }
      hN() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      rJ() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(tt) {
        this._maxFPS = tt, void 0 !== tt && (this._minFrameTime = tt <= 0 ? Number.MAX_VALUE : 1e3 / tt)
      }
      _isOverFrameTime(tt) {
        if (!tt || void 0 === this._maxFPS) return !1;
        const jt = tt - this._lastFrameTime;
        return this._lastFrameTime = tt, this._renderAccumulator += jt, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(tt) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(tt)) {
          let tt = !0;
          (this.bM || !this.renderEvenInBackground && this._windowIsBackground) && (tt = !1), tt && (this.hN(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.rJ())
        }
      }
      _renderLoop(tt) {
        this._processFrame(tt), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let tt = 0; tt < this._activeRenderLoops.length; tt++) {
          (0, this._activeRenderLoops[tt])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(tt, jt) {
        return rt(tt, jt)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.mI = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.mI) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(tt) {
        -1 === this._activeRenderLoops.indexOf(tt) && (this._activeRenderLoops.push(tt), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(tt) {
        this._depthCullingState.depthTest = tt
      }
      setZOffset(tt) {
        this._depthCullingState.zOffset = this.Pqt ? -tt : tt
      }
      getZOffset() {
        const tt = this._depthCullingState.zOffset;
        return this.Pqt ? -tt : tt
      }
      setZOffsetUnits(tt) {
        this._depthCullingState.zOffsetUnits = this.Pqt ? -tt : tt
      }
      getZOffsetUnits() {
        const tt = this._depthCullingState.zOffsetUnits;
        return this.Pqt ? -tt : tt
      }
      getHostWindow() {
        return (0, nt.k)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(tt) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const tt of this.scenes) tt._rebuildTextures();
        for (const tt of this._virtualScenes) tt._rebuildTextures()
      }
      _releaseRenderTargetWrapper(tt) {
        const jt = this._renderTargetWrapperCache.indexOf(tt); - 1 !== jt && this._renderTargetWrapperCache.splice(jt, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(tt, jt, bt) {
        const dt = jt || this.getRenderWidth(),
          qt = bt || this.getRenderHeight(),
          Kt = tt.x || 0,
          Wt = tt.y || 0;
        this._cachedViewport = tt, this._viewport(Kt * dt, Wt * qt, dt * tt.width, qt * tt.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(tt) {
        return new Path2D(tt)
      }
      get description() {
        let tt = this.name + this.version;
        return this._caps.parallelShaderCompile && (tt += " - Parallel shader compilation"), tt
      }
      _createTextureBase(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Dt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Qt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Ct = arguments.length > 7 ? arguments[7] : void 0,
          Jt = arguments.length > 8 ? arguments[8] : void 0,
          Vt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          pt = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          It = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          nt = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          ot = arguments.length > 13 ? arguments[13] : void 0,
          rt = arguments.length > 14 ? arguments[14] : void 0,
          Rt = arguments.length > 15 ? arguments[15] : void 0;
        const zt = "data:" === (tt = tt || "").substring(0, 5),
          lt = "blob:" === tt.substring(0, 5),
          Bt = zt && -1 !== tt.indexOf(";base64,"),
          Yt = pt || new Tt.d(this, 1);
        Yt !== pt && (Yt.label = tt.substring(0, 60));
        const Nt = tt;
        !this._transformTextureUrl || Bt || pt || Vt || (tt = this._transformTextureUrl(tt)), Nt !== tt && (Yt._originalUrl = Nt);
        const vt = tt.lastIndexOf(".");
        let Ot = nt || (vt > -1 ? tt.substring(vt).toLowerCase() : "");
        Ot.indexOf("?") > -1 && (Ot = Ot.split("?")[0]);
        const St = it.GetCompatibleTextureLoader(Ot, ot);
        dt && dt.addPendingData(Yt), Yt.url = tt, Yt.generateMipMaps = !jt, Yt.samplingMode = qt, Yt.invertY = bt, Yt._useSRGBBuffer = this._getUseSRGBBuffer(!!Rt, jt), this._doNotHandleContextLost || (Yt._buffer = Vt);
        let Mt = null;
        Dt && !pt && (Mt = Yt.onLoadedObservable.add(Dt)), pt || this._internalTexturesCache.push(Yt);
        const Ht = (bt, pt) => {
          dt && dt.removePendingData(Yt), tt === Nt ? (Mt && Yt.onLoadedObservable.remove(Mt), Kt.d.UseFallbackTexture && tt !== Kt.d.FallbackTexture && this._createTextureBase(Kt.d.FallbackTexture, jt, Yt.invertY, dt, qt, null, Qt, Ct, Jt, Vt, Yt), bt = (bt || "Unknown error") + (Kt.d.UseFallbackTexture ? " - Fallback texture was used" : ""), Yt.onErrorObservable.notifyObservers({
            message: bt,
            exception: pt
          }), Qt && Qt(bt, pt)) : (Wt.d.Warn(`Failed to load ${tt}, falling back to ${Nt}`), this._createTextureBase(Nt, jt, Yt.invertY, dt, qt, Dt, Qt, Ct, Jt, Vt, Yt, It, nt, ot, rt, Rt))
        };
        if (St) {
          const jt = async tt => {
            (await St).loadData(tt, Yt, ((tt, jt, bt, Kt, Wt, Dt) => {
              Dt ? Ht("TextureLoader failed to load data") : Ct(Yt, Ot, dt, {
                width: tt,
                height: jt
              }, Yt.invertY, !bt, Kt, (() => (Wt(), !1)), qt)
            }), rt)
          };
          if (Vt) {
            const tt = async tt => {
              try {
                await jt(tt)
              } catch (bt) {
                Ht("Failed to parse texture data", bt)
              }
            };
            Vt instanceof ArrayBuffer ? tt(new Uint8Array(Vt)) : ArrayBuffer.isView(Vt) ? tt(Vt) : Qt && Qt("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(tt, (async tt => {
            try {
              await jt(new Uint8Array(tt))
            } catch (bt) {
              Ht("Failed to parse texture data", bt)
            }
          }), void 0, dt ? dt.offlineProvider : void 0, !0, ((tt, jt) => {
            Ht("Unable to load " + (tt && tt.responseURL, jt))
          }))
        } else {
          const bt = tt => {
            lt && !this._doNotHandleContextLost && (Yt._buffer = tt), Ct(Yt, Ot, dt, tt, Yt.invertY, jt, !1, Jt, qt)
          };
          !zt || Bt ? Vt && ("string" === typeof Vt.decoding || Vt.close) ? bt(Vt) : it._FileToolsLoadImage(tt || "", bt, Ht, dt ? dt.offlineProvider : null, ot, Yt.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof Vt || Vt instanceof ArrayBuffer || ArrayBuffer.isView(Vt) || Vt instanceof Blob ? it._FileToolsLoadImage(Vt, bt, Ht, dt ? dt.offlineProvider : null, ot, Yt.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : Vt && bt(Vt)
        }
        return Yt
      }
      _rebuildBuffers() {
        for (const tt of this._uniformBuffers) tt._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, nt.f)() ? document : null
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
        for (const tt in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, tt) && (this._boundTexturesCache[tt] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(tt) {
        this._name = tt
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
      setHardwareScalingLevel(tt) {
        this._hardwareScalingLevel = tt, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(tt) {
        this._doNotHandleContextLost = tt
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(tt, jt, bt) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new Ct, this._stencilStateComposer = new Jt, this._stencilState = new Vt, this._alphaState = new pt.e(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new dt.d, this.onCanvasFocusObservable = new dt.d, this.onNewSceneAddedObservable = new dt.d, this.onResizeObservable = new dt.d, this.onCanvasPointerOutObservable = new dt.d, this.onEffectErrorObservable = new dt.d, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new dt.d, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = tt => this._renderLoop(tt), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new dt.d, this.onAfterShaderCompilationObservable = new dt.d, this.onBeginFrameObservable = new dt.d, this.onEndFrameObservable = new dt.d, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new dt.d, this.MI = new dt.d, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.Zx = new dt.d, this.onReleaseEffectsObservable = new dt.d, Kt.d.Instances.push(this), this.startTime = Qt.d.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, Dt.b.SetMatrixPrecision(!!jt.useLargeWorldRendering || !!jt.useHighPrecisionMatrix), (0, nt.j)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), jt.antialias = tt ?? jt.antialias, jt.deterministicLockstep = jt.deterministicLockstep ?? !1, jt.lockstepMaxSteps = jt.lockstepMaxSteps ?? 4, jt.timeStep = jt.timeStep ?? 1 / 60, jt.stencil = jt.stencil ?? !0, this._audioContext = jt.audioEngineOptions?.audioContext ?? null, this._audioDestination = jt.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = jt.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!jt.doNotHandleContextLost, this._isStencilEnable = !!jt.stencil, this.useExactSrgbConversions = jt.useExactSrgbConversions ?? !1, this.canvasTabIndex = jt.canvasTabIndex ?? this.canvasTabIndex;
        const qt = (0, nt.k)() && window.devicePixelRatio || 1,
          Wt = jt.limitDeviceRatio || qt;
        bt = bt || jt.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = bt, this._hardwareScalingLevel = bt ? 1 / Math.min(Wt, qt) : 1, this._lastDevicePixelRatio = qt, this._creationOptions = jt
      }
      resize() {
        let tt, jt, bt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const tt = (0, nt.k)() && window.devicePixelRatio || 1,
            jt = this._lastDevicePixelRatio / tt;
          this._lastDevicePixelRatio = tt, this._hardwareScalingLevel *= jt
        }
        if ((0, nt.k)() && (0, nt.f)())
          if (this._renderingCanvas) {
            const bt = this._renderingCanvas.getBoundingClientRect?.();
            tt = this._renderingCanvas.clientWidth || bt?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, jt = this._renderingCanvas.clientHeight || bt?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else tt = window.innerWidth, jt = window.innerHeight;
        else tt = this._renderingCanvas ? this._renderingCanvas.width : 100, jt = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(tt / this._hardwareScalingLevel, jt / this._hardwareScalingLevel, bt)
      }
      setSize(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (tt |= 0, jt |= 0, !bt && this._renderingCanvas.width === tt && this._renderingCanvas.height === jt) return !1;
        if (this._renderingCanvas.width = tt, this._renderingCanvas.height = jt, this.scenes) {
          for (let tt = 0; tt < this.scenes.length; tt++) {
            const jt = this.scenes[tt];
            for (let tt = 0; tt < jt.cameras.length; tt++) {
              jt.cameras[tt]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt) {
        throw (0, It.m)("engine.rawTexture")
      }
      createRawCubeTexture(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        throw (0, It.m)("engine.rawTexture")
      }
      createRawTexture3D(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt) {
        throw (0, It.m)("engine.rawTexture")
      }
      createRawTexture2DArray(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt) {
        throw (0, It.m)("engine.rawTexture")
      }
      _sharedInit(tt) {
        this._renderingCanvas = tt
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const tt = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== tt.indexOf("Mobile") || -1 !== tt.indexOf("Mac") && (0, nt.f)() && "ontouchend" in document
        }, this._checkForMobile(), (0, nt.k)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(tt) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(tt, !1)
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
      _createImageBitmapFromSource(tt, jt) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(tt, jt) {
        return createImageBitmap(tt, jt)
      }
      resizeImageBitmap(tt, jt, bt) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(tt) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(tt, jt) {
        if ("undefined" === typeof document) return new OffscreenCanvas(tt, jt);
        const bt = document.createElement("canvas");
        return bt.width = tt, bt.height = jt, bt
      }
      createCanvas(tt, jt) {
        return it._CreateCanvas(tt, jt)
      }
      static _FileToolsLoadImage(tt, jt, bt, dt, qt, Kt, Wt) {
        if (!ot.e.loadImage) throw (0, It.m)("FileTools");
        return ot.e.loadImage(tt, jt, bt, dt, qt, Kt, Wt)
      }
      _loadFile(tt, jt, bt, dt, qt, Kt) {
        const Wt = (0, ot.l)(tt, jt, bt, dt, qt, Kt);
        return this._activeRequests.push(Wt), Wt.onCompleteObservable.add((() => {
          const tt = this._activeRequests.indexOf(Wt); - 1 !== tt && this._activeRequests.splice(tt, 1)
        })), Wt
      }
      static _FileToolsLoadFile(tt, jt, bt, dt, qt, Kt) {
        if (ot.e.loadFile) return ot.e.loadFile(tt, jt, bt, dt, qt, Kt);
        throw (0, It.m)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), qt.d.ResetCache();
        for (const jt of this._activeRequests) jt.abort();
        this._boundRenderFunction = null, this.Zx.notifyObservers(this), this.Zx.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, nt.k)() && window.removeEventListener("resize", this._checkForMobile);
        const tt = Kt.d.Instances.indexOf(this);
        tt >= 0 && Kt.d.Instances.splice(tt, 1), Kt.d.Instances.length || (Kt.d.OnEnginesDisposedObservable.notifyObservers(this), Kt.d.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(tt) {
        throw (0, It.m)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(tt, jt) {
        for (let bt = 0; bt < Kt.d.Instances.length; bt++) {
          const dt = Kt.d.Instances[bt];
          for (let bt = 0; bt < dt.scenes.length; bt++) dt.scenes[bt].markAllMaterialsAsDirty(tt, jt)
        }
      }
      static GetCompatibleTextureLoader(tt, jt) {
        return null
      }
    }
    it._RenderPassIdCounter = 0, it._RescalePostProcessFactory = null, it.CollisionsEpsilon = .001, it.QueueNewFrame = rt
  },
  41674: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt
    });
    class dt {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? dt.ShadersRepository : dt.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? dt.ShadersStore : dt.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? dt.IncludesShadersStore : dt.IncludesShadersStoreWGSL
      }
    }
    dt.ShadersRepository = "src/Shaders/", dt.ShadersStore = {}, dt.IncludesShadersStore = {}, dt.ShadersRepositoryWGSL = "src/ShadersWGSL/", dt.ShadersStoreWGSL = {}, dt.IncludesShadersStoreWGSL = {}
  },
  41694: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => pt,
      g: () => Rt,
      i: () => Tt,
      j: () => It,
      m: () => nt,
      q: () => it,
      u: () => Vt,
      y: () => Ct,
      A: () => Jt,
      C: () => Qt,
      D: () => Dt
    });
    class dt {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(tt) {
        tt && this.program && tt(this.program)
      }
      setEngine(tt) {
        this.engine = tt
      }
      _fillEffectInformation(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        const Qt = this.engine;
        if (Qt.supportsUniformBuffers)
          for (const Jt in jt) tt.bindUniformBlock(Jt, jt[Jt]);
        let Ct;
        for (this.engine.getUniforms(this, bt).forEach(((tt, jt) => {
            dt[bt[jt]] = tt
          })), this._uniforms = dt, Ct = 0; Ct < qt.length; Ct++) {
          null == tt.getUniform(qt[Ct]) && (qt.splice(Ct, 1), Ct--)
        }
        qt.forEach(((tt, jt) => {
          Kt[tt] = jt
        }));
        for (const Jt of Qt.getAttributes(this, Wt)) Dt.push(Jt)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(tt, jt) {
        const bt = this._valueCache[tt],
          dt = jt.updateFlag;
        if (void 0 !== bt && bt === dt) return !1;
        const qt = jt.RKt();
        let Kt = this._matrixValueCache[tt];
        if (void 0 !== bt && null !== bt && void 0 !== Kt) {
          let jt = !0;
          for (let tt = 15; tt >= 0; tt--)
            if (Kt[tt] !== qt[tt]) {
              jt = !1;
              break
            } if (jt) return this._valueCache[tt] = dt, !1
        }
        return void 0 === Kt && (Kt = this._matrixValueCache[tt] = new Float32Array(16)), Kt.set(qt), this._valueCache[tt] = dt, !0
      }
      _cacheFloat2(tt, jt, bt) {
        let dt = this._valueCache[tt];
        if (!dt || 2 !== dt.length) return dt = [jt, bt], this._valueCache[tt] = dt, !0;
        let qt = !1;
        return dt[0] !== jt && (dt[0] = jt, qt = !0), dt[1] !== bt && (dt[1] = bt, qt = !0), qt
      }
      _cacheFloat3(tt, jt, bt, dt) {
        let qt = this._valueCache[tt];
        if (!qt || 3 !== qt.length) return qt = [jt, bt, dt], this._valueCache[tt] = qt, !0;
        let Kt = !1;
        return qt[0] !== jt && (qt[0] = jt, Kt = !0), qt[1] !== bt && (qt[1] = bt, Kt = !0), qt[2] !== dt && (qt[2] = dt, Kt = !0), Kt
      }
      _cacheFloat4(tt, jt, bt, dt, qt) {
        let Kt = this._valueCache[tt];
        if (!Kt || 4 !== Kt.length) return Kt = [jt, bt, dt, qt], this._valueCache[tt] = Kt, !0;
        let Wt = !1;
        return Kt[0] !== jt && (Kt[0] = jt, Wt = !0), Kt[1] !== bt && (Kt[1] = bt, Wt = !0), Kt[2] !== dt && (Kt[2] = dt, Wt = !0), Kt[3] !== qt && (Kt[3] = qt, Wt = !0), Wt
      }
      setInt(tt, jt) {
        const bt = this._valueCache[tt];
        void 0 !== bt && bt === jt || this.engine.setInt(this._uniforms[tt], jt) && (this._valueCache[tt] = jt)
      }
      setInt2(tt, jt, bt) {
        this._cacheFloat2(tt, jt, bt) && (this.engine.setInt2(this._uniforms[tt], jt, bt) || (this._valueCache[tt] = null))
      }
      setInt3(tt, jt, bt, dt) {
        this._cacheFloat3(tt, jt, bt, dt) && (this.engine.setInt3(this._uniforms[tt], jt, bt, dt) || (this._valueCache[tt] = null))
      }
      setInt4(tt, jt, bt, dt, qt) {
        this._cacheFloat4(tt, jt, bt, dt, qt) && (this.engine.setInt4(this._uniforms[tt], jt, bt, dt, qt) || (this._valueCache[tt] = null))
      }
      setIntArray(tt, jt) {
        this._valueCache[tt] = null, this.engine.setIntArray(this._uniforms[tt], jt)
      }
      setIntArray2(tt, jt) {
        this._valueCache[tt] = null, this.engine.setIntArray2(this._uniforms[tt], jt)
      }
      setIntArray3(tt, jt) {
        this._valueCache[tt] = null, this.engine.setIntArray3(this._uniforms[tt], jt)
      }
      setIntArray4(tt, jt) {
        this._valueCache[tt] = null, this.engine.setIntArray4(this._uniforms[tt], jt)
      }
      setUInt(tt, jt) {
        const bt = this._valueCache[tt];
        void 0 !== bt && bt === jt || this.engine.setUInt(this._uniforms[tt], jt) && (this._valueCache[tt] = jt)
      }
      setUInt2(tt, jt, bt) {
        this._cacheFloat2(tt, jt, bt) && (this.engine.setUInt2(this._uniforms[tt], jt, bt) || (this._valueCache[tt] = null))
      }
      setUInt3(tt, jt, bt, dt) {
        this._cacheFloat3(tt, jt, bt, dt) && (this.engine.setUInt3(this._uniforms[tt], jt, bt, dt) || (this._valueCache[tt] = null))
      }
      setUInt4(tt, jt, bt, dt, qt) {
        this._cacheFloat4(tt, jt, bt, dt, qt) && (this.engine.setUInt4(this._uniforms[tt], jt, bt, dt, qt) || (this._valueCache[tt] = null))
      }
      setUIntArray(tt, jt) {
        this._valueCache[tt] = null, this.engine.setUIntArray(this._uniforms[tt], jt)
      }
      setUIntArray2(tt, jt) {
        this._valueCache[tt] = null, this.engine.setUIntArray2(this._uniforms[tt], jt)
      }
      setUIntArray3(tt, jt) {
        this._valueCache[tt] = null, this.engine.setUIntArray3(this._uniforms[tt], jt)
      }
      setUIntArray4(tt, jt) {
        this._valueCache[tt] = null, this.engine.setUIntArray4(this._uniforms[tt], jt)
      }
      setArray(tt, jt) {
        this._valueCache[tt] = null, this.engine.setArray(this._uniforms[tt], jt)
      }
      setArray2(tt, jt) {
        this._valueCache[tt] = null, this.engine.setArray2(this._uniforms[tt], jt)
      }
      setArray3(tt, jt) {
        this._valueCache[tt] = null, this.engine.setArray3(this._uniforms[tt], jt)
      }
      setArray4(tt, jt) {
        this._valueCache[tt] = null, this.engine.setArray4(this._uniforms[tt], jt)
      }
      setMatrices(tt, jt) {
        jt && (this._valueCache[tt] = null, this.engine.setMatrices(this._uniforms[tt], jt))
      }
      setMatrix(tt, jt) {
        this._cacheMatrix(tt, jt) && (this.engine.setMatrices(this._uniforms[tt], jt.RKt()) || (this._valueCache[tt] = null))
      }
      setMatrix3x3(tt, jt) {
        this._valueCache[tt] = null, this.engine.setMatrix3x3(this._uniforms[tt], jt)
      }
      setMatrix2x2(tt, jt) {
        this._valueCache[tt] = null, this.engine.setMatrix2x2(this._uniforms[tt], jt)
      }
      setFloat(tt, jt) {
        const bt = this._valueCache[tt];
        void 0 !== bt && bt === jt || this.engine.setFloat(this._uniforms[tt], jt) && (this._valueCache[tt] = jt)
      }
      setVector2(tt, jt) {
        this._cacheFloat2(tt, jt.x, jt.y) && (this.engine.setFloat2(this._uniforms[tt], jt.x, jt.y) || (this._valueCache[tt] = null))
      }
      setFloat2(tt, jt, bt) {
        this._cacheFloat2(tt, jt, bt) && (this.engine.setFloat2(this._uniforms[tt], jt, bt) || (this._valueCache[tt] = null))
      }
      setVector3(tt, jt) {
        this._cacheFloat3(tt, jt.x, jt.y, jt.z) && (this.engine.setFloat3(this._uniforms[tt], jt.x, jt.y, jt.z) || (this._valueCache[tt] = null))
      }
      setFloat3(tt, jt, bt, dt) {
        this._cacheFloat3(tt, jt, bt, dt) && (this.engine.setFloat3(this._uniforms[tt], jt, bt, dt) || (this._valueCache[tt] = null))
      }
      setVector4(tt, jt) {
        this._cacheFloat4(tt, jt.x, jt.y, jt.z, jt.w) && (this.engine.setFloat4(this._uniforms[tt], jt.x, jt.y, jt.z, jt.w) || (this._valueCache[tt] = null))
      }
      setQuaternion(tt, jt) {
        this._cacheFloat4(tt, jt.x, jt.y, jt.z, jt.w) && (this.engine.setFloat4(this._uniforms[tt], jt.x, jt.y, jt.z, jt.w) || (this._valueCache[tt] = null))
      }
      setFloat4(tt, jt, bt, dt, qt) {
        this._cacheFloat4(tt, jt, bt, dt, qt) && (this.engine.setFloat4(this._uniforms[tt], jt, bt, dt, qt) || (this._valueCache[tt] = null))
      }
      setColor3(tt, jt) {
        this._cacheFloat3(tt, jt.r, jt.g, jt.b) && (this.engine.setFloat3(this._uniforms[tt], jt.r, jt.g, jt.b) || (this._valueCache[tt] = null))
      }
      setColor4(tt, jt, bt) {
        this._cacheFloat4(tt, jt.r, jt.g, jt.b, bt) && (this.engine.setFloat4(this._uniforms[tt], jt.r, jt.g, jt.b, bt) || (this._valueCache[tt] = null))
      }
      setDirectColor4(tt, jt) {
        this._cacheFloat4(tt, jt.r, jt.g, jt.b, jt.a) && (this.engine.setFloat4(this._uniforms[tt], jt.r, jt.g, jt.b, jt.a) || (this._valueCache[tt] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var qt = bt(41702);
    const Kt = new WeakMap,
      Wt = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function Dt(tt) {
      let jt = Kt.get(tt);
      if (!jt) {
        if (!tt) return Wt;
        jt = {
          _webGLVersion: tt.TEXTURE_BINDING_3D ? 2 : 1,
          _context: tt,
          parallelShaderCompile: tt.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, Kt.set(tt, jt)
      }
      return jt
    }

    function Qt(tt) {
      Kt.delete(tt)
    }

    function Ct(tt, jt, bt, dt, qt, Kt) {
      const Wt = Dt(dt);
      Kt || (Kt = Wt._createShaderProgramInjection ?? pt);
      return Kt(tt, rt(jt, "vertex", dt, Wt._contextWasLost), rt(bt, "fragment", dt, Wt._contextWasLost), dt, qt, Wt.validateShaderPrograms)
    }

    function Jt(tt, jt, bt, dt, qt) {
      let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Wt = arguments.length > 6 ? arguments[6] : void 0;
      const Qt = Dt(qt);
      Wt || (Wt = Qt._createShaderProgramInjection ?? pt);
      const Ct = Qt._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return Wt(tt, ot(jt, "vertex", dt, Ct, qt, Qt._contextWasLost), ot(bt, "fragment", dt, Ct, qt, Qt._contextWasLost), qt, Kt, Qt.validateShaderPrograms)
    }

    function Vt(tt, jt) {
      const bt = new dt,
        qt = Dt(tt);
      return qt.parallelShaderCompile && !qt.disableParallelShaderCompile && (bt.isParallelCompiled = !0), bt.context = qt._context, bt
    }

    function pt(tt, jt, bt, dt) {
      let qt = arguments.length > 5 ? arguments[5] : void 0;
      const Kt = dt.createProgram();
      if (tt.program = Kt, !Kt) throw new Error("Unable to create program");
      return dt.attachShader(Kt, jt), dt.attachShader(Kt, bt), dt.linkProgram(Kt), tt.context = dt, tt.vertexShader = jt, tt.fragmentShader = bt, tt.isParallelCompiled || Tt(tt, dt, qt), Kt
    }

    function It(tt, jt, bt) {
      const dt = tt;
      if (dt._isDisposed) return !1;
      const qt = Dt(jt);
      return !!(qt && qt.parallelShaderCompile && qt.parallelShaderCompile.COMPLETION_STATUS_KHR && dt.program && jt.getProgramParameter(dt.program, qt.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (Tt(dt, jt, bt), !0)
    }

    function Tt(tt, jt, bt) {
      const dt = tt.context,
        qt = tt.vertexShader,
        Kt = tt.fragmentShader,
        Wt = tt.program;
      if (!dt.getProgramParameter(Wt, dt.LINK_STATUS)) {
        if (!jt.getShaderParameter(qt, jt.COMPILE_STATUS)) {
          const bt = jt.getShaderInfoLog(qt);
          if (bt) throw tt.vertexCompilationError = bt, new Error("VERTEX SHADER " + bt)
        }
        if (!jt.getShaderParameter(Kt, jt.COMPILE_STATUS)) {
          const bt = jt.getShaderInfoLog(Kt);
          if (bt) throw tt.fragmentCompilationError = bt, new Error("FRAGMENT SHADER " + bt)
        }
        const bt = dt.getProgramInfoLog(Wt);
        if (bt) throw tt.programLinkError = bt, new Error(bt)
      }
      if (bt) {
        dt.validateProgram(Wt);
        if (!dt.getProgramParameter(Wt, dt.VALIDATE_STATUS)) {
          const jt = dt.getProgramInfoLog(Wt);
          if (jt) throw tt.programValidationError = jt, new Error(jt)
        }
      }
      dt.deleteShader(qt), dt.deleteShader(Kt), tt.vertexShader = void 0, tt.fragmentShader = void 0, tt.onCompiled && (tt.onCompiled(), tt.onCompiled = void 0)
    }

    function nt(tt, jt, bt, dt, qt, Kt, Wt, Qt, Vt) {
      let pt = arguments.length > 10 ? arguments[10] : void 0,
        It = arguments.length > 11 ? arguments[11] : void 0,
        Tt = arguments.length > 12 ? arguments[12] : void 0;
      const nt = Dt(tt.context);
      It || (It = nt.createRawShaderProgramInjection ?? Ct), Tt || (Tt = nt.createShaderProgramInjection ?? Jt);
      const ot = tt;
      ot.program = dt ? It(ot, jt, bt, ot.context, Vt) : Tt(ot, jt, bt, Qt, ot.context, Vt), ot.program.__SPECTOR_rebuildProgram = Wt, pt()
    }

    function ot(tt, jt, bt, dt, Kt, Wt) {
      return rt((0, qt.g)(tt, bt, dt), jt, Kt, Wt)
    }

    function rt(tt, jt, bt, dt) {
      const qt = bt.createShader("vertex" === jt ? bt.VERTEX_SHADER : bt.FRAGMENT_SHADER);
      if (!qt) {
        let tt, qt = bt.NO_ERROR;
        for (;
          (tt = bt.getError()) !== bt.NO_ERROR;) qt = tt;
        throw new Error(`Something went wrong while creating a gl ${jt} shader object. gl error=${qt}, gl isContextLost=${bt.isContextLost()}, _contextWasLost=${dt}`)
      }
      return bt.shaderSource(qt, tt), bt.compileShader(qt), qt
    }

    function it(tt, jt) {
      jt.useProgram(tt)
    }

    function Rt(tt, jt) {
      const bt = tt;
      if (!bt.isParallelCompiled) return void jt(tt);
      const dt = bt.onCompiled;
      bt.onCompiled = () => {
        dt?.(), jt(tt)
      }
    }
  },
  41665: (tt, jt, bt) => {
    bt.d(jt, {
      ThinEngine: () => lt
    });
    var dt = bt(41670),
      qt = bt(41694),
      Kt = bt(41720),
      Wt = bt(41738),
      Dt = bt(40187),
      Qt = bt(41688);
    class Ct {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(tt, jt, bt, dt, qt) {
        if (qt.drawBuffersExtensionDisabled) {
          const jt = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          tt = tt.replace(jt, "")
        }
        return tt
      }
    }
    const Jt = /(flat\s)?\s*varying\s*.*/;
    class Vt {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(tt) {
        return tt.replace("attribute", "in")
      }
      varyingCheck(tt, jt) {
        return Jt.test(tt)
      }
      varyingProcessor(tt, jt) {
        return tt.replace("varying", jt ? "in" : "out")
      }
      postProcessor(tt, jt, bt) {
        const dt = -1 !== tt.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (tt = (tt = tt.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), bt) {
          const bt = -1 !== tt.search(/layout *\(location *= *0\) *out/g),
            qt = -1 !== jt.indexOf("#define DUAL_SOURCE_BLENDING"),
            Kt = qt ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          qt && (tt = "#extension GL_EXT_blend_func_extended : require\n" + tt), tt = (tt = (tt = (tt = (tt = (tt = (tt = tt.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (dt || bt ? "" : Kt) + "void main(")
        } else {
          jt.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (tt = "invariant gl_Position;\n" + tt);
          if (-1 !== jt.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + tt
        }
        return tt
      }
    }
    var pt = bt(41745),
      It = bt(41754),
      Tt = bt(41759),
      nt = bt(41653),
      ot = bt(41702),
      rt = bt(41680),
      it = bt(41762),
      Rt = bt(41729);
    class zt {}
    class lt extends Kt.e {
      get name() {
        return this._name
      }
      set name(tt) {
        this._name = tt
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return dt.d.ShadersRepository
      }
      static set ShadersRepository(tt) {
        dt.d.ShadersRepository = tt
      }
      get supportsUniformBuffers() {
        return this.WT > 1 && !this.disableUniformBuffers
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
      constructor(tt, jt, bt, dt) {
        if (bt = bt || {}, super(jt ?? bt.antialias, bt, dt), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !tt) return;
        let Kt;
        if (tt.getContext) {
          if (Kt = tt, void 0 === bt.preserveDrawingBuffer && (bt.preserveDrawingBuffer = !1), void 0 === bt.xrCompatible && (bt.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const tt = navigator.userAgent;
            for (const jt of lt.ExceptionList) {
              const dt = jt.key,
                qt = jt.targets;
              if (new RegExp(dt).test(tt)) {
                if (jt.capture && jt.captureConstraint) {
                  const bt = jt.capture,
                    dt = jt.captureConstraint,
                    qt = new RegExp(bt).exec(tt);
                  if (qt && qt.length > 0) {
                    if (parseInt(qt[qt.length - 1]) >= dt) continue
                  }
                }
                for (const tt of qt) switch (tt) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    bt.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, qt.C)(this._gl)
            } : (this._onContextLost = tt => {
              tt.preventDefault(), this._contextWasLost = !0, (0, qt.C)(this._gl), Dt.d.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, Kt.addEventListener("webglcontextrestored", this._onContextRestored, !1), bt.powerPreference = bt.powerPreference || "high-performance"), Kt.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (bt.xrCompatible = !1), !bt.disableWebGL2Support) try {
            this._gl = Kt.getContext("webgl2", bt) || Kt.getContext("experimental-webgl2", bt), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (Jt) {}
          if (!this._gl) {
            if (!Kt) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = Kt.getContext("webgl", bt) || Kt.getContext("experimental-webgl", bt)
            } catch (Jt) {
              throw new Error("WebGL not supported", {
                cause: Jt
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = tt, Kt = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const jt = this._gl.getContextAttributes();
          jt && (bt.stencil = jt.stencil)
        }
        this._sharedInit(Kt), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== bt.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = bt.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let qt = 0; qt < this._caps.maxVertexAttribs; qt++) this._currentBufferPointers[qt] = new zt;
        this._shaderProcessor = this.WT > 1 ? new Vt : new Ct;
        const Wt = `Babylon.js v${lt.Version}`;
        Dt.d.Log(Wt + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Wt);
        const Qt = (0, qt.D)(this._gl);
        Qt.validateShaderPrograms = this.validateShaderPrograms, Qt.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(tt) {
        return null
      }
      areAllEffectsReady() {
        for (const tt in this._compiledEffects) {
          if (!this._compiledEffects[tt].isReady()) return !1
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
        const tt = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != tt && (this._glRenderer = this._gl.getParameter(tt.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(tt.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const jt = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!jt, this._alphaState = new Rt.e(this._caps.blendParametersPerTarget), jt && (this._gl.blendEquationSeparateIndexed = jt.blendEquationSeparateiOES.bind(jt), this._gl.blendEquationIndexed = jt.blendEquationiOES.bind(jt), this._gl.blendFuncSeparateIndexed = jt.blendFuncSeparateiOES.bind(jt), this._gl.blendFuncIndexed = jt.blendFunciOES.bind(jt), this._gl.colorMaskIndexed = jt.colorMaskiOES.bind(jt), this._gl.disableIndexed = jt.disableiOES.bind(jt), this._gl.enableIndexed = jt.enableiOES.bind(jt)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const tt = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== tt) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = tt.drawBuffersWEBGL.bind(tt), this._caps.maxDrawBuffers = this._gl.getParameter(tt.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let jt = 0; jt < 16; jt++) this._gl["COLOR_ATTACHMENT" + jt + "_WEBGL"] = tt["COLOR_ATTACHMENT" + jt + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const tt = this._gl.getExtension("WEBGL_depth_texture");
          null != tt && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = tt.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const tt = this._gl.getExtension("OES_vertex_array_object");
          null != tt && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = tt.createVertexArrayOES.bind(tt), this._gl.bindVertexArray = tt.bindVertexArrayOES.bind(tt), this._gl.deleteVertexArray = tt.deleteVertexArrayOES.bind(tt))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const tt = this._gl.getExtension("ANGLE_instanced_arrays");
          null != tt ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = tt.drawArraysInstancedANGLE.bind(tt), this._gl.drawElementsInstanced = tt.drawElementsInstancedANGLE.bind(tt), this._gl.vertexAttribDivisor = tt.vertexAttribDivisorANGLE.bind(tt)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const tt = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            jt = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (tt && jt && (this._caps.highPrecisionShaderSupported = 0 !== tt.precision && 0 !== jt.precision, this._caps.shaderFloatPrecision = Math.min(tt.precision, jt.precision)), !this._shouldUseHighPrecisionShader) {
            const tt = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              jt = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            tt && jt && (this._caps.shaderFloatPrecision = Math.min(tt.precision, jt.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const tt = this._gl.getExtension("EXT_blend_minmax");
          null != tt && (this._caps.blendMinMax = !0, this._gl.MAX = tt.MAX_EXT, this._gl.MIN = tt.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const tt = this._gl.getExtension("EXT_sRGB");
            null != tt && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: tt.SRGB_EXT,
              SRGB8: tt.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: tt.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const tt = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== tt && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && tt)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let bt = 0; bt < this._maxSimultaneousTextures; bt++) this._nextFreeTextureSlots.push(bt);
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
      get WT() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const tt = this._workingCanvas.getContext("2d");
        tt && (this._workingContext = tt)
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
        const tt = this.getGlInfo();
        return tt && tt.renderer ? tt.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Kt = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = Kt;
        let Wt = 0;
        if (jt && tt) {
          let jt = !0;
          if (this._currentRenderTarget) {
            const bt = this._currentRenderTarget.texture?.format;
            if (void 0 !== bt && (0, it.h)(bt)) {
              const bt = this._currentRenderTarget.texture?.type;
              void 0 !== bt && (0, it.k)(bt) ? (lt._TempClearColorUint32[0] = 255 * tt.r, lt._TempClearColorUint32[1] = 255 * tt.g, lt._TempClearColorUint32[2] = 255 * tt.b, lt._TempClearColorUint32[3] = 255 * tt.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, lt._TempClearColorUint32), jt = !1) : (lt._TempClearColorInt32[0] = 255 * tt.r, lt._TempClearColorInt32[1] = 255 * tt.g, lt._TempClearColorInt32[2] = 255 * tt.b, lt._TempClearColorInt32[3] = 255 * tt.a, this._gl.clearBufferiv(this._gl.COLOR, 0, lt._TempClearColorInt32), jt = !1)
            }
          }
          jt && (this._gl.clearColor(tt.r, tt.g, tt.b, void 0 !== tt.a ? tt.a : 1), Wt |= this._gl.COLOR_BUFFER_BIT)
        }
        bt && (this.Pqt ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), Wt |= this._gl.DEPTH_BUFFER_BIT), dt && (this._gl.clearStencil(qt), Wt |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(Wt)
      }
      _clearColorAttachment(tt, jt, bt, dt) {
        if ((0, it.h)(bt)) {
          const bt = (0, it.k)(dt),
            qt = bt ? lt._TempClearColorUint32 : lt._TempClearColorInt32;
          return qt[0] = jt.r, qt[1] = jt.g, qt[2] = jt.b, qt[3] = jt.a, void(bt ? this._gl.clearBufferuiv(this._gl.COLOR, tt, qt) : this._gl.clearBufferiv(this._gl.COLOR, tt, qt))
        }
        lt._TempClearColorFloat32[0] = jt.r, lt._TempClearColorFloat32[1] = jt.g, lt._TempClearColorFloat32[2] = jt.b, lt._TempClearColorFloat32[3] = jt.a, this._gl.clearBufferfv(this._gl.COLOR, tt, lt._TempClearColorFloat32)
      }
      _viewport(tt, jt, bt, dt) {
        tt === this._viewportCached.x && jt === this._viewportCached.y && bt === this._viewportCached.z && dt === this._viewportCached.w || (this._viewportCached.x = tt, this._viewportCached.y = jt, this._viewportCached.z = bt, this._viewportCached.w = dt, this._gl.viewport(tt, jt, bt, dt))
      }
      rJ() {
        super.rJ(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = arguments.length > 3 ? arguments[3] : void 0,
          qt = arguments.length > 4 ? arguments[4] : void 0,
          Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Qt = tt;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = tt, this._integerMRTAttachmentsMask = !tt.isMulti && tt.texture && (0, it.h)(tt.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(Qt._framebuffer);
        const Ct = this._gl;
        tt.isMulti || (tt.is2DArray || tt.is3D ? (Ct.framebufferTextureLayer(Ct.FRAMEBUFFER, Ct.COLOR_ATTACHMENT0, tt.texture._hardwareTexture?.underlyingResource, Kt, Wt), Qt._currentLOD = Kt) : tt.isCube ? Ct.framebufferTexture2D(Ct.FRAMEBUFFER, Ct.COLOR_ATTACHMENT0, Ct.TEXTURE_CUBE_MAP_POSITIVE_X + jt, tt.texture._hardwareTexture?.underlyingResource, Kt) : Qt._currentLOD !== Kt && (Ct.framebufferTexture2D(Ct.FRAMEBUFFER, Ct.COLOR_ATTACHMENT0, Ct.TEXTURE_2D, tt.texture._hardwareTexture?.underlyingResource, Kt), Qt._currentLOD = Kt));
        const Jt = tt._depthStencilTexture;
        if (Jt) {
          tt.is3D && (tt.texture.width === Jt.width && tt.texture.height === Jt.height && tt.texture.depth === Jt.depth || Dt.d.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const bt = tt._depthStencilTextureWithStencil ? Ct.DEPTH_STENCIL_ATTACHMENT : Ct.DEPTH_ATTACHMENT;
          tt.is2DArray || tt.is3D ? Ct.framebufferTextureLayer(Ct.FRAMEBUFFER, bt, Jt._hardwareTexture?.underlyingResource, Kt, Wt) : tt.isCube ? Ct.framebufferTexture2D(Ct.FRAMEBUFFER, bt, Ct.TEXTURE_CUBE_MAP_POSITIVE_X + jt, Jt._hardwareTexture?.underlyingResource, Kt) : Ct.framebufferTexture2D(Ct.FRAMEBUFFER, bt, Ct.TEXTURE_2D, Jt._hardwareTexture?.underlyingResource, Kt)
        }
        Qt._MSAAFramebuffer && this._bindUnboundFramebuffer(Qt._MSAAFramebuffer), this._cachedViewport && !qt ? this.setViewport(this._cachedViewport, bt, dt) : (bt || (bt = tt.width, Kt && (bt /= Math.pow(2, Kt))), dt || (dt = tt.height, Kt && (dt /= Math.pow(2, Kt))), this._viewport(0, 0, bt, dt)), this.wipeCaches()
      }
      setStateCullFaceType(tt, jt) {
        const bt = this.cullBackFaces ?? tt ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== bt || jt) && (this._depthCullingState.cullFace = bt)
      }
      setState(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          qt = arguments.length > 4 ? arguments[4] : void 0,
          Kt = arguments.length > 5 ? arguments[5] : void 0,
          Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== tt || bt) && (this._depthCullingState.cull = tt), this.setStateCullFaceType(qt, bt), this.setZOffset(jt), this.setZOffsetUnits(Wt);
        const Dt = dt ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== Dt || bt) && (this._depthCullingState.frontFace = Dt), this._stencilStateComposer.stencilMaterial = Kt
      }
      _resolveAndGenerateMipMapsFramebuffer(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        tt.disableAutomaticMSAAResolve || (tt.isMulti ? this.resolveMultiFramebuffer(tt) : this.resolveFramebuffer(tt)), jt || (tt.isMulti ? this.generateMipMapsMultiFramebuffer(tt) : this.generateMipMapsFramebuffer(tt))
      }
      _bindUnboundFramebuffer(tt) {
        this._currentFramebuffer !== tt && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, tt), this._currentFramebuffer = tt)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(tt) {
        const jt = this._getTextureTarget(tt);
        this._bindTextureDirectly(jt, tt, !0), this._gl.generateMipmap(jt), this._bindTextureDirectly(jt, null)
      }
      unBindFramebuffer(tt, jt, bt) {
        const dt = tt;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(tt, jt), bt && (dt._MSAAFramebuffer && this._bindUnboundFramebuffer(dt._framebuffer), bt()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(tt) {
        tt.isMulti || !tt.texture?.generateMipMaps || tt.isCube || this.generateMipmaps(tt.texture)
      }
      resolveFramebuffer(tt) {
        const jt = tt,
          bt = this._gl;
        if (!jt._MSAAFramebuffer || jt.isMulti) return;
        let dt = jt.resolveMSAAColors ? bt.COLOR_BUFFER_BIT : 0;
        dt |= jt._generateDepthBuffer && jt.resolveMSAADepth ? bt.DEPTH_BUFFER_BIT : 0, dt |= jt._generateStencilBuffer && jt.resolveMSAAStencil ? bt.STENCIL_BUFFER_BIT : 0, bt.bindFramebuffer(bt.READ_FRAMEBUFFER, jt._MSAAFramebuffer), bt.bindFramebuffer(bt.DRAW_FRAMEBUFFER, jt._framebuffer), bt.blitFramebuffer(0, 0, tt.width, tt.height, 0, 0, tt.width, tt.height, dt, bt.NEAREST)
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
      createVertexBuffer(tt, jt, bt) {
        return this._createVertexBuffer(tt, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(tt, jt) {
        const bt = this._gl.createBuffer();
        if (!bt) throw new Error("Unable to create vertex buffer");
        const dt = new pt.d(bt);
        return this.bindArrayBuffer(dt), "number" !== typeof tt ? tt instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(tt), jt), dt.EJ = 4 * tt.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, tt, jt), dt.EJ = tt.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(tt), jt), dt.EJ = tt), this._resetVertexBufferBinding(), dt.references = 1, dt
      }
      createDynamicVertexBuffer(tt, jt) {
        return this._createVertexBuffer(tt, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(tt, jt, bt) {
        const dt = this._gl.createBuffer(),
          qt = new pt.d(dt);
        if (!dt) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(qt);
        const Kt = this._normalizeIndexData(tt);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Kt, jt ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), qt.references = 1, qt.is32Bits = 4 === Kt.BYTES_PER_ELEMENT, qt
      }
      _normalizeIndexData(tt) {
        if (2 === tt.BYTES_PER_ELEMENT) return tt;
        if (this._caps.uintIndices) {
          if (tt instanceof Uint32Array) return tt;
          for (let jt = 0; jt < tt.length; jt++)
            if (tt[jt] >= 65535) return new Uint32Array(tt);
          return new Uint16Array(tt)
        }
        return new Uint16Array(tt)
      }
      bindArrayBuffer(tt) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(tt, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(tt, jt, bt) {
        const dt = tt.program,
          qt = this._gl.getUniformBlockIndex(dt, jt);
        this._gl.uniformBlockBinding(dt, qt, bt)
      }
      bindIndexBuffer(tt) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(tt, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(tt, jt) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[jt] !== tt) && (this._gl.bindBuffer(jt, tt ? tt.underlyingResource : null), this._currentBoundBuffer[jt] = tt)
      }
      updateArrayBuffer(tt) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, tt)
      }
      _vertexAttribPointer(tt, jt, bt, dt, qt, Kt, Wt) {
        const Dt = this._currentBufferPointers[jt];
        if (!Dt) return;
        let Qt = !1;
        Dt.active ? (Dt.buffer !== tt && (Dt.buffer = tt, Qt = !0), Dt.size !== bt && (Dt.size = bt, Qt = !0), Dt.type !== dt && (Dt.type = dt, Qt = !0), Dt.normalized !== qt && (Dt.normalized = qt, Qt = !0), Dt.stride !== Kt && (Dt.stride = Kt, Qt = !0), Dt.offset !== Wt && (Dt.offset = Wt, Qt = !0)) : (Qt = !0, Dt.active = !0, Dt.index = jt, Dt.size = bt, Dt.type = dt, Dt.normalized = qt, Dt.stride = Kt, Dt.offset = Wt, Dt.buffer = tt), (Qt || this._vaoRecordInProgress) && (this.bindArrayBuffer(tt), dt === this._gl.UNSIGNED_INT || dt === this._gl.INT ? this._gl.vertexAttribIPointer(jt, bt, dt, Kt, Wt) : this._gl.vertexAttribPointer(jt, bt, dt, qt, Kt, Wt))
      }
      _bindIndexBufferWithCache(tt) {
        null != tt && this._cachedIndexBuffer !== tt && (this._cachedIndexBuffer = tt, this.bindIndexBuffer(tt), this._uintIndicesCurrentlySet = tt.is32Bits)
      }
      _bindVertexBuffersAttributes(tt, jt, bt) {
        const dt = jt.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let qt = 0; qt < dt.length; qt++) {
          const Kt = jt.getAttributeLocation(qt);
          if (Kt >= 0) {
            const jt = dt[qt];
            let Wt = null;
            if (bt && (Wt = bt[jt]), Wt || (Wt = tt[jt]), !Wt) continue;
            this._gl.enableVertexAttribArray(Kt), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[Kt] = !0);
            const Dt = Wt.getBuffer();
            Dt && (this._vertexAttribPointer(Dt, Kt, Wt.getSize(), Wt.type, Wt.normalized, Wt.byteStride, Wt.byteOffset), Wt.getIsInstanced() && (this._gl.vertexAttribDivisor(Kt, Wt.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(Kt), this._currentInstanceBuffers.push(Dt))))
          }
        }
      }
      recordVertexArrayObject(tt, jt, bt, dt) {
        const qt = this._gl.createVertexArray();
        if (!qt) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(qt), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(tt, bt, dt), this.bindIndexBuffer(jt), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), qt
      }
      bindVertexArrayObject(tt, jt) {
        this._cachedVertexArrayObject !== tt && (this._cachedVertexArrayObject = tt, this._gl.bindVertexArray(tt), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != jt && jt.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(tt, jt, bt, dt, qt) {
        if (this._cachedVertexBuffers !== tt || this._cachedEffectForVertexBuffers !== qt) {
          this._cachedVertexBuffers = tt, this._cachedEffectForVertexBuffers = qt;
          const jt = qt.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let Kt = 0;
          for (let Wt = 0; Wt < jt; Wt++)
            if (Wt < bt.length) {
              const jt = qt.getAttributeLocation(Wt);
              jt >= 0 && (this._gl.enableVertexAttribArray(jt), this._vertexAttribArraysEnabled[jt] = !0, this._vertexAttribPointer(tt, jt, bt[Wt], this._gl.FLOAT, !1, dt, Kt)), Kt += 4 * bt[Wt]
            }
        }
        this._bindIndexBufferWithCache(jt)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(tt, jt, bt, dt) {
        this._cachedVertexBuffers === tt && this._cachedEffectForVertexBuffers === bt || (this._cachedVertexBuffers = tt, this._cachedEffectForVertexBuffers = bt, this._bindVertexBuffersAttributes(tt, bt, dt)), this._bindIndexBufferWithCache(jt)
      }
      unbindInstanceAttributes() {
        let tt;
        for (let jt = 0, bt = this._currentInstanceLocations.length; jt < bt; jt++) {
          const bt = this._currentInstanceBuffers[jt];
          tt != bt && bt.references && (tt = bt, this.bindArrayBuffer(bt));
          const dt = this._currentInstanceLocations[jt];
          this._gl.vertexAttribDivisor(dt, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(tt) {
        this._gl.deleteVertexArray(tt)
      }
      _releaseBuffer(tt) {
        return tt.references--, 0 === tt.references && (this._deleteBuffer(tt), !0)
      }
      _deleteBuffer(tt) {
        this._gl.deleteBuffer(tt.underlyingResource)
      }
      updateAndBindInstancesBuffer(tt, jt, bt) {
        if (this.bindArrayBuffer(tt), jt && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, jt), void 0 !== bt[0].index) this.bindInstancesBuffer(tt, bt, !0);
        else
          for (let dt = 0; dt < 4; dt++) {
            const jt = bt[dt];
            this._vertexAttribArraysEnabled[jt] || (this._gl.enableVertexAttribArray(jt), this._vertexAttribArraysEnabled[jt] = !0), this._vertexAttribPointer(tt, jt, 4, this._gl.FLOAT, !1, 64, 16 * dt), this._gl.vertexAttribDivisor(jt, 1), this._currentInstanceLocations.push(jt), this._currentInstanceBuffers.push(tt)
          }
      }
      bindInstancesBuffer(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(tt);
        let dt = 0;
        if (bt)
          for (let qt = 0; qt < jt.length; qt++) {
            dt += 4 * jt[qt].attributeSize
          }
        for (let qt = 0; qt < jt.length; qt++) {
          const bt = jt[qt];
          void 0 === bt.index && (bt.index = this._currentEffect.getAttributeLocationByName(bt.attributeName)), bt.index < 0 || (this._vertexAttribArraysEnabled[bt.index] || (this._gl.enableVertexAttribArray(bt.index), this._vertexAttribArraysEnabled[bt.index] = !0), this._vertexAttribPointer(tt, bt.index, bt.attributeSize, bt.attributeType || this._gl.FLOAT, bt.normalized || !1, dt, bt.offset), this._gl.vertexAttribDivisor(bt.index, void 0 === bt.divisor ? 1 : bt.divisor), this._currentInstanceLocations.push(bt.index), this._currentInstanceBuffers.push(tt))
        }
      }
      disableInstanceAttributeByName(tt) {
        if (!this._currentEffect) return;
        const jt = this._currentEffect.getAttributeLocationByName(tt);
        this.disableInstanceAttribute(jt)
      }
      disableInstanceAttribute(tt) {
        let jt, bt = !1;
        for (; - 1 !== (jt = this._currentInstanceLocations.indexOf(tt));) this._currentInstanceLocations.splice(jt, 1), this._currentInstanceBuffers.splice(jt, 1), bt = !0;
        bt && (this._gl.vertexAttribDivisor(tt, 0), this.disableAttributeByIndex(tt))
      }
      disableAttributeByIndex(tt) {
        this._gl.disableVertexAttribArray(tt), this._vertexAttribArraysEnabled[tt] = !1, this._currentBufferPointers[tt].active = !1
      }
      draw(tt, jt, bt, dt) {
        this.drawElementsType(tt ? 0 : 1, jt, bt, dt)
      }
      drawPointClouds(tt, jt, bt) {
        this.drawArraysType(2, tt, jt, bt)
      }
      drawUnIndexed(tt, jt, bt, dt) {
        this.drawArraysType(tt ? 0 : 1, jt, bt, dt)
      }
      drawElementsType(tt, jt, bt, dt) {
        this.applyStates(), this._reportDrawCall();
        const qt = this._drawMode(tt),
          Kt = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          Wt = this._uintIndicesCurrentlySet ? 4 : 2;
        dt ? this._gl.drawElementsInstanced(qt, bt, Kt, jt * Wt, dt) : this._gl.drawElements(qt, bt, Kt, jt * Wt)
      }
      drawArraysType(tt, jt, bt, dt) {
        this.applyStates(), this._reportDrawCall();
        const qt = this._drawMode(tt);
        dt ? this._gl.drawArraysInstanced(qt, jt, bt, dt) : this._gl.drawArrays(qt, jt, bt)
      }
      _drawMode(tt) {
        switch (tt) {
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
      _releaseEffect(tt) {
        this._compiledEffects[tt._key] && delete this._compiledEffects[tt._key];
        const jt = tt.getPipelineContext();
        jt && this._deletePipelineContext(jt)
      }
      _deletePipelineContext(tt) {
        const jt = tt;
        jt && jt.program && (jt.program.__SPECTOR_rebuildProgram = null, (0, rt.o)(jt), this._gl && (this._currentProgram === jt.program && this._setProgram(null), this._gl.deleteProgram(jt.program)))
      }
      _getGlobalDefines(tt) {
        return (0, ot.k)(tt, this.isNDCHalfZRange, this.Pqt, this.useExactSrgbConversions)
      }
      createEffect(tt, jt, bt, Kt, Wt, Dt, Qt, Ct, Jt) {
        let Vt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          pt = arguments.length > 10 ? arguments[10] : void 0;
        const It = "string" === typeof tt ? tt : tt.vertexToken || tt.vertexSource || tt.vertexElement || tt.vertex,
          Tt = "string" === typeof tt ? tt : tt.fragmentToken || tt.fragmentSource || tt.fragmentElement || tt.fragment,
          nt = this._getGlobalDefines(),
          ot = void 0 !== jt.attributes;
        let rt = Wt ?? jt.defines ?? "";
        nt && (rt += nt);
        const it = It + "+" + Tt + "@" + rt;
        if (this._compiledEffects[it]) {
          const tt = this._compiledEffects[it];
          return Qt && tt.isReady() && Qt(tt), tt._refCount++, tt
        }
        this._gl && (0, qt.D)(this._gl);
        const Rt = new dt.d(tt, jt, ot ? this : bt, Kt, this, Wt, Dt, Qt, Ct, Jt, it, jt.shaderLanguage ?? Vt, jt.extraInitializationsAsync ?? pt);
        return this._compiledEffects[it] = Rt, Rt
      }
      _getShaderSource(tt) {
        return this._gl.getShaderSource(tt)
      }
      createRawShaderProgram(tt, jt, bt, dt) {
        let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Wt = (0, qt.D)(this._gl);
        return Wt._contextWasLost = this._contextWasLost, Wt.validateShaderPrograms = this.validateShaderPrograms, (0, qt.y)(tt, jt, bt, dt || this._gl, Kt)
      }
      createShaderProgram(tt, jt, bt, dt, Kt) {
        let Wt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const Dt = (0, qt.D)(this._gl);
        return Dt._contextWasLost = this._contextWasLost, Dt.validateShaderPrograms = this.validateShaderPrograms, (0, qt.A)(tt, jt, bt, dt, Kt || this._gl, Wt)
      }
      inlineShaderCode(tt) {
        return tt
      }
      createPipelineContext(tt) {
        if (this._gl) {
          (0, qt.D)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const jt = (0, qt.u)(this._gl, tt);
        return jt.engine = this, jt
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(tt) {
        return (0, qt.i)(tt, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(tt, jt, bt, dt, Kt, Wt, Dt, Qt, Ct, Jt, Vt) {
        const pt = (0, qt.D)(this._gl);
        return pt._contextWasLost = this._contextWasLost, pt.validateShaderPrograms = this.validateShaderPrograms, pt._createShaderProgramInjection = this._createShaderProgram.bind(this), pt.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), pt.createShaderProgramInjection = this.createShaderProgram.bind(this), pt.loadFileInjection = this._loadFile.bind(this), (0, qt.m)(tt, jt, bt, dt, Kt, Wt, Dt, Qt, Ct, Jt, Vt)
      }
      _createShaderProgram(tt, jt, bt, dt) {
        let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, qt.d)(tt, jt, bt, dt, Kt)
      }
      _isRenderingStateCompiled(tt) {
        return !this._isDisposed && (0, qt.j)(tt, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(tt, jt) {
        (0, qt.g)(tt, jt)
      }
      getUniforms(tt, jt) {
        const bt = new Array,
          dt = tt;
        for (let qt = 0; qt < jt.length; qt++) bt.push(this._gl.getUniformLocation(dt.program, jt[qt]));
        return bt
      }
      getAttributes(tt, jt) {
        const bt = [],
          dt = tt;
        for (let Kt = 0; Kt < jt.length; Kt++) try {
          bt.push(this._gl.getAttribLocation(dt.program, jt[Kt]))
        } catch (qt) {
          bt.push(-1)
        }
        return bt
      }
      enableEffect(tt) {
        (tt = null !== tt && (0, Wt.c)(tt) ? tt.effect : tt) && tt !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(tt), this._currentEffect = tt, tt.onBind && tt.onBind(tt), tt._onBindObservable && tt._onBindObservable.notifyObservers(tt))
      }
      setInt(tt, jt) {
        return !!tt && (this._gl.uniform1i(tt, jt), !0)
      }
      setInt2(tt, jt, bt) {
        return !!tt && (this._gl.uniform2i(tt, jt, bt), !0)
      }
      setInt3(tt, jt, bt, dt) {
        return !!tt && (this._gl.uniform3i(tt, jt, bt, dt), !0)
      }
      setInt4(tt, jt, bt, dt, qt) {
        return !!tt && (this._gl.uniform4i(tt, jt, bt, dt, qt), !0)
      }
      setIntArray(tt, jt) {
        return !!tt && (this._gl.uniform1iv(tt, jt), !0)
      }
      setIntArray2(tt, jt) {
        return !(!tt || jt.length % 2 !== 0) && (this._gl.uniform2iv(tt, jt), !0)
      }
      setIntArray3(tt, jt) {
        return !(!tt || jt.length % 3 !== 0) && (this._gl.uniform3iv(tt, jt), !0)
      }
      setIntArray4(tt, jt) {
        return !(!tt || jt.length % 4 !== 0) && (this._gl.uniform4iv(tt, jt), !0)
      }
      setUInt(tt, jt) {
        return !!tt && (this._gl.uniform1ui(tt, jt), !0)
      }
      setUInt2(tt, jt, bt) {
        return !!tt && (this._gl.uniform2ui(tt, jt, bt), !0)
      }
      setUInt3(tt, jt, bt, dt) {
        return !!tt && (this._gl.uniform3ui(tt, jt, bt, dt), !0)
      }
      setUInt4(tt, jt, bt, dt, qt) {
        return !!tt && (this._gl.uniform4ui(tt, jt, bt, dt, qt), !0)
      }
      setUIntArray(tt, jt) {
        return !!tt && (this._gl.uniform1uiv(tt, jt), !0)
      }
      setUIntArray2(tt, jt) {
        return !(!tt || jt.length % 2 !== 0) && (this._gl.uniform2uiv(tt, jt), !0)
      }
      setUIntArray3(tt, jt) {
        return !(!tt || jt.length % 3 !== 0) && (this._gl.uniform3uiv(tt, jt), !0)
      }
      setUIntArray4(tt, jt) {
        return !(!tt || jt.length % 4 !== 0) && (this._gl.uniform4uiv(tt, jt), !0)
      }
      setArray(tt, jt) {
        return !!tt && (!(jt.length < 1) && (this._gl.uniform1fv(tt, jt), !0))
      }
      setArray2(tt, jt) {
        return !(!tt || jt.length % 2 !== 0) && (this._gl.uniform2fv(tt, jt), !0)
      }
      setArray3(tt, jt) {
        return !(!tt || jt.length % 3 !== 0) && (this._gl.uniform3fv(tt, jt), !0)
      }
      setArray4(tt, jt) {
        return !(!tt || jt.length % 4 !== 0) && (this._gl.uniform4fv(tt, jt), !0)
      }
      setMatrices(tt, jt) {
        return !!tt && (this._gl.uniformMatrix4fv(tt, !1, jt), !0)
      }
      setMatrix3x3(tt, jt) {
        return !!tt && (this._gl.uniformMatrix3fv(tt, !1, jt), !0)
      }
      setMatrix2x2(tt, jt) {
        return !!tt && (this._gl.uniformMatrix2fv(tt, !1, jt), !0)
      }
      setFloat(tt, jt) {
        return !!tt && (this._gl.uniform1f(tt, jt), !0)
      }
      setFloat2(tt, jt, bt) {
        return !!tt && (this._gl.uniform2f(tt, jt, bt), !0)
      }
      setFloat3(tt, jt, bt, dt) {
        return !!tt && (this._gl.uniform3f(tt, jt, bt, dt), !0)
      }
      setFloat4(tt, jt, bt, dt, qt) {
        return !!tt && (this._gl.uniform4f(tt, jt, bt, dt, qt), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const tt = this._colorWrite;
          this._gl.colorMask(tt, tt, tt, tt)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(tt) {
        this.preventCacheWipeBetweenFrames && !tt || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), tt && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(tt, jt) {
        const bt = this._gl;
        let dt = bt.NEAREST,
          qt = bt.NEAREST,
          Kt = !1;
        switch (tt) {
          case 11:
            dt = bt.LINEAR, qt = jt ? bt.LINEAR_MIPMAP_NEAREST : bt.LINEAR;
            break;
          case 3:
            dt = bt.LINEAR, Kt = !0, qt = jt ? bt.LINEAR_MIPMAP_LINEAR : bt.LINEAR;
            break;
          case 8:
            Kt = !0, dt = bt.NEAREST, qt = jt ? bt.NEAREST_MIPMAP_LINEAR : bt.NEAREST;
            break;
          case 4:
            dt = bt.NEAREST, qt = jt ? bt.NEAREST_MIPMAP_NEAREST : bt.NEAREST;
            break;
          case 5:
            dt = bt.NEAREST, qt = jt ? bt.LINEAR_MIPMAP_NEAREST : bt.LINEAR;
            break;
          case 6:
            Kt = !0, dt = bt.NEAREST, qt = jt ? bt.LINEAR_MIPMAP_LINEAR : bt.LINEAR;
            break;
          case 7:
            dt = bt.NEAREST, qt = bt.LINEAR;
            break;
          case 1:
            dt = bt.NEAREST, qt = bt.NEAREST;
            break;
          case 9:
            dt = bt.LINEAR, qt = jt ? bt.NEAREST_MIPMAP_NEAREST : bt.NEAREST;
            break;
          case 10:
            Kt = !0, dt = bt.LINEAR, qt = jt ? bt.NEAREST_MIPMAP_LINEAR : bt.NEAREST;
            break;
          case 2:
            dt = bt.LINEAR, qt = bt.LINEAR;
            break;
          case 12:
            dt = bt.LINEAR, qt = bt.NEAREST
        }
        return {
          min: qt,
          mag: dt,
          hasMipMaps: Kt
        }
      }
      _createTexture() {
        const tt = this._gl.createTexture();
        if (!tt) throw new Error("Unable to create texture");
        return tt
      }
      _createHardwareTexture() {
        return new Tt.d(this._createTexture(), this._gl)
      }
      _createInternalTexture(tt, jt) {
        let bt, dt, qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kt = !1,
          Wt = 0,
          Qt = 3,
          Ct = 5,
          Jt = !1,
          Vt = 1,
          pt = !1,
          It = 0,
          Tt = !1;
        void 0 !== jt && "object" === typeof jt ? (bt = !!jt.generateMipMaps, Kt = !!jt.createMipMaps, Wt = void 0 === jt.type ? 0 : jt.type, Qt = void 0 === jt.samplingMode ? 3 : jt.samplingMode, Ct = void 0 === jt.format ? 5 : jt.format, Jt = void 0 !== jt.useSRGBBuffer && jt.useSRGBBuffer, Vt = jt.samples ?? 1, dt = jt.label, pt = !!jt.createMSAATexture, It = jt.comparisonFunction || 0, Tt = !!jt.isCube) : bt = !!jt, Jt && (Jt = this._caps.supportSRGBBuffers && (this.WT > 1 || this.isWebGPU)), (1 !== Wt || this._caps.textureFloatLinearFiltering) && (2 !== Wt || this._caps.textureHalfFloatLinearFiltering) || (Qt = 1), 1 !== Wt || this._caps.textureFloat || (Wt = 0, Dt.d.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const ot = (0, it.f)(Ct),
          rt = (0, it.e)(Ct),
          Rt = this._gl,
          zt = new nt.d(this, qt),
          lt = tt.width || tt,
          Bt = tt.height || tt,
          Yt = tt.depth || 0,
          Nt = tt.layers || 0,
          vt = this._getSamplingParameters(Qt, (bt || Kt) && !ot),
          Ot = 0 !== Nt ? Rt.TEXTURE_2D_ARRAY : 0 !== Yt ? Rt.TEXTURE_3D : Tt ? Rt.TEXTURE_CUBE_MAP : Rt.TEXTURE_2D,
          St = ot ? this._getInternalFormatFromDepthTextureFormat(Ct, !0, rt) : this._getRGBABufferInternalSizedFormat(Wt, Ct, Jt),
          Mt = ot ? rt ? Rt.DEPTH_STENCIL : Rt.DEPTH_COMPONENT : this._getInternalFormat(Ct),
          Ht = ot ? this._getWebGLTextureTypeFromDepthTextureFormat(Ct) : this._getWebGLTextureType(Wt);
        if (this._bindTextureDirectly(Ot, zt), 0 !== Nt) zt.is2DArray = !0, Rt.texImage3D(Ot, 0, St, lt, Bt, Nt, 0, Mt, Ht, null);
        else if (0 !== Yt) zt.is3D = !0, Rt.texImage3D(Ot, 0, St, lt, Bt, Yt, 0, Mt, Ht, null);
        else if (Tt) {
          zt.isCube = !0;
          for (let tt = 0; tt < 6; tt++) Rt.texImage2D(Rt.TEXTURE_CUBE_MAP_POSITIVE_X + tt, 0, St, lt, Bt, 0, Mt, Ht, null)
        } else Rt.texImage2D(Ot, 0, St, lt, Bt, 0, Mt, Ht, null);
        if (Rt.texParameteri(Ot, Rt.TEXTURE_MAG_FILTER, vt.mag), Rt.texParameteri(Ot, Rt.TEXTURE_MIN_FILTER, vt.min), Rt.texParameteri(Ot, Rt.TEXTURE_WRAP_S, Rt.CLAMP_TO_EDGE), Rt.texParameteri(Ot, Rt.TEXTURE_WRAP_T, Rt.CLAMP_TO_EDGE), ot && this.WT > 1 && (0 === It ? (Rt.texParameteri(Ot, Rt.TEXTURE_COMPARE_FUNC, 515), Rt.texParameteri(Ot, Rt.TEXTURE_COMPARE_MODE, Rt.NONE)) : (Rt.texParameteri(Ot, Rt.TEXTURE_COMPARE_FUNC, It), Rt.texParameteri(Ot, Rt.TEXTURE_COMPARE_MODE, Rt.COMPARE_REF_TO_TEXTURE))), (bt || Kt) && this._gl.generateMipmap(Ot), this._bindTextureDirectly(Ot, null), zt._useSRGBBuffer = Jt, zt.baseWidth = lt, zt.baseHeight = Bt, zt.width = lt, zt.height = Bt, zt.depth = Nt || Yt, zt.isReady = !0, zt.samples = Vt, zt.generateMipMaps = bt, zt.samplingMode = Qt, zt.type = Wt, zt.format = Ct, zt.label = dt, zt.comparisonFunction = It, this._internalTexturesCache.push(zt), pt) {
          let tt;
          if (tt = (0, it.f)(zt.format) ? this._setupFramebufferDepthAttachments((0, it.e)(zt.format), 19 !== zt.format, zt.width, zt.height, Vt, zt.format, !0) : this._createRenderBuffer(zt.width, zt.height, Vt, -1, this._getRGBABufferInternalSizedFormat(zt.type, zt.format, zt._useSRGBBuffer), -1), !tt) throw new Error("Unable to create render buffer");
          zt._autoMSAAManagement = !0;
          let jt = zt._hardwareTexture;
          jt || (jt = zt._hardwareTexture = this._createHardwareTexture()), jt.addMSAARenderBuffer(tt)
        }
        return zt
      }
      _getUseSRGBBuffer(tt, jt) {
        return tt && this._caps.supportSRGBBuffers && (this.WT > 1 || jt)
      }
      createTexture(tt, jt, bt, dt) {
        var qt = this;
        let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Wt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Dt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Qt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Ct = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Jt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Vt = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          pt = arguments.length > 11 ? arguments[11] : void 0,
          It = arguments.length > 12 ? arguments[12] : void 0,
          Tt = arguments.length > 13 ? arguments[13] : void 0,
          ot = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(tt, jt, bt, dt, Kt, Wt, Dt, (function() {
          for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
          return qt._prepareWebGLTexture(...jt, Jt)
        }), ((tt, jt, bt, qt, Kt, Wt) => {
          const Dt = this._gl,
            Qt = bt.width === tt && bt.height === jt;
          Kt._creationFlags = Tt ?? 0;
          const Ct = this._getTexImageParametersForCreateTexture(Kt.format, Kt._useSRGBBuffer);
          if (Qt) return Dt.texImage2D(Dt.TEXTURE_2D, 0, Ct.internalFormat, Ct.format, Ct.type, bt), !1;
          const Jt = this._caps.maxTextureSize;
          if (bt.width > Jt || bt.height > Jt || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = tt, this._workingCanvas.height = jt, this._workingContext.drawImage(bt, 0, 0, bt.width, bt.height, 0, 0, tt, jt), Dt.texImage2D(Dt.TEXTURE_2D, 0, Ct.internalFormat, Ct.format, Ct.type, this._workingCanvas), Kt.width = tt, Kt.height = jt, !1);
          {
            const tt = new nt.d(this, 2);
            this._bindTextureDirectly(Dt.TEXTURE_2D, tt, !0), Dt.texImage2D(Dt.TEXTURE_2D, 0, Ct.internalFormat, Ct.format, Ct.type, bt), this._rescaleTexture(tt, Kt, dt, Ct.format, (() => {
              this._releaseTexture(tt), this._bindTextureDirectly(Dt.TEXTURE_2D, Kt, !0), Wt()
            }))
          }
          return !0
        }), Qt, Ct, Jt, Vt, pt, It, ot)
      }
      _getTexImageParametersForCreateTexture(tt, jt) {
        let bt, dt;
        return 1 === this.WT ? (bt = this._getInternalFormat(tt, jt), dt = bt) : (bt = this._getInternalFormat(tt, !1), dt = this._getRGBABufferInternalSizedFormat(0, tt, jt)), {
          internalFormat: dt,
          format: bt,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(tt, jt, bt, dt, qt) {}
      _unpackFlipY(tt) {
        this._unpackFlipYCached !== tt && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, tt ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = tt))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(tt) {
        return tt.isCube ? this._gl.TEXTURE_CUBE_MAP : tt.is3D ? this._gl.TEXTURE_3D : tt.is2DArray || tt.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dt = this._getTextureTarget(jt),
          qt = this._getSamplingParameters(tt, jt.useMipMaps || bt);
        this._setTextureParameterInteger(dt, this._gl.TEXTURE_MAG_FILTER, qt.mag, jt), this._setTextureParameterInteger(dt, this._gl.TEXTURE_MIN_FILTER, qt.min), bt && qt.hasMipMaps && (jt.generateMipMaps = !0, this._gl.generateMipmap(dt)), this._bindTextureDirectly(dt, null), jt.samplingMode = tt
      }
      updateTextureDimensions(tt, jt, bt) {}
      updateTextureWrappingMode(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const qt = this._getTextureTarget(tt);
        null !== jt && (this._setTextureParameterInteger(qt, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(jt), tt), tt._cachedWrapU = jt), null !== bt && (this._setTextureParameterInteger(qt, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(bt), tt), tt._cachedWrapV = bt), (tt.is2DArray || tt.is3D) && null !== dt && (this._setTextureParameterInteger(qt, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(dt), tt), tt._cachedWrapR = dt), this._bindTextureDirectly(qt, null)
      }
      _uploadCompressedDataToTextureDirectly(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Dt = this._gl;
        let Qt = Dt.TEXTURE_2D;
        if (tt.isCube && (Qt = Dt.TEXTURE_CUBE_MAP_POSITIVE_X + Kt), tt._useSRGBBuffer) switch (jt) {
          case 37492:
          case 36196:
            this._caps.etc2 ? jt = Dt.COMPRESSED_SRGB8_ETC2 : tt._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? jt = Dt.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : tt._useSRGBBuffer = !1;
            break;
          case 36492:
            jt = Dt.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            jt = Dt.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            jt = Dt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            jt = Dt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            jt = Dt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            jt = Dt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            jt = Dt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            jt = Dt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            jt = Dt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            jt = Dt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            jt = Dt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            jt = Dt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            jt = Dt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            jt = Dt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            jt = Dt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? jt = Dt.COMPRESSED_SRGB_S3TC_DXT1_EXT : tt._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? jt = Dt.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : tt._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? jt = Dt.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : tt._useSRGBBuffer = !1;
            break;
          default:
            tt._useSRGBBuffer = !1
        }
        if (tt.generateMipMaps) {
          const Kt = tt._hardwareTexture;
          Kt.memoryAllocated || (Dt.texStorage2D(tt.isCube ? Dt.TEXTURE_CUBE_MAP : Dt.TEXTURE_2D, Math.floor(Math.log2(Math.max(bt, dt))) + 1, jt, tt.width, tt.height), Kt.memoryAllocated = !0), this._gl.compressedTexSubImage2D(Qt, Wt, 0, 0, bt, dt, jt, qt)
        } else this._gl.compressedTexImage2D(Qt, Wt, jt, bt, dt, 0, qt)
      }
      _uploadDataToTextureDirectly(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          qt = arguments.length > 4 ? arguments[4] : void 0,
          Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Wt = this._gl,
          Dt = this._getWebGLTextureType(tt.type),
          Qt = this._getInternalFormat(tt.format),
          Ct = void 0 === qt ? this._getRGBABufferInternalSizedFormat(tt.type, tt.format, tt._useSRGBBuffer) : this._getInternalFormat(qt, tt._useSRGBBuffer);
        this._unpackFlipY(tt.invertY);
        let Jt = Wt.TEXTURE_2D;
        tt.isCube && (Jt = Wt.TEXTURE_CUBE_MAP_POSITIVE_X + bt);
        const Vt = Math.round(Math.log(tt.width) * Math.LOG2E),
          pt = Math.round(Math.log(tt.height) * Math.LOG2E),
          It = Kt ? tt.width : Math.pow(2, Math.max(Vt - dt, 0)),
          Tt = Kt ? tt.height : Math.pow(2, Math.max(pt - dt, 0));
        Wt.texImage2D(Jt, dt, Ct, It, Tt, 0, Qt, Dt, jt)
      }
      updateTextureData(tt, jt, bt, dt, qt, Kt) {
        let Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Qt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Ct = this._gl,
          Jt = this._getWebGLTextureType(tt.type),
          Vt = this._getInternalFormat(tt.format);
        this._unpackFlipY(tt.invertY);
        let pt = Ct.TEXTURE_2D,
          It = Ct.TEXTURE_2D;
        tt.isCube && (It = Ct.TEXTURE_CUBE_MAP_POSITIVE_X + Wt, pt = Ct.TEXTURE_CUBE_MAP), this._bindTextureDirectly(pt, tt, !0), Ct.texSubImage2D(It, Dt, bt, dt, qt, Kt, Vt, Jt, jt), Qt && this._gl.generateMipmap(It), this._bindTextureDirectly(pt, null)
      }
      _uploadArrayBufferViewToTexture(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const qt = this._gl,
          Kt = tt.isCube ? qt.TEXTURE_CUBE_MAP : qt.TEXTURE_2D;
        this._bindTextureDirectly(Kt, tt, !0), this._uploadDataToTextureDirectly(tt, jt, bt, dt), this._bindTextureDirectly(Kt, null, !0)
      }
      _prepareWebGLTextureContinuation(tt, jt, bt, dt, qt) {
        const Kt = this._gl;
        if (!Kt) return;
        const Wt = this._getSamplingParameters(qt, !bt);
        Kt.texParameteri(Kt.TEXTURE_2D, Kt.TEXTURE_MAG_FILTER, Wt.mag), Kt.texParameteri(Kt.TEXTURE_2D, Kt.TEXTURE_MIN_FILTER, Wt.min), bt || dt || Kt.generateMipmap(Kt.TEXTURE_2D), this._bindTextureDirectly(Kt.TEXTURE_2D, null), jt && jt.removePendingData(tt), tt.onLoadedObservable.notifyObservers(tt), tt.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct) {
        const Jt = this.getCaps().maxTextureSize,
          Vt = Math.min(Jt, this.needPOTTextures ? (0, It.e)(dt.width, Jt) : dt.width),
          pt = Math.min(Jt, this.needPOTTextures ? (0, It.e)(dt.height, Jt) : dt.height),
          Tt = this._gl;
        Tt && (tt._hardwareTexture ? (this._bindTextureDirectly(Tt.TEXTURE_2D, tt, !0), this._unpackFlipY(void 0 === qt || !!qt), tt.baseWidth = dt.width, tt.baseHeight = dt.height, tt.width = Vt, tt.height = pt, tt.isReady = !0, tt.type = -1 !== tt.type ? tt.type : 0, tt.format = -1 !== tt.format ? tt.format : Ct ?? (".jpg" !== jt || tt._useSRGBBuffer ? 5 : 4), Dt(Vt, pt, dt, jt, tt, (() => {
          this._prepareWebGLTextureContinuation(tt, bt, Kt, Wt, Qt)
        })) || this._prepareWebGLTextureContinuation(tt, bt, Kt, Wt, Qt)) : bt && bt.removePendingData(tt))
      }
      _getInternalFormatFromDepthTextureFormat(tt, jt, bt) {
        const dt = this._gl;
        if (!jt) return dt.STENCIL_INDEX8;
        let qt = bt ? dt.DEPTH_STENCIL : dt.DEPTH_COMPONENT;
        return this.WT > 1 ? 15 === tt ? qt = dt.DEPTH_COMPONENT16 : 16 === tt ? qt = dt.DEPTH_COMPONENT24 : 17 === tt || 13 === tt ? qt = bt ? dt.DEPTH24_STENCIL8 : dt.DEPTH_COMPONENT24 : 14 === tt ? qt = dt.DEPTH_COMPONENT32F : 18 === tt && (qt = bt ? dt.DEPTH32F_STENCIL8 : dt.DEPTH_COMPONENT32F) : qt = dt.DEPTH_COMPONENT16, qt
      }
      _getWebGLTextureTypeFromDepthTextureFormat(tt) {
        const jt = this._gl;
        let bt = jt.UNSIGNED_INT;
        return 15 === tt ? bt = jt.UNSIGNED_SHORT : 17 === tt || 13 === tt ? bt = jt.UNSIGNED_INT_24_8 : 14 === tt ? bt = jt.FLOAT : 18 === tt ? bt = jt.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === tt && (bt = jt.UNSIGNED_BYTE), bt
      }
      _setupFramebufferDepthAttachments(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Kt = arguments.length > 5 ? arguments[5] : void 0,
          Wt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Dt = this._gl;
        Kt = Kt ?? (tt ? 13 : 14);
        const Qt = this._getInternalFormatFromDepthTextureFormat(Kt, jt, tt);
        return tt && jt ? this._createRenderBuffer(bt, dt, qt, Dt.DEPTH_STENCIL, Qt, Wt ? -1 : Dt.DEPTH_STENCIL_ATTACHMENT) : jt ? this._createRenderBuffer(bt, dt, qt, Qt, Qt, Wt ? -1 : Dt.DEPTH_ATTACHMENT) : tt ? this._createRenderBuffer(bt, dt, qt, Qt, Qt, Wt ? -1 : Dt.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(tt, jt, bt, dt, qt, Kt) {
        let Wt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const Dt = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(Dt, tt, jt, bt, dt, qt, Kt, Wt)
      }
      _updateRenderBuffer(tt, jt, bt, dt, qt, Kt, Wt) {
        let Dt = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const Qt = this._gl;
        return Qt.bindRenderbuffer(Qt.RENDERBUFFER, tt), dt > 1 && Qt.renderbufferStorageMultisample ? Qt.renderbufferStorageMultisample(Qt.RENDERBUFFER, dt, Kt, jt, bt) : Qt.renderbufferStorage(Qt.RENDERBUFFER, qt, jt, bt), -1 !== Wt && Qt.framebufferRenderbuffer(Qt.FRAMEBUFFER, Wt, Qt.RENDERBUFFER, tt), Dt && Qt.bindRenderbuffer(Qt.RENDERBUFFER, null), tt
      }
      _releaseTexture(tt) {
        this._deleteTexture(tt._hardwareTexture), this.unbindAllTextures();
        const jt = this._internalTexturesCache.indexOf(tt); - 1 !== jt && this._internalTexturesCache.splice(jt, 1), tt._lodTextureHigh && tt._lodTextureHigh.dispose(), tt._lodTextureMid && tt._lodTextureMid.dispose(), tt._lodTextureLow && tt._lodTextureLow.dispose(), tt._irradianceTexture && tt._irradianceTexture.dispose()
      }
      _deleteTexture(tt) {
        tt?.release()
      }
      _setProgram(tt) {
        this._currentProgram !== tt && ((0, qt.q)(tt, this._gl), this._currentProgram = tt)
      }
      bindSamplers(tt) {
        const jt = tt.getPipelineContext();
        this._setProgram(jt.program);
        const bt = tt.getSamplers();
        for (let dt = 0; dt < bt.length; dt++) {
          const jt = tt.getUniform(bt[dt]);
          jt && (this._boundUniforms[dt] = jt)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          qt = !1;
        const Kt = jt && jt._associatedChannel > -1;
        bt && Kt && (this._activeChannel = jt._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== jt || dt) {
          if (this._activateCurrentTexture(), jt && jt.isMultiview) throw Dt.d.Error(["_bindTextureDirectly called with a multiview texture!", tt, jt]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(tt, jt?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = jt, jt && (jt._associatedChannel = this._activeChannel)
        } else bt && (qt = !0, this._activateCurrentTexture());
        return Kt && !bt && this._bindSamplerUniformToChannel(jt._associatedChannel, this._activeChannel), qt
      }
      _bindTexture(tt, jt, bt) {
        if (void 0 === tt) return;
        jt && (jt._associatedChannel = tt), this._activeChannel = tt;
        const dt = jt ? this._getTextureTarget(jt) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(dt, jt)
      }
      unbindAllTextures() {
        for (let tt = 0; tt < this._maxSimultaneousTextures; tt++) this._activeChannel = tt, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.WT > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(tt, jt, bt, dt) {
        void 0 !== tt && (jt && (this._boundUniforms[tt] = jt), this._setTexture(tt, bt))
      }
      _bindSamplerUniformToChannel(tt, jt) {
        const bt = this._boundUniforms[tt];
        bt && bt._currentState !== jt && (this._gl.uniform1i(bt, jt), bt._currentState = jt)
      }
      _getTextureWrapMode(tt) {
        switch (tt) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(tt, jt) {
        let bt, dt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          qt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!jt) return null != this._boundTexturesCache[tt] && (this._activeChannel = tt, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.WT > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (jt.video) {
          this._activeChannel = tt;
          const bt = jt.getInternalTexture();
          bt && (bt._associatedChannel = tt), jt.update()
        } else if (4 === jt.delayLoadState) return jt.delayLoad(), !1;
        bt = qt ? jt.depthStencilTexture : jt.isReady() ? jt.getInternalTexture() : jt.isCube ? this.emptyCubeTexture : jt.is3D ? this.emptyTexture3D : jt.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !dt && bt && (bt._associatedChannel = tt);
        let Kt = !0;
        this._boundTexturesCache[tt] === bt && (dt || this._bindSamplerUniformToChannel(bt._associatedChannel, tt), Kt = !1), this._activeChannel = tt;
        const Wt = this._getTextureTarget(bt);
        if (Kt && this._bindTextureDirectly(Wt, bt, dt), bt && !bt.isMultiview) {
          if (bt.isCube && bt._cachedCoordinatesMode !== jt.coordinatesMode) {
            bt._cachedCoordinatesMode = jt.coordinatesMode;
            const tt = 3 !== jt.coordinatesMode && 5 !== jt.coordinatesMode ? 1 : 0;
            jt.wrapU = tt, jt.wrapV = tt
          }
          bt._cachedWrapU !== jt.wrapU && (bt._cachedWrapU = jt.wrapU, this._setTextureParameterInteger(Wt, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(jt.wrapU), bt)), bt._cachedWrapV !== jt.wrapV && (bt._cachedWrapV = jt.wrapV, this._setTextureParameterInteger(Wt, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(jt.wrapV), bt)), bt.is3D && bt._cachedWrapR !== jt.wrapR && (bt._cachedWrapR = jt.wrapR, this._setTextureParameterInteger(Wt, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(jt.wrapR), bt)), this._setAnisotropicLevel(Wt, bt, jt.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(tt, jt, bt, dt) {
        if (void 0 !== tt && jt) {
          this._textureUnits && this._textureUnits.length === bt.length || (this._textureUnits = new Int32Array(bt.length));
          for (let jt = 0; jt < bt.length; jt++) {
            const dt = bt[jt].getInternalTexture();
            dt ? (this._textureUnits[jt] = tt + jt, dt._associatedChannel = tt + jt) : this._textureUnits[jt] = -1
          }
          this._gl.uniform1iv(jt, this._textureUnits);
          for (let tt = 0; tt < bt.length; tt++) this._setTexture(this._textureUnits[tt], bt[tt], !0)
        }
      }
      _setAnisotropicLevel(tt, jt, bt) {
        const dt = this._caps.textureAnisotropicFilterExtension;
        11 !== jt.samplingMode && 3 !== jt.samplingMode && 2 !== jt.samplingMode && (bt = 1), dt && jt._cachedAnisotropicFilteringLevel !== bt && (this._setTextureParameterFloat(tt, dt.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(bt, this._caps.maxAnisotropy), jt), jt._cachedAnisotropicFilteringLevel = bt)
      }
      _setTextureParameterFloat(tt, jt, bt, dt) {
        this._bindTextureDirectly(tt, dt, !0, !0), this._gl.texParameterf(tt, jt, bt)
      }
      _setTextureParameterInteger(tt, jt, bt, dt) {
        dt && this._bindTextureDirectly(tt, dt, !0, !0), this._gl.texParameteri(tt, jt, bt)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let tt = 0; tt < this._caps.maxVertexAttribs; tt++) this.disableAttributeByIndex(tt)
        } else
          for (let tt = 0, jt = this._vertexAttribArraysEnabled.length; tt < jt; tt++) tt >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[tt] || this.disableAttributeByIndex(tt)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, Qt.k)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, qt.C)(this._gl)
      }
      attachContextLostEvent(tt) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", tt, !1)
      }
      attachContextRestoredEvent(tt) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", tt, !1)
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
      _canRenderToFramebuffer(tt) {
        const jt = this._gl;
        for (; jt.getError() !== jt.NO_ERROR;);
        let bt = !0;
        const dt = jt.createTexture();
        jt.bindTexture(jt.TEXTURE_2D, dt), jt.texImage2D(jt.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(tt), 1, 1, 0, jt.RGBA, this._getWebGLTextureType(tt), null), jt.texParameteri(jt.TEXTURE_2D, jt.TEXTURE_MIN_FILTER, jt.NEAREST), jt.texParameteri(jt.TEXTURE_2D, jt.TEXTURE_MAG_FILTER, jt.NEAREST);
        const qt = jt.createFramebuffer();
        jt.bindFramebuffer(jt.FRAMEBUFFER, qt), jt.framebufferTexture2D(jt.FRAMEBUFFER, jt.COLOR_ATTACHMENT0, jt.TEXTURE_2D, dt, 0);
        const Kt = jt.checkFramebufferStatus(jt.FRAMEBUFFER);
        if (bt = bt && Kt === jt.FRAMEBUFFER_COMPLETE, bt = bt && jt.getError() === jt.NO_ERROR, bt && (jt.clear(jt.COLOR_BUFFER_BIT), bt = bt && jt.getError() === jt.NO_ERROR), bt) {
          jt.bindFramebuffer(jt.FRAMEBUFFER, null);
          const tt = jt.RGBA,
            dt = jt.UNSIGNED_BYTE,
            qt = new Uint8Array(4);
          jt.readPixels(0, 0, 1, 1, tt, dt, qt), bt = bt && jt.getError() === jt.NO_ERROR
        }
        for (jt.deleteTexture(dt), jt.deleteFramebuffer(qt), jt.bindFramebuffer(jt.FRAMEBUFFER, null); !bt && jt.getError() !== jt.NO_ERROR;);
        return bt
      }
      _getWebGLTextureType(tt) {
        if (1 === this._webGLVersion) {
          switch (tt) {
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
        switch (tt) {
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
      _getInternalFormat(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = jt ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (tt) {
          case 0:
            bt = this._gl.ALPHA;
            break;
          case 1:
            bt = this._gl.LUMINANCE;
            break;
          case 2:
            bt = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            bt = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            bt = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            bt = jt ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            bt = jt ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (tt) {
          case 8:
            bt = this._gl.RED_INTEGER;
            break;
          case 9:
            bt = this._gl.RG_INTEGER;
            break;
          case 10:
            bt = this._gl.RGB_INTEGER;
            break;
          case 11:
            bt = this._gl.RGBA_INTEGER
        }
        return bt
      }
      _getRGBABufferInternalSizedFormat(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== jt) switch (jt) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return bt ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (tt) {
          case 3:
            switch (jt) {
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
            switch (jt) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return bt ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return bt ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (jt) {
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
            switch (jt) {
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
            switch (jt) {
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
            switch (jt) {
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
            switch (jt) {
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
            switch (jt) {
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
            switch (jt) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return bt ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(tt, jt, bt, dt) {
        let qt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Kt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const Qt = qt ? 4 : 3,
          Ct = qt ? this._gl.RGBA : this._gl.RGB,
          Jt = bt * dt * Qt;
        if (Wt) {
          if (Wt.length < Jt) return Dt.d.Error(`Data buffer is too small to store the read pixels (${Wt.length} should be more than ${Jt})`), Promise.resolve(Wt)
        } else Wt = new Uint8Array(Jt);
        return Kt && this.flushFramebuffer(), this._gl.readPixels(tt, jt, bt, dt, Ct, this._gl.UNSIGNED_BYTE, Wt), Promise.resolve(Wt)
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
          const tt = Kt.e._CreateCanvas(1, 1),
            jt = tt.getContext("webgl") || tt.getContext("experimental-webgl");
          this._IsSupported = null != jt && !!globalThis.WebGLRenderingContext
        } catch (tt) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const tt = Kt.e._CreateCanvas(1, 1),
            jt = tt.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || tt.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !jt
        } catch (tt) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    lt._TempClearColorUint32 = new Uint32Array(4), lt._TempClearColorInt32 = new Int32Array(4), lt._TempClearColorFloat32 = new Float32Array(4), lt.ExceptionList = [{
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
    }], lt._ConcatenateShader = ot.g, lt._IsSupported = null, lt._HasMajorPerformanceCaveat = null
  },
  41999: (tt, jt, bt) => {
    var dt;
    bt.d(jt, {
        e: () => qt
      }),
      function(tt) {
        tt[tt.PointerMove = 0] = "PointerMove", tt[tt.PointerDown = 1] = "PointerDown", tt[tt.PointerUp = 2] = "PointerUp"
      }(dt || (dt = {}));
    class qt {}
    qt.DOM_DELTA_PIXEL = 0, qt.DOM_DELTA_LINE = 1, qt.DOM_DELTA_PAGE = 2
  },
  41992: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      g: () => Kt,
      j: () => qt
    });
    class dt {}
    dt.KEYDOWN = 1, dt.KEYUP = 2;
    class qt {
      constructor(tt, jt) {
        this.type = tt, this.event = jt
      }
    }
    class Kt extends qt {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(tt) {
        this.skipOnKeyboardObservable = tt
      }
      constructor(tt, jt) {
        super(tt, jt), this.type = tt, this.event = jt, this.skipOnKeyboardObservable = !1
      }
    }
  },
  41990: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      g: () => Wt,
      j: () => Dt
    });
    var dt = bt(38548);
    class qt {}
    qt.POINTERDOWN = 1, qt.POINTERUP = 2, qt.POINTERMOVE = 4, qt.POINTERWHEEL = 8, qt.POINTERPICK = 16, qt.POINTERTAP = 32, qt.POINTERDOUBLETAP = 64;
    class Kt {
      constructor(tt, jt) {
        this.type = tt, this.event = jt
      }
    }
    class Wt extends Kt {
      constructor(tt, jt, bt, qt) {
        super(tt, jt), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new dt.n(bt, qt)
      }
    }
    class Dt extends Kt {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(tt, jt), this._pickInfo = bt, this._inputManager = dt
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  42014: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt
    });
    class dt {
      static CompareLightsPriority(tt, jt) {
        return tt.shadowEnabled !== jt.shadowEnabled ? (jt.shadowEnabled ? 1 : 0) - (tt.shadowEnabled ? 1 : 0) : jt.renderPriority - tt.renderPriority
      }
    }
    dt.FALLOFF_DEFAULT = 0, dt.FALLOFF_PHYSICAL = 1, dt.FALLOFF_GLTF = 2, dt.FALLOFF_STANDARD = 3, dt.LIGHTMAP_DEFAULT = 0, dt.LIGHTMAP_SPECULAR = 1, dt.LIGHTMAP_SHADOWSONLY = 2, dt.INTENSITYMODE_AUTOMATIC = 0, dt.INTENSITYMODE_LUMINOUSPOWER = 1, dt.INTENSITYMODE_LUMINOUSINTENSITY = 2, dt.INTENSITYMODE_ILLUMINANCE = 3, dt.INTENSITYMODE_LUMINANCE = 4, dt.LIGHTTYPEID_POINTLIGHT = 0, dt.LIGHTTYPEID_DIRECTIONALLIGHT = 1, dt.LIGHTTYPEID_SPOTLIGHT = 2, dt.LIGHTTYPEID_HEMISPHERICLIGHT = 3, dt.LIGHTTYPEID_RECT_AREALIGHT = 4, dt.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  41653: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    var dt, qt = bt(38578),
      Kt = bt(41657);
    ! function(tt) {
      tt[tt.Unknown = 0] = "Unknown", tt[tt.Url = 1] = "Url", tt[tt.Temp = 2] = "Temp", tt[tt.Raw = 3] = "Raw", tt[tt.Dynamic = 4] = "Dynamic", tt[tt.RenderTarget = 5] = "RenderTarget", tt[tt.MultiRenderTarget = 6] = "MultiRenderTarget", tt[tt.Cube = 7] = "Cube", tt[tt.CubeRaw = 8] = "CubeRaw", tt[tt.CubePrefiltered = 9] = "CubePrefiltered", tt[tt.Raw3D = 10] = "Raw3D", tt[tt.Raw2DArray = 11] = "Raw2DArray", tt[tt.DepthStencil = 12] = "DepthStencil", tt[tt.CubeRawRGBD = 13] = "CubeRawRGBD", tt[tt.Depth = 14] = "Depth", tt[tt.External = 15] = "External"
    }(dt || (dt = {}));
    class Wt extends Kt.b {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(tt) {
        this._useMipMaps = tt
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(tt) {
        this._uniqueId = tt
      }
      HI() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new qt.d, this.onErrorObservable = new qt.d, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = tt, this._source = jt, this._uniqueId = Wt._Counter++, bt || (this._hardwareTexture = tt._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, tt, jt, bt), this.width = tt, this.height = jt, this.depth = bt, this.baseWidth = tt, this.baseHeight = jt, this.baseDepth = bt, this._size = tt * jt * bt
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const tt = this.onRebuildCallback(this),
            jt = jt => {
              jt._swapAndDie(this, !1), this.isReady = tt.isReady
            };
          return void(tt.isAsync ? tt.proxy.then(jt) : jt(tt.proxy))
        }
        let tt;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(tt = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (tt => {
              tt._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (tt = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), tt._swapAndDie(this, !1), this._bufferViewArray)
              for (let tt = 0; tt < this._bufferViewArray.length; tt++) {
                const jt = this._bufferViewArray[tt];
                jt && this._engine.updateRawTexture(this, jt, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, tt)
              }
            this.isReady = !0;
            break;
          case 10:
            tt = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), tt._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (tt = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), tt._swapAndDie(this, !1), this._bufferViewArray)
              for (let tt = 0; tt < this._bufferViewArray.length; tt++) {
                const jt = this._bufferViewArray[tt];
                jt && this._engine.updateRawTexture2DArray(this, jt, this.format, this.invertY, this._compression, this.type, tt)
              }
            this.isReady = !0;
            break;
          case 4:
            tt = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), tt._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(tt = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              tt._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            tt = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), tt._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return tt = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (tt => {
              tt && tt._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(tt._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(tt._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), tt._hardwareTexture = this._hardwareTexture, tt._setUniqueId(Wt._Counter++), jt && (tt._isRGBD = this._isRGBD), this._lodTextureHigh && (tt._lodTextureHigh && tt._lodTextureHigh.dispose(), tt._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (tt._lodTextureMid && tt._lodTextureMid.dispose(), tt._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (tt._lodTextureLow && tt._lodTextureLow.dispose(), tt._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (tt._irradianceTexture && tt._irradianceTexture.dispose(), tt._irradianceTexture = this._irradianceTexture);
        const bt = this._engine.getLoadedTexturesCache();
        let dt = bt.indexOf(this); - 1 !== dt && bt.splice(dt, 1), dt = bt.indexOf(tt), -1 === dt && bt.push(tt)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    Wt._Counter = 0
  },
  41762: (tt, jt, bt) => {
    function dt(tt) {
      return 13 === tt || 14 === tt || 15 === tt || 16 === tt || 17 === tt || 18 === tt || 19 === tt
    }

    function qt(tt) {
      return 8 === tt || 9 === tt || 10 === tt || 11 === tt
    }

    function Kt(tt) {
      return 0 === tt || 5 === tt || 7 === tt || 11 === tt
    }

    function Wt(tt) {
      return 13 === tt || 17 === tt || 18 === tt || 19 === tt
    }
    bt.d(jt, {
      e: () => Wt,
      f: () => dt,
      h: () => qt,
      k: () => Kt
    })
  },
  41657: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt
    });
    class dt {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(tt) {
        this._cachedWrapU = tt
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(tt) {
        this._cachedWrapV = tt
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(tt) {
        this._cachedWrapR = tt
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(tt) {
        this._cachedAnisotropicFilteringLevel = tt
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(tt) {
        this._comparisonFunction = tt
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(tt) {
        this._useMipMaps = tt
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = tt, this._cachedWrapV = jt, this._cachedWrapR = bt, this._cachedAnisotropicFilteringLevel = dt, this.samplingMode = qt, this._comparisonFunction = Kt, this
      }
      compareSampler(tt) {
        return this._cachedWrapU === tt._cachedWrapU && this._cachedWrapV === tt._cachedWrapV && this._cachedWrapR === tt._cachedWrapR && this._cachedAnisotropicFilteringLevel === tt._cachedAnisotropicFilteringLevel && this.samplingMode === tt.samplingMode && this._comparisonFunction === tt._comparisonFunction && this._useMipMaps === tt._useMipMaps
      }
    }
  },
  41933: (tt, jt, bt) => {
    function dt(tt) {
      tt.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  41738: (tt, jt, bt) => {
    function dt(tt) {
      return void 0 === tt.getPipelineContext
    }
    bt.d(jt, {
      c: () => dt
    })
  },
  42131: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(41713);
    class qt {
      static GetEffect(tt) {
        return void 0 === tt.getPipelineContext ? tt.effect : tt
      }
      constructor(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = tt.createDrawContext(), jt && (this.materialContext = tt.createMaterialContext())
      }
      setEffect(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        bt || this.effect === tt || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = tt, void 0 !== jt && (this.defines = jt), bt && this.drawContext?.reset()
      }
      dispose() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const jt = this.effect;
          tt ? jt.dispose() : dt.e.SetImmediate((() => {
            jt.HI().onEndFrameObservable.addOnce((() => {
              jt.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  41680: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Vt,
      h: () => It,
      k: () => Ct,
      o: () => Jt
    });
    var dt = bt(41688),
      qt = bt(41694),
      Kt = bt(41674),
      Wt = bt(40187),
      Dt = bt(41711),
      Qt = bt(41702);

    function Ct(tt, jt) {
      return (0, qt.D)(jt).cachedPipelines[tt]
    }

    function Jt(tt) {
      const jt = tt._name,
        bt = tt.context;
      if (jt && bt) {
        const tt = (0, qt.D)(bt),
          dt = tt.cachedPipelines[jt];
        dt?.dispose(), delete tt.cachedPipelines[jt]
      }
    }

    function Vt(tt, jt, bt, qt, Kt, Wt, Qt) {
      let Ct, Jt;
      const Vt = (0, dt.k)() ? Wt?.getHostDocument() : null;
      Ct = "string" === typeof jt ? jt : "string" === typeof jt.vertexSource ? "source:" + jt.vertexSource : "string" === typeof jt.vertexElement ? Vt?.getElementById(jt.vertexElement) || jt.vertexElement : jt.vertex || jt, Jt = "string" === typeof jt ? jt : "string" === typeof jt.fragmentSource ? "source:" + jt.fragmentSource : "string" === typeof jt.fragmentElement ? Vt?.getElementById(jt.fragmentElement) || jt.fragmentElement : jt.fragment || jt;
      const It = [void 0, void 0],
        Tt = () => {
          if (It[0] && It[1]) {
            const [dt, Ct] = It;
            (0, Dt.d)(tt), (0, Dt.i)(dt, tt, ((dt, Jt) => {
              Qt && (Qt._vertexSourceCodeBeforeMigration = Jt), bt && (dt = bt("vertex", dt)), tt.isFragment = !0, (0, Dt.i)(Ct, tt, ((Wt, Ct) => {
                Qt && (Qt._fragmentSourceCodeBeforeMigration = Ct), bt && (Wt = bt("fragment", Wt));
                const Jt = (0, Dt.b)(dt, Wt, tt);
                tt = null;
                const Vt = function(tt, jt, bt, dt) {
                  if (bt) {
                    return {
                      vertexSourceCode: (1 === dt ? "//" : "") + "#define SHADER_NAME vertex:" + (bt.vertexElement || bt.vertex || bt.spectorName || bt) + "\n" + tt,
                      fragmentSourceCode: (1 === dt ? "//" : "") + "#define SHADER_NAME fragment:" + (bt.fragmentElement || bt.fragment || bt.spectorName || bt) + "\n" + jt
                    }
                  }
                  return {
                    vertexSourceCode: tt,
                    fragmentSourceCode: jt
                  }
                }(Jt.vertexCode, Jt.fragmentCode, jt, Kt);
                qt?.(Vt.vertexSourceCode, Vt.fragmentSourceCode)
              }), Wt)
            }), Wt)
          }
        };
      pt(Ct, "Vertex", "", (tt => {
        Qt && (Qt._rawVertexSourceCode = tt), It[0] = tt, Tt()
      }), Kt), pt(Jt, "Fragment", "Pixel", (tt => {
        Qt && (Qt._rawFragmentSourceCode = tt), It[1] = tt, Tt()
      }), Kt)
    }

    function pt(tt, jt, bt, qt, Wt, Dt) {
      if ("undefined" !== typeof HTMLElement && tt instanceof HTMLElement) {
        return void qt((0, dt.e)(tt))
      }
      if ("source:" === tt.substring(0, 7)) return void qt(tt.substring(7));
      if ("base64:" === tt.substring(0, 7)) {
        return void qt(window.atob(tt.substring(7)))
      }
      const Ct = Kt.b.GetShadersStore(Wt);
      if (Ct[tt + jt + "Shader"]) return void qt(Ct[tt + jt + "Shader"]);
      if (bt && Ct[tt + bt + "Shader"]) return void qt(Ct[tt + bt + "Shader"]);
      let Jt;
      if (Jt = "." === tt[0] || "/" === tt[0] || tt.indexOf("http") > -1 ? tt : Kt.b.GetShadersRepository(Wt) + tt, !(Dt = Dt || Qt.l)) throw new Error("loadFileInjection is not defined");
      Dt(Jt + "." + jt.toLowerCase() + ".fx", qt)
    }
    const It = (tt, jt, bt, dt) => {
      try {
        const Kt = tt.context ? (0, qt.D)(tt.context) : null;
        Kt && (Kt.disableParallelShaderCompile = tt.disableParallelCompilation);
        const Wt = tt.existingPipelineContext || jt(tt.shaderProcessingContext);
        return Wt._name = tt.name, tt.name && Kt && (Kt.cachedPipelines[tt.name] = Wt), bt(Wt, tt.vertex, tt.fragment, !!tt.createAsRaw, "", "", tt.rebuildRebind, tt.defines, tt.transformFeedbackVaryings, "", (() => {
          dt(Wt, (() => {
            tt.onRenderingStateCompiled?.(Wt)
          }))
        })), Wt
      } catch (Kt) {
        throw Wt.d.Error("Error compiling effect"), Kt
      }
    }
  },
  41670: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Qt
    });
    var dt = bt(38578),
      qt = bt(40187),
      Kt = bt(41674),
      Wt = bt(41680),
      Dt = bt(41713);
    class Qt {
      static get ShadersRepository() {
        return Kt.b.ShadersRepository
      }
      static set ShadersRepository(tt) {
        Kt.b.ShadersRepository = tt
      }
      get bM() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new dt.d), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(tt, jt, bt) {
        let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Kt = arguments.length > 4 ? arguments[4] : void 0,
          Dt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Ct = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Jt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Vt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          pt = arguments.length > 9 ? arguments[9] : void 0,
          It = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          Tt = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          nt = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new dt.d, this.onErrorObservable = new dt.d, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = tt, this._key = It;
        const ot = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let rt;
        if (jt.attributes) {
          const tt = jt;
          if (this._engine = bt, this._attributesNames = tt.attributes, this._uniformsNames = tt.uniformsNames.concat(tt.samplers), this._samplerList = tt.samplers.slice(), this.defines = tt.defines, this.onError = tt.onError, this.onCompiled = tt.onCompiled, this._fallbacks = tt.fallbacks, this._indexParameters = tt.indexParameters, this._transformFeedbackVaryings = tt.transformFeedbackVaryings || null, this._multiTarget = !!tt.multiTarget, this._shaderLanguage = tt.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!tt.disableParallelShaderCompilation, tt.uniformBuffersNames) {
            this._uniformBuffersNamesList = tt.uniformBuffersNames.slice();
            for (let jt = 0; jt < tt.uniformBuffersNames.length; jt++) this._uniformBuffersNames[tt.uniformBuffersNames[jt]] = jt
          }
          this._processFinalCode = tt.processFinalCode ?? null, this._processCodeAfterIncludes = tt.processCodeAfterIncludes ?? void 0, nt = tt.extraInitializationsAsync, rt = tt.existingPipelineContext
        } else this._engine = Kt, this.defines = null == Dt ? "" : Dt, this._uniformsNames = bt.concat(qt), this._samplerList = qt ? qt.slice() : [], this._attributesNames = jt, this._uniformBuffersNamesList = [], this._shaderLanguage = Tt, this.onError = Vt, this.onCompiled = Jt, this._indexParameters = pt, this._fallbacks = Ct;
        "WEBGL2" === this._engine.shaderPlatformName && (rt = (0, Wt.k)(ot, this._engine._gl) ?? rt), this._attributeLocationByName = {}, this.uniqueId = Qt._UniqueIdSeed++, rt ? (this._pipelineContext = rt, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, nt).catch((tt => {
          const jt = tt?.message ?? String(tt),
            bt = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${jt}`);
          tt && "string" === typeof tt.stack && (bt.stack = `${bt.message}\nCaused by: ${tt.stack}`), this._processCompilationErrors(bt)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.bM || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dt = arguments.length > 3 ? arguments[3] : void 0;
        dt && await dt(), this._processingContext = bt || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const qt = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: tt ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: Kt.b.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: Kt.b.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          Pqt: this._engine.Pqt,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, Wt.e)(qt, this.name, this._processFinalCode, ((tt, bt) => {
          this._vertexSourceCode = tt, this._fragmentSourceCode = bt, this._prepareEffect(jt)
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
        return !!this._engine.bM || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      HI() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(tt) {
        return this._attributes[tt]
      }
      getAttributeLocationByName(tt) {
        return this._attributeLocationByName[tt]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(tt) {
        return this._uniformsNames.indexOf(tt)
      }
      getUniform(tt) {
        return this._uniforms[tt]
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
        return await new Promise((tt => {
          this.executeWhenCompiled(tt)
        }))
      }
      executeWhenCompiled(tt) {
        this.isReady() ? tt(this) : (this.onCompileObservable.add((jt => {
          tt(jt)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(tt) {
        (0, Dt.g)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (jt => {
          this._processCompilationErrors(jt, tt)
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
            Pqt: this._engine.Pqt,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(tt, jt, bt, dt) {
        this._isReady = !1, this._vertexSourceCodeOverride = tt, this._fragmentSourceCodeOverride = jt, this.onError = (tt, jt) => {
          dt && dt(jt)
        }, this.onCompiled = () => {
          const tt = this.HI().scenes;
          if (tt)
            for (let jt = 0; jt < tt.length; jt++) tt[jt].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(bt)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(tt) {
        if (this._pipelineContext = tt, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let jt = 0; jt < this._attributesNames.length; jt++) {
            const tt = this._attributesNames[jt];
            this._attributeLocationByName[tt] = this._attributes[jt]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), Qt.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jt = this._pipelineContext;
        this._isReady = !1;
        try {
          const bt = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            dt = bt ? null : this.defines,
            qt = bt ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            Kt = bt ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            Dt = this._engine;
          this._pipelineContext = (0, Wt.h)({
            existingPipelineContext: tt ? jt : null,
            vertex: qt,
            fragment: Kt,
            context: "WEBGL2" === Dt.shaderPlatformName || "WEBGL1" === Dt.shaderPlatformName ? Dt._gl : void 0,
            rebuildRebind: (tt, jt, bt, dt) => this._rebuildProgram(tt, jt, bt, dt),
            defines: dt,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: bt,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: bt => {
              jt && !tt && this._engine._deletePipelineContext(jt), bt && this._onRenderingStateCompiled(bt)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(jt)
        } catch (bt) {
          this._processCompilationErrors(bt, jt)
        }
      }
      _getShaderCodeAndErrorLine(tt, jt, bt) {
        const dt = bt ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let qt = null;
        if (jt && tt) {
          const Kt = jt.match(dt);
          if (Kt && 2 === Kt.length) {
            const jt = parseInt(Kt[1]),
              dt = tt.split("\n", -1);
            dt.length >= jt && (qt = `Offending line [${jt}] in ${bt?"fragment":"vertex"} code: ${dt[jt-1]}`)
          }
        }
        return [tt, qt]
      }
      _processCompilationErrors(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof tt?.stack ? tt.stack : tt?.message ?? String(tt);
        const bt = this._attributesNames,
          dt = this._fallbacks;
        if (qt.d.Error("Unable to compile effect:"), qt.d.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), qt.d.Error(`Attributes: ${bt.join(" ")}`), qt.d.Error("Defines:\n" + this.defines), Qt.LogShaderCodeOnCompilationError) {
          let tt, jt = null,
            bt = null;
          this._pipelineContext?._getVertexShaderCode() && ([tt, jt] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), tt && (qt.d.Error("Vertex code:"), qt.d.Error(tt))), this._pipelineContext?._getFragmentShaderCode() && ([tt, bt] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), tt && (qt.d.Error("Fragment code:"), qt.d.Error(tt))), jt && qt.d.Error(jt), bt && qt.d.Error(bt)
        }
        qt.d.Error("Error: " + this._compilationError);
        const Kt = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        jt && (this._pipelineContext = jt, this._isReady = !0, Kt()), dt ? (this._pipelineContext = null, dt.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, qt.d.Error("Trying next fallback."), this.defines = dt.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, Kt(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, jt || Kt())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(tt, jt) {
        this._engine._bindTexture(this._samplers[tt], jt, tt)
      }
      setTexture(tt, jt) {
        this._engine.setTexture(this._samplers[tt], this._uniforms[tt], jt, tt)
      }
      setTextureArray(tt, jt) {
        const bt = tt + "Ex";
        if (-1 === this._samplerList.indexOf(bt + "0")) {
          const dt = this._samplerList.indexOf(tt);
          for (let tt = 1; tt < jt.length; tt++) {
            const jt = bt + (tt - 1).toString();
            this._samplerList.splice(dt + tt, 0, jt)
          }
          let qt = 0;
          for (const tt of this._samplerList) this._samplers[tt] = qt, qt += 1
        }
        this._engine.setTextureArray(this._samplers[tt], this._uniforms[tt], jt, tt)
      }
      bindUniformBuffer(tt, jt) {
        const bt = this._uniformBuffersNames[jt];
        void 0 === bt || Qt._BaseCache[bt] === tt && this._engine._features.useUBOBindingCache || (Qt._BaseCache[bt] = tt, this._engine.bindUniformBufferBase(tt, bt, jt))
      }
      bindUniformBlock(tt, jt) {
        this._engine.bindUniformBlock(this._pipelineContext, tt, jt)
      }
      setInt(tt, jt) {
        return this._pipelineContext.setInt(tt, jt), this
      }
      setInt2(tt, jt, bt) {
        return this._pipelineContext.setInt2(tt, jt, bt), this
      }
      setInt3(tt, jt, bt, dt) {
        return this._pipelineContext.setInt3(tt, jt, bt, dt), this
      }
      setInt4(tt, jt, bt, dt, qt) {
        return this._pipelineContext.setInt4(tt, jt, bt, dt, qt), this
      }
      setIntArray(tt, jt) {
        return this._pipelineContext.setIntArray(tt, jt), this
      }
      setIntArray2(tt, jt) {
        return this._pipelineContext.setIntArray2(tt, jt), this
      }
      setIntArray3(tt, jt) {
        return this._pipelineContext.setIntArray3(tt, jt), this
      }
      setIntArray4(tt, jt) {
        return this._pipelineContext.setIntArray4(tt, jt), this
      }
      setUInt(tt, jt) {
        return this._pipelineContext.setUInt(tt, jt), this
      }
      setUInt2(tt, jt, bt) {
        return this._pipelineContext.setUInt2(tt, jt, bt), this
      }
      setUInt3(tt, jt, bt, dt) {
        return this._pipelineContext.setUInt3(tt, jt, bt, dt), this
      }
      setUInt4(tt, jt, bt, dt, qt) {
        return this._pipelineContext.setUInt4(tt, jt, bt, dt, qt), this
      }
      setUIntArray(tt, jt) {
        return this._pipelineContext.setUIntArray(tt, jt), this
      }
      setUIntArray2(tt, jt) {
        return this._pipelineContext.setUIntArray2(tt, jt), this
      }
      setUIntArray3(tt, jt) {
        return this._pipelineContext.setUIntArray3(tt, jt), this
      }
      setUIntArray4(tt, jt) {
        return this._pipelineContext.setUIntArray4(tt, jt), this
      }
      setFloatArray(tt, jt) {
        return this._pipelineContext.setArray(tt, jt), this
      }
      setFloatArray2(tt, jt) {
        return this._pipelineContext.setArray2(tt, jt), this
      }
      setFloatArray3(tt, jt) {
        return this._pipelineContext.setArray3(tt, jt), this
      }
      setFloatArray4(tt, jt) {
        return this._pipelineContext.setArray4(tt, jt), this
      }
      setArray(tt, jt) {
        return this._pipelineContext.setArray(tt, jt), this
      }
      setArray2(tt, jt) {
        return this._pipelineContext.setArray2(tt, jt), this
      }
      setArray3(tt, jt) {
        return this._pipelineContext.setArray3(tt, jt), this
      }
      setArray4(tt, jt) {
        return this._pipelineContext.setArray4(tt, jt), this
      }
      setMatrices(tt, jt) {
        return this._pipelineContext.setMatrices(tt, jt), this
      }
      setMatrix(tt, jt) {
        return this._pipelineContext.setMatrix(tt, jt), this
      }
      setMatrix3x3(tt, jt) {
        return this._pipelineContext.setMatrix3x3(tt, jt), this
      }
      setMatrix2x2(tt, jt) {
        return this._pipelineContext.setMatrix2x2(tt, jt), this
      }
      setFloat(tt, jt) {
        return this._pipelineContext.setFloat(tt, jt), this
      }
      setBool(tt, jt) {
        return this._pipelineContext.setInt(tt, jt ? 1 : 0), this
      }
      setVector2(tt, jt) {
        return this._pipelineContext.setVector2(tt, jt), this
      }
      setFloat2(tt, jt, bt) {
        return this._pipelineContext.setFloat2(tt, jt, bt), this
      }
      setVector3(tt, jt) {
        return this._pipelineContext.setVector3(tt, jt), this
      }
      setFloat3(tt, jt, bt, dt) {
        return this._pipelineContext.setFloat3(tt, jt, bt, dt), this
      }
      setVector4(tt, jt) {
        return this._pipelineContext.setVector4(tt, jt), this
      }
      setQuaternion(tt, jt) {
        return this._pipelineContext.setQuaternion(tt, jt), this
      }
      setFloat4(tt, jt, bt, dt, qt) {
        return this._pipelineContext.setFloat4(tt, jt, bt, dt, qt), this
      }
      setColor3(tt, jt) {
        return this._pipelineContext.setColor3(tt, jt), this
      }
      setColor4(tt, jt, bt) {
        return this._pipelineContext.setColor4(tt, jt, bt), this
      }
      setDirectColor4(tt, jt) {
        return this._pipelineContext.setDirectColor4(tt, jt), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (Qt.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Wt.o)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        jt && (Kt.b.GetShadersStore(dt)[`${tt}PixelShader`] = jt), bt && (Kt.b.GetShadersStore(dt)[`${tt}VertexShader`] = bt)
      }
      static ResetCache() {
        Qt._BaseCache = {}
      }
    }
    Qt.LogShaderCodeOnCompilationError = !0, Qt.PersistentMode = !1, Qt.AutomaticallyClearCodeCache = !1, Qt._UniqueIdSeed = 0, Qt._BaseCache = {}, Qt.ShadersStore = Kt.b.ShadersStore, Qt.IncludesShadersStore = Kt.b.IncludesShadersStore
  },
  41964: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Jt,
      f: () => Yt,
      g: () => Bt
    });
    var dt = bt(41670),
      qt = bt(38548),
      Kt = bt(38586),
      Wt = bt(41940);
    const Dt = new qt.c,
      Qt = new qt.c,
      Ct = new qt.c,
      Jt = {
        Hx: () => {},
        eyeAtCamera: !0
      };

    function Vt(tt, jt, bt) {
      const dt = bt.RKt(),
        qt = jt.RKt();
      for (let Kt = 0; Kt < 16; Kt++) dt[Kt] = qt[Kt];
      return dt[12] -= tt.x, dt[13] -= tt.y, dt[14] -= tt.z, bt.markAsUpdated(), bt
    }

    function pt(tt, jt, bt) {
      return (0, Kt.l)(jt, Qt), Vt(tt, Qt, Ct), (0, Kt.l)(Ct, bt), bt
    }

    function It(tt, jt, bt) {
      if (!Jt.eyeAtCamera) return pt(tt, jt, bt);
      const dt = bt.RKt(),
        qt = jt.RKt();
      for (let Kt = 0; Kt < 16; Kt++) dt[Kt] = qt[Kt];
      return dt[12] = 0, dt[13] = 0, dt[14] = 0, bt.markAsUpdated(), bt
    }

    function Tt(tt, jt, bt, dt) {
      return (0, Kt.s)(It(tt, jt, dt), bt, dt), dt
    }

    function nt(tt, jt, bt, dt) {
      return (0, Kt.l)(bt, Qt), (0, Kt.s)(jt, Qt, Ct), Vt(tt, Ct, Qt), It(tt, bt, Ct), (0, Kt.s)(Qt, Ct, dt), dt
    }

    function ot(tt, jt, bt, dt, qt, Wt) {
      return (0, Kt.l)(bt, Qt), (0, Kt.s)(jt, Qt, Ct), Vt(tt, Ct, Qt), Tt(tt, dt, qt, Ct), (0, Kt.s)(Qt, Ct, Wt), Wt
    }

    function rt(tt, jt) {
      const bt = Jt.Hx();
      if (!bt || Dt === jt) return jt;
      Dt.updateFlag = jt.updateFlag;
      const dt = bt.floatingOriginOffset;
      switch (tt) {
        case "world":
          return Vt(dt, jt, Dt);
        case "view":
          return It(dt, jt, Dt);
        case "worldView":
          return nt(dt, jt, bt.getViewMatrix(), Dt);
        case "viewProjection":
          return Tt(dt, bt.getViewMatrix(), bt.getProjectionMatrix(), Dt);
        case "worldViewProjection":
          return ot(dt, jt, bt.getTransformMatrix(), bt.getViewMatrix(), bt.getProjectionMatrix(), Dt);
        default:
          if (tt.startsWith("u_")) {
            const qt = tt.toLowerCase();
            if (qt.startsWith("u_worldviewprojection")) return ot(dt, jt, bt.getTransformMatrix(), bt.getViewMatrix(), bt.getProjectionMatrix(), Dt);
            if (qt.startsWith("u_viewprojection")) return Tt(dt, bt.getViewMatrix(), bt.getProjectionMatrix(), Dt);
            if (qt.startsWith("u_worldview")) return nt(dt, jt, bt.getViewMatrix(), Dt);
            if (qt.startsWith("u_world")) return Vt(dt, jt, Dt);
            if (qt.startsWith("u_view")) return It(dt, jt, Dt)
          }
          return jt
      }
    }
    const it = Wt.d,
      Rt = dt.d,
      zt = it.prototype._updateMatrixForUniform,
      lt = dt.d.prototype.setMatrix;

    function Bt() {
      dt.d.prototype.setMatrix = lt, Rt._setMatrixOverride = void 0, it.prototype._updateMatrixForUniform = zt, it.prototype._updateMatrixForUniformOverride = void 0
    }

    function Yt() {
      Rt.prototype._setMatrixOverride = lt, Rt.prototype.setMatrix = function(tt, jt) {
        return this._setMatrixOverride(tt, rt(tt, jt)), this
      }, it.prototype._updateMatrixForUniformOverride = zt, it.prototype._updateMatrixForUniform = function(tt, jt) {
        this._updateMatrixForUniformOverride(tt, rt(tt, jt))
      }
    }
  },
  41936: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => qt
    });
    var dt = bt(41933);

    function qt(tt, jt) {
      jt.WHITEBALANCE && tt.push("whiteBalanceMatrix"), jt.EXPOSURE && tt.push("exposureLinear"), jt.CONTRAST && tt.push("contrast"), jt.COLORGRADING && tt.push("colorTransformSettings"), (jt.VIGNETTE || jt.DITHER) && tt.push("vInverseScreenSize"), jt.VIGNETTE && (tt.push("vignetteSettings1"), tt.push("vignetteSettings2")), jt.COLORCURVES && (0, dt.d)(tt), jt.DITHER && tt.push("ditherIntensity")
    }

    function Kt(tt, jt) {
      jt.COLORGRADING && tt.push("txColorTransform")
    }
  },
  41929: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Mt,
      h: () => st
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(38578),
      Wt = bt(38663),
      Dt = bt(38584),
      Qt = bt(38548);
    const Ct = [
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
      Jt = 1e6 / Ct[Ct.length - 1][0],
      Vt = 150;

    function pt(tt, jt) {
      const bt = Number.isNaN(tt) ? Jt : Math.max(tt, Jt),
        dt = (0, Dt.Clamp)(1e6 / bt, Ct[0][0], Ct[Ct.length - 1][0]);
      let qt = 0,
        Kt = Ct.length - 1;
      for (; Kt - qt > 1;) {
        const tt = qt + Kt >> 1;
        Ct[tt][0] <= dt ? qt = tt : Kt = tt
      }
      const Wt = qt,
        [pt, It, Tt, nt] = Ct[Wt],
        [ot, rt, it, Rt] = Ct[Wt + 1],
        zt = (dt - pt) / (ot - pt),
        lt = Qt.n.Lerp(new Qt.n(It, Tt), new Qt.n(rt, it), zt),
        Bt = Qt.n.Normalize(new Qt.n(1, nt)),
        Yt = Qt.n.Normalize(new Qt.n(1, Rt)),
        Nt = Qt.n.Normalize(Qt.n.Lerp(Bt, Yt, zt)),
        vt = (0, Dt.Clamp)(jt, -150, Vt);
      lt.GKt(Nt.scale(vt / 3e3));
      const Ot = 2 * lt.x - 8 * lt.y + 4,
        St = 3 * lt.x / Ot,
        Mt = 2 * lt.y / Ot;
      return new Qt.o(St / Mt, 1, (1 - St - Mt) / Mt)
    }
    const It = Qt.c.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      Tt = Qt.c.Invert(It);

    function nt(tt, jt) {
      const bt = jt > 0 ? tt / jt : 10;
      return (0, Dt.Clamp)(bt, .1, 10)
    }

    function ot(tt, jt) {
      const bt = Qt.o.TransformNormal(tt, It),
        dt = Qt.o.TransformNormal(jt, It),
        qt = Qt.c.FromArray([nt(dt.x, bt.x), 0, 0, 0, 0, nt(dt.y, bt.y), 0, 0, 0, 0, nt(dt.z, bt.z), 0, 0, 0, 0, 1]);
      return It.multiply(qt).multiply(Tt)
    }
    const rt = new Qt.o(.95047, 1, 1.08883),
      it = Qt.c.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(ot(rt, pt(6500, 0))),
      Rt = Qt.c.Invert(it),
      zt = Qt.o.TransformNormal(new Qt.o(1, 1, 1), it);
    var lt = bt(41818),
      Bt = bt(41933);
    let Yt = (() => {
      var tt;
      let jt, bt, Kt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot = [],
        rt = [],
        it = [],
        Rt = [],
        zt = [],
        Yt = [],
        Nt = [],
        vt = [],
        Ot = [],
        St = [],
        Mt = [],
        Ht = [],
        ct = [],
        st = [],
        mt = [],
        et = [],
        Ut = [],
        Gt = [],
        xt = [],
        ht = [],
        Zt = [],
        Pt = [],
        ut = [],
        gt = [];
      return tt = class {
        constructor() {
          this._dirty = !0, this._tempColor = new Wt.d(0, 0, 0, 0), this._globalCurve = new Wt.d(0, 0, 0, 0), this._highlightsCurve = new Wt.d(0, 0, 0, 0), this._midtonesCurve = new Wt.d(0, 0, 0, 0), this._shadowsCurve = new Wt.d(0, 0, 0, 0), this._positiveCurve = new Wt.d(0, 0, 0, 0), this._negativeCurve = new Wt.d(0, 0, 0, 0), this._globalHue = (0, dt.l)(this, ot, 30), this._globalDensity = ((0, dt.l)(this, rt), (0, dt.l)(this, it, 0)), this._globalSaturation = ((0, dt.l)(this, Rt), (0, dt.l)(this, zt, 0)), this._globalExposure = ((0, dt.l)(this, Yt), (0, dt.l)(this, Nt, 0)), this._highlightsHue = ((0, dt.l)(this, vt), (0, dt.l)(this, Ot, 30)), this._highlightsDensity = ((0, dt.l)(this, St), (0, dt.l)(this, Mt, 0)), this._highlightsSaturation = ((0, dt.l)(this, Ht), (0, dt.l)(this, ct, 0)), this._highlightsExposure = ((0, dt.l)(this, st), (0, dt.l)(this, mt, 0)), this._midtonesHue = ((0, dt.l)(this, et), (0, dt.l)(this, Ut, 30)), this._midtonesDensity = ((0, dt.l)(this, Gt), (0, dt.l)(this, xt, 0)), this._midtonesSaturation = ((0, dt.l)(this, ht), (0, dt.l)(this, Zt, 0)), this._midtonesExposure = ((0, dt.l)(this, Pt), (0, dt.l)(this, ut, 0)), this._shadowsHue = ((0, dt.l)(this, gt), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(tt) {
          this._globalHue = tt, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(tt) {
          this._globalDensity = tt, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(tt) {
          this._globalSaturation = tt, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(tt) {
          this._globalExposure = tt, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(tt) {
          this._highlightsHue = tt, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(tt) {
          this._highlightsDensity = tt, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(tt) {
          this._highlightsSaturation = tt, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(tt) {
          this._highlightsExposure = tt, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(tt) {
          this._midtonesHue = tt, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(tt) {
          this._midtonesDensity = tt, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(tt) {
          this._midtonesSaturation = tt, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(tt) {
          this._midtonesExposure = tt, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(tt) {
          this._shadowsHue = tt, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(tt) {
          this._shadowsDensity = tt, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(tt) {
          this._shadowsSaturation = tt, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(tt) {
          this._shadowsExposure = tt, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(jt, bt, dt, qt, Kt) {
          null != jt && (jt = tt._Clamp(jt, 0, 360), bt = tt._Clamp(bt, -100, 100), dt = tt._Clamp(dt, -100, 100), qt = tt._Clamp(qt, -100, 100), bt = tt._ApplyColorGradingSliderNonlinear(bt), bt *= .5, qt = tt._ApplyColorGradingSliderNonlinear(qt), bt < 0 && (bt *= -1, jt = (jt + 180) % 360), tt._FromHSBToRef(jt, bt, 50 + .25 * qt, Kt), Kt.scaleToRef(2, Kt), Kt.a = 1 + .01 * dt)
        }
        static _ApplyColorGradingSliderNonlinear(tt) {
          tt /= 100;
          let jt = Math.abs(tt);
          return jt = Math.pow(jt, 2), tt < 0 && (jt *= -1), jt *= 100, jt
        }
        static _FromHSBToRef(jt, bt, dt, qt) {
          let Kt = tt._Clamp(jt, 0, 360);
          const Wt = tt._Clamp(bt / 100, 0, 1),
            Dt = tt._Clamp(dt / 100, 0, 1);
          if (0 === Wt) qt.r = Dt, qt.g = Dt, qt.b = Dt;
          else {
            Kt /= 60;
            const tt = Math.floor(Kt),
              jt = Kt - tt,
              bt = Dt * (1 - Wt),
              dt = Dt * (1 - Wt * jt),
              Qt = Dt * (1 - Wt * (1 - jt));
            switch (tt) {
              case 0:
                qt.r = Dt, qt.g = Qt, qt.b = bt;
                break;
              case 1:
                qt.r = dt, qt.g = Dt, qt.b = bt;
                break;
              case 2:
                qt.r = bt, qt.g = Dt, qt.b = Qt;
                break;
              case 3:
                qt.r = bt, qt.g = dt, qt.b = Dt;
                break;
              case 4:
                qt.r = Qt, qt.g = bt, qt.b = Dt;
                break;
              default:
                qt.r = Dt, qt.g = bt, qt.b = dt
            }
          }
          qt.a = 1
        }
        static _Clamp(tt, jt, bt) {
          return Math.min(Math.max(tt, jt), bt)
        }
        clone() {
          return lt.e.Clone((() => new tt), this)
        }
        serialize() {
          return lt.e.Serialize(this)
        }
        _bind(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), tt && (tt.setFloat4(jt, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), tt.setFloat4(bt, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), tt.setFloat4(dt, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const Wt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jt = [(0, qt.J)()], bt = [(0, qt.J)()], Kt = [(0, qt.J)()], Dt = [(0, qt.J)()], Qt = [(0, qt.J)()], Ct = [(0, qt.J)()], Jt = [(0, qt.J)()], Vt = [(0, qt.J)()], pt = [(0, qt.J)()], It = [(0, qt.J)()], Tt = [(0, qt.J)()], nt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: tt => "_globalHue" in tt,
            get: tt => tt._globalHue,
            set: (tt, jt) => {
              tt._globalHue = jt
            }
          },
          metadata: Wt
        }, ot, rt), (0, dt.i)(null, null, bt, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "_globalDensity" in tt,
            get: tt => tt._globalDensity,
            set: (tt, jt) => {
              tt._globalDensity = jt
            }
          },
          metadata: Wt
        }, it, Rt), (0, dt.i)(null, null, Kt, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: tt => "_globalSaturation" in tt,
            get: tt => tt._globalSaturation,
            set: (tt, jt) => {
              tt._globalSaturation = jt
            }
          },
          metadata: Wt
        }, zt, Yt), (0, dt.i)(null, null, Dt, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: tt => "_globalExposure" in tt,
            get: tt => tt._globalExposure,
            set: (tt, jt) => {
              tt._globalExposure = jt
            }
          },
          metadata: Wt
        }, Nt, vt), (0, dt.i)(null, null, Qt, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: tt => "_highlightsHue" in tt,
            get: tt => tt._highlightsHue,
            set: (tt, jt) => {
              tt._highlightsHue = jt
            }
          },
          metadata: Wt
        }, Ot, St), (0, dt.i)(null, null, Ct, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "_highlightsDensity" in tt,
            get: tt => tt._highlightsDensity,
            set: (tt, jt) => {
              tt._highlightsDensity = jt
            }
          },
          metadata: Wt
        }, Mt, Ht), (0, dt.i)(null, null, Jt, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: tt => "_highlightsSaturation" in tt,
            get: tt => tt._highlightsSaturation,
            set: (tt, jt) => {
              tt._highlightsSaturation = jt
            }
          },
          metadata: Wt
        }, ct, st), (0, dt.i)(null, null, Vt, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: tt => "_highlightsExposure" in tt,
            get: tt => tt._highlightsExposure,
            set: (tt, jt) => {
              tt._highlightsExposure = jt
            }
          },
          metadata: Wt
        }, mt, et), (0, dt.i)(null, null, pt, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: tt => "_midtonesHue" in tt,
            get: tt => tt._midtonesHue,
            set: (tt, jt) => {
              tt._midtonesHue = jt
            }
          },
          metadata: Wt
        }, Ut, Gt), (0, dt.i)(null, null, It, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "_midtonesDensity" in tt,
            get: tt => tt._midtonesDensity,
            set: (tt, jt) => {
              tt._midtonesDensity = jt
            }
          },
          metadata: Wt
        }, xt, ht), (0, dt.i)(null, null, Tt, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: tt => "_midtonesSaturation" in tt,
            get: tt => tt._midtonesSaturation,
            set: (tt, jt) => {
              tt._midtonesSaturation = jt
            }
          },
          metadata: Wt
        }, Zt, Pt), (0, dt.i)(null, null, nt, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: tt => "_midtonesExposure" in tt,
            get: tt => tt._midtonesExposure,
            set: (tt, jt) => {
              tt._midtonesExposure = jt
            }
          },
          metadata: Wt
        }, ut, gt), Wt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Wt
        })
      })(), tt.PrepareUniforms = Bt.d, tt
    })();

    function Nt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      tt._bind(jt, bt, dt, qt)
    }
    var vt = bt(41754),
      Ot = bt(41936),
      St = bt(38591);
    let Mt = (() => {
        var tt;
        let jt, bt, Ct, It, Tt, nt, rt, Bt, St, Mt, Ht, ct, st, mt, et, Ut, Gt, xt, ht, Zt, Pt, ut, gt, Xt, Et, Ft, yt, Lt, kt = [],
          ft = [],
          wt = [],
          At = [],
          tj = [],
          jj = [],
          bj = [],
          dj = [],
          qj = [],
          Kj = [],
          Wj = [],
          Dj = [],
          aj = [],
          Qj = [],
          Cj = [],
          Jj = [],
          Vj = [],
          pj = [],
          Ij = [],
          Tj = [],
          nj = [],
          oj = [],
          rj = [],
          ij = [],
          Rj = [],
          zj = [],
          lj = [],
          Bj = [],
          Yj = [],
          Nj = [],
          vj = [],
          Oj = [],
          Sj = [],
          Mj = [],
          Hj = [],
          cj = [],
          sj = [],
          mj = [],
          ej = [],
          Uj = [],
          Gj = [],
          xj = [],
          hj = [],
          Zj = [],
          Pj = [],
          uj = [],
          gj = [],
          Xj = [],
          Ej = [],
          Fj = [],
          yj = [],
          Lj = [],
          kj = [],
          fj = [],
          wj = [],
          Aj = [];
        return tt = class {
          constructor() {
            this.colorCurves = (0, dt.l)(this, kt, new Yt), this._colorCurvesEnabled = ((0, dt.l)(this, ft), (0, dt.l)(this, wt, !1)), this._colorGradingTexture = ((0, dt.l)(this, At), (0, dt.l)(this, tj, void 0)), this._colorGradingEnabled = ((0, dt.l)(this, jj), (0, dt.l)(this, bj, !1)), this._colorGradingWithGreenDepth = ((0, dt.l)(this, dj), (0, dt.l)(this, qj, !0)), this._colorGradingBGR = ((0, dt.l)(this, Kj), (0, dt.l)(this, Wj, !0)), this._exposure = ((0, dt.l)(this, Dj), (0, dt.l)(this, aj, 1)), this._toneMappingEnabled = ((0, dt.l)(this, Qj), (0, dt.l)(this, Cj, !1)), this._toneMappingType = ((0, dt.l)(this, Jj), (0, dt.l)(this, Vj, tt.TONEMAPPING_STANDARD)), this._contrast = ((0, dt.l)(this, pj), (0, dt.l)(this, Ij, 1)), this._whiteBalanceEnabled = ((0, dt.l)(this, Tj), (0, dt.l)(this, nj, !1)), this._temperature = ((0, dt.l)(this, oj), (0, dt.l)(this, rj, 6500)), this._tint = ((0, dt.l)(this, ij), (0, dt.l)(this, Rj, 0)), this._whiteBalanceMatrix = ((0, dt.l)(this, zj), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, dt.l)(this, lj, 0), this.vignetteCenterX = ((0, dt.l)(this, Bj), (0, dt.l)(this, Yj, 0)), this.vignetteCenterY = ((0, dt.l)(this, Nj), (0, dt.l)(this, vj, 0)), this.vignetteWeight = ((0, dt.l)(this, Oj), (0, dt.l)(this, Sj, 1.5)), this.vignetteColor = ((0, dt.l)(this, Mj), (0, dt.l)(this, Hj, new Wt.d(0, 0, 0, 0))), this.vignetteCameraFov = ((0, dt.l)(this, cj), (0, dt.l)(this, sj, .5)), this._vignetteBlendMode = ((0, dt.l)(this, mj), (0, dt.l)(this, ej, tt.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, dt.l)(this, Uj), (0, dt.l)(this, Gj, !1)), this._ditheringEnabled = ((0, dt.l)(this, xj), (0, dt.l)(this, hj, !1)), this._ditheringIntensity = ((0, dt.l)(this, Zj), (0, dt.l)(this, Pj, 1 / 255)), this._skipFinalColorClamp = ((0, dt.l)(this, uj), (0, dt.l)(this, gj, !1)), this._applyByPostProcess = ((0, dt.l)(this, Xj), (0, dt.l)(this, Ej, !1)), this._isEnabled = ((0, dt.l)(this, Fj), (0, dt.l)(this, yj, !0)), this.outputTextureWidth = ((0, dt.l)(this, Lj), (0, dt.l)(this, kj, 0)), this.outputTextureHeight = ((0, dt.l)(this, fj), (0, dt.l)(this, wj, 0)), this.onUpdateParameters = ((0, dt.l)(this, Aj), new Kt.d)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(tt) {
            this._colorCurvesEnabled !== tt && (this._colorCurvesEnabled = tt, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(tt) {
            this._colorGradingTexture !== tt && (this._colorGradingTexture = tt, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(tt) {
            this._colorGradingEnabled !== tt && (this._colorGradingEnabled = tt, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(tt) {
            this._colorGradingWithGreenDepth !== tt && (this._colorGradingWithGreenDepth = tt, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(tt) {
            this._colorGradingBGR !== tt && (this._colorGradingBGR = tt, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(tt) {
            this._exposure !== tt && (this._exposure = tt, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(tt) {
            this._toneMappingEnabled !== tt && (this._toneMappingEnabled = tt, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(tt) {
            this._toneMappingType !== tt && (this._toneMappingType = tt, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(tt) {
            this._contrast !== tt && (this._contrast = tt, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(tt) {
            this._whiteBalanceEnabled !== tt && (this._whiteBalanceEnabled = tt, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(tt) {
            tt = Number.isNaN(tt) ? Jt : Math.max(tt, Jt), this._temperature !== tt && (this._temperature = tt, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(tt) {
            tt = (0, Dt.Clamp)(tt, -150, Vt), this._tint !== tt && (this._tint = tt, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(tt, jt) {
              const bt = ot(pt(tt, jt), zt),
                dt = it.multiply(bt).multiply(Rt);
              return Qt.c.GetAsMatrix3x3(dt)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(tt) {
            this.vignetteCenterY = tt
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(tt) {
            this.vignetteCenterX = tt
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(tt) {
            this._vignetteBlendMode !== tt && (this._vignetteBlendMode = tt, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(tt) {
            this._vignetteEnabled !== tt && (this._vignetteEnabled = tt, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(tt) {
            this._ditheringEnabled !== tt && (this._ditheringEnabled = tt, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(tt) {
            this._ditheringIntensity !== tt && (this._ditheringIntensity = tt, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(tt) {
            this._skipFinalColorClamp !== tt && (this._skipFinalColorClamp = tt, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(tt) {
            this._applyByPostProcess !== tt && (this._applyByPostProcess = tt, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(tt) {
            this._isEnabled !== tt && (this._isEnabled = tt, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(jt) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return jt.WHITEBALANCE = !1, jt.VIGNETTE = !1, jt.TONEMAPPING = 0, jt.CONTRAST = !1, jt.EXPOSURE = !1, jt.COLORCURVES = !1, jt.COLORGRADING = !1, jt.COLORGRADING3D = !1, jt.DITHER = !1, jt.IMAGEPROCESSING = !1, jt.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(jt.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (jt.WHITEBALANCE = this._whiteBalanceEnabled, jt.VIGNETTE = this.vignetteEnabled, jt.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === tt._VIGNETTEMODE_MULTIPLY, jt.VIGNETTEBLENDMODEOPAQUE = !jt.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case tt.TONEMAPPING_KHR_PBR_NEUTRAL:
                jt.TONEMAPPING = 3;
                break;
              case tt.TONEMAPPING_ACES:
                jt.TONEMAPPING = 2;
                break;
              default:
                jt.TONEMAPPING = 1
            } else jt.TONEMAPPING = 0;
            jt.CONTRAST = 1 !== this.contrast, jt.EXPOSURE = 1 !== this.exposure, jt.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, jt.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, jt.COLORGRADING ? jt.COLORGRADING3D = this.colorGradingTexture.is3D : jt.COLORGRADING3D = !1, jt.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, jt.SAMPLER3DBGRMAP = this.colorGradingBGR, jt.DITHER = this._ditheringEnabled, jt.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, jt.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, jt.IMAGEPROCESSING = jt.WHITEBALANCE || jt.VIGNETTE || !!jt.TONEMAPPING || jt.CONTRAST || jt.EXPOSURE || jt.COLORCURVES || jt.COLORGRADING || jt.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(tt, jt) {
            if (this._whiteBalanceEnabled && tt.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && Nt(this.colorCurves, tt), this._vignetteEnabled || this._ditheringEnabled) {
              const bt = 1 / (this.outputTextureWidth || tt.HI().getRenderWidth()),
                dt = 1 / (this.outputTextureHeight || tt.HI().getRenderHeight());
              if (tt.setFloat2("vInverseScreenSize", bt, dt), this._ditheringEnabled && tt.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const qt = null != jt ? jt : dt / bt;
                let Kt = Math.tan(.5 * this.vignetteCameraFov),
                  Wt = Kt * qt;
                const Dt = Math.sqrt(Wt * Kt);
                Wt = (0, vt.m)(Wt, Dt, this.vignetteStretch), Kt = (0, vt.m)(Kt, Dt, this.vignetteStretch), tt.setFloat4("vignetteSettings1", Wt, Kt, -Wt * this.vignetteCenterX, -Kt * this.vignetteCenterY);
                const Qt = -2 * this.vignetteWeight;
                tt.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, Qt)
              }
            }
            if (tt.setFloat("exposureLinear", this.exposure), tt.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              tt.setTexture("txColorTransform", this.colorGradingTexture);
              const jt = this.colorGradingTexture.getSize().height;
              tt.setFloat4("colorTransformSettings", (jt - 1) / jt, .5 / jt, jt, this.colorGradingTexture.level)
            }
          }
          clone() {
            return lt.e.Clone((() => new tt), this)
          }
          serialize() {
            return lt.e.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          jt = [(0, qt.l)()], bt = [(0, qt.J)()], Ct = [(0, qt.D)("colorGradingTexture")], It = [(0, qt.J)()], Tt = [(0, qt.J)()], nt = [(0, qt.J)()], rt = [(0, qt.J)()], Bt = [(0, qt.J)()], St = [(0, qt.J)()], Mt = [(0, qt.J)()], Ht = [(0, qt.J)()], ct = [(0, qt.J)()], st = [(0, qt.J)()], mt = [(0, qt.J)()], et = [(0, qt.J)()], Ut = [(0, qt.J)()], Gt = [(0, qt.J)()], xt = [(0, qt.p)()], ht = [(0, qt.J)()], Zt = [(0, qt.J)()], Pt = [(0, qt.J)()], ut = [(0, qt.J)()], gt = [(0, qt.J)()], Xt = [(0, qt.J)()], Et = [(0, qt.J)()], Ft = [(0, qt.J)()], yt = [(0, qt.J)()], Lt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: tt => "colorCurves" in tt,
              get: tt => tt.colorCurves,
              set: (tt, jt) => {
                tt.colorCurves = jt
              }
            },
            metadata: Kt
          }, kt, ft), (0, dt.i)(null, null, bt, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: tt => "_colorCurvesEnabled" in tt,
              get: tt => tt._colorCurvesEnabled,
              set: (tt, jt) => {
                tt._colorCurvesEnabled = jt
              }
            },
            metadata: Kt
          }, wt, At), (0, dt.i)(null, null, Ct, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_colorGradingTexture" in tt,
              get: tt => tt._colorGradingTexture,
              set: (tt, jt) => {
                tt._colorGradingTexture = jt
              }
            },
            metadata: Kt
          }, tj, jj), (0, dt.i)(null, null, It, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: tt => "_colorGradingEnabled" in tt,
              get: tt => tt._colorGradingEnabled,
              set: (tt, jt) => {
                tt._colorGradingEnabled = jt
              }
            },
            metadata: Kt
          }, bj, dj), (0, dt.i)(null, null, Tt, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: tt => "_colorGradingWithGreenDepth" in tt,
              get: tt => tt._colorGradingWithGreenDepth,
              set: (tt, jt) => {
                tt._colorGradingWithGreenDepth = jt
              }
            },
            metadata: Kt
          }, qj, Kj), (0, dt.i)(null, null, nt, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: tt => "_colorGradingBGR" in tt,
              get: tt => tt._colorGradingBGR,
              set: (tt, jt) => {
                tt._colorGradingBGR = jt
              }
            },
            metadata: Kt
          }, Wj, Dj), (0, dt.i)(null, null, rt, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: tt => "_exposure" in tt,
              get: tt => tt._exposure,
              set: (tt, jt) => {
                tt._exposure = jt
              }
            },
            metadata: Kt
          }, aj, Qj), (0, dt.i)(null, null, Bt, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: tt => "_toneMappingEnabled" in tt,
              get: tt => tt._toneMappingEnabled,
              set: (tt, jt) => {
                tt._toneMappingEnabled = jt
              }
            },
            metadata: Kt
          }, Cj, Jj), (0, dt.i)(null, null, St, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: tt => "_toneMappingType" in tt,
              get: tt => tt._toneMappingType,
              set: (tt, jt) => {
                tt._toneMappingType = jt
              }
            },
            metadata: Kt
          }, Vj, pj), (0, dt.i)(null, null, Mt, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: tt => "_contrast" in tt,
              get: tt => tt._contrast,
              set: (tt, jt) => {
                tt._contrast = jt
              }
            },
            metadata: Kt
          }, Ij, Tj), (0, dt.i)(null, null, Ht, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: tt => "_whiteBalanceEnabled" in tt,
              get: tt => tt._whiteBalanceEnabled,
              set: (tt, jt) => {
                tt._whiteBalanceEnabled = jt
              }
            },
            metadata: Kt
          }, nj, oj), (0, dt.i)(null, null, ct, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: tt => "_temperature" in tt,
              get: tt => tt._temperature,
              set: (tt, jt) => {
                tt._temperature = jt
              }
            },
            metadata: Kt
          }, rj, ij), (0, dt.i)(null, null, st, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: tt => "_tint" in tt,
              get: tt => tt._tint,
              set: (tt, jt) => {
                tt._tint = jt
              }
            },
            metadata: Kt
          }, Rj, zj), (0, dt.i)(null, null, mt, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: tt => "vignetteStretch" in tt,
              get: tt => tt.vignetteStretch,
              set: (tt, jt) => {
                tt.vignetteStretch = jt
              }
            },
            metadata: Kt
          }, lj, Bj), (0, dt.i)(null, null, et, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: tt => "vignetteCenterX" in tt,
              get: tt => tt.vignetteCenterX,
              set: (tt, jt) => {
                tt.vignetteCenterX = jt
              }
            },
            metadata: Kt
          }, Yj, Nj), (0, dt.i)(null, null, Ut, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: tt => "vignetteCenterY" in tt,
              get: tt => tt.vignetteCenterY,
              set: (tt, jt) => {
                tt.vignetteCenterY = jt
              }
            },
            metadata: Kt
          }, vj, Oj), (0, dt.i)(null, null, Gt, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "vignetteWeight" in tt,
              get: tt => tt.vignetteWeight,
              set: (tt, jt) => {
                tt.vignetteWeight = jt
              }
            },
            metadata: Kt
          }, Sj, Mj), (0, dt.i)(null, null, xt, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "vignetteColor" in tt,
              get: tt => tt.vignetteColor,
              set: (tt, jt) => {
                tt.vignetteColor = jt
              }
            },
            metadata: Kt
          }, Hj, cj), (0, dt.i)(null, null, ht, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: tt => "vignetteCameraFov" in tt,
              get: tt => tt.vignetteCameraFov,
              set: (tt, jt) => {
                tt.vignetteCameraFov = jt
              }
            },
            metadata: Kt
          }, sj, mj), (0, dt.i)(null, null, Zt, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "_vignetteBlendMode" in tt,
              get: tt => tt._vignetteBlendMode,
              set: (tt, jt) => {
                tt._vignetteBlendMode = jt
              }
            },
            metadata: Kt
          }, ej, Uj), (0, dt.i)(null, null, Pt, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: tt => "_vignetteEnabled" in tt,
              get: tt => tt._vignetteEnabled,
              set: (tt, jt) => {
                tt._vignetteEnabled = jt
              }
            },
            metadata: Kt
          }, Gj, xj), (0, dt.i)(null, null, ut, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: tt => "_ditheringEnabled" in tt,
              get: tt => tt._ditheringEnabled,
              set: (tt, jt) => {
                tt._ditheringEnabled = jt
              }
            },
            metadata: Kt
          }, hj, Zj), (0, dt.i)(null, null, gt, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: tt => "_ditheringIntensity" in tt,
              get: tt => tt._ditheringIntensity,
              set: (tt, jt) => {
                tt._ditheringIntensity = jt
              }
            },
            metadata: Kt
          }, Pj, uj), (0, dt.i)(null, null, Xt, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: tt => "_skipFinalColorClamp" in tt,
              get: tt => tt._skipFinalColorClamp,
              set: (tt, jt) => {
                tt._skipFinalColorClamp = jt
              }
            },
            metadata: Kt
          }, gj, Xj), (0, dt.i)(null, null, Et, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: tt => "_applyByPostProcess" in tt,
              get: tt => tt._applyByPostProcess,
              set: (tt, jt) => {
                tt._applyByPostProcess = jt
              }
            },
            metadata: Kt
          }, Ej, Fj), (0, dt.i)(null, null, Ft, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: tt => "_isEnabled" in tt,
              get: tt => tt._isEnabled,
              set: (tt, jt) => {
                tt._isEnabled = jt
              }
            },
            metadata: Kt
          }, yj, Lj), (0, dt.i)(null, null, yt, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: tt => "outputTextureWidth" in tt,
              get: tt => tt.outputTextureWidth,
              set: (tt, jt) => {
                tt.outputTextureWidth = jt
              }
            },
            metadata: Kt
          }, kj, fj), (0, dt.i)(null, null, Lt, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "outputTextureHeight" in tt,
              get: tt => tt.outputTextureHeight,
              set: (tt, jt) => {
                tt.outputTextureHeight = jt
              }
            },
            metadata: Kt
          }, wj, Aj), Kt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kt
          })
        })(), tt.TONEMAPPING_STANDARD = 0, tt.TONEMAPPING_ACES = 1, tt.TONEMAPPING_KHR_PBR_NEUTRAL = 2, tt.PrepareUniforms = Ot.g, tt.PrepareSamplers = Ot.d, tt._VIGNETTEMODE_MULTIPLY = 0, tt._VIGNETTEMODE_OPAQUE = 1, tt
      })(),
      Ht = !1;

    function ct(tt) {
      const jt = lt.e.Parse((() => new Mt), tt, null, null);
      return void 0 !== tt.vignetteCentreX && (jt.vignetteCenterX = tt.vignetteCentreX), void 0 !== tt.vignetteCentreY && (jt.vignetteCenterY = tt.vignetteCentreY), jt
    }

    function st() {
      Ht || (Ht = !0, Mt.Parse = ct, lt.e._ImageProcessingConfigurationParser = ct, (0, St.g)("BABYLON.ImageProcessingConfiguration", Mt))
    }
  },
  41940: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(40187),
      qt = bt(41912);
    class Kt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 ? arguments[3] : void 0,
          qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Kt = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = tt, this._noUBO = !tt.supportsUniformBuffers || qt, this._dynamic = bt, this._name = dt ?? "no-name", this._data = jt || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === Kt && this._engine._features.trackUbosInFrame || !0 === Kt) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.ajt = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.ajt = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(tt) {
        let jt;
        if (jt = tt <= 2 ? tt : 4, this._uniformLocationPointer % jt !== 0) {
          const tt = this._uniformLocationPointer;
          this._uniformLocationPointer += jt - this._uniformLocationPointer % jt;
          const bt = this._uniformLocationPointer - tt;
          for (let jt = 0; jt < bt; jt++) this._data.push(0)
        }
      }
      addUniform(tt, jt) {
        let bt, dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (dt > 0 && "number" === typeof jt && (this._uniformArraySizes[tt] = {
            strideSize: jt,
            arraySize: dt
          }), void 0 === this._uniformLocations[tt] && (this._uniformNames.push(tt), !this._noUBO)) {
          if (dt > 0) {
            if (jt instanceof Array) throw "addUniform should not be use with Array in UBO: " + tt;
            if (this._fillAlignment(4), 16 == jt) jt *= dt;
            else {
              jt = jt * dt + (4 - jt) * dt
            }
            bt = [];
            for (let tt = 0; tt < jt; tt++) bt.push(0)
          } else {
            if (jt instanceof Array) bt = jt, jt = bt.length;
            else {
              bt = [];
              for (let tt = 0; tt < jt; tt++) bt.push(0)
            }
            this._fillAlignment(jt)
          }
          this._uniformSizes[tt] = jt, this._uniformLocations[tt] = this._uniformLocationPointer, this._uniformLocationPointer += jt;
          for (let tt = 0; tt < jt; tt++) this._data.push(bt[tt]);
          this._needSync = !0
        }
      }
      addMatrix(tt, jt) {
        this.addUniform(tt, Array.prototype.slice.call(jt.RKt()))
      }
      addFloat2(tt, jt, bt) {
        const dt = [jt, bt];
        this.addUniform(tt, dt)
      }
      addFloat3(tt, jt, bt, dt) {
        const qt = [jt, bt, dt];
        this.addUniform(tt, qt)
      }
      addColor3(tt, jt) {
        const bt = [jt.r, jt.g, jt.b];
        this.addUniform(tt, bt)
      }
      addColor4(tt, jt, bt) {
        const dt = [jt.r, jt.g, jt.b, bt];
        this.addUniform(tt, dt)
      }
      addVector3(tt, jt) {
        const bt = [jt.x, jt.y, jt.z];
        this.addUniform(tt, bt)
      }
      addMatrix3x3(tt) {
        this.addUniform(tt, 12)
      }
      addMatrix2x2(tt) {
        this.addUniform(tt, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const tt = [];
        let jt = 0;
        for (const bt in this._uniformLocations)
          if (tt.push(bt), 10 === ++jt) break;
        return tt.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const tt of this._ownerListsBySlot.values()) this._removeOwnerBacklink(tt);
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
      set name(tt) {
        this._name = tt
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(tt, jt) {
        for (let bt = 0; bt < tt.length; ++bt)
          if (tt[bt] !== jt[bt]) return !1;
        return !0
      }
      _copyBuffer(tt, jt) {
        for (let bt = 0; bt < tt.length; ++bt) jt[bt] = tt[bt]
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
      _updateOwnerKeyed(tt) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let jt = this._slotByOwner.get(tt);
        if (void 0 === jt && (jt = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(tt, jt), this._ownerCount++, tt._uniformBuffersWithOwnedSlot || (tt._uniformBuffersWithOwnedSlot = []), tt._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(jt, tt._uniformBuffersWithOwnedSlot)), this._slotGeneration[jt] === this._dataGeneration) return this._bufferIndex = jt, this._buffer = this._buffers[jt][0], this.bindUniformBuffer(), this._slotFrameId[jt] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const bt = this._buffers[jt][1];
        this._slotFrameId[jt] === this._currentFrameId && bt && !this._buffersEqual(this._bufferData, bt) && (jt = this._takeFreeSlot(!1)), this._bufferIndex = jt, this._buffer = this._buffers[jt][0], this.bindUniformBuffer();
        const dt = this._buffers[jt][1];
        dt && this._buffersEqual(this._bufferData, dt) || (dt && this._copyBuffer(this._bufferData, dt), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[jt] = this._currentFrameId, this._slotGeneration[jt] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(tt) {
        for (let bt = 0; bt < this._freeSlots.length; ++bt) {
          const jt = this._freeSlots[bt];
          if (this._slotFrameId[jt] !== this._currentFrameId) return tt && (this._freeSlots[bt] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), jt
        }
        this._rebuild();
        const jt = this._buffers.length - 1;
        return tt || this._freeSlots.push(jt), jt
      }
      _releaseOwnerSlot(tt) {
        const jt = this._slotByOwner?.get(tt);
        if (void 0 === jt) return;
        this._slotByOwner.delete(tt);
        const bt = this._ownerListsBySlot.get(jt);
        bt && (this._removeOwnerBacklink(bt), this._ownerListsBySlot.delete(jt)), this._ownerCount--, this._freeSlots.push(jt)
      }
      _removeOwnerBacklink(tt) {
        const jt = tt.indexOf(this); - 1 !== jt && (tt[jt] = tt[tt.length - 1], tt.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(tt, jt, bt) {
        this._checkNewFrame();
        let qt = this._uniformLocations[tt];
        if (void 0 === qt) {
          if (this._buffer) return void dt.d.Error("Cannot add an uniform after UBO has been created. uniformName=" + tt);
          this.addUniform(tt, bt), qt = this._uniformLocations[tt]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let tt = 0; tt < bt; tt++) this._bufferData[qt + tt] = jt[tt];
          this._dataGeneration++
        } else {
          let tt = !1;
          for (let dt = 0; dt < bt; dt++)(16 === bt && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[qt + dt] !== Math.fround(jt[dt])) && (tt = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[qt + dt] = jt[dt]);
          this._needSync = this._needSync || tt, tt && this._dataGeneration++
        }
      }
      updateUniformArray(tt, jt, bt) {
        this._checkNewFrame();
        const Kt = this._uniformLocations[tt];
        if (void 0 === Kt) return void dt.d.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const Wt = this._uniformArraySizes[tt];
        if (this._dynamic) {
          for (let tt = 0; tt < bt; tt++) this._bufferData[Kt + tt] = jt[tt];
          this._dataGeneration++
        } else {
          let tt = !1,
            dt = 0,
            Dt = 0;
          for (let Qt = 0; Qt < bt; Qt++)
            if (this._bufferData[Kt + 4 * Dt + dt] !== qt.e.FloatRound(jt[Qt]) && (tt = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Kt + 4 * Dt + dt] = jt[Qt]), dt++, dt === Wt.strideSize) {
              for (; dt < 4; dt++) this._bufferData[Kt + 4 * Dt + dt] = 0;
              dt = 0, Dt++
            } this._needSync = this._needSync || tt, tt && this._dataGeneration++
        }
      }
      _cacheMatrix(tt, jt) {
        this._checkNewFrame();
        const bt = this._valueCache[tt],
          dt = jt.updateFlag;
        return (void 0 === bt || bt !== dt) && (this._valueCache[tt] = dt, !0)
      }
      _updateMatrix3x3ForUniform(tt, jt) {
        for (let bt = 0; bt < 3; bt++) Kt._TempBuffer[4 * bt] = jt[3 * bt], Kt._TempBuffer[4 * bt + 1] = jt[3 * bt + 1], Kt._TempBuffer[4 * bt + 2] = jt[3 * bt + 2], Kt._TempBuffer[4 * bt + 3] = 0;
        this.updateUniform(tt, Kt._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(tt, jt) {
        this._currentEffect.setMatrix3x3(tt, jt)
      }
      _updateMatrix2x2ForEffect(tt, jt) {
        this._currentEffect.setMatrix2x2(tt, jt)
      }
      _updateMatrix2x2ForUniform(tt, jt) {
        for (let bt = 0; bt < 2; bt++) Kt._TempBuffer[4 * bt] = jt[2 * bt], Kt._TempBuffer[4 * bt + 1] = jt[2 * bt + 1], Kt._TempBuffer[4 * bt + 2] = 0, Kt._TempBuffer[4 * bt + 3] = 0;
        this.updateUniform(tt, Kt._TempBuffer, 8)
      }
      _updateFloatForEffect(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(tt + bt, jt)
      }
      _updateFloatForUniform(tt, jt) {
        Kt._TempBuffer[0] = jt, this.updateUniform(tt, Kt._TempBuffer, 1)
      }
      _updateFloat2ForEffect(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(tt + dt, jt, bt)
      }
      _updateFloat2ForUniform(tt, jt, bt) {
        Kt._TempBuffer[0] = jt, Kt._TempBuffer[1] = bt, this.updateUniform(tt, Kt._TempBuffer, 2)
      }
      _updateFloat3ForEffect(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(tt + qt, jt, bt, dt)
      }
      _updateFloat3ForUniform(tt, jt, bt, dt) {
        Kt._TempBuffer[0] = jt, Kt._TempBuffer[1] = bt, Kt._TempBuffer[2] = dt, this.updateUniform(tt, Kt._TempBuffer, 3)
      }
      _updateFloat4ForEffect(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(tt + Kt, jt, bt, dt, qt)
      }
      _updateFloat4ForUniform(tt, jt, bt, dt, qt) {
        Kt._TempBuffer[0] = jt, Kt._TempBuffer[1] = bt, Kt._TempBuffer[2] = dt, Kt._TempBuffer[3] = qt, this.updateUniform(tt, Kt._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[tt]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(tt + bt, jt);
            break;
          case 3:
            this._currentEffect.setFloatArray3(tt + bt, jt);
            break;
          case 4:
            this._currentEffect.setFloatArray4(tt + bt, jt);
            break;
          default:
            this._currentEffect.setFloatArray(tt + bt, jt)
        }
      }
      _updateFloatArrayForUniform(tt, jt) {
        this.updateUniformArray(tt, jt, jt.length)
      }
      _updateArrayForEffect(tt, jt) {
        this._currentEffect.setArray(tt, jt)
      }
      _updateArrayForUniform(tt, jt) {
        this.updateUniformArray(tt, jt, jt.length)
      }
      _updateIntArrayForEffect(tt, jt) {
        this._currentEffect.setIntArray(tt, jt)
      }
      _updateIntArrayForUniform(tt, jt) {
        Kt._TempBufferInt32View.set(jt), this.updateUniformArray(tt, Kt._TempBuffer, jt.length)
      }
      _updateUIntArrayForEffect(tt, jt) {
        this._currentEffect.setUIntArray(tt, jt)
      }
      _updateUIntArrayForUniform(tt, jt) {
        Kt._TempBufferUInt32View.set(jt), this.updateUniformArray(tt, Kt._TempBuffer, jt.length)
      }
      _updateMatrixForEffect(tt, jt) {
        this._currentEffect.setMatrix(tt, jt)
      }
      _updateMatrixForUniform(tt, jt) {
        this._cacheMatrix(tt, jt) && this.updateUniform(tt, jt.RKt(), 16)
      }
      _updateMatricesForEffect(tt, jt) {
        this._currentEffect.setMatrices(tt, jt)
      }
      _updateMatricesForUniform(tt, jt) {
        this.updateUniform(tt, jt, jt.length)
      }
      _updateVector3ForEffect(tt, jt) {
        this._currentEffect.setVector3(tt, jt)
      }
      _updateVector3ForUniform(tt, jt) {
        Kt._TempBuffer[0] = jt.x, Kt._TempBuffer[1] = jt.y, Kt._TempBuffer[2] = jt.z, this.updateUniform(tt, Kt._TempBuffer, 3)
      }
      _updateVector4ForEffect(tt, jt) {
        this._currentEffect.setVector4(tt, jt)
      }
      _updateVector4ForUniform(tt, jt) {
        Kt._TempBuffer[0] = jt.x, Kt._TempBuffer[1] = jt.y, Kt._TempBuffer[2] = jt.z, Kt._TempBuffer[3] = jt.w, this.updateUniform(tt, Kt._TempBuffer, 4)
      }
      _updateColor3ForEffect(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(tt + bt, jt)
      }
      _updateColor3ForUniform(tt, jt) {
        Kt._TempBuffer[0] = jt.r, Kt._TempBuffer[1] = jt.g, Kt._TempBuffer[2] = jt.b, this.updateUniform(tt, Kt._TempBuffer, 3)
      }
      _updateColor4ForEffect(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(tt + dt, jt, bt)
      }
      _updateDirectColor4ForEffect(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(tt + bt, jt)
      }
      _updateColor4ForUniform(tt, jt, bt) {
        Kt._TempBuffer[0] = jt.r, Kt._TempBuffer[1] = jt.g, Kt._TempBuffer[2] = jt.b, Kt._TempBuffer[3] = bt, this.updateUniform(tt, Kt._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(tt, jt) {
        Kt._TempBuffer[0] = jt.r, Kt._TempBuffer[1] = jt.g, Kt._TempBuffer[2] = jt.b, Kt._TempBuffer[3] = jt.a, this.updateUniform(tt, Kt._TempBuffer, 4)
      }
      _updateIntForEffect(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(tt + bt, jt)
      }
      _updateIntForUniform(tt, jt) {
        Kt._TempBufferInt32View[0] = jt, this.updateUniform(tt, Kt._TempBuffer, 1)
      }
      _updateInt2ForEffect(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(tt + dt, jt, bt)
      }
      _updateInt2ForUniform(tt, jt, bt) {
        Kt._TempBufferInt32View[0] = jt, Kt._TempBufferInt32View[1] = bt, this.updateUniform(tt, Kt._TempBuffer, 2)
      }
      _updateInt3ForEffect(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(tt + qt, jt, bt, dt)
      }
      _updateInt3ForUniform(tt, jt, bt, dt) {
        Kt._TempBufferInt32View[0] = jt, Kt._TempBufferInt32View[1] = bt, Kt._TempBufferInt32View[2] = dt, this.updateUniform(tt, Kt._TempBuffer, 3)
      }
      _updateInt4ForEffect(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(tt + Kt, jt, bt, dt, qt)
      }
      _updateInt4ForUniform(tt, jt, bt, dt, qt) {
        Kt._TempBufferInt32View[0] = jt, Kt._TempBufferInt32View[1] = bt, Kt._TempBufferInt32View[2] = dt, Kt._TempBufferInt32View[3] = qt, this.updateUniform(tt, Kt._TempBuffer, 4)
      }
      _updateUIntForEffect(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(tt + bt, jt)
      }
      _updateUIntForUniform(tt, jt) {
        Kt._TempBufferUInt32View[0] = jt, this.updateUniform(tt, Kt._TempBuffer, 1)
      }
      _updateUInt2ForEffect(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(tt + dt, jt, bt)
      }
      _updateUInt2ForUniform(tt, jt, bt) {
        Kt._TempBufferUInt32View[0] = jt, Kt._TempBufferUInt32View[1] = bt, this.updateUniform(tt, Kt._TempBuffer, 2)
      }
      _updateUInt3ForEffect(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(tt + qt, jt, bt, dt)
      }
      _updateUInt3ForUniform(tt, jt, bt, dt) {
        Kt._TempBufferUInt32View[0] = jt, Kt._TempBufferUInt32View[1] = bt, Kt._TempBufferUInt32View[2] = dt, this.updateUniform(tt, Kt._TempBuffer, 3)
      }
      _updateUInt4ForEffect(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(tt + Kt, jt, bt, dt, qt)
      }
      _updateUInt4ForUniform(tt, jt, bt, dt, qt) {
        Kt._TempBufferUInt32View[0] = jt, Kt._TempBufferUInt32View[1] = bt, Kt._TempBufferUInt32View[2] = dt, Kt._TempBufferUInt32View[3] = qt, this.updateUniform(tt, Kt._TempBuffer, 4)
      }
      setTexture(tt, jt) {
        this._currentEffect.setTexture(tt, jt)
      }
      setTextureArray(tt, jt) {
        this._currentEffect.setTextureArray(tt, jt)
      }
      bindTexture(tt, jt) {
        this._currentEffect._bindTexture(tt, jt)
      }
      updateUniformDirectly(tt, jt) {
        this.updateUniform(tt, jt, jt.length), this.update()
      }
      bindToEffect(tt, jt) {
        this._currentEffect = tt, this._currentEffectName = jt
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(tt) {
        if (!this._buffers) return this._buffer === tt;
        for (let jt = 0; jt < this._buffers.length; ++jt) {
          if (this._buffers[jt][0] === tt) return this._bufferIndex = jt, this._buffer = tt, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[jt][1] && (this._bufferData.set(this._buffers[jt][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(tt) {
        return void 0 !== this._uniformLocations[tt]
      }
      dispose() {
        if (this._noUBO) return;
        const tt = this._engine._uniformBuffers,
          jt = tt.indexOf(this);
        if (-1 !== jt && (tt[jt] = tt[tt.length - 1], tt.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let tt = 0; tt < this._buffers.length; ++tt) {
            const jt = this._buffers[tt][0];
            this._engine._releaseBuffer(jt)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    Kt._MAX_UNIFORM_SIZE = 256, Kt._TempBuffer = new Float32Array(Kt._MAX_UNIFORM_SIZE), Kt._TempBufferInt32View = new Int32Array(Kt._TempBuffer.buffer), Kt._TempBufferUInt32View = new Uint32Array(Kt._TempBuffer.buffer)
  },
  41745: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(41750);
    class qt extends dt.e {
      constructor(tt) {
        super(), this._buffer = tt
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  41812: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Qt,
      d: () => Ct
    });
    const dt = "__bjs_serializable__",
      qt = new WeakMap;

    function Kt(tt, jt) {
      return Object.prototype.hasOwnProperty.call(tt, jt)
    }
    const Wt = function() {
      let tt = Symbol.metadata;
      return tt || (tt = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: tt
      })), tt
    }();

    function Dt(tt) {
      return "function" === typeof tt ? tt : tt?.constructor
    }

    function Qt(tt) {
      if (!tt) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(Wt)}) polyfill must run before decorated classes are evaluated.`);
      return Kt(tt, dt) || (tt[dt] = {}), tt[dt]
    }

    function Ct(tt) {
      const jt = Dt(tt),
        bt = jt ? jt[Wt] : void 0;
      if (!bt) return {};
      const Qt = qt.get(bt);
      if (Qt) return Qt;
      const Ct = {},
        Jt = [];
      let Vt = bt;
      for (; Vt;) Jt.push(Vt), Vt = Object.getPrototypeOf(Vt);
      for (const qt of Jt)
        if (Kt(qt, dt)) {
          const tt = qt[dt];
          for (const jt in tt) Ct[jt] = tt[jt]
        } return qt.set(bt, Ct), Ct
    }
  },
  41805: (tt, jt, bt) => {
    bt.d(jt, {
      D: () => Dt,
      G: () => Jt,
      I: () => Vt,
      J: () => Wt,
      c: () => Rt,
      f: () => Kt,
      j: () => it,
      l: () => It,
      n: () => Qt,
      p: () => Tt,
      q: () => Ct,
      s: () => ot,
      v: () => pt,
      z: () => nt
    });
    var dt = bt(41812);

    function qt(tt, jt) {
      return (bt, qt) => {
        if (!qt.metadata) return;
        const Kt = String(qt.name),
          Wt = (0, dt.c)(qt.metadata);
        Wt[Kt] || (Wt[Kt] = {
          type: tt,
          sourceName: jt
        })
      }
    }

    function Kt(tt) {
      return function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (bt, dt) => {
          const qt = jt || "_" + String(dt.name);
          return {
            init(tt) {
              return void 0 === tt && qt in this || (this[qt] = tt), tt
            },
            get() {
              return this[qt]
            },
            set(jt) {
              "function" === typeof this[qt]?.equals && this[qt].equals(jt) || this[qt] !== jt && (this[qt] = jt, this[tt]())
            }
          }
        }
      }(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Wt(tt) {
      return qt(0, tt)
    }

    function Dt(tt) {
      return qt(1, tt)
    }

    function Qt(tt) {
      return qt(2, tt)
    }

    function Ct(tt) {
      return qt(3, tt)
    }

    function Jt(tt) {
      return qt(4, tt)
    }

    function Vt(tt) {
      return qt(5, tt)
    }

    function pt(tt) {
      return qt(6, tt)
    }

    function It(tt) {
      return qt(7, tt)
    }

    function Tt(tt) {
      return qt(8, tt)
    }

    function nt(tt) {
      return qt(10, tt)
    }

    function ot(tt) {
      return qt(12, tt)
    }

    function rt(tt, jt, bt) {
      const dt = String(jt.name);
      let qt = null;
      const Kt = function() {
        if (null === qt) {
          qt = tt, "undefined" !== typeof _native && _native[dt] && (qt = bt(_native[dt], tt));
          const Wt = this && (jt.static ? this : Object.getPrototypeOf(this));
          Wt?.[dt] === Kt && (Wt[dt] = qt)
        }
        for (var Wt = arguments.length, Dt = new Array(Wt), Qt = 0; Qt < Wt; Qt++) Dt[Qt] = arguments[Qt];
        return qt.apply(this, Dt)
      };
      return Kt
    }

    function it(tt, jt) {
      return rt(tt, jt, (tt => tt))
    }

    function Rt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (bt, dt) => {
        const qt = jt || "_" + String(dt.name);
        return {
          get() {
            return this[qt]?.value
          },
          set(jt) {
            "function" === typeof this[qt]?.value?.equals && this[qt].value.equals(jt) || this[qt].value !== jt && (this[qt].value = jt, this[tt]())
          }
        }
      }
    }
    it.filter = function(tt) {
      return (jt, bt) => rt(jt, bt, ((jt, bt) => function() {
        for (var dt = arguments.length, qt = new Array(dt), Kt = 0; Kt < dt; Kt++) qt[Kt] = arguments[Kt];
        return tt(...qt) ? jt(...qt) : bt.apply(this, qt)
      }))
    }
  },
  41818: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Ct
    });
    var dt = bt(41707),
      qt = bt(41820),
      Kt = bt(38663),
      Wt = bt(38548),
      Dt = bt(41812);
    const Qt = function(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Kt = tt();
      qt.d && qt.d.HasTags(jt) && qt.d.AddTagsTo(Kt, qt.d.GetTags(jt, !0));
      const Wt = (0, Dt.d)(Kt),
        Qt = {};
      for (const qt in Wt) {
        const tt = Wt[qt],
          Dt = jt[qt],
          Jt = tt.type;
        if (void 0 !== Dt && null !== Dt && ("uniqueId" !== qt || Ct.AllowLoadingUniqueId)) switch (Jt) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof Dt.slice ? Kt[qt] = Dt.slice() : Kt[qt] = Dt;
            break;
          case 1:
            dt.cloneTexturesOnlyOnce && Qt[Dt.uniqueId] ? Kt[qt] = Qt[Dt.uniqueId] : (Kt[qt] = bt || Dt.isRenderTarget ? Dt : Dt.clone(), Qt[Dt.uniqueId] = Kt[qt]);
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
            Kt[qt] = bt ? Dt : Dt.clone()
        }
      }
      return Kt
    };
    class Ct {
      static AppendSerializedAnimations(tt, jt) {
        if (tt.animations) {
          jt.animations = [];
          for (let bt = 0; bt < tt.animations.length; bt++) {
            const dt = tt.animations[bt];
            jt.animations.push(dt.serialize())
          }
        }
      }
      static Serialize(tt, jt) {
        jt || (jt = {}), qt.d && (jt.tags = qt.d.GetTags(tt));
        const bt = (0, Dt.d)(tt);
        for (const dt in bt) {
          const qt = bt[dt],
            Kt = qt.sourceName || dt,
            Wt = qt.type,
            Dt = tt[dt];
          if (void 0 !== Dt && null !== Dt && ("uniqueId" !== dt || Ct.AllowLoadingUniqueId)) switch (Wt) {
            case 0:
              Array.isArray(Dt) ? jt[Kt] = Dt.slice() : jt[Kt] = Dt;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              jt[Kt] = Dt.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              jt[Kt] = Dt.RKt();
              break;
            case 6:
            case 11:
              jt[Kt] = Dt.id
          }
        }
        return jt
      }
      static ParseProperties(tt, jt, bt, dt) {
        dt || (dt = "");
        const qt = (0, Dt.d)(jt);
        for (const Dt in qt) {
          const Qt = qt[Dt],
            Jt = tt[Qt.sourceName || Dt],
            Vt = Qt.type;
          if (void 0 !== Jt && null !== Jt && ("uniqueId" !== Dt || Ct.AllowLoadingUniqueId)) {
            const tt = jt;
            switch (Vt) {
              case 0:
                tt[Dt] = Jt;
                break;
              case 1:
                bt && (tt[Dt] = Ct._TextureParser(Jt, bt, dt));
                break;
              case 2:
                tt[Dt] = Kt.b.FromArray(Jt);
                break;
              case 3:
                tt[Dt] = Ct._FresnelParametersParser(Jt);
                break;
              case 4:
                tt[Dt] = Wt.n.FromArray(Jt);
                break;
              case 5:
                tt[Dt] = Wt.o.FromArray(Jt);
                break;
              case 6:
                bt && (tt[Dt] = bt.getLastMeshById(Jt));
                break;
              case 7:
                tt[Dt] = Ct._ColorCurvesParser(Jt);
                break;
              case 8:
                tt[Dt] = Kt.d.FromArray(Jt);
                break;
              case 9:
                tt[Dt] = Ct._ImageProcessingConfigurationParser(Jt);
                break;
              case 10:
                tt[Dt] = Wt.e.FromArray(Jt);
                break;
              case 11:
                bt && (tt[Dt] = bt.getCameraById(Jt));
                break;
              case 12:
                tt[Dt] = Wt.c.FromArray(Jt);
                break;
              case 13:
                tt[Dt] = Wt.s.FromArray(Jt)
            }
          }
        }
      }
      static Parse(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Kt = tt();
        return qt.d && qt.d.AddTagsTo(Kt, jt.tags), Ct.ParseProperties(jt, Kt, bt, dt), Kt
      }
      static Clone(tt, jt) {
        return Qt(tt, jt, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(tt, jt) {
        return Qt(tt, jt, !0)
      }
    }
    Ct.AllowLoadingUniqueId = !1, Ct._ImageProcessingConfigurationParser = tt => {
      throw (0, dt.m)("ImageProcessingConfiguration")
    }, Ct._FresnelParametersParser = tt => {
      throw (0, dt.m)("FresnelParameters")
    }, Ct._ColorCurvesParser = tt => {
      throw (0, dt.m)("ColorCurves")
    }, Ct._TextureParser = (tt, jt, bt) => {
      throw (0, dt.m)("Texture")
    }
  },
  41768: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt
    });
    var dt = bt(41723);
    class qt {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = qt.Enabled, this._lastSecValueCount++
      }
      addCount(tt, jt) {
        qt.Enabled && (this._current += tt, this._hasCurrentValue = !0, jt && this._fetchResult())
      }
      beginMonitoring() {
        qt.Enabled && (this._startMonitoringTime = dt.d.Now)
      }
      endMonitoring() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!qt.Enabled) return;
        tt && this.fetchNewFrame();
        const jt = dt.d.Now;
        this._current = jt - this._startMonitoringTime, this._hasCurrentValue = !0, tt && this._fetchResult()
      }
      rJ() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const tt = dt.d.Now;
        tt - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = tt, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    qt.Enabled = !0
  },
  41921: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      g: () => dt
    });
    class dt {
      constructor(tt) {
        this.length = 0, this.data = new Array(tt), this._id = dt._GlobalId++
      }
      push(tt) {
        this.data[this.length++] = tt, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(tt) {
        for (let jt = 0; jt < this.length; jt++) tt(this.data[jt])
      }
      sort(tt) {
        this.data.sort(tt)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(tt) {
        if (0 !== tt.length) {
          this.length + tt.length > this.data.length && (this.data.length = 2 * (this.length + tt.length));
          for (let jt = 0; jt < tt.length; jt++) this.data[this.length++] = (tt.data || tt)[jt]
        }
      }
      indexOf(tt) {
        const jt = this.data.indexOf(tt);
        return jt >= this.length ? -1 : jt
      }
      contains(tt) {
        return -1 !== this.indexOf(tt)
      }
    }
    dt._GlobalId = 0;
    class qt extends dt {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(tt) {
        super.push(tt), tt.__smartArrayFlags || (tt.__smartArrayFlags = {}), tt.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(tt) {
        return (!tt.__smartArrayFlags || tt.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(tt), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(tt) {
        if (0 !== tt.length) {
          this.length + tt.length > this.data.length && (this.data.length = 2 * (this.length + tt.length));
          for (let jt = 0; jt < tt.length; jt++) {
            const bt = (tt.data || tt)[jt];
            this.pushNoDuplicate(bt)
          }
        }
      }
    }
  },
  41820: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    class dt {
      static Eval(tt, jt) {
        return "true" === (tt = tt.match(/\([^()]*\)/g) ? tt.replace(/\([^()]*\)/g, (tt => (tt = tt.slice(1, tt.length - 1), dt._HandleParenthesisContent(tt, jt)))) : dt._HandleParenthesisContent(tt, jt)) || "false" !== tt && dt.Eval(tt, jt)
      }
      static _HandleParenthesisContent(tt, jt) {
        let bt;
        jt = jt || (tt => "true" === tt);
        const qt = tt.split("||");
        for (const Kt in qt)
          if (Object.prototype.hasOwnProperty.call(qt, Kt)) {
            let tt = dt._SimplifyNegation(qt[Kt].trim());
            const Wt = tt.split("&&");
            if (Wt.length > 1)
              for (let qt = 0; qt < Wt.length; ++qt) {
                const Kt = dt._SimplifyNegation(Wt[qt].trim());
                if (bt = "true" !== Kt && "false" !== Kt ? "!" === Kt[0] ? !jt(Kt.substring(1)) : jt(Kt) : "true" === Kt, !bt) {
                  tt = "false";
                  break
                }
              }
            if (bt || "true" === tt) {
              bt = !0;
              break
            }
            bt = "true" !== tt && "false" !== tt ? "!" === tt[0] ? !jt(tt.substring(1)) : jt(tt) : "true" === tt
          } return bt ? "true" : "false"
      }
      static _SimplifyNegation(tt) {
        return "!true" === (tt = (tt = tt.replace(/^[\s!]+/, (tt => (tt = tt.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? tt = "false" : "!false" === tt && (tt = "true"), tt
      }
    }
    class qt {
      static EnableFor(tt) {
        tt._tags = tt._tags || {}, tt.hasTags = () => qt.HasTags(tt), tt.addTags = jt => qt.AddTagsTo(tt, jt), tt.removeTags = jt => qt.RemoveTagsFrom(tt, jt), tt.matchesTagsQuery = jt => qt.MatchesQuery(tt, jt)
      }
      static DisableFor(tt) {
        delete tt._tags, delete tt.hasTags, delete tt.addTags, delete tt.removeTags, delete tt.matchesTagsQuery
      }
      static HasTags(tt) {
        if (!tt._tags) return !1;
        const jt = tt._tags;
        for (const bt in jt)
          if (Object.prototype.hasOwnProperty.call(jt, bt)) return !0;
        return !1
      }
      static GetTags(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!tt._tags) return null;
        if (jt) {
          const jt = [];
          for (const bt in tt._tags) Object.prototype.hasOwnProperty.call(tt._tags, bt) && !0 === tt._tags[bt] && jt.push(bt);
          return jt.join(" ")
        }
        return tt._tags
      }
      static AddTagsTo(tt, jt) {
        if (!jt) return;
        if ("string" !== typeof jt) return;
        const bt = jt.split(" ");
        for (const dt of bt) qt._AddTagTo(tt, dt)
      }
      static _AddTagTo(tt, jt) {
        "" !== (jt = jt.trim()) && "true" !== jt && "false" !== jt && (jt.match(/[\s]/) || jt.match(/^([!]|([|]|[&]){2})/) || (qt.EnableFor(tt), tt._tags[jt] = !0))
      }
      static RemoveTagsFrom(tt, jt) {
        if (!qt.HasTags(tt)) return;
        const bt = jt.split(" ");
        for (const dt in bt) qt._RemoveTagFrom(tt, bt[dt])
      }
      static _RemoveTagFrom(tt, jt) {
        delete tt._tags[jt]
      }
      static MatchesQuery(tt, jt) {
        return void 0 === jt || ("" === jt ? qt.HasTags(tt) : dt.Eval(jt, (jt => qt.HasTags(tt) && tt._tags[jt])))
      }
    }
  },
  41957: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(41955),
      qt = bt(38578);
    class Kt {
      constructor(tt) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new qt.d, this._scene = tt
      }
      _prepareBuffers() {
        if (this._vertexBuffers[dt.m.PositionKind]) return;
        const tt = [];
        tt.push(1, 1), tt.push(-1, 1), tt.push(-1, -1), tt.push(1, -1), this._vertexBuffers[dt.m.PositionKind] = new dt.m(this._scene.HI(), tt, dt.m.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const tt = [];
        tt.push(0), tt.push(1), tt.push(2), tt.push(0), tt.push(2), tt.push(3), this._indexBuffer = this._scene.HI().createIndexBuffer(tt)
      }
      _getActivePostProcesses(tt) {
        const jt = this._activePostProcesses;
        jt.length = 0;
        for (let bt = 0; bt < tt.length; bt++) {
          const dt = tt[bt];
          dt && jt.push(dt)
        }
        return jt
      }
      _rebuild() {
        const tt = this._vertexBuffers[dt.m.PositionKind];
        tt && (tt._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bt = this._scene.activeCamera;
        return !!bt && (jt = jt || this._getActivePostProcesses(bt._postProcesses), !(!jt || 0 === jt.length || !this._scene.postProcessesEnabled) && (jt[0].activate(bt, tt, null !== jt && void 0 !== jt), !0))
      }
      directRender(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : tt.length;
        const Dt = this._scene.HI();
        for (let Qt = 0; Qt < Wt; Qt++) {
          Qt < tt.length - 1 ? tt[Qt + 1].activate(this._scene.activeCamera || this._scene, jt?.texture) : (jt ? Dt.bindFramebuffer(jt, dt, void 0, void 0, bt, qt) : Kt || Dt.restoreDefaultFramebuffer(), Dt._debugInsertMarker?.(`post process ${tt[Qt].name} output`));
          const Wt = tt[Qt],
            Ct = Wt.apply();
          Ct && (Wt.onBeforeRenderObservable.notifyObservers(Ct), this._prepareBuffers(), Dt.bindBuffers(this._vertexBuffers, this._indexBuffer, Ct), Dt.drawElementsType(0, 0, 6), Wt.onAfterRenderObservable.notifyObservers(Ct))
        }
        Dt.setDepthBuffer(!0), Dt.setDepthWrite(!0)
      }
      _finalizeFrame(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Kt = this._scene.activeCamera;
        if (!Kt) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (dt = dt || this._getActivePostProcesses(Kt._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const Wt = this._scene.HI();
        for (let Dt = 0, Qt = dt.length; Dt < Qt; Dt++) {
          const Ct = dt[Dt];
          if (Dt < Qt - 1 ? Ct._outputTexture = dt[Dt + 1].activate(Kt, jt?.texture) : (jt ? (Wt.bindFramebuffer(jt, bt, void 0, void 0, qt), Ct._outputTexture = jt) : (Wt.restoreDefaultFramebuffer(), Ct._outputTexture = null), Wt._debugInsertMarker?.(`post process ${dt[Dt].name} output`)), tt) break;
          const Jt = Ct.apply();
          Jt && (Ct.onBeforeRenderObservable.notifyObservers(Jt), this._prepareBuffers(), Wt.bindBuffers(this._vertexBuffers, this._indexBuffer, Jt), Wt.drawElementsType(0, 0, 6), Ct.onAfterRenderObservable.notifyObservers(Jt))
        }
        Wt.setDepthBuffer(!0), Wt.setDepthWrite(!0), Wt.setAlphaMode(0)
      }
      dispose() {
        const tt = this._vertexBuffers[dt.m.PositionKind];
        tt && (tt.dispose(), this._vertexBuffers[dt.m.PositionKind] = null), this._indexBuffer && (this._scene.HI()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  41978: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Ct
    });
    var dt = bt(41921),
      qt = bt(38548);
    const Kt = [],
      Wt = [];
    let Dt = !1;

    function Qt(tt, jt) {
      for (; tt.length < jt;) tt.push(void 0)
    }
    class Ct {
      set opaqueSortCompareFn(tt) {
        this._opaqueSortCompareFn = tt || Ct.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(tt) {
        this._alphaTestSortCompareFn = tt || Ct.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(tt) {
        this._transparentSortCompareFn = tt || Ct.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = tt, this._opaqueSubMeshes = new dt.g(256), this._transparentSubMeshes = new dt.g(256), this._alphaTestSubMeshes = new dt.g(256), this._depthOnlySubMeshes = new dt.g(256), this._particleSystems = new dt.g(256), this._spriteManagers = new dt.g(256), this._empty = !0, this._edgesRenderers = new dt.d(16), this.disableDepthPrePass = !1, this._scene = jt, this.opaqueSortCompareFn = bt, this.alphaTestSortCompareFn = qt, this.transparentSortCompareFn = Kt
      }
      render(tt, jt, bt, dt) {
        let qt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Kt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Wt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Dt = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Qt = arguments.length > 8 ? arguments[8] : void 0;
        if (tt) return void tt(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const Ct = this._scene.HI();
        qt && 0 !== this._depthOnlySubMeshes.length && (Ct.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), Ct.setColorWrite(!0)), Kt && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), Wt && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const Jt = Ct.getStencilBuffer();
        if (Ct.setStencilBuffer(!1), jt && this._renderSprites(), bt && this._renderParticles(dt), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), Dt && (Qt || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (Ct.setStencilBuffer(Jt), Qt) Qt(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const tt = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            tt.length && this._renderTransparent(tt)
          } else this._renderTransparent(this._transparentSubMeshes);
          Ct.setAlphaMode(0)
        }
        if (Ct.setStencilBuffer(!1), Kt && this._edgesRenderers.length) {
          for (let tt = 0; tt < this._edgesRenderers.length; tt++) this._edgesRenderers.data[tt].render();
          Ct.setAlphaMode(0)
        }
        Ct.setStencilBuffer(Jt)
      }
      _renderOpaqueSorted(tt) {
        Ct._RenderSorted(tt, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(tt) {
        Ct._RenderSorted(tt, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(tt) {
        Ct._RenderSorted(tt, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(tt, jt, bt, dt, Kt) {
        let Jt, Vt = 0;
        const pt = bt ? bt.globalPosition : Ct._ZeroVector;
        if (dt && jt !== Ct.PainterSortCompare)
          for (; Vt < tt.length; Vt++) Jt = tt.data[Vt], Jt._alphaIndex = Jt.getMesh().alphaIndex, Jt._distanceToCamera = qt.o.Distance(Jt.aE().PKt.centerWorld, pt);
        const It = tt.length;
        let Tt = tt.data;
        const nt = It !== Tt.length && !Dt;
        if (nt) {
          for (Dt = !0, Qt(Wt, It), Vt = 0; Vt < It; Vt++) Wt[Vt] = Tt[Vt];
          Tt = Wt
        } else It !== Tt.length && (Tt = Tt.slice(0, It));
        try {
          jt && Ct._StableSort(Tt, It, jt), Ct._DrawSorted(Tt, It, dt, Kt)
        } finally {
          nt && (Wt.fill(void 0, 0, It), Dt = !1)
        }
      }
      static _DrawSorted(tt, jt, bt, dt) {
        let qt;
        const Kt = tt[0].getMesh().Hx();
        for (let Wt = 0; Wt < jt; Wt++) {
          if (qt = tt[Wt], Kt._activeMeshesFrozenButKeepClipping && !qt.isInFrustum(Kt._frustumPlanes)) continue;
          let jt = !1;
          if (bt) {
            const tt = qt.UI();
            if (tt && tt.needDepthPrePass && !dt) {
              jt = !0;
              const bt = tt.Hx().HI();
              bt.setColorWrite(!1), bt.setAlphaMode(0), qt.render(!1), bt.setColorWrite(!0)
            }
          }
          const Dt = qt._renderingMesh;
          !jt && Dt._renderRunFollower(qt, bt) || qt.render(bt)
        }
      }
      static _StableSort(tt, jt, bt) {
        for (let dt = 0; dt < jt; dt += 16) {
          const qt = Math.min(dt + 16, jt);
          for (let jt = dt + 1; jt < qt; jt++) {
            const qt = tt[jt];
            let Kt = dt,
              Wt = jt;
            for (; Kt < Wt;) {
              const jt = Kt + Wt >>> 1;
              bt(qt, tt[jt]) < 0 ? Wt = jt : Kt = jt + 1
            }
            for (let bt = jt; bt > Kt; bt--) tt[bt] = tt[bt - 1];
            tt[Kt] = qt
          }
        }
        if (!(jt <= 16)) {
          Qt(Kt, jt);
          try {
            let dt = tt,
              qt = Kt;
            for (let tt = 16; tt < jt; tt *= 2) {
              for (let Wt = 0; Wt < jt; Wt += 2 * tt) {
                const Kt = Math.min(Wt + tt, jt),
                  Dt = Math.min(Wt + 2 * tt, jt);
                let Qt = Wt,
                  Ct = Kt,
                  Jt = Wt;
                if (Kt < Dt && bt(dt[Kt], dt[Kt - 1]) < 0)
                  for (; Qt < Kt && Ct < Dt;) qt[Jt++] = bt(dt[Ct], dt[Qt]) < 0 ? dt[Ct++] : dt[Qt++];
                for (; Qt < Kt;) qt[Jt++] = dt[Qt++];
                for (; Ct < Dt;) qt[Jt++] = dt[Ct++]
              }
              const Kt = qt;
              qt = dt, dt = Kt
            }
            if (dt !== tt)
              for (let bt = 0; bt < jt; bt++) tt[bt] = dt[bt]
          } finally {
            Kt.fill(void 0, 0, jt)
          }
        }
      }
      static defaultTransparentSortCompare(tt, jt) {
        return tt._alphaIndex > jt._alphaIndex ? 1 : tt._alphaIndex < jt._alphaIndex ? -1 : Ct.backToFrontSortCompare(tt, jt)
      }
      static backToFrontSortCompare(tt, jt) {
        return tt._distanceToCamera < jt._distanceToCamera ? 1 : tt._distanceToCamera > jt._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(tt, jt) {
        return tt._distanceToCamera < jt._distanceToCamera ? -1 : tt._distanceToCamera > jt._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(tt, jt) {
        const bt = tt.getMesh(),
          dt = jt.getMesh();
        return bt.material && dt.material ? bt.material.uniqueId - dt.material.uniqueId : bt.uniqueId - dt.uniqueId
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
      dispatch(tt, jt, bt) {
        void 0 === jt && (jt = tt.getMesh()), void 0 === bt && (bt = tt.UI()), null !== bt && void 0 !== bt && (bt.needAlphaBlendingForMesh(jt) ? this._transparentSubMeshes.push(tt) : bt.needAlphaTestingForMesh(jt) ? (bt.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(tt), this._alphaTestSubMeshes.push(tt)) : (bt.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(tt), this._opaqueSubMeshes.push(tt)), jt._renderingGroup = this, jt._edgesRenderer && jt.isEnabled() && jt.isVisible && jt._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(jt._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(tt) {
        this._spriteManagers.push(tt), this._empty = !1
      }
      dispatchParticles(tt) {
        this._particleSystems.push(tt), this._empty = !1
      }
      _renderParticles(tt) {
        if (0 === this._particleSystems.length) return;
        const jt = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let bt = 0; bt < this._particleSystems.length; bt++) {
          const dt = this._particleSystems.data[bt];
          if (0 === (jt && jt.layerMask & dt.layerMask)) continue;
          const qt = dt.emitter;
          qt.position && tt && -1 === tt.indexOf(qt) || this._scene._activeParticles.addCount(dt.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const tt = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let jt = 0; jt < this._spriteManagers.length; jt++) {
          const bt = this._spriteManagers.data[jt];
          0 !== (tt && tt.layerMask & bt.layerMask) && bt.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    Ct._ZeroVector = qt.o.Zero()
  },
  41972: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt
    });
    var dt = bt(41978);
    class qt {}
    class Kt {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(tt) {
        this._disableDepthPrePass = tt;
        for (const jt of this._renderingGroups) jt.disableDepthPrePass = tt
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(tt) {
        tt !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = tt, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const tt of this._scene.meshes)
          if (tt.kN)
            for (const jt of tt.kN) jt._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const tt of this._scene.spriteManagers) tt._wasDispatched = !1;
        for (const tt of this._scene.Dv) tt._wasDispatched = !1
      }
      constructor(tt) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new qt, this._maintainStateBetweenFrames = !1, this._scene = tt;
        for (let jt = Kt.MIN_RENDERINGGROUPS; jt < Kt.MAX_RENDERINGGROUPS; jt++) this._autoClearDepthStencil[jt] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(tt) {
        const jt = tt || 0;
        return this._prepareRenderingGroup(jt), this._renderingGroups[jt]
      }
      _clearDepthStencilBuffer() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.HI().clear(null, !1, tt, jt), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(tt, jt, bt, dt) {
        let qt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Wt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Dt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Qt = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Ct = arguments.length > 8 ? arguments[8] : void 0,
          Jt = arguments.length > 9 ? arguments[9] : void 0;
        const Vt = this._renderingGroupInfo;
        Vt.xT = this._scene, Vt.camera = this._scene.activeCamera, Vt.renderingManager = this;
        const pt = Jt ?? this._scene.spriteManagers;
        if (pt && dt)
          for (let Kt = 0; Kt < pt.length; Kt++) {
            const tt = pt[Kt];
            this.dispatchSprites(tt)
          }
        for (let It = Kt.MIN_RENDERINGGROUPS; It < Kt.MAX_RENDERINGGROUPS; It++) {
          this._depthStencilBufferAlreadyCleaned = It === Kt.MIN_RENDERINGGROUPS;
          const Jt = this._renderingGroups[It];
          if (!Jt || Jt._empty) continue;
          const pt = 1 << It;
          if (Vt.renderingGroupId = It, this._scene.onBeforeRenderingGroupObservable.notifyObservers(Vt, pt), Kt.AUTOCLEAR) {
            const tt = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(It) : this._autoClearDepthStencil[It];
            tt && tt.autoClear && this._clearDepthStencilBuffer(tt.depth, tt.stencil)
          }
          for (let tt = 0, jt = this._scene._beforeRenderingGroupDrawStage; tt < jt.length; tt++) {
            jt[tt].action(It)
          }
          Jt.render(tt, dt, bt, jt, qt, Wt, Dt, Qt, Ct);
          for (let tt = 0, jt = this._scene._afterRenderingGroupDrawStage; tt < jt.length; tt++) {
            jt[tt].action(It)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(Vt, pt)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let tt = Kt.MIN_RENDERINGGROUPS; tt < Kt.MAX_RENDERINGGROUPS; tt++) {
            const jt = this._renderingGroups[tt];
            jt && jt.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let tt = Kt.MIN_RENDERINGGROUPS; tt < Kt.MAX_RENDERINGGROUPS; tt++) {
            const jt = this._renderingGroups[tt];
            jt && jt.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let tt = Kt.MIN_RENDERINGGROUPS; tt < Kt.MAX_RENDERINGGROUPS; tt++) {
          const jt = this._renderingGroups[tt];
          jt && jt.dispose()
        }
      }
      _prepareRenderingGroup(tt) {
        void 0 === this._renderingGroups[tt] && (this._renderingGroups[tt] = new dt.b(tt, this._scene, this._customOpaqueSortCompareFn[tt], this._customAlphaTestSortCompareFn[tt], this._customTransparentSortCompareFn[tt]), this._renderingGroups[tt].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(tt) {
        this.maintainStateBetweenFrames && tt._wasDispatched || (tt._wasDispatched = !0, this.getRenderingGroup(tt.renderingGroupId).dispatchSprites(tt))
      }
      dispatchParticles(tt) {
        this.maintainStateBetweenFrames && tt._wasDispatched || (tt._wasDispatched = !0, this.getRenderingGroup(tt.renderingGroupId).dispatchParticles(tt))
      }
      dispatch(tt, jt, bt) {
        void 0 === jt && (jt = tt.getMesh()), this.maintainStateBetweenFrames && tt._wasDispatched || (tt._wasDispatched = !0, this.getRenderingGroup(jt.renderingGroupId).dispatch(tt, jt, bt))
      }
      setRenderingOrder(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[tt] = jt, this._customAlphaTestSortCompareFn[tt] = bt, this._customTransparentSortCompareFn[tt] = dt, this._renderingGroups[tt]) {
          const jt = this._renderingGroups[tt];
          jt.opaqueSortCompareFn = this._customOpaqueSortCompareFn[tt], jt.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[tt], jt.transparentSortCompareFn = this._customTransparentSortCompareFn[tt]
        }
      }
      setRenderingAutoClearDepthStencil(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[tt] = {
          autoClear: jt,
          depth: bt,
          stencil: dt
        }
      }
      getAutoClearDepthStencilSetup(tt) {
        return this._autoClearDepthStencil[tt]
      }
    }
    Kt.MAX_RENDERINGGROUPS = 4, Kt.MIN_RENDERINGGROUPS = 0, Kt.AUTOCLEAR = !0
  },
  41729: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    class dt {
      constructor(tt) {
        this._supportBlendParametersPerTarget = tt, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(tt) {
        this.setAlphaBlend(tt)
      }
      setAlphaBlend(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[jt] !== tt && (tt ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[jt] = tt, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(tt, jt, bt, dt) {
        this._blendConstants[0] === tt && this._blendConstants[1] === jt && this._blendConstants[2] === bt && this._blendConstants[3] === dt || (this._blendConstants[0] = tt, this._blendConstants[1] = jt, this._blendConstants[2] = bt, this._blendConstants[3] = dt, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(tt, jt, bt, dt) {
        const qt = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[qt + 0] === tt && this._blendFunctionParameters[qt + 1] === jt && this._blendFunctionParameters[qt + 2] === bt && this._blendFunctionParameters[qt + 3] === dt || (this._blendFunctionParameters[qt + 0] = tt, this._blendFunctionParameters[qt + 1] = jt, this._blendFunctionParameters[qt + 2] = bt, this._blendFunctionParameters[qt + 3] = dt, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(tt, jt) {
        const bt = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[bt + 0] === tt && this._blendEquationParameters[bt + 1] === jt || (this._blendEquationParameters[bt + 0] = tt, this._blendEquationParameters[bt + 1] = jt, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== jt && (this._numTargets = jt, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== bt && (this._blendDisabledTargetsMask = bt, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (tt.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === jt || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (jt > 1 && 0 !== bt && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & bt) ? tt.enable(tt.BLEND) : tt.disable(tt.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (tt.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (tt.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const dt = tt;
        if (this._isAlphaBlendDirty) {
          for (let qt = 0; qt < jt; qt++) {
            const jt = qt < this._numTargetEnabled ? qt : 0;
            this._alphaBlend[jt] && 0 === (bt & 1 << qt) ? dt.enableIndexed(tt.BLEND, qt) : dt.disableIndexed(tt.BLEND, qt)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let tt = 0; tt < jt; tt++) {
            const jt = tt < this._numTargetEnabled ? 4 * tt : 0;
            dt.blendFuncSeparateIndexed(tt, this._blendFunctionParameters[jt + 0], this._blendFunctionParameters[jt + 1], this._blendFunctionParameters[jt + 2], this._blendFunctionParameters[jt + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let tt = 0; tt < jt; tt++) {
            const jt = tt < this._numTargetEnabled ? 2 * tt : 0;
            dt.blendEquationSeparateIndexed(tt, this._blendEquationParameters[jt + 0], this._blendEquationParameters[jt + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(tt, jt) {
        let bt = 32774;
        switch (tt) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, jt);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, jt);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, jt);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, jt);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, jt);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, jt);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, jt);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, jt);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, jt);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, jt);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, jt);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, jt);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, jt);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, jt);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, jt);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, jt);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, jt), bt = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, jt), bt = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, jt);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, jt)
        }
        this.setAlphaEquationParameters(bt, bt, jt)
      }
    }
  },
  42006: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt
    });
    class dt {}
    dt._IsPickingAvailable = !1
  },
  41904: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => ab,
      f: () => Wb
    });
    var dt = bt(41912),
      qt = bt(41713),
      Kt = bt(41723),
      Wt = bt(38578),
      Dt = bt(41921);
    class Qt {
      constructor() {
        this._count = 0, this._data = {}
      }
      Tm(tt) {
        this.clear(), tt.forEach(((tt, jt) => this.add(tt, jt)))
      }
      get(tt) {
        const jt = this._data[tt];
        if (void 0 !== jt) return jt
      }
      getOrAddWithFactory(tt, jt) {
        let bt = this.get(tt);
        return void 0 !== bt || (bt = jt(tt), bt && this.add(tt, bt)), bt
      }
      getOrAdd(tt, jt) {
        const bt = this.get(tt);
        return void 0 !== bt ? bt : (this.add(tt, jt), jt)
      }
      contains(tt) {
        return void 0 !== this._data[tt]
      }
      add(tt, jt) {
        return void 0 === this._data[tt] && (this._data[tt] = jt, ++this._count, !0)
      }
      set(tt, jt) {
        return void 0 !== this._data[tt] && (this._data[tt] = jt, !0)
      }
      getAndRemove(tt) {
        const jt = this.get(tt);
        return void 0 !== jt ? (delete this._data[tt], --this._count, jt) : null
      }
      remove(tt) {
        return !!this.contains(tt) && (delete this._data[tt], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(tt) {
        for (const jt in this._data) {
          tt(jt, this._data[jt])
        }
      }
      first(tt) {
        for (const jt in this._data) {
          const bt = tt(jt, this._data[jt]);
          if (bt) return bt
        }
        return null
      }
    }
    var Ct = bt(41820),
      Jt = bt(38548),
      Vt = bt(41929),
      pt = bt(41940),
      It = bt(41947);
    class Tt {
      constructor(tt, jt, bt, dt, qt, Kt) {
        this.source = tt, this.pointerX = jt, this.pointerY = bt, this.meshUnderPointer = dt, this.sourceEvent = qt, this.additionalData = Kt
      }
      static CreateNew(tt, jt, bt) {
        const dt = tt.Hx();
        return new Tt(tt, dt.pointerX, dt.pointerY, dt.meshUnderPointer || tt, jt, bt)
      }
      static CreateNewFromSprite(tt, jt, bt, dt) {
        return new Tt(tt, jt.pointerX, jt.pointerY, jt.meshUnderPointer, bt, dt)
      }
      static CreateNewFromScene(tt, jt) {
        return new Tt(null, tt.pointerX, tt.pointerY, tt.meshUnderPointer, jt)
      }
      static CreateNewFromPrimitive(tt, jt, bt, dt) {
        return new Tt(tt, jt.x, jt.y, null, bt, dt)
      }
    }
    var nt = bt(41957),
      ot = bt(41964),
      rt = bt(41972),
      it = bt(41986),
      Rt = bt(41688),
      zt = bt(38570),
      lt = bt(41707),
      Bt = bt(41990);
    class Yt {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const tt in Yt.Triggers)
          if (Object.prototype.hasOwnProperty.call(Yt.Triggers, tt)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const tt in Yt.Triggers)
          if (Object.prototype.hasOwnProperty.call(Yt.Triggers, tt)) {
            const jt = parseInt(tt);
            if (jt >= 1 && jt <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(tt) {
        for (const jt in Yt.Triggers)
          if (Object.prototype.hasOwnProperty.call(Yt.Triggers, jt)) {
            if (parseInt(jt) === tt) return !0
          } return !1
      }
    }
    Yt.Triggers = {};
    var Nt, vt, Ot, St, Mt, Ht, ct, st = bt(41992);
    ! function(tt) {
      tt[tt.Generic = 0] = "Generic", tt[tt.Keyboard = 1] = "Keyboard", tt[tt.Mouse = 2] = "Mouse", tt[tt.Touch = 3] = "Touch", tt[tt.DualShock = 4] = "DualShock", tt[tt.Xbox = 5] = "Xbox", tt[tt.Switch = 6] = "Switch", tt[tt.DualSense = 7] = "DualSense"
    }(Nt || (Nt = {})),
    function(tt) {
      tt[tt.Horizontal = 0] = "Horizontal", tt[tt.Vertical = 1] = "Vertical", tt[tt.LeftClick = 2] = "LeftClick", tt[tt.MiddleClick = 3] = "MiddleClick", tt[tt.RightClick = 4] = "RightClick", tt[tt.BrowserBack = 5] = "BrowserBack", tt[tt.BrowserForward = 6] = "BrowserForward", tt[tt.MouseWheelX = 7] = "MouseWheelX", tt[tt.MouseWheelY = 8] = "MouseWheelY", tt[tt.MouseWheelZ = 9] = "MouseWheelZ", tt[tt.Move = 12] = "Move"
    }(vt || (vt = {})),
    function(tt) {
      tt[tt.Horizontal = 0] = "Horizontal", tt[tt.Vertical = 1] = "Vertical", tt[tt.LeftClick = 2] = "LeftClick", tt[tt.MiddleClick = 3] = "MiddleClick", tt[tt.RightClick = 4] = "RightClick", tt[tt.BrowserBack = 5] = "BrowserBack", tt[tt.BrowserForward = 6] = "BrowserForward", tt[tt.MouseWheelX = 7] = "MouseWheelX", tt[tt.MouseWheelY = 8] = "MouseWheelY", tt[tt.MouseWheelZ = 9] = "MouseWheelZ", tt[tt.DeltaHorizontal = 10] = "DeltaHorizontal", tt[tt.DeltaVertical = 11] = "DeltaVertical"
    }(Ot || (Ot = {})),
    function(tt) {
      tt[tt.Cross = 0] = "Cross", tt[tt.Circle = 1] = "Circle", tt[tt.Square = 2] = "Square", tt[tt.Triangle = 3] = "Triangle", tt[tt.L1 = 4] = "L1", tt[tt.R1 = 5] = "R1", tt[tt.L2 = 6] = "L2", tt[tt.R2 = 7] = "R2", tt[tt.Share = 8] = "Share", tt[tt.Options = 9] = "Options", tt[tt.L3 = 10] = "L3", tt[tt.R3 = 11] = "R3", tt[tt.DPadUp = 12] = "DPadUp", tt[tt.DPadDown = 13] = "DPadDown", tt[tt.DPadLeft = 14] = "DPadLeft", tt[tt.DPadRight = 15] = "DPadRight", tt[tt.Home = 16] = "Home", tt[tt.TouchPad = 17] = "TouchPad", tt[tt.LStickXAxis = 18] = "LStickXAxis", tt[tt.LStickYAxis = 19] = "LStickYAxis", tt[tt.RStickXAxis = 20] = "RStickXAxis", tt[tt.RStickYAxis = 21] = "RStickYAxis"
    }(St || (St = {})),
    function(tt) {
      tt[tt.Cross = 0] = "Cross", tt[tt.Circle = 1] = "Circle", tt[tt.Square = 2] = "Square", tt[tt.Triangle = 3] = "Triangle", tt[tt.L1 = 4] = "L1", tt[tt.R1 = 5] = "R1", tt[tt.L2 = 6] = "L2", tt[tt.R2 = 7] = "R2", tt[tt.Create = 8] = "Create", tt[tt.Options = 9] = "Options", tt[tt.L3 = 10] = "L3", tt[tt.R3 = 11] = "R3", tt[tt.DPadUp = 12] = "DPadUp", tt[tt.DPadDown = 13] = "DPadDown", tt[tt.DPadLeft = 14] = "DPadLeft", tt[tt.DPadRight = 15] = "DPadRight", tt[tt.Home = 16] = "Home", tt[tt.TouchPad = 17] = "TouchPad", tt[tt.LStickXAxis = 18] = "LStickXAxis", tt[tt.LStickYAxis = 19] = "LStickYAxis", tt[tt.RStickXAxis = 20] = "RStickXAxis", tt[tt.RStickYAxis = 21] = "RStickYAxis"
    }(Mt || (Mt = {})),
    function(tt) {
      tt[tt.A = 0] = "A", tt[tt.B = 1] = "B", tt[tt.X = 2] = "X", tt[tt.Y = 3] = "Y", tt[tt.LB = 4] = "LB", tt[tt.RB = 5] = "RB", tt[tt.LT = 6] = "LT", tt[tt.RT = 7] = "RT", tt[tt.Back = 8] = "Back", tt[tt.Start = 9] = "Start", tt[tt.LS = 10] = "LS", tt[tt.RS = 11] = "RS", tt[tt.DPadUp = 12] = "DPadUp", tt[tt.DPadDown = 13] = "DPadDown", tt[tt.DPadLeft = 14] = "DPadLeft", tt[tt.DPadRight = 15] = "DPadRight", tt[tt.Home = 16] = "Home", tt[tt.LStickXAxis = 17] = "LStickXAxis", tt[tt.LStickYAxis = 18] = "LStickYAxis", tt[tt.RStickXAxis = 19] = "RStickXAxis", tt[tt.RStickYAxis = 20] = "RStickYAxis"
    }(Ht || (Ht = {})),
    function(tt) {
      tt[tt.B = 0] = "B", tt[tt.A = 1] = "A", tt[tt.Y = 2] = "Y", tt[tt.X = 3] = "X", tt[tt.L = 4] = "L", tt[tt.R = 5] = "R", tt[tt.ZL = 6] = "ZL", tt[tt.ZR = 7] = "ZR", tt[tt.Minus = 8] = "Minus", tt[tt.Plus = 9] = "Plus", tt[tt.LS = 10] = "LS", tt[tt.RS = 11] = "RS", tt[tt.DPadUp = 12] = "DPadUp", tt[tt.DPadDown = 13] = "DPadDown", tt[tt.DPadLeft = 14] = "DPadLeft", tt[tt.DPadRight = 15] = "DPadRight", tt[tt.Home = 16] = "Home", tt[tt.Capture = 17] = "Capture", tt[tt.LStickXAxis = 18] = "LStickXAxis", tt[tt.LStickYAxis = 19] = "LStickYAxis", tt[tt.RStickXAxis = 20] = "RStickXAxis", tt[tt.RStickYAxis = 21] = "RStickYAxis"
    }(ct || (ct = {}));
    var mt = bt(41999);
    class et {
      static CreateDeviceEvent(tt, jt, bt, dt, qt, Kt, Wt) {
        switch (tt) {
          case Nt.Keyboard:
            return this._CreateKeyboardEvent(bt, dt, qt, Kt);
          case Nt.Mouse:
            if (bt === vt.MouseWheelX || bt === vt.MouseWheelY || bt === vt.MouseWheelZ) return this._CreateWheelEvent(tt, jt, bt, dt, qt, Kt);
          case Nt.Touch:
            return this._CreatePointerEvent(tt, jt, bt, dt, qt, Kt, Wt);
          default:
            throw `Unable to generate event for device ${Nt[tt]}`
        }
      }
      static _CreatePointerEvent(tt, jt, bt, dt, qt, Kt, Wt) {
        const Dt = this._CreateMouseEvent(tt, jt, bt, dt, qt, Kt);
        tt === Nt.Mouse ? (Dt.deviceType = Nt.Mouse, Dt.pointerId = 1, Dt.pointerType = "mouse") : (Dt.deviceType = Nt.Touch, Dt.pointerId = Wt ?? jt, Dt.pointerType = "touch");
        let Qt = 0;
        return Qt += qt.pollInput(tt, jt, vt.LeftClick), Qt += 2 * qt.pollInput(tt, jt, vt.RightClick), Qt += 4 * qt.pollInput(tt, jt, vt.MiddleClick), Dt.buttons = Qt, bt === vt.Move ? Dt.type = "pointermove" : bt >= vt.LeftClick && bt <= vt.RightClick && (Dt.type = 1 === dt ? "pointerdown" : "pointerup", Dt.button = bt - 2), Dt
      }
      static _CreateWheelEvent(tt, jt, bt, dt, qt, Kt) {
        const Wt = this._CreateMouseEvent(tt, jt, bt, dt, qt, Kt);
        switch (Wt.pointerId = 1, Wt.type = "wheel", Wt.deltaMode = mt.e.DOM_DELTA_PIXEL, Wt.deltaX = 0, Wt.deltaY = 0, Wt.deltaZ = 0, bt) {
          case vt.MouseWheelX:
            Wt.deltaX = dt;
            break;
          case vt.MouseWheelY:
            Wt.deltaY = dt;
            break;
          case vt.MouseWheelZ:
            Wt.deltaZ = dt
        }
        return Wt
      }
      static _CreateMouseEvent(tt, jt, bt, dt, qt, Kt) {
        const Wt = this._CreateEvent(Kt),
          Dt = qt.pollInput(tt, jt, vt.Horizontal),
          Qt = qt.pollInput(tt, jt, vt.Vertical);
        return Kt ? (Wt.movementX = 0, Wt.movementY = 0, Wt.offsetX = Wt.movementX - Kt.getBoundingClientRect().x, Wt.offsetY = Wt.movementY - Kt.getBoundingClientRect().y) : (Wt.movementX = qt.pollInput(tt, jt, 10), Wt.movementY = qt.pollInput(tt, jt, 11), Wt.offsetX = 0, Wt.offsetY = 0), this._CheckNonCharacterKeys(Wt, qt), Wt.clientX = Dt, Wt.clientY = Qt, Wt.x = Dt, Wt.y = Qt, Wt.deviceType = tt, Wt.deviceSlot = jt, Wt.inputIndex = bt, Wt
      }
      static _CreateKeyboardEvent(tt, jt, bt, dt) {
        const qt = this._CreateEvent(dt);
        return this._CheckNonCharacterKeys(qt, bt), qt.deviceType = Nt.Keyboard, qt.deviceSlot = 0, qt.inputIndex = tt, qt.type = 1 === jt ? "keydown" : "keyup", qt.key = String.fromCharCode(tt), qt.keyCode = tt, qt
      }
      static _CheckNonCharacterKeys(tt, jt) {
        const bt = jt.isDeviceAvailable(Nt.Keyboard),
          dt = bt && 1 === jt.pollInput(Nt.Keyboard, 0, 18),
          qt = bt && 1 === jt.pollInput(Nt.Keyboard, 0, 17),
          Kt = bt && (1 === jt.pollInput(Nt.Keyboard, 0, 91) || 1 === jt.pollInput(Nt.Keyboard, 0, 92) || 1 === jt.pollInput(Nt.Keyboard, 0, 93)),
          Wt = bt && 1 === jt.pollInput(Nt.Keyboard, 0, 16);
        tt.altKey = dt, tt.ctrlKey = qt, tt.metaKey = Kt, tt.shiftKey = Wt
      }
      static _CreateEvent(tt) {
        const jt = {
          preventDefault: () => {}
        };
        return jt.target = tt, jt
      }
    }
    class Ut {
      constructor(tt, jt, bt) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(tt, jt, ((tt, jt, dt, qt) => {
          const Kt = et.CreateDeviceEvent(tt, jt, dt, qt, this);
          bt(tt, jt, Kt)
        })) : this._createDummyNativeInput()
      }
      pollInput(tt, jt, bt) {
        return this._nativeInput.pollInput(tt, jt, bt)
      }
      isDeviceAvailable(tt) {
        return tt === Nt.Mouse || tt === Nt.Touch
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
    const Gt = Object.keys(vt).length / 2;
    class xt {
      constructor(tt, jt, bt, qt) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = dt.e.IsSafari(), this._usingMacOs = (0, Rt.j)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = tt => {}, this._keyboardUpEvent = tt => {}, this._keyboardBlurEvent = tt => {}, this._pointerMoveEvent = tt => {}, this._pointerDownEvent = tt => {}, this._pointerUpEvent = tt => {}, this._pointerCancelEvent = tt => {}, this._pointerCancelTouch = tt => {}, this._pointerLeaveEvent = tt => {}, this._pointerWheelEvent = tt => {}, this._pointerBlurEvent = tt => {}, this._pointerMacOsChromeOutEvent = tt => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, Rt.j)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, Rt.j)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = tt => {}, this._gamepadDisconnectedEvent = tt => {}, this._eventPrefix = dt.e.GetPointerPrefix(tt), this._engine = tt, this._onDeviceConnected = jt, this._onDeviceDisconnected = bt, this._onInputChanged = qt, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(tt, jt, bt) {
        const qt = this._inputs[tt][jt];
        if (!qt) throw `Unable to find device ${Nt[tt]}`;
        tt >= Nt.DualShock && tt <= Nt.DualSense && this._updateDevice(tt, jt, bt);
        const Kt = qt[bt];
        if (void 0 === Kt) throw `Unable to find input ${bt} for device ${Nt[tt]} in slot ${jt}`;
        return bt === vt.Move && dt.e.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Kt
      }
      isDeviceAvailable(tt) {
        return void 0 !== this._inputs[tt]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const tt = this?._engine.getInputElement();
        if (tt && (!this._eventsAttached || this._elementToAttachTo !== tt)) {
          if (this._disableEvents(), this._inputs)
            for (const tt of this._inputs)
              if (tt)
                for (const jt in tt) {
                  const bt = tt[+jt];
                  if (bt)
                    for (let tt = 0; tt < bt.length; tt++) bt[tt] = 0
                }
          this._elementToAttachTo = tt, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const tt = navigator.getGamepads();
          for (const jt of tt) jt && this._addGamePad(jt)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(Nt.Mouse, 0, 0, 0)
      }
      _addGamePad(tt) {
        const jt = this._getGamepadDeviceType(tt.id),
          bt = tt.index;
        this._gamepads = this._gamepads || new Array(tt.index + 1), this._registerDevice(jt, bt, tt.buttons.length + tt.axes.length), this._gamepads[bt] = jt
      }
      _addPointerDevice(tt, jt, bt, dt) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(tt, jt, Gt);
        const qt = this._inputs[tt][jt];
        qt[0] = bt, qt[1] = dt
      }
      _registerDevice(tt, jt, bt) {
        if (void 0 === jt) throw `Unable to register device ${Nt[tt]} to undefined slot.`;
        if (this._inputs[tt] || (this._inputs[tt] = {}), !this._inputs[tt][jt]) {
          const dt = new Array(bt);
          dt.fill(0), this._inputs[tt][jt] = dt, this._onDeviceConnected(tt, jt)
        }
      }
      _unregisterDevice(tt, jt) {
        this._inputs[tt][jt] && (delete this._inputs[tt][jt], this._onDeviceDisconnected(tt, jt))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = tt => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Nt.Keyboard, 0, 255));
          const jt = this._inputs[Nt.Keyboard][0];
          if (jt) {
            jt[tt.keyCode] = 1;
            const bt = tt;
            bt.inputIndex = tt.keyCode, this._usingMacOs && tt.metaKey && "Meta" !== tt.key && (this._metaKeys.includes(tt.keyCode) || this._metaKeys.push(tt.keyCode)), this._onInputChanged(Nt.Keyboard, 0, bt)
          }
        }, this._keyboardUpEvent = tt => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Nt.Keyboard, 0, 255));
          const jt = this._inputs[Nt.Keyboard][0];
          if (jt) {
            jt[tt.keyCode] = 0;
            const bt = tt;
            if (bt.inputIndex = tt.keyCode, this._usingMacOs && "Meta" === tt.key && this._metaKeys.length > 0) {
              for (const tt of this._metaKeys) {
                const bt = et.CreateDeviceEvent(Nt.Keyboard, 0, tt, 0, this, this._elementToAttachTo);
                jt[tt] = 0, this._onInputChanged(Nt.Keyboard, 0, bt)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(Nt.Keyboard, 0, bt)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const tt = this._inputs[Nt.Keyboard][0];
            for (let jt = 0; jt < tt.length; jt++)
              if (0 !== tt[jt]) {
                tt[jt] = 0;
                const bt = et.CreateDeviceEvent(Nt.Keyboard, 0, jt, 0, this, this._elementToAttachTo);
                this._onInputChanged(Nt.Keyboard, 0, bt)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, Rt.j)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let dt = 0; dt < this._maxTouchPoints; dt++) this._activeTouchIds[dt] = -1;
        this._pointerMoveEvent = tt => {
          const jt = this._getPointerType(tt);
          let bt = jt === Nt.Mouse ? 0 : this._activeTouchIds.indexOf(tt.pointerId);
          if (jt === Nt.Touch && -1 === bt) {
            if (0 === tt.buttons) return;
            const qt = this._activeTouchIds.indexOf(-1);
            if (!(qt >= 0)) return void dt.e.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            bt = qt, this._activeTouchIds[qt] = tt.pointerId, this._onDeviceConnected(jt, bt)
          }
          this._inputs[jt] || (this._inputs[jt] = {}), this._inputs[jt][bt] || this._addPointerDevice(jt, bt, tt.clientX, tt.clientY);
          const qt = this._inputs[jt][bt];
          if (qt) {
            const dt = tt;
            dt.inputIndex = vt.Move, qt[vt.Horizontal] = tt.clientX, qt[vt.Vertical] = tt.clientY, jt === Nt.Touch && 0 === qt[vt.LeftClick] && (qt[vt.LeftClick] = 1), void 0 === tt.pointerId && (tt.pointerId = this._mouseId), this._onInputChanged(jt, bt, dt), this._usingSafari || -1 === tt.button || (dt.inputIndex = tt.button + 2, qt[tt.button + 2] = qt[tt.button + 2] ? 0 : 1, this._onInputChanged(jt, bt, dt))
          }
        }, this._pointerDownEvent = tt => {
          const jt = this._getPointerType(tt);
          let bt = jt === Nt.Mouse ? 0 : tt.pointerId;
          if (jt === Nt.Touch) {
            let jt = this._activeTouchIds.indexOf(tt.pointerId);
            if (-1 === jt && (jt = this._activeTouchIds.indexOf(-1)), !(jt >= 0)) return void dt.e.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            bt = jt, this._activeTouchIds[jt] = tt.pointerId
          }
          this._inputs[jt] || (this._inputs[jt] = {}), this._inputs[jt][bt] ? jt === Nt.Touch && this._onDeviceConnected(jt, bt) : this._addPointerDevice(jt, bt, tt.clientX, tt.clientY);
          const qt = this._inputs[jt][bt];
          if (qt) {
            const dt = qt[vt.Horizontal],
              Wt = qt[vt.Vertical];
            if (jt === Nt.Mouse) {
              if (void 0 === tt.pointerId && (tt.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (Kt) {}
            } else if (tt.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(tt.pointerId)
            } catch (Kt) {}
            qt[vt.Horizontal] = tt.clientX, qt[vt.Vertical] = tt.clientY, qt[tt.button + 2] = 1;
            const Dt = tt;
            Dt.inputIndex = tt.button + 2, this._onInputChanged(jt, bt, Dt), dt === tt.clientX && Wt === tt.clientY || (Dt.inputIndex = vt.Move, this._onInputChanged(jt, bt, Dt))
          }
        }, this._pointerUpEvent = tt => {
          const jt = this._getPointerType(tt),
            bt = jt === Nt.Mouse ? 0 : this._activeTouchIds.indexOf(tt.pointerId);
          if (jt === Nt.Touch) {
            if (-1 === bt) return;
            this._activeTouchIds[bt] = -1
          }
          const dt = this._inputs[jt]?.[bt];
          let qt = tt.button,
            Kt = dt && 0 !== dt[qt + 2];
          if (!Kt && this._isUsingFirefox && this._usingMacOs && dt && (qt = 2 === qt ? 0 : 2, Kt = 0 !== dt[qt + 2]), Kt) {
            const Kt = dt[vt.Horizontal],
              Wt = dt[vt.Vertical];
            dt[vt.Horizontal] = tt.clientX, dt[vt.Vertical] = tt.clientY, dt[qt + 2] = 0;
            const Dt = tt;
            void 0 === tt.pointerId && (tt.pointerId = this._mouseId), Kt === tt.clientX && Wt === tt.clientY || (Dt.inputIndex = vt.Move, this._onInputChanged(jt, bt, Dt)), Dt.inputIndex = qt + 2, jt === Nt.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : tt.pointerId && this._elementToAttachTo.hasPointerCapture?.(tt.pointerId) && this._elementToAttachTo.releasePointerCapture(tt.pointerId), this._onInputChanged(jt, bt, Dt), jt === Nt.Touch && this._onDeviceDisconnected(jt, bt)
          }
        }, this._pointerCancelTouch = tt => {
          const jt = this._activeTouchIds.indexOf(tt);
          if (-1 === jt) return;
          this._elementToAttachTo.hasPointerCapture?.(tt) && this._elementToAttachTo.releasePointerCapture(tt), this._inputs[Nt.Touch][jt][vt.LeftClick] = 0;
          const bt = et.CreateDeviceEvent(Nt.Touch, jt, vt.LeftClick, 0, this, this._elementToAttachTo, tt);
          this._onInputChanged(Nt.Touch, jt, bt), this._activeTouchIds[jt] = -1, this._onDeviceDisconnected(Nt.Touch, jt)
        }, this._pointerCancelEvent = tt => {
          if ("mouse" === tt.pointerType) {
            const tt = this._inputs[Nt.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let jt = vt.LeftClick; jt <= vt.BrowserForward; jt++)
              if (1 === tt[jt]) {
                tt[jt] = 0;
                const bt = et.CreateDeviceEvent(Nt.Mouse, 0, jt, 0, this, this._elementToAttachTo);
                this._onInputChanged(Nt.Mouse, 0, bt)
              }
          } else this._pointerCancelTouch(tt.pointerId)
        }, this._pointerLeaveEvent = tt => {
          "pen" === tt.pointerType && this._pointerCancelTouch(tt.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let tt = !1;
        const jt = function() {};
        try {
          const bt = Object.defineProperty({}, "passive", {
            get: function() {
              tt = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", jt, bt), this._elementToAttachTo.removeEventListener("test", jt, bt)
        } catch (bt) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(Nt.Mouse)) {
            const tt = this._inputs[Nt.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let jt = vt.LeftClick; jt <= vt.BrowserForward; jt++)
              if (1 === tt[jt]) {
                tt[jt] = 0;
                const bt = et.CreateDeviceEvent(Nt.Mouse, 0, jt, 0, this, this._elementToAttachTo);
                this._onInputChanged(Nt.Mouse, 0, bt)
              }
          }
          if (this.isDeviceAvailable(Nt.Touch)) {
            const tt = this._inputs[Nt.Touch];
            for (let jt = 0; jt < this._activeTouchIds.length; jt++) {
              const bt = this._activeTouchIds[jt];
              if (this._elementToAttachTo.hasPointerCapture?.(bt) && this._elementToAttachTo.releasePointerCapture(bt), -1 !== bt && 1 === tt[jt]?.[vt.LeftClick]) {
                tt[jt][vt.LeftClick] = 0;
                const dt = et.CreateDeviceEvent(Nt.Touch, jt, vt.LeftClick, 0, this, this._elementToAttachTo, bt);
                this._onInputChanged(Nt.Touch, jt, dt), this._activeTouchIds[jt] = -1, this._onDeviceDisconnected(Nt.Touch, jt)
              }
            }
          }
        }, this._pointerWheelEvent = tt => {
          const jt = Nt.Mouse;
          this._inputs[jt] || (this._inputs[jt] = []), this._inputs[jt][0] || (this._pointerActive = !0, this._registerDevice(jt, 0, Gt));
          const bt = this._inputs[jt][0];
          if (bt) {
            bt[vt.MouseWheelX] = tt.deltaX || 0, bt[vt.MouseWheelY] = tt.deltaY || tt.wheelDelta || 0, bt[vt.MouseWheelZ] = tt.deltaZ || 0;
            const dt = tt;
            void 0 === tt.pointerId && (tt.pointerId = this._mouseId), 0 !== bt[vt.MouseWheelX] && (dt.inputIndex = vt.MouseWheelX, this._onInputChanged(jt, 0, dt)), 0 !== bt[vt.MouseWheelY] && (dt.inputIndex = vt.MouseWheelY, this._onInputChanged(jt, 0, dt)), 0 !== bt[vt.MouseWheelZ] && (dt.inputIndex = vt.MouseWheelZ, this._onInputChanged(jt, 0, dt))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = tt => {
          tt.buttons > 1 && this._pointerCancelEvent(tt)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!tt && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(Nt.Mouse)) {
            const tt = this._inputs[Nt.Mouse][0];
            tt[vt.MouseWheelX] = 0, tt[vt.MouseWheelY] = 0, tt[vt.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = tt => {
          this._addGamePad(tt.gamepad)
        }, this._gamepadDisconnectedEvent = tt => {
          if (this._gamepads) {
            const jt = this._getGamepadDeviceType(tt.gamepad.id),
              bt = tt.gamepad.index;
            this._unregisterDevice(jt, bt), delete this._gamepads[bt]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(tt, jt, bt) {
        const dt = navigator.getGamepads()[jt];
        if (dt && tt === this._gamepads[jt]) {
          const qt = this._inputs[tt][jt];
          bt >= dt.buttons.length ? qt[bt] = dt.axes[bt - dt.buttons.length].valueOf() : qt[bt] = dt.buttons[bt].value
        }
      }
      _getGamepadDeviceType(tt) {
        return -1 !== tt.indexOf("054c") ? -1 !== tt.indexOf("0ce6") ? Nt.DualSense : Nt.DualShock : -1 !== tt.indexOf("Xbox One") || -1 !== tt.search("Xbox 360") || -1 !== tt.search("xinput") || -1 !== tt.indexOf("045e") && -1 === tt.indexOf("Surface Dock") ? Nt.Xbox : -1 !== tt.indexOf("057e") ? Nt.Switch : Nt.Generic
      }
      _getPointerType(tt) {
        let jt = Nt.Mouse;
        return ("touch" === tt.pointerType || "pen" === tt.pointerType || tt.touches) && (jt = Nt.Touch), jt
      }
    }
    class ht {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = jt, this.deviceSlot = bt, this.onInputChangedObservable = new Wt.d, this._deviceInputSystem = tt
      }
      getInput(tt) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, tt)
      }
    }
    class Zt {
      constructor(tt) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = tt => {
          for (let jt = 0; jt < this._devices.length; jt++) {
            const bt = this._devices[jt];
            for (const dt in bt) {
              const bt = +dt;
              tt._addDevice(new ht(this._deviceInputSystem, jt, bt))
            }
          }
          this._registeredManagers.push(tt)
        }, this.unregisterManager = tt => {
          const jt = this._registeredManagers.indexOf(tt);
          jt > -1 && this._registeredManagers.splice(jt, 1)
        };
        const jt = Object.keys(Nt).length / 2;
        this._devices = new Array(jt);
        const bt = (tt, jt) => {
            this._devices[tt] || (this._devices[tt] = new Array), this._devices[tt][jt] || (this._devices[tt][jt] = jt);
            for (const bt of this._registeredManagers) {
              const dt = new ht(this._deviceInputSystem, tt, jt);
              bt._addDevice(dt)
            }
          },
          dt = (tt, jt) => {
            this._devices[tt]?.[jt] && delete this._devices[tt][jt];
            for (const bt of this._registeredManagers) bt._removeDevice(tt, jt)
          },
          qt = (tt, jt, bt) => {
            if (bt)
              for (const dt of this._registeredManagers) dt._onInputChanged(tt, jt, bt)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new Ut(bt, dt, qt) : this._deviceInputSystem = new xt(tt, bt, dt, qt)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class Pt {
      getDeviceSource(tt, jt) {
        if (void 0 === jt) {
          if (void 0 === this._firstDevice[tt]) return null;
          jt = this._firstDevice[tt]
        }
        return this._devices[tt] && void 0 !== this._devices[tt][jt] ? this._devices[tt][jt] : null
      }
      getDeviceSources(tt) {
        return this._devices[tt] ? this._devices[tt].filter((tt => !!tt)) : []
      }
      constructor(tt) {
        const jt = Object.keys(Nt).length / 2;
        this._devices = new Array(jt), this._firstDevice = new Array(jt), this._engine = tt, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new Zt(tt)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new Wt.d((tt => {
          for (const jt of this._devices)
            if (jt)
              for (const bt of jt) bt && this.onDeviceConnectedObservable.notifyObserver(tt, bt)
        })), this.onDeviceDisconnectedObservable = new Wt.d, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = tt.Zx.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.Zx.remove(this._onDisposeObserver)
      }
      _addDevice(tt) {
        this._devices[tt.deviceType] || (this._devices[tt.deviceType] = []), this._devices[tt.deviceType][tt.deviceSlot] || (this._devices[tt.deviceType][tt.deviceSlot] = tt, this._updateFirstDevices(tt.deviceType)), this.onDeviceConnectedObservable.notifyObservers(tt)
      }
      _removeDevice(tt, jt) {
        const bt = this._devices[tt]?.[jt];
        this.onDeviceDisconnectedObservable.notifyObservers(bt), this._devices[tt]?.[jt] && delete this._devices[tt][jt], this._updateFirstDevices(tt)
      }
      _onInputChanged(tt, jt, bt) {
        this._devices[tt]?.[jt]?.onInputChangedObservable.notifyObservers(bt)
      }
      _updateFirstDevices(tt) {
        switch (tt) {
          case Nt.Keyboard:
          case Nt.Mouse:
            this._firstDevice[tt] = 0;
            break;
          case Nt.Touch:
          case Nt.DualSense:
          case Nt.DualShock:
          case Nt.Xbox:
          case Nt.Switch:
          case Nt.Generic: {
            delete this._firstDevice[tt];
            const jt = this._devices[tt];
            if (jt)
              for (let bt = 0; bt < jt.length; bt++)
                if (jt[bt]) {
                  this._firstDevice[tt] = bt;
                  break
                } break
          }
        }
      }
    }
    var ut = bt(42006);
    class gt {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get wD() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(tt) {
        this._singleClick = tt
      }
      set wD(tt) {
        this._doubleClick = tt
      }
      set hasSwiped(tt) {
        this._hasSwiped = tt
      }
      set ignore(tt) {
        this._ignore = tt
      }
    }
    class Xt {
      constructor(tt) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new Jt.n(0, 0), this._previousStartingPointerPosition = new Jt.n(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = tt || zt.d.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(tt) {
        return this._meshUnderPointerId[tt] || null
      }
      get unTranslatedPointer() {
        return new Jt.n(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(tt) {
        this._pointerX = tt
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(tt) {
        this._pointerY = tt
      }
      _updatePointerPosition(tt) {
        const jt = this._scene.HI().getInputElementClientRect();
        jt && (this._pointerX = tt.clientX - jt.left, this._pointerY = tt.clientY - jt.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(tt, jt) {
        const bt = this._scene,
          dt = bt.HI(),
          qt = dt.getInputElement();
        qt && (qt.tabIndex = dt.canvasTabIndex, bt.doNotHandleCursors || (qt.style.cursor = bt.defaultCursor)), this._setCursorAndPointerOverMesh(tt, jt, bt);
        for (const Dt of bt._pointerMoveStage) {
          tt = tt || this._pickMove(jt);
          const bt = !!tt?.pickedMesh;
          tt = Dt.action(this._unTranslatedPointerX, this._unTranslatedPointerY, tt, bt, qt)
        }
        const Kt = jt.inputIndex >= vt.MouseWheelX && jt.inputIndex <= vt.MouseWheelZ ? Bt.d.POINTERWHEEL : Bt.d.POINTERMOVE;
        let Wt;
        bt.onPointerMove && (tt = tt || this._pickMove(jt), bt.onPointerMove(jt, tt, Kt)), tt ? (Wt = new Bt.j(Kt, jt, tt), this._setRayOnPointerInfo(tt, jt)) : (Wt = new Bt.j(Kt, jt, null, this), this._movePointerInfo = Wt), bt.onPointerObservable.hasObservers() && bt.onPointerObservable.notifyObservers(Wt, Kt)
      }
      _setRayOnPointerInfo(tt, jt) {
        const bt = this._scene;
        tt && ut.b._IsPickingAvailable && (tt.ray || (tt.ray = bt.createPickingRay(jt.offsetX, jt.offsetY, Jt.c.Identity(), bt.activeCamera)))
      }
      _addCameraPointerObserver(tt, jt) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(tt, jt)
      }
      _removeCameraPointerObserver(tt) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(tt)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(tt, jt, bt) {
        const dt = this._scene,
          qt = new Bt.g(bt, jt, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return tt && (qt.originalPickingInfo = tt, qt.ray = tt.ray, "xr-near" === jt.pointerType && tt.originMesh && (qt.nearInteractionPickingInfo = tt)), dt.onPrePointerObservable.notifyObservers(qt, bt), !!qt.skipOnPointerObservable
      }
      _pickMove(tt) {
        const jt = this._scene,
          bt = jt.ap(this._unTranslatedPointerX, this._unTranslatedPointerY, jt.pointerMovePredicate, jt.pointerMoveFastCheck, jt.cameraToUseForPointers, jt.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(bt, tt, jt), bt
      }
      _updateMeshUnderPointer() {
        const tt = this._scene;
        if (!tt.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || tt.skipPointerMovePicking || !tt.cameraToUseForPointers && !tt.activeCamera) return;
        this._ensurePointerMovePredicate();
        const jt = this._pointerX,
          bt = this._pointerY,
          dt = this._unTranslatedPointerX,
          qt = this._unTranslatedPointerY;
        for (const Kt of this._latestPointerMoveEvents.values()) this._pointerX = Kt.pointerX, this._pointerY = Kt.pointerY, this._unTranslatedPointerX = Kt.unTranslatedPointerX, this._unTranslatedPointerY = Kt.unTranslatedPointerY, this._pickMove(Kt.event);
        this._pointerX = jt, this._pointerY = bt, this._unTranslatedPointerX = dt, this._unTranslatedPointerY = qt
      }
      _ensurePointerMovePredicate() {
        const tt = this._scene;
        tt.pointerMovePredicate || (tt.pointerMovePredicate = jt => (jt._isPointerMovePickable ?? jt.ZT) && jt.isVisible && jt.isReady() && jt.isEnabled() && (jt.enablePointerMoveEvents || tt.constantlyUpdateMeshUnderPointer || null !== jt._getActionManagerForTrigger()) && (!tt.cameraToUseForPointers || 0 !== (tt.cameraToUseForPointers.layerMask & jt.layerMask)))
      }
      _setCursorAndPointerOverMesh(tt, jt, bt) {
        const dt = bt.HI().getInputElement();
        if (tt?.pickedMesh) {
          if (this.setPointerOverMesh(tt.pickedMesh, jt.pointerId, tt, jt), !bt.doNotHandleCursors && dt && this._pointerOverMesh) {
            const tt = this._pointerOverMesh._getActionManagerForTrigger();
            tt && tt.hasPointerTriggers && (dt.style.cursor = tt.hoverCursor || bt.hoverCursor)
          }
        } else this.setPointerOverMesh(null, jt.pointerId, tt, jt)
      }
      simulatePointerMove(tt, jt) {
        const bt = new PointerEvent("pointermove", jt);
        bt.inputIndex = vt.Move, this._checkPrePointerObservable(tt, bt, Bt.d.POINTERMOVE) || this._processPointerMove(tt, bt)
      }
      simulatePointerDown(tt, jt) {
        const bt = new PointerEvent("pointerdown", jt);
        bt.inputIndex = bt.button + 2, this._checkPrePointerObservable(tt, bt, Bt.d.POINTERDOWN) || this._processPointerDown(tt, bt)
      }
      _processPointerDown(tt, jt) {
        const bt = this._scene;
        if (tt?.pickedMesh) {
          this._pickedDownMesh = tt.pickedMesh;
          const dt = tt.pickedMesh._getActionManagerForTrigger();
          if (dt) {
            if (dt.hasPickTriggers) switch (dt.processTrigger(5, new Tt(tt.pickedMesh, bt.pointerX, bt.pointerY, tt.pickedMesh, jt, tt)), jt.button) {
              case 0:
                dt.processTrigger(2, new Tt(tt.pickedMesh, bt.pointerX, bt.pointerY, tt.pickedMesh, jt, tt));
                break;
              case 1:
                dt.processTrigger(4, new Tt(tt.pickedMesh, bt.pointerX, bt.pointerY, tt.pickedMesh, jt, tt));
                break;
              case 2:
                dt.processTrigger(3, new Tt(tt.pickedMesh, bt.pointerX, bt.pointerY, tt.pickedMesh, jt, tt))
            }
            dt.hasSpecificTrigger(8) && window.setTimeout((() => {
              const tt = bt.ap(this._unTranslatedPointerX, this._unTranslatedPointerY, (tt => tt.ZT && tt.isVisible && tt.isReady() && tt.actionManager && tt.actionManager.hasSpecificTrigger(8) && tt === this._pickedDownMesh), !1, bt.cameraToUseForPointers);
              tt?.pickedMesh && dt && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > Xt.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, dt.processTrigger(8, Tt.CreateNew(tt.pickedMesh, jt)))
            }), Xt.LongPressDelay)
          }
        } else
          for (const Kt of bt._pointerDownStage) tt = Kt.action(this._unTranslatedPointerX, this._unTranslatedPointerY, tt, jt, !1);
        let dt;
        const qt = Bt.d.POINTERDOWN;
        tt ? (bt.onPointerDown && bt.onPointerDown(jt, tt, qt), dt = new Bt.j(qt, jt, tt), this._setRayOnPointerInfo(tt, jt)) : dt = new Bt.j(qt, jt, null, this), bt.onPointerObservable.hasObservers() && bt.onPointerObservable.notifyObservers(dt, qt)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(tt, jt, bt) {
        const dt = new PointerEvent("pointerup", jt);
        dt.inputIndex = vt.Move;
        const qt = new gt;
        bt ? qt.wD = !0 : qt.singleClick = !0, this._checkPrePointerObservable(tt, dt, Bt.d.POINTERUP) || this._processPointerUp(tt, dt, qt)
      }
      _processPointerUp(tt, jt, bt) {
        const dt = this._scene;
        if (tt?.pickedMesh) {
          if (this._pickedUpMesh = tt.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (dt.onPointerPick && dt.onPointerPick(jt, tt), bt.singleClick && !bt.ignore && dt.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const bt = Bt.d.POINTERPICK,
              qt = new Bt.j(bt, jt, tt);
            this._setRayOnPointerInfo(tt, jt), dt.onPointerObservable.notifyObservers(qt, bt)
          }
          const qt = tt.pickedMesh._getActionManagerForTrigger();
          if (qt && !bt.ignore) {
            qt.processTrigger(7, Tt.CreateNew(tt.pickedMesh, jt, tt)), !bt.hasSwiped && bt.singleClick && qt.processTrigger(1, Tt.CreateNew(tt.pickedMesh, jt, tt));
            const dt = tt.pickedMesh._getActionManagerForTrigger(6);
            bt.wD && dt && dt.processTrigger(6, Tt.CreateNew(tt.pickedMesh, jt, tt))
          }
        } else if (!bt.ignore)
          for (const qt of dt._pointerUpStage) tt = qt.action(this._unTranslatedPointerX, this._unTranslatedPointerY, tt, jt, bt.wD);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const tt = this._pickedDownMesh._getActionManagerForTrigger(16);
          tt && tt.processTrigger(16, Tt.CreateNew(this._pickedDownMesh, jt))
        }
        if (!bt.ignore) {
          const qt = new Bt.j(Bt.d.POINTERUP, jt, tt);
          if (this._setRayOnPointerInfo(tt, jt), dt.onPointerObservable.notifyObservers(qt, Bt.d.POINTERUP), dt.onPointerUp && dt.onPointerUp(jt, tt, Bt.d.POINTERUP), !bt.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let qt = 0;
            if (bt.singleClick ? qt = Bt.d.POINTERTAP : bt.wD && (qt = Bt.d.POINTERDOUBLETAP), qt) {
              const bt = new Bt.j(qt, jt, tt);
              dt.onPointerObservable.hasObservers() && dt.onPointerObservable.hasSpecificMask(qt) && dt.onPointerObservable.notifyObservers(bt, qt)
            }
          }
        }
      }
      isPointerCaptured() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[tt]
      }
      attachControl() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const qt = this._scene,
          Kt = qt.HI();
        dt || (dt = Kt.getInputElement()), this._alreadyAttached && this.detachControl(), dt && (this._alreadyAttachedTo = dt), this._deviceSourceManager = new Pt(Kt), this._initActionManager = tt => {
          if (!this._meshPickProceed) {
            const jt = qt.skipPointerUpPicking || 0 === qt._registeredActions && !this._checkForPicking() && !qt.onPointerUp ? null : qt.ap(this._unTranslatedPointerX, this._unTranslatedPointerY, qt.pointerUpPredicate, qt.pointerUpFastCheck, qt.cameraToUseForPointers, qt.pointerUpTrianglePredicate);
            this._currentPickResult = jt, jt && (tt = jt.hit && jt.pickedMesh ? jt.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return tt
        }, this._delayedSimpleClick = (tt, jt, bt) => {
          if ((Date.now() - this._previousStartingPointerTime > Xt.DoubleClickDelay && !this._doubleClickOccured || tt !== this._previousButtonPressed) && (this._doubleClickOccured = !1, jt.singleClick = !0, jt.ignore = !1, this._delayedClicks[tt])) {
            const jt = this._delayedClicks[tt].evt,
              bt = Bt.d.POINTERTAP,
              dt = new Bt.j(bt, jt, this._currentPickResult);
            qt.onPointerObservable.hasObservers() && qt.onPointerObservable.hasSpecificMask(bt) && qt.onPointerObservable.notifyObservers(dt, bt), this._delayedClicks[tt] = null
          }
        }, this._initClickEvent = (tt, jt, bt, dt) => {
          const qt = new gt;
          this._currentPickResult = null;
          let Kt = null,
            Wt = tt.hasSpecificMask(Bt.d.POINTERPICK) || jt.hasSpecificMask(Bt.d.POINTERPICK) || tt.hasSpecificMask(Bt.d.POINTERTAP) || jt.hasSpecificMask(Bt.d.POINTERTAP) || tt.hasSpecificMask(Bt.d.POINTERDOUBLETAP) || jt.hasSpecificMask(Bt.d.POINTERDOUBLETAP);
          !Wt && Yt && (Kt = this._initActionManager(Kt, qt), Kt && (Wt = Kt.hasPickTriggers));
          let Dt = !1;
          if (Wt = Wt && !this._isMultiTouchGesture, Wt) {
            const Wt = bt.button;
            if (qt.hasSwiped = this._isPointerSwiping(), !qt.hasSwiped) {
              let Qt = !Xt.ExclusiveDoubleClickMode;
              if (Qt || (Qt = !tt.hasSpecificMask(Bt.d.POINTERDOUBLETAP) && !jt.hasSpecificMask(Bt.d.POINTERDOUBLETAP), Qt && !Yt.HasSpecificTrigger(6) && (Kt = this._initActionManager(Kt, qt), Kt && (Qt = !Kt.hasSpecificTrigger(6)))), Qt)(Date.now() - this._previousStartingPointerTime > Xt.DoubleClickDelay || Wt !== this._previousButtonPressed) && (qt.singleClick = !0, dt(qt, this._currentPickResult), Dt = !0);
              else {
                const tt = {
                  evt: bt,
                  clickInfo: qt,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, Wt, qt, dt), Xt.DoubleClickDelay)
                };
                this._delayedClicks[Wt] = tt
              }
              let Ct = tt.hasSpecificMask(Bt.d.POINTERDOUBLETAP) || jt.hasSpecificMask(Bt.d.POINTERDOUBLETAP);
              !Ct && Yt.HasSpecificTrigger(6) && (Kt = this._initActionManager(Kt, qt), Kt && (Ct = Kt.hasSpecificTrigger(6))), Ct && (Wt === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < Xt.DoubleClickDelay && !this._doubleClickOccured ? (qt.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Wt, Xt.ExclusiveDoubleClickMode ? (this._delayedClicks[Wt] && (clearTimeout(this._delayedClicks[Wt]?.timeoutId), this._delayedClicks[Wt] = null), dt(qt, this._previousPickResult)) : dt(qt, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, qt.wD = !0, qt.ignore = !1, Xt.ExclusiveDoubleClickMode && this._delayedClicks[Wt] && (clearTimeout(this._delayedClicks[Wt]?.timeoutId), this._delayedClicks[Wt] = null), dt(qt, this._currentPickResult)), Dt = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Wt))
            }
          }
          Dt || dt(qt, this._currentPickResult)
        }, this._onPointerMove = tt => {
          if (this._updatePointerPosition(tt), this._latestPointerMoveEvents.set(tt.pointerId, {
              event: tt,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > Xt.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > Xt.DragMovementThreshold), Kt.isPointerLock && Kt._verifyPointerLock(), this._checkPrePointerObservable(null, tt, tt.inputIndex >= vt.MouseWheelX && tt.inputIndex <= vt.MouseWheelZ ? Bt.d.POINTERWHEEL : Bt.d.POINTERMOVE)) return;
          if (!qt.cameraToUseForPointers && !qt.activeCamera) return;
          if (qt.skipPointerMovePicking) return void this._processPointerMove(new It.b, tt);
          this._ensurePointerMovePredicate();
          const jt = qt._registeredActions > 0 || qt.constantlyUpdateMeshUnderPointer ? this._pickMove(tt) : null;
          this._processPointerMove(jt, tt)
        }, this._onPointerDown = tt => {
          const jt = this._activePointerIds.indexOf(-1);
          if (-1 === jt ? this._activePointerIds.push(tt.pointerId) : this._activePointerIds[jt] = tt.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, Xt.ExclusiveDoubleClickMode)
            for (let dt = 0; dt < this._delayedClicks.length; dt++)
              if (this._delayedClicks[dt])
                if (tt.button === dt) clearTimeout(this._delayedClicks[dt]?.timeoutId);
                else {
                  const tt = this._delayedClicks[dt].clickInfo;
                  this._doubleClickOccured = !1, tt.singleClick = !0, tt.ignore = !1;
                  const jt = this._delayedClicks[dt].evt,
                    bt = Bt.d.POINTERTAP,
                    Kt = new Bt.j(bt, jt, this._currentPickResult);
                  qt.onPointerObservable.hasObservers() && qt.onPointerObservable.hasSpecificMask(bt) && qt.onPointerObservable.notifyObservers(Kt, bt), this._delayedClicks[dt] = null
                } if (this._updatePointerPosition(tt), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = tt.button), qt.preventDefaultOnPointerDown && dt && (tt.preventDefault(), dt.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, tt, Bt.d.POINTERDOWN)) return;
          if (!qt.cameraToUseForPointers && !qt.activeCamera) return;
          let bt;
          this._pointerCaptures[tt.pointerId] = !0, qt.pointerDownPredicate || (qt.pointerDownPredicate = tt => tt.ZT && tt.isVisible && tt.isReady() && tt.isEnabled() && (!qt.cameraToUseForPointers || 0 !== (qt.cameraToUseForPointers.layerMask & tt.layerMask))), this._pickedDownMesh = null, bt = qt.skipPointerDownPicking || 0 === qt._registeredActions && !this._checkForPicking() && !qt.onPointerDown ? new It.b : qt.ap(this._unTranslatedPointerX, this._unTranslatedPointerY, qt.pointerDownPredicate, qt.pointerDownFastCheck, qt.cameraToUseForPointers, qt.pointerDownTrianglePredicate), this._processPointerDown(bt, tt)
        }, this._onPointerUp = tt => {
          const jt = this._activePointerIds.indexOf(tt.pointerId); - 1 !== jt && (this._activePointerIds[jt] = -1, this._activePointerIdsCount--, "touch" === tt.pointerType && this._latestPointerMoveEvents.delete(tt.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(tt), qt.preventDefaultOnPointerUp && dt && (tt.preventDefault(), dt.focus()), this._initClickEvent(qt.onPrePointerObservable, qt.onPointerObservable, tt, ((jt, bt) => {
            if (qt.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !jt.ignore)) {
              if (this._checkPrePointerObservable(null, tt, Bt.d.POINTERUP)) return this._swipeButtonPressed === tt.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === tt.buttons && (this._pointerCaptures[tt.pointerId] = !1));
              jt.hasSwiped || (jt.singleClick && qt.onPrePointerObservable.hasSpecificMask(Bt.d.POINTERTAP) && this._checkPrePointerObservable(null, tt, Bt.d.POINTERTAP) && (this._skipPointerTap = !0), jt.wD && qt.onPrePointerObservable.hasSpecificMask(Bt.d.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, tt, Bt.d.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[tt.pointerId] ? (0 === tt.buttons && (this._pointerCaptures[tt.pointerId] = !1), (qt.cameraToUseForPointers || qt.activeCamera) && (qt.pointerUpPredicate || (qt.pointerUpPredicate = tt => tt.ZT && tt.isVisible && tt.isReady() && tt.isEnabled() && (!qt.cameraToUseForPointers || 0 !== (qt.cameraToUseForPointers.layerMask & tt.layerMask))), !this._meshPickProceed && (Yt && Yt.HasTriggers || this._checkForPicking() || qt.onPointerUp) && this._initActionManager(null, jt), bt || (bt = this._currentPickResult), this._processPointerUp(bt, tt, jt), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === tt.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === tt.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = tt => {
          const jt = st.d.KEYDOWN;
          if (qt.onPreKeyboardObservable.hasObservers()) {
            const bt = new st.g(jt, tt);
            if (qt.onPreKeyboardObservable.notifyObservers(bt, jt), bt.skipOnKeyboardObservable) return
          }
          if (qt.onKeyboardObservable.hasObservers()) {
            const bt = new st.j(jt, tt);
            qt.onKeyboardObservable.notifyObservers(bt, jt)
          }
          qt.actionManager && qt.actionManager.processTrigger(14, Tt.CreateNewFromScene(qt, tt))
        }, this._onKeyUp = tt => {
          const jt = st.d.KEYUP;
          if (qt.onPreKeyboardObservable.hasObservers()) {
            const bt = new st.g(jt, tt);
            if (qt.onPreKeyboardObservable.notifyObservers(bt, jt), bt.skipOnKeyboardObservable) return
          }
          if (qt.onKeyboardObservable.hasObservers()) {
            const bt = new st.j(jt, tt);
            qt.onKeyboardObservable.notifyObservers(bt, jt)
          }
          qt.actionManager && qt.actionManager.processTrigger(15, Tt.CreateNewFromScene(qt, tt))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((dt => {
          dt.deviceType === Nt.Mouse ? dt.onInputChangedObservable.add((qt => {
            this._originMouseEvent = qt, qt.inputIndex === vt.LeftClick || qt.inputIndex === vt.MiddleClick || qt.inputIndex === vt.RightClick || qt.inputIndex === vt.BrowserBack || qt.inputIndex === vt.BrowserForward ? jt && 1 === dt.getInput(qt.inputIndex) ? this._onPointerDown(qt) : tt && 0 === dt.getInput(qt.inputIndex) && this._onPointerUp(qt) : bt && (qt.inputIndex === vt.Move ? this._onPointerMove(qt) : qt.inputIndex !== vt.MouseWheelX && qt.inputIndex !== vt.MouseWheelY && qt.inputIndex !== vt.MouseWheelZ || this._onPointerMove(qt))
          })) : dt.deviceType === Nt.Touch ? dt.onInputChangedObservable.add((qt => {
            qt.inputIndex === vt.LeftClick && (jt && 1 === dt.getInput(qt.inputIndex) ? (this._onPointerDown(qt), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : tt && 0 === dt.getInput(qt.inputIndex) && (this._onPointerUp(qt), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), bt && qt.inputIndex === vt.Move && this._onPointerMove(qt)
          })) : dt.deviceType === Nt.Keyboard && dt.onInputChangedObservable.add((tt => {
            "keydown" === tt.type ? this._onKeyDown(tt) : "keyup" === tt.type && this._onKeyUp(tt)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[jt] === tt && (!tt || !tt._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const qt = this._meshUnderPointerId[jt];
        let Kt;
        qt && (Kt = qt._getActionManagerForTrigger(10), Kt && Kt.processTrigger(10, new Tt(qt, this._pointerX, this._pointerY, tt, dt, {
          pointerId: jt
        }))), tt ? (this._meshUnderPointerId[jt] = tt, this._pointerOverMesh = tt, Kt = tt._getActionManagerForTrigger(9), Kt && Kt.processTrigger(9, new Tt(tt, this._pointerX, this._pointerY, tt, dt, {
          pointerId: jt,
          pickResult: bt
        }))) : (delete this._meshUnderPointerId[jt], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: tt,
          pointerId: jt
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(tt) {
        this._pointerOverMesh === tt && (this._pointerOverMesh = null), this._pickedDownMesh === tt && (this._pickedDownMesh = null), this._pickedUpMesh === tt && (this._pickedUpMesh = null);
        for (const jt in this._meshUnderPointerId) this._meshUnderPointerId[jt] === tt && delete this._meshUnderPointerId[jt]
      }
    }
    Xt.DragMovementThreshold = 10, Xt.LongPressDelay = 500, Xt.DoubleClickDelay = 300, Xt.ExclusiveDoubleClickMode = !1;
    var Et = bt(41768),
      Ft = bt(38663),
      yt = bt(39236);
    class Lt {
      static get UniqueId() {
        const tt = this._UniqueIdCounter;
        return this._UniqueIdCounter++, tt
      }
    }
    Lt._UniqueIdCounter = 1;
    var kt = bt(41846),
      ft = bt(42014),
      wt = bt(38561);
    class At {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var tj, jj, bj, dj, qj, Kj, Wj, Dj, aj, Qj, Cj, Jj, Vj, pj, Ij, Tj, nj, oj, rj, ij, Rj, zj, lj, Bj, Yj, Nj, vj, Oj, Sj, Mj, Hj, cj, sj, mj, ej, Uj, Gj, xj, hj, Zj, Pj, uj, gj, Xj, Ej, Fj, yj, Lj, kj, fj, wj, Aj, tb, jb = bt(40187),
      bb = bt(38591);
    const db = new Jt.s,
      qb = new Jt.s;
    var Kb;
    ! function(tt) {
      tt[tt.BackwardCompatible = 0] = "BackwardCompatible", tt[tt.Intermediate = 1] = "Intermediate", tt[tt.Aggressive = 2] = "Aggressive"
    }(Kb || (Kb = {}));
    class Wb {
      static DefaultMaterialFactory(tt) {
        throw (0, lt.m)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, lt.m)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(tt) {
        tt !== this._clearColor && (this._clearColor = tt, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(tt) {
        if (tt !== this._performancePriority) {
          switch (this._performancePriority = tt, tt) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(tt)
        }
      }
      set forceWireframe(tt) {
        this._forceWireframe !== tt && (this._forceWireframe = tt, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(tt) {
        this._skipFrustumClipping !== tt && (this._skipFrustumClipping = tt)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(tt) {
        this._forcePointsCloud !== tt && (this._forcePointsCloud = tt, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(tt) {
        this._environmentTexture !== tt && (this._environmentTexture = tt, this.onEnvironmentTextureChangedObservable.notifyObservers(tt), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let tt = [];
        tt = tt.concat(this.meshes), tt = tt.concat(this.lights), tt = tt.concat(this.cameras), tt = tt.concat(this.transformNodes);
        for (const jt of this.skeletons) tt = tt.concat(jt.bones);
        return tt
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(tt) {
        this._animationPropertiesOverride = tt
      }
      set onDispose(tt) {
        this._onDisposeObserver && this.Zx.remove(this._onDisposeObserver), this._onDisposeObserver = this.Zx.add(tt)
      }
      set beforeRender(tt) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), tt && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(tt))
      }
      set afterRender(tt) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), tt && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(tt))
      }
      set beforeCameraRender(tt) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(tt)
      }
      set afterCameraRender(tt) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(tt)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(tt) {
        this._pointerPickingConfiguration.pointerDownPredicate = tt
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(tt) {
        this._pointerPickingConfiguration.pointerUpPredicate = tt
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(tt) {
        this._pointerPickingConfiguration.pointerMovePredicate = tt
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(tt) {
        this._pointerPickingConfiguration.pointerDownFastCheck = tt
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(tt) {
        this._pointerPickingConfiguration.pointerUpFastCheck = tt
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(tt) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = tt
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(tt) {
        this._pointerPickingConfiguration.skipPointerMovePicking = tt
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(tt) {
        this._pointerPickingConfiguration.skipPointerDownPicking = tt
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(tt) {
        this._pointerPickingConfiguration.skipPointerUpPicking = tt
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return Xt.DragMovementThreshold
      }
      static set DragMovementThreshold(tt) {
        Xt.DragMovementThreshold = tt
      }
      static get LongPressDelay() {
        return Xt.LongPressDelay
      }
      static set LongPressDelay(tt) {
        Xt.LongPressDelay = tt
      }
      static get DoubleClickDelay() {
        return Xt.DoubleClickDelay
      }
      static set DoubleClickDelay(tt) {
        Xt.DoubleClickDelay = tt
      }
      static get ExclusiveDoubleClickMode() {
        return Xt.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(tt) {
        Xt.ExclusiveDoubleClickMode = tt
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? Jt.o.ZeroReadOnly
      }
      bindEyePosition(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dt = this._eyePosition,
          qt = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          Kt = this.floatingOriginOffset,
          Wt = db.set(dt.x, dt.y, dt.z, qt ? -1 : 1),
          Dt = Wt.subtractFromFloatsToRef(Kt.x, Kt.y, Kt.z, 0, qb);
        return tt && (bt ? tt.setFloat3(jt, Dt.x, Dt.y, Dt.z) : tt.setVector4(jt, Dt)), Wt
      }
      finalizeSceneUbo() {
        const tt = this.getSceneUniformBuffer(),
          jt = this.bindEyePosition(null),
          bt = this.floatingOriginOffset;
        return tt.updateFloat4("vEyePosition", jt.x - bt.x, jt.y - bt.y, jt.z - bt.z, jt.w), tt.update(), tt
      }
      set useRightHandedSystem(tt) {
        this._useRightHandedSystem !== tt && (this._useRightHandedSystem = tt, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(tt) {
        this._currentStepId = tt
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(tt) {
        this._fogEnabled !== tt && (this._fogEnabled = tt, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(tt) {
        this._fogMode !== tt && (this._fogMode = tt, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(tt) {
        this._shadowsEnabled !== tt && (this._shadowsEnabled = tt, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(tt) {
        this._lightsEnabled !== tt && (this._lightsEnabled = tt, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(tt) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), tt && (this._unObserveActiveCameras = (0, wt.k)(tt, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = tt
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(tt) {
        tt !== this._activeCamera && (this._activeCamera = tt, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return Wb.DefaultMaterialFactory !== Wb._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = Wb.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(tt) {
        this._defaultMaterial = tt
      }
      set texturesEnabled(tt) {
        this._texturesEnabled !== tt && (this._texturesEnabled = tt, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(tt) {
        if (this._frameGraph) return this._frameGraph = tt, void(tt || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = tt, tt && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(tt) {
        this._skeletonsEnabled !== tt && (this._skeletonsEnabled = tt, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = Wb.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const tt of this._transientComponents) tt.register();
          this._transientComponents.length = 0
        }
      }
      cqt(tt) {
        this._components.push(tt), this._transientComponents.push(tt);
        const jt = tt;
        jt.addFromContainer && jt.serialize && this._serializableComponents.push(jt)
      }
      _getComponent(tt) {
        for (const jt of this._components)
          if (jt.name === tt) return jt;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(tt, jt) {
        this._inputManager = new Xt(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new Ft.d(.2, .2, .3, 1), this.onClearColorChangedObservable = new Wt.d, this.ambientColor = new Ft.b(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new Wt.d, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.Dv = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.Zx = new Wt.d, this._onDisposeObserver = null, this.onBeforeRenderObservable = new Wt.d, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new Wt.d, this.onAfterRenderCameraObservable = new Wt.d, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new Wt.d, this.onAfterAnimationsObservable = new Wt.d, this.onBeforeDrawPhaseObservable = new Wt.d, this.onAfterDrawPhaseObservable = new Wt.d, this.onReadyObservable = new Wt.d, this.onBeforeCameraRenderObservable = new Wt.d, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new Wt.d, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new Wt.d, this.onAfterActiveMeshesEvaluationObservable = new Wt.d, this.onBeforeParticlesRenderingObservable = new Wt.d, this.onAfterParticlesRenderingObservable = new Wt.d, this.onDataLoadedObservable = new Wt.d, this.onNewCameraAddedObservable = new Wt.d, this.onCameraRemovedObservable = new Wt.d, this.onNewLightAddedObservable = new Wt.d, this.onLightRemovedObservable = new Wt.d, this.onNewGeometryAddedObservable = new Wt.d, this.onGeometryRemovedObservable = new Wt.d, this.onNewTransformNodeAddedObservable = new Wt.d, this.onTransformNodeRemovedObservable = new Wt.d, this.onNewMeshAddedObservable = new Wt.d, this.onMeshRemovedObservable = new Wt.d, this.onNewSkeletonAddedObservable = new Wt.d, this.onSkeletonRemovedObservable = new Wt.d, this.onNewParticleSystemAddedObservable = new Wt.d, this.onParticleSystemRemovedObservable = new Wt.d, this.onNewAnimationGroupAddedObservable = new Wt.d, this.onAnimationGroupRemovedObservable = new Wt.d, this.onNewMaterialAddedObservable = new Wt.d, this.onNewMultiMaterialAddedObservable = new Wt.d, this.onMaterialRemovedObservable = new Wt.d, this.onMultiMaterialRemovedObservable = new Wt.d, this.onNewTextureAddedObservable = new Wt.d, this.onTextureRemovedObservable = new Wt.d, this.onNewFrameGraphAddedObservable = new Wt.d, this.onFrameGraphRemovedObservable = new Wt.d, this.onNewObjectRendererAddedObservable = new Wt.d, this.onObjectRendererRemovedObservable = new Wt.d, this.onNewPostProcessAddedObservable = new Wt.d, this.onPostProcessRemovedObservable = new Wt.d, this.onNewEffectLayerAddedObservable = new Wt.d, this.onEffectLayerRemovedObservable = new Wt.d, this.onBeforeRenderTargetsRenderObservable = new Wt.d, this.onAfterRenderTargetsRenderObservable = new Wt.d, this.onBeforeStepObservable = new Wt.d, this.onAfterStepObservable = new Wt.d, this.onActiveCameraChanged = new Wt.d, this.onActiveCamerasChanged = new Wt.d, this.onBeforeRenderingGroupObservable = new Wt.d, this.onAfterRenderingGroupObservable = new Wt.d, this.onMeshImportedObservable = new Wt.d, this.onAnimationFileImportedObservable = new Wt.d, this.onEnvironmentTextureChangedObservable = new Wt.d, this.onMeshUnderPointerUpdatedObservable = new Wt.d, this._registeredForLateAnimationBindings = new Dt.d(256), this._pointerPickingConfiguration = new At, this.onPrePointerObservable = new Wt.d, this.onPointerObservable = new Wt.d, this.onPreKeyboardObservable = new Wt.d, this.onKeyboardObservable = new Wt.d, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = Wb.FOGMODE_NONE, this.fogColor = new Ft.b(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.Uy = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new Jt.o(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new Dt.d(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new Et.c, this._activeIndices = new Et.c, this._activeParticles = new Et.c, this._activeBones = new Et.c, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new Dt.g(256), this._processedMaterials = new Dt.g(256), this._renderTargets = new Dt.d(256), this._materialsRenderTargets = new Dt.d(256), this._activeParticleSystems = new Dt.g(256), this._activeSkeletons = new Dt.d(32), this._softwareSkinnedMeshes = new Dt.d(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = Jt.c.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = it.f.Create(), this._beforeClearStage = it.f.Create(), this._beforeRenderTargetClearStage = it.f.Create(), this._gatherRenderTargetsStage = it.f.Create(), this._gatherActiveCameraRenderTargetsStage = it.f.Create(), this._isReadyForMeshStage = it.f.Create(), this._beforeEvaluateActiveMeshStage = it.f.Create(), this._evaluateSubMeshStage = it.f.Create(), this._preActiveMeshStage = it.f.Create(), this._cameraDrawRenderTargetStage = it.f.Create(), this._beforeCameraDrawStage = it.f.Create(), this._beforeRenderTargetDrawStage = it.f.Create(), this._beforeRenderingGroupDrawStage = it.f.Create(), this._beforeRenderingMeshStage = it.f.Create(), this._afterRenderingMeshStage = it.f.Create(), this._afterRenderingGroupDrawStage = it.f.Create(), this._afterCameraDrawStage = it.f.Create(), this._afterCameraPostProcessStage = it.f.Create(), this._afterRenderTargetDrawStage = it.f.Create(), this._afterRenderTargetPostProcessStage = it.f.Create(), this._afterRenderStage = it.f.Create(), this._pointerMoveStage = it.f.Create(), this._pointerDownStage = it.f.Create(), this._pointerUpStage = it.f.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new Wt.d, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const bt = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...jt
        };
        this.defaultCameraLayerMask = bt.defaultCameraLayerMask, this.defaultRenderableLayerMask = bt.defaultRenderableLayerMask, tt = this._engine = tt || zt.d.LastCreatedEngine, bt.virtual ? tt._virtualScenes.push(this) : (zt.d._LastCreatedScene = this, tt.scenes.push(this)), (tt.getCreationOptions().useLargeWorldRendering || jt?.useFloatingOrigin) && ((0, ot.f)(), this._floatingOriginScene = this, ot.c.Hx = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new rt.b(this), nt.d && (this.postProcessManager = new nt.d(this)), (0, Rt.k)() && this.attachControl(), this._createUbo(), Vt.e && (this._imageProcessingConfiguration = new Vt.e), this.setDefaultCandidateProviders(), bt.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = bt.useMaterialMeshMap, this.useClonedMeshMap = bt.useClonedMeshMap, jt && jt.virtual || tt.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(tt) {
        return this._defaultSubMeshCandidates.data = tt.kN, this._defaultSubMeshCandidates.length = tt.kN.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = tt => this._getDefaultSubMeshCandidates(tt), this.getIntersectingSubMeshCandidates = (tt, jt) => this._getDefaultSubMeshCandidates(tt), this.getCollidingSubMeshCandidates = (tt, jt) => this._getDefaultSubMeshCandidates(tt)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(tt) {
        this._inputManager.pointerX = tt
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(tt) {
        this._inputManager.pointerY = tt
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
      isCachedMaterialInvalid(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== jt || this._cachedMaterial !== tt || this._cachedVisibility !== bt
      }
      HI() {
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
      simulatePointerMove(tt, jt) {
        return this._inputManager.simulatePointerMove(tt, jt), this
      }
      simulatePointerDown(tt, jt) {
        return this._inputManager.simulatePointerDown(tt, jt), this
      }
      simulatePointerUp(tt, jt, bt) {
        return this._inputManager.simulatePointerUp(tt, jt, bt), this
      }
      isPointerCaptured() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(tt)
      }
      attachControl() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(tt, jt, bt)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let tt, jt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const bt = this.HI(),
          dt = bt.currentRenderPassId;
        bt.currentRenderPassId = this.activeCamera?.renderPassId ?? dt;
        let qt = !0;
        for (this._pendingData.length > 0 && (qt = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && qt && (qt = this.depthPeelingRenderer.isReady()), jt && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), tt = 0; tt < this.meshes.length; tt++) {
          const dt = this.meshes[tt];
          if (!dt.kN || 0 === dt.kN.length) continue;
          if (!dt.isReady(!0)) {
            qt = !1;
            continue
          }
          const Kt = dt.hasThinInstances || "InstancedMesh" === dt.getClassName() || "InstancedLinesMesh" === dt.getClassName() || bt.getCaps().instancedArrays && dt.instances.length > 0;
          for (let tt = 0, jt = this._isReadyForMeshStage; tt < jt.length; tt++) {
            jt[tt].action(dt, Kt) || (qt = !1)
          }
          if (!jt) continue;
          const Wt = dt.material || this.defaultMaterial;
          if (Wt)
            if (Wt._storeEffectOnSubMeshes)
              for (const tt of dt.kN) {
                const jt = tt.UI();
                jt && jt.hasRenderTargetTextures && null != jt.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(jt) && (this._processedMaterials.push(jt), this._materialsRenderTargets.concatWithNoDuplicate(jt.getRenderTargetTextures()))
              } else Wt.hasRenderTargetTextures && null != Wt.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Wt) && (this._processedMaterials.push(Wt), this._materialsRenderTargets.concatWithNoDuplicate(Wt.getRenderTargetTextures()))
        }
        if (jt) {
          for (tt = 0; tt < this._materialsRenderTargets.length; ++tt) {
            this._materialsRenderTargets.data[tt].isReadyForRendering() || (qt = !1)
          }
          for (tt = 0; tt < this.customRenderTargets.length; ++tt) {
            this.customRenderTargets[tt].isReadyForRendering() || (qt = !1)
          }
        }
        for (tt = 0; tt < this.geometries.length; tt++) {
          2 === this.geometries[tt].delayLoadState && (qt = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const Kt of this.activeCameras) Kt.isReady(!0) || (qt = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (qt = !1));
        for (const Kt of this.Dv) Kt.isReady() || (qt = !1);
        if (this.proceduralTexturesEnabled)
          for (const Kt of this.proceduralTextures) Kt.isReady() || (qt = !1);
        if (this.layers)
          for (const Kt of this.layers) Kt.isReady() || (qt = !1);
        if (this.effectLayers)
          for (const Kt of this.effectLayers) Kt.isLayerReady() || (qt = !1);
        for (const Kt of this._isReadyChecks) Kt.isReady() || (qt = !1);
        return bt.areAllEffectsReady() || (qt = !1), bt.currentRenderPassId = dt, qt
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(tt) {
        this.onBeforeRenderObservable.add(tt)
      }
      unregisterBeforeRender(tt) {
        this.onBeforeRenderObservable.removeCallback(tt)
      }
      registerAfterRender(tt) {
        this.onAfterRenderObservable.add(tt)
      }
      unregisterAfterRender(tt) {
        this.onAfterRenderObservable.removeCallback(tt)
      }
      _executeOnceBeforeRender(tt) {
        const jt = () => {
          tt(), setTimeout((() => {
            this.unregisterBeforeRender(jt)
          }))
        };
        this.registerBeforeRender(jt)
      }
      executeOnceBeforeRender(tt, jt) {
        void 0 !== jt ? setTimeout((() => {
          this._executeOnceBeforeRender(tt)
        }), jt) : this._executeOnceBeforeRender(tt)
      }
      addPendingData(tt) {
        this._pendingData.push(tt)
      }
      removePendingData(tt) {
        const jt = this.isLoading,
          bt = this._pendingData.indexOf(tt); - 1 !== bt && this._pendingData.splice(bt, 1), jt && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(tt) {
        -1 === this._isReadyChecks.indexOf(tt) && this._isReadyChecks.push(tt)
      }
      removeIsReadyCheck(tt) {
        const jt = this._isReadyChecks.indexOf(tt); - 1 !== jt && this._isReadyChecks.splice(jt, 1)
      }
      executeWhenReady(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(tt), null === this._executeWhenReadyTimeoutId && this._checkIsReady(jt)
      }
      async whenReadyAsync() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((jt => {
          this.executeWhenReady((() => {
            jt()
          }), tt)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = Kt.d.Now;
        else if (this.onReadyTimeoutDuration > 0 && Kt.d.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(tt)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(tt)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = Kt.d.Now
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
      setTransformMatrix(tt, jt, bt, dt) {
        this._multiviewSceneUboIsActive = !!(bt && dt && this._multiviewSceneUbo), this._viewUpdateFlag === tt.updateFlag && this._projectionUpdateFlag === jt.updateFlag || (this._viewUpdateFlag = tt.updateFlag, this._projectionUpdateFlag = jt.updateFlag, this._viewMatrix = tt, this._projectionMatrix = jt, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new Jt.c), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? yt.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = yt.d.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(bt, dt) : this._sceneUbo.useUbo && (this._sceneUbo.ajt("viewProjection", this._transformMatrix), this._sceneUbo.ajt("view", this._viewMatrix), this._sceneUbo.ajt("projection", this._projectionMatrix), this._sceneUbo.ajt("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(tt, jt) {
        const bt = "boolean" === typeof jt ? jt : jt?.trackUBOsInFrame,
          dt = new pt.d(this._engine, void 0, !1, tt ?? "xT", void 0, bt);
        return dt.addUniform("viewProjection", 16), dt.addUniform("view", 16), dt.addUniform("projection", 16), dt.addUniform("vEyePosition", 4), dt.addUniform("inverseProjection", 16), dt
      }
      setSceneUniformBuffer(tt) {
        this._sceneUbo = tt, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : Jt.o.ZeroReadOnly
      }
      getUniqueId() {
        return Lt.UniqueId
      }
      YKt(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(tt), tt._resyncLightSources(), tt.parent || tt._addToSceneRootNodes(), qt.e.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(tt)
          })), jt)) {
          const jt = tt.getChildMeshes();
          for (const tt of jt) this.YKt(tt)
        }
      }
      sZ(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = this.meshes.indexOf(tt);
        if (-1 !== bt && (this.meshes.splice(bt, 1), tt.parent || tt._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(tt), this.onMeshRemovedObservable.notifyObservers(tt), jt) {
          const jt = tt.getChildMeshes();
          for (const tt of jt) this.sZ(tt)
        }
        return bt
      }
      addTransformNode(tt) {
        this._blockEntityCollection || tt.Hx() === this && -1 !== tt._indexInSceneTransformNodesArray || (tt._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(tt), tt.parent || tt._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(tt))
      }
      removeTransformNode(tt) {
        const jt = tt._indexInSceneTransformNodesArray;
        if (-1 !== jt) {
          if (jt !== this.transformNodes.length - 1) {
            const tt = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[jt] = tt, tt._indexInSceneTransformNodesArray = jt
          }
          tt._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), tt.parent || tt._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(tt), jt
      }
      removeSkeleton(tt) {
        const jt = this.skeletons.indexOf(tt);
        return -1 !== jt && (this.skeletons.splice(jt, 1), this.onSkeletonRemovedObservable.notifyObservers(tt), this._executeActiveContainerCleanup(this._activeSkeletons)), jt
      }
      removeMorphTargetManager(tt) {
        const jt = this.morphTargetManagers.indexOf(tt);
        return -1 !== jt && this.morphTargetManagers.splice(jt, 1), jt
      }
      removeLight(tt) {
        const jt = this.lights.indexOf(tt);
        if (-1 !== jt) {
          for (const jt of this.meshes) jt._removeLightSource(tt, !1);
          this.lights.splice(jt, 1), this.sortLightsByPriority(), tt.parent || tt._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(tt)
        }
        return jt
      }
      removeCamera(tt) {
        const jt = this.cameras.indexOf(tt);
        if (-1 !== jt && (this.cameras.splice(jt, 1), tt.parent || tt._removeFromSceneRootNodes()), this.activeCameras) {
          const jt = this.activeCameras.indexOf(tt); - 1 !== jt && this.activeCameras.splice(jt, 1)
        }
        return this.activeCamera === tt && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(tt), jt
      }
      removeParticleSystem(tt) {
        const jt = this.Dv.indexOf(tt);
        return -1 !== jt && (this.Dv.splice(jt, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(tt), jt
      }
      removeAnimation(tt) {
        const jt = this.animations.indexOf(tt);
        return -1 !== jt && this.animations.splice(jt, 1), jt
      }
      stopAnimation(tt, jt, bt) {}
      removeAnimationGroup(tt) {
        const jt = this.animationGroups.indexOf(tt);
        return -1 !== jt && this.animationGroups.splice(jt, 1), this.onAnimationGroupRemovedObservable.notifyObservers(tt), jt
      }
      removeMultiMaterial(tt) {
        const jt = this.multiMaterials.indexOf(tt);
        return -1 !== jt && this.multiMaterials.splice(jt, 1), this.onMultiMaterialRemovedObservable.notifyObservers(tt), jt
      }
      removeMaterial(tt) {
        const jt = tt._indexInSceneMaterialArray;
        if (-1 !== jt && jt < this.materials.length) {
          if (jt !== this.materials.length - 1) {
            const tt = this.materials[this.materials.length - 1];
            this.materials[jt] = tt, tt._indexInSceneMaterialArray = jt
          }
          tt._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(tt), jt
      }
      removeActionManager(tt) {
        const jt = this.actionManagers.indexOf(tt);
        return -1 !== jt && this.actionManagers.splice(jt, 1), jt
      }
      removeTexture(tt) {
        const jt = this.textures.indexOf(tt);
        return -1 !== jt && this.textures.splice(jt, 1), this.onTextureRemovedObservable.notifyObservers(tt), jt
      }
      removeFrameGraph(tt) {
        const jt = this.frameGraphs.indexOf(tt);
        return -1 !== jt && this.frameGraphs.splice(jt, 1), this.onFrameGraphRemovedObservable.notifyObservers(tt), jt
      }
      removeObjectRenderer(tt) {
        const jt = this.objectRenderers.indexOf(tt);
        return -1 !== jt && this.objectRenderers.splice(jt, 1), this.onObjectRendererRemovedObservable.notifyObservers(tt), jt
      }
      removePostProcess(tt) {
        const jt = this.postProcesses.indexOf(tt);
        return -1 !== jt && this.postProcesses.splice(jt, 1), this.onPostProcessRemovedObservable.notifyObservers(tt), jt
      }
      removeEffectLayer(tt) {
        const jt = this.effectLayers.indexOf(tt);
        return -1 !== jt && this.effectLayers.splice(jt, 1), this.onEffectLayerRemovedObservable.notifyObservers(tt), jt
      }
      addLight(tt) {
        if (!this._blockEntityCollection) {
          this.lights.push(tt), this.sortLightsByPriority(), tt.parent || tt._addToSceneRootNodes();
          for (const jt of this.meshes) - 1 === jt.lightSources.indexOf(tt) && (jt.lightSources.push(tt), jt._resyncLightSources());
          qt.e.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(tt)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(ft.b.CompareLightsPriority)
      }
      addCamera(tt) {
        this._blockEntityCollection || (this.cameras.push(tt), qt.e.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(tt)
        })), tt.parent || tt._addToSceneRootNodes())
      }
      addSkeleton(tt) {
        this._blockEntityCollection || (this.skeletons.push(tt), qt.e.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(tt)
        })))
      }
      addParticleSystem(tt) {
        this._blockEntityCollection || (this.Dv.push(tt), qt.e.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(tt)
        })))
      }
      addAnimation(tt) {
        this._blockEntityCollection || this.animations.push(tt)
      }
      addAnimationGroup(tt) {
        this._blockEntityCollection || (this.animationGroups.push(tt), qt.e.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(tt)
        })))
      }
      addMultiMaterial(tt) {
        this._blockEntityCollection || (this.multiMaterials.push(tt), qt.e.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(tt)
        })))
      }
      addMaterial(tt) {
        this._blockEntityCollection || tt.Hx() === this && -1 !== tt._indexInSceneMaterialArray || (tt._indexInSceneMaterialArray = this.materials.length, this.materials.push(tt), qt.e.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(tt)
        })))
      }
      addMorphTargetManager(tt) {
        this._blockEntityCollection || this.morphTargetManagers.push(tt)
      }
      addGeometry(tt) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[tt.uniqueId] = this.geometries.length), this.geometries.push(tt))
      }
      addActionManager(tt) {
        this.actionManagers.push(tt)
      }
      addTexture(tt) {
        this._blockEntityCollection || (this.textures.push(tt), this.onNewTextureAddedObservable.notifyObservers(tt))
      }
      addFrameGraph(tt) {
        this.frameGraphs.push(tt), qt.e.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(tt)
        }))
      }
      addObjectRenderer(tt) {
        this.objectRenderers.push(tt), qt.e.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(tt)
        }))
      }
      addPostProcess(tt) {
        this._blockEntityCollection || (this.postProcesses.push(tt), qt.e.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(tt)
        })))
      }
      addEffectLayer(tt) {
        this._blockEntityCollection || (this.effectLayers.push(tt), qt.e.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(tt)
        })))
      }
      switchActiveCamera(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = tt, jt && tt.attachControl())
      }
      setActiveCameraById(tt) {
        const jt = this.getCameraById(tt);
        return jt ? (this.activeCamera = jt, jt) : null
      }
      setActiveCameraByName(tt) {
        const jt = this.getCameraByName(tt);
        return jt ? (this.activeCamera = jt, jt) : null
      }
      getAnimationGroupByName(tt) {
        for (let jt = 0; jt < this.animationGroups.length; jt++)
          if (this.animationGroups[jt].name === tt) return this.animationGroups[jt];
        return null
      }
      _getMaterial(tt, jt) {
        for (let bt = 0; bt < this.materials.length; bt++) {
          const tt = this.materials[bt];
          if (jt(tt)) return tt
        }
        if (tt)
          for (let bt = 0; bt < this.multiMaterials.length; bt++) {
            const tt = this.multiMaterials[bt];
            if (jt(tt)) return tt
          }
        return null
      }
      getMaterialByUniqueID(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(tt, jt)
      }
      getMaterialByUniqueId(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(jt, (jt => jt.uniqueId === tt))
      }
      getMaterialById(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(jt, (jt => jt.id === tt))
      }
      getMaterialByName(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(jt, (jt => jt.name === tt))
      }
      getLastMaterialById(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let bt = this.materials.length - 1; bt >= 0; bt--)
          if (this.materials[bt].id === tt) return this.materials[bt];
        if (jt)
          for (let bt = this.multiMaterials.length - 1; bt >= 0; bt--)
            if (this.multiMaterials[bt].id === tt) return this.multiMaterials[bt];
        return null
      }
      getTextureByUniqueId(tt) {
        for (let jt = 0; jt < this.textures.length; jt++)
          if (this.textures[jt].uniqueId === tt) return this.textures[jt];
        return null
      }
      getTextureByName(tt) {
        for (let jt = 0; jt < this.textures.length; jt++)
          if (this.textures[jt].name === tt) return this.textures[jt];
        return null
      }
      getCameraById(tt) {
        for (let jt = 0; jt < this.cameras.length; jt++)
          if (this.cameras[jt].id === tt) return this.cameras[jt];
        return null
      }
      getCameraByUniqueId(tt) {
        for (let jt = 0; jt < this.cameras.length; jt++)
          if (this.cameras[jt].uniqueId === tt) return this.cameras[jt];
        return null
      }
      getCameraByName(tt) {
        for (let jt = 0; jt < this.cameras.length; jt++)
          if (this.cameras[jt].name === tt) return this.cameras[jt];
        return null
      }
      getBoneById(tt) {
        for (let jt = 0; jt < this.skeletons.length; jt++) {
          const bt = this.skeletons[jt];
          for (let jt = 0; jt < bt.bones.length; jt++)
            if (bt.bones[jt].id === tt) return bt.bones[jt]
        }
        return null
      }
      getBoneByName(tt) {
        for (let jt = 0; jt < this.skeletons.length; jt++) {
          const bt = this.skeletons[jt];
          for (let jt = 0; jt < bt.bones.length; jt++)
            if (bt.bones[jt].name === tt) return bt.bones[jt]
        }
        return null
      }
      getLightByName(tt) {
        for (let jt = 0; jt < this.lights.length; jt++)
          if (this.lights[jt].name === tt) return this.lights[jt];
        return null
      }
      getLightById(tt) {
        for (let jt = 0; jt < this.lights.length; jt++)
          if (this.lights[jt].id === tt) return this.lights[jt];
        return null
      }
      getLightByUniqueId(tt) {
        for (let jt = 0; jt < this.lights.length; jt++)
          if (this.lights[jt].uniqueId === tt) return this.lights[jt];
        return null
      }
      getParticleSystemById(tt) {
        for (let jt = 0; jt < this.Dv.length; jt++)
          if (this.Dv[jt].id === tt) return this.Dv[jt];
        return null
      }
      getGeometryById(tt) {
        for (let jt = 0; jt < this.geometries.length; jt++)
          if (this.geometries[jt].id === tt) return this.geometries[jt];
        return null
      }
      _getGeometryByUniqueId(tt) {
        if (this._geometriesByUniqueId) {
          const jt = this._geometriesByUniqueId[tt];
          if (void 0 !== jt) return this.geometries[jt]
        } else
          for (let jt = 0; jt < this.geometries.length; jt++)
            if (this.geometries[jt].uniqueId === tt) return this.geometries[jt];
        return null
      }
      getFrameGraphByName(tt) {
        for (let jt = 0; jt < this.frameGraphs.length; jt++)
          if (this.frameGraphs[jt].name === tt) return this.frameGraphs[jt];
        return null
      }
      pushGeometry(tt, jt) {
        return !(!jt && this._getGeometryByUniqueId(tt.uniqueId)) && (this.addGeometry(tt), qt.e.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(tt)
        })), !0)
      }
      removeGeometry(tt) {
        let jt;
        if (this._geometriesByUniqueId) {
          if (jt = this._geometriesByUniqueId[tt.uniqueId], void 0 === jt) return !1
        } else if (jt = this.geometries.indexOf(tt), jt < 0) return !1;
        if (jt !== this.geometries.length - 1) {
          const tt = this.geometries[this.geometries.length - 1];
          tt && (this.geometries[jt] = tt, this._geometriesByUniqueId && (this._geometriesByUniqueId[tt.uniqueId] = jt))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[tt.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(tt), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(tt) {
        for (let jt = 0; jt < this.meshes.length; jt++)
          if (this.meshes[jt].id === tt) return this.meshes[jt];
        return null
      }
      getMeshesById(tt) {
        return this.meshes.filter((function(jt) {
          return jt.id === tt
        }))
      }
      getTransformNodeById(tt) {
        for (let jt = 0; jt < this.transformNodes.length; jt++)
          if (this.transformNodes[jt].id === tt) return this.transformNodes[jt];
        return null
      }
      getTransformNodeByUniqueId(tt) {
        for (let jt = 0; jt < this.transformNodes.length; jt++)
          if (this.transformNodes[jt].uniqueId === tt) return this.transformNodes[jt];
        return null
      }
      getTransformNodesById(tt) {
        return this.transformNodes.filter((function(jt) {
          return jt.id === tt
        }))
      }
      getMeshByUniqueId(tt) {
        for (let jt = 0; jt < this.meshes.length; jt++)
          if (this.meshes[jt].uniqueId === tt) return this.meshes[jt];
        return null
      }
      getLastMeshById(tt) {
        for (let jt = this.meshes.length - 1; jt >= 0; jt--)
          if (this.meshes[jt].id === tt) return this.meshes[jt];
        return null
      }
      getLastTransformNodeById(tt) {
        for (let jt = this.transformNodes.length - 1; jt >= 0; jt--)
          if (this.transformNodes[jt].id === tt) return this.transformNodes[jt];
        return null
      }
      getLastEntryById(tt) {
        let jt;
        for (jt = this.meshes.length - 1; jt >= 0; jt--)
          if (this.meshes[jt].id === tt) return this.meshes[jt];
        for (jt = this.transformNodes.length - 1; jt >= 0; jt--)
          if (this.transformNodes[jt].id === tt) return this.transformNodes[jt];
        for (jt = this.cameras.length - 1; jt >= 0; jt--)
          if (this.cameras[jt].id === tt) return this.cameras[jt];
        for (jt = this.lights.length - 1; jt >= 0; jt--)
          if (this.lights[jt].id === tt) return this.lights[jt];
        for (jt = this.skeletons.length - 1; jt >= 0; jt--) {
          const bt = this.skeletons[jt];
          for (let jt = bt.bones.length - 1; jt >= 0; jt--)
            if (bt.bones[jt].id === tt) return bt.bones[jt]
        }
        return null
      }
      getNodeById(tt) {
        const jt = this.getMeshById(tt);
        if (jt) return jt;
        const bt = this.getTransformNodeById(tt);
        if (bt) return bt;
        const dt = this.getLightById(tt);
        if (dt) return dt;
        const qt = this.getCameraById(tt);
        if (qt) return qt;
        const Kt = this.getBoneById(tt);
        return Kt || null
      }
      getNodeByName(tt) {
        const jt = this.getMeshByName(tt);
        if (jt) return jt;
        const bt = this.getTransformNodeByName(tt);
        if (bt) return bt;
        const dt = this.getLightByName(tt);
        if (dt) return dt;
        const qt = this.getCameraByName(tt);
        if (qt) return qt;
        const Kt = this.getBoneByName(tt);
        return Kt || null
      }
      getMeshByName(tt) {
        for (let jt = 0; jt < this.meshes.length; jt++)
          if (this.meshes[jt].name === tt) return this.meshes[jt];
        return null
      }
      getTransformNodeByName(tt) {
        for (let jt = 0; jt < this.transformNodes.length; jt++)
          if (this.transformNodes[jt].name === tt) return this.transformNodes[jt];
        return null
      }
      getLastSkeletonById(tt) {
        for (let jt = this.skeletons.length - 1; jt >= 0; jt--)
          if (this.skeletons[jt].id === tt) return this.skeletons[jt];
        return null
      }
      getSkeletonByUniqueId(tt) {
        for (let jt = 0; jt < this.skeletons.length; jt++)
          if (this.skeletons[jt].uniqueId === tt) return this.skeletons[jt];
        return null
      }
      getSkeletonById(tt) {
        for (let jt = 0; jt < this.skeletons.length; jt++)
          if (this.skeletons[jt].id === tt) return this.skeletons[jt];
        return null
      }
      getSkeletonByName(tt) {
        for (let jt = 0; jt < this.skeletons.length; jt++)
          if (this.skeletons[jt].name === tt) return this.skeletons[jt];
        return null
      }
      getMorphTargetManagerById(tt) {
        for (let jt = 0; jt < this.morphTargetManagers.length; jt++)
          if (this.morphTargetManagers[jt].uniqueId === tt) return this.morphTargetManagers[jt];
        return null
      }
      getMorphTargetById(tt) {
        for (let jt = 0; jt < this.morphTargetManagers.length; ++jt) {
          const bt = this.morphTargetManagers[jt];
          for (let jt = 0; jt < bt.numTargets; ++jt) {
            const dt = bt.getTarget(jt);
            if (dt.id === tt) return dt
          }
        }
        return null
      }
      getMorphTargetByName(tt) {
        for (let jt = 0; jt < this.morphTargetManagers.length; ++jt) {
          const bt = this.morphTargetManagers[jt];
          for (let jt = 0; jt < bt.numTargets; ++jt) {
            const dt = bt.getTarget(jt);
            if (dt.name === tt) return dt
          }
        }
        return null
      }
      getPostProcessByName(tt) {
        for (let jt = 0; jt < this.postProcesses.length; ++jt) {
          const bt = this.postProcesses[jt];
          if (bt.name === tt) return bt
        }
        return null
      }
      isActiveMesh(tt) {
        return -1 !== this._activeMeshes.indexOf(tt)
      }
      get uid() {
        return this._uid || (this._uid = dt.e.RandomId()), this._uid
      }
      addExternalData(tt, jt) {
        return this._externalData || (this._externalData = new Qt), this._externalData.add(tt, jt)
      }
      getExternalData(tt) {
        return this._externalData ? this._externalData.get(tt) : null
      }
      getOrAddExternalDataWithFactory(tt, jt) {
        return this._externalData || (this._externalData = new Qt), this._externalData.getOrAddWithFactory(tt, jt)
      }
      removeExternalData(tt) {
        return this._externalData.remove(tt)
      }
      _evaluateSubMesh(tt, jt, bt, dt) {
        if (dt || tt.isInFrustum(this._frustumPlanes)) {
          for (let dt = 0, qt = this._evaluateSubMeshStage; dt < qt.length; dt++) {
            qt[dt].action(jt, tt)
          }
          const bt = tt.UI();
          null !== bt && void 0 !== bt && (bt.hasRenderTargetTextures && null != bt.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(bt) && (this._processedMaterials.push(bt), this._materialsRenderTargets.concatWithNoDuplicate(bt.getRenderTargetTextures())), this._renderingManager.dispatch(tt, jt, bt))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(tt) {
        this._preventFreeActiveMeshesAndRenderingGroups !== tt && (tt && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = tt)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let tt = 0; tt < this.activeCameras.length; tt++) {
            const jt = this.activeCameras[tt];
            jt && jt._activeMeshes && jt._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let tt = 0; tt < this.textures.length; tt++) {
            const jt = this.textures[tt];
            jt && jt.renderList && jt.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          Kt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const Wt = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const tt of Wt) tt.objectRenderer._freezeActiveMeshes(dt);
          return this._freezeActiveMeshesCancel = (0, qt.g)((() => {
            let tt = !0,
              jt = !0;
            for (const bt of Wt) tt && (tt = bt.objectRenderer._isFrozen), jt && (jt = null !== bt.objectRenderer._freezeActiveMeshesCancel);
            if (tt) return !0;
            if (!jt) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Kt, this._skipEvaluateActiveMeshesCompletely = tt, jt?.()
          }), ((tt, jt) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), jt) {
              const jt = "Scene: Timeout while waiting for meshes to be frozen.";
              bt ? bt(jt) : (jb.d.Error(jt), tt && jb.d.Error(tt))
            } else {
              const jt = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              bt ? bt(jt) : (jb.d.Error(jt), tt && (jb.d.Error(tt), tt.stack && jb.d.Error(tt.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Kt, this._skipEvaluateActiveMeshesCompletely = tt, dt)
              for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._freeze();
            jt && jt()
          } else bt && bt("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let tt = 0; tt < this.meshes.length; tt++) {
          const jt = this.meshes[tt];
          jt._internalAbstractMeshDataInfo && (jt._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const tt = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const jt of tt) jt.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(tt) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => tt.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const tt = this._activeMeshes.length;
            for (let jt = 0; jt < tt; jt++) {
              this._activeMeshes.data[jt].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const tt = this._activeParticleSystems.length;
            for (let jt = 0; jt < tt; jt++) this._activeParticleSystems.data[jt].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let qt = 0, Kt = this._beforeEvaluateActiveMeshStage; qt < Kt.length; qt++) {
          Kt[qt].action()
        }
        const tt = this.getActiveMeshCandidates(),
          jt = tt.length,
          bt = Et.c.Enabled,
          dt = this.customLODSelector;
        for (let qt = 0; qt < jt; qt++) {
          const jt = tt.data[qt],
            Kt = !dt && !jt.Xx && !jt._internalMeshDataInfo?._LODLevels.length;
          let Wt, Dt;
          if ((Kt || (Wt = jt._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Wt ? Wt[1] = -1 : (Wt = [jt, -1], jt._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Wt))), !jt.isBlocked) && (bt && this._totalVertices.addCount(jt.getTotalVertices(), !1), jt.isReady() && jt.isEnabled() && !jt.iJ.hasAZeroComponent)) {
            if (jt.computeWorldMatrix(), jt.actionManager && jt.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(jt), Kt) Dt = jt;
            else if (Dt = dt ? dt(jt, this.activeCamera) : jt.getLOD(this.activeCamera), Wt[0] = Dt, Wt[1] = this._frameId, void 0 === Dt || null === Dt) continue;
            if (Dt !== jt && 0 !== Dt.billboardMode && Dt.computeWorldMatrix(), jt._preActivate(), jt.isVisible && jt.visibility > 0 && 0 !== (jt.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || jt.cI || jt.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(jt), this.activeCamera._activeMeshes.push(jt), Dt !== jt && Dt._activate(this._renderId, !1);
              for (let tt = 0, bt = this._preActiveMeshStage; tt < bt.length; tt++) {
                bt[tt].action(jt)
              }
              jt._activate(this._renderId, !1) && (jt.Xx ? jt._internalAbstractMeshDataInfo._actAsRegularMesh && (Dt = jt) : Dt._internalAbstractMeshDataInfo._onlyForInstances = !1, Dt._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(jt, Dt)), jt._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let tt = 0; tt < this.Dv.length; tt++) {
            const jt = this.Dv[tt];
            if (!jt.isStarted() || !jt.emitter) continue;
            const bt = jt.emitter;
            bt.position && !bt.isEnabled() || (this._activeParticleSystems.push(jt), jt.animate(), this._renderingManager.dispatchParticles(jt))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(tt) {
        this._skeletonsEnabled && tt.skeleton && (this._activeSkeletons.pushNoDuplicate(tt.skeleton) && (tt.skeleton.prepare(), this._activeBones.addCount(tt.skeleton.bones.length, !1)), tt.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(tt) && this.frameGraph && tt.applySkeleton(tt.skeleton))
      }
      _activeMesh(tt, jt) {
        this._prepareSkeleton(jt);
        let bt = tt.JWt || tt.Xx || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || jt.cI;
        if (jt && jt.kN && jt.kN.length > 0) {
          const dt = this.getActiveSubMeshCandidates(jt),
            qt = dt.length;
          bt = bt || 1 === qt;
          for (let Kt = 0; Kt < qt; Kt++) {
            const qt = dt.data[Kt];
            this._evaluateSubMesh(qt, jt, tt, bt)
          }
        }
      }
      updateTransformMatrix(tt) {
        const jt = this.activeCamera;
        if (jt)
          if (jt._renderingMultiview) {
            const bt = jt._rigCameras[0],
              dt = jt._rigCameras[1];
            this.setTransformMatrix(bt.getViewMatrix(), bt.getProjectionMatrix(tt), dt.getViewMatrix(), dt.getProjectionMatrix(tt))
          } else this.setTransformMatrix(jt.getViewMatrix(), jt.getProjectionMatrix(tt))
      }
      _bindFrameBuffer(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (tt && tt._multiviewTexture ? tt._multiviewTexture._bindFrameBuffer() : tt && tt.outputRenderTarget ? tt.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), jt && this._clearFrameBuffer(tt)
      }
      _clearFrameBuffer(tt) {
        if (tt && tt._multiviewTexture);
        else if (tt && tt.outputRenderTarget && !tt._renderingMultiview) {
          const jt = tt.outputRenderTarget;
          jt.onClearObservable.hasObservers() ? jt.onClearObservable.notifyObservers(this._engine) : jt.skipInitialClear || tt.isRightCamera || (this.autoClear && this._engine.clear(jt.clearColor || this._clearColor, !jt._cleared, !0, !0), jt._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (tt && tt._skipRendering) return;
        const qt = this._engine;
        if (this._activeCamera = tt, !this.activeCamera) throw new Error("Active camera not set");
        if (qt.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && bt) {
          let jt = !0;
          tt._renderingMultiview && tt.outputRenderTarget && (jt = tt.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, tt.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), tt._renderingMultiview && tt.outputRenderTarget && (tt.outputRenderTarget.skipInitialClear = jt)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = tt.outputRenderTarget?.renderPassId ?? tt.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let dt = 0; dt < this._softwareSkinnedMeshes.length; dt++) {
          const tt = this._softwareSkinnedMeshes.data[dt];
          tt.applySkeleton(tt.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), tt.customRenderTargets && tt.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(tt.customRenderTargets), jt && jt.customRenderTargets && jt.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(jt.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let dt = 0, Dt = this._gatherActiveCameraRenderTargetsStage; dt < Dt.length; dt++) {
          Dt[dt].action(this._renderTargets)
        }
        let Kt = !1;
        if (this.renderTargetsEnabled) {
          let tt;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            dt.e.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const jt = this.getBoundingBoxRenderer?.();
            for (let bt = 0; bt < this._renderTargets.length; bt++) {
              const dt = this._renderTargets.data[bt];
              if (dt._shouldRender()) {
                this._renderId++;
                const bt = dt.activeCamera && dt.activeCamera !== this.activeCamera;
                jt && !tt && (tt = jt.renderList.length > 0 ? jt.renderList.data.slice() : [], tt.length = jt.renderList.length), dt.render(bt, this.dumpNextRenderTargets), Kt = !0
              }
            }
            jt && tt && (jt.renderList.data = tt, jt.renderList.length = tt.length), dt.e.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const jt = this.getBoundingBoxRenderer?.();
            jt && !tt && (tt = jt.renderList.length > 0 ? jt.renderList.data.slice() : [], tt.length = jt.renderList.length);
            for (let tt = 0, bt = this._cameraDrawRenderTargetStage; tt < bt.length; tt++) {
              Kt = bt[tt].action(this.activeCamera) || Kt
            }
            jt && tt && (jt.renderList.data = tt, jt.renderList.length = tt.length)
          }
          this._intermediateRendering = !1
        }
        Kt && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || tt._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let dt = 0, Dt = this._beforeCameraDrawStage; dt < Dt.length; dt++) {
          Dt[dt].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const Wt = qt.snapshotRendering && 1 === qt.snapshotRenderingMode;
        Wt && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Wt), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let dt = 0, Dt = this._afterCameraDrawStage; dt < Dt.length; dt++) {
          Dt[dt].action(this.activeCamera)
        }
        if (this.postProcessManager && !tt._multiviewTexture) {
          const jt = tt.outputRenderTarget ? tt.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(tt.isIntermediate, jt)
        }
        for (let dt = 0, Dt = this._afterCameraPostProcessStage; dt < Dt.length; dt++) {
          Dt[dt].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === tt.cameraRigMode || tt._renderingMultiview) return tt._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(tt, void 0, jt), void this.onAfterRenderCameraObservable.notifyObservers(tt);
        if (tt._useMultiviewToSingleView) this._renderMultiviewToSingleView(tt);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(tt);
          for (let jt = 0; jt < tt._rigCameras.length; jt++) this._renderForCamera(tt._rigCameras[jt], tt)
        }
        this._activeCamera = tt, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(tt)
      }
      _checkIntersections() {
        for (let tt = 0; tt < this._meshesForIntersections.length; tt++) {
          const jt = this._meshesForIntersections.data[tt];
          if (jt.actionManager)
            for (let tt = 0; jt.actionManager && tt < jt.actionManager.actions.length; tt++) {
              const bt = jt.actionManager.actions[tt];
              if (12 === bt.trigger || 13 === bt.trigger) {
                const tt = bt.getTriggerParameter(),
                  dt = tt.mesh ? tt.mesh : tt,
                  qt = dt.dWt(jt, tt.usePreciseIntersection),
                  Kt = jt._intersectionsInProgress.indexOf(dt);
                qt && -1 === Kt ? 12 === bt.trigger ? (bt._executeCurrent(Tt.CreateNew(jt, void 0, dt)), jt._intersectionsInProgress.push(dt)) : 13 === bt.trigger && jt._intersectionsInProgress.push(dt) : !qt && Kt > -1 && (13 === bt.trigger && bt._executeCurrent(Tt.CreateNew(jt, void 0, dt)), jt.actionManager.hasSpecificTrigger(13, (tt => {
                  const jt = tt.mesh ? tt.mesh : tt;
                  return dt === jt
                })) && 13 !== bt.trigger || jt._intersectionsInProgress.splice(Kt, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(tt) {}
      _animate(tt) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let tt = Math.max(Wb.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Wb.MaxDeltaTime)) + this._timeAccumulator;
          const jt = this._engine.getTimeStep(),
            bt = 1e3 / jt / 1e3;
          let dt = 0;
          const qt = this._engine.getLockstepMaxSteps();
          let Kt = Math.floor(tt / jt);
          for (Kt = Math.min(Kt, qt); tt > 0 && dt < Kt;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = jt * bt, this._animate(jt), this.onAfterAnimationsObservable.notifyObservers(this), this.Uy && this._advancePhysicsEngineStep(jt), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, dt++, tt -= jt;
          this._timeAccumulator = tt < 0 ? 0 : tt
        } else {
          const tt = this.useConstantAnimationDeltaTime ? 16 : Math.max(Wb.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Wb.MaxDeltaTime));
          this._animationRatio = .06 * tt, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.Uy && this._advancePhysicsEngineStep(tt)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(tt) {
        if (tt?.outputRenderTarget && !tt?.isRigCamera && (tt.outputRenderTarget._cleared = !1), tt?.rigCameras?.length)
          for (let jt = 0; jt < tt.rigCameras.length; ++jt) {
            const bt = tt.rigCameras[jt].outputRenderTarget;
            bt && (bt._cleared = !1)
          }
      }
      resetDrawCache(tt) {
        if (this.meshes)
          for (const jt of this.meshes) jt.resetDrawCache(tt)
      }
      _renderWithFrameGraph() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, tt)
          for (const bt of this.cameras)
            if (bt.update(), 0 !== bt.cameraRigMode)
              for (let tt = 0; tt < bt._rigCameras.length; tt++) bt._rigCameras[tt].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(jt)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(tt) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const jt = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), dt.e.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let tt = 0; tt < this._renderTargets.length; tt++) {
            const bt = this._renderTargets.data[tt],
              dt = bt.activeCamera || jt;
            this._renderRenderTarget(bt, dt, !0, this.dumpNextRenderTargets)
          }
          dt.e.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let bt = 0, dt = this._beforeClearStage; bt < dt.length; bt++) {
          dt[bt].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const jt = this.getActiveMeshCandidates(),
            bt = jt.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let tt = 0; tt < bt; tt++) {
                const bt = jt.data[tt];
                bt._internalAbstractMeshDataInfo._wasActiveLastFrame && bt.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const tt = this._activeParticleSystems.length;
              for (let jt = 0; jt < tt; jt++) this._activeParticleSystems.data[jt].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let dt = 0; dt < bt; dt++) {
              const bt = jt.data[dt];
              bt._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, bt.isBlocked || (this._totalVertices.addCount(bt.getTotalVertices(), !1), bt.isReady() && bt.isEnabled() && !bt.iJ.hasAZeroComponent && (bt.computeWorldMatrix(tt), bt.actionManager && bt.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(bt)))
            }
            if (this.particlesEnabled)
              for (let tt = 0; tt < this.Dv.length; tt++) {
                const jt = this.Dv[tt];
                if (!jt.isStarted() || !jt.emitter) continue;
                const bt = jt.emitter;
                bt.position && !bt.isEnabled() || (this._activeParticleSystems.push(jt), jt.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, tt._shouldRender()) {
          if (this._renderId++, this.activeCamera = jt, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), tt.render(bt, dt)
        }
        this._intermediateRendering = !1
      }
      render() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.bM) return;
        const bt = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(tt, jt)
        } finally {
          this._renderingMeshEvaluationDepth = bt
        }
      }
      _renderFrame(tt, jt) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), ot.c.Hx = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const bt of this.activeCameras) this._checkCameraRenderTarget(bt);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), jt || this.animate();
        for (let bt = 0, dt = this._beforeCameraUpdateStage; bt < dt.length; bt++) {
          dt[bt].action()
        }
        if (tt)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let bt = 0; bt < this.activeCameras.length; bt++) {
              const tt = this.activeCameras[bt];
              if (tt.update(), 0 !== tt.cameraRigMode)
                for (let jt = 0; jt < tt._rigCameras.length; jt++) tt._rigCameras[jt].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let bt = 0; bt < this.activeCamera._rigCameras.length; bt++) this.activeCamera._rigCameras[bt].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(tt, jt);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const tt = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            dt.e.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let jt = 0; jt < this.customRenderTargets.length; jt++) {
              const bt = this.customRenderTargets[jt],
                dt = bt.activeCamera || this.activeCamera;
              this._renderRenderTarget(bt, dt, tt !== dt, this.dumpNextRenderTargets)
            }
            dt.e.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = tt?.renderPassId ?? 0, this.activeCamera = tt, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let jt = 0, bt = this._beforeClearStage; jt < bt.length; jt++) {
            bt[jt].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let jt = 0, bt = this._gatherRenderTargetsStage; jt < bt.length; jt++) {
            bt[jt].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let jt = 0; jt < this.activeCameras.length; jt++) this._processSubCameras(this.activeCameras[jt], jt > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let bt = 0, dt = this._afterRenderStage; bt < dt.length; bt++) {
          dt[bt].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let tt = 0; tt < this._toBeDisposed.length; tt++) {
            const jt = this._toBeDisposed[tt];
            jt && jt.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let tt = 0; tt < this.materials.length; tt++) this.materials[tt].freeze()
      }
      unfreezeMaterials() {
        for (let tt = 0; tt < this.materials.length; tt++) this.materials[tt].unfreeze()
      }
      dispose() {
        if (this.bM) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, lt.c)(this.stopAllAnimations)) {
          for (const tt of this._activeAnimatables) tt.onAnimationEndObservable.clear(), tt.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const tt = this._activeRequests.slice();
        for (const Kt of tt) Kt.abort();
        this._activeRequests.length = 0;
        try {
          this.Zx.notifyObservers(this)
        } catch (qt) {
          jb.d.Error("An error occurred while calling onDisposeObservable!", qt)
        }
        this.detachControl();
        const jt = this._engine.getInputElement?.();
        if (jt)
          for (let Kt = 0; Kt < this.cameras.length; Kt++) this.cameras[Kt].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (tt => tt.dispose(!0))), this._disposeList(this.transformNodes, (tt => tt.dispose(!0)));
        const bt = this.cameras;
        this._disposeList(bt), this._disposeList(this.Dv), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let dt = this._engine.scenes.indexOf(this);
        if (dt > -1 && this._engine.scenes.splice(dt, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, ot.g)(), zt.d._LastCreatedScene === this) {
          zt.d._LastCreatedScene = null;
          let tt = zt.d.Instances.length - 1;
          for (; tt >= 0;) {
            const jt = zt.d.Instances[tt];
            if (jt.scenes.length > 0) {
              zt.d._LastCreatedScene = jt.scenes[this._engine.scenes.length - 1];
              break
            }
            tt--
          }
        }
        dt = this._engine._virtualScenes.indexOf(this), dt > -1 && this._engine._virtualScenes.splice(dt, 1), this._engine.wipeCaches(!0), this.Zx.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(tt, jt) {
        const bt = tt.slice(0);
        jt = jt ?? (tt => tt.dispose());
        for (const dt of bt) jt(dt);
        tt.length = 0
      }
      get bM() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let tt = 0; tt < this.meshes.length; tt++) {
          const jt = this.meshes[tt].geometry;
          jt && jt.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const tt of this.textures) {
          tt._buffer && (tt._buffer = null)
        }
      }
      getWorldExtends(tt) {
        const jt = new Jt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          bt = new Jt.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        tt = tt || (() => !0);
        const dt = this.meshes.filter(tt);
        for (const qt of dt) {
          if (qt.computeWorldMatrix(!0), !qt.kN || 0 === qt.kN.length || qt.infiniteDistance) continue;
          const tt = qt.aE(),
            dt = tt.boundingBox.minimumWorld,
            Kt = tt.boundingBox.maximumWorld;
          Jt.o.CheckExtends(dt, jt, bt), Jt.o.CheckExtends(Kt, jt, bt)
        }
        return jt.x === Number.MAX_VALUE ? {
          min: Jt.o.Zero(),
          max: Jt.o.Zero()
        } : {
          min: jt,
          max: bt
        }
      }
      createPickingRay(tt, jt, bt, dt) {
        throw (0, lt.m)("Ray")
      }
      createPickingRayToRef(tt, jt, bt, dt, qt) {
        throw (0, lt.m)("Ray")
      }
      createPickingRayInCameraSpace(tt, jt, bt) {
        throw (0, lt.m)("Ray")
      }
      createPickingRayInCameraSpaceToRef(tt, jt, bt, dt) {
        throw (0, lt.m)("Ray")
      }
      ap(tt, jt, bt, dt, qt, Kt) {
        const Wt = (0, lt.m)("Ray", !0);
        return Wt && jb.d.Warn(Wt), new It.b
      }
      pickWithBoundingInfo(tt, jt, bt, dt, qt) {
        const Kt = (0, lt.m)("Ray", !0);
        return Kt && jb.d.Warn(Kt), new It.b
      }
      pickWithRay(tt, jt, bt, dt) {
        throw (0, lt.m)("Ray")
      }
      multiPick(tt, jt, bt, dt, qt) {
        throw (0, lt.m)("Ray")
      }
      multiPickWithRay(tt, jt, bt) {
        throw (0, lt.m)("Ray")
      }
      setPointerOverMesh(tt, jt, bt) {
        this._inputManager.setPointerOverMesh(tt, jt, bt)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const tt of this.geometries) tt._rebuild();
        for (const tt of this.meshes) tt._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const tt of this._components) tt.rebuild();
        for (const tt of this.Dv) tt.rebuild();
        if (this.spriteManagers)
          for (const tt of this.spriteManagers) tt.rebuild()
      }
      _rebuildTextures() {
        for (const tt of this.textures) tt._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(tt, jt, bt) {
        if (void 0 === jt) return tt;
        const dt = [];
        for (const qt in tt) {
          const Kt = tt[qt];
          Ct.d && Ct.d.MatchesQuery(Kt, jt) && (!bt || bt(Kt)) && dt.push(Kt)
        }
        return dt
      }
      getMeshesByTags(tt, jt) {
        return this._getByTags(this.meshes, tt, jt)
      }
      getCamerasByTags(tt, jt) {
        return this._getByTags(this.cameras, tt, jt)
      }
      getLightsByTags(tt, jt) {
        return this._getByTags(this.lights, tt, jt)
      }
      getMaterialByTags(tt, jt) {
        return this._getByTags(this.materials, tt, jt).concat(this._getByTags(this.multiMaterials, tt, jt))
      }
      getTransformNodesByTags(tt, jt) {
        return this._getByTags(this.transformNodes, tt, jt)
      }
      setRenderingOrder(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(tt, jt, bt, dt)
      }
      setRenderingAutoClearDepthStencil(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(tt, jt, bt, dt)
      }
      getAutoClearDepthStencilSetup(tt) {
        return this._renderingManager.getAutoClearDepthStencilSetup(tt)
      }
      _forceBlockMaterialDirtyMechanism(tt) {
        this._blockMaterialDirtyMechanism = tt
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(tt) {
        this._blockMaterialDirtyMechanism !== tt && (this._blockMaterialDirtyMechanism = tt, tt || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(tt, jt) {
        if (!this._blockMaterialDirtyMechanism)
          for (const bt of this.materials) jt && !jt(bt) || bt.idt(tt)
      }
      _loadFile(tt, jt, bt, dt, qt, Kt, Wt) {
        const Dt = (0, kt.p)(tt, jt, bt, dt ? this.offlineProvider : void 0, qt, Kt, Wt);
        return this._activeRequests.push(Dt), Dt.onCompleteObservable.add((tt => {
          this._activeRequests.splice(this._activeRequests.indexOf(tt), 1)
        })), Dt
      }
      async _loadFileAsync(tt, jt, bt, dt, qt) {
        return await new Promise(((Kt, Wt) => {
          this._loadFile(tt, (tt => {
            Kt(tt)
          }), jt, bt, dt, ((tt, jt) => {
            Wt(jt)
          }), qt)
        }))
      }
      async _loadDelayedFileAsync(tt, jt, bt) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const dt = `${tt}|${jt?"binary":"string"}`;
        let qt = this._delayedFileRequests.get(dt);
        if (!qt) {
          qt = jt ? this._loadFileAsync(tt, void 0, bt, !0) : this._loadFileAsync(tt, void 0, bt, !1);
          const Kt = qt;
          (async () => {
            try {
              await Kt
            } catch {}
            this._delayedFileRequests?.delete(dt)
          })(), this._delayedFileRequests.set(dt, qt)
        }
        return await qt
      }
      _requestFile(tt, jt, bt, dt, qt, Kt, Wt) {
        const Dt = (0, kt.z)(tt, jt, bt, dt ? this.offlineProvider : void 0, qt, Kt, Wt);
        return this._activeRequests.push(Dt), Dt.onCompleteObservable.add((tt => {
          this._activeRequests.splice(this._activeRequests.indexOf(tt), 1)
        })), Dt
      }
      async _requestFileAsync(tt, jt, bt, dt, qt) {
        return await new Promise(((Kt, Wt) => {
          this._requestFile(tt, (tt => {
            Kt(tt)
          }), jt, bt, dt, (tt => {
            Wt(tt)
          }), qt)
        }))
      }
      _readFile(tt, jt, bt, dt, qt) {
        const Kt = (0, kt.r)(tt, jt, bt, dt, qt);
        return this._activeRequests.push(Kt), Kt.onCompleteObservable.add((tt => {
          this._activeRequests.splice(this._activeRequests.indexOf(tt), 1)
        })), Kt
      }
      async _readFileAsync(tt, jt, bt) {
        return await new Promise(((dt, qt) => {
          this._readFile(tt, (tt => {
            dt(tt)
          }), jt, bt, (tt => {
            qt(tt)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, lt.m)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(tt) {
        return this.setActiveCameraById(tt)
      }
      getMaterialByID(tt) {
        return this.getMaterialById(tt)
      }
      getLastMaterialByID(tt) {
        return this.getLastMaterialById(tt)
      }
      getTextureByUniqueID(tt) {
        return this.getTextureByUniqueId(tt)
      }
      getCameraByID(tt) {
        return this.getCameraById(tt)
      }
      getCameraByUniqueID(tt) {
        return this.getCameraByUniqueId(tt)
      }
      getBoneByID(tt) {
        return this.getBoneById(tt)
      }
      getLightByID(tt) {
        return this.getLightById(tt)
      }
      getLightByUniqueID(tt) {
        return this.getLightByUniqueId(tt)
      }
      getParticleSystemByID(tt) {
        return this.getParticleSystemById(tt)
      }
      getGeometryByID(tt) {
        return this.getGeometryById(tt)
      }
      getMeshByID(tt) {
        return this.getMeshById(tt)
      }
      getMeshByUniqueID(tt) {
        return this.getMeshByUniqueId(tt)
      }
      getLastMeshByID(tt) {
        return this.getLastMeshById(tt)
      }
      getMeshesByID(tt) {
        return this.getMeshesById(tt)
      }
      getTransformNodeByID(tt) {
        return this.getTransformNodeById(tt)
      }
      getTransformNodeByUniqueID(tt) {
        return this.getTransformNodeByUniqueId(tt)
      }
      getTransformNodesByID(tt) {
        return this.getTransformNodesById(tt)
      }
      getNodeByID(tt) {
        return this.getNodeById(tt)
      }
      getLastEntryByID(tt) {
        return this.getLastEntryById(tt)
      }
      getLastSkeletonByID(tt) {
        return this.getLastSkeletonById(tt)
      }
    }
    Wb.FOGMODE_NONE = 0, Wb.FOGMODE_EXP = 1, Wb.FOGMODE_EXP2 = 2, Wb.FOGMODE_LINEAR = 3, Wb.MinDeltaTime = 1, Wb.MaxDeltaTime = 1e3, Wb._OriginalDefaultMaterialFactory = Wb.DefaultMaterialFactory;
    let Db = !1;

    function ab() {
      Db || (Db = !0, (0, bb.g)("BABYLON.Scene", Wb))
    }(tj = Wb.prototype).sortActiveAnimatables ?? (tj.sortActiveAnimatables = (0, lt.j)("Scene", "sortActiveAnimatables")), (jj = Wb.prototype).beginWeightedAnimation ?? (jj.beginWeightedAnimation = (0, lt.j)("Scene", "beginWeightedAnimation")), (bj = Wb.prototype).beginAnimation ?? (bj.beginAnimation = (0, lt.j)("Scene", "beginAnimation")), (dj = Wb.prototype).beginHierarchyAnimation ?? (dj.beginHierarchyAnimation = (0, lt.j)("Scene", "beginHierarchyAnimation")), (qj = Wb.prototype).beginDirectAnimation ?? (qj.beginDirectAnimation = (0, lt.j)("Scene", "beginDirectAnimation")), (Kj = Wb.prototype).beginDirectHierarchyAnimation ?? (Kj.beginDirectHierarchyAnimation = (0, lt.j)("Scene", "beginDirectHierarchyAnimation")), (Wj = Wb.prototype).getAnimatableByTarget ?? (Wj.getAnimatableByTarget = (0, lt.j)("Scene", "getAnimatableByTarget")), (Dj = Wb.prototype).getAllAnimatablesByTarget ?? (Dj.getAllAnimatablesByTarget = (0, lt.j)("Scene", "getAllAnimatablesByTarget")), (aj = Wb.prototype).stopAllAnimations ?? (aj.stopAllAnimations = (0, lt.j)("Scene", "stopAllAnimations")), (Qj = Wb.prototype).getSoundByName ?? (Qj.getSoundByName = (0, lt.j)("Scene", "getSoundByName")), (Cj = Wb.prototype).createOrUpdateSelectionOctree ?? (Cj.createOrUpdateSelectionOctree = (0, lt.j)("Scene", "createOrUpdateSelectionOctree")), (Jj = Wb.prototype).createDefaultLight ?? (Jj.createDefaultLight = (0, lt.j)("Scene", "createDefaultLight")), (Vj = Wb.prototype).createDefaultCamera ?? (Vj.createDefaultCamera = (0, lt.j)("Scene", "createDefaultCamera")), (pj = Wb.prototype).createDefaultCameraOrLight ?? (pj.createDefaultCameraOrLight = (0, lt.j)("Scene", "createDefaultCameraOrLight")), (Ij = Wb.prototype).createDefaultSkybox ?? (Ij.createDefaultSkybox = (0, lt.j)("Scene", "createDefaultSkybox")), (Tj = Wb.prototype).createDefaultEnvironment ?? (Tj.createDefaultEnvironment = (0, lt.j)("Scene", "createDefaultEnvironment")), (nj = Wb.prototype).createDefaultVRExperience ?? (nj.createDefaultVRExperience = (0, lt.j)("Scene", "createDefaultVRExperience")), (oj = Wb.prototype).createDefaultXRExperienceAsync ?? (oj.createDefaultXRExperienceAsync = (0, lt.j)("Scene", "createDefaultXRExperienceAsync")), (rj = Wb.prototype).getGlowLayerByName ?? (rj.getGlowLayerByName = (0, lt.j)("Scene", "getGlowLayerByName")), (ij = Wb.prototype).getHighlightLayerByName ?? (ij.getHighlightLayerByName = (0, lt.j)("Scene", "getHighlightLayerByName")), (Rj = Wb.prototype).getSelectionOutlineLayerByName ?? (Rj.getSelectionOutlineLayerByName = (0, lt.j)("Scene", "getSelectionOutlineLayerByName")), (zj = Wb.prototype).removeLensFlareSystem ?? (zj.removeLensFlareSystem = (0, lt.j)("Scene", "removeLensFlareSystem")), (lj = Wb.prototype).addLensFlareSystem ?? (lj.addLensFlareSystem = (0, lt.j)("Scene", "addLensFlareSystem")), (Bj = Wb.prototype).getLensFlareSystemByName ?? (Bj.getLensFlareSystemByName = (0, lt.j)("Scene", "getLensFlareSystemByName")), (Yj = Wb.prototype).getLensFlareSystemByID ?? (Yj.getLensFlareSystemByID = (0, lt.j)("Scene", "getLensFlareSystemByID")), (Nj = Wb.prototype).getLensFlareSystemById ?? (Nj.getLensFlareSystemById = (0, lt.j)("Scene", "getLensFlareSystemById")), (vj = Wb.prototype).getPhysicsEngine ?? (vj.getPhysicsEngine = (0, lt.j)("Scene", "getPhysicsEngine")), (Oj = Wb.prototype).enablePhysics ?? (Oj.enablePhysics = (0, lt.j)("Scene", "enablePhysics")), (Sj = Wb.prototype).disablePhysicsEngine ?? (Sj.disablePhysicsEngine = (0, lt.j)("Scene", "disablePhysicsEngine")), (Mj = Wb.prototype).isPhysicsEnabled ?? (Mj.isPhysicsEnabled = (0, lt.j)("Scene", "isPhysicsEnabled")), (Hj = Wb.prototype).deleteCompoundImpostor ?? (Hj.deleteCompoundImpostor = (0, lt.j)("Scene", "deleteCompoundImpostor")), (cj = Wb.prototype).removeReflectionProbe ?? (cj.removeReflectionProbe = (0, lt.j)("Scene", "removeReflectionProbe")), (sj = Wb.prototype).addReflectionProbe ?? (sj.addReflectionProbe = (0, lt.j)("Scene", "addReflectionProbe")), (mj = Wb.prototype).getBoundingBoxRenderer ?? (mj.getBoundingBoxRenderer = (0, lt.j)("Scene", "getBoundingBoxRenderer")), (ej = Wb.prototype).enableDepthRenderer ?? (ej.enableDepthRenderer = (0, lt.j)("Scene", "enableDepthRenderer")), (Uj = Wb.prototype).disableDepthRenderer ?? (Uj.disableDepthRenderer = (0, lt.j)("Scene", "disableDepthRenderer")), (Gj = Wb.prototype).enableFluidRenderer ?? (Gj.enableFluidRenderer = (0, lt.j)("Scene", "enableFluidRenderer")), (xj = Wb.prototype).disableFluidRenderer ?? (xj.disableFluidRenderer = (0, lt.j)("Scene", "disableFluidRenderer")), (hj = Wb.prototype).enableGeometryBufferRenderer ?? (hj.enableGeometryBufferRenderer = (0, lt.j)("Scene", "enableGeometryBufferRenderer")), (Zj = Wb.prototype).disableGeometryBufferRenderer ?? (Zj.disableGeometryBufferRenderer = (0, lt.j)("Scene", "disableGeometryBufferRenderer")), (Pj = Wb.prototype).enableIblCdfGenerator ?? (Pj.enableIblCdfGenerator = (0, lt.j)("Scene", "enableIblCdfGenerator")), (uj = Wb.prototype).disableIblCdfGenerator ?? (uj.disableIblCdfGenerator = (0, lt.j)("Scene", "disableIblCdfGenerator")), (gj = Wb.prototype).getOutlineRenderer ?? (gj.getOutlineRenderer = (0, lt.j)("Scene", "getOutlineRenderer")), (Xj = Wb.prototype).enablePrePassRenderer ?? (Xj.enablePrePassRenderer = (0, lt.j)("Scene", "enablePrePassRenderer")), (Ej = Wb.prototype).disablePrePassRenderer ?? (Ej.disablePrePassRenderer = (0, lt.j)("Scene", "disablePrePassRenderer")), (Fj = Wb.prototype).enableSubSurfaceForPrePass ?? (Fj.enableSubSurfaceForPrePass = (0, lt.j)("Scene", "enableSubSurfaceForPrePass")), (yj = Wb.prototype).disableSubSurfaceForPrePass ?? (yj.disableSubSurfaceForPrePass = (0, lt.j)("Scene", "disableSubSurfaceForPrePass")), (Lj = Wb.prototype).pickSprite ?? (Lj.pickSprite = (0, lt.j)("Scene", "pickSprite")), (kj = Wb.prototype).pickSpriteWithRay ?? (kj.pickSpriteWithRay = (0, lt.j)("Scene", "pickSpriteWithRay")), (fj = Wb.prototype).multiPickSprite ?? (fj.multiPickSprite = (0, lt.j)("Scene", "multiPickSprite")), (wj = Wb.prototype).multiPickSpriteWithRay ?? (wj.multiPickSpriteWithRay = (0, lt.j)("Scene", "multiPickSpriteWithRay")), (Aj = Wb.prototype).setPointerOverSprite ?? (Aj.setPointerOverSprite = (0, lt.j)("Scene", "setPointerOverSprite")), (tb = Wb.prototype).getPointerOverSprite ?? (tb.getPointerOverSprite = (0, lt.j)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(Wb.prototype, "mainSoundTrack") || Object.defineProperty(Wb.prototype, "mainSoundTrack", (0, lt.f)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(Wb.prototype, "soundTracks") || Object.defineProperty(Wb.prototype, "soundTracks", (0, lt.f)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(Wb.prototype, "audioEnabled") || Object.defineProperty(Wb.prototype, "audioEnabled", (0, lt.f)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(Wb.prototype, "headphone") || Object.defineProperty(Wb.prototype, "headphone", (0, lt.f)("Scene", "headphone")), Object.getOwnPropertyDescriptor(Wb.prototype, "audioListenerPositionProvider") || Object.defineProperty(Wb.prototype, "audioListenerPositionProvider", (0, lt.f)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(Wb.prototype, "audioListenerRotationProvider") || Object.defineProperty(Wb.prototype, "audioListenerRotationProvider", (0, lt.f)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(Wb.prototype, "audioPositioningRefreshRate") || Object.defineProperty(Wb.prototype, "audioPositioningRefreshRate", (0, lt.f)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(Wb.prototype, "selectionOctree") || Object.defineProperty(Wb.prototype, "selectionOctree", (0, lt.f)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(Wb.prototype, "debugLayer") || Object.defineProperty(Wb.prototype, "debugLayer", (0, lt.f)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(Wb.prototype, "gamepadManager") || Object.defineProperty(Wb.prototype, "gamepadManager", (0, lt.f)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(Wb.prototype, "simplificationQueue") || Object.defineProperty(Wb.prototype, "simplificationQueue", (0, lt.f)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(Wb.prototype, "onBeforePhysicsObservable") || Object.defineProperty(Wb.prototype, "onBeforePhysicsObservable", (0, lt.f)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(Wb.prototype, "onAfterPhysicsObservable") || Object.defineProperty(Wb.prototype, "onAfterPhysicsObservable", (0, lt.f)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(Wb.prototype, "reflectionProbes") || Object.defineProperty(Wb.prototype, "reflectionProbes", (0, lt.f)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(Wb.prototype, "forceShowBoundingBoxes") || Object.defineProperty(Wb.prototype, "forceShowBoundingBoxes", (0, lt.f)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(Wb.prototype, "depthPeelingRenderer") || Object.defineProperty(Wb.prototype, "depthPeelingRenderer", (0, lt.f)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(Wb.prototype, "useOrderIndependentTransparency") || Object.defineProperty(Wb.prototype, "useOrderIndependentTransparency", (0, lt.f)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(Wb.prototype, "fluidRenderer") || Object.defineProperty(Wb.prototype, "fluidRenderer", (0, lt.f)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(Wb.prototype, "geometryBufferRenderer") || Object.defineProperty(Wb.prototype, "geometryBufferRenderer", (0, lt.f)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(Wb.prototype, "iblCdfGenerator") || Object.defineProperty(Wb.prototype, "iblCdfGenerator", (0, lt.f)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(Wb.prototype, "prePassRenderer") || Object.defineProperty(Wb.prototype, "prePassRenderer", (0, lt.f)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(Wb.prototype, "subSurfaceConfiguration") || Object.defineProperty(Wb.prototype, "subSurfaceConfiguration", (0, lt.f)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(Wb.prototype, "spriteManagers") || Object.defineProperty(Wb.prototype, "spriteManagers", (0, lt.f)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(Wb.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(Wb.prototype, "onBeforeSpritesRenderingObservable", (0, lt.f)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(Wb.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(Wb.prototype, "onAfterSpritesRenderingObservable", (0, lt.f)("Scene", "onAfterSpritesRenderingObservable"))
  },
  41986: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt,
      f: () => qt
    });
    class dt {}
    dt.NAME_EFFECTLAYER = "EffectLayer", dt.NAME_LAYER = "Layer", dt.NAME_LENSFLARESYSTEM = "LensFlareSystem", dt.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", dt.NAME_PARTICLESYSTEM = "ParticleSystem", dt.NAME_GAMEPAD = "Gamepad", dt.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", dt.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", dt.NAME_PREPASSRENDERER = "PrePassRenderer", dt.NAME_DEPTHRENDERER = "DepthRenderer", dt.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", dt.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", dt.NAME_SPRITE = "Sprite", dt.NAME_SUBSURFACE = "SubSurface", dt.NAME_OUTLINERENDERER = "Outline", dt.NAME_PROCEDURALTEXTURE = "ProceduralTexture", dt.NAME_SHADOWGENERATOR = "ShadowGenerator", dt.NAME_OCTREE = "OKt", dt.NAME_PHYSICSENGINE = "PhysicsEngine", dt.NAME_AUDIO = "Audio", dt.NAME_FLUIDRENDERER = "FluidRenderer", dt.NAME_IBLCDFGENERATOR = "iblCDFGenerator", dt.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", dt.STEP_ISREADYFORMESH_EFFECTLAYER = 0, dt.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, dt.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, dt.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, dt.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, dt.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, dt.STEP_BEFORECAMERADRAW_PREPASS = 0, dt.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, dt.STEP_BEFORECAMERADRAW_LAYER = 2, dt.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, dt.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, dt.STEP_BEFORERENDERINGMESH_PREPASS = 0, dt.STEP_BEFORERENDERINGMESH_OUTLINE = 1, dt.STEP_AFTERRENDERINGMESH_PREPASS = 0, dt.STEP_AFTERRENDERINGMESH_OUTLINE = 1, dt.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, dt.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, dt.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, dt.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, dt.STEP_BEFORECLEAR_PREPASS = 1, dt.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, dt.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, dt.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, dt.STEP_AFTERCAMERADRAW_PREPASS = 0, dt.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, dt.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, dt.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, dt.STEP_AFTERCAMERADRAW_LAYER = 4, dt.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, dt.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, dt.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, dt.STEP_AFTERRENDER_AUDIO = 0, dt.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, dt.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, dt.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, dt.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, dt.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, dt.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, dt.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, dt.STEP_POINTERMOVE_SPRITE = 0, dt.STEP_POINTERDOWN_SPRITE = 0, dt.STEP_POINTERUP_SPRITE = 0;
    class qt extends Array {
      constructor(tt) {
        super(...tt)
      }
      static Create() {
        return Object.create(qt.prototype)
      }
      registerStep(tt, jt, bt) {
        let dt, qt = 0;
        for (; qt < this.length; qt++) {
          if (dt = this[qt].index, tt < dt) break
        }
        this.splice(qt, 0, {
          index: tt,
          component: jt,
          action: bt.bind(jt)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  41802: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt,
      e: () => Dt,
      i: () => dt,
      l: () => qt,
      n: () => Kt
    });

    function dt(tt, jt, bt, dt, qt, Kt) {
      function Wt(tt) {
        if (void 0 !== tt && "function" !== typeof tt) throw new TypeError("Function expected");
        return tt
      }
      for (var Dt, Qt = dt.kind, Ct = "getter" === Qt ? "get" : "setter" === Qt ? "set" : "value", Jt = !jt && tt ? dt.static ? tt : tt.prototype : null, Vt = jt || (Jt ? Object.getOwnPropertyDescriptor(Jt, dt.name) : {}), pt = !1, It = bt.length - 1; It >= 0; It--) {
        var Tt = {};
        for (var nt in dt) Tt[nt] = "access" === nt ? {} : dt[nt];
        for (var nt in dt.access) Tt.access[nt] = dt.access[nt];
        Tt.addInitializer = function(tt) {
          if (pt) throw new TypeError("Cannot add initializers after decoration has completed");
          Kt.push(Wt(tt || null))
        };
        var ot = (0, bt[It])("accessor" === Qt ? {
          get: Vt.get,
          set: Vt.set
        } : Vt[Ct], Tt);
        if ("accessor" === Qt) {
          if (void 0 === ot) continue;
          if (null === ot || "object" !== typeof ot) throw new TypeError("Object expected");
          (Dt = Wt(ot.get)) && (Vt.get = Dt), (Dt = Wt(ot.set)) && (Vt.set = Dt), (Dt = Wt(ot.init)) && qt.unshift(Dt)
        } else(Dt = Wt(ot)) && ("field" === Qt ? qt.unshift(Dt) : Vt[Ct] = Dt)
      }
      Jt && Object.defineProperty(Jt, dt.name, Vt), pt = !0
    }

    function qt(tt, jt, bt) {
      for (var dt = arguments.length > 2, qt = 0; qt < jt.length; qt++) bt = dt ? jt[qt].call(tt, bt) : jt[qt].call(tt);
      return dt ? bt : void 0
    }

    function Kt(tt, jt, bt) {
      return "symbol" === typeof jt && (jt = jt.description ? "[".concat(jt.description, "]") : ""), Object.defineProperty(tt, "name", {
        configurable: !0,
        value: bt ? "".concat(bt, " ", jt) : jt
      })
    }
    Object.create;
    Object.create;

    function Wt(tt, jt, bt, dt) {
      if ("a" === bt && !dt) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof jt ? tt !== jt || !dt : !jt.has(tt)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === bt ? dt : "a" === bt ? dt.call(tt) : dt ? dt.value : jt.get(tt)
    }

    function Dt(tt, jt, bt, dt, qt) {
      if ("m" === dt) throw new TypeError("Private method is not writable");
      if ("a" === dt && !qt) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof jt ? tt !== jt || !qt : !jt.has(tt)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === dt ? qt.call(tt, bt) : qt ? qt.value = bt : jt.set(tt, bt), bt
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);