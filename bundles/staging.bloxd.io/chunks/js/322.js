export const id = 322;
export const ids = [322];
export const modules = {
  44558: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne,
      i: () => fe,
      l: () => re,
      m: () => Ye
    });
    var le = je(44355),
      Me = je(42668),
      ae = je(44487),
      Re = je(44390);
    class ne {
      get mq() {
        return this._isDisposed
      }
      constructor(ee, Qe, je) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ae = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Ye = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          re = arguments.length > 7 ? arguments[7] : void 0,
          oe = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Re.e)(), ee && ee.yE ? this._engine = ee.yE().Dw() : this._engine = ee, this._updatable = je, this._instanced = ne, this._divisor = re || 1, this._label = oe, Qe instanceof le.e ? (this._data = null, this._buffer = Qe) : (this._data = Qe, this._buffer = null), this.byteStride = Ye ? Me : Me * Float32Array.BYTES_PER_ELEMENT, ae || this.create()
      }
      createVertexBuffer(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Re = arguments.length > 6 ? arguments[6] : void 0;
        const ne = ae ? Qe : Qe * Float32Array.BYTES_PER_ELEMENT,
          re = le ? ae ? le : le * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new Ye(this._engine, this, ee, this._updatable, !0, re, void 0 === Me ? this._instanced : Me, ne, je, void 0, void 0, !0, this._divisor || Re)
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
          if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
          Me.d.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(ee) {
        this.create(ee)
      }
      updateDirectly(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ee, le ? Qe : Qe * Float32Array.BYTES_PER_ELEMENT, je ? je * this.byteStride : void 0), this._data = 0 === Qe && void 0 === je ? ee : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class Ye {
      get mq() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(ee) {
        const Qe = 0 != ee;
        this._instanceDivisor = ee, Qe !== this._instanced && (this._instanced = Qe, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const ee = this.getData();
        return ee ? Array.isArray(ee) ? ee.length / (this.byteStride / 4) - this.byteOffset / 4 : (ee.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(ee, Qe, je, le, Me, Re, Ke, ie, Ae, we) {
        let fe, Ne = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Pe = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          me = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          pe = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = ee, "object" === typeof le && null !== le ? (fe = le.updatable ?? !1, Me = le.postponeInternalCreation, Re = le.stride, Ke = le.instanced, ie = le.offset, Ae = le.size, we = le.type, Ne = le.normalized ?? !1, Pe = le.useBytes ?? !1, me = le.divisor ?? 1, pe = le.takeBufferOwnership ?? !1, this._label = le.label) : fe = !!le, Qe instanceof ne ? (this._buffer = Qe, this._ownsBuffer = pe) : (this._buffer = new ne(ee, Qe, fe, Re, Me, Ke, Pe, me, this._label), this._ownsBuffer = !0), this.uniqueId = Ye._Counter++, this._kind = je, void 0 === we) {
          const ee = this.getData();
          this.type = ee ? oe(ee) : Ye.FLOAT
        } else this.type = we;
        const ce = (0, ae.p)(this.type);
        Pe ? (this._size = Ae || (Re ? Re / ce : re(je)), this.byteStride = Re || this._buffer.byteStride || this._size * ce, this.byteOffset = ie || 0) : (this._size = Ae || Re || re(je), this.byteStride = Re ? Re * ce : this._buffer.byteStride || this._size * ce, this.byteOffset = (ie || 0) * ce), this.normalized = Ne, this._instanced = void 0 !== Ke && Ke, this._instanceDivisor = Ke ? me : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(ee) {
        switch (ee) {
          case Ye.BYTE:
            return 0;
          case Ye.UNSIGNED_BYTE:
            return 1;
          case Ye.SHORT:
            return 2;
          case Ye.UNSIGNED_SHORT:
            return 3;
          case Ye.INT:
            return 4;
          case Ye.UNSIGNED_INT:
            return 5;
          case Ye.FLOAT:
            return 6;
          case Ye.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${ee}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (Ye._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(ee, Qe) {
        const je = this.getData();
        return je ? (0, ae.n)(je, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ee, Qe) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, ae.p)(this.type)
      }
      Jae() {
        return this.byteOffset / (0, ae.p)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, ae.p)(this.type) : this._size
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
      updateDirectly(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(ee, Qe, void 0, je), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(ee, Qe) {
        (0, ae.i)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ee, this.normalized, ((ee, je) => {
          for (let le = 0; le < this._size; le++) Qe(ee[le], je + le)
        }))
      }
      _alignBuffer() {}
    }

    function re(ee) {
      switch (ee) {
        case Ye.UVKind:
        case Ye.UV2Kind:
        case Ye.UV3Kind:
        case Ye.UV4Kind:
        case Ye.UV5Kind:
        case Ye.UV6Kind:
          return 2;
        case Ye.NormalKind:
        case Ye.PositionKind:
          return 3;
        case Ye.ColorKind:
        case Ye.ColorInstanceKind:
        case Ye.MatricesIndicesKind:
        case Ye.MatricesIndicesExtraKind:
        case Ye.MatricesWeightsKind:
        case Ye.MatricesWeightsExtraKind:
        case Ye.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + ee + "'")
      }
    }

    function oe(ee) {
      return ee instanceof Int8Array ? Ye.BYTE : ee instanceof Uint8Array ? Ye.UNSIGNED_BYTE : ee instanceof Int16Array ? Ye.SHORT : ee instanceof Uint16Array ? Ye.UNSIGNED_SHORT : ee instanceof Int32Array ? Ye.INT : ee instanceof Uint32Array ? Ye.UNSIGNED_INT : Ye.FLOAT
    }

    function Ke(ee) {
      return (0, ae.p)(ee)
    }

    function ie(ee, Qe, je, le, Me, Re, ne, Ye) {
      (0, ae.i)(ee, Qe, je, le, Me, Re, ne, ((ee, Qe) => {
        for (let je = 0; je < le; je++) Ye(ee[je], Qe + je)
      }))
    }

    function Ae(ee, Qe, je, le, Me, Re, ne, Ye) {
      return (0, ae.n)(ee, Qe, je, le, Me, Re, ne, Ye)
    }
    Ye._Counter = 0, Ye.BYTE = 5120, Ye.UNSIGNED_BYTE = 5121, Ye.SHORT = 5122, Ye.UNSIGNED_SHORT = 5123, Ye.INT = 5124, Ye.UNSIGNED_INT = 5125, Ye.FLOAT = 5126, Ye.HALF_FLOAT = 5131, Ye.PositionKind = "position", Ye.NormalKind = "normal", Ye.TangentKind = "tangent", Ye.UVKind = "uv", Ye.UV2Kind = "uv2", Ye.UV3Kind = "uv3", Ye.UV4Kind = "uv4", Ye.UV5Kind = "uv5", Ye.UV6Kind = "uv6", Ye.ColorKind = "color", Ye.ColorInstanceKind = "instanceColor", Ye.MatricesIndicesKind = "matricesIndices", Ye.MatricesWeightsKind = "matricesWeights", Ye.MatricesIndicesExtraKind = "matricesIndicesExtra", Ye.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let we = !1;

    function fe() {
      we || (we = !0, Ye.DeduceStride = re, Ye.GetDataType = oe, Ye.GetTypeByteLength = Ke, Ye.ForEach = ie, Ye.GetFloatData = Ae)
    }
  },
  44355: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le
    });
    class le {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = le._Counter++
      }
    }
    le._Counter = 0
  },
  44554: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae
    });
    var le = je(40916),
      Me = je(44558);
    class ae {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || Qe && !this.pickedMesh.isVerticesDataPresent(Me.m.NormalKind)) return null;
        let je, ae = this.pickedMesh.xRe();
        0 === ae?.length && (ae = null);
        const Re = le.m.Qf[0],
          ne = le.m.Qf[1],
          Ye = le.m.Qf[2];
        if (Qe) {
          const ee = this.pickedMesh.getVerticesData(Me.m.NormalKind);
          let Qe = ae ? le.q.FromArrayToRef(ee, 3 * ae[3 * this.faceId], Re) : Re.fle(ee[3 * this.faceId * 3], ee[3 * this.faceId * 3 + 1], ee[3 * this.faceId * 3 + 2]),
            re = ae ? le.q.FromArrayToRef(ee, 3 * ae[3 * this.faceId + 1], ne) : ne.fle(ee[3 * (3 * this.faceId + 1)], ee[3 * (3 * this.faceId + 1) + 1], ee[3 * (3 * this.faceId + 1) + 2]),
            oe = ae ? le.q.FromArrayToRef(ee, 3 * ae[3 * this.faceId + 2], Ye) : Ye.fle(ee[3 * (3 * this.faceId + 2)], ee[3 * (3 * this.faceId + 2) + 1], ee[3 * (3 * this.faceId + 2) + 2]);
          Qe = Qe.scale(this.bu), re = re.scale(this.bv), oe = oe.scale(1 - this.bu - this.bv), je = new le.q(Qe.x + re.x + oe.x, Qe.y + re.y + oe.y, Qe.z + re.z + oe.z)
        } else {
          const ee = this.pickedMesh.getVerticesData(Me.m.PositionKind),
            Qe = ae ? le.q.FromArrayToRef(ee, 3 * ae[3 * this.faceId], Re) : Re.fle(ee[3 * this.faceId * 3], ee[3 * this.faceId * 3 + 1], ee[3 * this.faceId * 3 + 2]),
            re = ae ? le.q.FromArrayToRef(ee, 3 * ae[3 * this.faceId + 1], ne) : ne.fle(ee[3 * (3 * this.faceId + 1)], ee[3 * (3 * this.faceId + 1) + 1], ee[3 * (3 * this.faceId + 1) + 2]),
            oe = ae ? le.q.FromArrayToRef(ee, 3 * ae[3 * this.faceId + 2], Ye) : Ye.fle(ee[3 * (3 * this.faceId + 2)], ee[3 * (3 * this.faceId + 2) + 1], ee[3 * (3 * this.faceId + 2) + 2]),
            Ke = Qe.subtract(re),
            ie = oe.subtract(re);
          je = le.q.Cross(Ke, ie)
        }
        const re = (ee, Qe) => {
          if (-1 !== this.thinInstanceIndex) {
            const je = ee._thinInstanceDataStorage.matrixData,
              Me = this.thinInstanceIndex << 4;
            if (je && je.length > Me) {
              const ee = le.m.Matrix[0];
              le.b.FromArrayToRef(je, Me, ee), le.q.TransformNormalToRef(Qe, ee, Qe)
            }
          }
          let je = ee.getWorldMatrix();
          ee.nonUniformScaling && (le.m.Matrix[0].fC(je), je = le.m.Matrix[0], je.setTranslationFromFloats(0, 0, 0), je.invert(), je.transposeToRef(le.m.Matrix[1]), je = le.m.Matrix[1]), le.q.TransformNormalToRef(Qe, je, Qe)
        };
        if (ee && re(this.pickedMesh, je), this.ray) {
          const Qe = le.m.Qf[0].fC(je);
          ee || re(this.pickedMesh, Qe), le.q.Dot(Qe, this.ray.direction) > 0 && je.negateInPlace()
        }
        return je.normalize(), je
      }
      getTextureCoordinates() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Me.m.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(ee)) return null;
        const Qe = this.pickedMesh.xRe();
        if (!Qe) return null;
        const je = this.pickedMesh.getVerticesData(ee);
        if (!je) return null;
        let ae = le.o.FromArray(je, 2 * Qe[3 * this.faceId]),
          Re = le.o.FromArray(je, 2 * Qe[3 * this.faceId + 1]),
          ne = le.o.FromArray(je, 2 * Qe[3 * this.faceId + 2]);
        return ae = ae.scale(this.bu), Re = Re.scale(this.bv), ne = ne.scale(1 - this.bu - this.bv), new le.o(ae.x + Re.x + ne.x, ae.y + Re.y + ne.y)
      }
    }
  },
  44390: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(44273);
    let Me = !1;

    function ae() {
      Me || (Me = !0, le.ThinEngine.prototype.updateDynamicIndexBuffer = function(ee, Qe) {
        let je;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ee), je = ee.is32Bits ? Qe instanceof Uint32Array ? Qe : new Uint32Array(Qe) : Qe instanceof Uint16Array ? Qe : new Uint16Array(Qe), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, je, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, le.ThinEngine.prototype.updateDynamicVertexBuffer = function(ee, Qe, je, le) {
        this.bindArrayBuffer(ee), void 0 === je && (je = 0);
        const Me = Qe.byteLength || Qe.length;
        void 0 === le || le >= Me && 0 === je ? Qe instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, je, new Float32Array(Qe)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, je, Qe) : Qe instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, je, new Float32Array(Qe).subarray(0, le / 4)) : (Qe = ArrayBuffer.isView(Qe) ? new Uint8Array(Qe.buffer, Qe.byteOffset, le) : new Uint8Array(Qe, 0, le), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, je, Qe)), this._resetVertexBufferBinding()
      })
    }
  },
  44365: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    class le {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qe = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = Qe, !ee && (ee = Qe.createTexture(), !ee)) throw new Error("Unable to create webGL texture");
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
  44325: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => me
    });
    var le = je(40942),
      Me = je(44281),
      ae = je(40933),
      Re = je(42668),
      ne = je(40930),
      Ye = je(44334);
    class re {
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
    class oe {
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
        const Qe = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = Qe ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = Qe ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = Qe ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = Qe ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = Qe ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = Qe ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = Qe ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = Qe ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = Qe ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = Qe ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = Qe ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = Qe ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? ee.enable(ee.STENCIL_TEST) : ee.disable(ee.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (ee.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (ee.stencilFuncSeparate(ee.FRONT, this.func, this.funcRef, this.funcMask), ee.stencilFuncSeparate(ee.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (ee.stencilOpSeparate(ee.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), ee.stencilOpSeparate(ee.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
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
    var ie = je(44341),
      Ae = je(44307),
      we = je(44266),
      fe = je(44295),
      Ne = je(44300);

    function Pe(ee, Qe) {
      if (Qe) {
        const {
          requestAnimationFrame: je
        } = Qe;
        if ("function" === typeof je) return je(ee)
      }
      if ((0, fe.j)()) {
        const {
          requestAnimationFrame: je
        } = Qe || window;
        if ("function" === typeof je) return je(ee)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(ee);
      return setTimeout(ee, 16)
    }
    class me {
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
      get kRe() {
        return this._useReverseDepthBuffer
      }
      set kRe(ee) {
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
        if (ee) return this.isNDCHalfZRange ? ee.IS_NDC_HALF_ZRANGE = "" : delete ee.IS_NDC_HALF_ZRANGE, this.kRe ? ee.USE_REVERSE_DEPTHBUFFER = "" : delete ee.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? ee.USE_EXACT_SRGB_CONVERSIONS = "" : delete ee.USE_EXACT_SRGB_CONVERSIONS);
        {
          let ee = "";
          return this.isNDCHalfZRange && (ee += "#define IS_NDC_HALF_ZRANGE"), this.kRe && (ee && (ee += "\n"), ee += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (ee && (ee += "\n"), ee += "#define USE_EXACT_SRGB_CONVERSIONS"), ee
        }
      }
      _rebuildInternalTextures() {
        const ee = this._internalTexturesCache.slice();
        for (const Qe of ee) Qe._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const ee = this._renderTargetWrapperCache.slice();
        for (const Qe of ee) Qe.textures?.some((ee => 15 === ee.source)) || Qe._rebuild()
      }
      _rebuildEffects() {
        for (const ee in this._compiledEffects) {
          const Qe = this._compiledEffects[ee];
          Qe._pipelineContext = null, Qe._prepareEffect()
        }
        Me.c.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        Re.d.Warn(this.name + " context successfully restored."), this.Zw.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(ee) {
        setTimeout((() => {
          this._clearEmptyResources();
          const Qe = this._depthCullingState.depthTest,
            je = this._depthCullingState.depthFunc,
            le = this._depthCullingState.depthMask,
            Me = this._stencilState.stencilTest;
          ee(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = Qe, this._depthCullingState.depthFunc = je, this._depthCullingState.depthMask = le, this._stencilState.stencilTest = Me, this._flagContextRestored()
        }), 0)
      }
      get mq() {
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
            Qe = [ee, ee, ee, ee, ee, ee];
          this._emptyCubeTexture = this.createRawCubeTexture(Qe, 1, 5, 0, !1, !1, 1)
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
        const Qe = this._activeRenderLoops.indexOf(ee);
        Qe >= 0 && (this._activeRenderLoops.splice(Qe, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: ee
            } = this.customAnimationFrameRequester;
            ee && ee(this.customAnimationFrameRequester.jf), delete this.customAnimationFrameRequester.jf
          }
        } else if (0 !== this._frameHandler) {
          const ee = this._frameHandler;
          if (this._frameHandler = 0, (0, fe.j)()) {
            const {
              cancelAnimationFrame: Qe
            } = this.getHostWindow() || window;
            if ("function" === typeof Qe) return Qe(ee)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(ee);
          return clearTimeout(ee)
        }
      }
      eT() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      qK() {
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
        const Qe = ee - this._lastFrameTime;
        return this._lastFrameTime = ee, this._renderAccumulator += Qe, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(ee) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(ee)) {
          let ee = !0;
          (this.mq || !this.renderEvenInBackground && this._windowIsBackground) && (ee = !1), ee && (this.eT(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.qK())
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
      _queueNewFrame(ee, Qe) {
        return Pe(ee, Qe)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.jf = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.jf) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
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
        this._depthCullingState.zOffset = this.kRe ? -ee : ee
      }
      getZOffset() {
        const ee = this._depthCullingState.zOffset;
        return this.kRe ? -ee : ee
      }
      setZOffsetUnits(ee) {
        this._depthCullingState.zOffsetUnits = this.kRe ? -ee : ee
      }
      getZOffsetUnits() {
        const ee = this._depthCullingState.zOffsetUnits;
        return this.kRe ? -ee : ee
      }
      getHostWindow() {
        return (0, fe.j)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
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
        const Qe = this._renderTargetWrapperCache.indexOf(ee); - 1 !== Qe && this._renderTargetWrapperCache.splice(Qe, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(ee, Qe, je) {
        const le = Qe || this.getRenderWidth(),
          Me = je || this.getRenderHeight(),
          ae = ee.x || 0,
          Re = ee.y || 0;
        this._cachedViewport = ee, this._viewport(ae * le, Re * Me, le * ee.width, Me * ee.height)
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
      _createTextureBase(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Ye = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          re = arguments.length > 7 ? arguments[7] : void 0,
          oe = arguments.length > 8 ? arguments[8] : void 0,
          Ke = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          ie = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          Ae = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          fe = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          Ne = arguments.length > 13 ? arguments[13] : void 0,
          Pe = arguments.length > 14 ? arguments[14] : void 0,
          pe = arguments.length > 15 ? arguments[15] : void 0;
        const ce = "data:" === (ee = ee || "").substring(0, 5),
          ve = "blob:" === ee.substring(0, 5),
          Se = ce && -1 !== ee.indexOf(";base64,"),
          he = ie || new we.c(this, 1);
        he !== ie && (he.label = ee.substring(0, 60));
        const Ge = ee;
        !this._transformTextureUrl || Se || ie || Ke || (ee = this._transformTextureUrl(ee)), Ge !== ee && (he._originalUrl = Ge);
        const Fe = ee.lastIndexOf(".");
        let ge = fe || (Fe > -1 ? ee.substring(Fe).toLowerCase() : "");
        ge.indexOf("?") > -1 && (ge = ge.split("?")[0]);
        const te = me.GetCompatibleTextureLoader(ge, Ne);
        le && le.addPendingData(he), he.url = ee, he.generateMipMaps = !Qe, he.samplingMode = Me, he.invertY = je, he._useSRGBBuffer = this._getUseSRGBBuffer(!!pe, Qe), this._doNotHandleContextLost || (he._buffer = Ke);
        let Be = null;
        ne && !ie && (Be = he.onLoadedObservable.add(ne)), ie || this._internalTexturesCache.push(he);
        const ze = (je, ie) => {
          le && le.removePendingData(he), ee === Ge ? (Be && he.onLoadedObservable.remove(Be), ae.b.UseFallbackTexture && ee !== ae.b.FallbackTexture && this._createTextureBase(ae.b.FallbackTexture, Qe, he.invertY, le, Me, null, Ye, re, oe, Ke, he), je = (je || "Unknown error") + (ae.b.UseFallbackTexture ? " - Fallback texture was used" : ""), he.onErrorObservable.notifyObservers({
            message: je,
            exception: ie
          }), Ye && Ye(je, ie)) : (Re.d.Warn(`Failed to load ${ee}, falling back to ${Ge}`), this._createTextureBase(Ge, Qe, he.invertY, le, Me, ne, Ye, re, oe, Ke, he, Ae, fe, Ne, Pe, pe))
        };
        if (te) {
          const Qe = async ee => {
            (await te).loadData(ee, he, ((ee, Qe, je, ae, Re, ne) => {
              ne ? ze("TextureLoader failed to load data") : re(he, ge, le, {
                width: ee,
                height: Qe
              }, he.invertY, !je, ae, (() => (Re(), !1)), Me)
            }), Pe)
          };
          if (Ke) {
            const ee = async ee => {
              try {
                await Qe(ee)
              } catch (je) {
                ze("Failed to parse texture data", je)
              }
            };
            Ke instanceof ArrayBuffer ? ee(new Uint8Array(Ke)) : ArrayBuffer.isView(Ke) ? ee(Ke) : Ye && Ye("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(ee, (async ee => {
            try {
              await Qe(new Uint8Array(ee))
            } catch (je) {
              ze("Failed to parse texture data", je)
            }
          }), void 0, le ? le.offlineProvider : void 0, !0, ((ee, Qe) => {
            ze("Unable to load " + (ee && ee.responseURL, Qe))
          }))
        } else {
          const je = ee => {
            ve && !this._doNotHandleContextLost && (he._buffer = ee), re(he, ge, le, ee, he.invertY, Qe, !1, oe, Me)
          };
          !ce || Se ? Ke && ("string" === typeof Ke.decoding || Ke.close) ? je(Ke) : me._FileToolsLoadImage(ee || "", je, ze, le ? le.offlineProvider : null, Ne, he.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof Ke || Ke instanceof ArrayBuffer || ArrayBuffer.isView(Ke) || Ke instanceof Blob ? me._FileToolsLoadImage(Ke, je, ze, le ? le.offlineProvider : null, Ne, he.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : Ke && je(Ke)
        }
        return he
      }
      _rebuildBuffers() {
        for (const ee of this._uniformBuffers) ee._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, fe.e)() ? document : null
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
      constructor(ee, Qe, je) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new re, this._stencilStateComposer = new oe, this._stencilState = new Ke, this._alphaState = new ie.b(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new le.e, this.onCanvasFocusObservable = new le.e, this.onNewSceneAddedObservable = new le.e, this.onResizeObservable = new le.e, this.onCanvasPointerOutObservable = new le.e, this.onEffectErrorObservable = new le.e, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new le.e, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = ee => this._renderLoop(ee), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new le.e, this.onAfterShaderCompilationObservable = new le.e, this.onBeginFrameObservable = new le.e, this.onEndFrameObservable = new le.e, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new le.e, this.Zw = new le.e, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.sE = new le.e, this.onReleaseEffectsObservable = new le.e, ae.b.Instances.push(this), this.startTime = Ye.d.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, ne.e.SetMatrixPrecision(!!Qe.useLargeWorldRendering || !!Qe.useHighPrecisionMatrix), (0, fe.h)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), Qe.antialias = ee ?? Qe.antialias, Qe.deterministicLockstep = Qe.deterministicLockstep ?? !1, Qe.lockstepMaxSteps = Qe.lockstepMaxSteps ?? 4, Qe.timeStep = Qe.timeStep ?? 1 / 60, Qe.stencil = Qe.stencil ?? !0, this._audioContext = Qe.audioEngineOptions?.audioContext ?? null, this._audioDestination = Qe.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = Qe.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!Qe.doNotHandleContextLost, this._isStencilEnable = !!Qe.stencil, this.useExactSrgbConversions = Qe.useExactSrgbConversions ?? !1, this.canvasTabIndex = Qe.canvasTabIndex ?? this.canvasTabIndex;
        const Me = (0, fe.j)() && window.devicePixelRatio || 1,
          Re = Qe.limitDeviceRatio || Me;
        je = je || Qe.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = je, this._hardwareScalingLevel = je ? 1 / Math.min(Re, Me) : 1, this._lastDevicePixelRatio = Me, this._creationOptions = Qe
      }
      resize() {
        let ee, Qe, je = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const ee = (0, fe.j)() && window.devicePixelRatio || 1,
            Qe = this._lastDevicePixelRatio / ee;
          this._lastDevicePixelRatio = ee, this._hardwareScalingLevel *= Qe
        }
        if ((0, fe.j)() && (0, fe.e)())
          if (this._renderingCanvas) {
            const je = this._renderingCanvas.getBoundingClientRect?.();
            ee = this._renderingCanvas.clientWidth || je?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, Qe = this._renderingCanvas.clientHeight || je?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else ee = window.innerWidth, Qe = window.innerHeight;
        else ee = this._renderingCanvas ? this._renderingCanvas.width : 100, Qe = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(ee / this._hardwareScalingLevel, Qe / this._hardwareScalingLevel, je)
      }
      setSize(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (ee |= 0, Qe |= 0, !je && this._renderingCanvas.width === ee && this._renderingCanvas.height === Qe) return !1;
        if (this._renderingCanvas.width = ee, this._renderingCanvas.height = Qe, this.scenes) {
          for (let ee = 0; ee < this.scenes.length; ee++) {
            const Qe = this.scenes[ee];
            for (let ee = 0; ee < Qe.cameras.length; ee++) {
              Qe.cameras[ee]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe, Ke) {
        throw (0, Ae.m)("engine.rawTexture")
      }
      createRawCubeTexture(ee, Qe, je, le, Me, ae, Re, ne) {
        throw (0, Ae.m)("engine.rawTexture")
      }
      createRawTexture3D(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
        throw (0, Ae.m)("engine.rawTexture")
      }
      createRawTexture2DArray(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe, Ke) {
        throw (0, Ae.m)("engine.rawTexture")
      }
      _sharedInit(ee) {
        this._renderingCanvas = ee
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const ee = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== ee.indexOf("Mobile") || -1 !== ee.indexOf("Mac") && (0, fe.e)() && "ontouchend" in document
        }, this._checkForMobile(), (0, fe.j)() && window.addEventListener("resize", this._checkForMobile))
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
      _createImageBitmapFromSource(ee, Qe) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(ee, Qe) {
        return createImageBitmap(ee, Qe)
      }
      resizeImageBitmap(ee, Qe, je) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(ee) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(ee, Qe) {
        if ("undefined" === typeof document) return new OffscreenCanvas(ee, Qe);
        const je = document.createElement("canvas");
        return je.width = ee, je.height = Qe, je
      }
      createCanvas(ee, Qe) {
        return me._CreateCanvas(ee, Qe)
      }
      static _FileToolsLoadImage(ee, Qe, je, le, Me, ae, Re) {
        if (!Ne.c.loadImage) throw (0, Ae.m)("FileTools");
        return Ne.c.loadImage(ee, Qe, je, le, Me, ae, Re)
      }
      _loadFile(ee, Qe, je, le, Me, ae) {
        const Re = (0, Ne.k)(ee, Qe, je, le, Me, ae);
        return this._activeRequests.push(Re), Re.onCompleteObservable.add((() => {
          const ee = this._activeRequests.indexOf(Re); - 1 !== ee && this._activeRequests.splice(ee, 1)
        })), Re
      }
      static _FileToolsLoadFile(ee, Qe, je, le, Me, ae) {
        if (Ne.c.loadFile) return Ne.c.loadFile(ee, Qe, je, le, Me, ae);
        throw (0, Ae.m)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), Me.c.ResetCache();
        for (const Qe of this._activeRequests) Qe.abort();
        this._boundRenderFunction = null, this.sE.notifyObservers(this), this.sE.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, fe.j)() && window.removeEventListener("resize", this._checkForMobile);
        const ee = ae.b.Instances.indexOf(this);
        ee >= 0 && ae.b.Instances.splice(ee, 1), ae.b.Instances.length || (ae.b.OnEnginesDisposedObservable.notifyObservers(this), ae.b.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(ee) {
        throw (0, Ae.m)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(ee, Qe) {
        for (let je = 0; je < ae.b.Instances.length; je++) {
          const le = ae.b.Instances[je];
          for (let je = 0; je < le.scenes.length; je++) le.scenes[je].markAllMaterialsAsDirty(ee, Qe)
        }
      }
      static GetCompatibleTextureLoader(ee, Qe) {
        return null
      }
    }
    me._RenderPassIdCounter = 0, me._RescalePostProcessFactory = null, me.CollisionsEpsilon = .001, me.QueueNewFrame = Pe
  },
  44284: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    class le {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.ShadersRepository : le.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.ShadersStore : le.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.IncludesShadersStore : le.IncludesShadersStoreWGSL
      }
    }
    le.ShadersRepository = "src/Shaders/", le.ShadersStore = {}, le.IncludesShadersStore = {}, le.ShadersRepositoryWGSL = "src/ShadersWGSL/", le.ShadersStoreWGSL = {}, le.IncludesShadersStoreWGSL = {}
  },
  44297: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ie,
      f: () => pe,
      g: () => we,
      k: () => Ae,
      m: () => fe,
      p: () => me,
      r: () => Ke,
      u: () => re,
      y: () => oe,
      B: () => Ye,
      C: () => ne
    });
    class le {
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
      _fillEffectInformation(ee, Qe, je, le, Me, ae, Re, ne) {
        const Ye = this.engine;
        if (Ye.supportsUniformBuffers)
          for (const oe in Qe) ee.bindUniformBlock(oe, Qe[oe]);
        let re;
        for (this.engine.getUniforms(this, je).forEach(((ee, Qe) => {
            le[je[Qe]] = ee
          })), this._uniforms = le, re = 0; re < Me.length; re++) {
          null == ee.getUniform(Me[re]) && (Me.splice(re, 1), re--)
        }
        Me.forEach(((ee, Qe) => {
          ae[ee] = Qe
        }));
        for (const oe of Ye.getAttributes(this, Re)) ne.push(oe)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(ee, Qe) {
        const je = this._valueCache[ee],
          le = Qe.updateFlag;
        if (void 0 !== je && je === le) return !1;
        const Me = Qe.XRe();
        let ae = this._matrixValueCache[ee];
        if (void 0 !== je && null !== je && void 0 !== ae) {
          let Qe = !0;
          for (let ee = 15; ee >= 0; ee--)
            if (ae[ee] !== Me[ee]) {
              Qe = !1;
              break
            } if (Qe) return this._valueCache[ee] = le, !1
        }
        return void 0 === ae && (ae = this._matrixValueCache[ee] = new Float32Array(16)), ae.set(Me), this._valueCache[ee] = le, !0
      }
      _cacheFloat2(ee, Qe, je) {
        let le = this._valueCache[ee];
        if (!le || 2 !== le.length) return le = [Qe, je], this._valueCache[ee] = le, !0;
        let Me = !1;
        return le[0] !== Qe && (le[0] = Qe, Me = !0), le[1] !== je && (le[1] = je, Me = !0), Me
      }
      _cacheFloat3(ee, Qe, je, le) {
        let Me = this._valueCache[ee];
        if (!Me || 3 !== Me.length) return Me = [Qe, je, le], this._valueCache[ee] = Me, !0;
        let ae = !1;
        return Me[0] !== Qe && (Me[0] = Qe, ae = !0), Me[1] !== je && (Me[1] = je, ae = !0), Me[2] !== le && (Me[2] = le, ae = !0), ae
      }
      _cacheFloat4(ee, Qe, je, le, Me) {
        let ae = this._valueCache[ee];
        if (!ae || 4 !== ae.length) return ae = [Qe, je, le, Me], this._valueCache[ee] = ae, !0;
        let Re = !1;
        return ae[0] !== Qe && (ae[0] = Qe, Re = !0), ae[1] !== je && (ae[1] = je, Re = !0), ae[2] !== le && (ae[2] = le, Re = !0), ae[3] !== Me && (ae[3] = Me, Re = !0), Re
      }
      setInt(ee, Qe) {
        const je = this._valueCache[ee];
        void 0 !== je && je === Qe || this.engine.setInt(this._uniforms[ee], Qe) && (this._valueCache[ee] = Qe)
      }
      setInt2(ee, Qe, je) {
        this._cacheFloat2(ee, Qe, je) && (this.engine.setInt2(this._uniforms[ee], Qe, je) || (this._valueCache[ee] = null))
      }
      setInt3(ee, Qe, je, le) {
        this._cacheFloat3(ee, Qe, je, le) && (this.engine.setInt3(this._uniforms[ee], Qe, je, le) || (this._valueCache[ee] = null))
      }
      setInt4(ee, Qe, je, le, Me) {
        this._cacheFloat4(ee, Qe, je, le, Me) && (this.engine.setInt4(this._uniforms[ee], Qe, je, le, Me) || (this._valueCache[ee] = null))
      }
      setIntArray(ee, Qe) {
        this._valueCache[ee] = null, this.engine.setIntArray(this._uniforms[ee], Qe)
      }
      setIntArray2(ee, Qe) {
        this._valueCache[ee] = null, this.engine.setIntArray2(this._uniforms[ee], Qe)
      }
      setIntArray3(ee, Qe) {
        this._valueCache[ee] = null, this.engine.setIntArray3(this._uniforms[ee], Qe)
      }
      setIntArray4(ee, Qe) {
        this._valueCache[ee] = null, this.engine.setIntArray4(this._uniforms[ee], Qe)
      }
      setUInt(ee, Qe) {
        const je = this._valueCache[ee];
        void 0 !== je && je === Qe || this.engine.setUInt(this._uniforms[ee], Qe) && (this._valueCache[ee] = Qe)
      }
      setUInt2(ee, Qe, je) {
        this._cacheFloat2(ee, Qe, je) && (this.engine.setUInt2(this._uniforms[ee], Qe, je) || (this._valueCache[ee] = null))
      }
      setUInt3(ee, Qe, je, le) {
        this._cacheFloat3(ee, Qe, je, le) && (this.engine.setUInt3(this._uniforms[ee], Qe, je, le) || (this._valueCache[ee] = null))
      }
      setUInt4(ee, Qe, je, le, Me) {
        this._cacheFloat4(ee, Qe, je, le, Me) && (this.engine.setUInt4(this._uniforms[ee], Qe, je, le, Me) || (this._valueCache[ee] = null))
      }
      setUIntArray(ee, Qe) {
        this._valueCache[ee] = null, this.engine.setUIntArray(this._uniforms[ee], Qe)
      }
      setUIntArray2(ee, Qe) {
        this._valueCache[ee] = null, this.engine.setUIntArray2(this._uniforms[ee], Qe)
      }
      setUIntArray3(ee, Qe) {
        this._valueCache[ee] = null, this.engine.setUIntArray3(this._uniforms[ee], Qe)
      }
      setUIntArray4(ee, Qe) {
        this._valueCache[ee] = null, this.engine.setUIntArray4(this._uniforms[ee], Qe)
      }
      setArray(ee, Qe) {
        this._valueCache[ee] = null, this.engine.setArray(this._uniforms[ee], Qe)
      }
      setArray2(ee, Qe) {
        this._valueCache[ee] = null, this.engine.setArray2(this._uniforms[ee], Qe)
      }
      setArray3(ee, Qe) {
        this._valueCache[ee] = null, this.engine.setArray3(this._uniforms[ee], Qe)
      }
      setArray4(ee, Qe) {
        this._valueCache[ee] = null, this.engine.setArray4(this._uniforms[ee], Qe)
      }
      setMatrices(ee, Qe) {
        Qe && (this._valueCache[ee] = null, this.engine.setMatrices(this._uniforms[ee], Qe))
      }
      setMatrix(ee, Qe) {
        this._cacheMatrix(ee, Qe) && (this.engine.setMatrices(this._uniforms[ee], Qe.XRe()) || (this._valueCache[ee] = null))
      }
      setMatrix3x3(ee, Qe) {
        this._valueCache[ee] = null, this.engine.setMatrix3x3(this._uniforms[ee], Qe)
      }
      setMatrix2x2(ee, Qe) {
        this._valueCache[ee] = null, this.engine.setMatrix2x2(this._uniforms[ee], Qe)
      }
      setFloat(ee, Qe) {
        const je = this._valueCache[ee];
        void 0 !== je && je === Qe || this.engine.setFloat(this._uniforms[ee], Qe) && (this._valueCache[ee] = Qe)
      }
      setVector2(ee, Qe) {
        this._cacheFloat2(ee, Qe.x, Qe.y) && (this.engine.setFloat2(this._uniforms[ee], Qe.x, Qe.y) || (this._valueCache[ee] = null))
      }
      setFloat2(ee, Qe, je) {
        this._cacheFloat2(ee, Qe, je) && (this.engine.setFloat2(this._uniforms[ee], Qe, je) || (this._valueCache[ee] = null))
      }
      setVector3(ee, Qe) {
        this._cacheFloat3(ee, Qe.x, Qe.y, Qe.z) && (this.engine.setFloat3(this._uniforms[ee], Qe.x, Qe.y, Qe.z) || (this._valueCache[ee] = null))
      }
      setFloat3(ee, Qe, je, le) {
        this._cacheFloat3(ee, Qe, je, le) && (this.engine.setFloat3(this._uniforms[ee], Qe, je, le) || (this._valueCache[ee] = null))
      }
      setVector4(ee, Qe) {
        this._cacheFloat4(ee, Qe.x, Qe.y, Qe.z, Qe.w) && (this.engine.setFloat4(this._uniforms[ee], Qe.x, Qe.y, Qe.z, Qe.w) || (this._valueCache[ee] = null))
      }
      setQuaternion(ee, Qe) {
        this._cacheFloat4(ee, Qe.x, Qe.y, Qe.z, Qe.w) && (this.engine.setFloat4(this._uniforms[ee], Qe.x, Qe.y, Qe.z, Qe.w) || (this._valueCache[ee] = null))
      }
      setFloat4(ee, Qe, je, le, Me) {
        this._cacheFloat4(ee, Qe, je, le, Me) && (this.engine.setFloat4(this._uniforms[ee], Qe, je, le, Me) || (this._valueCache[ee] = null))
      }
      setColor3(ee, Qe) {
        this._cacheFloat3(ee, Qe.r, Qe.g, Qe.b) && (this.engine.setFloat3(this._uniforms[ee], Qe.r, Qe.g, Qe.b) || (this._valueCache[ee] = null))
      }
      setColor4(ee, Qe, je) {
        this._cacheFloat4(ee, Qe.r, Qe.g, Qe.b, je) && (this.engine.setFloat4(this._uniforms[ee], Qe.r, Qe.g, Qe.b, je) || (this._valueCache[ee] = null))
      }
      setDirectColor4(ee, Qe) {
        this._cacheFloat4(ee, Qe.r, Qe.g, Qe.b, Qe.a) && (this.engine.setFloat4(this._uniforms[ee], Qe.r, Qe.g, Qe.b, Qe.a) || (this._valueCache[ee] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var Me = je(44300);
    const ae = new WeakMap,
      Re = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function ne(ee) {
      let Qe = ae.get(ee);
      if (!Qe) {
        if (!ee) return Re;
        Qe = {
          _webGLVersion: ee.TEXTURE_BINDING_3D ? 2 : 1,
          _context: ee,
          parallelShaderCompile: ee.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, ae.set(ee, Qe)
      }
      return Qe
    }

    function Ye(ee) {
      ae.delete(ee)
    }

    function re(ee, Qe, je, le, Me, ae) {
      const Re = ne(le);
      ae || (ae = Re._createShaderProgramInjection ?? ie);
      return ae(ee, Pe(Qe, "vertex", le, Re._contextWasLost), Pe(je, "fragment", le, Re._contextWasLost), le, Me, Re.validateShaderPrograms)
    }

    function oe(ee, Qe, je, le, Me) {
      let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Re = arguments.length > 6 ? arguments[6] : void 0;
      const Ye = ne(Me);
      Re || (Re = Ye._createShaderProgramInjection ?? ie);
      const re = Ye._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return Re(ee, Ne(Qe, "vertex", le, re, Me, Ye._contextWasLost), Ne(je, "fragment", le, re, Me, Ye._contextWasLost), Me, ae, Ye.validateShaderPrograms)
    }

    function Ke(ee, Qe) {
      const je = new le,
        Me = ne(ee);
      return Me.parallelShaderCompile && !Me.disableParallelShaderCompile && (je.isParallelCompiled = !0), je.context = Me._context, je
    }

    function ie(ee, Qe, je, le) {
      let Me = arguments.length > 5 ? arguments[5] : void 0;
      const ae = le.createProgram();
      if (ee.program = ae, !ae) throw new Error("Unable to create program");
      return le.attachShader(ae, Qe), le.attachShader(ae, je), le.linkProgram(ae), ee.context = le, ee.vertexShader = Qe, ee.fragmentShader = je, ee.isParallelCompiled || we(ee, le, Me), ae
    }

    function Ae(ee, Qe, je) {
      const le = ee;
      if (le._isDisposed) return !1;
      const Me = ne(Qe);
      return !!(Me && Me.parallelShaderCompile && Me.parallelShaderCompile.COMPLETION_STATUS_KHR && le.program && Qe.getProgramParameter(le.program, Me.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (we(le, Qe, je), !0)
    }

    function we(ee, Qe, je) {
      const le = ee.context,
        Me = ee.vertexShader,
        ae = ee.fragmentShader,
        Re = ee.program;
      if (!le.getProgramParameter(Re, le.LINK_STATUS)) {
        if (!Qe.getShaderParameter(Me, Qe.COMPILE_STATUS)) {
          const je = Qe.getShaderInfoLog(Me);
          if (je) throw ee.vertexCompilationError = je, new Error("VERTEX SHADER " + je)
        }
        if (!Qe.getShaderParameter(ae, Qe.COMPILE_STATUS)) {
          const je = Qe.getShaderInfoLog(ae);
          if (je) throw ee.fragmentCompilationError = je, new Error("FRAGMENT SHADER " + je)
        }
        const je = le.getProgramInfoLog(Re);
        if (je) throw ee.programLinkError = je, new Error(je)
      }
      if (je) {
        le.validateProgram(Re);
        if (!le.getProgramParameter(Re, le.VALIDATE_STATUS)) {
          const Qe = le.getProgramInfoLog(Re);
          if (Qe) throw ee.programValidationError = Qe, new Error(Qe)
        }
      }
      le.deleteShader(Me), le.deleteShader(ae), ee.vertexShader = void 0, ee.fragmentShader = void 0, ee.onCompiled && (ee.onCompiled(), ee.onCompiled = void 0)
    }

    function fe(ee, Qe, je, le, Me, ae, Re, Ye, Ke) {
      let ie = arguments.length > 10 ? arguments[10] : void 0,
        Ae = arguments.length > 11 ? arguments[11] : void 0,
        we = arguments.length > 12 ? arguments[12] : void 0;
      const fe = ne(ee.context);
      Ae || (Ae = fe.createRawShaderProgramInjection ?? re), we || (we = fe.createShaderProgramInjection ?? oe);
      const Ne = ee;
      Ne.program = le ? Ae(Ne, Qe, je, Ne.context, Ke) : we(Ne, Qe, je, Ye, Ne.context, Ke), Ne.program.__SPECTOR_rebuildProgram = Re, ie()
    }

    function Ne(ee, Qe, je, le, ae, Re) {
      return Pe((0, Me.e)(ee, je, le), Qe, ae, Re)
    }

    function Pe(ee, Qe, je, le) {
      const Me = je.createShader("vertex" === Qe ? je.VERTEX_SHADER : je.FRAGMENT_SHADER);
      if (!Me) {
        let ee, Me = je.NO_ERROR;
        for (;
          (ee = je.getError()) !== je.NO_ERROR;) Me = ee;
        throw new Error(`Something went wrong while creating a gl ${Qe} shader object. gl error=${Me}, gl isContextLost=${je.isContextLost()}, _contextWasLost=${le}`)
      }
      return je.shaderSource(Me, ee), je.compileShader(Me), Me
    }

    function me(ee, Qe) {
      Qe.useProgram(ee)
    }

    function pe(ee, Qe) {
      const je = ee;
      if (!je.isParallelCompiled) return void Qe(ee);
      const le = je.onCompiled;
      je.onCompiled = () => {
        le?.(), Qe(ee)
      }
    }
  },
  44273: (ee, Qe, je) => {
    je.d(Qe, {
      ThinEngine: () => ve
    });
    var le = je(44281),
      Me = je(44297),
      ae = je(44325),
      Re = je(44346),
      ne = je(42668),
      Ye = je(44295);
    class re {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(ee, Qe, je, le, Me) {
        if (Me.drawBuffersExtensionDisabled) {
          const Qe = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          ee = ee.replace(Qe, "")
        }
        return ee
      }
    }
    const oe = /(flat\s)?\s*varying\s*.*/;
    class Ke {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(ee) {
        return ee.replace("attribute", "in")
      }
      varyingCheck(ee, Qe) {
        return oe.test(ee)
      }
      varyingProcessor(ee, Qe) {
        return ee.replace("varying", Qe ? "in" : "out")
      }
      postProcessor(ee, Qe, je) {
        const le = -1 !== ee.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (ee = (ee = ee.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), je) {
          const je = -1 !== ee.search(/layout *\(location *= *0\) *out/g),
            Me = -1 !== Qe.indexOf("#define DUAL_SOURCE_BLENDING"),
            ae = Me ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          Me && (ee = "#extension GL_EXT_blend_func_extended : require\n" + ee), ee = (ee = (ee = (ee = (ee = (ee = (ee = ee.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (le || je ? "" : ae) + "void main(")
        } else {
          Qe.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (ee = "invariant gl_Position;\n" + ee);
          if (-1 !== Qe.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + ee
        }
        return ee
      }
    }
    var ie = je(44353),
      Ae = je(44362),
      we = je(44365),
      fe = je(44266),
      Ne = je(44300),
      Pe = je(44289),
      me = je(44369),
      pe = je(44341);
    class ce {}
    class ve extends ae.c {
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
        return le.c.ShadersRepository
      }
      static set ShadersRepository(ee) {
        le.c.ShadersRepository = ee
      }
      get supportsUniformBuffers() {
        return this.Lf > 1 && !this.disableUniformBuffers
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
      constructor(ee, Qe, je, le) {
        if (je = je || {}, super(Qe ?? je.antialias, je, le), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !ee) return;
        let ae;
        if (ee.getContext) {
          if (ae = ee, void 0 === je.preserveDrawingBuffer && (je.preserveDrawingBuffer = !1), void 0 === je.xrCompatible && (je.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const ee = navigator.userAgent;
            for (const Qe of ve.ExceptionList) {
              const le = Qe.key,
                Me = Qe.targets;
              if (new RegExp(le).test(ee)) {
                if (Qe.capture && Qe.captureConstraint) {
                  const je = Qe.capture,
                    le = Qe.captureConstraint,
                    Me = new RegExp(je).exec(ee);
                  if (Me && Me.length > 0) {
                    if (parseInt(Me[Me.length - 1]) >= le) continue
                  }
                }
                for (const ee of Me) switch (ee) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    je.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, Me.B)(this._gl)
            } : (this._onContextLost = ee => {
              ee.preventDefault(), this._contextWasLost = !0, (0, Me.B)(this._gl), ne.d.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, ae.addEventListener("webglcontextrestored", this._onContextRestored, !1), je.powerPreference = je.powerPreference || "high-performance"), ae.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (je.xrCompatible = !1), !je.disableWebGL2Support) try {
            this._gl = ae.getContext("webgl2", je) || ae.getContext("experimental-webgl2", je), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (oe) {}
          if (!this._gl) {
            if (!ae) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = ae.getContext("webgl", je) || ae.getContext("experimental-webgl", je)
            } catch (oe) {
              throw new Error("WebGL not supported", {
                cause: oe
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = ee, ae = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const Qe = this._gl.getContextAttributes();
          Qe && (je.stencil = Qe.stencil)
        }
        this._sharedInit(ae), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== je.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = je.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let Me = 0; Me < this._caps.maxVertexAttribs; Me++) this._currentBufferPointers[Me] = new ce;
        this._shaderProcessor = this.Lf > 1 ? new Ke : new re;
        const Re = `Babylon.js v${ve.Version}`;
        ne.d.Log(Re + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Re);
        const Ye = (0, Me.C)(this._gl);
        Ye.validateShaderPrograms = this.validateShaderPrograms, Ye.parallelShaderCompile = this._caps.parallelShaderCompile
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
        const Qe = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!Qe, this._alphaState = new pe.b(this._caps.blendParametersPerTarget), Qe && (this._gl.blendEquationSeparateIndexed = Qe.blendEquationSeparateiOES.bind(Qe), this._gl.blendEquationIndexed = Qe.blendEquationiOES.bind(Qe), this._gl.blendFuncSeparateIndexed = Qe.blendFuncSeparateiOES.bind(Qe), this._gl.blendFuncIndexed = Qe.blendFunciOES.bind(Qe), this._gl.colorMaskIndexed = Qe.colorMaskiOES.bind(Qe), this._gl.disableIndexed = Qe.disableiOES.bind(Qe), this._gl.enableIndexed = Qe.enableiOES.bind(Qe)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const ee = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== ee) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = ee.drawBuffersWEBGL.bind(ee), this._caps.maxDrawBuffers = this._gl.getParameter(ee.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let Qe = 0; Qe < 16; Qe++) this._gl["COLOR_ATTACHMENT" + Qe + "_WEBGL"] = ee["COLOR_ATTACHMENT" + Qe + "_WEBGL"]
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
            Qe = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (ee && Qe && (this._caps.highPrecisionShaderSupported = 0 !== ee.precision && 0 !== Qe.precision, this._caps.shaderFloatPrecision = Math.min(ee.precision, Qe.precision)), !this._shouldUseHighPrecisionShader) {
            const ee = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              Qe = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            ee && Qe && (this._caps.shaderFloatPrecision = Math.min(ee.precision, Qe.precision))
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
        for (let je = 0; je < this._maxSimultaneousTextures; je++) this._nextFreeTextureSlots.push(je);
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
      get Lf() {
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
      clear(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const ae = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = ae;
        let Re = 0;
        if (Qe && ee) {
          let Qe = !0;
          if (this._currentRenderTarget) {
            const je = this._currentRenderTarget.texture?.format;
            if (void 0 !== je && (0, me.g)(je)) {
              const je = this._currentRenderTarget.texture?.type;
              void 0 !== je && (0, me.h)(je) ? (ve._TempClearColorUint32[0] = 255 * ee.r, ve._TempClearColorUint32[1] = 255 * ee.g, ve._TempClearColorUint32[2] = 255 * ee.b, ve._TempClearColorUint32[3] = 255 * ee.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, ve._TempClearColorUint32), Qe = !1) : (ve._TempClearColorInt32[0] = 255 * ee.r, ve._TempClearColorInt32[1] = 255 * ee.g, ve._TempClearColorInt32[2] = 255 * ee.b, ve._TempClearColorInt32[3] = 255 * ee.a, this._gl.clearBufferiv(this._gl.COLOR, 0, ve._TempClearColorInt32), Qe = !1)
            }
          }
          Qe && (this._gl.clearColor(ee.r, ee.g, ee.b, void 0 !== ee.a ? ee.a : 1), Re |= this._gl.COLOR_BUFFER_BIT)
        }
        je && (this.kRe ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), Re |= this._gl.DEPTH_BUFFER_BIT), le && (this._gl.clearStencil(Me), Re |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(Re)
      }
      _clearColorAttachment(ee, Qe, je, le) {
        if ((0, me.g)(je)) {
          const je = (0, me.h)(le),
            Me = je ? ve._TempClearColorUint32 : ve._TempClearColorInt32;
          return Me[0] = Qe.r, Me[1] = Qe.g, Me[2] = Qe.b, Me[3] = Qe.a, void(je ? this._gl.clearBufferuiv(this._gl.COLOR, ee, Me) : this._gl.clearBufferiv(this._gl.COLOR, ee, Me))
        }
        ve._TempClearColorFloat32[0] = Qe.r, ve._TempClearColorFloat32[1] = Qe.g, ve._TempClearColorFloat32[2] = Qe.b, ve._TempClearColorFloat32[3] = Qe.a, this._gl.clearBufferfv(this._gl.COLOR, ee, ve._TempClearColorFloat32)
      }
      _viewport(ee, Qe, je, le) {
        ee === this._viewportCached.x && Qe === this._viewportCached.y && je === this._viewportCached.z && le === this._viewportCached.w || (this._viewportCached.x = ee, this._viewportCached.y = Qe, this._viewportCached.z = je, this._viewportCached.w = le, this._gl.viewport(ee, Qe, je, le))
      }
      qK() {
        super.qK(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = arguments.length > 3 ? arguments[3] : void 0,
          Me = arguments.length > 4 ? arguments[4] : void 0,
          ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Ye = ee;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ee, this._integerMRTAttachmentsMask = !ee.isMulti && ee.texture && (0, me.g)(ee.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(Ye._framebuffer);
        const re = this._gl;
        ee.isMulti || (ee.is2DArray || ee.is3D ? (re.framebufferTextureLayer(re.FRAMEBUFFER, re.COLOR_ATTACHMENT0, ee.texture._hardwareTexture?.underlyingResource, ae, Re), Ye._currentLOD = ae) : ee.isCube ? re.framebufferTexture2D(re.FRAMEBUFFER, re.COLOR_ATTACHMENT0, re.TEXTURE_CUBE_MAP_POSITIVE_X + Qe, ee.texture._hardwareTexture?.underlyingResource, ae) : Ye._currentLOD !== ae && (re.framebufferTexture2D(re.FRAMEBUFFER, re.COLOR_ATTACHMENT0, re.TEXTURE_2D, ee.texture._hardwareTexture?.underlyingResource, ae), Ye._currentLOD = ae));
        const oe = ee._depthStencilTexture;
        if (oe) {
          ee.is3D && (ee.texture.width === oe.width && ee.texture.height === oe.height && ee.texture.depth === oe.depth || ne.d.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const je = ee._depthStencilTextureWithStencil ? re.DEPTH_STENCIL_ATTACHMENT : re.DEPTH_ATTACHMENT;
          ee.is2DArray || ee.is3D ? re.framebufferTextureLayer(re.FRAMEBUFFER, je, oe._hardwareTexture?.underlyingResource, ae, Re) : ee.isCube ? re.framebufferTexture2D(re.FRAMEBUFFER, je, re.TEXTURE_CUBE_MAP_POSITIVE_X + Qe, oe._hardwareTexture?.underlyingResource, ae) : re.framebufferTexture2D(re.FRAMEBUFFER, je, re.TEXTURE_2D, oe._hardwareTexture?.underlyingResource, ae)
        }
        Ye._MSAAFramebuffer && this._bindUnboundFramebuffer(Ye._MSAAFramebuffer), this._cachedViewport && !Me ? this.setViewport(this._cachedViewport, je, le) : (je || (je = ee.width, ae && (je /= Math.pow(2, ae))), le || (le = ee.height, ae && (le /= Math.pow(2, ae))), this._viewport(0, 0, je, le)), this.wipeCaches()
      }
      setStateCullFaceType(ee, Qe) {
        const je = this.cullBackFaces ?? ee ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== je || Qe) && (this._depthCullingState.cullFace = je)
      }
      setState(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Me = arguments.length > 4 ? arguments[4] : void 0,
          ae = arguments.length > 5 ? arguments[5] : void 0,
          Re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== ee || je) && (this._depthCullingState.cull = ee), this.setStateCullFaceType(Me, je), this.setZOffset(Qe), this.setZOffsetUnits(Re);
        const ne = le ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== ne || je) && (this._depthCullingState.frontFace = ne), this._stencilStateComposer.stencilMaterial = ae
      }
      _resolveAndGenerateMipMapsFramebuffer(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ee.disableAutomaticMSAAResolve || (ee.isMulti ? this.resolveMultiFramebuffer(ee) : this.resolveFramebuffer(ee)), Qe || (ee.isMulti ? this.generateMipMapsMultiFramebuffer(ee) : this.generateMipMapsFramebuffer(ee))
      }
      _bindUnboundFramebuffer(ee) {
        this._currentFramebuffer !== ee && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, ee), this._currentFramebuffer = ee)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(ee) {
        const Qe = this._getTextureTarget(ee);
        this._bindTextureDirectly(Qe, ee, !0), this._gl.generateMipmap(Qe), this._bindTextureDirectly(Qe, null)
      }
      unBindFramebuffer(ee, Qe, je) {
        const le = ee;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(ee, Qe), je && (le._MSAAFramebuffer && this._bindUnboundFramebuffer(le._framebuffer), je()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(ee) {
        ee.isMulti || !ee.texture?.generateMipMaps || ee.isCube || this.generateMipmaps(ee.texture)
      }
      resolveFramebuffer(ee) {
        const Qe = ee,
          je = this._gl;
        if (!Qe._MSAAFramebuffer || Qe.isMulti) return;
        let le = Qe.resolveMSAAColors ? je.COLOR_BUFFER_BIT : 0;
        le |= Qe._generateDepthBuffer && Qe.resolveMSAADepth ? je.DEPTH_BUFFER_BIT : 0, le |= Qe._generateStencilBuffer && Qe.resolveMSAAStencil ? je.STENCIL_BUFFER_BIT : 0, je.bindFramebuffer(je.READ_FRAMEBUFFER, Qe._MSAAFramebuffer), je.bindFramebuffer(je.DRAW_FRAMEBUFFER, Qe._framebuffer), je.blitFramebuffer(0, 0, ee.width, ee.height, 0, 0, ee.width, ee.height, le, je.NEAREST)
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
      createVertexBuffer(ee, Qe, je) {
        return this._createVertexBuffer(ee, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(ee, Qe) {
        const je = this._gl.createBuffer();
        if (!je) throw new Error("Unable to create vertex buffer");
        const le = new ie.c(je);
        return this.bindArrayBuffer(le), "number" !== typeof ee ? ee instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(ee), Qe), le.capacity = 4 * ee.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, ee, Qe), le.capacity = ee.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(ee), Qe), le.capacity = ee), this._resetVertexBufferBinding(), le.references = 1, le
      }
      createDynamicVertexBuffer(ee, Qe) {
        return this._createVertexBuffer(ee, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(ee, Qe, je) {
        const le = this._gl.createBuffer(),
          Me = new ie.c(le);
        if (!le) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(Me);
        const ae = this._normalizeIndexData(ee);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, ae, Qe ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), Me.references = 1, Me.is32Bits = 4 === ae.BYTES_PER_ELEMENT, Me
      }
      _normalizeIndexData(ee) {
        if (2 === ee.BYTES_PER_ELEMENT) return ee;
        if (this._caps.uintIndices) {
          if (ee instanceof Uint32Array) return ee;
          for (let Qe = 0; Qe < ee.length; Qe++)
            if (ee[Qe] >= 65535) return new Uint32Array(ee);
          return new Uint16Array(ee)
        }
        return new Uint16Array(ee)
      }
      bindArrayBuffer(ee) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(ee, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(ee, Qe, je) {
        const le = ee.program,
          Me = this._gl.getUniformBlockIndex(le, Qe);
        this._gl.uniformBlockBinding(le, Me, je)
      }
      bindIndexBuffer(ee) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(ee, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(ee, Qe) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[Qe] !== ee) && (this._gl.bindBuffer(Qe, ee ? ee.underlyingResource : null), this._currentBoundBuffer[Qe] = ee)
      }
      updateArrayBuffer(ee) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, ee)
      }
      _vertexAttribPointer(ee, Qe, je, le, Me, ae, Re) {
        const ne = this._currentBufferPointers[Qe];
        if (!ne) return;
        let Ye = !1;
        ne.active ? (ne.buffer !== ee && (ne.buffer = ee, Ye = !0), ne.size !== je && (ne.size = je, Ye = !0), ne.type !== le && (ne.type = le, Ye = !0), ne.normalized !== Me && (ne.normalized = Me, Ye = !0), ne.stride !== ae && (ne.stride = ae, Ye = !0), ne.offset !== Re && (ne.offset = Re, Ye = !0)) : (Ye = !0, ne.active = !0, ne.index = Qe, ne.size = je, ne.type = le, ne.normalized = Me, ne.stride = ae, ne.offset = Re, ne.buffer = ee), (Ye || this._vaoRecordInProgress) && (this.bindArrayBuffer(ee), le === this._gl.UNSIGNED_INT || le === this._gl.INT ? this._gl.vertexAttribIPointer(Qe, je, le, ae, Re) : this._gl.vertexAttribPointer(Qe, je, le, Me, ae, Re))
      }
      _bindIndexBufferWithCache(ee) {
        null != ee && this._cachedIndexBuffer !== ee && (this._cachedIndexBuffer = ee, this.bindIndexBuffer(ee), this._uintIndicesCurrentlySet = ee.is32Bits)
      }
      _bindVertexBuffersAttributes(ee, Qe, je) {
        const le = Qe.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let Me = 0; Me < le.length; Me++) {
          const ae = Qe.getAttributeLocation(Me);
          if (ae >= 0) {
            const Qe = le[Me];
            let Re = null;
            if (je && (Re = je[Qe]), Re || (Re = ee[Qe]), !Re) continue;
            this._gl.enableVertexAttribArray(ae), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[ae] = !0);
            const ne = Re.getBuffer();
            ne && (this._vertexAttribPointer(ne, ae, Re.getSize(), Re.type, Re.normalized, Re.byteStride, Re.byteOffset), Re.getIsInstanced() && (this._gl.vertexAttribDivisor(ae, Re.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(ae), this._currentInstanceBuffers.push(ne))))
          }
        }
      }
      recordVertexArrayObject(ee, Qe, je, le) {
        const Me = this._gl.createVertexArray();
        if (!Me) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(Me), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(ee, je, le), this.bindIndexBuffer(Qe), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), Me
      }
      bindVertexArrayObject(ee, Qe) {
        this._cachedVertexArrayObject !== ee && (this._cachedVertexArrayObject = ee, this._gl.bindVertexArray(ee), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != Qe && Qe.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(ee, Qe, je, le, Me) {
        if (this._cachedVertexBuffers !== ee || this._cachedEffectForVertexBuffers !== Me) {
          this._cachedVertexBuffers = ee, this._cachedEffectForVertexBuffers = Me;
          const Qe = Me.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let ae = 0;
          for (let Re = 0; Re < Qe; Re++)
            if (Re < je.length) {
              const Qe = Me.getAttributeLocation(Re);
              Qe >= 0 && (this._gl.enableVertexAttribArray(Qe), this._vertexAttribArraysEnabled[Qe] = !0, this._vertexAttribPointer(ee, Qe, je[Re], this._gl.FLOAT, !1, le, ae)), ae += 4 * je[Re]
            }
        }
        this._bindIndexBufferWithCache(Qe)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(ee, Qe, je, le) {
        this._cachedVertexBuffers === ee && this._cachedEffectForVertexBuffers === je || (this._cachedVertexBuffers = ee, this._cachedEffectForVertexBuffers = je, this._bindVertexBuffersAttributes(ee, je, le)), this._bindIndexBufferWithCache(Qe)
      }
      unbindInstanceAttributes() {
        let ee;
        for (let Qe = 0, je = this._currentInstanceLocations.length; Qe < je; Qe++) {
          const je = this._currentInstanceBuffers[Qe];
          ee != je && je.references && (ee = je, this.bindArrayBuffer(je));
          const le = this._currentInstanceLocations[Qe];
          this._gl.vertexAttribDivisor(le, 0)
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
      updateAndBindInstancesBuffer(ee, Qe, je) {
        if (this.bindArrayBuffer(ee), Qe && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, Qe), void 0 !== je[0].index) this.bindInstancesBuffer(ee, je, !0);
        else
          for (let le = 0; le < 4; le++) {
            const Qe = je[le];
            this._vertexAttribArraysEnabled[Qe] || (this._gl.enableVertexAttribArray(Qe), this._vertexAttribArraysEnabled[Qe] = !0), this._vertexAttribPointer(ee, Qe, 4, this._gl.FLOAT, !1, 64, 16 * le), this._gl.vertexAttribDivisor(Qe, 1), this._currentInstanceLocations.push(Qe), this._currentInstanceBuffers.push(ee)
          }
      }
      bindInstancesBuffer(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(ee);
        let le = 0;
        if (je)
          for (let Me = 0; Me < Qe.length; Me++) {
            le += 4 * Qe[Me].attributeSize
          }
        for (let Me = 0; Me < Qe.length; Me++) {
          const je = Qe[Me];
          void 0 === je.index && (je.index = this._currentEffect.getAttributeLocationByName(je.attributeName)), je.index < 0 || (this._vertexAttribArraysEnabled[je.index] || (this._gl.enableVertexAttribArray(je.index), this._vertexAttribArraysEnabled[je.index] = !0), this._vertexAttribPointer(ee, je.index, je.attributeSize, je.attributeType || this._gl.FLOAT, je.normalized || !1, le, je.offset), this._gl.vertexAttribDivisor(je.index, void 0 === je.divisor ? 1 : je.divisor), this._currentInstanceLocations.push(je.index), this._currentInstanceBuffers.push(ee))
        }
      }
      disableInstanceAttributeByName(ee) {
        if (!this._currentEffect) return;
        const Qe = this._currentEffect.getAttributeLocationByName(ee);
        this.disableInstanceAttribute(Qe)
      }
      disableInstanceAttribute(ee) {
        let Qe, je = !1;
        for (; - 1 !== (Qe = this._currentInstanceLocations.indexOf(ee));) this._currentInstanceLocations.splice(Qe, 1), this._currentInstanceBuffers.splice(Qe, 1), je = !0;
        je && (this._gl.vertexAttribDivisor(ee, 0), this.disableAttributeByIndex(ee))
      }
      disableAttributeByIndex(ee) {
        this._gl.disableVertexAttribArray(ee), this._vertexAttribArraysEnabled[ee] = !1, this._currentBufferPointers[ee].active = !1
      }
      draw(ee, Qe, je, le) {
        this.drawElementsType(ee ? 0 : 1, Qe, je, le)
      }
      drawPointClouds(ee, Qe, je) {
        this.drawArraysType(2, ee, Qe, je)
      }
      drawUnIndexed(ee, Qe, je, le) {
        this.drawArraysType(ee ? 0 : 1, Qe, je, le)
      }
      drawElementsType(ee, Qe, je, le) {
        this.applyStates(), this._reportDrawCall();
        const Me = this._drawMode(ee),
          ae = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          Re = this._uintIndicesCurrentlySet ? 4 : 2;
        le ? this._gl.drawElementsInstanced(Me, je, ae, Qe * Re, le) : this._gl.drawElements(Me, je, ae, Qe * Re)
      }
      drawArraysType(ee, Qe, je, le) {
        this.applyStates(), this._reportDrawCall();
        const Me = this._drawMode(ee);
        le ? this._gl.drawArraysInstanced(Me, Qe, je, le) : this._gl.drawArrays(Me, Qe, je)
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
        const Qe = ee.getPipelineContext();
        Qe && this._deletePipelineContext(Qe)
      }
      _deletePipelineContext(ee) {
        const Qe = ee;
        Qe && Qe.program && (Qe.program.__SPECTOR_rebuildProgram = null, (0, Pe.i)(Qe), this._gl && (this._currentProgram === Qe.program && this._setProgram(null), this._gl.deleteProgram(Qe.program)))
      }
      _getGlobalDefines(ee) {
        return (0, Ne.i)(ee, this.isNDCHalfZRange, this.kRe, this.useExactSrgbConversions)
      }
      createEffect(ee, Qe, je, ae, Re, ne, Ye, re, oe) {
        let Ke = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          ie = arguments.length > 10 ? arguments[10] : void 0;
        const Ae = "string" === typeof ee ? ee : ee.vertexToken || ee.vertexSource || ee.vertexElement || ee.vertex,
          we = "string" === typeof ee ? ee : ee.fragmentToken || ee.fragmentSource || ee.fragmentElement || ee.fragment,
          fe = this._getGlobalDefines(),
          Ne = void 0 !== Qe.attributes;
        let Pe = Re ?? Qe.defines ?? "";
        fe && (Pe += fe);
        const me = Ae + "+" + we + "@" + Pe;
        if (this._compiledEffects[me]) {
          const ee = this._compiledEffects[me];
          return Ye && ee.isReady() && Ye(ee), ee._refCount++, ee
        }
        this._gl && (0, Me.C)(this._gl);
        const pe = new le.c(ee, Qe, Ne ? this : je, ae, this, Re, ne, Ye, re, oe, me, Qe.shaderLanguage ?? Ke, Qe.extraInitializationsAsync ?? ie);
        return this._compiledEffects[me] = pe, pe
      }
      _getShaderSource(ee) {
        return this._gl.getShaderSource(ee)
      }
      createRawShaderProgram(ee, Qe, je, le) {
        let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Re = (0, Me.C)(this._gl);
        return Re._contextWasLost = this._contextWasLost, Re.validateShaderPrograms = this.validateShaderPrograms, (0, Me.u)(ee, Qe, je, le || this._gl, ae)
      }
      createShaderProgram(ee, Qe, je, le, ae) {
        let Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const ne = (0, Me.C)(this._gl);
        return ne._contextWasLost = this._contextWasLost, ne.validateShaderPrograms = this.validateShaderPrograms, (0, Me.y)(ee, Qe, je, le, ae || this._gl, Re)
      }
      inlineShaderCode(ee) {
        return ee
      }
      createPipelineContext(ee) {
        if (this._gl) {
          (0, Me.C)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const Qe = (0, Me.r)(this._gl, ee);
        return Qe.engine = this, Qe
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(ee) {
        return (0, Me.g)(ee, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(ee, Qe, je, le, ae, Re, ne, Ye, re, oe, Ke) {
        const ie = (0, Me.C)(this._gl);
        return ie._contextWasLost = this._contextWasLost, ie.validateShaderPrograms = this.validateShaderPrograms, ie._createShaderProgramInjection = this._createShaderProgram.bind(this), ie.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), ie.createShaderProgramInjection = this.createShaderProgram.bind(this), ie.loadFileInjection = this._loadFile.bind(this), (0, Me.m)(ee, Qe, je, le, ae, Re, ne, Ye, re, oe, Ke)
      }
      _createShaderProgram(ee, Qe, je, le) {
        let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, Me.e)(ee, Qe, je, le, ae)
      }
      _isRenderingStateCompiled(ee) {
        return !this._isDisposed && (0, Me.k)(ee, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(ee, Qe) {
        (0, Me.f)(ee, Qe)
      }
      getUniforms(ee, Qe) {
        const je = new Array,
          le = ee;
        for (let Me = 0; Me < Qe.length; Me++) je.push(this._gl.getUniformLocation(le.program, Qe[Me]));
        return je
      }
      getAttributes(ee, Qe) {
        const je = [],
          le = ee;
        for (let ae = 0; ae < Qe.length; ae++) try {
          je.push(this._gl.getAttribLocation(le.program, Qe[ae]))
        } catch (Me) {
          je.push(-1)
        }
        return je
      }
      enableEffect(ee) {
        (ee = null !== ee && (0, Re.d)(ee) ? ee.effect : ee) && ee !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(ee), this._currentEffect = ee, ee.onBind && ee.onBind(ee), ee._onBindObservable && ee._onBindObservable.notifyObservers(ee))
      }
      setInt(ee, Qe) {
        return !!ee && (this._gl.uniform1i(ee, Qe), !0)
      }
      setInt2(ee, Qe, je) {
        return !!ee && (this._gl.uniform2i(ee, Qe, je), !0)
      }
      setInt3(ee, Qe, je, le) {
        return !!ee && (this._gl.uniform3i(ee, Qe, je, le), !0)
      }
      setInt4(ee, Qe, je, le, Me) {
        return !!ee && (this._gl.uniform4i(ee, Qe, je, le, Me), !0)
      }
      setIntArray(ee, Qe) {
        return !!ee && (this._gl.uniform1iv(ee, Qe), !0)
      }
      setIntArray2(ee, Qe) {
        return !(!ee || Qe.length % 2 !== 0) && (this._gl.uniform2iv(ee, Qe), !0)
      }
      setIntArray3(ee, Qe) {
        return !(!ee || Qe.length % 3 !== 0) && (this._gl.uniform3iv(ee, Qe), !0)
      }
      setIntArray4(ee, Qe) {
        return !(!ee || Qe.length % 4 !== 0) && (this._gl.uniform4iv(ee, Qe), !0)
      }
      setUInt(ee, Qe) {
        return !!ee && (this._gl.uniform1ui(ee, Qe), !0)
      }
      setUInt2(ee, Qe, je) {
        return !!ee && (this._gl.uniform2ui(ee, Qe, je), !0)
      }
      setUInt3(ee, Qe, je, le) {
        return !!ee && (this._gl.uniform3ui(ee, Qe, je, le), !0)
      }
      setUInt4(ee, Qe, je, le, Me) {
        return !!ee && (this._gl.uniform4ui(ee, Qe, je, le, Me), !0)
      }
      setUIntArray(ee, Qe) {
        return !!ee && (this._gl.uniform1uiv(ee, Qe), !0)
      }
      setUIntArray2(ee, Qe) {
        return !(!ee || Qe.length % 2 !== 0) && (this._gl.uniform2uiv(ee, Qe), !0)
      }
      setUIntArray3(ee, Qe) {
        return !(!ee || Qe.length % 3 !== 0) && (this._gl.uniform3uiv(ee, Qe), !0)
      }
      setUIntArray4(ee, Qe) {
        return !(!ee || Qe.length % 4 !== 0) && (this._gl.uniform4uiv(ee, Qe), !0)
      }
      setArray(ee, Qe) {
        return !!ee && (!(Qe.length < 1) && (this._gl.uniform1fv(ee, Qe), !0))
      }
      setArray2(ee, Qe) {
        return !(!ee || Qe.length % 2 !== 0) && (this._gl.uniform2fv(ee, Qe), !0)
      }
      setArray3(ee, Qe) {
        return !(!ee || Qe.length % 3 !== 0) && (this._gl.uniform3fv(ee, Qe), !0)
      }
      setArray4(ee, Qe) {
        return !(!ee || Qe.length % 4 !== 0) && (this._gl.uniform4fv(ee, Qe), !0)
      }
      setMatrices(ee, Qe) {
        return !!ee && (this._gl.uniformMatrix4fv(ee, !1, Qe), !0)
      }
      setMatrix3x3(ee, Qe) {
        return !!ee && (this._gl.uniformMatrix3fv(ee, !1, Qe), !0)
      }
      setMatrix2x2(ee, Qe) {
        return !!ee && (this._gl.uniformMatrix2fv(ee, !1, Qe), !0)
      }
      setFloat(ee, Qe) {
        return !!ee && (this._gl.uniform1f(ee, Qe), !0)
      }
      setFloat2(ee, Qe, je) {
        return !!ee && (this._gl.uniform2f(ee, Qe, je), !0)
      }
      setFloat3(ee, Qe, je, le) {
        return !!ee && (this._gl.uniform3f(ee, Qe, je, le), !0)
      }
      setFloat4(ee, Qe, je, le, Me) {
        return !!ee && (this._gl.uniform4f(ee, Qe, je, le, Me), !0)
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
      _getSamplingParameters(ee, Qe) {
        const je = this._gl;
        let le = je.NEAREST,
          Me = je.NEAREST,
          ae = !1;
        switch (ee) {
          case 11:
            le = je.LINEAR, Me = Qe ? je.LINEAR_MIPMAP_NEAREST : je.LINEAR;
            break;
          case 3:
            le = je.LINEAR, ae = !0, Me = Qe ? je.LINEAR_MIPMAP_LINEAR : je.LINEAR;
            break;
          case 8:
            ae = !0, le = je.NEAREST, Me = Qe ? je.NEAREST_MIPMAP_LINEAR : je.NEAREST;
            break;
          case 4:
            le = je.NEAREST, Me = Qe ? je.NEAREST_MIPMAP_NEAREST : je.NEAREST;
            break;
          case 5:
            le = je.NEAREST, Me = Qe ? je.LINEAR_MIPMAP_NEAREST : je.LINEAR;
            break;
          case 6:
            ae = !0, le = je.NEAREST, Me = Qe ? je.LINEAR_MIPMAP_LINEAR : je.LINEAR;
            break;
          case 7:
            le = je.NEAREST, Me = je.LINEAR;
            break;
          case 1:
            le = je.NEAREST, Me = je.NEAREST;
            break;
          case 9:
            le = je.LINEAR, Me = Qe ? je.NEAREST_MIPMAP_NEAREST : je.NEAREST;
            break;
          case 10:
            ae = !0, le = je.LINEAR, Me = Qe ? je.NEAREST_MIPMAP_LINEAR : je.NEAREST;
            break;
          case 2:
            le = je.LINEAR, Me = je.LINEAR;
            break;
          case 12:
            le = je.LINEAR, Me = je.NEAREST
        }
        return {
          min: Me,
          mag: le,
          hasMipMaps: ae
        }
      }
      _createTexture() {
        const ee = this._gl.createTexture();
        if (!ee) throw new Error("Unable to create texture");
        return ee
      }
      _createHardwareTexture() {
        return new we.c(this._createTexture(), this._gl)
      }
      _createInternalTexture(ee, Qe) {
        let je, le, Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ae = !1,
          Re = 0,
          Ye = 3,
          re = 5,
          oe = !1,
          Ke = 1,
          ie = !1,
          Ae = 0,
          we = !1;
        void 0 !== Qe && "object" === typeof Qe ? (je = !!Qe.generateMipMaps, ae = !!Qe.createMipMaps, Re = void 0 === Qe.type ? 0 : Qe.type, Ye = void 0 === Qe.samplingMode ? 3 : Qe.samplingMode, re = void 0 === Qe.format ? 5 : Qe.format, oe = void 0 !== Qe.useSRGBBuffer && Qe.useSRGBBuffer, Ke = Qe.samples ?? 1, le = Qe.label, ie = !!Qe.createMSAATexture, Ae = Qe.comparisonFunction || 0, we = !!Qe.isCube) : je = !!Qe, oe && (oe = this._caps.supportSRGBBuffers && (this.Lf > 1 || this.isWebGPU)), (1 !== Re || this._caps.textureFloatLinearFiltering) && (2 !== Re || this._caps.textureHalfFloatLinearFiltering) || (Ye = 1), 1 !== Re || this._caps.textureFloat || (Re = 0, ne.d.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const Ne = (0, me.f)(re),
          Pe = (0, me.e)(re),
          pe = this._gl,
          ce = new fe.c(this, Me),
          ve = ee.width || ee,
          Se = ee.height || ee,
          he = ee.depth || 0,
          Ge = ee.layers || 0,
          Fe = this._getSamplingParameters(Ye, (je || ae) && !Ne),
          ge = 0 !== Ge ? pe.TEXTURE_2D_ARRAY : 0 !== he ? pe.TEXTURE_3D : we ? pe.TEXTURE_CUBE_MAP : pe.TEXTURE_2D,
          te = Ne ? this._getInternalFormatFromDepthTextureFormat(re, !0, Pe) : this._getRGBABufferInternalSizedFormat(Re, re, oe),
          Be = Ne ? Pe ? pe.DEPTH_STENCIL : pe.DEPTH_COMPONENT : this._getInternalFormat(re),
          ze = Ne ? this._getWebGLTextureTypeFromDepthTextureFormat(re) : this._getWebGLTextureType(Re);
        if (this._bindTextureDirectly(ge, ce), 0 !== Ge) ce.is2DArray = !0, pe.texImage3D(ge, 0, te, ve, Se, Ge, 0, Be, ze, null);
        else if (0 !== he) ce.is3D = !0, pe.texImage3D(ge, 0, te, ve, Se, he, 0, Be, ze, null);
        else if (we) {
          ce.isCube = !0;
          for (let ee = 0; ee < 6; ee++) pe.texImage2D(pe.TEXTURE_CUBE_MAP_POSITIVE_X + ee, 0, te, ve, Se, 0, Be, ze, null)
        } else pe.texImage2D(ge, 0, te, ve, Se, 0, Be, ze, null);
        if (pe.texParameteri(ge, pe.TEXTURE_MAG_FILTER, Fe.mag), pe.texParameteri(ge, pe.TEXTURE_MIN_FILTER, Fe.min), pe.texParameteri(ge, pe.TEXTURE_WRAP_S, pe.CLAMP_TO_EDGE), pe.texParameteri(ge, pe.TEXTURE_WRAP_T, pe.CLAMP_TO_EDGE), Ne && this.Lf > 1 && (0 === Ae ? (pe.texParameteri(ge, pe.TEXTURE_COMPARE_FUNC, 515), pe.texParameteri(ge, pe.TEXTURE_COMPARE_MODE, pe.NONE)) : (pe.texParameteri(ge, pe.TEXTURE_COMPARE_FUNC, Ae), pe.texParameteri(ge, pe.TEXTURE_COMPARE_MODE, pe.COMPARE_REF_TO_TEXTURE))), (je || ae) && this._gl.generateMipmap(ge), this._bindTextureDirectly(ge, null), ce._useSRGBBuffer = oe, ce.baseWidth = ve, ce.baseHeight = Se, ce.width = ve, ce.height = Se, ce.depth = Ge || he, ce.isReady = !0, ce.samples = Ke, ce.generateMipMaps = je, ce.samplingMode = Ye, ce.type = Re, ce.format = re, ce.label = le, ce.comparisonFunction = Ae, this._internalTexturesCache.push(ce), ie) {
          let ee;
          if (ee = (0, me.f)(ce.format) ? this._setupFramebufferDepthAttachments((0, me.e)(ce.format), 19 !== ce.format, ce.width, ce.height, Ke, ce.format, !0) : this._createRenderBuffer(ce.width, ce.height, Ke, -1, this._getRGBABufferInternalSizedFormat(ce.type, ce.format, ce._useSRGBBuffer), -1), !ee) throw new Error("Unable to create render buffer");
          ce._autoMSAAManagement = !0;
          let Qe = ce._hardwareTexture;
          Qe || (Qe = ce._hardwareTexture = this._createHardwareTexture()), Qe.addMSAARenderBuffer(ee)
        }
        return ce
      }
      _getUseSRGBBuffer(ee, Qe) {
        return ee && this._caps.supportSRGBBuffers && (this.Lf > 1 || Qe)
      }
      createTexture(ee, Qe, je, le) {
        var Me = this;
        let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Ye = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          re = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          oe = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Ke = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          ie = arguments.length > 11 ? arguments[11] : void 0,
          Ae = arguments.length > 12 ? arguments[12] : void 0,
          we = arguments.length > 13 ? arguments[13] : void 0,
          Ne = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(ee, Qe, je, le, ae, Re, ne, (function() {
          for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
          return Me._prepareWebGLTexture(...Qe, oe)
        }), ((ee, Qe, je, Me, ae, Re) => {
          const ne = this._gl,
            Ye = je.width === ee && je.height === Qe;
          ae._creationFlags = we ?? 0;
          const re = this._getTexImageParametersForCreateTexture(ae.format, ae._useSRGBBuffer);
          if (Ye) return ne.texImage2D(ne.TEXTURE_2D, 0, re.internalFormat, re.format, re.type, je), !1;
          const oe = this._caps.maxTextureSize;
          if (je.width > oe || je.height > oe || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = ee, this._workingCanvas.height = Qe, this._workingContext.drawImage(je, 0, 0, je.width, je.height, 0, 0, ee, Qe), ne.texImage2D(ne.TEXTURE_2D, 0, re.internalFormat, re.format, re.type, this._workingCanvas), ae.width = ee, ae.height = Qe, !1);
          {
            const ee = new fe.c(this, 2);
            this._bindTextureDirectly(ne.TEXTURE_2D, ee, !0), ne.texImage2D(ne.TEXTURE_2D, 0, re.internalFormat, re.format, re.type, je), this._rescaleTexture(ee, ae, le, re.format, (() => {
              this._releaseTexture(ee), this._bindTextureDirectly(ne.TEXTURE_2D, ae, !0), Re()
            }))
          }
          return !0
        }), Ye, re, oe, Ke, ie, Ae, Ne)
      }
      _getTexImageParametersForCreateTexture(ee, Qe) {
        let je, le;
        return 1 === this.Lf ? (je = this._getInternalFormat(ee, Qe), le = je) : (je = this._getInternalFormat(ee, !1), le = this._getRGBABufferInternalSizedFormat(0, ee, Qe)), {
          internalFormat: le,
          format: je,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(ee, Qe, je, le, Me) {}
      _unpackFlipY(ee) {
        this._unpackFlipYCached !== ee && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, ee ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = ee))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(ee) {
        return ee.isCube ? this._gl.TEXTURE_CUBE_MAP : ee.is3D ? this._gl.TEXTURE_3D : ee.is2DArray || ee.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const le = this._getTextureTarget(Qe),
          Me = this._getSamplingParameters(ee, Qe.useMipMaps || je);
        this._setTextureParameterInteger(le, this._gl.TEXTURE_MAG_FILTER, Me.mag, Qe), this._setTextureParameterInteger(le, this._gl.TEXTURE_MIN_FILTER, Me.min), je && Me.hasMipMaps && (Qe.generateMipMaps = !0, this._gl.generateMipmap(le)), this._bindTextureDirectly(le, null), Qe.samplingMode = ee
      }
      updateTextureDimensions(ee, Qe, je) {}
      updateTextureWrappingMode(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Me = this._getTextureTarget(ee);
        null !== Qe && (this._setTextureParameterInteger(Me, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Qe), ee), ee._cachedWrapU = Qe), null !== je && (this._setTextureParameterInteger(Me, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(je), ee), ee._cachedWrapV = je), (ee.is2DArray || ee.is3D) && null !== le && (this._setTextureParameterInteger(Me, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(le), ee), ee._cachedWrapR = le), this._bindTextureDirectly(Me, null)
      }
      _uploadCompressedDataToTextureDirectly(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const ne = this._gl;
        let Ye = ne.TEXTURE_2D;
        if (ee.isCube && (Ye = ne.TEXTURE_CUBE_MAP_POSITIVE_X + ae), ee._useSRGBBuffer) switch (Qe) {
          case 37492:
          case 36196:
            this._caps.etc2 ? Qe = ne.COMPRESSED_SRGB8_ETC2 : ee._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? Qe = ne.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : ee._useSRGBBuffer = !1;
            break;
          case 36492:
            Qe = ne.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            Qe = ne.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            Qe = ne.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            Qe = ne.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            Qe = ne.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            Qe = ne.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            Qe = ne.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            Qe = ne.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            Qe = ne.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            Qe = ne.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            Qe = ne.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            Qe = ne.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            Qe = ne.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            Qe = ne.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            Qe = ne.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? Qe = ne.COMPRESSED_SRGB_S3TC_DXT1_EXT : ee._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? Qe = ne.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : ee._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? Qe = ne.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : ee._useSRGBBuffer = !1;
            break;
          default:
            ee._useSRGBBuffer = !1
        }
        if (ee.generateMipMaps) {
          const ae = ee._hardwareTexture;
          ae.memoryAllocated || (ne.texStorage2D(ee.isCube ? ne.TEXTURE_CUBE_MAP : ne.TEXTURE_2D, Math.floor(Math.log2(Math.max(je, le))) + 1, Qe, ee.width, ee.height), ae.memoryAllocated = !0), this._gl.compressedTexSubImage2D(Ye, Re, 0, 0, je, le, Qe, Me)
        } else this._gl.compressedTexImage2D(Ye, Re, Qe, je, le, 0, Me)
      }
      _uploadDataToTextureDirectly(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Me = arguments.length > 4 ? arguments[4] : void 0,
          ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Re = this._gl,
          ne = this._getWebGLTextureType(ee.type),
          Ye = this._getInternalFormat(ee.format),
          re = void 0 === Me ? this._getRGBABufferInternalSizedFormat(ee.type, ee.format, ee._useSRGBBuffer) : this._getInternalFormat(Me, ee._useSRGBBuffer);
        this._unpackFlipY(ee.invertY);
        let oe = Re.TEXTURE_2D;
        ee.isCube && (oe = Re.TEXTURE_CUBE_MAP_POSITIVE_X + je);
        const Ke = Math.round(Math.log(ee.width) * Math.LOG2E),
          ie = Math.round(Math.log(ee.height) * Math.LOG2E),
          Ae = ae ? ee.width : Math.pow(2, Math.max(Ke - le, 0)),
          we = ae ? ee.height : Math.pow(2, Math.max(ie - le, 0));
        Re.texImage2D(oe, le, re, Ae, we, 0, Ye, ne, Qe)
      }
      updateTextureData(ee, Qe, je, le, Me, ae) {
        let Re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Ye = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const re = this._gl,
          oe = this._getWebGLTextureType(ee.type),
          Ke = this._getInternalFormat(ee.format);
        this._unpackFlipY(ee.invertY);
        let ie = re.TEXTURE_2D,
          Ae = re.TEXTURE_2D;
        ee.isCube && (Ae = re.TEXTURE_CUBE_MAP_POSITIVE_X + Re, ie = re.TEXTURE_CUBE_MAP), this._bindTextureDirectly(ie, ee, !0), re.texSubImage2D(Ae, ne, je, le, Me, ae, Ke, oe, Qe), Ye && this._gl.generateMipmap(Ae), this._bindTextureDirectly(ie, null)
      }
      _uploadArrayBufferViewToTexture(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Me = this._gl,
          ae = ee.isCube ? Me.TEXTURE_CUBE_MAP : Me.TEXTURE_2D;
        this._bindTextureDirectly(ae, ee, !0), this._uploadDataToTextureDirectly(ee, Qe, je, le), this._bindTextureDirectly(ae, null, !0)
      }
      _prepareWebGLTextureContinuation(ee, Qe, je, le, Me) {
        const ae = this._gl;
        if (!ae) return;
        const Re = this._getSamplingParameters(Me, !je);
        ae.texParameteri(ae.TEXTURE_2D, ae.TEXTURE_MAG_FILTER, Re.mag), ae.texParameteri(ae.TEXTURE_2D, ae.TEXTURE_MIN_FILTER, Re.min), je || le || ae.generateMipmap(ae.TEXTURE_2D), this._bindTextureDirectly(ae.TEXTURE_2D, null), Qe && Qe.removePendingData(ee), ee.onLoadedObservable.notifyObservers(ee), ee.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(ee, Qe, je, le, Me, ae, Re, ne, Ye, re) {
        const oe = this.getCaps().maxTextureSize,
          Ke = Math.min(oe, this.needPOTTextures ? (0, Ae.g)(le.width, oe) : le.width),
          ie = Math.min(oe, this.needPOTTextures ? (0, Ae.g)(le.height, oe) : le.height),
          we = this._gl;
        we && (ee._hardwareTexture ? (this._bindTextureDirectly(we.TEXTURE_2D, ee, !0), this._unpackFlipY(void 0 === Me || !!Me), ee.baseWidth = le.width, ee.baseHeight = le.height, ee.width = Ke, ee.height = ie, ee.isReady = !0, ee.type = -1 !== ee.type ? ee.type : 0, ee.format = -1 !== ee.format ? ee.format : re ?? (".jpg" !== Qe || ee._useSRGBBuffer ? 5 : 4), ne(Ke, ie, le, Qe, ee, (() => {
          this._prepareWebGLTextureContinuation(ee, je, ae, Re, Ye)
        })) || this._prepareWebGLTextureContinuation(ee, je, ae, Re, Ye)) : je && je.removePendingData(ee))
      }
      _getInternalFormatFromDepthTextureFormat(ee, Qe, je) {
        const le = this._gl;
        if (!Qe) return le.STENCIL_INDEX8;
        let Me = je ? le.DEPTH_STENCIL : le.DEPTH_COMPONENT;
        return this.Lf > 1 ? 15 === ee ? Me = le.DEPTH_COMPONENT16 : 16 === ee ? Me = le.DEPTH_COMPONENT24 : 17 === ee || 13 === ee ? Me = je ? le.DEPTH24_STENCIL8 : le.DEPTH_COMPONENT24 : 14 === ee ? Me = le.DEPTH_COMPONENT32F : 18 === ee && (Me = je ? le.DEPTH32F_STENCIL8 : le.DEPTH_COMPONENT32F) : Me = le.DEPTH_COMPONENT16, Me
      }
      _getWebGLTextureTypeFromDepthTextureFormat(ee) {
        const Qe = this._gl;
        let je = Qe.UNSIGNED_INT;
        return 15 === ee ? je = Qe.UNSIGNED_SHORT : 17 === ee || 13 === ee ? je = Qe.UNSIGNED_INT_24_8 : 14 === ee ? je = Qe.FLOAT : 18 === ee ? je = Qe.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === ee && (je = Qe.UNSIGNED_BYTE), je
      }
      _setupFramebufferDepthAttachments(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          ae = arguments.length > 5 ? arguments[5] : void 0,
          Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const ne = this._gl;
        ae = ae ?? (ee ? 13 : 14);
        const Ye = this._getInternalFormatFromDepthTextureFormat(ae, Qe, ee);
        return ee && Qe ? this._createRenderBuffer(je, le, Me, ne.DEPTH_STENCIL, Ye, Re ? -1 : ne.DEPTH_STENCIL_ATTACHMENT) : Qe ? this._createRenderBuffer(je, le, Me, Ye, Ye, Re ? -1 : ne.DEPTH_ATTACHMENT) : ee ? this._createRenderBuffer(je, le, Me, Ye, Ye, Re ? -1 : ne.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(ee, Qe, je, le, Me, ae) {
        let Re = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const ne = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(ne, ee, Qe, je, le, Me, ae, Re)
      }
      _updateRenderBuffer(ee, Qe, je, le, Me, ae, Re) {
        let ne = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const Ye = this._gl;
        return Ye.bindRenderbuffer(Ye.RENDERBUFFER, ee), le > 1 && Ye.renderbufferStorageMultisample ? Ye.renderbufferStorageMultisample(Ye.RENDERBUFFER, le, ae, Qe, je) : Ye.renderbufferStorage(Ye.RENDERBUFFER, Me, Qe, je), -1 !== Re && Ye.framebufferRenderbuffer(Ye.FRAMEBUFFER, Re, Ye.RENDERBUFFER, ee), ne && Ye.bindRenderbuffer(Ye.RENDERBUFFER, null), ee
      }
      _releaseTexture(ee) {
        this._deleteTexture(ee._hardwareTexture), this.unbindAllTextures();
        const Qe = this._internalTexturesCache.indexOf(ee); - 1 !== Qe && this._internalTexturesCache.splice(Qe, 1), ee._lodTextureHigh && ee._lodTextureHigh.dispose(), ee._lodTextureMid && ee._lodTextureMid.dispose(), ee._lodTextureLow && ee._lodTextureLow.dispose(), ee._irradianceTexture && ee._irradianceTexture.dispose()
      }
      _deleteTexture(ee) {
        ee?.release()
      }
      _setProgram(ee) {
        this._currentProgram !== ee && ((0, Me.p)(ee, this._gl), this._currentProgram = ee)
      }
      bindSamplers(ee) {
        const Qe = ee.getPipelineContext();
        this._setProgram(Qe.program);
        const je = ee.getSamplers();
        for (let le = 0; le < je.length; le++) {
          const Qe = ee.getUniform(je[le]);
          Qe && (this._boundUniforms[le] = Qe)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Me = !1;
        const ae = Qe && Qe._associatedChannel > -1;
        je && ae && (this._activeChannel = Qe._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== Qe || le) {
          if (this._activateCurrentTexture(), Qe && Qe.isMultiview) throw ne.d.Error(["_bindTextureDirectly called with a multiview texture!", ee, Qe]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(ee, Qe?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = Qe, Qe && (Qe._associatedChannel = this._activeChannel)
        } else je && (Me = !0, this._activateCurrentTexture());
        return ae && !je && this._bindSamplerUniformToChannel(Qe._associatedChannel, this._activeChannel), Me
      }
      _bindTexture(ee, Qe, je) {
        if (void 0 === ee) return;
        Qe && (Qe._associatedChannel = ee), this._activeChannel = ee;
        const le = Qe ? this._getTextureTarget(Qe) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(le, Qe)
      }
      unbindAllTextures() {
        for (let ee = 0; ee < this._maxSimultaneousTextures; ee++) this._activeChannel = ee, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Lf > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(ee, Qe, je, le) {
        void 0 !== ee && (Qe && (this._boundUniforms[ee] = Qe), this._setTexture(ee, je))
      }
      _bindSamplerUniformToChannel(ee, Qe) {
        const je = this._boundUniforms[ee];
        je && je._currentState !== Qe && (this._gl.uniform1i(je, Qe), je._currentState = Qe)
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
      _setTexture(ee, Qe) {
        let je, le = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!Qe) return null != this._boundTexturesCache[ee] && (this._activeChannel = ee, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Lf > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (Qe.video) {
          this._activeChannel = ee;
          const je = Qe.getInternalTexture();
          je && (je._associatedChannel = ee), Qe.update()
        } else if (4 === Qe.delayLoadState) return Qe.delayLoad(), !1;
        je = Me ? Qe.depthStencilTexture : Qe.isReady() ? Qe.getInternalTexture() : Qe.isCube ? this.emptyCubeTexture : Qe.is3D ? this.emptyTexture3D : Qe.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !le && je && (je._associatedChannel = ee);
        let ae = !0;
        this._boundTexturesCache[ee] === je && (le || this._bindSamplerUniformToChannel(je._associatedChannel, ee), ae = !1), this._activeChannel = ee;
        const Re = this._getTextureTarget(je);
        if (ae && this._bindTextureDirectly(Re, je, le), je && !je.isMultiview) {
          if (je.isCube && je._cachedCoordinatesMode !== Qe.coordinatesMode) {
            je._cachedCoordinatesMode = Qe.coordinatesMode;
            const ee = 3 !== Qe.coordinatesMode && 5 !== Qe.coordinatesMode ? 1 : 0;
            Qe.wrapU = ee, Qe.wrapV = ee
          }
          je._cachedWrapU !== Qe.wrapU && (je._cachedWrapU = Qe.wrapU, this._setTextureParameterInteger(Re, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Qe.wrapU), je)), je._cachedWrapV !== Qe.wrapV && (je._cachedWrapV = Qe.wrapV, this._setTextureParameterInteger(Re, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(Qe.wrapV), je)), je.is3D && je._cachedWrapR !== Qe.wrapR && (je._cachedWrapR = Qe.wrapR, this._setTextureParameterInteger(Re, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(Qe.wrapR), je)), this._setAnisotropicLevel(Re, je, Qe.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(ee, Qe, je, le) {
        if (void 0 !== ee && Qe) {
          this._textureUnits && this._textureUnits.length === je.length || (this._textureUnits = new Int32Array(je.length));
          for (let Qe = 0; Qe < je.length; Qe++) {
            const le = je[Qe].getInternalTexture();
            le ? (this._textureUnits[Qe] = ee + Qe, le._associatedChannel = ee + Qe) : this._textureUnits[Qe] = -1
          }
          this._gl.uniform1iv(Qe, this._textureUnits);
          for (let ee = 0; ee < je.length; ee++) this._setTexture(this._textureUnits[ee], je[ee], !0)
        }
      }
      _setAnisotropicLevel(ee, Qe, je) {
        const le = this._caps.textureAnisotropicFilterExtension;
        11 !== Qe.samplingMode && 3 !== Qe.samplingMode && 2 !== Qe.samplingMode && (je = 1), le && Qe._cachedAnisotropicFilteringLevel !== je && (this._setTextureParameterFloat(ee, le.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(je, this._caps.maxAnisotropy), Qe), Qe._cachedAnisotropicFilteringLevel = je)
      }
      _setTextureParameterFloat(ee, Qe, je, le) {
        this._bindTextureDirectly(ee, le, !0, !0), this._gl.texParameterf(ee, Qe, je)
      }
      _setTextureParameterInteger(ee, Qe, je, le) {
        le && this._bindTextureDirectly(ee, le, !0, !0), this._gl.texParameteri(ee, Qe, je)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let ee = 0; ee < this._caps.maxVertexAttribs; ee++) this.disableAttributeByIndex(ee)
        } else
          for (let ee = 0, Qe = this._vertexAttribArraysEnabled.length; ee < Qe; ee++) ee >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[ee] || this.disableAttributeByIndex(ee)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, Ye.j)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, Me.B)(this._gl)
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
        const Qe = this._gl;
        for (; Qe.getError() !== Qe.NO_ERROR;);
        let je = !0;
        const le = Qe.createTexture();
        Qe.bindTexture(Qe.TEXTURE_2D, le), Qe.texImage2D(Qe.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(ee), 1, 1, 0, Qe.RGBA, this._getWebGLTextureType(ee), null), Qe.texParameteri(Qe.TEXTURE_2D, Qe.TEXTURE_MIN_FILTER, Qe.NEAREST), Qe.texParameteri(Qe.TEXTURE_2D, Qe.TEXTURE_MAG_FILTER, Qe.NEAREST);
        const Me = Qe.createFramebuffer();
        Qe.bindFramebuffer(Qe.FRAMEBUFFER, Me), Qe.framebufferTexture2D(Qe.FRAMEBUFFER, Qe.COLOR_ATTACHMENT0, Qe.TEXTURE_2D, le, 0);
        const ae = Qe.checkFramebufferStatus(Qe.FRAMEBUFFER);
        if (je = je && ae === Qe.FRAMEBUFFER_COMPLETE, je = je && Qe.getError() === Qe.NO_ERROR, je && (Qe.clear(Qe.COLOR_BUFFER_BIT), je = je && Qe.getError() === Qe.NO_ERROR), je) {
          Qe.bindFramebuffer(Qe.FRAMEBUFFER, null);
          const ee = Qe.RGBA,
            le = Qe.UNSIGNED_BYTE,
            Me = new Uint8Array(4);
          Qe.readPixels(0, 0, 1, 1, ee, le, Me), je = je && Qe.getError() === Qe.NO_ERROR
        }
        for (Qe.deleteTexture(le), Qe.deleteFramebuffer(Me), Qe.bindFramebuffer(Qe.FRAMEBUFFER, null); !je && Qe.getError() !== Qe.NO_ERROR;);
        return je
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
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = Qe ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (ee) {
          case 0:
            je = this._gl.ALPHA;
            break;
          case 1:
            je = this._gl.LUMINANCE;
            break;
          case 2:
            je = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            je = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            je = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            je = Qe ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            je = Qe ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (ee) {
          case 8:
            je = this._gl.RED_INTEGER;
            break;
          case 9:
            je = this._gl.RG_INTEGER;
            break;
          case 10:
            je = this._gl.RGB_INTEGER;
            break;
          case 11:
            je = this._gl.RGBA_INTEGER
        }
        return je
      }
      _getRGBABufferInternalSizedFormat(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== Qe) switch (Qe) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return je ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (ee) {
          case 3:
            switch (Qe) {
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
            switch (Qe) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return je ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return je ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (Qe) {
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
            switch (Qe) {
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
            switch (Qe) {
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
            switch (Qe) {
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
            switch (Qe) {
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
            switch (Qe) {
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
            switch (Qe) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return je ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(ee, Qe, je, le) {
        let Me = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          ae = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const Ye = Me ? 4 : 3,
          re = Me ? this._gl.RGBA : this._gl.RGB,
          oe = je * le * Ye;
        if (Re) {
          if (Re.length < oe) return ne.d.Error(`Data buffer is too small to store the read pixels (${Re.length} should be more than ${oe})`), Promise.resolve(Re)
        } else Re = new Uint8Array(oe);
        return ae && this.flushFramebuffer(), this._gl.readPixels(ee, Qe, je, le, re, this._gl.UNSIGNED_BYTE, Re), Promise.resolve(Re)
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
          const ee = ae.c._CreateCanvas(1, 1),
            Qe = ee.getContext("webgl") || ee.getContext("experimental-webgl");
          this._IsSupported = null != Qe && !!globalThis.WebGLRenderingContext
        } catch (ee) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const ee = ae.c._CreateCanvas(1, 1),
            Qe = ee.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || ee.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !Qe
        } catch (ee) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    ve._TempClearColorUint32 = new Uint32Array(4), ve._TempClearColorInt32 = new Int32Array(4), ve._TempClearColorFloat32 = new Float32Array(4), ve.ExceptionList = [{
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
    }], ve._ConcatenateShader = Ne.e, ve._IsSupported = null, ve._HasMajorPerformanceCaveat = null
  },
  44610: (ee, Qe, je) => {
    var le;
    je.d(Qe, {
        b: () => Me
      }),
      function(ee) {
        ee[ee.PointerMove = 0] = "PointerMove", ee[ee.PointerDown = 1] = "PointerDown", ee[ee.PointerUp = 2] = "PointerUp"
      }(le || (le = {}));
    class Me {}
    Me.DOM_DELTA_PIXEL = 0, Me.DOM_DELTA_LINE = 1, Me.DOM_DELTA_PAGE = 2
  },
  44603: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le,
      h: () => ae,
      k: () => Me
    });
    class le {}
    le.KEYDOWN = 1, le.KEYUP = 2;
    class Me {
      constructor(ee, Qe) {
        this.type = ee, this.event = Qe
      }
    }
    class ae extends Me {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(ee) {
        this.skipOnKeyboardObservable = ee
      }
      constructor(ee, Qe) {
        super(ee, Qe), this.type = ee, this.event = Qe, this.skipOnKeyboardObservable = !1
      }
    }
  },
  44594: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => Re,
      h: () => ne
    });
    var le = je(40916);
    class Me {}
    Me.POINTERDOWN = 1, Me.POINTERUP = 2, Me.POINTERMOVE = 4, Me.POINTERWHEEL = 8, Me.POINTERPICK = 16, Me.POINTERTAP = 32, Me.POINTERDOUBLETAP = 64;
    class ae {
      constructor(ee, Qe) {
        this.type = ee, this.event = Qe
      }
    }
    class Re extends ae {
      constructor(ee, Qe, je, Me) {
        super(ee, Qe), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new le.o(je, Me)
      }
    }
    class ne extends ae {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(ee, Qe), this._pickInfo = je, this._inputManager = le
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  44623: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      static CompareLightsPriority(ee, Qe) {
        return ee.shadowEnabled !== Qe.shadowEnabled ? (Qe.shadowEnabled ? 1 : 0) - (ee.shadowEnabled ? 1 : 0) : Qe.renderPriority - ee.renderPriority
      }
    }
    le.FALLOFF_DEFAULT = 0, le.FALLOFF_PHYSICAL = 1, le.FALLOFF_GLTF = 2, le.FALLOFF_STANDARD = 3, le.LIGHTMAP_DEFAULT = 0, le.LIGHTMAP_SPECULAR = 1, le.LIGHTMAP_SHADOWSONLY = 2, le.INTENSITYMODE_AUTOMATIC = 0, le.INTENSITYMODE_LUMINOUSPOWER = 1, le.INTENSITYMODE_LUMINOUSINTENSITY = 2, le.INTENSITYMODE_ILLUMINANCE = 3, le.INTENSITYMODE_LUMINANCE = 4, le.LIGHTTYPEID_POINTLIGHT = 0, le.LIGHTTYPEID_DIRECTIONALLIGHT = 1, le.LIGHTTYPEID_SPOTLIGHT = 2, le.LIGHTTYPEID_HEMISPHERICLIGHT = 3, le.LIGHTTYPEID_RECT_AREALIGHT = 4, le.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  44266: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le, Me = je(40942),
      ae = je(44269);
    ! function(ee) {
      ee[ee.Unknown = 0] = "Unknown", ee[ee.Url = 1] = "Url", ee[ee.Temp = 2] = "Temp", ee[ee.Raw = 3] = "Raw", ee[ee.Dynamic = 4] = "Dynamic", ee[ee.RenderTarget = 5] = "RenderTarget", ee[ee.MultiRenderTarget = 6] = "MultiRenderTarget", ee[ee.Cube = 7] = "Cube", ee[ee.CubeRaw = 8] = "CubeRaw", ee[ee.CubePrefiltered = 9] = "CubePrefiltered", ee[ee.Raw3D = 10] = "Raw3D", ee[ee.Raw2DArray = 11] = "Raw2DArray", ee[ee.DepthStencil = 12] = "DepthStencil", ee[ee.CubeRawRGBD = 13] = "CubeRawRGBD", ee[ee.Depth = 14] = "Depth", ee[ee.External = 15] = "External"
    }(le || (le = {}));
    class Re extends ae.e {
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
      Dw() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new Me.e, this.onErrorObservable = new Me.e, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = ee, this._source = Qe, this._uniqueId = Re._Counter++, je || (this._hardwareTexture = ee._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, ee, Qe, je), this.width = ee, this.height = Qe, this.depth = je, this.baseWidth = ee, this.baseHeight = Qe, this.baseDepth = je, this._size = ee * Qe * je
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const ee = this.onRebuildCallback(this),
            Qe = Qe => {
              Qe._swapAndDie(this, !1), this.isReady = ee.isReady
            };
          return void(ee.isAsync ? ee.proxy.then(Qe) : Qe(ee.proxy))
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
                const Qe = this._bufferViewArray[ee];
                Qe && this._engine.updateRawTexture(this, Qe, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, ee)
              }
            this.isReady = !0;
            break;
          case 10:
            ee = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), ee._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (ee = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), ee._swapAndDie(this, !1), this._bufferViewArray)
              for (let ee = 0; ee < this._bufferViewArray.length; ee++) {
                const Qe = this._bufferViewArray[ee];
                Qe && this._engine.updateRawTexture2DArray(this, Qe, this.format, this.invertY, this._compression, this.type, ee)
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
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(ee._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), ee._hardwareTexture = this._hardwareTexture, ee._setUniqueId(Re._Counter++), Qe && (ee._isRGBD = this._isRGBD), this._lodTextureHigh && (ee._lodTextureHigh && ee._lodTextureHigh.dispose(), ee._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (ee._lodTextureMid && ee._lodTextureMid.dispose(), ee._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (ee._lodTextureLow && ee._lodTextureLow.dispose(), ee._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (ee._irradianceTexture && ee._irradianceTexture.dispose(), ee._irradianceTexture = this._irradianceTexture);
        const je = this._engine.getLoadedTexturesCache();
        let le = je.indexOf(this); - 1 !== le && je.splice(le, 1), le = je.indexOf(ee), -1 === le && je.push(ee)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    Re._Counter = 0
  },
  44369: (ee, Qe, je) => {
    function le(ee) {
      return 13 === ee || 14 === ee || 15 === ee || 16 === ee || 17 === ee || 18 === ee || 19 === ee
    }

    function Me(ee) {
      return 8 === ee || 9 === ee || 10 === ee || 11 === ee
    }

    function ae(ee) {
      return 0 === ee || 5 === ee || 7 === ee || 11 === ee
    }

    function Re(ee) {
      return 13 === ee || 17 === ee || 18 === ee || 19 === ee
    }
    je.d(Qe, {
      e: () => Re,
      f: () => le,
      g: () => Me,
      h: () => ae
    })
  },
  44269: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le
    });
    class le {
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
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = ee, this._cachedWrapV = Qe, this._cachedWrapR = je, this._cachedAnisotropicFilteringLevel = le, this.samplingMode = Me, this._comparisonFunction = ae, this
      }
      compareSampler(ee) {
        return this._cachedWrapU === ee._cachedWrapU && this._cachedWrapV === ee._cachedWrapV && this._cachedWrapR === ee._cachedWrapR && this._cachedAnisotropicFilteringLevel === ee._cachedAnisotropicFilteringLevel && this.samplingMode === ee.samplingMode && this._comparisonFunction === ee._comparisonFunction && this._useMipMaps === ee._useMipMaps
      }
    }
  },
  44544: (ee, Qe, je) => {
    function le(ee) {
      ee.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    je.d(Qe, {
      d: () => le
    })
  },
  44346: (ee, Qe, je) => {
    function le(ee) {
      return void 0 === ee.getPipelineContext
    }
    je.d(Qe, {
      d: () => le
    })
  },
  44746: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me
    });
    var le = je(44319);
    class Me {
      static GetEffect(ee) {
        return void 0 === ee.getPipelineContext ? ee.effect : ee
      }
      constructor(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = ee.createDrawContext(), Qe && (this.materialContext = ee.createMaterialContext())
      }
      setEffect(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        je || this.effect === ee || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = ee, void 0 !== Qe && (this.defines = Qe), je && this.drawContext?.reset()
      }
      dispose() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const Qe = this.effect;
          ee ? Qe.dispose() : le.e.SetImmediate((() => {
            Qe.Dw().onEndFrameObservable.addOnce((() => {
              Qe.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  44289: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke,
      f: () => Ae,
      h: () => re,
      i: () => oe
    });
    var le = je(44295),
      Me = je(44297),
      ae = je(44284),
      Re = je(42668),
      ne = je(44315),
      Ye = je(44300);

    function re(ee, Qe) {
      return (0, Me.C)(Qe).cachedPipelines[ee]
    }

    function oe(ee) {
      const Qe = ee._name,
        je = ee.context;
      if (Qe && je) {
        const ee = (0, Me.C)(je),
          le = ee.cachedPipelines[Qe];
        le?.dispose(), delete ee.cachedPipelines[Qe]
      }
    }

    function Ke(ee, Qe, je, Me, ae, Re, Ye) {
      let re, oe;
      const Ke = (0, le.j)() ? Re?.getHostDocument() : null;
      re = "string" === typeof Qe ? Qe : "string" === typeof Qe.vertexSource ? "source:" + Qe.vertexSource : "string" === typeof Qe.vertexElement ? Ke?.getElementById(Qe.vertexElement) || Qe.vertexElement : Qe.vertex || Qe, oe = "string" === typeof Qe ? Qe : "string" === typeof Qe.fragmentSource ? "source:" + Qe.fragmentSource : "string" === typeof Qe.fragmentElement ? Ke?.getElementById(Qe.fragmentElement) || Qe.fragmentElement : Qe.fragment || Qe;
      const Ae = [void 0, void 0],
        we = () => {
          if (Ae[0] && Ae[1]) {
            const [le, re] = Ae;
            (0, ne.d)(ee), (0, ne.j)(le, ee, ((le, oe) => {
              Ye && (Ye._vertexSourceCodeBeforeMigration = oe), je && (le = je("vertex", le)), ee.isFragment = !0, (0, ne.j)(re, ee, ((Re, re) => {
                Ye && (Ye._fragmentSourceCodeBeforeMigration = re), je && (Re = je("fragment", Re));
                const oe = (0, ne.b)(le, Re, ee);
                ee = null;
                const Ke = function(ee, Qe, je, le) {
                  if (je) {
                    return {
                      vertexSourceCode: (1 === le ? "//" : "") + "#define SHADER_NAME vertex:" + (je.vertexElement || je.vertex || je.spectorName || je) + "\n" + ee,
                      fragmentSourceCode: (1 === le ? "//" : "") + "#define SHADER_NAME fragment:" + (je.fragmentElement || je.fragment || je.spectorName || je) + "\n" + Qe
                    }
                  }
                  return {
                    vertexSourceCode: ee,
                    fragmentSourceCode: Qe
                  }
                }(oe.vertexCode, oe.fragmentCode, Qe, ae);
                Me?.(Ke.vertexSourceCode, Ke.fragmentSourceCode)
              }), Re)
            }), Re)
          }
        };
      ie(re, "Vertex", "", (ee => {
        Ye && (Ye._rawVertexSourceCode = ee), Ae[0] = ee, we()
      }), ae), ie(oe, "Fragment", "Pixel", (ee => {
        Ye && (Ye._rawFragmentSourceCode = ee), Ae[1] = ee, we()
      }), ae)
    }

    function ie(ee, Qe, je, Me, Re, ne) {
      if ("undefined" !== typeof HTMLElement && ee instanceof HTMLElement) {
        return void Me((0, le.b)(ee))
      }
      if ("source:" === ee.substring(0, 7)) return void Me(ee.substring(7));
      if ("base64:" === ee.substring(0, 7)) {
        return void Me(window.atob(ee.substring(7)))
      }
      const re = ae.d.GetShadersStore(Re);
      if (re[ee + Qe + "Shader"]) return void Me(re[ee + Qe + "Shader"]);
      if (je && re[ee + je + "Shader"]) return void Me(re[ee + je + "Shader"]);
      let oe;
      if (oe = "." === ee[0] || "/" === ee[0] || ee.indexOf("http") > -1 ? ee : ae.d.GetShadersRepository(Re) + ee, !(ne = ne || Ye.k)) throw new Error("loadFileInjection is not defined");
      ne(oe + "." + Qe.toLowerCase() + ".fx", Me)
    }
    const Ae = (ee, Qe, je, le) => {
      try {
        const ae = ee.context ? (0, Me.C)(ee.context) : null;
        ae && (ae.disableParallelShaderCompile = ee.disableParallelCompilation);
        const Re = ee.existingPipelineContext || Qe(ee.shaderProcessingContext);
        return Re._name = ee.name, ee.name && ae && (ae.cachedPipelines[ee.name] = Re), je(Re, ee.vertex, ee.fragment, !!ee.createAsRaw, "", "", ee.rebuildRebind, ee.defines, ee.transformFeedbackVaryings, "", (() => {
          le(Re, (() => {
            ee.onRenderingStateCompiled?.(Re)
          }))
        })), Re
      } catch (ae) {
        throw Re.d.Error("Error compiling effect"), ae
      }
    }
  },
  44281: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye
    });
    var le = je(40942),
      Me = je(42668),
      ae = je(44284),
      Re = je(44289),
      ne = je(44319);
    class Ye {
      static get ShadersRepository() {
        return ae.d.ShadersRepository
      }
      static set ShadersRepository(ee) {
        ae.d.ShadersRepository = ee
      }
      get mq() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new le.e), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(ee, Qe, je) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ae = arguments.length > 4 ? arguments[4] : void 0,
          ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          oe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Ke = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          ie = arguments.length > 9 ? arguments[9] : void 0,
          Ae = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          we = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          fe = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new le.e, this.onErrorObservable = new le.e, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = ee, this._key = Ae;
        const Ne = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let Pe;
        if (Qe.attributes) {
          const ee = Qe;
          if (this._engine = je, this._attributesNames = ee.attributes, this._uniformsNames = ee.uniformsNames.concat(ee.samplers), this._samplerList = ee.samplers.slice(), this.defines = ee.defines, this.onError = ee.onError, this.onCompiled = ee.onCompiled, this._fallbacks = ee.fallbacks, this._indexParameters = ee.indexParameters, this._transformFeedbackVaryings = ee.transformFeedbackVaryings || null, this._multiTarget = !!ee.multiTarget, this._shaderLanguage = ee.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!ee.disableParallelShaderCompilation, ee.uniformBuffersNames) {
            this._uniformBuffersNamesList = ee.uniformBuffersNames.slice();
            for (let Qe = 0; Qe < ee.uniformBuffersNames.length; Qe++) this._uniformBuffersNames[ee.uniformBuffersNames[Qe]] = Qe
          }
          this._processFinalCode = ee.processFinalCode ?? null, this._processCodeAfterIncludes = ee.processCodeAfterIncludes ?? void 0, fe = ee.extraInitializationsAsync, Pe = ee.existingPipelineContext
        } else this._engine = ae, this.defines = null == ne ? "" : ne, this._uniformsNames = je.concat(Me), this._samplerList = Me ? Me.slice() : [], this._attributesNames = Qe, this._uniformBuffersNamesList = [], this._shaderLanguage = we, this.onError = Ke, this.onCompiled = oe, this._indexParameters = ie, this._fallbacks = re;
        "WEBGL2" === this._engine.shaderPlatformName && (Pe = (0, Re.h)(Ne, this._engine._gl) ?? Pe), this._attributeLocationByName = {}, this.uniqueId = Ye._UniqueIdSeed++, Pe ? (this._pipelineContext = Pe, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, fe).catch((ee => {
          const Qe = ee?.message ?? String(ee),
            je = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${Qe}`);
          ee && "string" === typeof ee.stack && (je.stack = `${je.message}\nCaused by: ${ee.stack}`), this._processCompilationErrors(je)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.mq || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          le = arguments.length > 3 ? arguments[3] : void 0;
        le && await le(), this._processingContext = je || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const Me = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: ee ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: ae.d.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: ae.d.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          kRe: this._engine.kRe,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, Re.b)(Me, this.name, this._processFinalCode, ((ee, je) => {
          this._vertexSourceCode = ee, this._fragmentSourceCode = je, this._prepareEffect(Qe)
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
        return !!this._engine.mq || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      Dw() {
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
        this.isReady() ? ee(this) : (this.onCompileObservable.add((Qe => {
          ee(Qe)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(ee) {
        (0, ne.h)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (Qe => {
          this._processCompilationErrors(Qe, ee)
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
            kRe: this._engine.kRe,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(ee, Qe, je, le) {
        this._isReady = !1, this._vertexSourceCodeOverride = ee, this._fragmentSourceCodeOverride = Qe, this.onError = (ee, Qe) => {
          le && le(Qe)
        }, this.onCompiled = () => {
          const ee = this.Dw().scenes;
          if (ee)
            for (let Qe = 0; Qe < ee.length; Qe++) ee[Qe].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(je)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(ee) {
        if (this._pipelineContext = ee, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let Qe = 0; Qe < this._attributesNames.length; Qe++) {
            const ee = this._attributesNames[Qe];
            this._attributeLocationByName[ee] = this._attributes[Qe]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), Ye.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = this._pipelineContext;
        this._isReady = !1;
        try {
          const je = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            le = je ? null : this.defines,
            Me = je ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            ae = je ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            ne = this._engine;
          this._pipelineContext = (0, Re.f)({
            existingPipelineContext: ee ? Qe : null,
            vertex: Me,
            fragment: ae,
            context: "WEBGL2" === ne.shaderPlatformName || "WEBGL1" === ne.shaderPlatformName ? ne._gl : void 0,
            rebuildRebind: (ee, Qe, je, le) => this._rebuildProgram(ee, Qe, je, le),
            defines: le,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: je,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: je => {
              Qe && !ee && this._engine._deletePipelineContext(Qe), je && this._onRenderingStateCompiled(je)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(Qe)
        } catch (je) {
          this._processCompilationErrors(je, Qe)
        }
      }
      _getShaderCodeAndErrorLine(ee, Qe, je) {
        const le = je ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let Me = null;
        if (Qe && ee) {
          const ae = Qe.match(le);
          if (ae && 2 === ae.length) {
            const Qe = parseInt(ae[1]),
              le = ee.split("\n", -1);
            le.length >= Qe && (Me = `Offending line [${Qe}] in ${je?"fragment":"vertex"} code: ${le[Qe-1]}`)
          }
        }
        return [ee, Me]
      }
      _processCompilationErrors(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof ee?.stack ? ee.stack : ee?.message ?? String(ee);
        const je = this._attributesNames,
          le = this._fallbacks;
        if (Me.d.Error("Unable to compile effect:"), Me.d.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), Me.d.Error(`Attributes: ${je.join(" ")}`), Me.d.Error("Defines:\n" + this.defines), Ye.LogShaderCodeOnCompilationError) {
          let ee, Qe = null,
            je = null;
          this._pipelineContext?._getVertexShaderCode() && ([ee, Qe] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), ee && (Me.d.Error("Vertex code:"), Me.d.Error(ee))), this._pipelineContext?._getFragmentShaderCode() && ([ee, je] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), ee && (Me.d.Error("Fragment code:"), Me.d.Error(ee))), Qe && Me.d.Error(Qe), je && Me.d.Error(je)
        }
        Me.d.Error("Error: " + this._compilationError);
        const ae = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        Qe && (this._pipelineContext = Qe, this._isReady = !0, ae()), le ? (this._pipelineContext = null, le.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, Me.d.Error("Trying next fallback."), this.defines = le.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, ae(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, Qe || ae())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(ee, Qe) {
        this._engine._bindTexture(this._samplers[ee], Qe, ee)
      }
      setTexture(ee, Qe) {
        this._engine.setTexture(this._samplers[ee], this._uniforms[ee], Qe, ee)
      }
      setTextureArray(ee, Qe) {
        const je = ee + "Ex";
        if (-1 === this._samplerList.indexOf(je + "0")) {
          const le = this._samplerList.indexOf(ee);
          for (let ee = 1; ee < Qe.length; ee++) {
            const Qe = je + (ee - 1).toString();
            this._samplerList.splice(le + ee, 0, Qe)
          }
          let Me = 0;
          for (const ee of this._samplerList) this._samplers[ee] = Me, Me += 1
        }
        this._engine.setTextureArray(this._samplers[ee], this._uniforms[ee], Qe, ee)
      }
      bindUniformBuffer(ee, Qe) {
        const je = this._uniformBuffersNames[Qe];
        void 0 === je || Ye._BaseCache[je] === ee && this._engine._features.useUBOBindingCache || (Ye._BaseCache[je] = ee, this._engine.bindUniformBufferBase(ee, je, Qe))
      }
      bindUniformBlock(ee, Qe) {
        this._engine.bindUniformBlock(this._pipelineContext, ee, Qe)
      }
      setInt(ee, Qe) {
        return this._pipelineContext.setInt(ee, Qe), this
      }
      setInt2(ee, Qe, je) {
        return this._pipelineContext.setInt2(ee, Qe, je), this
      }
      setInt3(ee, Qe, je, le) {
        return this._pipelineContext.setInt3(ee, Qe, je, le), this
      }
      setInt4(ee, Qe, je, le, Me) {
        return this._pipelineContext.setInt4(ee, Qe, je, le, Me), this
      }
      setIntArray(ee, Qe) {
        return this._pipelineContext.setIntArray(ee, Qe), this
      }
      setIntArray2(ee, Qe) {
        return this._pipelineContext.setIntArray2(ee, Qe), this
      }
      setIntArray3(ee, Qe) {
        return this._pipelineContext.setIntArray3(ee, Qe), this
      }
      setIntArray4(ee, Qe) {
        return this._pipelineContext.setIntArray4(ee, Qe), this
      }
      setUInt(ee, Qe) {
        return this._pipelineContext.setUInt(ee, Qe), this
      }
      setUInt2(ee, Qe, je) {
        return this._pipelineContext.setUInt2(ee, Qe, je), this
      }
      setUInt3(ee, Qe, je, le) {
        return this._pipelineContext.setUInt3(ee, Qe, je, le), this
      }
      setUInt4(ee, Qe, je, le, Me) {
        return this._pipelineContext.setUInt4(ee, Qe, je, le, Me), this
      }
      setUIntArray(ee, Qe) {
        return this._pipelineContext.setUIntArray(ee, Qe), this
      }
      setUIntArray2(ee, Qe) {
        return this._pipelineContext.setUIntArray2(ee, Qe), this
      }
      setUIntArray3(ee, Qe) {
        return this._pipelineContext.setUIntArray3(ee, Qe), this
      }
      setUIntArray4(ee, Qe) {
        return this._pipelineContext.setUIntArray4(ee, Qe), this
      }
      setFloatArray(ee, Qe) {
        return this._pipelineContext.setArray(ee, Qe), this
      }
      setFloatArray2(ee, Qe) {
        return this._pipelineContext.setArray2(ee, Qe), this
      }
      setFloatArray3(ee, Qe) {
        return this._pipelineContext.setArray3(ee, Qe), this
      }
      setFloatArray4(ee, Qe) {
        return this._pipelineContext.setArray4(ee, Qe), this
      }
      setArray(ee, Qe) {
        return this._pipelineContext.setArray(ee, Qe), this
      }
      setArray2(ee, Qe) {
        return this._pipelineContext.setArray2(ee, Qe), this
      }
      setArray3(ee, Qe) {
        return this._pipelineContext.setArray3(ee, Qe), this
      }
      setArray4(ee, Qe) {
        return this._pipelineContext.setArray4(ee, Qe), this
      }
      setMatrices(ee, Qe) {
        return this._pipelineContext.setMatrices(ee, Qe), this
      }
      setMatrix(ee, Qe) {
        return this._pipelineContext.setMatrix(ee, Qe), this
      }
      setMatrix3x3(ee, Qe) {
        return this._pipelineContext.setMatrix3x3(ee, Qe), this
      }
      setMatrix2x2(ee, Qe) {
        return this._pipelineContext.setMatrix2x2(ee, Qe), this
      }
      setFloat(ee, Qe) {
        return this._pipelineContext.setFloat(ee, Qe), this
      }
      setBool(ee, Qe) {
        return this._pipelineContext.setInt(ee, Qe ? 1 : 0), this
      }
      setVector2(ee, Qe) {
        return this._pipelineContext.setVector2(ee, Qe), this
      }
      setFloat2(ee, Qe, je) {
        return this._pipelineContext.setFloat2(ee, Qe, je), this
      }
      setVector3(ee, Qe) {
        return this._pipelineContext.setVector3(ee, Qe), this
      }
      setFloat3(ee, Qe, je, le) {
        return this._pipelineContext.setFloat3(ee, Qe, je, le), this
      }
      setVector4(ee, Qe) {
        return this._pipelineContext.setVector4(ee, Qe), this
      }
      setQuaternion(ee, Qe) {
        return this._pipelineContext.setQuaternion(ee, Qe), this
      }
      setFloat4(ee, Qe, je, le, Me) {
        return this._pipelineContext.setFloat4(ee, Qe, je, le, Me), this
      }
      setColor3(ee, Qe) {
        return this._pipelineContext.setColor3(ee, Qe), this
      }
      setColor4(ee, Qe, je) {
        return this._pipelineContext.setColor4(ee, Qe, je), this
      }
      setDirectColor4(ee, Qe) {
        return this._pipelineContext.setDirectColor4(ee, Qe), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (Ye.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Re.i)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        Qe && (ae.d.GetShadersStore(le)[`${ee}PixelShader`] = Qe), je && (ae.d.GetShadersStore(le)[`${ee}VertexShader`] = je)
      }
      static ResetCache() {
        Ye._BaseCache = {}
      }
    }
    Ye.LogShaderCodeOnCompilationError = !0, Ye.PersistentMode = !1, Ye.AutomaticallyClearCodeCache = !1, Ye._UniqueIdSeed = 0, Ye._BaseCache = {}, Ye.ShadersStore = ae.d.ShadersStore, Ye.IncludesShadersStore = ae.d.IncludesShadersStore
  },
  44568: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => oe,
      e: () => he,
      i: () => Se
    });
    var le = je(44281),
      Me = je(40916),
      ae = je(40953),
      Re = je(44550);
    const ne = new Me.b,
      Ye = new Me.b,
      re = new Me.b,
      oe = {
        yE: () => {},
        eyeAtCamera: !0
      };

    function Ke(ee, Qe, je) {
      const le = je.XRe(),
        Me = Qe.XRe();
      for (let ae = 0; ae < 16; ae++) le[ae] = Me[ae];
      return le[12] -= ee.x, le[13] -= ee.y, le[14] -= ee.z, je.markAsUpdated(), je
    }

    function ie(ee, Qe, je) {
      return (0, ae.j)(Qe, Ye), Ke(ee, Ye, re), (0, ae.j)(re, je), je
    }

    function Ae(ee, Qe, je) {
      if (!oe.eyeAtCamera) return ie(ee, Qe, je);
      const le = je.XRe(),
        Me = Qe.XRe();
      for (let ae = 0; ae < 16; ae++) le[ae] = Me[ae];
      return le[12] = 0, le[13] = 0, le[14] = 0, je.markAsUpdated(), je
    }

    function we(ee, Qe, je, le) {
      return (0, ae.s)(Ae(ee, Qe, le), je, le), le
    }

    function fe(ee, Qe, je, le) {
      return (0, ae.j)(je, Ye), (0, ae.s)(Qe, Ye, re), Ke(ee, re, Ye), Ae(ee, je, re), (0, ae.s)(Ye, re, le), le
    }

    function Ne(ee, Qe, je, le, Me, Re) {
      return (0, ae.j)(je, Ye), (0, ae.s)(Qe, Ye, re), Ke(ee, re, Ye), we(ee, le, Me, re), (0, ae.s)(Ye, re, Re), Re
    }

    function Pe(ee, Qe) {
      const je = oe.yE();
      if (!je || ne === Qe) return Qe;
      ne.updateFlag = Qe.updateFlag;
      const le = je.floatingOriginOffset;
      switch (ee) {
        case "world":
          return Ke(le, Qe, ne);
        case "view":
          return Ae(le, Qe, ne);
        case "worldView":
          return fe(le, Qe, je.getViewMatrix(), ne);
        case "viewProjection":
          return we(le, je.getViewMatrix(), je.getProjectionMatrix(), ne);
        case "worldViewProjection":
          return Ne(le, Qe, je.getTransformMatrix(), je.getViewMatrix(), je.getProjectionMatrix(), ne);
        default:
          if (ee.startsWith("u_")) {
            const Me = ee.toLowerCase();
            if (Me.startsWith("u_worldviewprojection")) return Ne(le, Qe, je.getTransformMatrix(), je.getViewMatrix(), je.getProjectionMatrix(), ne);
            if (Me.startsWith("u_viewprojection")) return we(le, je.getViewMatrix(), je.getProjectionMatrix(), ne);
            if (Me.startsWith("u_worldview")) return fe(le, Qe, je.getViewMatrix(), ne);
            if (Me.startsWith("u_world")) return Ke(le, Qe, ne);
            if (Me.startsWith("u_view")) return Ae(le, Qe, ne)
          }
          return Qe
      }
    }
    const me = Re.b,
      pe = le.c,
      ce = me.prototype._updateMatrixForUniform,
      ve = le.c.prototype.setMatrix;

    function Se() {
      le.c.prototype.setMatrix = ve, pe._setMatrixOverride = void 0, me.prototype._updateMatrixForUniform = ce, me.prototype._updateMatrixForUniformOverride = void 0
    }

    function he() {
      pe.prototype._setMatrixOverride = ve, pe.prototype.setMatrix = function(ee, Qe) {
        return this._setMatrixOverride(ee, Pe(ee, Qe)), this
      }, me.prototype._updateMatrixForUniformOverride = ce, me.prototype._updateMatrixForUniform = function(ee, Qe) {
        this._updateMatrixForUniformOverride(ee, Pe(ee, Qe))
      }
    }
  },
  44548: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      d: () => Me
    });
    var le = je(44544);

    function Me(ee, Qe) {
      Qe.WHITEBALANCE && ee.push("whiteBalanceMatrix"), Qe.EXPOSURE && ee.push("exposureLinear"), Qe.CONTRAST && ee.push("contrast"), Qe.COLORGRADING && ee.push("colorTransformSettings"), (Qe.VIGNETTE || Qe.DITHER) && ee.push("vInverseScreenSize"), Qe.VIGNETTE && (ee.push("vignetteSettings1"), ee.push("vignetteSettings2")), Qe.COLORCURVES && (0, le.d)(ee), Qe.DITHER && ee.push("ditherIntensity")
    }

    function ae(ee, Qe) {
      Qe.COLORGRADING && ee.push("txColorTransform")
    }
  },
  44538: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Be,
      e: () => Te
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(40942),
      Re = je(41046),
      ne = je(40951),
      Ye = je(40916);
    const re = [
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
      oe = 1e6 / re[re.length - 1][0],
      Ke = 150;

    function ie(ee, Qe) {
      const je = Number.isNaN(ee) ? oe : Math.max(ee, oe),
        le = (0, ne.Clamp)(1e6 / je, re[0][0], re[re.length - 1][0]);
      let Me = 0,
        ae = re.length - 1;
      for (; ae - Me > 1;) {
        const ee = Me + ae >> 1;
        re[ee][0] <= le ? Me = ee : ae = ee
      }
      const Re = Me,
        [ie, Ae, we, fe] = re[Re],
        [Ne, Pe, me, pe] = re[Re + 1],
        ce = (le - ie) / (Ne - ie),
        ve = Ye.o.Lerp(new Ye.o(Ae, we), new Ye.o(Pe, me), ce),
        Se = Ye.o.Normalize(new Ye.o(1, fe)),
        he = Ye.o.Normalize(new Ye.o(1, pe)),
        Ge = Ye.o.Normalize(Ye.o.Lerp(Se, he, ce)),
        Fe = (0, ne.Clamp)(Qe, -150, Ke);
      ve.Zre(Ge.scale(Fe / 3e3));
      const ge = 2 * ve.x - 8 * ve.y + 4,
        te = 3 * ve.x / ge,
        Be = 2 * ve.y / ge;
      return new Ye.q(te / Be, 1, (1 - te - Be) / Be)
    }
    const Ae = Ye.b.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      we = Ye.b.Invert(Ae);

    function fe(ee, Qe) {
      const je = Qe > 0 ? ee / Qe : 10;
      return (0, ne.Clamp)(je, .1, 10)
    }

    function Ne(ee, Qe) {
      const je = Ye.q.TransformNormal(ee, Ae),
        le = Ye.q.TransformNormal(Qe, Ae),
        Me = Ye.b.FromArray([fe(le.x, je.x), 0, 0, 0, 0, fe(le.y, je.y), 0, 0, 0, 0, fe(le.z, je.z), 0, 0, 0, 0, 1]);
      return Ae.multiply(Me).multiply(we)
    }
    const Pe = new Ye.q(.95047, 1, 1.08883),
      me = Ye.b.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(Ne(Pe, ie(6500, 0))),
      pe = Ye.b.Invert(me),
      ce = Ye.q.TransformNormal(new Ye.q(1, 1, 1), me);
    var ve = je(44441),
      Se = je(44544);
    let he = (() => {
      var ee;
      let Qe, je, ae, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne = [],
        Pe = [],
        me = [],
        pe = [],
        ce = [],
        he = [],
        Ge = [],
        Fe = [],
        ge = [],
        te = [],
        Be = [],
        ze = [],
        Le = [],
        Te = [],
        Ue = [],
        qe = [],
        Je = [],
        We = [],
        Ce = [],
        ye = [],
        Ie = [],
        He = [],
        se = [],
        be = [];
      return ee = class {
        constructor() {
          this._dirty = !0, this._tempColor = new Re.h(0, 0, 0, 0), this._globalCurve = new Re.h(0, 0, 0, 0), this._highlightsCurve = new Re.h(0, 0, 0, 0), this._midtonesCurve = new Re.h(0, 0, 0, 0), this._shadowsCurve = new Re.h(0, 0, 0, 0), this._positiveCurve = new Re.h(0, 0, 0, 0), this._negativeCurve = new Re.h(0, 0, 0, 0), this._globalHue = (0, le.k)(this, Ne, 30), this._globalDensity = ((0, le.k)(this, Pe), (0, le.k)(this, me, 0)), this._globalSaturation = ((0, le.k)(this, pe), (0, le.k)(this, ce, 0)), this._globalExposure = ((0, le.k)(this, he), (0, le.k)(this, Ge, 0)), this._highlightsHue = ((0, le.k)(this, Fe), (0, le.k)(this, ge, 30)), this._highlightsDensity = ((0, le.k)(this, te), (0, le.k)(this, Be, 0)), this._highlightsSaturation = ((0, le.k)(this, ze), (0, le.k)(this, Le, 0)), this._highlightsExposure = ((0, le.k)(this, Te), (0, le.k)(this, Ue, 0)), this._midtonesHue = ((0, le.k)(this, qe), (0, le.k)(this, Je, 30)), this._midtonesDensity = ((0, le.k)(this, We), (0, le.k)(this, Ce, 0)), this._midtonesSaturation = ((0, le.k)(this, ye), (0, le.k)(this, Ie, 0)), this._midtonesExposure = ((0, le.k)(this, He), (0, le.k)(this, se, 0)), this._shadowsHue = ((0, le.k)(this, be), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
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
        _getColorGradingDataToRef(Qe, je, le, Me, ae) {
          null != Qe && (Qe = ee._Clamp(Qe, 0, 360), je = ee._Clamp(je, -100, 100), le = ee._Clamp(le, -100, 100), Me = ee._Clamp(Me, -100, 100), je = ee._ApplyColorGradingSliderNonlinear(je), je *= .5, Me = ee._ApplyColorGradingSliderNonlinear(Me), je < 0 && (je *= -1, Qe = (Qe + 180) % 360), ee._FromHSBToRef(Qe, je, 50 + .25 * Me, ae), ae.scaleToRef(2, ae), ae.a = 1 + .01 * le)
        }
        static _ApplyColorGradingSliderNonlinear(ee) {
          ee /= 100;
          let Qe = Math.abs(ee);
          return Qe = Math.pow(Qe, 2), ee < 0 && (Qe *= -1), Qe *= 100, Qe
        }
        static _FromHSBToRef(Qe, je, le, Me) {
          let ae = ee._Clamp(Qe, 0, 360);
          const Re = ee._Clamp(je / 100, 0, 1),
            ne = ee._Clamp(le / 100, 0, 1);
          if (0 === Re) Me.r = ne, Me.g = ne, Me.b = ne;
          else {
            ae /= 60;
            const ee = Math.floor(ae),
              Qe = ae - ee,
              je = ne * (1 - Re),
              le = ne * (1 - Re * Qe),
              Ye = ne * (1 - Re * (1 - Qe));
            switch (ee) {
              case 0:
                Me.r = ne, Me.g = Ye, Me.b = je;
                break;
              case 1:
                Me.r = le, Me.g = ne, Me.b = je;
                break;
              case 2:
                Me.r = je, Me.g = ne, Me.b = Ye;
                break;
              case 3:
                Me.r = je, Me.g = le, Me.b = ne;
                break;
              case 4:
                Me.r = Ye, Me.g = je, Me.b = ne;
                break;
              default:
                Me.r = ne, Me.g = je, Me.b = le
            }
          }
          Me.a = 1
        }
        static _Clamp(ee, Qe, je) {
          return Math.min(Math.max(ee, Qe), je)
        }
        clone() {
          return ve.c.Clone((() => new ee), this)
        }
        serialize() {
          return ve.c.Serialize(this)
        }
        _bind(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), ee && (ee.setFloat4(Qe, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), ee.setFloat4(je, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), ee.setFloat4(le, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const Re = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qe = [(0, Me.J)()], je = [(0, Me.J)()], ae = [(0, Me.J)()], ne = [(0, Me.J)()], Ye = [(0, Me.J)()], re = [(0, Me.J)()], oe = [(0, Me.J)()], Ke = [(0, Me.J)()], ie = [(0, Me.J)()], Ae = [(0, Me.J)()], we = [(0, Me.J)()], fe = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: ee => "_globalHue" in ee,
            get: ee => ee._globalHue,
            set: (ee, Qe) => {
              ee._globalHue = Qe
            }
          },
          metadata: Re
        }, Ne, Pe), (0, le.h)(null, null, je, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "_globalDensity" in ee,
            get: ee => ee._globalDensity,
            set: (ee, Qe) => {
              ee._globalDensity = Qe
            }
          },
          metadata: Re
        }, me, pe), (0, le.h)(null, null, ae, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: ee => "_globalSaturation" in ee,
            get: ee => ee._globalSaturation,
            set: (ee, Qe) => {
              ee._globalSaturation = Qe
            }
          },
          metadata: Re
        }, ce, he), (0, le.h)(null, null, ne, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: ee => "_globalExposure" in ee,
            get: ee => ee._globalExposure,
            set: (ee, Qe) => {
              ee._globalExposure = Qe
            }
          },
          metadata: Re
        }, Ge, Fe), (0, le.h)(null, null, Ye, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: ee => "_highlightsHue" in ee,
            get: ee => ee._highlightsHue,
            set: (ee, Qe) => {
              ee._highlightsHue = Qe
            }
          },
          metadata: Re
        }, ge, te), (0, le.h)(null, null, re, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "_highlightsDensity" in ee,
            get: ee => ee._highlightsDensity,
            set: (ee, Qe) => {
              ee._highlightsDensity = Qe
            }
          },
          metadata: Re
        }, Be, ze), (0, le.h)(null, null, oe, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: ee => "_highlightsSaturation" in ee,
            get: ee => ee._highlightsSaturation,
            set: (ee, Qe) => {
              ee._highlightsSaturation = Qe
            }
          },
          metadata: Re
        }, Le, Te), (0, le.h)(null, null, Ke, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: ee => "_highlightsExposure" in ee,
            get: ee => ee._highlightsExposure,
            set: (ee, Qe) => {
              ee._highlightsExposure = Qe
            }
          },
          metadata: Re
        }, Ue, qe), (0, le.h)(null, null, ie, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: ee => "_midtonesHue" in ee,
            get: ee => ee._midtonesHue,
            set: (ee, Qe) => {
              ee._midtonesHue = Qe
            }
          },
          metadata: Re
        }, Je, We), (0, le.h)(null, null, Ae, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "_midtonesDensity" in ee,
            get: ee => ee._midtonesDensity,
            set: (ee, Qe) => {
              ee._midtonesDensity = Qe
            }
          },
          metadata: Re
        }, Ce, ye), (0, le.h)(null, null, we, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: ee => "_midtonesSaturation" in ee,
            get: ee => ee._midtonesSaturation,
            set: (ee, Qe) => {
              ee._midtonesSaturation = Qe
            }
          },
          metadata: Re
        }, Ie, He), (0, le.h)(null, null, fe, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: ee => "_midtonesExposure" in ee,
            get: ee => ee._midtonesExposure,
            set: (ee, Qe) => {
              ee._midtonesExposure = Qe
            }
          },
          metadata: Re
        }, se, be), Re && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Re
        })
      })(), ee.PrepareUniforms = Se.d, ee
    })();

    function Ge(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      ee._bind(Qe, je, le, Me)
    }
    var Fe = je(44362),
      ge = je(44548),
      te = je(40959);
    let Be = (() => {
        var ee;
        let Qe, je, re, Ae, we, fe, Pe, Se, te, Be, ze, Le, Te, Ue, qe, Je, We, Ce, ye, Ie, He, se, be, de, ke, Oe, Xe, xe, Ee = [],
          Ve = [],
          ue = [],
          Ze = [],
          De = [],
          eQ = [],
          QQ = [],
          jQ = [],
          lQ = [],
          MQ = [],
          aQ = [],
          RQ = [],
          nQ = [],
          YQ = [],
          rQ = [],
          oQ = [],
          KQ = [],
          iQ = [],
          AQ = [],
          wQ = [],
          fQ = [],
          NQ = [],
          PQ = [],
          mQ = [],
          pQ = [],
          cQ = [],
          vQ = [],
          SQ = [],
          hQ = [],
          GQ = [],
          FQ = [],
          gQ = [],
          tQ = [],
          BQ = [],
          zQ = [],
          LQ = [],
          TQ = [],
          UQ = [],
          qQ = [],
          JQ = [],
          WQ = [],
          CQ = [],
          yQ = [],
          IQ = [],
          HQ = [],
          sQ = [],
          bQ = [],
          dQ = [],
          kQ = [],
          OQ = [],
          XQ = [],
          xQ = [],
          EQ = [],
          VQ = [],
          uQ = [],
          ZQ = [];
        return ee = class {
          constructor() {
            this.colorCurves = (0, le.k)(this, Ee, new he), this._colorCurvesEnabled = ((0, le.k)(this, Ve), (0, le.k)(this, ue, !1)), this._colorGradingTexture = ((0, le.k)(this, Ze), (0, le.k)(this, De, void 0)), this._colorGradingEnabled = ((0, le.k)(this, eQ), (0, le.k)(this, QQ, !1)), this._colorGradingWithGreenDepth = ((0, le.k)(this, jQ), (0, le.k)(this, lQ, !0)), this._colorGradingBGR = ((0, le.k)(this, MQ), (0, le.k)(this, aQ, !0)), this._exposure = ((0, le.k)(this, RQ), (0, le.k)(this, nQ, 1)), this._toneMappingEnabled = ((0, le.k)(this, YQ), (0, le.k)(this, rQ, !1)), this._toneMappingType = ((0, le.k)(this, oQ), (0, le.k)(this, KQ, ee.TONEMAPPING_STANDARD)), this._contrast = ((0, le.k)(this, iQ), (0, le.k)(this, AQ, 1)), this._whiteBalanceEnabled = ((0, le.k)(this, wQ), (0, le.k)(this, fQ, !1)), this._temperature = ((0, le.k)(this, NQ), (0, le.k)(this, PQ, 6500)), this._tint = ((0, le.k)(this, mQ), (0, le.k)(this, pQ, 0)), this._whiteBalanceMatrix = ((0, le.k)(this, cQ), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, le.k)(this, vQ, 0), this.vignetteCenterX = ((0, le.k)(this, SQ), (0, le.k)(this, hQ, 0)), this.vignetteCenterY = ((0, le.k)(this, GQ), (0, le.k)(this, FQ, 0)), this.vignetteWeight = ((0, le.k)(this, gQ), (0, le.k)(this, tQ, 1.5)), this.vignetteColor = ((0, le.k)(this, BQ), (0, le.k)(this, zQ, new Re.h(0, 0, 0, 0))), this.vignetteCameraFov = ((0, le.k)(this, LQ), (0, le.k)(this, TQ, .5)), this._vignetteBlendMode = ((0, le.k)(this, UQ), (0, le.k)(this, qQ, ee.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, le.k)(this, JQ), (0, le.k)(this, WQ, !1)), this._ditheringEnabled = ((0, le.k)(this, CQ), (0, le.k)(this, yQ, !1)), this._ditheringIntensity = ((0, le.k)(this, IQ), (0, le.k)(this, HQ, 1 / 255)), this._skipFinalColorClamp = ((0, le.k)(this, sQ), (0, le.k)(this, bQ, !1)), this._applyByPostProcess = ((0, le.k)(this, dQ), (0, le.k)(this, kQ, !1)), this._isEnabled = ((0, le.k)(this, OQ), (0, le.k)(this, XQ, !0)), this.outputTextureWidth = ((0, le.k)(this, xQ), (0, le.k)(this, EQ, 0)), this.outputTextureHeight = ((0, le.k)(this, VQ), (0, le.k)(this, uQ, 0)), this.onUpdateParameters = ((0, le.k)(this, ZQ), new ae.e)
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
            ee = Number.isNaN(ee) ? oe : Math.max(ee, oe), this._temperature !== ee && (this._temperature = ee, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(ee) {
            ee = (0, ne.Clamp)(ee, -150, Ke), this._tint !== ee && (this._tint = ee, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(ee, Qe) {
              const je = Ne(ie(ee, Qe), ce),
                le = me.multiply(je).multiply(pe);
              return Ye.b.GetAsMatrix3x3(le)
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
          prepareDefines(Qe) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return Qe.WHITEBALANCE = !1, Qe.VIGNETTE = !1, Qe.TONEMAPPING = 0, Qe.CONTRAST = !1, Qe.EXPOSURE = !1, Qe.COLORCURVES = !1, Qe.COLORGRADING = !1, Qe.COLORGRADING3D = !1, Qe.DITHER = !1, Qe.IMAGEPROCESSING = !1, Qe.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(Qe.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (Qe.WHITEBALANCE = this._whiteBalanceEnabled, Qe.VIGNETTE = this.vignetteEnabled, Qe.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === ee._VIGNETTEMODE_MULTIPLY, Qe.VIGNETTEBLENDMODEOPAQUE = !Qe.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case ee.TONEMAPPING_KHR_PBR_NEUTRAL:
                Qe.TONEMAPPING = 3;
                break;
              case ee.TONEMAPPING_ACES:
                Qe.TONEMAPPING = 2;
                break;
              default:
                Qe.TONEMAPPING = 1
            } else Qe.TONEMAPPING = 0;
            Qe.CONTRAST = 1 !== this.contrast, Qe.EXPOSURE = 1 !== this.exposure, Qe.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, Qe.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, Qe.COLORGRADING ? Qe.COLORGRADING3D = this.colorGradingTexture.is3D : Qe.COLORGRADING3D = !1, Qe.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, Qe.SAMPLER3DBGRMAP = this.colorGradingBGR, Qe.DITHER = this._ditheringEnabled, Qe.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, Qe.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, Qe.IMAGEPROCESSING = Qe.WHITEBALANCE || Qe.VIGNETTE || !!Qe.TONEMAPPING || Qe.CONTRAST || Qe.EXPOSURE || Qe.COLORCURVES || Qe.COLORGRADING || Qe.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(ee, Qe) {
            if (this._whiteBalanceEnabled && ee.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && Ge(this.colorCurves, ee), this._vignetteEnabled || this._ditheringEnabled) {
              const je = 1 / (this.outputTextureWidth || ee.Dw().getRenderWidth()),
                le = 1 / (this.outputTextureHeight || ee.Dw().getRenderHeight());
              if (ee.setFloat2("vInverseScreenSize", je, le), this._ditheringEnabled && ee.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const Me = null != Qe ? Qe : le / je;
                let ae = Math.tan(.5 * this.vignetteCameraFov),
                  Re = ae * Me;
                const ne = Math.sqrt(Re * ae);
                Re = (0, Fe.j)(Re, ne, this.vignetteStretch), ae = (0, Fe.j)(ae, ne, this.vignetteStretch), ee.setFloat4("vignetteSettings1", Re, ae, -Re * this.vignetteCenterX, -ae * this.vignetteCenterY);
                const Ye = -2 * this.vignetteWeight;
                ee.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, Ye)
              }
            }
            if (ee.setFloat("exposureLinear", this.exposure), ee.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              ee.setTexture("txColorTransform", this.colorGradingTexture);
              const Qe = this.colorGradingTexture.getSize().height;
              ee.setFloat4("colorTransformSettings", (Qe - 1) / Qe, .5 / Qe, Qe, this.colorGradingTexture.level)
            }
          }
          clone() {
            return ve.c.Clone((() => new ee), this)
          }
          serialize() {
            return ve.c.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qe = [(0, Me.i)()], je = [(0, Me.J)()], re = [(0, Me.B)("colorGradingTexture")], Ae = [(0, Me.J)()], we = [(0, Me.J)()], fe = [(0, Me.J)()], Pe = [(0, Me.J)()], Se = [(0, Me.J)()], te = [(0, Me.J)()], Be = [(0, Me.J)()], ze = [(0, Me.J)()], Le = [(0, Me.J)()], Te = [(0, Me.J)()], Ue = [(0, Me.J)()], qe = [(0, Me.J)()], Je = [(0, Me.J)()], We = [(0, Me.J)()], Ce = [(0, Me.o)()], ye = [(0, Me.J)()], Ie = [(0, Me.J)()], He = [(0, Me.J)()], se = [(0, Me.J)()], be = [(0, Me.J)()], de = [(0, Me.J)()], ke = [(0, Me.J)()], Oe = [(0, Me.J)()], Xe = [(0, Me.J)()], xe = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: ee => "colorCurves" in ee,
              get: ee => ee.colorCurves,
              set: (ee, Qe) => {
                ee.colorCurves = Qe
              }
            },
            metadata: ae
          }, Ee, Ve), (0, le.h)(null, null, je, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: ee => "_colorCurvesEnabled" in ee,
              get: ee => ee._colorCurvesEnabled,
              set: (ee, Qe) => {
                ee._colorCurvesEnabled = Qe
              }
            },
            metadata: ae
          }, ue, Ze), (0, le.h)(null, null, re, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_colorGradingTexture" in ee,
              get: ee => ee._colorGradingTexture,
              set: (ee, Qe) => {
                ee._colorGradingTexture = Qe
              }
            },
            metadata: ae
          }, De, eQ), (0, le.h)(null, null, Ae, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: ee => "_colorGradingEnabled" in ee,
              get: ee => ee._colorGradingEnabled,
              set: (ee, Qe) => {
                ee._colorGradingEnabled = Qe
              }
            },
            metadata: ae
          }, QQ, jQ), (0, le.h)(null, null, we, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: ee => "_colorGradingWithGreenDepth" in ee,
              get: ee => ee._colorGradingWithGreenDepth,
              set: (ee, Qe) => {
                ee._colorGradingWithGreenDepth = Qe
              }
            },
            metadata: ae
          }, lQ, MQ), (0, le.h)(null, null, fe, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: ee => "_colorGradingBGR" in ee,
              get: ee => ee._colorGradingBGR,
              set: (ee, Qe) => {
                ee._colorGradingBGR = Qe
              }
            },
            metadata: ae
          }, aQ, RQ), (0, le.h)(null, null, Pe, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: ee => "_exposure" in ee,
              get: ee => ee._exposure,
              set: (ee, Qe) => {
                ee._exposure = Qe
              }
            },
            metadata: ae
          }, nQ, YQ), (0, le.h)(null, null, Se, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: ee => "_toneMappingEnabled" in ee,
              get: ee => ee._toneMappingEnabled,
              set: (ee, Qe) => {
                ee._toneMappingEnabled = Qe
              }
            },
            metadata: ae
          }, rQ, oQ), (0, le.h)(null, null, te, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: ee => "_toneMappingType" in ee,
              get: ee => ee._toneMappingType,
              set: (ee, Qe) => {
                ee._toneMappingType = Qe
              }
            },
            metadata: ae
          }, KQ, iQ), (0, le.h)(null, null, Be, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: ee => "_contrast" in ee,
              get: ee => ee._contrast,
              set: (ee, Qe) => {
                ee._contrast = Qe
              }
            },
            metadata: ae
          }, AQ, wQ), (0, le.h)(null, null, ze, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: ee => "_whiteBalanceEnabled" in ee,
              get: ee => ee._whiteBalanceEnabled,
              set: (ee, Qe) => {
                ee._whiteBalanceEnabled = Qe
              }
            },
            metadata: ae
          }, fQ, NQ), (0, le.h)(null, null, Le, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: ee => "_temperature" in ee,
              get: ee => ee._temperature,
              set: (ee, Qe) => {
                ee._temperature = Qe
              }
            },
            metadata: ae
          }, PQ, mQ), (0, le.h)(null, null, Te, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: ee => "_tint" in ee,
              get: ee => ee._tint,
              set: (ee, Qe) => {
                ee._tint = Qe
              }
            },
            metadata: ae
          }, pQ, cQ), (0, le.h)(null, null, Ue, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: ee => "vignetteStretch" in ee,
              get: ee => ee.vignetteStretch,
              set: (ee, Qe) => {
                ee.vignetteStretch = Qe
              }
            },
            metadata: ae
          }, vQ, SQ), (0, le.h)(null, null, qe, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: ee => "vignetteCenterX" in ee,
              get: ee => ee.vignetteCenterX,
              set: (ee, Qe) => {
                ee.vignetteCenterX = Qe
              }
            },
            metadata: ae
          }, hQ, GQ), (0, le.h)(null, null, Je, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: ee => "vignetteCenterY" in ee,
              get: ee => ee.vignetteCenterY,
              set: (ee, Qe) => {
                ee.vignetteCenterY = Qe
              }
            },
            metadata: ae
          }, FQ, gQ), (0, le.h)(null, null, We, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "vignetteWeight" in ee,
              get: ee => ee.vignetteWeight,
              set: (ee, Qe) => {
                ee.vignetteWeight = Qe
              }
            },
            metadata: ae
          }, tQ, BQ), (0, le.h)(null, null, Ce, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "vignetteColor" in ee,
              get: ee => ee.vignetteColor,
              set: (ee, Qe) => {
                ee.vignetteColor = Qe
              }
            },
            metadata: ae
          }, zQ, LQ), (0, le.h)(null, null, ye, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: ee => "vignetteCameraFov" in ee,
              get: ee => ee.vignetteCameraFov,
              set: (ee, Qe) => {
                ee.vignetteCameraFov = Qe
              }
            },
            metadata: ae
          }, TQ, UQ), (0, le.h)(null, null, Ie, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "_vignetteBlendMode" in ee,
              get: ee => ee._vignetteBlendMode,
              set: (ee, Qe) => {
                ee._vignetteBlendMode = Qe
              }
            },
            metadata: ae
          }, qQ, JQ), (0, le.h)(null, null, He, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: ee => "_vignetteEnabled" in ee,
              get: ee => ee._vignetteEnabled,
              set: (ee, Qe) => {
                ee._vignetteEnabled = Qe
              }
            },
            metadata: ae
          }, WQ, CQ), (0, le.h)(null, null, se, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: ee => "_ditheringEnabled" in ee,
              get: ee => ee._ditheringEnabled,
              set: (ee, Qe) => {
                ee._ditheringEnabled = Qe
              }
            },
            metadata: ae
          }, yQ, IQ), (0, le.h)(null, null, be, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: ee => "_ditheringIntensity" in ee,
              get: ee => ee._ditheringIntensity,
              set: (ee, Qe) => {
                ee._ditheringIntensity = Qe
              }
            },
            metadata: ae
          }, HQ, sQ), (0, le.h)(null, null, de, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: ee => "_skipFinalColorClamp" in ee,
              get: ee => ee._skipFinalColorClamp,
              set: (ee, Qe) => {
                ee._skipFinalColorClamp = Qe
              }
            },
            metadata: ae
          }, bQ, dQ), (0, le.h)(null, null, ke, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: ee => "_applyByPostProcess" in ee,
              get: ee => ee._applyByPostProcess,
              set: (ee, Qe) => {
                ee._applyByPostProcess = Qe
              }
            },
            metadata: ae
          }, kQ, OQ), (0, le.h)(null, null, Oe, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: ee => "_isEnabled" in ee,
              get: ee => ee._isEnabled,
              set: (ee, Qe) => {
                ee._isEnabled = Qe
              }
            },
            metadata: ae
          }, XQ, xQ), (0, le.h)(null, null, Xe, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: ee => "outputTextureWidth" in ee,
              get: ee => ee.outputTextureWidth,
              set: (ee, Qe) => {
                ee.outputTextureWidth = Qe
              }
            },
            metadata: ae
          }, EQ, VQ), (0, le.h)(null, null, xe, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "outputTextureHeight" in ee,
              get: ee => ee.outputTextureHeight,
              set: (ee, Qe) => {
                ee.outputTextureHeight = Qe
              }
            },
            metadata: ae
          }, uQ, ZQ), ae && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ae
          })
        })(), ee.TONEMAPPING_STANDARD = 0, ee.TONEMAPPING_ACES = 1, ee.TONEMAPPING_KHR_PBR_NEUTRAL = 2, ee.PrepareUniforms = ge.d, ee.PrepareSamplers = ge.b, ee._VIGNETTEMODE_MULTIPLY = 0, ee._VIGNETTEMODE_OPAQUE = 1, ee
      })(),
      ze = !1;

    function Le(ee) {
      const Qe = ve.c.Parse((() => new Be), ee, null, null);
      return void 0 !== ee.vignetteCentreX && (Qe.vignetteCenterX = ee.vignetteCentreX), void 0 !== ee.vignetteCentreY && (Qe.vignetteCenterY = ee.vignetteCentreY), Qe
    }

    function Te() {
      ze || (ze = !0, Be.Parse = Le, ve.c._ImageProcessingConfigurationParser = Le, (0, te.e)("BABYLON.ImageProcessingConfiguration", Be))
    }
  },
  44550: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae
    });
    var le = je(42668),
      Me = je(44522);
    class ae {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 ? arguments[3] : void 0,
          Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          ae = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = ee, this._noUBO = !ee.supportsUniformBuffers || Me, this._dynamic = je, this._name = le ?? "no-name", this._data = Qe || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === ae && this._engine._features.trackUbosInFrame || !0 === ae) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.Zje = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.Zje = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
        let Qe;
        if (Qe = ee <= 2 ? ee : 4, this._uniformLocationPointer % Qe !== 0) {
          const ee = this._uniformLocationPointer;
          this._uniformLocationPointer += Qe - this._uniformLocationPointer % Qe;
          const je = this._uniformLocationPointer - ee;
          for (let Qe = 0; Qe < je; Qe++) this._data.push(0)
        }
      }
      addUniform(ee, Qe) {
        let je, le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (le > 0 && "number" === typeof Qe && (this._uniformArraySizes[ee] = {
            strideSize: Qe,
            arraySize: le
          }), void 0 === this._uniformLocations[ee] && (this._uniformNames.push(ee), !this._noUBO)) {
          if (le > 0) {
            if (Qe instanceof Array) throw "addUniform should not be use with Array in UBO: " + ee;
            if (this._fillAlignment(4), 16 == Qe) Qe *= le;
            else {
              Qe = Qe * le + (4 - Qe) * le
            }
            je = [];
            for (let ee = 0; ee < Qe; ee++) je.push(0)
          } else {
            if (Qe instanceof Array) je = Qe, Qe = je.length;
            else {
              je = [];
              for (let ee = 0; ee < Qe; ee++) je.push(0)
            }
            this._fillAlignment(Qe)
          }
          this._uniformSizes[ee] = Qe, this._uniformLocations[ee] = this._uniformLocationPointer, this._uniformLocationPointer += Qe;
          for (let ee = 0; ee < Qe; ee++) this._data.push(je[ee]);
          this._needSync = !0
        }
      }
      addMatrix(ee, Qe) {
        this.addUniform(ee, Array.prototype.slice.call(Qe.XRe()))
      }
      addFloat2(ee, Qe, je) {
        const le = [Qe, je];
        this.addUniform(ee, le)
      }
      addFloat3(ee, Qe, je, le) {
        const Me = [Qe, je, le];
        this.addUniform(ee, Me)
      }
      addColor3(ee, Qe) {
        const je = [Qe.r, Qe.g, Qe.b];
        this.addUniform(ee, je)
      }
      addColor4(ee, Qe, je) {
        const le = [Qe.r, Qe.g, Qe.b, je];
        this.addUniform(ee, le)
      }
      addVector3(ee, Qe) {
        const je = [Qe.x, Qe.y, Qe.z];
        this.addUniform(ee, je)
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
        let Qe = 0;
        for (const je in this._uniformLocations)
          if (ee.push(je), 10 === ++Qe) break;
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
      _buffersEqual(ee, Qe) {
        for (let je = 0; je < ee.length; ++je)
          if (ee[je] !== Qe[je]) return !1;
        return !0
      }
      _copyBuffer(ee, Qe) {
        for (let je = 0; je < ee.length; ++je) Qe[je] = ee[je]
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
        let Qe = this._slotByOwner.get(ee);
        if (void 0 === Qe && (Qe = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(ee, Qe), this._ownerCount++, ee._uniformBuffersWithOwnedSlot || (ee._uniformBuffersWithOwnedSlot = []), ee._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(Qe, ee._uniformBuffersWithOwnedSlot)), this._slotGeneration[Qe] === this._dataGeneration) return this._bufferIndex = Qe, this._buffer = this._buffers[Qe][0], this.bindUniformBuffer(), this._slotFrameId[Qe] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const je = this._buffers[Qe][1];
        this._slotFrameId[Qe] === this._currentFrameId && je && !this._buffersEqual(this._bufferData, je) && (Qe = this._takeFreeSlot(!1)), this._bufferIndex = Qe, this._buffer = this._buffers[Qe][0], this.bindUniformBuffer();
        const le = this._buffers[Qe][1];
        le && this._buffersEqual(this._bufferData, le) || (le && this._copyBuffer(this._bufferData, le), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[Qe] = this._currentFrameId, this._slotGeneration[Qe] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(ee) {
        for (let je = 0; je < this._freeSlots.length; ++je) {
          const Qe = this._freeSlots[je];
          if (this._slotFrameId[Qe] !== this._currentFrameId) return ee && (this._freeSlots[je] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), Qe
        }
        this._rebuild();
        const Qe = this._buffers.length - 1;
        return ee || this._freeSlots.push(Qe), Qe
      }
      _releaseOwnerSlot(ee) {
        const Qe = this._slotByOwner?.get(ee);
        if (void 0 === Qe) return;
        this._slotByOwner.delete(ee);
        const je = this._ownerListsBySlot.get(Qe);
        je && (this._removeOwnerBacklink(je), this._ownerListsBySlot.delete(Qe)), this._ownerCount--, this._freeSlots.push(Qe)
      }
      _removeOwnerBacklink(ee) {
        const Qe = ee.indexOf(this); - 1 !== Qe && (ee[Qe] = ee[ee.length - 1], ee.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(ee, Qe, je) {
        this._checkNewFrame();
        let Me = this._uniformLocations[ee];
        if (void 0 === Me) {
          if (this._buffer) return void le.d.Error("Cannot add an uniform after UBO has been created. uniformName=" + ee);
          this.addUniform(ee, je), Me = this._uniformLocations[ee]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let ee = 0; ee < je; ee++) this._bufferData[Me + ee] = Qe[ee];
          this._dataGeneration++
        } else {
          let ee = !1;
          for (let le = 0; le < je; le++)(16 === je && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[Me + le] !== Math.fround(Qe[le])) && (ee = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Me + le] = Qe[le]);
          this._needSync = this._needSync || ee, ee && this._dataGeneration++
        }
      }
      updateUniformArray(ee, Qe, je) {
        this._checkNewFrame();
        const ae = this._uniformLocations[ee];
        if (void 0 === ae) return void le.d.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const Re = this._uniformArraySizes[ee];
        if (this._dynamic) {
          for (let ee = 0; ee < je; ee++) this._bufferData[ae + ee] = Qe[ee];
          this._dataGeneration++
        } else {
          let ee = !1,
            le = 0,
            ne = 0;
          for (let Ye = 0; Ye < je; Ye++)
            if (this._bufferData[ae + 4 * ne + le] !== Me.f.FloatRound(Qe[Ye]) && (ee = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[ae + 4 * ne + le] = Qe[Ye]), le++, le === Re.strideSize) {
              for (; le < 4; le++) this._bufferData[ae + 4 * ne + le] = 0;
              le = 0, ne++
            } this._needSync = this._needSync || ee, ee && this._dataGeneration++
        }
      }
      _cacheMatrix(ee, Qe) {
        this._checkNewFrame();
        const je = this._valueCache[ee],
          le = Qe.updateFlag;
        return (void 0 === je || je !== le) && (this._valueCache[ee] = le, !0)
      }
      _updateMatrix3x3ForUniform(ee, Qe) {
        for (let je = 0; je < 3; je++) ae._TempBuffer[4 * je] = Qe[3 * je], ae._TempBuffer[4 * je + 1] = Qe[3 * je + 1], ae._TempBuffer[4 * je + 2] = Qe[3 * je + 2], ae._TempBuffer[4 * je + 3] = 0;
        this.updateUniform(ee, ae._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(ee, Qe) {
        this._currentEffect.setMatrix3x3(ee, Qe)
      }
      _updateMatrix2x2ForEffect(ee, Qe) {
        this._currentEffect.setMatrix2x2(ee, Qe)
      }
      _updateMatrix2x2ForUniform(ee, Qe) {
        for (let je = 0; je < 2; je++) ae._TempBuffer[4 * je] = Qe[2 * je], ae._TempBuffer[4 * je + 1] = Qe[2 * je + 1], ae._TempBuffer[4 * je + 2] = 0, ae._TempBuffer[4 * je + 3] = 0;
        this.updateUniform(ee, ae._TempBuffer, 8)
      }
      _updateFloatForEffect(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(ee + je, Qe)
      }
      _updateFloatForUniform(ee, Qe) {
        ae._TempBuffer[0] = Qe, this.updateUniform(ee, ae._TempBuffer, 1)
      }
      _updateFloat2ForEffect(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(ee + le, Qe, je)
      }
      _updateFloat2ForUniform(ee, Qe, je) {
        ae._TempBuffer[0] = Qe, ae._TempBuffer[1] = je, this.updateUniform(ee, ae._TempBuffer, 2)
      }
      _updateFloat3ForEffect(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(ee + Me, Qe, je, le)
      }
      _updateFloat3ForUniform(ee, Qe, je, le) {
        ae._TempBuffer[0] = Qe, ae._TempBuffer[1] = je, ae._TempBuffer[2] = le, this.updateUniform(ee, ae._TempBuffer, 3)
      }
      _updateFloat4ForEffect(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(ee + ae, Qe, je, le, Me)
      }
      _updateFloat4ForUniform(ee, Qe, je, le, Me) {
        ae._TempBuffer[0] = Qe, ae._TempBuffer[1] = je, ae._TempBuffer[2] = le, ae._TempBuffer[3] = Me, this.updateUniform(ee, ae._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[ee]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(ee + je, Qe);
            break;
          case 3:
            this._currentEffect.setFloatArray3(ee + je, Qe);
            break;
          case 4:
            this._currentEffect.setFloatArray4(ee + je, Qe);
            break;
          default:
            this._currentEffect.setFloatArray(ee + je, Qe)
        }
      }
      _updateFloatArrayForUniform(ee, Qe) {
        this.updateUniformArray(ee, Qe, Qe.length)
      }
      _updateArrayForEffect(ee, Qe) {
        this._currentEffect.setArray(ee, Qe)
      }
      _updateArrayForUniform(ee, Qe) {
        this.updateUniformArray(ee, Qe, Qe.length)
      }
      _updateIntArrayForEffect(ee, Qe) {
        this._currentEffect.setIntArray(ee, Qe)
      }
      _updateIntArrayForUniform(ee, Qe) {
        ae._TempBufferInt32View.set(Qe), this.updateUniformArray(ee, ae._TempBuffer, Qe.length)
      }
      _updateUIntArrayForEffect(ee, Qe) {
        this._currentEffect.setUIntArray(ee, Qe)
      }
      _updateUIntArrayForUniform(ee, Qe) {
        ae._TempBufferUInt32View.set(Qe), this.updateUniformArray(ee, ae._TempBuffer, Qe.length)
      }
      _updateMatrixForEffect(ee, Qe) {
        this._currentEffect.setMatrix(ee, Qe)
      }
      _updateMatrixForUniform(ee, Qe) {
        this._cacheMatrix(ee, Qe) && this.updateUniform(ee, Qe.XRe(), 16)
      }
      _updateMatricesForEffect(ee, Qe) {
        this._currentEffect.setMatrices(ee, Qe)
      }
      _updateMatricesForUniform(ee, Qe) {
        this.updateUniform(ee, Qe, Qe.length)
      }
      _updateVector3ForEffect(ee, Qe) {
        this._currentEffect.setVector3(ee, Qe)
      }
      _updateVector3ForUniform(ee, Qe) {
        ae._TempBuffer[0] = Qe.x, ae._TempBuffer[1] = Qe.y, ae._TempBuffer[2] = Qe.z, this.updateUniform(ee, ae._TempBuffer, 3)
      }
      _updateVector4ForEffect(ee, Qe) {
        this._currentEffect.setVector4(ee, Qe)
      }
      _updateVector4ForUniform(ee, Qe) {
        ae._TempBuffer[0] = Qe.x, ae._TempBuffer[1] = Qe.y, ae._TempBuffer[2] = Qe.z, ae._TempBuffer[3] = Qe.w, this.updateUniform(ee, ae._TempBuffer, 4)
      }
      _updateColor3ForEffect(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(ee + je, Qe)
      }
      _updateColor3ForUniform(ee, Qe) {
        ae._TempBuffer[0] = Qe.r, ae._TempBuffer[1] = Qe.g, ae._TempBuffer[2] = Qe.b, this.updateUniform(ee, ae._TempBuffer, 3)
      }
      _updateColor4ForEffect(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(ee + le, Qe, je)
      }
      _updateDirectColor4ForEffect(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(ee + je, Qe)
      }
      _updateColor4ForUniform(ee, Qe, je) {
        ae._TempBuffer[0] = Qe.r, ae._TempBuffer[1] = Qe.g, ae._TempBuffer[2] = Qe.b, ae._TempBuffer[3] = je, this.updateUniform(ee, ae._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(ee, Qe) {
        ae._TempBuffer[0] = Qe.r, ae._TempBuffer[1] = Qe.g, ae._TempBuffer[2] = Qe.b, ae._TempBuffer[3] = Qe.a, this.updateUniform(ee, ae._TempBuffer, 4)
      }
      _updateIntForEffect(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(ee + je, Qe)
      }
      _updateIntForUniform(ee, Qe) {
        ae._TempBufferInt32View[0] = Qe, this.updateUniform(ee, ae._TempBuffer, 1)
      }
      _updateInt2ForEffect(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(ee + le, Qe, je)
      }
      _updateInt2ForUniform(ee, Qe, je) {
        ae._TempBufferInt32View[0] = Qe, ae._TempBufferInt32View[1] = je, this.updateUniform(ee, ae._TempBuffer, 2)
      }
      _updateInt3ForEffect(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(ee + Me, Qe, je, le)
      }
      _updateInt3ForUniform(ee, Qe, je, le) {
        ae._TempBufferInt32View[0] = Qe, ae._TempBufferInt32View[1] = je, ae._TempBufferInt32View[2] = le, this.updateUniform(ee, ae._TempBuffer, 3)
      }
      _updateInt4ForEffect(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(ee + ae, Qe, je, le, Me)
      }
      _updateInt4ForUniform(ee, Qe, je, le, Me) {
        ae._TempBufferInt32View[0] = Qe, ae._TempBufferInt32View[1] = je, ae._TempBufferInt32View[2] = le, ae._TempBufferInt32View[3] = Me, this.updateUniform(ee, ae._TempBuffer, 4)
      }
      _updateUIntForEffect(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(ee + je, Qe)
      }
      _updateUIntForUniform(ee, Qe) {
        ae._TempBufferUInt32View[0] = Qe, this.updateUniform(ee, ae._TempBuffer, 1)
      }
      _updateUInt2ForEffect(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(ee + le, Qe, je)
      }
      _updateUInt2ForUniform(ee, Qe, je) {
        ae._TempBufferUInt32View[0] = Qe, ae._TempBufferUInt32View[1] = je, this.updateUniform(ee, ae._TempBuffer, 2)
      }
      _updateUInt3ForEffect(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(ee + Me, Qe, je, le)
      }
      _updateUInt3ForUniform(ee, Qe, je, le) {
        ae._TempBufferUInt32View[0] = Qe, ae._TempBufferUInt32View[1] = je, ae._TempBufferUInt32View[2] = le, this.updateUniform(ee, ae._TempBuffer, 3)
      }
      _updateUInt4ForEffect(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(ee + ae, Qe, je, le, Me)
      }
      _updateUInt4ForUniform(ee, Qe, je, le, Me) {
        ae._TempBufferUInt32View[0] = Qe, ae._TempBufferUInt32View[1] = je, ae._TempBufferUInt32View[2] = le, ae._TempBufferUInt32View[3] = Me, this.updateUniform(ee, ae._TempBuffer, 4)
      }
      setTexture(ee, Qe) {
        this._currentEffect.setTexture(ee, Qe)
      }
      setTextureArray(ee, Qe) {
        this._currentEffect.setTextureArray(ee, Qe)
      }
      bindTexture(ee, Qe) {
        this._currentEffect._bindTexture(ee, Qe)
      }
      updateUniformDirectly(ee, Qe) {
        this.updateUniform(ee, Qe, Qe.length), this.update()
      }
      bindToEffect(ee, Qe) {
        this._currentEffect = ee, this._currentEffectName = Qe
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(ee) {
        if (!this._buffers) return this._buffer === ee;
        for (let Qe = 0; Qe < this._buffers.length; ++Qe) {
          if (this._buffers[Qe][0] === ee) return this._bufferIndex = Qe, this._buffer = ee, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[Qe][1] && (this._bufferData.set(this._buffers[Qe][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(ee) {
        return void 0 !== this._uniformLocations[ee]
      }
      dispose() {
        if (this._noUBO) return;
        const ee = this._engine._uniformBuffers,
          Qe = ee.indexOf(this);
        if (-1 !== Qe && (ee[Qe] = ee[ee.length - 1], ee.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let ee = 0; ee < this._buffers.length; ++ee) {
            const Qe = this._buffers[ee][0];
            this._engine._releaseBuffer(Qe)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    ae._MAX_UNIFORM_SIZE = 256, ae._TempBuffer = new Float32Array(ae._MAX_UNIFORM_SIZE), ae._TempBufferInt32View = new Int32Array(ae._TempBuffer.buffer), ae._TempBufferUInt32View = new Uint32Array(ae._TempBuffer.buffer)
  },
  44353: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    var le = je(44355);
    class Me extends le.e {
      constructor(ee) {
        super(), this._buffer = ee
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  44424: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye,
      g: () => re
    });
    const le = "__bjs_serializable__",
      Me = new WeakMap;

    function ae(ee, Qe) {
      return Object.prototype.hasOwnProperty.call(ee, Qe)
    }
    const Re = function() {
      let ee = Symbol.metadata;
      return ee || (ee = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: ee
      })), ee
    }();

    function ne(ee) {
      return "function" === typeof ee ? ee : ee?.constructor
    }

    function Ye(ee) {
      if (!ee) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(Re)}) polyfill must run before decorated classes are evaluated.`);
      return ae(ee, le) || (ee[le] = {}), ee[le]
    }

    function re(ee) {
      const Qe = ne(ee),
        je = Qe ? Qe[Re] : void 0;
      if (!je) return {};
      const Ye = Me.get(je);
      if (Ye) return Ye;
      const re = {},
        oe = [];
      let Ke = je;
      for (; Ke;) oe.push(Ke), Ke = Object.getPrototypeOf(Ke);
      for (const Me of oe)
        if (ae(Me, le)) {
          const ee = Me[le];
          for (const Qe in ee) re[Qe] = ee[Qe]
        } return Me.set(je, re), re
    }
  },
  44419: (ee, Qe, je) => {
    je.d(Qe, {
      B: () => ne,
      E: () => oe,
      G: () => Ke,
      J: () => Re,
      b: () => pe,
      d: () => ae,
      f: () => me,
      i: () => Ae,
      l: () => Ye,
      o: () => we,
      q: () => re,
      u: () => Ne,
      y: () => ie,
      z: () => fe
    });
    var le = je(44424);

    function Me(ee, Qe) {
      return (je, Me) => {
        if (!Me.metadata) return;
        const ae = String(Me.name),
          Re = (0, le.c)(Me.metadata);
        Re[ae] || (Re[ae] = {
          type: ee,
          sourceName: Qe
        })
      }
    }

    function ae(ee) {
      return function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (je, le) => {
          const Me = Qe || "_" + String(le.name);
          return {
            init(ee) {
              return void 0 === ee && Me in this || (this[Me] = ee), ee
            },
            get() {
              return this[Me]
            },
            set(Qe) {
              "function" === typeof this[Me]?.equals && this[Me].equals(Qe) || this[Me] !== Qe && (this[Me] = Qe, this[ee]())
            }
          }
        }
      }(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Re(ee) {
      return Me(0, ee)
    }

    function ne(ee) {
      return Me(1, ee)
    }

    function Ye(ee) {
      return Me(2, ee)
    }

    function re(ee) {
      return Me(3, ee)
    }

    function oe(ee) {
      return Me(4, ee)
    }

    function Ke(ee) {
      return Me(5, ee)
    }

    function ie(ee) {
      return Me(6, ee)
    }

    function Ae(ee) {
      return Me(7, ee)
    }

    function we(ee) {
      return Me(8, ee)
    }

    function fe(ee) {
      return Me(10, ee)
    }

    function Ne(ee) {
      return Me(12, ee)
    }

    function Pe(ee, Qe, je) {
      const le = String(Qe.name);
      let Me = null;
      const ae = function() {
        if (null === Me) {
          Me = ee, "undefined" !== typeof _native && _native[le] && (Me = je(_native[le], ee));
          const Re = this && (Qe.static ? this : Object.getPrototypeOf(this));
          Re?.[le] === ae && (Re[le] = Me)
        }
        for (var Re = arguments.length, ne = new Array(Re), Ye = 0; Ye < Re; Ye++) ne[Ye] = arguments[Ye];
        return Me.apply(this, ne)
      };
      return ae
    }

    function me(ee, Qe) {
      return Pe(ee, Qe, (ee => ee))
    }

    function pe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (je, le) => {
        const Me = Qe || "_" + String(le.name);
        return {
          get() {
            return this[Me]?.value
          },
          set(Qe) {
            "function" === typeof this[Me]?.value?.equals && this[Me].value.equals(Qe) || this[Me].value !== Qe && (this[Me].value = Qe, this[ee]())
          }
        }
      }
    }
    me.filter = function(ee) {
      return (Qe, je) => Pe(Qe, je, ((Qe, je) => function() {
        for (var le = arguments.length, Me = new Array(le), ae = 0; ae < le; ae++) Me[ae] = arguments[ae];
        return ee(...Me) ? Qe(...Me) : je.apply(this, Me)
      }))
    }
  },
  44441: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re
    });
    var le = je(44307),
      Me = je(44447),
      ae = je(41046),
      Re = je(40916),
      ne = je(44424);
    const Ye = function(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ae = ee();
      Me.c && Me.c.HasTags(Qe) && Me.c.AddTagsTo(ae, Me.c.GetTags(Qe, !0));
      const Re = (0, ne.g)(ae),
        Ye = {};
      for (const Me in Re) {
        const ee = Re[Me],
          ne = Qe[Me],
          oe = ee.type;
        if (void 0 !== ne && null !== ne && ("uniqueId" !== Me || re.AllowLoadingUniqueId)) switch (oe) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof ne.slice ? ae[Me] = ne.slice() : ae[Me] = ne;
            break;
          case 1:
            le.cloneTexturesOnlyOnce && Ye[ne.uniqueId] ? ae[Me] = Ye[ne.uniqueId] : (ae[Me] = je || ne.isRenderTarget ? ne : ne.clone(), Ye[ne.uniqueId] = ae[Me]);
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
            ae[Me] = je ? ne : ne.clone()
        }
      }
      return ae
    };
    class re {
      static AppendSerializedAnimations(ee, Qe) {
        if (ee.animations) {
          Qe.animations = [];
          for (let je = 0; je < ee.animations.length; je++) {
            const le = ee.animations[je];
            Qe.animations.push(le.serialize())
          }
        }
      }
      static Serialize(ee, Qe) {
        Qe || (Qe = {}), Me.c && (Qe.tags = Me.c.GetTags(ee));
        const je = (0, ne.g)(ee);
        for (const le in je) {
          const Me = je[le],
            ae = Me.sourceName || le,
            Re = Me.type,
            ne = ee[le];
          if (void 0 !== ne && null !== ne && ("uniqueId" !== le || re.AllowLoadingUniqueId)) switch (Re) {
            case 0:
              Array.isArray(ne) ? Qe[ae] = ne.slice() : Qe[ae] = ne;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              Qe[ae] = ne.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              Qe[ae] = ne.XRe();
              break;
            case 6:
            case 11:
              Qe[ae] = ne.id
          }
        }
        return Qe
      }
      static ParseProperties(ee, Qe, je, le) {
        le || (le = "");
        const Me = (0, ne.g)(Qe);
        for (const ne in Me) {
          const Ye = Me[ne],
            oe = ee[Ye.sourceName || ne],
            Ke = Ye.type;
          if (void 0 !== oe && null !== oe && ("uniqueId" !== ne || re.AllowLoadingUniqueId)) {
            const ee = Qe;
            switch (Ke) {
              case 0:
                ee[ne] = oe;
                break;
              case 1:
                je && (ee[ne] = re._TextureParser(oe, je, le));
                break;
              case 2:
                ee[ne] = ae.d.FromArray(oe);
                break;
              case 3:
                ee[ne] = re._FresnelParametersParser(oe);
                break;
              case 4:
                ee[ne] = Re.o.FromArray(oe);
                break;
              case 5:
                ee[ne] = Re.q.FromArray(oe);
                break;
              case 6:
                je && (ee[ne] = je.getLastMeshById(oe));
                break;
              case 7:
                ee[ne] = re._ColorCurvesParser(oe);
                break;
              case 8:
                ee[ne] = ae.h.FromArray(oe);
                break;
              case 9:
                ee[ne] = re._ImageProcessingConfigurationParser(oe);
                break;
              case 10:
                ee[ne] = Re.f.FromArray(oe);
                break;
              case 11:
                je && (ee[ne] = je.getCameraById(oe));
                break;
              case 12:
                ee[ne] = Re.b.FromArray(oe);
                break;
              case 13:
                ee[ne] = Re.u.FromArray(oe)
            }
          }
        }
      }
      static Parse(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const ae = ee();
        return Me.c && Me.c.AddTagsTo(ae, Qe.tags), re.ParseProperties(Qe, ae, je, le), ae
      }
      static Clone(ee, Qe) {
        return Ye(ee, Qe, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(ee, Qe) {
        return Ye(ee, Qe, !0)
      }
    }
    re.AllowLoadingUniqueId = !1, re._ImageProcessingConfigurationParser = ee => {
      throw (0, le.m)("ImageProcessingConfiguration")
    }, re._FresnelParametersParser = ee => {
      throw (0, le.m)("FresnelParameters")
    }, re._ColorCurvesParser = ee => {
      throw (0, le.m)("ColorCurves")
    }, re._TextureParser = (ee, Qe, je) => {
      throw (0, le.m)("Texture")
    }
  },
  44372: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me
    });
    var le = je(44334);
    class Me {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = Me.Enabled, this._lastSecValueCount++
      }
      addCount(ee, Qe) {
        Me.Enabled && (this._current += ee, this._hasCurrentValue = !0, Qe && this._fetchResult())
      }
      beginMonitoring() {
        Me.Enabled && (this._startMonitoringTime = le.d.Now)
      }
      endMonitoring() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!Me.Enabled) return;
        ee && this.fetchNewFrame();
        const Qe = le.d.Now;
        this._current = Qe - this._startMonitoringTime, this._hasCurrentValue = !0, ee && this._fetchResult()
      }
      qK() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const ee = le.d.Now;
        ee - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = ee, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    Me.Enabled = !0
  },
  44532: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      i: () => le
    });
    class le {
      constructor(ee) {
        this.length = 0, this.data = new Array(ee), this._id = le._GlobalId++
      }
      push(ee) {
        this.data[this.length++] = ee, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(ee) {
        for (let Qe = 0; Qe < this.length; Qe++) ee(this.data[Qe])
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
          for (let Qe = 0; Qe < ee.length; Qe++) this.data[this.length++] = (ee.data || ee)[Qe]
        }
      }
      indexOf(ee) {
        const Qe = this.data.indexOf(ee);
        return Qe >= this.length ? -1 : Qe
      }
      contains(ee) {
        return -1 !== this.indexOf(ee)
      }
    }
    le._GlobalId = 0;
    class Me extends le {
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
          for (let Qe = 0; Qe < ee.length; Qe++) {
            const je = (ee.data || ee)[Qe];
            this.pushNoDuplicate(je)
          }
        }
      }
    }
  },
  44447: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    class le {
      static Eval(ee, Qe) {
        return "true" === (ee = ee.match(/\([^()]*\)/g) ? ee.replace(/\([^()]*\)/g, (ee => (ee = ee.slice(1, ee.length - 1), le._HandleParenthesisContent(ee, Qe)))) : le._HandleParenthesisContent(ee, Qe)) || "false" !== ee && le.Eval(ee, Qe)
      }
      static _HandleParenthesisContent(ee, Qe) {
        let je;
        Qe = Qe || (ee => "true" === ee);
        const Me = ee.split("||");
        for (const ae in Me)
          if (Object.prototype.hasOwnProperty.call(Me, ae)) {
            let ee = le._SimplifyNegation(Me[ae].trim());
            const Re = ee.split("&&");
            if (Re.length > 1)
              for (let Me = 0; Me < Re.length; ++Me) {
                const ae = le._SimplifyNegation(Re[Me].trim());
                if (je = "true" !== ae && "false" !== ae ? "!" === ae[0] ? !Qe(ae.substring(1)) : Qe(ae) : "true" === ae, !je) {
                  ee = "false";
                  break
                }
              }
            if (je || "true" === ee) {
              je = !0;
              break
            }
            je = "true" !== ee && "false" !== ee ? "!" === ee[0] ? !Qe(ee.substring(1)) : Qe(ee) : "true" === ee
          } return je ? "true" : "false"
      }
      static _SimplifyNegation(ee) {
        return "!true" === (ee = (ee = ee.replace(/^[\s!]+/, (ee => (ee = ee.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? ee = "false" : "!false" === ee && (ee = "true"), ee
      }
    }
    class Me {
      static EnableFor(ee) {
        ee._tags = ee._tags || {}, ee.hasTags = () => Me.HasTags(ee), ee.addTags = Qe => Me.AddTagsTo(ee, Qe), ee.removeTags = Qe => Me.RemoveTagsFrom(ee, Qe), ee.matchesTagsQuery = Qe => Me.MatchesQuery(ee, Qe)
      }
      static DisableFor(ee) {
        delete ee._tags, delete ee.hasTags, delete ee.addTags, delete ee.removeTags, delete ee.matchesTagsQuery
      }
      static HasTags(ee) {
        if (!ee._tags) return !1;
        const Qe = ee._tags;
        for (const je in Qe)
          if (Object.prototype.hasOwnProperty.call(Qe, je)) return !0;
        return !1
      }
      static GetTags(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ee._tags) return null;
        if (Qe) {
          const Qe = [];
          for (const je in ee._tags) Object.prototype.hasOwnProperty.call(ee._tags, je) && !0 === ee._tags[je] && Qe.push(je);
          return Qe.join(" ")
        }
        return ee._tags
      }
      static AddTagsTo(ee, Qe) {
        if (!Qe) return;
        if ("string" !== typeof Qe) return;
        const je = Qe.split(" ");
        for (const le of je) Me._AddTagTo(ee, le)
      }
      static _AddTagTo(ee, Qe) {
        "" !== (Qe = Qe.trim()) && "true" !== Qe && "false" !== Qe && (Qe.match(/[\s]/) || Qe.match(/^([!]|([|]|[&]){2})/) || (Me.EnableFor(ee), ee._tags[Qe] = !0))
      }
      static RemoveTagsFrom(ee, Qe) {
        if (!Me.HasTags(ee)) return;
        const je = Qe.split(" ");
        for (const le in je) Me._RemoveTagFrom(ee, je[le])
      }
      static _RemoveTagFrom(ee, Qe) {
        delete ee._tags[Qe]
      }
      static MatchesQuery(ee, Qe) {
        return void 0 === Qe || ("" === Qe ? Me.HasTags(ee) : le.Eval(Qe, (Qe => Me.HasTags(ee) && ee._tags[Qe])))
      }
    }
  },
  44564: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(44558),
      Me = je(40942);
    class ae {
      constructor(ee) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new Me.e, this._scene = ee
      }
      _prepareBuffers() {
        if (this._vertexBuffers[le.m.PositionKind]) return;
        const ee = [];
        ee.push(1, 1), ee.push(-1, 1), ee.push(-1, -1), ee.push(1, -1), this._vertexBuffers[le.m.PositionKind] = new le.m(this._scene.Dw(), ee, le.m.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const ee = [];
        ee.push(0), ee.push(1), ee.push(2), ee.push(0), ee.push(2), ee.push(3), this._indexBuffer = this._scene.Dw().createIndexBuffer(ee)
      }
      _getActivePostProcesses(ee) {
        const Qe = this._activePostProcesses;
        Qe.length = 0;
        for (let je = 0; je < ee.length; je++) {
          const le = ee[je];
          le && Qe.push(le)
        }
        return Qe
      }
      _rebuild() {
        const ee = this._vertexBuffers[le.m.PositionKind];
        ee && (ee._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const je = this._scene.activeCamera;
        return !!je && (Qe = Qe || this._getActivePostProcesses(je._postProcesses), !(!Qe || 0 === Qe.length || !this._scene.postProcessesEnabled) && (Qe[0].activate(je, ee, null !== Qe && void 0 !== Qe), !0))
      }
      directRender(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ee.length;
        const ne = this._scene.Dw();
        for (let Ye = 0; Ye < Re; Ye++) {
          Ye < ee.length - 1 ? ee[Ye + 1].activate(this._scene.activeCamera || this._scene, Qe?.texture) : (Qe ? ne.bindFramebuffer(Qe, le, void 0, void 0, je, Me) : ae || ne.restoreDefaultFramebuffer(), ne._debugInsertMarker?.(`post process ${ee[Ye].name} output`));
          const Re = ee[Ye],
            re = Re.apply();
          re && (Re.onBeforeRenderObservable.notifyObservers(re), this._prepareBuffers(), ne.bindBuffers(this._vertexBuffers, this._indexBuffer, re), ne.drawElementsType(0, 0, 6), Re.onAfterRenderObservable.notifyObservers(re))
        }
        ne.setDepthBuffer(!0), ne.setDepthWrite(!0)
      }
      _finalizeFrame(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ae = this._scene.activeCamera;
        if (!ae) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (le = le || this._getActivePostProcesses(ae._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const Re = this._scene.Dw();
        for (let ne = 0, Ye = le.length; ne < Ye; ne++) {
          const re = le[ne];
          if (ne < Ye - 1 ? re._outputTexture = le[ne + 1].activate(ae, Qe?.texture) : (Qe ? (Re.bindFramebuffer(Qe, je, void 0, void 0, Me), re._outputTexture = Qe) : (Re.restoreDefaultFramebuffer(), re._outputTexture = null), Re._debugInsertMarker?.(`post process ${le[ne].name} output`)), ee) break;
          const oe = re.apply();
          oe && (re.onBeforeRenderObservable.notifyObservers(oe), this._prepareBuffers(), Re.bindBuffers(this._vertexBuffers, this._indexBuffer, oe), Re.drawElementsType(0, 0, 6), re.onAfterRenderObservable.notifyObservers(oe))
        }
        Re.setDepthBuffer(!0), Re.setDepthWrite(!0), Re.setAlphaMode(0)
      }
      dispose() {
        const ee = this._vertexBuffers[le.m.PositionKind];
        ee && (ee.dispose(), this._vertexBuffers[le.m.PositionKind] = null), this._indexBuffer && (this._scene.Dw()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  44582: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re
    });
    var le = je(44532),
      Me = je(40916);
    const ae = [],
      Re = [];
    let ne = !1;

    function Ye(ee, Qe) {
      for (; ee.length < Qe;) ee.push(void 0)
    }
    class re {
      set opaqueSortCompareFn(ee) {
        this._opaqueSortCompareFn = ee || re.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(ee) {
        this._alphaTestSortCompareFn = ee || re.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(ee) {
        this._transparentSortCompareFn = ee || re.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = ee, this._opaqueSubMeshes = new le.i(256), this._transparentSubMeshes = new le.i(256), this._alphaTestSubMeshes = new le.i(256), this._depthOnlySubMeshes = new le.i(256), this._particleSystems = new le.i(256), this._spriteManagers = new le.i(256), this._empty = !0, this._edgesRenderers = new le.e(16), this.disableDepthPrePass = !1, this._scene = Qe, this.opaqueSortCompareFn = je, this.alphaTestSortCompareFn = Me, this.transparentSortCompareFn = ae
      }
      render(ee, Qe, je, le) {
        let Me = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          ae = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Re = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          ne = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Ye = arguments.length > 8 ? arguments[8] : void 0;
        if (ee) return void ee(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const re = this._scene.Dw();
        Me && 0 !== this._depthOnlySubMeshes.length && (re.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), re.setColorWrite(!0)), ae && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), Re && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const oe = re.getStencilBuffer();
        if (re.setStencilBuffer(!1), Qe && this._renderSprites(), je && this._renderParticles(le), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), ne && (Ye || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (re.setStencilBuffer(oe), Ye) Ye(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const ee = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            ee.length && this._renderTransparent(ee)
          } else this._renderTransparent(this._transparentSubMeshes);
          re.setAlphaMode(0)
        }
        if (re.setStencilBuffer(!1), ae && this._edgesRenderers.length) {
          for (let ee = 0; ee < this._edgesRenderers.length; ee++) this._edgesRenderers.data[ee].render();
          re.setAlphaMode(0)
        }
        re.setStencilBuffer(oe)
      }
      _renderOpaqueSorted(ee) {
        re._RenderSorted(ee, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(ee) {
        re._RenderSorted(ee, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(ee) {
        re._RenderSorted(ee, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(ee, Qe, je, le, ae) {
        let oe, Ke = 0;
        const ie = je ? je.globalPosition : re._ZeroVector;
        if (le && Qe !== re.PainterSortCompare)
          for (; Ke < ee.length; Ke++) oe = ee.data[Ke], oe._alphaIndex = oe.getMesh().alphaIndex, oe._distanceToCamera = Me.q.Distance(oe.wZ().loe.centerWorld, ie);
        const Ae = ee.length;
        let we = ee.data;
        const fe = Ae !== we.length && !ne;
        if (fe) {
          for (ne = !0, Ye(Re, Ae), Ke = 0; Ke < Ae; Ke++) Re[Ke] = we[Ke];
          we = Re
        } else Ae !== we.length && (we = we.slice(0, Ae));
        try {
          Qe && re._StableSort(we, Ae, Qe), re._DrawSorted(we, Ae, le, ae)
        } finally {
          fe && (Re.fill(void 0, 0, Ae), ne = !1)
        }
      }
      static _DrawSorted(ee, Qe, je, le) {
        let Me;
        const ae = ee[0].getMesh().yE();
        for (let Re = 0; Re < Qe; Re++) {
          if (Me = ee[Re], ae._activeMeshesFrozenButKeepClipping && !Me.isInFrustum(ae._frustumPlanes)) continue;
          let Qe = !1;
          if (je) {
            const ee = Me.Mf();
            if (ee && ee.needDepthPrePass && !le) {
              Qe = !0;
              const je = ee.yE().Dw();
              je.setColorWrite(!1), je.setAlphaMode(0), Me.render(!1), je.setColorWrite(!0)
            }
          }
          const ne = Me._renderingMesh;
          !Qe && ne._renderRunFollower(Me, je) || Me.render(je)
        }
      }
      static _StableSort(ee, Qe, je) {
        for (let le = 0; le < Qe; le += 16) {
          const Me = Math.min(le + 16, Qe);
          for (let Qe = le + 1; Qe < Me; Qe++) {
            const Me = ee[Qe];
            let ae = le,
              Re = Qe;
            for (; ae < Re;) {
              const Qe = ae + Re >>> 1;
              je(Me, ee[Qe]) < 0 ? Re = Qe : ae = Qe + 1
            }
            for (let je = Qe; je > ae; je--) ee[je] = ee[je - 1];
            ee[ae] = Me
          }
        }
        if (!(Qe <= 16)) {
          Ye(ae, Qe);
          try {
            let le = ee,
              Me = ae;
            for (let ee = 16; ee < Qe; ee *= 2) {
              for (let Re = 0; Re < Qe; Re += 2 * ee) {
                const ae = Math.min(Re + ee, Qe),
                  ne = Math.min(Re + 2 * ee, Qe);
                let Ye = Re,
                  re = ae,
                  oe = Re;
                if (ae < ne && je(le[ae], le[ae - 1]) < 0)
                  for (; Ye < ae && re < ne;) Me[oe++] = je(le[re], le[Ye]) < 0 ? le[re++] : le[Ye++];
                for (; Ye < ae;) Me[oe++] = le[Ye++];
                for (; re < ne;) Me[oe++] = le[re++]
              }
              const ae = Me;
              Me = le, le = ae
            }
            if (le !== ee)
              for (let je = 0; je < Qe; je++) ee[je] = le[je]
          } finally {
            ae.fill(void 0, 0, Qe)
          }
        }
      }
      static defaultTransparentSortCompare(ee, Qe) {
        return ee._alphaIndex > Qe._alphaIndex ? 1 : ee._alphaIndex < Qe._alphaIndex ? -1 : re.backToFrontSortCompare(ee, Qe)
      }
      static backToFrontSortCompare(ee, Qe) {
        return ee._distanceToCamera < Qe._distanceToCamera ? 1 : ee._distanceToCamera > Qe._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(ee, Qe) {
        return ee._distanceToCamera < Qe._distanceToCamera ? -1 : ee._distanceToCamera > Qe._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(ee, Qe) {
        const je = ee.getMesh(),
          le = Qe.getMesh();
        return je.material && le.material ? je.material.uniqueId - le.material.uniqueId : je.uniqueId - le.uniqueId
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
      dispatch(ee, Qe, je) {
        void 0 === Qe && (Qe = ee.getMesh()), void 0 === je && (je = ee.Mf()), null !== je && void 0 !== je && (je.needAlphaBlendingForMesh(Qe) ? this._transparentSubMeshes.push(ee) : je.needAlphaTestingForMesh(Qe) ? (je.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(ee), this._alphaTestSubMeshes.push(ee)) : (je.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(ee), this._opaqueSubMeshes.push(ee)), Qe._renderingGroup = this, Qe._edgesRenderer && Qe.isEnabled() && Qe.isVisible && Qe._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(Qe._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(ee) {
        this._spriteManagers.push(ee), this._empty = !1
      }
      dispatchParticles(ee) {
        this._particleSystems.push(ee), this._empty = !1
      }
      _renderParticles(ee) {
        if (0 === this._particleSystems.length) return;
        const Qe = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let je = 0; je < this._particleSystems.length; je++) {
          const le = this._particleSystems.data[je];
          if (0 === (Qe && Qe.layerMask & le.layerMask)) continue;
          const Me = le.emitter;
          Me.position && ee && -1 === ee.indexOf(Me) || this._scene._activeParticles.addCount(le.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const ee = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let Qe = 0; Qe < this._spriteManagers.length; Qe++) {
          const je = this._spriteManagers.data[Qe];
          0 !== (ee && ee.layerMask & je.layerMask) && je.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    re._ZeroVector = Me.q.Zero()
  },
  44575: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae
    });
    var le = je(44582);
    class Me {}
    class ae {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ee) {
        this._disableDepthPrePass = ee;
        for (const Qe of this._renderingGroups) Qe.disableDepthPrePass = ee
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(ee) {
        ee !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = ee, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const ee of this._scene.meshes)
          if (ee.fT)
            for (const Qe of ee.fT) Qe._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const ee of this._scene.spriteManagers) ee._wasDispatched = !1;
        for (const ee of this._scene.pT) ee._wasDispatched = !1
      }
      constructor(ee) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new Me, this._maintainStateBetweenFrames = !1, this._scene = ee;
        for (let Qe = ae.MIN_RENDERINGGROUPS; Qe < ae.MAX_RENDERINGGROUPS; Qe++) this._autoClearDepthStencil[Qe] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(ee) {
        const Qe = ee || 0;
        return this._prepareRenderingGroup(Qe), this._renderingGroups[Qe]
      }
      _clearDepthStencilBuffer() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.Dw().clear(null, !1, ee, Qe), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(ee, Qe, je, le) {
        let Me = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Re = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          ne = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Ye = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          re = arguments.length > 8 ? arguments[8] : void 0,
          oe = arguments.length > 9 ? arguments[9] : void 0;
        const Ke = this._renderingGroupInfo;
        Ke.KN = this._scene, Ke.camera = this._scene.activeCamera, Ke.renderingManager = this;
        const ie = oe ?? this._scene.spriteManagers;
        if (ie && le)
          for (let ae = 0; ae < ie.length; ae++) {
            const ee = ie[ae];
            this.dispatchSprites(ee)
          }
        for (let Ae = ae.MIN_RENDERINGGROUPS; Ae < ae.MAX_RENDERINGGROUPS; Ae++) {
          this._depthStencilBufferAlreadyCleaned = Ae === ae.MIN_RENDERINGGROUPS;
          const oe = this._renderingGroups[Ae];
          if (!oe || oe._empty) continue;
          const ie = 1 << Ae;
          if (Ke.renderingGroupId = Ae, this._scene.onBeforeRenderingGroupObservable.notifyObservers(Ke, ie), ae.AUTOCLEAR) {
            const ee = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(Ae) : this._autoClearDepthStencil[Ae];
            ee && ee.autoClear && this._clearDepthStencilBuffer(ee.depth, ee.stencil)
          }
          for (let ee = 0, Qe = this._scene._beforeRenderingGroupDrawStage; ee < Qe.length; ee++) {
            Qe[ee].action(Ae)
          }
          oe.render(ee, le, je, Qe, Me, Re, ne, Ye, re);
          for (let ee = 0, Qe = this._scene._afterRenderingGroupDrawStage; ee < Qe.length; ee++) {
            Qe[ee].action(Ae)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(Ke, ie)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let ee = ae.MIN_RENDERINGGROUPS; ee < ae.MAX_RENDERINGGROUPS; ee++) {
            const Qe = this._renderingGroups[ee];
            Qe && Qe.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let ee = ae.MIN_RENDERINGGROUPS; ee < ae.MAX_RENDERINGGROUPS; ee++) {
            const Qe = this._renderingGroups[ee];
            Qe && Qe.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let ee = ae.MIN_RENDERINGGROUPS; ee < ae.MAX_RENDERINGGROUPS; ee++) {
          const Qe = this._renderingGroups[ee];
          Qe && Qe.dispose()
        }
      }
      _prepareRenderingGroup(ee) {
        void 0 === this._renderingGroups[ee] && (this._renderingGroups[ee] = new le.c(ee, this._scene, this._customOpaqueSortCompareFn[ee], this._customAlphaTestSortCompareFn[ee], this._customTransparentSortCompareFn[ee]), this._renderingGroups[ee].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(ee) {
        this.maintainStateBetweenFrames && ee._wasDispatched || (ee._wasDispatched = !0, this.getRenderingGroup(ee.renderingGroupId).dispatchSprites(ee))
      }
      dispatchParticles(ee) {
        this.maintainStateBetweenFrames && ee._wasDispatched || (ee._wasDispatched = !0, this.getRenderingGroup(ee.renderingGroupId).dispatchParticles(ee))
      }
      dispatch(ee, Qe, je) {
        void 0 === Qe && (Qe = ee.getMesh()), this.maintainStateBetweenFrames && ee._wasDispatched || (ee._wasDispatched = !0, this.getRenderingGroup(Qe.renderingGroupId).dispatch(ee, Qe, je))
      }
      setRenderingOrder(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[ee] = Qe, this._customAlphaTestSortCompareFn[ee] = je, this._customTransparentSortCompareFn[ee] = le, this._renderingGroups[ee]) {
          const Qe = this._renderingGroups[ee];
          Qe.opaqueSortCompareFn = this._customOpaqueSortCompareFn[ee], Qe.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[ee], Qe.transparentSortCompareFn = this._customTransparentSortCompareFn[ee]
        }
      }
      setRenderingAutoClearDepthStencil(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[ee] = {
          autoClear: Qe,
          depth: je,
          stencil: le
        }
      }
      getAutoClearDepthStencilSetup(ee) {
        return this._autoClearDepthStencil[ee]
      }
    }
    ae.MAX_RENDERINGGROUPS = 4, ae.MIN_RENDERINGGROUPS = 0, ae.AUTOCLEAR = !0
  },
  44341: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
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
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[Qe] !== ee && (ee ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[Qe] = ee, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(ee, Qe, je, le) {
        this._blendConstants[0] === ee && this._blendConstants[1] === Qe && this._blendConstants[2] === je && this._blendConstants[3] === le || (this._blendConstants[0] = ee, this._blendConstants[1] = Qe, this._blendConstants[2] = je, this._blendConstants[3] = le, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(ee, Qe, je, le) {
        const Me = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[Me + 0] === ee && this._blendFunctionParameters[Me + 1] === Qe && this._blendFunctionParameters[Me + 2] === je && this._blendFunctionParameters[Me + 3] === le || (this._blendFunctionParameters[Me + 0] = ee, this._blendFunctionParameters[Me + 1] = Qe, this._blendFunctionParameters[Me + 2] = je, this._blendFunctionParameters[Me + 3] = le, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(ee, Qe) {
        const je = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[je + 0] === ee && this._blendEquationParameters[je + 1] === Qe || (this._blendEquationParameters[je + 0] = ee, this._blendEquationParameters[je + 1] = Qe, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== Qe && (this._numTargets = Qe, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== je && (this._blendDisabledTargetsMask = je, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (ee.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === Qe || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (Qe > 1 && 0 !== je && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & je) ? ee.enable(ee.BLEND) : ee.disable(ee.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (ee.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (ee.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const le = ee;
        if (this._isAlphaBlendDirty) {
          for (let Me = 0; Me < Qe; Me++) {
            const Qe = Me < this._numTargetEnabled ? Me : 0;
            this._alphaBlend[Qe] && 0 === (je & 1 << Me) ? le.enableIndexed(ee.BLEND, Me) : le.disableIndexed(ee.BLEND, Me)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let ee = 0; ee < Qe; ee++) {
            const Qe = ee < this._numTargetEnabled ? 4 * ee : 0;
            le.blendFuncSeparateIndexed(ee, this._blendFunctionParameters[Qe + 0], this._blendFunctionParameters[Qe + 1], this._blendFunctionParameters[Qe + 2], this._blendFunctionParameters[Qe + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let ee = 0; ee < Qe; ee++) {
            const Qe = ee < this._numTargetEnabled ? 2 * ee : 0;
            le.blendEquationSeparateIndexed(ee, this._blendEquationParameters[Qe + 0], this._blendEquationParameters[Qe + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(ee, Qe) {
        let je = 32774;
        switch (ee) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, Qe);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, Qe);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, Qe);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, Qe);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, Qe);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, Qe);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, Qe);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, Qe);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, Qe);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, Qe);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Qe);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, Qe);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, Qe);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, Qe);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, Qe);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, Qe);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Qe), je = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Qe), je = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, Qe);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, Qe)
        }
        this.setAlphaEquationParameters(je, je, Qe)
      }
    }
  },
  44619: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    class le {}
    le._IsPickingAvailable = !1
  },
  44513: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => nj,
      i: () => aj
    });
    var le = je(44522),
      Me = je(44319),
      ae = je(44334),
      Re = je(40942),
      ne = je(44532);
    class Ye {
      constructor() {
        this._count = 0, this._data = {}
      }
      fC(ee) {
        this.clear(), ee.forEach(((ee, Qe) => this.add(ee, Qe)))
      }
      get(ee) {
        const Qe = this._data[ee];
        if (void 0 !== Qe) return Qe
      }
      getOrAddWithFactory(ee, Qe) {
        let je = this.get(ee);
        return void 0 !== je || (je = Qe(ee), je && this.add(ee, je)), je
      }
      getOrAdd(ee, Qe) {
        const je = this.get(ee);
        return void 0 !== je ? je : (this.add(ee, Qe), Qe)
      }
      contains(ee) {
        return void 0 !== this._data[ee]
      }
      add(ee, Qe) {
        return void 0 === this._data[ee] && (this._data[ee] = Qe, ++this._count, !0)
      }
      set(ee, Qe) {
        return void 0 !== this._data[ee] && (this._data[ee] = Qe, !0)
      }
      getAndRemove(ee) {
        const Qe = this.get(ee);
        return void 0 !== Qe ? (delete this._data[ee], --this._count, Qe) : null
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
        for (const Qe in this._data) {
          ee(Qe, this._data[Qe])
        }
      }
      first(ee) {
        for (const Qe in this._data) {
          const je = ee(Qe, this._data[Qe]);
          if (je) return je
        }
        return null
      }
    }
    var re = je(44447),
      oe = je(40916),
      Ke = je(44538),
      ie = je(44550),
      Ae = je(44554);
    class we {
      constructor(ee, Qe, je, le, Me, ae) {
        this.source = ee, this.pointerX = Qe, this.pointerY = je, this.meshUnderPointer = le, this.sourceEvent = Me, this.additionalData = ae
      }
      static CreateNew(ee, Qe, je) {
        const le = ee.yE();
        return new we(ee, le.pointerX, le.pointerY, le.meshUnderPointer || ee, Qe, je)
      }
      static CreateNewFromSprite(ee, Qe, je, le) {
        return new we(ee, Qe.pointerX, Qe.pointerY, Qe.meshUnderPointer, je, le)
      }
      static CreateNewFromScene(ee, Qe) {
        return new we(null, ee.pointerX, ee.pointerY, ee.meshUnderPointer, Qe)
      }
      static CreateNewFromPrimitive(ee, Qe, je, le) {
        return new we(ee, Qe.x, Qe.y, null, je, le)
      }
    }
    var fe = je(44564),
      Ne = je(44568),
      Pe = je(44575),
      me = je(44587),
      pe = je(44295),
      ce = je(40933),
      ve = je(44307),
      Se = je(44594);
    class he {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const ee in he.Triggers)
          if (Object.prototype.hasOwnProperty.call(he.Triggers, ee)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const ee in he.Triggers)
          if (Object.prototype.hasOwnProperty.call(he.Triggers, ee)) {
            const Qe = parseInt(ee);
            if (Qe >= 1 && Qe <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(ee) {
        for (const Qe in he.Triggers)
          if (Object.prototype.hasOwnProperty.call(he.Triggers, Qe)) {
            if (parseInt(Qe) === ee) return !0
          } return !1
      }
    }
    he.Triggers = {};
    var Ge, Fe, ge, te, Be, ze, Le, Te = je(44603);
    ! function(ee) {
      ee[ee.Generic = 0] = "Generic", ee[ee.Keyboard = 1] = "Keyboard", ee[ee.Mouse = 2] = "Mouse", ee[ee.Touch = 3] = "Touch", ee[ee.DualShock = 4] = "DualShock", ee[ee.Xbox = 5] = "Xbox", ee[ee.Switch = 6] = "Switch", ee[ee.DualSense = 7] = "DualSense"
    }(Ge || (Ge = {})),
    function(ee) {
      ee[ee.Horizontal = 0] = "Horizontal", ee[ee.Vertical = 1] = "Vertical", ee[ee.LeftClick = 2] = "LeftClick", ee[ee.MiddleClick = 3] = "MiddleClick", ee[ee.RightClick = 4] = "RightClick", ee[ee.BrowserBack = 5] = "BrowserBack", ee[ee.BrowserForward = 6] = "BrowserForward", ee[ee.MouseWheelX = 7] = "MouseWheelX", ee[ee.MouseWheelY = 8] = "MouseWheelY", ee[ee.MouseWheelZ = 9] = "MouseWheelZ", ee[ee.Move = 12] = "Move"
    }(Fe || (Fe = {})),
    function(ee) {
      ee[ee.Horizontal = 0] = "Horizontal", ee[ee.Vertical = 1] = "Vertical", ee[ee.LeftClick = 2] = "LeftClick", ee[ee.MiddleClick = 3] = "MiddleClick", ee[ee.RightClick = 4] = "RightClick", ee[ee.BrowserBack = 5] = "BrowserBack", ee[ee.BrowserForward = 6] = "BrowserForward", ee[ee.MouseWheelX = 7] = "MouseWheelX", ee[ee.MouseWheelY = 8] = "MouseWheelY", ee[ee.MouseWheelZ = 9] = "MouseWheelZ", ee[ee.DeltaHorizontal = 10] = "DeltaHorizontal", ee[ee.DeltaVertical = 11] = "DeltaVertical"
    }(ge || (ge = {})),
    function(ee) {
      ee[ee.Cross = 0] = "Cross", ee[ee.Circle = 1] = "Circle", ee[ee.Square = 2] = "Square", ee[ee.Triangle = 3] = "Triangle", ee[ee.L1 = 4] = "L1", ee[ee.R1 = 5] = "R1", ee[ee.L2 = 6] = "L2", ee[ee.R2 = 7] = "R2", ee[ee.Share = 8] = "Share", ee[ee.Options = 9] = "Options", ee[ee.L3 = 10] = "L3", ee[ee.R3 = 11] = "R3", ee[ee.DPadUp = 12] = "DPadUp", ee[ee.DPadDown = 13] = "DPadDown", ee[ee.DPadLeft = 14] = "DPadLeft", ee[ee.DPadRight = 15] = "DPadRight", ee[ee.Home = 16] = "Home", ee[ee.TouchPad = 17] = "TouchPad", ee[ee.LStickXAxis = 18] = "LStickXAxis", ee[ee.LStickYAxis = 19] = "LStickYAxis", ee[ee.RStickXAxis = 20] = "RStickXAxis", ee[ee.RStickYAxis = 21] = "RStickYAxis"
    }(te || (te = {})),
    function(ee) {
      ee[ee.Cross = 0] = "Cross", ee[ee.Circle = 1] = "Circle", ee[ee.Square = 2] = "Square", ee[ee.Triangle = 3] = "Triangle", ee[ee.L1 = 4] = "L1", ee[ee.R1 = 5] = "R1", ee[ee.L2 = 6] = "L2", ee[ee.R2 = 7] = "R2", ee[ee.Create = 8] = "Create", ee[ee.Options = 9] = "Options", ee[ee.L3 = 10] = "L3", ee[ee.R3 = 11] = "R3", ee[ee.DPadUp = 12] = "DPadUp", ee[ee.DPadDown = 13] = "DPadDown", ee[ee.DPadLeft = 14] = "DPadLeft", ee[ee.DPadRight = 15] = "DPadRight", ee[ee.Home = 16] = "Home", ee[ee.TouchPad = 17] = "TouchPad", ee[ee.LStickXAxis = 18] = "LStickXAxis", ee[ee.LStickYAxis = 19] = "LStickYAxis", ee[ee.RStickXAxis = 20] = "RStickXAxis", ee[ee.RStickYAxis = 21] = "RStickYAxis"
    }(Be || (Be = {})),
    function(ee) {
      ee[ee.A = 0] = "A", ee[ee.B = 1] = "B", ee[ee.X = 2] = "X", ee[ee.Y = 3] = "Y", ee[ee.LB = 4] = "LB", ee[ee.RB = 5] = "RB", ee[ee.LT = 6] = "LT", ee[ee.RT = 7] = "RT", ee[ee.Back = 8] = "Back", ee[ee.Start = 9] = "Start", ee[ee.LS = 10] = "LS", ee[ee.RS = 11] = "RS", ee[ee.DPadUp = 12] = "DPadUp", ee[ee.DPadDown = 13] = "DPadDown", ee[ee.DPadLeft = 14] = "DPadLeft", ee[ee.DPadRight = 15] = "DPadRight", ee[ee.Home = 16] = "Home", ee[ee.LStickXAxis = 17] = "LStickXAxis", ee[ee.LStickYAxis = 18] = "LStickYAxis", ee[ee.RStickXAxis = 19] = "RStickXAxis", ee[ee.RStickYAxis = 20] = "RStickYAxis"
    }(ze || (ze = {})),
    function(ee) {
      ee[ee.B = 0] = "B", ee[ee.A = 1] = "A", ee[ee.Y = 2] = "Y", ee[ee.X = 3] = "X", ee[ee.L = 4] = "L", ee[ee.R = 5] = "R", ee[ee.ZL = 6] = "ZL", ee[ee.ZR = 7] = "ZR", ee[ee.Minus = 8] = "Minus", ee[ee.Plus = 9] = "Plus", ee[ee.LS = 10] = "LS", ee[ee.RS = 11] = "RS", ee[ee.DPadUp = 12] = "DPadUp", ee[ee.DPadDown = 13] = "DPadDown", ee[ee.DPadLeft = 14] = "DPadLeft", ee[ee.DPadRight = 15] = "DPadRight", ee[ee.Home = 16] = "Home", ee[ee.Capture = 17] = "Capture", ee[ee.LStickXAxis = 18] = "LStickXAxis", ee[ee.LStickYAxis = 19] = "LStickYAxis", ee[ee.RStickXAxis = 20] = "RStickXAxis", ee[ee.RStickYAxis = 21] = "RStickYAxis"
    }(Le || (Le = {}));
    var Ue = je(44610);
    class qe {
      static CreateDeviceEvent(ee, Qe, je, le, Me, ae, Re) {
        switch (ee) {
          case Ge.Keyboard:
            return this._CreateKeyboardEvent(je, le, Me, ae);
          case Ge.Mouse:
            if (je === Fe.MouseWheelX || je === Fe.MouseWheelY || je === Fe.MouseWheelZ) return this._CreateWheelEvent(ee, Qe, je, le, Me, ae);
          case Ge.Touch:
            return this._CreatePointerEvent(ee, Qe, je, le, Me, ae, Re);
          default:
            throw `Unable to generate event for device ${Ge[ee]}`
        }
      }
      static _CreatePointerEvent(ee, Qe, je, le, Me, ae, Re) {
        const ne = this._CreateMouseEvent(ee, Qe, je, le, Me, ae);
        ee === Ge.Mouse ? (ne.deviceType = Ge.Mouse, ne.pointerId = 1, ne.pointerType = "mouse") : (ne.deviceType = Ge.Touch, ne.pointerId = Re ?? Qe, ne.pointerType = "touch");
        let Ye = 0;
        return Ye += Me.pollInput(ee, Qe, Fe.LeftClick), Ye += 2 * Me.pollInput(ee, Qe, Fe.RightClick), Ye += 4 * Me.pollInput(ee, Qe, Fe.MiddleClick), ne.buttons = Ye, je === Fe.Move ? ne.type = "pointermove" : je >= Fe.LeftClick && je <= Fe.RightClick && (ne.type = 1 === le ? "pointerdown" : "pointerup", ne.button = je - 2), ne
      }
      static _CreateWheelEvent(ee, Qe, je, le, Me, ae) {
        const Re = this._CreateMouseEvent(ee, Qe, je, le, Me, ae);
        switch (Re.pointerId = 1, Re.type = "wheel", Re.deltaMode = Ue.b.DOM_DELTA_PIXEL, Re.deltaX = 0, Re.deltaY = 0, Re.deltaZ = 0, je) {
          case Fe.MouseWheelX:
            Re.deltaX = le;
            break;
          case Fe.MouseWheelY:
            Re.deltaY = le;
            break;
          case Fe.MouseWheelZ:
            Re.deltaZ = le
        }
        return Re
      }
      static _CreateMouseEvent(ee, Qe, je, le, Me, ae) {
        const Re = this._CreateEvent(ae),
          ne = Me.pollInput(ee, Qe, Fe.Horizontal),
          Ye = Me.pollInput(ee, Qe, Fe.Vertical);
        return ae ? (Re.movementX = 0, Re.movementY = 0, Re.offsetX = Re.movementX - ae.getBoundingClientRect().x, Re.offsetY = Re.movementY - ae.getBoundingClientRect().y) : (Re.movementX = Me.pollInput(ee, Qe, 10), Re.movementY = Me.pollInput(ee, Qe, 11), Re.offsetX = 0, Re.offsetY = 0), this._CheckNonCharacterKeys(Re, Me), Re.clientX = ne, Re.clientY = Ye, Re.x = ne, Re.y = Ye, Re.deviceType = ee, Re.deviceSlot = Qe, Re.inputIndex = je, Re
      }
      static _CreateKeyboardEvent(ee, Qe, je, le) {
        const Me = this._CreateEvent(le);
        return this._CheckNonCharacterKeys(Me, je), Me.deviceType = Ge.Keyboard, Me.deviceSlot = 0, Me.inputIndex = ee, Me.type = 1 === Qe ? "keydown" : "keyup", Me.key = String.fromCharCode(ee), Me.keyCode = ee, Me
      }
      static _CheckNonCharacterKeys(ee, Qe) {
        const je = Qe.isDeviceAvailable(Ge.Keyboard),
          le = je && 1 === Qe.pollInput(Ge.Keyboard, 0, 18),
          Me = je && 1 === Qe.pollInput(Ge.Keyboard, 0, 17),
          ae = je && (1 === Qe.pollInput(Ge.Keyboard, 0, 91) || 1 === Qe.pollInput(Ge.Keyboard, 0, 92) || 1 === Qe.pollInput(Ge.Keyboard, 0, 93)),
          Re = je && 1 === Qe.pollInput(Ge.Keyboard, 0, 16);
        ee.altKey = le, ee.ctrlKey = Me, ee.metaKey = ae, ee.shiftKey = Re
      }
      static _CreateEvent(ee) {
        const Qe = {
          preventDefault: () => {}
        };
        return Qe.target = ee, Qe
      }
    }
    class Je {
      constructor(ee, Qe, je) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(ee, Qe, ((ee, Qe, le, Me) => {
          const ae = qe.CreateDeviceEvent(ee, Qe, le, Me, this);
          je(ee, Qe, ae)
        })) : this._createDummyNativeInput()
      }
      pollInput(ee, Qe, je) {
        return this._nativeInput.pollInput(ee, Qe, je)
      }
      isDeviceAvailable(ee) {
        return ee === Ge.Mouse || ee === Ge.Touch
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
    const We = Object.keys(Fe).length / 2;
    class Ce {
      constructor(ee, Qe, je, Me) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = le.f.IsSafari(), this._usingMacOs = (0, pe.h)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = ee => {}, this._keyboardUpEvent = ee => {}, this._keyboardBlurEvent = ee => {}, this._pointerMoveEvent = ee => {}, this._pointerDownEvent = ee => {}, this._pointerUpEvent = ee => {}, this._pointerCancelEvent = ee => {}, this._pointerCancelTouch = ee => {}, this._pointerLeaveEvent = ee => {}, this._pointerWheelEvent = ee => {}, this._pointerBlurEvent = ee => {}, this._pointerMacOsChromeOutEvent = ee => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, pe.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, pe.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = ee => {}, this._gamepadDisconnectedEvent = ee => {}, this._eventPrefix = le.f.GetPointerPrefix(ee), this._engine = ee, this._onDeviceConnected = Qe, this._onDeviceDisconnected = je, this._onInputChanged = Me, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(ee, Qe, je) {
        const Me = this._inputs[ee][Qe];
        if (!Me) throw `Unable to find device ${Ge[ee]}`;
        ee >= Ge.DualShock && ee <= Ge.DualSense && this._updateDevice(ee, Qe, je);
        const ae = Me[je];
        if (void 0 === ae) throw `Unable to find input ${je} for device ${Ge[ee]} in slot ${Qe}`;
        return je === Fe.Move && le.f.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), ae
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
                for (const Qe in ee) {
                  const je = ee[+Qe];
                  if (je)
                    for (let ee = 0; ee < je.length; ee++) je[ee] = 0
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
          for (const Qe of ee) Qe && this._addGamePad(Qe)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(Ge.Mouse, 0, 0, 0)
      }
      _addGamePad(ee) {
        const Qe = this._getGamepadDeviceType(ee.id),
          je = ee.index;
        this._gamepads = this._gamepads || new Array(ee.index + 1), this._registerDevice(Qe, je, ee.buttons.length + ee.axes.length), this._gamepads[je] = Qe
      }
      _addPointerDevice(ee, Qe, je, le) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(ee, Qe, We);
        const Me = this._inputs[ee][Qe];
        Me[0] = je, Me[1] = le
      }
      _registerDevice(ee, Qe, je) {
        if (void 0 === Qe) throw `Unable to register device ${Ge[ee]} to undefined slot.`;
        if (this._inputs[ee] || (this._inputs[ee] = {}), !this._inputs[ee][Qe]) {
          const le = new Array(je);
          le.fill(0), this._inputs[ee][Qe] = le, this._onDeviceConnected(ee, Qe)
        }
      }
      _unregisterDevice(ee, Qe) {
        this._inputs[ee][Qe] && (delete this._inputs[ee][Qe], this._onDeviceDisconnected(ee, Qe))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = ee => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Ge.Keyboard, 0, 255));
          const Qe = this._inputs[Ge.Keyboard][0];
          if (Qe) {
            Qe[ee.keyCode] = 1;
            const je = ee;
            je.inputIndex = ee.keyCode, this._usingMacOs && ee.metaKey && "Meta" !== ee.key && (this._metaKeys.includes(ee.keyCode) || this._metaKeys.push(ee.keyCode)), this._onInputChanged(Ge.Keyboard, 0, je)
          }
        }, this._keyboardUpEvent = ee => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Ge.Keyboard, 0, 255));
          const Qe = this._inputs[Ge.Keyboard][0];
          if (Qe) {
            Qe[ee.keyCode] = 0;
            const je = ee;
            if (je.inputIndex = ee.keyCode, this._usingMacOs && "Meta" === ee.key && this._metaKeys.length > 0) {
              for (const ee of this._metaKeys) {
                const je = qe.CreateDeviceEvent(Ge.Keyboard, 0, ee, 0, this, this._elementToAttachTo);
                Qe[ee] = 0, this._onInputChanged(Ge.Keyboard, 0, je)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(Ge.Keyboard, 0, je)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const ee = this._inputs[Ge.Keyboard][0];
            for (let Qe = 0; Qe < ee.length; Qe++)
              if (0 !== ee[Qe]) {
                ee[Qe] = 0;
                const je = qe.CreateDeviceEvent(Ge.Keyboard, 0, Qe, 0, this, this._elementToAttachTo);
                this._onInputChanged(Ge.Keyboard, 0, je)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, pe.h)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let le = 0; le < this._maxTouchPoints; le++) this._activeTouchIds[le] = -1;
        this._pointerMoveEvent = ee => {
          const Qe = this._getPointerType(ee);
          let je = Qe === Ge.Mouse ? 0 : this._activeTouchIds.indexOf(ee.pointerId);
          if (Qe === Ge.Touch && -1 === je) {
            if (0 === ee.buttons) return;
            const Me = this._activeTouchIds.indexOf(-1);
            if (!(Me >= 0)) return void le.f.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            je = Me, this._activeTouchIds[Me] = ee.pointerId, this._onDeviceConnected(Qe, je)
          }
          this._inputs[Qe] || (this._inputs[Qe] = {}), this._inputs[Qe][je] || this._addPointerDevice(Qe, je, ee.clientX, ee.clientY);
          const Me = this._inputs[Qe][je];
          if (Me) {
            const le = ee;
            le.inputIndex = Fe.Move, Me[Fe.Horizontal] = ee.clientX, Me[Fe.Vertical] = ee.clientY, Qe === Ge.Touch && 0 === Me[Fe.LeftClick] && (Me[Fe.LeftClick] = 1), void 0 === ee.pointerId && (ee.pointerId = this._mouseId), this._onInputChanged(Qe, je, le), this._usingSafari || -1 === ee.button || (le.inputIndex = ee.button + 2, Me[ee.button + 2] = Me[ee.button + 2] ? 0 : 1, this._onInputChanged(Qe, je, le))
          }
        }, this._pointerDownEvent = ee => {
          const Qe = this._getPointerType(ee);
          let je = Qe === Ge.Mouse ? 0 : ee.pointerId;
          if (Qe === Ge.Touch) {
            let Qe = this._activeTouchIds.indexOf(ee.pointerId);
            if (-1 === Qe && (Qe = this._activeTouchIds.indexOf(-1)), !(Qe >= 0)) return void le.f.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            je = Qe, this._activeTouchIds[Qe] = ee.pointerId
          }
          this._inputs[Qe] || (this._inputs[Qe] = {}), this._inputs[Qe][je] ? Qe === Ge.Touch && this._onDeviceConnected(Qe, je) : this._addPointerDevice(Qe, je, ee.clientX, ee.clientY);
          const Me = this._inputs[Qe][je];
          if (Me) {
            const le = Me[Fe.Horizontal],
              Re = Me[Fe.Vertical];
            if (Qe === Ge.Mouse) {
              if (void 0 === ee.pointerId && (ee.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (ae) {}
            } else if (ee.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(ee.pointerId)
            } catch (ae) {}
            Me[Fe.Horizontal] = ee.clientX, Me[Fe.Vertical] = ee.clientY, Me[ee.button + 2] = 1;
            const ne = ee;
            ne.inputIndex = ee.button + 2, this._onInputChanged(Qe, je, ne), le === ee.clientX && Re === ee.clientY || (ne.inputIndex = Fe.Move, this._onInputChanged(Qe, je, ne))
          }
        }, this._pointerUpEvent = ee => {
          const Qe = this._getPointerType(ee),
            je = Qe === Ge.Mouse ? 0 : this._activeTouchIds.indexOf(ee.pointerId);
          if (Qe === Ge.Touch) {
            if (-1 === je) return;
            this._activeTouchIds[je] = -1
          }
          const le = this._inputs[Qe]?.[je];
          let Me = ee.button,
            ae = le && 0 !== le[Me + 2];
          if (!ae && this._isUsingFirefox && this._usingMacOs && le && (Me = 2 === Me ? 0 : 2, ae = 0 !== le[Me + 2]), ae) {
            const ae = le[Fe.Horizontal],
              Re = le[Fe.Vertical];
            le[Fe.Horizontal] = ee.clientX, le[Fe.Vertical] = ee.clientY, le[Me + 2] = 0;
            const ne = ee;
            void 0 === ee.pointerId && (ee.pointerId = this._mouseId), ae === ee.clientX && Re === ee.clientY || (ne.inputIndex = Fe.Move, this._onInputChanged(Qe, je, ne)), ne.inputIndex = Me + 2, Qe === Ge.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : ee.pointerId && this._elementToAttachTo.hasPointerCapture?.(ee.pointerId) && this._elementToAttachTo.releasePointerCapture(ee.pointerId), this._onInputChanged(Qe, je, ne), Qe === Ge.Touch && this._onDeviceDisconnected(Qe, je)
          }
        }, this._pointerCancelTouch = ee => {
          const Qe = this._activeTouchIds.indexOf(ee);
          if (-1 === Qe) return;
          this._elementToAttachTo.hasPointerCapture?.(ee) && this._elementToAttachTo.releasePointerCapture(ee), this._inputs[Ge.Touch][Qe][Fe.LeftClick] = 0;
          const je = qe.CreateDeviceEvent(Ge.Touch, Qe, Fe.LeftClick, 0, this, this._elementToAttachTo, ee);
          this._onInputChanged(Ge.Touch, Qe, je), this._activeTouchIds[Qe] = -1, this._onDeviceDisconnected(Ge.Touch, Qe)
        }, this._pointerCancelEvent = ee => {
          if ("mouse" === ee.pointerType) {
            const ee = this._inputs[Ge.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Qe = Fe.LeftClick; Qe <= Fe.BrowserForward; Qe++)
              if (1 === ee[Qe]) {
                ee[Qe] = 0;
                const je = qe.CreateDeviceEvent(Ge.Mouse, 0, Qe, 0, this, this._elementToAttachTo);
                this._onInputChanged(Ge.Mouse, 0, je)
              }
          } else this._pointerCancelTouch(ee.pointerId)
        }, this._pointerLeaveEvent = ee => {
          "pen" === ee.pointerType && this._pointerCancelTouch(ee.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let ee = !1;
        const Qe = function() {};
        try {
          const je = Object.defineProperty({}, "passive", {
            get: function() {
              ee = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", Qe, je), this._elementToAttachTo.removeEventListener("test", Qe, je)
        } catch (je) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(Ge.Mouse)) {
            const ee = this._inputs[Ge.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Qe = Fe.LeftClick; Qe <= Fe.BrowserForward; Qe++)
              if (1 === ee[Qe]) {
                ee[Qe] = 0;
                const je = qe.CreateDeviceEvent(Ge.Mouse, 0, Qe, 0, this, this._elementToAttachTo);
                this._onInputChanged(Ge.Mouse, 0, je)
              }
          }
          if (this.isDeviceAvailable(Ge.Touch)) {
            const ee = this._inputs[Ge.Touch];
            for (let Qe = 0; Qe < this._activeTouchIds.length; Qe++) {
              const je = this._activeTouchIds[Qe];
              if (this._elementToAttachTo.hasPointerCapture?.(je) && this._elementToAttachTo.releasePointerCapture(je), -1 !== je && 1 === ee[Qe]?.[Fe.LeftClick]) {
                ee[Qe][Fe.LeftClick] = 0;
                const le = qe.CreateDeviceEvent(Ge.Touch, Qe, Fe.LeftClick, 0, this, this._elementToAttachTo, je);
                this._onInputChanged(Ge.Touch, Qe, le), this._activeTouchIds[Qe] = -1, this._onDeviceDisconnected(Ge.Touch, Qe)
              }
            }
          }
        }, this._pointerWheelEvent = ee => {
          const Qe = Ge.Mouse;
          this._inputs[Qe] || (this._inputs[Qe] = []), this._inputs[Qe][0] || (this._pointerActive = !0, this._registerDevice(Qe, 0, We));
          const je = this._inputs[Qe][0];
          if (je) {
            je[Fe.MouseWheelX] = ee.deltaX || 0, je[Fe.MouseWheelY] = ee.deltaY || ee.wheelDelta || 0, je[Fe.MouseWheelZ] = ee.deltaZ || 0;
            const le = ee;
            void 0 === ee.pointerId && (ee.pointerId = this._mouseId), 0 !== je[Fe.MouseWheelX] && (le.inputIndex = Fe.MouseWheelX, this._onInputChanged(Qe, 0, le)), 0 !== je[Fe.MouseWheelY] && (le.inputIndex = Fe.MouseWheelY, this._onInputChanged(Qe, 0, le)), 0 !== je[Fe.MouseWheelZ] && (le.inputIndex = Fe.MouseWheelZ, this._onInputChanged(Qe, 0, le))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = ee => {
          ee.buttons > 1 && this._pointerCancelEvent(ee)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!ee && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(Ge.Mouse)) {
            const ee = this._inputs[Ge.Mouse][0];
            ee[Fe.MouseWheelX] = 0, ee[Fe.MouseWheelY] = 0, ee[Fe.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = ee => {
          this._addGamePad(ee.gamepad)
        }, this._gamepadDisconnectedEvent = ee => {
          if (this._gamepads) {
            const Qe = this._getGamepadDeviceType(ee.gamepad.id),
              je = ee.gamepad.index;
            this._unregisterDevice(Qe, je), delete this._gamepads[je]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(ee, Qe, je) {
        const le = navigator.getGamepads()[Qe];
        if (le && ee === this._gamepads[Qe]) {
          const Me = this._inputs[ee][Qe];
          je >= le.buttons.length ? Me[je] = le.axes[je - le.buttons.length].valueOf() : Me[je] = le.buttons[je].value
        }
      }
      _getGamepadDeviceType(ee) {
        return -1 !== ee.indexOf("054c") ? -1 !== ee.indexOf("0ce6") ? Ge.DualSense : Ge.DualShock : -1 !== ee.indexOf("Xbox One") || -1 !== ee.search("Xbox 360") || -1 !== ee.search("xinput") || -1 !== ee.indexOf("045e") && -1 === ee.indexOf("Surface Dock") ? Ge.Xbox : -1 !== ee.indexOf("057e") ? Ge.Switch : Ge.Generic
      }
      _getPointerType(ee) {
        let Qe = Ge.Mouse;
        return ("touch" === ee.pointerType || "pen" === ee.pointerType || ee.touches) && (Qe = Ge.Touch), Qe
      }
    }
    class ye {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = Qe, this.deviceSlot = je, this.onInputChangedObservable = new Re.e, this._deviceInputSystem = ee
      }
      getInput(ee) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, ee)
      }
    }
    class Ie {
      constructor(ee) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = ee => {
          for (let Qe = 0; Qe < this._devices.length; Qe++) {
            const je = this._devices[Qe];
            for (const le in je) {
              const je = +le;
              ee._addDevice(new ye(this._deviceInputSystem, Qe, je))
            }
          }
          this._registeredManagers.push(ee)
        }, this.unregisterManager = ee => {
          const Qe = this._registeredManagers.indexOf(ee);
          Qe > -1 && this._registeredManagers.splice(Qe, 1)
        };
        const Qe = Object.keys(Ge).length / 2;
        this._devices = new Array(Qe);
        const je = (ee, Qe) => {
            this._devices[ee] || (this._devices[ee] = new Array), this._devices[ee][Qe] || (this._devices[ee][Qe] = Qe);
            for (const je of this._registeredManagers) {
              const le = new ye(this._deviceInputSystem, ee, Qe);
              je._addDevice(le)
            }
          },
          le = (ee, Qe) => {
            this._devices[ee]?.[Qe] && delete this._devices[ee][Qe];
            for (const je of this._registeredManagers) je._removeDevice(ee, Qe)
          },
          Me = (ee, Qe, je) => {
            if (je)
              for (const le of this._registeredManagers) le._onInputChanged(ee, Qe, je)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new Je(je, le, Me) : this._deviceInputSystem = new Ce(ee, je, le, Me)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class He {
      getDeviceSource(ee, Qe) {
        if (void 0 === Qe) {
          if (void 0 === this._firstDevice[ee]) return null;
          Qe = this._firstDevice[ee]
        }
        return this._devices[ee] && void 0 !== this._devices[ee][Qe] ? this._devices[ee][Qe] : null
      }
      getDeviceSources(ee) {
        return this._devices[ee] ? this._devices[ee].filter((ee => !!ee)) : []
      }
      constructor(ee) {
        const Qe = Object.keys(Ge).length / 2;
        this._devices = new Array(Qe), this._firstDevice = new Array(Qe), this._engine = ee, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new Ie(ee)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new Re.e((ee => {
          for (const Qe of this._devices)
            if (Qe)
              for (const je of Qe) je && this.onDeviceConnectedObservable.notifyObserver(ee, je)
        })), this.onDeviceDisconnectedObservable = new Re.e, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = ee.sE.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.sE.remove(this._onDisposeObserver)
      }
      _addDevice(ee) {
        this._devices[ee.deviceType] || (this._devices[ee.deviceType] = []), this._devices[ee.deviceType][ee.deviceSlot] || (this._devices[ee.deviceType][ee.deviceSlot] = ee, this._updateFirstDevices(ee.deviceType)), this.onDeviceConnectedObservable.notifyObservers(ee)
      }
      _removeDevice(ee, Qe) {
        const je = this._devices[ee]?.[Qe];
        this.onDeviceDisconnectedObservable.notifyObservers(je), this._devices[ee]?.[Qe] && delete this._devices[ee][Qe], this._updateFirstDevices(ee)
      }
      _onInputChanged(ee, Qe, je) {
        this._devices[ee]?.[Qe]?.onInputChangedObservable.notifyObservers(je)
      }
      _updateFirstDevices(ee) {
        switch (ee) {
          case Ge.Keyboard:
          case Ge.Mouse:
            this._firstDevice[ee] = 0;
            break;
          case Ge.Touch:
          case Ge.DualSense:
          case Ge.DualShock:
          case Ge.Xbox:
          case Ge.Switch:
          case Ge.Generic: {
            delete this._firstDevice[ee];
            const Qe = this._devices[ee];
            if (Qe)
              for (let je = 0; je < Qe.length; je++)
                if (Qe[je]) {
                  this._firstDevice[ee] = je;
                  break
                } break
          }
        }
      }
    }
    var se = je(44619);
    class be {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get jo() {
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
      set jo(ee) {
        this._doubleClick = ee
      }
      set hasSwiped(ee) {
        this._hasSwiped = ee
      }
      set ignore(ee) {
        this._ignore = ee
      }
    }
    class de {
      constructor(ee) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new oe.o(0, 0), this._previousStartingPointerPosition = new oe.o(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = ee || ce.b.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(ee) {
        return this._meshUnderPointerId[ee] || null
      }
      get unTranslatedPointer() {
        return new oe.o(this._unTranslatedPointerX, this._unTranslatedPointerY)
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
        const Qe = this._scene.Dw().getInputElementClientRect();
        Qe && (this._pointerX = ee.clientX - Qe.left, this._pointerY = ee.clientY - Qe.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(ee, Qe) {
        const je = this._scene,
          le = je.Dw(),
          Me = le.getInputElement();
        Me && (Me.tabIndex = le.canvasTabIndex, je.doNotHandleCursors || (Me.style.cursor = je.defaultCursor)), this._setCursorAndPointerOverMesh(ee, Qe, je);
        for (const ne of je._pointerMoveStage) {
          ee = ee || this._pickMove(Qe);
          const je = !!ee?.pickedMesh;
          ee = ne.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ee, je, Me)
        }
        const ae = Qe.inputIndex >= Fe.MouseWheelX && Qe.inputIndex <= Fe.MouseWheelZ ? Se.c.POINTERWHEEL : Se.c.POINTERMOVE;
        let Re;
        je.onPointerMove && (ee = ee || this._pickMove(Qe), je.onPointerMove(Qe, ee, ae)), ee ? (Re = new Se.h(ae, Qe, ee), this._setRayOnPointerInfo(ee, Qe)) : (Re = new Se.h(ae, Qe, null, this), this._movePointerInfo = Re), je.onPointerObservable.hasObservers() && je.onPointerObservable.notifyObservers(Re, ae)
      }
      _setRayOnPointerInfo(ee, Qe) {
        const je = this._scene;
        ee && se.d._IsPickingAvailable && (ee.ray || (ee.ray = je.createPickingRay(Qe.offsetX, Qe.offsetY, oe.b.Identity(), je.activeCamera)))
      }
      _addCameraPointerObserver(ee, Qe) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(ee, Qe)
      }
      _removeCameraPointerObserver(ee) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(ee)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(ee, Qe, je) {
        const le = this._scene,
          Me = new Se.f(je, Qe, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return ee && (Me.originalPickingInfo = ee, Me.ray = ee.ray, "xr-near" === Qe.pointerType && ee.originMesh && (Me.nearInteractionPickingInfo = ee)), le.onPrePointerObservable.notifyObservers(Me, je), !!Me.skipOnPointerObservable
      }
      _pickMove(ee) {
        const Qe = this._scene,
          je = Qe.UA(this._unTranslatedPointerX, this._unTranslatedPointerY, Qe.pointerMovePredicate, Qe.pointerMoveFastCheck, Qe.cameraToUseForPointers, Qe.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(je, ee, Qe), je
      }
      _updateMeshUnderPointer() {
        const ee = this._scene;
        if (!ee.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || ee.skipPointerMovePicking || !ee.cameraToUseForPointers && !ee.activeCamera) return;
        this._ensurePointerMovePredicate();
        const Qe = this._pointerX,
          je = this._pointerY,
          le = this._unTranslatedPointerX,
          Me = this._unTranslatedPointerY;
        for (const ae of this._latestPointerMoveEvents.values()) this._pointerX = ae.pointerX, this._pointerY = ae.pointerY, this._unTranslatedPointerX = ae.unTranslatedPointerX, this._unTranslatedPointerY = ae.unTranslatedPointerY, this._pickMove(ae.event);
        this._pointerX = Qe, this._pointerY = je, this._unTranslatedPointerX = le, this._unTranslatedPointerY = Me
      }
      _ensurePointerMovePredicate() {
        const ee = this._scene;
        ee.pointerMovePredicate || (ee.pointerMovePredicate = Qe => (Qe._isPointerMovePickable ?? Qe.AN) && Qe.isVisible && Qe.isReady() && Qe.isEnabled() && (Qe.enablePointerMoveEvents || ee.constantlyUpdateMeshUnderPointer || null !== Qe._getActionManagerForTrigger()) && (!ee.cameraToUseForPointers || 0 !== (ee.cameraToUseForPointers.layerMask & Qe.layerMask)))
      }
      _setCursorAndPointerOverMesh(ee, Qe, je) {
        const le = je.Dw().getInputElement();
        if (ee?.pickedMesh) {
          if (this.setPointerOverMesh(ee.pickedMesh, Qe.pointerId, ee, Qe), !je.doNotHandleCursors && le && this._pointerOverMesh) {
            const ee = this._pointerOverMesh._getActionManagerForTrigger();
            ee && ee.hasPointerTriggers && (le.style.cursor = ee.hoverCursor || je.hoverCursor)
          }
        } else this.setPointerOverMesh(null, Qe.pointerId, ee, Qe)
      }
      simulatePointerMove(ee, Qe) {
        const je = new PointerEvent("pointermove", Qe);
        je.inputIndex = Fe.Move, this._checkPrePointerObservable(ee, je, Se.c.POINTERMOVE) || this._processPointerMove(ee, je)
      }
      simulatePointerDown(ee, Qe) {
        const je = new PointerEvent("pointerdown", Qe);
        je.inputIndex = je.button + 2, this._checkPrePointerObservable(ee, je, Se.c.POINTERDOWN) || this._processPointerDown(ee, je)
      }
      _processPointerDown(ee, Qe) {
        const je = this._scene;
        if (ee?.pickedMesh) {
          this._pickedDownMesh = ee.pickedMesh;
          const le = ee.pickedMesh._getActionManagerForTrigger();
          if (le) {
            if (le.hasPickTriggers) switch (le.processTrigger(5, new we(ee.pickedMesh, je.pointerX, je.pointerY, ee.pickedMesh, Qe, ee)), Qe.button) {
              case 0:
                le.processTrigger(2, new we(ee.pickedMesh, je.pointerX, je.pointerY, ee.pickedMesh, Qe, ee));
                break;
              case 1:
                le.processTrigger(4, new we(ee.pickedMesh, je.pointerX, je.pointerY, ee.pickedMesh, Qe, ee));
                break;
              case 2:
                le.processTrigger(3, new we(ee.pickedMesh, je.pointerX, je.pointerY, ee.pickedMesh, Qe, ee))
            }
            le.hasSpecificTrigger(8) && window.setTimeout((() => {
              const ee = je.UA(this._unTranslatedPointerX, this._unTranslatedPointerY, (ee => ee.AN && ee.isVisible && ee.isReady() && ee.actionManager && ee.actionManager.hasSpecificTrigger(8) && ee === this._pickedDownMesh), !1, je.cameraToUseForPointers);
              ee?.pickedMesh && le && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > de.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, le.processTrigger(8, we.CreateNew(ee.pickedMesh, Qe)))
            }), de.LongPressDelay)
          }
        } else
          for (const ae of je._pointerDownStage) ee = ae.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ee, Qe, !1);
        let le;
        const Me = Se.c.POINTERDOWN;
        ee ? (je.onPointerDown && je.onPointerDown(Qe, ee, Me), le = new Se.h(Me, Qe, ee), this._setRayOnPointerInfo(ee, Qe)) : le = new Se.h(Me, Qe, null, this), je.onPointerObservable.hasObservers() && je.onPointerObservable.notifyObservers(le, Me)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(ee, Qe, je) {
        const le = new PointerEvent("pointerup", Qe);
        le.inputIndex = Fe.Move;
        const Me = new be;
        je ? Me.jo = !0 : Me.singleClick = !0, this._checkPrePointerObservable(ee, le, Se.c.POINTERUP) || this._processPointerUp(ee, le, Me)
      }
      _processPointerUp(ee, Qe, je) {
        const le = this._scene;
        if (ee?.pickedMesh) {
          if (this._pickedUpMesh = ee.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (le.onPointerPick && le.onPointerPick(Qe, ee), je.singleClick && !je.ignore && le.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const je = Se.c.POINTERPICK,
              Me = new Se.h(je, Qe, ee);
            this._setRayOnPointerInfo(ee, Qe), le.onPointerObservable.notifyObservers(Me, je)
          }
          const Me = ee.pickedMesh._getActionManagerForTrigger();
          if (Me && !je.ignore) {
            Me.processTrigger(7, we.CreateNew(ee.pickedMesh, Qe, ee)), !je.hasSwiped && je.singleClick && Me.processTrigger(1, we.CreateNew(ee.pickedMesh, Qe, ee));
            const le = ee.pickedMesh._getActionManagerForTrigger(6);
            je.jo && le && le.processTrigger(6, we.CreateNew(ee.pickedMesh, Qe, ee))
          }
        } else if (!je.ignore)
          for (const Me of le._pointerUpStage) ee = Me.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ee, Qe, je.jo);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const ee = this._pickedDownMesh._getActionManagerForTrigger(16);
          ee && ee.processTrigger(16, we.CreateNew(this._pickedDownMesh, Qe))
        }
        if (!je.ignore) {
          const Me = new Se.h(Se.c.POINTERUP, Qe, ee);
          if (this._setRayOnPointerInfo(ee, Qe), le.onPointerObservable.notifyObservers(Me, Se.c.POINTERUP), le.onPointerUp && le.onPointerUp(Qe, ee, Se.c.POINTERUP), !je.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let Me = 0;
            if (je.singleClick ? Me = Se.c.POINTERTAP : je.jo && (Me = Se.c.POINTERDOUBLETAP), Me) {
              const je = new Se.h(Me, Qe, ee);
              le.onPointerObservable.hasObservers() && le.onPointerObservable.hasSpecificMask(Me) && le.onPointerObservable.notifyObservers(je, Me)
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
          Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Me = this._scene,
          ae = Me.Dw();
        le || (le = ae.getInputElement()), this._alreadyAttached && this.detachControl(), le && (this._alreadyAttachedTo = le), this._deviceSourceManager = new He(ae), this._initActionManager = ee => {
          if (!this._meshPickProceed) {
            const Qe = Me.skipPointerUpPicking || 0 === Me._registeredActions && !this._checkForPicking() && !Me.onPointerUp ? null : Me.UA(this._unTranslatedPointerX, this._unTranslatedPointerY, Me.pointerUpPredicate, Me.pointerUpFastCheck, Me.cameraToUseForPointers, Me.pointerUpTrianglePredicate);
            this._currentPickResult = Qe, Qe && (ee = Qe.hit && Qe.pickedMesh ? Qe.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return ee
        }, this._delayedSimpleClick = (ee, Qe, je) => {
          if ((Date.now() - this._previousStartingPointerTime > de.DoubleClickDelay && !this._doubleClickOccured || ee !== this._previousButtonPressed) && (this._doubleClickOccured = !1, Qe.singleClick = !0, Qe.ignore = !1, this._delayedClicks[ee])) {
            const Qe = this._delayedClicks[ee].evt,
              je = Se.c.POINTERTAP,
              le = new Se.h(je, Qe, this._currentPickResult);
            Me.onPointerObservable.hasObservers() && Me.onPointerObservable.hasSpecificMask(je) && Me.onPointerObservable.notifyObservers(le, je), this._delayedClicks[ee] = null
          }
        }, this._initClickEvent = (ee, Qe, je, le) => {
          const Me = new be;
          this._currentPickResult = null;
          let ae = null,
            Re = ee.hasSpecificMask(Se.c.POINTERPICK) || Qe.hasSpecificMask(Se.c.POINTERPICK) || ee.hasSpecificMask(Se.c.POINTERTAP) || Qe.hasSpecificMask(Se.c.POINTERTAP) || ee.hasSpecificMask(Se.c.POINTERDOUBLETAP) || Qe.hasSpecificMask(Se.c.POINTERDOUBLETAP);
          !Re && he && (ae = this._initActionManager(ae, Me), ae && (Re = ae.hasPickTriggers));
          let ne = !1;
          if (Re = Re && !this._isMultiTouchGesture, Re) {
            const Re = je.button;
            if (Me.hasSwiped = this._isPointerSwiping(), !Me.hasSwiped) {
              let Ye = !de.ExclusiveDoubleClickMode;
              if (Ye || (Ye = !ee.hasSpecificMask(Se.c.POINTERDOUBLETAP) && !Qe.hasSpecificMask(Se.c.POINTERDOUBLETAP), Ye && !he.HasSpecificTrigger(6) && (ae = this._initActionManager(ae, Me), ae && (Ye = !ae.hasSpecificTrigger(6)))), Ye)(Date.now() - this._previousStartingPointerTime > de.DoubleClickDelay || Re !== this._previousButtonPressed) && (Me.singleClick = !0, le(Me, this._currentPickResult), ne = !0);
              else {
                const ee = {
                  evt: je,
                  clickInfo: Me,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, Re, Me, le), de.DoubleClickDelay)
                };
                this._delayedClicks[Re] = ee
              }
              let re = ee.hasSpecificMask(Se.c.POINTERDOUBLETAP) || Qe.hasSpecificMask(Se.c.POINTERDOUBLETAP);
              !re && he.HasSpecificTrigger(6) && (ae = this._initActionManager(ae, Me), ae && (re = ae.hasSpecificTrigger(6))), re && (Re === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < de.DoubleClickDelay && !this._doubleClickOccured ? (Me.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Re, de.ExclusiveDoubleClickMode ? (this._delayedClicks[Re] && (clearTimeout(this._delayedClicks[Re]?.timeoutId), this._delayedClicks[Re] = null), le(Me, this._previousPickResult)) : le(Me, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, Me.jo = !0, Me.ignore = !1, de.ExclusiveDoubleClickMode && this._delayedClicks[Re] && (clearTimeout(this._delayedClicks[Re]?.timeoutId), this._delayedClicks[Re] = null), le(Me, this._currentPickResult)), ne = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Re))
            }
          }
          ne || le(Me, this._currentPickResult)
        }, this._onPointerMove = ee => {
          if (this._updatePointerPosition(ee), this._latestPointerMoveEvents.set(ee.pointerId, {
              event: ee,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > de.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > de.DragMovementThreshold), ae.isPointerLock && ae._verifyPointerLock(), this._checkPrePointerObservable(null, ee, ee.inputIndex >= Fe.MouseWheelX && ee.inputIndex <= Fe.MouseWheelZ ? Se.c.POINTERWHEEL : Se.c.POINTERMOVE)) return;
          if (!Me.cameraToUseForPointers && !Me.activeCamera) return;
          if (Me.skipPointerMovePicking) return void this._processPointerMove(new Ae.d, ee);
          this._ensurePointerMovePredicate();
          const Qe = Me._registeredActions > 0 || Me.constantlyUpdateMeshUnderPointer ? this._pickMove(ee) : null;
          this._processPointerMove(Qe, ee)
        }, this._onPointerDown = ee => {
          const Qe = this._activePointerIds.indexOf(-1);
          if (-1 === Qe ? this._activePointerIds.push(ee.pointerId) : this._activePointerIds[Qe] = ee.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, de.ExclusiveDoubleClickMode)
            for (let le = 0; le < this._delayedClicks.length; le++)
              if (this._delayedClicks[le])
                if (ee.button === le) clearTimeout(this._delayedClicks[le]?.timeoutId);
                else {
                  const ee = this._delayedClicks[le].clickInfo;
                  this._doubleClickOccured = !1, ee.singleClick = !0, ee.ignore = !1;
                  const Qe = this._delayedClicks[le].evt,
                    je = Se.c.POINTERTAP,
                    ae = new Se.h(je, Qe, this._currentPickResult);
                  Me.onPointerObservable.hasObservers() && Me.onPointerObservable.hasSpecificMask(je) && Me.onPointerObservable.notifyObservers(ae, je), this._delayedClicks[le] = null
                } if (this._updatePointerPosition(ee), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = ee.button), Me.preventDefaultOnPointerDown && le && (ee.preventDefault(), le.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, ee, Se.c.POINTERDOWN)) return;
          if (!Me.cameraToUseForPointers && !Me.activeCamera) return;
          let je;
          this._pointerCaptures[ee.pointerId] = !0, Me.pointerDownPredicate || (Me.pointerDownPredicate = ee => ee.AN && ee.isVisible && ee.isReady() && ee.isEnabled() && (!Me.cameraToUseForPointers || 0 !== (Me.cameraToUseForPointers.layerMask & ee.layerMask))), this._pickedDownMesh = null, je = Me.skipPointerDownPicking || 0 === Me._registeredActions && !this._checkForPicking() && !Me.onPointerDown ? new Ae.d : Me.UA(this._unTranslatedPointerX, this._unTranslatedPointerY, Me.pointerDownPredicate, Me.pointerDownFastCheck, Me.cameraToUseForPointers, Me.pointerDownTrianglePredicate), this._processPointerDown(je, ee)
        }, this._onPointerUp = ee => {
          const Qe = this._activePointerIds.indexOf(ee.pointerId); - 1 !== Qe && (this._activePointerIds[Qe] = -1, this._activePointerIdsCount--, "touch" === ee.pointerType && this._latestPointerMoveEvents.delete(ee.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(ee), Me.preventDefaultOnPointerUp && le && (ee.preventDefault(), le.focus()), this._initClickEvent(Me.onPrePointerObservable, Me.onPointerObservable, ee, ((Qe, je) => {
            if (Me.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !Qe.ignore)) {
              if (this._checkPrePointerObservable(null, ee, Se.c.POINTERUP)) return this._swipeButtonPressed === ee.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === ee.buttons && (this._pointerCaptures[ee.pointerId] = !1));
              Qe.hasSwiped || (Qe.singleClick && Me.onPrePointerObservable.hasSpecificMask(Se.c.POINTERTAP) && this._checkPrePointerObservable(null, ee, Se.c.POINTERTAP) && (this._skipPointerTap = !0), Qe.jo && Me.onPrePointerObservable.hasSpecificMask(Se.c.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, ee, Se.c.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[ee.pointerId] ? (0 === ee.buttons && (this._pointerCaptures[ee.pointerId] = !1), (Me.cameraToUseForPointers || Me.activeCamera) && (Me.pointerUpPredicate || (Me.pointerUpPredicate = ee => ee.AN && ee.isVisible && ee.isReady() && ee.isEnabled() && (!Me.cameraToUseForPointers || 0 !== (Me.cameraToUseForPointers.layerMask & ee.layerMask))), !this._meshPickProceed && (he && he.HasTriggers || this._checkForPicking() || Me.onPointerUp) && this._initActionManager(null, Qe), je || (je = this._currentPickResult), this._processPointerUp(je, ee, Qe), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === ee.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === ee.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = ee => {
          const Qe = Te.e.KEYDOWN;
          if (Me.onPreKeyboardObservable.hasObservers()) {
            const je = new Te.h(Qe, ee);
            if (Me.onPreKeyboardObservable.notifyObservers(je, Qe), je.skipOnKeyboardObservable) return
          }
          if (Me.onKeyboardObservable.hasObservers()) {
            const je = new Te.k(Qe, ee);
            Me.onKeyboardObservable.notifyObservers(je, Qe)
          }
          Me.actionManager && Me.actionManager.processTrigger(14, we.CreateNewFromScene(Me, ee))
        }, this._onKeyUp = ee => {
          const Qe = Te.e.KEYUP;
          if (Me.onPreKeyboardObservable.hasObservers()) {
            const je = new Te.h(Qe, ee);
            if (Me.onPreKeyboardObservable.notifyObservers(je, Qe), je.skipOnKeyboardObservable) return
          }
          if (Me.onKeyboardObservable.hasObservers()) {
            const je = new Te.k(Qe, ee);
            Me.onKeyboardObservable.notifyObservers(je, Qe)
          }
          Me.actionManager && Me.actionManager.processTrigger(15, we.CreateNewFromScene(Me, ee))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((le => {
          le.deviceType === Ge.Mouse ? le.onInputChangedObservable.add((Me => {
            this._originMouseEvent = Me, Me.inputIndex === Fe.LeftClick || Me.inputIndex === Fe.MiddleClick || Me.inputIndex === Fe.RightClick || Me.inputIndex === Fe.BrowserBack || Me.inputIndex === Fe.BrowserForward ? Qe && 1 === le.getInput(Me.inputIndex) ? this._onPointerDown(Me) : ee && 0 === le.getInput(Me.inputIndex) && this._onPointerUp(Me) : je && (Me.inputIndex === Fe.Move ? this._onPointerMove(Me) : Me.inputIndex !== Fe.MouseWheelX && Me.inputIndex !== Fe.MouseWheelY && Me.inputIndex !== Fe.MouseWheelZ || this._onPointerMove(Me))
          })) : le.deviceType === Ge.Touch ? le.onInputChangedObservable.add((Me => {
            Me.inputIndex === Fe.LeftClick && (Qe && 1 === le.getInput(Me.inputIndex) ? (this._onPointerDown(Me), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : ee && 0 === le.getInput(Me.inputIndex) && (this._onPointerUp(Me), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), je && Me.inputIndex === Fe.Move && this._onPointerMove(Me)
          })) : le.deviceType === Ge.Keyboard && le.onInputChangedObservable.add((ee => {
            "keydown" === ee.type ? this._onKeyDown(ee) : "keyup" === ee.type && this._onKeyUp(ee)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[Qe] === ee && (!ee || !ee._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const Me = this._meshUnderPointerId[Qe];
        let ae;
        Me && (ae = Me._getActionManagerForTrigger(10), ae && ae.processTrigger(10, new we(Me, this._pointerX, this._pointerY, ee, le, {
          pointerId: Qe
        }))), ee ? (this._meshUnderPointerId[Qe] = ee, this._pointerOverMesh = ee, ae = ee._getActionManagerForTrigger(9), ae && ae.processTrigger(9, new we(ee, this._pointerX, this._pointerY, ee, le, {
          pointerId: Qe,
          pickResult: je
        }))) : (delete this._meshUnderPointerId[Qe], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: ee,
          pointerId: Qe
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(ee) {
        this._pointerOverMesh === ee && (this._pointerOverMesh = null), this._pickedDownMesh === ee && (this._pickedDownMesh = null), this._pickedUpMesh === ee && (this._pickedUpMesh = null);
        for (const Qe in this._meshUnderPointerId) this._meshUnderPointerId[Qe] === ee && delete this._meshUnderPointerId[Qe]
      }
    }
    de.DragMovementThreshold = 10, de.LongPressDelay = 500, de.DoubleClickDelay = 300, de.ExclusiveDoubleClickMode = !1;
    var ke = je(44372),
      Oe = je(41046),
      Xe = je(41610);
    class xe {
      static get UniqueId() {
        const ee = this._UniqueIdCounter;
        return this._UniqueIdCounter++, ee
      }
    }
    xe._UniqueIdCounter = 1;
    var Ee = je(44462),
      Ve = je(44623),
      ue = je(40924);
    class Ze {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var De, eQ, QQ, jQ, lQ, MQ, aQ, RQ, nQ, YQ, rQ, oQ, KQ, iQ, AQ, wQ, fQ, NQ, PQ, mQ, pQ, cQ, vQ, SQ, hQ, GQ, FQ, gQ, tQ, BQ, zQ, LQ, TQ, UQ, qQ, JQ, WQ, CQ, yQ, IQ, HQ, sQ, bQ, dQ, kQ, OQ, XQ, xQ, EQ, VQ, uQ, ZQ, DQ, ej = je(42668),
      Qj = je(40959);
    const jj = new oe.u,
      lj = new oe.u;
    var Mj;
    ! function(ee) {
      ee[ee.BackwardCompatible = 0] = "BackwardCompatible", ee[ee.Intermediate = 1] = "Intermediate", ee[ee.Aggressive = 2] = "Aggressive"
    }(Mj || (Mj = {}));
    class aj {
      static DefaultMaterialFactory(ee) {
        throw (0, ve.m)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, ve.m)("DefaultCollisionCoordinator")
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
        for (const Qe of this.skeletons) ee = ee.concat(Qe.bones);
        return ee
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(ee) {
        this._animationPropertiesOverride = ee
      }
      set onDispose(ee) {
        this._onDisposeObserver && this.sE.remove(this._onDisposeObserver), this._onDisposeObserver = this.sE.add(ee)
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
        return de.DragMovementThreshold
      }
      static set DragMovementThreshold(ee) {
        de.DragMovementThreshold = ee
      }
      static get LongPressDelay() {
        return de.LongPressDelay
      }
      static set LongPressDelay(ee) {
        de.LongPressDelay = ee
      }
      static get DoubleClickDelay() {
        return de.DoubleClickDelay
      }
      static set DoubleClickDelay(ee) {
        de.DoubleClickDelay = ee
      }
      static get ExclusiveDoubleClickMode() {
        return de.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(ee) {
        de.ExclusiveDoubleClickMode = ee
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? oe.q.ZeroReadOnly
      }
      bindEyePosition(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const le = this._eyePosition,
          Me = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          ae = this.floatingOriginOffset,
          Re = jj.set(le.x, le.y, le.z, Me ? -1 : 1),
          ne = Re.subtractFromFloatsToRef(ae.x, ae.y, ae.z, 0, lj);
        return ee && (je ? ee.setFloat3(Qe, ne.x, ne.y, ne.z) : ee.setVector4(Qe, ne)), Re
      }
      finalizeSceneUbo() {
        const ee = this.getSceneUniformBuffer(),
          Qe = this.bindEyePosition(null),
          je = this.floatingOriginOffset;
        return ee.updateFloat4("vEyePosition", Qe.x - je.x, Qe.y - je.y, Qe.z - je.z, Qe.w), ee.update(), ee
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
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), ee && (this._unObserveActiveCameras = (0, ue.g)(ee, (() => {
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
        return aj.DefaultMaterialFactory !== aj._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = aj.DefaultMaterialFactory(this)), this._defaultMaterial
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
        return this._collisionCoordinator || (this._collisionCoordinator = aj.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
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
      pRe(ee) {
        this._components.push(ee), this._transientComponents.push(ee);
        const Qe = ee;
        Qe.addFromContainer && Qe.serialize && this._serializableComponents.push(Qe)
      }
      _getComponent(ee) {
        for (const Qe of this._components)
          if (Qe.name === ee) return Qe;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(ee, Qe) {
        this._inputManager = new de(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new Oe.h(.2, .2, .3, 1), this.onClearColorChangedObservable = new Re.e, this.ambientColor = new Oe.d(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new Re.e, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.pT = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.sE = new Re.e, this._onDisposeObserver = null, this.onBeforeRenderObservable = new Re.e, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new Re.e, this.onAfterRenderCameraObservable = new Re.e, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new Re.e, this.onAfterAnimationsObservable = new Re.e, this.onBeforeDrawPhaseObservable = new Re.e, this.onAfterDrawPhaseObservable = new Re.e, this.onReadyObservable = new Re.e, this.onBeforeCameraRenderObservable = new Re.e, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new Re.e, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new Re.e, this.onAfterActiveMeshesEvaluationObservable = new Re.e, this.onBeforeParticlesRenderingObservable = new Re.e, this.onAfterParticlesRenderingObservable = new Re.e, this.onDataLoadedObservable = new Re.e, this.onNewCameraAddedObservable = new Re.e, this.onCameraRemovedObservable = new Re.e, this.onNewLightAddedObservable = new Re.e, this.onLightRemovedObservable = new Re.e, this.onNewGeometryAddedObservable = new Re.e, this.onGeometryRemovedObservable = new Re.e, this.onNewTransformNodeAddedObservable = new Re.e, this.onTransformNodeRemovedObservable = new Re.e, this.onNewMeshAddedObservable = new Re.e, this.onMeshRemovedObservable = new Re.e, this.onNewSkeletonAddedObservable = new Re.e, this.onSkeletonRemovedObservable = new Re.e, this.onNewParticleSystemAddedObservable = new Re.e, this.onParticleSystemRemovedObservable = new Re.e, this.onNewAnimationGroupAddedObservable = new Re.e, this.onAnimationGroupRemovedObservable = new Re.e, this.onNewMaterialAddedObservable = new Re.e, this.onNewMultiMaterialAddedObservable = new Re.e, this.onMaterialRemovedObservable = new Re.e, this.onMultiMaterialRemovedObservable = new Re.e, this.onNewTextureAddedObservable = new Re.e, this.onTextureRemovedObservable = new Re.e, this.onNewFrameGraphAddedObservable = new Re.e, this.onFrameGraphRemovedObservable = new Re.e, this.onNewObjectRendererAddedObservable = new Re.e, this.onObjectRendererRemovedObservable = new Re.e, this.onNewPostProcessAddedObservable = new Re.e, this.onPostProcessRemovedObservable = new Re.e, this.onNewEffectLayerAddedObservable = new Re.e, this.onEffectLayerRemovedObservable = new Re.e, this.onBeforeRenderTargetsRenderObservable = new Re.e, this.onAfterRenderTargetsRenderObservable = new Re.e, this.onBeforeStepObservable = new Re.e, this.onAfterStepObservable = new Re.e, this.onActiveCameraChanged = new Re.e, this.onActiveCamerasChanged = new Re.e, this.onBeforeRenderingGroupObservable = new Re.e, this.onAfterRenderingGroupObservable = new Re.e, this.onMeshImportedObservable = new Re.e, this.onAnimationFileImportedObservable = new Re.e, this.onEnvironmentTextureChangedObservable = new Re.e, this.onMeshUnderPointerUpdatedObservable = new Re.e, this._registeredForLateAnimationBindings = new ne.e(256), this._pointerPickingConfiguration = new Ze, this.onPrePointerObservable = new Re.e, this.onPointerObservable = new Re.e, this.onPreKeyboardObservable = new Re.e, this.onKeyboardObservable = new Re.e, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = aj.FOGMODE_NONE, this.fogColor = new Oe.d(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.f_ = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new oe.q(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new ne.e(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new ke.b, this._activeIndices = new ke.b, this._activeParticles = new ke.b, this._activeBones = new ke.b, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new ne.i(256), this._processedMaterials = new ne.i(256), this._renderTargets = new ne.e(256), this._materialsRenderTargets = new ne.e(256), this._activeParticleSystems = new ne.i(256), this._activeSkeletons = new ne.e(32), this._softwareSkinnedMeshes = new ne.e(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = oe.b.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = me.c.Create(), this._beforeClearStage = me.c.Create(), this._beforeRenderTargetClearStage = me.c.Create(), this._gatherRenderTargetsStage = me.c.Create(), this._gatherActiveCameraRenderTargetsStage = me.c.Create(), this._isReadyForMeshStage = me.c.Create(), this._beforeEvaluateActiveMeshStage = me.c.Create(), this._evaluateSubMeshStage = me.c.Create(), this._preActiveMeshStage = me.c.Create(), this._cameraDrawRenderTargetStage = me.c.Create(), this._beforeCameraDrawStage = me.c.Create(), this._beforeRenderTargetDrawStage = me.c.Create(), this._beforeRenderingGroupDrawStage = me.c.Create(), this._beforeRenderingMeshStage = me.c.Create(), this._afterRenderingMeshStage = me.c.Create(), this._afterRenderingGroupDrawStage = me.c.Create(), this._afterCameraDrawStage = me.c.Create(), this._afterCameraPostProcessStage = me.c.Create(), this._afterRenderTargetDrawStage = me.c.Create(), this._afterRenderTargetPostProcessStage = me.c.Create(), this._afterRenderStage = me.c.Create(), this._pointerMoveStage = me.c.Create(), this._pointerDownStage = me.c.Create(), this._pointerUpStage = me.c.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new Re.e, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const je = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...Qe
        };
        this.defaultCameraLayerMask = je.defaultCameraLayerMask, this.defaultRenderableLayerMask = je.defaultRenderableLayerMask, ee = this._engine = ee || ce.b.LastCreatedEngine, je.virtual ? ee._virtualScenes.push(this) : (ce.b._LastCreatedScene = this, ee.scenes.push(this)), (ee.getCreationOptions().useLargeWorldRendering || Qe?.useFloatingOrigin) && ((0, Ne.e)(), this._floatingOriginScene = this, Ne.c.yE = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new Pe.b(this), fe.e && (this.postProcessManager = new fe.e(this)), (0, pe.j)() && this.attachControl(), this._createUbo(), Ke.c && (this._imageProcessingConfiguration = new Ke.c), this.setDefaultCandidateProviders(), je.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = je.useMaterialMeshMap, this.useClonedMeshMap = je.useClonedMeshMap, Qe && Qe.virtual || ee.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(ee) {
        return this._defaultSubMeshCandidates.data = ee.fT, this._defaultSubMeshCandidates.length = ee.fT.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = ee => this._getDefaultSubMeshCandidates(ee), this.getIntersectingSubMeshCandidates = (ee, Qe) => this._getDefaultSubMeshCandidates(ee), this.getCollidingSubMeshCandidates = (ee, Qe) => this._getDefaultSubMeshCandidates(ee)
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
      isCachedMaterialInvalid(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== Qe || this._cachedMaterial !== ee || this._cachedVisibility !== je
      }
      Dw() {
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
      simulatePointerMove(ee, Qe) {
        return this._inputManager.simulatePointerMove(ee, Qe), this
      }
      simulatePointerDown(ee, Qe) {
        return this._inputManager.simulatePointerDown(ee, Qe), this
      }
      simulatePointerUp(ee, Qe, je) {
        return this._inputManager.simulatePointerUp(ee, Qe, je), this
      }
      isPointerCaptured() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(ee)
      }
      attachControl() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(ee, Qe, je)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let ee, Qe = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const je = this.Dw(),
          le = je.currentRenderPassId;
        je.currentRenderPassId = this.activeCamera?.renderPassId ?? le;
        let Me = !0;
        for (this._pendingData.length > 0 && (Me = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && Me && (Me = this.depthPeelingRenderer.isReady()), Qe && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), ee = 0; ee < this.meshes.length; ee++) {
          const le = this.meshes[ee];
          if (!le.fT || 0 === le.fT.length) continue;
          if (!le.isReady(!0)) {
            Me = !1;
            continue
          }
          const ae = le.hasThinInstances || "InstancedMesh" === le.getClassName() || "InstancedLinesMesh" === le.getClassName() || je.getCaps().instancedArrays && le.instances.length > 0;
          for (let ee = 0, Qe = this._isReadyForMeshStage; ee < Qe.length; ee++) {
            Qe[ee].action(le, ae) || (Me = !1)
          }
          if (!Qe) continue;
          const Re = le.material || this.defaultMaterial;
          if (Re)
            if (Re._storeEffectOnSubMeshes)
              for (const ee of le.fT) {
                const Qe = ee.Mf();
                Qe && Qe.hasRenderTargetTextures && null != Qe.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Qe) && (this._processedMaterials.push(Qe), this._materialsRenderTargets.concatWithNoDuplicate(Qe.getRenderTargetTextures()))
              } else Re.hasRenderTargetTextures && null != Re.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Re) && (this._processedMaterials.push(Re), this._materialsRenderTargets.concatWithNoDuplicate(Re.getRenderTargetTextures()))
        }
        if (Qe) {
          for (ee = 0; ee < this._materialsRenderTargets.length; ++ee) {
            this._materialsRenderTargets.data[ee].isReadyForRendering() || (Me = !1)
          }
          for (ee = 0; ee < this.customRenderTargets.length; ++ee) {
            this.customRenderTargets[ee].isReadyForRendering() || (Me = !1)
          }
        }
        for (ee = 0; ee < this.geometries.length; ee++) {
          2 === this.geometries[ee].delayLoadState && (Me = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const ae of this.activeCameras) ae.isReady(!0) || (Me = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (Me = !1));
        for (const ae of this.pT) ae.isReady() || (Me = !1);
        if (this.proceduralTexturesEnabled)
          for (const ae of this.proceduralTextures) ae.isReady() || (Me = !1);
        if (this.layers)
          for (const ae of this.layers) ae.isReady() || (Me = !1);
        if (this.effectLayers)
          for (const ae of this.effectLayers) ae.isLayerReady() || (Me = !1);
        for (const ae of this._isReadyChecks) ae.isReady() || (Me = !1);
        return je.areAllEffectsReady() || (Me = !1), je.currentRenderPassId = le, Me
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
        const Qe = () => {
          ee(), setTimeout((() => {
            this.unregisterBeforeRender(Qe)
          }))
        };
        this.registerBeforeRender(Qe)
      }
      executeOnceBeforeRender(ee, Qe) {
        void 0 !== Qe ? setTimeout((() => {
          this._executeOnceBeforeRender(ee)
        }), Qe) : this._executeOnceBeforeRender(ee)
      }
      addPendingData(ee) {
        this._pendingData.push(ee)
      }
      removePendingData(ee) {
        const Qe = this.isLoading,
          je = this._pendingData.indexOf(ee); - 1 !== je && this._pendingData.splice(je, 1), Qe && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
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
        const Qe = this._isReadyChecks.indexOf(ee); - 1 !== Qe && this._isReadyChecks.splice(Qe, 1)
      }
      executeWhenReady(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(ee), null === this._executeWhenReadyTimeoutId && this._checkIsReady(Qe)
      }
      async whenReadyAsync() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((Qe => {
          this.executeWhenReady((() => {
            Qe()
          }), ee)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = ae.d.Now;
        else if (this.onReadyTimeoutDuration > 0 && ae.d.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(ee)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(ee)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = ae.d.Now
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
      setTransformMatrix(ee, Qe, je, le) {
        this._multiviewSceneUboIsActive = !!(je && le && this._multiviewSceneUbo), this._viewUpdateFlag === ee.updateFlag && this._projectionUpdateFlag === Qe.updateFlag || (this._viewUpdateFlag = ee.updateFlag, this._projectionUpdateFlag = Qe.updateFlag, this._viewMatrix = ee, this._projectionMatrix = Qe, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new oe.b), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? Xe.e.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Xe.e.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(je, le) : this._sceneUbo.useUbo && (this._sceneUbo.Zje("viewProjection", this._transformMatrix), this._sceneUbo.Zje("view", this._viewMatrix), this._sceneUbo.Zje("projection", this._projectionMatrix), this._sceneUbo.Zje("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(ee, Qe) {
        const je = "boolean" === typeof Qe ? Qe : Qe?.trackUBOsInFrame,
          le = new ie.b(this._engine, void 0, !1, ee ?? "KN", void 0, je);
        return le.addUniform("viewProjection", 16), le.addUniform("view", 16), le.addUniform("projection", 16), le.addUniform("vEyePosition", 4), le.addUniform("inverseProjection", 16), le
      }
      setSceneUniformBuffer(ee) {
        this._sceneUbo = ee, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : oe.q.ZeroReadOnly
      }
      getUniqueId() {
        return xe.UniqueId
      }
      dRe(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(ee), ee._resyncLightSources(), ee.parent || ee._addToSceneRootNodes(), Me.e.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(ee)
          })), Qe)) {
          const Qe = ee.getChildMeshes();
          for (const ee of Qe) this.dRe(ee)
        }
      }
      RV(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const je = this.meshes.indexOf(ee);
        if (-1 !== je && (this.meshes.splice(je, 1), ee.parent || ee._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(ee), this.onMeshRemovedObservable.notifyObservers(ee), Qe) {
          const Qe = ee.getChildMeshes();
          for (const ee of Qe) this.RV(ee)
        }
        return je
      }
      addTransformNode(ee) {
        this._blockEntityCollection || ee.yE() === this && -1 !== ee._indexInSceneTransformNodesArray || (ee._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(ee), ee.parent || ee._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(ee))
      }
      removeTransformNode(ee) {
        const Qe = ee._indexInSceneTransformNodesArray;
        if (-1 !== Qe) {
          if (Qe !== this.transformNodes.length - 1) {
            const ee = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[Qe] = ee, ee._indexInSceneTransformNodesArray = Qe
          }
          ee._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), ee.parent || ee._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(ee), Qe
      }
      removeSkeleton(ee) {
        const Qe = this.skeletons.indexOf(ee);
        return -1 !== Qe && (this.skeletons.splice(Qe, 1), this.onSkeletonRemovedObservable.notifyObservers(ee), this._executeActiveContainerCleanup(this._activeSkeletons)), Qe
      }
      removeMorphTargetManager(ee) {
        const Qe = this.morphTargetManagers.indexOf(ee);
        return -1 !== Qe && this.morphTargetManagers.splice(Qe, 1), Qe
      }
      removeLight(ee) {
        const Qe = this.lights.indexOf(ee);
        if (-1 !== Qe) {
          for (const Qe of this.meshes) Qe._removeLightSource(ee, !1);
          this.lights.splice(Qe, 1), this.sortLightsByPriority(), ee.parent || ee._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(ee)
        }
        return Qe
      }
      removeCamera(ee) {
        const Qe = this.cameras.indexOf(ee);
        if (-1 !== Qe && (this.cameras.splice(Qe, 1), ee.parent || ee._removeFromSceneRootNodes()), this.activeCameras) {
          const Qe = this.activeCameras.indexOf(ee); - 1 !== Qe && this.activeCameras.splice(Qe, 1)
        }
        return this.activeCamera === ee && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(ee), Qe
      }
      removeParticleSystem(ee) {
        const Qe = this.pT.indexOf(ee);
        return -1 !== Qe && (this.pT.splice(Qe, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(ee), Qe
      }
      removeAnimation(ee) {
        const Qe = this.animations.indexOf(ee);
        return -1 !== Qe && this.animations.splice(Qe, 1), Qe
      }
      stopAnimation(ee, Qe, je) {}
      removeAnimationGroup(ee) {
        const Qe = this.animationGroups.indexOf(ee);
        return -1 !== Qe && this.animationGroups.splice(Qe, 1), this.onAnimationGroupRemovedObservable.notifyObservers(ee), Qe
      }
      removeMultiMaterial(ee) {
        const Qe = this.multiMaterials.indexOf(ee);
        return -1 !== Qe && this.multiMaterials.splice(Qe, 1), this.onMultiMaterialRemovedObservable.notifyObservers(ee), Qe
      }
      removeMaterial(ee) {
        const Qe = ee._indexInSceneMaterialArray;
        if (-1 !== Qe && Qe < this.materials.length) {
          if (Qe !== this.materials.length - 1) {
            const ee = this.materials[this.materials.length - 1];
            this.materials[Qe] = ee, ee._indexInSceneMaterialArray = Qe
          }
          ee._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(ee), Qe
      }
      removeActionManager(ee) {
        const Qe = this.actionManagers.indexOf(ee);
        return -1 !== Qe && this.actionManagers.splice(Qe, 1), Qe
      }
      removeTexture(ee) {
        const Qe = this.textures.indexOf(ee);
        return -1 !== Qe && this.textures.splice(Qe, 1), this.onTextureRemovedObservable.notifyObservers(ee), Qe
      }
      removeFrameGraph(ee) {
        const Qe = this.frameGraphs.indexOf(ee);
        return -1 !== Qe && this.frameGraphs.splice(Qe, 1), this.onFrameGraphRemovedObservable.notifyObservers(ee), Qe
      }
      removeObjectRenderer(ee) {
        const Qe = this.objectRenderers.indexOf(ee);
        return -1 !== Qe && this.objectRenderers.splice(Qe, 1), this.onObjectRendererRemovedObservable.notifyObservers(ee), Qe
      }
      removePostProcess(ee) {
        const Qe = this.postProcesses.indexOf(ee);
        return -1 !== Qe && this.postProcesses.splice(Qe, 1), this.onPostProcessRemovedObservable.notifyObservers(ee), Qe
      }
      removeEffectLayer(ee) {
        const Qe = this.effectLayers.indexOf(ee);
        return -1 !== Qe && this.effectLayers.splice(Qe, 1), this.onEffectLayerRemovedObservable.notifyObservers(ee), Qe
      }
      addLight(ee) {
        if (!this._blockEntityCollection) {
          this.lights.push(ee), this.sortLightsByPriority(), ee.parent || ee._addToSceneRootNodes();
          for (const Qe of this.meshes) - 1 === Qe.lightSources.indexOf(ee) && (Qe.lightSources.push(ee), Qe._resyncLightSources());
          Me.e.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(ee)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(Ve.b.CompareLightsPriority)
      }
      addCamera(ee) {
        this._blockEntityCollection || (this.cameras.push(ee), Me.e.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(ee)
        })), ee.parent || ee._addToSceneRootNodes())
      }
      addSkeleton(ee) {
        this._blockEntityCollection || (this.skeletons.push(ee), Me.e.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(ee)
        })))
      }
      addParticleSystem(ee) {
        this._blockEntityCollection || (this.pT.push(ee), Me.e.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(ee)
        })))
      }
      addAnimation(ee) {
        this._blockEntityCollection || this.animations.push(ee)
      }
      addAnimationGroup(ee) {
        this._blockEntityCollection || (this.animationGroups.push(ee), Me.e.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(ee)
        })))
      }
      addMultiMaterial(ee) {
        this._blockEntityCollection || (this.multiMaterials.push(ee), Me.e.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(ee)
        })))
      }
      addMaterial(ee) {
        this._blockEntityCollection || ee.yE() === this && -1 !== ee._indexInSceneMaterialArray || (ee._indexInSceneMaterialArray = this.materials.length, this.materials.push(ee), Me.e.SetImmediate((() => {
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
        this.frameGraphs.push(ee), Me.e.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(ee)
        }))
      }
      addObjectRenderer(ee) {
        this.objectRenderers.push(ee), Me.e.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(ee)
        }))
      }
      addPostProcess(ee) {
        this._blockEntityCollection || (this.postProcesses.push(ee), Me.e.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(ee)
        })))
      }
      addEffectLayer(ee) {
        this._blockEntityCollection || (this.effectLayers.push(ee), Me.e.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(ee)
        })))
      }
      switchActiveCamera(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = ee, Qe && ee.attachControl())
      }
      setActiveCameraById(ee) {
        const Qe = this.getCameraById(ee);
        return Qe ? (this.activeCamera = Qe, Qe) : null
      }
      setActiveCameraByName(ee) {
        const Qe = this.getCameraByName(ee);
        return Qe ? (this.activeCamera = Qe, Qe) : null
      }
      getAnimationGroupByName(ee) {
        for (let Qe = 0; Qe < this.animationGroups.length; Qe++)
          if (this.animationGroups[Qe].name === ee) return this.animationGroups[Qe];
        return null
      }
      _getMaterial(ee, Qe) {
        for (let je = 0; je < this.materials.length; je++) {
          const ee = this.materials[je];
          if (Qe(ee)) return ee
        }
        if (ee)
          for (let je = 0; je < this.multiMaterials.length; je++) {
            const ee = this.multiMaterials[je];
            if (Qe(ee)) return ee
          }
        return null
      }
      getMaterialByUniqueID(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(ee, Qe)
      }
      getMaterialByUniqueId(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Qe, (Qe => Qe.uniqueId === ee))
      }
      getMaterialById(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Qe, (Qe => Qe.id === ee))
      }
      getMaterialByName(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Qe, (Qe => Qe.name === ee))
      }
      getLastMaterialById(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let je = this.materials.length - 1; je >= 0; je--)
          if (this.materials[je].id === ee) return this.materials[je];
        if (Qe)
          for (let je = this.multiMaterials.length - 1; je >= 0; je--)
            if (this.multiMaterials[je].id === ee) return this.multiMaterials[je];
        return null
      }
      getTextureByUniqueId(ee) {
        for (let Qe = 0; Qe < this.textures.length; Qe++)
          if (this.textures[Qe].uniqueId === ee) return this.textures[Qe];
        return null
      }
      getTextureByName(ee) {
        for (let Qe = 0; Qe < this.textures.length; Qe++)
          if (this.textures[Qe].name === ee) return this.textures[Qe];
        return null
      }
      getCameraById(ee) {
        for (let Qe = 0; Qe < this.cameras.length; Qe++)
          if (this.cameras[Qe].id === ee) return this.cameras[Qe];
        return null
      }
      getCameraByUniqueId(ee) {
        for (let Qe = 0; Qe < this.cameras.length; Qe++)
          if (this.cameras[Qe].uniqueId === ee) return this.cameras[Qe];
        return null
      }
      getCameraByName(ee) {
        for (let Qe = 0; Qe < this.cameras.length; Qe++)
          if (this.cameras[Qe].name === ee) return this.cameras[Qe];
        return null
      }
      getBoneById(ee) {
        for (let Qe = 0; Qe < this.skeletons.length; Qe++) {
          const je = this.skeletons[Qe];
          for (let Qe = 0; Qe < je.bones.length; Qe++)
            if (je.bones[Qe].id === ee) return je.bones[Qe]
        }
        return null
      }
      getBoneByName(ee) {
        for (let Qe = 0; Qe < this.skeletons.length; Qe++) {
          const je = this.skeletons[Qe];
          for (let Qe = 0; Qe < je.bones.length; Qe++)
            if (je.bones[Qe].name === ee) return je.bones[Qe]
        }
        return null
      }
      getLightByName(ee) {
        for (let Qe = 0; Qe < this.lights.length; Qe++)
          if (this.lights[Qe].name === ee) return this.lights[Qe];
        return null
      }
      getLightById(ee) {
        for (let Qe = 0; Qe < this.lights.length; Qe++)
          if (this.lights[Qe].id === ee) return this.lights[Qe];
        return null
      }
      getLightByUniqueId(ee) {
        for (let Qe = 0; Qe < this.lights.length; Qe++)
          if (this.lights[Qe].uniqueId === ee) return this.lights[Qe];
        return null
      }
      getParticleSystemById(ee) {
        for (let Qe = 0; Qe < this.pT.length; Qe++)
          if (this.pT[Qe].id === ee) return this.pT[Qe];
        return null
      }
      getGeometryById(ee) {
        for (let Qe = 0; Qe < this.geometries.length; Qe++)
          if (this.geometries[Qe].id === ee) return this.geometries[Qe];
        return null
      }
      _getGeometryByUniqueId(ee) {
        if (this._geometriesByUniqueId) {
          const Qe = this._geometriesByUniqueId[ee];
          if (void 0 !== Qe) return this.geometries[Qe]
        } else
          for (let Qe = 0; Qe < this.geometries.length; Qe++)
            if (this.geometries[Qe].uniqueId === ee) return this.geometries[Qe];
        return null
      }
      getFrameGraphByName(ee) {
        for (let Qe = 0; Qe < this.frameGraphs.length; Qe++)
          if (this.frameGraphs[Qe].name === ee) return this.frameGraphs[Qe];
        return null
      }
      pushGeometry(ee, Qe) {
        return !(!Qe && this._getGeometryByUniqueId(ee.uniqueId)) && (this.addGeometry(ee), Me.e.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(ee)
        })), !0)
      }
      removeGeometry(ee) {
        let Qe;
        if (this._geometriesByUniqueId) {
          if (Qe = this._geometriesByUniqueId[ee.uniqueId], void 0 === Qe) return !1
        } else if (Qe = this.geometries.indexOf(ee), Qe < 0) return !1;
        if (Qe !== this.geometries.length - 1) {
          const ee = this.geometries[this.geometries.length - 1];
          ee && (this.geometries[Qe] = ee, this._geometriesByUniqueId && (this._geometriesByUniqueId[ee.uniqueId] = Qe))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[ee.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(ee), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(ee) {
        for (let Qe = 0; Qe < this.meshes.length; Qe++)
          if (this.meshes[Qe].id === ee) return this.meshes[Qe];
        return null
      }
      getMeshesById(ee) {
        return this.meshes.filter((function(Qe) {
          return Qe.id === ee
        }))
      }
      getTransformNodeById(ee) {
        for (let Qe = 0; Qe < this.transformNodes.length; Qe++)
          if (this.transformNodes[Qe].id === ee) return this.transformNodes[Qe];
        return null
      }
      getTransformNodeByUniqueId(ee) {
        for (let Qe = 0; Qe < this.transformNodes.length; Qe++)
          if (this.transformNodes[Qe].uniqueId === ee) return this.transformNodes[Qe];
        return null
      }
      getTransformNodesById(ee) {
        return this.transformNodes.filter((function(Qe) {
          return Qe.id === ee
        }))
      }
      getMeshByUniqueId(ee) {
        for (let Qe = 0; Qe < this.meshes.length; Qe++)
          if (this.meshes[Qe].uniqueId === ee) return this.meshes[Qe];
        return null
      }
      getLastMeshById(ee) {
        for (let Qe = this.meshes.length - 1; Qe >= 0; Qe--)
          if (this.meshes[Qe].id === ee) return this.meshes[Qe];
        return null
      }
      getLastTransformNodeById(ee) {
        for (let Qe = this.transformNodes.length - 1; Qe >= 0; Qe--)
          if (this.transformNodes[Qe].id === ee) return this.transformNodes[Qe];
        return null
      }
      getLastEntryById(ee) {
        let Qe;
        for (Qe = this.meshes.length - 1; Qe >= 0; Qe--)
          if (this.meshes[Qe].id === ee) return this.meshes[Qe];
        for (Qe = this.transformNodes.length - 1; Qe >= 0; Qe--)
          if (this.transformNodes[Qe].id === ee) return this.transformNodes[Qe];
        for (Qe = this.cameras.length - 1; Qe >= 0; Qe--)
          if (this.cameras[Qe].id === ee) return this.cameras[Qe];
        for (Qe = this.lights.length - 1; Qe >= 0; Qe--)
          if (this.lights[Qe].id === ee) return this.lights[Qe];
        for (Qe = this.skeletons.length - 1; Qe >= 0; Qe--) {
          const je = this.skeletons[Qe];
          for (let Qe = je.bones.length - 1; Qe >= 0; Qe--)
            if (je.bones[Qe].id === ee) return je.bones[Qe]
        }
        return null
      }
      getNodeById(ee) {
        const Qe = this.getMeshById(ee);
        if (Qe) return Qe;
        const je = this.getTransformNodeById(ee);
        if (je) return je;
        const le = this.getLightById(ee);
        if (le) return le;
        const Me = this.getCameraById(ee);
        if (Me) return Me;
        const ae = this.getBoneById(ee);
        return ae || null
      }
      getNodeByName(ee) {
        const Qe = this.getMeshByName(ee);
        if (Qe) return Qe;
        const je = this.getTransformNodeByName(ee);
        if (je) return je;
        const le = this.getLightByName(ee);
        if (le) return le;
        const Me = this.getCameraByName(ee);
        if (Me) return Me;
        const ae = this.getBoneByName(ee);
        return ae || null
      }
      getMeshByName(ee) {
        for (let Qe = 0; Qe < this.meshes.length; Qe++)
          if (this.meshes[Qe].name === ee) return this.meshes[Qe];
        return null
      }
      getTransformNodeByName(ee) {
        for (let Qe = 0; Qe < this.transformNodes.length; Qe++)
          if (this.transformNodes[Qe].name === ee) return this.transformNodes[Qe];
        return null
      }
      getLastSkeletonById(ee) {
        for (let Qe = this.skeletons.length - 1; Qe >= 0; Qe--)
          if (this.skeletons[Qe].id === ee) return this.skeletons[Qe];
        return null
      }
      getSkeletonByUniqueId(ee) {
        for (let Qe = 0; Qe < this.skeletons.length; Qe++)
          if (this.skeletons[Qe].uniqueId === ee) return this.skeletons[Qe];
        return null
      }
      getSkeletonById(ee) {
        for (let Qe = 0; Qe < this.skeletons.length; Qe++)
          if (this.skeletons[Qe].id === ee) return this.skeletons[Qe];
        return null
      }
      getSkeletonByName(ee) {
        for (let Qe = 0; Qe < this.skeletons.length; Qe++)
          if (this.skeletons[Qe].name === ee) return this.skeletons[Qe];
        return null
      }
      getMorphTargetManagerById(ee) {
        for (let Qe = 0; Qe < this.morphTargetManagers.length; Qe++)
          if (this.morphTargetManagers[Qe].uniqueId === ee) return this.morphTargetManagers[Qe];
        return null
      }
      getMorphTargetById(ee) {
        for (let Qe = 0; Qe < this.morphTargetManagers.length; ++Qe) {
          const je = this.morphTargetManagers[Qe];
          for (let Qe = 0; Qe < je.numTargets; ++Qe) {
            const le = je.getTarget(Qe);
            if (le.id === ee) return le
          }
        }
        return null
      }
      getMorphTargetByName(ee) {
        for (let Qe = 0; Qe < this.morphTargetManagers.length; ++Qe) {
          const je = this.morphTargetManagers[Qe];
          for (let Qe = 0; Qe < je.numTargets; ++Qe) {
            const le = je.getTarget(Qe);
            if (le.name === ee) return le
          }
        }
        return null
      }
      getPostProcessByName(ee) {
        for (let Qe = 0; Qe < this.postProcesses.length; ++Qe) {
          const je = this.postProcesses[Qe];
          if (je.name === ee) return je
        }
        return null
      }
      isActiveMesh(ee) {
        return -1 !== this._activeMeshes.indexOf(ee)
      }
      get uid() {
        return this._uid || (this._uid = le.f.RandomId()), this._uid
      }
      addExternalData(ee, Qe) {
        return this._externalData || (this._externalData = new Ye), this._externalData.add(ee, Qe)
      }
      getExternalData(ee) {
        return this._externalData ? this._externalData.get(ee) : null
      }
      getOrAddExternalDataWithFactory(ee, Qe) {
        return this._externalData || (this._externalData = new Ye), this._externalData.getOrAddWithFactory(ee, Qe)
      }
      removeExternalData(ee) {
        return this._externalData.remove(ee)
      }
      _evaluateSubMesh(ee, Qe, je, le) {
        if (le || ee.isInFrustum(this._frustumPlanes)) {
          for (let le = 0, Me = this._evaluateSubMeshStage; le < Me.length; le++) {
            Me[le].action(Qe, ee)
          }
          const je = ee.Mf();
          null !== je && void 0 !== je && (je.hasRenderTargetTextures && null != je.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(je) && (this._processedMaterials.push(je), this._materialsRenderTargets.concatWithNoDuplicate(je.getRenderTargetTextures())), this._renderingManager.dispatch(ee, Qe, je))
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
            const Qe = this.activeCameras[ee];
            Qe && Qe._activeMeshes && Qe._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let ee = 0; ee < this.textures.length; ee++) {
            const Qe = this.textures[ee];
            Qe && Qe.renderList && Qe.freeRenderingGroups()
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
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          ae = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const Re = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const ee of Re) ee.objectRenderer._freezeActiveMeshes(le);
          return this._freezeActiveMeshesCancel = (0, Me.h)((() => {
            let ee = !0,
              Qe = !0;
            for (const je of Re) ee && (ee = je.objectRenderer._isFrozen), Qe && (Qe = null !== je.objectRenderer._freezeActiveMeshesCancel);
            if (ee) return !0;
            if (!Qe) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = ae, this._skipEvaluateActiveMeshesCompletely = ee, Qe?.()
          }), ((ee, Qe) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), Qe) {
              const Qe = "Scene: Timeout while waiting for meshes to be frozen.";
              je ? je(Qe) : (ej.d.Error(Qe), ee && ej.d.Error(ee))
            } else {
              const Qe = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              je ? je(Qe) : (ej.d.Error(Qe), ee && (ej.d.Error(ee), ee.stack && ej.d.Error(ee.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = ae, this._skipEvaluateActiveMeshesCompletely = ee, le)
              for (let ee = 0; ee < this._activeMeshes.length; ee++) this._activeMeshes.data[ee]._freeze();
            Qe && Qe()
          } else je && je("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let ee = 0; ee < this.meshes.length; ee++) {
          const Qe = this.meshes[ee];
          Qe._internalAbstractMeshDataInfo && (Qe._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const ee = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const Qe of ee) Qe.objectRenderer._unfreezeActiveMeshes()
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
            for (let Qe = 0; Qe < ee; Qe++) {
              this._activeMeshes.data[Qe].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const ee = this._activeParticleSystems.length;
            for (let Qe = 0; Qe < ee; Qe++) this._activeParticleSystems.data[Qe].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let Me = 0, ae = this._beforeEvaluateActiveMeshStage; Me < ae.length; Me++) {
          ae[Me].action()
        }
        const ee = this.getActiveMeshCandidates(),
          Qe = ee.length,
          je = ke.b.Enabled,
          le = this.customLODSelector;
        for (let Me = 0; Me < Qe; Me++) {
          const Qe = ee.data[Me],
            ae = !le && !Qe.OE && !Qe._internalMeshDataInfo?._LODLevels.length;
          let Re, ne;
          if ((ae || (Re = Qe._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Re ? Re[1] = -1 : (Re = [Qe, -1], Qe._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Re))), !Qe.isBlocked) && (je && this._totalVertices.addCount(Qe.getTotalVertices(), !1), Qe.isReady() && Qe.isEnabled() && !Qe.JK.hasAZeroComponent)) {
            if (Qe.computeWorldMatrix(), Qe.actionManager && Qe.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Qe), ae) ne = Qe;
            else if (ne = le ? le(Qe, this.activeCamera) : Qe.getLOD(this.activeCamera), Re[0] = ne, Re[1] = this._frameId, void 0 === ne || null === ne) continue;
            if (ne !== Qe && 0 !== ne.billboardMode && ne.computeWorldMatrix(), Qe._preActivate(), Qe.isVisible && Qe.visibility > 0 && 0 !== (Qe.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || Qe.ef || Qe.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(Qe), this.activeCamera._activeMeshes.push(Qe), ne !== Qe && ne._activate(this._renderId, !1);
              for (let ee = 0, je = this._preActiveMeshStage; ee < je.length; ee++) {
                je[ee].action(Qe)
              }
              Qe._activate(this._renderId, !1) && (Qe.OE ? Qe._internalAbstractMeshDataInfo._actAsRegularMesh && (ne = Qe) : ne._internalAbstractMeshDataInfo._onlyForInstances = !1, ne._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(Qe, ne)), Qe._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let ee = 0; ee < this.pT.length; ee++) {
            const Qe = this.pT[ee];
            if (!Qe.isStarted() || !Qe.emitter) continue;
            const je = Qe.emitter;
            je.position && !je.isEnabled() || (this._activeParticleSystems.push(Qe), Qe.animate(), this._renderingManager.dispatchParticles(Qe))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(ee) {
        this._skeletonsEnabled && ee.skeleton && (this._activeSkeletons.pushNoDuplicate(ee.skeleton) && (ee.skeleton.prepare(), this._activeBones.addCount(ee.skeleton.bones.length, !1)), ee.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(ee) && this.frameGraph && ee.applySkeleton(ee.skeleton))
      }
      _activeMesh(ee, Qe) {
        this._prepareSkeleton(Qe);
        let je = ee.Goe || ee.OE || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Qe.ef;
        if (Qe && Qe.fT && Qe.fT.length > 0) {
          const le = this.getActiveSubMeshCandidates(Qe),
            Me = le.length;
          je = je || 1 === Me;
          for (let ae = 0; ae < Me; ae++) {
            const Me = le.data[ae];
            this._evaluateSubMesh(Me, Qe, ee, je)
          }
        }
      }
      updateTransformMatrix(ee) {
        const Qe = this.activeCamera;
        if (Qe)
          if (Qe._renderingMultiview) {
            const je = Qe._rigCameras[0],
              le = Qe._rigCameras[1];
            this.setTransformMatrix(je.getViewMatrix(), je.getProjectionMatrix(ee), le.getViewMatrix(), le.getProjectionMatrix(ee))
          } else this.setTransformMatrix(Qe.getViewMatrix(), Qe.getProjectionMatrix(ee))
      }
      _bindFrameBuffer(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (ee && ee._multiviewTexture ? ee._multiviewTexture._bindFrameBuffer() : ee && ee.outputRenderTarget ? ee.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), Qe && this._clearFrameBuffer(ee)
      }
      _clearFrameBuffer(ee) {
        if (ee && ee._multiviewTexture);
        else if (ee && ee.outputRenderTarget && !ee._renderingMultiview) {
          const Qe = ee.outputRenderTarget;
          Qe.onClearObservable.hasObservers() ? Qe.onClearObservable.notifyObservers(this._engine) : Qe.skipInitialClear || ee.isRightCamera || (this.autoClear && this._engine.clear(Qe.clearColor || this._clearColor, !Qe._cleared, !0, !0), Qe._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (ee && ee._skipRendering) return;
        const Me = this._engine;
        if (this._activeCamera = ee, !this.activeCamera) throw new Error("Active camera not set");
        if (Me.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && je) {
          let Qe = !0;
          ee._renderingMultiview && ee.outputRenderTarget && (Qe = ee.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, ee.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), ee._renderingMultiview && ee.outputRenderTarget && (ee.outputRenderTarget.skipInitialClear = Qe)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = ee.outputRenderTarget?.renderPassId ?? ee.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let le = 0; le < this._softwareSkinnedMeshes.length; le++) {
          const ee = this._softwareSkinnedMeshes.data[le];
          ee.applySkeleton(ee.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), ee.customRenderTargets && ee.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(ee.customRenderTargets), Qe && Qe.customRenderTargets && Qe.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(Qe.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let le = 0, ne = this._gatherActiveCameraRenderTargetsStage; le < ne.length; le++) {
          ne[le].action(this._renderTargets)
        }
        let ae = !1;
        if (this.renderTargetsEnabled) {
          let ee;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            le.f.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const Qe = this.getBoundingBoxRenderer?.();
            for (let je = 0; je < this._renderTargets.length; je++) {
              const le = this._renderTargets.data[je];
              if (le._shouldRender()) {
                this._renderId++;
                const je = le.activeCamera && le.activeCamera !== this.activeCamera;
                Qe && !ee && (ee = Qe.renderList.length > 0 ? Qe.renderList.data.slice() : [], ee.length = Qe.renderList.length), le.render(je, this.dumpNextRenderTargets), ae = !0
              }
            }
            Qe && ee && (Qe.renderList.data = ee, Qe.renderList.length = ee.length), le.f.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const Qe = this.getBoundingBoxRenderer?.();
            Qe && !ee && (ee = Qe.renderList.length > 0 ? Qe.renderList.data.slice() : [], ee.length = Qe.renderList.length);
            for (let ee = 0, je = this._cameraDrawRenderTargetStage; ee < je.length; ee++) {
              ae = je[ee].action(this.activeCamera) || ae
            }
            Qe && ee && (Qe.renderList.data = ee, Qe.renderList.length = ee.length)
          }
          this._intermediateRendering = !1
        }
        ae && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || ee._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let le = 0, ne = this._beforeCameraDrawStage; le < ne.length; le++) {
          ne[le].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const Re = Me.snapshotRendering && 1 === Me.snapshotRenderingMode;
        Re && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Re), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let le = 0, ne = this._afterCameraDrawStage; le < ne.length; le++) {
          ne[le].action(this.activeCamera)
        }
        if (this.postProcessManager && !ee._multiviewTexture) {
          const Qe = ee.outputRenderTarget ? ee.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(ee.isIntermediate, Qe)
        }
        for (let le = 0, ne = this._afterCameraPostProcessStage; le < ne.length; le++) {
          ne[le].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === ee.cameraRigMode || ee._renderingMultiview) return ee._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(ee, void 0, Qe), void this.onAfterRenderCameraObservable.notifyObservers(ee);
        if (ee._useMultiviewToSingleView) this._renderMultiviewToSingleView(ee);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(ee);
          for (let Qe = 0; Qe < ee._rigCameras.length; Qe++) this._renderForCamera(ee._rigCameras[Qe], ee)
        }
        this._activeCamera = ee, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(ee)
      }
      _checkIntersections() {
        for (let ee = 0; ee < this._meshesForIntersections.length; ee++) {
          const Qe = this._meshesForIntersections.data[ee];
          if (Qe.actionManager)
            for (let ee = 0; Qe.actionManager && ee < Qe.actionManager.actions.length; ee++) {
              const je = Qe.actionManager.actions[ee];
              if (12 === je.trigger || 13 === je.trigger) {
                const ee = je.getTriggerParameter(),
                  le = ee.mesh ? ee.mesh : ee,
                  Me = le.poe(Qe, ee.usePreciseIntersection),
                  ae = Qe._intersectionsInProgress.indexOf(le);
                Me && -1 === ae ? 12 === je.trigger ? (je._executeCurrent(we.CreateNew(Qe, void 0, le)), Qe._intersectionsInProgress.push(le)) : 13 === je.trigger && Qe._intersectionsInProgress.push(le) : !Me && ae > -1 && (13 === je.trigger && je._executeCurrent(we.CreateNew(Qe, void 0, le)), Qe.actionManager.hasSpecificTrigger(13, (ee => {
                  const Qe = ee.mesh ? ee.mesh : ee;
                  return le === Qe
                })) && 13 !== je.trigger || Qe._intersectionsInProgress.splice(ae, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(ee) {}
      _animate(ee) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let ee = Math.max(aj.MinDeltaTime, Math.min(this._engine.getDeltaTime(), aj.MaxDeltaTime)) + this._timeAccumulator;
          const Qe = this._engine.getTimeStep(),
            je = 1e3 / Qe / 1e3;
          let le = 0;
          const Me = this._engine.getLockstepMaxSteps();
          let ae = Math.floor(ee / Qe);
          for (ae = Math.min(ae, Me); ee > 0 && le < ae;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Qe * je, this._animate(Qe), this.onAfterAnimationsObservable.notifyObservers(this), this.f_ && this._advancePhysicsEngineStep(Qe), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, le++, ee -= Qe;
          this._timeAccumulator = ee < 0 ? 0 : ee
        } else {
          const ee = this.useConstantAnimationDeltaTime ? 16 : Math.max(aj.MinDeltaTime, Math.min(this._engine.getDeltaTime(), aj.MaxDeltaTime));
          this._animationRatio = .06 * ee, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.f_ && this._advancePhysicsEngineStep(ee)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(ee) {
        if (ee?.outputRenderTarget && !ee?.isRigCamera && (ee.outputRenderTarget._cleared = !1), ee?.rigCameras?.length)
          for (let Qe = 0; Qe < ee.rigCameras.length; ++Qe) {
            const je = ee.rigCameras[Qe].outputRenderTarget;
            je && (je._cleared = !1)
          }
      }
      resetDrawCache(ee) {
        if (this.meshes)
          for (const Qe of this.meshes) Qe.resetDrawCache(ee)
      }
      _renderWithFrameGraph() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Qe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, ee)
          for (const je of this.cameras)
            if (je.update(), 0 !== je.cameraRigMode)
              for (let ee = 0; ee < je._rigCameras.length; ee++) je._rigCameras[ee].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(Qe)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(ee) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const Qe = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), le.f.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let ee = 0; ee < this._renderTargets.length; ee++) {
            const je = this._renderTargets.data[ee],
              le = je.activeCamera || Qe;
            this._renderRenderTarget(je, le, !0, this.dumpNextRenderTargets)
          }
          le.f.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let je = 0, le = this._beforeClearStage; je < le.length; je++) {
          le[je].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const Qe = this.getActiveMeshCandidates(),
            je = Qe.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let ee = 0; ee < je; ee++) {
                const je = Qe.data[ee];
                je._internalAbstractMeshDataInfo._wasActiveLastFrame && je.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const ee = this._activeParticleSystems.length;
              for (let Qe = 0; Qe < ee; Qe++) this._activeParticleSystems.data[Qe].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let le = 0; le < je; le++) {
              const je = Qe.data[le];
              je._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, je.isBlocked || (this._totalVertices.addCount(je.getTotalVertices(), !1), je.isReady() && je.isEnabled() && !je.JK.hasAZeroComponent && (je.computeWorldMatrix(ee), je.actionManager && je.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(je)))
            }
            if (this.particlesEnabled)
              for (let ee = 0; ee < this.pT.length; ee++) {
                const Qe = this.pT[ee];
                if (!Qe.isStarted() || !Qe.emitter) continue;
                const je = Qe.emitter;
                je.position && !je.isEnabled() || (this._activeParticleSystems.push(Qe), Qe.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, ee._shouldRender()) {
          if (this._renderId++, this.activeCamera = Qe, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), ee.render(je, le)
        }
        this._intermediateRendering = !1
      }
      render() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.mq) return;
        const je = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(ee, Qe)
        } finally {
          this._renderingMeshEvaluationDepth = je
        }
      }
      _renderFrame(ee, Qe) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Ne.c.yE = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const je of this.activeCameras) this._checkCameraRenderTarget(je);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), Qe || this.animate();
        for (let je = 0, le = this._beforeCameraUpdateStage; je < le.length; je++) {
          le[je].action()
        }
        if (ee)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let je = 0; je < this.activeCameras.length; je++) {
              const ee = this.activeCameras[je];
              if (ee.update(), 0 !== ee.cameraRigMode)
                for (let Qe = 0; Qe < ee._rigCameras.length; Qe++) ee._rigCameras[Qe].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let je = 0; je < this.activeCamera._rigCameras.length; je++) this.activeCamera._rigCameras[je].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(ee, Qe);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const ee = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            le.f.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let Qe = 0; Qe < this.customRenderTargets.length; Qe++) {
              const je = this.customRenderTargets[Qe],
                le = je.activeCamera || this.activeCamera;
              this._renderRenderTarget(je, le, ee !== le, this.dumpNextRenderTargets)
            }
            le.f.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = ee?.renderPassId ?? 0, this.activeCamera = ee, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let Qe = 0, je = this._beforeClearStage; Qe < je.length; Qe++) {
            je[Qe].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let Qe = 0, je = this._gatherRenderTargetsStage; Qe < je.length; Qe++) {
            je[Qe].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let Qe = 0; Qe < this.activeCameras.length; Qe++) this._processSubCameras(this.activeCameras[Qe], Qe > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let je = 0, le = this._afterRenderStage; je < le.length; je++) {
          le[je].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let ee = 0; ee < this._toBeDisposed.length; ee++) {
            const Qe = this._toBeDisposed[ee];
            Qe && Qe.dispose()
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
        if (this.mq) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, ve.d)(this.stopAllAnimations)) {
          for (const ee of this._activeAnimatables) ee.onAnimationEndObservable.clear(), ee.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const ee = this._activeRequests.slice();
        for (const ae of ee) ae.abort();
        this._activeRequests.length = 0;
        try {
          this.sE.notifyObservers(this)
        } catch (Me) {
          ej.d.Error("An error occurred while calling onDisposeObservable!", Me)
        }
        this.detachControl();
        const Qe = this._engine.getInputElement?.();
        if (Qe)
          for (let ae = 0; ae < this.cameras.length; ae++) this.cameras[ae].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (ee => ee.dispose(!0))), this._disposeList(this.transformNodes, (ee => ee.dispose(!0)));
        const je = this.cameras;
        this._disposeList(je), this._disposeList(this.pT), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let le = this._engine.scenes.indexOf(this);
        if (le > -1 && this._engine.scenes.splice(le, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Ne.i)(), ce.b._LastCreatedScene === this) {
          ce.b._LastCreatedScene = null;
          let ee = ce.b.Instances.length - 1;
          for (; ee >= 0;) {
            const Qe = ce.b.Instances[ee];
            if (Qe.scenes.length > 0) {
              ce.b._LastCreatedScene = Qe.scenes[this._engine.scenes.length - 1];
              break
            }
            ee--
          }
        }
        le = this._engine._virtualScenes.indexOf(this), le > -1 && this._engine._virtualScenes.splice(le, 1), this._engine.wipeCaches(!0), this.sE.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(ee, Qe) {
        const je = ee.slice(0);
        Qe = Qe ?? (ee => ee.dispose());
        for (const le of je) Qe(le);
        ee.length = 0
      }
      get mq() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let ee = 0; ee < this.meshes.length; ee++) {
          const Qe = this.meshes[ee].geometry;
          Qe && Qe.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const ee of this.textures) {
          ee._buffer && (ee._buffer = null)
        }
      }
      getWorldExtends(ee) {
        const Qe = new oe.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          je = new oe.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        ee = ee || (() => !0);
        const le = this.meshes.filter(ee);
        for (const Me of le) {
          if (Me.computeWorldMatrix(!0), !Me.fT || 0 === Me.fT.length || Me.infiniteDistance) continue;
          const ee = Me.wZ(),
            le = ee.boundingBox.minimumWorld,
            ae = ee.boundingBox.maximumWorld;
          oe.q.CheckExtends(le, Qe, je), oe.q.CheckExtends(ae, Qe, je)
        }
        return Qe.x === Number.MAX_VALUE ? {
          min: oe.q.Zero(),
          max: oe.q.Zero()
        } : {
          min: Qe,
          max: je
        }
      }
      createPickingRay(ee, Qe, je, le) {
        throw (0, ve.m)("Ray")
      }
      createPickingRayToRef(ee, Qe, je, le, Me) {
        throw (0, ve.m)("Ray")
      }
      createPickingRayInCameraSpace(ee, Qe, je) {
        throw (0, ve.m)("Ray")
      }
      createPickingRayInCameraSpaceToRef(ee, Qe, je, le) {
        throw (0, ve.m)("Ray")
      }
      UA(ee, Qe, je, le, Me, ae) {
        const Re = (0, ve.m)("Ray", !0);
        return Re && ej.d.Warn(Re), new Ae.d
      }
      pickWithBoundingInfo(ee, Qe, je, le, Me) {
        const ae = (0, ve.m)("Ray", !0);
        return ae && ej.d.Warn(ae), new Ae.d
      }
      pickWithRay(ee, Qe, je, le) {
        throw (0, ve.m)("Ray")
      }
      multiPick(ee, Qe, je, le, Me) {
        throw (0, ve.m)("Ray")
      }
      multiPickWithRay(ee, Qe, je) {
        throw (0, ve.m)("Ray")
      }
      setPointerOverMesh(ee, Qe, je) {
        this._inputManager.setPointerOverMesh(ee, Qe, je)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const ee of this.geometries) ee._rebuild();
        for (const ee of this.meshes) ee._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const ee of this._components) ee.rebuild();
        for (const ee of this.pT) ee.rebuild();
        if (this.spriteManagers)
          for (const ee of this.spriteManagers) ee.rebuild()
      }
      _rebuildTextures() {
        for (const ee of this.textures) ee._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(ee, Qe, je) {
        if (void 0 === Qe) return ee;
        const le = [];
        for (const Me in ee) {
          const ae = ee[Me];
          re.c && re.c.MatchesQuery(ae, Qe) && (!je || je(ae)) && le.push(ae)
        }
        return le
      }
      getMeshesByTags(ee, Qe) {
        return this._getByTags(this.meshes, ee, Qe)
      }
      getCamerasByTags(ee, Qe) {
        return this._getByTags(this.cameras, ee, Qe)
      }
      getLightsByTags(ee, Qe) {
        return this._getByTags(this.lights, ee, Qe)
      }
      getMaterialByTags(ee, Qe) {
        return this._getByTags(this.materials, ee, Qe).concat(this._getByTags(this.multiMaterials, ee, Qe))
      }
      getTransformNodesByTags(ee, Qe) {
        return this._getByTags(this.transformNodes, ee, Qe)
      }
      setRenderingOrder(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ee, Qe, je, le)
      }
      setRenderingAutoClearDepthStencil(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ee, Qe, je, le)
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
      markAllMaterialsAsDirty(ee, Qe) {
        if (!this._blockMaterialDirtyMechanism)
          for (const je of this.materials) Qe && !Qe(je) || je.Yae(ee)
      }
      _loadFile(ee, Qe, je, le, Me, ae, Re) {
        const ne = (0, Ee.o)(ee, Qe, je, le ? this.offlineProvider : void 0, Me, ae, Re);
        return this._activeRequests.push(ne), ne.onCompleteObservable.add((ee => {
          this._activeRequests.splice(this._activeRequests.indexOf(ee), 1)
        })), ne
      }
      async _loadFileAsync(ee, Qe, je, le, Me) {
        return await new Promise(((ae, Re) => {
          this._loadFile(ee, (ee => {
            ae(ee)
          }), Qe, je, le, ((ee, Qe) => {
            Re(Qe)
          }), Me)
        }))
      }
      async _loadDelayedFileAsync(ee, Qe, je) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const le = `${ee}|${Qe?"binary":"string"}`;
        let Me = this._delayedFileRequests.get(le);
        if (!Me) {
          Me = Qe ? this._loadFileAsync(ee, void 0, je, !0) : this._loadFileAsync(ee, void 0, je, !1);
          const ae = Me;
          (async () => {
            try {
              await ae
            } catch {}
            this._delayedFileRequests?.delete(le)
          })(), this._delayedFileRequests.set(le, Me)
        }
        return await Me
      }
      _requestFile(ee, Qe, je, le, Me, ae, Re) {
        const ne = (0, Ee.v)(ee, Qe, je, le ? this.offlineProvider : void 0, Me, ae, Re);
        return this._activeRequests.push(ne), ne.onCompleteObservable.add((ee => {
          this._activeRequests.splice(this._activeRequests.indexOf(ee), 1)
        })), ne
      }
      async _requestFileAsync(ee, Qe, je, le, Me) {
        return await new Promise(((ae, Re) => {
          this._requestFile(ee, (ee => {
            ae(ee)
          }), Qe, je, le, (ee => {
            Re(ee)
          }), Me)
        }))
      }
      _readFile(ee, Qe, je, le, Me) {
        const ae = (0, Ee.q)(ee, Qe, je, le, Me);
        return this._activeRequests.push(ae), ae.onCompleteObservable.add((ee => {
          this._activeRequests.splice(this._activeRequests.indexOf(ee), 1)
        })), ae
      }
      async _readFileAsync(ee, Qe, je) {
        return await new Promise(((le, Me) => {
          this._readFile(ee, (ee => {
            le(ee)
          }), Qe, je, (ee => {
            Me(ee)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, ve.m)("performanceViewerSceneExtension")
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
    aj.FOGMODE_NONE = 0, aj.FOGMODE_EXP = 1, aj.FOGMODE_EXP2 = 2, aj.FOGMODE_LINEAR = 3, aj.MinDeltaTime = 1, aj.MaxDeltaTime = 1e3, aj._OriginalDefaultMaterialFactory = aj.DefaultMaterialFactory;
    let Rj = !1;

    function nj() {
      Rj || (Rj = !0, (0, Qj.e)("BABYLON.Scene", aj))
    }(De = aj.prototype).sortActiveAnimatables ?? (De.sortActiveAnimatables = (0, ve.k)("Scene", "sortActiveAnimatables")), (eQ = aj.prototype).beginWeightedAnimation ?? (eQ.beginWeightedAnimation = (0, ve.k)("Scene", "beginWeightedAnimation")), (QQ = aj.prototype).beginAnimation ?? (QQ.beginAnimation = (0, ve.k)("Scene", "beginAnimation")), (jQ = aj.prototype).beginHierarchyAnimation ?? (jQ.beginHierarchyAnimation = (0, ve.k)("Scene", "beginHierarchyAnimation")), (lQ = aj.prototype).beginDirectAnimation ?? (lQ.beginDirectAnimation = (0, ve.k)("Scene", "beginDirectAnimation")), (MQ = aj.prototype).beginDirectHierarchyAnimation ?? (MQ.beginDirectHierarchyAnimation = (0, ve.k)("Scene", "beginDirectHierarchyAnimation")), (aQ = aj.prototype).getAnimatableByTarget ?? (aQ.getAnimatableByTarget = (0, ve.k)("Scene", "getAnimatableByTarget")), (RQ = aj.prototype).getAllAnimatablesByTarget ?? (RQ.getAllAnimatablesByTarget = (0, ve.k)("Scene", "getAllAnimatablesByTarget")), (nQ = aj.prototype).stopAllAnimations ?? (nQ.stopAllAnimations = (0, ve.k)("Scene", "stopAllAnimations")), (YQ = aj.prototype).getSoundByName ?? (YQ.getSoundByName = (0, ve.k)("Scene", "getSoundByName")), (rQ = aj.prototype).createOrUpdateSelectionOctree ?? (rQ.createOrUpdateSelectionOctree = (0, ve.k)("Scene", "createOrUpdateSelectionOctree")), (oQ = aj.prototype).createDefaultLight ?? (oQ.createDefaultLight = (0, ve.k)("Scene", "createDefaultLight")), (KQ = aj.prototype).createDefaultCamera ?? (KQ.createDefaultCamera = (0, ve.k)("Scene", "createDefaultCamera")), (iQ = aj.prototype).createDefaultCameraOrLight ?? (iQ.createDefaultCameraOrLight = (0, ve.k)("Scene", "createDefaultCameraOrLight")), (AQ = aj.prototype).createDefaultSkybox ?? (AQ.createDefaultSkybox = (0, ve.k)("Scene", "createDefaultSkybox")), (wQ = aj.prototype).createDefaultEnvironment ?? (wQ.createDefaultEnvironment = (0, ve.k)("Scene", "createDefaultEnvironment")), (fQ = aj.prototype).createDefaultVRExperience ?? (fQ.createDefaultVRExperience = (0, ve.k)("Scene", "createDefaultVRExperience")), (NQ = aj.prototype).createDefaultXRExperienceAsync ?? (NQ.createDefaultXRExperienceAsync = (0, ve.k)("Scene", "createDefaultXRExperienceAsync")), (PQ = aj.prototype).getGlowLayerByName ?? (PQ.getGlowLayerByName = (0, ve.k)("Scene", "getGlowLayerByName")), (mQ = aj.prototype).getHighlightLayerByName ?? (mQ.getHighlightLayerByName = (0, ve.k)("Scene", "getHighlightLayerByName")), (pQ = aj.prototype).getSelectionOutlineLayerByName ?? (pQ.getSelectionOutlineLayerByName = (0, ve.k)("Scene", "getSelectionOutlineLayerByName")), (cQ = aj.prototype).removeLensFlareSystem ?? (cQ.removeLensFlareSystem = (0, ve.k)("Scene", "removeLensFlareSystem")), (vQ = aj.prototype).addLensFlareSystem ?? (vQ.addLensFlareSystem = (0, ve.k)("Scene", "addLensFlareSystem")), (SQ = aj.prototype).getLensFlareSystemByName ?? (SQ.getLensFlareSystemByName = (0, ve.k)("Scene", "getLensFlareSystemByName")), (hQ = aj.prototype).getLensFlareSystemByID ?? (hQ.getLensFlareSystemByID = (0, ve.k)("Scene", "getLensFlareSystemByID")), (GQ = aj.prototype).getLensFlareSystemById ?? (GQ.getLensFlareSystemById = (0, ve.k)("Scene", "getLensFlareSystemById")), (FQ = aj.prototype).getPhysicsEngine ?? (FQ.getPhysicsEngine = (0, ve.k)("Scene", "getPhysicsEngine")), (gQ = aj.prototype).enablePhysics ?? (gQ.enablePhysics = (0, ve.k)("Scene", "enablePhysics")), (tQ = aj.prototype).disablePhysicsEngine ?? (tQ.disablePhysicsEngine = (0, ve.k)("Scene", "disablePhysicsEngine")), (BQ = aj.prototype).isPhysicsEnabled ?? (BQ.isPhysicsEnabled = (0, ve.k)("Scene", "isPhysicsEnabled")), (zQ = aj.prototype).deleteCompoundImpostor ?? (zQ.deleteCompoundImpostor = (0, ve.k)("Scene", "deleteCompoundImpostor")), (LQ = aj.prototype).removeReflectionProbe ?? (LQ.removeReflectionProbe = (0, ve.k)("Scene", "removeReflectionProbe")), (TQ = aj.prototype).addReflectionProbe ?? (TQ.addReflectionProbe = (0, ve.k)("Scene", "addReflectionProbe")), (UQ = aj.prototype).getBoundingBoxRenderer ?? (UQ.getBoundingBoxRenderer = (0, ve.k)("Scene", "getBoundingBoxRenderer")), (qQ = aj.prototype).enableDepthRenderer ?? (qQ.enableDepthRenderer = (0, ve.k)("Scene", "enableDepthRenderer")), (JQ = aj.prototype).disableDepthRenderer ?? (JQ.disableDepthRenderer = (0, ve.k)("Scene", "disableDepthRenderer")), (WQ = aj.prototype).enableFluidRenderer ?? (WQ.enableFluidRenderer = (0, ve.k)("Scene", "enableFluidRenderer")), (CQ = aj.prototype).disableFluidRenderer ?? (CQ.disableFluidRenderer = (0, ve.k)("Scene", "disableFluidRenderer")), (yQ = aj.prototype).enableGeometryBufferRenderer ?? (yQ.enableGeometryBufferRenderer = (0, ve.k)("Scene", "enableGeometryBufferRenderer")), (IQ = aj.prototype).disableGeometryBufferRenderer ?? (IQ.disableGeometryBufferRenderer = (0, ve.k)("Scene", "disableGeometryBufferRenderer")), (HQ = aj.prototype).enableIblCdfGenerator ?? (HQ.enableIblCdfGenerator = (0, ve.k)("Scene", "enableIblCdfGenerator")), (sQ = aj.prototype).disableIblCdfGenerator ?? (sQ.disableIblCdfGenerator = (0, ve.k)("Scene", "disableIblCdfGenerator")), (bQ = aj.prototype).getOutlineRenderer ?? (bQ.getOutlineRenderer = (0, ve.k)("Scene", "getOutlineRenderer")), (dQ = aj.prototype).enablePrePassRenderer ?? (dQ.enablePrePassRenderer = (0, ve.k)("Scene", "enablePrePassRenderer")), (kQ = aj.prototype).disablePrePassRenderer ?? (kQ.disablePrePassRenderer = (0, ve.k)("Scene", "disablePrePassRenderer")), (OQ = aj.prototype).enableSubSurfaceForPrePass ?? (OQ.enableSubSurfaceForPrePass = (0, ve.k)("Scene", "enableSubSurfaceForPrePass")), (XQ = aj.prototype).disableSubSurfaceForPrePass ?? (XQ.disableSubSurfaceForPrePass = (0, ve.k)("Scene", "disableSubSurfaceForPrePass")), (xQ = aj.prototype).pickSprite ?? (xQ.pickSprite = (0, ve.k)("Scene", "pickSprite")), (EQ = aj.prototype).pickSpriteWithRay ?? (EQ.pickSpriteWithRay = (0, ve.k)("Scene", "pickSpriteWithRay")), (VQ = aj.prototype).multiPickSprite ?? (VQ.multiPickSprite = (0, ve.k)("Scene", "multiPickSprite")), (uQ = aj.prototype).multiPickSpriteWithRay ?? (uQ.multiPickSpriteWithRay = (0, ve.k)("Scene", "multiPickSpriteWithRay")), (ZQ = aj.prototype).setPointerOverSprite ?? (ZQ.setPointerOverSprite = (0, ve.k)("Scene", "setPointerOverSprite")), (DQ = aj.prototype).getPointerOverSprite ?? (DQ.getPointerOverSprite = (0, ve.k)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(aj.prototype, "mainSoundTrack") || Object.defineProperty(aj.prototype, "mainSoundTrack", (0, ve.h)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(aj.prototype, "soundTracks") || Object.defineProperty(aj.prototype, "soundTracks", (0, ve.h)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(aj.prototype, "audioEnabled") || Object.defineProperty(aj.prototype, "audioEnabled", (0, ve.h)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(aj.prototype, "headphone") || Object.defineProperty(aj.prototype, "headphone", (0, ve.h)("Scene", "headphone")), Object.getOwnPropertyDescriptor(aj.prototype, "audioListenerPositionProvider") || Object.defineProperty(aj.prototype, "audioListenerPositionProvider", (0, ve.h)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(aj.prototype, "audioListenerRotationProvider") || Object.defineProperty(aj.prototype, "audioListenerRotationProvider", (0, ve.h)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(aj.prototype, "audioPositioningRefreshRate") || Object.defineProperty(aj.prototype, "audioPositioningRefreshRate", (0, ve.h)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(aj.prototype, "selectionOctree") || Object.defineProperty(aj.prototype, "selectionOctree", (0, ve.h)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(aj.prototype, "debugLayer") || Object.defineProperty(aj.prototype, "debugLayer", (0, ve.h)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(aj.prototype, "gamepadManager") || Object.defineProperty(aj.prototype, "gamepadManager", (0, ve.h)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(aj.prototype, "simplificationQueue") || Object.defineProperty(aj.prototype, "simplificationQueue", (0, ve.h)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(aj.prototype, "onBeforePhysicsObservable") || Object.defineProperty(aj.prototype, "onBeforePhysicsObservable", (0, ve.h)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(aj.prototype, "onAfterPhysicsObservable") || Object.defineProperty(aj.prototype, "onAfterPhysicsObservable", (0, ve.h)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(aj.prototype, "reflectionProbes") || Object.defineProperty(aj.prototype, "reflectionProbes", (0, ve.h)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(aj.prototype, "forceShowBoundingBoxes") || Object.defineProperty(aj.prototype, "forceShowBoundingBoxes", (0, ve.h)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(aj.prototype, "depthPeelingRenderer") || Object.defineProperty(aj.prototype, "depthPeelingRenderer", (0, ve.h)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(aj.prototype, "useOrderIndependentTransparency") || Object.defineProperty(aj.prototype, "useOrderIndependentTransparency", (0, ve.h)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(aj.prototype, "fluidRenderer") || Object.defineProperty(aj.prototype, "fluidRenderer", (0, ve.h)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(aj.prototype, "geometryBufferRenderer") || Object.defineProperty(aj.prototype, "geometryBufferRenderer", (0, ve.h)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(aj.prototype, "iblCdfGenerator") || Object.defineProperty(aj.prototype, "iblCdfGenerator", (0, ve.h)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(aj.prototype, "prePassRenderer") || Object.defineProperty(aj.prototype, "prePassRenderer", (0, ve.h)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(aj.prototype, "subSurfaceConfiguration") || Object.defineProperty(aj.prototype, "subSurfaceConfiguration", (0, ve.h)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(aj.prototype, "spriteManagers") || Object.defineProperty(aj.prototype, "spriteManagers", (0, ve.h)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(aj.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(aj.prototype, "onBeforeSpritesRenderingObservable", (0, ve.h)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(aj.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(aj.prototype, "onAfterSpritesRenderingObservable", (0, ve.h)("Scene", "onAfterSpritesRenderingObservable"))
  },
  44587: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le,
      c: () => Me
    });
    class le {}
    le.NAME_EFFECTLAYER = "EffectLayer", le.NAME_LAYER = "Layer", le.NAME_LENSFLARESYSTEM = "LensFlareSystem", le.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", le.NAME_PARTICLESYSTEM = "ParticleSystem", le.NAME_GAMEPAD = "Gamepad", le.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", le.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", le.NAME_PREPASSRENDERER = "PrePassRenderer", le.NAME_DEPTHRENDERER = "DepthRenderer", le.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", le.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", le.NAME_SPRITE = "Sprite", le.NAME_SUBSURFACE = "SubSurface", le.NAME_OUTLINERENDERER = "Outline", le.NAME_PROCEDURALTEXTURE = "ProceduralTexture", le.NAME_SHADOWGENERATOR = "ShadowGenerator", le.NAME_OCTREE = "sre", le.NAME_PHYSICSENGINE = "PhysicsEngine", le.NAME_AUDIO = "Audio", le.NAME_FLUIDRENDERER = "FluidRenderer", le.NAME_IBLCDFGENERATOR = "iblCDFGenerator", le.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", le.STEP_ISREADYFORMESH_EFFECTLAYER = 0, le.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, le.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, le.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, le.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, le.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, le.STEP_BEFORECAMERADRAW_PREPASS = 0, le.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, le.STEP_BEFORECAMERADRAW_LAYER = 2, le.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, le.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, le.STEP_BEFORERENDERINGMESH_PREPASS = 0, le.STEP_BEFORERENDERINGMESH_OUTLINE = 1, le.STEP_AFTERRENDERINGMESH_PREPASS = 0, le.STEP_AFTERRENDERINGMESH_OUTLINE = 1, le.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, le.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, le.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, le.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, le.STEP_BEFORECLEAR_PREPASS = 1, le.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, le.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, le.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, le.STEP_AFTERCAMERADRAW_PREPASS = 0, le.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, le.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, le.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, le.STEP_AFTERCAMERADRAW_LAYER = 4, le.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, le.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, le.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, le.STEP_AFTERRENDER_AUDIO = 0, le.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, le.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, le.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, le.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, le.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, le.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, le.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, le.STEP_POINTERMOVE_SPRITE = 0, le.STEP_POINTERDOWN_SPRITE = 0, le.STEP_POINTERUP_SPRITE = 0;
    class Me extends Array {
      constructor(ee) {
        super(...ee)
      }
      static Create() {
        return Object.create(Me.prototype)
      }
      registerStep(ee, Qe, je) {
        let le, Me = 0;
        for (; Me < this.length; Me++) {
          if (le = this[Me].index, ee < le) break
        }
        this.splice(Me, 0, {
          index: ee,
          component: Qe,
          action: je.bind(Qe)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  44416: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      d: () => ne,
      h: () => le,
      k: () => Me,
      o: () => ae
    });

    function le(ee, Qe, je, le, Me, ae) {
      function Re(ee) {
        if (void 0 !== ee && "function" !== typeof ee) throw new TypeError("Function expected");
        return ee
      }
      for (var ne, Ye = le.kind, re = "getter" === Ye ? "get" : "setter" === Ye ? "set" : "value", oe = !Qe && ee ? le.static ? ee : ee.prototype : null, Ke = Qe || (oe ? Object.getOwnPropertyDescriptor(oe, le.name) : {}), ie = !1, Ae = je.length - 1; Ae >= 0; Ae--) {
        var we = {};
        for (var fe in le) we[fe] = "access" === fe ? {} : le[fe];
        for (var fe in le.access) we.access[fe] = le.access[fe];
        we.addInitializer = function(ee) {
          if (ie) throw new TypeError("Cannot add initializers after decoration has completed");
          ae.push(Re(ee || null))
        };
        var Ne = (0, je[Ae])("accessor" === Ye ? {
          get: Ke.get,
          set: Ke.set
        } : Ke[re], we);
        if ("accessor" === Ye) {
          if (void 0 === Ne) continue;
          if (null === Ne || "object" !== typeof Ne) throw new TypeError("Object expected");
          (ne = Re(Ne.get)) && (Ke.get = ne), (ne = Re(Ne.set)) && (Ke.set = ne), (ne = Re(Ne.init)) && Me.unshift(ne)
        } else(ne = Re(Ne)) && ("field" === Ye ? Me.unshift(ne) : Ke[re] = ne)
      }
      oe && Object.defineProperty(oe, le.name, Ke), ie = !0
    }

    function Me(ee, Qe, je) {
      for (var le = arguments.length > 2, Me = 0; Me < Qe.length; Me++) je = le ? Qe[Me].call(ee, je) : Qe[Me].call(ee);
      return le ? je : void 0
    }

    function ae(ee, Qe, je) {
      return "symbol" === typeof Qe && (Qe = Qe.description ? "[".concat(Qe.description, "]") : ""), Object.defineProperty(ee, "name", {
        configurable: !0,
        value: je ? "".concat(je, " ", Qe) : Qe
      })
    }
    Object.create;
    Object.create;

    function Re(ee, Qe, je, le) {
      if ("a" === je && !le) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Qe ? ee !== Qe || !le : !Qe.has(ee)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === je ? le : "a" === je ? le.call(ee) : le ? le.value : Qe.get(ee)
    }

    function ne(ee, Qe, je, le, Me) {
      if ("m" === le) throw new TypeError("Private method is not writable");
      if ("a" === le && !Me) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Qe ? ee !== Qe || !Me : !Qe.has(ee)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === le ? Me.call(ee, je) : Me ? Me.value = je : Qe.set(ee, je), je
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);